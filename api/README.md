# api: Al Sada Family API (FastAPI)

The back end. It is the **only** service that talks to the database, Storage and Gemini.
The web app calls it over HTTP (`/v1/...`) through a typed client generated from this API's OpenAPI file.

## Layers

```
app/
├─ main.py          creates the FastAPI app: CORS, error handler, mounts the /v1 routers
├─ routers/         HTTP only: parse the request, call a service, return a model. No SQL here.
├─ services/        business logic and family-data rules (tree, relationships, search, translation, RAG, imports, checks)
├─ repositories/    database queries per table group (SQLAlchemy 2.0). The only place that touches the DB.
├─ models/          SQLAlchemy ORM models = the database schema (base.py, db_objects.py for RLS/triggers/functions)
├─ schemas/         Pydantic v2 request and response schemas (the OpenAPI contract); common.py = shared bases
├─ core/            settings, db (async pool + RLS claims), deps (FastAPI Depends), http (shared client),
│                   cache (CDN headers), auth (JWKS + aal2), Turnstile, logging, rate limits, errors
└─ integrations/    thin clients for outside services: Gemini, Supabase Storage, GitHub, Vercel
migrations/         Alembic migrations, generated from models/ (the only way the schema changes)
tests/
├─ unit/            fast tests, no database
└─ integration/     tests against the local Supabase stack (marked `integration`)
```

Dependencies only point inward: `routers → services → repositories → core`. Integrations are called by services.

## Patterns

| Pattern | Where |
|---|---|
| ORM (data mapper) | `models/`: SQLAlchemy 2.0 typed models; Alembic generates migrations from them |
| Repository | `repositories/`: all queries, plain async functions. Raw SQL (`text()`) only where clearer, e.g. recursive tree queries. No generic CRUD base class. |
| Service layer | `services/`: business rules; routers stay thin |
| Singleton (Pythonic) | settings, DB pool, HTTP client, Gemini client: created once by a cached `get_x()` |
| Dependency injection | `core/deps.py` (FastAPI `Depends`); tests use `dependency_overrides` |
| Unit of work | `core/db.transaction(claims)`: one transaction per request |
| DTOs | `schemas/`: separate request and response schemas, never ORM objects |
| Adapter | `integrations/`: outside services behind small functions |

Share code the second or third time it's needed, not the first.

## Performance rules

- Everything is `async`: endpoints, database, HTTP. Never call blocking I/O in an endpoint.
- Independent calls run in parallel (`asyncio.TaskGroup`).
- CPU-heavy work (Excel parsing) runs in a thread (`anyio.to_thread`).
- Public GETs send CDN cache headers (`core/cache.py`); the web app is told to revalidate after admin changes.
- No background work after the response (Vercel freezes the function): use the queue table + `/v1/jobs/*`.
- Assistant answers stream with Server-Sent Events.

## Changing the database

```bash
# 1. edit or add a model in app/models/ (and import it in app/models/__init__.py)
make migration name="add nickname to people"   # Alembic writes migrations/versions/<date>_<id>_add_nickname...py
# 2. read the generated file: tables, columns, policies, triggers
make migrate                                   # apply locally
make migrate-down                              # undo the last one if needed
```

- Postgres-only objects (RLS policies, triggers, functions, views) are declared with
  `alembic_utils` in `app/models/db_objects.py`; Alembic generates migrations for them too.
  Extensions and grants are written by hand in a migration (`op.execute`).
- **A new table takes two migrations:** first the table (`make migration` + `make migrate`), then its
  policies and triggers. alembic_utils test-runs them against the database, so the table must exist.
- Only the `public` schema is managed; Supabase's `auth`, `storage`, `vault` and other schemas are never
  compared or touched (`include_schemas=False` + `register_entities(schemas=["public"], entity_types=...)`
  in `migrations/env.py`). Remove those limits and Alembic will try to drop Supabase's own functions.
- Migrations never run at app start. Production gets them from `deploy.yml` after your approval.
- CI runs `alembic check` (fails if a model changed without a migration) and undoes/redoes every migration.
- Never put seed or family data in a migration.

## Run locally

```bash
# once
uv sync
cp .env.example .env        # then fill in the local values (see comments in the file)

# every time (with `supabase start` already running from the repo root)
uv run fastapi dev app/main.py     # http://localhost:8000/docs
```

## Checks

```bash
uv run ruff check . && uv run ruff format --check .
uv run mypy app
uv run pytest                      # unit tests
uv run pytest -m integration       # needs the local Supabase stack
```

## Deploy

Vercel project **`api`** (Python runtime), deployed only by `.github/workflows/deploy.yml`.
Vercel's own Git deploys are off (`vercel.json`).

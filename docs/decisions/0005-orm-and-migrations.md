# 5. SQLAlchemy models and Alembic migrations

- Status: accepted (6 Dec 2026). Replaces the earlier plan of hand-written SQL migrations run by the Supabase CLI.

## Context
The owner wants to change a model and have the database follow through a migration, without writing schema SQL by hand. Many family rules are Postgres features ORMs usually miss: RLS policies, triggers (no cycles, one current marriage, change log), functions (Arabic search, relationship finder), privacy views and pgvector/pg_trgm indexes.

## Decision
- **SQLAlchemy 2.0** typed models in `api/app/models/` are the single source of truth for tables, columns, constraints and indexes.
- **Alembic** autogenerates migrations from the models (`make migration`), stored in `api/migrations/`. It manages only the `public` schema, so Supabase's own schemas are never touched.
- **alembic_utils** declares RLS policies, triggers, functions, views and extensions in Python (`app/models/db_objects.py`), and Alembic autogenerates migrations for them too.
- **Safety:** every generated migration is read before it's applied; CI runs `alembic check` (models and migrations must agree), applies everything from zero, undoes and redoes it, and runs the pgTAP rule tests; production migrations run only from `deploy.yml` after approval, never at app start, over a direct/session connection.
- Pydantic schemas in `api/app/schemas/` stay separate from ORM models; endpoints never return ORM objects.
- The Supabase CLI still runs the local stack, the pgTAP tests and the fake seed.

## Consequences
A new table takes two migrations (table first, then its policies and triggers), because alembic_utils test-runs those against the database. Extensions and grants are written by hand. alembic_utils must be limited to the `public` schema (`include_schemas=False`, `register_entities(schemas=..., entity_types=...)`); without that it proposes dropping Supabase's own functions and triggers.

One place to change the schema. Postgres still enforces the family rules. alembic_utils is stable but releases are infrequent; if it ever blocks us, those objects can be written by hand inside migrations with `op.execute`.

# 3. Code structure and design patterns

- Status: accepted (6 Dec 2026)

## Context
The code must stay easy to read and must not repeat itself, in both the web app and the API.

## Decision
- **API:** `routers → services → repositories → core`. All database queries live in repositories (plain async functions using SQLAlchemy 2.0; ORM models in `models/`, Pydantic schemas in `schemas/`). Shared pieces are written once: `core/db.py` (cached async engine + one `transaction(claims)` unit of work), `core/deps.py` (FastAPI dependency injection, admin check attached per router), `core/http.py` (one HTTP client), `core/cache.py` (CDN headers), `schemas/common.py` (shared base schemas), `models/base.py` (declarative base + mixins). Outside services sit behind adapters in `integrations/`.
- **Web:** each feature has an `api.ts` service file; pages never call the client or `fetch` directly. One generated, typed client in `lib/api-client`. UI components in `components/ui` use variants (`class-variance-authority`) and brand tokens only. Theme, text size and "Less motion" come from providers.
- Single instances use cached factory functions, not Singleton classes.

## Not chosen
Generic CRUD base classes, CQRS, event bus, interfaces for everything: too much machinery for a site of this size. (An ORM was later adopted, see ADR 0005.)

## Consequences
Every endpoint and every page follows the same path, so new features copy a known pattern. Code is shared the second or third time it is needed, not before.

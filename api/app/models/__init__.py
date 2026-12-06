# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""SQLAlchemy 2.0 ORM models: the single source of truth for the database schema.

Change a model, then `make migration name="..."` makes Alembic write the migration, and
`make migrate` applies it. Every model module must be imported here so Alembic sees it.
Postgres-only objects (RLS policies, triggers, functions, views) live in app.models.db_objects.
"""

from app.models.base import Base

# Import every model module below so its tables register on Base.metadata (Phase 2).
# from app.models import site_settings, people, links, ...  # noqa: ERA001

__all__ = ["Base"]

# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Alembic environment: compares app.models (+ alembic_utils objects) with the database.

Only our `public` schema is managed (include_schemas=False: the default schema only).
Supabase's own schemas (auth, storage, vault, extensions...) are never compared or touched.
Migrations run over a direct/session connection, never at app start-up.

A new table needs two migrations: first the table, then its policies/triggers (alembic_utils
test-runs those against the database, so the table must already exist).
"""

from alembic import context
from alembic_utils.pg_function import PGFunction
from alembic_utils.pg_materialized_view import PGMaterializedView
from alembic_utils.pg_policy import PGPolicy
from alembic_utils.pg_trigger import PGTrigger
from alembic_utils.pg_view import PGView
from alembic_utils.replaceable_entity import register_entities
from sqlalchemy import create_engine, pool

from app.core.config import DatabaseSettings
from app.core.db import to_sqlalchemy_url
from app.models import Base
from app.models.db_objects import ENTITIES

config = context.config
target_metadata = Base.metadata
# Only compare our own objects in `public`. Without these limits (and include_schemas=False below)
# alembic_utils sees Supabase's functions, triggers, views, extensions and grants (auth.uid(),
# storage triggers, vault...) and generates migrations that DROP them. Extensions and grants are
# written by hand in migrations. `alembic check` in CI proves the filter keeps working.
MANAGED_SCHEMAS = ["public"]
register_entities(
    ENTITIES,
    schemas=MANAGED_SCHEMAS,
    entity_types=[PGFunction, PGTrigger, PGPolicy, PGView, PGMaterializedView],
)


def include_name(name: str | None, type_: str, _parent_names: object) -> bool:
    """Manage only the public schema (second guard, in case include_schemas is ever turned on)."""
    if type_ == "schema":
        return name is None or name in MANAGED_SCHEMAS
    return True


def _url() -> str:
    # DatabaseSettings, not Settings: CI and the deploy run migrations with database URLs only.
    return to_sqlalchemy_url(DatabaseSettings().migration_url)


def run_migrations_offline() -> None:
    context.configure(
        url=_url(),
        target_metadata=target_metadata,
        include_schemas=False,
        include_name=include_name,
        literal_binds=True,
        compare_type=True,
    )
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    engine = create_engine(_url(), poolclass=pool.NullPool)
    with engine.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
            include_schemas=False,
            include_name=include_name,
            compare_type=True,
        )
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()

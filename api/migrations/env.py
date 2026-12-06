# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Alembic environment: compares app.models (+ alembic_utils objects) with the database.

Only our `public` schema is managed. Supabase's own schemas (auth, storage, realtime...) are
never touched. Migrations run over a direct/session connection, never at app start-up.
"""

from alembic import context
from alembic_utils.replaceable_entity import register_entities
from sqlalchemy import create_engine, pool

from app.core.config import get_settings
from app.core.db import to_sqlalchemy_url
from app.models import Base
from app.models.db_objects import ENTITIES

config = context.config
target_metadata = Base.metadata
register_entities(ENTITIES)


def include_name(name: str | None, type_: str, _parent_names: object) -> bool:
    """Manage only the public schema."""
    if type_ == "schema":
        return name in (None, "public")
    return True


def _url() -> str:
    settings = get_settings()
    return to_sqlalchemy_url(settings.migration_database_url or settings.database_url)


def run_migrations_offline() -> None:
    context.configure(
        url=_url(),
        target_metadata=target_metadata,
        include_schemas=True,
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
            include_schemas=True,
            include_name=include_name,
            compare_type=True,
        )
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()

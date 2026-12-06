# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Database access: one async SQLAlchemy engine (psycopg 3 driver) over Supabase's pooler.

- `get_engine()` / `get_sessionmaker()` are created once per process and cached (the Pythonic
  singleton). The pool stays tiny: Vercel runs many short-lived instances and Supabase's
  transaction pooler does the real pooling. Prepared statements are off
  (`prepare_threshold=None`), as the transaction pooler requires.
- `transaction(claims)` is the unit of work: one `AsyncSession` and one transaction per request,
  with the caller's role and JWT claims set first, so Row Level Security applies inside the API
  too. Everything commits together or rolls back together.

Only repositories use sessions. Schema changes never happen here: they are Alembic migrations
generated from app.models.
"""

import json
from collections.abc import AsyncIterator, Callable, Mapping
from contextlib import AbstractAsyncContextManager, asynccontextmanager
from functools import lru_cache
from typing import Any, Literal

from sqlalchemy import text
from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

from app.core.config import get_settings

# Postgres roles the API may switch to. Never built from user input.
DbRole = Literal["anon", "authenticated"]
Claims = Mapping[str, Any]
TransactionFactory = Callable[..., AbstractAsyncContextManager[AsyncSession]]

_SET_CLAIMS = text(
    "select set_config('role', :role, true), set_config('request.jwt.claims', :claims, true)"
)


def to_sqlalchemy_url(url: str) -> str:
    """Turn a plain Postgres URL (as Supabase shows it) into one that uses the psycopg 3 driver."""
    for prefix in ("postgresql://", "postgres://"):
        if url.startswith(prefix):
            return "postgresql+psycopg://" + url.removeprefix(prefix)
    return url


@lru_cache
def get_engine() -> AsyncEngine:
    settings = get_settings()
    return create_async_engine(
        to_sqlalchemy_url(settings.database_url),
        pool_size=settings.db_pool_size,
        max_overflow=1,
        pool_pre_ping=True,
        pool_recycle=300,
        connect_args={"prepare_threshold": None},
    )


@lru_cache
def get_sessionmaker() -> async_sessionmaker[AsyncSession]:
    return async_sessionmaker(get_engine(), expire_on_commit=False)


@asynccontextmanager
async def transaction(claims: Claims | None = None) -> AsyncIterator[AsyncSession]:
    """One request = one transaction, with RLS role and claims set for its whole duration.

    No claims = a guest (`anon`). Verified admin claims = `authenticated` with those claims.
    `set_config(..., true)` is the parameterised form of `set local`, so it ends with the
    transaction and never leaks to the next request on the same pooled connection.
    """
    role: DbRole = "authenticated" if claims else "anon"
    async with get_sessionmaker()() as session, session.begin():
        await session.execute(_SET_CLAIMS, {"role": role, "claims": json.dumps(dict(claims or {}))})
        yield session


async def close_engine() -> None:
    """Close pooled connections on shutdown (only if the engine was ever created)."""
    if get_engine.cache_info().currsize:
        await get_engine().dispose()
    get_sessionmaker.cache_clear()
    get_engine.cache_clear()

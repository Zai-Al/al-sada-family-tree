# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""FastAPI dependencies (dependency injection): the single place that builds what endpoints need.

Endpoints declare what they need with these `Annotated` types instead of creating it.
Tests replace them with `app.dependency_overrides[...]`.

- `PublicSessionDep`: a ready guest transaction for ordinary endpoints.
- `TransactionFactoryDep`: the `transaction` function itself, for code that must handle
  connection failures (health check, jobs): it opens the transaction inside its own try/except.

Phase 2 adds `require_admin` (core.auth) and an admin session with verified claims; attach it to
whole routers with `APIRouter(dependencies=[Depends(require_admin)])`.
"""

from collections.abc import AsyncIterator
from typing import Annotated

from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import Settings, get_settings
from app.core.db import TransactionFactory, transaction


async def get_public_session() -> AsyncIterator[AsyncSession]:
    """A request-scoped transaction as a guest (`anon`): RLS only shows public data."""
    async with transaction() as session:
        yield session


def get_transaction_factory() -> TransactionFactory:
    return transaction


SettingsDep = Annotated[Settings, Depends(get_settings)]
PublicSessionDep = Annotated[AsyncSession, Depends(get_public_session)]
TransactionFactoryDep = Annotated[TransactionFactory, Depends(get_transaction_factory)]

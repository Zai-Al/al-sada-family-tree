# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Shared test fixtures. Unit tests never touch a real database: they override dependencies."""

import os
from collections.abc import AsyncIterator, Iterator
from contextlib import asynccontextmanager

import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient

# Required settings for unit tests, set before the app is imported. Local, fake values only.
os.environ.setdefault("DATABASE_URL", "postgresql://postgres:postgres@127.0.0.1:54322/postgres")
os.environ.setdefault("SUPABASE_URL", "http://127.0.0.1:54321")
os.environ.setdefault("APP_ENV", "local")


class FakeSession:
    """Stands in for an AsyncSession in unit tests.

    `fail_on_connect=True`: the connection itself fails. `fail=True`: a query fails.
    """

    def __init__(self, fail: bool = False, fail_on_connect: bool = False) -> None:
        self.fail = fail
        self.fail_on_connect = fail_on_connect

    async def execute(self, *_: object, **__: object) -> "FakeResult":
        if self.fail:
            raise ConnectionError("database unreachable")
        return FakeResult()


class FakeResult:
    def scalar_one(self) -> int:
        return 1


@pytest.fixture
def app() -> FastAPI:
    from app.main import create_app

    return create_app()


@pytest.fixture
def fake_session() -> FakeSession:
    return FakeSession()


@pytest.fixture
def client(app: FastAPI, fake_session: FakeSession) -> Iterator[TestClient]:
    """App with every database dependency replaced by `fake_session`."""
    from app.core.deps import get_public_session, get_transaction_factory

    @asynccontextmanager
    async def _transaction(*_: object, **__: object) -> AsyncIterator[FakeSession]:
        if fake_session.fail_on_connect:
            raise ConnectionRefusedError("database unreachable")
        yield fake_session

    async def _session() -> AsyncIterator[FakeSession]:
        async with _transaction() as session:
            yield session

    app.dependency_overrides[get_public_session] = _session
    app.dependency_overrides[get_transaction_factory] = lambda: _transaction
    with TestClient(app, raise_server_exceptions=False) as test_client:
        yield test_client
    app.dependency_overrides.clear()

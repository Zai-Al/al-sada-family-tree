# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Integration tests against the local Supabase stack (`supabase start`, then `make db-reset`)."""

import json
from collections.abc import AsyncIterator

import httpx
import pytest
from sqlalchemy import text

from app.core.db import close_engine, get_engine, transaction
from app.main import create_app

pytestmark = pytest.mark.integration


@pytest.fixture(autouse=True)
async def fresh_engine() -> AsyncIterator[None]:
    """Each test runs on its own event loop, so the cached engine is closed after each one."""
    yield
    await close_engine()


async def test_health_is_ok_against_the_real_database() -> None:
    transport = httpx.ASGITransport(app=create_app())
    async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.get("/v1/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


async def test_guest_transaction_runs_as_anon() -> None:
    async with transaction() as session:
        role = (await session.execute(text("select current_user"))).scalar_one()
        claims = (
            await session.execute(text("select current_setting('request.jwt.claims', true)"))
        ).scalar_one()
    assert role == "anon"
    assert json.loads(claims) == {}


async def test_claims_transaction_runs_as_authenticated_with_claims() -> None:
    claims = {"sub": "00000000-0000-0000-0000-000000000001", "aal": "aal2"}
    async with transaction(claims) as session:
        role = (await session.execute(text("select current_user"))).scalar_one()
        seen = (await session.execute(text("select auth.jwt() ->> 'aal'"))).scalar_one()
    assert role == "authenticated"
    assert seen == "aal2"


async def test_role_and_claims_do_not_leak_after_the_transaction() -> None:
    async with transaction({"sub": "someone", "aal": "aal2"}):
        pass
    async with get_engine().connect() as conn:
        role = (await conn.execute(text("select current_user"))).scalar_one()
        claims = (
            await conn.execute(text("select current_setting('request.jwt.claims', true)"))
        ).scalar_one()
    assert role == "postgres"
    assert claims in (None, "")

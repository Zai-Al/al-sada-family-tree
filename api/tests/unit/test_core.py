# Copyright (c) 2026 Zainab Alawi. All rights reserved.

import pytest
from fastapi import APIRouter, FastAPI, Response
from fastapi.testclient import TestClient
from pydantic import ValidationError

from app.core.cache import no_store, public_cache
from app.core.config import Settings
from app.core.db import to_sqlalchemy_url
from app.core.errors import register_error_handlers


@pytest.mark.parametrize(
    ("given", "expected"),
    [
        ("postgresql://u:p@h:5432/db", "postgresql+psycopg://u:p@h:5432/db"),
        ("postgres://u:p@h/db", "postgresql+psycopg://u:p@h/db"),
        ("postgresql+psycopg://u:p@h/db", "postgresql+psycopg://u:p@h/db"),
    ],
)
def test_to_sqlalchemy_url_uses_psycopg(given: str, expected: str) -> None:
    assert to_sqlalchemy_url(given) == expected


def test_public_cache_sets_cdn_headers() -> None:
    response = Response()
    public_cache(response, 60)
    assert response.headers["cache-control"] == (
        "public, max-age=0, s-maxage=60, stale-while-revalidate=600"
    )


def test_no_store() -> None:
    response = Response()
    no_store(response)
    assert response.headers["cache-control"] == "no-store"


def test_settings_refuse_to_start_without_database_url(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("DATABASE_URL", raising=False)
    with pytest.raises(ValidationError):
        Settings(_env_file=None)


def test_settings_derive_jwks_url_and_read_version() -> None:
    settings = Settings(_env_file=None)
    assert settings.supabase_jwks_url.endswith("/auth/v1/.well-known/jwks.json")
    assert settings.app_version != "0.0.0"


def test_settings_follow_vercel_env(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("APP_ENV", raising=False)
    monkeypatch.setenv("VERCEL_ENV", "preview")
    assert Settings(_env_file=None).app_env == "preview"


def test_unhandled_error_returns_clean_json_without_stack_trace() -> None:
    app = FastAPI()
    register_error_handlers(app)
    router = APIRouter()

    @router.get("/boom")
    async def boom() -> None:
        raise RuntimeError("secret internal detail")

    app.include_router(router)
    response = TestClient(app, raise_server_exceptions=False).get("/boom")
    assert response.status_code == 500
    body = response.json()
    assert body["error"] == "internal_error"
    assert len(body["id"]) == 12
    assert "secret" not in response.text

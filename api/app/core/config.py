# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Typed settings loaded from environment variables (and `api/.env` locally).

The app refuses to start if a required value is missing. Settings for later phases (Gemini,
Turnstile, Storage, status tokens) are added here when the code that uses them is written;
`api/.env.example` already lists them.
"""

import os
import tomllib
from functools import lru_cache
from pathlib import Path
from typing import Literal

from pydantic import Field, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

AppEnv = Literal["local", "preview", "production"]

_PYPROJECT = Path(__file__).resolve().parents[2] / "pyproject.toml"
# Vercel's VERCEL_ENV values mapped to ours.
_VERCEL_ENVS: dict[str, AppEnv] = {
    "production": "production",
    "preview": "preview",
    "development": "local",
}


def _read_version() -> str:
    """The version lives once, in pyproject.toml."""
    try:
        with _PYPROJECT.open("rb") as f:
            return str(tomllib.load(f)["project"]["version"])
    except (OSError, KeyError, tomllib.TOMLDecodeError):
        return "0.0.0"


def _default_env() -> AppEnv:
    return _VERCEL_ENVS.get(os.environ.get("VERCEL_ENV", ""), "local")


class DatabaseSettings(BaseSettings):
    """Only what Alembic needs, so migrations run without the app's other required settings."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore", populate_by_name=True)

    database_url: str = Field("", alias="DATABASE_URL")
    # Direct or session-pooler URL for Alembic (DDL can't run over the transaction pooler).
    # Empty = use DATABASE_URL (fine locally).
    migration_database_url: str = Field("", alias="MIGRATION_DATABASE_URL")

    @property
    def migration_url(self) -> str:
        url = self.migration_database_url or self.database_url
        if not url:
            raise ValueError("Set MIGRATION_DATABASE_URL or DATABASE_URL to run migrations.")
        return url


class Settings(DatabaseSettings):
    # --- Runtime ---
    app_env: AppEnv = Field(default_factory=_default_env, alias="APP_ENV")
    app_version: str = Field(default_factory=_read_version)
    commit_sha: str = Field("", alias="VERCEL_GIT_COMMIT_SHA")
    cors_origins: str = Field("", alias="CORS_ORIGINS")
    read_only_mode: bool = Field(False, alias="READ_ONLY_MODE")

    # --- Database (required) ---
    database_url: str = Field(alias="DATABASE_URL", min_length=1)
    db_pool_size: int = Field(2, alias="DB_POOL_SIZE", ge=1, le=10)

    # --- Supabase Auth (required) ---
    supabase_url: str = Field(alias="SUPABASE_URL", min_length=1)
    supabase_jwks_url: str = Field("", alias="SUPABASE_JWKS_URL")
    supabase_jwt_audience: str = Field("authenticated", alias="SUPABASE_JWT_AUDIENCE")

    @model_validator(mode="after")
    def _derive_defaults(self) -> "Settings":
        if not self.supabase_jwks_url:
            base = self.supabase_url.rstrip("/")
            self.supabase_jwks_url = f"{base}/auth/v1/.well-known/jwks.json"
        return self

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    @property
    def is_production(self) -> bool:
        return self.app_env == "production"


@lru_cache
def get_settings() -> Settings:
    """One Settings object per process. Raises a clear error if a required value is missing."""
    return Settings()

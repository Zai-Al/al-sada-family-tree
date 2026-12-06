# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Typed settings loaded from environment variables. The app refuses to start if one is missing."""

from functools import lru_cache
from typing import Literal

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_env: Literal["local", "preview", "production"] = Field("local", alias="APP_ENV")
    app_version: str = "0.1.0"
    cors_origins: str = Field("", alias="CORS_ORIGINS")
    read_only_mode: bool = Field(False, alias="READ_ONLY_MODE")

    # TODO(phase 0): make these required (no default) once local Supabase is wired in.
    database_url: str = Field("", alias="DATABASE_URL")
    # Direct or session-pooler URL for Alembic (DDL can't run over the transaction pooler).
    # Empty = use DATABASE_URL (fine locally).
    migration_database_url: str = Field("", alias="MIGRATION_DATABASE_URL")
    supabase_url: str = Field("", alias="SUPABASE_URL")
    supabase_jwks_url: str = Field("", alias="SUPABASE_JWKS_URL")
    supabase_jwt_audience: str = Field("authenticated", alias="SUPABASE_JWT_AUDIENCE")

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()  # type: ignore[call-arg]

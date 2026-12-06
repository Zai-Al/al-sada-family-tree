# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Public health check, also pinged daily by the keep-alive workflow."""

from fastapi import APIRouter

from app.core.config import get_settings
from app.schemas.health import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    settings = get_settings()
    # TODO(phase 0): run a tiny DB query so Supabase never pauses.
    return HealthResponse(status="ok", version=settings.app_version, environment=settings.app_env)

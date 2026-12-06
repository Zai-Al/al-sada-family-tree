# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Schemas for the public health check."""

from typing import Literal

from app.schemas.common import ApiModel


class HealthResponse(ApiModel):
    """No details beyond up/down: this endpoint is public."""

    status: Literal["ok", "degraded"]
    version: str
    environment: str

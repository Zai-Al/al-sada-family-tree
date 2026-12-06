# Copyright (c) 2026 Zainab Alawi. All rights reserved.

from typing import Literal

from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: Literal["ok", "degraded"]
    version: str
    environment: str

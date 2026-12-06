# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Turns unexpected errors into a clean JSON response with an error id (no stack traces)."""

import uuid

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse


def register_error_handlers(app: FastAPI) -> None:
    @app.exception_handler(Exception)
    async def unhandled(_: Request, exc: Exception) -> JSONResponse:
        error_id = uuid.uuid4().hex[:12]
        # TODO(phase 2): log to system_log with error_id, env, version and commit.
        return JSONResponse(status_code=500, content={"error": "internal_error", "id": error_id})

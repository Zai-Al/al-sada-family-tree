# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Turns unexpected errors into a clean JSON response with an error id (no stack traces)."""

import uuid

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from app.core.logging import logger
from app.schemas.common import ErrorResponse


def register_error_handlers(app: FastAPI) -> None:
    @app.exception_handler(Exception)
    async def unhandled(request: Request, exc: Exception) -> JSONResponse:
        error_id = uuid.uuid4().hex[:12]
        # The stack trace goes to the log only, never to the caller.
        logger.error(
            "unhandled error %s on %s %s",
            error_id,
            request.method,
            request.url.path,
            exc_info=exc,
        )
        body = ErrorResponse(error="internal_error", id=error_id)
        return JSONResponse(status_code=500, content=body.model_dump())

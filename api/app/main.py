# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""FastAPI entry point: builds the app, wires CORS and errors, mounts the /v1 routers."""

from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.core.db import close_engine
from app.core.errors import register_error_handlers
from app.core.http import close_http_client
from app.core.logging import configure_logging
from app.routers import admin, assistant, contribute, health, jobs, public, site_settings


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    """Shared clients are created lazily on first use; close them when the process stops."""
    yield
    await close_http_client()
    await close_engine()


def create_app() -> FastAPI:
    configure_logging()
    settings = get_settings()
    docs_on = not settings.is_production

    app = FastAPI(
        title="Al Sada Family API",
        version=settings.app_version,
        docs_url="/docs" if docs_on else None,
        redoc_url="/redoc" if docs_on else None,
        openapi_url="/openapi.json" if docs_on else None,
        lifespan=lifespan,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origin_list,
        allow_credentials=False,
        allow_methods=["GET", "POST", "PATCH", "DELETE"],
        allow_headers=["Authorization", "Content-Type"],
    )
    register_error_handlers(app)

    for router in (
        health.router,
        public.router,
        site_settings.router,
        contribute.router,
        assistant.router,
        admin.router,
        jobs.router,
    ):
        app.include_router(router, prefix="/v1")

    return app


app = create_app()

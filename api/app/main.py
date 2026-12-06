# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""FastAPI entry point: builds the app, wires CORS and errors, mounts the /v1 routers."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.core.errors import register_error_handlers
from app.routers import admin, assistant, contribute, health, jobs, public, site_settings


def create_app() -> FastAPI:
    settings = get_settings()
    docs_on = settings.app_env != "production"

    app = FastAPI(
        title="Al Sada Family API",
        version=settings.app_version,
        docs_url="/docs" if docs_on else None,
        redoc_url="/redoc" if docs_on else None,
        openapi_url="/openapi.json" if docs_on else None,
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

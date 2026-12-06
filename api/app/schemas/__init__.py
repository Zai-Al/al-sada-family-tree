# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Pydantic v2 request/response schemas (DTOs). They are the OpenAPI contract with the web app.

Database tables live in app.models (SQLAlchemy). Endpoints return these schemas, never ORM objects.
"""

# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Shared Pydantic base schemas, reused by every other schema file instead of repeating fields."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ApiModel(BaseModel):
    """Base for every request/response schema.

    `from_attributes=True` lets a schema be built straight from an ORM object
    (`PersonOut.model_validate(person)`), so repositories never copy fields by hand.
    """

    model_config = ConfigDict(from_attributes=True, extra="forbid")


class BilingualText(ApiModel):
    """A text in Arabic and English. Arabic first."""

    ar: str = ""
    en: str = ""


class Timestamps(ApiModel):
    created_at: datetime
    updated_at: datetime


class Page[T](ApiModel):
    """A page of results for list endpoints."""

    items: list[T]
    total: int = Field(ge=0)
    limit: int = Field(ge=1)
    offset: int = Field(ge=0)


class ErrorResponse(ApiModel):
    """Every error the API returns: a short code, plus a log lookup id for server errors."""

    error: str
    id: str | None = None

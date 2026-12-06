# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Scheduled jobs called by GitHub Actions with the JOBS_SECRET header."""

from fastapi import APIRouter

router = APIRouter(prefix="/jobs", tags=["jobs"])

# TODO: add endpoints. Keep them thin: call app.services.*

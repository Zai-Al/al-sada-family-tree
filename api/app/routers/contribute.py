# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Guest requests (add relative, new baby, story/photo/voice) and the contact form."""

from fastapi import APIRouter

router = APIRouter(prefix="/contribute", tags=["contribute"])

# TODO: add endpoints. Keep them thin: call app.services.*

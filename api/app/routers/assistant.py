# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Family Assistant chat and relationship finder."""

from fastapi import APIRouter

router = APIRouter(prefix="/assistant", tags=["assistant"])

# TODO(phase 6): add endpoints. Keep them thin: call app.services.*
# Chat answers are streamed with Server-Sent Events (StreamingResponse, text/event-stream).

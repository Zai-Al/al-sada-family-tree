# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Admin-only routes (2FA required): queue, people, logs, checks, AI, inbox."""

from fastapi import APIRouter

router = APIRouter(prefix="/admin", tags=["admin"])
# TODO(phase 2): add dependencies=[Depends(require_admin)] (core.deps) so every admin route is
# protected in one place.

# TODO: add endpoints. Keep them thin: call app.services.*

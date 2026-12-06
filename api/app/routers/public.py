# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Public reads: people, tree, search, history, archive."""

from fastapi import APIRouter

router = APIRouter(tags=["public"])

# TODO: add endpoints. Keep them thin: call app.services.*
# Public GETs set CDN cache headers with core.cache.public_cache().

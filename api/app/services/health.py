# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Health check logic: is the database reachable?

Reference example of the full path every later endpoint follows:
router (HTTP only) → service (logic) → repository (queries) → core.db (session).
"""

import asyncio

from app.core.config import Settings
from app.core.db import TransactionFactory
from app.core.logging import logger
from app.repositories import health as health_repo
from app.schemas.health import HealthResponse

DB_TIMEOUT_SECONDS = 5.0


async def check(open_transaction: TransactionFactory, settings: Settings) -> HealthResponse:
    """Opens its own guest transaction, so a failed connection is caught here too."""
    try:
        async with asyncio.timeout(DB_TIMEOUT_SECONDS), open_transaction() as session:
            db_ok = await health_repo.ping(session)
    except Exception:  # any failure means "degraded"; the reason goes to the log only
        logger.warning("health check: database unreachable", exc_info=True)
        db_ok = False
    return HealthResponse(
        status="ok" if db_ok else "degraded",
        version=settings.app_version,
        environment=settings.app_env,
    )

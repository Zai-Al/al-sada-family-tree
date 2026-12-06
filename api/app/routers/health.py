# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Public health check, pinged daily by the keep-alive workflow and after every deploy."""

from fastapi import APIRouter, Response, status

from app.core.cache import no_store
from app.core.deps import SettingsDep, TransactionFactoryDep
from app.schemas.health import HealthResponse
from app.services import health as health_service

router = APIRouter(tags=["health"])


@router.get(
    "/health",
    responses={status.HTTP_503_SERVICE_UNAVAILABLE: {"model": HealthResponse}},
)
async def health(
    response: Response, open_transaction: TransactionFactoryDep, settings: SettingsDep
) -> HealthResponse:
    """`200` when the database answers, `503` when it doesn't (so `curl --fail` notices)."""
    result = await health_service.check(open_transaction, settings)
    no_store(response)
    if result.status != "ok":
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
    return result

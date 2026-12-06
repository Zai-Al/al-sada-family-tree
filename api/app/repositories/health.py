# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Queries for the health check."""

from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession


async def ping(session: AsyncSession) -> bool:
    """A tiny query that proves the database answers (and keeps Supabase from pausing)."""
    result = await session.execute(text("select 1"))
    return bool(result.scalar_one() == 1)

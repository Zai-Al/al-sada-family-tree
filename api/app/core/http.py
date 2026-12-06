# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""One shared `httpx.AsyncClient` per process for every outside call (Gemini REST, GitHub,
Vercel, Turnstile, Storage), so connections are reused instead of opened per request."""

from functools import lru_cache

import httpx

TIMEOUT = httpx.Timeout(10.0, connect=5.0)


@lru_cache
def get_http_client() -> httpx.AsyncClient:
    return httpx.AsyncClient(timeout=TIMEOUT, follow_redirects=False)


async def close_http_client() -> None:
    if get_http_client.cache_info().currsize:
        await get_http_client().aclose()
    get_http_client.cache_clear()

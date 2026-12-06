# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Cache headers, written once and reused by every endpoint.

Public GETs use `public_cache()` so Vercel's CDN answers repeat requests without touching the
database. Admin, personal and health responses use `no_store()`.
"""

from fastapi import Response


def public_cache(response: Response, seconds: int, stale: int | None = None) -> None:
    """Let the CDN keep the response for `seconds`, then serve it stale while refreshing."""
    stale = seconds * 10 if stale is None else stale
    response.headers["Cache-Control"] = (
        f"public, max-age=0, s-maxage={seconds}, stale-while-revalidate={stale}"
    )


def no_store(response: Response) -> None:
    response.headers["Cache-Control"] = "no-store"

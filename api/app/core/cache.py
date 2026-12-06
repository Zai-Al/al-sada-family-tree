# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Cache headers for public GET endpoints, written once and reused.

`public_cache(seconds, stale=...)` sets `Cache-Control: public, s-maxage=<seconds>,
stale-while-revalidate=<stale>` so Vercel's CDN serves repeat requests without touching the
database. Never used on admin or personal endpoints. TODO(step 0.4).
"""

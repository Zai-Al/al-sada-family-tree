# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""One shared `httpx.AsyncClient` per process for every outside call (Gemini REST, GitHub,
Vercel, Turnstile, Storage). Created lazily by a cached `get_http_client()`, with sensible
timeouts, so connections are reused instead of opened for each request. TODO(step 0.4).
"""

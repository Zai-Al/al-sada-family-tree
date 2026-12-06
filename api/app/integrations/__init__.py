# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Thin adapters for outside services, called only by services.

Each exposes a few plain async functions so it can be mocked in tests or swapped (e.g.
Supabase Storage → Cloudflare R2) without touching services. Clients are created once
(cached) and HTTP goes through core.http.
"""

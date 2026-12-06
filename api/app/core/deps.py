# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""FastAPI dependencies (dependency injection): the single place that builds what endpoints need.

- `get_settings` (re-exported from core.config)
- `db`: yields the request-scoped `AsyncSession` from core.db `transaction(claims)`
- `require_admin`: verified admin with 2FA (core.auth); attach to whole routers with
  `APIRouter(dependencies=[Depends(require_admin)])` instead of repeating it per endpoint

Tests replace these with `app.dependency_overrides`. TODO(step 0.4).
"""

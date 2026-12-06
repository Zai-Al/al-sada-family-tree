# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Shared Pydantic base schemas, reused by every other schema file instead of repeating fields.

Planned: `ApiModel` (base config: camelCase aliases off, strict), `BilingualText`
(`ar`, `en`), `Timestamps` (`created_at`, `updated_at`), `Page[T]` (paged lists),
`ErrorResponse` (`error`, `id`). `ApiModel` sets `from_attributes=True` so schemas can be built
straight from ORM objects. TODO(step 0.4).
"""

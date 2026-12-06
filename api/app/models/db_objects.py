# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Postgres-only objects that ORMs can't express, declared with alembic_utils so Alembic
autogenerates migrations for them exactly like it does for tables:

- PGExtension: pg_trgm, vector (pgvector), unaccent
- PGFunction: arabic_normalize(), search_people(), cycle check, change_log writer
- PGTrigger: no cycles in parent_links, one current marriage per woman, change_log on every
  family-data table
- PGPolicy: Row Level Security on every table (anon reads approved public data through views,
  guests may only insert submissions, admins need aal2)
- PGView: public views that hide living people's private data

`ENTITIES` is registered in migrations/env.py. TODO(phase 2).
"""

from typing import Any

ENTITIES: list[Any] = []

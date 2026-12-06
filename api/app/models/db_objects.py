# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Postgres-only objects that ORMs can't express, declared with alembic_utils so Alembic
autogenerates migrations for them exactly like it does for tables:

- PGFunction: arabic_normalize(), search_people(), cycle check, change_log writer
- PGTrigger: no cycles in parent_links, one current marriage per woman, change_log on every
  family-data table
- PGPolicy: Row Level Security on every table (anon reads approved public data through views,
  guests may only insert submissions, admins need aal2)
- PGView: public views that hide living people's private data

`ENTITIES` is registered in migrations/env.py, limited to the `public` schema and these five types,
so Supabase's own objects (auth.uid(), storage triggers, vault...) are never seen or dropped.

Not managed here, written by hand in a migration with `op.execute` instead:
- extensions (pg_trgm, vector, unaccent), created in Supabase's `extensions` schema
- table grants (Supabase sets default grants; RLS policies decide what each role sees)

TODO(phase 2).
"""

from typing import Any

ENTITIES: list[Any] = []

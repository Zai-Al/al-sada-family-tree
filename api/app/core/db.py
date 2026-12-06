# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Database access: one async SQLAlchemy engine (psycopg 3 driver) over Supabase's pooler.

- `get_engine()` / `get_sessionmaker()` are created once per process and cached (the Pythonic
  singleton). The pool stays tiny: Vercel runs many short-lived instances and Supabase's
  transaction pooler does the real pooling. Prepared statements are off
  (`prepare_threshold=None`), as the transaction pooler requires.
- `transaction(claims)` is the unit of work: one `AsyncSession` and one transaction per request,
  with the caller's role and JWT claims set first (`set local role ...`,
  `set local request.jwt.claims = ...`), so Row Level Security applies inside the API too.
  Everything commits together or rolls back together.

Only repositories use sessions. Schema changes never happen here: they are Alembic migrations
generated from app.models. TODO(step 0.4): engine, sessionmaker, transaction(claims).
"""


def to_sqlalchemy_url(url: str) -> str:
    """Turn a plain Postgres URL (as Supabase shows it) into one that uses the psycopg 3 driver."""
    for prefix in ("postgresql://", "postgres://"):
        if url.startswith(prefix):
            return "postgresql+psycopg://" + url.removeprefix(prefix)
    return url

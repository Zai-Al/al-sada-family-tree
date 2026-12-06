# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Load supabase/seed.sql (generated fake data) into the LOCAL database after migrations.

Runs from api/ with `uv run python ../scripts/load_seed.py` (needs psycopg from the API's
environment). Refuses to run unless the seed has the fake-data header and the URL is local.
"""

import os
import sys
from pathlib import Path

import psycopg

SEED = Path(__file__).resolve().parent.parent / "supabase" / "seed.sql"
HEADER = "-- GENERATED FAKE DATA"
LOCAL_HOSTS = ("127.0.0.1", "localhost")


def main() -> int:
    url = os.environ.get("DATABASE_URL", "postgresql://postgres:postgres@127.0.0.1:54322/postgres")
    if not any(f"@{host}" in url for host in LOCAL_HOSTS):
        print("Refusing: the seed only goes into a local database.", file=sys.stderr)
        return 1
    sql = SEED.read_text(encoding="utf-8")
    if not sql.startswith(HEADER):
        print(f"Refusing: {SEED.name} must start with '{HEADER}'.", file=sys.stderr)
        return 1
    with psycopg.connect(url, autocommit=True) as conn:
        conn.execute(sql.encode())  # whole file in one call; it holds fake data only
    print(f"Loaded {SEED.name}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

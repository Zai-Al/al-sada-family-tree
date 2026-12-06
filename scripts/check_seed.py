# Copyright (c) 2026 Zainab Alawi. All rights reserved.
"""Fails if supabase/seed.sql does not start with the fake-data header (run in CI and pre-commit)."""

import sys
from pathlib import Path

HEADER = "-- GENERATED FAKE DATA"
seed = Path(__file__).resolve().parent.parent / "supabase" / "seed.sql"

if not seed.exists():
    sys.exit(0)
first_line = seed.read_text(encoding="utf-8").splitlines()[:1]
if first_line != [HEADER]:
    sys.exit(f"{seed}: first line must be '{HEADER}'. Seed data must be generated and fake.")
print("seed.sql header OK")

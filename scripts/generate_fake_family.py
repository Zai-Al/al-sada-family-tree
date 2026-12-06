# Copyright (c) 2026 Zainab Alawi. All rights reserved.
"""Generates supabase/seed.sql: ~300 obviously fictional people («شخص تجريبي ١», "Test Person 1").

Covers the tricky cases: several spouses, a widow who remarried, a person with only a mother,
very old ancestors, living people. Output starts with '-- GENERATED FAKE DATA'.
TODO(phase 2): write once the schema exists. Usage: python scripts/generate_fake_family.py > supabase/seed.sql
"""

HEADER = "-- GENERATED FAKE DATA"

if __name__ == "__main__":
    print(HEADER)
    print("-- Copyright (c) 2026 Zainab Alawi. All rights reserved.")
    print("-- TODO: fake people, names, links and marriages.")

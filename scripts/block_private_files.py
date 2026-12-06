# Copyright (c) 2026 Zainab Alawi. All rights reserved.
"""Pre-commit guard: refuses to commit private files even if someone force-adds them.

Usage (lefthook passes the staged files): python scripts/block_private_files.py <files...>
"""

import fnmatch
import sys

BLOCKED = [
    "private-notes/*", "private/*", "notes/*",
    "CLAUDE.md", "CLAUDE.local.md", "HANDOVER.md", ".claude/*", "AGENTS.md", ".cursor/*", "*.local.md",
    ".env", "*/.env", ".env.*", "*/.env.*",
    "*.xlsx", "*.xls", "*.csv", "*.dump", "*.backup", "*.sql.gz", "*.age",
    "web/src/fonts/*.ttf", "web/src/fonts/*.otf", "web/src/fonts/*.woff*",
]
ALLOWED = ["*.env.example"]

bad = [
    f for f in sys.argv[1:]
    if any(fnmatch.fnmatch(f, p) for p in BLOCKED) and not any(fnmatch.fnmatch(f, a) for a in ALLOWED)
]
if bad:
    print("Refusing to commit private files:\n  " + "\n  ".join(bad))
    sys.exit(1)

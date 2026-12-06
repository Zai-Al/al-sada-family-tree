# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""One logger for the whole API.

Phase 2 adds `system_log` rows (level, message, route, environment, version, commit SHA,
request id) next to the console output; callers keep using `logger` unchanged.
"""

import logging

logger = logging.getLogger("alsada.api")


def configure_logging() -> None:
    """Console output with the level first (Vercel shows stdout/stderr in its logs). Idempotent."""
    if logger.handlers:
        return
    handler = logging.StreamHandler()
    handler.setFormatter(logging.Formatter("%(levelname)s %(name)s: %(message)s"))
    logger.addHandler(handler)
    logger.setLevel(logging.INFO)
    logger.propagate = False

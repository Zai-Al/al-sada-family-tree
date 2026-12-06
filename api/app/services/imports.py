# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Excel import with preview and validation (pandas).

Parsing is CPU-heavy, so it runs in a worker thread (anyio.to_thread) and never blocks the
event loop. TODO(phase 7).
"""

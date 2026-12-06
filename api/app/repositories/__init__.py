# Copyright (c) 2026 Zainab Alawi. All rights reserved.

"""Database queries per table group (SQLAlchemy 2.0). The only layer that touches the database.

Plain async functions that take an `AsyncSession` first. Raw SQL (`text()`) only where it is
clearer than the ORM, e.g. recursive tree queries.
"""

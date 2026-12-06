# 1. Separate web app and API in one repository

- Status: accepted (5 Dec 2026)

## Context
The owner prefers separate front-end and back-end services, as in earlier projects, and everything must run on free tiers.

## Decision
Next.js web app and Python FastAPI API as two Vercel projects in one repository (`web/`, `api/`, `supabase/`). The web app has no database access; the API is the only door to data.

## Consequences
Two deploys and a generated API client to keep in step (checked in CI), in exchange for a clear boundary and independent rollbacks.

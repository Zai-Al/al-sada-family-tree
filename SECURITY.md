# Security

## Reporting a problem

If you find a security issue, please do **not** open a public issue. Use GitHub's
[private vulnerability reporting](../../security/advisories/new) on this repository instead.
I will reply as soon as I can.

## What is in scope

- `web/` (Next.js site) and `api/` (FastAPI service)
- the database rules in `api/app/models/` and `api/migrations/`
- the GitHub Actions workflows in `.github/workflows/`

## What this repo never contains

Real family data, secrets or keys, database dumps, or private notes. If you ever see any of
these in the repo or its history, please report it privately so it can be removed and rotated.

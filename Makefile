# Copyright (c) 2026 Zainab Alawi. All rights reserved.
#
# One-word commands for local work. Needs Docker running for the database.

.PHONY: help setup dev db-start db-stop db-reset db-test migration migrate migrate-down seed seed-load api web test lint api-client

help:            ## list commands
	@grep -E '^[a-z-]+:.*##' $(MAKEFILE_LIST) | awk -F':.*## ' '{printf "  %-12s %s\n", $$1, $$2}'

setup:           ## install everything once (web + api + git hooks)
	cd web && pnpm install
	cd api && uv sync
	lefthook install

db-start:        ## start local Supabase (Docker)
	supabase start

db-stop:         ## stop local Supabase
	supabase stop

db-reset:        ## rebuild local DB: empty database -> Alembic migrations -> fake seed
	supabase db reset --no-seed
	$(MAKE) migrate
	$(MAKE) seed-load

migration:       ## generate a migration from model changes: make migration name="add nickname"
	@test -n "$(name)" || (echo 'usage: make migration name="what changed"'; exit 1)
	cd api && uv run alembic revision --autogenerate -m "$(name)"

migrate:         ## apply all migrations to the local database
	cd api && uv run alembic upgrade head

migrate-down:    ## undo the last migration (local only)
	cd api && uv run alembic downgrade -1

db-test:         ## pgTAP database tests
	supabase test db

seed:            ## regenerate the fake seed file
	python3 scripts/generate_fake_family.py > supabase/seed.sql

seed-load:       ## load the fake seed into the local database
	cd api && uv run python ../scripts/load_seed.py

api:             ## run the API on :8000
	cd api && uv run fastapi dev app/main.py --port 8000

web:             ## run the web app on :3000
	cd web && pnpm dev

dev: db-start    ## database + API + web together
	$(MAKE) -j2 api web

test:            ## all unit tests
	cd api && uv run pytest -m "not integration"
	cd web && pnpm test

lint:            ## all linters
	cd api && uv run ruff check . && uv run ruff format --check . && uv run mypy app
	cd web && pnpm lint && pnpm format:check && pnpm typecheck

api-client:      ## regenerate the typed API client for the web app
	./scripts/gen_api_client.sh

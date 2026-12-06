# supabase: local stack, rule tests and fake seed

The Supabase CLI runs the **local** Postgres, Auth, Storage and Studio in Docker, runs the pgTAP tests,
and holds the generated fake seed. **Schema changes are not made here:** they are Alembic migrations
generated from the SQLAlchemy models in `api/app/models/` (see `api/README.md`).

- `config.jsonc`: local stack settings. Changed from the defaults: seed off (loaded after Alembic), sign-ups off
  (admins only), passwords ≥ 12 characters with letters and digits, authenticator codes (TOTP) on, Realtime and
  Edge Functions off. Production settings are made in the Supabase dashboard (step 0.10).
- The local stack binds to all network interfaces with well-known keys and an open Studio: run it on trusted
  networks only, and `supabase stop` when done.
- `tests/`: pgTAP tests (`supabase test db`) that prove the data rules, whatever wrote the schema.
- `seed.sql`: **generated fake data only** (`make seed`). It must start with `-- GENERATED FAKE DATA`;
  CI fails otherwise. Real family data never enters this repo. Loaded after migrations by `make seed-load`.
- Never edit production tables by hand in the dashboard. Change a model and generate a migration instead.

```bash
supabase start        # local Postgres, Auth, Storage, Studio (Docker)
make db-reset         # empty database -> Alembic migrations -> fake seed
supabase test db      # run pgTAP tests
supabase stop
```

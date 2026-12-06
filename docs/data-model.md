# Data model (first draft)

`site_settings` (one row, dynamic branding + home text, AR + EN), `people`, `names` (AR + EN), `parent_links`,
`marriages`, `places` (country → city), `branches` (Bahrain, Kuwait, Basra), `media`, `stories`, `translations`,
`submissions`, `inbox_messages`, `admins` + `roles`, `change_log`, `system_log`, `check_runs`, `kb_chunks`, `guide_qas`.

## Where the schema lives

SQLAlchemy models in `api/app/models/`; RLS policies, triggers, functions and views in
`api/app/models/db_objects.py` (`alembic_utils`). Alembic generates and applies the migrations.

## Rules enforced in Postgres

- At most one father and one mother per person (`unique (child_id, parent_role)`).
- No person can be their own ancestor (cycle trigger).
- Marriages have `status` (married, widowed, divorced) and dates; a woman has at most one current marriage; a man may have several.
- A child records which wife is the mother.
- Every change to family data writes to `change_log`.
- Living people (no death date, born under 100 years ago) are hidden in public views unless marked public.

-- Copyright (c) 2026 Zainab Alawi. All rights reserved.
--
-- Every table in `public` must have Row Level Security on. A table without it would be readable and
-- writable by any role that has grants on it, so this test catches a forgotten policy setup the moment
-- a migration adds a table.
-- alembic_version is skipped for now: it gets RLS in the first real migration (Phase 1).

begin;
select plan(1);

select is_empty(
  $$
    select c.relname::text
    from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public'
      and c.relkind in ('r', 'p')
      and not c.relrowsecurity
      and c.relname <> 'alembic_version'
  $$,
  'every table in public has Row Level Security enabled'
);

select * from finish();
rollback;

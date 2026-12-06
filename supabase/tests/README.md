# pgTAP tests

Run with `supabase test db` (CI: the Database workflow).

- `rls_enabled_test.sql`: every table in `public` has Row Level Security on.

Planned (Phase 2): a second father is rejected; a cycle is rejected; anon cannot read a living
person's birth date; guests can only insert into `submissions`; an admin without 2FA cannot write;
anyone can read `site_settings`, only an aal2 admin can change it.

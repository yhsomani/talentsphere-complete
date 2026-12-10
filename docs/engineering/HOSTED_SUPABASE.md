# Hosted Supabase adapter

> Moved here from `supabase/hosted/README.md` on 2026-11-26. The SQL files it describes stay in `supabase/hosted/`.

The repo's migrations assume a plain PostgreSQL where `pnpm db:migrate` runs. The runner refuses hosted Supabase on purpose, so a hosted project is built by hand in this order:

1. `supabase/migrations/00001_*.sql`
2. `supabase/hosted/01_org_aliases.sql` (alias views for the membership table)
3. `supabase/migrations/00002` through `00053`, in order, unchanged
4. `supabase/migrations/00054_repoint_auth_users_foreign_keys.sql` (points foreign keys at `public.users`; the API issues its own sessions, so `auth.users` never holds accounts)
5. `supabase/hosted/02_data_api_lockdown.sql` (removes the Data API's access for `anon` and `authenticated`)
6. Record each applied file in `schema_migrations(filename, checksum)` with the sha256 of the repo file.

Status as applied on 2026-10-23 (project `qidckctwrkxyiwworchd`, all tables empty): 00001-00055, the alias views and `02_data_api_lockdown.sql` (including its additions) are applied, and `schema_migrations` holds a row per file.

**Behind the repository (checked 2026-11-30; migration count updated 2026-12-10).** The repository now has 68 migrations: `supabase/migrations` also holds 00067 (audit-log filter indexes) and 00068 (job-alert uniqueness and cascade indexes), added after the check below. 00056 to 00068 (application-draft resume key, connections pair index, password reset, files, skill signals, experience level, certificate enrolment, challenge skills, moderation people, import batches, career goals, audit-log filter indexes, job-alert uniqueness) are not recorded here as applied to the hosted project, and the procedure above lists files only to 00054. `deploy/oracle/NEW_SUPABASE_PROJECT.md` also says to stop until the adapter is complete. Treat the hosted database as not matching the code until this page records a ledger head equal to the latest repository migration (GAP-021, roadmap R-13).

Caveats: 00001-00038 were applied by an earlier session in grouped batches and their SQL was not re-read, so their ledger checksums record the repo files, not proof of byte-identical SQL. 00039-00054 were applied one file at a time with comment lines removed; the SQL statements are the repo's. Hosted RLS isolation (two-user test) and a restore drill are still unproven (#46, #47).

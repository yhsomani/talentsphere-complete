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

## Hosted Supabase migration gate and dependency audit

_Former file: `docs/engineering/HOSTED_SUPABASE_MIGRATION_GATE.md`._

Source cross-check: `431c425a`, 2026-10-23. **The ordinary `pnpm db:migrate`
runner must not be used against hosted Supabase.** It prepares local compatibility
objects, including `auth.users`, `auth.uid()` and `auth.jwt()`, and explicitly
refuses the hosted identity footprint. Hosted Auth objects belong to the platform.

### What is known, and what is not

The steps above exist as files in this repository. That does not establish that the
complete sequence has run, or that it is safe on a database with data. The state recorded
above is from 2026-10-23, not a current observation. Older audit reports describe an
earlier, empty project.

The named historical target is `talentsphere-production`, project
`qidckctwrkxyiwworchd`, Mumbai (`ap-south-1`). Validate the intended target and
current schema/ledger before any action; never infer current state from these
snapshots or mark equivalent objects applied without the matching checksums.

### Static dependency audit

From the repository root:

```sh
node scripts/audit-hosted-supabase-migrations.mjs
```

This reads checked-in migrations without a database connection and writes JSON
to stdout. Exit 1 is expected while historical SQL refers to `auth.users`,
`auth.uid()` or `auth.jwt()`. The report lists identity references, RLS declarations,
privileged functions and public views. It is a dependency signal, not a test of
current grants or authorization. Migration 00054 fixes historical foreign keys;
it does not remove old file references or make Fastify tokens Supabase identities.

### Release prerequisites

1. Review all ordered migration/bootstrap dependencies and the hosted adapter.
   Preserve historical SQL/checksums and the local migration path.
2. Keep the existing Fastify identity boundary explicit: application users are
   in `public.users`. Do not insert synthetic platform Auth users or replace
   provider-managed functions. Changes of identity authority require approval.
3. Rehearse the complete additive sequence on a disposable managed project,
   including clean and populated upgrades, foreign keys, alias views and ledger.
4. Review grants, RLS, privileged functions and views. Deny unintended Data API
   access for `anon`/`authenticated`; test actual two-user/two-organization reads
   and forged-owner mutations. API checks remain mandatory with a privileged DB
   connection. An empty advisor result is not acceptance evidence.
5. Configure only server-side `DATABASE_URL`; the API config checks the expected
   `SUPABASE_PROJECT_REF` and `sslmode=verify-full` when that ref is configured.
   Account for the session-scoped single-writer lease when choosing connectivity.
6. Verify backup/restore, restart, concurrent writes, application workflows and
   rollback/forward recovery before enabling Oracle traffic or real users.

# Hosted Supabase

> **Not the launch path.** The launch database is PostgreSQL on the Oracle host (owner decision 2026-12-24, [ADR-054](DECISIONS.md#adr-054--owner-decisions-before-launch-age-kept-records-database-and-alerts)), so the hosted project is not brought up to date. If that decision changes, GAP-021 returns. This page is the only one about it: what was applied, what is missing, and what must be proven first. The SQL files are in `supabase/hosted/`.

The hosted project is `talentsphere-production`, reference `qidckctwrkxyiwworchd`, in Mumbai (`ap-south-1`). No other Supabase project is supported.

## Building the hosted schema

The repo's migrations assume a plain PostgreSQL where `pnpm db:migrate` runs. The runner refuses hosted Supabase on purpose, so a hosted project is built by hand in this order:

1. `supabase/migrations/00001_*.sql`
2. `supabase/hosted/01_org_aliases.sql` (alias views for the membership table)
3. `supabase/migrations/00002` through `00053`, in order, unchanged
4. `supabase/migrations/00054_repoint_auth_users_foreign_keys.sql` (points foreign keys at `public.users`; the API issues its own sessions, so `auth.users` never holds accounts)
5. `supabase/hosted/02_data_api_lockdown.sql` (removes the Data API's access for `anon` and `authenticated`)
6. Record each applied file in `schema_migrations(filename, checksum)` with the sha256 of the repo file.

Status as applied on 2026-10-23 (project `qidckctwrkxyiwworchd`, all tables empty): 00001-00055, the alias views and `02_data_api_lockdown.sql` (including its additions) are applied, and `schema_migrations` holds a row per file.

**Behind the repository (checked 2026-11-30; migration count updated 2026-12-24).** The repository now has 71 migrations: `supabase/migrations` also holds 00067 (audit-log filter indexes), 00068 (job-alert uniqueness and cascade indexes), 00069 (identity keys and access rules), 00070 (sign-in history) and 00071 (foreign-key indexes), added after the check below. 00056 to 00071 (application-draft resume key, connections pair index, password reset, files, skill signals, experience level, certificate enrolment, challenge skills, moderation people, import batches, career goals, audit-log filter indexes, job-alert uniqueness, identity keys, sign-in history, foreign-key indexes) are not recorded here as applied to the hosted project, and the procedure above lists files only to 00054. Treat the hosted database as not matching the code until this page records a ledger head equal to the latest repository migration (GAP-021, roadmap R-13).

Caveats: 00001-00038 were applied by an earlier session in grouped batches and their SQL was not re-read, so their ledger checksums record the repo files, not proof of byte-identical SQL. 00039-00054 were applied one file at a time with comment lines removed; the SQL statements are the repo's. Hosted RLS isolation (two-user test) and a restore drill are still unproven (#46, #47).

## Hosted Supabase migration gate and dependency audit

Source cross-check: `431c425a`, 2026-10-23. **The ordinary `pnpm db:migrate`
runner must not be used against hosted Supabase.** It prepares local compatibility
objects, including `auth.users`, `auth.uid()` and `auth.jwt()`, and explicitly
refuses the hosted identity footprint. Hosted Auth objects belong to the platform.

### What is known, and what is not

The steps above exist as files in this repository. That does not establish that the
complete sequence has run, or that it is safe on a database with data. The state recorded
above is from 2026-10-23, not a current observation. Older audit reports describe an
earlier, empty project.

Validate the intended target and current schema/ledger before any action; never infer current state from these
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
7. Keep one API process until its in-memory read model is gone (ADR-015), as on any host.

### Running the app against it

Only after every prerequisite above is met. `deploy/oracle/compose.supabase.yaml`
runs the API and worker without a local PostgreSQL. Both use the same server-only
`DATABASE_URL`. The web app needs no Supabase key and no database password: never
give it either as a Vite variable.

```dotenv
# Placeholders. Take the real URI from the project's Connect dialog.
DATABASE_URL=postgresql://postgres:REPLACE_ME@db.qidckctwrkxyiwworchd.supabase.co:5432/postgres?sslmode=verify-full
```

The direct database address is IPv6 only. If the host cannot reach it, use the
Supabase **session** pooler with the host name that Supabase shows and the user
`postgres.qidckctwrkxyiwworchd`. The server refuses a connection string for another
project, and the certificate and host name are checked.

```sh
docker compose --env-file deploy/oracle/.env -f deploy/oracle/compose.supabase.yaml config --quiet
```

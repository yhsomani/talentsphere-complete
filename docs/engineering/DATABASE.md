
# Database and persistence

> **Status.** Living document: the schema in the migrations and how the code uses it. The hosted database is described in [HOSTED_SUPABASE.md](HOSTED_SUPABASE.md).

Source cross-check: `431c425a`, 2026-10-23; counts, the relationship row, the
durability and erasure sentences, the ER diagram, unused tables and identity keys
re-checked against `466ba74`, 2026-11-30 (documentation audit; the unused-table list and the erasure paragraph were re-checked against `0a73fc6` on 2026-12-08; open database
problems are in the [gap register](../governance/GAP_REGISTER.md) §2.2). This is a source/storage reference,
not a claim about an applied database. The schema is the ordered SQL in
[supabase/migrations](../../supabase/migrations); the API does not use every table.

## Ownership and relationships

[createStorage](../../apps/api/src/storage/index.ts) chooses PostgreSQL by default,
or memory for tests unless overridden. PostgreSQL failure does not silently fall
back to memory. `PgCoreStore` loads its tables before the API accepts traffic.
A retained connection holds `pg_try_advisory_lock(718201, 1)`; a second API writer
is refused. A lost lock connection makes traffic fail until restart. Transaction
pooling cannot be assumed compatible with this session-scoped lease.

| Store | Persisted records / relationship | Read/write behavior |
| --- | --- | --- |
| [core-store.ts](../../apps/api/src/storage/core-store.ts) | `users` → `profiles`; organizations → `org_memberships`; jobs → `job_skills`; applications → `application_evidence`; evidence → `evidence_skills`, `skill_signals`; `import_batches` (00065, TS-08); work histories → references/email challenges; threads → participants/messages; notifications/preferences; `revoked_sessions` | Boot-hydrated Maps; `persist` commits operations then updates read model |
| [account-store.ts](../../apps/api/src/storage/account-store.ts) | `user_settings`, `data_export_requests`, keyed by account | SQL-backed settings/export history. `byo_ai_key` is no longer written or read, and the hourly sweep empties it (ADR-056) |
| [erasure-store.ts](../../apps/api/src/storage/erasure-store.ts) | `data_erasure_requests`, account relationship | Request/status/cancel/complete; account-row locking serializes requests |
| [saved-search-store.ts](../../apps/api/src/storage/saved-search-store.ts) | `saved_searches` owned by user | Owner-scoped CRUD |
| [job-alert-store.ts](../../apps/api/src/storage/job-alert-store.ts) | `job_alerts` joins user, saved search and job | Alerts from one publish are inserted in one statement; an alert whose saved search was deleted meanwhile is skipped. Owner-scoped list and mark-read; erasure deletes the owner's rows |
| [career-goal-store.ts](../../apps/api/src/storage/career-goal-store.ts) | `career_goals`, one per user (00066) | SQL is the source of truth (no read model, TPD-05). Owner-scoped get, set (replace keeps when it was first set) and clear; erasure deletes the row |
| [file-store.ts](../../apps/api/src/storage/file-store.ts) | `files` owned by user (cascade on account delete) | Metadata only; the bytes are in the `ObjectStore` under `storage_key`. Erasure deletes each stored object first and its row only once that worked, so a failed delete keeps the key and is retried (GAP-230, ADR-045) |
| [password-reset-store.ts](../../apps/api/src/storage/password-reset-store.ts) | `password_reset_tokens` owned by user (cascade on account delete) | Only token hashes. `claim` marks a token used in one statement, so a link works once; erasure deletes the rows (ADR-019) |
| [saved-job-store.ts](../../apps/api/src/storage/saved-job-store.ts) | `saved_jobs` joins user/job | Database uniqueness prevents duplicate bookmarks |
| [application-draft-store.ts](../../apps/api/src/storage/application-draft-store.ts) | `application_drafts`, `application_draft_versions` keyed by candidate profile and job | Draft write and version snapshot in one transaction; a stale `previousVersion` is a `CONFLICT`. The `resume_id` foreign key was dropped (00056) while resumes were in memory; resumes are durable since ADR-038 but the key is not restored (existing draft rows are unchecked), so the API's ownership check stays the guard. Deleting a résumé clears it from open drafts (`detachResume`) |
| [connection-store.ts](../../apps/api/src/storage/connection-store.ts) | `connections` between two users | Write-through: SQL first, then the in-memory read model, which is rebuilt from the table at boot. Respond and withdraw are optimistic on `updated_at` (stale write is a `CONFLICT`). One open (pending or accepted) row per unordered pair (00057); closed rows stay as history. Erasure deletes rows the person sent or received |
| [portfolio-store.ts](../../apps/api/src/storage/portfolio-store.ts) | `portfolio_projects` with their skills, evidence links and media (00011) | Write-through: one transaction saves the project and replaces its child rows, then the in-memory read model, which is rebuilt from the tables at boot. A project may link only canonical skills and its owner's own evidence; media ids are issued by the server. Delete cascades; erasure deletes the owner's projects |
| [lms-store.ts](../../apps/api/src/storage/lms-store.ts) | `courses`, `course_skills`, `course_modules`, `lessons`, `course_enrollments`, `lesson_progress`, `course_certificates`, `certificate_revocations` (00005, 00021, 00062) | Write-through: SQL first, then the in-memory read model, which is rebuilt from the tables at boot. A lesson's progress, the enrolment it updates and any certificate it earns are written in one transaction; the completion evidence is written just before through `persist()`. A course may link only canonical skills. Erasure deletes the learner's enrolments and progress; their certificates stay verifiable with the enrolment link set to NULL (00062). XP and learning-impact records are still in memory |
| [challenge-store.ts](../../apps/api/src/storage/challenge-store.ts) | `challenges` with `challenge_skills`, `assessment_sessions`, `challenge_submissions` (00004, 00063) | Write-through: SQL first, then the in-memory read model, which is rebuilt from the tables at boot, so an open AI_PROHIBITED session still blocks AI assistance after a restart. A submission and the session it closes are written in one transaction; submissions are write-only (the evidence cites their id). A challenge may link only canonical skills. Erasure deletes the candidate's sessions and submitted code. XP awards are still in memory |
| [moderation-store.ts](../../apps/api/src/storage/moderation-store.ts) | `moderation_reports`, `moderation_appeals` (00017, 00064) | Write-through: SQL first, then the in-memory read model, which is rebuilt from the tables at boot. People on both tables are user ids (00064, matching the RLS policies). An upheld appeal and the report it reverses are written in one transaction, and so are a suspension from the admin console and its report (`moderationReport` in `core-store.ts`). Each step of a case also writes an `admin_audit_logs` row in its transaction (GAP-305). Pending permanent-ban proposals (BR-068) stay in memory, so after a restart a ban must be proposed again. Erasure keeps the records, and the hourly sweep later clears the reporter's text (BR-273); appeals have no decision (GAP-233) |
| [interview-store.ts](../../apps/api/src/storage/interview-store.ts) | `interview_questions`, `interview_assessments`, `interview_scorecards`, `interview_ai_feedbacks` (00026) | SQL first, then the in-memory read model, loaded at boot. The feature is parked, but the tables are still loaded |
| [salary-store.ts](../../apps/api/src/storage/salary-store.ts) | `salary_reports` (00023) | SQL first, then the in-memory read model, loaded at boot. The feature is parked, but the table is still loaded. Erasure deletes the person's reports |
| [resume-store.ts](../../apps/api/src/storage/resume-store.ts) | `resumes`, `resume_exports` (00009) | Write-through (ADR-038): SQL first, then the read model rebuilt at boot. A resume row is replaced only by its owner; exports are append-only, and deleting one only sets `status` and `deleted_at`. Deleting a résumé removes its row, and its exports cascade (GAP-309). Erasure deletes the owner's résumés; exports cascade |
| [skill-freshness-store.ts](../../apps/api/src/storage/skill-freshness-store.ts) | `skill_freshness` (00025), one row per candidate profile and skill | Write-through (ADR-040); upsert on the unique pair. Erasure deletes the candidate's rows and their `skill_freshness_history` |
| [skill-relationship-store.ts](../../apps/api/src/storage/skill-relationship-store.ts) | `skill_relationships` (00002) between canonical skills | Write-through insert (ADR-040); a duplicate source, target and kind is refused in the domain before the unique key is reached |
| [admin-audit-store.ts](../../apps/api/src/storage/admin-audit-store.ts) | `admin_audit_logs` | Append and filtered list; distinct from observability's in-memory sink. Admin actions, account-security changes (ADR-037) and every application move (ADR-038) are rows here, the last two written inside the core transaction |
| [sign-in-event-store.ts](../../apps/api/src/storage/sign-in-event-store.ts) | `sign_in_events` (00070), account relationship when the email has one | Insert, a person's own entries for their export, and deletes for retention and erasure (ADR-056) |
| [feature-flag-store.ts](../../apps/api/src/storage/feature-flag-store.ts) | `feature_flags` | SQL list/get/upsert; maintenance mode is the flag `SYSTEM_MAINTENANCE` |
| [billing-store.ts](../../apps/api/src/storage/billing-store.ts) | `subscriptions`, `invoices`, `entitlements`, `billing_events`, `stripe_customers` | Transactional state/event writes and customer ownership mapping |
| [background-jobs.ts](../../packages/domain/src/background-jobs.ts) | `background_jobs` | Injected query boundary; enqueue, leased claim, completion/failure, cancellation and retention |

`worker_health` (00049) holds one heartbeat, written by the worker and read by admin diagnostics; it has no store file of its own. Besides tables, the migrations create one function, `is_message_thread_participant` (00047), and one view, `public_certificate_verifications` (00021).

User IDs and profile IDs are different: applications/evidence and messaging often
refer to profile IDs, while billing/settings use account IDs. Check the actual
foreign key and handler lookup before joining them. Migration 00043 aligns core
persistence; 00047–00048 repair selected private-data policies; 00052–00053 add
billing persistence and harden grants; 00054 repoints historical `auth.users`
foreign keys to application-owned `public.users`.

## Transactions, reads and failure recovery

`persist(...CoreOp[])` in `apps/api/src/server.ts` rejects guarded records already
being written or whose `base` object is stale. `PgCoreStore.commit` rechecks
important database columns and writes in one transaction. Only after COMMIT does
`applyToReadModel` update Maps and indexes. Unique violations become 409 conflicts;
foreign-key/check/data errors become validation failures. A failed commit leaves
the read model unchanged. Direct SQL changes to hydrated records need an API
restart; dedicated SQL-backed stores have their own read behavior.

This is a single-writer architecture, not a distributed cache. The core transaction
does not automatically include dedicated stores, Stripe calls or queued jobs.
The three emails a person waits for (reset link, work-email code, reference
invitation) are the exception: their job is written in the transaction that saves
what they carry (`queueJob` in `storage/core-store.ts`, `create` in
`storage/password-reset-store.ts`). Every other event has no consumer today:
`dispatchJob` queues it after the commit, logs an enqueue failure, and may lose it.

Long-tail modules (XP, learning impact,
analytics, reputation and intelligence) retain Maps even
where SQL tables exist. Courses, enrolments, progress, certificates, challenges,
sessions and submissions are durable through `lms-store.ts` and `challenge-store.ts`
(plan TS-03); XP awarded by those flows is still in memory. See the
[route inventory](API_CONTRACTS.md#complete-static-endpoint-index).

## Core schema (ER diagram, as built at `466ba74`)

Solid lines are foreign keys; dotted lines are references with **no** foreign key.
Columns named `user_id` that hold a profile id are labelled `=profile`. Lessons,
modules, challenges, portfolio, moderation and the unused tables are left out for
readability; read the SQL for them.

```mermaid
erDiagram
  users ||--o| profiles : "profiles.user_id UNIQUE, RESTRICT (00069)"
  users ||--o{ org_memberships : "user_id RESTRICT (00069)"
  organizations ||--o{ org_memberships : "org_id CASCADE"
  organizations ||--o{ jobs : "org_id RESTRICT (00069)"
  jobs ||--o{ job_skills : "job_id CASCADE"
  skills ||--o{ job_skills : "skill_id CASCADE"
  jobs ||--o{ job_applications : "job_id CASCADE"
  profiles ||--o{ job_applications : "candidate_id CASCADE"
  job_applications ||--o{ application_evidence : "CASCADE"
  evidence ||--o{ application_evidence : "CASCADE"
  profiles ||--o{ evidence : "subject_id CASCADE"
  users |o--o{ evidence : "verified_by RESTRICT (00069)"
  evidence ||--o{ evidence_skills : "CASCADE"
  skills ||--o{ evidence_skills : "CASCADE"
  profiles ||--o{ skill_signals : "subject_id CASCADE"
  skills ||--o{ skill_signals : "skill_id NO ACTION"
  evidence ||..o{ skill_signals : "source_ref text (no FK)"
  users ||--o{ verified_work_histories : "candidate_id CASCADE (00043)"
  organizations |o--o{ verified_work_histories : "company_id SET NULL"
  verified_work_histories ||--o{ employment_references : "CASCADE"
  users ||--o{ employment_references : "candidate_id CASCADE"
  users |o--o{ employment_references : "referee_id SET NULL"
  verified_work_histories ||--o| work_history_email_challenges : "PK=FK CASCADE"
  profiles ||--o{ application_drafts : "candidate_id CASCADE"
  jobs ||--o{ application_drafts : "job_id CASCADE"
  users ||--o{ connections : "sender_id CASCADE"
  users ||--o{ connections : "recipient_id CASCADE"
  message_threads ||--o{ thread_participants : "CASCADE"
  profiles ||--o{ thread_participants : "user_id=profile CASCADE"
  message_threads ||--o{ messages : "CASCADE"
  profiles ||--o{ messages : "sender_id RESTRICT"
  profiles ||--o{ notifications : "recipient_id CASCADE"
  users ||--o| subscriptions : "user_id CASCADE, uq_subscriptions_user"
  users ||--o{ invoices : "user_id CASCADE"
  subscriptions |o--o{ invoices : "SET NULL"
  users ||--o| entitlements : "PK=FK CASCADE"
  users |o--o{ billing_events : "user_id CASCADE (nullable)"
  users ||--o| stripe_customers : "PK=FK CASCADE"
  users ||--o{ files : "owner_id CASCADE"
  users ||--o{ import_batches : "owner_id CASCADE"
  users ||--o| career_goals : "PK=FK CASCADE"
  users ||--o{ saved_searches : "CASCADE (00054)"
  saved_searches ||--o{ job_alerts : "CASCADE"
  jobs ||--o{ job_alerts : "CASCADE"
  users ||--o{ saved_jobs : "CASCADE (00054)"
  jobs ||--o{ saved_jobs : "CASCADE"
  users ||--o{ data_erasure_requests : "CASCADE"
  profiles ||--o{ courses : "instructor_id RESTRICT"
  courses ||--o{ course_enrollments : "CASCADE"
  profiles ||--o{ course_enrollments : "user_id=profile CASCADE"
  course_enrollments |o--o{ course_certificates : "SET NULL (00062)"
  courses ||--o{ course_certificates : "CASCADE"
  evidence |o--o{ course_certificates : "evidence_id SET NULL"
  users {
    uuid id PK
    varchar email UK
    text password_hash
    text_array roles
    timestamptz sessions_valid_after
  }
  profiles {
    uuid id PK
    uuid user_id UK
    profile_privacy privacy
  }
  jobs {
    uuid id PK
    uuid org_id FK
    text status
    bigint salary_min_minor
    bigint salary_max_minor
    char salary_currency
  }
  job_applications {
    uuid id PK
    uuid job_id FK
    uuid candidate_id FK
    application_status status
    uuid referral_id
  }
  evidence {
    uuid id PK
    uuid subject_id FK
    verification_level verification_level
    uuid verified_by
  }
  invoices {
    uuid id PK
    uuid user_id FK
    int amount_cents
    varchar currency
  }
  background_jobs {
    uuid id PK
    varchar kind
    varchar status
    varchar idempotency_key
    timestamptz lock_expires_at
  }
```

### Identity keys

Two id spaces exist: account ids (`users.id`) and profile ids (`profiles.id`), joined
by `profiles.user_id`, a foreign key since migration 00069 (GAP-022). Tables keyed by
account: `verified_work_histories`, `employment_references`, moderation reports and
appeals (00043, 00064), billing, settings, erasure, saved searches and jobs, job
alerts, connections, `files`, `import_batches`, `career_goals`. Tables keyed by
profile, including several whose column is named `user_id`: `job_applications`,
`evidence`, `skill_signals`, `application_drafts`, `course_enrollments`,
`course_certificates`, `thread_participants`, `messages`, `notifications`,
`notification_preferences` (GAP-023). Check which space a column uses before
joining.

An account is erased in place and its `users` row is never deleted, so the three
keys of 00069 refuse such a delete. `job_applications.referral_id` has no key,
because referrals are kept in memory only.

Migration 00069 stops, and is rolled back, if a row points at an account that does
not exist. On a database that holds data, run these first. Each must return no row:

```sql
SELECT id, user_id FROM public.profiles p
  WHERE NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = p.user_id);
SELECT id, user_id FROM public.org_memberships m
  WHERE NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = m.user_id);
SELECT id, verified_by FROM public.evidence e
  WHERE verified_by IS NOT NULL
    AND NOT EXISTS (SELECT 1 FROM public.users u WHERE u.id = e.verified_by);
```

### Objects the runner creates outside the migrations

`scripts/migrate.mjs` and `scripts/lib/pg.mjs` create `schema_migrations`, the `auth`
schema shim (`auth.users`, `auth.uid()`, `auth.jwt()`), the `anon` and
`authenticated` roles, the views `organization_members`, `organization_memberships`
and `memberships`, and the `users_mirror_sync` trigger. Migrations 00022, 00026,
00029 and 00038 to 00041 depend on them, so the migration files cannot be replayed
by another tool without these prerequisites (GAP-020).

### Tables no production code uses

58 of the 118 tables were not named by any production SQL at `466ba74`. A mechanical re-scan at `main` `0a73fc6` (2026-12-08) finds 48 listed below: 47 that no production TypeScript names in a `FROM`, `INTO`, `UPDATE`, `JOIN` or `TABLE` clause, plus `skill_freshness_history`, which erasure only deletes from. The drop from 58 comes from ADR-038 and ADR-040 (`resumes`, `resume_exports`, `skill_freshness`, `skill_relationships`), the interview store (T-081, PR #225 and #226), the salary store (T-083, PR #232) and the certificate revocation writes (GAP-024, PR #156); the scan is a text match, not a runtime trace, and dynamic SQL would not appear in it. The tables are unused because the
module keeps its state in process memory or the table has no consumer (GAP-030):

| Owning module | Unused tables |
| --- | --- |
| AI gateway | `ai_conversations`, `ai_messages`, `ai_usage_meters` |
| Gamification and XP | `xp_transactions`, `user_gamification_profiles`, `gamification_badges`, `user_badges` |
| Activity, analytics, search history | `activity_events`, `contribution_scores`, `analytics_events`, `analytics_daily_kpis`, `search_history` |
| Salary | `salary_aggregates` (`salary_reports` is durable since PR #232, T-083) |
| Job templates and application feedback | `job_templates`, `feedback_templates`, `application_feedback` |
| Skill freshness and forecasting | `skill_freshness_history` (only deleted by erasure), `skill_market_signals`, `skill_forecasts`, `skill_endorsements`, `endorsement_weights` |
| Reputation family | `reputation_scores`, `reputation_signals`, `reputation_history`, `reputation_recovery_plans`, `instructor_reputation_breakdown`, `instructor_endorsements`, `employer_reputation_breakdown`, `employer_reviews` |
| Networking extras | `warm_introduction_preferences`, `warm_introduction_requests`, `referral_requests`, `referral_outcomes`, `alumni_affiliations`, `alumni_groups`, `alumni_group_members`, `alumni_mentorship` |
| Intelligence | `career_transitions`, `progression_benchmarks`, `career_milestone_evaluations`, `learning_outcomes`, `learning_impact_metrics`, `talent_pools`, `talent_pool_members`, `behavioral_talent_profiles`, `candidate_segmentations` |
| No consumer | `audit_logs` (superseded by `admin_audit_logs`, 00050), `platform_config` |

Every table has RLS enabled and none forces it, so the API's owner connection
bypasses RLS. 24 tables have RLS with no policy (deny-all to client roles), including
`files`, `import_batches`, `career_goals`, `skill_signals`, `password_reset_tokens`,
`organizations` and `org_memberships`.

## Data lifecycle and privacy

Passwords use salted, versioned PBKDF2 hashes. Work-email codes and reference
bearer tokens are stored as SHA-256 hashes; pending email jobs necessarily carry
delivery payloads. When a job finishes, only the one-time codes and tokens are
removed from it; the address and names stay until the job is purged. Development outbox
logs contain delivery text. Treat these logs as sensitive.

Erasure request history is durable. A request starts a 14-day cancel window
(ADR-024). An hourly sweep inside the API process carries out requests whose window
has ended, or whose earlier run was interrupted, and deletes what is past
its time, as listed below (ADR-044, ADR-056, `runDueErasures`, `runRetentionPurge`).
`/settings/erasure/execute` is the person's own "erase now" call and is allowed
before the window ends by design (ADR-024, GAP-012). Both paths share
`eraseAccount`: billing/customer cleanup first, then one core anonymization
transaction, then queued-email cancellation and additional store/Map cleanup.
Each run writes a durable `processing` marker before any destructive step, and a
closed account's session may resume an interrupted erasure (`erasure-store.ts`).
Full erasure of backups, legal-hold behavior and recovery are not established by the core transaction.
Export compiles the available account data; it is not proof of an exhaustive
archive of every ephemeral module.

### Retention, and what remains after erasure

`tests/helpers/erasure-inventory.ts` is the authority for each table; `tests/pg/erasure-completeness.test.ts` fails when a new table that names a person is not classified there. This table is the summary.

**Time limits in code**

| Data | Kept | Where |
| --- | --- | --- |
| Finished background jobs | 7 days | `JOB_RETENTION_MS` |
| One-time codes and tokens inside a job | Removed when the job finishes. Other payload fields, such as the address and names, stay until the 7-day purge | `SECRET_PAYLOAD_KEYS` |
| Password-reset records | 24 hours after they expire | `PASSWORD_RESET_RETAIN_AFTER_EXPIRY_MS` |
| Unconfirmed imports | 7 days | `IMPORT_REVIEW_DAYS` |
| Finished imports | 30 days after they were confirmed or undone. While a role from the import is on the profile, its id and the source stay (BR-279) | `FINISHED_IMPORT_DAYS`, `importMarker` |
| Sign-in history | 90 days (BR-277) | `SIGN_IN_HISTORY_DAYS` |
| `admin_audit_logs` | 2 years, except the last status an administrator set directly on each account (BR-278) | `AUDIT_LOG_YEARS`, `AdminAuditStore.purgeBefore` |
| `billing_events` | 13 months (BR-281) | `PAYMENT_EVENT_MONTHS`, `BillingStore.purgeEventsBefore` |
| Words of a report or an appeal | 1 year after the case ended (BR-280). If the writer erased their account: until the case is decided, the 14 days to appeal have passed and no appeal is open (BR-273) | `isCaseTextExpired`, `isReportCaseOver` |
| Revoked sessions | Until the session would have expired | `core-store.ts` |
| Everything else | No limit: kept while the account exists | Open: how long invoices stay (R-09b) |

**After an account is erased**

| Result | Tables |
| --- | --- |
| Kept, reason recorded | `admin_audit_logs`, `certificate_revocations`, `course_certificates`, `courses`, `data_erasure_requests` (without the reason), `invoices` (BR-274), `job_applications` (open ones withdrawn; cover letter, evidence and rejection reason cleared), `moderation_reports` and `moderation_appeals` (the person's words are cleared later, see above), `profiles` (anonymised), `revoked_sessions` |
| Partly deleted (GAP-338) | `employment_references`: rows about the person go with their work history; rows they wrote for someone else while signed in keep the ratings and lose their name, email and notes; rows answered without signing in keep them and are cleared by hand on request (accepted, ADR-056) |
| Kept with the author anonymised | `interview_questions` |
| Never written by the app | The tables under "Tables no production code uses" |
| Deleted | All other tables that name a person |

Erasure deletes `billing_events` and keeps `invoices` (owner decision 2026-12-24, ADR-054). Backups still hold the person until they expire, at most 28 days later (ADR-056); after a restore the API erases the account again from a record in file storage (`apps/api/src/file-storage/erasure-record.ts`, ADR-024).

Requirements remain: explicit constraints, UTC timestamps, integer minor units
and currency, auditable lifecycle, concurrency policy, and corrections preserving
evidence lineage. The current evidence code mutates state; do not equate these
requirements with an implemented append-only version/event system. The table plan and
policy generator that SSOT once held (§14.4 to §14.6) were not built that way; the
119 tables below are the model.

## Local migrations and hosted Supabase

For ordinary local PostgreSQL, `pnpm db:migrate` runs `scripts/migrate.mjs`:

1. Check nonempty, contiguous filenames from 00001.
2. Load `.env`; require `DATABASE_URL`; create the local database if needed.
3. Refuse detected hosted Supabase before its identity bootstrap.
4. Add local compatibility roles/auth helpers and organization alias views.
5. Validate `schema_migrations` filenames/checksums using `assertMigrationHistory`.
6. Apply each pending file and its ledger row in one transaction. On failure,
   that file rolls back; earlier files stay applied.
7. Maintain the local identity mirror compatibility helper.

This is a mutating command, not a schema linter. Preserve applied SQL checksums;
use additive migrations. Each migration needs purpose, affected data/index/RLS
impact, verification, release ordering and a rollback or forward-fix plan.

The runner deliberately refuses hosted Supabase. A manual ordered adapter exists
in [HOSTED_SUPABASE.md](HOSTED_SUPABASE.md), including aliases,
00054 and a Data API lockdown. That file also records what was applied, and when. Follow the
[hosted gate](HOSTED_SUPABASE.md#hosted-supabase-migration-gate-and-dependency-audit) before any live action. Never
create synthetic platform Auth users or replace hosted `auth.uid()`/`auth.jwt()`
to make custom Fastify identities appear compatible.

## Authorization and verification

Fastify enforces authorization using its own sessions. The privileged database
connection is not proof that RLS protects API calls. Review grants, policies,
views and privileged functions separately before any direct Data API access;
application tokens are not Supabase Auth identities. Private-data two-user tests
exist in `tests/pg/private-data-rls.test.ts`; memory and SQL-text tests cannot prove
hosted isolation. No database was queried, migrated or tested during this
source-only documentation pass.

## Migration inventory

The following is a static inventory of all checked-in migration files. Table names
are extracted from `CREATE TABLE` statements; alterations/policies are not table
creation, and presence does not establish applied state or runtime use. For column
bounds, foreign keys and indexes, read the linked SQL rather than a duplicate DDL.

71 numbered migrations; 119 distinct table names in 120 CREATE TABLE statements
(`feature_flags` is created in both 00001 and 00051 with `IF NOT EXISTS`, so the
00051 definition and its defaults are ignored). No migration drops or renames a
table. This is not a live schema count.

| Migration | Created tables |
| --- | --- |
| [00001_core_schema.sql](../../supabase/migrations/00001_core_schema.sql) | `users`, `profiles`, `evidence`, `organizations`, `org_memberships`, `jobs`, `job_applications`, `audit_logs`, `feature_flags` |
| [00002_evidence_skills_schema.sql](../../supabase/migrations/00002_evidence_skills_schema.sql) | `skills`, `skill_relationships`, `evidence_skills` |
| [00003_jobs_applications_schema.sql](../../supabase/migrations/00003_jobs_applications_schema.sql) | `job_skills`, `application_evidence` |
| [00004_challenges_assessment_schema.sql](../../supabase/migrations/00004_challenges_assessment_schema.sql) | `challenges`, `assessment_sessions`, `challenge_submissions`, `xp_transactions` |
| [00005_lms_courses_schema.sql](../../supabase/migrations/00005_lms_courses_schema.sql) | `courses`, `course_modules`, `lessons`, `course_enrollments`, `lesson_progress`, `course_certificates`, `course_skills` |
| [00006_messaging_schema.sql](../../supabase/migrations/00006_messaging_schema.sql) | `message_threads`, `thread_participants`, `messages` |
| [00007_notifications_schema.sql](../../supabase/migrations/00007_notifications_schema.sql) | `notifications`, `notification_preferences` |
| [00008_ai_gateway_schema.sql](../../supabase/migrations/00008_ai_gateway_schema.sql) | `ai_conversations`, `ai_messages`, `ai_usage_meters` |
| [00009_resumes_schema.sql](../../supabase/migrations/00009_resumes_schema.sql) | `resumes`, `resume_exports` |
| [00010_networking_connections_schema.sql](../../supabase/migrations/00010_networking_connections_schema.sql) | `connections` |
| [00011_portfolio_showcase_schema.sql](../../supabase/migrations/00011_portfolio_showcase_schema.sql) | `portfolio_projects`, `portfolio_project_skills`, `portfolio_project_media`, `portfolio_project_evidence` |
| [00012_gamification_xp_ledger_schema.sql](../../supabase/migrations/00012_gamification_xp_ledger_schema.sql) | `user_gamification_profiles`, `gamification_badges`, `user_badges` |
| [00013_account_settings_privacy_schema.sql](../../supabase/migrations/00013_account_settings_privacy_schema.sql) | `user_settings`, `data_erasure_requests`, `data_export_requests` |
| [00014_billing_subscriptions_schema.sql](../../supabase/migrations/00014_billing_subscriptions_schema.sql) | `subscriptions`, `invoices`, `entitlements`, `billing_events` |
| [00015_admin_governance_schema.sql](../../supabase/migrations/00015_admin_governance_schema.sql) | `platform_config` |
| [00016_search_discovery_schema.sql](../../supabase/migrations/00016_search_discovery_schema.sql) | `search_history` |
| [00017_moderation_trust_safety_schema.sql](../../supabase/migrations/00017_moderation_trust_safety_schema.sql) | `moderation_reports`, `moderation_appeals` |
| [00018_saved_searches_job_alerts_schema.sql](../../supabase/migrations/00018_saved_searches_job_alerts_schema.sql) | `saved_searches`, `job_alerts`, `saved_jobs` |
| [00019_application_drafts_schema.sql](../../supabase/migrations/00019_application_drafts_schema.sql) | `application_drafts`, `application_draft_versions` |
| [00020_product_analytics_schema.sql](../../supabase/migrations/00020_product_analytics_schema.sql) | `analytics_events`, `analytics_daily_kpis` |
| [00021_certificate_verification_schema.sql](../../supabase/migrations/00021_certificate_verification_schema.sql) | `certificate_revocations` |
| [00022_job_templates_schema.sql](../../supabase/migrations/00022_job_templates_schema.sql) | `job_templates` |
| [00023_salary_intelligence_schema.sql](../../supabase/migrations/00023_salary_intelligence_schema.sql) | `salary_reports`, `salary_aggregates` |
| [00024_application_feedback_schema.sql](../../supabase/migrations/00024_application_feedback_schema.sql) | `feedback_templates`, `application_feedback` |
| [00025_skill_decay_schema.sql](../../supabase/migrations/00025_skill_decay_schema.sql) | `skill_freshness`, `skill_freshness_history` |
| [00026_technical_interview_platform_schema.sql](../../supabase/migrations/00026_technical_interview_platform_schema.sql) | `interview_questions`, `interview_assessments`, `interview_scorecards`, `interview_ai_feedbacks` |
| [00027_reputation_engine_schema.sql](../../supabase/migrations/00027_reputation_engine_schema.sql) | `reputation_scores`, `reputation_signals`, `reputation_history`, `reputation_recovery_plans` |
| [00028_warm_introductions_schema.sql](../../supabase/migrations/00028_warm_introductions_schema.sql) | `warm_introduction_preferences`, `warm_introduction_requests` |
| [00029_referral_requests_schema.sql](../../supabase/migrations/00029_referral_requests_schema.sql) | `referral_requests`, `referral_outcomes` |
| [00030_activity_contributions_schema.sql](../../supabase/migrations/00030_activity_contributions_schema.sql) | `activity_events`, `contribution_scores` |
| [00031_instructor_reputation_schema.sql](../../supabase/migrations/00031_instructor_reputation_schema.sql) | `instructor_reputation_breakdown`, `instructor_endorsements` |
| [00032_peer_credibility_schema.sql](../../supabase/migrations/00032_peer_credibility_schema.sql) | `skill_endorsements`, `endorsement_weights` |
| [00033_alumni_networks_schema.sql](../../supabase/migrations/00033_alumni_networks_schema.sql) | `alumni_affiliations`, `alumni_groups`, `alumni_group_members`, `alumni_mentorship` |
| [00034_employer_reputation_schema.sql](../../supabase/migrations/00034_employer_reputation_schema.sql) | `employer_reputation_breakdown`, `employer_reviews` |
| [00035_skill_forecasting_schema.sql](../../supabase/migrations/00035_skill_forecasting_schema.sql) | `skill_market_signals`, `skill_forecasts` |
| [00036_career_trajectory_schema.sql](../../supabase/migrations/00036_career_trajectory_schema.sql) | `career_transitions`, `progression_benchmarks`, `career_milestone_evaluations` |
| [00037_learning_impact_schema.sql](../../supabase/migrations/00037_learning_impact_schema.sql) | `learning_outcomes`, `learning_impact_metrics` |
| [00038_talent_pool_intelligence_schema.sql](../../supabase/migrations/00038_talent_pool_intelligence_schema.sql) | `talent_pools`, `talent_pool_members` |
| [00039_behavioral_talent_discovery_schema.sql](../../supabase/migrations/00039_behavioral_talent_discovery_schema.sql) | `behavioral_talent_profiles` |
| [00040_talent_segmentation_schema.sql](../../supabase/migrations/00040_talent_segmentation_schema.sql) | `candidate_segmentations` |
| [00041_verified_work_history_schema.sql](../../supabase/migrations/00041_verified_work_history_schema.sql) | `verified_work_histories`, `employment_references` |
| [00042_background_jobs_schema.sql](../../supabase/migrations/00042_background_jobs_schema.sql) | `background_jobs` |
| [00043_core_persistence_alignment.sql](../../supabase/migrations/00043_core_persistence_alignment.sql) | `work_history_email_challenges` |
| [00044_notifications_persistence.sql](../../supabase/migrations/00044_notifications_persistence.sql) | Alterations, policies, indexes or operational alignment; inspect SQL |
| [00045_session_revocation.sql](../../supabase/migrations/00045_session_revocation.sql) | Alterations, policies, indexes or operational alignment; inspect SQL |
| [00046_session_sign_out.sql](../../supabase/migrations/00046_session_sign_out.sql) | `revoked_sessions` |
| [00047_private_data_rls_hardening.sql](../../supabase/migrations/00047_private_data_rls_hardening.sql) | Alterations, policies, indexes or operational alignment; inspect SQL |
| [00048_notification_preferences_rls_scope.sql](../../supabase/migrations/00048_notification_preferences_rls_scope.sql) | Alterations, policies, indexes or operational alignment; inspect SQL |
| [00049_worker_liveness.sql](../../supabase/migrations/00049_worker_liveness.sql) | `worker_health` |
| [00050_admin_audit_logs.sql](../../supabase/migrations/00050_admin_audit_logs.sql) | `admin_audit_logs` |
| [00051_feature_flags.sql](../../supabase/migrations/00051_feature_flags.sql) | `feature_flags` |
| [00052_billing_persistence_and_stripe.sql](../../supabase/migrations/00052_billing_persistence_and_stripe.sql) | `stripe_customers` |
| [00053_billing_role_grants_hardening.sql](../../supabase/migrations/00053_billing_role_grants_hardening.sql) | Alterations, policies, indexes or operational alignment; inspect SQL |
| [00054_repoint_auth_users_foreign_keys.sql](../../supabase/migrations/00054_repoint_auth_users_foreign_keys.sql) | Alterations, policies, indexes or operational alignment; inspect SQL |
| [00055_certificate_revocations_rls.sql](../../supabase/migrations/00055_certificate_revocations_rls.sql) | Alterations, policies, indexes or operational alignment; inspect SQL |
| [00056_application_drafts_durable.sql](../../supabase/migrations/00056_application_drafts_durable.sql) | Alterations only: drops `application_drafts_resume_id_fkey`, revokes `anon`/`authenticated` on both draft tables (API writes drafts to SQL from PR #87) |
| [00057_connections_durable.sql](../../supabase/migrations/00057_connections_durable.sql) | Alterations only: replaces `uq_connections_pair` (directional) with `uq_connections_open_pair`, a unique index over the unordered pair for `pending`/`accepted` rows; revokes `anon`/`authenticated` on `connections` |
| [00058_password_reset_tokens.sql](../../supabase/migrations/00058_password_reset_tokens.sql) | Creates `password_reset_tokens` (hash, expiry, used time; `user_id` cascades); RLS enabled with no client policy; revokes `anon`/`authenticated` (ADR-019) |
| [00059_files.sql](../../supabase/migrations/00059_files.sql) | Creates `files` (owner, purpose, type, size, SHA-256, name, storage key, scan status; `owner_id` cascades); RLS enabled with no client policy; revokes `anon`/`authenticated` (ADR-020) |
| [00060_skill_signals.sql](../../supabase/migrations/00060_skill_signals.sql) | Creates `skill_signals` (subject profile, skill, rung, source, status `live`/`superseded`/`revoked`; one live row per source and skill; `subject_id` cascades); RLS enabled with no client policy; revokes `anon`/`authenticated` (TS-07) |
| [00061_job_experience_level.sql](../../supabase/migrations/00061_job_experience_level.sql) | Adds nullable `jobs.experience_level` with a check for `fresher`, `junior`, `mid`, `senior` (TS-09) |
| [00062_certificate_outlives_enrollment.sql](../../supabase/migrations/00062_certificate_outlives_enrollment.sql) | Makes `course_certificates.enrollment_id` optional with `ON DELETE SET NULL`, so erasing a learner's enrolments no longer deletes their issued certificates (owner #5, TS-03) |
| [00063_challenge_skills_and_submitted_status.sql](../../supabase/migrations/00063_challenge_skills_and_submitted_status.sql) | Adds `challenge_skills` (closed to client roles) and allows `submitted` in `challenge_submissions.status`, the only status the evaluator gives while code is not executed (TS-03) |
| [00064_moderation_people_are_users.sql](../../supabase/migrations/00064_moderation_people_are_users.sql) | Re-points `moderation_reports.reporter_id`/`resolved_by` and `moderation_appeals.appellant_id`/`reviewed_by` from `profiles` to `users`, as the API writes and the 00017 RLS policies assume (as 00043 did for work history; TS-03) |
| [00065_import_batches.sql](../../supabase/migrations/00065_import_batches.sql) | Creates `import_batches` (owner user, source, status `ready_for_review`/`applied`/`undone`, parsed entries as JSONB, review and undo windows; `owner_id` cascades); RLS enabled with no client policy; revokes `anon`/`authenticated`. The raw file is not stored (ADR-033, TS-08) |
| [00066_career_goals.sql](../../supabase/migrations/00066_career_goals.sql) | Creates `career_goals` (one row per user, the target role title; `user_id` is the key and cascades); RLS enabled with no client policy; revokes `anon`/`authenticated`. The gap list and steps are computed on read and not stored (ADR-034, TS-13) |
| [00067_admin_audit_log_filter_indexes.sql](../../supabase/migrations/00067_admin_audit_log_filter_indexes.sql) | Adds `idx_admin_audit_logs_actor_created` and `idx_admin_audit_logs_event_created` on `admin_audit_logs` so the admin view's actor and event filters stop scanning the table (GAP-210). Indexes only; no data read or changed. Deploy note: a plain `CREATE INDEX` takes a SHARE lock on `admin_audit_logs` for the build, so audit inserts (and every pipeline move, which writes one in its transaction) wait while reads continue. The runner wraps each file in one transaction, so `CONCURRENTLY` is not usable here; apply on a populated database in a quiet window, or build the indexes `CONCURRENTLY` outside the runner first |
| [00068_job_alert_uniqueness_and_cascade_indexes.sql](../../supabase/migrations/00068_job_alert_uniqueness_and_cascade_indexes.sql) | Deletes duplicate `job_alerts` rows (keeps the earliest per `saved_search_id` + `job_id`; the only data change in the file), then adds `uq_job_alerts_search_job` (unique on `saved_search_id, job_id`) and `idx_job_alerts_job_id` so deleting a job no longer scans `job_alerts` (GAP-028, first part). `PgJobAlertStore.createMany` uses `ON CONFLICT DO NOTHING` and `MemoryJobAlertStore` skips repeats, so republishing a job yields one alert per saved search. The other foreign keys follow in 00071. Deploy note: plain `CREATE INDEX` takes a SHARE lock on `job_alerts` for the build; apply in a quiet window |
| [00069_identity_keys_and_company_jobs.sql](../../supabase/migrations/00069_identity_keys_and_company_jobs.sql) | Adds foreign keys to `users` on `profiles.user_id`, `org_memberships.user_id` and `evidence.verified_by` (with an index), and turns `jobs.org_id` from `CASCADE` to `RESTRICT`. Removes the client policies of the course and skill-freshness tables that compared an account id with a profile id; published courses, their modules and free preview lessons stay readable (ADR-055; GAP-022, GAP-023, GAP-027, GAP-214). No data change. Deploy note: each key checks the whole table under a lock that makes writes to it and to the table it points at wait; apply in a quiet window |
| [00070_sign_in_events.sql](../../supabase/migrations/00070_sign_in_events.sql) | Creates `sign_in_events` (time, outcome, account if any, keyed hashes of the email and the network address, request id) with indexes on the time and the account; RLS enabled with no policy; revokes `PUBLIC`/`anon`/`authenticated` (ADR-056, GAP-005). No existing data is read or changed. Apply it before the API that writes it: without the table a sign-in still works, but the hourly sweep and an erasure fail and are retried |
| [00071_foreign_key_indexes.sql](../../supabase/migrations/00071_foreign_key_indexes.sql) | Adds 19 indexes, one for each foreign key without one on a table that the product writes (ADR-056, GAP-028). Indexes only. Deploy note: writes to these tables wait until the file is done; apply in a quiet window |

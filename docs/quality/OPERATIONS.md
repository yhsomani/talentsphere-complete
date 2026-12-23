# TalentSphere — OPERATIONS.md v6.0

> **Evidence baseline (re-read 2026-12-21, later the same day):** main is `dd1a8cb9c84b5f411b0fed4879617fe42a18b99d` (PR #400 merge). For that SHA, CI [50730490377](https://github.com/yhsomani/talentsphere-complete/actions/runs/50730490377), docs governance [50730490447](https://github.com/yhsomani/talentsphere-complete/actions/runs/50730490447) and agent governance [50730490392](https://github.com/yhsomani/talentsphere-complete/actions/runs/50730490392) completed successfully. PR #400 itself had no independent review: Codex reported its usage limit and the Agent review gate on the PR head failed ("Independent review incomplete"); the owner merged it anyway. Main still reports `protected: false` and ruleset 25351558 is `disabled`; issues #44 to #49, #388 and #390 are open. The baseline below is kept as the earlier record. CI success is not staging/production acceptance.

> **Earlier evidence baseline (checked 2026-12-21):** main was then `01725770091fd10d12e881e84c35ddbdfa0997fc` (PR #394 merge, 2026-12-20); the product/source audit in PR #394 used its first parent, `d63153653c4861bfe6d985731455b3f611c03cea`. Main CI [50663871546](https://github.com/yhsomani/talentsphere-complete/actions/runs/50663871546) was still in progress when checked: Dependency audit had passed; Verify had passed lint, workflow YAML validation, typecheck, unit/integration/security tests, migration-history and architecture guards, clean-database migrations, post-upgrade schema/ledger checks, PostgreSQL persistence tests and browser-bundle secret scanning; end-to-end, accessibility and performance checks were still running. Agent governance [50663871496](https://github.com/yhsomani/talentsphere-complete/actions/runs/50663871496) and docs governance [50663871533](https://github.com/yhsomani/talentsphere-complete/actions/runs/50663871533) passed. Agent review gate [50663871466](https://github.com/yhsomani/talentsphere-complete/actions/runs/50663871466) passed on a main push event, but PR #394 has no submitted review records; a push-triggered workflow is not a PR review. Main still reports `protected: false`; issue [#388](https://github.com/yhsomani/talentsphere-complete/issues/388) remains open. The AI Gateway fallback still requires `AI_GATEWAY_MODEL` (issue [#390](https://github.com/yhsomani/talentsphere-complete/issues/390)). Older manual journey, security and runbook snapshots remain dated at their stated revisions; use exact owner gates in §8. CI success is not staging/production acceptance.

## 1. Environments

```text
local → CI → preview → staging → production
```

Each environment has separate secrets/config.

## 2. Observability

Critical trace:

```text
request → user → tenant → feature → API → DB/queue → provider → result
```

Use structured logs, metrics, traces, audit events and business dashboards.

## 3. SLOs

Set per-service/per-capability SLOs after baseline measurement.

## 4. Alerts

Alert on:
- elevated error rate;
- latency/SLO breach;
- queue age/backlog;
- database saturation;
- auth failures;
- tenant isolation signal;
- payment/webhook failures;
- AI policy/cost anomalies;
- assessment integrity anomalies.

## 5. Backups/DR

Built for the Oracle staging host (ADR-025, GAP-101): `deploy/oracle/backup.sh` makes a nightly `age`-encrypted dump, copies it to the object store (`daily/`, and `weekly/` on Sundays; retention by bucket lifecycle, 14 days and 8 weeks) and reports to a healthchecks.io check; `deploy/oracle/systemd/` holds the timer. Targets: RPO 24 hours, RTO 4 hours. With local file storage the same run archives the uploaded files (GAP-209); with `FILE_STORAGE=s3` the bucket needs versioning. Setup steps, the monthly drill (`verify-restore.sh` now also checks every file row against the files archive), the full host-loss procedure and the drill log are in `deploy/oracle/RECOVERY.md`; none has run on the VM yet.

### Staging go-live checklist (owner, in order)

Each step needs an account or a secret only the owner holds; the scripts are ready.

1. **Host and secrets.** Oracle VM, DNS, `deploy/oracle/.env` from `.env.example` (`POSTGRES_PASSWORD`, `APP_DB_PASSWORD`, `TOKEN_SECRET`, `SITE_DOMAIN`), README "Initial deployment", `app-role.sql`.
2. **Smoke check.** `bash deploy/oracle/smoke.sh` after every deploy: HTTPS health, readiness, worker heartbeat, migration count, ClamAV ping and EICAR detection, email settings, backup age. It reads only.
3. **Virus scanner.** First start takes minutes while signatures load; uploads answer 503 until the smoke check's two ClamAV lines pass. Then upload one real PDF through Résumés and confirm it downloads.
4. **Email.** Authenticate the sender domain in Brevo (SPF, DKIM, DMARC), set `EMAIL_PROVIDER=brevo`, `BREVO_API_KEY`, `EMAIL_FROM`, then `docker compose ... exec worker node apps/worker/dist/email/send-test.js <your mailbox>` and confirm both messages arrive outside spam. Then run a real work-email verification and a reference request between two staging accounts. Record dates, not message contents.
5. **Backups.** RECOVERY.md one-time setup (age key off the host, bucket with lifecycle rules, healthchecks.io), run the service once, then the monthly drill with both archives.
6. **Restore drill.** The full host-loss procedure in RECOVERY.md on a spare VM; record the time against the 4-hour RTO.
7. **Privacy sweep.** After the first day, check the API log has no `scheduled erasure failed` lines (ADR-044).


Prove:
- restore;
- point-in-time recovery where supported;
- storage recovery;
- queue recovery;
- configuration restoration;
- rollback.

## 6. Incident lifecycle

```text
detect → contain → assess → recover → communicate → postmortem
```

### Agent and operator handling

1. Stop the affected automated write/retry path; do not retry blindly or widen the blast radius.
2. Preserve the exact commit, environment, timestamps, correlation/request IDs and relevant redacted logs. Never copy credentials or full personal-data payloads into tickets or chat.
3. Establish scope and impact with read-only evidence first. Treat suspected auth/RLS/tenant-isolation, privacy, payment, credential or production incidents as owner-escalation events.
4. Do not access production data, rotate credentials, disable security controls, communicate externally or mutate production state without the specific owner authorization required by AGENTS.md.
5. Recover only through the applicable runbook and authorized operational procedure. Verify service health, data integrity and affected user flows after recovery.
6. Record cause, impact, timeline, containment, recovery evidence and prevention work. Add regression coverage and update the owning runbook, gap register and tracker.


## 7. Runbooks

At minimum:
- DB incident;
- auth;
- RLS/tenant isolation;
- storage;
- queue;
- provider outage;
- payments;
- AI provider/policy;
- assessment integrity;
- privacy request;
- rollback;
- DR.

## 8. Release

For each candidate, identify the exact commit, environment and owner-approved release scope from `docs/product/PRD.md` §8. The candidate must not include a proposed, deferred or out-of-scope feature by implication. Confirm every `Must` feature in that approved scope and every critical journey reaches its documented terminal outcome; a partial or unbuilt journey is a release blocker unless the owner explicitly removes it from the release scope. Link acceptance criteria to tests and exact-run evidence.

### Owner-directed 12-gate acceptance checklist (evidence snapshot: 2026-12-20)

A gate is **PASS** only when its evidence names the exact candidate SHA, environment, execution date, test/reviewer and result. Use PASS, PARTIAL, BLOCKED or NOT VERIFIED; a missing run is not a pass. These states describe the current evidence snapshot, not every future candidate. No 12/12 release sign-off is recorded.

| # | Release gate | Required acceptance evidence | Current evidence / state |
| --- | --- | --- | --- |
| 1 | CI and merge enforcement | CI, dependency audit, agent governance, documentation governance and independent review pass on the exact candidate; required checks are enforced by active Main ruleset. | **PARTIAL / BLOCKED.** At this snapshot (2026-12-20) the main SHA was `d63153653c4861bfe6d985731455b3f611c03cea` (PR #393 merge). Main CI [50661928396](https://github.com/yhsomani/talentsphere-complete/actions/runs/50661928396) was still in progress at the 2026-12-20 audit snapshot: Dependency audit passed; Verify had reached End-to-end, accessibility and performance. Agent governance [50661928351](https://github.com/yhsomani/talentsphere-complete/actions/runs/50661928351) and documentation governance [50661928310](https://github.com/yhsomani/talentsphere-complete/actions/runs/50661928310) passed on the same SHA. **Independent review is not evidenced for PR #393:** GitHub returns no submitted review records; Codex could not complete its review because the usage limit was reached. Main still reports `protected: false`; issue [#388](https://github.com/yhsomani/talentsphere-complete/issues/388) remains open. The AI Gateway fallback also lacks the owner-configured `AI_GATEWAY_MODEL` repository variable (issue [#390](https://github.com/yhsomani/talentsphere-complete/issues/390)). This is repository CI evidence only, not enforced merge protection or production acceptance. See [STABILIZATION_WORK_PACKAGES.md §2](../product/STABILIZATION_WORK_PACKAGES.md#2-wp-01--main-ruleset-configuration-specification).
| 2 | Security clearance | Independent review of the exact candidate; no unresolved critical/high findings; authorization, tenant isolation, privacy, secrets and abuse controls verified for included journeys. | **NOT VERIFIED.** The security controls table remains a dated 2026-11-30 snapshot. GAP-261 (route-wide role/ownership matrix) and GAP-291 (consistent 403/404 behavior for foreign private records) remain open; re-run security checks and review findings on the candidate. |
| 3 | Candidate registration through application outcome | Real browser journey from registration/sign-in through profile, job discovery, application, tracking and an explicitly defined terminal outcome; failure, duplicate and restart cases. | **PARTIAL.** The 2026-12-15/16 manual audit exercised candidate sign-up, apply, application status, accept/withdraw and PostgreSQL persistence for selected paths. It did not certify all of J-02: draft-save ordering still has GAP-267 and email-dependent paths were blocked. The missing profile-completeness gate and immediate re-application are no longer gaps: the owner decided both on 2026-12-22 (ADR-051). See [manual journey audit](../reports/MANUAL_JOURNEY_AUDIT_2026-12-15.md). |
| 4 | Recruiter onboarding through job closure | Recruiter/company setup, job publish/pause/close, pipeline transitions, communication, permissions and application outcomes verified end to end. | **PARTIAL.** Selected recruiter sign-up, company creation, job publish, pipeline transitions and messaging were manually exercised. J-03/J-04 remain partial; the audit records unresolved job-close behavior (OBS-5), no invitation/member-removal flow, and no complete human-tested path across every recruiter/hiring-manager role. |
| 5 | Admin moderation and authorization boundaries | Seeded admin/moderator/verification roles, moderation queues/actions, cross-tenant denial and audit records tested as real actors. | **NOT VERIFIED.** Existing API security tests cover selected roles/routes; the manual journey audit did not exercise the admin console or non-self-service role journeys. GAP-261 remains open. |
| 6 | Data survives restart, concurrency and multiple users | PostgreSQL read/write, restart, isolation, idempotency and concurrent transitions tested for every feature included in the approved release scope. | **PARTIAL.** The manual audit reran selected journeys on PostgreSQL 16, recorded 117 PostgreSQL tests and verified selected restart behavior. It did not run the separate worker process or all modules. T-010 remains in progress; use DURABLE_ROUTES, STATELESS_ROUTES, PARKED_ROUTES and the ephemeral response marker as the implementation inventory, then prove each included capability separately. |
| 7 | Transactional email and notification delivery | Staging delivery to real mailboxes for account recovery, work verification and referee links; retry, expiry, replay, redaction and delivery-failure alerts. | **BLOCKED on owner setup.** Brevo is selected and the adapter is recorded as built (ADR-018/T-001). Sender account, DNS authentication, worker secrets and real staging delivery have not been evidenced. In-app notifications passed selected manual checks; this does not prove email delivery. |
| 8 | Database migration, backup and restore | Migration 00043 rehearsal on a restored populated database; schema/ledger/permission checks; backup and file recovery; restore timing; rollback/forward recovery. | **BLOCKED on owner rehearsal.** ADR-017 ratified Fastify/PostgreSQL; clean-database CI migration checks are not a populated-database rehearsal. T-003 still requires the 00043 rehearsal. Backup scripts and targets are documented under ADR-025, but the first VM backup/restore drill has not been run (T-004). |
| 9 | Privacy request and deletion lifecycle | Approved legal text and retention policy; request/cancel/execute/status/appeal flow; real monitored contacts; backup-retention boundaries; restart/concurrency and end-to-end evidence. | **PARTIAL / OWNER-GATED.** ADR-024 defines a 14-day cancellation window and completion within 30 days; ADR-044 records the scheduled executor as built. Counsel sign-off, published legal terms, monitored privacy/security inboxes and production lifecycle evidence remain outstanding (T-002 / issue #45). |
| 10 | Deployment, worker health and operational alerts | Staging deploy, one-writer enforcement, HTTPS/trusted proxy, API/worker health, queue age/failure alerts, smoke tests, load/soak and rollback rehearsal. | **BLOCKED on staging.** Oracle staging and a single API replica are the approved direction (ADR-025), but the first deployment and restore drill remain owner actions. The 2026-12-15/16 audit did not run a separate worker process or prove staging alert delivery (T-004). |
| 11 | Truthful user-facing capability claims | Screen-by-screen and API-backed audit for every included feature; unavailable/parked/ephemeral capabilities are hidden or clearly labelled; no simulated result is represented as real. | **NOT VERIFIED across the release scope.** The route registry distinguishes durable, stateless, parked and otherwise ephemeral behavior, and the journey registry records partial/unbuilt flows. The owner approved the feature list on 2026-12-22 (PRD §8); the copy and UX audit of those features has not been done. |
| 12 | Product scope, policy and owner approval | Owner-approved feature IDs and journey IDs; business acceptance; legal/privacy approval; trust/scoring policy where relevant; named operational owner and release approval. | **PARTIAL / OWNER-GATED.** The owner approved the GA feature and journey list on 2026-12-22 (PRD §8, ADR-051); business acceptance, legal approval and a named operational owner are still open. Architecture is ratified by ADR-017 and the launch is free-only by ADR-027; Brevo (ADR-018), erasure clocks (ADR-024), Oracle/single-writer direction (ADR-025) and Judge0 CE (ADR-021) are selected, but their remaining owner setup/approval steps are not evidence of completion. |

**Review-gate integrity note (2026-12-20):** PR #377 was merged after Codex did not complete its exact-head review; PR #378's Claude fallback reported P1 EAEIAS-0001 because its verifier ran before trusted checkout. PR #386 was merged even though its PR-head CI failed at Prettier; typecheck, tests, PostgreSQL validation, build and E2E were skipped in that run. Corrective PR #387 changed only the malformed test indentation and then passed full PR CI, including E2E/accessibility/performance, plus dependency audit and agent governance. Its Codex review did not complete because the review quota was exhausted, and the PR-specific agent review gate was neutral. PR #391 added workflow-level fallback regression coverage and refreshed evidence. Its PR CI [50644466458](https://github.com/yhsomani/talentsphere-complete/actions/runs/50644466458) and post-merge main CI [50645986124](https://github.com/yhsomani/talentsphere-complete/actions/runs/50645986124) passed. However, PR #391 was merged at 2026-12-20 15:47:26 UTC without a completed independent review: Codex reported a usage limit, Claude correctly skipped the SHA-less signal, and AI Gateway could not run because `AI_GATEWAY_MODEL` was absent. GitHub records `yhsomani` as the merger. Main ruleset 25351558 remains disabled; issue #388 tracks the repository-admin action. No push-triggered workflow is retrospective independent PR approval.

**Evidence refresh (2026-12-20, main `05997f2a5980b37cdaa1c755dc0c3e8b1fe7e7f3`):** PR #392 and post-merge main CI are now recorded above. This refresh changes evidence pointers only; it does not close owner gates, establish independent review, activate branch protection or change the NO-GO decision.

**Current release decision: NO-GO.** This is not a claim that no flows work: selected candidate/recruiter paths and many CI checks pass. It means no exact release candidate has 12/12 verified gates, required-check enforcement is disabled, and external owner actions plus incomplete journey/role coverage remain. Do not turn a partial result into a PASS or close an issue because an architecture decision exists.

### Owner actions already decided versus still outstanding

| Area | Decision already recorded | Remaining action |
| --- | --- | --- |
| Architecture / database | Fastify + PostgreSQL ratified (ADR-017) | Rehearse migration 00043 against a restored populated database (T-003). |
| Email | Brevo selected (ADR-018) | Owner provisions account, sender-domain DNS and secrets; complete real staging delivery tests (T-001). |
| Privacy | 14-day cancel window / 30-day completion target (ADR-024); scheduled executor recorded in ADR-044 | Counsel review, legal publication, monitored privacy/security contacts and full lifecycle evidence (T-002). |
| Deployment / recovery | Oracle staging, one API replica, nightly backups and monthly restore drill selected (ADR-025) | Bring up staging, prove single-writer/worker health, execute the first backup and restore drill (T-004). |
| Interview execution | Self-hosted Judge0 CE selected (ADR-021) | Provision isolated runner and implement/verify adapter only if included in approved release scope (T-013). |
| Monetization | Free-only launch approved (ADR-027) | Keep paid checkout unavailable; verify UI/API do not imply that paid activation is available (T-014). |
| Product scope | Stabilization before expansion | Owner must approve exact feature-ID and journey-ID membership after code/test reconciliation. |
| Trust model | Evidence-first constraints exist; popularity/self-claims do not establish credibility | Ratify the remaining referee/trust-score semantics before enabling related scoring or reputation features. |



No release without:
- approved product scope and business acceptance;
- security and privacy gates, including data retention/erasure obligations;
- critical end-to-end journeys and failure/recovery evidence;
- accessibility evidence for the release-critical user flows;
- approved, measurable NFR thresholds and performance evidence, or an explicit owner-recorded acceptance of the remaining uncertainty;
- migration proof against the intended target schema and a safe rollback/forward-recovery plan;
- tested backup/restore and storage recovery appropriate to the release;
- health checks, alerting, observability and operational ownership;
- live-provider/integration checks where the release depends on them;
- rollback path and named release approval.

A green CI run is necessary evidence for its tested commit, not proof of staging/production deployment, provider delivery, restore capability or live journey acceptance. Record each unrun or environment-blocked gate as such; do not convert it to PASS.

---

### Agent release preflight

The repository includes a read-only target-database preflight at scripts/release-preflight.mjs. An owner-authorized operator may run it from the repository root with DATABASE_URL set to the intended target:

- --mode=pre-00043 checks known data collisions/orphans before that migration.
- --mode=schema checks migration-ledger integrity, required schema objects and RLS.
- --mode=operational adds worker heartbeat and queued/failed job checks.

The script uses a read-only transaction; it is not a migration runner, backup/restore proof, deployment check or release approval. Never point it at an unapproved target or treat a passing schema check as proof of production readiness. Record the target environment, mode, commit and exact result without recording the connection string or sensitive query data.

## 9. Operating the current build (source checked 2026-10-23)

Sections 1–8 are the target operating model. This section is what the code in this
repository actually requires today.

### Processes and topology

- **API** (`apps/api`, `node dist/index.js`) — run **exactly one process per database**.
  The API keeps a read model of the core loop in memory, hydrated from Postgres at boot
  (ADR-015, [`docs/engineering/DECISIONS.md`](../engineering/DECISIONS.md#adr-015--persist-the-core-career-loop-keep-the-apis-maps-as-a-read-model)). A second replica
  would serve state that diverges from the first. Scaling out requires the ADR-015 exit
  path (core reads in SQL) first.
- **Worker** (`apps/worker`) — claims `background_jobs` with `FOR UPDATE SKIP LOCKED`.
  A cycle claims only as many jobs as fit in one lease, and completing or failing a job is
  fenced by its attempts counter, so a worker whose job was re-claimed cannot finish it
  (`apps/worker/src/claim.ts`, `runClaimCycle`; this closed the batch-lease part of audit
  D-02). A handler that overruns its lease can still have its side effects repeated, so this
  is not exactly-once execution.
- **Web** (`apps/web/dist`) — static bundle; contact variables `VITE_SUPPORT_EMAIL`, `VITE_PRIVACY_EMAIL` and `VITE_SECURITY_EMAIL` are baked in at build time where used.

### Required configuration

| Variable | Production rule |
| --- | --- |
| `TOKEN_SECRET` | Required, ≥ 32 random characters. Rotating it signs everyone out. |
| `DATABASE_URL` | Required; not the local default. |
| `STORAGE` | `pg` (default). `memory` is refused in production and staging. |
| `PORT`, `HOST` | Listen port (default 4000) and bind address (default `0.0.0.0`) of the API (`apps/api/src/index.ts`). |
| `APP_VERSION` | Version string returned by the health endpoints (default `0.1.0`); set it per release if you want it to be meaningful. |
| `PASSWORD_PBKDF2_ITERATIONS` | Optional. PBKDF2-SHA512 work factor; unset uses the 210,000 default (`packages/domain/src/auth.ts`). The schema rejects values under 1000, and deployed boot refuses any value under 210,000. |
| `CORS_ALLOWED_ORIGINS` | The web origin(s); localhost is refused in production. |
| `BILLING_MODE` | `disabled` (default), `simulated` (no payment; refused in production), or `stripe` (configured provider). |
| `ORGANIZATION_CREATION` | `admins_only` or `self_serve`. Unset: `admins_only` in staging and production, `self_serve` in development and test (ADR-041). Under `admins_only` a platform admin creates each employer's organization and adds its people. |
| `BILLING_WEBHOOK_SECRET` | Unset ⇒ the billing webhook answers 503 to everything. |
| `AUTH_RATE_LIMIT_MAX_REQUESTS` | Login attempts per IP+email per 15 minutes (default 10). Sign-ups per IP are allowed twice this (default 20). Unsuccessful sign-ins from one IP (an IPv6 /64), whatever the email, are capped at twice this (default 20 per 15 minutes, GAP-007); successful ones do not count. |
| `AUTH_ACCOUNT_FAILURE_MAX` | Failed sign-ins per account (any address) per 15 minutes before 429 (default 50). |
| `RATE_LIMIT_MAX_REQUESTS` / `RATE_LIMIT_WINDOW_MS` | Global limiter per signed-in account (per address when anonymous); default 300 per minute. |
| `TRUST_PROXY` | **Required behind a load balancer** (e.g. `1`): otherwise every anonymous client shares the proxy's address and one rate-limit bucket. |
| `LOG_LEVEL` | `info` (default). `debug` and `trace` are refused in production and staging (GAP-227): verbose logs can carry personal data. The compose files set it to `info` unless `LOG_LEVEL` is exported (GAP-227). |

`apps/api/src/index.ts` refuses to start in a deployed environment when a **checked**
rule is broken and prints which ones (`productionConfigProblems()` in
`packages/config/src/env.ts`). Checked at boot: `TOKEN_SECRET` (present, at least 32
characters, not a published test secret), `DATABASE_URL` (not the local default, not the
transaction pooler, Supabase project ref and `sslmode=verify-full` when hosted), `STORAGE`
(not `memory`), the PBKDF2 iteration floor, HTTPS `APP_URL` when email or Stripe is on, `LOG_LEVEL`
(not `debug` or `trace`) and, in production only, localhost CORS and `BILLING_MODE=simulated`. Staging may simulate
billing and allow a localhost origin. Deployed boot also refuses an unset `TRUST_PROXY`
(set the proxy hop count, or `false` when clients connect directly), and every environment
refuses a zero or negative `AUTH_RATE_LIMIT_MAX_REQUESTS` or `RATE_LIMIT_*` value (GAP-072).
Also checked: `EMAIL_PROVIDER=brevo` needs `BREVO_API_KEY` and `EMAIL_FROM`; `BILLING_MODE=stripe` needs `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` and at least one `STRIPE_PRICE_*` id, all distinct (`stripeConfigProblems()`, which `apps/api/src/server.ts` also runs outside deployed environments), and in production a test-mode (`sk_test_`/`rk_test_`) key is refused; a `BILLING_WEBHOOK_SECRET` that is the published test secret is refused. **Not checked at boot:** that `BILLING_WEBHOOK_SECRET` is set at all (unset means the billing webhook answers 503); set it deliberately (source re-read at `1cc36ca`, 2026-12-09).

**Server timeouts** (GAP-070, fixed in code): a connection silent for 10 s is closed, a whole
request must arrive within 60 s (a 5 MB upload at about 1 Mbit/s), and idle keep-alive
sockets close after 5 s.

### File storage and scanning

| Variable | Rule |
| --- | --- |
| `FILE_STORAGE` | `local` (default) or `s3` |
| `FILE_STORAGE_DIR` | Local folder; defaults to a folder in the OS temp directory, which is lost when a container is recreated. Set it to a mounted volume |
| `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Required together when `FILE_STORAGE=s3` (Oracle Object Storage per ADR-020); a half-configured set is refused |
| `CLAMAV_HOST`, `CLAMAV_PORT` (default 3310) | ClamAV daemon. Unset: deployed environments refuse every upload with 503; development and tests store files marked `not_scanned` |
| (no setting) | Size limits are per purpose in `FILE_PURPOSE_RULES` (`packages/domain/src/files.ts`); the route body limit is the largest of them |

Both compose files (`deploy/oracle`, `deploy/coolify`) set these: a `clamav` service (`clamav/clamav-debian:1.4`, no published port, `internal` and `egress` networks so it can fetch signatures), `CLAMAV_HOST=clamav`, and `FILE_STORAGE_DIR=/var/lib/talentsphere/files` on the `files_data` volume. `FILE_STORAGE` defaults to `local`; set it and the five `S3_*` values to use object storage (ADR-039). clamd takes a few minutes to load its signatures on first start, and uploads answer 503 until it does; check with `docker compose exec clamav clamdscan --ping 1` (the image ships `clamdscan`; not run here). Proven only on a running staging host (ADR-025, GAP-054).

### Settings declared but not read

`APP_NAME`, `API_URL`, `LOG_FORMAT`, `DIRECT_URL`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`,
`SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_JWKS_URL`, the `SUPABASE_BUCKET_*` names and the
`AI_*` flags (`AI_ENABLED`, `AI_FREE_USER_PAID_INFERENCE`, `AI_CLOUD_FALLBACK_ENABLED`, `AI_REQUEST_TIMEOUT_MS`) are in the schema but no code reads them (16 names; re-counted by code search at `c851b64`, 2026-12-10, when `APP_NAME` was found missing from the earlier count of 15). `SUPABASE_SERVICE_ROLE_KEY` is mentioned only by the client-secret scan (`scripts/check-client-secrets.mjs`) and CI, never as configuration. Setting them has no
effect; in particular `AI_ENABLED=false` does not disable AI routes (GAP-071).

### Database

- The API now holds a PostgreSQL session advisory lock for its entire
  lifetime (`pg_try_advisory_lock(718201, 1)`). A second API process against
  the same database refuses to boot, rather than serving a stale read model.
  If the lock session is lost, API traffic answers 503 and the process shuts
  down with exit code 1, so that its supervisor restarts it (`lifecycle.ts`).
  This is a **single-writer enforcement**, not horizontal scaling support.
- The worker checks `public.worker_health.last_seen_at` between claim cycles and writes a heartbeat when ten seconds have elapsed; long batches can delay the write.
  Admin health diagnostics now mark the queue degraded if the last heartbeat
  is more than 45 seconds old, missing, or unavailable. Monitor stale
  heartbeats and `background_jobs` retry/dead records. An API health liveness
  response alone does not establish worker processing.
- For ordinary local PostgreSQL, apply migrations with `pnpm db:migrate` (`scripts/migrate.mjs`: one transaction per
  file, `schema_migrations` ledger, re-running is a no-op). CI applies all migrations to
  an empty database and re-runs the runner on every push. Hosted Supabase must use the separate [migration gate](../engineering/HOSTED_SUPABASE.md#hosted-supabase-migration-gate-and-dependency-audit); the local runner refuses it.
- Migration `00043` builds a case-insensitive unique index on `users.email`; on a database
  that already holds two emails differing only by case it fails — de-duplicate first.
- **Rows changed directly in SQL are seen by the API only after a restart** (the read
  model is hydrated at boot).
- Bootstrapping the first platform admin: no API route can create one (sign-up offers
  candidate and recruiter only; role changes need an existing admin). Add the role in SQL
  — `UPDATE public.users SET roles = array_append(roles, 'platform_admin') WHERE lower(email) = lower($1);`
  — then restart the API.
- Background-job retention: terminal jobs older than 7 days are purged opportunistically;
  one-time codes and reference tokens are stripped from a job's payload when it finishes.

### What survives a restart

Erasure request creation, status history and cancellation now use the existing
`public.data_erasure_requests` PostgreSQL table through
`apps/api/src/storage/erasure-store.ts`. A database account-row lock
serializes concurrent erasure requests. The immediate erasure operation is
still separate. The clocks are
decided ([ADR-024](../engineering/DECISIONS.md#adr-024--erasure-clocks-and-legal-text-issue-45-ssot-dor-017)):
a request can be cancelled for 14 days (`GDPR_GRACE_PERIOD_DAYS`) and must be
complete within 30 days of the request (`ERASURE_COMPLETION_DAYS`, returned as
`completeBy`). Since ADR-044 an hourly sweep inside the API process carries
out every request whose window has ended and finishes interrupted runs; a
failure is logged as `scheduled erasure failed; will retry`. The same sweep
purges password-reset records a day after expiry and unconfirmed imports.
Watch the API log for that message; a request still `grace_period` or
`processing` more than a day after its window is an incident. The sweep runs
only while the API runs, and not with `NODE_ENV=test`.


The core loop — accounts, profiles, organizations and members, skills, jobs,
applications, evidence, work history, references, open email challenges,
notifications and notification preferences, and messaging — and background jobs. Dedicated SQL stores also persist account metadata, erasure requests, saved searches/jobs, application drafts, job alerts, professional connections, admin audit, flags and billing (see the store list in [`DATABASE.md`](../engineering/DATABASE.md)). Remaining ephemeral routes keep state in process memory and are labelled with
the response header `x-talentsphere-durability: ephemeral` (registry:
`apps/api/src/durability.ts`; admin health diagnostics report the split).

### Transactional email (opt-in)

Brevo is the only provider. Set `EMAIL_PROVIDER=brevo`, `BREVO_API_KEY`
(server/worker secret), `EMAIL_FROM` (a sender authenticated in Brevo), optional
`EMAIL_FROM_NAME` / `EMAIL_REPLY_TO`, and an HTTPS `APP_URL` in both the API
and worker environments. An unrecognised `EMAIL_PROVIDER` is a startup error,
never a silent fallback. **Configured does not mean delivered:** the API reports
durable enqueue; the worker records only that Brevo *accepted* the message
(`messageId` logged). Delivery, bounce and block events are not consumed yet
(no webhook route or table), and Brevo has no idempotency key, so a retry after
a timeout can send a duplicate. The provider response can still be rejected,
delayed or bounced. Validate sender
DNS, delivery and bounce monitoring in staging before claiming issue #44 closed.
With no configuration, deployed creation endpoints fail closed with 503.

### Account metadata and secret handling

User settings and export-request history now use existing `user_settings` and
`data_export_requests` PostgreSQL tables. The BYO AI key uses AES-256-GCM with
a separate `BYO_AI_KEY_ENCRYPTION_KEY` (64 hex chars); no key means storing a
BYO secret is refused, not downgraded to plaintext. Rotate only with a tested
re-encryption plan. Legacy plaintext keys, if any, must be remediated explicitly.
Account erasure clears those tables and a defined set of in-process private
maps, but other modules, shared records and backups still require the owner-
approved full erasure/retention inventory.

### Data export

`POST /api/v1/settings/export` returns a JSON snapshot inline. Evidence
and applications are selected by the candidate **profile** ID; no fabricated
user/profile fallback is emitted. The snapshot includes skill freshness
records and every résumé export of the person's résumés, including deleted
ones, and since ADR-043 a section for every other durable store that erasure
clears (saved jobs and searches, alerts, career goal, connections, uploaded
file metadata, drafts, enrolments and certificates, assessments, imports,
organization memberships, billing, erasure requests), so an access request
answers what erasure would remove (GAP-213;
`tests/integration/data-export-coverage.test.ts`). CSV is refused with 503 until genuinely
implemented; no dead `downloadUrl` is returned. This is a partial snapshot:
data in non-durable modules is not a complete statutory export. Full export
coverage, retention and downloadable archive policy remain release gates.
The JSON metadata deliberately makes **no statutory compliance claim** while
the archive contains only a subset of personal data.

### Transactional email operational gate

The Brevo adapter is present and **opt-in**, not proof of mailbox delivery.
Before enabling public verification, authenticate the sender domain in Brevo
(SPF, DKIM, DMARC records at the DNS host), install
`EMAIL_PROVIDER=brevo`, `BREVO_API_KEY`, `EMAIL_FROM`, and `APP_URL` in the
API and worker secrets, send both code and referee-link emails to real staging
mailboxes, and record delivery, bounce and failure evidence. For a first check
with the same configuration, build the worker and run
`node apps/worker/dist/email/send-test.js <your mailbox>`: it sends one message
of each template with placeholder values and prints only Brevo's acceptance.
The deploy compose files pass the email variables to both services. Never put sample
one-time tokens or provider credentials in GitHub evidence. Pending delivery is
not successful delivery. Without approved provider configuration, deployed
verification creation refuses requests; do not relabel that as delivered.

### Target database preflight (read-only)

Run from the repository root with `DATABASE_URL` pointing **only** at the
intended target. Output contains check identifiers and counts, not personal
records or secrets; nonzero exit status blocks promotion.

```sh
# Before applying migration 00043 on an EXISTING populated database:
node scripts/release-preflight.mjs --mode=pre-00043
# After applying all migrations; also run in CI against clean Postgres:
node scripts/release-preflight.mjs --mode=schema
# On staging/production, from an external monitor after the worker is running:
node scripts/release-preflight.mjs --mode=operational
```

The pre-00043 run detects case-folded email duplicates, active-application
collisions and candidate IDs with no corresponding user record. Resolve conflicts
under an approved backfill plan, **not by deleting rows automatically**. The
schema run detects changed applied SQL, missing 00043/00049, required indexes,
foreign-key targets, and sensitive-table RLS enablement. The operational run
also fails on stale worker heartbeat (45 seconds), queued jobs overdue by five
minutes, or terminal job failures within the past hour. Wire the nonzero exit
status to an external monitoring/alerting service; running the script once
creates no ongoing alerts. It checks RLS is enabled, **not** that hosted roles,
grants and all policies prove cross-tenant isolation.

These checks do **not** demonstrate an actual populated-database upgrade,
backup/point-in-time restore, load or cold-boot performance, HTTPS reverse
proxy, multi-replica admission, rolling deploy or incident response. Capture
separate staging evidence and operator approval before closing #46 or #47.

### Logs and alerting

- Pino JSON logs with redaction of credentials and tokens.
- Refused requests (4xx) log at `info` as `API request rejected` with status and code;
  server faults (5xx) log at `error` as `API request failed` with the stack. **Alert on
  error-level logs**: they now mean something is broken.
- Every response carries `x-request-id`; error bodies carry the same id as `request_id`.

### Health

- `/health` — liveness. `/api/v1/health` — adds environment. Both are exempt from the rate limiter, so a load balancer's polling can never throttle the API into looking dead.
- `/ready` — readiness: a live database round trip (2 s budget, result cached 1 s), answering ready or not ready; 503 when the writer lease is lost. The worker is not a dependency. Both Caddyfiles (`deploy/oracle/Caddyfile`, `deploy/coolify/Caddyfile`) proxy `/health` and `/ready` to the API, so an uptime monitor on `https://<domain>/ready` sees the API's answer (GAP-100, closed; re-read 2026-12-21). Until that fix only `/api/*` reached the API and these paths returned the web page.
- `GET /api/v1/admin/health-diagnostics` (platform admin) — storage mode, database
  reachability (a live round-trip), queue status and active job count, and how many routes
  are durable. Worker liveness uses the database heartbeat and flags an absent or stale worker.
  Also monitor overdue queued and failed/dead jobs; health is not a delivery receipt.


### Stripe configuration and troubleshooting

`BILLING_MODE=stripe` requires `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` and
at least one distinct configured `STRIPE_PRICE_*` ID. The six optional catalog
keys cover candidate pro, recruiter starter and recruiter enterprise, monthly
or yearly. Deployed return links require HTTPS `APP_URL`; production refuses
Stripe test-mode keys. The server chooses prices and checks plan role eligibility.
Provider price amounts/currency are external configuration and must be reconciled
with the domain catalog before release.

Register the callback path `/api/v1/billing/stripe-webhook` for the events handled
by `normalizeEvent`: checkout completion, subscription created/updated/deleted,
invoice paid/payment_failed and charge refunded. The generic `/billing/webhook`
uses a different signature. Portal setup is external. A checkout redirect alone
is not subscription confirmation; inspect persisted subscription/events and
provider logs. Watch superseded subscriptions, webhook throttling and failed
post-commit event enqueue. Disputes and voided invoices remain unsupported.

### Common local failures

| Symptom | Check |
| --- | --- |
| Missing workspace export or stale behavior | API/worker import existing `dist`; operator rebuild required after source changes |
| Database boot failure | `DATABASE_URL`, schema/ledger and storage mode; no automatic memory fallback |
| Second API refuses boot | Existing session advisory writer lease; do not launch another writer |
| Sessions expire after every restart | Stable private `TOKEN_SECRET`; do not use published test keys |
| Queue degraded despite API liveness | Heartbeat age, long claim batch, database reachability, retry/dead records |
| Email route returns 503 | Deployed provider configuration and durable enqueue; sender/delivery require separate evidence |
| Checkout unavailable | Billing mode, server catalog IDs, secrets and account role; never supply a client-controlled price |
| Changes made directly in SQL do not appear | Restart/re-hydrate the API for core read-model records |

The AI flags are parsed by a strict true/false parser (`envBoolean` in
`packages/config/src/env.ts`), but no code reads them (see "Settings declared but not
read"). The flags do not establish a connected paid model provider.

## 10. Project maintenance tooling

> Merged on 2026-11-25 from `docs/engineering/PROJECT_MAINTENANCE.md` (title: "Project maintenance tooling"). The text is unchanged except that its headings moved down one level. Restore the original with `git show 2ca2ba8:docs/engineering/PROJECT_MAINTENANCE.md`.

Source cross-check: `431c425a`, 2026-10-23. The current tool is
[clean-reinstall.bat](../../clean-reinstall.bat) with
[clean-reinstall.ps1](../../clean-reinstall.ps1). The older Bash
`project-maintenance.sh` and its test script are absent. Their unique usage,
requirements and test history are preserved in the
[maintenance archive](../reports/AUDITS_2026-10.md#repository-maintenance-audit-and-proposed-design).

### Current execution path

The batch wrapper selects `pwsh.exe` when available, otherwise `powershell.exe`,
forwards arguments to the engine and propagates its exit code. It explicitly
uses process-scoped ExecutionPolicy Bypass; this is source behavior, not an
instruction to bypass a host refusal.

The engine binds PowerShell parameters, validates the root, initializes a log,
discovers projects/workspaces, resolves cleanup candidates, optionally prompts,
then cleans and/or invokes installers/builds. `Get-DiscoveredProjects`,
`Test-SafePathContainment`, `Resolve-ProjectCleanTargets`, `Invoke-SafeClean`,
`Resolve-Executable`, `Invoke-ToolCommand` and `Invoke-ReinstallAndBuild` are the
existing extension points. It recognizes multiple ecosystem manifests and uses
workspace membership to skip redundant member installations. Runtime correctness
for every ecosystem is unverified by this documentation pass.

Use native parameter spelling when inspecting help:

```powershell
powershell.exe -NoProfile -File .\clean-reinstall.ps1 -Help
```

`-DryRun`, `-CleanOnly`, `-InstallOnly`, `-Build`, `-DeepClean`, `-Root`, `-Exclude`,
`-MaxDepth` (default 5), `-ContinueOnError`, `-Yes` and `-VerboseOutput` are declared
parameters. The script also advertises double-dash aliases; cross-shell parsing
was not exercised here.

### Important differences from the historical safety claims

- Dry-run skips cleanup/install execution but **writes a timestamped log** under
  the selected root, falling back to the temporary directory. It is not a
  zero-filesystem-write inspection.
- The confirmation branch applies to an invocation without arguments. Explicit
  operation flags can execute without another confirmation; do not assume every
  mutation prompts or that `-Yes` is always required.
- Cleanup/install/build changes generated outputs and dependency directories.
  Under [AGENTS.md](../../AGENTS.md), inspect side effects first and run only
  authorized, relevant operations. Build/config files are not universally read-only;
  classify impact under R0-R4 and obtain approval where the risk policy requires it.
- Logging redacts selected secret patterns; that is not proof that arbitrary
  installer output cannot contain private data.
- Source contains path-containment/reparse checks and cleanup guards. Historical
  test passes are not certification against races or every filesystem/platform.

### Tests and historical material

`tests/run-tests.ps1` loads four tier files and accepts `-Tier`, `-TestId`,
`-FailFast` and `-VerboseOutput`. Fixtures and stress probes are in `tests/`.
They create/delete files and launch the maintenance engine; they were not run
for this documentation-only change. Review their effects before execution under
the build-file restriction.

The archive retains the original request and the 38-case test report, including
its empty-project-array defect finding. That finding is historical and was not
reproduced here. The duplicate root implementation plan was removed; its exact
copy remains in `.agents/teamwork/orchestrator_1/PROJECT.md`, which is now a section of
[AGENT_TEAMWORK_2026-10.md](../history/AGENT_TEAMWORK_2026-10.md#agentsteamworkorchestrator_1projectmd).

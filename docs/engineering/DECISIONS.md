# Architecture decision records

> **Status.** Living document. It holds the full text of every decision from ADR-015 on, and the state of the two early series. The next free number is ADR-057. The [ADR review](#adr-review-2026-11-30) is a snapshot of 2026-11-30 and does not cover later decisions.
>
> **How to use it.** A decision holds until a later one replaces it. The later record names the one that it replaces.

## Early decisions, ADR-001 to ADR-013

> **Two early series share the numbers 001 to 013. Both are closed: no number is reused or renumbered.** Always write "SSOT ADR-009" or "ARCHITECTURE ADR-010". A bare ADR-001 to ADR-013 is an error in new text. ADR-014 was never assigned. From ADR-015 on, one series lives in this file; the next free number is ADR-054.

| No. | SSOT decision (intent) | Status now | ARCHITECTURE decision (as built) | Status now |
| --- | --- | --- | --- | --- |
| ADR-001 | Supabase Auth issues sessions | Replaced by ADR-017, ADR-019, ADR-035 | Fastify modular monolith | In force (ADR-049) |
| ADR-002 | React and Vite, Fastify monolith, PostgreSQL | In force | Pure domain functions | In force |
| ADR-003 | Baseline tables, row-level security, deny by default | Partly met: RLS is on for all 119 tables, but the API role bypasses it (GAP-003) | Memory persistence | Replaced for the core by ADR-015 |
| ADR-004 | Realtime is optional | Not built | Self-issued HMAC sessions | In force; the token travels in a cookie since ADR-019 |
| ADR-005 | Stripe webhook idempotency and demo stubs | Idempotency in force; demo stubs dropped (DECISIONS, ADR review of 2026-11-30) | Shared Zod contracts | In force |
| ADR-006 | Chrome extension | Not built | Central error envelope | In force |
| ADR-007 | Provider-agnostic media | Not built | Local heuristic AI | In force |
| ADR-008 | Institutional tenancy | Not built | Early memory queue engine | Replaced by the durable worker; code unused |
| ADR-009 | Durable queue, heavy-job worker, Edge Functions | Queue and worker in force; Edge Functions and a second queue dropped (ADR-049, TPD-06) | SQL-as-text migration guard | Replaced by the migration runner |
| ADR-010 | RLS policy generator | Not built | pnpm, packages before apps | In force |
| ADR-011 | Media model owns lesson content | Not built | Reticle for visible changes | Narrowed: browser evidence is required, the tool is optional (C-12) |
| ADR-012 | Domain boundaries, feature-based frontend | In force as a direction (ADR-049) | not used | |
| ADR-013 | Cross-domain through events or service interfaces only | Direction only; no automatic rule checks it | not used | |

## ADR-015 — Persist the core career loop; keep the API's Maps as a read model

_Former file: `docs/engineering/adr/ADR-015-core-loop-persistence.md`._

- **Status:** Accepted. **Ratified 2026-11-26** by [ADR-017](#adr-017--ratify-adr-015-fastify-and-postgresql-are-the-architecture-of-record-issue-46) under the owner's delegated authority. The populated-database rehearsal under "Escalation" is still a step to run before `00043` touches real data.
- **Date:** 2026-10-10
- **Supersedes:** ARCHITECTURE ADR-003 ("in-memory Maps as runtime persistence") for the entities listed below.

### Context

Until this change every user, organization, job, application, evidence item and work-history record lived in in-process `Map`s inside `buildApp()` and was lost on restart (production audit P0-04). The product's promise — a career record that employers can trust — cannot be kept by a store that forgets. A Postgres schema existed (migrations 00001–00042) and `pg` was already a dependency (durable background jobs, `dbcc2456`), but nothing wrote entity rows.

`apps/api/src/server.ts` has ~270 routes and ~150 Maps. Rewriting every read path to SQL in one step would touch nearly every route and could not be verified in one increment.

### Decision

1. **Write path.** Core-loop entities change only through `persist(...ops: CoreOp[])` (`apps/api/src/server.ts`). In `STORAGE=pg` the ops commit to Postgres in **one transaction** (`PgCoreStore.commit`, `apps/api/src/storage/core-store.ts`); only after `COMMIT` does `applyToReadModel` update the Maps. A failed commit throws before the read model is touched, so the API never acknowledges or serves state it could not save.
2. **Read path.** Reads keep using the Maps, now a read model hydrated from Postgres at boot (before the server accepts traffic).
3. **Scope.** Users, profiles, organizations, memberships, skills, jobs (+ `job_skills`), applications (+ `application_evidence`), evidence (+ `evidence_skills`), verified work history, references and corporate-email challenges; since migration `00044`, notifications and notification preferences, written in the same transaction as the event that causes them; since `00046`, signed-out sessions (`revoked_sessions`); since 2026-10-11, messaging (`message_threads`, `thread_participants`, `messages` from `00006`), each message's notification in its transaction. The routes they serve are listed in `apps/api/src/durability.ts` (`DURABLE_ROUTES`).
4. **Honesty about the rest.** Every other route keeps its state in memory and says so: responses carry `x-talentsphere-durability: ephemeral`, and admin health diagnostics report the split. `tests/security/core-authz.test.ts` checks that every registered route exists and `tests/pg/concurrency.test.ts` checks the header against a real database.
5. **Concurrency (added after adversarial review).** Because a commit is an `await`, two requests can both pass a check before either writes. Update ops carry `base` — the read-model value they were derived from. `persist()` refuses (409 `CONFLICT`, `reason: concurrent_modification`) when another write to the same record is in flight or the record is no longer `base`; Postgres re-checks the decisive columns inside the transaction (`WHERE status = …`, `WHERE attempts = … AND code_hash = …`), so the guarantee also holds against a second writer.
6. **Schema alignment.** Migration `00043_core_persistence_alignment.sql` reconciles schema and domain: missing job/application/evidence columns and CHECKs; BR-15 as a partial unique index (one *active* application per job and candidate, re-applying after withdrawal allowed) instead of a plain `UNIQUE(job_id, candidate_id)`; work-history and reference FKs re-pointed from `profiles(id)` to `users(id)` (the API and the 00041 RLS policies use user ids); reference tokens stored as SHA-256 only (`token_hash`, plaintext column dropped after backfill); a `work_history_email_challenges` table (service-role only); case-insensitive unique emails.

### Consequences

- **Single writer.** The read model makes the API a single writer: run exactly one API process per database. Two replicas would serve diverging state (the database guards in point 5 stop lost updates on the guarded records, not stale reads). A session-level PostgreSQL advisory lock now refuses a second API writer at startup; losing the lock makes the API unhealthy. This still does not permit horizontal scale-out — see `docs/quality/OPERATIONS.md`.
- **Out-of-band changes need a restart.** A row changed directly in SQL (e.g. bootstrapping the first admin) is seen after the API restarts and re-hydrates.
- **Boot time and memory grow with the data.** Hydration reads every core row. Acceptable at pre-launch volume; not at scale.
- **Long-tail modules are still ephemeral** (~220 routes: learning, gamification, interviews, saved searches, connections, billing records, …). They are labelled, not hidden.

### Exit path

Move reads for a module to SQL (repository functions in `apps/api`), delete its Maps, and the single-writer constraint disappears for that module. When no core read uses a Map, the API can run more than one replica. Do this before a second replica is needed, or before core data outgrows comfortable boot-time hydration.

### Verification

- `tests/pg/core-persistence.test.ts` — the whole loop writes real rows; a brand-new process serves identical state after restart; concurrent duplicate sign-ups resolve 201/409/409 with one row; BR-15 re-apply; erasure removes rows and stays erased after restart. Disabling `commit` fails every test (mutation-checked).
- `tests/pg/concurrency.test.ts` — 40 concurrent wrong email codes are all counted (was: recorded as 1, after which the correct code was accepted); a concurrent hire and withdrawal acknowledge exactly one, matching the database. Disabling the guards fails both tests; disabling only the in-process guard (simulating a second writer) still passes — the database guard holds on its own.
- CI runs both files against a `postgres:16` service container (`.github/workflows/ci.yml`), plus a migration-idempotency step.

### Escalation

Schema-changing and constraint-changing (dropping `UNIQUE(job_id, candidate_id)`, dropping `employment_references.token` after hashing it). At adoption no production database was reported; that is not a current deployment claim. The owner should ratify before `00043` is applied to any populated database. `uq_users_email_lower` will fail to build if a database already holds two emails that differ only by case; check first.

## ADR-016 — Measure UI quality in a real browser, and test it adversarially

_Former file: `docs/engineering/adr/ADR-016-browser-measured-ui-quality-gates.md`._

- **Status:** Proposed (a test-strategy decision; no schema, auth or pricing change).
- **Date:** 2026-10-23
- **Deciders:** product owner, whoever maintains `apps/web`.

### Context

The web app (`apps/web`, React 19 + Vite) is verified by Vitest for logic and by Playwright for the UI. The Playwright suite (`tests/e2e`, 236 tests at the time of writing) already measures accessibility (`accessibility.spec.ts`) and layout from 320 px to 2560 px (`responsive.spec.ts`). Two angles were missing: input a hostile user would send, and a sweep that every page loads without script errors or server faults. A "Web Dev Employee" (an AI Employee kit, hired 2026-10-23 into `C:\Users\yashs\ai-employees\web-dev-employee`) will also propose UI changes, so the gates it must pass need to be written down.

### Decision

1. UI quality is measured in Chromium against the built app, with real API records, not in jsdom.
2. Three gates guard every UI change: accessibility (`accessibility.spec.ts`), responsive layout (`responsive.spec.ts`), and hostile use (`hostile-user.spec.ts`, `ui-sweep.spec.ts`).
3. Hostile use means: script payloads in stored and typed text, oversized and SQL-looking input, double submit, forged tokens and roles, a candidate reaching admin data, `return=` redirect targets, hostile URL paths, and hostile API bodies. The assertion is always the app misbehaving (script runs, crash, duplicate write, off-site navigation, 5xx), never a screenshot match.
4. The Web Dev Employee, or any agent, changes the UI on a branch and merges only with these gates green. Build files stay protected under `AGENTS.md`.

### Options considered

| Option | Complexity | Cost | Verdict |
| --- | --- | --- | --- |
| A. Browser-measured Playwright gates (chosen) | Low | None extra | Reuses fixtures and CI; catches what users see |
| B. jsdom component tests plus axe | Medium | New deps | Needs protected `package.json` changes; misses layout |
| C. Hosted visual-regression service | Medium | Subscription | Catches pixels, not behaviour; sends screenshots out |

### Consequences

- Easier: every UI change has the same bar, and a regression in input handling fails CI.
- Harder: the e2e suite grows (about 4.6 minutes for the full run) and runs on one worker.
- Revisit: a visual-regression layer if design drift becomes a problem; component-level tests if the e2e run becomes too slow.

### Findings at adoption

Both new specs passed on first run (20 tests): no script execution, no off-site redirect, no 5xx under hostile input, no cross-user data on screen. This records that the surface held, not that it is unbreakable.

### Action items

1. [x] Add `tests/e2e/hostile-user.spec.ts` and `tests/e2e/ui-sweep.spec.ts`.
2. [ ] Start the Web Dev Employee session in its folder and point it at TalentSphere.
3. [ ] Add a flow to the sweep whenever a new page is added to `apps/web/src/App.tsx`.

## Owner-delegated decisions (2026-11-26)

On 2026-11-26 the owner delegated every open decision in this repository to Claude, with one condition: weigh pros and cons first, then pick what is best for the product. The coordinator added a second condition: where a decision has legal, privacy or money impact, choose the conservative option. Each record below gives the options, the choice and the reason. Each decision is reversible by a later ADR that supersedes it. Production deploys, payment go-live, destructive migrations, account sign-ups, DNS changes and legal sign-off are not done by Claude; each record lists them under "Steps only the owner can run".

| ADR | Decision | Issue or conflict | Implementation |
| --- | --- | --- | --- |
| ADR-017 | Ratify ADR-015; Fastify and PostgreSQL are the architecture of record | #46 | Documentation (this change) |
| ADR-018 | Transactional email: Brevo, through the existing provider-independent service | #44 | Code exists; account and DNS steps for the owner |
| ADR-019 | Browser sessions in an httpOnly cookie with CSRF defence; password reset by email | #49, plan TS-10 | Built: cookie (PRs #103 to #105) and password reset |
| ADR-020 | Files: S3-compatible object storage behind an adapter; ClamAV scanning; uploads refused where no scanner is configured | Plan TS-06 | Built (API); owner: bucket, key, `clamd` |
| ADR-021 | Code execution: self-hosted Judge0 CE on an isolated host; scoring stays refused until it runs; ratify the referee-endorsed skill rule from PR #43 | #49 | Adapter PR after the host exists |
| ADR-022 | Split `server.ts` into per-module Fastify plugins, one module per PR, no behaviour change | Plan TS-12 | Later, after P0 |
| ADR-023 | Course completion stays unverified evidence; its certificate is a completion record, not a skill verification | Plan P-02 | One small PR to follow |
| ADR-024 | Erasure: 14-day cancel window, erasure completed within 30 days of the request; legal text stays a labelled draft until counsel reviews it | #45 | Clocks are implemented and scheduled executor is recorded as built in ADR-044; counsel, legal publication and monitored contact/inbox steps remain owner actions (T-002) |
| ADR-025 | Staging on the existing Oracle assets; one API replica; nightly backups with a monthly restore drill | #47 | Owner runs the deploy steps |
| ADR-026 | Beta durability scope: only modules with a screen are made durable; the rest stay parked or labelled | #48 | Continues as plan TS-03 |
| ADR-027 | Launch free-only; Stripe stays wired and disabled | #50 | Already the default (`BILLING_MODE=disabled`) |
| ADR-028 | `min_cohort_k` = 10 distinct people for every published aggregate | C-8 | Salary built; review aggregates before un-parking |
| ADR-029 | AI output quality follows the SSOT wording (capability-specific evaluation, no universal threshold) | C-22 | Registry corrected (this change) |
| ADR-030 | Free-tier services for the pilot, picked from the Free for Developers list | ADR-018, 020, 021, 025, 027 | Documentation; sign-ups are owner steps |
| ADR-031 | Free security and launch checks (CodeQL, Dependabot, launch scans, mail checks, Pwned Passwords) | Full list review | Settings and checks for the owner; Pwned Passwords PR to follow |
| ADR-032 | Organization roles decide what a member may do: owners and admins run the organization, recruiters post jobs, hiring managers review candidates, plain members only see jobs | CF-14, CF-45, plan TS-04 | Built (`packages/domain/src/org-roles.ts`) |
| ADR-033 | Import v1 takes the file's text in the request, parses it in the API and keeps only the parsed entries; entries become unverified claims (roles as work history, the rest as self-declared evidence); undo within 7 days unless a record has been used | plan TS-08, FR-PRF-019 | Built (`packages/domain/src/imports.ts`, migration 00065, `apps/web/src/pages/ImportPage.tsx`) |
| ADR-034 | Career goal v1: a person names a target role; the skills it needs come from live published postings with that title, not invented templates; the gap list and one next step per skill are computed on read from the skill profile; no score | plan TS-13, §6.5 | Built (`packages/domain/src/career-goals.ts`, migration 00066, `apps/web/src/pages/GoalPage.tsx`) |

### ADR-017 — Ratify ADR-015: Fastify and PostgreSQL are the architecture of record (issue #46)

- **Status:** Accepted 2026-11-26 (delegated).
- **Context:** ADR-015 has run since 2026-10-10 and is the only architecture that exists as code. The other descriptions in the repository (Next.js and Supabase, Spring) are not the running app.

| Option | Pros | Cons |
| --- | --- | --- |
| Ratify ADR-015 as is | Matches the tested code (1,579 unit and integration, 71 PostgreSQL, 265 e2e tests); no migration risk | Single API writer until core reads move to SQL |
| Ratify, and require core reads to move to SQL before a second replica | Same, plus a clear exit from the single-writer limit | Exit work still to do |
| Re-platform (Supabase-first or another stack) | Managed auth and storage | Discards tested code; months of work with no user benefit |

- **Decision:** the second option. ADR-015 is ratified. Its exit path becomes a requirement before anyone runs a second API replica (also plan decision TPD-05).
- **Steps only the owner can run:** before `00043` reaches a populated database, take a backup and check for case-duplicate emails (`SELECT lower(email), count(*) FROM users GROUP BY 1 HAVING count(*) > 1`). Then run `pnpm db:migrate` against a restored copy first and compare row counts.

### ADR-018 — Transactional email provider: Brevo (issue #44)

- **Status:** Accepted 2026-11-26 (delegated).
- **Context:** the worker sends work-email codes and referee links through a provider-independent service (`apps/worker/src/email`); Brevo is the only adapter and passes `tests/unit/email/provider-contract.ts`. Without live delivery, verified work history cannot work for real users.

| Option | Pros | Cons |
| --- | --- | --- |
| Brevo | Adapter built and contract-tested; free tier with a daily cap fits a pilot; EU-based | Lower deliverability reputation than specialist transactional senders |
| Postmark | Strong transactional deliverability | Paid from the first message; new adapter needed |
| Amazon SES | Lowest cost at volume | AWS account, sandbox exit request, new adapter |
| Resend | Simple API | New adapter; younger service |

- **Decision:** Brevo now. Its adapter exists, and switching later is an adapter plus `EMAIL_PROVIDER`, with no call-site changes. Revisit if bounce or spam rates on the pilot exceed what the provider dashboard shows as healthy.
- **Steps only the owner can run:**
  1. Create the Brevo account and an API key restricted to transactional sending.
  2. Choose the sending subdomain (for example `mail.<domain>`). Add Brevo's SPF and DKIM records and a DMARC record (`p=none` first, `quarantine` after two clean weeks).
  3. Set `EMAIL_PROVIDER=brevo`, the API key and the sender address in the worker's environment.
  4. Send the two templates to a real mailbox from staging.

### ADR-019 — Browser session in an httpOnly cookie, with CSRF defence; password reset by email (issue #49, plan TS-10)

- **Status:** Accepted 2026-11-26 (delegated). Built: cookie session and password reset.
- **Context:** the session token is in `localStorage`, readable by any script that runs on the page. There is no account recovery. The token issuer (HMAC, `packages/domain/src/auth.ts`) and revocation work and stay.

| Option | Pros | Cons |
| --- | --- | --- |
| Keep bearer token in `localStorage` | No change | Any XSS steals sessions; issue #49 open |
| httpOnly, `Secure`, `SameSite=Lax` cookie plus CSRF defence | Script cannot read the token; standard practice | CSRF must be handled; CORS needs credentials |
| Move to a hosted identity provider | Managed MFA and recovery | New vendor; migration of every account; INVARIANT-011 |

- **Decision:** the cookie. The API sets `ts_session` (httpOnly; `Secure` when deployed; `SameSite=Lax`; path `/api`) on login and registration, and clears it on sign-out. It accepts the cookie or the existing `Authorization: Bearer` header, so tests, scripts and API clients keep working.
- **CSRF defence:** every state-changing request authenticated by the cookie must carry the header `X-TalentSphere-CSRF: 1`, and its `Origin`, when present, must be in `CORS_ALLOWED_ORIGINS`. Browsers do not send that custom header cross-site without a CORS preflight, which the allow-list refuses.
- **Web app:** stops storing the token. It keeps a non-secret "signed in" marker for UX only (the API stays authoritative, INVARIANT-001).
- **Password reset:** a single-use token, stored only as a hash (INVARIANT-015), expiring after 30 minutes. It is sent by the email worker. Using it advances the session cutoff, which signs out every device. The request endpoint answers the same way whether or not the email exists, and is rate-limited like login.
- **Steps only the owner can run:** none beyond ADR-018. Reset emails need live email delivery to reach users; until then they go to the labelled dev outbox.
- **Built (API side):** `apps/api/src/session-cookie.ts`. Register, login, password change and "sign out other devices" set `ts_session`; sign-out clears it; every session read takes the Bearer header first, then the cookie; where the cookie signs someone in, a write without the CSRF header or from an origin outside `CORS_ALLOWED_ORIGINS` is refused (403), and an optional sign-in ignores such a cookie. A stale cookie never blocks the login form. Cookie headers are redacted from logs. Tests: `tests/integration/session-cookie.test.ts`.
- **Built (web side):** the web app keeps no token. `apps/web/src/lib/session.ts` stores only the signed-in user as a UI marker (and removes a token an older version left); `apiFetch` sends `X-TalentSphere-CSRF: 1` with the cookie and never an `Authorization` header. E2E specs seed the cookie (`sessionCookie` in `tests/e2e/fixtures.ts`). Someone signed in before this change is asked to sign in once more, because their browser has no cookie yet.
- **Built (password reset):** `POST /api/v1/auth/password-reset/request` answers 202 with the same message for every email, and for a known account stores a reset token (`password_reset_tokens`, migration 00058; only the SHA-256 hash) and queues `auth.password_reset_requested`, which the worker sends as the `auth.password_reset` email with a link to `/reset-password#token=…` (the token stays in the URL fragment). At most three links an hour are sent to one account; further requests get the same answer and send nothing. `POST /api/v1/auth/password-reset/confirm` claims the token in one statement (so a link works once even under a race), refuses it after 30 minutes, sets the new password, advances the session cutoff, ends the account's other unused links, clears the cookie and does not sign anyone in. A password change also ends unused links; account erasure deletes them. Rules: `packages/domain/src/auth.ts`. Web: `/forgot-password` (linked from sign-in) and `/reset-password`. Tests: `tests/unit/password-reset-domain.test.ts`, `tests/integration/password-reset.test.ts`, `tests/pg/password-reset.test.ts`, `tests/e2e/password-reset.spec.ts`. The raw token is in the queued job payload only until the job finishes, when `SECRET_PAYLOAD_KEYS` (`packages/domain/src/background-jobs.ts`) removes it, as for reference links; it stops working after 30 minutes. (Corrected 2026-12-23: this said 7 days, which is how long the rest of the job is kept.)

### ADR-020 — Files: S3-compatible object storage behind an adapter, with malware scanning (plan TS-06)

- **Status:** Accepted 2026-11-26 (delegated). Built (API): adapter, `files` table and upload routes, with no vendor SDK. No screen used them at that date. *Update: since ADR-039 the Résumés page uploads, downloads and deletes résumé files; profile-photo and import uploads still have no screen.*
- **Context:** there is no upload route. Resumes, imports, profile photos and course media all need one.

| Option | Pros | Cons |
| --- | --- | --- |
| Oracle Object Storage (S3-compatible API) | Same cloud as the staging assets in `deploy/oracle`; Always Free allowance; no new vendor relationship | Oracle-specific console and IAM |
| Cloudflare R2 | No egress fees; S3-compatible | New vendor |
| AWS S3 | Most mature | New account; egress fees |
| Supabase Storage | Managed | Tied to Supabase Auth policies the API does not use |
| Bytes in PostgreSQL | No new service | Bloats backups and the database; poor for media |

- **Decision:** one `ObjectStore` interface with two adapters:
  - local disk for development and tests;
  - S3-compatible, implemented with native `fetch` and AWS Signature V4, so no new dependency and no build-file change.
- **Target:** Oracle Object Storage, because it sits next to the staging host. R2 or S3 is a configuration change.
- **Scanning:** a `MalwareScanner` interface, with ClamAV (`clamd`) as the deployed scanner. Where no scanner is configured, a deployed API refuses uploads rather than storing unscanned files.
- **Access:** files are private and served only through short-lived signed URLs after an authorization check.
- **Steps only the owner can run:**
  1. Create the bucket and a customer secret key with access to that bucket only: write, read, delete and list its objects. The API lists the records of erased accounts (GAP-304).
  2. Set the storage environment variables.
  3. Add a `clamd` container to the Oracle Compose file. `deploy/` is a protected path, so Claude proposes the change and the owner applies it.
- **Built:** `apps/api/src/file-storage/object-store.ts` (`LocalDiskObjectStore`; `S3ObjectStore` with SigV4 over `fetch`, checked against the S3 reference signatures), `apps/api/src/file-storage/malware-scanner.ts` (`ClamdScanner`, clamd INSTREAM over TCP), `apps/api/src/file-routes.ts` and migration 00059 (`files`: metadata only). `POST /api/v1/files?purpose=…&name=…` takes the file as the request body with its Content-Type. The rules are in `packages/domain/src/files.ts`: resume PDF or DOCX up to 5 MB, profile photo PNG, JPEG or WebP up to 2 MB, import JSON or CSV up to 2 MB. The first bytes must match the type, and an account keeps at most 50 files. Every upload is scanned when a scanner is set; a deployed API without one answers 503. Outside deployed environments unscanned files are stored marked `not_scanned`. `GET /api/v1/files/:id/url` gives the owner a 5-minute signed link (a presigned S3 URL, or an HMAC-signed API link for local storage); anyone else gets 404. Deleting a file, or erasing the account, removes the row and the object. Settings: `FILE_STORAGE`, `FILE_STORAGE_DIR`, `S3_*`, `CLAMAV_HOST`, `CLAMAV_PORT` (`.env.example`); a half-configured S3 store stops the API at boot. Tests: `tests/unit/files-domain.test.ts`, `tests/integration/files.test.ts`, `tests/pg/files.test.ts`. Not built: an expiry job for unused files, and the `clamd` service in `deploy/oracle` (owner step 3).

### ADR-021 — Code execution sandbox and scoring trust rules (issue #49)

- **Status:** Accepted 2026-11-26 (delegated). Until the sandbox runs, behaviour stays as today: submissions are stored with `executed: false`, and interview execution is refused in staging and production.

| Option | Pros | Cons |
| --- | --- | --- |
| Self-hosted Judge0 CE (isolate sandbox) on its own host | Mature, many languages, per-run CPU, memory and time limits, network off; data stays with us | A host to run and patch; GPL-3.0 (fine as a separate network service) |
| Piston (self-hosted) | MIT licence, simple | Weaker isolation and resource accounting |
| Hosted Judge0 or a commercial API | Nothing to run | Candidate code and tests leave our systems; per-run cost |
| Run code in the API host or in the browser | Cheap | Unsafe (server) or untrustworthy (browser); issue #49 forbids an unsafe `eval` |

- **Decision:** self-hosted Judge0 CE on a dedicated host with no route to the database or the internal network, behind a `CodeRunner` adapter. Hidden tests stay server-side.
- **Trust rules:** ratify the rule PR #43 merged on 2026-10-18. The work-history skill bonus needs two distinct skills that independent referees confirmed; self-declared skill lists earn nothing. Executed evidence will count once the runner exists. No migration of stored scores is needed: a score is recomputed from records.
- **Steps only the owner can run:** provision the runner host (a separate Oracle Always Free VM is enough for a pilot), install Judge0 CE with networking disabled for submissions, and expose it only to the API host.

### ADR-022 — Split `apps/api/src/server.ts` into per-module plugins (plan TS-12)

- **Status:** Accepted 2026-11-26 (delegated). Scheduled after the P0 items.

| Option | Pros | Cons |
| --- | --- | --- |
| Leave the 13,887-line file | No churn | Every change touches one file; hard to own or review per module |
| One big-bang split | Done at once | Huge diff; conflicts with all in-flight work; hard to review |
| One Fastify plugin per module, one module per PR, no behaviour change | Each PR small and reviewable; tests prove nothing changed | Many PRs; shared Maps need a passed-in context during the transition |

- **Decision:** the third option. Start with modules no open branch touches. Each PR moves routes only, with all suites passing unchanged.
- **Pattern** (from `apps/api/src/file-routes.ts`): a `registerXRoutes(app, deps)` function in its own file. `deps` passes the shared read-model Maps and helpers in, read-only where the routes only read. A dependency declared later in `buildApp` is passed as a function, so it is read when a request arrives. The file is added to the list `tests/security/route-authz-sweep.test.ts` reads.
- **Progress:** 2026-11-27, the skill profile, explained job match and career goal routes moved to `apps/api/src/skill-routes.ts` (PR #121), then the seven profile import routes to `apps/api/src/import-routes.ts` (PR #122), then the saved search, job alert and saved job routes to `apps/api/src/saved-job-routes.ts` (PR #123), then the portfolio routes to `apps/api/src/portfolio-routes.ts` (PR #124), then the resume builder routes to `apps/api/src/resume-routes.ts` (PR #125), then the notification center routes to `apps/api/src/notification-routes.ts` (PR #126), then the challenge and assessment session routes to `apps/api/src/challenge-routes.ts` (PR #127), then the salary report and benchmark routes to `apps/api/src/salary-routes.ts` (PR #128), then the gamification routes to `apps/api/src/gamification-routes.ts` (PR #129), then the activity and contribution score routes to `apps/api/src/activity-routes.ts` (PR #130), then the product analytics routes to `apps/api/src/analytics-routes.ts` (PR #131), then the referral request routes to `apps/api/src/referral-routes.ts` (PR #132), then the warm introduction routes to `apps/api/src/warm-intro-routes.ts` (PR #133), then the skill endorsement routes to `apps/api/src/endorsement-routes.ts` (PR #134), then the skill supply and demand forecast routes to `apps/api/src/skill-forecast-routes.ts` (PR #136), then the career trajectory and progression benchmark routes to `apps/api/src/career-trajectory-routes.ts` (PR #137), then the learning impact routes to `apps/api/src/learning-impact-routes.ts` (PR #138), then the talent pool routes to `apps/api/src/talent-pool-routes.ts` (PR #139), then the behavioral talent discovery routes to `apps/api/src/behavioral-discovery-routes.ts` (PR #140), then the talent segmentation routes to `apps/api/src/talent-segmentation-routes.ts` (PR #141), then the alumni network routes to `apps/api/src/alumni-routes.ts` (PR #142), then the application draft routes to `apps/api/src/application-draft-routes.ts` (PR #143), then the skill freshness routes to `apps/api/src/skill-freshness-routes.ts` (PR #144), then the employer reputation routes to `apps/api/src/employer-reputation-routes.ts` (PR #145), then the instructor reputation routes to `apps/api/src/instructor-reputation-routes.ts` (PR #146), then the multi-context reputation routes to `apps/api/src/reputation-routes.ts` (PR #147), then the application feedback routes to `apps/api/src/application-feedback-routes.ts` (PR #148), then the technical interview routes to `apps/api/src/interview-routes.ts` (PR #149), then the job template routes to `apps/api/src/job-template-routes.ts` (PR #150), then the AI gateway routes to `apps/api/src/ai-routes.ts` (PR #151), then the connection routes to `apps/api/src/connection-routes.ts` (PR #152), then the search and command palette routes to `apps/api/src/search-routes.ts` (PR #154); 2026-12-22, the direct messaging routes to `apps/api/src/message-routes.ts`, then the moderation routes to `apps/api/src/moderation-routes.ts`, then the work history and reference routes to `apps/api/src/work-history-routes.ts`, then the course, certificate and public proof routes to `apps/api/src/course-routes.ts`, then the evidence routes to `apps/api/src/evidence-routes.ts`; 2026-12-23, the skill catalogue and relation routes to `apps/api/src/skill-routes.ts`, then the job routes to `apps/api/src/job-routes.ts`, then the application routes to `apps/api/src/application-routes.ts`, then the administration routes to `apps/api/src/admin-routes.ts`, then the billing routes and the Stripe set-up to `apps/api/src/billing-routes.ts`. A module that emits background jobs is added to the list the dispatch-kind drift guard reads (`tests/unit/background-jobs.test.ts`).

### ADR-023 — Course completion is not skill verification (plan P-02)

- **Status:** Accepted 2026-11-26 (delegated).
- **Context:** ARCHITECTURE §20 said completion could mint authority-verified evidence. Commit `bbeb331` (C-20) already made completion evidence start `unverified` with the description "not assessed". The certificate still names a "Verified Credential Authority".

| Option | Pros | Cons |
| --- | --- | --- |
| Completion counts as verified evidence | Learners feel rewarded | Attendance is not ability; employers would be misled ("verified over claimed", SSOT §3.1) |
| Completion stays unverified; a graded final assessment can raise the rung later | Honest; matches the evidence ladder | Completion certificates carry less weight |

- **Decision:** the second option. Completion evidence stays `unverified`. The certificate is a **completion record**: "verified" on it means only that the certificate is authentic. Only a graded assessment, once executed assessments exist (ADR-021), may raise course evidence above `unverified`.
- **Built:** the public verify answer names "TalentSphere course completion records" and carries `recordOf: 'course_completion'` (`verifyPublicCertificateProof`, `packages/domain/src/lms.ts`). The verify page calls it a "Course completion record" and says it is not an assessment of skill.

### ADR-024 — Erasure clocks and legal text (issue #45; SSOT DOR-017)

- **Status:** Accepted 2026-11-26 (delegated). Legal text stays a labelled draft (conservative: Claude is not counsel).
- **Context:** the code gives a 30-day grace period (`GDPR_GRACE_PERIOD_DAYS = 30`). The privacy page promises purge "within 30 days". SSOT DOR-017 notes that a 30-day cancel window and a 30-day completion deadline cannot both run from the same start. The GDPR expects a response without undue delay, within one month.

| Option | Pros | Cons |
| --- | --- | --- |
| 30-day cancel window, then erase | Most forgiving for accidental requests | Erasure lands after day 30; breaks the page's promise and the one-month expectation |
| 14-day cancel window, erasure completed by day 30 from the request | Both clocks hold from one start; keeps the published promise; still forgiving | Shorter undo window |
| Immediate erasure, no window | Simplest | Accidental and coerced requests cannot be undone |

- **Decision:** the second option:
  - The cancel window is 14 days from the request.
  - Erasure must be completed within 30 days of the request.
- **Recruiter-owned data (amended 2026-12-23, owner approved, GAP-313):** a job belongs to the company, not to the person. When an account is erased and no other active owner or admin of the company remains, the company's published and paused jobs are closed. When one remains, nothing about the jobs changes. The company record stays in both cases.
  - The first text closed "the person's jobs" and archived the company. A job does not record who posted it, and a company has no archived state, so it could not be built.
- **Execution:** the request stays at "request, status and cancel" until a scheduled executor is observed running. No automatic expiry is claimed before then.
- **Built:** `GDPR_GRACE_PERIOD_DAYS` = 14 and `ERASURE_COMPLETION_DAYS` = 30 in `packages/domain/src/settings.ts`; the request route returns `completeBy`. The Profile "Delete account" dialog still erases at once (with the current password, SSOT-AMD-01); that is the person's own choice and needs no window.
- **After a restore (2026-12-23, owner approved, GAP-304):** a backup is older than the erasures made after it. So each erasure also writes a record to object storage (ADR-020), outside the database: the account id as the object's name, and the time. The API reads these records before it takes traffic and then every hour, and erases again every account that a restore brought back.
  - The record is written after the account is closed, never before, so a failed erasure cannot leave a record that deletes a live account later. If the record cannot be written, the erasure is not finished and is tried again.
  - Rejected: a table in the database, because the restore replaces it; a list that the operator keeps by hand, because an account deleted at once from the Profile page is on no list.
  - Limit: with `FILE_STORAGE=local` the records are on the API host. They survive a database restore there, but losing the host loses those made since the last backup. `FILE_STORAGE=s3` has no such limit.
  - The records are kept without a time limit. Whether the id of an erased person may be kept is question 10 for counsel ([SECURITY §14](../quality/SECURITY.md#14-privacy)).
- **Legal pages:** stay marked as drafts.
- **Steps only the owner can run:**
  1. Have counsel review the privacy policy and terms, including the operator's legal identity and the India DPDP and GDPR positions.
  2. Create monitored `privacy@` and `security@` inboxes and set `VITE_PRIVACY_EMAIL` and `VITE_SECURITY_EMAIL` (added in PR #43).
  3. Remove the draft notice only after sign-off.

### ADR-025 — Staging deployment, single writer, backups and restore (issue #47)

- **Status:** Accepted 2026-11-26 (delegated). No production deploy is made by Claude.

| Option | Pros | Cons |
| --- | --- | --- |
| Oracle Always Free with the existing `deploy/oracle` assets | Assets, proxy and recovery runbook already exist; no cost | Single region; small instances |
| Managed platform (Render, Fly, Railway) plus managed PostgreSQL | Less operations work | Monthly cost; new deploy assets |
| Kubernetes | Scales | Far beyond current need; the read model allows only one API writer anyway |

- **Decision:** Oracle for staging and the pilot. Exactly one API replica, enforced by the existing advisory lock. Worker heartbeat and queue-age checks are on the admin health endpoint.
- **Backups:**
  - nightly `pg_dump`, kept 14 days, plus weekly dumps kept 4 weeks (8 weeks until ADR-056 changed it on 2026-12-24);
  - stored in the object storage bucket of ADR-020;
  - a restore drill every month, with time-to-restore recorded in `deploy/oracle/RECOVERY.md` (owner-maintained; `deploy/` is protected).
- **Confirmed for the launch (2026-12-24):** the owner chose PostgreSQL on this host as the launch database ([ADR-054](#adr-054--owner-decisions-before-launch-age-kept-records-database-and-alerts)).
- **Steps only the owner can run:** follow `deploy/oracle/README.md` to bring up staging, run the first restore drill, and record it. Production stays a separate go decision for the owner.

### ADR-026 — Beta durability scope (issue #48)

- **Status:** Accepted 2026-11-26 (delegated).
- **Decision:** a module is made durable only if a web screen uses it. The order is resumes (built, T-007), then portfolio, course progress, challenge submissions, and moderation reports and appeals (plan TS-03). One PR per module, each with PostgreSQL restart and isolation tests.
- **Everything else:** either parked behind flags (plan decision TPD-04, PR #101) or keeps its `ephemeral` label and has no screen.
- **Rejected:** a mass rewrite of every ephemeral route. Issue #48 itself rules it out.

### ADR-027 — Launch free-only (issue #50)

- **Status:** Accepted 2026-11-26 (delegated). This is the conservative money option.

| Option | Pros | Cons |
| --- | --- | --- |
| Free-only launch, Stripe wired but disabled | No payment, tax or refund obligations before product fit; matches TPD-10 (candidates free) | No revenue during the pilot |
| Paid employer plans at launch | Early revenue signal | Needs live Stripe verification, tax, refund policy and legal review first |

- **Decision:** free-only. `BILLING_MODE=disabled` stays the default, and the checkout page keeps denying paid activation. Prices in `PRICING.md` remain recommendations. Paid employer plans are revisited after the pilot measures `ns.evidence_backed_conversations`.
- **Steps only the owner can run (later):** a live Stripe account, tax settings, a refund policy reviewed by counsel, then `BILLING_MODE=stripe` in staging first.

### ADR-028 — One small-cell threshold: `min_cohort_k` = 10 distinct people (conflict C-8)

- **Status:** Accepted 2026-11-26 (delegated). This is the conservative privacy option.
- **Context:** SSOT Amendment G sets k ≥ 10 for public and sensitive cells. Registry BR-158 and BR-178 say k ≥ 5. The code used 5 for salary benchmarks (`SALARY_BENCHMARK_MIN_COHORT`) and counted reports, not people, while one account may file 5 reports a day. Employer and instructor review aggregates have no display threshold at all: their `< 5` checks only switch off outlier trimming.

| Option | Pros | Cons |
| --- | --- | --- |
| k ≥ 5 (registry) | More cells shown | Weaker re-identification protection; below the SSOT default, which needs counsel to lower |
| k ≥ 10 distinct people (SSOT) | Stronger protection; one rule everywhere | Fewer cells shown early on |

- **Decision:** k ≥ 10, counted as distinct people (a person who files two reports counts once). It applies to salary cells and employer and instructor review aggregates. Features that already use a higher value keep it: learning impact 30, career benchmarks 20, application feedback 10. The registry rows BR-135, BR-158 and BR-178 change to match.
- **Built:** salary benchmarks count distinct people with a floor of 10 (`SALARY_BENCHMARK_MIN_COHORT`, `countDistinctReporters` in `packages/domain/src/salary-intelligence.ts`). Employer and instructor review aggregates are parked (TPD-04, `FEATURE_REPUTATION`), so nobody sees them; the k ≥ 10 rule must be added to them before that flag is turned on.
- **Update 2026-12-22 (owner decision):** company pay summaries (BR-180) follow the same rule. Their separate minimum of 3 is withdrawn: `queryCompanySalarySummary` uses `SALARY_BENCHMARK_MIN_COHORT`, and a caller can raise it but not lower it. The company view stays empty until ten people there have reported. The privacy page no longer claims random noise or differential privacy, because neither is built (conflict C-26). Counsel has not reviewed the page.

### ADR-029 — AI output quality rules follow the SSOT wording (conflict C-22)

- **Status:** Accepted 2026-11-26 (delegated).
- **Context:** for BR-065 and BR-066, SSOT says "capability-specific evaluation, no universal confidence threshold" and the registry says "below 0.7 disclaimer, below 0.5 suppressed". No code implements either. BR-35 and BR-208 cite different sections.

| Option | Pros | Cons |
| --- | --- | --- |
| Registry thresholds (0.7 and 0.5) | Simple to test | Confidence scores are not comparable across models or tasks, so one number gives false assurance |
| SSOT wording | Each AI feature is gated by its own evaluation set (plan §17.1) and falls back to non-AI | Each feature needs its own gate |

- **Decision:** the SSOT wording. The registry rows BR-065 and BR-066 now carry it, BR-208 cites SSOT §15.10, and BR-35 cites SSOT §10.19.

### ADR-030 — Free-tier services for the pilot (Free for Developers list)

- **Status:** Accepted 2026-11-27 (delegated). Documentation only: no code, dependency or `deploy/` change is made by this record.
- **Context:** ADR-027 launches free-only, so every service the pilot runs on must have a free tier. The owner shared the [Free for Developers](https://free-for.dev/) list ([source README](https://github.com/ripienaar/free-for-dev), read 2026-11-27). The limits below are as that list states them; providers change them, so check each provider's own pricing page at sign-up.
- **Rules applied:** keep ADR-018, ADR-020, ADR-021 and ADR-025 unless a free tier gives a clear gain. Prefer services we run ourselves on the Oracle host over a new processor of personal data (conservative privacy). Never pick a tier that is free only for non-commercial use. Never pick a tier that needs a card unless the owner chooses it (conservative money).

| Need | Pick | Free tier (as listed) | Why, and what was rejected |
| --- | --- | --- | --- |
| API, worker and web hosting | **Oracle Cloud Always Free** (ADR-025, unchanged) | 2 Arm Ampere A1 cores and 12 GB, usable as one or two VMs; 2 AMD VMs of 1 GB; 200 GB block volume; 10 TB egress a month | `deploy/oracle` already targets it. Web, API and worker stay on one origin, which the `ts_session` cookie (ADR-019, `SameSite=Lax`, path `/api`) relies on. Rejected: Render, Koyeb (512 MB) and Netlify, Vercel or Cloudflare Pages for the web app, because they split the origin or sleep. **Risk:** Oracle reclaims Always Free instances it deems idle. |
| PostgreSQL | **PostgreSQL 16 in `deploy/oracle/compose.yaml` on the Arm VM** (ADR-025, unchanged) | Uses the VM's block volume | No new processor; the hosted Supabase path is blocked by the [migration gate](HOSTED_SUPABASE.md#hosted-supabase-migration-gate-and-dependency-audit). Rejected: Neon (0.5 GB a project, scales to zero after 5 minutes, which breaks the API's boot-hydrated read model and advisory-lock writer lease), Aiven (1 GB storage), Koyeb (one small database), CockroachDB (a different engine with a PostgreSQL wire protocol; the 57 migrations are untested on it). Oracle's free databases are not PostgreSQL. |
| File storage and backups | **Oracle Object Storage** (ADR-020, unchanged) | 10 GB | Same cloud as the host; S3-compatible, so the planned SigV4 adapter works. 10 GB is shared with ADR-025's backups, so keep backup retention as set there and watch usage. Fallbacks, configuration only: Cloudflare R2 (10 GB a month, no egress fees) or Backblaze B2 (10 GB). Rejected: Uploadcare and Cloudinary (media processors holding resumes), Supabase Storage (ADR-020). |
| Transactional email | **Brevo** (ADR-018, unchanged) | 300 emails a day, 9,000 a month | Adapter built and contract-tested. Next-best free tiers if Brevo fails: Mailjet (200 a day), Mailtrap (150 a day), Resend (100 a day, one domain); each needs a new adapter. Rejected: Postmark (100 a month), MailerSend (500 a month), Amazon SES (free only for 6 months). |
| `privacy@` and `security@` inboxes (ADR-024) | **Cloudflare Email Routing** (part of the free Application Services plan) | Free forwarding to an existing mailbox | Gives monitored addresses on the product domain with no mailbox to run. Alternative: ImprovMX. |
| DNS, TLS, CDN | **Cloudflare free plan, DNS only at first** | Unlimited domains, DNS, DDoS protection, CDN, SSL, WAF, 1 rate-limit rule a domain | Caddy keeps issuing the TLS certificate. The proxy ("orange cloud") stays off for the pilot, because a proxy terminates TLS and would see every request's personal data; turn it on only for a DDoS need, and list Cloudflare in the privacy policy first. |
| Code execution (judging) | **Self-hosted Judge0 CE** (ADR-021, unchanged), on a second Arm VM carved from the Always Free allowance | Splits the 2 A1 cores and 12 GB into two VMs | Candidate code stays with us. **Unverified:** whether Judge0 CE runs on Arm (its published images may be x86-64 only), and the 1 GB AMD VMs are too small. Test this first. If it does not run, scoring stays refused, which is today's behaviour, and the host becomes a paid decision for the owner. Rejected: hosted compilers (JDoodle 200 credits a day, OnlineCompiler.io 100,000 runs a month), because candidate code and hidden tests would leave our systems. |
| Uptime and job monitoring | **UptimeRobot** for `/ready` and the web origin; **healthchecks.io** as a dead-man's switch for the nightly backup | UptimeRobot: 50 monitors, 5-minute checks. healthchecks.io: 20 checks | No personal data leaves; no code change. The backup ping is one `curl` line in `deploy/oracle/backup.sh` (protected path, the owner applies it). Alternative: Better Stack (10 monitors, 3-minute checks, status page). |
| Error tracking | **Sentry, EU data region, off by default** | 5,000 errors a month, 1 user | Largest free tier with a Node and React SDK. It is a new processor of personal data, so: no DSN means it stays off; `sendDefaultPii: false` and the same redaction as `packages/observability`; listed in the draft privacy policy before it is turned on. Adding the SDK changes `package.json`, a protected build file, so it is a separate PR after the owner's go. Alternative: GlitchTip (Sentry SDK compatible, 1,000 events a month, or self-hosted). |
| Logs and metrics | **Stay on the host** for the pilot: Docker logs with rotation, Pino redaction, the admin health endpoint | — | One host does not need a log service, and none of these sees personal data. Revisit at a second host: Grafana Cloud (50 GB logs, 14 days, 10,000 metric series) first, then Axiom or OpenObserve. |
| CI | **GitHub Actions** (unchanged, `.github/workflows/ci.yml`) | Included with GitHub; the list gives no minute figure, so check the account's billing page for private-repository minutes | Already runs lint, typecheck, unit, PostgreSQL and e2e jobs. |
| Analytics | **No third-party analytics** for the pilot | — | The pilot metric (`ns.evidence_backed_conversations`) is counted from our own records. If page views are needed later, prefer Cloudflare Web Analytics (cookieless) or self-hosted Umami. Rejected: GoatCounter hosted (non-commercial only), PostHog and Amplitude (behavioural tracking of candidates needs consent and a policy update). |
| Search | **PostgreSQL full-text search** when a search feature needs it | — | Candidate profiles stay in our database. Rejected: Algolia (1M documents, 10,000 searches a month), because profile data would be copied to a third party. |

- **Full review:** every category of the list was judged on 2026-11-27 (`docs/reports/FREE_FOR_DEV_REVIEW_2026-11-27.md`, [removed](../archive/REMOVED_FILES.md#14-consolidation-of-2026-12-23)); further picks are in ADR-031.
- **What changes:** nothing in the running system. This record adds Cloudflare (DNS and email routing), UptimeRobot, healthchecks.io and, later and opt-in, Sentry. Everything else confirms an earlier ADR.
- **Steps only the owner can run:**
  1. Oracle: decide whether to upgrade the account to pay-as-you-go. That removes idle reclamation and still bills nothing inside the Always Free limits, but it puts a card on the account. Without it, an uptime monitor alone may not prevent reclamation.
  2. Oracle: split the A1 allowance into an app VM and a runner VM, then try Judge0 CE on the runner VM (ADR-021).
  3. Register the product domain and add it to Cloudflare (free plan). Keep records DNS-only. Add Brevo's SPF and DKIM and the DMARC record there (ADR-018).
  4. Turn on Cloudflare Email Routing for `privacy@` and `security@`, forwarding to a monitored mailbox, then set `VITE_PRIVACY_EMAIL` and `VITE_SECURITY_EMAIL` (ADR-024).
  5. Create a Brevo account (ADR-018) and the Oracle Object Storage bucket (ADR-020).
  6. Create an UptimeRobot account with monitors on `https://<domain>/ready` and `https://<domain>/`, and a healthchecks.io check for the nightly backup; add its ping URL to `backup.sh`.
  7. Later, only when wanted: a Sentry account in the EU region. Ask Claude for the SDK PR after that.

### ADR-031 — Free security and launch checks from the Free for Developers review

- **Status:** Accepted 2026-11-27 (delegated). Documentation only. The full 56-category review is `docs/reports/FREE_FOR_DEV_REVIEW_2026-11-27.md` ([removed](../archive/REMOVED_FILES.md#14-consolidation-of-2026-12-23), still in Git).
- **Context:** ADR-030 covered infrastructure. The owner asked whether the rest of the list holds anything TalentSphere should use. Most of it is either rejected (it would send candidate data to a third party, or it duplicates something we already have) or not relevant. Four free items are worth adopting, and none of them sends personal data out.

| Option | Pros | Cons |
| --- | --- | --- |
| GitHub CodeQL default setup and Dependabot alerts | Free for a public repository; turned on in repository settings with no workflow file, so no protected-file change | Some alert noise to triage |
| Semgrep or SonarQube Cloud in CI | Wider rule sets | A `.github/` change; another account; overlaps CodeQL |
| Mozilla Observatory, SSL Labs, Internet.nl before the pilot | No account; checks headers, TLS, DNSSEC and email DNS on the real host | Manual, run once per deploy change |
| mail-tester.com and dkimvalidator.com before the first real send | Catches SPF, DKIM or DMARC mistakes before users miss their codes | 20 tests a month on mail-tester |
| Pwned Passwords check on register, reset and change | Blocks passwords already seen in breaches. Only the first 5 characters of the SHA-1 hash leave the server (k-anonymity) | One outbound call; must not block sign-up when the API is down |

- **Decision:**
  - Adopt CodeQL with Dependabot, the three launch checks, and the mail checks now. Semgrep stays a later option.
  - Add the Pwned Passwords check in its own code PR (built 2026-12-23, T-108; only a deployed API asks the service). It sends only the hash prefix, with the `Add-Padding` header, and times out after 2 seconds. If the check fails or times out, the password is allowed (fail open) and the failure is logged. The rule ("a password seen in a breach is refused") lives in `packages/domain`.
- **Also recorded:** the product domain (about 10 USD a year) is the one cost that a free-only launch cannot avoid. Free subdomains hurt email deliverability.
- **Steps only the owner can run:**
  1. In the repository's Settings, Code security: turn on CodeQL default setup, Dependabot alerts and secret scanning.
  2. Buy the domain.
  3. After the staging deploy, run Mozilla Observatory, SSL Labs and Internet.nl against it and fix any failing grade.
  4. Send one Brevo template to mail-tester.com and fix anything below 9/10.

### ADR-032 — Organization roles decide what a member may do (CF-14, CF-45, plan TS-04)

- **Status:** Accepted 2026-11-27 (delegated). This is the conservative privacy option for candidate data.
- **Context:** memberships already store a role (`owner`, `admin`, `recruiter`, `hiring_manager`, `member`), but only adding members read it. About 40 route checks accepted any membership, so a plain `member` could post and close jobs, move applicants, read their applications, feedback and interviews, and use talent pools. New-application notices went to every member and named the applicant.

| Option | Pros | Cons |
| --- | --- | --- |
| Keep "any membership" | No change for existing organizations | A member added for one purpose sees every applicant's data; the SSOT says "authorized recruiters" |
| One rule per route, written inline | Fine-grained | The same decision restated about 40 times, which is how it drifted (ARCHITECTURE R-2) |
| One policy in `packages/domain`, four actions, used by every route | One place to read and test; a role means the same thing everywhere | Plain members lose access they had, though no test or screen relied on it |

- **Decision:** the third option. `ORG_ROLE_POLICY` in `packages/domain/src/org-roles.ts`:

| Action | Owner | Admin | Recruiter | Hiring manager | Member |
| --- | --- | --- | --- | --- | --- |
| `view_jobs`: the organization's jobs in any status, job templates | yes | yes | yes | yes | yes |
| `manage_jobs`: create, edit, publish, close jobs; job and feedback templates | yes | yes | yes | no | no |
| `review_candidates`: applicants, pipeline moves, feedback, interviews, talent pools, referrals, applicant notices | yes | yes | yes | yes | no |
| `manage_organization`: add and remove members, change their role, the employer's own metrics | yes | yes | no | no | no |

- Platform admins keep their existing access. An unknown role gets nothing. A referrer still only needs to be employed at the organization (any role), and an assigned interviewer still only needs membership; the assignment is what grants panel access.
- `GET /api/v1/organizations/mine` returns each organization's `permissions`, so the hiring page offers only actions the role allows.
- **Not changed:** CF-16 (the domain layer also wants the account-level `recruiter` role to create jobs) and CF-15 (job approval) stay open.
- **Verification:** `tests/unit/org-roles-domain.test.ts`, `tests/integration/org-roles.test.ts` (each role against each action, notices), `tests/pg/org-roles.test.ts` (stored roles after a restart, one person with different roles in two organizations), and a Reticle run of the hiring page as a plain member.

### ADR-033 — Profile import v1: text files parsed in the API, entries as unverified claims (plan TS-08)

- **Status:** Accepted 2026-11-27 (delegated). Conservative for privacy: the raw file is never kept, and nothing reaches the profile without the person's confirmation.
- **Context:** TS-08 brings a person's history in from a JSON Resume file or TalentSphere's CSV templates, with a review screen, commit and undo (§10.4 cases 2, 5, 7). The plan's application flow (§6.2) stores the raw file, scans it and parses it in the worker. The file service (ADR-020) exists, but a deployed API refuses uploads until the owner runs `clamd`, and raw-file expiry is not built.

**How the file reaches the parser**

| Option | Pros | Cons |
| --- | --- | --- |
| Upload through `/api/v1/files`, parse in the worker (plan §6.2) | One path for every source; heavy parsing off the request | Blocked in production until `clamd` and a bucket exist; needs a raw-file expiry job; a queue round trip for a 20 KB text file |
| Send the file's text in the request, parse in the API, keep only the parsed entries | Works now; no raw personal file at rest, so retention (case 8) holds by construction; JSON and CSV parsing is bounded and cheap | Differs from §6.2; does not fit PDF, DOCX or ZIP |

**Where entries go when confirmed**

| Option | Pros | Cons |
| --- | --- | --- |
| New tables for education and certifications | Typed records | A new schema and screens before anyone imports anything |
| Roles become work history; education, certifications and skills become `self_declaration` evidence with provenance `imported:<source>` | Uses what the profile already shows and verifies; skills feed the signal ledger at the `unverified` rung through the existing evidence path | Education and certifications are evidence rows, told apart by their metadata |

- **Decision:** the second option in both tables. Details:
  - Limits: 512 KB of text, at most 300 entries per file. JSON Resume sections read: `work`, `education`, `skills` (names and keywords), `certificates`. Other sections are counted, not stored, and `references` (other people's words) is never read (§10.1 rule 6).
  - Review is computed when the import is read, against the profile as it is then. Duplicates (§10.1 rule 4) and entries with a problem (no start date, a date that is not clear, an unknown skill) default to skip. A date is never dropped or guessed: 03/04/2021 is asked for (GAP-360). A confirm that would add a duplicate, because the profile changed since the review, is refused and the person reviews again (FR-PRF-019).
  - Confirm is one transaction: the new records, their skill signals, and the batch marked `applied`. Undo is one transaction: deleting those records, and through them their signals. Undo is allowed for 7 days. It is refused when any record has a verified email, a reference, an open email check, a verification or dispute, or is attached to an application, because deleting it would destroy later work.
  - An unconfirmed import is deleted after 7 days (at boot) or when the person cancels. Account erasure deletes every import in the erasure transaction.
  - Certificate links are shown as "link provided, not checked" (§10.1 rule 8). Nothing imported is ever above `unverified`.
  - Imported roles report `importedFrom` on the work-history read; imported evidence carries its provenance (case 7).
- **Not in v1:** projects, languages and profile basics; "replace" in the diff; skill aliases (the skill must match a canonical name or slug). PDF, DOCX, LinkedIn ZIP and GitHub (TS-11) will use the file service and the worker, as §6.2 describes.
- **Verification:** `tests/unit/imports-domain.test.ts`, `tests/integration/imports.test.ts` (parse, privacy, problems, confirm with an edit, re-import duplicates, cancel, undo and its in-use refusal, templates and error messages), `tests/pg/imports.test.ts` (review, confirm and undo across restarts, boot purge of a lapsed import, erasure), the unit migration test for 00065, `tests/e2e/profile-import.spec.ts`, and Reticle runs on real Postgres of review, confirm, the source label after an API restart, and undo.

### ADR-034 — Career goal v1: a target role whose skills come from live postings (plan TS-13)

- **Status:** Accepted 2026-11-27 (delegated). Conservative on honesty: nothing is shown that the data does not support, and no score is computed.
- **Context:** TS-13 asks for goals, gaps and explained matching from the skill profile (§6.5: pick a target role, required skills, compare, gap list with a reason, steps that name the signal they produce, a step completes when its signal lands). The explained job match shipped first (PR #119). The existing `/career` readiness screen scores five hard-coded role titles against generic requirements.

**Where a role's required skills come from**

| Option | Pros | Cons |
| --- | --- | --- |
| Role templates written by us | Works with no postings | Invented requirements presented as fact; someone has to keep them current |
| Live published postings whose title matches | Real demand; each skill comes with its reason ("asked for by 3 of 4 postings"); nothing to maintain | Thin while few employers post; title matching is simple |
| The person picks the skills | No data needed | No market signal; it only restates the profile |

**What is stored**

| Option | Pros | Cons |
| --- | --- | --- |
| Goal, gaps and plan steps as rows | An editable plan | Steps go stale when postings or evidence change; needs a projector |
| Only the goal title; gaps and steps computed on read | Always current; a step is done as soon as its signal lands, by construction; one tiny private table | The plan cannot be edited yet |

- **Decision:** live postings, and store only the goal. Details:
  - One goal per person: a role title of 2 to 80 characters (`career_goals`, migration 00066). It is private to its owner, never shown to employers, and deleted on erasure.
  - A posting matches when it is published and its title holds every word of the goal, case-insensitive. The listed skills are those any matching posting requires, most asked-for first, at most 15. Each carries `requiredBy` (how many matching postings ask for it).
  - Each skill's status comes from `explainSkillMatch` (the same rule as the job match). The one next step is: not shown → add evidence (produces a self-reported signal); self-reported only → get it reviewed (produces a `peer_reviewed` or higher signal); checked by someone else → done.
  - When no posting matches, the screen says so and lists nothing. Nothing is invented to fill the gap.
  - New-module rule TPD-05: the store reads SQL directly; there is no in-memory read model.
- **Not in v1:** editing the plan (§6.5 "user edits plan"), several goals, role templates, aliases or seniority handling in title matching, and recommendations of courses or challenges for a step.
- **Verification:** `tests/unit/career-goals-domain.test.ts`, `tests/integration/career-goals.test.ts` (ranking by demand, a step moving on when evidence lands, is verified and is revoked, privacy, validation, clear), `tests/pg/career-goals.test.ts` (restarts, replace keeps the first-set time, clear, erasure), the unit migration test for 00066, `tests/e2e/career-goal.spec.ts`, and Reticle runs on real Postgres of setting a goal and of the goal and gap list after an API restart.

### ADR-035 — Browsers never receive the session token in a response body (amends ADR-019, GAP-002)

- **Status:** Accepted 2026-12-01 (delegated). Conservative on security: it removes exposure and weakens no check.
- **Context:** ADR-019 moved the browser session into the httpOnly `ts_session` cookie, but register, login, password change and sign-out-others still returned the token in the JSON body. A script injected into the page could read a 24-hour bearer token there. Scripts, tests and other API clients still need a token for the `Authorization: Bearer` header.

| Option | Pros | Cons |
| --- | --- | --- |
| A separate `POST /api/v1/auth/token` route | Explicit | A second credential route to rate-limit and keep in step; a browser script can call it too unless it carries the same browser check |
| Content negotiation (`Accept` header) on the existing routes | No new route | Page script sets `Accept` freely, so it protects nothing |
| Omit the token when the request carries a signal page script cannot remove: `Origin` (set by the browser on every POST, forbidden to script) or the app's own `X-TalentSphere-CSRF` header | No new route; the web app is covered by the CSRF header it already sends, and any browser `fetch` by `Origin`. `Sec-Fetch-Mode` is not used: Node's built-in `fetch` sends it too | A non-browser client that copies browser headers gets no token, which is the intended answer |

- **Decision:** the third option, in `mayReturnTokenInBody` (`apps/api/src/session-cookie.ts`). The routes always set the cookie; they add `token` to the body only when neither header is present. The web sign-in and sign-up screens send the CSRF header and check for `user`, not `token`.
- **Verification:** `tests/integration/session-cookie.test.ts` (each browser signal gets no token and a cookie; a plain API client, including Node's `fetch` over a real socket, still gets one; a Bearer call works with the cookie value).

### ADR-036 — The candidate answers an offer; accepting records the hire (GAP-050, roadmap R-30)

- **Status:** Accepted 2026-12-01 (council audit) and **ratified by the owner** on 2026-12-01 (decision card, "keep it as built"); the roadmap row R-30 was marked for the owner. Reversible: one domain predicate and two buttons. Known limit: the hire a candidate sets is recorded on the application (`hiredAt`) but who set it is audited only in memory, like every pipeline move (FE-02).
- **Context:** J-02's terminal state is "Offer accepted", but only the hiring team could move an application past `offered` (BR-040). The candidate could withdraw, which reads as "withdrew", not "declined the offer", and could not accept at all. The roadmap row R-30 marked the transition rule for the owner; the owner delegated open product decisions on 2026-11-26.

| Option | Pros | Cons |
| --- | --- | --- |
| A new `offer_accepted` state between `offered` and `hired` | Separates the candidate's yes from the employer's confirmation | A database enum change (migration), a new pipeline column and filter, and a second step for the hiring team with no screen asking for it |
| The candidate's accept moves `offered` to `hired`; decline is the existing withdrawal | No migration; one rule (`candidateAcceptsOffer`); J-02 and J-03 both end; the team still sees and can act on every other step | "Hired" is set by the candidate's answer, so an offer the company wants to retract after acceptance needs a conversation, not a button |
| Leave it to the hiring team (status quo) | Nothing to build | J-02 cannot end through the candidate; the candidate's answer happens off-platform |

- **Decision:** the second option. Only the candidate who owns the application may accept, and only from `offered`; every other move after submission stays with the hiring team. The hiring team is notified "Offer accepted" or "Offer declined" (`hiringTeamApplicationUpdate` in `packages/domain/src/notifications.ts`). Revisit if employers ask for a confirmation step or onboarding after acceptance.
- **Verification:** `tests/unit/jobs-applications-domain.test.ts` (accept, decline, no accept before an offer, no other moves, no one else), `tests/integration/offer-and-auth-audit.test.ts`, `tests/e2e/offer-to-hire.spec.ts` (both journeys driven to their end in the browser).

### ADR-037 — Account-security changes share the durable admin audit table (GAP-005, part of roadmap R-05b)

- **Status:** Accepted 2026-12-01 (delegated, council audit). Conservative on privacy: it records less than the roadmap's proposed table, and adds no table or migration.
- **Context:** password change, password reset and signing out other devices were audited only to an in-memory list, lost on restart. R-05b proposed a new `security_audit_events` table with hashed email and IP, mainly so that failed sign-ins for unknown addresses (which have no account) can be recorded; its retention is an owner decision.

| Option | Pros | Cons |
| --- | --- | --- |
| Build R-05b's new table now, including sign-ins | Covers sign-in success and failure | A migration plus retention rules for hashed email and IP, which is a privacy decision the owner has not taken; a public endpoint writing a row per failed attempt is a write-amplification path |
| Write the three account changes to `admin_audit_logs`, in the same transaction as the change | No migration; same pattern as GAP-006; the admin audit screen and filters already read it; each event has an account id, so `actor_id NOT NULL` holds | Sign-ins stay unaudited; the table name says "admin" |
| Keep the in-memory list | Nothing to build | No forensic trail after a restart |

- **Decision:** the second option, through `accountSecurityAudit` in `packages/domain/src/admin.ts`. A row holds the event name, the account id (as actor and target) and the time; no password, hash, token, email or IP address. Rows are kept like the other admin audit rows and are not removed by erasure (they hold only the account id); they go after two years since ADR-056.
- **Open then, settled 2026-12-24:** sign-in auditing and its retention (ADR-056).
- **Verification:** `tests/integration/offer-and-auth-audit.test.ts` reads the rows through `GET /api/v1/admin/audit-logs` and checks that the new password and hash are absent; the same-transaction write is the `adminAudit` core op proven by `tests/pg/admin-audit.test.ts` (GAP-006).

### ADR-038 — Pipeline moves are audited durably; résumés use the existing tables (CA-15, T-007)

- **Status:** DECIDED — AGENT AUTHORITY, 2026-12-01 (council round 2). Reversible: no migration, no data changed.
- **Context:** every hiring-pipeline move was audited only to the in-memory list (CA-15), and résumés lived in four process Maps although `public.resumes` and `public.resume_exports` exist since migration 00009 (T-007, ADR-026 text stale).

| Option | Pros | Cons |
| --- | --- | --- |
| Pipeline audit row in `admin_audit_logs`, same transaction as the move, from/to states only | Same pattern as ADR-037; no migration; the admin audit screen reads it | The table name says "admin" |
| Copy the rejection reason into the audit row | Full context in one place | Free text about a person duplicated into a table erasure does not clear (GAP-026 retention open) |
| Résumés through a write-through store into the 00009 tables, Maps rebuilt at boot (the portfolio pattern) | No migration; application drafts and referrals keep their synchronous ownership check | Two copies in memory and SQL, like portfolio |
| Résumés read straight from SQL (TPD-05, as career goals) | One source | Every caller of `assertOwnedResume` becomes async, a wider change across three route modules |

- **Decision:** the pipeline audit row in `admin_audit_logs` (first option) and the write-through résumé store (third option). `applicationMoveAudit` in `packages/domain/src/admin.ts` builds `application.status_changed` with actor, application id and `{ fromStatus, toStatus }` for every move through the transition route (API-051). Only a rejection reason is kept, on the application; a note sent with any other move is not stored. The withdrawals that account erasure makes are not audited, so the erased person's id is not kept in the trail. `apps/api/src/storage/resume-store.ts` writes résumés and exports first, then the Maps; erasure deletes the rows; exports stay append-only (only `status` and `deleted_at` change). The seven résumé routes joined `DURABLE_ROUTES`.
- **Known limits (round-2 review):** the audit rows share `admin_audit_logs` with security events and the table has no index on `event_name` or `actor_id` (GAP-210); no test forces a failed move to show the audit row rolls back with it (GAP-211); the résumé store has no per-record write guard (GAP-212).
- **Not done:** the application-draft foreign key to `resumes` dropped by migration 00056 is not restored, because a restored constraint could fail on existing draft rows; the API's ownership check stays the guard.
- **Verification:** `tests/integration/offer-and-auth-audit.test.ts` (five moves, no reason text), `tests/pg/account-security-audit.test.ts` (rows in SQL), `tests/pg/resumes.test.ts` (restart, privacy, soft delete, erasure; fails without the change), `tests/e2e/portfolio-resumes.spec.ts` (no in-memory notice on the screen).

### ADR-039 — Deployed uploads: clamd and a files volume in compose; résumé files on the Résumés page (GAP-054, R-33)

- **Status:** DECIDED — AGENT AUTHORITY, 2026-12-01, under the owner's approval of protected-file changes, given in the project thread on 2026-12-01 at 13:45 UTC and limited to draft PRs. Changes `deploy/` and the Dockerfile; nothing is deployed by this record.
- **Context:** a deployed API with no scanner answers 503 to every upload (ADR-020), and neither compose file ran ClamAV or kept files anywhere durable; no screen uploaded files.
- **Decision:** both compose variants add a `clamav` service (`clamav/clamav-debian:1.4`, internal and egress networks, no published port, signatures on a `clamav_db` volume) and point the API at it with `CLAMAV_HOST`. Files default to `FILE_STORAGE=local` on a `files_data` volume at `/var/lib/talentsphere/files`, which the Dockerfile creates owned by `node`; setting `FILE_STORAGE=s3` and the `S3_*` values moves them to Oracle Object Storage as ADR-020 and ADR-030 chose. The Résumés page gains a "Résumé files" section: upload a PDF or Word file, download it through the signed link, delete it.
- **Alternatives rejected:** requiring S3 settings before the stack boots (staging could not start until the owner creates a bucket); a scanner-less "trusted staging" mode (stores unscanned files, which ADR-020 forbids when deployed).
- **Risks:** clamd loads its signatures for a few minutes after start, and uploads answer 503 until it is ready; the compose file has no health check or memory limit for it (GAP-216; *since 2026-12-24 it has a 4 GB limit, and the image brings its own health check*). The `files_data` volume is not in `backup.sh`, which backs up the database only (GAP-209; *fixed in source since 2026-12-02: with `FILE_STORAGE=local` the script archives the volume too*). Whether the image runs on the arm64 host, and how much memory it takes there, is not proven until the staging deploy (ADR-025).
- **Owner checklist (staging host):**
  1. Deploy the stack and wait for clamd: `docker compose exec clamav clamdscan --ping 1` exits 0 once clamd answers (not run here).
  2. Upload a PDF on `/resumes`; the file shows "checked for malware".
  3. Watch `docker stats` for the `clamav` container and set a memory limit that fits the host.
  4. For files that must survive a host loss, either set `FILE_STORAGE=s3` with all five of `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` (a partial set is refused at boot), or add the `files_data` volume to the backup and the restore drill (GAP-209).
- **Verification:** `tests/security/deploy-uploads.test.ts` (both compose files and the Dockerfile; fails without the change), `docker compose config` on both files, `tests/e2e/portfolio-resumes.spec.ts` (upload, reload, download, delete, and a fake PDF refused).

### ADR-040 — Screens load only stored data: skills and the skill graph made durable; stateless reads named (GAP-040, TPD-03)

- **Status:** DECIDED — AGENT AUTHORITY, 2026-12-01 (council round 2). Applies TPD-03 ("real or hidden"), already decided; no migration, no data changed.
- **Context:** a browser sweep of 25 screens on page load (TEST-275) found four memory-only calls on page load: listed skills on Profile and Career (`skill_freshness`), the related-skills graph (`skill_relationships`), admin health diagnostics, and the pricing page's AI usage meter; and, behind buttons, career readiness, people search, the admin maintenance switch and the data-export snapshot.
- **Decision:**
  - Make durable, using tables that already exist: listed skills (00025) and the skill graph (00002), through write-through stores like ADR-038. A duplicate relationship is now refused in the domain (`CONFLICT`); two identical requests at once both pass that in-memory check, so the store also answers the table's unique-key error as `CONFLICT`. The weight is rounded to the two places the table keeps.
  - Name as stateless: admin health diagnostics (reads live health; its `persistence.note` no longer lists durable modules by hand) and career readiness, whose in-memory history had no reader and was removed. Readiness still appends to the bounded, write-only in-memory security trail that no screen reads (A05-005).
  - Hide: the pricing page no longer asks for the plan or the AI usage meter when no paid plan is offered (ADR-027: free-only launch), so nothing it shows is lost. With billing on, the AI usage meter is still in memory (residue).
  - Keep labelled, recorded as GAP-040 residue: people search (its history needs a migration, because `search_history` references `auth.users`), the display-only maintenance switch, and the export snapshot (labelled because it is incomplete, not because it is lost). *(Superseded in part, noted 2026-12-14: [ADR-042](#adr-042--park-every-remaining-in-memory-module-that-is-not-part-of-the-beta-loop-gap-040) later stored the maintenance switch as the `SYSTEM_MAINTENANCE` feature flag, so it survives a restart; the other two residues stand. The text above is kept as the 2026-12-01 decision.)*
- **Alternatives rejected:** labelling everything and leaving the notice (fails the P0 exit clause); parking the skills section (it is the candidate's own skill list, core to the wedge).
- **Verification:** TEST-273 `tests/pg/skill-freshness.test.ts` (restart, privacy, erasure, graph, duplicate; fails without the change), TEST-276 (duplicate, unique-key race, weight rounding), TEST-275 `tests/e2e/durability-sweep.spec.ts` (page loads only; GAP-215). Known limit: refresh-all and reverify can race (GAP-212).

### ADR-041 — Recruiter-only data needs a hiring membership; organizations are created by admins during the closed beta (GAP-217, GAP-221)

- **Status:** DECIDED — OWNER DELEGATION, 2026-12-02. Yash asked on 2026-12-02 to fix the security findings of the [engineering audit](../reports/ENGINEERING_AUDIT_2026-12-02.md); the options were taken under the 2026-11-26 delegation (conservative on privacy). Closes SSOT §27.8 item 8 for the code; item 7 (employer verification) is narrowed to the beta rule below.
- **Context:** anyone could register with `role: 'recruiter'` and at once read every `recruiters_only` profile, its evidence, unverified work-history roles and recruiter-only portfolio projects (GAP-217). Any account could also create an organization under any company name and post jobs as it (GAP-221). Organizations have no verified state.
- **Decision:**
  - Recruiter-only data opens to a viewer with a hiring role **and** a membership in some organization whose role allows `review_candidates` (ADR-032). One domain rule, `isVerifiedHiringViewer` in `packages/domain/src/profile.ts`, is used by `canViewProfile`, `canViewActivity`, `canViewPortfolioProject` and the work-history "sees unverified roles" check. Callers pass `hasHiringMembership`; leaving it out fails closed.
  - Organization creation follows `ORGANIZATION_CREATION` (`admins_only` or `self_serve`). Unset, it is `admins_only` in staging and production and `self_serve` in development and test. Under `admins_only` only a platform admin creates an organization, then adds the employer's people (`POST /organizations/:id/members`). The rule is `canCreateOrganization` in `packages/domain/src/org-roles.ts`; the web form shows the server's message.
- **Consequences:** during the beta an employer cannot self-onboard; an admin sets them up. A recruiter with no organization sees what a signed-in candidate sees. Self-serve onboarding returns when organizations can be verified (domain email or manual review), which is a later decision.
- **Alternatives rejected:** treating `recruiters_only` as "any signed-in account" (empties the setting); requiring a verified organization now (no verification exists to build on); keeping self-serve organizations with a label (fake employers could still collect applications).
- **Verification:** `tests/integration/privacy-boundaries.test.ts` (fails without the change), updated matrices in `tests/unit/profile-visibility.test.ts`, `tests/unit/portfolio-domain.test.ts`, `tests/unit/activity-visibility-domain.test.ts`.

### ADR-042 — Park every remaining in-memory module that is not part of the beta loop (GAP-040)

- **Status:** DECIDED — OWNER DELEGATION, 2026-12-02. Yash asked on 2026-12-02 to fix data persistence ("make durable or remove from the production experience"). Applies ADR-026 and TPD-04.
- **Context:** after council round 2, 90 routes still kept state in process memory and 44 more were parked. A restart in staging or production silently loses anything written through them. Most have no web screen; the rest are hiring extras, community and analytics modules outside the beta wedge (TPD-01).
- **Decision:**
  - Five new parked groups in `PARKED_FEATURES` (`packages/domain/src/admin.ts`) and `PARKED_ROUTES` (`apps/api/src/parked.ts`): `FEATURE_HIRING_EXTRAS` (interviews, job templates, talent pools, application feedback, referrals, warm introductions), `FEATURE_COMMUNITY` (alumni, endorsements), `FEATURE_AI_ASSISTANT` (AI conversations and the career assistant chat), `FEATURE_PRODUCT_ANALYTICS` and `FEATURE_SEARCH_HISTORY`. `FEATURE_MARKET_INSIGHTS` also takes career transitions, benchmarks, pathways and salary reports. As before, a parked route answers 404 when deployed unless an admin turns its flag on, and stays on in development and test.
  - People search keeps answering; it saves search history only when `FEATURE_SEARCH_HISTORY` is on, so a deployed search writes nothing to memory.
  - The admin maintenance switch is stored as the `SYSTEM_MAINTENANCE` feature flag and survives a restart.
  - Search, autocomplete, the command palette and moderation scan keep nothing and are listed as stateless.
- **Consequences:** with the flags off, only two routes outside the durable and stateless lists can be reached when deployed: `GET /ai/usage` (read only when billing is on) and `POST /settings/export` (labelled, until the export covers every record). An admin who turns a parked flag on gets the in-memory behaviour back, with the `ephemeral` header. Making any parked module durable is a migration and a later PR per module (R-20).
- **Alternatives rejected:** writing migrations for all 22 modules now (large, untestable against real data here, and most have no screen); deleting the modules (Owner call per retirement, and tests document their rules).
- **Verification:** `tests/integration/parked-features.test.ts` and `tests/unit/persistence-honesty.test.ts` stay green; the route inventory finds no other reachable in-memory route.

### ADR-043 — The data export answers for every durable store that erasure clears

- **Status:** DECIDED — OWNER DELEGATION, 2026-12-02 (privacy, conservative). Extends GAP-213.
- **Context:** the JSON export covered the career loop (profile, evidence, applications, work history, references, messages, résumés, portfolio, skill freshness) but not saved jobs and searches, job alerts, the career goal, connections, uploaded files, application drafts, course enrolments and certificates, assessments, imports, organization memberships, billing, or erasure requests. Erasure removes all of them, so an access request (GDPR Art 15 and 20) answered for less than is stored.
- **Decision:** `compileDataExportArchive` (`packages/domain/src/settings.ts`) has one named section for each of those stores, and `POST /settings/export` fills them. Uploaded files are listed without their internal storage key; the bytes stay downloadable from the Files screen. A new durable store adds its section in the same PR (checklist in `docs/quality/SECURITY.md`).
- **Consequences:** the export is larger; `POST /settings/export` stays labelled `ephemeral` while parked in-memory modules can still hold data when an admin turns them on.
- **Verification:** `tests/integration/data-export-coverage.test.ts`.

### ADR-044 — An hourly privacy sweep carries out erasure requests and purges expired records (ADR-024, GAP-026)

- **Status:** DECIDED — OWNER DELEGATION, 2026-12-02 (privacy, conservative). Builds the executor ADR-024 decided; closes R-09 apart from pg verification.
- **Context:** an erasure request waited forever unless the person came back and erased at once; nothing enforced "complete by day 30". Expired password-reset records and unconfirmed imports stayed in the database (imports were deleted only at the next restart).
- **Decision:**
  - The destructive part of `POST /settings/erasure/execute` is one function, `eraseAccount`, used by the route and by `runDueErasures`. A request is due when its 14-day window has ended, or when an earlier run was interrupted (`isErasureDue` in `packages/domain/src/settings.ts`). No password is asked: the person confirmed at request time and had 14 days to cancel.
  - `runRetentionPurge` deletes reset records a day after expiry (`passwordResetPurgeBefore`, `packages/domain/src/auth.ts`) and imports whose 7-day review ended unconfirmed (§10.1 rule 5).
  - Both run every hour inside the API process (it owns the read model the erasure clears), not in tests. A failed erasure is logged and retried next hour, leaving about 15 days before the day-30 deadline.
- **Consequences:** a running API is now required for erasures to complete; more than one API instance would each run the sweep (the durable `processing` marker makes a second run resume rather than repeat, but the read models of other instances go stale until restart, as for every write today). Retention for applied imports, audit logs, moderation records, billing events and backups is still R-09b (owner: legal and money).
- **Verification:** `tests/integration/privacy-sweep.test.ts`, `tests/unit/settings-domain.test.ts`; the existing erasure suites pass unchanged.

### ADR-045 — Foreign object ids answer 404, pool requests name their organization, erasure keeps a file row until its object is gone (GAP-228, GAP-229, GAP-230)

- **Status:** IMPLEMENTED 2026-12-02 as an engineering decision after the specialist council review; the owner has not reviewed it. Reverting any part is a small change.
- **Context:** the council review found three small defects on the authorization and erasure boundaries. Resume routes told a stranger whether a resume id existed (403 against 404). A talent-pool request without `orgId` acted in the person's first organization whatever their role there. Erasure removed a file row before its stored object, so a failed object delete could not be retried.
- **Decision:**
  - Every resume route, and the resume check for drafts and referrals, answers 404 with the missing-id body when the resume is not the caller's, as `file-routes.ts` already did.
  - A pool request with `orgId` needs `review_candidates` there. Without it, only organizations where the person holds `review_candidates` count: one is used, several answer 422 until `orgId` is named, none answers 403. A platform admin with no membership keeps the existing fixed organization.
  - Erasure deletes each stored object, then its row. A failed object delete keeps the row, fails the erasure with 503, and the resumed run or the hourly sweep (ADR-044) tries again. The single-file delete route is unchanged.
- **Consequences:** a client that relied on a 403 for resumes must treat 404 the same way (no web code does). A person in several organizations must send `orgId` to the pool routes (the web app does not call them). An erasure can now fail until the object store is reachable, which is the intent.
- **Verification:** `tests/integration/resumes.test.ts`, `tests/integration/route-trust-flags.test.ts`, `tests/security/api-security.test.ts`, `tests/pg/resumes.test.ts`, `tests/integration/talent-pool-org-resolution.test.ts`, `tests/integration/erasure-file-failure.test.ts` (fails on the old order). The erasure ledger, `tests/pg/erasure-completeness.test.ts`, found the retention gaps recorded as GAP-233 and GAP-234.

### ADR-046 — Dependency scanning is informational until the baseline is clean; Fastify and pnpm bumped; log level pinned (GAP-227, GAP-232, GAP-235)

- **Status:** IMPLEMENTED 2026-12-02 with the owner's approval of each protected-file change, given in the session. The audit job is no longer informational; see ADR-047.
- **Context:** the council review asked for a dependency scan, a Fastify bump and a pnpm bump. `pnpm audit` showed a larger baseline than the review named, including high advisories in `zod` and `react-router`, so a blocking scan would fail every pull request at once.
- **Decision:**
  - CI has a separate `audit` job running `pnpm audit --prod --audit-level=high` with `continue-on-error: true`. It becomes a required check, and `continue-on-error` is removed, once the production baseline is clean.
  - Dependabot opens weekly pull requests for npm and GitHub Actions, minor and patch updates grouped. It never merges.
  - Fastify moves to 5.12.8 (fixes the confirmed Low advisory). pnpm moves to 11.29.0 inside the same major, because the pnpm advisory could not be confirmed and a major upgrade of the package manager is not justified by an unconfirmed advisory.
  - The compose files default `LOG_LEVEL` to `info`; the code already refuses `debug` and `trace` when deployed.
- **Consequences:** the baseline is visible on every pull request but does not block. `zod`, `react-router` and the `vitest` major are still open (GAP-235) and each needs its own approval.
- **Verification:** frozen install, typechecks, lint, Vitest, the PostgreSQL suite and the migration test on the new lockfile; `docker compose config` on all three compose files.

### ADR-047 — Zod 4, update schemas that apply no defaults, and the remaining dependency bumps (GAP-235)

- **Status:** IMPLEMENTED 2026-12-02 with the owner's approval of each protected-file change, given in the session. Supersedes the "informational" part of ADR-046: the production baseline is now clean, so the `Dependency audit` job has no `continue-on-error`.
- **Context:** `pnpm audit` showed high advisories in production dependencies (`zod`, `react-router`) and critical and high advisories in test tooling (`tinypool` through `vitest`, `vite`). The `zod` fix exists only in 4.x, and the project was on 3.25.
- **Decision:**
  - `zod` moves to 4.6.7 in `packages/contracts`, `packages/config` and `apps/api`. `react-router-dom` moves to 7.18.7 and the web app's `vite` to 6.4.6 (same majors). `vitest` moves to 4.1.12. A lockfile-only refresh moves `fast-uri` and `source-map-js` to patched versions their parents already allow.
  - `z.string().uuid()` becomes `z.guid()` everywhere (59 uses). Zod 4's `uuid()` checks the version and variant bits, which would refuse ids the app already uses; zod 3 accepted any hex pattern, and the validation rule is not changed by a security bump.
  - The resume and portfolio-project update schemas are built with `partialWithoutDefaults`, not `.partial()`. Zod 4 applies a field's default inside `.partial()`, so a PATCH that left a field out reset it: a private project to public, a resume's template, primary flag and evidence links. An update now keeps only the fields it names.
  - The `Dependency audit` job fails on a high or critical advisory in a production dependency. Dev and test tooling is not audited by it.
- **Consequences:** a future partial schema must use `partialWithoutDefaults` too; the unit test covers the two that exist. Ids stay as permissive as before. The one advisory left after this change, in a `zod` 3 copy that shipped with the Reticle dev tooling (`@reticlehq/core`), was cleared when Reticle moved to 3.11.1; the full `pnpm audit` reports no known vulnerabilities.
- **Verification:** `tsc -b --force` and `tsc -p tests` clean, `pnpm lint`, Vitest 1,790 passed and 1 expected failure (vitest 4 reports the existing `it.fails` test separately), the PostgreSQL suite 105 of 105, the migration test 5 of 5, the build, and Playwright 287 of 287 on the final tree. `tests/unit/contract-partial-updates.test.ts` and `tests/integration/partial-updates-keep-fields.test.ts` fail with plain `.partial()` (a title-only PATCH turned a private project public) and pass now.

### ADR-048 — Packages that use Node APIs declare `types: ["node"]` (TypeScript 7)

- **Status:** IMPLEMENTED 2026-12-02 with the owner's approval of the tsconfig change, given in the session.
- **Context:** Dependabot PR #175 moved TypeScript from 5.9.3 to 7.0.2 and was merged. TypeScript 7 no longer loads every `@types/*` package automatically, so `tsc -b` failed on `main` with 38 errors (`process`, `Buffer` and `node:crypto` unknown in `packages/domain` and `packages/config`). Vitest does not type-check, so the test suites stayed green and only the CI `Typecheck` step failed; the later CI steps were skipped.
- **Decision:** `packages/domain/tsconfig.json` and `packages/config/tsconfig.json` set `"types": ["node"]`, as `tests/tsconfig.json` already did. TypeScript 7 stays. The other packages did not need it.
- **Consequences:** a new package that uses Node APIs must declare the same. A major upgrade of the compiler is a build-tool change and needs the full CI run, not just the test suites, before merging. `@types/node` stays on the runtime's major (Node 24 in CI and the Dockerfile); PR #178's move to 26 was closed for that reason, and PR #176's move to vite 8 was closed because `@vitejs/plugin-react` 4.7 supports vite up to 7.
- **Verification:** in a throwaway copy of `main`, `tsc -b --force` and `tsc -p tests` go from 38 errors to 0; lint, the build, Vitest 1,790 passed and 1 expected failure, and the PostgreSQL suite 105 of 105 pass; `pnpm audit --prod` is clean.

### ADR-049 — Keep a modular monolith; apply layered and hexagonal boundaries, durable event processing, and selective CQRS

- **Status:** Accepted 2026-12-14 by the owner through the request to update project architecture documentation from the reviewed recommendation. This records architectural direction; it does not certify implementation or production readiness.
- **Context:** TalentSphere's implemented architecture is already a pnpm modular monolith: React/Vite web app, Fastify API, PostgreSQL, and a separate worker. The domain package contains pure business functions; API route modules are separated by feature; PostgreSQL is the primary durable store and backs leased background jobs. The system also retains process-local read models and ephemeral feature state, a single-writer constraint, and documented worker, erasure and recovery risks. Replacing this topology with microservices would add distributed deployment and consistency costs without addressing those correctness gaps.
- **Decision:** Keep the modular monolith as the deployment and ownership boundary. Apply these styles as complementary internal patterns, not competing top-level architectures:
  1. **Layered architecture — default organization.** Keep presentation, API/application orchestration, domain rules, and infrastructure/adapters distinct. Dependencies point inward toward domain/contracts; UI code is never an authorization boundary.
  2. **Hexagonal architecture — domain isolation.** Keep business rules independent of Fastify, PostgreSQL clients and provider SDKs. Put persistence and external integrations behind ports/interfaces owned by the application boundary, with adapters in API/worker infrastructure. Do not create interfaces without a real substitution, test seam or boundary need.
  3. **Event-driven processing — asynchronous work only where appropriate.** Continue the durable PostgreSQL job/claim worker for background effects. Persist triggering state and dispatch intent atomically where required; handlers must be idempotent, bounded, observable and recoverable. Do not introduce a second queue, scheduler, broker or event platform without a separate ADR and measured need. An in-process event is not a durable delivery guarantee.
  4. **CQRS — selective, not universal.** Separate command and query paths where read models, query cost or workload isolation justify it. Keep one authoritative write model and transactional consistency rules. Do not add a second database, projection pipeline or eventual-consistency contract merely to label a module CQRS.
  5. **MVC — local implementation pattern only.** It may describe UI or handler organization, but it does not define system topology or justify duplicating domain rules in controllers.
  6. **Client-server — existing boundary.** The browser calls the Fastify API; server-side authorization and persistence remain authoritative.
- **Explicitly deferred:** Microservices, peer-to-peer, platform-wide serverless migration, Kubernetes/service mesh, a new message broker, universal CQRS, and independent database-per-service. Reconsider only when measured deployment, scaling, fault-isolation or team-ownership needs outweigh the additional operational and consistency cost.
- **Required evolution order:** (a) close data durability, transaction, authorization, worker recovery and erasure gaps; (b) continue module boundaries and move core Map-backed reads to SQL before a second API replica, as ADR-015/017 require; (c) improve observability and operational recovery; (d) introduce selective read models only with measured query/workload evidence; (e) evaluate service extraction only against explicit operational thresholds and an incremental migration plan.
- **Consequences:** This decision confirms and composes ARCHITECTURE ADR-001/002, ADR-015/017 and TPD-01/05/06; it does not replace them. The current worker is not evidence that every domain event is durably published, and SQL table existence is not evidence that every feature is durable. New modules must follow the documented SQL-first rule. No code, schema, deployment, dependency or runtime behavior changes are authorized by this ADR.
- **Verification / evidence:** This is a documentation and architecture-direction decision. Current implementation evidence is in [ARCHITECTURE.md](../ARCHITECTURE.md), [DATABASE.md](DATABASE.md), and [OPERATIONS.md](../quality/OPERATIONS.md). No tests or runtime checks were run for this decision.
- **Revisit when:** a module has an independently measured scaling/deployment need, a separate team owns its lifecycle, the single-writer constraint approaches an operational limit, or the worker/database topology cannot meet an agreed reliability requirement. Record measurements and migration/rollback strategy before proposing extraction.

### ADR-050 — Replace the web frontend with a new design built from the product requirements

- **Status:** IMPLEMENTED 2026-12-22 (points 2 to 4 changed the same day by [ADR-052](#adr-052--restyle-the-web-app-from-the-owners-reference-design): the rail, the typeface and the visual style; the claim-and-proof idea, plain CSS and no new dependency still hold) at the owner's request: remove the existing interface completely, use the project only for its product requirements, and do not take any design from the old one.
- **Context:** The old interface had grown screen by screen (GAP-066, GAP-239) and the owner did not want it refreshed. The backend, API contracts, database, authentication and business rules were to stay as they were.
- **Decision:**
  1. All old pages, layout, components, styles, illustrations and tokens were deleted. The logic that talks to the API stayed: `apps/web/src/lib`, the page-title hook, the service worker and the route table in `App.tsx`.
  2. The new design rests on one idea, a claim with its proof beside it, described in [UI_UX_DESIGN_SYSTEM.md](../experience/UI_UX_DESIGN_SYSTEM.md#the-idea-claim-and-proof).
  3. Navigation is a rail from 1024 px and a tab bar with a menu below it, instead of one header row at every width.
  4. Plain CSS over design tokens. No new dependency. The Archivo typeface is served from the app itself (SIL Open Font License, text in `apps/web/public/fonts/archivo-OFL.txt`), so the content security policy is unchanged and no page calls a font service.
- **Consequences:** Every route, guard, API call and automated-test hook is kept, so the browser suite checks the new interface against the old behaviour. Assertions that described only the old look were changed, not removed. The illustrations and the test that covered them are gone. Documents dated before this decision, and the snapshots in `docs/mindmap`, name components that no longer exist.
- **Not included:** dark mode, any feature that was not in the app before, and any change to `apps/api`, `packages/domain`, `packages/contracts` or the database.

### ADR-051 — First release scope and two application rules

- **Status:** ACCEPTED 2026-12-22 by the owner, who answered yes to all five questions in `STABILIZATION_WORK_PACKAGES.md` §3.5 (removed 2026-12-23; [how to read it](../archive/REMOVED_FILES.md#14-consolidation-of-2026-12-23)). The five answers are the five decisions below.
- **Context:** PRD §8 required an owner-approved list of feature and journey IDs before anything could be called GA, and had none (part of conflict C-24). Two application rules in the SSOT had no code behind them: the 70% profile gate (BR-061, repeated as BR-037) and the 90-day wait before applying again (BR-15, GAP-290).
- **Decision:**
  1. The first release is journey J-02 with the 21 GA features listed in [PRD §8](../product/PRD.md#approved-first-release-2026-12-22). The same section lists NEXT and DEFERRED.
  2. The 70% profile-completeness gate (BR-061, BR-037) is dropped **for this release**. A candidate may apply with an incomplete profile. The rules keep their ids for a later release.
  3. BR-15 changes: there is no waiting period. A candidate may apply again to the same job after withdrawing or being rejected. One active application per candidate and job still holds.
  4. A way to report abuse and a basic moderation screen are required before launch (F-24, F-17). The API routes exist; the screens do not.
  5. NEXT features are hidden from the menus until they are accepted: learning, challenges, portfolio and connections. The `connections_only` profile visibility depends on connections (F-09), so that option is hidden with them. Added 2026-12-24 by the owner: the connection settings on the Settings page are hidden with them too (GAP-353).
- **Consequences:** Decisions 2 and 3 match what the code already does, so they need no code or migration: `submitJobApplication` has no completeness check, and `hasActiveApplicationFor` and the index `uq_job_applications_one_active` already ignore rejected, withdrawn and expired applications. Correction, same day: the job page and the draft route did block a second application, found by the J-02 acceptance test and fixed as GAP-300 (T-105). Decisions 4 and 5 are work: tracker T-102 and T-103. Hiding a feature from the menus is not access control; the routes and the API keep their own checks.
- **Not decided here:** a release date, whether the transformation plan as a whole is approved (C-24), and any feature not named in PRD §8, which stays outside the release.

### ADR-052 — Restyle the web app from the owner's reference design

- **Status:** IMPLEMENTED 2026-12-22 at the owner's request, for every page.
- **Context:** The owner supplied a screenshot of "EdTech SaaS Dashboard UI - E-Learning Platform" (Imran Khan for Usarion, Dribbble) as the reference and asked that nothing be assumed beyond it. The style from [ADR-050](#adr-050--replace-the-web-frontend-with-a-new-design-built-from-the-product-requirements) (pink navigation rail, ruled rows, square corners, blue actions) did not match it.
- **Decision:**
  1. Take from the reference its warm light page, soft layered cards, centred pill navigation, round icon buttons, large light headings and figures, and amber for the main action and progress. The values are in `packages/ui/src/tokens.ts` and the rules in [UI_UX_DESIGN_SYSTEM.md](../experience/UI_UX_DESIGN_SYSTEM.md#3-design-tokens).
  2. From 1024 px, one top bar replaces the rail. Messages, notifications, "Go to page" and the account menu are round buttons at its end.
  3. Urbanist replaces Archivo, matched by eye against the reference's lettering. It is served from the app (SIL Open Font License, text in `apps/web/public/fonts/urbanist-OFL.txt`), so the content security policy is unchanged and no package is added.
  4. Depart from the reference where it would fail WCAG 2.2 AA: ink instead of white on amber, dark amber for links, and an ink focus outline.
  5. Do not copy what the product has no data for (its trend badges and course figures), the photos, or the reference's name and logo.
  6. Rework how the main screens are laid out, not only how they look (owner's request, same day):
     - **The career record** is the picture the product is known by: a line for each slice of a career, as tall as the role held then is proven (`RecordChart.tsx`). It follows the reference's fine-lined chart and draws numbers the API already returned. It stands on the candidate dashboard and the work history page, and as a labelled example (`ExampleRecord.tsx`) on the landing, sign-in and sign-up pages.
     - **Dashboard:** a narrow column holds the next step (`NextMove.tsx`); beside it stand the figures with the career record for a candidate, or applicants at each stage for a hiring team (`StageCounts`).
     - **Applicants** stand on a board with a column for each stage (`HiringJobPage.tsx`).
     - **Applications:** each one shows its journey with the stages named (`StageTrack`).
     - **Messages:** from 1024 px the conversations stay beside the open one (`ConversationList.tsx`); your own messages are on the right.
     - **Jobs:** the filters stay beside the list on a wide screen. **Courses, challenges and projects** are tiles; forms put short fields two to a line.
  7. The first version of point 6 was rejected by the owner the same day as immature: type and controls were too large, whole cards were solid amber, and records sat in cards inside cards. It was replaced by a compact type scale, white cards with hairlines between records, amber in small amounts, and small facts as chips with icons (`Meta.tsx`).
- **Consequences:** Routes, guards and the API are unchanged. The conversation page also asks for the conversation list (`GET /api/v1/threads`) on a wide screen; no other page makes a new call. Tests that pinned the rail and the old colours now pin the top bar and the new ones, and the contrast test covers every surface. The dashboard greets the person by name. The service worker's cache name changed so that installed copies fetch the new shell.
- **Not included:** dark mode. The reference shows no phone layout, so the narrow layout keeps its structure.
- **Changed by [ADR-053](#adr-053--one-sheet-for-each-page-and-nothing-that-only-decorates)** on 2026-12-23: cards, chips, figures and the greeting. The palette, the typeface and the navigation still hold.

### ADR-053 — One sheet for each page, and nothing that only decorates

- **Status:** IMPLEMENTED 2026-12-23 at the owner's request to remove what makes the interface look generated.
- **Context:** The look of [ADR-052](#adr-052--restyle-the-web-app-from-the-owners-reference-design) stands, but its parts had become a kit: every section was the same rounded card with the same shadow, every fact was a chip, most titles had a line under them that repeated the title, the dashboard greeted the person and then opened with a row of large figures that are zero for a new account, and the footer reported "App installable".
- **Decision:**
  1. Sections that follow each other share one sheet and are separated by a hairline (`.sec` and `.claim` in `apps/web/src/styles/ui.css`). Tiles and the applicants on the hiring board stay cards, because they are picked or moved one at a time.
  2. What lies flat on the page has no shadow, and no tinted box stands inside a sheet unless it carries a choice, a message or a proof.
  3. Small facts are plain text after their icon, not chips.
  4. A line under a title stays only if it says something the title does not. It was removed from Jobs, Hiring, Settings, Resumes, Network, Learning and Challenges.
  5. The dashboard is headed with the person's name, not a greeting. The picture comes first and its numbers stand under it as text. When every first step is done, the list gives way to what is waiting. A hiring team without a job reads what will be counted there instead of five zeros.
  6. The landing page shows the example record at full width, directly on the page.
  7. Whether the app can be installed is said on the settings page, in a sentence, still measured in the browser (`apps/web/src/pwa.ts`).
  8. Page titles go up to 34px instead of 30px, so that a page has one clear start.
- **Consequences:** Routes, guards, API calls and test hooks are unchanged, except that `pwa-status` moved to the settings page and its tone dot is gone. Tests that expected the greeting or the footer state now expect the new text. The empty work history page no longer says that a work email can be confirmed straight away, which is true only for an employer registered on TalentSphere with a website. The service worker's cache name changed so that installed copies fetch the new shell.
- **Not included:** dark mode, and any new feature or page.

### ADR-054 — Owner decisions before launch: age, kept records, database and alerts

- **Status:** ACCEPTED 2026-12-24 by the owner. Points 1 to 3 are built in the same change. None needs a migration.
- **Context:** The gap register held these questions for the owner. Each answer changes what the product promises, so they stand together here.

| # | Decision | How it is built | What it does not do |
| --- | --- | --- | --- |
| 1 | A person must be 16 or older, confirmed from a date of birth at sign-up (BR-272, GAP-315) | `POST /auth/register` requires `dateOfBirth` and answers 422 to anybody younger. Birthdays are compared in UTC. The date is not stored, logged or returned | It does not prove the age: a person can enter another date. Accounts made before are not asked. The value 16 is still question 6 for counsel |
| 2 | What a person wrote in a report is cleared after they erase their account, once the case and the time to appeal are over (BR-273, GAP-233) | The hourly sweep (`runRetentionPurge`) empties `moderation_reports.details`. The case itself stays | Reasons written in an appeal, and four other tables, were decided later that day (ADR-056) |
| 3 | Erasing an account keeps its invoices, because tax law can require it (BR-274, GAP-025) | `eraseUser` in `billing-store.ts` leaves `invoices`. They hold the account number, the amount, dates and payment references, and no name | How long they are kept is question 4 for counsel. If the law wants the buyer's name on them, this is not enough. Billing is off at launch (ADR-027) |
| 4 | The launch database is PostgreSQL on the Oracle host (ADR-025, GAP-021) | Nothing to build | The hosted Supabase project is not used and stays 13 migrations behind. GAP-020 does not matter while `scripts/migrate.mjs` is the only tool that runs the migrations |
| 5 | UptimeRobot watches the site and `/ready`, and healthchecks.io watches the backup (ADR-030, GAP-104) | `deploy/oracle/backup.sh` can already report. The accounts are the owner's to make | Error lines in the log alert nobody |

- **Rejected for point 1:** a tick box "I am 16 or older", which the older note V61-24 preferred because it collects less. The owner chose the date of birth; not keeping it answers the same concern.
- **Also decided that day,** and recorded where they apply: a closed job tells its applicants (GAP-306), an offer is always announced (GAP-317), an accepted appeal gives a job back paused (GAP-298), PRD §8 and not the Phase column sets the order of work (GAP-273), and seven rules are not in force (GAP-311).

### ADR-055 — Identity keys, companies with jobs, and direct database access

- **Status:** ACCEPTED 2026-12-24 by the owner, who approved one migration for GAP-022, GAP-027 and GAP-214 and asked for all four gaps to be fixed. Built in migration `00069_identity_keys_and_company_jobs.sql`.
- **Context:** The database did not check that a profile or a membership belongs to an account. Deleting a company would have deleted candidates' applications. Some access rules compared an account id with a profile id and so matched nobody. None of this harmed a user: no route deletes a company or an account row, and the API does not use the access rules.

| # | Decision | What it does not do |
| --- | --- | --- |
| 1 | `profiles.user_id`, `org_memberships.user_id` and `evidence.verified_by` must point at an account, and an account that something points at cannot be deleted. Erasure keeps the row and empties it, so it is not affected | `job_applications.referral_id` gets no key: referrals are parked and kept in memory |
| 2 | A company that has jobs cannot be deleted. Its jobs can be closed | It adds no screen or route to close a company |
| 3 | The client access rules of the course and skill-freshness tables that compared the wrong ids are removed. Newer tables have none either. Published courses, their modules and free preview lessons stay readable | It takes nothing from anybody: the rules matched nobody, and the API does not use them |
| 4 | Columns named `user_id` that hold a profile id keep their name (GAP-023) | The guide to them is DATABASE.md, Identity keys |

- **Rejected for point 3:** correcting the rules with a join through `profiles.user_id`, as 00047 did for messages. It would add a dependency on Supabase Auth, which `scripts/check-new-hosted-migrations.mjs` refuses in new migrations, and a corrected write rule would let a person set the freshness of their own skills, enrol themselves or mark lessons as done.
- **Rollback:** no data changes. A later migration can drop the three keys and the index, and restore the earlier `jobs_org_id_fkey` and policies. The code before this change works with the new schema.

### ADR-056 — Sign-in history, how long records are kept, and what an erasure removes

- **Status:** ACCEPTED 2026-12-24 by the owner, who approved each point below, including two migrations and the permanent deletions. Built in migrations `00070_sign_in_events.sql` and `00071_foreign_key_indexes.sql` and in the hourly privacy sweep (ADR-044).
- **Context:** Sign-ins left no trace after a restart, several kinds of record had no time limit, and five tables kept rows about a person after an erasure although nobody had decided that.

| # | Decision | How it is built | What it does not do |
| --- | --- | --- | --- |
| 1 | Each successful or failed sign-in is recorded for 90 days (BR-277, GAP-005) | `sign_in_events` holds the time, the outcome, the account if there is one, and the email and network address as keyed hashes (`deriveSignInHistoryKey`). Nobody waits for the write, so a sign-in works without it and takes no longer for an email that has an account. A person's own entries are in their data export as time and outcome | Attempts that a rate limit refuses before the email is looked at leave no entry, so a flood cannot fill the table. No screen or route shows the history: an operator reads it in the database. Changing `TOKEN_SECRET` changes the hashes, so entries from before and after cannot be matched |
| 2 | Audit entries go after two years (BR-278, GAP-026, GAP-210) | `AdminAuditStore.purgeBefore` | The last status that an administrator set on an account directly stays, however old. An accepted appeal puts an account back to it (GAP-296); without it, an old suspension could come back |
| 3 | A confirmed or undone import goes after 30 days (BR-279, GAP-026) | The row is deleted. If a role that it added is still on the profile, only the source and the ids of those roles stay, because the profile says that such a role was imported (import rule 3) | The records that a person accepted onto their profile stay |
| 4 | The words of a report and of an appeal go one year after the case ended (BR-280). After an erasure they go when the case is over (BR-273), now also for an appeal | `isCaseTextExpired`, `isReportCaseOver` | The case, the decision and the moderator's reason stay: the person it is about must be able to read why |
| 5 | An erasure also removes company memberships, notification settings and that person's sign-in history, and clears the rejection reason on their applications and the reason in their deletion requests (GAP-233, GAP-338) | `runErasure`. The memberships go after the jobs of a company without an administrator are closed, because that step finds the companies through them | It does not reach accounts erased before this change. No deployment is recorded, so none is known |
| 6 | Courses that a person wrote and the record of who revoked a certificate stay after an erasure, with the account number only (GAP-233) | Nothing to build | |
| 6a | A person's data export holds the reports they filed (GAP-233), decided later that day | `reportForReporter`: the same view as on the site | It leaves out who decided and the moderator's note, and reports about the person |
| 7 | Stored AI keys are refused and the saved ones deleted (GAP-224) | `PATCH /settings` answers 400 to a `byoAiKey`; the sweep empties `user_settings.byo_ai_key`; the setting `BYO_AI_KEY_ENCRYPTION_KEY` has no reader any more | The empty column stays |
| 8 | 19 foreign keys get an index (GAP-028) | Migration 00071 | `skill_signals.skill_id` and the keys of the unused tables have none: nothing deletes what they point at |
| 9 | Accepted as they are: the 48 tables that no code uses (GAP-030), database access rules that the API role bypasses (GAP-003), and a reference given from the emailed link without signing in, which is cleared by hand on request (GAP-338) | Nothing to build | |
| 10 | Events of the payment provider go after 13 months (BR-281, GAP-026), decided later that day | `BillingStore.purgeEventsBefore`. Thirteen months cover a yearly plan and a month for questions; the invoice is the accounting record | How long invoices stay is not decided. The owner leans to 8 years once an accountant confirms it |
| 11 | Weekly backups are kept 4 weeks, not 8 (GAP-026). Every copy of an erased account is then gone 28 days after the erasure | A lifecycle rule on the backup bucket, which the owner sets (`deploy/oracle/RECOVERY.md`) | Damage noticed after more than 4 weeks cannot be undone from a backup. Whoever uses the 14-day cancel window can be in a backup until day 42 after the request; whether that fits ADR-024 is for counsel |
| 12 | The data export also holds the appeals a person wrote | `appealForAppellant`: their words and the outcome | It leaves out who decided and the moderator's note, which the site does not show them either |

- **Rejected for point 1:** reusing `admin_audit_logs`. Its actor cannot be empty, and a failed sign-in for an unknown email has none (ADR-037).
- **Rollback:** the code before this change works with both migrations. Deleted records do not come back.

### ADR-057 — Review every screen against the ui-ux-pro-max guidelines

- **Status:** IMPLEMENTED 2026-12-24 at the owner's request to improve the whole interface with [ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (read at `813772f`).
- **Context:** The skill holds searchable design rules in ten groups, and suggests a palette and a typeface for each kind of product. For a job board it suggests blue and green on pale blue with Inter and Playfair Display. That contradicts the look the owner chose in [ADR-052](#adr-052--restyle-the-web-app-from-the-owners-reference-design), and the skill says that its results do not override a project's own rules.
- **Decision:**
  1. The rules are applied. The palette, the typeface and the layouts of ADR-052 and ADR-053 stay.
  2. Below 1024px, or with a coarse pointer, buttons and stand-alone links are at least 44px high, and body text is 16px.
  3. The current page in the navigation is ink with white text instead of white on near-white. Secondary buttons have the edge of a field (3:1). A back link has an arrow.
  4. Every password can be shown (`Input` with `type="password"`) and is hidden again when its form is sent.
  5. A button that needs something first says what is missing instead of being switched off. Deleting an account and submitting a reference keep the switched-off button as a safeguard.
  6. A success, a warning and an error each have a mark. What takes something away is red.
  7. The admin console shows stored codes as words, with the audit code under them.
  8. The skill is not added to the repository; it is a tool for whoever works on the design.
- **Consequences:** Routes, guards and API calls are unchanged. The token `surface.navActive` is gone, and the motion tokens are repeated in `tokens.css` and checked by `tests/unit/design-token-colors.test.ts`. The rules are in [UI_UX_DESIGN_SYSTEM.md §2](../experience/UI_UX_DESIGN_SYSTEM.md#2-core-rules), and `tests/e2e/ui-controls.spec.ts` checks points 2, 4, 5 and 6.
- **Not included:** dark mode, sorting of tables and undo after a deletion, which the skill also recommends. They would be new features.

## ADR review (2026-11-30)

A documentation audit re-read every ADR against the code at `main` `466ba74` (merge of PR #154). Nothing above was rewritten; this section records what each decision's status is now. Labels: **Valid** (text and code agree), **Valid, text stale** (the decision holds but a sentence in it is no longer true), **Open** (accepted but not yet built), **Proposed**. Gaps are in [`governance/GAP_REGISTER.md`](../governance/GAP_REGISTER.md).

| ADR | Status now | Note |
| --- | --- | --- |
| ADR-015 | Valid | Ratified by ADR-017. The populated-database rehearsal of `00043` is still outstanding (tracker T-003). |
| ADR-016 | **Proposed** | Its own status line says Proposed, while `ARCHITECTURE.md` §26 lists it in the register and INDEX called that register approved. Treat it as Proposed until the owner accepts it. The browser suites it describes do run in CI. |
| ADR-017 | Valid | |
| ADR-018 | Valid, owner steps open | Brevo adapter built; live delivery is not established (issue #44). |
| ADR-019 | Valid | Cookie `ts_session` plus `X-TalentSphere-CSRF` header are built. The token-in-body gap is closed by ADR-035. |
| ADR-020 | Valid, text stale | "The import slice (TS-08) is the first" screen is no longer true: import v1 (ADR-033) parses pasted text and does not use the files service. Since ADR-039 (2026-12-01) the Résumés page uploads files and both compose files run `clamd`. |
| ADR-021 | Open | No code runner exists; submissions stay `executed: false`. |
| ADR-022 | Valid, text stale | "Scheduled after the P0 items" no longer describes what happened: 34 route modules moved (PRs #121 to #154) while P0 items T-001, T-003 and T-004 wait on the owner. 105 route registrations remain in `server.ts`. |
| ADR-023 | Valid | |
| ADR-024 | Valid, owner steps open | Legal text is still the owner's (issue #45). |
| ADR-025 | Open | No staging deployment or restore drill is recorded. |
| ADR-026 | Valid | "Resumes (built, T-007)" became true with ADR-038 (2026-12-01): `apps/api/src/storage/resume-store.ts` writes the 00009 tables. Portfolio, course progress, challenges and moderation are durable (migrations 00062 to 00064). |
| ADR-027 | Valid | |
| ADR-028, ADR-029 | Valid | Approved product rules (conflicts C-8, C-22); not reviewed for change. |
| ADR-030, ADR-031 | Valid, docs only | Service picks; no code or `deploy/` change was made by these records. |
| ADR-032 | Valid | `packages/domain/src/org-roles.ts`. |
| ADR-033 | Valid | Import v1 for JSON Resume and CSV text (migration 00065); no LinkedIn import. |
| ADR-034 | Valid | Career goal store reads SQL directly (migration 00066). |

**Decisions recorded elsewhere.**

- **Numbering collision (conflict C-13), closed 2026-12-23.** See [Early decisions](#early-decisions-adr-001-to-adr-013).
- **SSOT intent overridden by accepted ADRs.** SSOT ADR-001 (Supabase Auth), ADR-005 (Stripe demo stubs) and ADR-009 / Amendment A.3 (Supabase Queues and Edge Functions) are contradicted by ADR-017, ADR-019 and TPD-06. SSOT Amendment A was changed to match on 2026-12-23, under the authority the owner gave the documentation work ([GOVERNANCE §9](../governance/GOVERNANCE.md#9-decisions-about-documentation)).

### Product decisions, TPD-01 to TPD-11

Taken on 2026-11-26 under the owner's delegated authority, except TPD-11 (2026-12-14). They stood in `docs/product/TRANSFORMATION_PLAN.md` §16, a proposed plan that was removed on 2026-12-23 ([how to read it](../archive/REMOVED_FILES.md#14-consolidation-of-2026-12-23)). Its other content moved: the parked list to [PRD §8](../product/PRD.md#parked-features), the import rules to [FEATURE_REGISTRY](../registries/FEATURE_REGISTRY.md#import-rules-f-112), and its unfinished work is T-013, T-030 and T-031 in the tracker.

| ID | Decision | Why | State |
| --- | --- | --- | --- |
| TPD-01 | Evolve the existing monolith. Do not rewrite it, and do not build the blueprint in full breadth | All suites pass and the durable core loop works; new foundations would throw away tested code without a benefit for users | Decided |
| TPD-02 | Start with early-career technical talent and the teams that hire them | Evidence matters most when a track record is thin, and it is the smallest market where the whole loop can be proven | Decided, to be tested by user research |
| TPD-03 | Real or hidden: no visible screen may depend on data that is lost on a restart | SSOT Amendment H; trust | Decided |
| TPD-04 | Park behavioural scoring, segments, transition probability, reputation, XP and figures from seed data behind flags that are off | SSOT Amendment E; they had no screens and lost their data | Decided, built (`apps/api/src/parked.ts`) |
| TPD-05 | New modules read from SQL. Core reads move to SQL before there is a second API process | Avoids growing the model that is loaded at start | Decided for new modules; the core follows ADR-017 |
| TPD-06 | Keep the PostgreSQL job queue instead of Supabase Queues | It works and is tested; no new vendor | Decided. SSOT Amendment A.3 says the same since 2026-12-23 |
| TPD-07 | No general feed ranked by engagement. A feed of proof, with consent, may come later | SSOT §4.2 refuses a social-media clone | Decided |
| TPD-08 | Import only through a person's own exports, official APIs with their approval, and open standards. Ignore contacts | Terms of service and privacy; SSOT §3.3 | Decided |
| TPD-09 | One skill-signal ledger is the only way modules share what a person can do | Modules stay independent | Decided |
| TPD-10 | Candidates use the core loop free. Employers pay first | Balance of the marketplace | Recommended only. Prices and launch policy belong to the owner (ADR-027: the launch is free) |
| TPD-11 | Keep the modular monolith with clear layers, durable background work and separate reads where they help. No microservices | Confirms ADR-001, ADR-015 and ADR-017 | Decided as direction (ADR-049); gaps remain |

"Plan TS-nn" in the records above means a slice of that plan. TS-01 to TS-14 are tracker rows T-007, T-009, T-010, T-013 and T-022 to T-032.

Still open from that plan: which AI provider, who pays for it and its limits, which matters only when an AI feature is built (ADR-007).

# TalentSphere — Improvement Program Report (2026-10-10)

> Historical report: findings, counts and executed checks below belong to the recorded revision/session. Current source references and inspection limits are in [the implementation inventory](../history/consolidated-2026-12/system-model/01-inventory-and-coverage.md). No historical pass is a fresh release certification.

> **Historical snapshot.** Counts, absence claims and passing checks below describe their recorded baseline. Current source and verification scope are in [FEATURE_STATUS_2026-10-21.md](FEATURE_STATUS_2026-10-21.md). In particular, Resend and additional SQL stores now exist; that does not establish live delivery or release readiness.


- **Branch:** `improvement/core-loop-durability` (from `main` at `32a3abc7`), not pushed.
- **Commits:** `1bb0f625` (API: durable core loop, proof-based verification, authz), `ae99e31c` (web: real journeys, honest pricing and copy), `93dfe125` (fixes from adversarial review), plus the documentation commit that adds this file.
- **Method:** multidisciplinary audit → prioritised fixes in small increments → each increment verified by tests that drive the real API, a real PostgreSQL and a real browser → independent adversarial review of the diff → its findings reproduced, fixed and regression-tested.
- **Evidence rule:** every "fixed" below names the test that covers it; the fixes whose tests were mutation-checked (shown to fail without the fix) are listed in G. Where something was not verified, this report says so.

---

## A. Project understanding

**What TalentSphere is for.** A career platform whose differentiator is _trust_: a candidate's claims (work history, skills, evidence) carry visible, explainable verification — a confirmed work email, references from named people, assessed evidence — so employers can hire on proof rather than self-description. The core loop is:

```text
Candidate: sign up → build profile → add work history → prove it (email code, references) → apply
Recruiter: set up company → post job → review applicants (with verification summary) → move them through the pipeline
Referee:   receive a one-time link → confirm dates/title, rate → the candidate's record upgrades
```

**What the repository actually is.** A pnpm monorepo: Fastify 5 API (`apps/api`, one 12k-line `server.ts`, 269 routes), React 19 + Vite web app (`apps/web`), a job worker (`apps/worker`), and shared packages (`domain` — all business rules, `contracts` — Zod schemas, `config`, `observability`, `ui`, `testing`). PostgreSQL schema in 43 migrations. Self-issued HMAC session tokens; no external identity, payment, email, AI or notification provider is integrated.

**Three architectures in circulation.** Documents in the claude.ai project describe stacks that are not this repository: `TALENTSPHERE_MASTER_BLUEPRINT.md` locks Next.js App Router + Supabase Auth/RLS + Vercel; `starting-implementation-of-data-heavy-project.md` describes Java 21/Spring Boot microservices with a Redux frontend; `SSOT.md` assumes Supabase Auth and Edge Functions. This repository is a Fastify modular monolith with its own auth. `ARCHITECTURE.md` (root) is the record of what exists. **Which architecture is canonical is an owner decision** (see H).

## B. Critical audit — findings and status

Severity: **P0** breaks the product's promise or allows abuse; **P1** serious defect; **P2** quality/operability.

| # | Sev | Finding (as found) | Status | Covered by |
| --- | --- | --- | --- | --- |
| 1 | P0 | In `STORAGE=pg` (the default) the API wrote **no entity rows**: a registered user could not log in after a restart (`users` count 0). | **Fixed** — ADR-015 | `tests/pg/core-persistence.test.ts` (mutation-checked) |
| 2 | P0 | A reference could be submitted **without the referee's token**; the reference id was returned to the candidate, who could vouch for themselves anonymously. | **Fixed** — token required, single-use, stored as SHA-256, delivered only to the referee | `tests/integration/work-history-graph.test.ts`, e2e `core-loop` |
| 3 | P0 | "Corporate email verified" was granted for **any typed address** — no proof of mailbox control. | **Fixed** — 6-digit code (hashed, 15 min, 5 attempts) sent to the address | same + `tests/security/core-authz.test.ts` |
| 4 | P0 | `PATCH /jobs/:id/status` used the job's own org as the actor's: **any recruiter could close any company's jobs**. | **Fixed** (BR-12) | `core-authz` "tenant isolation on job postings" |
| 5 | P0 | The web app was a façade: every user saw a hardcoded "Sarah Chen" dashboard; the three listed jobs did not exist on the server, so **Apply always failed**; no sign-up page; no recruiter side. | **Fixed** — candidate, recruiter and referee journeys on real data | `tests/e2e/core-loop.spec.ts` (3 people, UI only) |
| 6 | P0 | Checkout **collected card numbers** it never sent anywhere and **activated paid plans without payment**. | **Fixed** — no card fields; paid plans refused unless `BILLING_MODE=simulated` (refused in production) | `tests/integration/billing*.test.ts`, e2e `web-ui` pricing |
| 7 | P0 | Billing webhook accepted **unsigned** requests. | **Fixed** — HMAC-SHA256 + 5-min timestamp tolerance; no secret ⇒ 503 | `tests/security/api-security.test.ts` |
| 8 | P0 | _(review)_ With Postgres, **40 concurrent wrong email codes were recorded as one attempt** and the correct code was then accepted — the 6-digit code was brute-forcible in batches. | **Fixed** — optimistic concurrency in `persist()` + database guard | `tests/pg/concurrency.test.ts` (40 > 5 without the fix) |
| 9 | P0 | _(review)_ Interview routes acted for **any signed-in user**: a rival org could link another company's application to its own assessment and score it, moving that company's pipeline; anyone could join as interviewer, end or review; candidates received hidden test inputs/outputs; any org's private question could be run. | **Fixed** — hiring-team/participant scoping, linkage checks, redaction | `core-authz` "interview assessments are scoped…" |
| 10 | P1 | Unpublished (draft) jobs readable by anyone. | **Fixed** | `core-authz` |
| 11 | P1 | Org member endpoint accepted any role string (including `owner`), unknown users and duplicates; admin role update accepted arbitrary strings. | **Fixed** | `core-authz` |
| 12 | P1 | Suspended/banned accounts kept full access until token expiry; role changes ignored until re-login. | **Fixed** — status and roles resolved per request; restricted accounts may only appeal and exercise data rights | `core-authz` "account state is enforced…" |
| 13 | P1 | Passwords: PBKDF2 at 10k iterations; `AUTH_RATE_LIMIT_MAX_REQUESTS` configured but never applied; unknown-email logins answered faster (enumeration). | **Fixed** — 210k iterations, versioned format, re-hash on login; per-account/IP limits; timing decoy | `tests/unit/password-hashing.test.ts`, `core-authz` |
| 14 | P1 | Production would start with no `TOKEN_SECRET`, in-memory storage, a localhost DSN or CORS. | **Fixed** — `index.ts` refuses | `tests/unit/production-config.test.ts` |
| 15 | P1 | `/internal/worker-jobs` (unauthenticated; payloads hold codes and reference links) served in every environment. | **Fixed** — development/test only | `api-security` |
| 16 | P1 | GDPR erasure left work history, references and evidence in place. | **Fixed** — removed in the database, survives restart | `tests/pg/core-persistence.test.ts` |
| 17 | P1 | Interview scorecard set application status directly, bypassing the ATS state machine (could resurrect rejected applications). | **Fixed** | `core-authz` "a scorecard never resurrects…" |
| 18 | P1 | _(review)_ A concurrent hire and withdrawal **both returned 200**; only one survived. | **Fixed** — exactly one is acknowledged | `tests/pg/concurrency.test.ts` |
| 19 | P1 | _(review)_ One-time reference tokens and email codes stayed in `background_jobs.payload` indefinitely. | **Fixed** — stripped on every terminal transition (still present while queued) | `tests/pg/concurrency.test.ts` |
| 20 | P1 | Unsupported claims in the UI: "SOC2 Type II Ready", "GDPR & CCPA Compliant", "DKIM Verified", fabricated provenance hashes, a 555 phone number, a support address at an unowned domain. | **Fixed** — removed; support address now `VITE_SUPPORT_EMAIL`; legal pages marked unreviewed drafts | e2e `web-ui`, `navigation` |
| 21 | P2 | _(review)_ Impossible dates (2023-02-30), 300-character emails, 1e20 salaries → **500** in Postgres; duplicate ids → misleading 409. | **Fixed** — contract validation; SQLSTATE class 22 → 422 | `core-authz`, `tests/pg/concurrency.test.ts` |
| 22 | P2 | Every 4xx logged at **error** level with a stack — error-level alerting would be noise. | **Fixed** — 4xx at info, 5xx at error | (behaviour visible in test output) |
| 23 | P2 | Several write paths updated a record's `byId` Map but left per-org/per-subject lists stale. | **Fixed** — one `applyToReadModel` per entity | covered by integration suite |
| 24 | P1 | _(Reticle)_ The global rate limit was **100 requests per 15 minutes per address**. A dashboard view makes ~5 API calls, so a normal user was locked out after ~20 page views and shown "Refresh to try again" (which spent more budget); behind a load balancer every user would share one bucket, and health checks counted against it. The E2E suite raises the limit to 100,000, so it never saw this. | **Fixed** — 300/min per signed-in account (per address when anonymous), `TRUST_PROXY`, health exempt, plain 429 message with the wait time, session error offers *Try again* | `api-security` "Rate limiting" (mutation-checked), `tests/unit/rate-limit-config.test.ts`, e2e `session-resilience` |
| 25 | P1 | Nothing in the core loop sent a notification: a candidate was never told their application moved or that a referee had responded, and a hiring team never heard of a new applicant. Notifications that other modules did send lived only in memory, and the `notifications` table would have rejected 10 of the domain's 16 types. | **Fixed** — durable notifications in the same transaction as their event (migration 00044); hiring team told of applications and withdrawals, candidate of every move and of referee responses, no candidate names or private rejection reasons in the text; bell with unread count and a notifications page; erasure deletes the person's notifications | `tests/integration/core-notifications.test.ts`, `tests/pg/notifications.test.ts`, e2e `notifications`, Reticle (§G) |
| 26 | P2 | Signed-in pages shifted as they loaded (Cumulative Layout Shift): up to **0.82** on the profile page and 0.16–0.39 elsewhere at phone width ("poor" is > 0.25). The PWA pill first rendered "Not installable" then "Installable", the account label changed from email to name, and the footer sat in view during loading then jumped. | **Fixed** — PWA status detected before first paint, fixed-width account label (hidden on phones), content area at least one screen tall; every page now ≤ 0.008 | e2e `performance` "Layout stability" (CLS ≤ 0.1 at 390 px and 1280 px; mutation-checked: 0.28 on the old layout) |
| 27 | P1 | There was no way to change a password, and no session could be ended before its 24-hour expiry — someone who suspected their password was known could do nothing. Adding it exposed a latent race: the login re-hash and moderation/admin status changes rewrite the whole user record, so one computed from a stale read could restore an old password. | **Fixed** — change password on the profile page (current password required, throttled per account); every earlier session refused from the next second (migration 00045), this device kept signed in; user-record writes carry `base` with a database re-check | `core-authz` "changing a password ends every other session" (mutation-checked; 10/10 repeat runs), `tests/pg/concurrency.test.ts`, e2e `account-security` (two devices), Reticle (§G) |
| 28 | P1 | A mistaken role could not be removed: recruiters see every role a candidate lists, and the only way to take one back was to delete the whole account. Separately, erasing an account left that person's reference emails in the queue — a referee could still be emailed on behalf of someone who was gone (with a link that no longer worked). | **Fixed** — *Remove role* on the Work history page (owner only), with a dialog that names what goes with it (references received, by referee; pending requests whose links stop working; the confirmed email); references and the open email check are deleted in the same transaction; the role's still-queued emails are canceled and their token/code stripped, on removal and on erasure (best effort — an email already picked up by the worker still goes out); a replayed "add role" submission creates a new role rather than returning the removed one | `tests/integration/work-history-removal.test.ts` (owner-only check mutation-checked), `tests/pg/work-history-removal.test.ts` (rows, restart, queue, removal racing a referee's submission), e2e `work-history-removal` (phone width, focus), Reticle (§G) |
| 29 | P3 | `pnpm test:pg` could fail after every test passed: `pg-pool`'s `end()` resolves before its sockets finish closing, and the teardown's `DROP DATABASE … WITH (FORCE)` could terminate one mid-close, raising an unhandled error from the test's pool. Seen twice in a row, then not again. | **Fixed** — teardown waits for the database's connections to close before dropping it (`tests/pg/test-db.ts`) | Diagnosed from the `pg-pool` source and the error (FATAL 57P01 on a client already ending). Not reproduced on demand, with or without the fix, so the fix is not proven by a before/after; 7 later runs were clean, 3 of them under load |
| 30 | P1 | Signing out deleted only the browser's copy of the session token: anyone who had copied it kept a working session for up to 24 hours (OWASP ASVS V3.3.1 asks logout to invalidate the session). And the only way to end a session on a lost phone or a shared computer was to change the password. | **Fixed** — every token carries a random session id; sign-out records it (migration 00046) and the API refuses it on every route until it would have expired; *Sign out of other devices* on the profile page ends every other session without changing the password, this device stays signed in. Tokens minted before this change have no id: sign-out says so (`ended: false`) and they expire within 24 h | `tests/security/session-sign-out.test.ts` (both mutation-checked), `tests/pg/concurrency.test.ts` (survives a restart, expired rows pruned), e2e `account-security` (browser's token refused after *Sign Out*; two devices), Reticle (§G) |
| 31 | P2 | When a session ended on its own — ended from another device, password changed, expired, account closed — the app dropped the person on the sign-in page with no explanation. Adding the explanation, Reticle then found that an in-app navigation sends several requests at once, all answered 401, and one whose body could not be read (the page was already leaving) replaced the API's reason with generic wording. | **Fixed** — the sign-in page shows the API's reason once (kept for that tab only, gone on reload; nothing shown after a deliberate sign-out); a specific reason is never overwritten by the generic one; the expired-token message is now written for people ("Your session has expired or is no longer valid. Sign in again.") | `tests/unit/session-ended-reason.test.ts` (reproduced the overwrite before the fix: answers released in a fixed order), e2e `account-security` (reason shown after both two-device flows, once; not after sign-out; mutation-checked), Reticle (§G) |
| 32 | P1 | A hiring team had no way to contact an applicant. Messaging existed only in the API — no screen — kept everything in memory, and let any signed-in user message any profile, against the blueprint's rule (connected people, or a recruiter and a candidate after an application). Reading a conversation changed state outside the persistence path, and a message notification could outlive the conversation it pointed to. | **Fixed** — the rule is enforced; two people share one conversation (simultaneous starts serialised); conversations, messages and read positions are durable, each message's notification in the same transaction; erasure deletes the person's messages. Web: *Message* on an applicant's card (compose dialog), a Messages page and a conversation view for both sides, a header link, notifications that open the conversation; opening one marks its message notifications read | `tests/integration/messaging-rules.test.ts` (start rule mutation-checked: 6 tests fail without it), `tests/pg/messaging.test.ts` (restart, read state, retried send, simultaneous starts — mutation-checked: two conversations without the pair lock — erasure), e2e `messaging` (recruiter and candidate, phone width), Reticle (§G). The lock against a retried send racing itself is not discriminated by any test: Postgres's unique constraint stores one row regardless |
| 33 | P2 | Measured at 14 viewports (320 px phone to 2560 px display, portrait and landscape) on 22 pages: the signed-in header wrapped to two rows at tablet and laptop widths (102–148 px tall) and the signed-out one to three rows on phones (149 px); header, page and footer had three different widths (full-bleed, 1000–1160, 1200), so edges never lined up; four statistics broke 3 + 1 at 768 px; footer links, the "← All jobs"/"Read application" links and referee rating radios were 13–21 px targets (WCAG 2.5.8 asks 24); dialogs were centred cards on phones; the badge digit was 11 px. No page scrolled sideways. | **Fixed** — one shared container (1200 px, 16/24/32 px gutters); a one-row 64 px header at every width: full navigation from 1024 px (signed in) or 640 px (signed out), a menu button below that opening an overlay panel that scrolls on short screens, Profile and Sign out in an account menu named after the person; stats 2 × 2 then 4 across; standalone text links and choices at least 32 px (44 px on touch screens); dialogs become bottom sheets under 640 px; the sticky header never hides a focused control (`scroll-padding-top`); job descriptions and legal pages kept to a reading measure | e2e `responsive` (23 pages × 7 viewports: no sideways scroll, nothing cut off, one-row header, WCAG 2.5.8 with its exceptions, text ≥ 12 px; menus and dialogs fit — mutation-checked: always-visible navigation and an 11 px badge both fail it), Reticle at 390, 768 and 1280 px (§G) |
| 34 | P2 | _(external audit TS-006)_ The worker reported work it did not do: its entry point built an in-process queue nothing could reach, with three handlers that logged "Delivering queued notification", "Propagating evidence to Career Graph" and "Aggregating daily platform metrics"; the durable handler for `evidence.propagate` logged the same propagation; and the API queued a `notification.push` job for every notification, recorded as succeeded although no push channel exists. | **Fixed** — the API queues no push job (notifications are in-app only); the unreachable queue instance and its handlers are gone from the worker; every kind except the two emails is recorded by one handler that says exactly that ("event recorded"), with the reason in the code: checked per kind, the API commits each effect before dispatching (notifications in their event's transaction; evidence status is read by id wherever it is shown; exports are compiled in the request). The two emails still fail permanently outside development | `notifications` integration "queues no push delivery" (mutation-checked: re-adding the dispatch fails it), the dispatch-kind drift guard in `background-jobs` |
| 35 | P3 | _(external audit TS-005, remaining edge)_ A validly signed token for an account the store did not hold was trusted on its own claims: after a row was removed out of band and the API restarted, `GET /auth/session` answered 200 with the token's email and roles (a ghost session). Role changes, suspension, erasure, sign-out and password changes already took effect per request. | **Fixed** — with durable storage an unknown account's token is refused (401 "This account no longer exists."). Memory storage (development and tests, refused in production) still accepts it, because 20 test files mint platform-admin tokens for ids never registered | `tests/pg/concurrency.test.ts` "refuses a signed token for an account the database no longer holds" (mutation-checked: 200 without the fix) |
| 36 | P2 | The test suites were never type-checked: `pnpm typecheck` covered packages and apps only, and Vitest and Playwright strip types without checking them. Checking them found 106 errors: 32 suites configured a `SESSION_SECRET` or `JWT_SECRET` the API does not have (silently dropped — those suites believed they set a signing secret), five forecasting fixtures lacked required fields, the tests imported `fastify` without declaring it, and `buildApp`'s parameter type rejected the strings an environment holds. | **Fixed** — `tests/tsconfig.json`; `pnpm typecheck` (and CI) now runs `tsc -p tests` after `tsc -b`; the dropped settings are removed; fixtures complete; `fastify` declared at the root (same locked version); `buildApp` takes settings by name as an environment holds them, so an unknown setting is a type error. Unused test variables (108) are not enforced | `pnpm typecheck` |
| 37 | P2 | _(external audit TS-004, remaining edge)_ `NODE_ENV=staging` is a valid setting, but every deployed-environment safeguard tested for `production` only: staging started without `TOKEN_SECRET` (a per-process key, so restarts signed everyone out), with `STORAGE=memory`, or on the default database, sent no Content-Security-Policy, and returned internal error messages to clients. | **Fixed** — `isDeployed()` (production or staging) decides those; staging may still simulate billing and allow a localhost origin for testing | `tests/unit/production-config.test.ts` "holds staging to the same…" (mutation-checked) |

### B.1 External audit of `main` (TS-001…TS-007), re-checked on this branch

An independent read-only audit (2026-10-11) inspected `main` through GitHub's file view, without running anything. Each finding was re-checked against this branch's code and tests:

| ID | Audit claim (on `main`) | On this branch |
| --- | --- | --- |
| TS-001 | Accounts and profiles live in Maps; lost on restart | **Fixed for the core loop** (ADR-015): users, profiles, organizations, jobs, applications, evidence, work history, references, notifications, sessions and messaging commit to Postgres first; `tests/pg/core-persistence.test.ts` restarts the API and signs in again. Still true: ~220 long-tail routes are in memory (labelled `ephemeral`), and **two API instances are not supported** (single writer, ADR-015) |
| TS-002 | Checkout collects a card and says "Total Paid" | **Fixed** (finding 6): no card fields; paid plans refused unless `BILLING_MODE=simulated`, which production refuses to start with |
| TS-003 | PBKDF2 with 10,000 iterations, no versioned format | **Fixed**: `pbkdf2-sha512$<iterations>$<salt>$<hash>` at 210,000 iterations, legacy hashes verified and re-hashed on sign-in (`tests/unit/password-hashing.test.ts`). Argon2id would need a native dependency — not adopted |
| TS-004 | `TOKEN_SECRET` optional; per-process random key | **Fixed**: the API refuses to start without `TOKEN_SECRET` (also with `STORAGE=memory` or the default database URL) in production **and, since finding 37, in staging** (`productionConfigProblems`, `tests/unit/production-config.test.ts`). Key rotation is not supported (one key) |
| TS-005 | Routes trust the token's role claims | **Fixed**: every request re-reads the account (roles, suspension, erasure, password-change and sign-out cut-offs; `core-authz` "applies a role change to existing sessions immediately"). Remaining edge fixed now: finding 35 |
| TS-006 | Worker handlers log instead of doing the work | **Partly valid, fixed**: finding 34 |
| TS-007 | Session token in `localStorage` | **Valid, escalated**: moving to an httpOnly cookie changes the security architecture (CSRF defence, CORS with credentials, the API's bearer contract used by every client and test) — owner decision (H, decision 8). Mitigations today: 24 h expiry, server-side sign-out, sign out of other devices, per-request account state, CSP in production |

**Open findings** are in section H.

## C. Ideal-state blueprint (what "good" looks like for this product)

1. **Every claim is either proven or labelled.** Verification tiers derive only from evidence a third party controls (mailbox, referee, assessor). Nothing in the UI asserts a capability, certification or result the system did not produce.
2. **Everything the product promises to remember is durable**, transactional, and survives restarts, with concurrent writes that cannot silently overwrite each other.
3. **Authorization is object-level everywhere**: every route that loads a record by id checks the caller's relationship to it (owner, org member, participant), not just that they are signed in.
4. **The three roles each have a complete journey** in the UI, with real states (empty, loading, error, conflict, offline).
5. **Delivery channels exist**: transactional email (codes, reference links), and in-app notifications for status changes. Without email the verification loop cannot run outside development.
6. **Operable**: one documented deployment, health that reports what is measured, error-level logs that mean faults, backups and a tested restore.
7. **One architecture of record**, with documents that describe it.

## D. Architectural decisions

| Decision | Reversible? | Record | Needs owner ratification |
| --- | --- | --- | --- |
| Persist the core loop to Postgres; Maps become a boot-hydrated read model; single API writer | Yes (exit path documented) | `docs/engineering/adr/ADR-015-core-loop-persistence.md` | **Yes** — includes schema change `00043` |
| Optimistic concurrency on core records (`CoreOp.base` + in-flight set + database re-check) | Yes | ADR-015 §Decision 5 | No |
| Verification requires proof of control (email code, referee token); secrets stored only as SHA-256 | Yes | `SECURITY.md` §8–9 | No |
| No payment processor ⇒ paid plans **cannot be bought** (`BILLING_MODE=disabled` default); `simulated` for demos/tests only | Yes | `.env.example`, `OPERATIONS.md` | **Yes** — pricing/entitlement (see H) |
| Webhook signing scheme is TalentSphere's own (Stripe-style `t=…,v1=…`) until a provider is chosen | Yes | `SECURITY.md` §9 | Replace with the provider's scheme when chosen |
| State what is not durable instead of hiding it (`x-talentsphere-durability: ephemeral`) | Yes | `apps/api/src/durability.ts` | No |
| Log refused requests (4xx) at info, faults (5xx) at error | Yes | `server.ts` error handler | No |

## E. Roadmap (remaining work, prioritised)

**P0 — before any real user**

1. **Transactional email provider.** Reference links and email codes are only printed to the development log ("DEV OUTBOX"); outside development the worker fails those jobs permanently. Until an email provider is chosen and integrated (owner decision, new infrastructure), the verification loop works only in development.
2. **Ratify ADR-015 and migration 00043** (owner), then apply migrations to the target database.
3. **Decide the architecture of record** among the three in circulation (A) and archive the others' documents as historical.
4. **Legal review** of the draft privacy policy and terms; confirm a support/privacy contact on a domain the company owns.

**P1 — before a public beta**

5. Persist the next modules users will expect to survive a restart: saved searches/drafts, connections, erasure requests (30-day grace flow). Notifications (finding 25) and messaging (finding 32) are done.
6. Recruiter account erasure semantics (owned organizations, posted jobs) — not handled today.
7. Interview code execution is **simulated** (results do not depend on the code). Either integrate a sandbox or remove the feature from any user-visible surface.
8. Session hardening: httpOnly cookies over localStorage (sign-out now ends the session on the server and other devices can be signed out — finding 30).
9. Deployment: one documented target (single API replica per ADR-015), backups with a tested restore, alerting on error-level logs.

**P2 — scale and maintainability**

10. Split `server.ts` (12k lines) into per-context route modules sharing injected stores.
11. Move core reads to SQL (ADR-015 exit path) before a second API replica or large data volume.
12. Review the scoring rule that lets candidate-typed skills add points to a verification score (owner decision; see H).

**P3**

13. Replace the local-heuristic AI with a provider behind the existing gateway (cost invariant preserved), if the product wants it.

## F. Implemented improvements (by increment)

1. **`1bb0f625` — API.** Core-loop persistence (ADR-015, migration 00043); proof-based verification (email code, referee token); tenant isolation fixes; per-request account state; password hardening and rate limiting; production config refusal; GDPR erasure in the database; secondary-index consistency; Postgres error mapping; ephemeral labelling. CI gains a Postgres service, a migration-idempotency step and the pg suite.
2. **`ae99e31c` — Web.** Sign-up; server-backed session (`GET /auth/session`); candidate dashboard, jobs, job detail and apply, applications with withdraw, profile with privacy and account deletion; recruiter company setup, job posting and lifecycle, applicant pipeline with verification summary and state-machine-limited stage moves; referee landing page; role-based navigation. Honest pricing (no card collection), signed webhook, removal of unsupported claims, legal pages marked draft.
3. **`93dfe125` — Adversarial review fixes.** Findings 8, 9, 18, 19, 21, 22 above.
4. **Reticle verification (follow-up session).** Drove the running app (Postgres-backed dev server) through Reticle's HTTP MCP transport and found finding 24; see G.
5. **Core-loop notifications (2026-10-11).** Finding 25; verified with Reticle in the running app (§G).
6. **Layout stability and password change (2026-10-11).** Findings 26 and 27.
7. **Remove a role (2026-10-11).** Finding 28, plus the pg-suite teardown race (29).
8. **Sign-out that ends the session, and sign out of other devices (2026-10-11).** Finding 30.
9. **Saying why a session ended (2026-10-11).** Finding 31.
10. **Messaging between a hiring team and applicants (2026-10-11).** Finding 32: `346e1f8a` (API), then the screens.
11. **Every screen size (2026-10-14).** Finding 33.
12. **External audit triage (2026-10-14).** Findings 34, 35 and 37; §B.1.
13. **Cleanup (2026-10-14).** Dead code removed with evidence (`81ea894a`), the test suites type-checked (finding 36); see §J.
14. **Documentation.** ADR-015; this report; `ARCHITECTURE.md`, `README.md`, `SECURITY.md`, `OPERATIONS.md`, `FINAL_VALIDATION_REPORT.md`, `BRAIN/MEMORY.md` and `.env.example` brought in line with the code.

## G. Validation evidence

Measured on this branch (gates last re-run 2026-10-14). Baseline at `32a3abc7`: Vitest 976 tests / 94 files, Playwright 183, no Postgres suite.

| Gate | Result |
| --- | --- |
| `pnpm lint` (Prettier) | clean |
| `pnpm typecheck` (`tsc -b`, 10 projects; `tsc -p tests`) | clean |
| `pnpm test` (Vitest: unit, integration, security) | **1072 / 1072** passed, 104 files |
| `pnpm test:pg` (real PostgreSQL 16) | **23 / 23** passed, 5 files |
| `pnpm build` | clean |
| Playwright (Chromium; e2e, a11y, performance) | **205 / 205** passed |

**Mutation checks (the tests catch the bug they claim to):**

- Disabling `PgCoreStore.commit` fails all `core-persistence` tests.
- Removing the optimistic-concurrency guards: the email burst records 40 evaluated guesses (limit 5) and the hire/withdraw race acknowledges both — both pg tests fail.
- Removing only the in-process guard (simulating a second API writer): the pg tests still pass — the database guard holds alone.
- Letting a scorecard move any application: the "never resurrects a rejected application" test fails.
- Removing per-account rate-limit keys, or the health-check exemption: the matching `api-security` tests fail.
- Letting a platform administrator remove someone else's role: the owner-only removal test fails.
- Skipping the signed-out check in `resolveSession`, or not setting the cut-off on *sign out of other devices*: the matching `session-sign-out` tests fail.
- Dropping the conversation start rule: 6 messaging tests fail; dropping the one-conversation-per-pair lock: the Postgres race test finds two conversations.
- Not remembering the 401's reason: both two-device browser tests fail. (A first attempt at this check did not compile, so the tests ran against the previous build and passed; the mutant was rewritten to compile and then failed them.)

**Adversarial review.** An independent reviewer agent probed the diff and wrote reproduction scripts; its run ended early (rate limit) without a written report. Its probes were run here against the pre-fix code: they reproduced findings 8, 18, 19 and 21, and the cross-tenant application linking in 9 (its scorecard step used an invalid payload, so the pipeline move was confirmed by reading the code); the rest of 9 came from reading every interview route after that lead. All are fixed and covered above. The memory-mode email race did _not_ reproduce (requests happened to serialise); only the Postgres test discriminates — which is why that test lives in the pg suite.

**Not verified:**

**Reticle (in-app verification, follow-up session).** The `reticle_*` tools were not loaded in the agent's tool list, so the session drove the daemon through Reticle's documented HTTP MCP transport — the same tools, verdicts from `reticle_act_and_wait`/`reticle_assert` only. Against the Postgres-backed dev server:

- **Sign-up → job → apply → applications: every step `verified: "yes"`.** Registration (one `POST /auth/register`, 201) lands on a dashboard headed with the new user's name, no demo person, and holds after a reload; the jobs page renders the real posting from `GET /api/v1/jobs`; the job page shows the apply form; applying sends exactly one `POST …/apply` (201) and confirms; the application is listed as Submitted and holds after a reload. The recruiter sees the candidate's note (checked through the API). Zero network or console errors in any step.
- **Saved flow `candidate-navigation`** (from an earlier session) failed with _drift_: it clicked a landing-page "Launch Dashboard" link that the web rewrite removed on purpose. Re-recorded against the current navigation for a signed-in candidate, with consequence assertions on every step; replay passes.
- **Finding 24** surfaced while replaying: after a few minutes of driving, the dashboard showed "We could not confirm your session" — the API was answering 429 to everything. Fixed, then re-verified in the running app: 20 navigations at a human pace, every step `yes`, and an assertion that no request was throttled `yes`. Driving ~10× faster than a person still trips the new limit, which is the limiter working.
- **Not verified / limits:** not every Reticle verdict in the session was "yes" (its end-of-session summary for the last tab: 84 of 96 claims held). The ones that were not fall into four groups: the saved flow's drift above; real throttling (finding 24); throttling I caused by driving ~10× faster than a person after the fix; and checks where my expectation was wrong — a miscounted note length, a logo click on the dashboard (for signed-in users the logo leads to the dashboard by design), and navigation checks whose target link also existed on the previous page. None of the last group is an app defect. Correction (2026-10-11): I described Reticle's layout-shift figures (0.24–0.46) as per-navigation shifts; they are a running total for the session. Measured directly, real page-load CLS was a genuine problem (finding 26, now fixed), while client-side navigation driven by real clicks adds exactly 0 — the running total keeps growing only under Reticle's own driving (reported to Reticle). Response-body capture was left off on purpose (login/register bodies carry session tokens).
- **Notifications (2026-10-11):** signed in as the candidate after the recruiter moved her application — the header's accessible count "Notifications, 1 unread" `yes`; opening notifications shows "Platform Engineer: in review" and the plain-words message `yes`; *Mark all as read* sends one request, clears the count, and holds after a reload `yes`. One `unknown` on the way: the badge digit is `aria-hidden` (its count is in the link's accessible name), so Reticle would not call it on screen; the browser test asserts its visual visibility instead.
- **Password change (2026-10-11):** on a fresh account — sign in `yes`, profile shows the password form `yes`, changing it sends one request and shows the confirmation `yes`, and after a reload this device is still signed in (`reticle_assert` wait: pass). The session from before the change gets 401 from the API. One `no` on the way was my condition: I first required the one-off confirmation to survive a reload.
- **Remove a role (2026-10-11):** Asha with two roles, one carrying a received reference (Morgan) and a pending one (Priya). Both cards and the *Remove role* control render `yes`; the dialog names the role and lists "1 reference you received (Morgan Manager)" and "1 reference request still waiting. The link we sent will stop working." `yes`; confirming sends exactly one `DELETE` (200), shows the confirmation, removes that card, closes the dialog and keeps the other role `yes`; leaving the page and coming back re-fetches from the server with the role still gone `yes`; Priya's emailed link now shows "This link is invalid or has already been used" with the API answering 404 (`reticle_assert` wait: pass). The database holds no row for the role or its references. Reticle blocks clicks on controls labelled "Remove" until the call says it means it (`confirmDangerous`) — a guard, not a defect.
- **Sign-out and other devices (2026-10-11):** signed in as Asha, *Sign Out* sends exactly one `POST /auth/sign-out` (200) and lands on sign-in `yes`; the browser no longer holds a token (Reticle storage read), and the database records her ended session for its remaining 24 hours. Reticle redacts tokens, so it cannot show that the browser's own token is refused; the browser test does (`account-security`). With a second session for Asha made through the API, *Sign out of other devices* on her profile sends one request (200), shows the confirmation and re-reads the session with the new token `yes`; that second session then gets 401 "This session was ended from another device"; after a reload this device is still signed in (`reticle_assert` wait: pass).
- **Why a session ended (2026-10-11):** with Asha signed in, her sessions were ended from a session made through the API, then she clicked a navigation link. The first run landed on sign-in with "This session was ended from another device. Sign in again." — but a second showed "Your session ended. Sign in again.": several requests had failed together and an unreadable one overwrote the reason (finding 31). Reproduced in a unit test, fixed, then `yes` on the fixed code. Two later runs failed on my own harness, not the app: a leftover `?return=` sent sign-in to a different page than my check expected, and I had reached the login throttle for that account (10 per 15 minutes), so the session was never ended. An earlier check of mine also required the 401 to appear in the network log, but it happened on the page before the full reload to sign-in, outside what Reticle can see there.
- **Messaging (2026-10-11):** on the dev data, Rita opens her Platform Engineer applicants and chooses *Message* on Asha's card: the dialog names Asha and the job `yes`; sending makes one `POST /threads` and opens the conversation with the message shown `yes`. Signed in as Asha, Messages lists the conversation as unread — asserted on the link's accessible name, ", 1 unread message", because the visible "1 new" badge is `aria-hidden` (Reticle first answered `unknown`, as with the bell earlier); opening it shows the conversation and the header bell drops from 2 unread to 1 `yes`; her reply makes one `POST` (201) and appears with no error `yes`. Both messages are rows in the database.
- **Every screen size (2026-10-14):** a fresh candidate signs in at 390 × 844 — on the dashboard the menu button and bell show and the desktop navigation and account menu are hidden `yes`; the menu opens with Messages and *Sign out* visible `yes`; choosing Messages lands there and closes the menu `yes`. At 768 × 1024 the menu holds the navigation and *Profile and settings* opens the profile and closes it `yes`. At 1280 × 800 the full navigation is in one row with no menu button `yes`; signing in `yes`; the account menu is named "Account: Riya Responsive" and holds *Profile and settings* `yes`, which opens the profile and closes the menu `yes`; *Sign out* there makes one `POST /auth/sign-out` (200) and lands on sign-in `yes`. Two `no` verdicts were my predicates — Reticle's `element` predicate is satisfied by a hidden element unless it is given `state: "visible"`, and I guessed 204 for sign-out, which answers 200 — rerun as above. One `unknown`: Escape closing the account menu (Reticle cannot prove an absence alone); the `navigation` browser test asserts it, with focus returning to the button. Reticle reported a layout shift of 0.12 on the phone sign-in; a clean browser measured 0 over the three seconds after sign-in at the same size, so it was not reproduced. The page runs Reticle SDK 3.2.0 against a 3.7.0 server (it warns of version skew); upgrading is a dev-dependency change left to the owner.
- The Playwright suite (including `core-loop.spec.ts`, three people driving the whole loop through the UI) remains the CI-level UI verification.
- No load, soak, backup/restore or deployment testing — there is no deployment target.
- Email delivery and payments are not integrated, so they are not verified (in-app notifications are; email notifications are not).

## H. Remaining risks and decisions for the owner

**Decisions (not taken autonomously):**

1. **Architecture of record** — this repository (Fastify monolith, own auth) vs the Next.js/Supabase blueprint vs the Spring Boot plan.
2. **Ratify ADR-015 / migration 00043** — schema change: replaces `UNIQUE(job_id, candidate_id)` with a partial index (re-apply after withdrawal allowed), drops the plaintext `employment_references.token` after hashing it, re-points work-history/reference FKs to `users(id)`.
3. **Pricing and billing** — paid plans are not purchasable. Choose a processor and plan entitlements, or keep the product free for launch.
4. **Email provider** — required for the verification loop outside development.
5. **Legal** — privacy policy and terms are unreviewed drafts; the previous contact address (`privacy@talentsphere.dev`) may be at a domain the company does not own.
6. **Account deletion semantics** — the UI erases immediately; SSOT describes a 30-day grace period (the request/cancel API exists but is not durable). Choose one.
7. **Scoring rule** — listing two or more skills (typed by the candidate) adds 5 points to a work-history _verification_ score (`calculateVerificationScoreAndBadge`). A verification score that rises without verification may undercut the product's promise.
8. **Session token in an httpOnly cookie (external audit TS-007)** — takes the token out of reach of injected script, but needs CSRF protection, credentialed CORS and a change to the bearer contract that every client and test uses. Recommended before a public beta (roadmap 8).
9. **`JobQueueEngine`** (`apps/worker/src/queue.ts`) is unit-tested but instantiated nowhere. Keep it as a reserved design, or delete it with its test.

**Risks:**

| Risk | Likelihood | Impact | Mitigation in place |
| --- | --- | --- | --- |
| ~220 routes (learning, gamification, interviews, saved searches, connections, billing records, …) lose state on restart | Certain | High | Labelled `ephemeral`; core loop durable |
| A second API replica is started against the same database (ADR-015 single writer) | Medium | High | Documented in OPERATIONS and ADR; database guards stop lost updates on guarded records, not stale reads |
| Verification loop unusable outside development (no email provider) | Certain | High | Worker fails such jobs permanently and visibly |
| Interview "code execution" is simulated | Certain | Medium | API only — no screen in the web app exposes interviews |
| Session tokens in localStorage (readable by injected script) | Medium | Medium | 24 h expiry; sign-out ends the session server-side; sign out of other devices; a password change ends every other session; suspension/erasure take effect per request |
| Migration 00043's case-insensitive email index fails on a database with case-duplicate emails | Low | Medium | Noted in ADR-015; no populated database exists |
| `server.ts` size slows change and review | Certain | Medium | Roadmap P2 |

## J. Cleanup audit (2026-10-14)

**Method.** `knip` 5 over every workspace (tests and scripts as entries) for unused files, exports and dependencies; `jscpd` 4 for duplication (≥ 70 tokens); a route inventory of `server.ts` against what the web app calls; a link check of every in-app link against the router; `tsc` over the test suites; `git log -S` for when a symbol lost its last use. Nothing was deleted on a text search alone: each removal also needed a closed import graph (static ESM imports only, no `import()` or namespace access in the web app; private workspace packages with known consumers), no mention in tests, scripts or docs, and the compiler accepting the removal.

| Measure | Before | After |
| --- | --- | --- |
| knip: unused value exports | 9 files | 5 files (all used inside their module) |
| knip: unlisted dependencies | 56 (`fastify` in tests) | 0 |
| knip: duplicate exports | 1 | 0 |
| Lines removed as unreachable (`81ea894a`) | — | 320 (web 254, contracts 64, logger 2) |
| Test-suite type errors (`tsc -p tests`) | 106 (unchecked) | 0, checked in `pnpm typecheck` and CI |
| Suites configuring a setting the API ignores | 32 | 0 |
| Duplication (jscpd, product code) | 2.72 % (839 of 30,882 lines, 16 clones) | unchanged — see below |
| Web bundle | 423.40 kB | 423.46 kB (the removed code was already tree-shaken) |

**Removed** (evidence in the commit messages): five heading components, `CardFooter` and six icons orphaned by the web rewrite (`ae99e31c`); App's duplicate default export; nine contract schemas referenced nowhere (four describing request bodies the API does not accept, one a session shape the API never returns, four duplicating hand-written query parsing); an unused module-level logger built on import; the worker's unreachable queue instance and the `notification.push` dispatch (finding 34); 32 tests' ignored `SESSION_SECRET`/`JWT_SECRET` settings (finding 36).

**Routes.** 274 API routes (51 durable, 3 stateless, 220 ephemeral). The web app calls 33 distinct paths and every one of them exists; the other ~207 are API-only, most with integration tests. **None removed** — "no frontend caller" is not evidence of disuse for an API. Web: 19 routes, 17 distinct link targets, no dead links. Two routes have no in-app link on purpose: `/reference/:id` (reached from the referee's email) and `/assessments` (a labelled preview, unlinked in `ae99e31c`) — whether to ship or delete the preview is the owner's call.

**Kept, with the reason:**
- `apps/web/src/reticle-dev.ts` and `@reticlehq/react` — knip calls them unused; Reticle's Vite plugin imports the file itself.
- `JobQueueEngine` — unit-tested, instantiated nowhere; documented as reserved (decision 9).
- Pagination schemas — an intended convention that no endpoint uses yet (ARCHITECTURE corrected: it said "partial adoption").
- Five exports used only inside their own module (`formatMoney`, `routeKey`, `STATELESS_ROUTES`, `emptySnapshot`, two script helpers) and about 290 exported types nobody imports (parameter and result types of exported functions, `z.infer` types of contract schemas) — harmless surface, no behaviour.
- 108 unused variables in test setup — not enforced by the new test type-check; harmless.
- Duplication: 2.72 % overall. The largest clones are repeated inline styles in the two legal pages (≈ 550 of the 839 lines) and the SVG wrappers in `Icons.tsx`. Both pages await legal review, which will rewrite their content; a shared legal-prose style should come with that rewrite rather than before it. `server.ts` (12k lines) has little copy-paste at this threshold; its problem is size, not duplication (roadmap 10).

## I. Final assessment

**Before:** the product could not keep a single user across a restart, its central trust feature could be forged by anyone (self-submitted references, unproven email "verification"), recruiters could close each other's jobs, and the web app showed a fabricated person and jobs that could not be applied to.

**Now:** the career loop the product exists for — sign up, prove a role, apply, review, move through the pipeline, vouch as a referee — works end to end in the browser on real, durable data; its verification can no longer be forged by the person being verified; and the defects found by adversarial review are fixed with regression tests (the race fixes mutation-checked).

**Readiness:** **not production-ready.** It is ready for a closed, developer-run demonstration of the core loop. A real-user beta is gated on the P0 items in E (email provider, ADR ratification, architecture decision, legal review); a public launch additionally on the P1 items. No production readiness is claimed beyond what section G measures.

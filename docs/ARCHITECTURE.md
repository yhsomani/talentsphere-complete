# TalentSphere — architecture as implemented

> **Status.** Living document: the system as the code builds it. Sections 2, 8, 23 and 24.1 were checked against the source at `a7bc7807` on 2026-12-24; the other sections on the dates that Git shows. Reading the source proves what the code does, not what a deployed system does.
>
> **What this file holds.** How the running system is put together, its boundaries, its limits and the rules it must keep. What the product should do is in [SSOT.md](SSOT.md). Known problems are in the [gap register](governance/GAP_REGISTER.md), decisions in [DECISIONS.md](engineering/DECISIONS.md), and [the index](INDEX.md) names the owner of every other subject.

## 1. Document purpose

Give maintainers the implemented topology, ownership, extension points and risks
without copying product requirements or dated audit results. Code wins a factual
conflict; changing intended behavior still follows SSOT and AGENTS authority.
Requirements below are explicitly distinguished from enforcement gaps.

## 2. Architecture at a glance

TalentSphere is one web app, one API process and one worker process around one PostgreSQL database.

```mermaid
flowchart LR
  Web["Web app (React, static files)"] -->|"/api/*"| Proxy["Caddy"]
  Proxy --> API["API (Fastify), one process per database"]
  API -->|"1. write in a transaction"| PG[("PostgreSQL")]
  API -->|"2. update after commit"| Mem["Read model in API memory"]
  PG -->|"load 48 tables at start"| Mem
  API -->|"3. enqueue job"| PG
  PG -->|"claim with a 60 s lease"| Worker["Worker"]
  Worker -->|"3 mail job kinds"| Brevo["Brevo, or the development outbox"]
  API <-->|"checkout, portal, signed webhook"| Stripe["Stripe (off by default)"]
  API --> Files["File storage (disk or S3) and ClamAV"]
```

**The one idea to understand first.** Most reads never touch the database. The API loads its data into memory when it starts and answers from there. A write goes to PostgreSQL first; memory changes only after the commit. Three rules follow:

- Only one API process may run per database. A PostgreSQL advisory lock enforces it (`pg_try_advisory_lock(718201, 1)`, `apps/api/src/storage/index.ts`).
- A row changed directly in SQL is not seen until the API restarts.
- Start-up time and memory grow with the data. No limit is applied to the load.

`buildApp` in `apps/api/src/server.ts` wires hooks and storage, keeps the routes that have not moved yet, and registers one route module per feature (`apps/api/src/*-routes.ts`, ADR-022). Domain modules hold pure business functions; the API owns orchestration, authorization, the read model, persistence and integrations. Section 8 follows one request through these parts.

The [API reference](engineering/API_CONTRACTS.md) owns the list of endpoints and who may call them. The [database reference](engineering/DATABASE.md) owns tables, stores and migrations.

## 3. System boundary

| Area | Implemented boundary | Limit |
| --- | --- | --- |
| Identity | Email/password, HMAC sessions in an httpOnly cookie, password change, emailed password reset and session revocation | No Supabase Auth, OAuth or refresh tokens |
| Persistence | PostgreSQL core plus dedicated stores; explicit memory mode | Many long-tail features are ephemeral |
| Skills | Skill-signal ledger: evidence writes emit signals in the same transaction; the profile is computed from live signals (`GET /api/v1/skills/profile/me`, TS-07) | Evidence is the only source. The match shown on a job (`GET /api/v1/jobs/:id/match`) reads this profile; the ranking in recommendations does not |
| Billing | Stripe Checkout/Portal/SDK callback, durable subscription/invoice/event records | Disabled by default; live acceptance unverified |
| Import | JSON Resume and CSV text parsed in the API; confirmed entries become unverified claims, with 7-day undo (ADR-033, migration 00065) | No PDF, DOCX, LinkedIn ZIP or GitHub import yet; raw file not kept |
| Goals | One private career goal per person; gaps and next steps computed on read from published postings (ADR-034, migration 00066) | Plan not editable; no course or challenge recommendations |
| Files | Private uploads behind an `ObjectStore` (local disk, or S3-compatible signed with SigV4), ClamAV scanning, 5-minute signed reads (ADR-020) | The Oracle and Coolify compose files run `clamd` and keep files on a volume or in S3 (ADR-039); the Résumés page uploads résumé files; profile-photo and import uploads have no screen |
| Email | Opt-in Brevo (provider-independent service) for work-email verification, reference requests and password reset | Provider acceptance is not mailbox delivery; no push/SMS |
| AI | Local heuristic and simpler assistant scaffold | No remote model execution; keys cannot be saved (ADR-056) |
| Search | In-process matching/ranking over available data | No PostgreSQL FTS runtime integration |
| Browser | React routes, API fetch helpers, PWA manifest/capability detection | Offline app shell only; no offline synchronization |
| Hosting | Oracle container/Compose/proxy/backup assets exist | Configuration is not proof of deployment or restore |
| Supabase | SQL history and hosted adapter assets | Custom API identity remains distinct; live applied state unverified here |

Not present in the code: an identity provider, a remote AI model, push or SMS, a search engine, and a metrics or tracing backend. Uploads are refused in a deployed environment that has no scanner. The Oracle and Coolify compose files run `clamd` and a `files_data` volume (ADR-039), which has not been proven on a deployed host; `compose.supabase.yaml` has neither, so uploads answer 503 there.

## 4. Components

| Location | Responsibility |
| --- | --- |
| `apps/api/src/index.ts` | Load environment, validate deployed configuration, build and listen |
| `apps/api/src/server.ts` | `buildApp`, hooks/errors, route orchestration, authorization, read models, `persist` |
| `apps/api/src/*-routes.ts` | One route module per feature, registered from `buildApp` (ADR-022); moved out of `server.ts` one PR at a time |
| `apps/api/src/parked.ts`, `durability.ts` | Which routes a parked feature owns; which routes keep their data |
| `apps/api/src/lifecycle.ts`, `session-cookie.ts` | Orderly shutdown; the session cookie and its CSRF check |
| `apps/api/src/file-storage/` | Object storage (disk or S3) and malware scanning |
| `apps/api/src/storage/` | Core and dedicated SQL/memory implementations |
| `apps/api/src/billing-stripe.ts`, `stripe-gateway.ts` | Billing orchestration and the only Stripe SDK boundary |
| `apps/worker/src/index.ts`, `loop.ts`, `claim.ts`, `email/` | Durable claims, event acknowledgements and transactional email (provider-independent service, Brevo adapter). `queue.ts` holds the unused `JobQueueEngine` (§18) |
| `apps/web/src/App.tsx`, `pages/`, `components/`, `lib/` | Routes, UI, session state and HTTP helpers |
| `packages/domain/src/` | State machines, scoring, policy and auth primitives; injected-query job store |
| `packages/contracts/src/index.ts` | Zod request schemas, validation helpers and error envelope |
| `packages/config/src/env.ts` | Server environment schema and deployment/Stripe refusal checks |
| `packages/observability/src/` | Pino logger/redaction and separate audit interface, used by the worker; the API keeps Fastify's logger but shares the one redact list `LOG_REDACT_PATHS` from `packages/domain` (GAP-044 closed) and writes audit rows through `storage.adminAudit` |
| `packages/ui/src/` | Design tokens; components remain in the web app |
| `packages/testing/src/` | Shared mock factories |
| `supabase/`, `scripts/`, `tests/` | SQL, operational tools and executable checks |

## 5. Responsibility owners

Reuse `hashPassword`/`verifyPassword` and `createSessionToken`/`verifySessionToken`
for authentication; `extractUser`/`resolveSession` for API identity. Resource
checks belong alongside domain predicates and the existing route authorization.
Application transitions use `ALLOWED_APPLICATION_TRANSITIONS`; evidence uses
`evidence.ts`; billing plans use `PLATFORM_PLANS`, with Stripe normalization and
reconciliation in their existing adapters/domain module. Request shapes belong
in contracts and errors in the global handler.

`persist` plus `PgCoreStore` owns core writes. Dedicated stores own their own
transactions. `runClaimCycle`, not `JobQueueEngine`, owns runtime job processing.
`SessionProvider` and `lib/session.ts` own browser session state; `apiJson` owns
common request/error behavior. Shared web components use the existing UI primitives.

## 6. Decision rationale

The monolith avoids premature independent services. Pure domain functions make
business logic testable without Fastify. HMAC sessions avoid an external identity
provider but require stable signing keys and explicit revocation. Zod plus one
error handler avoids divergent boundary validation/error formats. Local heuristic
AI avoids external inference cost, but is not equivalent to an LLM.

ADR-015 retained core Map reads to avoid rewriting every route while adding
transactional writes. The trade-off is boot-time hydration, single-writer scope
and stale reads after external SQL changes. ADR-017 ratified it on 2026-11-26. Historical in-memory-only storage, unconnected worker and SQL-only
migration descriptions are superseded, not current constraints.

## 7. Dependency direction

Browser → API → contracts/domain → storage/provider adapter. The worker uses the
injected-query job store and its own mail adapter; it cannot see API process Maps.
Domain business functions do not import Fastify, Zod or provider SDKs. The job
store's injected SQL function is an existing infrastructure seam, not a database
client owned by domain logic. Domain modules import declaring siblings, not their
own barrel. Contracts remain independent of domain.

Never put privileged credentials/database clients in the browser or make UI
checks authoritative. The browser calls the API and never writes to a table itself. Do not introduce parallel auth helpers, error envelopes,
queues, audit stores or component libraries. Some authorization remains inline;
[API_CONTRACTS](engineering/API_CONTRACTS.md#complete-static-endpoint-index) says who may call each route.

## 8. Execution flows

**Start-up** (`buildApp`, `apps/api/src/server.ts`): check the environment; create the stores; check the database; take the lock; register hooks and routes; load the core tables (`PgCoreStore.load`, 22 tables); add missing canonical skills; load the other stores (26 tables); reconcile skill signals; delete lapsed imports; listen.

**A request, in order of effect:**

1. If the lock was lost, answer 503.
2. If the route belongs to a parked feature that is off, answer 404 before authentication (`apps/api/src/parked.ts`).
3. Apply security headers, CORS and the rate limits.
4. In maintenance mode, refuse most writes with 503 and `Retry-After: 300`.
5. The handler identifies the caller (`extractUser`, `resolveSession`), parses the input with a schema from `packages/contracts`, checks ownership, and calls a rule in `packages/domain`.
6. The handler saves through `persist` (core records) or a dedicated store. A concurrent change answers 409.
7. After the commit, `dispatchJob` queues background work. A failed enqueue is logged and does not fail the request, so an event can be lost. The three emails a person waits for are not queued this way: their job commits with the record (`queueJob` in `storage/core-store.ts`, `create` in `storage/password-reset-store.ts`).
8. The response carries `x-request-id`, and `x-talentsphere-durability: ephemeral` when the data will not survive a restart.

The relative order of steps 3 and 4 follows hook registration and was not tested.

**Route durability** (`apps/api/src/durability.ts`; counts from API_CONTRACTS):

| Class | Meaning | Routes |
| --- | --- | --- |
| Durable (P) | State is in PostgreSQL | 184 |
| Stateless (S) | Keeps no state | 12 |
| Ephemeral (E) | State is in process memory and is lost on restart | 105 |

127 of the 301 routes are parked, so a deployed API answers 404 on them until a flag is set. Of the 105 ephemeral routes, 103 are parked. The two that are not are `GET /api/v1/ai/usage` and `POST /api/v1/settings/export`.

**The worker** (`apps/worker/src/loop.ts`, `claim.ts`) polls every second when idle, claims jobs with `FOR UPDATE SKIP LOCKED`, and runs each handler with a 30-second limit. A job gets 3 attempts, and an email more: how many, and how far apart, depends on how long its code or link lives (`EMAIL_RETRY_POLICY` in `apps/worker/src/email/retry.ts`). When the work is done but the database does not take the result, the worker records it again while the lease lasts instead of doing the work twice. A job whose remaining lease is too short is released and its attempt is given back. A job whose lease expired on its last attempt is marked `dead` when next seen. Of the 46 job kinds, 3 send email (`auth.password_reset_requested`, `work_history.email_verification_requested`, `reference.requested`); the other 43 only record that the event happened. Delivery is at least once, never exactly once.

**Inside the API process, every hour** (not in tests): `runDueErasures` carries out account erasures whose 14-day window ended; `runRetentionPurge` deletes what is past its time: the list is in [DATABASE](engineering/DATABASE.md#retention-and-what-remains-after-erasure).

**Shutdown** (`apps/api/src/lifecycle.ts`): on a stop signal the API finishes open requests for up to 8 seconds and exits 0. If the lock is lost it exits 1 so the supervisor restarts it. The worker has 35 seconds; Compose allows 40.

**When a part fails:**

| Failure | What happens |
| --- | --- |
| Database lost | `/ready` answers 503. If the lock connection is lost, every request answers 503 and the process exits for a restart |
| Worker stopped | Requests still succeed. Jobs wait in the queue. Admin diagnostics report the queue as degraded after 45 seconds without a heartbeat |
| Brevo unavailable | The job retries for about 6 minutes (work-email code), 15 minutes (password reset) or 9 hours (reference request), then becomes `dead`. After a timeout or a lost answer it gives up at the fifth attempt, because the email may have gone out |
| Database lost after an email was sent | The worker tries to record the success until the lease ends. After that the email is sent once more |
| Pwned Passwords slow or down | After 2 seconds the password is allowed, and a warning is logged |
| Stripe not configured | Stripe routes answer 503 |
| No malware scanner (deployed) | Uploads answer 503 |
| File storage fails during an erasure | The erasure fails, keeps the file row, and is retried by the hourly sweep |

**Where a transaction starts and ends**

1. Login parses credentials, checks password against the account read model,
   optionally upgrades the hash, and issues a token. Subsequent requests resolve
   current account roles/status and session revocation/cutoff.
2. Evidence creation validates skills, computes domain state and commits evidence
   plus skill links before updating Maps. Verification uses guarded transitions.
3. Job applications validate job/evidence/actor, apply domain rules and commit.
   A partial database unique index arbitrates duplicate active applications.
4. Work-history email verification stores a hashed, expiring challenge and queues
   delivery. Reference requests store a token hash; submission consumes the token
   and updates work-history trust. References expire after 30 days in API checks.
5. Checkout redirects to Stripe; signed provider events reconcile local billing.
   Redirect success alone grants nothing. Billing state and event recording share
   a transaction, but subsequent background dispatch does not.
6. API effects usually commit inline before `dispatchJob` queues the follow-up work;
   the job of an email a person waits for commits with them.
   Closing an application's draft, storing job alerts and moving an application after
   its interview scorecard also run after the commit: `runFollowUp` (`apps/api/src/follow-up.ts`) tries them twice, then logs the failure,
   and the request still answers that the change was saved.

Failures are not uniformly atomic across these steps. See database erasure limits,
worker lease risks and billing retry semantics in their owning references.

## 9. Rules that must hold

The invariants in section 25 are required design constraints, not a declaration
that every endpoint meets them. Server-side ownership, evidence provenance,
secret handling and assessment policy cannot be weakened to make a test pass.
Known violations stay visible in section 24 and the conflict register.

## 10. Extension points

| Change | Existing home |
| --- | --- |
| Domain rule/state machine | Owning `packages/domain/src/<context>.ts` and unit tests |
| API route | The feature's `apps/api/src/*-routes.ts` module (ADR-022), or existing injected billing module |
| Payload | Contracts schema and route parsing |
| Persistent record | Owning storage interface/implementation; additive migration if approved |
| Async effect | Dispatch-kind registry plus worker handler; do not acknowledge undelivered work |
| Notification | Domain notification type/preferences; transactional core notification op where applicable |
| Browser page/component | `pages`, `App.tsx`, existing navigation and `components/ui` |
| Session/data errors | `SessionProvider`, `lib/session.ts`, `apiFetch`/`apiJson` |
| Environment | `packages/config/src/env.ts` and documented example, subject to build-file restriction |
| Provider | Existing adapter boundary or an explicitly approved new integration |

## 11. Escalation

Follow [AGENTS.md](../AGENTS.md). Escalate schema-breaking design, security
architecture, provider/AI entitlement, pricing, major API versioning and
consequential decisions. Identify affected owners and propose a concrete bounded
change. Ordinary fixes within established boundaries do not require inventing a
new approval step. Protected build files remain read-only without explicit user
authorization; a generic build/test request does not override that rule.

## 12. Authentication and authorization

`RegisterInputSchema` accepts candidate or recruiter only. Tokens contain user ID,
email, roles, issuance/expiry and session ID; default lifetime is 24 hours. Current
account roles/status override signed role snapshots. Password changes and signing
out other devices advance the issuance cutoff; individual sign-out persists a
revoked session. Non-active accounts have restricted appeal/data-rights access;
an erased credential is denied. Memory-mode tests can accept signed identities
absent from the account store; durable mode refuses them.

The session token lives only in the httpOnly `ts_session` cookie the API sets; page
script cannot read it. The web app keeps a non-secret signed-in marker in localStorage
and sends `X-TalentSphere-CSRF: 1`, which the API requires with an allowed Origin for
cookie-signed writes ([ADR-019](engineering/DECISIONS.md#adr-019--browser-session-in-an-httponly-cookie-with-csrf-defence-password-reset-by-email-issue-49-plan-ts-10)).
API clients still send `Authorization: Bearer`. A forgotten password is reset from an
emailed single-use link that works for 30 minutes and ends every session (ADR-019,
migration 00058). There is no refresh-token
flow. Resource authorization is per handler, not global auth middleware.
Organization actions check the member's role through `memberMay` and
`packages/domain/src/org-roles.ts` (ADR-032, CF-45 fixed 2026-11-27). A browser
request (one carrying `Origin` or the CSRF header) never receives the token in a
response body; plain API clients still do (ADR-035, GAP-002 closed).
See [security](quality/SECURITY.md) and the route review.

## 13. Data architecture

[DATABASE.md](engineering/DATABASE.md) owns the store map, relationships,
concurrency, lifecycle and migrations. Core Map reads are authoritative only
within the single API writer. SQL table existence and durability headers cannot
establish whole-feature durability. Dedicated billing/settings/audit stores are
not part of every `persist` transaction.

## 14. API architecture

[API_CONTRACTS.md](engineering/API_CONTRACTS.md) owns every registered
method/path, request-schema association, errors and provider retry semantics.
There is no generated OpenAPI or universal pagination/idempotency layer. Hooks
provide Helmet, CORS, rate limiting, request IDs and a global error envelope;
handlers invoke authorization and domain validation.

[Parked features](product/PRD.md#parked-features) (decision TPD-04):
the routes listed in `apps/api/src/parked.ts` answer 404 `NOT_FOUND`, before
authentication, unless `isParkedFeatureEnabled` allows them. A stored feature
flag decides; with none stored they are off in staging and production and on in
development and tests. `GET /api/v1/feature-flags` reports their effective state.

## 15. Frontend architecture

`apps/web` is one React 19 single-page app built by Vite. `main.tsx` mounts it and `App.tsx` holds every route inside one `Layout`. Routes, screen states and design are in [UI_UX_DESIGN_SYSTEM.md](experience/UI_UX_DESIGN_SYSTEM.md).

**Folders in `src`.** `pages/` has one component for each route. `components/ui/` has the shared controls, `components/` the layout, navigation and parts used by several pages. `hooks/` has the shared hooks, which [UI_UX_DESIGN_SYSTEM](experience/UI_UX_DESIGN_SYSTEM.md) describes. `lib/` has the API client, the session, formatting and copies of domain rules. `styles/` has plain CSS; `tokens.css` repeats `packages/ui/src/tokens.ts`, and `tests/unit/design-token-colors.test.ts` fails when a token differs.

**State.** `SessionContext` is the only shared state: status (`anonymous`, `loading`, `ready`, `error`), user, profile, memberships, `isRecruiter` and `isRestricted`, from `GET /api/v1/auth/session`. Each page loads its own data. There is no query cache, TanStack Query or Redux. Job filters and the chosen company are kept in the address.

**Session.** The session is an httpOnly cookie (ADR-019). The browser keeps only a marker without a secret (`talentsphere_user` in localStorage), which `RequireAuth` reads to choose between the page and `/login?return=`. The API decides on every request. The session is read again when the marker changes in another tab and when the connection returns.

**API calls.** `apiFetch` sends the cookie and the `X-TalentSphere-CSRF` header. On a 401, if the browser held the marker, it stores the reason, clears the marker and goes to sign-in. A 403 is left to the page. `apiJson` adds a 20-second limit unless the caller passes its own signal, reads errors into `ApiError`, words a 429 from `Retry-After`, keeps the message of a 503, and replaces the details of other 5xx answers with a general message and the request reference (GAP-063). Sign-in, sign-up, sign-out and the reference page call `fetch` directly. `createStableKeyer` reuses one idempotency key when a request is sent again: a message, a team's first message, a checkout, a new role or a reference request.

**Refresh.** An open conversation asks for new messages every 15 seconds while visible, and on focus. The conversation list refreshes on focus, and the unread count on navigation, on focus and after a change. Other pages load once.

**Copied rules.** `APPLICATION_TRANSITIONS` and `JOB_TRANSITIONS` in `lib/types.ts` repeat domain rules so that pages offer valid actions; `tests/unit/web-domain-mirrors.test.ts` compares them. The file rule in `ResumeFiles.tsx` and the sign-up rule in `SignUpPage.tsx` are also copies, and no test compares those.

**Offline.** Production builds register `public/sw.js` (GAP-065). Pages come from the network first, with the saved shell as fallback; `/assets/` files are cached, and `refreshShell` deletes those that the shell no longer names. `/api` is never cached and nothing is queued. `tests/e2e/offline-shell.spec.ts` reloads offline into the shell.

**Bundle.** All pages are in one script and one stylesheet, by the owner's choice of 2026-12-14 (GAP-278). `refreshShell` depends on that. No size limit is ratified; a build on 2026-12-24 measured 529 KB of script (156 KB gzipped) and 45 KB of styles (10 KB gzipped). `tests/e2e/performance.spec.ts` guards only against gross slowness and layout shift.

**Failures.** `RouteErrorBoundary` catches a page that fails to render, `LoadError` shows a failed load with "Try again", `SessionErrorNotice` covers a failed session check, and `DurabilityNotice` reports answers that the API marked as not stored (GAP-060).

**The web app imports no contract types.** `apps/web/src` imports nothing from `packages/contracts` or `packages/domain`; response types are written again in `apps/web/src/lib/types.ts`. The compiler therefore does not catch a contract change that breaks the browser. Check web callers by hand and rely on the browser tests.

## 16. Backend startup

`index.ts` loads environment and checks `productionConfigProblems`. `buildApp`
validates configuration, creates storage, checks health, acquires the writer lease
and loads the core tables and then the other stores before returning (section 8). `STORAGE=memory` is explicit for
non-durable development/tests; deployed API entry checks refuse it. The worker
reads its environment separately and checks its delivery prerequisites; it does
not run the entire API environment validator.

A database connection that dies during a request fails that request only
(`watchedClient` in `storage/watched-client.ts`). If it dies while a commit or a
single write waits for its answer, the row may be stored without the read model
knowing. The API then answers 503 and stops for a restart, as when it loses the
writer lease. Job rows are exempt: they are not in the read model.

## 17. Integrations

Stripe SDK calls live in `stripe-gateway.ts`; normalized snapshots keep provider
objects out of business rules. Email goes through `apps/worker/src/email`: logical
template ids and variable validation (`templates.ts`), a vendor-free contract
(`types.ts`), one provider registry (`service.ts`), the only Brevo code
(`brevo.ts`, native fetch, 20-second timeout) and the worker's single env reader
(`config.ts`). To add a provider: write an adapter that passes
`tests/unit/email/provider-contract.ts`, add it to `buildProvider` and
`SUPPORTED_EMAIL_PROVIDERS`, set `EMAIL_PROVIDER`. Call sites do not change. Development mail goes to the
labelled log outbox. Neither live delivery nor live billing was exercised here.
Supabase Auth/Storage/Realtime/Queues, Mux, OAuth, LinkedIn and external LLM adapters
remain unimplemented targets. Hosted PostgreSQL assets do not implement those
other Supabase products.

## 18. Asynchronous behavior

`runClaimCycle` claims at most `min(batchSize, floor(leaseMs / handlerTimeoutMs) - 1)`
jobs (default `batchSize` 10, so 1 job with the default 60-second lease and
30-second timeout) under the lease, then runs handlers
sequentially with a 30-second Promise.race timeout. Default maximum attempts is 3, and a handler may ask for more (emails do);
backoff is exponential with jitter and a cap. Unknown handlers dead-letter;
permanent errors fail; transient failures retry or become dead. Cancellation is
cooperative at acknowledgement and does not undo effects.

A cycle claims only as many jobs as can run back to back inside one lease, and
a job that could not finish before its lease ends is not started (it is
redelivered). Completion and failure are fenced by the attempts counter, which
each claim increments: a worker whose job was re-claimed cannot complete or
fail it (`tests/pg/job-claim-fencing.test.ts`, `tests/unit/worker-claim.test.ts`).
A timeout still does not abort the underlying promise, so a handler that ignores
its own time bound can keep running after its job is redelivered, and its side
effects are not rolled back. Do not claim exactly-once delivery. 43 of the 46 job
kinds only record the event; no digest/rollup scheduler or heavy queue exists.
`JobQueueEngine` remains a separate unit-tested, unused memory engine. In memory
mode the standalone worker idles because it cannot access the API's Maps.

## 19. Error handling

DomainError and ZodError go through the central HTTP mapper; plugin status codes
are preserved. Unexpected deployed errors are masked. Rejected 4xx requests log
at info, 5xx faults at error. Provider adapters translate failures without exposing
secrets. There is no general client retry framework or distributed transaction.
See the API reference for exact codes and status distinctions.

## 20. Security boundaries and limits

Implemented controls include PBKDF2-SHA512 (default 210,000 iterations), HMAC
sessions/revocation, deployed configuration refusals, request validation,
role/resource checks, rate limiting, CORS/Helmet, hashed trust credentials and
log redaction. Hashes do not prove credential delivery or employer identity.
The API connection's privilege can bypass RLS; policies must be tested separately.
In the Oracle and Coolify compose files the API and worker connect as
`talentsphere_app`, which keeps `BYPASSRLS` (GAP-003, accepted by the owner). Helmet sends CSP on API responses; Caddy sends
the web page its own CSP, HSTS and Permissions-Policy (GAP-001 closed).
Cohort suppression does not by itself establish differential privacy.

Assessment submission does not execute code; it returns `submitted` with score 0
and stores unverified evidence with `executed:false`. Interview
execution is also simulated and refused in staging/production. Course completion
evidence starts `unverified` (C-20, commit `bbeb331`); per ADR-023 only a graded
assessment may raise it. AI chat enforces a free quota, but the separate assistant query
scaffold skips it (an open gap; only the shared `ai` request budget covers it). The career
assistant reads the person's skills only with their saved AI-data consent (GAP-251); the
scaffold reads no profile data.

## 21. Observability and operations

Pino logs (Fastify's logger in the API, `packages/observability` in the worker) and
request IDs exist, as do SQL admin audit and admin health diagnostics. Password
change, reset and sign-out-others are audited in `admin_audit_logs` in the same
transaction as the change (ADR-037); sign-in attempts are in
`sign_in_events` for 90 days (ADR-056).
`/ready` checks the database, and Caddy routes `/health` and `/ready` to the API
(GAP-100 closed).
Liveness alone does not prove database reachability or job completion. Worker
heartbeat writes occur between claim cycles when ten seconds have elapsed;
long batches can delay them. The API reports a heartbeat older than 45 seconds as
unhealthy; the container's own check allows two minutes
(`apps/worker/src/health.ts`), so a long batch does not mark the container unhealthy. Maintenance mode (CF-42) is stored as the `SYSTEM_MAINTENANCE` feature flag and
refuses writes with 503 and `Retry-After: 300` while reads, admin routes, sign-in,
sign-out, the signed Stripe webhook and stateless POSTs keep working
(`apps/api/src/server.ts` `onRequest` hook; `tests/integration/maintenance-mode.test.ts`).
No deployed metrics/tracing/alert backend was established. See
[OPERATIONS.md](quality/OPERATIONS.md) for configuration and recovery.

## 22. Testing architecture

[TESTING.md](quality/TESTING.md) owns commands, prerequisites and dated evidence.
Unit tests often import source while the API imports built workspace packages;
stale `dist` can produce misleading failures or passes. Shared test signing keys
keep those copies compatible but do not prove matching source. PostgreSQL tests
exercise durability/RLS; Playwright uses built API/web artifacts. Source-only
checks cannot replace either. User-visible changes need authorized browser evidence;
Reticle is one optional tool for it (AGENTS.md "Browser verification").

## 23. Deployment and runtime

The root build builds packages before apps; API/worker dev commands run compiled
`dist/index.js` rather than watchers. CI uses Node 24; the package manager is pinned
in the root manifest. Oracle assets exist under `deploy/oracle`, including Docker,
Compose/proxy and recovery instructions. CI configuration is verification evidence
only when its runs are inspected; no deployment or restore was observed here.
Local migrations use the custom runner; hosted Supabase uses a separate gated
manual adapter. Do not substitute `supabase db push` for the repository workflow:
several migrations depend on objects only the runner creates (GAP-020).

```mermaid
flowchart TB
  subgraph Host["Oracle VM (deploy/oracle/compose.yaml)"]
    Web["web: Caddy, TLS, static build"]
    ApiC["api: node dist (target api)"]
    WorkerC["worker: node dist (target worker)"]
    Db[("db: postgres:16")]
    Clam["clamav: virus scanner"]
    FilesV[("files_data volume")]
  end
  Internet((Internet)) -->|443| Web
  Web -->|"/api/*"| ApiC
  ApiC --> Db
  ApiC -->|"scan each upload"| Clam
  ApiC -->|"FILE_STORAGE=local"| FilesV
  WorkerC --> Db
  ApiC -.->|egress| Ext["Stripe, object storage, Pwned Passwords"]
  WorkerC -.->|egress| Mail["Brevo"]
  Ops["Operator: backup.sh, RECOVERY.md (manual)"] -.-> Db
```

`compose.supabase.yaml` replaces `db` with a hosted Supabase connection, and
`deploy/coolify/` holds a Coolify variant of the same services. Since
ADR-039 the Oracle and Coolify files also run a `clamav` service and keep uploads on a
`files_data` volume (or S3). `backup.sh` archives that volume with the database when
`FILE_STORAGE=local` (GAP-209); no backup or restore has run on the host yet (GAP-101).
In `deploy/oracle/compose.yaml` every service has a health check, and only `clamav` has a memory
limit (GAP-102). The worker's check is `apps/worker/src/health.ts`, which reads its heartbeat. Compose shows an unhealthy container; it does not restart it.

## 24. Risks and unresolved decisions

- R-2: inline/duplicated authorization. Organization roles now come from one policy (`packages/domain/src/org-roles.ts`, ADR-032); other checks are still per handler.
- R-3: keep UI tokens and web primitives as distinct existing owners; no second UI kit.
- R-4: AI chat quota now follows the stored subscription's entitlements
  (`aiQuotaForEntitlements`, `apps/api/src/ai-routes.ts`; re-read 2026-12-21), but
  consent/quotas still differ between assistant paths: `POST /api/v1/ai/assistant/query`
  applies no quota. Entitlement changes require an owner decision.
- R-6: SQL admin audit and observability's audit interface differ; cross-system
  event coverage is not established. `admin_audit_logs` rows go after two years (ADR-056).
- Long-tail persistence, worker leases/timeouts, erasure recovery, certificate
  assessment/revocation and billing concurrency remain material release risks.
- U-1/U-2: deployment assets and local proxies exist; deployed topology, gateway,
  restore and runtime acceptance remain unverified.
- U-3: tenant/membership permissions: reconciled for organization roles by ADR-032; CF-16 (account-level `recruiter` role for job creation) remains.

Code-versus-document conflicts that are still open are in [gap register §4](governance/GAP_REGISTER.md#code-against-documents-cf-nn). Dated reports are history, not a release verdict.

### 24.1 Limits today, and what would change them

This is the only list of scaling limits; other documents link here.

No numeric threshold is approved. "Signal" says what to measure, not a target. R-70 (write a size trigger for the read model) is open.

| Limit today | Where | Effect | Signal to watch | Change when it is reached |
| --- | --- | --- | --- | --- |
| One API process per database | Advisory lock in `storage/index.ts` | No second replica; a deploy or restart is an outage | Need for no-downtime deploys, or API CPU saturation | Move core reads to SQL first, then add a replica (ADR-015, ADR-049) |
| Read model holds 48 whole tables, including parked interview and salary data | `PgCoreStore.load`, `buildApp` | Start-up time and memory grow with data | Row counts of `messages`, `notifications`, `job_applications`; API memory; time from start to listen | Move the largest reads to SQL, messages and notifications first |
| Rate-limit, sign-in-failure and email-code counters are in memory | `server.ts`, `work-history-routes.ts` | Reset on restart; cannot be shared by replicas | A second replica, or abuse that spans restarts | Shared counter store (needs a decision) |
| Default 1 job per claim cycle, run in sequence | `runClaimCycle` | One slow handler delays the rest | Age of the oldest queued job | Start another worker (claims are safe across workers), then consider separate queues |
| Events are queued after the commit, except the three emails a person waits for | `dispatchJob`, `runFollowUp` | A crash or a failed enqueue after commit loses the event or the follow-up step. No event queued this way has a consumer today | `background job dispatch failed` or `its follow-up failed` in the API log | Before an event gets a consumer that a user depends on, queue it with the `queueJob` core operation |
| Database pool uses the driver default size. One statement may take 30 seconds (`limitStatementTime`, API and worker) | `storage/index.ts`, `packages/domain/src/background-jobs.ts` | Ten slow queries can hold every connection for up to that time | Pool wait time, long queries | Set an explicit size (R2 change) |
| Hourly sweep runs inside the API | `server.ts`, `runDueErasures` | No API, no erasures | Requests still open a day after their window | Move to the worker once reads are in SQL |
| `server.ts` is about 4,570 lines with 26 of the 304 route registrations | `apps/api/src/server.ts` | Slower review; merge conflicts | None needed; ADR-022 already directs the split | Continue one route module per pull request |
| No metrics or tracing backend | GAP-091 | The signals above must be read by hand from SQL, logs and the host | Before the first production users | OPERATIONS §2 owns the choice |

## 25. ARCHITECTURAL INVARIANTS

These are constraints to preserve and complete; they do not assert that the gaps
above are fixed. Invariant 007 has a known assistant-scaffold exception. Invariant
015 describes stored credentials, not the transient queued delivery payload.

- **INVARIANT-001:** Authorization is enforced server-side on every protected route; client checks are advisory only.
- **INVARIANT-002:** Every business rule/state machine has exactly one definition in `@talentsphere/domain`; routes and UI call it, never restate it.
- **INVARIANT-003:** `packages/domain` never imports frameworks, providers, or performs I/O; `core.ts` never imports anything; no domain module imports its own barrel.
- **INVARIANT-004:** All API failures are expressed as `DomainError`/`ZodError` and rendered solely through the global handler's `ErrorEnvelope` with a `request_id`.
- **INVARIANT-005:** Only `apps/api` (its `storage/` layer) and `apps/worker` may hold a database client; neither `apps/web`, `packages/domain` logic, nor `packages/contracts` ever may. (The domain package's job store takes an injected query function — it holds no client.)
- **INVARIANT-006:** Session tokens are signed with `TOKEN_SECRET` or a random per-process key — never a committed/hardcoded secret.
- **INVARIANT-007:** Free-tier AI usage always passes `assertWithinAIQuota`; paid inference for free users requires the explicit env policy flag plus human approval.
- **INVARIANT-008:** During `AI_PROHIBITED` assessment sessions, every AI entry point is rejected server-side (`ASSESSMENT_AI_PROHIBITED`).
- **INVARIANT-009:** Migration filenames form a contiguous sequence from `00001`; nothing in the repo claims SQL execution that didn't happen (honesty tests are part of the contract).
- **INVARIANT-010:** Application records move only along `ALLOWED_APPLICATION_TRANSITIONS`; terminal states are immutable.
- **INVARIANT-011:** New infrastructure technology (DB driver, broker, provider SDK, auth provider) enters the system only through a recorded human decision (ADR added to §26).
- **INVARIANT-012:** The durable worker claim loop is the current execution path; the in-process `JobQueueEngine` is reserved and not instantiated at runtime. Do not introduce a second scheduler/queue without an architecture decision.
- **INVARIANT-013:** A core-loop entity changes only through `persist()`; an update passes the read-model value it was derived from as `base`. The read model is never mutated before the database commits. The write-through stores (résumés, skill freshness, portfolio) take one write at a time per record through `RecordWriteGuard` (`apps/api/src/storage/write-guard.ts`): an overlapping write is refused with the same 409 (GAP-212).
- **INVARIANT-014:** Every route that loads a record by id authorizes the caller against that record (owner, organization, participant, admin); "authenticated" is never sufficient on its own.
- **INVARIANT-015:** A verification credential (email code, referee token) is never returned to the person it verifies and is stored only as a hash.

## 26. Decision register

The early decisions, ARCHITECTURE ADR-001 to ADR-011 and SSOT ADR-001 to ADR-013, are listed side by side with their current status in [DECISIONS.md](engineering/DECISIONS.md#early-decisions-adr-001-to-adr-013). Both series are closed. The register below covers the decisions from ADR-015 on, whose full text is in the same file.

| ID | Decision / status | Reason and trade-off / revisit |
| --- | --- | --- |
| ADR-015 | [Core persistence/read model](engineering/DECISIONS.md#adr-015--persist-the-core-career-loop-keep-the-apis-maps-as-a-read-model), ratified 2026-11-26 (ADR-017) | One writer and boot hydration; move reads to SQL before scaling |
| ADR-016 | [Browser UI quality gates](engineering/DECISIONS.md#adr-016--measure-ui-quality-in-a-real-browser-and-test-it-adversarially). **Proposed**: its own status line says Proposed and no owner acceptance is recorded (see the [ADR review](engineering/DECISIONS.md#adr-review-2026-11-30)) | Browser evidence, with its documented coverage limits; the suites it describes do run in CI |
| ADR-017 to ADR-029 | [Owner-delegated decisions, 2026-11-26](engineering/DECISIONS.md#owner-delegated-decisions-2026-11-26): email (Brevo), cookie session and password reset, object storage and scanning, code runner, `server.ts` split, course evidence, erasure clocks, staging and backups, beta durability scope, free-only launch, `min_cohort_k` = 10, AI quality rules | Each record lists what is built, what follows as code, and the steps only the owner can run |
| ADR-030 to ADR-034 | [Free-tier services](engineering/DECISIONS.md#adr-030--free-tier-services-for-the-pilot-free-for-developers-list), [free security and launch checks](engineering/DECISIONS.md#adr-031--free-security-and-launch-checks-from-the-free-for-developers-review), [organization roles](engineering/DECISIONS.md#adr-032--organization-roles-decide-what-a-member-may-do-cf-14-cf-45-plan-ts-04), [profile import v1](engineering/DECISIONS.md#adr-033--profile-import-v1-text-files-parsed-in-the-api-entries-as-unverified-claims-plan-ts-08), [career goal v1](engineering/DECISIONS.md#adr-034--career-goal-v1-a-target-role-whose-skills-come-from-live-postings-plan-ts-13) | Each record lists what is built and what remains |
| ADR-035 to ADR-048 | [Decisions recorded from 2026-12-01](engineering/DECISIONS.md#adr-035--browsers-never-receive-the-session-token-in-a-response-body-amends-adr-019-gap-002) (full text and rationale there): ADR-035: browsers never receive the session token in a response body; ADR-036: the candidate answers an offer; accepting records the hire; ADR-037: account-security changes share the durable admin audit table; ADR-038: pipeline moves audited durably; résumés use the existing tables; ADR-039: deployed uploads: clamd and a files volume in compose; ADR-040: screens load only stored data; skills and the skill graph made durable; ADR-041: recruiter-only data needs a hiring membership; organizations created by admins; ADR-042: park every remaining in-memory module outside the beta loop; ADR-043: the data export answers for every durable store that erasure clears; ADR-044: an hourly privacy sweep carries out erasure requests and purges expired records; ADR-045: foreign object ids answer 404; pool requests name their organization; ADR-046: dependency scanning informational until the baseline is clean (it is now, so the CI job fails on a high or critical advisory, ADR-047); Fastify and pnpm bumped; ADR-047: Zod 4, update schemas that apply no defaults, remaining dependency bumps; ADR-048: packages that use Node APIs declare `types: ["node"]` | Added after the [ADR review](engineering/DECISIONS.md#adr-review-2026-11-30), which was written at `466ba74` and does not cover them. Re-checked 2026-12-21 at `dd1a8cb`: every test file named in the Verification lines of ADR-035 to ADR-045 and ADR-047 exists and passed in that commit's full local run ([TESTING.md](quality/TESTING.md)); ADR-046 and ADR-048 name no test. Passing named tests is evidence for those behaviours, not a line-by-line re-verification of each record |
| ADR-049 | [Modular monolith with layered and hexagonal boundaries, durable async processing and selective CQRS](engineering/DECISIONS.md#adr-049--keep-a-modular-monolith-apply-layered-and-hexagonal-boundaries-durable-event-processing-and-selective-cqrs) | Accepted architecture direction; no topology or runtime change. Microservices and universal CQRS remain deferred |
| ADR-050 | [Replace the web frontend with a new design built from the product requirements](engineering/DECISIONS.md#adr-050--replace-the-web-frontend-with-a-new-design-built-from-the-product-requirements), 2026-12-22 | Interface only: routes, guards, API calls and contracts unchanged. Dark mode stays open (GAP-066) |
| ADR-051 | [First release scope and two application rules](engineering/DECISIONS.md#adr-051--first-release-scope-and-two-application-rules), 2026-12-22 | Product scope: GA is J-02 with 21 features; no profile gate and no re-application wait. No architecture change |
| ADR-052 | [Restyle the web app from the owner's reference design](engineering/DECISIONS.md#adr-052--restyle-the-web-app-from-the-owners-reference-design), 2026-12-22 | Interface only: tokens, typeface, navigation bar, cards and the layout of the main screens. Routes, guards, API and contracts unchanged |
| ADR-053 | [One sheet for each page, and nothing that only decorates](engineering/DECISIONS.md#adr-053--one-sheet-for-each-page-and-nothing-that-only-decorates), 2026-12-23 | Interface only: how sections, facts, figures and titles are drawn. Routes, guards, API and contracts unchanged |
| ADR-054 | [Owner decisions before launch: age, kept records, database and alerts](engineering/DECISIONS.md#adr-054--owner-decisions-before-launch-age-kept-records-database-and-alerts), 2026-12-24 | Sign-up asks for a date of birth and does not keep it; the hourly sweep clears report text; erasure keeps invoices; no migration |
| ADR-055 | [Identity keys, companies with jobs, and direct database access](engineering/DECISIONS.md#adr-055--identity-keys-companies-with-jobs-and-direct-database-access), 2026-12-24 | Migration 00069: accounts that something points at, and companies with jobs, cannot be deleted; the client access rules that compared the wrong ids are gone |
| ADR-056 | [Sign-in history, how long records are kept, and what an erasure removes](engineering/DECISIONS.md#adr-056--sign-in-history-how-long-records-are-kept-and-what-an-erasure-removes), 2026-12-24 | Migrations 00070 and 00071; the hourly sweep applies time limits to audit entries, finished imports, case texts and the sign-in history; stored AI keys are gone |

### 26.1 Architecture composition and evolution guardrails

ADR-049 is the current owner-approved direction for how the existing styles fit together. It does not claim that every boundary is fully enforced today.

- **System topology:** modular monolith, one React/Vite client, Fastify API, PostgreSQL and the existing worker.
- **Default code organization:** layered boundaries; application orchestration calls domain rules and infrastructure adapters.
- **Domain isolation:** hexagonal ports/adapters where they protect business logic or create a real test/substitution seam. Avoid speculative abstractions.
- **Asynchronous work:** the existing PostgreSQL-backed worker is the durable execution mechanism. Do not infer that every state change is an event or that every event has an outbox guarantee.
- **Read/write separation:** CQRS is optional and workload-driven. It does not imply separate databases or eventual consistency by default.
- **Not selected:** microservices, peer-to-peer, a platform-wide serverless rewrite, a new broker, Kubernetes/service mesh and universal CQRS.
- **Priority:** fix durability, transaction, authorization, worker recovery and erasure correctness before scaling topology. Move core Map-backed reads to SQL before adding an API replica, per ADR-015/017.

The current topology and gaps remain described in §§2–24. ADR-049 is a direction record, not implementation evidence.

## 27. Agent quick reference

Read AGENTS, SSOT, relevant requirements/contracts/security/testing rules, then
locate the existing owner before changing code. Check the
[gap register](governance/GAP_REGISTER.md) for a known problem in the area before
fixing or rediscovering it. Trace callers, validation,
side effects and tests. Preserve the architecture and build-file restriction;
report contradictions instead of silently changing policy. Do not copy demo
fallbacks, introduce parallel systems, or call documentation implemented.

## 28. Evidence and confidence

This document references source files and stable function names rather than
historic line numbers. Source presence is **implemented**, incomplete contract
coverage is **partial**, explicit future scope is **planned**, absence from the
inspected sources is **not implemented**, and missing proof is **unverified**.
Runtime or production claims need separately recorded execution evidence.

# Gap register, roadmap and phase-2 handoff

> **Status.** Living document, created 2026-11-30 by the documentation-first audit ([report](../reports/DOCS_AUDIT_2026-11-30.md)). Measured against `main` at `466ba74` (merge of PR #154). Every gap below was found by reading code and SQL, and the ones marked VERIFIED were re-checked by hand by the audit lead; the rest are PARTIALLY VERIFIED (evidence read by one workstream, file and line cited) unless they say UNVERIFIED. Nothing in the application was changed.
>
> **What this file holds.** Problems the code and docs have today (`GAP-` IDs), the ordered roadmap that closes them (`R-` items grouped into the ten roadmap areas), and the handoff for the implementation phase. **What it does not hold:** work state (that is the [implementation tracker](IMPLEMENTATION_TRACKER.md), which links back here), product intent ([SSOT](../SSOT.md), [transformation plan](../product/TRANSFORMATION_PLAN.md)) or decisions ([DECISIONS](../engineering/DECISIONS.md)). When a gap is closed, mark it `CLOSED` here with the PR, and move the tracker row to `IMPLEMENTED`. Where a roadmap item restates a tracker row (R-09 is T-002, R-20 is T-010, R-25 is T-031, R-44 is T-009, R-71 is T-004), the tracker row owns its status and this file only adds the acceptance criteria. Product items (R-30 to R-34) are listed because they close gaps; their order belongs to the transformation plan's slices.
>
> **Labels.** VERIFIED, PARTIALLY VERIFIED, PROPOSED, PLANNED, ASSUMPTION, UNVERIFIED, BLOCKED, as defined in the audit report. Severity: Critical, High, Medium, Low. `Owner` means the step needs Yash's approval under the standing rules (protected build or deploy files, payments, legal text, destructive migrations, production).

## 1. How to read a gap

Each gap gives: evidence (repo-relative `file:line` at `466ba74`; `server.ts` is still being split, so when a line number no longer matches, search for the route or function named next to it), impact, severity, root cause, the recommended fix (PROPOSED), acceptance criteria and how to verify it. The `Found by` column names the audit workstream finding it consolidates (`API-GAP-nn`, `DB-GAP-nn`, `SEC-GAP-nn`, `OPS-GAP-nn`, `UX-GAP-nn`, `TEST-GAP-nn`, `DOC-GAP-nn`); the full workstream notes are summarised in the [audit report](../reports/DOCS_AUDIT_2026-11-30.md#5-workstream-findings).

Documentation-only gaps that this audit already fixed are listed in §4 as CLOSED, so a later reader can see they were found.

## 2. Open gaps

### 2.1 Correctness and security

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-001 | The web page itself has no Content-Security-Policy, HSTS or Permissions-Policy. Helmet adds CSP only to API JSON responses; Caddy serves `index.html` with three basic headers. | `apps/api/src/server.ts:499-501`; `deploy/oracle/Caddyfile` `header` block; no CSP meta in `apps/web/index.html` | No browser-enforced XSS mitigation on the page that holds the session; first visit open to SSL stripping | High | CLOSED (see §2.12) | SEC-GAP-01 |
| GAP-002 | Register, login, password change and sign-out-others still return the session `token` in the JSON body, although ADR-019 moved the browser session into an httpOnly cookie. | `apps/api/src/server.ts:1052` (login, verified), `:983`, `:1133`, `:1292` | An injected script can obtain a 24-hour bearer token, which removes most of ADR-019's benefit | Medium | CLOSED (PR #156, see §2.11) | SEC-GAP-02 |
| GAP-003 | The API and worker connect as the PostgreSQL superuser in the Oracle compose file; no table forces RLS, so the policies in the migrations give no defence on the real access path. | `deploy/oracle/compose.yaml:7-9,31,57`; no `FORCE ROW LEVEL SECURITY` in `supabase/migrations/` | An SQL injection or API compromise gets superuser rights on the database | Medium | PARTLY FIXED (see §2.12) | SEC-GAP-06, DB §5.7 |
| GAP-004 | Password reset does not fail closed when email delivery is unconfigured: it answers 202 and enqueues a job that the worker then fails. Work-history email routes do fail closed. | `apps/api/src/server.ts:1146-1179` vs `:6194`, `:6341`; `SECURITY.md` delivery section | In a deployment with `EMAIL_PROVIDER=none`, users are told a link is coming and none arrives; raw reset tokens sit in `background_jobs` | Low | CLOSED (PR #156, see §2.11) | SEC-GAP-05 |
| GAP-005 | Password change, reset and sign-out-others are audited only to an in-memory array; logins are not audited. Admin actions use the durable `admin_audit_logs`. | `apps/api/src/server.ts:1386-1391`, pushes at `:1123`, `:1224`, `:1282` | No forensic trail of account-takeover activity after a restart | Medium | PARTLY FIXED (see §2.13) | SEC-GAP-04 |
| GAP-006 | Admin role and status changes are written, then audited in a separate step outside the transaction. | `apps/api/src/server.ts:5315/5330`, `:5385/5395` | A failure between the two leaves a privileged change with no audit row | Medium | CLOSED (PR #156, see §2.11) | API-GAP-07 |
| GAP-007 | Login rate limit is keyed on IP plus email, so varying the email bypasses it; every login runs a full PBKDF2 (210,000 iterations) on the 4-thread libuv pool. | `apps/api/src/server.ts:909-918`, `:1012-1018`; global limit `packages/config/src/env.ts:73` | Possible CPU exhaustion of a small host from a few IPs. UNVERIFIED: no load test was run | Medium | CLOSED (PR #156, see §2.11) | SEC-GAP-07 |
| GAP-008 | `TOKEN_SECRET` doubles as the file-URL signing key, and the signed download URL (with `signature=`) lands in request logs. The request id is also taken verbatim from the client. | `apps/api/src/server.ts:4880`, `:383-389`; `apps/api/src/file-routes.ts:146-148` | Log readers can replay a 5-minute download link; key rotation couples sessions and links; log forging via long request ids | Low | CLOSED (PR #156, see §2.11) | SEC-GAP-09, API-GAP-11, API-GAP-12 |
| GAP-009 | `packages/domain/src/input-security.ts` calls itself the mandatory input firewall, but no production code imports it (only tests and the package index re-export). | `grep validateOutboundUrl apps packages` finds only `packages/domain/src/index.ts:25` | False assurance; a future URL-fetching feature could ship without SSRF checks. No exposure today: the API fetches no user-supplied URL | Low | CLOSED (PR #156, see §2.11) | SEC-GAP-03 |
| GAP-010 | The client-bundle secret scan checks 5 names and misses `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `BREVO_API_KEY`, `S3_SECRET_ACCESS_KEY` and `BYO_AI_KEY_ENCRYPTION_KEY`. | `scripts/check-client-secrets.mjs:14-18` | A regression that bundles a provider key into the PWA would pass CI | Low | CLOSED (PR #156, see §2.11) | SEC-GAP-08 |
| GAP-011 | `POST /moderation/scan` is anonymous and accepts 10,000 characters; `GET /feedback/aggregate-insights` aggregates every organisation's feedback anonymously (suppressed below 10 per category). Already open as CF-36. | `apps/api/src/server.ts:5588-5592`; `apps/api/src/application-feedback-routes.ts:302-307` | Unauthenticated compute; a cross-organisation data surface that is a product decision nobody recorded | Low | CLOSED (PR #156, see §2.11) | API-GAP-10 |
| GAP-012 | Erasure execute ignores the request grace period (open CF-33, issue #45). The rule itself is decided (ADR-024: 14-day cancel window, complete by day 30) and encoded in `packages/domain/src/settings.ts`; the route does not enforce it. | `apps/api/src/server.ts:4413-4500` | The request and cancel flow can be bypassed by one authenticated call; irreversible | Medium | BY DESIGN (ADR-024); executor open as T-002, see §2.11 | API-GAP-15 |
| GAP-013 | No idle timeout, MFA or sign-up email verification. Recorded on 2026-11-30 as an accepted pilot risk in [SECURITY.md](../quality/SECURITY.md#accepted-risks-pilot), to review before real users. | `packages/domain/src/auth.ts:150` (fixed 24 h); register at `apps/api/src/server.ts:955-993` | Stolen sessions live 24 h; accounts can be made for addresses the user does not own | Low | PARTIALLY VERIFIED | SEC-GAP-10 |
| GAP-014 | Non-UUID path ids reach `uuid` columns unguarded in the file and saved-search stores (only the job-alert store guards). | `apps/api/src/storage/file-store.ts:104-106`; `saved-search-store.ts:115`; guard in `job-alert-store.ts:26,117` | Probing returns 500 instead of 404 and logs at error level. Runtime UNVERIFIED | Medium | CLOSED (PR #156, see §2.11) | API-GAP-05 |

### 2.2 Data integrity and database

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-020 | Migrations are not self-contained: 00022, 00026, 00029 and 00038-00041 depend on the org alias views and the `auth.*` shim that only `scripts/lib/pg.mjs` creates. | `scripts/lib/pg.mjs:64-133`; `scripts/migrate.mjs` | Any replay without the runner fails; the hosted path needs a hand adapter | High | PARTIALLY VERIFIED | DB-GAP-03 |
| GAP-021 | The hosted Supabase adapter and its status pages stop at 00054/00055; 00056-00066 (files, skill signals, imports, goals and others) are not recorded as applied, and the two hosted docs disagree. | `docs/engineering/HOSTED_SUPABASE.md`; `deploy/oracle/NEW_SUPABASE_PROJECT.md:43-48` | Nobody can tell whether the hosted database matches the code | High | PARTIALLY VERIFIED | DB-GAP-04, OPS-GAP-08 |
| GAP-022 | `profiles.user_id` and `org_memberships.user_id` have no foreign key to `users`; nor do `job_applications.referral_id` and `evidence.verified_by`. | `supabase/migrations/00001_*.sql` (profiles: `user_id UUID NOT NULL UNIQUE`, VERIFIED) | Orphan rows possible; integrity rests on app code | Medium | VERIFIED (profiles) | DB-GAP-07 |
| GAP-023 | Mixed identity keys: several columns named `user_id` hold profile ids (`course_enrollments`, `course_certificates`, `thread_participants`, `notification_preferences`), while newer tables use user ids. | migrations 00005, 00006, 00007, 00043 | Join bugs, three of which already needed fix migrations (00043, 00047, 00064) | Medium | PARTIALLY VERIFIED | DB-GAP-08 |
| GAP-024 | `certificate_revocations` is never written: revocation is stored on `course_certificates` only, so `revoked_by` is lost. | no reader or writer in `apps/`, `packages/`, `scripts/` (VERIFIED by grep) | No durable record of who revoked a certificate | Medium | CLOSED (PR #156, see §2.11) | DB-GAP-06 |
| GAP-025 | Erasure hard-deletes invoices and billing events. | `apps/api/src/storage/billing-store.ts:528-536` | May conflict with accounting retention law (owner and legal decision) | Medium | PARTIALLY VERIFIED | DB-GAP-10 |
| GAP-026 | No retention purge for expired password-reset tokens or import batches (parsed personal data); no retention defined for audit logs, moderation records, billing events or backups; no scheduled erasure job. | `apps/api/src/storage/password-reset-store.ts:118`; `core-store.ts:850-854`; only `background_jobs` and `revoked_sessions` are purged | Personal data kept indefinitely, including in backups after erasure | Medium | PARTLY FIXED 2026-12-02 (ADR-044): an hourly sweep in the API carries out erasure requests after the 14-day window and purges reset records a day after expiry and unconfirmed imports after review. Retention for applied imports, audit logs, moderation records, billing events and backups is still an owner decision (R-09b) | DB-GAP-11, SEC-GAP-11 |
| GAP-027 | Deleting an organisation would cascade through jobs to candidates' applications and evidence links. No route deletes organisations today. | `supabase/migrations/00001_*.sql:167-186` | Latent loss of candidate history | Low | PARTIALLY VERIFIED | DB-GAP-13 |
| GAP-028 | About 15 foreign-key columns on cascade or lookup paths have no index; `job_alerts` has no uniqueness guard. | DB workstream §5.4; `supabase/migrations/00018_*.sql:24-32` | Slower erasure and deletes; possible duplicate alerts (UNVERIFIED) | Low | PARTIALLY VERIFIED | DB-GAP-12, DB-GAP-16 |
| GAP-029 | The hosted-migration guard only scans files named `NNNNN_x.sql` while the runner applies any `.sql`, and it does not catch `SECURITY DEFINER` functions or grants to `anon`. | `scripts/check-new-hosted-migrations.mjs:8` (VERIFIED) vs `scripts/migrate.mjs:26` | A misnamed or privileged migration could skip review | Medium | CLOSED (PR #156, see §2.11) | DB-GAP-14 |
| GAP-030 | 58 tables exist that no production SQL reads or writes, because their modules keep state in memory (AI, gamification, reputation, salary, interviews and others). | DB workstream §2; `apps/api/src/durability.ts` | The schema looks larger than the product; readers assume persistence that is not there | Medium | PARTIALLY VERIFIED; 54 after ADR-038 and ADR-040 made `resumes`, `resume_exports`, `skill_freshness`, `skill_freshness_history` durable (DATABASE.md) | DB-GAP-05 |

### 2.3 Architecture

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-040 | At the audit, 106 routes (of 298 unique) kept state in process Maps (round 2 moved 14 of them to `DURABLE_ROUTES` and 2 to `STATELESS_ROUTES`, which leaves 90 by that count), and 44 more are parked behind flags. ADR-026 defines the beta durability scope; the remaining ephemeral routes are not yet sorted into "make durable", "keep labelled" or "retire". | `apps/api/src/durability.ts`; `apps/api/src/parked.ts`; tracker T-010 | Data loss on restart for any user of those screens | High | MOSTLY FIXED 2026-12-02 (ADR-042): every in-memory module outside the beta loop is parked (404 when deployed), people search saves history only behind `FEATURE_SEARCH_HISTORY`, and the maintenance switch is stored. Reachable in-memory routes when deployed: `GET /ai/usage` (billing on only) and `POST /settings/export` (labelled until the export is complete). Making a parked module durable is R-20 | API §1 |
| GAP-041 | Background jobs are enqueued after the write commits, failures are logged and swallowed, and `dispatchJob` never passes the idempotency key the job store supports. | `apps/api/src/server.ts:446-466`; `packages/domain/src/background-jobs.ts:29-34,427` | A committed change can lose its event; a client retry enqueues duplicates | Medium | PARTIALLY VERIFIED; narrowed 2026-12-02: only password reset has a real consumer, see GAP-222 (§2.16) | API-GAP-06 |
| GAP-042 | Business rules are restated in route handlers (admin self-demotion, BR-173 question-bank access, referral 30-day window, BR-160/BR-189 publication thresholds, default role "Software Engineer", duplicated session checks in erasure resume). | `apps/api/src/server.ts:5370-5381`, `:4436-4466`; `interview-routes.ts:127-137`; `referral-routes.ts:95-98`; `career-trajectory-routes.ts:143-169,252`; `learning-impact-routes.ts:150-167` | Breaks the rule that business rules live only in `packages/domain`; rules drift from BR IDs | Medium | PARTIALLY VERIFIED; partly fixed in PR #156, see §2.11 | API-GAP-09 |
| GAP-043 | Role vocabulary drift: `assertPlatformAdmin` also accepts `admin`, `HIRING_ROLES` includes `employer`; neither is a valid role. About 20 sites inline `roles.includes('platform_admin')` instead of the domain helper. | `packages/domain/src/admin.ts:44-49`; `apps/api/src/server.ts:3941`; `packages/contracts/src/index.ts:806-817` | Two definitions of "admin" invite divergence | Low | CLOSED (PR #156, see §2.11) | API-GAP-08 |
| GAP-044 | The API does not use `packages/observability`; it builds its own logger with a different redact list. Only the worker uses the package. | `apps/api/src/server.ts:370-390`; `apps/worker/src/index.ts:2` | Two redaction policies; the package's audit interface is unused | Low | CLOSED (PR #156, see §2.11) | API-GAP-14 |
| GAP-045 | No route validates path parameters and no route uses Fastify schemas; params are cast. | `grep "schema:" apps/api/src` finds none; e.g. `file-routes.ts:137` | Malformed ids reach stores (see GAP-014) | Low | PARTIALLY VERIFIED | API §3 |
| GAP-046 | Admin user changes, data export and erasure execute write durable rows but carry the `ephemeral` durability header, because they are missing from `DURABLE_ROUTES`. | `apps/api/src/server.ts:5299-5316`, `:5356-5385`; `durability.ts:202-206` | The honesty header reports the wrong thing on privileged writes | Medium | CLOSED (PR #156, see §2.11) | API-GAP-04 |

### 2.4 Missing product functionality

These are gaps against the wedge (TPD-02: early-career tech talent and their employers) and the two journeys that have a UI end to end (J-02 apply to hire, J-03 post to hire). The 105 registry features with no code are tracked as T-012 and are not repeated here.

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-050 | The candidate cannot accept or decline an offer; only the hiring team can mark "hired". | `apps/web/src/pages/ApplicationsPage.tsx:55-61`; `HiringJobPage.tsx:26-32`; J-02 terminal state | J-02 cannot reach its documented end through the candidate | Medium | CLOSED (see §2.13) | UX-GAP-04 |
| GAP-051 | Recruiters have no candidate search or sourcing screen, and no interview scheduling or scorecard UI, although `interview-routes.ts` exists. | APP_FLOW §4 vs `apps/web/src/App.tsx` | J-03 has no sourcing step; F-88 and F-92 API surfaces are unused | Medium | PARTIALLY VERIFIED | UX §4.1 |
| GAP-052 | No onboarding: a new candidate lands on `/dashboard`, and goal, skills and career are linked only from inside Profile. | `apps/web/src/pages/SignUpPage.tsx:83`; `SkillsSection.tsx:123-127` | Low activation of the goal and skill loop the plan depends on | Medium | CLOSED (PR #156, see §2.11) | UX-GAP-06 |
| GAP-053 | Durable application-draft APIs exist but the web app never calls them; the cover letter is lost on refresh or a 401 redirect. | `apps/web/src` has no `/draft` call; `durability.ts` lists the draft routes | Silent data loss, contrary to APP_FLOW §7 | Medium | CLOSED (PR #156, see §2.11) | UX-GAP-03 |
| GAP-054 | Uploads cannot work in any deployed variant: no compose file configures ClamAV or persistent file storage, so the file API returns 503 when deployed, and there is no upload screen. | `apps/api/src/file-routes.ts:79-84`; `deploy/*/compose*.yaml` | Imports by file, résumés and photos are unavailable in staging | Medium | FIXED IN CODE 2026-12-01 (ADR-039, see §2.14); proven only when staging runs clamd (ADR-025) | OPS-GAP-03 |
| GAP-055 | Institution admins and hiring managers have no UI of their own: `institution_admin` gets the candidate UI and `hiring_manager` the recruiter UI. | `apps/web/src/components/Layout.tsx:105-107` | J-09 and J-27 personas unsupported; the fallthrough is undocumented | Low | PARTIALLY VERIFIED | UX-GAP-09 |

### 2.5 UI and UX

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-060 | The web app never reads the `x-talentsphere-durability` header. (At the time of the audit) only Resumes and Skills warn users; Career readiness, Network search, Admin and data export call ephemeral routes silently. | no `durability` in `apps/web/src`; notices in `ResumesPage.tsx:104-107`, `SkillsSection.tsx:129-135` | Users see data vanish after a restart with no explanation; breaks TPD-03 "real or hidden" | High | CLOSED (PR #156, see §2.11) | UX-GAP-01 |
| GAP-061 | `/assessments` has no entry point; Portfolio, Resumes, Network and Learning are reachable only through the Ctrl/Cmd+K palette, so not on mobile. | `apps/web/src/components/Layout.tsx:34-40`, `:467-480` | Features invisible to most users; J-01 and J-19 cannot be followed | High | CLOSED (PR #156, see §2.11) | UX-GAP-02 |
| GAP-062 | The pricing page says "free, no card" even when Stripe checkout is enabled, and ignores the `?checkout=success|cancelled` return. | `apps/web/src/pages/CheckoutPage.tsx` intro; `apps/api/src/billing-stripe.ts:322-323` | Misleading copy and no purchase confirmation when `BILLING_MODE=stripe` | High when Stripe is on, else Low | PARTIALLY VERIFIED | UX-GAP-05 |
| GAP-063 | Inconsistent error handling: Evidence drops the server reason and has no retry, Learning has no retry, Job detail swallows match and evidence failures, paid plans vanish on failure, and 5xx messages show no request id. | `EvidencePage.tsx:353-360`; `LearningPage.tsx:116`; `JobDetailPage.tsx:105-112`; `PaidPlans.tsx:66` | Failures look like empty data; support cannot correlate reports | Medium | PARTIALLY VERIFIED; partly fixed in PR #156, see §2.11 | UX-GAP-07 |
| GAP-064 | Misleading empty states: Learning says "No courses match these filters" with no filter set; Assessments has no next step. | `LearningPage.tsx:118-121`; `AssessmentsPage.tsx:212` | Dead ends on a fresh install | Low | CLOSED (PR #156, see §2.11) | UX-GAP-08 |
| GAP-065 | No service worker is registered, so the app is installable but has no offline shell, contrary to the PWA-first positioning; T-009 was built in an earlier thread but never reached `main`. | no `apps/web/public/sw.js`; `apps/web/src/pwa.ts` | Offline promise unmet | Medium | CLOSED (PR #156, see §2.11) | UX §3 |
| GAP-066 | Design-system drift: no radius, z-index or focus tokens; motion tokens differ from the doc; `layout.css` repeats the palette as literal hex; about 23 hex and 252 px literals in feature code; no dark mode, bottom navigation or sidebar despite UI_UX_DESIGN_SYSTEM. | `packages/ui/src/tokens.ts`; `apps/web/src/styles/` | Visual inconsistency; the design doc reads as built when it is a target | Low | PARTIALLY VERIFIED | UX §4.3 |
| GAP-067 | The 404 page hard-codes `support@talentsphere.io` while the layout treats the support contact as configuration. | `apps/web/src/pages/NotFoundPage.tsx:105` | An address that may not exist is shown to users | Low | CLOSED (PR #156, see §2.11) | UX §5.9 |

### 2.6 Backend and API

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-070 | No server-side connection or request timeouts are set on Fastify. | `apps/api/src/server.ts:370-390` | Slow clients hold sockets unless the proxy cuts them (proxy limits UNVERIFIED) | Low | CLOSED (PR #156, see §2.11) | API-GAP-13 |
| GAP-071 | 13 declared settings are never read (`API_URL`, `LOG_FORMAT`, `DIRECT_URL`, four `SUPABASE_*`, `SUPABASE_BUCKET_*`, `AI_*`). | `packages/config/src/env.ts:29-45,87-90,146-149` | Operators may think `AI_ENABLED=false` disables AI | Low | CLOSED (PR #156, see §2.11) | OPS-GAP-05 |
| GAP-072 | `TRUST_PROXY` and the rate-limit settings are not checked at boot, although OPERATIONS.md said they were. | `packages/config/src/env.ts:245-343` | Behind a proxy without `TRUST_PROXY`, every anonymous user shares one rate-limit bucket | Medium | CLOSED (PR #156, see §2.11) | OPS-GAP-02 |

### 2.7 Testing and quality

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-080 | No journey is driven to its end state in a browser: `core-loop.spec.ts` stops at a status change; offer and hire are API-only. 16 of 28 journeys have no spec; 33 of 66 Playwright specs never open a page. | `tests/e2e/`; TESTING.md §5 | The two wedge journeys have no end-to-end proof | High | PARTLY FIXED (see §2.13) | TEST-GAP-03, TEST-GAP-04 |
| GAP-081 | Authorization predicates and redaction are never named in a unit test: `canAccessFile`, `canSeeEvidenceInternals`, `withoutSecrets`, `verifySessionToken`, `canTransitionJob`, the import review functions. | TEST workstream §4.1 | A regression in an access rule is caught only indirectly | Medium | PARTLY FIXED (PR #156, see §2.11) | TEST-GAP-07 |
| GAP-082 | The accessibility spec audits 9 of 33 routes with no axe or contrast check; performance guards are loose (5 s render) on 7 routes; no coverage report, CSRF-specific test, dependency or image scan. | `tests/e2e/accessibility.spec.ts:15-25`; `performance.spec.ts:20-29`; `.github/workflows/ci.yml` | Quality claims rest on a narrow sample | Medium | PARTIALLY VERIFIED | TEST-GAP-08, TEST-GAP-09, TEST-GAP-13, OPS-GAP-07 |
| GAP-083 | Wrong ID tags in tests: F-130 (Freelance Marketplace) is tagged on behavioral-discovery tests; F-18 and F-72 on unrelated suites; tests cite BR-253 to BR-267 though the registry ends at BR-248. | TEST workstream §2 | The generated traceability (mind map) reports false coverage | Low | CLOSED (PR #156, see §2.11) | TEST-GAP-05 |
| GAP-084 | The Vitest suite needs `tsc -b` output first (two tests import `packages/domain/dist`), and `vitest.config.ts` includes two folders that do not exist. | `vitest.config.ts`; TEST workstream §4 | A clean-checkout `pnpm test` can fail confusingly | Medium | CLOSED (see §2.12) | TEST-GAP-10, TEST-GAP-12 |
| GAP-085 | The migration guard tests assert on SQL text only, and 15 migrations are named by no test. | `tests/unit/database-migrations.test.ts` | RLS or grant regressions in those files go unchecked (CI still applies all 66) | Low | PARTLY FIXED (PR #156, see §2.11) | TEST-GAP-11 |

### 2.8 Performance and scalability

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-090 | Boot hydration reads 23 whole tables (including all messages and notifications) into the single writer's memory. Known and accepted by ADR-015, but with no size trigger. | `apps/api/src/storage/core-store.ts:952-980` | Memory and start-up time grow without bound | Low | PARTIALLY VERIFIED | DB-GAP-18 |
| GAP-091 | Rate-limit counters and login-failure counts are per process and reset on restart; there is no metrics endpoint. | `apps/api/src/server.ts:508-518`, `:934` | Brute-force counters reset on deploy; no data for capacity planning | Low | PARTIALLY VERIFIED | OPS-GAP-09 |

### 2.9 Deployment and operations

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-100 | `/ready` and `/health` are not routed through Caddy: only `/api/*` reaches the API, so `https://<domain>/ready` returns the app's HTML with 200 even when the API is down. ADR-030 plans an uptime monitor on exactly that URL. | `deploy/oracle/Caddyfile` (VERIFIED); `apps/api/src/server.ts:634`, `:665` | The planned outage monitor would always report green | High | CLOSED (see §2.12) | OPS-GAP-01 |
| GAP-101 | Backups are manual, local and unencrypted; nothing schedules them; the hosted variant has no backup path; RPO and RTO are not written down. | `deploy/oracle/backup.sh`; `deploy/oracle/RECOVERY.md`; ADR-025 | Losing the VM loses all data | High before real users | PARTLY FIXED (see §2.12) | OPS-GAP-04 |
| GAP-102 | The container image ships source and dev dependencies; no health checks for API, worker or web; no log rotation or memory limits, though ADR-030 says "Docker logs with rotation". | `Dockerfile:8-13`; compose files have no `logging:` | Larger attack surface; disk can fill on the free tier; a hung API is not restarted | Medium | PARTLY FIXED (see §2.12) | OPS-GAP-06 |
| GAP-103 | CI has no `permissions:` block, no dependency or image scan, and validates one of three compose files. | `.github/workflows/ci.yml`; `oracle-staging.yml:23-33` | Vulnerable dependencies or a broken deploy file reach `main` unnoticed | Medium | PARTLY FIXED (see §2.12) | OPS-GAP-07 |
| GAP-104 | No alert wiring: OPERATIONS.md says to alert on error-level logs, but nothing ships logs or pages anyone. | `docs/quality/OPERATIONS.md` §4 | Outages and queue backlogs go unnoticed | Medium | PARTIALLY VERIFIED | OPS-GAP-09 |

### 2.10 Maintenance, technical debt and documentation

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-110 | The 2026-10-21 feature status report is still the only per-feature status source, and the registry points to it. Its rows for F-01, F-08, F-12 and F-16 are stale. | `docs/registries/FEATURE_REGISTRY.md` "Authority"; drift report 2026-11-30 | Agents understate what is built | Medium | VERIFIED | DOC (drift report) |
| GAP-111 | `docs/system-model/06-route-authorization.md` labels connections, portfolio, LMS, certificates, challenges and moderation as in-memory (all durable now), cites `server.ts` lines up to 10,930 (the file has 7,396), and ignores parked routes. `01-inventory-and-coverage.md` has five stale counts. | `apps/api/src/durability.ts:111-158`; `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md` §2 | Wrong conclusions about data loss and the authorization surface | Medium | CLOSED (PR #156, see §2.11) | API-GAP-02 |
| GAP-112 | Unused or misleading scaffolding: `components/CareerPaths.tsx` is imported nowhere; the PowerShell tier scripts test `clean-reinstall.ps1`, not the product; `deploy/oracle/.omc/state/` is committed; `deploy/coolify/` is undocumented. | web, test and ops workstreams | Readers and agents waste time on dead paths | Low | CLOSED (see §2.11, §2.12) | UX §2, TEST §1, OPS minor notes |
| GAP-113 | The route modules' feature IDs are sparse: 201 of 301 endpoints and 28 of 33 screens cite no registry ID, so traceability from feature to code relies on the generated map's path matching. | `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md` §1 | Feature-to-code traceability is weak for most of the API | Low | VERIFIED (generated) | mind map |

### 2.11 Closure notes, 2026-12-01 (PR #156)

Gaps marked CLOSED above were fixed in PR #156. Where the fix differs from the roadmap row, the difference is recorded here.

- **GAP-002 (R-02a, R-02):** ADR-035 chose header detection over the proposed `POST /auth/token` route. A request carrying `Origin` or the CSRF header never gets the token in a body; browsers set `Origin` on every POST and page script cannot remove it. `Sec-Fetch-Mode` is not a signal because Node's `fetch` sends it. A plain API client still gets it, so no new route was needed.
- **GAP-006 (R-05a):** the user row and its audit row are one `persist()` transaction (`CoreOp` `adminAudit`); `tests/pg/admin-audit.test.ts` proves a failed audit insert leaves the change unapplied.
- **GAP-007 (R-06):** the per-address cap is twice the per-(address, email) cap (20 by default) and is checked before hashing. IPv6 addresses count by their /64, so one holder cannot rotate addresses; the map sweeps at most once a minute. A successful sign-in removes its own attempt, so a shared office or campus address is not locked out by people signing in correctly. A refusal logs `auth.login_address_refused`.
- **GAP-011 (R-10):** `POST /moderation/scan` now requires sign-in. `GET /feedback/aggregate-insights` stays anonymous by decision (counts only, suppressed below the ADR-028 threshold); recorded in SECURITY.md accepted risks with a review date.
- **GAP-012:** not a defect. ADR-024 lets the person erase at once from Profile with their current password; the 14-day window applies to the request flow. R-09 is narrowed to the scheduled executor (tracker T-002), which needs a refactor of the erasure route and is listed for the owner.
- **GAP-014 (R-08):** the UUID check sits in the stores (`isUuid` in `packages/contracts`), so every handler that reaches them gets a 404 for a malformed id. Drafts use the job-alert pattern already. GAP-045 (no route schemas) stays open.
- **GAP-046 (R-23):** admin and erasure routes are durable. `POST /settings/export` stays labelled ephemeral on purpose: its snapshot includes in-memory modules.
- **GAP-060 (R-40):** one shared notice, shown below the page content (above it, its late arrival pushed the page down and failed the CI layout-shift check), reads the header for the current page ("Part of this page is a preview: some of what you enter here is not saved yet."). The browser suite runs the API in memory mode, so it shows the notice on every page; that a durable page shows none is proven by the API header tests in `tests/pg/concurrency.test.ts`.
- **GAP-070 (R-50):** timeouts are 10 s idle, 60 s per request (not 30 s: a 5 MB upload must fit at about 1 Mbit/s) and 5 s keep-alive.
- **GAP-071 (R-51):** unused settings are marked "Reserved, not read" in `env.ts`; none was removed.
- **GAP-041 (R-21), still open:** about 48 `dispatchJob` call sites enqueue after their write commits. Moving them into the core transaction (a `job` core op) is a module-by-module change; it is left for the next PR rather than done in bulk.
- **GAP-042 (R-22), partly fixed:** the BR-233 referral window (`countRecentReferralRequests`), the BR-29 own-role lockout (`validateAdminRoleChange`), the BR-173 question-bank check (`assertMayViewQuestionBank`), the BR-160 and BR-189 publication floors (`benchmarkSampleFloor`, `learningImpactCohortFloor`) and the default current role (`DEFAULT_CURRENT_ROLE`) now live in `packages/domain`, pinned by `tests/unit/route-rules-in-domain.test.ts`. Still open: the duplicated session checks in the erasure resume path in `server.ts`, which belong with the T-002 erasure refactor.
- **GAP-043 (R-22), partly fixed:** `assertPlatformAdmin` no longer accepts `admin` and `HIRING_ROLES` no longer lists `employer`; neither is in `ROLE_VALUES`. All 58 inline `roles.includes('platform_admin')` checks in `apps/api/src` now call the domain's `isPlatformAdmin`. Inline checks in `packages/domain` and the web app remain.
- **GAP-044 (R-24):** one redact list, `LOG_REDACT_PATHS` in `packages/domain`, used by the API logger and every worker logger. The API keeps Fastify's logger (no new dependency in `apps/api/package.json`, a protected file).
- **GAP-053 (R-32):** the job page loads the durable draft and saves the note and attached evidence 0.8 s after each change, with a "Draft saved." status; applying marks the draft submitted. `tests/e2e/application-draft-autosave.spec.ts`.
- **GAP-061 (R-41):** the owner call on which routes stay was taken conservatively: none is hidden. Portfolio, Resumes, Network, Learning and Assessments are in the account menu (laptop) and the menu panel (phone); `tests/e2e/navigation.spec.ts` clicks each at 375 px and 1280 px.
- **GAP-067 (R-45, part):** the 404 page shows a support address only when `VITE_SUPPORT_EMAIL` is set, like the footer. The token gaps in GAP-066 stay open.
- **GAP-052 (R-31):** the dashboard's next steps already covered profile, work history, verification and applying; "Set a career goal" is added, loaded with the rest of the dashboard so it does not appear late. `tests/e2e/career-goal.spec.ts`.
- **GAP-063 (R-43), partly fixed:** a masked 5xx now ends with "(Reference: <request id>)", and `x-request-id` is readable cross-origin; Evidence shows the server's reason. Learning and Assessments already had Retry. Still open: paid plans vanish on failure (payment copy, owner) and the job page keeps match and evidence failures silent (optional panels).
- **GAP-064 (R-43):** Learning says "No courses are published yet" with a link to the profile when no filter is set; Assessments points to the profile.
- **GAP-065 (R-44, T-009):** `apps/web/public/sw.js` gives an offline app shell; no API data is cached. The footer badge says "opens offline" only while the worker controls the page.
- **GAP-010 (R-11):** the scan now fails on any of 10 server secret names in the bundle. Sentinel values for the 5 newer keys need a CI env change (owner).
- **Review fixes to waves 2 and 3 (Goldfish pass):** the service worker caches `/assets/` only for OK non-HTML responses and, on each online navigation, refreshes the cached shell and drops assets the new shell no longer names. Draft autosave is single-flight, never saves after Apply starts, and flushes the last edit when the person leaves the page (`tests/e2e/application-draft-autosave.spec.ts`, second test). The last `employer` and `admin` role checks are gone from four route files and `search.ts`.
- **GAP-081 (R-61), partly fixed:** `tests/unit/access-predicates.test.ts` names `canAccessFile`, `canSeeEvidenceInternals`, `withoutSecrets`, `canTransitionJob` and `verifySessionToken` (forged, malformed and expired tokens) with allow and deny cases. The import review functions are still covered only through the import integration tests.
- **GAP-083 (R-63):** F-130 is gone from the behavioural-discovery tests and routes, F-18 from the gamification suite, and the unregistered BR-247..BR-254 (which collided with the alumni rules) and BR-253, BR-265..BR-267 tags are removed or replaced by the registered BR-167. BR-36 and above are written in the registry's three-digit form. F-72 (Course Reviews) on the instructor-reputation suites is kept: reviews feed that score. `tests/unit/registry-id-tags.test.ts` fails on any F- or BR- ID in `apps`, `packages` or `tests` that the registries do not define. Not fixed: BR-091 says at least 5 lessons, `packages/domain/src/lms.ts` enforces 3; that is a product rule for the owner.
- **GAP-085 (R-65), partly fixed:** `tests/unit/database-migrations.test.ts` now checks that every table created by any of the 66 migrations has row level security enabled (118 of 118 today, no exceptions). Grants are still checked only for the migrations that have their own test.
- **GAP-111 (R-80):** `docs/system-model/06-route-authorization.md` re-audited against `durability.ts`: every P/M label now matches `DURABLE_ROUTES` (connections, portfolio, courses, certificates, challenges and moderation are P), CF-43 lists only the modules still in memory, CF-33 points to ADR-024, and the evidence column names the route file instead of `server.ts` line numbers that no longer exist. `01-inventory-and-coverage.md` keeps its dated snapshot; its counts note gives the current durable count and defers to the generated reconciliation.
- **GAP-112 (R-82), partly fixed:** `apps/web/src/components/CareerPaths.tsx` was imported nowhere and is deleted (the career pathways API and its tests stay). The PowerShell tier scripts are already described in `quality/TESTING.md` as tests of `clean-reinstall.ps1`, not the product. `deploy/oracle/.omc/state/` and `deploy/coolify/` are in protected `deploy/` and wait for the owner.
- **GAP-084 (R-64), partly fixed:** the build-before-test prerequisite is written in `quality/TESTING.md`. Dropping the two missing include folders needs an edit to protected `vitest.config.ts` (owner).
- **Mind map (R-80 follow-up):** regenerated from a fresh test run at `fb83870` (Vitest 1,714, PostgreSQL 88, Playwright 279, all passing; ID ledger kept, 32 new IDs, 18 retired). Every pipeline check passed.

### 2.12 Closure notes, 2026-12-01 (protected files, owner-approved)

Yash approved changes to protected files on 2026-12-01 (decision card). Nothing was deployed.

- **GAP-001 (R-01):** both Caddyfiles send a same-origin Content-Security-Policy (`script-src 'self'`, inline styles allowed because React sets style props), HSTS for one year on this host only, a Permissions-Policy and no `Server` header. `?Content-Security-Policy` leaves Helmet's stricter API policy in place. `tests/e2e/content-security-policy.spec.ts` reads the policy from the Caddyfile, runs the main pages under it with no violation, and proves an injected inline script is blocked. Caddy's own `validate` was not run here (no Caddy binary may be executed in this environment); the directives follow Caddy 2 `header` syntax.
- **GAP-100 (R-01):** `/health` and `/ready` are proxied to the API by both Caddyfiles, so an uptime monitor on `https://<domain>/ready` sees the API.
- **GAP-003 (R-03), partly fixed:** the API and worker log in as `talentsphere_app` (`deploy/oracle/app-role.sql`, created on first boot by `deploy/oracle/initdb/10-app-role.sh`, run once by hand on an existing database). It cannot run DDL, create roles, install extensions or run server programs; checked on a local PostgreSQL 16 by migrating as the owner, booting the API and worker as the app role and running sign-up, sign-in, profile, organisation, job, publish and apply, then a restart that hydrates from the database. It keeps `BYPASSRLS`, so row-level security is still not a defence on this path; that needs an app-specific policy set. The staging workflow fails if either compose file connects the API or worker as anything else.
- **GAP-010 (R-11) follow-up:** CI now supplies sentinels for all 10 server secrets and the scan requires every one.
- **GAP-084 (R-64):** the two include folders that do not exist are dropped from `vitest.config.ts`. The two tests that import `packages/domain/dist` do so on purpose (they spy on the class the built API instantiates); the build-before-test prerequisite stays documented in `quality/TESTING.md`.
- **GAP-101, partly fixed:** `backup.sh` streams `pg_dump` through `age` (no plaintext on disk), uploads to `daily/` and on Sundays `weekly/` in the ADR-020 object store, keeps three local files and pings healthchecks.io on start, success and failure; `systemd/` has the nightly timer; `verify-restore.sh` decrypts with the offline key. RPO 24 hours and RTO 4 hours are written in `RECOVERY.md`, with a drill log. Open: the owner's one-time setup (key pair, bucket and lifecycle rules, check, timer) and the first drill. The hosted Supabase variant still has no backup path of its own.
- **GAP-102, partly fixed:** every service's Docker log is capped (3 × 10 MB); the Oracle API has a `/ready` health check (Coolify already had one on `/health`). Open: a smaller runtime image without source and dev dependencies, memory limits, and restarting an unhealthy API (Compose only marks it).
- **GAP-103, partly fixed:** all three workflows have `permissions: contents: read`; the staging workflow validates all three compose files and syntax-checks the deploy scripts. Open: dependency and image scanning.
- **GAP-112 (R-82):** the committed agent state `deploy/oracle/.omc/` is deleted and `.omc/` is ignored; the Coolify variant is documented in `deploy/oracle/README.md`.

### 2.13 Closure notes, 2026-12-01 (council audit)

The council audit ([report](../reports/COUNCIL_AUDIT_2026-12-01.md)) took two owner-marked roadmap rows under the owner's delegated authority (2026-11-26), choosing the conservative option in each.

- **GAP-050 (R-30), closed:** ADR-036. The candidate who owns an application may accept an offer (`offered` to `hired`, `candidateAcceptsOffer` in `packages/domain/src/applications.ts`) or decline it (the existing withdrawal, worded "Decline offer"); every other move stays with the hiring team (BR-040). The hiring team is notified "Offer accepted" or "Offer declined". No migration. A decline is stored as `withdrawn` (with `withdrawnAt`), so decline rates are not counted separately; the team notice names the job, not the candidate, like the existing withdrawal notice.
- **GAP-005 (R-05b), partly fixed:** ADR-037. Password change, password reset and sign-out-others each write a row to `admin_audit_logs` in the same transaction as the change (`accountSecurityAudit` in `packages/domain/src/admin.ts`), with the event and account id only. Still open: sign-in success and failure auditing, which needs R-05b's own table and a retention decision (owner, privacy).
- **GAP-080 (R-60), partly fixed:** `tests/e2e/offer-to-hire.spec.ts` drives J-02 and J-03 to their end states in the browser (candidate applies, team moves to an offer on the pipeline screen, candidate accepts or declines, team sees the answer). The other journeys still have no end-state browser spec.
- **Documentation drift fixed:** `experience/APP_FLOW.md` (route table and "journeys as wired" still showed GAP-052, 053, 061 and 050 as open), `ARCHITECTURE.md` §4, §12 and §21 (still described GAP-002, GAP-044 and GAP-100 as open), `quality/SECURITY.md` audit row.

### 2.14 Closure notes, 2026-12-01 (council round 2)

Branch `claude/project-thread-w5da8y` (draft PR #159). Every item has a test that fails without the change.

| Item | What changed | Evidence |
| --- | --- | --- |
| CA-15 pipeline moves audited in memory | Each transition writes `application.status_changed` to `admin_audit_logs` in the same transaction, with actor, application and from/to states only (ADR-038) | TEST-270, TEST-271 |
| T-007 résumés in memory | Résumés and exports write through `resume-store.ts` to the 00009 tables; Maps boot from SQL; erasure deletes rows (ADR-038) | TEST-272 |
| GAP-040 visible screens on memory | Listed skills (`skill_freshness`, 00025) and the skill graph (`skill_relationships`, 00002) made durable (ADR-040); career readiness keeps nothing; admin health diagnostics listed as stateless; the pricing page stops asking for plan and AI usage when no paid plan is offered. A browser sweep opens 25 screens as candidate, recruiter and admin and fails on any page-load call to a route that is neither durable nor stateless (it does not drive clicks, and runs with billing off; GAP-215) | TEST-273, TEST-276, TEST-275 |
| GAP-040 residue | Closed by ADR-042 (2026-12-02): search history parked behind `FEATURE_SEARCH_HISTORY`, the maintenance switch stored as the `SYSTEM_MAINTENANCE` flag, hiring extras, community, AI assistant, analytics and market modules parked. Still open: `POST /settings/export` completeness (T-041) and the AI usage meter when billing is on | `tests/integration/parked-features.test.ts`, `persistence-honesty` |
| GAP-054 uploads unusable when deployed | Both compose files run `clamav/clamav-debian:1.4` and keep files on `files_data` (or S3); the Dockerfile creates the folder owned by `node`; the Résumés page uploads, downloads and deletes résumé files (ADR-039) | TEST-274, TEST-200 |

### 2.15 Gaps found by the round-2 reviews, 2026-12-01

Found by the two fresh-context reviewers of round 2 (`GF-C-` code, `GF-D-` docs; [council report §14](../reports/COUNCIL_AUDIT_2026-12-01.md#14-round-2-code-blockers-re-review-and-re-issued-verdict)). Findings fixed in the same PR are listed there, not here.

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-209 | Uploaded files on the `files_data` volume are not backed up: `backup.sh` dumps only PostgreSQL, and RECOVERY.md does not mention the volume. After a host loss and restore, the `files` rows come back and every download fails. | `deploy/oracle/backup.sh`; `deploy/oracle/RECOVERY.md`; `deploy/*/compose.yaml` `files_data` | Résumé files listed as durable are lost with the host | High | FIXED IN SOURCE 2026-12-02 (T-044): `backup.sh` archives the volume when `FILE_STORAGE=local`, `verify-restore.sh` checks every file row against it, RECOVERY.md has the host-loss procedure. Open: the owner runs it on the VM (GAP-101); the Coolify variant relies on Coolify's own volume backups; with `s3`, bucket versioning | GF-C-01 |
| GAP-210 | Every pipeline move now lands in `admin_audit_logs`, whose only index is `(created_at, id)` and which has no retention. Admin filters by `actorId` or `eventName` scan, and pipeline rows push security events off the newest-first page. | migration 00050; `GET /admin/audit-logs`; `tests/integration/offer-and-auth-audit.test.ts` filters to `auth.*` | Slower and noisier admin audit view as hiring grows | Medium | PARTLY CLOSED 2026-12-02: migration 00067 adds the actor and event filter indexes (`tests/pg/admin-audit.test.ts` checks the store's query uses them). Still open: no retention, and pipeline rows still fill the newest-first page; a default filter or retention is a product call | GF-C-02 |
| GAP-211 | No test proves the pipeline audit row rolls back with a failed move; both tests check only successful moves. | `tests/pg/account-security-audit.test.ts`; `tests/integration/offer-and-auth-audit.test.ts` | A refactor could move the write out of the transaction unnoticed | Low | CLOSED 2026-12-02: `tests/pg/account-security-audit.test.ts` forces the audit insert to fail with a trigger and checks the application, its notice and the audit row are all absent, then that the same move succeeds. Checked by moving the audit write out of the transaction: the test fails | GF-C-03 |
| GAP-212 | The write-through stores (résumés, skill freshness, and the older portfolio store) have no per-record write guard, unlike `persist()`. Two concurrent edits of one record, or refresh-all racing a reverify, can leave the Map and PostgreSQL holding different versions until the next restart. Refresh-all also writes one row per round trip. | `apps/api/src/resume-routes.ts`; `skill-freshness-routes.ts` (refresh-all); `server.ts` `persist` and `writesInFlight` | Rare silent divergence on durable records | Medium | PARTLY CLOSED 2026-12-02: `RecordWriteGuard` (`apps/api/src/storage/write-guard.ts`) makes an overlapping write to one résumé, résumé export, portfolio project or freshness record a 409, and `refresh-all` skips records mid-write (response `skipped`). Tests: `tests/unit/record-write-guard.test.ts`, `tests/integration/skill-freshness-write-guard.test.ts`, the overlap tests in `tests/pg/resumes.test.ts` and `tests/pg/portfolio.test.ts`; each fails without the guard. Erasure residue (found in review, fixed 2026-12-02): `refresh-all` could write an erased candidate's freshness row back; it now skips a candidate no longer in the live index and erases a row written during an erasure (`tests/integration/skill-freshness-write-guard.test.ts`). The PG overlap tests hold the first write in the database so the overlap is certain, and each fails with the guard removed. Still open: `refresh-all` writes one row per round trip; the guard is per process, which matches the single-writer deployment (ADR-025); `refresh-all` stops at the first failed save | GF-C-06, GF-C-07 |
| GAP-213 | The data export (`compileDataExportArchive`) leaves out skill freshness and résumé exports, both now durable personal data. Erasure removes them. | `apps/api/src/server.ts` data export | Access request answers less than is stored | Medium | CLOSED 2026-12-02, PR #160: skill freshness and résumé exports are in the export (`packages/domain/src/settings.ts`, `apps/api/src/server.ts`); tests `tests/unit/settings-domain.test.ts`, `tests/integration/data-export-coverage.test.ts` | GF-C-13 |
| GAP-214 | The 00025 RLS policies on `skill_freshness` compare `auth.uid()` with `candidate_id`, which holds a profile id. The API connects as the owner, so nothing breaks today. | `supabase/migrations/00025*`; `storage/skill-freshness-store.ts` | Wrong policy if direct client access is ever enabled | Low | OPEN, held for the owner: a security-policy change, so AGENTS.md requires escalation. Not exploitable today: the API role has BYPASSRLS (`deploy/oracle/app-role.sql`) and the client role has no grants. Proposed fix: a new migration that drops and recreates the three `skill_freshness` policies with `EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = skill_freshness.candidate_id AND p.user_id = auth.uid())`, the join `00004` already uses | GF-C-15 |
| GAP-215 | The durability sweep covers page loads of 25 screens only: no clicks, billing off (so the paid-plan path of `PaidPlans` never runs), and not `/messages/:id`, `/verify/:hash`, `/reference/:id` or the sign-in pages. It checks that each route is classified; durability itself rests on `tests/pg`. | `tests/e2e/durability-sweep.spec.ts` | Classification gaps on actions stay unseen | Low | OPEN | GF-C-11, GF-D-04 |
| GAP-216 | The `clamav` service has no memory limit or health check, and the API waits only for `service_started`; that `clamav/clamav-debian:1.4` publishes an arm64 image is not verified here. | `deploy/*/compose.yaml` | On a small arm64 host clamd may be killed or never start; uploads then answer 503 | Medium | OPEN (owner ops, checked on the staging host; joins GAP-102) | GF-C-14, GF-D-15 |

### 2.16 Gaps found by the engineering audit, 2026-12-02

Found by the [engineering audit of 2026-12-02](../reports/ENGINEERING_AUDIT_2026-12-02.md) (`FA-` IDs) at `3e7220a`. Reproduction, fix and acceptance test for each are in that report's §4. GAP-217 and GAP-221 restate owner decisions listed in SSOT §27.8 (items 8 and 7) that had no register row.

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-217 | Anyone can sign up with `role: 'recruiter'` and then read every `recruiters_only` profile, its evidence, unverified work-history roles and `recruiters_only` portfolio projects. No organization or verification is needed. | `packages/contracts/src/index.ts:116`; `apps/api/src/server.ts:990-1028`; `packages/domain/src/profile.ts:56-57`; `server.ts:6666-6669`; `packages/domain/src/portfolio.ts:232-238` | The `recruiters_only` privacy setting protects nothing | High | CLOSED 2026-12-02 (ADR-041): recruiter-only data needs a hiring membership (`isVerifiedHiringViewer`); `tests/integration/privacy-boundaries.test.ts` | FA-01 |
| GAP-218 | Anonymous search lists `connections_only` and `recruiters_only` portfolio projects (title, project URL, id): it restates the visibility rule and skips only `private`. | `apps/api/src/search-routes.ts:236`; rule in `packages/domain/src/portfolio.ts:215` | Restricted projects are enumerable by anyone | High | CLOSED 2026-12-02: search calls `canViewPortfolioProject`; `tests/integration/privacy-boundaries.test.ts` | FA-02 |
| GAP-219 | `GET /skills/endorsements/recipients/:id` answers anonymously with every endorsement, its `endorserId` and `notes`, ignoring the recipient's profile privacy. | `apps/api/src/endorsement-routes.ts:166-190`; noted as a mismatch in `tests/security/route-authz-sweep.test.ts:106-109` | Private profiles' endorsements and endorsers are public | Medium | CLOSED 2026-12-02: the recipient's profile privacy applies; endorser and note shown only to the recipient, admins and that endorser; `tests/integration/privacy-boundaries.test.ts` | FA-03 |
| GAP-220 | Talent pools accept `connections_only` candidates the recruiter is refused and ids of people who do not exist (privacy defaults to `public`); the stealth-mode check reads a field nothing stores. | `apps/api/src/talent-pool-routes.ts:201-241`; `packages/domain/src/talent-pool-intelligence.ts:134-151`; SSOT "Stealth Mode" | Pool intelligence runs on data the recruiter may not see; stealth promised, not built | Medium | CLOSED 2026-12-02: unknown candidate 404, hidden candidate 403 unless they applied (`visibleToRecruiter` in the domain rule); stealth mode stays not built (SSOT "Stealth Mode"); `tests/integration/privacy-boundaries.test.ts` | FA-04 |
| GAP-221 | Any signed-in account can create an organization under any name and website, become its owner and post jobs as it. Organizations have no verified state. | `apps/api/src/server.ts:1933-1964`; SSOT WF-15 | Employer impersonation and fake jobs harvesting applications | High (public launch) | CLOSED for the closed beta 2026-12-02 (ADR-041): `ORGANIZATION_CREATION`, admins only when deployed; employer verification for self-serve onboarding is a later decision | FA-05 |
| GAP-222 | Password reset stores the token, then enqueues through `dispatchJob`, which swallows a failure: no email, and the request counts toward the 3-per-hour limit. Every other dispatched kind except three emails has a no-op worker handler, so GAP-041's user-visible loss is this path only. | `apps/api/src/server.ts:1220-1226`, `:455-470`; `apps/worker/src/index.ts:42-48`, `:104-128`; `packages/domain/src/auth.ts:235` | A person can be left without a reset email and blocked from asking again for an hour | Medium | CLOSED 2026-12-02: the reset email is queued directly and the token removed if queuing fails; `tests/integration/privacy-boundaries.test.ts`. The rest of GAP-041 stays with the owner | FA-06 |
| GAP-223 | Endorsement weighting looks up the endorser's evidence by user id in a map keyed by profile id, so the specialization bonus never applies. | `apps/api/src/endorsement-routes.ts:114` | Credibility weights under-count specialists | Low | CLOSED 2026-12-02: the endorser's evidence is read by profile id; `tests/integration/privacy-boundaries.test.ts` | FA-07 |
| GAP-224 | `PATCH /settings` accepts and stores `twoFactorEnabled` and an encrypted `byoAiKey`; nothing uses either. | `packages/contracts/src/index.ts:718-719`; `apps/api/src/storage/account-store.ts:170-216` | A "two-factor" switch with no effect; a third-party secret kept with no purpose | Low | PARTLY CLOSED 2026-12-02: `twoFactorEnabled` accepts only `false`. The stored `byoAiKey` stays until the AI provider decision (its encryption is tested in `tests/pg/core-persistence.test.ts`) | FA-08 |

FA-09 (199 of 298 routes have no web caller; 20 route modules none at all) is input to the GAP-040 triage and has no row of its own.

### 2.17 Verification of `main` at `6078e2e`, 2026-12-02

A clean install of `main` after PR #164 (fresh worktree, `pnpm install --frozen-lockfile`, local PostgreSQL 16), run because an external review said the latest results on `main` were unconfirmed. All green:

| Check | Result |
|---|---|
| `pnpm lint`, `pnpm typecheck` (`tsc -b` and `tsc -p tests`), `pnpm build` | pass |
| `pnpm test` (unit, integration, security) | 1,775 of 1,775 |
| `pnpm test:pg` (real PostgreSQL) | 99 of 99 on `main`; 101 of 101 with `tests/pg/privacy-sweep.test.ts` added here (ADR-044's `listDue` and `purgeExpired` queries, which PR #164 had not run against PostgreSQL) |
| `node --test scripts/tests/migration-integrity.test.mjs` | 5 of 5 |
| `pnpm test:e2e` (Playwright, Chromium) | 287 of 287 |
| GitHub CI on the merge commit | Verify and validate-compose green |

Also reviewed, with no new gap: the app database role (GAP-003 stands as recorded: `talentsphere_app` keeps `BYPASSRLS`, so the API is the only authorization layer; every SQL statement in `apps/api/src/storage/` and `packages/domain/src/background-jobs.ts` is parameterised, the one interpolated identifier being a constant table list in `portfolio-store.ts`), and lost jobs after a commit (GAP-041 stands: a crash between the write and the enqueue loses that email; the person can ask again once the re-send cooldown passes). Traceability, regenerated in [`DOC_CODE_RECONCILIATION.md`](../mindmap/quality/DOC_CODE_RECONCILIATION.md): features cited by source 58 of 173 (56 on 2026-11-30), by a passing test 66 of 173, business rules cited by source 93 of 248, journeys 3 of 28, endpoints citing no registry ID 201 of 301 (GAP-113 unchanged).

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-225 | The worker's stop deadline (8 s, under Docker's 10 s grace) is shorter than the email send timeout (20 s) and the handler timeout (30 s). A send in flight during a deploy or restart is cut, the job is redelivered after its 60 s lease, and Brevo has no idempotency key. | `apps/worker/src/index.ts:186-194`; `apps/worker/src/email/config.ts:11`; no `stop_grace_period` in `deploy/*/compose.yaml` | A duplicate verification or reference email at each deploy that lands mid-send | Low | FIXED 2026-12-02 (owner approved the compose change): the worker waits 35 s (`WORKER_STOP_DEADLINE_MS`) for its cycle and both compose files give it `stop_grace_period: 40s` (`tests/security/worker-shutdown.test.ts`). Not yet run on a host | verification 2026-12-02 |
| GAP-226 | A job claimed but not started because its lease is nearly over ("lapsed") still used an attempt; enough lapses mark it `dead` without the handler ever running. With the defaults (60 s lease, 30 s timeout) a batch is one job, so this needs a claim slower than 30 s. | `apps/worker/src/claim.ts:141-152`; claim SQL `attempts = attempts + 1` in `packages/domain/src/background-jobs.ts` | An email that is never sent, visible only as a dead job | Low | FIXED 2026-12-02 (PR #165): the worker releases an unstarted claim with `JobStore.release`, which puts the job back in the queue and gives the attempt back, fenced like `complete` (`tests/unit/worker-claim.test.ts`, `tests/pg/job-claim-fencing.test.ts`) | verification 2026-12-02 |

### 2.18 Gaps found by the specialist council review, 2026-12-02

Found by the [specialist council review of 2026-12-02](../reports/SPECIALIST_COUNCIL_2026-12-02.md) at `7e524a9`, which checked a second external review against the code. Evidence, decisions D1 to D7 and the test plan are in that report. Tracker row T-046.

| ID | Gap | Evidence | Impact | Sev | Label | Found by |
|---|---|---|---|---|---|---|
| GAP-227 | A deployed boot accepted `LOG_LEVEL=debug` or `trace`. | `packages/config/src/env.ts` (`productionConfigProblems`); `tests/unit/production-config.test.ts` | Verbose logs can carry personal data | Low | CLOSED 2026-12-02 (PR #167): the API refuses to start with either level in staging or production. Verified by CI only; not run locally. The compose default is still unpinned (owner, protected file) | Council |
| GAP-228 | Resume routes answer 403 for another person's resume and 404 for a missing one, so ids can be enumerated. `file-routes.ts` answers 404 for both. | `apps/api/src/resume-routes.ts:84-88`, `:103-107`, `:144-148`, `:189-193`, `:214-218` | Resume ids can be probed | Low | VERIFIED, open | Council |
| GAP-229 | A talent pool created or listed without `orgId` uses the user's first membership; a platform admin without one is mapped to a fixed organization id. | `apps/api/src/talent-pool-routes.ts:75-81`, `:126-132` | A person in several organizations can create or list pools in the wrong one | Low | VERIFIED, open: require `orgId` when there is more than one membership | Council |
| GAP-230 | Erasure deletes the file row, then deletes the stored object and only logs a failure. Nothing retries, so a private file can outlive the erasure. | `apps/api/src/file-routes.ts:193-203` | An erased person's upload can remain in object storage | Medium | VERIFIED, open: keep the key until the object delete succeeds, or queue the delete; no test asserts the object is removed | Council |
| GAP-231 | No object-level authorization sweep (the route sweep checks anonymous callers only); no test that a new user-keyed table is classified for erasure (the migration test lists 9 of 118 tables); redelivered email jobs reusing their idempotency key and Stripe and Brevo erasure are untested. | `tests/security/route-authz-sweep.test.ts`; `tests/unit/database-migrations.test.ts:17-30`; `apps/worker/src/index.ts:87` | "Tested" claims rest on hand-picked cases | Medium | PROPOSED: plan in the report §5 | Council |
| GAP-232 | The pnpm 11.7.0 and Fastify 5.12.5 pins are reported as affected by two advisories (UNVERIFIED), and CI has no dependency scan. | `package.json:8`; `pnpm-lock.yaml`; `.github/workflows/ci.yml` | Possible supply-chain exposure in CI and installs | Medium until the advisories are read | OWNER: every fix edits a protected file (report §6) | Council |

## 3. Roadmap

Ordered by area, then by priority inside each area. Each item names the gaps it closes, its dependencies, the modules it touches, the tests it needs and its acceptance criteria. Items marked **Owner** need Yash's approval before work starts (protected files, payments, legal, destructive migrations or production). Items without that mark can start under the standing owner authority as small draft PRs, one concern each.

The transformation plan's slices (TS-01 to TS-14) remain the product sequence; these items are the engineering hygiene that the slices run on, and several are prerequisites for TS-11 and later.

### 3.1 Critical correctness and security

| Item | Closes | Priority | Depends on | Modules | Tests required | Acceptance criteria |
|---|---|---|---|---|---|---|
| R-01 Serve security headers on the page and route health checks (**Owner**: `deploy/` is protected) | GAP-001, GAP-100 | P0 | none | `deploy/oracle/Caddyfile`, `deploy/coolify/Caddyfile` | `curl -I` check in the staging runbook | CSP ships first as `Content-Security-Policy-Report-Only`, drafted from what the bundle loads (own origin scripts, inline styles React sets, the API origin, Stripe Checkout redirects only), and is enforced after a week without reports. `curl -I https://<staging>/` then shows CSP, HSTS and Permissions-Policy; `curl https://<staging>/ready` returns API JSON and 503 when the database is stopped |
| R-02a Record how non-browser clients get a token (ADR-035, an amendment of ADR-019) | GAP-002 | P0 | none | `docs/engineering/DECISIONS.md` | none (decision record) | One mechanism chosen and written down. Recommended: a separate `POST /api/v1/auth/token` with the same rate limit as login, used by tests and scripts; rejected: content negotiation on the login route (easy to misuse from a browser). Needs no owner step: it removes exposure and does not weaken auth |
| R-02 Stop returning the session token to browser callers | GAP-002 | P0 | R-02a | `apps/api/src/server.ts` register, login, password-change and sign-out-others routes; e2e fixtures that read `token` from a body (find them with a search for `.token` under `tests/e2e/`) | `tests/integration/session-cookie.test.ts` asserts no `token` in the browser login body; a Bearer client test still obtains one through the documented path | Web login response has no `token`; API clients have a documented way to get one |
| R-03 Least-privilege database role for the API and worker (**Owner**: deploy and migration) | GAP-003 | P1 | none for the role; R-12 for the grants migration | `deploy/oracle/compose.yaml` (role created by the PostgreSQL init script, Owner), one migration that grants table privileges and sets `ALTER DEFAULT PRIVILEGES` so later tables are covered, OPERATIONS.md | Staging check `SELECT rolsuper FROM pg_roles WHERE rolname = current_user` is false | API connects as a non-superuser; migrations use a separate admin DSN |
| R-04 Make password reset fail closed without email delivery | GAP-004 | P1 | none | `server.ts` reset request handler | Integration test with deployed env and no provider: the same 202 body as a successful request, no `password_reset_tokens` row, no job, and one warn-level log naming the missing provider | Chosen: silent 202, not 503, so the response never reveals whether delivery is configured or whether the account exists. (The work-history email path answers 503 because the caller is signed in; that difference is intended.) SECURITY.md updated |
| R-05a Write admin changes and their audit row in one transaction | GAP-006 | P1 | none | `server.ts` admin routes, `storage/admin-audit-store.ts` (no schema change) | fault-injection pg test: a failed audit append leaves the change unapplied | Admin changes never commit without their audit row |
| R-05b Durable audit of auth events (**Owner**: new table and its retention) | GAP-005 | P1 | R-09b | new migration `security_audit_events` (`id`, `occurred_at`, `event`, `user_id` nullable for unknown emails, `email_hash`, `ip_hash`, `request_id`), auth routes | pg test: login success and failure, password change and reset, and sign-out-others survive a restart | `admin_audit_logs` is not reused because its `actor_id` is `TEXT NOT NULL` (`00050_admin_audit_logs.sql:6`) and a failed login for an unknown email has no actor |
| R-06 Add an IP-only login rate-limit key next to the existing IP-plus-email key | GAP-007 | P1 | none | `server.ts` login (the existing rate-limit helper; no new dependency) | integration test: 21 distinct-email logins from one IP within 15 minutes, the 21st answers 429 | Starting value 20 attempts per IP per 15 minutes, recorded in OPERATIONS.md. A hashing concurrency cap waits until a measurement shows it is needed |
| R-07 Separate file-URL key, redact `signature`, bound request ids | GAP-008 | P2 | none | `file-routes.ts`, `server.ts` logger | unit tests for key derivation, log redaction and request-id pattern | Logs show no signature; oversized request ids are replaced |
| R-08 Validate path ids with a shared UUID schema | GAP-014, GAP-045 | P1 | none | one shared param helper in `packages/contracts` built on the `z.string().uuid()` the contracts already use, replacing the private regex in `job-alert-store.ts:26`, called in each handler that reads a uuid path id (Fastify route schemas are not used anywhere, GAP-045, so this item does not introduce them) | pg tests: `GET /files/not-a-uuid/url` and the saved-search, job-alert and draft equivalents return 404 with no error-level log | 404, the same answer as an id that does not exist, so ids cannot be probed. No route passes an unvalidated id to a uuid column |
| R-09 Enforce the ADR-024 erasure clocks in the execute route and finish the scheduled executor (tracker T-002) | GAP-012 | P1 | none (ADR-024 decided the rule) | erasure routes, worker | pg test: execute inside the 14-day window is refused; the executor completes a request by day 30 | The route calls the domain rule; T-002 closed |
| R-09b Invoice and billing-event retention on erasure; retention for audit logs, reset tokens and import batches (**Owner**: legal and money) | GAP-025, GAP-026 | P1 | owner decision recorded as an ADR | migration or worker purge per the ADR | pg tests per the ADR | Each data class has a written retention and a job that enforces it |
| R-10 Record the moderation-scan and aggregate-insights decisions (the accepted-risks list for GAP-013 exists since 2026-11-30) | GAP-011 | P2 | none | `docs/quality/SECURITY.md`, CF-36 | none (documentation) | CF-36 closed with a decision; the accepted-risks list gets a review date |
| R-11 Wire or relabel the input firewall; extend the bundle secret scan (**Owner** for the CI env change) | GAP-009, GAP-010 | P2 | none | `packages/domain/src/input-security.ts`, `scripts/check-client-secrets.mjs`, `ci.yml` | CI sentinels for every server secret name in `env.ts` | Scan fails when any server secret name appears in `apps/web/dist`; SECURITY.md states the firewall's real status |

### 3.2 Data integrity and database

| Item | Closes | Priority | Depends on | Modules | Tests required | Acceptance criteria |
|---|---|---|---|---|---|---|
| R-12 Make migrations self-contained: ship the auth shim and org alias views as a numbered migration (**Owner**: migration and hosted path) | GAP-020 | P1 | none | `supabase/migrations/`, `scripts/lib/pg.mjs` | replay 00001 onward on an empty PostgreSQL with only the migration files | Chosen: a new numbered migration that creates the shim and views idempotently (`IF NOT EXISTS` / `CREATE OR REPLACE`), so existing databases are unaffected. Replay succeeds without runner-created objects |
| R-13 Bring the hosted adapter to the repository head and keep one hosted status page (**Owner**: production) | GAP-021 | P1 | R-12 | `docs/engineering/HOSTED_SUPABASE.md`, `deploy/oracle/NEW_SUPABASE_PROJECT.md` | `release-preflight --mode=schema` against hosted | One page states the hosted ledger head, equal to the latest repo migration |
| R-14 Add the missing identity foreign keys as `NOT VALID`, then validate (**Owner**: migration) | GAP-022 | P2 | orphan check query first | new migration | pg test rejects an unknown `user_id` | FKs present and validated |
| R-15 Write certificate revocations to `certificate_revocations` | GAP-024 | P2 | none | `storage/lms-store.ts` | pg test asserts a revocation row with `revoked_by` | Every revocation has an audit row |
| R-16 Harden the hosted-migration guard | GAP-029 | P1 | none | `scripts/check-new-hosted-migrations.mjs` | unit test: `00067-x.sql` and an unannotated `SECURITY DEFINER` function both fail the guard; one annotated with `-- hosted-guard: allow security-definer <reason>` passes | Guard scans every `.sql` and the new patterns. Files up to 00066, including `00047_private_data_rls_hardening.sql`, are grandfathered by number |
| R-17 Indexes for cascade paths and a job-alert uniqueness guard (**Owner**: migration) | GAP-028 | P3 | none | new migration, `job-alert-store.ts` | pg test re-publishes a job and finds one alert | `EXPLAIN` of cascade deletes uses an index |
| R-18 Restrict organisation deletion (**Owner**: product rule and migration) | GAP-027 | P3 | product decision | migration or soft delete | pg test | Deleting an organisation with applications fails or is soft |

### 3.3 Architectural restructuring

| Item | Closes | Priority | Depends on | Modules | Tests required | Acceptance criteria |
|---|---|---|---|---|---|---|
| R-20 Finish T-010: sort every ephemeral route into durable, labelled or retired, per ADR-026 and TPD-03, one module per PR (**Owner** for each retirement) | GAP-040, GAP-030 | P1 | R-23 | `durability.ts`, `parked.ts`, owning route modules | `persistence-honesty` stays green; pg tests per module made durable | No visible screen calls an unlabelled ephemeral route; the decision per module is recorded in DATABASE.md |
| R-21 Pass the idempotency key the job store already supports, and enqueue inside the existing `core-store` transaction where one exists (no new outbox component) | GAP-041 | P2 | none | `server.ts` `dispatchJob`, `storage/core-store.ts` | pg test: repeated dispatch with one key yields one row; a failed enqueue rolls back the write it belongs to | Jobs for core writes commit with them; no duplicate jobs |
| R-22 Move restated rules into `packages/domain` and use one role predicate per class | GAP-042, GAP-043 | P2 | none | listed route modules, `packages/domain` | one unit test per moved rule | Routes contain no threshold comparisons or role-string literals |
| R-23 Fix durability labels on admin, export and erasure routes | GAP-046 | P1 | none | `durability.ts` | pg test asserts no ephemeral header on those routes | Header matches storage behaviour |
| R-24 One logger and redact policy (use `packages/observability` in the API or retire it) | GAP-044 | P3 | none | `server.ts`, `packages/observability` | test that the redact list covers authorization, cookie, password and token | One redact list |
| R-25 Continue the server split (TS-12, ADR-022) one module per PR | none new | P3 | none | `server.ts` | existing tests | As planned in T-031 |

### 3.4 Missing product functionality (wedge first)

| Item | Closes | Priority | Depends on | Modules | Tests required | Acceptance criteria |
|---|---|---|---|---|---|---|
| R-30 Candidate offer accept and decline (**Owner**: domain transition rule) | GAP-050 | P1 | owner rule | `packages/domain/src/applications.ts`, ApplicationsPage, notifications | domain unit test; e2e J-02 to "offer accepted" | J-02 reaches its terminal state through the candidate |
| R-31 First-run checklist on the dashboard | GAP-052 | P2 | none | DashboardPage | e2e new-candidate run | The next step is shown until evidence, goal and a job view exist |
| R-32 Application draft autosave | GAP-053 | P2 | none | JobDetailPage | e2e: type, reload, text restored; cleared after apply | No cover-letter loss on reload |
| R-33 Deployable uploads: ClamAV and object storage in compose, then an upload screen (**Owner**: deploy) | GAP-054 | P2 | none (reviewed with R-01, since both change `deploy/`) | `deploy/`, `file-routes.ts`, new screen | staging upload returns 201 `clean` and survives a container recreate | Uploads work in staging |
| R-34 Recruiter sourcing and interview UI, after the wedge journeys pass | GAP-051, GAP-055 | P3 | R-40, R-60 | new screens over existing APIs | e2e J-03 with sourcing | Documented in APP_FLOW first |

### 3.5 UI and UX

| Item | Closes | Priority | Depends on | Modules | Tests required | Acceptance criteria |
|---|---|---|---|---|---|---|
| R-40 Read the durability header in `apiJson` and show one shared notice | GAP-060 | P0 | R-23 | `apps/web/src/lib/api.ts`, new component, `exposedHeaders: ['x-talentsphere-durability']` in the `@fastify/cors` registration (`server.ts:503-506`) so it is readable cross-origin | unit test with a stubbed header; e2e on the Career readiness screen and on Network search (the ephemeral screens GAP-060 names); copy: "This part of TalentSphere is a preview. What you enter here is not saved yet." shown above the page content | Every screen with an ephemeral response shows the notice; durable screens show none; hand-written notices removed |
| R-41 Make every mounted route reachable by pointer, or hide it (**Owner**: which routes stay) | GAP-061 | P1 | product call on which routes stay | `Layout.tsx` | e2e clicks to each route at 375 px and 1280 px | No palette-only or orphan routes |
| R-42 Honest pricing page and Stripe return handling (**Owner**: payment copy) | GAP-062 | P1 when Stripe is on | none | CheckoutPage, PaidPlans | e2e with `?checkout=success` | Copy depends on `checkoutEnabled`; confirmation shown |
| R-43 Standard error and empty states with retry and request id | GAP-063, GAP-064 | P2 | none | listed pages | e2e with stubbed 500s | Every listed load shows error plus Retry |
| R-44 Land the service-worker app shell (T-009) | GAP-065 | P2 | none | `apps/web/public/sw.js`, `pwa.ts` | e2e offline reload shows the shell | Offline shell works; ARCHITECTURE §15 updated |
| R-45 Token and copy clean-up | GAP-066, GAP-067 | P3 | none | `packages/ui/src/tokens.ts`, `layout.css`, NotFoundPage | visual check | Missing tokens added; no hard-coded support address |

### 3.6 Backend and API

| Item | Closes | Priority | Depends on | Modules | Tests required | Acceptance criteria |
|---|---|---|---|---|---|---|
| R-50 Fastify timeouts and boot checks for `TRUST_PROXY` in deployed modes | GAP-070, GAP-072 | P2 | none | `server.ts`, `packages/config/src/env.ts` | unit tests for the boot refusal | Starting values: `connectionTimeout` 10 s, `requestTimeout` 30 s, `keepAliveTimeout` 5 s (above Caddy's idle default is not needed for a same-host proxy). Deployed boot refuses without `TRUST_PROXY` when behind a proxy; values documented in OPERATIONS.md |
| R-51 Remove or mark the 13 unused settings | GAP-071 | P3 | none | `packages/config/src/env.ts` | none | Every schema key has a reader or a "reserved" comment |

### 3.7 Testing and quality

| Item | Closes | Priority | Depends on | Modules | Tests required | Acceptance criteria |
|---|---|---|---|---|---|---|
| R-60 Browser journeys to their end states: J-03 (recruiter) now, J-02 (candidate) after R-30 | GAP-080 | P1 | R-30 for J-02 only | `tests/e2e/` | the journeys themselves | Both journeys pass in a browser from sign-up to hire |
| R-61 Unit tests for access predicates and redaction | GAP-081 | P1 | none | `tests/unit/` | allow and deny per role | Each listed function has allow, deny or redaction assertions |
| R-62 Widen the accessibility and performance gates; add coverage and dependency scanning (**Owner** for CI changes and for adding an axe dev dependency to `package.json`) | GAP-082, GAP-103 | P2 | none | `tests/e2e/`, `ci.yml` | axe on all routes | All routes audited; CI shows audit and scan steps, a top-level `permissions: contents: read` block, and `docker compose config` for all three compose files |
| R-63 Fix wrong feature and rule tags in tests | GAP-083 | P3 | none | listed tests | guard test lists no unknown IDs | Tags match the registries |
| R-64 Document the build-before-test prerequisite; drop the two missing include folders (**Owner**: `vitest.config.ts`) | GAP-084 | P3 | none | TESTING.md, `vitest.config.ts` | clean-checkout run | Procedure written and passing |
| R-65 A generic per-migration RLS and grant rule | GAP-085 | P3 | none | `tests/unit/database-migrations.test.ts` | the test itself | All 66 files checked, exceptions listed |

### 3.8 Performance and scalability

| Item | Closes | Priority | Depends on | Modules | Tests required | Acceptance criteria |
|---|---|---|---|---|---|---|
| R-70 Size trigger for moving hydrated reads to SQL | GAP-090 | P3 | none | `core-store.ts`, OPERATIONS.md | none until the trigger fires | A row-count threshold is written down and checked by the operational preflight |

### 3.9 Deployment and operations

| Item | Closes | Priority | Depends on | Modules | Tests required | Acceptance criteria |
|---|---|---|---|---|---|---|
| R-71 Carry out ADR-025's nightly backups and monthly restore drill (tracker T-004), adding encryption and an off-host copy (**Owner**: production) | GAP-101 | P0 (gate for real users) | none; the owner sets the RPO and RTO numbers | `deploy/oracle/` | restore drill on a separate host | RPO and RTO written; drill recorded with timestamps |
| R-72 Slim image, health checks, log rotation and limits (**Owner**: deploy) | GAP-102 | P2 | none | `Dockerfile`, compose files | `docker inspect` checks | ADR-030's rotation claim becomes true |
| R-73 Alert wiring: scheduled operational preflight with a dead-man ping and log-based alerts (**Owner**: `deploy/` and the alerting service; ADR-030 lists the free-tier picks to choose from) | GAP-104 | P1 | R-01 | `scripts/release-preflight.mjs`, OPERATIONS.md | a deliberate worker stop alerts within 5 minutes in staging | Evidence recorded |

### 3.10 Maintenance and documentation

| Item | Closes | Priority | Depends on | Modules | Tests required | Acceptance criteria |
|---|---|---|---|---|---|---|
| R-80 Re-audit `06-route-authorization.md` and `01-inventory-and-coverage.md` against current code | GAP-111 | P2 | none | `docs/system-model/` | none | Every P/M label equals `durability.ts`; every cited line exists |
| R-81 Re-check the 2026-10-21 feature status per feature as each slice lands; retire the report once every non-deprecated row has a current status | GAP-110 | P2 | none | `docs/reports/`, audit report §3 | none | No feature row older than its last code change |
| R-82 Delete or document dead scaffolding (**Owner** for `deploy/`) | GAP-112 | P3 | none | listed files | none | Each item removed or documented |
| R-83 Add registry IDs to route-module headers as modules move (ADR-022 PRs) | GAP-113 | P3 | R-25 | route modules | mind map regeneration | Endpoints citing no registry ID fall below 100 |

## 4. Gaps closed by this audit (documentation only)

| ID | Gap | Fixed in |
|---|---|---|
| GAP-200 | The mind map's route scanner read only `server.ts` and `billing-stripe.ts`, so after the ADR-022 split it found 109 of 301 routes; the generated map still described `9b3032f`. | `docs/mindmap/tools/extract.py` and companions; map regenerated at `466ba74` with fresh test results |
| GAP-201 | API_CONTRACTS.md said routes live only in `server.ts` and `billing-stripe.ts`, missed the 7 import routes and the reset and password rate limits, had 23 malformed table rows and the wrong schema for `PUT /goals/mine`. | `docs/engineering/API_CONTRACTS.md` |
| GAP-202 | ARCHITECTURE §12 still said organisation actions accept any membership (fixed by ADR-032), and §4 said the API uses `packages/observability`. | `docs/ARCHITECTURE.md` |
| GAP-203 | SECURITY.md claimed CSP for "both deployed environments" (only API JSON gets it), said nothing about the cookie session, CSRF header, reset flow or file pipeline, and overstated the billing-table lockdown. | `docs/quality/SECURITY.md` |
| GAP-204 | OPERATIONS.md overstated boot enforcement, omitted `/ready` and the file-storage settings, and described AI flag parsing that no longer exists. | `docs/quality/OPERATIONS.md` |
| GAP-205 | DATABASE.md said 56 migrations and 112 tables, had garbled `?` arrows, and two stale durability and erasure sentences; there was no hand-checked ERD. | `docs/engineering/DATABASE.md` |
| GAP-206 | TESTING.md reported a baseline from `9b3032f` and a six-step CI list (CI has 13 steps). | `docs/quality/TESTING.md` |
| GAP-207 | APP_FLOW.md missed four routes and called Portfolio and Network ephemeral (both durable). | `docs/experience/APP_FLOW.md` |
| GAP-208 | The ADR file's status line stopped at ADR-031; FEATURE_REGISTRY sent readers only to the stale 2026-10-21 status; CLAUDE.md and AGENTS.md did not name a rule to read the canonical docs first. | `docs/engineering/DECISIONS.md`, `docs/registries/FEATURE_REGISTRY.md`, `CLAUDE.md`, `AGENTS.md` |

## 5. Phase-2 handoff

### 5.1 What to implement first

1. **Honesty and safety, no owner step needed:** R-23 (labels), then R-40 (durability notice); R-02a then R-02 (no token in browser bodies); R-04 (reset fails closed); R-08 (UUID params); R-05a (admin change and audit in one transaction); R-16 (migration guard); R-09 (enforce ADR-024 erasure clocks); R-60 for J-03. Each is one small PR with its own tests.
2. **Owner steps to request together in one card:** R-01 (Caddy headers and health routing), R-71 (backups), R-03 (least-privilege role), R-12 and R-13 (self-contained migrations and the hosted path), R-09b (invoice and data retention, including the audit retention R-05b needs), R-05b (auth audit table), R-30 (offer accept and decline rule), R-41 and R-42 (product calls).
3. **Journey proof:** the J-02 half of R-60 after R-30, so both journeys pass in a browser end to end.
4. **Then** the remaining P1 items, then the transformation plan's next slices (TS-11 import v2 needs R-33 uploads and R-01).

### 5.2 Dependencies and sequencing

```mermaid
flowchart LR
  R23["R-23 durability labels"] --> R40["R-40 durability notice"]
  R23 --> R20["R-20 finish T-010"]
  R02a["R-02a token decision"] --> R02["R-02 no token in browser bodies"]
  R01["R-01 headers and /ready (owner)"] --> R73["R-73 alerts (owner)"]
  R12["R-12 self-contained migrations (owner)"] --> R13["R-13 hosted to repo head (owner)"]
  R12 --> R03["R-03 least-privilege role (owner)"]
  R30["R-30 offer accept/decline (owner rule)"] --> R60["R-60 J-02 and J-03 in a browser"]
  R60 --> R34["R-34 sourcing and interview UI"]
  R40 --> R34
  R33["R-33 uploads (owner)"] --> TS11["TS-11 import v2"]
  R01 --> TS11
  R25["R-25 server split"] --> R83["R-83 registry IDs in modules"]
```

### 5.3 Database migration considerations

- Migrations are immutable and checksummed (`scripts/lib/migration-integrity.mjs`); every change is a new numbered file. Never edit 00001-00066.
- New foreign keys go in as `NOT VALID`, then `VALIDATE CONSTRAINT` after an orphan check, so existing rows do not block deploy.
- Any migration must pass `scripts/check-new-hosted-migrations.mjs` (harden it first, R-16) and, once R-13 has brought the hosted adapter to the head, be added to it in the same PR.
- Destructive changes (drops, cascades, retention purges) need the owner first.

### 5.4 Risks and blockers

| Risk | Effect | Mitigation |
|---|---|---|
| Owner items wait | P0 operations work (R-01, R-71) blocks a real-user pilot | Ask for all owner items in one decision card |
| Server split continues in parallel | Line numbers in this register drift | Cite by function name when line numbers move; regenerate the mind map after each batch of merges |
| Ephemeral modules grow before T-010 closes | More data loss surfaces | TPD-03: no new visible screen on an ephemeral endpoint |
| Hosted database state is unknown | Booting against it may fail | Treat hosted as not ready until R-13 |

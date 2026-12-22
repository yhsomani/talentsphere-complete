# TalentSphere — Technical & Data Architecture Reference

> **Frozen snapshot, maintained by hand.** Written from the mind-map data of 2026-12-17 to 2026-12-21; its counts and statuses are not current. Use [ARCHITECTURE](../../../ARCHITECTURE.md), [API_CONTRACTS](../../../engineering/API_CONTRACTS.md) and [DATABASE](../../../engineering/DATABASE.md) for the system as built.

**Source basis:** [`../ARCHITECTURE.md`](../../../ARCHITECTURE.md), [`../engineering/DATABASE.md`](../../../engineering/DATABASE.md), [`../engineering/API_CONTRACTS.md`](../../../engineering/API_CONTRACTS.md), [`apps/web/src/App.tsx`](../../../../apps/web/src/App.tsx), [`apps/api/src/durability.ts`](../../../../apps/api/src/durability.ts), [`apps/api/src/parked.ts`](../../../../apps/api/src/parked.ts), [`apps/worker/src/index.ts`](../../../../apps/worker/src/index.ts), [`supabase/migrations/`](../../../../supabase/migrations/).

---

## 0. Technical Topology & Durability Flow (Mermaid v11)

### 0.1 Monorepo Runtime Topology

```mermaid
flowchart LR
  Browser["Browser / PWA (apps/web: 33 Pages, sw.js)"] --> Caddy["Caddy Edge Proxy (CSP, HSTS, /ready, /health)"]
  Caddy --> Api["Fastify API (apps/api: server.ts + 34 *-routes.ts + billing-stripe.ts)"]
  Api --> Contracts["@talentsphere/contracts (Zod + isUuid)"]
  Api --> Domain["@talentsphere/domain (55 Pure Modules)"]
  Api --> Config["@talentsphere/config (Env & Boot Guards)"]
  Api --> Obs["@talentsphere/observability (Redacted Logger)"]
  Browser --> Contracts
  Browser --> Ui["@talentsphere/ui (Design Tokens)"]
  Api --> Storage["25 Storage Modules (apps/api/src/storage/*.ts)"]
  Storage --> Pg["PostgreSQL (118 Unique Tables / 68 Migrations)"]
  Api -->|"Enqueue background_jobs"| Pg
  Pg -->|"SKIP LOCKED Claim (60s lease)"| Worker["Async Worker (apps/worker: 10 files)"]
  Worker --> Domain
  Worker --> Obs
  Worker --> Brevo["Brevo Email API (or DEV OUTBOX)"]
  Api --> Stripe["Stripe Gateway (stripe-gateway.ts)"]
  Api --> ClamAV["ClamAV clamd (TCP INSTREAM)"]
  Api --> ObjStore["Object Storage (Local / S3-compatible)"]
```

### 0.2 Core Career Loop & Durability Boundary (`300` Registrations / `297` Unique Pairs)

```mermaid
flowchart TB
  Req["API Request (/api/v1/* - 300 registrations / 297 unique pairs)"]
  Req -->|"180 DURABLE_ROUTES"| Dur["Pg* Stores (Write-through + CoreOp persist)"]
  Dur --> PgDB["PostgreSQL (118 unique tables)"]
  Req -->|"12 STATELESS_ROUTES"| Stat["Stateless Compute (/health, /ready, /search, /readiness, /code)"]
  Req -->|"2 Intentional Ephemeral"| Eph["In-Memory Snapshot (POST /settings/export, GET /ai/usage)"]
  Req -->|"121 PARKED_ROUTES across 9 keys"| Parked["parked.ts Feature Gate"]
  Parked -->|"Disabled in deploy (default)"| Four04["HTTP 404 Not Found"]
  Parked -->|"Enabled (12 interview + 5 salary PG; rest Memory)"| FlagOn["Route Handler"]
  Dur -->|"Commit + dispatchJob"| Jobs["background_jobs (46 DISPATCH_EVENT_KINDS)"]
  Jobs -->|"3 Email Kinds"| Email["Brevo / DEV OUTBOX"]
  Jobs -->|"43 Event Kinds"| Ack["Durable Event Record (recordEvent)"]
```

---

## 1. Workspace Packages (`packages/*` — All 6)

Enforced by [`scripts/check-architecture.mjs`](../../../../scripts/check-architecture.mjs) and [`scripts/lib/architecture-rules.mjs`](../../../../scripts/lib/architecture-rules.mjs): `packages/*` never import `apps/*`; `contracts` never imports `domain`, `fastify`, `pg`, or `stripe`; `domain` never imports frameworks, `zod`, `@aws-sdk/*`, or `pg`; only `apps/api/src/storage/` and `apps/worker/src/` may import `pg`; only `apps/api/src/stripe-gateway.ts` may import `stripe`.

| Package | NPM Name | Responsibility & Key Files | Status |
| --- | --- | --- | --- |
| [`packages/config`](../../../../packages/config) | `@talentsphere/config` | Typed env parsing, `productionConfigProblems()` boot guards (`env.ts`) | `VERIFIED` (`tests/unit/production-config.test.ts`) |
| [`packages/contracts`](../../../../packages/contracts) | `@talentsphere/contracts` | Shared Zod request/response schemas & `isUuid` (`index.ts`; independent of `domain`/servers per `check-architecture.mjs`) | `VERIFIED` (`tests/unit/contract-partial-updates.test.ts`) |
| [`packages/domain`](../../../../packages/domain) | `@talentsphere/domain` | Pure domain business rules across 55 modules (`auth`, `jobs`, `applications`, `lms`, `work-history-graph`, `background-jobs`, etc.; no `fastify`/`pg`/`stripe`/`zod` imports) | `VERIFIED` (`tests/unit/*-domain.test.ts`) |
| [`packages/observability`](../../../../packages/observability) | `@talentsphere/observability` | Structured logger (`logger.ts`) and audit helpers (`audit.ts`) sharing `LOG_REDACT_PATHS` (`GAP-044`) | `VERIFIED` (API & worker logging) |
| [`packages/testing`](../../../../packages/testing) | `@talentsphere/testing` | Shared test data factories (`factories.ts`) used by Vitest suites | `VERIFIED` (test harness support) |
| [`packages/ui`](../../../../packages/ui) | `@talentsphere/ui` | Design tokens (`colors`, `spacing`, `radius`, `typography`, `zIndex`, `motion`, `breakpoints` in `tokens.ts`), enforced against `apps/web` by `design-token-colors.test.ts` (`GAP-066`) | `VERIFIED` (`tests/unit/design-token-colors.test.ts`) |

---

## 2. Web Application (`apps/web/src/pages/*.tsx` — All 33 Pages)

Mounted in [`apps/web/src/App.tsx`](../../../../apps/web/src/App.tsx) (`34` `<Route>` entries: `1` `<Layout />` parent + `33` child routes — `12` public routes, `20` `RequireAuth`-guarded routes, `1` catch-all `*` route). Note: `LandingPage.tsx` maps to `F-02` and auth pages (`LoginPage.tsx`, `SignUpPage.tsx`, `ForgotPasswordPage.tsx`, `ResetPasswordPage.tsx`) map to `F-01` (fixing the prior incorrect `F-01..F-05` label).

| Page Component (`apps/web/src/pages/`) | Route (`App.tsx`) | Guard | Domain | Mapped Features | Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| [`AdminPage.tsx`](../../../../apps/web/src/pages/AdminPage.tsx) | `/admin` | RequireAuth | `D10` | `F-17`, `F-35` | `VERIFIED` | Platform admin users, feature flags, audit logs & diagnostics (`T-069`) |
| [`ApplicationsPage.tsx`](../../../../apps/web/src/pages/ApplicationsPage.tsx) | `/applications` | RequireAuth | `D5` | `F-04`, `F-06` | `VERIFIED` | Candidate applications & offer accept/decline (`ADR-036`, `GAP-050`) |
| [`AssessmentsPage.tsx`](../../../../apps/web/src/pages/AssessmentsPage.tsx) | `/assessments` | RequireAuth | `D4` | `F-08` | `VERIFIED` | Challenges arena (`00004`, `00063`; simulated runner pending `T-013`) |
| [`CareerPage.tsx`](../../../../apps/web/src/pages/CareerPage.tsx) | `/career` | RequireAuth | `D2` | `F-91`, `F-123` | `VERIFIED` | Stateless career readiness & durable skill freshness (`00025`) |
| [`CheckoutPage.tsx`](../../../../apps/web/src/pages/CheckoutPage.tsx) | `/checkout` | Public | `D10` | `F-16` | `VERIFIED` | Plan & Stripe checkout (`BILLING_MODE=disabled` default; `GAP-062` copy open) |
| [`ConversationPage.tsx`](../../../../apps/web/src/pages/ConversationPage.tsx) | `/messages/:id` | RequireAuth | `D7` | `F-10` | `VERIFIED` | Thread conversation view (`GAP-282` non-retryable 403/404) |
| [`CoursePage.tsx`](../../../../apps/web/src/pages/CoursePage.tsx) | `/learning/:id` | RequireAuth | `D3` | `F-07`, `F-52` | `CONFLICTED` | Lesson player, completion & certificate link (`GAP-285`, `T-033`) |
| [`DashboardPage.tsx`](../../../../apps/web/src/pages/DashboardPage.tsx) | `/dashboard` | RequireAuth | `D10` | `F-03` | `VERIFIED` | Role-adaptive dashboard & onboarding checklist (`GAP-052`, `GAP-055`) |
| [`EvidencePage.tsx`](../../../../apps/web/src/pages/EvidencePage.tsx) | `/evidence` | RequireAuth | `D2` | `F-94`, `F-96`, `F-162` | `VERIFIED` | Evidence claims, work history & referee requests (`T-052`, `GAP-283`) |
| [`ForgotPasswordPage.tsx`](../../../../apps/web/src/pages/ForgotPasswordPage.tsx) | `/forgot-password` | Public | `D1` | `F-01` | `CONFLICTED` | Password reset email request (`T-029`, `GAP-004` fail-closed) |
| [`GoalPage.tsx`](../../../../apps/web/src/pages/GoalPage.tsx) | `/goal` | RequireAuth | `D2` | `F-95` | `VERIFIED` | Target-role career goal & live skill gap (`T-032`, `ADR-034`, `00066`) |
| [`HiringJobPage.tsx`](../../../../apps/web/src/pages/HiringJobPage.tsx) | `/hiring/jobs/:id` | RequireAuth | `D5` | `F-06` | `VERIFIED` | ATS applicant pipeline & verification seals (`GAP-289`, `ADR-038`) |
| [`HiringPage.tsx`](../../../../apps/web/src/pages/HiringPage.tsx) | `/hiring` | RequireAuth | `D5` | `F-05`, `F-56` | `VERIFIED` | Organization dashboard & job posting studio (`ADR-032`, `T-028`) |
| [`ImportPage.tsx`](../../../../apps/web/src/pages/ImportPage.tsx) | `/import` | RequireAuth | `D1 / D10` | `F-12`, `F-64` | `VERIFIED` | JSON Resume & CSV import v1 review/commit/undo (`T-027`, `ADR-033`) |
| [`JobDetailPage.tsx`](../../../../apps/web/src/pages/JobDetailPage.tsx) | `/jobs/:id` | Public (apply requires session) | `D5` | `F-04`, `F-25`, `F-36` | `CONFLICTED` | Job detail, match explain, autosave draft (`T-061`, `T-097`; `GAP-267` open) |
| [`JobsPage.tsx`](../../../../apps/web/src/pages/JobsPage.tsx) | `/jobs` | Public | `D5` | `F-04`, `F-32` | `CONFLICTED` | Job search, filters, saved searches (`GAP-290` `BR-15` cooldown conflict) |
| [`LandingPage.tsx`](../../../../apps/web/src/pages/LandingPage.tsx) | `/` | Public | `D10` | `F-02` | `VERIFIED` | Marketing entry page & hero CTAs (`GAP-288`) |
| [`LearningPage.tsx`](../../../../apps/web/src/pages/LearningPage.tsx) | `/learning` | RequireAuth | `D3` | `F-07`, `F-67` | `CONFLICTED` | Course catalog & enrollments (`BR-091` 5 vs 3 lessons `T-038`) |
| [`LoginPage.tsx`](../../../../apps/web/src/pages/LoginPage.tsx) | `/login` | Public | `D1` | `F-01` | `CONFLICTED` | Cookie sign-in (`T-029`, `GAP-292` 20s deadline; `SSOT ADR-001` conflict) |
| [`MessagesPage.tsx`](../../../../apps/web/src/pages/MessagesPage.tsx) | `/messages` | RequireAuth | `D7` | `F-10` | `VERIFIED` | Direct message threads list (`00006`) |
| [`NetworkPage.tsx`](../../../../apps/web/src/pages/NetworkPage.tsx) | `/network` | RequireAuth | `D6 / D10` | `F-09`, `F-34` | `VERIFIED` | Connections & people search (`T-006`, `GAP-249`, `00057`) |
| [`NotFoundPage.tsx`](../../../../apps/web/src/pages/NotFoundPage.tsx) | `*` | Public (catch-all 404) | `D10` | `F-21` | `VERIFIED` | 404 page with `<meta name="robots" content="noindex">` (`T-064`) |
| [`NotificationsPage.tsx`](../../../../apps/web/src/pages/NotificationsPage.tsx) | `/notifications` | RequireAuth | `D7` | `F-14` | `VERIFIED` | In-app notifications & mark-read (`00007`, `00044`) |
| [`PortfolioPage.tsx`](../../../../apps/web/src/pages/PortfolioPage.tsx) | `/portfolio` | RequireAuth | `D1` | `F-26` | `VERIFIED` | Portfolio projects (`00011`; `J-01` evidenceIds & `GAP-264` probe open) |
| [`PrivacyPage.tsx`](../../../../apps/web/src/pages/PrivacyPage.tsx) | `/privacy` | Public | `D1` | `F-15` | `VERIFIED` | Privacy notice (`route-smoke.spec.ts`, `accessibility-axe.spec.ts`) |
| [`ProfilePage.tsx`](../../../../apps/web/src/pages/ProfilePage.tsx) | `/profile` | RequireAuth | `D1` | `F-12`, `F-15` | `VERIFIED` | Profile editor, data export & account deletion (`T-051`, `ADR-024`) |
| [`ReferencePage.tsx`](../../../../apps/web/src/pages/ReferencePage.tsx) | `/reference/:id` | Public (`#token` fragment) | `D2` | `F-94` | `VERIFIED` | Referee verification form (`GAP-294` 20s deadline + masked 5xx) |
| [`ResetPasswordPage.tsx`](../../../../apps/web/src/pages/ResetPasswordPage.tsx) | `/reset-password` | Public | `D1` | `F-01` | `CONFLICTED` | Single-use token confirmation (`00058_password_reset_tokens.sql`) |
| [`ResumesPage.tsx`](../../../../apps/web/src/pages/ResumesPage.tsx) | `/resumes` | RequireAuth | `D1` | `F-13` | `VERIFIED` | Resume builder, exports & file upload (`ADR-038`, `ADR-039`, `00009`, `00059`) |
| [`SettingsPage.tsx`](../../../../apps/web/src/pages/SettingsPage.tsx) | `/settings` | RequireAuth | `D1` | `F-15`, `F-60` | `VERIFIED` | Privacy, AI consent & erasure status (`GAP-224`, `GAP-253`) |
| [`SignUpPage.tsx`](../../../../apps/web/src/pages/SignUpPage.tsx) | `/signup` | Public | `D1` | `F-01` | `CONFLICTED` | Registration (`GAP-293` sync submit guard; `T-065` duplicate-email deferred) |
| [`TermsPage.tsx`](../../../../apps/web/src/pages/TermsPage.tsx) | `/terms` | Public | `D1` | `F-15` | `VERIFIED` | Terms of service (`route-smoke.spec.ts`, `accessibility-axe.spec.ts`) |
| [`VerifyPage.tsx`](../../../../apps/web/src/pages/VerifyPage.tsx) | `/verify/:hash` | Public | `D1 / D3` | `F-52` | `VERIFIED` | Public certificate & evidence proof verification (`00021`, `00062`) |

---

## 3. API Application (`apps/api` — 36 Route Modules, Durability Split & 25 Storage Modules)

### 3.1 Route Registration & Durability Totals (`durability.ts` & `parked.ts`)

- **Total endpoint registrations:** `300` route registrations (`297` unique `METHOD /path` pairs) across `server.ts` (`101`), `billing-stripe.ts` (`3`), and `34` `*-routes.ts` modules (`196`) = **`36` route-defining modules**.
- **`DURABLE_ROUTES` (`apps/api/src/durability.ts`):** **`180`** routes backed by PostgreSQL stores (`VERIFIED` in `tests/security/core-authz.test.ts` & `tests/pg/concurrency.test.ts`).
- **`STATELESS_ROUTES` (`apps/api/src/durability.ts`):** **`12`** stateless routes (`/health`, `/ready`, `/api/v1/health`, `/api/v1/billing/plans`, `POST /api/v1/career/milestones/readiness`, `GET /api/v1/admin/health-diagnostics`, `GET /api/v1/search{,/autocomplete,/commands}`, `POST /api/v1/moderation/scan`, `POST /api/v1/interviews/assessments/:id/code`, `GET /api/v1/internal/worker-jobs`).
- **Intentional Ephemeral Routes:** **`2`** active routes carry `x-talentsphere-durability: ephemeral` on purpose: `POST /api/v1/settings/export` (snapshot includes in-memory modules) and `GET /api/v1/ai/usage` (when `BILLING_MODE=stripe`).
- **`PARKED_ROUTES` (`apps/api/src/parked.ts`):** **`121`** route entries across **`9` `PARKED_FEATURES` keys** (`404` when disabled in deployed environments; `tests/integration/parked-features.test.ts`). Note: `12` durable interview routes (`interview-routes.ts`) and `5` durable salary routes (`salary-routes.ts`) remain listed in `PARKED_ROUTES` under `FEATURE_HIRING_EXTRAS` / `FEATURE_MARKET_INSIGHTS` until UI & owner flags enable them (`GAP-255`, `GAP-256`).

| `PARKED_FEATURES` Key (`apps/api/src/parked.ts`) | Route Entries | Persistence When Enabled |
| --- | ---: | --- |
| `FEATURE_BEHAVIORAL_SCORING` | 8 | In-memory (process-local Maps) |
| `FEATURE_REPUTATION` | 20 | In-memory (process-local Maps) |
| `FEATURE_GAMIFICATION` | 5 | In-memory (process-local Maps) |
| `FEATURE_MARKET_INSIGHTS` | 17 | In-memory (5 salary routes PG-backed) |
| `FEATURE_HIRING_EXTRAS` | 46 | In-memory (12 interview routes PG-backed; `/code` stateless) |
| `FEATURE_COMMUNITY` | 15 | In-memory (process-local Maps) |
| `FEATURE_AI_ASSISTANT` | 5 | In-memory (process-local Maps) |
| `FEATURE_PRODUCT_ANALYTICS` | 3 | In-memory (process-local Maps) |
| `FEATURE_SEARCH_HISTORY` | 2 | In-memory (process-local Maps) |

### 3.2 Complete API Route Modules (34 `*-routes.ts` + `server.ts` + `billing-stripe.ts`)

| File (`apps/api/src/`) | Registrations | Durable | Stateless | Parked | Classification & Notes |
| --- | ---: | ---: | ---: | ---: | --- |
| [`activity-routes.ts`](../../../../apps/api/src/activity-routes.ts) | 5 | 0 | 0 | 5 | Ephemeral / Parked (`5` under `FEATURE_REPUTATION`) |
| [`ai-routes.ts`](../../../../apps/api/src/ai-routes.ts) | 5 | 0 | 0 | 4 | Ephemeral / Parked (`4` under `FEATURE_AI_ASSISTANT`) |
| [`alumni-routes.ts`](../../../../apps/api/src/alumni-routes.ts) | 11 | 0 | 0 | 11 | Ephemeral / Parked (`11` under `FEATURE_COMMUNITY`) |
| [`analytics-routes.ts`](../../../../apps/api/src/analytics-routes.ts) | 3 | 0 | 0 | 3 | Ephemeral / Parked (`3` under `FEATURE_PRODUCT_ANALYTICS`) |
| [`application-draft-routes.ts`](../../../../apps/api/src/application-draft-routes.ts) | 5 | 5 | 0 | 0 | Durable (`5` in `DURABLE_ROUTES`) |
| [`application-feedback-routes.ts`](../../../../apps/api/src/application-feedback-routes.ts) | 6 | 0 | 0 | 6 | Ephemeral / Parked (`6` under `FEATURE_HIRING_EXTRAS`) |
| [`behavioral-discovery-routes.ts`](../../../../apps/api/src/behavioral-discovery-routes.ts) | 3 | 0 | 0 | 3 | Ephemeral / Parked (`3` under `FEATURE_BEHAVIORAL_SCORING`) |
| [`career-trajectory-routes.ts`](../../../../apps/api/src/career-trajectory-routes.ts) | 6 | 0 | 1 | 5 | Stateless (`1`) + Parked (`5`, `FEATURE_BEHAVIORAL_SCORING, FEATURE_MARKET_INSIGHTS`) |
| [`challenge-routes.ts`](../../../../apps/api/src/challenge-routes.ts) | 5 | 5 | 0 | 0 | Durable (`5` in `DURABLE_ROUTES`) |
| [`connection-routes.ts`](../../../../apps/api/src/connection-routes.ts) | 6 | 6 | 0 | 0 | Durable (`6` in `DURABLE_ROUTES`) |
| [`employer-reputation-routes.ts`](../../../../apps/api/src/employer-reputation-routes.ts) | 4 | 0 | 0 | 4 | Ephemeral / Parked (`4` under `FEATURE_REPUTATION`) |
| [`endorsement-routes.ts`](../../../../apps/api/src/endorsement-routes.ts) | 4 | 0 | 0 | 4 | Ephemeral / Parked (`4` under `FEATURE_COMMUNITY`) |
| [`file-routes.ts`](../../../../apps/api/src/file-routes.ts) | 5 | 5 | 0 | 0 | Durable (`5` in `DURABLE_ROUTES`) |
| [`gamification-routes.ts`](../../../../apps/api/src/gamification-routes.ts) | 4 | 0 | 0 | 4 | Ephemeral / Parked (`4` under `FEATURE_GAMIFICATION`) |
| [`import-routes.ts`](../../../../apps/api/src/import-routes.ts) | 7 | 7 | 0 | 0 | Durable (`7` in `DURABLE_ROUTES`) |
| [`instructor-reputation-routes.ts`](../../../../apps/api/src/instructor-reputation-routes.ts) | 5 | 0 | 0 | 5 | Ephemeral / Parked (`5` under `FEATURE_REPUTATION`) |
| [`interview-routes.ts`](../../../../apps/api/src/interview-routes.ts) | 13 | 12 | 1 | 13 | Durable PG store (`12` durable, `1` stateless) + Parked (`FEATURE_HIRING_EXTRAS`) |
| [`job-template-routes.ts`](../../../../apps/api/src/job-template-routes.ts) | 7 | 0 | 0 | 7 | Ephemeral / Parked (`7` under `FEATURE_HIRING_EXTRAS`) |
| [`learning-impact-routes.ts`](../../../../apps/api/src/learning-impact-routes.ts) | 4 | 0 | 0 | 4 | Ephemeral / Parked (`4` under `FEATURE_MARKET_INSIGHTS`) |
| [`notification-routes.ts`](../../../../apps/api/src/notification-routes.ts) | 5 | 5 | 0 | 0 | Durable (`5` in `DURABLE_ROUTES`) |
| [`organization-routes.ts`](../../../../apps/api/src/organization-routes.ts) | 5 | 5 | 0 | 0 | Durable (`5` in `DURABLE_ROUTES`) |
| [`portfolio-routes.ts`](../../../../apps/api/src/portfolio-routes.ts) | 6 | 6 | 0 | 0 | Durable (`6` in `DURABLE_ROUTES`) |
| [`referral-routes.ts`](../../../../apps/api/src/referral-routes.ts) | 6 | 0 | 0 | 6 | Ephemeral / Parked (`6` under `FEATURE_HIRING_EXTRAS`) |
| [`reputation-routes.ts`](../../../../apps/api/src/reputation-routes.ts) | 6 | 0 | 0 | 6 | Ephemeral / Parked (`6` under `FEATURE_REPUTATION`) |
| [`resume-routes.ts`](../../../../apps/api/src/resume-routes.ts) | 7 | 7 | 0 | 0 | Durable (`7` in `DURABLE_ROUTES`) |
| [`salary-routes.ts`](../../../../apps/api/src/salary-routes.ts) | 5 | 5 | 0 | 5 | Durable PG store (`5` durable, `0` stateless) + Parked (`FEATURE_MARKET_INSIGHTS`) |
| [`saved-job-routes.ts`](../../../../apps/api/src/saved-job-routes.ts) | 11 | 11 | 0 | 0 | Durable (`11` in `DURABLE_ROUTES`) |
| [`search-routes.ts`](../../../../apps/api/src/search-routes.ts) | 5 | 0 | 3 | 2 | Stateless (`3`) + Parked (`2`, `FEATURE_SEARCH_HISTORY`) |
| [`skill-forecast-routes.ts`](../../../../apps/api/src/skill-forecast-routes.ts) | 4 | 0 | 0 | 4 | Ephemeral / Parked (`4` under `FEATURE_MARKET_INSIGHTS`) |
| [`skill-freshness-routes.ts`](../../../../apps/api/src/skill-freshness-routes.ts) | 5 | 5 | 0 | 0 | Durable (`5` in `DURABLE_ROUTES`) |
| [`skill-routes.ts`](../../../../apps/api/src/skill-routes.ts) | 5 | 5 | 0 | 0 | Durable (`5` in `DURABLE_ROUTES`) |
| [`talent-pool-routes.ts`](../../../../apps/api/src/talent-pool-routes.ts) | 6 | 0 | 0 | 6 | Ephemeral / Parked (`6` under `FEATURE_HIRING_EXTRAS`) |
| [`talent-segmentation-routes.ts`](../../../../apps/api/src/talent-segmentation-routes.ts) | 4 | 0 | 0 | 4 | Ephemeral / Parked (`4` under `FEATURE_BEHAVIORAL_SCORING`) |
| [`warm-intro-routes.ts`](../../../../apps/api/src/warm-intro-routes.ts) | 8 | 0 | 0 | 8 | Ephemeral / Parked (`8` under `FEATURE_HIRING_EXTRAS`) |
| [`server.ts`](../../../../apps/api/src/server.ts) | 101 | 91 | 7 | 2 | Core + mixed (`91` durable, `7` stateless, `1` intentional ephemeral `POST /settings/export`, `2` parked) |
| [`billing-stripe.ts`](../../../../apps/api/src/billing-stripe.ts) | 3 | 3 | 0 | 0 | Durable (`3` in `DURABLE_ROUTES`) |

Supporting API infrastructure files in `apps/api/src/`: [`index.ts`](../../../../apps/api/src/index.ts), [`lifecycle.ts`](../../../../apps/api/src/lifecycle.ts), [`load-env.ts`](../../../../apps/api/src/load-env.ts), [`log-safety.ts`](../../../../apps/api/src/log-safety.ts), [`session-cookie.ts`](../../../../apps/api/src/session-cookie.ts), [`stripe-gateway.ts`](../../../../apps/api/src/stripe-gateway.ts), [`durability.ts`](../../../../apps/api/src/durability.ts), [`parked.ts`](../../../../apps/api/src/parked.ts), plus [`file-storage/`](../../../../apps/api/src/file-storage/malware-scanner.ts).

### 3.3 Storage Layer (`apps/api/src/storage/*.ts` — All 25 Files)

Only `apps/api/src/storage/` (and `apps/worker/src/`) may import `pg`. Each domain store implements paired `Memory*` and `Pg*` backends selected at boot (`STORAGE=pg|memory`, no silent fallback).

| Storage Module (`apps/api/src/storage/`) | Owned Tables / Role | Status |
| --- | --- | --- |
| [`account-store.ts`](../../../../apps/api/src/storage/account-store.ts) | `user_settings` (privacy, AI consent, `byoAiKey` encrypted per `GAP-224`) (`VERIFIED`) | `VERIFIED` |
| [`admin-audit-store.ts`](../../../../apps/api/src/storage/admin-audit-store.ts) | `admin_audit_logs` (`00050`, `00067` filter indexes; atomic with `featureFlag`/`adminAudit` `T-069`) (`VERIFIED`) | `VERIFIED` |
| [`application-draft-store.ts`](../../../../apps/api/src/storage/application-draft-store.ts) | `application_drafts`, `application_draft_versions` (`00019`, `00056`, `T-097`) (`VERIFIED`) | `VERIFIED` |
| [`billing-store.ts`](../../../../apps/api/src/storage/billing-store.ts) | `subscriptions`, `invoices`, `entitlements`, `billing_events`, `stripe_customers` (`00014`, `00052`, `00053`) (`VERIFIED`) | `VERIFIED` |
| [`career-goal-store.ts`](../../../../apps/api/src/storage/career-goal-store.ts) | `career_goals` (`00066`, `T-032`) (`VERIFIED`) | `VERIFIED` |
| [`challenge-store.ts`](../../../../apps/api/src/storage/challenge-store.ts) | `challenges`, `challenge_skills`, `assessment_sessions`, `challenge_submissions` (`00004`, `00063`) (`VERIFIED`) | `VERIFIED` |
| [`connection-store.ts`](../../../../apps/api/src/storage/connection-store.ts) | `connections` (`00010`, `00057`, `T-006`) (`VERIFIED`) | `VERIFIED` |
| [`core-store.ts`](../../../../apps/api/src/storage/core-store.ts) | Core career loop (`users`, `profiles`, `organizations`, `org_memberships`, `jobs`, `job_applications`, `evidence`, `verified_work_histories`, `employment_references`, `work_history_email_challenges`, `message_threads`, `messages`, `audit_logs`, `admin_audit_logs`, `feature_flags`, etc.); hydrates 23 tables at boot (`GAP-090`) (`VERIFIED`) | `VERIFIED` |
| [`erasure-store.ts`](../../../../apps/api/src/storage/erasure-store.ts) | `data_erasure_requests` (`00013`, `ADR-024`, `ADR-044`) (`VERIFIED`) | `VERIFIED` |
| [`feature-flag-store.ts`](../../../../apps/api/src/storage/feature-flag-store.ts) | `feature_flags` (`00051`, `T-069`) (`VERIFIED`) | `VERIFIED` |
| [`file-store.ts`](../../../../apps/api/src/storage/file-store.ts) | `files` (`00059`, `ADR-020`, `GAP-230` object-before-row erasure) (`VERIFIED`) | `VERIFIED` |
| [`index.ts`](../../../../apps/api/src/storage/index.ts) | Storage registry interface (`Storage`), mode resolution (`pg` vs `memory`), and health check (`VERIFIED`) | `VERIFIED` |
| [`interview-store.ts`](../../../../apps/api/src/storage/interview-store.ts) | `interview_questions`, `interview_assessments`, `interview_scorecards`, `interview_ai_feedbacks` (`00026`, `GAP-255`) (`VERIFIED`) | `VERIFIED` |
| [`job-alert-store.ts`](../../../../apps/api/src/storage/job-alert-store.ts) | `job_alerts` (`00018`, `00068` `uq_job_alerts_search_job`) (`VERIFIED`) | `VERIFIED` |
| [`lms-store.ts`](../../../../apps/api/src/storage/lms-store.ts) | `courses`, `course_modules`, `lessons`, `course_enrollments`, `lesson_progress`, `course_certificates`, `course_skills`, `certificate_revocations` (`00005`, `00021`, `00062`) (`VERIFIED`) | `VERIFIED` |
| [`moderation-store.ts`](../../../../apps/api/src/storage/moderation-store.ts) | `moderation_reports`, `moderation_appeals` (`00017`, `00064`; pending ban proposals in-memory) (`VERIFIED`) | `VERIFIED` |
| [`password-reset-store.ts`](../../../../apps/api/src/storage/password-reset-store.ts) | `password_reset_tokens` (`00058`, `ADR-044` purge) (`VERIFIED`) | `VERIFIED` |
| [`portfolio-store.ts`](../../../../apps/api/src/storage/portfolio-store.ts) | `portfolio_projects`, `portfolio_project_skills`, `portfolio_project_media`, `portfolio_project_evidence` (`00011`, `RecordWriteGuard`) (`VERIFIED`) | `VERIFIED` |
| [`resume-store.ts`](../../../../apps/api/src/storage/resume-store.ts) | `resumes`, `resume_exports` (`00009`, `T-007`, `ADR-038`, `RecordWriteGuard`) (`VERIFIED`) | `VERIFIED` |
| [`salary-store.ts`](../../../../apps/api/src/storage/salary-store.ts) | `salary_reports` (`00023`, `GAP-256`, `T-083` per-user 5/day lock) (`VERIFIED`) | `VERIFIED` |
| [`saved-job-store.ts`](../../../../apps/api/src/storage/saved-job-store.ts) | `saved_jobs` (`00018`, `isUuid` guard `T-098`) (`VERIFIED`) | `VERIFIED` |
| [`saved-search-store.ts`](../../../../apps/api/src/storage/saved-search-store.ts) | `saved_searches` (`00018`, `isUuid` guard `GAP-014`) (`VERIFIED`) | `VERIFIED` |
| [`skill-freshness-store.ts`](../../../../apps/api/src/storage/skill-freshness-store.ts) | `skill_freshness`, `skill_freshness_history` (`00025`, `ADR-040`, `RecordWriteGuard`) (`VERIFIED`) | `VERIFIED` |
| [`skill-relationship-store.ts`](../../../../apps/api/src/storage/skill-relationship-store.ts) | `skills`, `skill_relationships` (`00002`, `ADR-040`) (`VERIFIED`) | `VERIFIED` |
| [`write-guard.ts`](../../../../apps/api/src/storage/write-guard.ts) | `RecordWriteGuard` per-record 409 concurrency lock (`GAP-212`) (`VERIFIED`) | `VERIFIED` |

---

## 4. Background Worker (`apps/worker/src/` — 10 Files)

- **Files:** [`index.ts`](../../../../apps/worker/src/index.ts), [`loop.ts`](../../../../apps/worker/src/loop.ts), [`claim.ts`](../../../../apps/worker/src/claim.ts), [`queue.ts`](../../../../apps/worker/src/queue.ts), and `email/` ([`brevo.ts`](../../../../apps/worker/src/email/brevo.ts), [`config.ts`](../../../../apps/worker/src/email/config.ts), [`send-test.ts`](../../../../apps/worker/src/email/send-test.ts), [`service.ts`](../../../../apps/worker/src/email/service.ts), [`templates.ts`](../../../../apps/worker/src/email/templates.ts), [`types.ts`](../../../../apps/worker/src/email/types.ts)).
- **Claim & Lease Invariants (`claim.ts`):** `FOR UPDATE SKIP LOCKED` lease `60,000 ms` > handler timeout `30,000 ms`; `maxAttempts = 3`; exponential backoff ±20% jitter capped at `30s`; stop deadline `35,000 ms` < compose `stop_grace_period: 40s` (`GAP-225`); unstarted lapsed claims call `JobStore.release` without burning an attempt (`GAP-226`); `SECRET_PAYLOAD_KEYS` (`token`, `code`) stripped on terminal transitions.
- **Handlers (`index.ts`):**
  - **3 Transactional Email Handlers (`deliverEmail`):** `work_history.email_verification_requested` (`work_history.email_verification`), `reference.requested` (`reference.request`), `auth.password_reset_requested` (`auth.password_reset`). Uses `DEV OUTBOX` logging when `EMAIL_PROVIDER=none` in development; live Brevo delivery (`T-001`) pending owner account/DNS/secrets.
  - **43 Durable Event-Record Handlers (`recordEvent`):** Remaining kinds in `DISPATCH_EVENT_KINDS` (`46` total kinds in [`packages/domain/src/background-jobs.ts`](../../../../packages/domain/src/background-jobs.ts)) log durable completion (`event recorded`) without deferred side effects (`GAP-041` / `GAP-222`).
- **Heartbeat & Mode:** Refreshes `public.worker_health` every `10s`; idles honestly in `STORAGE=memory` mode.

---

## 5. Database Schema (`118` Unique Tables / `119` `CREATE TABLE` Statements Across `68` Migrations)

- **Migration files:** [`supabase/migrations/00001_core_schema.sql`](../../../../supabase/migrations/00001_core_schema.sql) through [`00068_job_alert_uniqueness_and_cascade_indexes.sql`](../../../../supabase/migrations/00068_job_alert_uniqueness_and_cascade_indexes.sql) (**`68` SQL files**).
- **Exact table count:** **`119` `CREATE TABLE` statements** defining **`118` unique table names** (`feature_flags` has two `CREATE TABLE` statements: `00001_core_schema.sql` and `00051_feature_flags.sql` via `CREATE TABLE IF NOT EXISTS`).
- **Unused schema surface (`GAP-030`):** `48` tables (measured 2026-12-08 mechanical scan in [`../engineering/DATABASE.md`](../../../engineering/DATABASE.md)) have no production SQL reader/writer because their modules are parked or in-memory.
- **RLS & Hosted Boundary (`GAP-003`, `GAP-020`, `GAP-021`, `GAP-214`):** `00047_private_data_rls_hardening.sql`, `00048_notification_preferences_rls_scope.sql`, `00053_billing_role_grants_hardening.sql`, and `00055_certificate_revocations_rls.sql` harden policies; `talentsphere_app` connects with `BYPASSRLS` (`deploy/oracle/app-role.sql`). Migrations `00022`, `00026`, `00029`, `00038`–`00041` rely on `scripts/lib/pg.mjs` shims (`GAP-020`), and hosted Supabase ledger stops at `00055` (`00056`–`00068` unapplied per [`../engineering/HOSTED_SUPABASE.md`](../../../engineering/HOSTED_SUPABASE.md)).

| Migration Range / File | Tables Created (`CREATE TABLE`) | Primary Domain(s) |
| --- | --- | --- |
| [`00001_core_schema.sql`](../../../../supabase/migrations/00001_core_schema.sql) | `users`, `profiles`, `evidence`, `organizations`, `org_memberships`, `jobs`, `job_applications`, `audit_logs`, `feature_flags` | Schema (`9` tables) |
| [`00002_evidence_skills_schema.sql`](../../../../supabase/migrations/00002_evidence_skills_schema.sql) | `skills`, `skill_relationships`, `evidence_skills` | Schema (`3` tables) |
| [`00003_jobs_applications_schema.sql`](../../../../supabase/migrations/00003_jobs_applications_schema.sql) | `job_skills`, `application_evidence` | Schema (`2` tables) |
| [`00004_challenges_assessment_schema.sql`](../../../../supabase/migrations/00004_challenges_assessment_schema.sql) | `challenges`, `assessment_sessions`, `challenge_submissions`, `xp_transactions` | Schema (`4` tables) |
| [`00005_lms_courses_schema.sql`](../../../../supabase/migrations/00005_lms_courses_schema.sql) | `courses`, `course_modules`, `lessons`, `course_enrollments`, `lesson_progress`, `course_certificates`, `course_skills` | Schema (`7` tables) |
| [`00006_messaging_schema.sql`](../../../../supabase/migrations/00006_messaging_schema.sql) | `message_threads`, `thread_participants`, `messages` | Schema (`3` tables) |
| [`00007_notifications_schema.sql`](../../../../supabase/migrations/00007_notifications_schema.sql) | `notifications`, `notification_preferences` | Schema (`2` tables) |
| [`00008_ai_gateway_schema.sql`](../../../../supabase/migrations/00008_ai_gateway_schema.sql) | `ai_conversations`, `ai_messages`, `ai_usage_meters` | Schema (`3` tables) |
| [`00009_resumes_schema.sql`](../../../../supabase/migrations/00009_resumes_schema.sql) | `resumes`, `resume_exports` | Schema (`2` tables) |
| [`00010_networking_connections_schema.sql`](../../../../supabase/migrations/00010_networking_connections_schema.sql) | `connections` | Schema (`1` table) |
| [`00011_portfolio_showcase_schema.sql`](../../../../supabase/migrations/00011_portfolio_showcase_schema.sql) | `portfolio_projects`, `portfolio_project_skills`, `portfolio_project_media`, `portfolio_project_evidence` | Schema (`4` tables) |
| [`00012_gamification_xp_ledger_schema.sql`](../../../../supabase/migrations/00012_gamification_xp_ledger_schema.sql) | `user_gamification_profiles`, `gamification_badges`, `user_badges` | Schema (`3` tables) |
| [`00013_account_settings_privacy_schema.sql`](../../../../supabase/migrations/00013_account_settings_privacy_schema.sql) | `user_settings`, `data_erasure_requests`, `data_export_requests` | Schema (`3` tables) |
| [`00014_billing_subscriptions_schema.sql`](../../../../supabase/migrations/00014_billing_subscriptions_schema.sql) | `subscriptions`, `invoices`, `entitlements`, `billing_events` | Schema (`4` tables) |
| [`00015_admin_governance_schema.sql`](../../../../supabase/migrations/00015_admin_governance_schema.sql) | `platform_config` | Schema (`1` table) |
| [`00016_search_discovery_schema.sql`](../../../../supabase/migrations/00016_search_discovery_schema.sql) | `search_history` | Schema (`1` table) |
| [`00017_moderation_trust_safety_schema.sql`](../../../../supabase/migrations/00017_moderation_trust_safety_schema.sql) | `moderation_reports`, `moderation_appeals` | Schema (`2` tables) |
| [`00018_saved_searches_job_alerts_schema.sql`](../../../../supabase/migrations/00018_saved_searches_job_alerts_schema.sql) | `saved_searches`, `job_alerts`, `saved_jobs` | Schema (`3` tables) |
| [`00019_application_drafts_schema.sql`](../../../../supabase/migrations/00019_application_drafts_schema.sql) | `application_drafts`, `application_draft_versions` | Schema (`2` tables) |
| [`00020_product_analytics_schema.sql`](../../../../supabase/migrations/00020_product_analytics_schema.sql) | `analytics_events`, `analytics_daily_kpis` | Schema (`2` tables) |
| [`00021_certificate_verification_schema.sql`](../../../../supabase/migrations/00021_certificate_verification_schema.sql) | `certificate_revocations` | Schema (`1` table) |
| [`00022_job_templates_schema.sql`](../../../../supabase/migrations/00022_job_templates_schema.sql) | `job_templates` | Schema (`1` table) |
| [`00023_salary_intelligence_schema.sql`](../../../../supabase/migrations/00023_salary_intelligence_schema.sql) | `salary_reports`, `salary_aggregates` | Schema (`2` tables) |
| [`00024_application_feedback_schema.sql`](../../../../supabase/migrations/00024_application_feedback_schema.sql) | `feedback_templates`, `application_feedback` | Schema (`2` tables) |
| [`00025_skill_decay_schema.sql`](../../../../supabase/migrations/00025_skill_decay_schema.sql) | `skill_freshness`, `skill_freshness_history` | Schema (`2` tables) |
| [`00026_technical_interview_platform_schema.sql`](../../../../supabase/migrations/00026_technical_interview_platform_schema.sql) | `interview_questions`, `interview_assessments`, `interview_scorecards`, `interview_ai_feedbacks` | Schema (`4` tables) |
| [`00027_reputation_engine_schema.sql`](../../../../supabase/migrations/00027_reputation_engine_schema.sql) | `reputation_scores`, `reputation_signals`, `reputation_history`, `reputation_recovery_plans` | Schema (`4` tables) |
| [`00028_warm_introductions_schema.sql`](../../../../supabase/migrations/00028_warm_introductions_schema.sql) | `warm_introduction_preferences`, `warm_introduction_requests` | Schema (`2` tables) |
| [`00029_referral_requests_schema.sql`](../../../../supabase/migrations/00029_referral_requests_schema.sql) | `referral_requests`, `referral_outcomes` | Schema (`2` tables) |
| [`00030_activity_contributions_schema.sql`](../../../../supabase/migrations/00030_activity_contributions_schema.sql) | `activity_events`, `contribution_scores` | Schema (`2` tables) |
| [`00031_instructor_reputation_schema.sql`](../../../../supabase/migrations/00031_instructor_reputation_schema.sql) | `instructor_reputation_breakdown`, `instructor_endorsements` | Schema (`2` tables) |
| [`00032_peer_credibility_schema.sql`](../../../../supabase/migrations/00032_peer_credibility_schema.sql) | `skill_endorsements`, `endorsement_weights` | Schema (`2` tables) |
| [`00033_alumni_networks_schema.sql`](../../../../supabase/migrations/00033_alumni_networks_schema.sql) | `alumni_affiliations`, `alumni_groups`, `alumni_group_members`, `alumni_mentorship` | Schema (`4` tables) |
| [`00034_employer_reputation_schema.sql`](../../../../supabase/migrations/00034_employer_reputation_schema.sql) | `employer_reputation_breakdown`, `employer_reviews` | Schema (`2` tables) |
| [`00035_skill_forecasting_schema.sql`](../../../../supabase/migrations/00035_skill_forecasting_schema.sql) | `skill_market_signals`, `skill_forecasts` | Schema (`2` tables) |
| [`00036_career_trajectory_schema.sql`](../../../../supabase/migrations/00036_career_trajectory_schema.sql) | `career_transitions`, `progression_benchmarks`, `career_milestone_evaluations` | Schema (`3` tables) |
| [`00037_learning_impact_schema.sql`](../../../../supabase/migrations/00037_learning_impact_schema.sql) | `learning_outcomes`, `learning_impact_metrics` | Schema (`2` tables) |
| [`00038_talent_pool_intelligence_schema.sql`](../../../../supabase/migrations/00038_talent_pool_intelligence_schema.sql) | `talent_pools`, `talent_pool_members` | Schema (`2` tables) |
| [`00039_behavioral_talent_discovery_schema.sql`](../../../../supabase/migrations/00039_behavioral_talent_discovery_schema.sql) | `behavioral_talent_profiles` | Schema (`1` table) |
| [`00040_talent_segmentation_schema.sql`](../../../../supabase/migrations/00040_talent_segmentation_schema.sql) | `candidate_segmentations` | Schema (`1` table) |
| [`00041_verified_work_history_schema.sql`](../../../../supabase/migrations/00041_verified_work_history_schema.sql) | `verified_work_histories`, `employment_references` | Schema (`2` tables) |
| [`00042_background_jobs_schema.sql`](../../../../supabase/migrations/00042_background_jobs_schema.sql) | `background_jobs` | Schema (`1` table) |
| [`00043_core_persistence_alignment.sql`](../../../../supabase/migrations/00043_core_persistence_alignment.sql) | `work_history_email_challenges` | Schema (`1` table) |
| [`00046_session_sign_out.sql`](../../../../supabase/migrations/00046_session_sign_out.sql) | `revoked_sessions` | Schema (`1` table) |
| [`00049_worker_liveness.sql`](../../../../supabase/migrations/00049_worker_liveness.sql) | `worker_health` | Schema (`1` table) |
| [`00050_admin_audit_logs.sql`](../../../../supabase/migrations/00050_admin_audit_logs.sql) | `admin_audit_logs` | Schema (`1` table) |
| [`00051_feature_flags.sql`](../../../../supabase/migrations/00051_feature_flags.sql) | `feature_flags` *(note: `feature_flags` also declared in `00001`)* | Schema (`1` table) |
| [`00052_billing_persistence_and_stripe.sql`](../../../../supabase/migrations/00052_billing_persistence_and_stripe.sql) | `stripe_customers` | Schema (`1` table) |
| [`00058_password_reset_tokens.sql`](../../../../supabase/migrations/00058_password_reset_tokens.sql) | `password_reset_tokens` | Schema (`1` table) |
| [`00059_files.sql`](../../../../supabase/migrations/00059_files.sql) | `files` | Schema (`1` table) |
| [`00060_skill_signals.sql`](../../../../supabase/migrations/00060_skill_signals.sql) | `skill_signals` | Schema (`1` table) |
| [`00063_challenge_skills_and_submitted_status.sql`](../../../../supabase/migrations/00063_challenge_skills_and_submitted_status.sql) | `challenge_skills` | Schema (`1` table) |
| [`00065_import_batches.sql`](../../../../supabase/migrations/00065_import_batches.sql) | `import_batches` | Schema (`1` table) |
| [`00066_career_goals.sql`](../../../../supabase/migrations/00066_career_goals.sql) | `career_goals` | Schema (`1` table) |

*(Migrations without `CREATE TABLE` statements — e.g., `00044`, `00045`, `00047`, `00048`, `00053`–`00057`, `00061`, `00062`, `00064`, `00067`, `00068` — add indexes, constraints, RLS hardening, or column alterations.)*

---

## 6. Typed Relationships & Micro-Detail Hardening

- `apps/web/src/lib/api.ts` **CALLS** `apps/api/src/server.ts` (`/api/v1/*`) validated against `packages/contracts/src/index.ts` Zod schemas (`20s` client deadline; reads `x-talentsphere-durability` and `x-request-id`).
- `apps/api/src/server.ts` + `34` `*-routes.ts` + `billing-stripe.ts` **IMPLEMENTS** `@talentsphere/contracts` & **DEPENDS_ON** `@talentsphere/domain`.
- `apps/api/src/storage/*.ts` (`25` files) **READS_WRITES** PostgreSQL (`118` unique tables) for `180` `DURABLE_ROUTES`.
- `apps/api/src/server.ts` **TRIGGERS** `apps/worker/src/index.ts` via `background_jobs` (`00042_background_jobs_schema.sql`).
- `apps/api/src/session-cookie.ts` **AUTHORIZES** cookie sessions against `users` & `revoked_sessions` (`00046`), enforced by CSRF header + Origin sweep (`tests/security/csrf-route-sweep.test.ts`).
- `apps/api/src/stripe-gateway.ts` **CALLS** Stripe SDK; `apps/api/src/file-storage/malware-scanner.ts` **CALLS** ClamAV (`clamd`) over TCP `INSTREAM`.
- **Web & API Hardening:** PWA offline shell (`apps/web/public/sw.js`, `pwa.ts`), `SessionContext.tsx`, `idempotency.ts`, `@fastify/helmet`, `@fastify/cors`, `@fastify/rate-limit` (`HEAVY_ROUTE_BUDGETS` + per-IP `/64` login limits), Fastify timeouts (`10s` connection, `60s` request, `5s` keep-alive), `DomainError` masked `5xx` with `(Reference: <requestId>)`, and `/health` / `/ready` / `/api/v1/health`.

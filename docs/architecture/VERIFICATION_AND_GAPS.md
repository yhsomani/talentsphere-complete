# TalentSphere Verification & Gap Audit (`verification_gaps.md`)

> Sources: `qa_discovery.md`, `docs/governance/GAP_REGISTER.md`, `docs/governance/IMPLEMENTATION_TRACKER.md`, `.github/workflows/ci.yml`, `vitest.config.ts`, `vitest.pg.config.ts`, `playwright.config.ts`.

---

## 1. Traceability Matrix (Domain / Feature -> Implementation -> Tests -> CI -> Verification Status)

All 312 test files (`105` unit, `83` integration, `9` security, `36` pg, `79` e2e) run under `.github/workflows/ci.yml` (`pnpm test`, `pnpm test:pg`, `pnpm test:e2e`).

| Domain / Feature Area | Implementation | Test Files | CI Workflow | Verification Status |
| --- | --- | --- | --- | --- |
| **Auth, Session & Security** (cookies, CSRF, password reset, rate limits, CSP) | `apps/api/src/server.ts`, `packages/domain/src/auth.ts`, `packages/domain/src/input-security.ts` | `tests/integration/session-cookie.test.ts`, `tests/unit/web-session-cookie.test.ts`, `tests/integration/password-reset.test.ts`, `tests/pg/password-reset.test.ts`, `tests/e2e/password-reset.spec.ts`, `tests/security/csrf-route-sweep.test.ts`, `tests/integration/privacy-boundaries.test.ts`, `tests/e2e/account-security.spec.ts`, `tests/e2e/account-deletion.spec.ts`, `tests/e2e/content-security-policy.spec.ts` | `.github/workflows/ci.yml` (`pnpm test`, `pnpm test:pg`, `pnpm test:e2e`) | **VERIFIED** (in CI; E2E runs in `STORAGE=memory`, PG suite proves DB durability) |
| **Core Hiring Loop** (jobs, applications, drafts, offers, hiring) | `apps/api/src/saved-job-routes.ts`, `apps/api/src/application-draft-routes.ts`, `apps/web/src/pages/JobDetailPage.tsx`, `apps/web/src/pages/ApplicationsPage.tsx`, `apps/web/src/pages/HiringJobPage.tsx` | `tests/e2e/core-loop.spec.ts`, `tests/e2e/offer-to-hire.spec.ts`, `tests/integration/offer-and-auth-audit.test.ts`, `tests/e2e/application-draft-autosave.spec.ts`, `tests/e2e/application-drafts.spec.ts`, `tests/e2e/job-match.spec.ts`, `tests/e2e/job-filters.spec.ts`, `tests/pg/job-alerts.test.ts` | `.github/workflows/ci.yml` | **PARTIALLY_VERIFIED** (E2E runs in memory mode; `T-084` draft tab-close edge case is `PARTIAL`) |
| **Skills, Career Goals, Portfolio, Resumes, Imports, Files** | `apps/api/src/skill-routes.ts`, `apps/api/src/portfolio-routes.ts`, `apps/api/src/resume-routes.ts`, `apps/api/src/import-routes.ts`, `apps/api/src/file-routes.ts`, `apps/api/src/storage/resume-store.ts` | `tests/pg/skill-signals.test.ts`, `tests/integration/skill-profile.test.ts`, `tests/unit/career-goals-domain.test.ts`, `tests/integration/career-goals.test.ts`, `tests/pg/career-goals.test.ts`, `tests/e2e/career-goal.spec.ts`, `tests/pg/resumes.test.ts`, `tests/e2e/portfolio-resumes.spec.ts`, `tests/integration/imports.test.ts`, `tests/pg/imports.test.ts`, `tests/e2e/profile-import.spec.ts`, `tests/integration/files.test.ts`, `tests/pg/files.test.ts` | `.github/workflows/ci.yml` | **PARTIALLY_VERIFIED** (`clamd` malware scan in staging `GAP-054` / `T-038` not yet proven on arm64 host) |
| **Organizations, Admin & Audit** | `apps/api/src/organization-routes.ts`, `packages/domain/src/org-roles.ts`, `packages/domain/src/admin.ts` | `tests/integration/org-roles.test.ts`, `tests/pg/org-roles.test.ts`, `tests/pg/admin-audit.test.ts`, `tests/integration/admin.test.ts`, `tests/integration/malformed-input-sweep.test.ts`, `tests/pg/malformed-path-ids.test.ts`, `tests/e2e/accessibility-public.spec.ts` (`/admin`) | `.github/workflows/ci.yml` | **PARTIALLY_VERIFIED** (`GAP-045`: `platform_admin`/`moderator`/`instructor` probes added to `malformed-input-sweep.test.ts` [passes locally, 0 5xx] and `admin` probe added to `malformed-path-ids.test.ts` [typechecked locally, runtime requires `TEST_DATABASE_URL` in CI]; Fastify route `schema:` adoption across 297+ routes remains open) |
| **Worker, Email & Billing** | `apps/worker/src/claim.ts`, `apps/worker/src/loop.ts`, `apps/api/src/billing-stripe.ts` | `tests/pg/job-claim-fencing.test.ts`, `tests/unit/worker-claim.test.ts`, `tests/unit/worker-loop.test.ts`, `tests/unit/worker-queue.test.ts`, `tests/unit/email/*.test.ts`, `tests/unit/stripe-*.test.ts`, `tests/e2e/checkout-idempotency.spec.ts` | `.github/workflows/ci.yml` | **PARTIALLY_VERIFIED** (`T-001` Brevo live delivery & `T-014` Stripe/free-only policy pending owner steps) |
| **Accessibility, Design Tokens, Routing & Durability** | `packages/ui/src/tokens.ts`, `apps/web/src/styles/layout.css`, `apps/web/src/pages/NotFoundPage.tsx`, `deploy/{oracle,coolify}/Caddyfile`, `apps/api/src/durability.ts`, `apps/api/src/parked.ts` | `tests/e2e/accessibility*.spec.ts`, `tests/unit/design-token-colors.test.ts`, `tests/unit/caddy-routing.test.ts`, `tests/e2e/not-found.spec.ts`, `tests/unit/durability-classification.test.ts`, `tests/e2e/durability-sweep.spec.ts`, `tests/pg/malformed-path-ids.test.ts`, `tests/integration/malformed-input-sweep.test.ts`, `tests/integration/data-export-coverage.test.ts`, `tests/e2e/offline-shell.spec.ts` | `.github/workflows/ci.yml` (`pnpm test:a11y`, `pnpm test:performance`) | **VERIFIED** (`GAP-066` `focus` tokens added, non-radius `px` literals open; `GAP-082` performance guards remain at 5s render) |
| **Database Migrations & Hosted Supabase** | `supabase/migrations/`, `scripts/migrate.mjs`, `scripts/lib/pg.mjs` | `tests/unit/database-migrations.test.ts`, `scripts/tests/migration-integrity.test.mjs` | `.github/workflows/ci.yml`, `.github/workflows/hosted-supabase-audit.yml` | **PARTIALLY_VERIFIED** (`GAP-085`: 0 unnamed migrations — all 68 SQL files covered via SQL-text/RLS/grant assertions in `database-migrations.test.ts`, while SQL execution runs via `pnpm test:pg` in CI; `GAP-020`/`GAP-021` hosted SQL execution remains owner-gated) |
| **Governance & Release Preflight** | `scripts/docs_governance.py`, `scripts/validate-agent-governance.mjs`, `scripts/release-preflight.mjs` | `scripts/tests/test_docs_governance.py`, `scripts/tests/architecture-rules.test.mjs`, `scripts/tests/*fallback*.test.mjs` | `.github/workflows/agent-governance.yml`, `docs-governance.yml`, `agent-review-gate.yml` | **VERIFIED** (branch protection `GAP-263` / `T-085` is `BLOCKED`) |

---

## 2. Gap & Incompleteness Register (Categorized)

### 2.1 Documented-not-implemented
- **105 registry features (`T-012`)**: Documented in `docs/mindmap/catalog/FEATURE_CATALOG.md` with no code or test (`REQUIRES_APPROVAL`).
- **Sourcing & Interview UI (`GAP-051`)**: `interview-routes.ts` exists, but recruiters have no candidate search/sourcing screen or interview scheduling/scorecard UI in `apps/web/src/App.tsx`.
- **Institution Admin & Hiring Manager UI (`GAP-055`)**: `institution_admin` falls through to candidate UI and `hiring_manager` to recruiter UI (`apps/web/src/components/Layout.tsx`).
- **Import v2 (`T-030`)**: Resume PDF/DOCX, LinkedIn data export, GitHub OAuth (`PLANNED`).

### 2.2 Implemented-not-documented
- **Sparse Feature IDs (`GAP-113`)**: 201 of 301 endpoints and 28 of 33 screens cite no registry ID; traceability relies on path matching.
- **58/48 Unused Schema Tables (`GAP-030`)**: Tables exist in `supabase/migrations/` that no production SQL reads or writes because their modules are in-memory or parked.

### 2.3 Implemented-not-verified
- **Staging & Operations (`T-004`, `T-044`, `GAP-054`, `GAP-101`, `GAP-104`)**: `deploy/oracle/smoke.sh`, ClamAV on arm64, backups, and alert wiring have not been proven on a live staging host.
- **Caddy 404/200 Routing (`T-064` / `GAP-240`)**: Covered by `tests/unit/caddy-routing.test.ts` (32 `App.tsx` routes vs `deploy/{oracle,coolify}/Caddyfile`, `@probe`, `/api/*`, `status 404` fallback) and `tests/e2e/not-found.spec.ts` (`NotFoundPage` `404`, `<meta name="robots" content="noindex">` lifecycle, recovery links); live Caddy binary execution on the deploy host remains unrun locally.
- **Failure Branch Assertions (`T-011`)**: Failure-branch `body.error.code` and `body.error.message` assertions tightened across 8 core integration suites (`auth-profile`, `jobs-applications`, `evidence-skills`, `billing`, `settings`, `files`, `imports`, `career-goals`); remaining suites/endpoints still assert status-only.
- **Migration Coverage (`GAP-085`)**: `tests/unit/database-migrations.test.ts` now explicitly tests all 27 previously uncovered migrations (`00017`–`00030`, `00043`, `00045`–`00056`) and guards all 68 `supabase/migrations/*.sql` files (`0` unnamed migrations, down from `15`/`12`); unit assertions check SQL text rather than executing SQL (`pnpm test:pg` runs against PostgreSQL in CI and is `NOT RUN / BLOCKED` locally without `TEST_DATABASE_URL`).
- **Admin Malformed-Input Sweep (`GAP-045`)**: `tests/integration/malformed-input-sweep.test.ts` now probes with `platform_admin`, `moderator`, and `instructor` (minted via `createSessionToken`, passing locally with 0 5xx and verified handler execution), and `tests/pg/malformed-path-ids.test.ts` adds a DB-backed `admin` role probe (compiles under `pnpm typecheck`, runtime requires `TEST_DATABASE_URL` in CI). Fastify route `schema:` adoption across 297+ routes remains open/deferred (`R2`/`R3`).
- **E2E on PostgreSQL**: `playwright.config.ts` runs `scripts/start-e2e-api.mjs` in `STORAGE=memory` mode, not against PostgreSQL.

### 2.4 Partially-implemented
- **Ephemeral vs Durable Modules (`GAP-040` / `T-010`)**: Modules outside beta loop are parked (`404` when deployed), and `tests/unit/durability-classification.test.ts` pins `DURABLE_ROUTES`/`STATELESS_ROUTES` disjointness, `PARKED_ROUTES` coverage across all 9 `PARKED_FEATURES` keys, and intentional ephemeral classification of `POST /api/v1/settings/export` (full-snapshot export) and `GET /api/v1/ai/usage` (in-memory when `BILLING_MODE=stripe`).
- **Erasure & Retention (`GAP-026`, `GAP-025`, `T-002`)**: Scheduled erasure executor built (`ADR-044`), but retention for applied imports, audit logs, billing events, and backups awaits owner/legal decision.
- **Design System Tokens (`GAP-066`)**: Colours, radii, z-index, and `focus` tokens (`ring`, `inputRing`, `inputErrorRing`, consumed by `Button.tsx` and `Input.tsx`) are exported by `packages/ui/src/tokens.ts` and enforced by `tests/unit/design-token-colors.test.ts`; remaining non-radius `px` literals remain open.
- **Pricing / Checkout Copy (`GAP-062`, `GAP-063`)**: Paid plans error handling and Stripe checkout copy/return state remain open.

### 2.5 Broken / Blocked
- **Main Branch Ruleset (`GAP-263` / `T-085`)**: `BLOCKED` (High) — GitHub repository branch protection ruleset and required CI checks (`Dependency audit`, `Agent review gate`) are not enforced.
- **Hosted Supabase Migrations (`GAP-020`, `GAP-021`)**: Migrations `00022`, `00026`, `00029`, `00038-00041` depend on `scripts/lib/pg.mjs` shims; hosted adapter stops at `00054/00055`.

### 2.6 Unreachable / Parked / Conditional
- **Parked Modules (`T-022`, `apps/api/src/parked.ts`)**: `121` route entries across `9` `PARKED_FEATURES` keys (`FEATURE_BEHAVIORAL_SCORING`, `FEATURE_REPUTATION`, `FEATURE_GAMIFICATION`, `FEATURE_MARKET_INSIGHTS`, `FEATURE_HIRING_EXTRAS`, `FEATURE_COMMUNITY`, `FEATURE_AI_ASSISTANT`, `FEATURE_PRODUCT_ANALYTICS`, `FEATURE_SEARCH_HISTORY`) return `404` when disabled in deployed environments.
- **Resolved Conditional E2E Skip (`tests/e2e/hostile-user.spec.ts:47`)**: Conditional `test.skip` removed; now unconditionally asserts `[201, 400, 422]` and checks either inert `<img` rendering (`window.__xss === undefined`) or safe JSON rejection without `<script` reflection.

### 2.7 Conflicted / Stale
- **Feature Status Report (`GAP-110`)**: Top `Superseded rows` blockquote in `docs/reports/FEATURE_STATUS_2026-10-21.md` now records `F-01`, `F-08`, `F-12`/`F-13` résumé file upload UI (`ADR-039`, `ResumesPage.tsx`), and `F-16` without rewriting historical rows; full per-feature re-check and retirement (`R-81`) remain open.
- **Hosted Docs (`GAP-021`)**: `deploy/oracle/NEW_SUPABASE_PROJECT.md` now cross-references `docs/engineering/HOSTED_SUPABASE.md` and matches its exact ledger position (`00001`–`00055` applied on `qidckctwrkxyiwworchd`, `00056`–`00068` unapplied); hosted SQL execution (`R-12`/`R-13`) remains owner-gated.

---

## 3. Prioritized Recommendations

1. **P0 — Enforce Branch Protection (`GAP-263` / `T-085`)**: Enable GitHub branch protection on `main` requiring `CI` (`verify`, `audit`) and `Agent review gate`.
2. **P0 — Staging Bring-Up & Restore Drill (`T-004`, `T-044`, `GAP-054`, `GAP-101`)**: Run `deploy/oracle/smoke.sh`, verify `clamd` on arm64, and execute the first backup/restore drill.
3. **P1 — Close Fastify Route Schema Validation Gap (`GAP-045`)**: Adopt Fastify `schema:` / shared params validator across the 297+ routes (`R2`/`R3` public contract work; admin/moderator/instructor sweeps are already added in `malformed-input-sweep.test.ts` and `malformed-path-ids.test.ts`).
4. **P1 — Tighten Performance & Coverage Gates (`GAP-082`)**: Replace loose 5s render guards in `tests/e2e/performance.spec.ts` with owner-ratified baselines (`OPERATIONS.md` §3) and add test coverage reporting in CI (`ci.yml` `R2`).
5. **P2 — Expand Failure-Branch Assertions & CI PG Execution (`T-011`, `GAP-085`)**: Assert error codes/messages across the remaining integration/E2E suites beyond the 8 core suites already tightened (`T-011`), and run `pnpm test:pg` with `TEST_DATABASE_URL` in CI (all 68 migrations are now covered by SQL-text/RLS/grant checks in `tests/unit/database-migrations.test.ts`).

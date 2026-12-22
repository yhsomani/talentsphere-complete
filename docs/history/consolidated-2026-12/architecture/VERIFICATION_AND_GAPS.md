# TalentSphere — Verification Inventory & Gap Register

> **Frozen snapshot, maintained by hand.** Written from the mind-map data of 2026-12-17 to 2026-12-21; its counts and statuses are not current. Use the [gap register](../../../governance/GAP_REGISTER.md) and [TESTING](../../../quality/TESTING.md) for current states; many gap states copied here have changed.

**Source basis:** `../mindmap/quality/EXECUTION_RESULTS.json` (removed 2026-12-21) (commit `05ef130b55b240e3dc4ff8765eb5cdd60847e2ed`, 2026-12-17; the file was regenerated on 2026-12-21 to record `dd1a8cb` and removed the same day: 1,880 Vitest, 118 PG and 361 E2E passed. The figures in this view remain the `05ef130b` snapshot), [`../governance/GAP_REGISTER.md`](../../../governance/GAP_REGISTER.md) (`161` rows), [`../SSOT.md`](../../../SSOT.md) §24 (`38` `SSOT GAP-*` rows), [`../governance/IMPLEMENTATION_TRACKER.md`](../../../governance/IMPLEMENTATION_TRACKER.md) (the `05ef130b` graph snapshot contains 99 T rows; the current tracker at `eaa26ad` contains 100, T-001..T-100), [`../quality/TESTING.md`](../../../quality/TESTING.md), [`.github/workflows/`](../../../../.github/workflows/ci.yml).

---

## 0. Verification & Gap Landscape (Mermaid v11)

```mermaid
flowchart LR
  Tests["Test Corpus: 312 .test/.spec + 5 suite helpers + 5 helpers + 10 root = 332 under tests/; 7 in scripts/tests/"]
  Exec["EXECUTION_RESULTS.json (05ef130b): 1,831 Vitest (193 files) + 117 PG (35 files) + 347 E2E (75 files) = 2,295 PASS"]
  CI["10 CI & Governance Workflows (.github/workflows/*.yml)"]
  Gaps["161 GAP_REGISTER Rows (99 Closed/Fixed, 43 Partial, 11 Open/Owner, 3 Accepted, 5 Audit; GAP-272 hand-updated 2026-12-21)"]
  SsotGaps["38 SSOT GAP-* Rows (25 numeric collisions with GAP_REGISTER per C-23)"]
  Tracker["Graph snapshot 05ef130b: 99 T items (statuses shown are snapshot-only); current tracker at eaa26ad: 100 items T-001..T-100"]
  Blockers["Critical Open Blockers: GAP-263/T-085 Branch Ruleset, T-001 Brevo, T-004 Staging/Restore, GAP-045 Route Schemas, GAP-051/055 UI Gaps"]

  Tests --> Exec
  Exec --> CI
  CI --> Gaps
  Gaps --> Blockers
  SsotGaps --> Blockers
  Tracker --> Blockers
```

---

## 1. Exact Test Inventory & Latest Execution Baseline (`05ef130b`)

### 1.1 Repository Test File Counts (`332` under `tests/` + `7` under `scripts/tests/`)

| Location / Suite | `.test/.spec` Files | Helper / Support Files | Total Files | Runner / Config | Notes |
| --- | ---: | ---: | ---: | --- | --- |
| `tests/unit/` | 105 | 1 (`email/provider-contract.ts`) | 106 | Vitest (`vitest.config.ts`) | Domain rules, auth, config, tokens, Caddy routing, registry tags |
| `tests/integration/` | 83 | 0 | 83 | Vitest (`vitest.config.ts`) | Fastify API routes (`STORAGE=memory`), privacy, drafts, billing, AI |
| `tests/security/` | 9 | 0 | 9 | Vitest (`vitest.config.ts`) | CSRF 146-route sweep (`T-099`), route authz sweep, injection, deploy uploads |
| `tests/pg/` | 36 | 1 (`test-db.ts`) | 37 | Vitest (`vitest.pg.config.ts`) | Real PostgreSQL 16 persistence, RLS, erasure ledger (`86` tables), job fencing |
| `tests/e2e/` | 79 | 3 (`a11y-helpers.ts`, `content.ts`, `fixtures.ts`) | 82 | Playwright (`playwright.config.ts`) | Chromium against Vite preview + `STORAGE=memory` API (`start-e2e-api.mjs`) |
| **Subtotal (5 Suite Folders)** | **312** | **5** | **317** | — | Canonical suite file count (`312` executable test/spec files) |
| `tests/helpers/` | 0 | 5 | 5 | Shared fixtures | `content.ts`, `erasure-inventory.ts`, `route-tree.ts`, `stripe.ts`, `webhook.ts` |
| `tests/` (root) | 0 | 10 | 10 | Docs & PS scripts | `AGENTS.md`, `CLAUDE.md`, `tsconfig.json`, `7` `.ps1` scripts (`clean-reinstall.ps1` tiers) |
| **Total under `tests/`** | **312** | **20** | **332** | — | Exact filesystem count |
| `scripts/tests/` | 7 (`4` `.mjs`, `3` `.py`) | 0 | 7 | `node --test` / `python` | `architecture-rules.test.mjs`, `migration-integrity.test.mjs`, `verify-{claude,gateway}-fallback-artifact.test.mjs`, `test_{docgraph,docs_governance,mindmap_durability}.py` |

### 1.2 Latest Execution Baseline (`EXECUTION_RESULTS.json` (removed 2026-12-21), Commit `05ef130b`, 2026-12-17)

Executed in a throwaway copy of tracked files at `05ef130b55b240e3dc4ff8765eb5cdd60847e2ed` (note: `vitest-pg` requires `TEST_DATABASE_URL` in CI and is `NOT RUN` locally without a disposable PostgreSQL DB):

| Check / Suite | Measured Files | Passed | Failed | Skipped | Status |
| --- | ---: | ---: | ---: | ---: | --- |
| `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm typecheck`, `pnpm lint` | — | PASS | 0 | 0 | `VERIFIED` |
| `node --test scripts/tests/migration-integrity.test.mjs` | 1 | PASS | 0 | 0 | `VERIFIED` |
| `vitest run` (`tests/unit`, `tests/integration`, `tests/security`) | 193 | 1,831 | 0 | 0 | `VERIFIED` |
| `vitest run --config vitest.pg.config.ts` (`tests/pg`) | 35 | 117 | 0 | 0 | `VERIFIED` (CI / PG 16) |
| `playwright test --trace off` (`tests/e2e`, `STORAGE=memory`) | 75 | 347 | 0 | 0 | `VERIFIED` (memory mode) |
| **Total measured test files in `EXECUTION_RESULTS.json` (removed 2026-12-21)** | **303** | **2,295** | **0** | **0** | `VERIFIED` (`05ef130b`) |

---

## 2. GitHub Actions CI & Governance Workflows (`.github/workflows/` — All 10)

| Workflow (`.github/workflows/`) | Trigger & Scope | Canonical Status | Key Findings / Notes |
| --- | --- | --- | --- |
| [`ci.yml`](../../../../.github/workflows/ci.yml) | `push` / `pull_request` (`opened`, `reopened`, `ready_for_review`, `synchronize`, `edited`) — lint, typecheck, unit/int/sec, pg, build, e2e, `release-preflight.mjs`, dependency audit | `CONFLICTED` / `IMPLEMENTED` | `GAP-280`: `edited` PR title/body cancels in-progress CI run; `GAP-263` not yet required by active branch ruleset |
| [`agent-governance.yml`](../../../../.github/workflows/agent-governance.yml) | `pull_request` — runs `scripts/validate-agent-governance.mjs` | `VERIFIED` | Validates instruction files, mirrors, review-gate invariants |
| [`agent-review-gate.yml`](../../../../.github/workflows/agent-review-gate.yml) | `workflow_run` (after `CI`) & `push` — checks Codex exact-head state or trusted fallback artifacts | `IMPLEMENTED` | Enforces exact `head`/`base` verification; awaiting active branch protection (`GAP-263`/`T-085`) |
| [`codex-review.yml`](../../../../.github/workflows/codex-review.yml) | `pull_request` / `push` — requests `@codex review` & retries on silence | `IMPLEMENTED` | `GAP-266`/`GAP-270` (`5m` retry cadence, skips drafts) |
| [`claude-fallback-review.yml`](../../../../.github/workflows/claude-fallback-review.yml) | `issue_comment` / `workflow_run` — read-only Claude review on explicit Codex usage-limit signal | `VERIFIED` | Tested via `verify-claude-fallback-artifact.test.mjs`; produces exact-head artifact |
| [`gateway-fallback-review.yml`](../../../../.github/workflows/gateway-fallback-review.yml) | `issue_comment` / `workflow_run` — read-only Vercel AI Gateway fallback on Codex limit | `VERIFIED` | Tested via `verify-gateway-fallback-artifact.test.mjs` |
| [`docs-governance.yml`](../../../../.github/workflows/docs-governance.yml) | Docs/scripts changes — runs `scripts/docs_governance.py` & `scripts/tests/test_docs_governance.py` | `VERIFIED` | `T-092`/`T-093` note `test_docgraph.py` & `test_mindmap_durability.py` pending wiring |
| [`hosted-supabase-audit.yml`](../../../../.github/workflows/hosted-supabase-audit.yml) | Hosted migration drift & guard checks (the new-migration guard also runs in `ci.yml` on every change) | `IMPLEMENTED` | `GAP-021`: hosted ledger stops at `00055`; `00056`–`00068` unapplied |
| [`oracle-staging.yml`](../../../../.github/workflows/oracle-staging.yml) | Validates `deploy/{oracle,coolify}/compose*.yaml`, deploy scripts, `talentsphere_app` role check via `scripts/check-deploy-compose.sh` (also run by `ci.yml` on every change) | `IMPLEMENTED` | Live Oracle VM bring-up & restore drill pending owner (`T-004`, `T-044`) |
| [`ready-after-ci.yml`](../../../../.github/workflows/ready-after-ci.yml) | `workflow_run` after CI — auto-marks draft PRs ready using `READY_PR_TOKEN` | `DOCUMENTED` | Requires owner secret `READY_PR_TOKEN` (`GAP-270`) |

---

## 3. Domain-to-Verification Traceability Matrix

| Domain / Capability Area | Primary Implementation Paths | Representative Passing Tests (`05ef130b`) | CI Workflow(s) | Canonical Status |
| --- | --- | --- | --- | --- |
| **D1 Identity, Auth, Resumes, Portfolio, Settings** | `apps/api/src/{server,session-cookie,resume-routes,portfolio-routes,file-routes,import-routes}.ts`, `apps/web/src/pages/{LoginPage,SignUpPage,ProfilePage,ResumesPage,PortfolioPage,SettingsPage,ImportPage}.tsx` | `tests/integration/session-cookie.test.ts`, `tests/pg/password-reset.test.ts`, `tests/pg/resumes.test.ts`, `tests/pg/erasure-completeness.test.ts`, `tests/e2e/auth-profile.spec.ts`, `tests/e2e/account-deletion.spec.ts` | `ci.yml` | `CONFLICTED` (`SSOT ADR-001` vs cookie; core `VERIFIED`) |
| **D2 Skills, Evidence, Work History, Career** | `apps/api/src/{skill-routes,skill-freshness-routes}.ts`, `packages/domain/src/{skill-signals,skill-decay,work-history-graph,career-goals}.ts`, `apps/web/src/pages/{EvidencePage,ReferencePage,CareerPage,GoalPage}.tsx` | `tests/pg/skill-signals.test.ts`, `tests/pg/skill-freshness.test.ts`, `tests/pg/career-goals.test.ts`, `tests/e2e/work-history-graph.spec.ts`, `tests/e2e/career-goal.spec.ts` | `ci.yml` | `VERIFIED` (`GAP-214` RLS & `T-001` email owner-gated) |
| **D3 Learning & Certificates** | `apps/api/src/storage/lms-store.ts`, `packages/domain/src/lms.ts`, `apps/web/src/pages/{LearningPage,CoursePage,VerifyPage}.tsx` | `tests/unit/lms-domain.test.ts`, `tests/integration/lms-courses.test.ts`, `tests/pg/lms.test.ts`, `tests/e2e/assessment-lms.spec.ts`, `tests/e2e/lesson-player.spec.ts` | `ci.yml` | `CONFLICTED` (`BR-091` 5 vs 3 lessons; core `VERIFIED`) |
| **D4 Assessments & Interviews** | `apps/api/src/{challenge-routes,interview-routes}.ts`, `apps/api/src/storage/{challenge-store,interview-store}.ts`, `apps/web/src/pages/AssessmentsPage.tsx` | `tests/integration/challenges-assessment.test.ts`, `tests/pg/challenges.test.ts`, `tests/pg/interviews.test.ts`, `tests/e2e/challenges.spec.ts`, `tests/e2e/technical-interview.spec.ts` | `ci.yml` | `VERIFIED` (Simulated code exec `T-013`; `F-88` parked; `F-45`<->`F-115` `CONFLICTED`) |
| **D5 Jobs, Recruiting & ATS** | `apps/api/src/{server,organization-routes,saved-job-routes,application-draft-routes}.ts`, `apps/web/src/pages/{JobsPage,JobDetailPage,ApplicationsPage,HiringPage,HiringJobPage}.tsx` | `tests/integration/jobs-applications.test.ts`, `tests/integration/application-draft-race.test.ts`, `tests/pg/job-alerts.test.ts`, `tests/pg/org-roles.test.ts`, `tests/e2e/core-loop.spec.ts`, `tests/e2e/offer-to-hire.spec.ts` | `ci.yml` | `CONFLICTED` (`GAP-290` `BR-15` cooldown; core loop `VERIFIED`) |
| **D6 Networking, Community & Reputation** | `apps/api/src/{connection-routes,warm-intro-routes,alumni-routes,gamification-routes,reputation-routes,endorsement-routes}.ts`, `apps/web/src/pages/NetworkPage.tsx` | `tests/integration/networking.test.ts`, `tests/integration/connection-block-list.test.ts`, `tests/integration/gamification.test.ts`, `tests/e2e/network-page.spec.ts`, `tests/e2e/reputation-engine.spec.ts` | `ci.yml` | `VERIFIED` (Connections durable; extras parked in `parked.ts`) |
| **D7 Communication & Worker** | `apps/api/src/{server,notification-routes}.ts`, `apps/worker/src/{index,loop,claim}.ts`, `apps/web/src/pages/{MessagesPage,ConversationPage,NotificationsPage}.tsx` | `tests/unit/worker-{claim,loop,queue}.test.ts`, `tests/pg/job-claim-fencing.test.ts`, `tests/integration/messaging.test.ts`, `tests/e2e/messaging.spec.ts` | `ci.yml` | `VERIFIED` (`T-001` live Brevo owner-gated) |
| **D8 AI & Market Intelligence** | `apps/api/src/{ai-routes,salary-routes,skill-forecast-routes}.ts`, `apps/api/src/storage/salary-store.ts` | `tests/integration/ai-gateway.test.ts`, `tests/pg/salaries.test.ts`, `tests/e2e/salary-intelligence.spec.ts`, `tests/e2e/skill-forecasting.spec.ts` | `ci.yml` | `CONFLICTED` (`BR-180` vs `ADR-028`; parked APIs `VERIFIED`) |
| **D9 Institutions & B2B2C** | `apps/api/src/alumni-routes.ts` (partial affiliation only) | `tests/integration/alumni-networks.test.ts` (subset only) | `ci.yml` | `DOCUMENTED` (`GAP-055`, `J-09`–`J-16` unbuilt) |
| **D10 Platform, Search, Billing, Security & Migrations** | `packages/ui/src/tokens.ts`, `apps/api/src/{server,billing-stripe,search-routes,durability,parked}.ts`, `supabase/migrations/` | `tests/unit/design-token-colors.test.ts`, `tests/unit/database-migrations.test.ts`, `tests/security/csrf-route-sweep.test.ts`, `tests/pg/billing.test.ts`, `tests/e2e/accessibility-axe.spec.ts`, `scripts/tests/*.py` | `ci.yml`, `docs-governance.yml`, `agent-governance.yml` | `CONFLICTED` (`GAP-271` `BR-154`; `GAP-263` branch ruleset `BLOCKED`; platform `VERIFIED`) |

---

## 4. Complete Categorized Gap Register (`GAP_REGISTER.md` — All `161` Rows)

Preserves exact [`../governance/GAP_REGISTER.md`](../../../governance/GAP_REGISTER.md) IDs (`GAP-001`–`GAP-294`, `161` rows; `133` unallocated numbers never reused). Note: inside `docs/SSOT.md` §24, `GAP-*` is an SSOT gap (`SSOT GAP-*` below); outside `SSOT.md`, bare `GAP-*` refers to `GAP_REGISTER.md` (`C-23`).

### 4.1 Summary by Category

| `GAP_REGISTER` Section | Row Count | Closed / Fixed | Partial | Open / Proposed / Owner | Accepted / By Design | Audit Row (Needs Closure Check) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2.1 Correctness and security | 14 | 10 | 3 | 0 | 1 | 0 |
| 2.2 Data integrity and database | 11 | 2 | 8 | 0 | 0 | 1 |
| 2.3 Architecture | 7 | 3 | 4 | 0 | 0 | 0 |
| 2.4 Missing product functionality | 6 | 4 | 2 | 0 | 0 | 0 |
| 2.5 UI and UX | 8 | 5 | 3 | 0 | 0 | 0 |
| 2.6 Backend and API | 3 | 3 | 0 | 0 | 0 | 0 |
| 2.7 Testing and quality | 6 | 2 | 4 | 0 | 0 | 0 |
| 2.8 Performance and scalability | 2 | 0 | 2 | 0 | 0 | 0 |
| 2.9 Deployment and operations | 5 | 1 | 4 | 0 | 0 | 0 |
| 2.10 Maintenance, technical debt and documentation | 4 | 2 | 1 | 0 | 0 | 1 |
| 2.15 Gaps found by the round-2 reviews, 2026-12-01 | 8 | 3 | 2 | 3 | 0 | 0 |
| 2.16 Gaps found by the engineering audit, 2026-12-02 | 8 | 7 | 1 | 0 | 0 | 0 |
| 2.17 Verification of `main` at `6078e2e`, 2026-12-02 | 2 | 2 | 0 | 0 | 0 | 0 |
| 2.18 Gaps found by the specialist council review, 2026-12-02 | 68 | 46 | 9 | 8 | 2 | 3 |
| 4. Gaps closed by this audit (documentation only) | 9 | 9 | 0 | 0 | 0 | 0 |
| **Total (`GAP_REGISTER.md`)** | **161** | **99** | **43** | **11** | **3** | **5** |

### 4.2 Complete `GAP-*` Row Index (`161` Rows Across All Sections)

| Category (`GAP_REGISTER.md`) | ID | Severity | Recorded Label | Canonical Tag | Summary |
| --- | --- | --- | --- | --- | --- |
| Correctness and security | `GAP-001` | High | CLOSED (see §2.12) | `VERIFIED` (Closed/Fixed) | The web page itself has no Content-Security-Policy, HSTS or Permissions-Policy. Helmet add |
| Correctness and security | `GAP-002` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | Register, login, password change and sign-out-others still return the session `token` in t |
| Correctness and security | `GAP-003` | Medium | PARTLY FIXED (see §2.12) | `IMPLEMENTED` (Partial) | The API and worker connect as the PostgreSQL superuser in the Oracle compose file; no tabl |
| Correctness and security | `GAP-004` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | Password reset does not fail closed when email delivery is unconfigured: it answers 202 an |
| Correctness and security | `GAP-005` | Medium | PARTLY FIXED (see §2.13) | `IMPLEMENTED` (Partial) | Password change, reset and sign-out-others are audited only to an in-memory array; logins  |
| Correctness and security | `GAP-006` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | Admin role and status changes are written, then audited in a separate step outside the tra |
| Correctness and security | `GAP-007` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | Login rate limit is keyed on IP plus email, so varying the email bypasses it; every login  |
| Correctness and security | `GAP-008` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | `TOKEN_SECRET` doubles as the file-URL signing key, and the signed download URL (with `sig |
| Correctness and security | `GAP-009` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | `packages/domain/src/input-security.ts` calls itself the mandatory input firewall, but no  |
| Correctness and security | `GAP-010` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | The client-bundle secret scan checks 5 names and misses `STRIPE_SECRET_KEY`, `STRIPE_WEBHO |
| Correctness and security | `GAP-011` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | `POST /moderation/scan` is anonymous and accepts 10,000 characters; `GET /feedback/aggrega |
| Correctness and security | `GAP-012` | Medium | BY DESIGN (ADR-024); executor open as T-002, see §2.11 | `DOCUMENTED` (Accepted/By Design) | Erasure execute ignores the request grace period (open CF-33, issue #45). The rule itself  |
| Correctness and security | `GAP-013` | Low | PARTIALLY VERIFIED | `IMPLEMENTED` (Partial) | No idle timeout, MFA or sign-up email verification. Recorded on 2026-11-30 as an accepted  |
| Correctness and security | `GAP-014` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | Non-UUID path ids reach `uuid` columns unguarded in the file and saved-search stores (only |
| Data integrity and database | `GAP-020` | High | PARTIALLY VERIFIED | `IMPLEMENTED` (Partial) | Migrations are not self-contained: 00022, 00026, 00029 and 00038-00041 depend on the org a |
| Data integrity and database | `GAP-021` | High | PARTIALLY VERIFIED; docs reconciled 2026-12-17: `deploy/oracle/NEW_SUPABASE | `IMPLEMENTED` (Partial) | The hosted Supabase adapter and its status pages stop at 00054/00055; 00056-00066 (files,  |
| Data integrity and database | `GAP-022` | Medium | VERIFIED (profiles) | `UNKNOWN` / Audit Row | `profiles.user_id` and `org_memberships.user_id` have no foreign key to `users`; nor do `j |
| Data integrity and database | `GAP-023` | Medium | PARTIALLY VERIFIED | `IMPLEMENTED` (Partial) | Mixed identity keys: several columns named `user_id` hold profile ids (`course_enrollments |
| Data integrity and database | `GAP-024` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | `certificate_revocations` is never written: revocation is stored on `course_certificates`  |
| Data integrity and database | `GAP-025` | Medium | PARTIALLY VERIFIED | `IMPLEMENTED` (Partial) | Erasure hard-deletes invoices and billing events. |
| Data integrity and database | `GAP-026` | Medium | PARTLY FIXED 2026-12-02 (ADR-044): an hourly sweep in the API carries out e | `IMPLEMENTED` (Partial) | No retention purge for expired password-reset tokens or import batches (parsed personal da |
| Data integrity and database | `GAP-027` | Low | PARTIALLY VERIFIED | `IMPLEMENTED` (Partial) | Deleting an organisation would cascade through jobs to candidates' applications and eviden |
| Data integrity and database | `GAP-028` | Low | PARTIALLY FIXED: migration 00068 adds `uq_job_alerts_search_job` and `idx_j | `IMPLEMENTED` (Partial) | About 15 foreign-key columns on cascade or lookup paths have no index; `job_alerts` has no |
| Data integrity and database | `GAP-029` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | The hosted-migration guard only scans files named `NNNNN_x.sql` while the runner applies a |
| Data integrity and database | `GAP-030` | Medium | PARTIALLY VERIFIED; 48 on 2026-12-08 after ADR-038, ADR-040 and the intervi | `IMPLEMENTED` (Partial) | 58 tables exist that no production SQL reads or writes, because their modules keep state i |
| Architecture | `GAP-040` | High | MOSTLY FIXED 2026-12-02 (ADR-042): every in-memory module outside the beta  | `IMPLEMENTED` (Partial) | At the audit, 106 routes (of 298 unique) kept state in process Maps (round 2 moved 14 of t |
| Architecture | `GAP-041` | Medium | PARTIALLY VERIFIED; narrowed 2026-12-02: only password reset has a real con | `IMPLEMENTED` (Partial) | Background jobs are enqueued after the write commits, failures are logged and swallowed, a |
| Architecture | `GAP-042` | Medium | PARTIALLY VERIFIED; partly fixed in PR #156, see §2.11 | `IMPLEMENTED` (Partial) | Business rules are restated in route handlers (admin self-demotion, BR-173 question-bank a |
| Architecture | `GAP-043` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | Role vocabulary drift: `assertPlatformAdmin` also accepts `admin`, `HIRING_ROLES` includes |
| Architecture | `GAP-044` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | The API does not use `packages/observability`; it builds its own logger with a different r |
| Architecture | `GAP-045` | Low | PARTIALLY VERIFIED; narrowed 2026-12-17 (T-098): `tests/pg/malformed-path-i | `IMPLEMENTED` (Partial) | No route validates path parameters and no route uses Fastify schemas; params are cast. |
| Architecture | `GAP-046` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | Admin user changes, data export and erasure execute write durable rows but carry the `ephe |
| Missing product functionality | `GAP-050` | Medium | CLOSED (see §2.13) | `VERIFIED` (Closed/Fixed) | The candidate cannot accept or decline an offer; only the hiring team can mark "hired". |
| Missing product functionality | `GAP-051` | Medium | PARTIALLY VERIFIED | `IMPLEMENTED` (Partial) | Recruiters have no candidate search or sourcing screen, and no interview scheduling or sco |
| Missing product functionality | `GAP-052` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | No onboarding: a new candidate lands on `/dashboard`, and goal, skills and career are link |
| Missing product functionality | `GAP-053` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | Durable application-draft APIs exist but the web app never calls them; the cover letter is |
| Missing product functionality | `GAP-054` | Medium | FIXED IN CODE 2026-12-01 (ADR-039, see §2.14); proven only when staging run | `VERIFIED` (Closed/Fixed) | Uploads cannot work in any deployed variant: no compose file configures ClamAV or persiste |
| Missing product functionality | `GAP-055` | Low | PARTIALLY VERIFIED | `IMPLEMENTED` (Partial) | Institution admins and hiring managers have no UI of their own: `institution_admin` gets t |
| UI and UX | `GAP-060` | High | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | The web app never reads the `x-talentsphere-durability` header. (At the time of the audit) |
| UI and UX | `GAP-061` | High | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | `/assessments` has no entry point; Portfolio, Resumes, Network and Learning are reachable  |
| UI and UX | `GAP-062` | High when Stripe on / else Low | PARTIALLY VERIFIED (open copy/return) | `IMPLEMENTED` (Partial) | The pricing page says "free, no card" even when Stripe checkout is enabled, and ignores th |
| UI and UX | `GAP-063` | Medium | PARTIALLY VERIFIED; partly fixed in PR #156, see §2.11. T-061 (2026-12-06): | `IMPLEMENTED` (Partial) | Inconsistent error handling: Evidence drops the server reason and has no retry, Learning h |
| UI and UX | `GAP-064` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | Misleading empty states: Learning says "No courses match these filters" with no filter set |
| UI and UX | `GAP-065` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | No service worker is registered, so the app is installable but has no offline shell, contr |
| UI and UX | `GAP-066` | Low | PARTIALLY VERIFIED; hex colours in the web app's TypeScript replaced by tok | `IMPLEMENTED` (Partial) | Design-system drift: no radius, z-index or focus tokens; motion tokens differ from the doc |
| UI and UX | `GAP-067` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | The 404 page hard-codes `support@talentsphere.io` while the layout treats the support cont |
| Backend and API | `GAP-070` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | No server-side connection or request timeouts are set on Fastify. |
| Backend and API | `GAP-071` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | 15 declared settings are never read (`API_URL`, `LOG_FORMAT`, `DIRECT_URL`, four `SUPABASE |
| Backend and API | `GAP-072` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | `TRUST_PROXY` and the rate-limit settings are not checked at boot, although OPERATIONS.md  |
| Testing and quality | `GAP-080` | High | PARTLY FIXED (see §2.13) | `IMPLEMENTED` (Partial) | No journey is driven to its end state in a browser: `core-loop.spec.ts` stops at a status  |
| Testing and quality | `GAP-081` | Medium | PARTLY FIXED (PR #156, see §2.11) | `IMPLEMENTED` (Partial) | Authorization predicates and redaction are never named in a unit test: `canAccessFile`, `c |
| Testing and quality | `GAP-082` | Medium | PARTIALLY VERIFIED; on 2026-12-05 (T-054) the accessibility spec covers the | `IMPLEMENTED` (Partial) | The accessibility spec audits 9 of 33 routes with no axe or contrast check; performance gu |
| Testing and quality | `GAP-083` | Low | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | Wrong ID tags in tests: F-130 (Freelance Marketplace) is tagged on behavioral-discovery te |
| Testing and quality | `GAP-084` | Medium | CLOSED (see §2.12) | `VERIFIED` (Closed/Fixed) | The Vitest suite needs `tsc -b` output first (two tests import `packages/domain/dist`), an |
| Testing and quality | `GAP-085` | Low | PARTLY FIXED (PR #156, see §2.11; updated 2026-12-17): `tests/unit/database | `IMPLEMENTED` (Partial) | The migration guard tests assert on SQL text only, and 15 migrations are named by no test. |
| Performance and scalability | `GAP-090` | Low | PARTIALLY VERIFIED | `IMPLEMENTED` (Partial) | Boot hydration reads 23 whole tables (including all messages and notifications) into the s |
| Performance and scalability | `GAP-091` | Low | PARTIALLY VERIFIED | `IMPLEMENTED` (Partial) | Rate-limit counters and login-failure counts are per process and reset on restart; there i |
| Deployment and operations | `GAP-100` | High | CLOSED (see §2.12) | `VERIFIED` (Closed/Fixed) | `/ready` and `/health` are not routed through Caddy: only `/api/*` reaches the API, so `ht |
| Deployment and operations | `GAP-101` | High before real users | PARTLY FIXED (see §2.12) | `IMPLEMENTED` (Partial) | Backups are manual, local and unencrypted; nothing schedules them; the hosted variant has  |
| Deployment and operations | `GAP-102` | Medium | PARTLY FIXED (see §2.12) | `IMPLEMENTED` (Partial) | The container image ships source and dev dependencies; no health checks for API, worker or |
| Deployment and operations | `GAP-103` | Medium | PARTLY FIXED (see §2.12) | `IMPLEMENTED` (Partial) | CI has no `permissions:` block, no dependency or image scan, and validates one of three co |
| Deployment and operations | `GAP-104` | Medium | PARTIALLY VERIFIED | `IMPLEMENTED` (Partial) | No alert wiring: OPERATIONS.md says to alert on error-level logs, but nothing ships logs o |
| Maintenance, technical debt and documentation | `GAP-110` | Medium | PARTLY FIXED (2026-12-17): top `Superseded rows` blockquote in `docs/report | `IMPLEMENTED` (Partial) | The 2026-10-21 feature status report is still the only per-feature status source, and the  |
| Maintenance, technical debt and documentation | `GAP-111` | Medium | CLOSED (PR #156, see §2.11) | `VERIFIED` (Closed/Fixed) | `docs/system-model/06-route-authorization.md` labels connections, portfolio, LMS, certific |
| Maintenance, technical debt and documentation | `GAP-112` | Low | CLOSED (see §2.11, §2.12) | `VERIFIED` (Closed/Fixed) | Unused or misleading scaffolding: `components/CareerPaths.tsx` is imported nowhere; the Po |
| Maintenance, technical debt and documentation | `GAP-113` | Low | VERIFIED (generated) | `UNKNOWN` / Audit Row | The route modules' feature IDs are sparse: 201 of 301 endpoints and 28 of 33 screens cite  |
| Gaps found by the round-2 reviews, 2026-12-01 | `GAP-209` | High | FIXED IN SOURCE 2026-12-02 (T-044): `backup.sh` archives the volume when `F | `VERIFIED` (Closed/Fixed) | Uploaded files on the `files_data` volume are not backed up: `backup.sh` dumps only Postgr |
| Gaps found by the round-2 reviews, 2026-12-01 | `GAP-210` | Medium | PARTLY CLOSED 2026-12-02: migration 00067 adds the actor and event filter i | `IMPLEMENTED` (Partial) | Every pipeline move now lands in `admin_audit_logs`, whose only index is `(created_at, id) |
| Gaps found by the round-2 reviews, 2026-12-01 | `GAP-211` | Low | CLOSED 2026-12-02: `tests/pg/account-security-audit.test.ts` forces the aud | `VERIFIED` (Closed/Fixed) | No test proves the pipeline audit row rolls back with a failed move; both tests check only |
| Gaps found by the round-2 reviews, 2026-12-01 | `GAP-212` | Medium | PARTLY CLOSED 2026-12-02: `RecordWriteGuard` (`apps/api/src/storage/write-g | `IMPLEMENTED` (Partial) | The write-through stores (résumés, skill freshness, and the older portfolio store) have no |
| Gaps found by the round-2 reviews, 2026-12-01 | `GAP-213` | Medium | CLOSED 2026-12-02, PR #160: skill freshness and résumé exports are in the e | `VERIFIED` (Closed/Fixed) | The data export (`compileDataExportArchive`) leaves out skill freshness and résumé exports |
| Gaps found by the round-2 reviews, 2026-12-01 | `GAP-214` | Low | OPEN, held for the owner: a security-policy change, so AGENTS.md requires e | `DOCUMENTED` (Open) | The 00025 RLS policies on `skill_freshness` compare `auth.uid()` with `candidate_id`, whic |
| Gaps found by the round-2 reviews, 2026-12-01 | `GAP-215` | Low | OPEN; narrowed 2026-12-05 (T-056): the sweep now also opens the sign-in pag | `DOCUMENTED` (Open) | The durability sweep covers page loads of 25 screens only: no clicks, billing off (so the  |
| Gaps found by the round-2 reviews, 2026-12-01 | `GAP-216` | Medium | OPEN (owner ops, checked on the staging host; joins GAP-102) | `DOCUMENTED` (Open) | The `clamav` service has no memory limit or health check, and the API waits only for `serv |
| Gaps found by the engineering audit, 2026-12-02 | `GAP-217` | High | CLOSED 2026-12-02 (ADR-041): recruiter-only data needs a hiring membership  | `VERIFIED` (Closed/Fixed) | Anyone can sign up with `role: 'recruiter'` and then read every `recruiters_only` profile, |
| Gaps found by the engineering audit, 2026-12-02 | `GAP-218` | High | CLOSED 2026-12-02: search calls `canViewPortfolioProject`; `tests/integrati | `VERIFIED` (Closed/Fixed) | Anonymous search lists `connections_only` and `recruiters_only` portfolio projects (title, |
| Gaps found by the engineering audit, 2026-12-02 | `GAP-219` | Medium | CLOSED 2026-12-02: the recipient's profile privacy applies; endorser and no | `VERIFIED` (Closed/Fixed) | `GET /skills/endorsements/recipients/:id` answers anonymously with every endorsement, its  |
| Gaps found by the engineering audit, 2026-12-02 | `GAP-220` | Medium | CLOSED 2026-12-02: unknown candidate 404, hidden candidate 403 unless they  | `VERIFIED` (Closed/Fixed) | Talent pools accept `connections_only` candidates the recruiter is refused and ids of peop |
| Gaps found by the engineering audit, 2026-12-02 | `GAP-221` | High (public launch) | CLOSED for the closed beta 2026-12-02 (ADR-041): `ORGANIZATION_CREATION`, a | `VERIFIED` (Closed/Fixed) | Any signed-in account can create an organization under any name and website, become its ow |
| Gaps found by the engineering audit, 2026-12-02 | `GAP-222` | Medium | CLOSED 2026-12-02: the reset email is queued directly and the token removed | `VERIFIED` (Closed/Fixed) | Password reset stores the token, then enqueues through `dispatchJob`, which swallows a fai |
| Gaps found by the engineering audit, 2026-12-02 | `GAP-223` | Low | CLOSED 2026-12-02: the endorser's evidence is read by profile id; `tests/in | `VERIFIED` (Closed/Fixed) | Endorsement weighting looks up the endorser's evidence by user id in a map keyed by profil |
| Gaps found by the engineering audit, 2026-12-02 | `GAP-224` | Low | PARTLY CLOSED 2026-12-02: `twoFactorEnabled` accepts only `false`. The stor | `IMPLEMENTED` (Partial) | `PATCH /settings` accepts and stores `twoFactorEnabled` and an encrypted `byoAiKey`; nothi |
| Verification of `main` at `6078e2e`, 2026-12-02 | `GAP-225` | Low | FIXED 2026-12-02 (owner approved the compose change): the worker waits 35 s | `VERIFIED` (Closed/Fixed) | The worker's stop deadline (8 s, under Docker's 10 s grace) is shorter than the email send |
| Verification of `main` at `6078e2e`, 2026-12-02 | `GAP-226` | Low | FIXED 2026-12-02 (PR #165): the worker releases an unstarted claim with `Jo | `VERIFIED` (Closed/Fixed) | A job claimed but not started because its lease is nearly over ("lapsed") still used an at |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-227` | Low | CLOSED 2026-12-02 (PR #167): the API refuses to start with either level in  | `VERIFIED` (Closed/Fixed) | A deployed boot accepted `LOG_LEVEL=debug` or `trace`. |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-228` | Low | CLOSED 2026-12-02 (ADR-045): all five resume routes and the draft and refer | `VERIFIED` (Closed/Fixed) | Resume routes answered 403 for another person's resume and 404 for a missing one, so ids c |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-229` | Low, Medium for the missing permission check | CLOSED 2026-12-02 (ADR-045): without `orgId` only organizations where the p | `VERIFIED` (Closed/Fixed) | A talent pool created or listed without `orgId` used the person's first membership, whatev |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-230` | Medium | CLOSED 2026-12-02 (ADR-045): the object is deleted first and the row only a | `VERIFIED` (Closed/Fixed) | Erasure deleted the file row, then the stored object, and only logged a failed object dele |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-231` | Medium | PARTLY CLOSED 2026-12-02: the erasure ledger (`tests/helpers/erasure-invent | `IMPLEMENTED` (Partial) | Test gaps behind "tested" claims: no object-level authorization sweep (the route sweep che |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-232` | Medium | CLOSED 2026-12-02 (owner-approved protected-file changes, ADR-046, ADR-047) | `VERIFIED` (Closed/Fixed) | The pnpm 11.7.0 and Fastify 5.12.5 pins were reported as affected by two advisories, and C |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-233` | Low, Medium for `moderation_reports` | OWNER (R-09b): decide delete, clear or retain for each, then change the led | `DOCUMENTED` (Open) | Seven tables keep rows keyed to the person after erasure with no recorded decision: `certi |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-234` | Medium | PARTLY CLOSED 2026-12-02: seven tables moved to verified by seeding evidenc | `IMPLEMENTED` (Partial) | Five tables the app writes are not exercised by the erasure test: `challenge_submissions`, |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-235` | High | CLOSED 2026-12-02 (owner-approved, ADR-047): `zod` 4.6.7, `react-router-dom | `VERIFIED` (Closed/Fixed) | `pnpm audit` reported 27 advisories after the Fastify bump: 2 critical and 3 high in test  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-236` | Low | CLOSED 2026-12-02 (UI copy pass): the messages now read "End date cannot be | `VERIFIED` (Closed/Fixed) | Two validation messages on the work-history form showed users an internal rule ID, "(Anti- |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-237` | Low | OWNER (documentation): decide whether they become registry rules and which  | `DOCUMENTED` (Open) | The business-rule registry has no rule for two checks the app enforces: an end date before |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-238` | Low | FIXED 2026-12-14 on owner decision (asked in session; owner chose to match  | `VERIFIED` (Closed/Fixed) | The static page metadata uses the vision wording, "PWA-first Career Operating System" with |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-239` | Medium | CLOSED (sign-in, alignment, Jobs filters, form width); remainder open | `VERIFIED` (Closed/Fixed) | A design pass over the web UI found the look was already the project's own (flat cards, on |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-240` | Low | CLOSED 2026-12-07 (PR #200, PR #201; regression tests added 2026-12-17): th | `VERIFIED` (Closed/Fixed) | Unknown URLs answered HTTP 200: both Caddyfiles used `try_files {path} /index.html`, so th |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-241` | Low | ACCEPTED RISK 2026-12-07, revisit when email delivery is established. Sign- | `DOCUMENTED` (Accepted/By Design) | `POST /auth/register` answers 409 `CONFLICT` for an email that already has an account, so  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-242` | Medium | CLOSED 2026-12-08: the flag and its audit row are one `persist()` transacti | `VERIFIED` (Closed/Fixed) | `PUT /admin/feature-flags/:key` and `POST /admin/maintenance` wrote the flag, then appende |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-243` | Low | CLOSED 2026-12-08: per-account budgets (`ai` and `imports` 20, `search` and | `VERIFIED` (Closed/Fixed) | Search, AI, imports and the recruiter segmentation and discovery routes shared the global  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-244` | Low | CLOSED 2026-12-08: scan 30 and report submission 10 per window per account; | `VERIFIED` (Closed/Fixed) | `POST /moderation/scan` and `POST /moderation/reports` need only a signed-in session and h |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-245` | Medium | CLOSED 2026-12-08: the pool route uses the same stealth rule as `mayProfile | `VERIFIED` (Closed/Fixed) | The talent-pool stealth check read `profile.isStealthMode`, which nothing sets, so a candi |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-246` | Medium | CLOSED 2026-12-08: the evidence is revoked with the certificate (`revokeEvi | `VERIFIED` (Closed/Fixed) | Revoking a course certificate left its linked course-completion evidence in place, so the  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-247` | Medium | CLOSED 2026-12-08: the rate limit (`warm-intro` and `connection-request` bu | `VERIFIED` (Closed/Fixed) | `POST /connections/request`, `GET /networking/warm-intros/paths` and `POST /networking/war |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-248` | Medium | CLOSED 2026-12-08: the domain rule `isConnected === false` throws `FORBIDDE | `VERIFIED` (Closed/Fixed) | `POST /skills/endorsements` let anyone endorse anyone, against BR-131 (endorsements requir |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-249` | Low | CLOSED 2026-12-08 (owner decisions): a recipient's `blockedUserIds` now ref | `VERIFIED` (Closed/Fixed) | A person could not block unwanted connection requests (CF-39), and CF-36's anonymous reads |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-250` | Low | CLOSED 2026-12-08 (owner decision): writes answer 503 while it is on; reads | `VERIFIED` (Closed/Fixed) | Maintenance mode only changed the diagnostics output; it blocked no traffic (CF-42). |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-251` | Medium | CLOSED 2026-12-08 (owner decision): the assistant reads skills only with `a | `VERIFIED` (Closed/Fixed) | The "Allow TalentSphere AI to use my profile data" setting was stored but never read: the  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-252` | Medium | FIXED 2026-12-08 for the single-account case: the floor counts distinct peo | `VERIFIED` (Closed/Fixed) | A single account could fill a company salary cohort: the floor of 3 (BR-180) counted repor |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-253` | Medium | CLOSED 2026-12-08: `readSettings` reads the durable row on every call and r | `VERIFIED` (Closed/Fixed) | Privacy settings read for other-user checks (AI consent, block list, inbox, activity, anal |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-254` | Medium | CLOSED 2026-12-08: the self-claim route and its contract are removed; XP is | `VERIFIED` (Closed/Fixed) | Any account could award itself XP and badges through `POST /gamification/claim-activity` ( |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-255` | Medium | CLOSED 2026-12-08: every interview write goes to PostgreSQL first, then the | `VERIFIED` (Closed/Fixed) | Technical interviews (questions, assessments, scorecards, AI feedback) lived in process me |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-256` | Medium | CLOSED 2026-12-08: a submission or withdrawal goes to PostgreSQL first, the | `VERIFIED` (Closed/Fixed) | Salary reports lived in process memory although migration 00023 had the table (CF-43, issu |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-257` | Low | CLOSED 2026-12-08 (documentation only; the salary row is now T-083; the unu | `VERIFIED` (Closed/Fixed) | Documentation drift after the durable interview and salary stores: `DATABASE.md` still lis |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-258` | Low | CLOSED 2026-12-09 (see the next cell); the label read OPEN by mistake until | `VERIFIED` (Closed/Fixed) | The execution evidence behind the mind map is stale: `docs/mindmap/quality/EXECUTION_RESUL |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-259` | Low | FIXED 2026-12-17 on branch `claude/sleepy-darwin-t9yc9s`: `extract.py` pars | `VERIFIED` (Closed/Fixed) | The mind map generator counts `STATELESS_ROUTES` entries as durable: `extract.py` builds o |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-260` | Low | CLOSED 2026-12-09 for the documents (rule: outside `SSOT.md` a bare `GAP-nn | `VERIFIED` (Closed/Fixed) | The `GAP-` prefix names two different series: `SSOT.md` §24 (product-intent gaps, `SSOT GA |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-261` | Medium | OPEN. Documentation cannot close it, and it is stated, not fixed: the table | `DOCUMENTED` (Open) | Route authorization has no machine-checkable matrix. `docs/system-model/06-route-authoriza |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-262` | Medium | PARTIAL 2026-12-09 (the page-leave race is fixed; the arrival-order residua | `IMPLEMENTED` (Partial) | The application draft can lose the newest edit when the tab closes during a save. `sendDra |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-263` | High | OPEN, **Owner**: set `enforcement: active`, `ref_name.include: ["~DEFAULT_B | `DOCUMENTED` (Open) | Nothing enforces required review or CI before merge. The `Main` ruleset (id 25351558) rema |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-264` | Low | OPEN. Not changed: a status-code change is an API behavior change for the o | `DOCUMENTED` (Open) | A portfolio project can be probed by id. `GET /api/v1/portfolio/projects/:id` answers 404  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-265` | Low | PARTIAL. The commit and push rule in `CLAUDE.md` now follows the session ru | `IMPLEMENTED` (Partial) | Agent instructions were duplicated and one conflicted. `CLAUDE.md` said "Do not commit or  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-266` | Medium | PARTIAL. `.github/workflows/codex-review.yml` now triggers on `pull_request | `IMPLEMENTED` (Partial) | Codex does not review draft PRs, so a PR opened as a draft can be merged before any indepe |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-267` | Medium | OPEN. Not changed: the fix is a client revision (for example a per-tab coun | `DOCUMENTED` (Open) | The draft write queue orders writes by arrival, not by send. If the pagehide flush (`keepa |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-268` | Low | FIXED 2026-12-17 (T-097): the apply handler's draft step now runs in the dr | `VERIFIED` (Closed/Fixed) | Submitting an application and the first autosave of its draft are not serialized. `POST /a |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-269` | Medium | PARTIAL (draft path and Claude post-step verified on #255; the limit-messag | `IMPLEMENTED` (Partial) | There is no automatic reviewer when Codex is at its usage limit, so PRs can sit unreviewed |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-270` | Medium | PARTIAL. Not fixed by Claude on purpose: running Claude when Codex is merel | `IMPLEMENTED` (Partial) | Codex does not always answer an automatic `@codex review` on a ready PR, and Claude must n |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-271` | Low | VERIFIED (code and registry text read 2026-12-10; the intended rule is not  | `UNKNOWN` / Audit Row | The moderation appeal window is tagged with a business rule that says something else. `res |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-272` | Low | FIXED 2026-12-21 (PR #400, row updated by hand after this view's `05ef130b` basis) | `VERIFIED` (Closed/Fixed) | `deploy/oracle/README.md` is out of date against `deploy/oracle/compose.yaml`. Its limitat |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-273` | Low | OPEN. Not edited: the registry is the canonical identity list and a phase c | `DOCUMENTED` (Open) | `FEATURE_REGISTRY.md` plans features before the features they depend on. A script over the |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-274` | Low | CLOSED | `VERIFIED` (Closed/Fixed) | Conflicting feature-status reading instructions (closed) |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-275` | Medium | PARTIAL 2026-12-12: added a reusable autonomous-engineering skill for the . | `IMPLEMENTED` (Partial) | No first-party end-to-end orchestrator coordinates product research, specialist engineerin |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-276` | Medium | PARTIAL 2026-12-12: added a mandatory review → issue assigned to actual PR  | `IMPLEMENTED` (Partial) | PR review findings are not governed by a mandatory reviewer-to-author remediation loop. Th |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-277` | Medium | FIXED 2026-12-14 on branch `claude/amazing-hamilton-ir39bw`, merged into `m | `VERIFIED` (Closed/Fixed) | `pnpm test:security`, one of the four suites AGENTS.md and `tests/AGENTS.md` require, exit |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-278` | Low | ACCEPTED 2026-12-14 on owner decision (asked in session; owner chose to kee | `DOCUMENTED` (Accepted/By Design) | The web app ships as one 521 kB script (148 kB gzipped): every page is imported eagerly in |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-279` | Medium | FIXED 2026-12-14 on branch `claude/amazing-hamilton-ir39bw`, merged into `m | `VERIFIED` (Closed/Fixed) | In forced-colors mode (Windows High Contrast) buttons and fields showed no keyboard focus  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-280` | Low | PROPOSED, OWNER (protected workflow path): make the cancel conditional, for | `DOCUMENTED` (Open) | Editing a pull request's title or description while CI runs cancels that CI run. `ci.yml`  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-281` | Medium | FIXED 2026-12-14 on branch `claude/amazing-hamilton-ir39bw`, merged into `m | `VERIFIED` (Closed/Fixed) | Text with no spaces (a long company or person name, an email, a URL) ran past the right ed |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-282` | Low | FIXED 2026-12-14 on branch `claude/amazing-hamilton-ir39bw`, merged into `m | `VERIFIED` (Closed/Fixed) | A conversation or an applicant list that does not exist, or that belongs to someone else,  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-283` | Low | FIXED 2026-12-14 on branch `claude/amazing-hamilton-ir39bw`, merged into `m | `VERIFIED` (Closed/Fixed) | A failed work-history load on `/evidence` showed its reason in a plain notice with no retr |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-284` | Medium | FIXED 2026-12-14 | `VERIFIED` (Closed/Fixed) | Keyboard focus was lost whenever a button's request ran. The shared `Button` set the nativ |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-285` | Medium | FIXED 2026-12-14 on branch `claude/amazing-hamilton-ir39bw`, merged into `m | `VERIFIED` (Closed/Fixed) | The course page's lesson buttons used `all: unset`, which also removed the keyboard focus  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-286` | Low | FIXED 2026-12-14 on branch `claude/amazing-hamilton-ir39bw`, merged into `m | `VERIFIED` (Closed/Fixed) | The button inside a file field (Import, Résumés) was the browser's own grey button, which  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-287` | Low | FIXED 2026-12-14 on branch `claude/amazing-hamilton-ir39bw`, merged into `m | `VERIFIED` (Closed/Fixed) | A display heading that wrapped to two lines kept the body's 1.6 line height: on the pricin |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-288` | Low | FIXED 2026-12-14 on branch `claude/amazing-hamilton-ir39bw`, merged into `m | `VERIFIED` (Closed/Fixed) | The UI copy still carried slop that the earlier pass (T-048) missed, because that pass jud |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-289` | Medium | FIXED 2026-12-14 on branch `claude/amazing-hamilton-ir39bw`, merged into `m | `VERIFIED` (Closed/Fixed) | The recruiter's applicant list showed how a role was verified only as text and a "Best ver |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-290` | Low | VERIFIED (observed 2026-12-15 on PostgreSQL 16 with 68 migrations; the inte | `UNKNOWN` / Audit Row | The SSOT and the registry say a candidate who withdraws an application waits 90 days befor |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-291` | Low | VERIFIED (observed 2026-12-16; the intended policy for these routes is not  | `UNKNOWN` / Audit Row | `GAP-228` set the rule that another person's private record answers `404`, with the same b |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-292` | Low | FIXED 2026-12-17 on branch `claude/sleepy-darwin-t9yc9s`: `api.ts` exports  | `VERIFIED` (Closed/Fixed) | Sign-in blamed the password for failures that were not about it, and could leak a server e |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-293` | Low | FIXED 2026-12-17, merged in PR #365 (`056185d`): a synchronous `useRef` re- | `VERIFIED` (Closed/Fixed) | Sign-up had the same blind spots as sign-in (GAP-292), plus a double submit. `SignUpPage`  |
| Gaps found by the specialist council review, 2026-12-02 | `GAP-294` | Low | FIXED 2026-12-17 on branch `claude/sleepy-darwin-t9yc9s`: the submit uses ` | `VERIFIED` (Closed/Fixed) | The public reference form (`/reference/:id#token=…`), used by referees who have no account |
| Gaps closed by this audit (documentation only) | `GAP-200` | Low | CLOSED (doc-only) | `VERIFIED` (Closed/Fixed) | The mind map's route scanner read only `server.ts` and `billing-stripe.ts`, so after the A |
| Gaps closed by this audit (documentation only) | `GAP-201` | Low | CLOSED (doc-only) | `VERIFIED` (Closed/Fixed) | API_CONTRACTS.md said routes live only in `server.ts` and `billing-stripe.ts`, missed the  |
| Gaps closed by this audit (documentation only) | `GAP-202` | Low | CLOSED (doc-only) | `VERIFIED` (Closed/Fixed) | ARCHITECTURE §12 still said organisation actions accept any membership (fixed by ADR-032), |
| Gaps closed by this audit (documentation only) | `GAP-203` | Low | CLOSED (doc-only) | `VERIFIED` (Closed/Fixed) | SECURITY.md claimed CSP for "both deployed environments" (only API JSON gets it), said not |
| Gaps closed by this audit (documentation only) | `GAP-204` | Low | CLOSED (doc-only) | `VERIFIED` (Closed/Fixed) | OPERATIONS.md overstated boot enforcement, omitted `/ready` and the file-storage settings, |
| Gaps closed by this audit (documentation only) | `GAP-205` | Low | CLOSED (doc-only) | `VERIFIED` (Closed/Fixed) | DATABASE.md said 56 migrations and 112 tables, had garbled `?` arrows, and two stale durab |
| Gaps closed by this audit (documentation only) | `GAP-206` | Low | CLOSED (doc-only) | `VERIFIED` (Closed/Fixed) | TESTING.md reported a baseline from `9b3032f` and a six-step CI list (CI has 13 steps). |
| Gaps closed by this audit (documentation only) | `GAP-207` | Low | CLOSED (doc-only) | `VERIFIED` (Closed/Fixed) | APP_FLOW.md missed four routes and called Portfolio and Network ephemeral (both durable). |
| Gaps closed by this audit (documentation only) | `GAP-208` | Low | CLOSED (doc-only) | `VERIFIED` (Closed/Fixed) | The ADR file's status line stopped at ADR-031; FEATURE_REGISTRY sent readers only to the s |

---

## 5. SSOT Intent Gaps (`SSOT.md` §24 — All `38` `SSOT GAP-*` Rows)

All `38` `SSOT GAP-001`–`SSOT GAP-038` rows from [`../SSOT.md`](../../../SSOT.md) §24. Note the **`25` exact numeric collisions** with `GAP_REGISTER.md` (`001`–`014` and `020`–`030`, conflict `C-23`); in the former `knowledge_graph.json` (removed 2026-12-21), these were keyed `SSOT-GAP-001`..`SSOT-GAP-038`.

| ID | Domain Code | Gap Topic | SSOT Recorded Resolution / Status | Canonical Tag |
| --- | --- | --- | --- | --- |
| `SSOT GAP-001` | D, N | Salary-range representation | Recorded as resolved by FC-01, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-002` | O | Currency display policy | Recorded as resolved by FC-02, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-003` | Q | Course-video hosting | Recorded as closed by TD-01, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-004` | Q | Final LLM provider selection | Recorded as resolved by MVD-01, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-005` | P | Moderation automation level | Recorded as resolved by FC-13, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-006` | N | Leaderboard reset period | Recorded as resolved by FC-10, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-007` | O, Q | AI quota & provider paths | Recorded as resolved by FC-03, whose text is missing — open; DOR-019 dual fallback | `DOCUMENTED` |
| `SSOT GAP-008` | R, N | Job-alert retroactivity | Recorded as resolved by FC-14, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-009` | Q, K | Calendar/meeting scheduling | DEFERRED · POST-MVP | `PROPOSED` (Deferred) |
| `SSOT GAP-010` | Q | Transactional email provider | Recorded as resolved by FC-11, whose text is missing — open; contract is a transactional email provider behind a provider port (V61-08) | `DOCUMENTED` |
| `SSOT GAP-011` | Q | Product-analytics stack | Recorded as resolved by FC-12, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-012` | D, F | Storage bucket layout | Recorded as closed by TD-01, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-013` | L | Backup cadence & PITR window | Recorded as resolved by FC-15, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-014` | O | Free-tier course limits | Recorded as resolved by FC-04, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-015` | A | AI scope at MVP | Recorded as resolved by FC-06, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-016` | B, N | Candidate:employer ratio target | Recorded as resolved by FC-07, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-017` | O | Enterprise contract billing | Recorded as resolved by FC-08, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-018` | J, R | First additional languages | Recorded as resolved by FC-09, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-019` | A | Gamification intensity | DEFERRED · POST-MVP | `PROPOSED` (Deferred) |
| `SSOT GAP-020` | H, C | Sandbox execution limits | Recorded as resolved by FC-16/TD-05, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-021` | K | Production checkout | DEFERRED · POST-MVP (with cutover criteria) | `PROPOSED` (Deferred) |
| `SSOT GAP-022` | Q | Provider abstraction runtime contract | UNVERIFIED (no live model integration) | `UNKNOWN` / `UNVERIFIED` |
| `SSOT GAP-023` | D, Q | Resume storage provider | Recorded as closed by TD-01, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-024` | G | File/avatar size & type limits | Recorded as closed by TD-02, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-025` | I, L | Retention periods | Recorded as resolved by FC-17/TD-03, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-026` | N | Digest frequency/limits | Recorded as closed by TD-04, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-027` | D, C | Scorecard naming divergence | RESOLVED — canonical `scorecards` | `DOCUMENTED` (Resolved in SSOT) |
| `SSOT GAP-028` | A, D | Citus sharding proposal | Recorded as closed by TD-06, whose text is missing — open | `DOCUMENTED` |
| `SSOT GAP-029` | F, M | RLS runtime enforcement unverified | UNVERIFIED — SSOT Ph0 harness specified | `UNKNOWN` / `UNVERIFIED` |
| `SSOT GAP-030` | J | WCAG conformance untested | UNVERIFIED — CI axe-core gate specified | `UNKNOWN` / `UNVERIFIED` |
| `SSOT GAP-031` | B, Q | Migration engine missing from baseline | Specified Module 29 + SCI-19..25 | `DOCUMENTED` |
| `SSOT GAP-032` | D | Native social graph & content cluster missing | Specified Modules 25–26 | `DOCUMENTED` |
| `SSOT GAP-033` | D, A | Structured profile depth missing | Specified PROFILE-011..021 | `DOCUMENTED` |
| `SSOT GAP-034` | A | Events/communities promotion | Promoted to Module 27 | `DOCUMENTED` |
| `SSOT GAP-035` | Q | LinkedIn job cross-post dependency | RE-SCOPED — fallback chain (LIN-010) | `DOCUMENTED` |
| `SSOT GAP-036` | A, Q | Optional LinkedIn OIDC login | Specified AUTH-016 | `DOCUMENTED` |
| `SSOT GAP-037` | K | Feed fan-out strategy at scale | Hybrid fan-out spec (FEED-003) | `DOCUMENTED` |
| `SSOT GAP-038` | I | Connection-email handling legal basis | Hash-match only (MIG-05, §10.26: hashed-email mutual-consent discovery only, hashes TTL-bound; the earlier citation BR-096 is a course-category rule and does not apply). The legal basis is not recorded (open) | `DOCUMENTED` |

---

## 6. Implementation Tracker Summary (`IMPLEMENTATION_TRACKER.md` — All `99` `T-001`–`T-099` Rows)

Per [`../governance/IMPLEMENTATION_TRACKER.md`](../../../governance/IMPLEMENTATION_TRACKER.md) (recounted 2026-12-17): **`79` `IMPLEMENTED`**, **`8` `IN_PROGRESS`**, **`5` `APPROVED`**, **`2` `REQUIRES_APPROVAL`**, **`2` `PARTIAL`**, **`1` `BLOCKED`** (`T-085`), **`1` `DEFERRED`** (`T-065`), **`1` `PLANNED`** (`T-030`).

| ID | Priority | Tracker Status | Canonical Tag | Description |
| --- | --- | --- | --- | --- |
| `T-001` | P0 | APPROVED | `PROPOSED` / `DOCUMENTED` | Transactional email delivery for verification codes and referee links |
| `T-002` | P0 | IN_PROGRESS | `IMPLEMENTED` (Partial / In Progress) | Privacy and deletion policy, working contacts, legal agreement |
| `T-003` | P0 | APPROVED | `PROPOSED` / `DOCUMENTED` | Ratify ADR-015 and validate migrations against the target database |
| `T-004` | P0 | APPROVED | `PROPOSED` / `DOCUMENTED` | Prove deployment, single-writer enforcement, worker detection and restore |
| `T-005` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Store job alerts in PostgreSQL |
| `T-006` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Store professional connections in PostgreSQL |
| `T-007` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Store resumes durably |
| `T-008` | P2 | REQUIRES_APPROVAL | `PROPOSED` / `DOCUMENTED` | Remove the web copy of job and application transition rules; import them from `packages/domain` |
| `T-009` | P2 | IMPLEMENTED | `VERIFIED` (merged/CI) | Service worker app-shell cache |
| `T-010` | P1 | IN_PROGRESS | `IMPLEMENTED` (Partial / In Progress) | Make the remaining ephemeral beta modules durable or label them |
| `T-011` | P3 | IN_PROGRESS | `IMPLEMENTED` (Partial / In Progress) | Assert failure branches by message or code in tests |
| `T-012` | P2 | REQUIRES_APPROVAL | `PROPOSED` / `DOCUMENTED` | Decide the 105 registry features with no code or test: build, defer or retire |
| `T-013` | P1 | APPROVED | `PROPOSED` / `DOCUMENTED` | Real interview executor, scoring trust rules, token storage |
| `T-014` | P1 | APPROVED | `PROPOSED` / `DOCUMENTED` | Free-only launch versus payment provider and entitlement policy |
| `T-015` | P2 | IMPLEMENTED | `VERIFIED` (merged/CI) | Resolve documentation conflicts C-8 and C-22 |
| `T-016` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Feature catalog to nano level and graph views |
| `T-017` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Third documentation consolidation round: merge agent working files, map the canonical set |
| `T-018` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Fourth documentation round, by reading: move superseded records to history, fix stale statements |
| `T-019` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Gather every document into `docs/` (one folder) |
| `T-020` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Owner-approved cuts: retire the 2 MB dedup groups appendix, fold the 137 catalog module pages into 9 |
| `T-021` | P2 | IMPLEMENTED | `VERIFIED` (merged/CI) | Product transformation plan: audit, vision, module hierarchy, import strategy, architecture, roadmap |
| `T-022` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Park list: feature flags off in deployed environments for behavioral scoring, segmentation, transition probabi |
| `T-023` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Organization-role policy in `packages/domain` and route checks (TS-04) |
| `T-024` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Worker claim fencing: completion checks the claim token (TS-05) |
| `T-025` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | File service: storage adapter, scanning, `files` table (TS-06) |
| `T-026` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Skill-signal ledger and profile projector (TS-07) |
| `T-027` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Import v1: JSON Resume and CSV, review, commit, undo (TS-08) |
| `T-028` | P2 | IMPLEMENTED | `VERIFIED` (merged/CI) | Experience band on jobs; job-type and band filters (TS-09) |
| `T-029` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Session token in httpOnly cookie; password reset (TS-10) |
| `T-030` | P1 | PLANNED | `PROPOSED` / `DOCUMENTED` | Import v2: resume PDF and DOCX, LinkedIn data export, GitHub OAuth (TS-11) |
| `T-031` | P3 | IN_PROGRESS | `IMPLEMENTED` (Partial / In Progress) | Split `server.ts` into per-module plugins, no behavior change (TS-12) |
| `T-032` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Goals, gaps and explained matching from the skill profile (TS-13) |
| `T-033` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Course completion may not mint authority-verified evidence without a graded assessment |
| `T-034` | P2 | IMPLEMENTED | `VERIFIED` (merged/CI) | Documentation-first audit: inventory of every document, code reconciliation, gap register, roadmap, regenerate |
| `T-035` | P1 | IN_PROGRESS | `IMPLEMENTED` (Partial / In Progress) | Phase-2 roadmap items that need no owner step (R-23, R-40, R-02a and R-02, R-04, R-05a, R-08, R-16, R-09 first |
| `T-036` | P0 | IN_PROGRESS | `IMPLEMENTED` (Partial / In Progress) | Phase-2 roadmap items that need the owner (R-01 headers and health routing, R-71 backups, R-03 database role,  |
| `T-037` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Council audit: findings with dispositions, FlowMindmap, offer accept and decline (GAP-050, R-30, ADR-036), dur |
| `T-038` | P0 | IMPLEMENTED (GAP-040 partly) | `VERIFIED` (merged/CI) | Council round 2: durable pipeline-move audit (CA-15, ADR-038), durable résumés (T-007), deployable uploads and |
| `T-039` | P1 | IMPLEMENTED (report); fixes open | `IMPLEMENTED` | Engineering audit of routes, authorization, persistence, web coverage, AI, tests and deploy; new gaps GAP-217  |
| `T-040` | P0 | IMPLEMENTED (merged) | `VERIFIED` (merged/CI) | Security fixes from the engineering audit: recruiter-only data needs a hiring membership and admin-only organi |
| `T-041` | P0 | IMPLEMENTED (merged) | `VERIFIED` (merged/CI) | Persistence: park every in-memory module outside the beta loop, stored maintenance switch, search history behi |
| `T-042` | P0 | IMPLEMENTED (merged) | `VERIFIED` (merged/CI) | Data export covers every durable store that erasure clears (ADR-043) |
| `T-043` | P0 | IMPLEMENTED (merged) | `VERIFIED` (merged/CI) | Scheduled erasure after the 14-day window and retention purges for reset records and unconfirmed imports (ADR- |
| `T-044` | P0 | IMPLEMENTED (merged), NOT RUN | `IMPLEMENTED` | Operations from source: uploaded files in the nightly backup (GAP-209), restore check of file rows, host-loss  |
| `T-045` | P1 | IMPLEMENTED (merged) | `VERIFIED` (merged/CI) | Verify `main` at `6078e2e` from a clean install; pg test for the ADR-044 sweep; regenerate the mind map and tr |
| `T-046` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Specialist council review of the second external audit and its follow-up: gaps GAP-227 to GAP-235, decisions D |
| `T-047` | P1 | IMPLEMENTED | `VERIFIED` (merged/CI) | Fix the typecheck that TypeScript 7 broke on `main` ([ADR-048](../../../engineering/DECISIONS.md)) and clear the ope |
| `T-048` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Unslop pass over the web app's UI copy (874 strings, about 4,800 words); fix what it found (GAP-236) and recor |
| `T-049` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | UI design pass: bring sign-in onto the shared form primitives, left-align narrow in-app pages, compact the Job |
| `T-050` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Landing hero buttons share one width on phones (GAP-239 follow-up) |
| `T-051` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | The Delete account button reads as a danger action (error-text colour and border, GAP-239 follow-up) |
| `T-052` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | The work email form on each unverified role opens on demand ("Verify work email"), with focus in the field; Ca |
| `T-053` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Replace the hex colour literals in the web app's TypeScript with design tokens (GAP-066, part) |
| `T-054` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | The accessibility spec covers the 24 fixed public and candidate routes (up from 9) and checks text contrast (G |
| `T-055` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Accessibility checks on the recruiter screens and the detail pages; placeholder text in the contrast check (GA |
| `T-056` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | The durability sweep opens the screens it skipped (GAP-215, part) |
| `T-057` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Radius tokens in the web app's TypeScript (GAP-066, part) |
| `T-058` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | CSS colours come from one token-checked palette (GAP-066, part) |
| `T-059` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Accessibility checks on the verification, reference and admin pages (GAP-082, part) |
| `T-060` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | The durability sweep drives the everyday writes (GAP-215, part) |
| `T-061` | P2 | IMPLEMENTED | `VERIFIED` (merged/CI) | The job page says when your own details for it fail to load (GAP-063, part) |
| `T-062` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Dialog backdrops and shadows come from tokens; the colour guards cover every colour syntax (GAP-066, part) |
| `T-063` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | The durability sweep drives upload, import and the data export (GAP-215, part) |
| `T-064` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Unknown URLs answer 404 (GAP-240) |
| `T-065` | P3 | DEFERRED | `PROPOSED` / `DOCUMENTED` | Sign-up duplicate-email answer (GAP-241) |
| `T-066` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Axe accessibility scan over the public and candidate routes (GAP-082, part) |
| `T-067` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Axe follow-up from the PR #204 review (GAP-082, part) |
| `T-068` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Toolchain bumps to current stable: vite 8.4.1 (PR #210), vitest 5.1.2, `@vitejs/plugin-react` 6.3.1, `@reticle |
| `T-069` | P2 | IMPLEMENTED | `VERIFIED` (merged/CI) | Atomic audit for feature-flag and maintenance changes (GAP-242) |
| `T-070` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Per-account budgets for heavy routes and a true k label on suppressed cells (GAP-243) |
| `T-071` | P3 | IMPLEMENTED | `VERIFIED` (merged/CI) | Limits on moderation scan and report submission (GAP-244) |
| `T-072` | P2 | IMPLEMENTED | `IMPLEMENTED` | Re-verify CF-31 to CF-45; fix stealth pooling and certificate-evidence revocation (GAP-245, GAP-246) |
| `T-073` | P2 | IMPLEMENTED | `IMPLEMENTED` | Per-account rate limits on connection requests and warm-intro path queries (GAP-247, CF-39) |
| `T-074` | P2 | IMPLEMENTED | `VERIFIED` (merged/CI) | Enforce BR-131 on skill endorsements (GAP-248, CF-40) |
| `T-075` | P3 | IMPLEMENTED | `IMPLEMENTED` | Honour the block list on connection requests; record the CF-36 and CF-39 owner decisions (GAP-249) |
| `T-076` | P3 | IMPLEMENTED | `IMPLEMENTED` | Make maintenance mode refuse writes (GAP-250, CF-42) |
| `T-077` | P2 | IMPLEMENTED | `IMPLEMENTED` | Gate the career assistant's profile data on the user's consent (GAP-251, CF-35) |
| `T-078` | P3 | IMPLEMENTED | `IMPLEMENTED` | Count distinct people toward the company salary floor; record the CF-31/32/33/37/43 owner decisions (GAP-252) |
| `T-079` | P2 | IMPLEMENTED | `IMPLEMENTED` | Read privacy settings from the durable row on every check (GAP-253) |
| `T-080` | P2 | IMPLEMENTED | `IMPLEMENTED` | Server-issued XP; remove self-claim route (GAP-254, CF-31, CF-32) |
| `T-081` | P2 | IMPLEMENTED | `VERIFIED` (merged/CI) | Durable technical interviews, CF-43 module 1 (GAP-255) |
| `T-083` | P2 | IMPLEMENTED | `VERIFIED` (merged/CI) | Durable salary reports, CF-43 module 2 (GAP-256) |
| `T-082` | P2 | IMPLEMENTED | `VERIFIED` (merged/CI) | Reconcile the remediation audit and current documentation baseline against `main` at `22313ef` |
| `T-084` | P2 | PARTIAL | `IMPLEMENTED` (Partial / In Progress) | Application draft: keep the newest edit when the tab closes during a save (GAP-262) |
| `T-085` | P1 | BLOCKED | `CONFLICTED` / `BLOCKED` | Enforce the Main ruleset and required CI checks (GAP-263) |
| `T-086` | P2 | PARTIAL | `IMPLEMENTED` (Partial / In Progress) | AI ecosystem audit: shared working method in `AGENTS.md`, baseline of Codex findings, evaluation protocol (GAP |
| `T-087` | P2 | IN_PROGRESS | `IMPLEMENTED` (Partial / In Progress) | First-party autonomous engineering operating system and reusable multi-agent workflow (GAP-275) |
| `T-088` | P1 | IN_PROGRESS | `IMPLEMENTED` (Partial / In Progress) | Enforce PR review findings as author-owned remediation tasks with independent re-review (GAP-276) |
| `T-089` | P2 | IMPLEMENTED (branch `claude/amazing-hamilton-ir39bw`, merged into `main`, PRs #316 to #335) | `VERIFIED` (merged/CI) | Repair the `test:security` package script (GAP-277) |
| `T-090` | P3 | IMPLEMENTED (branch `claude/amazing-hamilton-ir39bw`, merged into `main`, PRs #316 to #335) | `VERIFIED` (merged/CI) | UI audit: measured accessibility baseline, three small UI fixes, and the bundle trade-off (GAP-278) |
| `T-091` | P3 | IMPLEMENTED (branch `claude/amazing-hamilton-ir39bw`, merged into `main`, PRs #316 to #335) | `VERIFIED` (merged/CI) | Open Dependabot PRs analysed; `@types/node` aligned to the runtime major |
| `T-092` | P2 | IMPLEMENTED (branch `claude/amazing-hamilton-ir39bw`, merged into `main`, PRs #316 to #335) | `VERIFIED` (merged/CI) | Document-structure layer for the master graph: `docgraph.py` (R2, owner-authorized 2026-12-15, tests first) |
| `T-093` | P3 | IMPLEMENTED (PR #363, merge commit `b13f9d1`) | `VERIFIED` (merged/CI) | Mind-map generator: keep durable, stateless and ephemeral routes apart (GAP-259) |
| `T-094` | P3 | IMPLEMENTED (PR #364, merge commit `76d275b`) | `VERIFIED` (merged/CI) | Sign-in failure messages: network, timeout and 5xx no longer read as wrong credentials (GAP-292) |
| `T-095` | P3 | IMPLEMENTED (PR #365, merge commit `056185d`) | `VERIFIED` (merged/CI) | Sign-up: masked 5xx, request deadline and a synchronous double-submit guard (GAP-293) |
| `T-096` | P3 | IMPLEMENTED (branch `claude/sleepy-darwin-t9yc9s`, PR pending review) | `VERIFIED` (merged/CI) | Public reference form: truthful network and 5xx messages, request deadlines (GAP-294) |
| `T-097` | P3 | IMPLEMENTED (PR #367, merge commit `d6942f6`) | `VERIFIED` (merged/CI) | Application draft: serialize apply's draft step with autosaves and refuse drafts after applying (GAP-268) |
| `T-098` | P3 | IMPLEMENTED (PR #368, merge commit `6093a20`; extended 2026-12-17) | `VERIFIED` (merged/CI) | Malformed input: sweeps over every route (PostgreSQL ids; all 297 routes for ids and JSON bodies in memory), a |
| `T-099` | P3 | IMPLEMENTED (branch `claude/csrf-route-sweep-1797504064`, PR pending review) | `IMPLEMENTED` | CSRF: a sweep over every state-changing route that needs a session (GAP-082) |

---

## 7. Prioritized Remediation Summary

1. **P0 — Enforce Main Branch Protection (`GAP-263` / `T-085`):** Enable GitHub ruleset requiring `CI / Verify`, `CI / Dependency audit`, `Agent governance validation / validate`, and `Agent review gate` (`BLOCKED`).
2. **P0 — Staging Bring-Up, Email & Restore Drill (`T-001`, `T-004`, `T-044`, `GAP-054`, `GAP-101`, `GAP-216`):** Provision Brevo (`T-001`), verify `clamd` on Oracle arm64, execute `deploy/oracle/smoke.sh` and backup/restore drill.
3. **P0/P1 — Legal Retention, Hosted Migrations & Auth Audit (`T-002`, `T-003`, `GAP-020`, `GAP-021`, `GAP-233`):** Owner decisions on 7 retained erasure tables (`GAP-233`), `00056`–`00068` hosted alignment, and `00043` rehearsal.
4. **P1 — Close Fastify Schema & UI Gaps (`GAP-045`, `GAP-051`, `GAP-055`, `GAP-062`, `GAP-267`, `GAP-280`):** Adopt Fastify `schema:` validation, recruiter sourcing/interview UI, `hiring_manager`/`institution_admin` UIs, paid checkout copy, draft client revision, and CI `edited` concurrency fix.

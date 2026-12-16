# Project history and agent memory

> **Status.** History. Execution memory and plans written by coding agents. Not current state.
>
> **What this file holds.** The former `BRAIN/` folder (conceptual model and execution memory), the 2026-10-21 maintenance plan, and (since 2026-11-26) three superseded records moved out of living documents: the 2026-09-24 greenfield source reconciliation, the old architecture corpus from `TARGET_ARCHITECTURE.md` §11, and the 2026-11-10 hand-built master system model.
>
> **Merged on 2026-11-25** from the files listed below; each one is a section under its original title. Nothing was removed; the originals are in git history at commit `08387ec`.

| Section | Former file |
| --- | --- |
| TalentSphere — BRAIN.md v6.0 | `BRAIN/BRAIN.md` |
| TalentSphere — Project Memory | `BRAIN/MEMORY.md` |
| Project Maintenance Implementation Plan | `docs/superpowers/plans/2026-10-21-project-maintenance.md` |
| TalentSphere — Source Reconciliation v1.0 | `docs/governance/SOURCE_RECONCILIATION.md`, then a section of `docs/governance/GOVERNANCE.md` (moved 2026-11-26) |
| Superseded target architecture corpus | `docs/engineering/TARGET_ARCHITECTURE.md` §11 (moved 2026-11-26) |
| TalentSphere — Master System Model | `docs/system-model/MASTER_SYSTEM_MODEL.md` (merged 2026-11-26) |

## TalentSphere — BRAIN.md v6.0

_Former file: `BRAIN/BRAIN.md`._

### 1. How to Think About the System

TalentSphere is not primarily a job board, learning site, social network or AI wrapper. It is a **career evidence system**.

### 2. Core mental model

```text
GOAL
→ CAPABILITY GAP
→ ACTIVITY
→ EVIDENCE
→ VERIFICATION
→ OPPORTUNITY
→ OUTCOME
→ NEW EVIDENCE
```

### 3. Claim vs Evidence

A profile claim says what a user says.

Evidence says what supports the claim.

Verification says who/what validated the evidence.

Reputation is context around trust and behavior.

### 4. Graph Model

Talent Graph:
- skills;
- competencies;
- capabilities;
- prerequisites;
- relationships.

Evidence Graph:
- evidence;
- provenance;
- verification;
- credentials;
- recency;
- conflicts;
- outcomes.

Career Graph:
- goals;
- transitions;
- experiences;
- learning;
- applications;
- interviews;
- outcomes.

### 5. Decision Systems

#### Matching
Hard constraints first. Then capability/evidence/experience/preferences/recency/uncertainty.

#### Recommendations
Always explain why.

#### Career intelligence
Scenario/decision support, not prophecy.

#### Trust
Anomaly is a signal for review, not automatic guilt.

### 6. AI

AI can draft, explain, summarize, classify and recommend within policy.

AI does not own truth.

AI memory does not equal profile truth.

AI-generated evidence is always provenance-labeled.

### 7. Assessment

The assessment session is a trust boundary. AI policy follows the session.

### 8. Privacy

The same data can have different visibility based on purpose. Never collapse privacy into a single public/private boolean.

### 9. Architecture Heuristic

Prefer:
```text
clear module
+ explicit contract
+ boring infrastructure
+ strong tests
```
over:
```text
generic abstraction
+ distributed complexity
+ hidden coupling
```

### 10. Common mistakes

- building AI before domain data is trustworthy;
- turning every feature into a shared platform;
- using a score when dimensions are needed;
- treating realtime as truth;
- treating queues as exactly-once business side effects;
- hard-coding policy values;
- confusing implementation existence with correctness.

## TalentSphere — Project Memory

_Former file: `BRAIN/MEMORY.md`._

### Audit update — 2026-10-21 (current evidence, not release acceptance)

- Current audit and roadmap remain in `docs/reports/FEATURE_STATUS_2026-10-21.md`
  and `docs/reports/FEATURE_PLAN_2026-10-21.md`; supporting source/reference/test
  records are in `docs/reports/AUDIT_EVIDENCE_2026-10-21.json`.
- Initial `main` HEAD was `a30b35bf` with 27 staged entries. Another actor committed
  those entries as `a771a87b` during discovery. The auditor did not commit or alter
  that product work; all audit changes are documentation/evidence only.
- Current execution: 1,172 Vitest tests across 115 files passed, zero failed/pending;
  five migration-history helper tests passed; all ten projects passed non-emitting
  typechecks. Formatting failed in seven existing paths. Native Vitest config
  loading and disabled cache avoided protected build writes. Existing compiled
  workspace imports limit source-to-result attribution.
- No current PG, browser, live-provider, deployment or restore pass is claimed.
  Build/install/root emitting typecheck were not run under the protected-file rule.
- Reproduced: non-executable challenge text receives simulated passed/100 while
  evidence remains unverified; sequential worker batch leases allow duplicate
  handler executions. Static finding: cross-store erasure can fail after account
  deactivation, requiring durable recovery. See D-01–D-03 before implementation.
- GitHub #44–#50 remain open. PRs #43 and #51–#58 are merged. Existing Resend,
  saved-search/bookmark/account/audit/flag stores, writer lease and heartbeat must
  not be rebuilt from stale absence claims. Live acceptance and owner decisions
  still gate release.
- All 173 features have provisional maturity/limitations and backlog disposition;
  detailed subfeature and 248-rule semantic acceptance review remains incomplete.
  No whole feature was newly certified implemented-and-verified. Product scope,
  legal/privacy, provider, pricing and architecture decisions remain with owners.

> **Historical log.** Status figures in §2 to §7 ("51 verified", "1058 tests pass", milestone dates) were written on 2026-10-10 and 2026-10-18. They are not re-measured and conflict with the code-checked status of record, `docs/reports/FEATURE_STATUS_2026-10-21.md` (see the current matrix; earlier counts are superseded). See `docs/governance/GAP_ANALYSIS.md` conflicts C-2 and C-3.

### 1. Memory Control

- **Project:** TalentSphere
- **Memory File:** `BRAIN/MEMORY.md`
- **Memory Version:** 4.0
- **Last Updated:** 2026-10-22
- **Current Branch:** `repository_audit_roadmap` (synchronized with `main` at `83dc7d24`)
- **Current HEAD:** `83dc7d247efbd3b3c3312bef74ac49978d33e924` (Commit: `update`, author: Yash Somani)
- **Current Primary Task:** Master Repository Audit & Agile Roadmap Synthesis. Official deliverables published in `docs/reports/` (`AUDIT_MASTER_REPORT.md`, `FEATURE_TRACEABILITY_MATRIX.md`, `ARCHITECTURE_DURABILITY_REPORT.md`, `GIT_RECONCILIATION_REPORT.md`, `RELEASE_SCOPE_AND_BACKLOG.md`).
- **Overall Verification (measured 2026-10-22):** 
  - Automated Tests: **1,143 passing tests across 112 test files** (100% green).
    - Vitest Unit: 55 files, 627 passed (`pnpm test:unit`)
    - Vitest Integration: 50 files, 402 passed (`pnpm test:integration`)
    - Vitest Security: 5 files, 101 passed (`vitest run tests/security`)
    - Playwright Browser E2E: 2 files, 13 passed (`tests/e2e/core-loop.spec.ts` 7/7, `tests/e2e/frontend-fixes.spec.ts` 6/6)
  - PostgreSQL Persistence Suite: 8 test files in `tests/pg/` (require `TEST_DATABASE_URL`, fail-closed when database is unconfigured).
  - Compilation & Build: `pnpm exec tsc -b` (clean), `pnpm exec tsc -p tests` (clean), `pnpm build` (6 packages + 3 apps clean).
  - Database Migrations: **49 SQL migrations** applied and verified in `supabase/migrations/`.
  - Code Style & Formatting: Production & test source code 100% Prettier compliant.
- **Production Readiness:** **GATED** — see §10.
- **Next Action:** Execute Stage A operational gates (Staging email DNS/credentials, Legal counsel terms ratification, SEC-01 email HMAC fix, SEC-02 referee token TTL fix, OPS-02 Caddy `/health` proxying).

---

### 2. Current Project Snapshot

- **Implementation Status:** HYBRID TRANSITION STATE (Core loop 100% durable in PostgreSQL; ~217 long-tail routes ephemeral in memory).
- **Backend:** Fastify 5 + Node.js + TypeScript (modular monolith architecture; 274 registered routes across 43 route prefixes in `apps/api/src/server.ts`).
  - Durable Routes: 54 registered routes (~20%) persisting to PostgreSQL 16 via ADR-015 single-writer lease (`PgCoreStore`).
  - Ephemeral Routes: 217 routes (~80%) persisting in ~150 in-process `Map` collections returning header `x-talentsphere-durability: ephemeral`.
  - Stateless Routes: 3 routes (`/health`, `/api/v1/health`, `/api/v1/billing/plans`).
- **Frontend:** React 19 + TypeScript + Vite PWA (20 pages, 16 reusable components in `apps/web/src/`). Dynamic candidate, recruiter, and referee journeys on real data. Accessibility verified for keyboard navigation, focus states, and WCAG 3:1 input contrast ratio (`rgb(100, 116, 139)`).
- **Database:** PostgreSQL 16, 49 SQL migrations in `supabase/migrations/` (migrations 00001–00049).
- **Authentication & Security:** PBKDF2-HMAC-SHA512 with 210,000 iterations floor and transparent upgrade on login; HMAC-SHA256 session tokens with unique `sessionId`; database session revocation table `revoked_sessions`; global device cut-off `sessions_valid_after`.
- **Proof-of-Control Verification:** Corporate email OTP attestation with disposable/webmail filtering; 128-bit referee voucher links stored as SHA-256 hashes with single-use consumption and idempotency keys (`clientRequestId`).
- **AI Governance:** Server-authoritative `AI_PROHIBITED` enforcement on proctored assessments; user quota metering (20 req/day free); prompt injection context firewall (WIT-007); local heuristic pattern matching (`generateCareerAssistantResponse`). Zero external LLM network calls.
- **External Integrations:** Resend transactional email adapter with exponential backoff retries and staging fail-closed checks; simulated billing mode refusing paid plans in production; signed HMAC-SHA256 billing webhooks.
- **Deployment:** Oracle Ampere ARM64 Docker Compose configuration (`deploy/oracle/compose.yaml`) with strict internal network isolation (database and API host ports closed; Caddy edge reverse proxy on 80/443).

---

### 3. Current Milestone

#### Milestone M6: Repository Audit, Operational Gating & Core Loop Production Release
- **Goal:** Synthesize comprehensive audit findings, reconcile all PRs #40–#58 and Issues #44–#50, harden operational gates, and release the Core Career Loop to production GA.
- **Target Completion Date:** 2026-11-15
- **Status:** IN PROGRESS (Audit completed, Stage A hardening active)

---

### 4. Overall Progress across Canonical 173 Features

| Implementation Status | Count | Percentage | Definition |
| :--- | :---: | :---: | :--- |
| **Full** | **26** | 15.0% | DB Migration + Domain Model + API Route (Durable) + React UI + Passing E2E Tests |
| **Partial** | **91** | 52.6% | Domain Model + DB Migration + Fastify Route (Ephemeral / Memory) or Missing UI |
| **Stub / Mock** | **6** | 3.5% | Deprecated legacy endpoints (F-38, F-39) or Vendor-Gated/Prohibited concepts |
| **Missing** | **50** | 28.9% | Planned for future roadmap phases (Phases 5–10) or Chrome Extension |
| **Total Inventory** | **173** | **100.0%** | Complete canonical capability register (F-01 through F-173) |

---

### 5. Canonical Features Summary by Domain

1. **Identity & Foundation (F-01, F-02, F-03, F-12, F-15, F-21, F-60, F-65, F-80)**: **Full / Operational**. Backed by PostgreSQL (`users`, `profiles`, `revoked_sessions`, `user_settings`, `data_erasure_requests`), PBKDF2 210k iterations, multi-device sign-out, role-adaptive dashboard, and accessible React UI.
2. **Job Marketplace & Hiring ATS (F-04, F-05, F-06, F-25, F-32, F-56, F-102, F-117, F-173)**: **Full / Operational**. Recruiter job creation, status state machine, candidate application submission, pipeline review, saved searches, bookmarks, and mobile-friendly application forms.
3. **Verifiable Work History & Credentials (F-58, F-94, F-96, F-162)**: **Full / Operational**. Corporate email OTP verification, 128-bit referee voucher tokens, referee review submission, verification score badges (Gold/Silver/Bronze), SHA-256 digital skill evidence, and verified work history graph.
4. **Communication & Alerts (F-10, F-14, F-29)**: **Full / Operational**. 1:1 direct messaging backed by `message_threads` and `messages`, unread counts, and notification delivery with user digest preferences.
5. **Learning Management (F-07, F-40, F-50, F-66, F-67, F-68, F-70)**: **Partial**. Schema and Fastify API routes exist across 24 endpoints; state is currently ephemeral in memory and web UI is not yet built.
6. **Challenges & Assessments (F-08, F-77, F-78, F-115)**: **Partial**. Schemas (`challenges`, `assessment_sessions`, `xp_transactions`) and domain rules exist; web UI preview exists; backend state is ephemeral.
7. **Reputation, Credibility & Intelligence (F-85, F-86, F-118, F-123, F-144, F-148, F-149, F-150, F-151, F-152, F-153, F-158, F-159, F-160)**: **Partial**. Rich mathematical models (Markov progression, half-life decay, $k$-anonymity, Wilson score CI) and API routes exist; currently ephemeral in memory.
8. **Prohibited & Out-of-Scope (F-45, F-61, F-62, F-63, F-154, F-168)**: **Stub / Prohibited**. Third-party proctoring (F-45) and candidate paid tiers (F-61) are vendor-gated. Sponsored content (F-62) and BD sales graphs (F-63) are explicitly NOT RECOMMENDED. Predictive hiring rejection models (F-154, F-168) are strictly banned per SSOT §E.

---

### 6. Monorepo Structural Health

The workspace comprises 10 packages and applications configured with pnpm workspaces:
- `apps/api`: Fastify modular API server (13,405 lines, 274 routes, structured error envelopes, single-writer advisory lock lease).
- `apps/web`: React 19 + TypeScript + Vite PWA (20 pages, 16 components, WCAG 3:1 input contrast, responsive grids).
- `apps/worker`: Async background job runner with idempotency keys, exponential retries, and Resend email adapter.
- `packages/config`: Environment schema validation and safe secret defaults.
- `packages/contracts`: Zod input/output schemas and standard domain error envelopes.
- `packages/domain`: Pure TypeScript domain models, mathematical formulas, state machines, and cryptographic proof generators (48 modules).
- `packages/observability`: Structured Pino logging and audit sinks.
- `packages/ui`: Accessible design tokens and components.
- `packages/testing`: Test factories, mock stores, and assertion helpers.
- `supabase/migrations`: 49 PostgreSQL migrations defining schemas, constraints, foreign keys, and RLS policies.

---

### 7. Verification Status

- **Automated Tests Executed:** 1,143
- **Automated Tests Passing:** 1,143 (100% green)
- **Tests Failing:** 0
- **Test Suite Breakdown:**
  - Vitest Unit: 55 files / 627 passed (`pnpm test:unit`)
  - Vitest Integration: 50 files / 402 passed (`pnpm test:integration`)
  - Vitest Security: 5 files / 101 passed (`vitest run tests/security`)
  - Playwright E2E: 2 files / 13 passed (`tests/e2e/core-loop.spec.ts` 7/7, `tests/e2e/frontend-fixes.spec.ts` 6/6)
- **PostgreSQL Persistence Tests:** 8 test files in `tests/pg/` covering real-DB race conditions, durability across process restarts, messaging, notifications, saved searches, and bookmarks (executed via `pnpm test:pg` with `TEST_DATABASE_URL`).
- **Composite Typecheck:** Clean across all 6 packages and 3 apps (`tsc -b && tsc -p tests`).
- **Production Build:** Clean across all packages and apps (`pnpm build`).

---

### 8. Git History & Pull Request Lineage (PRs #40 through #58)

All 302 commits in git history lead directly to HEAD `83dc7d24`. There are zero orphaned branches. Pull requests #40 through #58 form a clean linear progression:
- **PR #40 (`4004457d`)**: ADR-015 PostgreSQL persistence for core loop, proof-of-control verification, honest dynamic frontend.
- **PR #41 (`8bdad381`)**: RLS policies for direct messaging and notifications.
- **PR #42 (`5c130a7e`)**: RLS outer query fix and Vite production bundle secret scanner CI guard.
- **PR #43 (`d8dd0567`)**: Single-writer advisory lock lease, worker heartbeat, fail-closed transactional email, durable erasure request store.
- **PR #51 (`4890ef21`)**: AES-256-GCM encryption for BYO AI keys, opt-in Resend adapter, durable settings store.
- **PR #52 (`616f942d`)**: Release preflight migration drift verification tool (`scripts/release-preflight.mjs`).
- **PR #53 (`eb69a2f8`)**: SQL-backed saved searches store with owner-scoped CRUD.
- **PR #54 (`1776f948`)**: SQL-backed saved job bookmarks with job visibility filter.
- **PR #55 (`8864d2c8`)**: Oracle Ampere ARM64 staging compose configuration with private network isolation.
- **PR #56 (`252b03f9`)**: Staging database backup and isolated restore verification drill (`deploy/oracle/verify-backup-restore.sh`).
- **PR #57 (`9156b1a8`)**: Comprehensive fixes for Issues #44–#50; frontend fixes FE-02 through FE-07, FE-11, and Playwright E2E suite.
- **PR #58 (`61eae132`)**: Review Round 2 regressions and BR-167 candidate reputation visibility gate.
- **Commit `83dc7d24`**: Graphify knowledge graph index committed to `graphify-out/`.

---

### 9. Reconciliation of GitHub Issues #44 through #50

- **Issue #44 (Transactional Email & Provider Delivery)**: Partially Addressed / Staging Gate Open. Fail-closed guards and Resend adapter built; staging DNS SPF/DKIM verification required.
- **Issue #45 (Reputation Visibility & Candidate Consent - BR-167)**: Partially Addressed. Unauthorized recruiter visibility blocked with 403 Forbidden; candidate opt-in consent setting UI deferred to Stage F.
- **Issue #46 (Technical Interview Code Execution Sandbox)**: Partially Addressed / Documented Limitation. Cross-tenant IDOR resolved; simulated code evaluation rejected with 503; secure containerized sandbox deferred to Stage E.
- **Issue #47 (Privacy Policy, Terms & Legal Contact Claims)**: Resolved in Code / Legal Gate Open. Unverified compliance badges and fake contacts removed; formal legal counsel ratification required.
- **Issue #48 (User Data Erasure Lifecycle)**: Partially Addressed. Immediate erasure is fully durable in PostgreSQL; automated 30-day scheduled deletion worker cron deferred to Stage B.
- **Issue #49 (PostgreSQL Durability vs Ephemeral Routes)**: Partially Addressed / Progressive Migration. Core loop, settings, searches, and bookmarks are durable; ~210 long-tail routes remain in-memory and will migrate in Stage C.
- **Issue #50 (Payment Gateway & Billing Integrity)**: Resolved in Code / Commercial Gate Open. Fake checkout removed, unsigned webhooks eliminated, and simulated mode refused in production; live Stripe integration deferred to Stage D.

---

### 10. Current Production Blockers & Gating Decisions

Production deployment is blocked by four mandatory operational and legal gates:
1. **Transactional Email DNS & Credentials (Issue #44)**:
   - *Requirement:* Register SPF, DKIM, and DMARC DNS records for the sending domain and configure live Resend API credentials in staging.
2. **Commercial Payment Gateway Integration (Issue #50)**:
   - *Requirement:* Procure commercial Stripe merchant account and integrate Stripe Checkout before activating paid plans (launch under free tier if necessary).
3. **Legal Counsel Ratification (Issue #47)**:
   - *Requirement:* Formal legal audit and sign-off on `PrivacyPage.tsx` and `TermsPage.tsx` by qualified corporate counsel.
4. **Data Erasure Grace Period Policy (Issue #48)**:
   - *Requirement:* Founder decision ratifying immediate deletion vs 30-day grace period, and implementing the background scheduled worker executor if grace period is selected.

---

### 11. Known Architectural Risks & Deficiencies

1. **Corporate Email Challenge Lacks HMAC (SEC-01)**:
   - *Risk:* Hash is computed as `sha256Hex(`${id}:${code}`)` with public UUID salt and no HMAC key. Attacker with database read access can precompute a 1,000,000-entry rainbow table in $<50$ms.
   - *Remediation:* Key with server `TOKEN_SECRET` via `crypto.createHmac('sha256', ...)`.
2. **Referee Voucher Tokens Have No Expiration (SEC-02)**:
   - *Risk:* Tokens have 128-bit entropy but lack an `expires_at` column, remaining valid indefinitely.
   - *Remediation:* Add `expires_at TIMESTAMPTZ` (30 days TTL) to `employment_references`.
3. **Fastify API Bypasses PostgreSQL RLS (SEC-04)**:
   - *Risk:* API connects as database superuser/owner (`postgres`), automatically bypassing all RLS policies. Tenant isolation relies solely on application layer guards.
4. **$O(N)$ Boot Hydration Overhead (OPS-01)**:
   - *Risk:* `PgCoreStore.load()` queries every row in 20 tables at boot, consuming excessive heap and causing startup timeouts at scale. Single-writer lock blocks horizontal replica scaling.
   - *Remediation:* Transition read paths to direct SQL queries; retire in-process Maps.
5. **Caddy Health Proxying Defect (OPS-02)**:
   - *Risk:* Caddy routes only `/api/*` to Fastify. Requests to `/health` return static `index.html` with status 200, masking API crashes.
   - *Remediation:* Update `Caddyfile` to proxy `/health` to `api:4000`.

---

### 12. Strategic Sprint Roadmap (Stages A through F)

- **Stage A: Production Hardening & Operational Gates (Sprints 1–2)**:
  - BL-001 (HMAC-SHA256 email OTPs)
  - BL-002 (30-day TTL for referee voucher tokens)
  - BL-003 (Resend DNS SPF/DKIM verification in staging)
  - BL-004 (Legal counsel review of Terms & Privacy)
  - BL-005 (Caddy `/health` proxying)
  - BL-007 (`pnpm test:security` script fix)
  - BL-008 (`.prettierignore` update for `graphify-out` and `.agents`)
- **Stage B: Core Career Loop GA Launch (Sprints 3–4)**:
  - BL-006 (Automated 30-day erasure execution cron)
  - BL-009 (Postgres persistence for active assessment sessions)
  - BL-010 (AI gateway Pro tier quota resolution)
  - Public GA launch of Core Career Loop on Oracle Staging (free launch tier).
- **Stage C: Progressive Durability Migration (Sprints 5–6)**:
  - BL-011 & BL-012 (Challenges Arena & Assessments persisted to PostgreSQL; UI wired)
  - BL-013 (LMS Courses & module completion persisted to PostgreSQL)
  - BL-015 (Application draft autosave persisted to PostgreSQL)
  - Portfolio Showcase (F-26) and Admin Console (F-17) persisted to PostgreSQL.
- **Stage D: Commercial Monetization & Enterprise Subscriptions (Sprints 7–8)**:
  - BL-016 (Live Stripe Checkout and billing webhook processing)
  - Enterprise seat licensing and invoice generation.
- **Stage E: Sandboxed Code Execution & Remote Assessment (Sprints 9–10)**:
  - BL-017 (Containerized gVisor/Docker execution sandbox)
  - Technical Interview real-time WebRTC room wiring.
- **Stage F: Ecosystem, Reputation & Career Graph Expansion (Sprints 11+)**:
  - BL-014 (Candidate reputation opt-in consent UI)
  - Career Trajectory graph visualizations in React web app
  - Alumni networks, warm introduction pathfinding, and peer credibility UI views.

---

### 13. Documentation & Deliverables Index

- `docs/reports/AUDIT_MASTER_REPORT.md`: Master repository audit and engineering findings.
- `docs/reports/FEATURE_TRACEABILITY_MATRIX.md`: Complete 173-feature traceability register.
- `docs/reports/ARCHITECTURE_DURABILITY_REPORT.md`: In-depth persistence, security, and integration audit.
- `docs/reports/GIT_RECONCILIATION_REPORT.md`: Exhaustive git lineage, PRs #40–#58, and Issues #44–#50 reconciliation.
- `docs/reports/RELEASE_SCOPE_AND_BACKLOG.md`: Core loop release scope, backlog (BL-001–BL-018), and Stages A–F.
- `docs/INDEX.md`: Canonical intra-documentation navigation index.
- `SSOT.md`: Single Source of Truth specification (v6.0).
- `docs/registries/FEATURE_REGISTRY.md`: Canonical capability register (v6.0).
- `docs/engineering/adr/ADR-015-core-loop-persistence.md`: Core loop persistence architecture of record.

## Project Maintenance Implementation Plan

_Former file: `docs/superpowers/plans/2026-10-21-project-maintenance.md`._

> **Current checkout correction (2026-10-21, `a771a87b`):** `project-maintenance.sh` and `scripts/tests/project-maintenance.test.sh` are absent from both the working tree and tracked-file inventory. Commands and implementation results below are historical/proposed material, not runnable instructions or a verified deliverable in this checkout. Restoring a maintenance tool that changes build files requires explicit authorization under AGENTS.md; this documentation audit does not restore it.

> **For agentic workers:** Use superpowers:executing-plans for native execution; the user approved the design and requested implementation in this session.

**Goal:** Deliver the complete interactive Bash maintenance tool and prove its safety using disposable fixture repositories and real read-only previews.

**Architecture:** Bash handles discovery, candidate verification, planning, selection, execution, and reporting. Existing Node performs JSON metadata reads only. Workspace owners install once; ambiguous and unsupported projects remain visible without guessed mutations.

**Tech Stack:** Bash 3.2+, standard Unix utilities, Git, existing Node/package managers; no new dependencies.

**Spec:** `docs/reports/MAINTENANCE_AUDIT_2026-10-21.md` and the attached original brief.

### Global constraints

- Do not edit existing build files, package manifests, lockfiles, source or CI configuration.
- No real repository cleanup, installation, builds or emitting typechecks during verification.
- Dry-run and scan must not write to their target repository; report export is explicit.
- Confirm exact actions before execution; never remove source, secrets, user data or tracked files.
- Run destructive tests only in verified disposable temporary fixture directories.
- Preserve pre-existing staged and unstaged work; no commit, branch move or publication is requested.

### Review focus

- An output directory can contain source, a nested repository or secrets: block the whole target.
- Workspace glob membership differs from ancestry: independent nested projects must install independently.
- Symlinked ancestors and changed targets must fail revalidation before deletion.
- Failed prerequisites must block cleanup before dependencies disappear.
- EOF, interruptions, invalid input and reporting errors must not become successful executions.

### Task 1: Discovery and safety fixtures

Files: create `scripts/tests/project-maintenance.test.sh`; create `project-maintenance.sh`.

- [ ] Write fixture tests for scan, recursive boundaries, dry-run preservation, cleanup confirmation and protected targets.
- [ ] Run tests and observe expected failure because `project-maintenance.sh` does not exist.
- [ ] Implement CLI parsing, read-only recursive discovery, project/workspace metadata and candidate classification.
- [ ] Verify empty/deep/space-containing projects, missing/ambiguous manifests, unsupported stacks, symlinks and exclusions.

### Task 2: Planned operations and interactive execution

Interfaces: `--scan`, `--dry-run`, `--operation`, `--project`, `--check`, `--exclude`, `--approve-cleanup`, `--execute`, `--export-report`, `--root`.

- [ ] Extend tests for installation deduplication, missing tools/locks, failures, interruption and report handling before implementing those behaviors.
- [ ] Implement exact plan previews, category/project selection, prerequisites, confirmation, protected-target rechecks and operation lock.
- [ ] Implement frozen dependency restores, selected validation checks, error aggregation and private output capture with secret-safe summary reporting.
- [ ] Implement menu choices 0–10 and explicit report export.
- [ ] Run all fixture tests; verify invalid input/EOF, repeated executions and no writes in dry-run.

### Task 3: Documentation and authoritative verification

Files: create `docs/engineering/PROJECT_MAINTENANCE.md`; update maintenance audit with actual evidence.

- [ ] Run `chmod +x`, `bash -n` for implementation/tests, and ShellCheck if installed.
- [ ] Run disposable fixture suite; document platform/permission skips honestly.
- [ ] Run real `--scan` and `--dry-run`, verify target filesystem and Git changes remain untouched, save reviewable results outside cleanup candidates.
- [ ] Obtain fresh safety review, resolve findings with regression tests and rerun relevant checks.
- [ ] Document launch commands, menu/CLI behavior, supported/unsupported stacks, security limits and final status.

### Execution record

Design approved by the user. Native implementation is authorized. Work is additive in the user's current checkout to preserve concurrent work and the existing index; no Git integration operations will run. Verification evidence and deviations will be recorded in the audit report rather than treating these checkboxes as proof of completion.

## TalentSphere — Source Reconciliation v1.0

_Former file: `docs/governance/SOURCE_RECONCILIATION.md`._

> **Historical record (2026-09-24). Not current status.** This file records the greenfield baseline before any code existed, including the claim "GREENFIELD — 0% IMPLEMENTATION VERIFIED". That claim is no longer true. Current status: [`docs/reports/FEATURE_STATUS_2026-10-21.md`](../reports/FEATURE_STATUS_2026-10-21.md). Current architecture: [`ARCHITECTURE.md`](../ARCHITECTURE.md). The file tree in §4 names `FINAL_DOCUMENT_INDEX.md`, which was removed on 2026-10-21; the index is now [`docs/INDEX.md`](../INDEX.md).

### 1. Executive Summary

This document establishes the canonical forensic baseline for the TalentSphere codebase in accordance with the TalentSphere Master Execution Protocol and AGENTS.md v6.0.

All historical claims of implementation, completion, or testing in pre-existing documentation are classified as **historical evidence**, not verifiable runtime reality.

The current implementation state is formally recorded as:
```text
GREENFIELD — 0% IMPLEMENTATION VERIFIED
```

---

### 2. Forensic Repository Analysis

#### 2.1 Git Commit Analysis
- **Commit `6774c9c6` ("Deleted project")**: Removed 343 legacy files (62,538 deletions) including prototype Next.js components, outdated schema migrations, unverified tests, and legacy state stores that bypassed domain boundaries and violated the Fastify/modular monolith architecture.
- **Commit `b3e0a50e` ("update")**: Synchronized document index.
- **Current Head**: Clean specification baseline consisting of the complete v6.0 architecture documents and empty directory scaffolds.

#### 2.2 Directory & Asset Audit
| Component | Scaffolded Location | Current Executable Files | Verified State |
| :--- | :--- | :--- | :--- |
| **Web Frontend** | `apps/web/` | Empty directory scaffold | `GREENFIELD` |
| **API Backend** | `apps/api/` | Empty directory scaffold | `GREENFIELD` |
| **Worker Service** | `apps/worker/` | Empty directory scaffold | `GREENFIELD` |
| **Domain Contracts** | `packages/contracts/` | Empty directory scaffold | `GREENFIELD` |
| **Domain Logic** | `packages/domain/` | Empty directory scaffold | `GREENFIELD` |
| **UI Design System** | `packages/ui/` | Empty directory scaffold | `GREENFIELD` |
| **Shared Config** | `packages/config/` | Empty directory scaffold | `GREENFIELD` |
| **Observability** | `packages/observability/` | Empty directory scaffold | `GREENFIELD` |
| **Testing Harness** | `packages/testing/` | Empty directory scaffold | `GREENFIELD` |
| **Database Migrations** | `supabase/migrations/` | Empty directory scaffold | `GREENFIELD` |
| **Integration / E2E** | `tests/` | Empty directory scaffold | `GREENFIELD` |

---

### 3. Evidence Classification Model

In accordance with Section 4 of the Master Execution Prompt, statements across all project materials are classified as:

1. **FACT**: Directly observable, executable, and reproducible state (e.g., node v24.19.0, pnpm v11.7.0, git repository structure).
2. **DOCUMENTED REQUIREMENT**: Defined in `SSOT.md`, `PRD.md`, `TRD.md` (now in `TARGET_ARCHITECTURE.md`), `FEATURE_REGISTRY.md`, or `BUSINESS_RULE_REGISTRY.md`.
3. **IMPLEMENTED BEHAVIOR**: Code exists in `apps/` or `packages/` fulfilling a requirement. (Currently 0%).
4. **EXTERNAL RESEARCH**: Market, ontology, or standards documentation (e.g., WCAG 2.2 AA, OWASP ASVS).
5. **FOUNDER DECISION**: Non-negotiable architectural or product decisions recorded in SSOT and architecture specs.
6. **INFERENCE**: Logical deductions derived from requirements requiring empirical verification.
7. **OPEN QUESTION**: Unresolved edge cases or ambiguities requiring explicit resolution.

---

### 4. Canonical Document Map & Organization

All markdown files have been analyzed, classified, and relocated to their specialized locations:

```text
talentsphere/
├── README.md                                    # Developer onboarding & quick start
├── SSOT.md                                      # Authoritative Single Source of Truth v6.0
├── AGENTS.md                                    # AI Coding Agent governance & workflow rules
├── FINAL_DOCUMENT_INDEX.md                      # Comprehensive navigation index
├── BRAIN/
│   ├── BRAIN.md                                 # Core mental model & conceptual architecture
│   └── MEMORY.md                                # Living execution memory & audit log
├── docs/
│   ├── product/
│   │   └── PRD.md                               # Product Requirements Document
│   ├── experience/
│   │   ├── UI_UX_DESIGN_SYSTEM.md               # Design tokens, components & micro-interactions
│   │   ├── APP_FLOW.md                          # Application state flows & UX edge cases
│   │   └── JOURNEY_REGISTRY.md                  # Canonical user journeys
│   ├── engineering/
│   │   ├── TRD.md                               # Technical Requirements Document
│   │   ├── ARCHITECTURE.md                      # System architecture & modular monolith boundaries
│   │   ├── DATABASE.md                          # Relational schema, tables & RLS policies
│   │   ├── API_CONTRACTS.md                     # OpenAPI 3.1 contracts & event schemas
│   │   └── CODE_STYLE.md                        # Code standards, formatting & linter rules
│   ├── quality/
│   │   ├── SECURITY.md                          # Defense-in-depth, RLS & AI safety policy
│   │   ├── TESTING.md                           # Multi-layered testing strategy & gates
│   │   └── OPERATIONS.md                        # SRE, observability & disaster recovery
│   ├── registries/
│   │   ├── FEATURE_REGISTRY.md                  # 173-feature canonical portfolio
│   │   ├── BUSINESS_RULE_REGISTRY.md            # Invariant business rules
│   │   └── WORKFLOWS_AND_BUSINESS_RULES.md      # Detailed workflow state machines
│   ├── governance/
│   │   ├── SOURCE_RECONCILIATION.md             # This document
│   │   ├── IMPLEMENTATION_PLAN.md               # Phased roadmap & epic breakdown
│   │   ├── GAP_ANALYSIS.md                      # Current gap tracker
│   │   └── GOVERNANCE.md                        # Change management & decision rights
│   └── reports/
│       └── FINAL_VALIDATION_REPORT.md           # Readiness audit & verification report
```

---

### 5. Architectural Reconciliation & Invariants

1. **Monorepo Architecture**: pnpm workspaces linking `apps/*` (`web`, `api`, `worker`) and `packages/*` (`contracts`, `domain`, `ui`, `config`, `observability`, `testing`).
2. **Modular Monolith Backend**: Fastify + Node.js + TypeScript. Domain modules own business invariants; repositories isolate persistence; thin routes validate input with Zod.
3. **PWA-First Frontend**: React 19 + TypeScript + Vite + TanStack Query + Tailwind/Design Tokens.
4. **Data Authority**: PostgreSQL via Supabase migrations. Server-authoritative RLS + application authorization.
5. **AI Platform Rule**: AI is an orchestrated gateway service, never scattered feature code. Free users never incur paid third-party AI inference without explicit active policy.
6. **Assessment Security Boundary**: Strict enforcement of `AI_PROHIBITED` / `AI_RESTRICTED` policies during exam sessions.

---

### 6. Reconciliation Sign-Off

- **Baseline Status**: VERIFIED GREENFIELD (0% code implementation).
- **Documentation Alignment**: 100% synchronized across SSOT v6.0 and supporting specs.
- **Execution Order**: Phase 0 (Platform Trust Foundation) -> Phase 1 (Career Identity) -> Phase 2 (Evidence & Learning) -> Phase 3 (Opportunity Loop).

## Superseded target architecture corpus (former TARGET_ARCHITECTURE.md §11)

> Moved on 2026-11-26 from `docs/engineering/TARGET_ARCHITECTURE.md` §11, text unchanged except headings one level down. [`SSOT.md`](../SSOT.md) §12.6 to §12.12 holds the current wording of every diagram and list below. Restore with `git show b7d7eb6:docs/engineering/TARGET_ARCHITECTURE.md`.


> **Overlap warning (2026-10-21).** 118 of this section's 144 unique lines also appear in `SSOT.md` Part VI. The rest are older diagram labels (for example "Edge Middleware", "AI Router", "Web OS Layer") that SSOT has replaced. Its §21.3 ADR list conflicts with the root `ARCHITECTURE.md` decision register (for example, ADR-001 here is "Supabase Auth sole session authority"; the root file's ADR-001 is "modular monolith"). Not removed yet: the ADR list is not in SSOT, so it needs an owner decision first. See `docs/governance/GAP_ANALYSIS.md` C-13.

#### 20.1 System Context

```mermaid
flowchart TB
    subgraph Users
        C[Candidates]
        R[Recruiters]
        I[Institution Admins]
        F[Faculty]
        A[Admins]
    end
    
    subgraph Frontend
        WEB[React/Vite Web App]
        EXT[Chrome Extension]
        PWA[PWA]
    end
    
    subgraph Edge
        MW[Edge Middleware]
        SA[HTTP application APIs]
        EH[Edge Handlers]
    end
    
    subgraph Core
        DOM[Domain Modules]
        OSL[Web OS Layer]
        AI[AI Router]
        Q[Queue]
    end
    
    subgraph Data
        AUTH[Supabase Auth]
        PG[(PostgreSQL)]
        RLS[RLS Policies]
        RT[Realtime]
        ST[Storage]
    end
    
    subgraph External
        STRIPE[Stripe]
        EMAIL[Resend]
        LLM[Gemini/Claude]
        MEDIA[Mux/CF Stream]
        LI[LinkedIn optional]
    end
    
    C & R & I & F & A --> WEB
    C --> EXT
    C --> PWA
    WEB --> MW
    EXT --> MW
    MW --> SA
    MW --> EH
    SA --> DOM
    DOM --> OSL
    DOM --> AI
    DOM --> Q
    DOM --> PG
    PG --- RLS
    MW --> AUTH
    DOM --> RT
    DOM --> ST
    EH --> STRIPE
    EH --> EMAIL
    AI --> LLM
    Q --> MEDIA
    DOM -.-> LI
```

#### 20.2 Logical Architecture

| Layer | Contents | Technology |
| --- | --- | --- |
| Presentation | Web app, extension, PWA, admin | React + TypeScript + Vite PWA, React 18+, Tailwind, Radix |
| Application | HTTP application APIs, route handlers, use cases | TypeScript strict |
| Domain | Aggregates, entities, VOs, domain events, business rules | Pure TS |
| Infrastructure | Repositories, adapters, integrations | Supabase, Stripe, providers |
| Data | PostgreSQL with RLS, storage buckets, realtime channels | Supabase |
| External | AI providers, payment, media, email, IDV | Integration Layer |

#### 20.3 Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant W as Web App
    participant S as Supabase Auth
    participant MW as Edge Middleware
    participant D as Database
    
    U->>W: Credentials / OAuth
    W->>S: Authenticate
    S-->>W: JWT + refresh token
    W->>MW: Request with JWT
    MW->>MW: Verify + normalize role claims
    MW->>D: Set local app.user_id
    D->>D: Apply RLS policies
    D-->>W: Authorized data
    W-->>U: Rendered page
```

#### 20.4 AI Safety Flow

```mermaid
flowchart TD
    A[User Input] --> B[PII Detection]
    B --> C[Redaction]
    C --> D[Prompt Construction + canary + user_content fencing]
    D --> E[AI Provider]
    E --> F[Output Validation Zod]
    F --> G{Canary leaked?}
    G -->|Yes| H[Drop response + alert + flag account]
    G -->|No| I{Confidence}
    I -->|<0.5| J[Suppress]
    I -->|0.5-0.7| K[Show with disclaimer]
    I -->|≥0.7| L[Show with evidence]
    K --> M{Human review required?}
    L --> M
    M -->|Yes| N[Human Gate]
    M -->|No| O[User sees draft]
    N --> O
```

---

#### 21.1 Bounded Contexts (7 + Shared Kernel)

| Context | Contents | Aggregates |
| --- | --- | --- |
| `identity` | Auth, profiles, orgs, tenancy, managed learners, instructor approval | User, Profile, Organization, Membership |
| `marketplace` | Jobs, requisitions, applications, offers, interviews, employer insights | Job, Application, Offer, CompanyReview |
| `learning` | Courses, lessons/content items, media, enrolments, progress, quizzes, assignments, paths, certificates, XP/gamification, contests, certifications | Course, Enrolment, Assessment, XPLedger, Contest |
| `community` | Connections, follows, posts/articles/newsletters, comments/reactions/reposts, groups, events, messaging, notifications | Thread, Post, Community |
| `billing` | Subscriptions, entitlements, course commerce, coupons, orders, refunds, licence pools, procurement, payouts | Subscription, Order, LicencePool, Payout |
| `governance` | Admin, moderation, trust, audit, flags, verification | Report, ModerationAction, FeatureFlag |
| `analytics` | Event tracking, KPIs, dashboards, experimentation | AnalyticsEvent, KPISnapshot |
| **Shared kernel** | Event backbone, UOM, TIG, automation, agents, healing, liquidity, DQ, health, media engine, integrations, AI service, UI kit, types, utilities | DomainEvent, MediaSource, ProviderAdapter |

#### 21.2 Domain Boundary Rules

- Domain layer pure TS (ARCH-013)
- Application layer orchestrates; HTTP application APIs are thin adapters (ARCH-014)
- Infrastructure implements domain ports (ARCH-015)
- Cross-feature imports via `index.ts` barrels only (ARCH-016)
- Atomic promotion rule (ARCH-017)
- Cross-context via events or application-service interfaces (ARCH-018)
- Zero circular dependencies (ARCH-019)
- Routes are thin composition (ARCH-020)

#### 21.3 ADRs (Locked at 13)

| ID | Decision |
| --- | --- |
| ADR-001 | Supabase Auth sole session authority |
| ADR-002 | Modular monolith (React/Vite + Supabase + managed hosting provider) |
| ADR-003 | 50 canonical tables + RLS deny-by-default |
| ADR-004 | Supabase Realtime messaging authority |
| ADR-005 | Stripe webhook idempotency + demo stubs |
| ADR-006 | Chrome extension local-first |
| ADR-007 | Provider-agnostic media |
| ADR-008 | Institutional tenancy |
| ADR-009 | Dual-queue boundary |
| ADR-010 | RLS policy template generator |
| ADR-011 | Media model is authority for lesson content |
| ADR-012 | DDD + Feature-Based + Atomic Design combination |
| ADR-013 | Cross-domain via events or application-service interfaces only |

## TalentSphere — Master System Model

> **Status.** History. A hand-built system model prepared 2026-11-10 on another branch, at source `40ee2de` (55 migrations, 277 endpoints then). Superseded by the generated graph in [`project-mindmap/`](../mindmap/README.md), which is regenerated from source and is the one canonical graph dataset. Merged on 2026-11-26 from `docs/system-model/MASTER_SYSTEM_MODEL.md`, text unchanged except headings one level down. Restore with `git checkout b7d7eb6 -- docs/system-model/MASTER_SYSTEM_MODEL.md`.


**Repository:** https://github.com/yhsomani/talentsphere-complete  
**Branch:** `chatgpt/talentsphere-master-system-model`  
**Source branch inspected:** `main`  
**Prepared:** 2026-11-10  
**Authority:** This document is the consolidated visual model for the inspected implementation and canonical portfolio. It does not supersede the product authority of `SSOT.md`, nor turn requirements into implementation facts.

### 1. Evidence and status contract

This model is based on the current repository tree, `README.md`, `AGENTS.md`, `ARCHITECTURE.md`, `SSOT.md`, `docs/system-model/*`, the feature and business-rule registries, API contracts, database reference, migrations inventory, application router, API/server/storage/worker source, and test inventory.

Status vocabulary:

- **Implemented (bounded):** a specific behavior is present in inspected source. This is not a whole-feature or production-ready claim.
- **Partially implemented:** some paths exist, but one or more required workflows, policy checks, durable records, integrations or acceptance gates are incomplete.
- **Specified:** present in SSOT, registry or architecture target, not verified in runtime source.
- **Proposed:** recommended target architecture or control not present in current runtime.
- **Unresolved / unverified:** requires owner decision, live-provider evidence, target database evidence, operational evidence or additional source trace.

`DOCUMENTED ≠ IMPLEMENTED`; `IMPLEMENTED ≠ VERIFIED`; `VERIFIED ≠ PRODUCTION-READY`.

#### Snapshot facts

- Public repository, default branch `main`; inspected source commit `40ee2de350fd28d3186f3546d6383088ca5b514a`; repository tree contained 1,143 tracked paths when inspected.
- Canonical feature registry contains 173 feature IDs; canonical business-rule registry contains 248 rules.
- The API contract inventory contains 277 unique literal `/api/v1` endpoint entries plus the root `/health` liveness endpoint (inventory dated 2026-10-23; source may have changed since).
- Database reference enumerates 112 named table/entity references; 55 migration files were present at inspection.
- Open release issues found: #44 transactional email; #45 privacy/deletion/legal; #46 ADR-015 and hosted migration validation; #47 deployment/single-writer/worker/restore; #48 durable beta modules; #49 interview executor/trust/session architecture; #50 monetization/entitlement policy.
- The README says production readiness is not established.

### 2. Architecture facts and critical constraints

1. **Web:** React 19 + TypeScript + Vite + React Router PWA. The current route guard checks token presence only; server-side authentication, authorization and ownership remain authoritative.
2. **API:** Fastify 5 modular monolith; JSON HTTP under `/api/v1`; Zod contracts; domain rules in `packages/domain`; API handlers in `apps/api/src/server.ts` plus Stripe billing module.
3. **Authentication:** custom HMAC bearer sessions and PBKDF2 password hashing. Supabase Auth is not used. Deployed environments require stable private `TOKEN_SECRET`; revocation uses `revoked_sessions` and `sessionsValidAfter`.
4. **Persistence:** PostgreSQL via `pg`; ADR-015 persists core users/profiles/orgs/memberships/skills/jobs/applications/evidence/work history/references, messages and notifications. Maps remain a boot-hydrated read model. Dedicated SQL stores persist settings, erasure, saved jobs/searches, audit, flags and billing. Other modules retain in-memory state and can be lost on restart.
5. **Single writer:** current API uses a Postgres advisory lock and must run exactly one API process per database while core reads use in-memory Maps. Multi-replica scale-out requires moving reads to SQL or another approved consistent read model.
6. **Worker:** durable `background_jobs` claimed with `FOR UPDATE SKIP LOCKED`, leases, attempts, fencing and retry/dead-letter handling. Email job handlers exist for work-history verification and referee requests. Worker delivery is not evidence of mailbox delivery.
7. **Email:** provider-independent service and Brevo adapter exist. Live sending requires approved provider configuration, verified sender domain, credentials, integration and real mailbox proof. Dev outbox is not delivery.
8. **Billing:** Stripe gateway, Checkout, Portal, signed webhooks and durable billing reconciliation exist behind `BILLING_MODE=stripe`; default is disabled. Browser redirect is not proof of payment. Entitlements must be webhook-owned.
9. **AI:** current assistant uses local heuristics; no external model provider is connected. AI consent/quota/firewall/entitlement checks differ between routes and remain unresolved.
10. **Assessment:** challenge code evaluation is simulated; unsafe evaluation must not be introduced. Interview execution fails closed in deployed environments until a sandbox and scoring policy are approved.
11. **Privacy:** settings/export/erasure persistence exists, but immediate execute vs 30-day grace promise and scheduler/recovery/legal policy conflict.
12. **Hosting:** Coolify/Oracle deployment files and Supabase hosted DB instructions exist. Hosted migration compatibility, RLS/grants, deployment topology, backups and restore require target-environment proof.

### 3. One complete system diagram

The model below was the **only Mermaid diagram in this document**. It intentionally includes the full 173-feature portfolio, 248 rule identities, mounted browser pages, endpoint inventory, data entities, explicit condition branches, core state flows, providers, worker, security, failure recovery, infrastructure and verification boundaries. Registry items marked specified are not evidence that they run.

> **Split 2026-12-14 (documentation audit).** The diagram that stood here was one flowchart of 3,758 lines and 2,384 edges, above Mermaid's default limit of 500 edges, so it did not render. It is now 29 linked diagrams, with an overview and one section per part of the model, in [`SYSTEM_MODEL_DIAGRAMS.md`](SYSTEM_MODEL_DIAGRAMS.md). Every node and edge was kept; the one correction (78 undefined `F_nn` IDs now `F_F_nn`) is described there. The original single block is in git history before this change.


### 4. Canonical feature inventory and dependency traceability

The feature nodes in the master diagram use the stable registry IDs, priorities, phases and dependency references of the feature registry linked below. Priority/phase/dependency values are product-planning metadata, not implementation status.

> **Deduplicated 2026-11-25.** The 173-row table that stood here was identical, row for row, to [`FEATURE_REGISTRY.md`](../registries/FEATURE_REGISTRY.md#canonical-register), which is canonical. Read the ID, name, category, priority, phase and dependencies there. The table is in git history at commit `d8cb4c1`. See [`DOC_DEDUP_2026-11-25.md`](../reports/DOC_DEDUP_2026-11-25.md).

### 5. Canonical business-rule inventory

All 248 canonical rules are included as individual nodes in the diagram. Their canonical text is in the registry linked below. Rule registry status is specification authority only; each rule must be checked against current code and approved policy before implementation claims.

> **Deduplicated 2026-11-25.** The 248-row table that stood here was identical, row for row, to [`BUSINESS_RULE_REGISTRY.md`](../registries/BUSINESS_RULE_REGISTRY.md#canonical-rules), which is canonical. The table is in git history at commit `d8cb4c1`. Where `SSOT.md` words six of these rules differently, see open conflict C-8 and [`DOC_DEDUP_2026-11-25.md`](../reports/DOC_DEDUP_2026-11-25.md) §5.

### 6. Explicit conditions read from the implementation condition matrix

These conditions and their TRUE/FALSE outcomes are represented as separate decision and branch nodes in the diagram. The evidence matrix is a source-inspection record, not proof that every branch was freshly executed during this task.

| ID | Condition | TRUE outcome | FALSE outcome |
| --- | --- | --- | --- |
| AU-01 | Email already registered | 409 | account created, 201 |
| AU-02 | Sign-up role is candidate or recruiter | accepted | 400 |
| AU-03 | Password length 8 to 256 | accepted | 400 |
| AU-04 | Login password correct for a known email | 200 and token | 401 with the same text as unknown email (decoy hash runs) |
| AU-05 | Login attempts under 10 per 15 min per IP and email | allowed | 429 |
| AU-06 | Sign-ups under 20 per 15 min per IP | allowed | 429 |
| AU-07 | Global requests under 300 per 60 s per user or IP | allowed | 429 |
| AU-08 | Token has a `sessionId` | sign-out revokes it | `{ended:false}`; lives until expiry (24 h) |
| AU-09 | `issuedAt` before `sessionsValidAfter` | 401 | pass |
| AU-10 | Account status not active and route not allowed | 403 | pass |
| AU-11 | No account row | pg storage: 401; memory storage: signed claims trusted | n/a |
| AU-12 | Only a platform admin may change roles; may not remove their own admin role | allowed | 403 or rejected |
| AU-13 | `TOKEN_SECRET` at least 32 characters | used as the key | random per-process key (sessions die on restart) |
| AU-14 | Web: a token string exists | page renders | redirect to `/login?return=` (no role check) |
| AU-15 | `return` starts with one slash | follow it | go to `/dashboard` |
| JB-01 | Caller is a member of the organization or platform admin (BR-12) | continue | 403 |
| JB-02 | Caller has the recruiter or platform_admin role | job created as draft | 403 |
| JB-03 | Job transition is in the allowed table | continue | 409 |
| JB-04 | Job is published | visible to everyone | 404 for non-managers |
| AP-01 | Caller is a recruiter without the candidate role (BR-02) | 403 | continue |
| AP-02 | Job is published (BR-16) | continue | 422 |
| AP-03 | An active application exists for this job and candidate (BR-15) | 409 | created as submitted |
| AP-04 | Application transition is in the table (BR-41) | continue | 409 |
| AP-05 | Target is withdrawn: caller is the candidate or admin | allowed | 403 |
| AP-06 | Other target: caller is any member of the job's organization or admin (BR-40) | allowed | 403 |
| AP-07 | Application draft saved | in memory only, lost on restart | n/a |
| WH-01 | Dates valid, none in the future, end after start | role created | VALIDATION_FAILED |
| WH-02 | Production or staging and Resend not fully configured | 503, nothing stored | continue |
| WH-03 | Address is not webmail or disposable | continue | VALIDATION_FAILED |
| WH-04 | Role has a company with a website | the address domain must match it | any non-webmail domain passes |
| WH-05 | Referee token present, hash matches and the request is under 30 days old | continue | 404 on view, 403 on submit (`UNAUTHORIZED` maps to 403) |
| WH-06 | Email challenge expired (15 min) | deleted, VALIDATION_FAILED | continue |
| WH-07 | Wrong-code attempts below 5 | attempts + 1 and VALIDATION_FAILED | RATE_LIMIT_EXCEEDED; challenge kept |
| WH-08 | Referee equals the candidate (id or email) | CONFLICT | continue |
| WH-09 | Reference status is requested | submit allowed | INVALID_STATE_TRANSITION |
| WH-10 | Ratings are integers 1 to 5 | continue | VALIDATION_FAILED |
| WH-11 | Verification score thresholds | 25 verified, 50 silver, 80 gold; email +40 | lower tier |
| WH-12 | Viewer is not the owner or an admin | email hidden; referee names and ratings hidden; average shown only with at least 3 ratings | full detail |
| WH-13 | Only the owner may delete a role | allowed | 403 (admins too) |
| CB-01 | At least 20 different people made the move (BR-160) | benchmark published | `insufficient_data`; no figures |
| CB-02 | Caller asks for a lower threshold | ignored; floor stays 20 | n/a |
| CB-03 | Skill has recorded market signals | forecast computed | 404 (single skill); skill omitted (ranking) |
| CB-04 | Who may record a market signal | any signed-in account | 401 when anonymous |
| LI-01 | Learner is enrolled and has not recorded an outcome (REV-01) | outcome recorded | 403 or 409 |
| LI-02 | Cohort of at least 30 outcomes (BR-189) | impact published | insufficient-data message |
| BL-01 | `BILLING_MODE` is stripe | Stripe routes active | routes answer 503 "not enabled" |
| BL-02 | Signature valid over the raw body | event processed | 401, nothing changed |
| BL-03 | Event id already recorded | replayed, no change | processed |
| BL-04 | Subscription event older than stored state | recorded only | state updated |
| BL-05 | Subscription price in the server catalog and status active or trialing | paid tier and entitlements | free tier |
| BL-06 | Checkout while a paid subscription is live | 409 | session created |
| BL-07 | Full refund of the live subscription's current-period charge | cancel at Stripe, access ends | recorded only |
| BL-08 | Customer already linked to another account | event ignored | link created |
| BL-09 | Deployed with `BILLING_MODE=simulated` | refused at boot | allowed |
| ST-01 | `STORAGE`: explicit, else process env, else memory under test, else pg | n/a | n/a |
| ST-02 | pg and database unreachable | refuse to start | continue |
| ST-03 | Advisory lock (718201,1) acquired | continue | refuse: second writer |
| ST-04 | Lease lost while running | 503 on every request | normal |
| ST-05 | Deployed with memory storage, weak or published token secret, PBKDF2 below 210000, default database URL | exit 1 | continue |
| ST-06 | Job handler outcome | success completes; permanent error fails; other error retries below 3 attempts then dead; no handler is dead | n/a |
| ST-07 | Worker heartbeat 45 s or newer | alive | degraded |
| ST-08 | Route not in the durable or stateless lists | response carries `x-talentsphere-durability: ephemeral` | no header |

### 7. Mounted browser route inventory

Current mounted routes (from `apps/web/src/App.tsx`): `/`, `/login`, `/signup`, `/checkout`, `/privacy`, `/terms`, `/jobs`, `/jobs/:id`, `/reference/:id`, `/verify/:hash`, `/dashboard`, `/applications`, `/evidence`, `/profile`, `/settings`, `/portfolio`, `/resumes`, `/network`, `/learning`, `/learning/:id`, `/career`, `/notifications`, `/messages`, `/messages/:id`, `/hiring`, `/hiring/jobs/:id`, `/assessments`, `/admin`, and catch-all `*`. The route guards are token-presence checks; the API remains the permission boundary.

Routes described in the intended navigation but not mounted include institution, social feed, course marketplace, teaching, recruiter search, advanced career and OS workbench pages. Backend endpoints do not make those browser screens implemented.

### 8. API endpoint inventory

The diagram contains one node for every unique endpoint entry in the checked-in API contract index, including root health and the `/api/v1` health check. This list is the transport inventory; it is not a claim that each endpoint has durable storage or full feature acceptance.

- `GET /api/v1/health`
- `GET /api/v1/feature-flags`
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/password`
- `POST /api/v1/auth/sign-out`
- `POST /api/v1/auth/sign-out-others`
- `GET /api/v1/auth/session`
- `GET /api/v1/profile/me`
- `PATCH /api/v1/profile/me`
- `GET /api/v1/profile/:id`
- `POST /api/v1/evidence`
- `GET /api/v1/evidence/:id`
- `GET /api/v1/evidence/mine`
- `GET /api/v1/evidence/subject/:subjectId`
- `POST /api/v1/evidence/:id/verify`
- `POST /api/v1/evidence/:id/dispute`
- `POST /api/v1/evidence/:id/revoke`
- `GET /api/v1/evidence/:id/verify-public`
- `GET /api/v1/skills`
- `POST /api/v1/skills`
- `POST /api/v1/skills/relationships`
- `GET /api/v1/skills/:id/graph`
- `POST /api/v1/organizations`
- `GET /api/v1/organizations/mine`
- `GET /api/v1/organizations/:id/jobs`
- `GET /api/v1/organizations/:id`
- `POST /api/v1/organizations/:id/members`
- `POST /api/v1/jobs`
- `GET /api/v1/jobs`
- `GET /api/v1/jobs/:id`
- `PATCH /api/v1/jobs/:id/status`
- `POST /api/v1/job-templates`
- `GET /api/v1/job-templates`
- `GET /api/v1/job-templates/:id`
- `PATCH /api/v1/job-templates/:id`
- `DELETE /api/v1/job-templates/:id`
- `POST /api/v1/job-templates/:id/instantiate`
- `POST /api/v1/jobs/:id/save-as-template`
- `POST /api/v1/salaries/reports`
- `GET /api/v1/salaries/reports/my`
- `DELETE /api/v1/salaries/reports/:id`
- `GET /api/v1/salaries/benchmarks`
- `GET /api/v1/salaries/company/:companyName`
- `POST /api/v1/jobs/:id/apply`
- `GET /api/v1/applications/my`
- `GET /api/v1/applications/:id`
- `GET /api/v1/jobs/:id/applications`
- `POST /api/v1/applications/:id/transition`
- `POST /api/v1/applications/:id/feedback`
- `GET /api/v1/applications/:id/feedback`
- `POST /api/v1/applications/:id/feedback/request`
- `POST /api/v1/organizations/:orgId/feedback-templates`
- `GET /api/v1/organizations/:orgId/feedback-templates`
- `GET /api/v1/feedback/aggregate-insights`
- `POST /api/v1/skills/freshness`
- `GET /api/v1/skills/freshness/my`
- `GET /api/v1/candidates/:candidateProfileId/skills/freshness`
- `POST /api/v1/skills/:skillId/reverify`
- `POST /api/v1/skills/freshness/refresh-all`
- `POST /api/v1/interviews/questions`
- `GET /api/v1/interviews/questions`
- `POST /api/v1/interviews/assessments`
- `GET /api/v1/interviews/assessments/:id`
- `POST /api/v1/interviews/assessments/:id/join`
- `POST /api/v1/interviews/assessments/:id/consent`
- `POST /api/v1/interviews/assessments/:id/end`
- `POST /api/v1/interviews/assessments/:id/code`
- `POST /api/v1/interviews/assessments/:id/scorecard`
- `POST /api/v1/interviews/assessments/:id/scorecard/compensate`
- `GET /api/v1/interviews/assessments/:id/scorecards`
- `POST /api/v1/interviews/assessments/:id/ai-feedback`
- `POST /api/v1/interviews/assessments/:id/review`
- `POST /api/v1/reputation/signals`
- `GET /api/v1/reputation/users/:userId`
- `GET /api/v1/reputation/my/signals`
- `POST /api/v1/reputation/recovery`
- `POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete`
- `POST /api/v1/reputation/recalculate-all`
- `GET /api/v1/reputation/instructors/:instructorId`
- `POST /api/v1/reputation/instructors/:instructorId/metrics`
- `POST /api/v1/reputation/instructors/:instructorId/endorse`
- `POST /api/v1/reputation/instructors/:instructorId/reviews`
- `POST /api/v1/reputation/instructors/recompute`
- `GET /api/v1/reputation/organizations/:organizationId`
- `POST /api/v1/reputation/organizations/:organizationId/reviews`
- `POST /api/v1/reputation/organizations/:organizationId/metrics`
- `GET /api/v1/reputation/organizations/:organizationId/reviews`
- `GET /api/v1/challenges`
- `GET /api/v1/challenges/:id`
- `POST /api/v1/challenges`
- `POST /api/v1/challenges/:id/start-session`
- `POST /api/v1/challenges/:id/submit`
- `POST /api/v1/ai/assistant/query`
- `GET /api/v1/xp/ledger`
- `GET /api/v1/courses`
- `POST /api/v1/courses`
- `GET /api/v1/courses/:id`
- `POST /api/v1/courses/:id/modules`
- `POST /api/v1/modules/:id/lessons`
- `POST /api/v1/courses/:id/publish`
- `POST /api/v1/courses/:id/enroll`
- `GET /api/v1/courses/:id/progress`
- `POST /api/v1/lessons/:id/complete`
- `GET /api/v1/certificates/:certificateNumber`
- `GET /api/v1/verify/:hash`
- `GET /api/v1/certificates/verify/:hash`
- `GET /api/v1/certificates/my`
- `POST /api/v1/certificates/:certificateNumber/revoke`
- `GET /api/v1/threads`
- `POST /api/v1/threads`
- `GET /api/v1/threads/:id`
- `POST /api/v1/threads/:id/messages`
- `POST /api/v1/threads/:id/read`
- `GET /api/v1/notifications`
- `GET /api/v1/notifications/summary`
- `POST /api/v1/notifications/mark-read`
- `GET /api/v1/notifications/preferences`
- `PATCH /api/v1/notifications/preferences`
- `POST /api/v1/ai/conversations`
- `GET /api/v1/ai/conversations`
- `GET /api/v1/ai/conversations/:id`
- `POST /api/v1/ai/career-assistant/chat`
- `GET /api/v1/ai/usage`
- `POST /api/v1/resumes`
- `GET /api/v1/resumes`
- `GET /api/v1/resumes/:id`
- `PATCH /api/v1/resumes/:id`
- `POST /api/v1/resumes/:id/export`
- `GET /api/v1/resumes/:id/exports`
- `DELETE /api/v1/resumes/exports/:exportId`
- `POST /api/v1/connections/request`
- `GET /api/v1/connections`
- `GET /api/v1/connections/status/:targetUserId`
- `POST /api/v1/connections/:id/respond`
- `POST /api/v1/connections/:id/withdraw`
- `DELETE /api/v1/connections/:id`
- `POST /api/v1/networking/warm-intros/preferences`
- `GET /api/v1/networking/warm-intros/preferences`
- `GET /api/v1/networking/warm-intros/paths`
- `POST /api/v1/networking/warm-intros/requests`
- `GET /api/v1/networking/warm-intros/requests/incoming`
- `GET /api/v1/networking/warm-intros/requests/outgoing`
- `GET /api/v1/networking/warm-intros/requests/:id`
- `POST /api/v1/networking/warm-intros/requests/:id/respond`
- `POST /api/v1/referrals/requests`
- `GET /api/v1/referrals/requests/incoming`
- `GET /api/v1/referrals/requests/outgoing`
- `GET /api/v1/referrals/requests/:id`
- `POST /api/v1/referrals/requests/:id/respond`
- `GET /api/v1/referrals/outcomes`
- `POST /api/v1/skills/endorsements`
- `GET /api/v1/skills/endorsements/recipients/:recipientId`
- `DELETE /api/v1/skills/endorsements/:id`
- `GET /api/v1/skills/endorsements/my/given`
- `GET /api/v1/skills/forecast/top-growth`
- `POST /api/v1/skills/:skillId/market-signals`
- `GET /api/v1/skills/:skillId/forecast`
- `POST /api/v1/skills/:skillId/forecast/generate`
- `POST /api/v1/career/transitions`
- `GET /api/v1/career/transitions/my`
- `GET /api/v1/career/benchmarks`
- `POST /api/v1/career/transition-probability`
- `GET /api/v1/career/pathways`
- `POST /api/v1/career/milestones/readiness`
- `POST /api/v1/learning/impact/outcomes`
- `GET /api/v1/learning/impact/courses/:courseId`
- `POST /api/v1/learning/impact/courses/:courseId/compute`
- `GET /api/v1/learning/impact/dashboard`
- `POST /api/v1/recruiter/talent-pools`
- `GET /api/v1/recruiter/talent-pools`
- `GET /api/v1/recruiter/talent-pools/:poolId`
- `POST /api/v1/recruiter/talent-pools/:poolId/members`
- `PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId`
- `GET /api/v1/recruiter/talent-pools/:poolId/intelligence`
- `POST /api/v1/recruiter/discovery/behavioral/compute`
- `GET /api/v1/recruiter/discovery/behavioral`
- `GET /api/v1/recruiter/discovery/behavioral/:candidateId`
- `POST /api/v1/recruiter/talent-segmentation/classify`
- `GET /api/v1/recruiter/talent-segmentation/segments`
- `GET /api/v1/recruiter/talent-segmentation/candidates`
- `GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId`
- `POST /api/v1/alumni/affiliations`
- `POST /api/v1/alumni/affiliations/:id/verify`
- `GET /api/v1/alumni/affiliations/my`
- `GET /api/v1/alumni/institutions/:institutionId/directory`
- `POST /api/v1/alumni/institutions/:institutionId/groups`
- `GET /api/v1/alumni/institutions/:institutionId/groups`
- `POST /api/v1/alumni/groups/:id/join`
- `GET /api/v1/alumni/groups/:id/members`
- `POST /api/v1/alumni/mentorship/request`
- `POST /api/v1/alumni/mentorship/:id/respond`
- `GET /api/v1/alumni/mentorship/my`
- `POST /api/v1/activity/events`
- `GET /api/v1/activity/events`
- `GET /api/v1/activity/scores/me`
- `GET /api/v1/activity/users/:userId/score`
- `POST /api/v1/activity/recalculate`
- `POST /api/v1/portfolio/projects`
- `GET /api/v1/portfolio/projects`
- `GET /api/v1/portfolio/projects/:id`
- `PATCH /api/v1/portfolio/projects/:id`
- `DELETE /api/v1/portfolio/projects/:id`
- `GET /api/v1/portfolio/showcase/:targetUserId`
- `GET /api/v1/gamification/summary`
- `GET /api/v1/gamification/transactions`
- `GET /api/v1/gamification/badges`
- `GET /api/v1/gamification/leaderboard`
- `POST /api/v1/gamification/claim-activity`
- `GET /api/v1/settings`
- `PATCH /api/v1/settings`
- `POST /api/v1/settings/export`
- `GET /api/v1/settings/export/latest`
- `POST /api/v1/settings/erasure/request`
- `GET /api/v1/settings/erasure/status`
- `POST /api/v1/settings/erasure/cancel`
- `POST /api/v1/settings/erasure/execute`
- `POST /api/v1/billing/checkout`
- `POST /api/v1/billing/portal`
- `POST /api/v1/billing/stripe-webhook`
- `GET /api/v1/billing/plans`
- `GET /api/v1/billing/subscription`
- `POST /api/v1/billing/subscribe`
- `POST /api/v1/billing/cancel`
- `GET /api/v1/billing/invoices`
- `POST /api/v1/billing/webhook`
- `GET /api/v1/admin/users`
- `PATCH /api/v1/admin/users/:id/status`
- `PATCH /api/v1/admin/users/:id/roles`
- `GET /api/v1/admin/feature-flags`
- `PUT /api/v1/admin/feature-flags/:key`
- `GET /api/v1/admin/audit-logs`
- `GET /api/v1/admin/health-diagnostics`
- `POST /api/v1/admin/maintenance`
- `GET /api/v1/search`
- `GET /api/v1/search/autocomplete`
- `GET /api/v1/search/commands`
- `GET /api/v1/search/history`
- `DELETE /api/v1/search/history`
- `POST /api/v1/moderation/scan`
- `POST /api/v1/moderation/reports`
- `GET /api/v1/moderation/reports/my`
- `GET /api/v1/moderation/reports`
- `GET /api/v1/moderation/reports/:id`
- `PATCH /api/v1/moderation/reports/:id/status`
- `POST /api/v1/moderation/reports/:id/resolve`
- `POST /api/v1/moderation/reports/:id/appeal`
- `GET /api/v1/moderation/appeals`
- `POST /api/v1/moderation/appeals/:id/review`
- `POST /api/v1/jobs/saved-searches`
- `GET /api/v1/jobs/saved-searches`
- `GET /api/v1/jobs/saved-searches/:id`
- `PATCH /api/v1/jobs/saved-searches/:id`
- `DELETE /api/v1/jobs/saved-searches/:id`
- `POST /api/v1/jobs/saved-searches/:id/run`
- `GET /api/v1/jobs/alerts`
- `PATCH /api/v1/jobs/alerts/:id/read`
- `POST /api/v1/jobs/:id/save`
- `DELETE /api/v1/jobs/:id/save`
- `GET /api/v1/jobs/saved`
- `PUT /api/v1/jobs/:jobId/draft`
- `GET /api/v1/jobs/:jobId/draft`
- `DELETE /api/v1/jobs/:jobId/draft`
- `POST /api/v1/jobs/:jobId/draft/restore`
- `GET /api/v1/applications/drafts`
- `POST /api/v1/analytics/events`
- `GET /api/v1/analytics/events`
- `GET /api/v1/analytics/kpis`
- `POST /api/v1/candidates/work-history`
- `POST /api/v1/candidates/work-history/:id/verify-email`
- `POST /api/v1/candidates/work-history/:id/references/request`
- `GET /api/v1/references/:refId`
- `POST /api/v1/candidates/work-history/references/:refId/submit`
- `GET /api/v1/candidates/:candidateId/work-history`
- `GET /api/v1/candidates/:candidateId/work-history-graph`
- `DELETE /api/v1/candidates/work-history/:id`
- `GET /api/v1/internal/worker-jobs`

### 9. Database entities and relationships

The diagram contains one node for every named entity/table reference enumerated in the database reference. Canonical relational clusters include identity/profile, organization/membership, jobs/applications, evidence/skills, work history/references, learning/courses/progress/certificates, assessment/interview, messaging/notifications, networking/referrals/alumni, reputation/gamification, analytics/intelligence, settings/privacy, moderation, billing/entitlements, and background jobs.

- `users`
- `profiles`
- `org_memberships`
- `job_skills`
- `application_evidence`
- `evidence_skills`
- `user_settings`
- `data_export_requests`
- `data_erasure_requests`
- `saved_searches`
- `saved_jobs`
- `admin_audit_logs`
- `feature_flags`
- `subscriptions`
- `invoices`
- `entitlements`
- `billing_events`
- `stripe_customers`
- `background_jobs`
- `evidence`
- `organizations`
- `jobs`
- `job_applications`
- `audit_logs`
- `skills`
- `skill_relationships`
- `challenges`
- `assessment_sessions`
- `challenge_submissions`
- `xp_transactions`
- `courses`
- `course_modules`
- `lessons`
- `course_enrollments`
- `lesson_progress`
- `course_certificates`
- `course_skills`
- `message_threads`
- `thread_participants`
- `messages`
- `notifications`
- `notification_preferences`
- `ai_conversations`
- `ai_messages`
- `ai_usage_meters`
- `resumes`
- `resume_exports`
- `connections`
- `portfolio_projects`
- `portfolio_project_skills`
- `portfolio_project_media`
- `portfolio_project_evidence`
- `user_gamification_profiles`
- `gamification_badges`
- `user_badges`
- `platform_config`
- `search_history`
- `moderation_reports`
- `moderation_appeals`
- `job_alerts`
- `application_drafts`
- `application_draft_versions`
- `analytics_events`
- `analytics_daily_kpis`
- `certificate_revocations`
- `job_templates`
- `salary_reports`
- `salary_aggregates`
- `feedback_templates`
- `application_feedback`
- `skill_freshness`
- `skill_freshness_history`
- `interview_questions`
- `interview_assessments`
- `interview_scorecards`
- `interview_ai_feedbacks`
- `reputation_scores`
- `reputation_signals`
- `reputation_history`
- `reputation_recovery_plans`
- `warm_introduction_preferences`
- `warm_introduction_requests`
- `referral_requests`
- `referral_outcomes`
- `activity_events`
- `contribution_scores`
- `instructor_reputation_breakdown`
- `instructor_endorsements`
- `skill_endorsements`
- `endorsement_weights`
- `alumni_affiliations`
- `alumni_groups`
- `alumni_group_members`
- `alumni_mentorship`
- `employer_reputation_breakdown`
- `employer_reviews`
- `skill_market_signals`
- `skill_forecasts`
- `career_transitions`
- `progression_benchmarks`
- `career_milestone_evaluations`
- `learning_outcomes`
- `learning_impact_metrics`
- `talent_pools`
- `talent_pool_members`
- `behavioral_talent_profiles`
- `candidate_segmentations`
- `verified_work_histories`
- `employment_references`
- `work_history_email_challenges`
- `revoked_sessions`
- `worker_health`

**Data consistency rules:** core `CoreOp[]` commits are one Postgres transaction; the Maps update only after commit. Guarded updates use optimistic concurrency and return conflict on stale bases. SQL uniqueness/FK constraints are the final race guard. A durability header on an API response is route-specific; a module can write an auxiliary durable row while its principal state remains ephemeral.



#### Explicit relational clusters traced from the database reference and migrations

The diagram now includes these cross-entity relationships as labelled edges: users↔profiles; organizations↔memberships; jobs↔job skills and applications; applications↔application evidence; evidence↔evidence skills; work histories↔profiles/organizations/references/email challenges; message threads↔participants/messages; notifications/preferences↔accounts; sessions↔accounts; saved jobs/searches/alerts; application drafts↔candidate/job/resume and draft versions; courses↔modules↔lessons↔enrollments↔progress↔certificates/revocations; interview assessments↔applications/scorecards/AI feedback; talent pools↔members/candidate profiles; alumni groups↔members; referrals↔outcomes; and Stripe customer/billing records↔accounts.

**Important schema caveat:** the diagram's database nodes include names referenced by the database reference, not a claim that all 112 are confirmed physical tables in the latest target schema. The migration review confirmed multiple table-level and column-level relationships, but a complete generated constraint ledger (all PK, FK, CHECK, UNIQUE, partial-index, ON DELETE/UPDATE and RLS policies across 55 migrations) has not yet been independently reconciled. Some relationship labels are logical ownership edges rather than an assertion of a specific FK column. The database reference itself warns that account IDs and profile IDs differ; verify each join against the migration before querying or changing data.

### 10. Role and permission model

#### Runtime roles observed

- `candidate`
- `recruiter`
- `hiring_manager`
- `platform_admin`

Institutional roles and expanded personas in SSOT (institution admin, faculty, learner/proctor, mentor, referee, employer operators) are not all represented as first-class runtime authorization roles. Registration currently accepts candidate or recruiter. External referee access is token-based and does not require a normal user account.

#### Authorization chain

1. Browser route guard checks only whether a token string exists.
2. API extracts and verifies the HMAC token, expiry and session revocation.
3. API reloads current account state where configured and checks status.
4. Handler checks role, owner, participant, organization membership, tenant and workflow state.
5. Domain functions enforce state transitions and invariants.
6. Database constraints and RLS/grants provide defense in depth; hosted Supabase behavior still requires a compatible identity/tenant policy and target DB test.

#### Known authorization decisions / findings

- Organization membership is used broadly in several recruiting/interview/talent-pool paths without role-specific checks; define membership role matrix.
- Candidate application, recruiter job management and admin governance must be server-authorized; client-provided flags are never trusted.
- Gamification claim endpoint has a self-award abuse finding; instructor review verified-enrollment flags have a trust gap.
- Warm-introduction path visibility, block handling and connection-request rate limits need policy review.
- Salary/company aggregate thresholds differ between product rule and runtime behavior; small cohort disclosure needs review.
- Public reputation, feedback and reviewer identifiers require an approved disclosure policy.
- AI consent is not checked consistently; one assistant path skips quota and prompt firewall.
- Account erasure semantics and multi-store cleanup need a durable lifecycle and recovery design.

### 11. Workflow and state specifications

#### Candidate core

Register/sign in → complete profile → define goal → inspect skill gap → learn → practice → create evidence → verify skill/work history → discover jobs → match → apply → track status → interview → outcome → append new evidence.

#### Recruiter

Create organization → establish membership → create job draft → validate readiness → publish/status transition → review eligible applications → request/record feedback → interview and scorecard → human decision → outcome and audit.

#### Learning

Instructor creates course → modules/lessons → publish → candidate enrolls → prerequisites/progress → lesson completion → assessment → certificate/XP. Current runtime stores much of this state in memory; durable completion evidence can outlive its originating enrollment/certificate state. Course/assessment rules in the canonical registry are not all implemented.

#### Evidence and work history

Candidate submits evidence/work history → validate date/ownership and company/email rules → enqueue verification code or referee request → worker sends provider email → referee token/hash checked and expiry enforced → accept/dispute/revoke → evidence status affects skill and career views. Email delivery and employer identity proof remain gates.

#### Messaging and notifications

Conversation start requires accepted connection or application context; each thread operation checks participant membership. Message and its in-app notification are committed with core data. No realtime, browser push or digest delivery is established.

#### Billing

User requests plan → role/plan mapping and server-owned Stripe price → customer/Checkout → signed webhook → event ID idempotency → reconcile customer/subscription/invoice/refund → persist entitlement. Default billing is disabled. Payment and refund edge cases/live acceptance remain unresolved.

#### Background job lifecycle

Queued → claimed with lease and attempt fence → handler executes → success acknowledged; transient failure schedules retry/backoff; permanent/unknown handler or exhausted attempts becomes dead-letter; lease lapse may redeliver; cancellation is cooperative and cannot roll back an already completed external side effect.

#### Account lifecycle

Settings/export/erasure request → status → cancel or execute → delete/anonymize related rows and provider resources → audit and reconcile. The current immediate execute path does not reliably enforce the promised grace period; no scheduled deletion should be claimed without scheduler evidence.

### 12. Error and recovery contract

| Condition | Runtime response / behavior |
| --- | --- |
| Zod payload invalid | 400 VALIDATION_FAILED with field details |
| Missing, invalid, expired or revoked session | 401 UNAUTHENTICATED |
| Role, owner, participant or tenant denied | 403 FORBIDDEN (some read paths conceal as 404) |
| Record absent | 404 NOT_FOUND |
| Unique conflict, invalid concurrent transition or stale base | 409 CONFLICT |
| Domain policy/transition invalid | 422 |
| Payment required / AI quota | 402 |
| Rate limit exceeded | 429 with retry metadata |
| Provider disabled or unavailable | 503 |
| Postgres commit fails | rollback; read model unchanged; request fails |
| Worker transient error | bounded retry/backoff with attempt fence |
| Worker permanent/unknown handler | dead-letter; requires operational visibility |
| Provider accepts mail | not equivalent to mailbox delivery |
| Stripe webhook invalid signature | reject; never grant entitlement |
| Stripe duplicate event | idempotent replay/no duplicate grant |
| API second writer | startup refused by advisory lock |
| Ephemeral route state | lost on process restart; hide or label preview until durable |

### 13. Testing and quality evidence

The repository has Vitest unit/integration/security suites, PostgreSQL-specific tests, Playwright end-to-end suites, migration integrity checks, and GitHub Actions workflows. Tests listed in the repository are not automatically a passing test run on the current commit. The dated 2026-10-21 audit records a historical test result (1,172 passing / 115 files) and blocked build/typecheck/install checks under protected-file restrictions; that historical result must not be presented as current.

Required release evidence:
- Current-commit unit, integration, security and relevant Playwright outcomes.
- Clean Postgres migration and populated target-database migration/rollback rehearsal.
- RLS, grants, tenant isolation and multi-user concurrency against the actual hosted project.
- Browser verification for user-visible changes.
- Mailbox delivery and signed Stripe test/live staging evidence.
- Queue age, worker heartbeat, API health, error rate and provider failure alerts.
- Single-writer enforcement or SQL-read-model migration before horizontal API scale-out.
- Backup/restore, cold boot, rollback and disaster recovery rehearsal.
- WCAG 2.2 AA, responsive and performance evidence for the approved release scope.
- Legal/privacy policy approval and functioning privacy/security contact channels.

### 14. Deployment and configuration model

Current runtime settings include `NODE_ENV`, `APP_URL`, `API_URL`, `PORT`, `HOST`, `DATABASE_URL`, `STORAGE`, `TOKEN_SECRET`, `CORS_ALLOWED_ORIGINS`, `TRUST_PROXY`, rate limits, `EMAIL_PROVIDER`, Brevo sender/API key, `BILLING_MODE`, Stripe secret/webhook/price IDs, AI enablement/quota/timeout settings and BYO-key encryption key. The repo's environment schema still contains legacy Supabase anon/service-role key names; the current database adapter uses Postgres rather than Supabase Auth. Validate the actual deploy environment and never paste real secrets into this document.

Deployment assets include Coolify and Oracle compose/Docker/Caddy/backup/restore scripts. Their presence does not prove a live deployment. Production needs one API writer, worker process, HTTPS reverse proxy, private secrets, durable PostgreSQL, verified backups and monitored recovery.

### 15. Unresolved decisions and release blockers

| Priority | Item | Required decision / evidence |
| --- | --- | --- |
| P0 | #44 Email | Approve provider, sender domain, credentials, quota/cost; real mailbox E2E, retry/idempotency, alerting |
| P0 | #45 Privacy/legal | Counsel-approved terms/privacy/retention, contact inboxes, erasure grace/scheduler/appeal/backup boundaries |
| P0 | #46 Hosted DB / ADR-015 | Ratify Fastify/Postgres and ADR-015; resolve auth.users vs public.users FK/RLS mismatch; populated DB migration and rollback |
| P0 | #47 Operations | Enforce single API writer; worker heartbeat/queue-age alerting; HTTPS/proxy; backup restore and rollback evidence |
| P1 | #48 Durability | Scope launch routes; move selected saved searches/application drafts/networking/resume/export records to durable stores; hide preview-only promises |
| P1 | #49 Interviews / trust / sessions | Approve trust-score/badge migration; choose safe sandbox or disable scoring; decide HttpOnly cookie + CSRF vs bearer token |
| P1 | #50 Billing | Decide free-only vs Stripe paid launch; approve entitlements, refund/cancel/dispute semantics, legal policy and live staging |
| P1 | Authorization | Role-specific organization permissions; public data visibility; block/rate limits; trust flags server-derived |
| P1 | AI | Consent enforcement on every route; consistent firewall/quota; provider/cost/entitlement policy; no AI-generated verified evidence |
| P1 | Learning integrity | Durable enrollment/progress/assessment/certificate/revocation linkage and final-assessment gating |
| P2 | Scale | Remove in-memory read model or adopt a consistent read model before multi-replica API |
| P2 | Search/realtime/media | PostgreSQL search first; realtime/media/queue integrations only after measured need and approved contracts |

### 16. Validation report and limits

- **Repository discovery:** performed against public GitHub `main`, current root and recursive tree, key instructions, architecture/SSOT, registries, route inventory, database reference, system-model condition/authorization/conflict documents, API/server/storage/worker/email/billing source and tests inventory.
- **Feature identity coverage:** 173/173 registry entries included in the diagram.
- **Business-rule identity coverage:** 248/248 registry entries included in the diagram.
- **API endpoint coverage:** 277/277 unique literal API contract index entries included.
- **Database entity coverage:** 112/112 named database-reference entity references included. Some names are conceptual references and must be reconciled against CREATE TABLE SQL before a physical-schema assertion.
- **Condition matrix coverage:** 62/62 parsed conditions included with explicit TRUE/FALSE branches.
- **Browser routes:** current mounted routes included; planned routes labelled separately.
- **Mermaid syntax:** source generated with consistent identifiers, quoted labels, subgraphs and explicit branches. No Mermaid renderer/parser was available through the repository connector in this execution; therefore syntax is **source-reviewed, not renderer-validated**. Validate with Mermaid CLI/editor before treating rendering as accepted.
- **Source semantic coverage:** not every handler in the large `server.ts` was independently re-read line by line in this pass; use route authorization and current tests as evidence candidates. All untraced endpoints remain unverified.
- **Runtime/production:** no live app, hosted Supabase migration, provider mailbox, Stripe staging account, backup restore or production environment was exercised in this task.
- **No code, schema, build configuration, deployment file, secret or existing document was modified.** This branch adds only this documentation artifact.

### 17. Recommended implementation sequence

1. Owner decisions: P0 #44–#47 plus P1 #49–#50; do not guess provider, privacy, database, interview or monetization policy.
2. Freeze the approved GA scope to the trusted career loop; explicitly mark preview-only modules and hide unsupported promises.
3. Resolve hosted database migration/auth/RLS compatibility; ratify ADR-015; prove migration on clean and populated copies.
4. Close authz/tenant/privacy/security defects and test adversarial cross-user access.
5. Complete durable storage for launch-scope features; preserve transactional writes, idempotency and concurrency fences.
6. Prove worker/email delivery, lease safety, heartbeat and alerting.
7. Choose and implement safe assessment execution or keep real scoring disabled.
8. Decide free-only or Stripe; verify subscription/refund/cancel/dispute → entitlement lifecycle.
9. Run current-commit quality gates, browser tests, accessibility/performance, backup/restore and rollback rehearsals.
10. Sign release readiness only for the explicitly accepted scope with dated evidence.

---
*End of authoritative master system model.*

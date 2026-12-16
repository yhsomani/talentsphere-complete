# Documentation-first audit, 2026-11-30

> **Status.** Dated report. Measured against `main` at `466ba74` (merge of PR #154). It records what was checked, what was found and what this pass changed. Open gaps and the roadmap live in [`governance/GAP_REGISTER.md`](../governance/GAP_REGISTER.md), which is the living document; this report is the evidence behind it. Only documentation changed in this pass: no application code, schema, configuration, build file or test was edited.

Accuracy labels used here: **VERIFIED** (read in code and, where stated, exercised by a passing test at `466ba74`), **PARTIALLY VERIFIED** (part of the claim checked), **PLANNED** or **PROPOSED** (intent, not built), **ASSUMPTION**, **UNVERIFIED** (not checked in this pass), **DEPRECATED**, **BLOCKED** (needs the owner or an outside step).

## Contents

1. [Method and evidence](#1-method-and-evidence)
2. [Project understanding](#2-project-understanding)
3. [Implementation reconciliation](#3-implementation-reconciliation)
4. [Document inventory and disposition](#4-document-inventory-and-disposition)
5. [Workstream findings](#5-workstream-findings)
6. [Quality report](#6-quality-report)
7. [Change report](#7-change-report)
8. [Independent review](#8-independent-review)
9. [Phase-2 handoff](#9-phase-2-handoff)
10. [Appendix: full inventory](#10-appendix-full-inventory)

## 1. Method and evidence

**Scope.** Every tracked Markdown file (186), the Cursor rule file and the 16 generated non-Markdown files in `docs/mindmap/`: 203 documents. The code was read, not changed: `apps/api` (server.ts and the 33 `*-routes.ts` modules, stores, durability and parked lists), `apps/web` (routes, pages, `api.ts`), `apps/worker`, `packages/domain`, `packages/contracts`, `packages/config`, the 66 migrations, the test suites, `.github/workflows/ci.yml` and `deploy/`.

**Workstreams.** Six read-only passes, each writing findings with `file:line` evidence: API and contracts, database, web and UX, security and operations, tests, and documentation inventory. Their findings were checked by hand before they reached any document; claims that did not hold were dropped.

**Skills.** The brief named the ECC, EGM and Gravitas skill kits. They are packaged in the project but were **not loaded** in this session, so none of them ran as a skill. Their methods were applied by hand from the packaged files: ECC's documentation and architecture review checklists for the canonical docs, Gravitas' evidence-first status labels for the reconciliation, and EGM's "goldfish" review, in which reviewers with no prior context read the gap register cold (§8). Nothing was installed.

**Test evidence.** Run fresh in a throwaway copy of the tracked files, with dependencies installed there and never in the repository:

| Check | Command | Result at `466ba74` |
| --- | --- | --- |
| Build | `pnpm build` | PASS |
| Typecheck | `pnpm typecheck` (`tsc -b && tsc -p tests`) | PASS |
| Lint | `pnpm lint` (Prettier check) | PASS |
| Unit, integration, security | `vitest run` | 1,675 / 1,675 passed |
| PostgreSQL persistence | `vitest run --config vitest.pg.config.ts` on local PostgreSQL 16 | 85 / 85 passed |
| Migration history guard | `node --test scripts/tests/migration-integrity.test.mjs` | 5 / 5 passed |
| Browser and API end to end | `playwright test` (Chromium) | 273 / 273 passed |

These prove the code at that commit builds and its tests pass. They do not prove a deployment, live email or live Stripe behaviour (both ran against test doubles), contrast or screen-reader accessibility, or behaviour under load. Per-file results are in [`mindmap/quality/EXECUTION_RESULTS.json`](../mindmap/quality/EXECUTION_RESULTS.json).

**Limits.** The clone is shallow (about 105 commits), so older commit hashes cited in documents (`9b3032f`, `eb166ea`) could not be resolved locally. Very large archive and blueprint files were sampled (status banner and section table), not read line by line. SSOT.md (690 KB) was read by section.

## 2. Project understanding

**What it is.** TalentSphere is a PWA-first career platform. Candidates build a career record (profile, skills, work history, evidence) that others can check; recruiters and hiring managers post jobs and review applications against that evidence; institutions and instructors run courses and confirm completions. The product thesis is "prove it": a skill or job claim carries how it was verified (self-declared, peer-reviewed, referee-confirmed, assessed), and the hiring side sees that grade. **VERIFIED** in code: evidence and skill-signal grades (`packages/domain/src/skill-signals.ts`), referee-confirmed work history, explained job match (`/jobs/:id/match`).

**Who it serves first.** The wedge decided under owner authority (TPD-02) is early-career technical talent and the teams that hire them. **ASSUMPTION** until user research (`OD-PRD-25`) validates it.

**How it is built.** **VERIFIED.** React 19 and Vite web app; a Fastify 5 modular monolith (`server.ts` plus 33 route modules split out under ADR-022); Zod contracts; pure business rules in `packages/domain`; PostgreSQL with 66 migrations and 118 tables; a worker that claims `background_jobs` with `FOR UPDATE SKIP LOCKED`; self-issued HMAC sessions in an httpOnly cookie with a CSRF header (ADR-019); optional Brevo email, Stripe billing (off by default), S3-compatible file storage with ClamAV scanning (ADR-020). The context and deployment diagrams are in [`ARCHITECTURE.md` §3 and §23](../ARCHITECTURE.md); the core ER diagram is in [`engineering/DATABASE.md`](../engineering/DATABASE.md#core-schema-er-diagram-as-built-at-466ba74); the candidate and recruiter journeys as wired are in [`experience/APP_FLOW.md`](../experience/APP_FLOW.md).

**How much of it is real.** Of 298 unique routes, 144 are durable in PostgreSQL, 4 are stateless, 106 still keep process memory (labelled `ephemeral`) and 44 are parked behind off-by-default flags (TPD-04). 217 endpoints have no caller in the web app. The durable core loop (register, profile, evidence, work history, jobs, apply, review, decide) works end to end in tests. Large parts of the intended product (SSOT, blueprint) are not built: OAuth, account email verification, code execution for challenges, offers and hiring flow in the browser, institution tenancy, and most AI features. **VERIFIED** counts from `apps/api/src/durability.ts`, `parked.ts` and the generated map.

**Where the documentation stood.** Hand-written canonical docs were mostly right about intent and partly wrong about the build, because about 50 PRs (#104 to #154) changed code after the last full documentation pass. The generated mind map described `9b3032f` and its route scanner could not see the split route modules. Agents were told to judge status from a 2026-10-21 report.

## 3. Implementation reconciliation

Features whose status changed since the 2026-10-21 report, re-checked in code at `466ba74`. Every other feature keeps the status recorded in [`reports/FEATURE_STATUS_2026-10-21.md`](FEATURE_STATUS_2026-10-21.md) and is **UNVERIFIED** by this pass. The generated per-ID comparison is [`mindmap/quality/DOC_CODE_RECONCILIATION.md`](../mindmap/quality/DOC_CODE_RECONCILIATION.md).

| Feature | 2026-10-21 status | Status at `466ba74` | Evidence |
| --- | --- | --- | --- |
| F-01 Authentication and session | Partial | **PARTIALLY VERIFIED.** Cookie session with CSRF header, forgot and reset password by email, rate-limited sign-up, password change and reset. Absent: OAuth, account email verification, refresh tokens, age gate. The login response still returns the token in its body. | ADR-019; migration 00058; `ForgotPasswordPage.tsx`, `ResetPasswordPage.tsx`; `apps/api/src/session-cookie.ts`; `server.ts:1052` |
| F-04 Job marketplace | Partial | **PARTIALLY VERIFIED.** Experience-level filter and explained match added. | migration 00061; `JobDetailPage.tsx` calls `/jobs/:id/match` |
| F-07 Learning management | Partial | **VERIFIED** durable: courses, progress and certificates in PostgreSQL. Certificates are completion records, not skill verification (ADR-023). | `lms-store.ts`, migration 00062 |
| F-08 Challenges arena | Broken | **PARTIALLY VERIFIED.** Durable; a submission is stored as `submitted` with score 0 and unverified evidence. No code is executed (ADR-021 open). | `challenge-store.ts`, migration 00063, `packages/domain/src/assessment.ts` |
| F-09 Professional networking | Partial | **VERIFIED** durable connections. | `connection-store.ts`, migration 00057; `NetworkPage.tsx` |
| F-12 Profile management | Partial | **PARTIALLY VERIFIED.** Private upload API with type sniffing, size limits, scanning and signed reads. No web screen uploads files. | `file-routes.ts`, migration 00059, ADR-020 |
| F-16 Billing and subscriptions | Partial | **PARTIALLY VERIFIED.** Stripe Checkout, Customer Portal and signed webhook, active only with `BILLING_MODE=stripe`; default is disabled. Launch is free-only (ADR-027). Live Stripe not exercised. | `billing-stripe.ts`, `stripe-gateway.ts` |
| F-24 Trust, safety and moderation | Partial, no UI | **PARTIALLY VERIFIED.** Reports and appeals durable; still no moderation screen (the dashboard only shows a restriction notice). | `moderation-store.ts`, migration 00064; `DashboardPage.tsx:430` |
| F-26 Portfolio showcase | Partial (memory only) | **VERIFIED** durable. | `portfolio-store.ts` (TS-03); `PortfolioPage.tsx` |
| F-32 Saved searches and job alerts | Partial | **PARTIALLY VERIFIED.** Durable API; no web screen calls it. | `job-alert-store.ts` (PR #92) |
| F-36 Application draft autosave | Partial, no UI | **PARTIALLY VERIFIED.** Durable API; no web screen calls it. | migration 00056 |
| F-52 Certificate verification | Partial | **VERIFIED.** Public `/verify/:hash` page reads durable course certificates. | `VerifyPage.tsx`, `lms-store.ts` |
| F-64 LinkedIn migration engine | Not implemented | **PARTIALLY VERIFIED.** Import v1 parses JSON Resume and CSV text into unverified claims the user confirms. No LinkedIn export or OAuth import. | ADR-033, migration 00065, `ImportPage.tsx` |
| Career goal (TS-13, no F- ID) | n/a | **VERIFIED.** Target role with skills ranked from live postings and a next step per skill. | ADR-034, migration 00066, `GoalPage.tsx` |
| Skill signal ledger (TS-07, no F- ID) | n/a | **VERIFIED.** One ledger of graded skill signals shared by modules (TPD-09). | migration 00060, `packages/domain/src/skill-signals.ts` |
| Organization roles (TS-04) | n/a | **VERIFIED.** Owner, admin and recruiter roles decide organization actions. | ADR-032, `apps/api/src/org-roles.ts` |
| Resumes (T-007) | "Built" in ADR-026 | **PLANNED.** Routes exist but keep four in-memory Maps; no store or migration. | `resume-routes.ts`; tracker T-007 |
| Service worker (T-009) | In progress | **PLANNED.** No service worker file and nothing registers one. | `apps/web/public/`, `apps/web/src/pwa.ts` |

## 4. Document inventory and disposition

**Totals (203 documents).** By authority: 23 canonical, 70 supporting, 52 generated, 44 historical, 13 dated snapshots, 1 unverified (`COMPANY.md`). Proposed actions at audit time: keep 127, regenerate 45, update 21, archive 5, merge 1, remove-candidate 2. The full per-file table, with each file's purpose, accuracy evidence and action, is the [appendix](#10-appendix-full-inventory).

**No document was deleted.** The owner's rule is to understand what the product needs before cutting, and to ask first. The two remove-candidates are left for the owner:

| File | Why it is a candidate | What the owner decides |
| --- | --- | --- |
| `COMPANY.md` | 6-line `agentcompanies/v1` stub; nothing in the repository reads or links it | Which tool reads it. Now listed in the INDEX layout table so it is no longer an orphan. |
| `docs/history/AGENT_TEAMWORK_2026-10_DATA.md` | Scripts and JSON output of the October agent audit; restorable from commit `2ca2ba8` | Keep as history, or delete and rely on git. |

**Dispositions applied in this pass.**

| Action | Files |
| --- | --- |
| Regenerated | All 51 files under `docs/mindmap/` (route scanner fixed; stable IDs kept) |
| Updated against code | `ARCHITECTURE.md`, `engineering/API_CONTRACTS.md`, `engineering/DATABASE.md`, `engineering/DECISIONS.md`, `engineering/HOSTED_SUPABASE.md`, `quality/SECURITY.md`, `quality/OPERATIONS.md`, `quality/TESTING.md`, `experience/APP_FLOW.md`, `experience/UI_UX_DESIGN_SYSTEM.md`, `governance/IMPLEMENTATION_TRACKER.md`, `registries/FEATURE_REGISTRY.md`, `INDEX.md`, `CLAUDE.md`, `AGENTS.md` |
| Labelled as dated, not rewritten | `system-model/01-inventory-and-coverage.md`, `system-model/06-route-authorization.md` (full re-audit is roadmap R-80) |
| Links repaired | `archive/REMOVED_FILES.md` (60 links into the regenerated module pages) |
| Created | `governance/GAP_REGISTER.md`, this report |
| Deferred to the owner (intent documents or protected paths) | `SSOT.md` and `engineering/TARGET_ARCHITECTURE.md` (contradict ratified ADRs; amending intent needs the owner), `deploy/oracle/*.md` (protected), `.claude/commands/reticle.md` (C-12), `README.md` "What exists" (GAP-110 family), the five archive moves and the conflict-register merge (moving files breaks links that tests and the generator read; worth one owner-approved pass) |

**Duplicated sources of truth.** Feature status had three owners and five vocabularies; decisions had five numbering schemes with one collision (C-13); the ADR-022 progress list was kept in four files. This pass names one read order for status (INDEX "Is feature X built?"), records the ADR collision and the TPD decisions in the [ADR review](../engineering/DECISIONS.md#adr-review-2026-11-30), and leaves the rest as gaps GAP-110 to GAP-113 with roadmap items.

## 5. Workstream findings

Each finding that survived checking is a gap in [`governance/GAP_REGISTER.md`](../governance/GAP_REGISTER.md) with evidence, severity and acceptance criteria. Summary by workstream:

| Workstream | Main findings | Gaps |
| --- | --- | --- |
| Security and operations | Login and three other routes still return the session token in the response body; the web page has no CSP (only API JSON gets one); the API and worker connect as the database superuser in the Oracle compose file; password reset answers 202 when email is unconfigured; the input-security module is unused; Caddy routes only `/api/*`, so `/ready` is not reachable; backups are manual; CI has no dependency or image scan | GAP-001 to GAP-014, GAP-100 to GAP-104 |
| Database | `profiles.user_id` and `org_memberships.user_id` have no foreign key; columns named `user_id` sometimes hold profile ids; 58 tables have no production reader or writer; the hosted adapter stops at 00055; the hosted-migration guard scans only `NNNNN_x.sql` names | GAP-020 to GAP-030 |
| Architecture | 106 routes keep state in process Maps and 44 are parked; background jobs are enqueued after commit and failures are swallowed; some business rules are restated in route handlers; role vocabulary drift; the API does not use `packages/observability` | GAP-040 to GAP-046 |
| Product | The candidate cannot accept or decline an offer; no recruiter sourcing or interview UI; no onboarding; drafts have an API but no screen; uploads cannot work in any deployed variant; institution admins and hiring managers have no UI of their own | GAP-050 to GAP-055 |
| Web and UX | The web app ignores the durability header; several screens are reachable only from the command palette; no service worker; inconsistent error and empty states; design-token drift | GAP-060 to GAP-067 |
| API | No server timeouts; 13 declared settings never read; `TRUST_PROXY` and rate-limit settings not checked at boot. The index matched all 298 routes after fixes | GAP-070 to GAP-072, GAP-113 |
| Tests | No journey reaches its end state in a browser; 16 of 28 registry journeys have no spec; authorization predicates have no unit test; accessibility audits 9 of 33 routes; the suite needs a prior build | GAP-080 to GAP-085 |
| Performance | Boot hydration reads 23 whole tables into memory; rate-limit counters are per process; no metrics endpoint | GAP-090, GAP-091 |
| Documentation | Status read from a dated report; stale system-model snapshots; dead scaffolding; sparse feature IDs | GAP-110 to GAP-113 (open), GAP-200 to GAP-208 (closed here) |

## 6. Quality report

| Check | Method | Result |
| --- | --- | --- |
| Relative links and anchors | Script over every tracked `*.md`, skipping code | 0 broken; see below |
| Mermaid syntax | Mermaid 11.4.1 parser in a scratch directory outside the repository, on every diagram under `docs/` | All new and edited diagrams pass; see below |
| API index vs routes | Script comparing `API_CONTRACTS.md` index rows to `server.ts` and `*-routes.ts` registrations | 298 rows = 298 unique routes; 0 missing, 0 extra |
| Database doc vs migrations | Counted `CREATE TABLE` across migrations | 66 migrations, 118 distinct tables (119 statements; `feature_flags` twice), as DATABASE.md now says |
| Commands | Every command in README, CLAUDE.md and TESTING.md looked up in `package.json` and `ci.yml` | All exist |
| Generated map self-checks | `docs/mindmap/VALIDATION_REPORT.md` | All checks pass; 301 of 301 routes, 33 of 33 screens, 118 of 118 tables; ID ledger keeps every earlier ID |
| Secrets | Searched edited files for values of the settings named | Only setting names appear; no values |

Final validation run on this branch, after every edit:

- **Links:** 4,949 relative links checked, 0 broken file targets. 9 anchors do not resolve, all in `archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART4.md`: GitHub line anchors (`#L5-L10` style) that work on GitHub's source view but not in rendered Markdown. Archive text, left as written.
- **Mermaid:** 1,148 diagrams parsed under `docs/`, 1,143 pass. The 5 failures are all in archive or history files this pass did not touch (4 blueprint diagrams with `;` or `(` in labels, and one 500-edge graph in `history/PROJECT_HISTORY.md` over Mermaid's default edge limit). Every new or edited diagram and the whole regenerated map parse.
- **Paths changed:** only files under `docs/`, plus `CLAUDE.md` and `AGENTS.md`. No application code, schema, configuration, build file or test file changed.

## 7. Change report

| File | Change |
| --- | --- |
| `docs/governance/GAP_REGISTER.md` | New: open gaps in 10 areas, roadmap R-01 to R-83 with owner marks, closed documentation gaps, phase-2 handoff with a dependency diagram |
| `docs/reports/DOCS_AUDIT_2026-11-30.md` | New: this report |
| `docs/ARCHITECTURE.md` | System-context and deployment diagrams; org-role, observability, CSP, logging and `/ready` corrections; pointer to the gap register |
| `docs/engineering/API_CONTRACTS.md` | Route ownership across route modules; 7 import rows; 429 rows; `PUT /goals/mine` schema; 23 malformed rows fixed; index re-checked 298 = 298 |
| `docs/engineering/DATABASE.md` | Counts 66 / 118; core ER diagram; identity keys; objects created outside migrations; unused-table list |
| `docs/engineering/DECISIONS.md` | Status line through ADR-034; ADR review section; PR #154 in the ADR-022 progress list |
| `docs/engineering/HOSTED_SUPABASE.md` | Note that the hosted record stops at 00055 of 66 |
| `docs/quality/SECURITY.md` | Controls as built; accepted pilot risks; corrected CSP, reset and billing-RLS wording |
| `docs/quality/OPERATIONS.md` | Boot enforcement; file storage and scanning settings; settings declared but unread; `/ready` |
| `docs/quality/TESTING.md` | Measured run at `466ba74`; static counts; build prerequisite; CI steps; target-suite status note |
| `docs/experience/APP_FLOW.md` | Four routes added; durability labels; candidate and recruiter journeys as wired |
| `docs/experience/UI_UX_DESIGN_SYSTEM.md` | Built-versus-target note |
| `docs/governance/IMPLEMENTATION_TRACKER.md` | Header and baseline at `466ba74`; T-007 and T-009 to PLANNED; T-010 relabelled; T-031 PR #154; rows T-034 to T-036 |
| `docs/registries/FEATURE_REGISTRY.md` | Status read order |
| `docs/system-model/01-…`, `06-…` | Dated-snapshot banners |
| `docs/INDEX.md` | Gap register, audit report, status read order, ADR range, route counts, TPD and mind map validation links, `COMPANY.md` row |
| `docs/archive/REMOVED_FILES.md` | Links into regenerated module pages |
| `docs/mindmap/**` | Regenerated at `466ba74` with fresh test results; `extract.py`, `enrich.py`, `generate.py` and `catalog.py` updated for the route modules |
| `CLAUDE.md`, `AGENTS.md` | Status read order; check the gap register and tracker before work |

## 8. Independent review

EGM's "goldfish" method, applied by hand: two fresh reviewers with no conversation history read [`governance/GAP_REGISTER.md`](../governance/GAP_REGISTER.md) cold, read-only, each with one packaged EGM persona.

- **Skeptical architect (zoom out).** Spot-checked 14 gap claims in code: 13 held. One was false: GAP-013 said no accepted-risk record existed, but this pass had already added one to SECURITY.md. It also found that R-09 blocked an engineering fix behind a legal question, although ADR-024 already decides the erasure clocks and `packages/domain/src/settings.ts` encodes them. It flagged the roadmap as a second backlog next to the tracker, an over-built outbox item (R-21), an R-71 that restated ADR-025, a third UUID definition in R-08, and line-number citations that drift while `server.ts` is split.
- **Implementation readiness (tech lead).** Found items that left design choices to the implementer: R-04 contradicted itself (202 or 503), R-02 hid an ADR amendment, and R-05 bundled two concerns and could not reuse `admin_audit_logs` (its `actor_id` is `NOT NULL`). Also: R-08's status code was open, R-16 had no allowlist, R-12 offered two outcomes, and R-40 missed that CORS does not expose the durability header. Six items needed the owner but were unmarked, and four dependencies disagreed with the diagram.

**Applied:**

- GAP-012 and GAP-013 corrected.
- R-09 split into R-09 (enforce ADR-024 now) and R-09b (retention, owner).
- R-02a added (token decision), and R-05 split into R-05a and R-05b.
- One choice made and written down for each open design choice: silent 202, 404 for bad ids, an annotation allowlist, a self-contained migration, CORS `exposedHeaders`, starting rate-limit and timeout values, and a report-only CSP first.
- R-21 narrowed, R-06 and R-70 simplified, R-71 tied to ADR-025 and T-004.
- Owner marks added, and dependencies and the diagram aligned.
- Tracker rows named as the owners of status where an item restates them.
- A note on searching by route name when line numbers drift.

**Not applied:** moving the product items (R-30 to R-34) out of the register. They stay because they close listed gaps; a note now says their order belongs to the transformation plan.

## 9. Phase-2 handoff

The order of work, dependencies, migration considerations and risks are in [`governance/GAP_REGISTER.md` §5](../governance/GAP_REGISTER.md#5-phase-2-handoff). Items marked **Owner** there need Yash: production or staging deploys, provider accounts, legal text, payment changes, destructive migrations and the open conflicts C-12 and C-13. Tracker rows T-035 (no-owner roadmap items) and T-036 (owner items) carry them.

## 10. Appendix: full inventory

One row per document at `466ba74`, as the inventory workstream recorded it before this pass changed anything. "Action" is the recommendation at that time; §4 says which were applied.

| DOC | Path | Title | Cat | Purpose | Authority | Accuracy (evidence) | Completeness | Action | Target |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DOC-001 | `README.md` | TalentSphere | ops | Repo front page: what exists, local setup, checks | canonical | partially accurate: commands match package.json (dev/build/test/test:pg/test:e2e/lint/typecheck/db:migrate), Node 24 = ci.yml, ports 5173/4000 = vite.config; but "portfolios, learning, assessments retain process-local state" is stale (TS-03 made portfolio/courses/challenges/moderation durable, 00062-00064) | omits test:unit/integration/security/a11y/performance, validate, db:seed | update | root |
| DOC-002 | `AGENTS.md` | TalentSphere — AGENTS.md v6.0 | agent-instructions | Agent rules: build-file protection, workflow, escalation; Reticle managed block | canonical | accurate (protected-file list matches repo); "read docs/SSOT.md" first is a 690 KB file; Reticle block duplicated with CLAUDE.md | complete | keep (trim Reticle dup if vendor allows) | root |
| DOC-003 | `CLAUDE.md` | TalentSphere | agent-instructions | Claude Code project instructions + Reticle block | canonical | partially accurate: 33 route-module names verified present in apps/api/src; 66 migrations correct; but tells agents to check dated FEATURE_STATUS_2026-10-21 for status (INDEX calls it historical); Brevo described as work-history only (also password reset) | complete | update | root |
| DOC-004 | `GEMINI.md` | Repository instructions | agent-instructions | Pointer to AGENTS.md | canonical | accurate | complete | keep | root |
| DOC-005 | `.github/copilot-instructions.md` | Repository instructions | agent-instructions | Pointer to AGENTS.md for Copilot | canonical | accurate | complete | keep | .github (protected) |
| DOC-006 | `.cursor/rules/repository.mdc` | (frontmatter only) | agent-instructions | Cursor rule pointing to AGENTS.md | canonical | accurate | complete | keep | .cursor/rules |
| DOC-007 | `COMPANY.md` | (frontmatter only: name Development) | governance | 6-line `agentcompanies/v1` frontmatter stub ("Development"), uploaded twice by owner 2026-11-28 | unverified | unverified: no consumer in repo, no inbound links, not in INDEX layout table | stub | remove-candidate (ask owner what tool reads it; else list in INDEX layout) | root |
| DOC-008 | `RETICLE.md` | Reticle: the full rules | agent-instructions | Vendor (Reticle) full rules reference | supporting | accurate for vendor; mentions `.cursor/rules/reticle.mdc` and `.vscode/mcp.json` which do not exist here (generic text) | complete | keep | root |
| DOC-009 | `.claude/commands/reticle.md` | (no H1) | agent-instructions | /reticle command: connect, drive one flow, report | supporting | contradictory: step 0 says run `npx @reticlehq/server@latest init` "do not ask first"; init edits vite config/package.json, which AGENTS.md forbids without explicit authorization (GOVERNANCE C-12 open) | complete | update (add AGENTS guard) or owner decision | .claude/commands |
| DOC-010 | `.claude/skills/autofix/SKILL.md` | - | agent-instructions | CodeRabbit vendor skill | supporting | unverified vendor text; identical twin by design | - | keep | same |
| DOC-011 | `.claude/skills/autofix/github.md` | - | agent-instructions | CodeRabbit vendor skill | supporting | unverified vendor text; identical twin by design | - | keep | same |
| DOC-012 | `.claude/skills/code-review/SKILL.md` | - | agent-instructions | CodeRabbit vendor skill | supporting | unverified vendor text; identical twin by design | - | keep | same |
| DOC-013 | `.claude/skills/code-review/references/auth-recovery.md` | - | agent-instructions | CodeRabbit vendor skill | supporting | unverified vendor text; identical twin by design | - | keep | same |
| DOC-014 | `.claude/skills/code-review/references/cli-workflows.md` | - | agent-instructions | CodeRabbit vendor skill | supporting | unverified vendor text; identical twin by design | - | keep | same |
| DOC-015 | `.agents/skills/autofix/SKILL.md` | - | agent-instructions | CodeRabbit vendor skill | supporting | unverified vendor text; identical twin by design | - | keep | same |
| DOC-016 | `.agents/skills/autofix/github.md` | - | agent-instructions | CodeRabbit vendor skill | supporting | unverified vendor text; identical twin by design | - | keep | same |
| DOC-017 | `.agents/skills/code-review/SKILL.md` | - | agent-instructions | CodeRabbit vendor skill | supporting | unverified vendor text; identical twin by design | - | keep | same |
| DOC-018 | `.agents/skills/code-review/references/auth-recovery.md` | - | agent-instructions | CodeRabbit vendor skill | supporting | unverified vendor text; identical twin by design | - | keep | same |
| DOC-019 | `.agents/skills/code-review/references/cli-workflows.md` | - | agent-instructions | CodeRabbit vendor skill | supporting | unverified vendor text; identical twin by design | - | keep | same |
| DOC-020 | `deploy/oracle/README.md` | Oracle Always Free staging — NOT evidence of a production release | ops | Oracle Always Free staging runbook | supporting | unverified: states it was never executed on an Oracle VM; consistent with ADR-025 | complete for staging | keep | deploy/oracle (protected) |
| DOC-021 | `deploy/oracle/RECOVERY.md` | PostgreSQL backup and restore checks | ops | Backup/restore script checks | supporting | unverified: scripts not yet executed | thin | keep | deploy/oracle (protected) |
| DOC-022 | `deploy/oracle/NEW_SUPABASE_PROJECT.md` | TalentSphere — new Mumbai Supabase project | ops | Run Oracle stack against hosted Supabase project | supporting | partially accurate: calls the hosted project `talentsphere-production` "authoritative" while ADR-025/README say staging only; HOSTED_SUPABASE records only 00001-00055 applied (66 exist) | partial | update (owner; protected path) | deploy/oracle |
| DOC-023 | `docs/INDEX.md` | TalentSphere — Documentation Index | registry | Single entry point, canonical-set map, authority order, layout | canonical | partially accurate: says DECISIONS holds ADR-015..031 (has 034); API "279 unique (282 registrations)" vs API_CONTRACTS 298/301; "current" coverage = 2026-10-23 snapshot; 0 broken links | 2 mindmap docs unreachable; HOSTED_SUPABASE/FREE_FOR_DEV only indirectly; COMPANY.md missing from layout | update | docs/ |
| DOC-024 | `docs/ARCHITECTURE.md` | TalentSphere — architecture as implemented | architecture | Architecture as built: boundaries, invariants, decision register | canonical | accurate: re-checked 2026-11-30 at d7e2610 (route modules, cookie session, password reset, files, import, goals confirmed in code); decision register reuses ADR-001..011 with meanings different from SSOT ADR-001..013; lists ADR-016 (Proposed) among approved | complete | keep; fix ADR namespace | docs/ |
| DOC-025 | `docs/SSOT.md` | TalentSphere — SSOT.md v6.3 | product | Canonical product/system intent v6.3 (Parts I-VIII, App. A-E) | canonical | contradictory vs ratified decisions: SSOT ADR-001 Supabase Auth (vs ADR-017/019 self-issued cookie sessions), Amendment A.3 Supabase Queues (vs TPD-06), TanStack Query; 46 code-span refs to pre-consolidation `NN_FOLDER/FILE.md` paths. Sampled: banner, ToC, system map, §12.12 ADR table, §13.4-13.5, §14.6, App. E V61-13 | complete (intent) | update via owner amendment recording ADR-017..034; consider splitting | docs/ |
| DOC-026 | `docs/PRICING.md` | TalentSphere — Plans, pricing and entitlements | product | Plans, prices, entitlements, enforcement status | canonical | accurate: $19.99/$99/$299, yearly x10, AI 5/50/25/200 req and token limits, job limits 5/1000 match packages/domain/src/billing.ts; flags read only by billing-store; 6 STRIPE_PRICE_* in .env.example; read by tests | complete; does not cite ADR-027 free-only launch | keep (add ADR-027 link) | docs/ |
| DOC-027 | `docs/product/PRD.md` | TalentSphere — PRD.md v6.0 | product | Short product requirements, personas, GA loop, rules | supporting | unverified (intent only, makes no build claims); predates TPD-02 wedge and ADR-027 | thin (4 KB) | update after owner ratifies TPD-02/10 | docs/product |
| DOC-028 | `docs/product/TRANSFORMATION_PLAN.md` | TalentSphere — Product Transformation Plan | product | Proposed transformation plan: audit, wedge, modules, roadmap TS-01..14, TPD-01..10 | supporting | outdated in parts: says "Nothing in this plan is IMPLEMENTED" though TS-02..TS-13 shipped (PRs #101-#152); TPD rows say "Decided" while header says "Proposed"; TPDs not in DECISIONS.md | complete | update (status column per TS; move TPDs to ADR register) | docs/product |
| DOC-029 | `docs/engineering/API_CONTRACTS.md` | API contracts and endpoint reference | api | Endpoint index, schemas, errors, durability per route | canonical | partially accurate: index re-counted 2026-11-27 (301 registrations/298 pairs, 00058-00066 rows present); "Contract ownership: Routes: server.ts + billing-stripe.ts" stale since 33 `*-routes.ts` modules | complete | update ownership section | docs/engineering |
| DOC-030 | `docs/engineering/CODE_STYLE.md` | TalentSphere — CODE_STYLE.md v6.0 | governance | TypeScript/naming conventions | canonical | unverified (generic rules; not checked against lint config) | thin | keep | docs/engineering |
| DOC-031 | `docs/engineering/DATABASE.md` | Database and persistence | database | SQL stores, relationships, 66 migrations, hosted gate | canonical | accurate: lists career-goal, password-reset stores and migrations 00058-00066 | complete | keep | docs/engineering |
| DOC-032 | `docs/engineering/DECISIONS.md` | Architecture decision records | architecture | Full text of ADR-015..ADR-034 | canonical | partially accurate: status header says up to ADR-031; ADR-026 says resumes "built, T-007" (no resume store on main; tracker IN_PROGRESS); ADR-020 says import (TS-08) is the first files screen (ADR-033 import never uses files); ADR-022 "scheduled after P0" while 34 PRs merged and P0 rows still owner-blocked; ADR-016 still Proposed | complete | update | docs/engineering |
| DOC-033 | `docs/engineering/FREE_FOR_DEV_REVIEW.md` | Free for Developers: full category review | ops | Evidence for ADR-030/031: 56-category free-tier review | supporting | unverified (external list, 2026-11-27) | complete | keep | docs/engineering |
| DOC-034 | `docs/engineering/HOSTED_SUPABASE.md` | Hosted Supabase adapter | database | Manual hosted-Supabase apply order | supporting | outdated: steps end at 00054, applied status 00001-00055 (2026-10-23) while 66 migrations exist | partial | update; link from INDEX | docs/engineering |
| DOC-035 | `docs/engineering/TARGET_ARCHITECTURE.md` | TalentSphere — TARGET_ARCHITECTURE.md v6.0 | architecture | Intended architecture + former TRD | supporting | contradictory: TanStack Query, Supabase Queues, `apps/api/src/modules\|routes\|policies` layout vs CLAUDE.md (no TanStack), TPD-06 (keep PG queue), ADR-017, ADR-022 flat `*-routes.ts` | complete (intent) | update or supersede by ratified ADRs | docs/engineering |
| DOC-036 | `docs/experience/APP_FLOW.md` | TalentSphere — APP_FLOW.md v6.0 | ux | Current router table + intended navigation | canonical | partially accurate: table (checked 431c425a) omits mounted /forgot-password, /reset-password, /import, /goal from App.tsx | complete otherwise | update | docs/experience |
| DOC-037 | `docs/experience/JOURNEY_REGISTRY.md` | TalentSphere — JOURNEY_REGISTRY.md v6.0 | ux | Target journeys J-01..J-28 | canonical | accurate as intent; explicitly not a test inventory | complete | keep | docs/experience |
| DOC-038 | `docs/experience/UI_UX_DESIGN_SYSTEM.md` | TalentSphere — UI_UX_DESIGN_SYSTEM.md v6.0 | ux | Design target: tokens, states, a11y | supporting | outdated: "dark mode first-class", "Aura token family", radii 6/10/16 vs packages/ui/src/tokens.ts (no dark tokens; spruce/ink/paper palette) | thin | update to describe tokens.ts | docs/experience |
| DOC-039 | `docs/governance/GOVERNANCE.md` | TalentSphere — GOVERNANCE.md v6.0 | governance | Authority, change classes, status vocab, gap analysis, conflict register C-1..C-22, phased plan | canonical | partially accurate: section titled "Documentation conflicts (open, 2026-10-21)" but C-8, C-14, C-22 resolved; C-4/C-16 cite 51 migrations; authority list omits PRICING, DECISIONS, TRANSFORMATION_PLAN; says catalog owns feature status (FEATURE_REGISTRY says FEATURE_STATUS report) | complete | update; split conflict register to one home | docs/governance |
| DOC-040 | `docs/governance/IMPLEMENTATION_TRACKER.md` | Implementation Tracker | governance | Living work-item tracker T-001..T-033, baseline | canonical | partially accurate: header "last updated 2026-11-26 ... no code changed since 9b3032f" is false (PRs #104-#154 changed code); baseline counts stale (now 163 Vitest/29 pg/66 e2e spec files vs 146/18/61); T-010 uses non-vocab "IN PROGRESS"; T-031 latest move lacks PR #154; docs-work table stops at #99 | complete | update | docs/governance |
| DOC-041 | `docs/quality/OPERATIONS.md` | TalentSphere — OPERATIONS.md v6.0 | ops | Environments, SLOs, runbooks, current-build operation, maintenance tooling | canonical | partially accurate: §9 "source checked 2026-10-23"; "What survives a restart" omits portfolio/courses/challenges/moderation/files/imports/goals/skill signals | complete | update §9 | docs/quality |
| DOC-042 | `docs/quality/SECURITY.md` | TalentSphere — SECURITY.md v6.0 | security | Security architecture, session key, webhooks, privacy | canonical | outdated in parts: says challenge evaluator "can award simulated success" (assessment.ts now returns submitted/score 0, executed:false) and lesson completion yields authority-verified evidence (fixed by ADR-023); no cookie/CSRF (ADR-019), file scanning (ADR-020) or org-role policy (ADR-032); links 2026-10-21 report as "current findings" | partial | update | docs/quality |
| DOC-043 | `docs/quality/TESTING.md` | TalentSphere — TESTING.md v6.0 | testing | Test strategy and latest measured run | canonical | partially accurate: latest run at 9b3032f (2026-11-25) predates ~50 merged PRs and new test files | complete | update baseline | docs/quality |
| DOC-044 | `docs/registries/BUSINESS_RULE_REGISTRY.md` | TalentSphere — BUSINESS_RULE_REGISTRY.md v6.0 | registry | BR-001..BR-248 + workflow pointer section | canonical | accurate: BR-158/BR-178 carry k>=10 (ADR-028), BR-065 SSOT wording (ADR-029); text still cites old names GAP_ANALYSIS.md, WORKFLOWS_AND_BUSINESS_RULES.md | complete | keep | docs/registries |
| DOC-045 | `docs/registries/FEATURE_REGISTRY.md` | TalentSphere — FEATURE_REGISTRY.md v6.0 | registry | 173 feature IDs F-01..F-173 + contract template | canonical | accurate as inventory; status pointer to dated FEATURE_STATUS_2026-10-21 contradicts GOVERNANCE (catalog owns status) and INDEX (historical); link text shows `../../SSOT.md` | complete | update status pointer | docs/registries |
| DOC-046 | `docs/system-model/01-inventory-and-coverage.md` | Implementation inventory and documentation coverage | report-dated | 2026-10-23 inventory (893 paths, 197 md) and doc classification | dated-snapshot | outdated: snapshot at 431c425a; INDEX and README present it as "current coverage" | complete for its date | archive to reports/ or relabel in INDEX/README | docs/reports/ |
| DOC-047 | `docs/system-model/02-flows.md` | System model 02 — Flowcharts of verified current behaviour | architecture | Mermaid flows F1-F7 of verified behaviour (2026-10-23) | dated-snapshot | outdated: F1/F2 show "Bearer token" auth; session is an httpOnly cookie (ADR-019); path:line drift | partial | update F1/F2 or label dated | docs/system-model |
| DOC-048 | `docs/system-model/03-conflicts-conditions-audit.md` | System model: conflicts, conditions and audit | governance | Conflict register CF-n, condition matrix, audit (2026-10-23) | dated-snapshot | partially accurate: dated record; second conflict register parallel to GOVERNANCE C-n | complete | merge registers | docs/system-model |
| DOC-049 | `docs/system-model/06-route-authorization.md` | System model 06 — Route authorization and persistence (second coverage | security | Route authz/durability second pass, CF-31..45 | dated-snapshot | partially accurate: describes routes in server.ts; many now in `*-routes.ts`; read by a test | partial | update paths | docs/system-model |
| DOC-050 | `docs/reports/FEATURE_STATUS_2026-10-21.md` | Repository and feature audit — 2026-10-21 | report-dated | 173-feature status audit at a771a87b | dated-snapshot | outdated: 2026-11-30 note marks F-01/F-08/F-12/F-16 superseded, but F-07, F-09, F-24, F-26, F-32, F-36, F-52 (now durable: 00056/00057/00062-00064, job-alert-store), F-04 (experience filter, explained match), F-64 (import v1 exists) are also stale; still named as status source by CLAUDE.md and FEATURE_REGISTRY; read by mindmap generator | complete for its date | keep as history; stop citing as status | docs/reports |
| DOC-051 | `docs/reports/FEATURE_PLAN_2026-10-21.md` | Dependency-aware delivery roadmap — 2026-10-21 | report-dated | Release/sprint plan following the status audit | dated-snapshot | outdated: superseded by TRANSFORMATION_PLAN roadmap and tracker | complete for date | archive (history) | docs/reports |
| DOC-052 | `docs/reports/FEATURE_TRACEABILITY_MATRIX.md` | TalentSphere — 173 Canonical Features Master Traceability Matrix | report-dated | 173 features traced to code/tests (2026-10-22) | dated-snapshot | outdated; filename lacks date (INDEX convention: dated reports carry date) | complete for date | archive or rename with date | docs/reports |
| DOC-053 | `docs/reports/IMPROVEMENT_PROGRAM_2026-10-10.md` | TalentSphere — Improvement Program Report (2026-10-10) | report-dated | Improvement program and risks | dated-snapshot | outdated; calls FEATURE_STATUS_2026-10-21 "current"; read by a path rule | complete for date | keep (path read) | docs/reports |
| DOC-054 | `docs/reports/AUDITS_2026-10.md` | Audit reports, October 2026 | report-dated | All October audits merged (production, E2E, payment, Stripe/Supabase) | dated-snapshot | historical by design | complete | keep | docs/reports |
| DOC-055 | `docs/reports/REPOSITORY_STATE_2026-10.md` | Repository state reports, October 2026 | report-dated | Architecture/durability review, issue reconciliation 10-22/23 | dated-snapshot | historical by design | complete | keep | docs/reports |
| DOC-056 | `docs/reports/DOC_DEDUP_2026-11-25.md` | Documentation deduplication and doc-to-code sync — 2026-11-25 | report-dated | Duplicate scan, consolidation rounds 1-4, owner-approved cuts | dated-snapshot | accurate for its rounds; "0 broken links" still true (re-checked: 0 broken file links) | complete | keep | docs/reports |
| DOC-057 | `docs/reports/AUDIT_EVIDENCE_2026-10-21.md` | Audit evidence ledger, 2026-10-21 (part 1 of 2) | report-dated | Evidence ledger part 1 (JSON converted to tables) | dated-snapshot | historical; 680 KB | complete | archive (history) | docs/reports |
| DOC-058 | `docs/reports/AUDIT_EVIDENCE_2026-10-21_PART2.md` | Audit evidence ledger, 2026-10-21 (part 2 of 2) | report-dated | Evidence ledger part 2 | dated-snapshot | historical; 623 KB | complete | archive (history) | docs/reports |
| DOC-059 | `docs/history/PROJECT_HISTORY.md` | Project history and agent memory | history | Former BRAIN/, maintenance plan, superseded records (MASTER_SYSTEM_MODEL, TARGET_ARCH §11, greenfield reconciliation) | historical | historical by design (sampled header and section list) | complete | keep | docs/history |
| DOC-060 | `docs/history/AGENT_TEAMWORK_2026-10.md` | Agent teamwork records, October 2026 | history | 116 agent working files, byte-for-byte in fences | historical | historical; relative links inside are dead by design | complete | keep (or move to git-only archive) | docs/history |
| DOC-061 | `docs/history/AGENT_TEAMWORK_2026-10_DATA.md` | Agent teamwork scripts and data, October 2026 | history | Agent scripts and JSON output | historical | historical | complete | remove-candidate (restorable from 2ca2ba8) | docs/history |
| DOC-062 | `docs/archive/REMOVED_FILES.md` | Removed and moved files | archive | Old path -> new location ledger, restore commits | historical | accurate as ledger (spot-checked sections 1, 6, 7) | complete | keep | docs/archive |
| DOC-063 | `docs/archive/target-blueprint/README.md` | Target blueprint (archive) | archive | Entry to the earlier greenfield blueprint | historical | accurate status banner (not ratified, module federation not adopted) | complete | keep | docs/archive |
| DOC-064 | `docs/archive/target-blueprint/00_CONTROL_CENTRE.md` | - | archive | Greenfield blueprint section, 726KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-065 | `docs/archive/target-blueprint/01_EXECUTIVE_AND_STRATEGY.md` | - | archive | Greenfield blueprint section, 44KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-066 | `docs/archive/target-blueprint/02_STAKEHOLDERS_AND_USERS.md` | - | archive | Greenfield blueprint section, 145KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-067 | `docs/archive/target-blueprint/03_BUSINESS_DOMAINS.md` | - | archive | Greenfield blueprint section, 25KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-068 | `docs/archive/target-blueprint/04_PRODUCT_CAPABILITIES.md` | - | archive | Greenfield blueprint section, 200KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-069 | `docs/archive/target-blueprint/05_FEATURE_SPECIFICATIONS.md` | - | archive | Greenfield blueprint section, 845KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-070 | `docs/archive/target-blueprint/06_BUSINESS_PROCESSES.md` | - | archive | Greenfield blueprint section, 769KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-071 | `docs/archive/target-blueprint/07_UI_UX_AND_DESIGN_SYSTEM.md` | - | archive | Greenfield blueprint section, 676KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-072 | `docs/archive/target-blueprint/08_PWA_AND_MOBILE.md` | - | archive | Greenfield blueprint section, 281KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-073 | `docs/archive/target-blueprint/09_MODULE_FEDERATION.md` | - | archive | Greenfield blueprint section, 454KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-074 | `docs/archive/target-blueprint/10_FRONTEND_ARCHITECTURE.md` | - | archive | Greenfield blueprint section, 177KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-075 | `docs/archive/target-blueprint/11_BACKEND_ARCHITECTURE.md` | - | archive | Greenfield blueprint section, 289KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-076 | `docs/archive/target-blueprint/12_DATA_AND_DATABASE.md` | - | archive | Greenfield blueprint section, 559KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-077 | `docs/archive/target-blueprint/13_API_EVENTS_AND_INTEGRATIONS.md` | - | archive | Greenfield blueprint section, 605KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-078 | `docs/archive/target-blueprint/13_API_EVENTS_AND_INTEGRATIONS_PART2.md` | - | archive | Greenfield blueprint section, 537KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-079 | `docs/archive/target-blueprint/13_API_EVENTS_AND_INTEGRATIONS_PART3.md` | - | archive | Greenfield blueprint section, 639KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-080 | `docs/archive/target-blueprint/13_API_EVENTS_AND_INTEGRATIONS_PART4.md` | - | archive | Greenfield blueprint section, 419KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-081 | `docs/archive/target-blueprint/14_SECURITY_PRIVACY_COMPLIANCE.md` | - | archive | Greenfield blueprint section, 384KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-082 | `docs/archive/target-blueprint/15_RELIABILITY_AND_PERFORMANCE.md` | - | archive | Greenfield blueprint section, 170KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-083 | `docs/archive/target-blueprint/16_QA_AND_TESTING.md` | - | archive | Greenfield blueprint section, 482KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-084 | `docs/archive/target-blueprint/17_DEVOPS_AND_INFRASTRUCTURE.md` | - | archive | Greenfield blueprint section, 200KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-085 | `docs/archive/target-blueprint/18_OPERATIONS_AND_SUPPORT.md` | - | archive | Greenfield blueprint section, 170KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-086 | `docs/archive/target-blueprint/19_BUSINESS_AND_COMMERCIAL_OPERATIONS.md` | - | archive | Greenfield blueprint section, 107KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-087 | `docs/archive/target-blueprint/20_ANALYTICS_AND_MEASUREMENT.md` | - | archive | Greenfield blueprint section, 56KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-088 | `docs/archive/target-blueprint/21_COST_AND_FINOPS.md` | - | archive | Greenfield blueprint section, 89KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-089 | `docs/archive/target-blueprint/22_IMPLEMENTATION_ROADMAP.md` | - | archive | Greenfield blueprint section, 343KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-090 | `docs/archive/target-blueprint/23_MIGRATION_AND_EVOLUTION.md` | - | archive | Greenfield blueprint section, 234KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-091 | `docs/archive/target-blueprint/24_RISKS_AND_DECISIONS.md` | - | archive | Greenfield blueprint section, 417KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-092 | `docs/archive/target-blueprint/25_DIAGRAM_LIBRARY.md` | - | archive | Greenfield blueprint section, 34KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-093 | `docs/archive/target-blueprint/26_RESEARCH_AND_REFERENCES.md` | - | archive | Greenfield blueprint section, 39KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-094 | `docs/archive/target-blueprint/27_INDEPENDENT_REVIEWS.md` | - | archive | Greenfield blueprint section, 326KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-095 | `docs/archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE.md` | - | archive | Greenfield blueprint section, 342KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-096 | `docs/archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART2.md` | - | archive | Greenfield blueprint section, 814KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-097 | `docs/archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART3.md` | - | archive | Greenfield blueprint section, 810KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-098 | `docs/archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART4.md` | - | archive | Greenfield blueprint section, 770KB | historical | historical (banner checked); 9 line-number anchors (#L5-L10 style) do not resolve in rendered Markdown | - | keep (archive) | same |
| DOC-099 | `docs/archive/target-blueprint/29_DEVELOPER_IMPLEMENTATION_GUIDE.md` | - | archive | Greenfield blueprint section, 31KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-100 | `docs/archive/target-blueprint/30_PRIOR_IMPLEMENTATION_REFERENCE.md` | - | archive | Greenfield blueprint section, 838KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-101 | `docs/archive/target-blueprint/30_PRIOR_IMPLEMENTATION_REFERENCE_PART2.md` | - | archive | Greenfield blueprint section, 192KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-102 | `docs/archive/target-blueprint/99_FINAL_MASTER_BLUEPRINT.md` | - | archive | Greenfield blueprint section, 60KB | historical | historical (banner checked) | - | keep (archive) | same |
| DOC-103 | `docs/blueprint/README.md` | TalentSphere product blueprint | product | Entry, conventions, glossary of the unratified 30-module blueprint | supporting | accurate banner: DEC-001 says it does not supersede SSOT until OD-PRD-31 | complete | keep | docs/blueprint |
| DOC-104 | `docs/blueprint/01_PRODUCT.md` | - | product | Unratified blueprint section, 594KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-105 | `docs/blueprint/03_EXPERIENCE.md` | - | ux | Unratified blueprint section, 655KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-106 | `docs/blueprint/04_ARCHITECTURE.md` | - | architecture | Unratified blueprint section, 686KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-107 | `docs/blueprint/05_SECURITY_PRIVACY.md` | - | security | Unratified blueprint section, 406KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-108 | `docs/blueprint/06_QUALITY_AND_PERFORMANCE.md` | - | testing | Unratified blueprint section, 208KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-109 | `docs/blueprint/07_DEVOPS_AND_OPERATIONS.md` | - | ops | Unratified blueprint section, 148KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-110 | `docs/blueprint/08_ROADMAP.md` | - | product | Unratified blueprint section, 35KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-111 | `docs/blueprint/10_MINDMAPS.md` | - | generated | Unratified blueprint section, 87KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-112 | `docs/blueprint/11_LEGACY_DISPOSITION.md` | - | governance | Unratified blueprint section, 103KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-113 | `docs/blueprint/09_REGISTERS/BUSINESS_RULE_REGISTER.md` | - | registry | Unratified blueprint section, 673KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-114 | `docs/blueprint/09_REGISTERS/DATA_ENTITY_REGISTER.md` | - | registry | Unratified blueprint section, 215KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-115 | `docs/blueprint/09_REGISTERS/EVENT_REGISTER.md` | - | registry | Unratified blueprint section, 136KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-116 | `docs/blueprint/09_REGISTERS/FEATURE_REGISTER.md` | - | registry | Unratified blueprint section, 406KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-117 | `docs/blueprint/09_REGISTERS/NFR_REGISTER.md` | - | registry | Unratified blueprint section, 196KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-118 | `docs/blueprint/09_REGISTERS/OPEN_DECISIONS_REGISTER.md` | - | registry | Unratified blueprint section, 305KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-119 | `docs/blueprint/09_REGISTERS/OTHER_REGISTERS.md` | - | registry | Unratified blueprint section, 105KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-120 | `docs/blueprint/09_REGISTERS/RISK_REGISTER.md` | - | registry | Unratified blueprint section, 115KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-121 | `docs/blueprint/09_REGISTERS/SCREEN_REGISTER.md` | - | registry | Unratified blueprint section, 210KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-122 | `docs/blueprint/02_MODULES/ADM_Admin_Console_Support_Operations.md` | - | product | Module spec, 238KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-123 | `docs/blueprint/02_MODULES/AIC_AI_Career_Assistant_Matching_Recommendations.md` | - | product | Module spec, 176KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-124 | `docs/blueprint/02_MODULES/ANL_Analytics_Reporting_Insights.md` | - | product | Module spec, 195KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-125 | `docs/blueprint/02_MODULES/ASM_Assessments_Challenges_Integrity.md` | - | product | Module spec, 290KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-126 | `docs/blueprint/02_MODULES/ATS_Recruiter_Workspace_Hiring_Pipeline.md` | - | product | Module spec, 184KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-127 | `docs/blueprint/02_MODULES/BGV_Verification_Background_Checks.md` | - | product | Module spec, 159KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-128 | `docs/blueprint/02_MODULES/BIL_Billing_Plans_Entitlements.md` | - | product | Module spec, 180KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-129 | `docs/blueprint/02_MODULES/EMP_Employer_Organisation_Teams_Brand.md` | - | product | Module spec, 163KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-130 | `docs/blueprint/02_MODULES/ENT_Enterprise_Talent_Internal_Mobility.md` | - | product | Module spec, 144KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-131 | `docs/blueprint/02_MODULES/EVD_Evidence_Work_History_Credentials.md` | - | product | Module spec, 180KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-132 | `docs/blueprint/02_MODULES/EVT_Events_Hackathons_Community_Programmes.md` | - | product | Module spec, 156KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-133 | `docs/blueprint/02_MODULES/GIG_Freelance_Contract_Project_Work.md` | - | product | Module spec, 155KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-134 | `docs/blueprint/02_MODULES/IDN_Identity_Authentication_Account.md` | - | product | Module spec, 202KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-135 | `docs/blueprint/02_MODULES/INS_Institutions_Managed_Learning.md` | - | product | Module spec, 210KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-136 | `docs/blueprint/02_MODULES/INT_Interviews_Scheduling.md` | - | product | Module spec, 129KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-137 | `docs/blueprint/02_MODULES/JOB_Job_Marketplace_Candidate_Applications.md` | - | product | Module spec, 212KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-138 | `docs/blueprint/02_MODULES/LRN_Learning_Course_Experience.md` | - | product | Module spec, 340KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-139 | `docs/blueprint/02_MODULES/MEN_Mentorship_Coaching_Career_Services.md` | - | product | Module spec, 139KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-140 | `docs/blueprint/02_MODULES/MKT_Market_Intelligence_Career_Pathing.md` | - | product | Module spec, 154KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-141 | `docs/blueprint/02_MODULES/MSG_Messaging_Realtime_Communication.md` | - | product | Module spec, 151KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-142 | `docs/blueprint/02_MODULES/NET_Networking_Community_Referrals.md` | - | product | Module spec, 193KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-143 | `docs/blueprint/02_MODULES/NTF_Notifications_Communication.md` | - | product | Module spec, 170KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-144 | `docs/blueprint/02_MODULES/PLT_Platform_API_Integrations_Media_Files.md` | - | product | Module spec, 258KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-145 | `docs/blueprint/02_MODULES/PRF_Profile_Resume_Portfolio.md` | - | product | Module spec, 191KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-146 | `docs/blueprint/02_MODULES/PWA_PWA_Offline_Mobile_Extension.md` | - | product | Module spec, 217KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-147 | `docs/blueprint/02_MODULES/REP_Gamification_Reputation.md` | - | product | Module spec, 180KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-148 | `docs/blueprint/02_MODULES/SET_Settings_Privacy_Consent.md` | - | product | Module spec, 171KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-149 | `docs/blueprint/02_MODULES/SRC_Search_Discovery.md` | - | product | Module spec, 190KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-150 | `docs/blueprint/02_MODULES/STU_Instructor_Studio_Content_Production.md` | - | product | Module spec, 244KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-151 | `docs/blueprint/02_MODULES/TSF_Trust_Safety_Moderation.md` | - | product | Module spec, 189KB | supporting | unverified intent (banner checked) | - | keep | same |
| DOC-152 | `docs/mindmap/DOCUMENTATION_MAP.md` | - | generated | Which doc tree owns what, 8KB | generated | accurate (updated for docs/ move) | - | regenerate | same |
| DOC-153 | `docs/mindmap/FINAL_REPORT.md` | - | generated | Computed totals and limits, 9KB | generated | outdated: tests at 9b3032f | - | regenerate | same |
| DOC-154 | `docs/mindmap/README.md` | - | generated | Generator README, structure, ID system, 12KB | generated | partially accurate: describes 282 endpoints/2,635 nodes at 9b3032f | - | regenerate | same |
| DOC-155 | `docs/mindmap/VALIDATION_REPORT.md` | - | generated | Phase 9/10 checks, 9KB | generated | outdated; unreachable from INDEX (no inbound links) | - | regenerate | same |
| DOC-156 | `docs/mindmap/architecture/API_ARCHITECTURE.md` | - | generated | Generated view, 238KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-157 | `docs/mindmap/architecture/BACKEND_ARCHITECTURE.md` | - | generated | Generated view, 45KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-158 | `docs/mindmap/architecture/FRONTEND_ARCHITECTURE.md` | - | generated | Generated view, 5KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-159 | `docs/mindmap/architecture/MODULE_GRAPHS.md` | - | generated | Generated view, 79KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-160 | `docs/mindmap/architecture/SYSTEM_DEPENDENCY_GRAPH.md` | - | generated | Generated view, 20KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-161 | `docs/mindmap/catalog/API_DEPENDENCY_GRAPH.md` | - | generated | Generated view, 20KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-162 | `docs/mindmap/catalog/DATABASE_GRAPH.md` | - | generated | Generated view, 29KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-163 | `docs/mindmap/catalog/DATA_FLOW_GRAPHS.md` | - | generated | Generated view, 95KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-164 | `docs/mindmap/catalog/FEATURE_CATALOG.md` | - | generated | Generated view, 55KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-165 | `docs/mindmap/catalog/GRAPH_VALIDATION.md` | - | generated | Generated view, 3KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-166 | `docs/mindmap/catalog/JOURNEY_GRAPHS.md` | - | generated | Generated view, 37KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-167 | `docs/mindmap/catalog/STATE_GRAPHS.md` | - | generated | Generated view, 14KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-168 | `docs/mindmap/catalog/TEST_TRACEABILITY.md` | - | generated | Generated view, 22KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-169 | `docs/mindmap/catalog/modules/api-1.md` | - | generated | Generated view, 615KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-170 | `docs/mindmap/catalog/modules/api-2.md` | - | generated | Generated view, 642KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-171 | `docs/mindmap/catalog/modules/api-3.md` | - | generated | Generated view, 732KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-172 | `docs/mindmap/catalog/modules/api-4.md` | - | generated | Generated view, 592KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-173 | `docs/mindmap/catalog/modules/api-5.md` | - | generated | Generated view, 731KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-174 | `docs/mindmap/catalog/modules/api-6.md` | - | generated | Generated view, 71KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-175 | `docs/mindmap/catalog/modules/documented.md` | - | generated | Generated view, 119KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-176 | `docs/mindmap/catalog/modules/web.md` | - | generated | Generated view, 450KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-177 | `docs/mindmap/catalog/modules/worker.md` | - | generated | Generated view, 86KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-178 | `docs/mindmap/data/DATABASE_ENTITY_MAP.md` | - | generated | Generated view, 45KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-179 | `docs/mindmap/data/END_TO_END_DATA_FLOWS.md` | - | generated | Generated view, 149KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-180 | `docs/mindmap/evidence/EVIDENCE_REGISTER.csv` | - | generated | Machine data, 398KB | generated | outdated @9b3032f | - | regenerate | same |
| DOC-181 | `docs/mindmap/evidence/EVIDENCE_REGISTER.md` | - | generated | Evidence register summary, 5KB | generated | outdated; unreachable from INDEX (no inbound links) | - | regenerate | same |
| DOC-182 | `docs/mindmap/features/COMPLETE_FEATURE_INVENTORY.json` | - | generated | Machine data, 1184KB | generated | outdated @9b3032f | - | regenerate | same |
| DOC-183 | `docs/mindmap/journeys/USER_JOURNEYS.json` | - | generated | Machine data, 100KB | generated | outdated @9b3032f | - | regenerate | same |
| DOC-184 | `docs/mindmap/journeys/USER_JOURNEYS.md` | - | generated | Generated view, 52KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-185 | `docs/mindmap/master/ID_LEDGER.json` | - | generated | Machine data, 764KB | generated | outdated @9b3032f | - | regenerate | same |
| DOC-186 | `docs/mindmap/master/MASTER_PROJECT_DIAGRAMS.md` | - | generated | Generated view, 21KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-187 | `docs/mindmap/master/MASTER_PROJECT_GRAPH.dot` | - | generated | Machine data, 782KB | generated | outdated @9b3032f | - | regenerate | same |
| DOC-188 | `docs/mindmap/master/MASTER_PROJECT_GRAPH.json` | - | generated | Machine data, 8964KB | generated | outdated @9b3032f | - | regenerate | same |
| DOC-189 | `docs/mindmap/master/MASTER_PROJECT_MINDMAP.md` | - | generated | Generated view, 23KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-190 | `docs/mindmap/master/MASTER_PROJECT_MINDMAP.mmd` | - | generated | Machine data, 2KB | generated | outdated @9b3032f | - | regenerate | same |
| DOC-191 | `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md` | - | generated | Generated view, 249KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-192 | `docs/mindmap/quality/EXECUTION_RESULTS.json` | - | generated | Machine data, 88KB | generated | outdated @9b3032f | - | regenerate | same |
| DOC-193 | `docs/mindmap/quality/IMPLEMENTATION_GAPS.md` | - | generated | Generated view, 19KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-194 | `docs/mindmap/quality/TEST_COVERAGE_MAP.md` | - | generated | Generated view, 37KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |
| DOC-195 | `docs/mindmap/quality/TRACEABILITY_MATRIX.csv` | - | generated | Machine data, 44KB | generated | outdated @9b3032f | - | regenerate | same |
| DOC-196 | `docs/mindmap/tools/catalog.py` | (script) | generated | Generator script (code) | generated | n/a | - | keep or move | scripts/ |
| DOC-197 | `docs/mindmap/tools/enrich.py` | (script) | generated | Generator script (code) | generated | n/a | - | keep or move | scripts/ |
| DOC-198 | `docs/mindmap/tools/extract.py` | (script) | generated | Generator script (code) | generated | n/a | - | keep or move | scripts/ |
| DOC-199 | `docs/mindmap/tools/generate.py` | (script) | generated | Generator script (code) | generated | n/a | - | keep or move | scripts/ |
| DOC-200 | `docs/mindmap/tools/mermaid_master.py` | (script) | generated | Generator script (code) | generated | n/a | - | keep or move | scripts/ |
| DOC-201 | `docs/mindmap/tools/validate-dot.mjs` | (script) | generated | Generator script (code) | generated | n/a | - | keep or move | scripts/ |
| DOC-202 | `docs/mindmap/tools/validate-mermaid.mjs` | (script) | generated | Generator script (code) | generated | n/a | - | keep or move | scripts/ |
| DOC-203 | `docs/mindmap/ui/SCREEN_INTERACTION_INVENTORY.md` | - | generated | Generated view, 101KB | generated | outdated @9b3032f (see §6) | - | regenerate | same |


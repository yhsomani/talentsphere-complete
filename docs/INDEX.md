# TalentSphere — Documentation Index

The single entry point to the project's documentation. Every project document lives under `docs/`, including the as-built record [`ARCHITECTURE.md`](ARCHITECTURE.md), the canonical intent [`SSOT.md`](SSOT.md) and the generated mind map [`mindmap/`](mindmap/README.md). The only documents left outside are files a tool reads from a fixed path; they are listed under [Layout](#layout). Links are relative to this file; `../` reaches the repository root.

The documentation was consolidated on 2026-11-25; that is historical context, not the current size. A recursive Git tree measurement at `main` commit `e71face6b826d3a1c9146c4e66700c6db7ac61eb` (tree `53ba0bb90c4330753119ab83f47b40e8050c3870`; measured 2026-12-22) found 205 tracked files under `docs/`, all of them Markdown; the complete repository contained 242 Markdown files. The JSON, CSV, DOT, Python and MJS files that the tree held on 2026-12-21 were removed that day. The merge of 2026-12-22 then took `docs/` to 202 files and the repository to 239. No standalone `.mmd`, `.svg` or rendered `.png` diagram files are tracked under `docs/`. These are Git-tree counts, not a working-directory inventory; see [`governance/DOCUMENTATION_INVENTORY.md`](governance/DOCUMENTATION_INVENTORY.md) for the counting method. The earlier byte distribution in [`reports/DOCUMENTATION_REMEDIATION_BASELINE.md`](reports/DOCUMENTATION_REMEDIATION_BASELINE.md) remains a dated snapshot. Every old path and its recorded disposition is listed in [`archive/REMOVED_FILES.md`](archive/REMOVED_FILES.md).

## Reading guide (priority and what not to load)

Priority is a discovery aid, not an authority level: [Authority order](#authority-order) still decides conflicts, and `../AGENTS.md` owns risk and approval. Load the smallest set that fits the task; use [Task context paths](#task-context-paths) for the feature-specific files.

| Priority | Read when | Documents |
| --- | --- | --- |
| P0 | Every task | [`../AGENTS.md`](../AGENTS.md); [`ARCHITECTURE.md`](ARCHITECTURE.md) (what is built, and its limits); the relevant section of [`SSOT.md`](SSOT.md) (intent) |
| P1 | Changing or reviewing a feature | [`registries/FEATURE_REGISTRY.md`](registries/FEATURE_REGISTRY.md), [`registries/BUSINESS_RULE_REGISTRY.md`](registries/BUSINESS_RULE_REGISTRY.md), [`experience/JOURNEY_REGISTRY.md`](experience/JOURNEY_REGISTRY.md) |
| P2 | Touching APIs, data, security, tests or operations | [`engineering/API_CONTRACTS.md`](engineering/API_CONTRACTS.md), [`engineering/DATABASE.md`](engineering/DATABASE.md), [`quality/SECURITY.md`](quality/SECURITY.md), [`quality/TESTING.md`](quality/TESTING.md), [`quality/OPERATIONS.md`](quality/OPERATIONS.md) |
| P3 | Planning, review, or deciding what is open | [`engineering/DECISIONS.md`](engineering/DECISIONS.md), [`governance/GOVERNANCE.md`](governance/GOVERNANCE.md), [`governance/IDENTIFIER_CROSSWALK.md`](governance/IDENTIFIER_CROSSWALK.md), [`governance/IDENTIFIER_INTEGRITY.md`](governance/IDENTIFIER_INTEGRITY.md); only the relevant rows of [`governance/GAP_REGISTER.md`](governance/GAP_REGISTER.md) and [`governance/IMPLEMENTATION_TRACKER.md`](governance/IMPLEMENTATION_TRACKER.md) |
| P4 | Investigation only | [`reports/`](#7-reports-dated-snapshots), [`history/`](history/PROJECT_HISTORY.md), [`archive/`](#8-archive) |

Do not load by default (large, generated, proposed or historical; open one only when a task points at it):

- `SSOT.md` (494,068 bytes), `governance/GAP_REGISTER.md` (180,911 bytes) and `governance/IMPLEMENTATION_TRACKER.md` (77,564 bytes) are the largest canonical files at the index baseline `2ad1143bb934a65b482263ab1faca51738b447d6`. Search for the identifier or heading, then read only the relevant section.
- [`blueprint/`](blueprint/README.md) and [`archive/target-blueprint/`](archive/target-blueprint/README.md) are unratified proposals, not current intent.
- [`mindmap/`](mindmap/README.md), including `catalog/modules/`, is a frozen snapshot of the code at `e5c598a`, 2026-12-21, produced by generators that were removed; it is maintained by hand and is not current evidence.
- Dated files in `reports/` are snapshots; a finding in one is current only if a register row, code or test confirms it.

## Stabilization and release readiness

The current WP-01..WP-05 execution proposal and owner gates are documented in [`product/STABILIZATION_WORK_PACKAGES.md`](product/STABILIZATION_WORK_PACKAGES.md). PRD §8 remains the authority for release scope; the proposal does not ratify membership.

## Start here

| Need | Read |
| --- | --- |
| Set up and run the project | [`../README.md`](../README.md) |
| What is built, and the rules to follow before changing code | [`ARCHITECTURE.md`](ARCHITECTURE.md) |
| What the product is meant to be (canonical intent) | [`SSOT.md`](SSOT.md) |
| Reverse-engineered map of the code as it was at `e5c598a` (2026-12-21, frozen snapshot): stable IDs, evidence, test results, docs-vs-code gaps | [`mindmap/README.md`](mindmap/README.md) (start at the [master mind map](mindmap/master/MASTER_PROJECT_MINDMAP.md)) |
| Every feature from module down to nano-feature (single rule, field constraint, error branch, UI binding), with status, evidence and tests at `e5c598a` | [`mindmap/catalog/FEATURE_CATALOG.md`](mindmap/catalog/FEATURE_CATALOG.md) (frozen snapshot; journey, data-flow, API, database, state and test views next to it) |
| What work is in flight, blocked or waiting on the owner, and where to resume | [`governance/IMPLEMENTATION_TRACKER.md`](governance/IMPLEMENTATION_TRACKER.md) |
| Every known gap between docs, code and the intended product, with evidence, severity and acceptance criteria; the prioritized roadmap and phase-2 handoff | [`governance/GAP_REGISTER.md`](governance/GAP_REGISTER.md) |
| Is feature X built? (status read order) | 1. The [implementation status section of the feature registry](registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22): every feature, read from the source on 2026-12-22; 2. [`experience/JOURNEY_REGISTRY.md`](experience/JOURNEY_REGISTRY.md) for how far each journey goes. Current code and tests win over both. Dated evidence only: the [2026-12-20 product audit](reports/REPOSITORY_PRODUCT_AUDIT_2026-12-20.md), the [2026-12-08 remediation audit](reports/REMEDIATION_AUDIT_2026-12-08.md), the [2026-11-30 audit §3](reports/DOCS_AUDIT_2026-11-30.md#3-implementation-reconciliation), the frozen [source comparison](mindmap/quality/DOC_CODE_RECONCILIATION.md) and the [2026-10-21 matrix](reports/FEATURE_STATUS_2026-10-21.md). |
| How the product should change next, and why: audit, positioning, new modules, import strategy, architecture evolution, phased roadmap (proposed) | [`product/TRANSFORMATION_PLAN.md`](product/TRANSFORMATION_PLAN.md) |
| Plans, prices, entitlements and what is actually enforced | [`PRICING.md`](PRICING.md) |
| Source coverage and documentation disposition (2026-10-23 snapshot; the 2026-11-30 inventory is in the [docs audit](reports/DOCS_AUDIT_2026-11-30.md)) | [`system-model/01-inventory-and-coverage.md`](system-model/01-inventory-and-coverage.md) |
| Complete historical 173-feature matrix | [`reports/FEATURE_STATUS_2026-10-21.md`](reports/FEATURE_STATUS_2026-10-21.md) (dated snapshot, not current acceptance) |
| The full intended product, module by module (not ratified) | [`blueprint/README.md`](blueprint/README.md) |
| Coding-agent workflow | [`../AGENTS.md`](../AGENTS.md), [`../CLAUDE.md`](../CLAUDE.md) |
| Autonomous engineering rationale and known limits | [`engineering/AUTONOMOUS_ENGINEERING_SYSTEM.md`](engineering/AUTONOMOUS_ENGINEERING_SYSTEM.md); the execution procedure is in the canonical skill under `../.agents/skills/autonomous-engineering/` and its checked Claude mirror |

## Task context paths

Start from the row that matches the task instead of reading the whole corpus. Every cell is a pointer to the document or file that owns the fact; nothing here restates a requirement. A path goes stale only if a file moves; every path in the table was checked to exist on 2026-12-14. For any row, also search [`governance/GAP_REGISTER.md`](governance/GAP_REGISTER.md) and [`governance/IMPLEMENTATION_TRACKER.md`](governance/IMPLEMENTATION_TRACKER.md) for the area, start from [`SSOT.md`](SSOT.md) for intent, check the [authority order](#authority-order) before relying on any document, and read the tests listed before saying a behaviour exists. Risk classes (R0 to R4) are defined in [`../AGENTS.md`](../AGENTS.md); the R tags in the first column are not exhaustive: `AGENTS.md` also treats personal data as R3, so profiles, applications, messaging and AI rows can be R3 depending on the change, and an untagged row is not lower risk. Rows marked R3 or R4 need the owner approvals it names. These rows locate sources and tests; they do not say that a test covers a rule, which has to be read.

| Task | Intent and rules | Where the code is | Tests live in |
| --- | --- | --- | --- |
| Authentication and authorization (R3) | [`quality/SECURITY.md`](quality/SECURITY.md); [`system-model/06-route-authorization.md`](system-model/06-route-authorization.md); [`registries/BUSINESS_RULE_REGISTRY.md`](registries/BUSINESS_RULE_REGISTRY.md) | `packages/domain/src/auth.ts`; `apps/api/src/session-cookie.ts` | `tests/security`; `tests/integration/auth-profile.test.ts`; `tests/unit/web-session-cookie.test.ts` |
| User profiles | [`registries/FEATURE_REGISTRY.md`](registries/FEATURE_REGISTRY.md); [`experience/JOURNEY_REGISTRY.md`](experience/JOURNEY_REGISTRY.md) | `packages/domain/src/profile.ts`; `apps/web/src/pages/ProfilePage.tsx` | `tests/e2e` |
| Job marketplace | [`registries/FEATURE_REGISTRY.md`](registries/FEATURE_REGISTRY.md); [`registries/BUSINESS_RULE_REGISTRY.md`](registries/BUSINESS_RULE_REGISTRY.md) | `packages/domain/src/jobs.ts`; `apps/api/src/job-template-routes.ts`; `apps/api/src/saved-job-routes.ts`; `apps/web/src/pages/JobsPage.tsx` | `tests/integration`; `tests/e2e` |
| Applications and recruitment | [`registries/BUSINESS_RULE_REGISTRY.md`](registries/BUSINESS_RULE_REGISTRY.md); [`experience/JOURNEY_REGISTRY.md`](experience/JOURNEY_REGISTRY.md) | `packages/domain/src/applications.ts`; `apps/api/src/application-draft-routes.ts`; `apps/api/src/interview-routes.ts`; `apps/web/src/pages/HiringJobPage.tsx` | `tests/e2e` |
| Learning and assessments | [`registries/FEATURE_REGISTRY.md`](registries/FEATURE_REGISTRY.md); [`registries/BUSINESS_RULE_REGISTRY.md`](registries/BUSINESS_RULE_REGISTRY.md) | `packages/domain/src/lms.ts`; `packages/domain/src/assessment.ts`; `apps/api/src/challenge-routes.ts` | `tests/integration` |
| Messaging and notifications | [`registries/BUSINESS_RULE_REGISTRY.md`](registries/BUSINESS_RULE_REGISTRY.md); [`quality/OPERATIONS.md`](quality/OPERATIONS.md) | `packages/domain/src/messaging.ts`; `packages/domain/src/notifications.ts`; `apps/api/src/notification-routes.ts`; `apps/worker/src/email` | `tests/integration` |
| Billing and subscriptions (R3) | [`PRICING.md`](PRICING.md); [`quality/SECURITY.md`](quality/SECURITY.md) | `packages/domain/src/billing.ts`; `apps/api/src/billing-stripe.ts`; `packages/domain/src/stripe-billing.ts`; `apps/api/src/stripe-gateway.ts` | `tests/integration/billing.test.ts`; `tests/integration/stripe-billing.test.ts`; `tests/pg/billing.test.ts`; `tests/e2e/checkout-idempotency.spec.ts`; `tests/security` |
| Search and recommendations | [`registries/FEATURE_REGISTRY.md`](registries/FEATURE_REGISTRY.md) | `apps/api/src/search-routes.ts`; `packages/domain/src/search.ts` | `tests/integration/search.test.ts` |
| AI integrations | [`quality/SECURITY.md`](quality/SECURITY.md); [`engineering/API_CONTRACTS.md`](engineering/API_CONTRACTS.md) | `packages/domain/src/ai-gateway.ts`; `apps/api/src/ai-routes.ts` | `tests/integration/ai-gateway.test.ts`; `tests/e2e/messaging-notifications-ai.spec.ts`; `tests/security/injection-defenses.test.ts` |
| Security and privacy (R3) | [`quality/SECURITY.md`](quality/SECURITY.md); [`engineering/DECISIONS.md`](engineering/DECISIONS.md) | `packages/domain/src/input-security.ts`; `packages/domain/src/log-redaction.ts`; `apps/api/src/log-safety.ts` | `tests/security` |
| Database and migrations (R3) | [`engineering/DATABASE.md`](engineering/DATABASE.md); [`engineering/HOSTED_SUPABASE.md`](engineering/HOSTED_SUPABASE.md) | `supabase/migrations`; `scripts/migrate.mjs` | `tests/pg`; `scripts/tests/migration-integrity.test.mjs` |
| Background workers | [`quality/OPERATIONS.md`](quality/OPERATIONS.md); [`engineering/DATABASE.md`](engineering/DATABASE.md) | `apps/worker/src/claim.ts`; `apps/worker/src/loop.ts`; `apps/worker/src/queue.ts`; `packages/domain/src/background-jobs.ts` | `tests/integration`; `tests/pg` |
| Frontend and UX | [`experience/UI_UX_DESIGN_SYSTEM.md`](experience/UI_UX_DESIGN_SYSTEM.md); [`experience/APP_FLOW.md`](experience/APP_FLOW.md); [`experience/JOURNEY_REGISTRY.md`](experience/JOURNEY_REGISTRY.md) | `apps/web/src`; `packages/ui/src` | `tests/e2e` |
| API development | [`engineering/API_CONTRACTS.md`](engineering/API_CONTRACTS.md); [`engineering/CODE_STYLE.md`](engineering/CODE_STYLE.md) | `packages/contracts`; `apps/api/src/server.ts`; `apps/api/src/durability.ts` | `tests/integration` |
| Deployment and operations (R3/R4) | [`quality/OPERATIONS.md`](quality/OPERATIONS.md); [`engineering/HOSTED_SUPABASE.md`](engineering/HOSTED_SUPABASE.md) | `deploy`; `scripts/release-preflight.mjs` | `tests/security/deploy-uploads.test.ts`; `.github/workflows/ci.yml` (runs `scripts/release-preflight.mjs`) |
| Documentation maintenance | [`governance/GOVERNANCE.md`](governance/GOVERNANCE.md), [`governance/DOCUMENT_AUTHORITY.md`](governance/DOCUMENT_AUTHORITY.md) (proposal), [`governance/DOCUMENT_REGISTRY.md`](governance/DOCUMENT_REGISTRY.md) (proposal), [`governance/IDENTIFIER_CROSSWALK.md`](governance/IDENTIFIER_CROSSWALK.md) | `scripts/docs_governance.py`, `scripts/documentation_integrity.py` | `scripts/tests/test_docs_governance.py`, `scripts/tests/test_documentation_integrity.py` |
| Independent code review | [`engineering/CODE_REVIEW_SPEC.md`](engineering/CODE_REVIEW_SPEC.md); [`AGENTS.md`](../AGENTS.md) | `.github/workflows/agent-review-gate.yml`; `.github/workflows/claude-fallback-review.yml`; `scripts/validate-agent-governance.mjs`; `scripts/verify-claude-fallback-artifact.sh` | `scripts/tests/verify-claude-fallback-artifact.test.mjs` |

## Canonical set

The minimal documentation set, mapped onto the files that already hold each subject. One file owns each subject; the others link to it. The short form of this map is [SSOT, "Where each subject is defined"](SSOT.md#where-each-subject-is-defined); this table adds what else to read. If the two ever differ, SSOT names the owner.

### Which roadmap to use

Several documents hold a roadmap, and some reuse the same phase names for different things. None sets release dates, and none is a release commitment: only [PRD §8](product/PRD.md#approved-first-release-2026-12-22) says what is in the first release, approved 2026-12-22 (conflict C-24 in [GOVERNANCE](governance/GOVERNANCE.md#documentation-conflicts-open-2026-10-21)).

| Question | Use | Phase names there |
| --- | --- | --- |
| What should be worked on now, and what blocks it? | [`governance/IMPLEMENTATION_TRACKER.md`](governance/IMPLEMENTATION_TRACKER.md) | T-items, priority P0 to P3 |
| Which engineering problems remain, in what order? | [`governance/GAP_REGISTER.md` §3](governance/GAP_REGISTER.md#3-roadmap) | R-01 to R-83 |
| What product slices come next? | [`product/TRANSFORMATION_PLAN.md` §15](product/TRANSFORMATION_PLAN.md#15-roadmap-priorities-and-dependencies) (the plan is proposed; its TPD decisions say which parts are decided) | P0 to P3, TS-01 to TS-14 |
| What must be true before a release? | [`quality/OPERATIONS.md` §8](quality/OPERATIONS.md#8-release) and [`product/STABILIZATION_WORK_PACKAGES.md`](product/STABILIZATION_WORK_PACKAGES.md) | 12 gates, WP-01 to WP-05 |
| What is the long-term intent? | [`SSOT.md` §23](SSOT.md#23-implementation-roadmap--dependency-aware-build-order); the phase column of the feature registry uses this scale | Ph0 to Ph10 |
| Background only | The founder execution order in [`governance/GOVERNANCE.md`](governance/GOVERNANCE.md#founder-execution-order) (Phase 0 to 10, a different scale from SSOT) and the unratified [`blueprint/08_ROADMAP.md`](blueprint/08_ROADMAP.md) | — |

### Subjects and owners

| Subject | Canonical file | Also read |
| --- | --- | --- |
| Project single source of truth (purpose, scope, users, modules, intended rules) | [`SSOT.md`](SSOT.md) | [`product/PRD.md`](product/PRD.md) (short product summary) |
| Architecture (as built) | [`ARCHITECTURE.md`](ARCHITECTURE.md) | [`engineering/TARGET_ARCHITECTURE.md`](engineering/TARGET_ARCHITECTURE.md) (intended, not built) |
| Features: IDs, dependencies and current status | [`registries/FEATURE_REGISTRY.md`](registries/FEATURE_REGISTRY.md) | [`mindmap/catalog/FEATURE_CATALOG.md`](mindmap/catalog/FEATURE_CATALOG.md) (module to nano-feature, frozen snapshot of `e5c598a`) |
| User journeys and navigation | [`experience/JOURNEY_REGISTRY.md`](experience/JOURNEY_REGISTRY.md), [`experience/APP_FLOW.md`](experience/APP_FLOW.md) | [`mindmap/catalog/JOURNEY_GRAPHS.md`](mindmap/catalog/JOURNEY_GRAPHS.md) (journeys proven by e2e at `dd1a8cb`, frozen snapshot) |
| Business rules, permissions, state transitions | [`registries/BUSINESS_RULE_REGISTRY.md`](registries/BUSINESS_RULE_REGISTRY.md) | [`system-model/06-route-authorization.md`](system-model/06-route-authorization.md), [`mindmap/catalog/STATE_GRAPHS.md`](mindmap/catalog/STATE_GRAPHS.md) |
| Data and API | [`engineering/API_CONTRACTS.md`](engineering/API_CONTRACTS.md), [`engineering/DATABASE.md`](engineering/DATABASE.md) | [`mindmap/catalog/API_DEPENDENCY_GRAPH.md`](mindmap/catalog/API_DEPENDENCY_GRAPH.md), [`mindmap/catalog/DATABASE_GRAPH.md`](mindmap/catalog/DATABASE_GRAPH.md), [`mindmap/catalog/DATA_FLOW_GRAPHS.md`](mindmap/catalog/DATA_FLOW_GRAPHS.md) |
| Engineering quality (security, testing, operations, reliability) | [`quality/SECURITY.md`](quality/SECURITY.md), [`quality/TESTING.md`](quality/TESTING.md), [`quality/OPERATIONS.md`](quality/OPERATIONS.md) | [`engineering/CODE_STYLE.md`](engineering/CODE_STYLE.md), [`mindmap/catalog/TEST_TRACEABILITY.md`](mindmap/catalog/TEST_TRACEABILITY.md) |
| Implementation tracker | [`governance/IMPLEMENTATION_TRACKER.md`](governance/IMPLEMENTATION_TRACKER.md) | GitHub issues and pull requests |
| Gaps, roadmap and phase-2 handoff | [`governance/GAP_REGISTER.md`](governance/GAP_REGISTER.md) | [`reports/DOCS_AUDIT_2026-11-30.md`](reports/DOCS_AUDIT_2026-11-30.md) (evidence) |
| Decisions | [Decisions](#decisions) below (an index: ADRs in [`engineering/DECISIONS.md`](engineering/DECISIONS.md), open conflicts in [`governance/GOVERNANCE.md`](governance/GOVERNANCE.md#documentation-conflicts-open-2026-10-21)) | |
| Integrated product, journey, system, data and state flows (curated, one file) | [`FLOWMINDMAP.md`](FLOWMINDMAP.md) | the frozen `mindmap/` snapshot views for full detail at `e5c598a` |
| Architecture knowledge base (L0–L10 hierarchy, 10 L1 domains, technical/data maps, verification/gaps; seven source-derived diagrams are embedded in `architecture/README.md`; the machine graph data was removed on 2026-12-21) | [`architecture/README.md`](architecture/README.md) | [`architecture/HIERARCHY.md`](architecture/HIERARCHY.md), [`architecture/DOMAINS.md`](architecture/DOMAINS.md), [`architecture/TECHNICAL_AND_DATA.md`](architecture/TECHNICAL_AND_DATA.md), [`architecture/VERIFICATION_AND_GAPS.md`](architecture/VERIFICATION_AND_GAPS.md), [`architecture/VALIDATION_REPORT.md`](architecture/VALIDATION_REPORT.md), [`reports/DOCUMENTATION_REMEDIATION_2026-12-19.md`](reports/DOCUMENTATION_REMEDIATION_2026-12-19.md) |
| Where each diagram lives and how to drill down (overview first) | [`DIAGRAM_MAP.md`](DIAGRAM_MAP.md) |
| Project graph and mind map views | [`mindmap/README.md`](mindmap/README.md) (frozen Markdown views of the code at `e5c598a`; their machine-readable dataset was removed on 2026-12-21) | [`catalog/GRAPH_VALIDATION.md`](mindmap/catalog/GRAPH_VALIDATION.md), [`VALIDATION_REPORT.md`](mindmap/VALIDATION_REPORT.md), [`evidence/EVIDENCE_REGISTER.md`](mindmap/evidence/EVIDENCE_REGISTER.md) |

The two product contradictions that waited on the owner were decided on 2026-11-26: **C-8** (privacy threshold) becomes k ≥ 10 distinct people (ADR-028), and **C-22** (rule text drift for BR-065, BR-066, BR-35 and BR-208) keeps the SSOT wording (ADR-029). See [`engineering/DECISIONS.md`](engineering/DECISIONS.md#owner-delegated-decisions-2026-11-26) and tracker row T-015.

## Authority order

When two documents disagree:

1. **What exists today:** the code, then [`ARCHITECTURE.md`](ARCHITECTURE.md), then [`docs/mindmap/`](mindmap/README.md) (a frozen snapshot of the code at `e5c598a`, generated before the documentation generators were removed on 2026-12-21; it names the commit of its test results and is maintained by hand, [GOVERNANCE.md §2](governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)), then [`system-model/01-inventory-and-coverage.md`](system-model/01-inventory-and-coverage.md) (a 2026-10-23 snapshot). Dated reports do not override newer source.
2. **What is intended:** [`SSOT.md`](SSOT.md), then the requirement documents and registries in sections 1 to 4 below. [`blueprint/`](blueprint/README.md) and [`archive/target-blueprint/`](archive/target-blueprint/README.md) are unratified proposals for the same intent: the blueprint's own `DEC-001` says it does not supersede `SSOT.md` until `OD-PRD-31` defines ratification.
3. **History:** [`reports/`](#7-reports-dated-snapshots), [`history/PROJECT_HISTORY.md`](history/PROJECT_HISTORY.md) and [`archive/`](#8-archive) are evidence of what happened, not current state.

Unresolved conflicts are listed in [`governance/GOVERNANCE.md`](governance/GOVERNANCE.md#documentation-conflicts-open-2026-10-21) and [`system-model/03-conflicts-conditions-audit.md`](system-model/03-conflicts-conditions-audit.md). They are not resolved by assumption.

**Identifier series (verified 2026-12-14; nothing renumbered).** Several series look alike and must be cited with their owner: `C-nn` documentation conflicts live in `governance/GOVERNANCE.md` (C-1 to C-27; C-19 has no row there); `CF-nn` code-versus-document conflicts live in `system-model/03-conflicts-conditions-audit.md` (CF-01 to CF-30; CF-08 and CF-09 have no row); `GAP-nnn` means the governance gap register, and an SSOT intent gap is cited `SSOT GAP-nnn` (C-23); `ADR-nnn` is ambiguous for 001 to 013 until C-13 is decided, so cite the owning document; business rules `BR-01` to `BR-35` use two digits and later ones three (C-9). A number with no row is an unallocated or retired ID: do not reuse it. The crosswalk and its limits are in [`governance/IDENTIFIER_CROSSWALK.md`](governance/IDENTIFIER_CROSSWALK.md#71-unallocated-numbers-and-neighbouring-series-2026-12-14).

## Layout

```text
docs/
  INDEX.md                     this file
  ARCHITECTURE.md              architecture as built (former root ARCHITECTURE.md)
  SSOT.md                      canonical intent (former root SSOT.md)
  PRICING.md                   plans and entitlements (read by a test)
  FLOWMINDMAP.md               integrated flow map: personas, journeys, request, system, data, states
  product/ engineering/ experience/ quality/ registries/ governance/ system-model/
                               as-built references, requirements and registries
  reports/                     dated audits and status snapshots
  history/                     agent memory, execution history and superseded records (former BRAIN/, .agents/teamwork/, MASTER_SYSTEM_MODEL)
  blueprint/                   intended-product blueprint (former PRODUCT_BLUEPRINT/)
  archive/target-blueprint/    earlier redesign blueprint (former Yash_Final_Project_Document/)
  archive/REMOVED_FILES.md     every moved, merged or deleted path
  mindmap/                     generated from source; do not edit by hand (former project-mindmap/; see its README)
```

Documents that stay outside `docs/` because a tool or host reads them from a fixed path:

| Path | Why it stays |
| --- | --- |
| `README.md` | GitHub shows it as the repository front page |
| `AGENTS.md` | Shared repository policy; Codex and compatible tools discover applicable root/nested files through their documented AGENTS mechanism |
| `CLAUDE.md` and nested `CLAUDE.md` files | Claude Code adapters; each imports the matching root or sibling `AGENTS.md` with `@AGENTS.md` |
| `GEMINI.md`, `.gemini/settings.json` | Gemini CLI context entrypoint and configured context-file discovery for root/nested `AGENTS.md` and `GEMINI.md` |
| `.github/copilot-instructions.md` | GitHub Copilot repository instruction entrypoint; delegates shared policy to `AGENTS.md` |
| `.cursor/rules/repository.mdc` | Cursor always-applied repository adapter; delegates policy to `AGENTS.md` |
| `.claude/settings.json` | Claude Code tool-level deny/ask guardrails; defense in depth, not host-level security |
| `.github/CODEOWNERS`, `.github/pull_request_template.md` | Owner review paths and evidence-based PR checklist |
| `.claude/commands/`, `.claude/skills/`, `.agents/skills/` | Tool-native command and skill locations; `.agents/skills/` is canonical and `.claude/skills/` is its checked mirror |
| `deploy/oracle/README.md`, `RECOVERY.md`, `NEW_SUPABASE_PROJECT.md` | Deployment runbooks beside the files they operate; changes follow the R0–R4 risk and authorization rules in `AGENTS.md` |

## 1. Requirements

| Document | Purpose |
| --- | --- |
| [`SSOT.md`](SSOT.md) | Canonical project and system definition. Owns intent, including the selected architecture composition in §12.22 (ADR-049). |
| [`product/PRD.md`](product/PRD.md) | Product requirements, personas, capability matrix. |
| [`product/STABILIZATION_WORK_PACKAGES.md`](product/STABILIZATION_WORK_PACKAGES.md) | Proposed WP-01..WP-05 execution packet; ruleset specification, provisional release mapping and evidence checklists. It does not approve scope or mark owner actions complete. |
| [`registries/FEATURE_REGISTRY.md`](registries/FEATURE_REGISTRY.md) | 173 feature IDs (F-01 to F-173), their dependencies and the current implementation status of each. |
| [`registries/BUSINESS_RULE_REGISTRY.md`](registries/BUSINESS_RULE_REGISTRY.md) | Business rules BR-001 to BR-248, then (appended) where the 66 workflow state machines live, from the former `WORKFLOWS_AND_BUSINESS_RULES.md`. |
| [`experience/JOURNEY_REGISTRY.md`](experience/JOURNEY_REGISTRY.md) | User journeys J-01 to J-28. |

## 2. Architecture

| Document | Purpose |
| --- | --- |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | **Architecture as built.** Boundaries, invariants, decision register, and what does not exist. Governs what exists. |
| [`engineering/TARGET_ARCHITECTURE.md`](engineering/TARGET_ARCHITECTURE.md) | **Target architecture**, then (appended) the technical requirements from the former `TRD.md`. Not a description of the running code. |
| [`engineering/DECISIONS.md`](engineering/DECISIONS.md) | Full text of ADR-015 (persist the core career loop; the API's maps are a read model; ratified by ADR-017), ADR-016 (browser-measured UI quality gates; still Proposed), ADR-017 to ADR-048 (persistence, integrations, security, feature and dependency decisions), and ADR-049 (modular-monolith composition: layered and hexagonal boundaries, durable asynchronous processing and selective CQRS; microservices deferred), ADR-050 (the 2026-12-22 replacement of the web frontend), and ADR-051 (first release scope and two application rules). |

### System model

Source model and dated verification records, updated 2026-10-23. A source diagram is not a live-system verdict. Reading order for a new engineer: `02` (F1, then the flow you work on), the condition matrix in `03`, then the conflict register in `03` for what to distrust.

| Document | Purpose |
| --- | --- |
| [`system-model/01-inventory-and-coverage.md`](system-model/01-inventory-and-coverage.md) | Current status, documentation classification, domain/source map, validation and historical inventory |
| [`system-model/02-flows.md`](system-model/02-flows.md) | Mermaid flowcharts F1 to F7: architecture, auth, jobs and applications, verified work history, Stripe billing, boot and background jobs, web journeys |
| [`system-model/03-conflicts-conditions-audit.md`](system-model/03-conflicts-conditions-audit.md) | Conflict register (7 resolved, 21 open, with decision records), the condition and business-rule matrix (62 rules) and the completeness audit |
| [`system-model/06-route-authorization.md`](system-model/06-route-authorization.md) | Who may call each of about 170 more routes, what is durable, 6 fixes and 15 findings (CF-31 to CF-45). Read by a test |
| [`history/PROJECT_HISTORY.md`](history/PROJECT_HISTORY.md#talentsphere--master-system-model) | The former `system-model/MASTER_SYSTEM_MODEL.md`: a hand-built Mermaid system model (2026-11-10 snapshot), superseded by the generated [`docs/mindmap/`](mindmap/README.md). Its single diagram did not render (2,384 edges, limit 500); it is split into 29 linked diagrams in [`history/SYSTEM_MODEL_DIAGRAMS.md`](history/SYSTEM_MODEL_DIAGRAMS.md) |

Rules for keeping it true: change a diagram in the same commit as the code it describes; cite code by file path and symbol, never by line number ([GOVERNANCE.md §2](governance/GOVERNANCE.md#code-references-no-line-numbers)); add every new contradiction to the conflict register instead of fixing a document silently.

## 3. Implementation details

| Document | Purpose |
| --- | --- |
| [`engineering/DATABASE.md`](engineering/DATABASE.md) | Actual SQL stores, relationships, all 68 migrations, lifecycle and hosted/local boundaries, then (appended) the hosted Supabase migration gate. |
| [`engineering/HOSTED_SUPABASE.md`](engineering/HOSTED_SUPABASE.md) | Hand-built hosted Supabase adapter: apply order, the two `supabase/hosted/` SQL files, and how far the hosted project is behind the repository migrations. |
| [`engineering/API_CONTRACTS.md`](engineering/API_CONTRACTS.md) | All 297 unique method/path pairs (300 registrations, in `server.ts` and the `*-routes.ts` modules; checked against the code on 2026-12-08), request-schema locators, response/error semantics and billing retries. |
| [`engineering/CODE_STYLE.md`](engineering/CODE_STYLE.md) | TypeScript conventions, formatting, linting. |
| [`engineering/CODE_REVIEW_SPEC.md`](engineering/CODE_REVIEW_SPEC.md) | Review method, specialist perspectives and finding schema for Codex and agent reviews; subordinate to `AGENTS.md` authority and merge gates. |
| [`quality/OPERATIONS.md` §10](quality/OPERATIONS.md#10-project-maintenance-tooling) | Windows maintenance scripts and their safety limits. |
| [`experience/UI_UX_DESIGN_SYSTEM.md`](experience/UI_UX_DESIGN_SYSTEM.md) | Design tokens, components, accessibility (WCAG 2.2 AA). |
| [`experience/APP_FLOW.md`](experience/APP_FLOW.md) | Routes, navigation guards, state transitions. |

## 4. Quality, security, operations and deployment

| Document | Purpose |
| --- | --- |
| [`quality/TESTING.md`](quality/TESTING.md) | Test strategy: Vitest unit and integration, Postgres suite, Playwright. |
| [`quality/SECURITY.md`](quality/SECURITY.md) | Security architecture, RLS, session handling, AI safety, privacy. |
| [`quality/OPERATIONS.md`](quality/OPERATIONS.md) | Runbooks, health checks, degradation, backups, observability. |
| [`../deploy/oracle/README.md`](../deploy/oracle/README.md) | Oracle Always Free staging. Not evidence of a production release. Kept next to the deploy files it describes. |
| [`../deploy/oracle/RECOVERY.md`](../deploy/oracle/RECOVERY.md) | PostgreSQL backup and restore checks. |

## 5. Governance and planning

| Document | Purpose |
| --- | --- |
| [`governance/DOCUMENT_AUTHORITY.md`](governance/DOCUMENT_AUTHORITY.md) | **PROPOSED.** A concise authority model aligned to existing GOVERNANCE.md; it does not become controlling until owner-ratified. |
| [`governance/DOCUMENT_REGISTRY.md`](governance/DOCUMENT_REGISTRY.md) | **PROPOSED.** Canonical document inventory seed, with path-based provisional identities and explicitly unassigned accountable owners; not yet a complete per-file register. |
| [`governance/DOCUMENTATION_INVENTORY.md`](governance/DOCUMENTATION_INVENTORY.md) | Tracked Git-tree inventory and counting method; dated snapshots, not a semantic authority register. |
| [`governance/IDENTIFIER_INTEGRITY.md`](governance/IDENTIFIER_INTEGRITY.md) | Identifier namespace and collision findings; preserves current crosswalk rules and identifies the need to rerun against the current source revision. |
| [`reports/DOCUMENTATION_REMEDIATION_BASELINE.md`](reports/DOCUMENTATION_REMEDIATION_BASELINE.md) | Measured documentation baseline at source commit 74efbe99cbb55592efd7fdeb5261fa9623baa816. |

| Document | Purpose |
| --- | --- |
| [`governance/GOVERNANCE.md`](governance/GOVERNANCE.md) | Controlling authority, manual semantic-deduplication policy, source-qualified identifiers, traceability and status rules; then historical governance records. |
| [`product/TRANSFORMATION_PLAN.md`](product/TRANSFORMATION_PLAN.md) | **Proposed** product transformation plan (2026-11-26): evidence-based audit, positioning and wedge, module register with phases, skill-signal ledger, import strategy, architecture evolution, roadmap P0 to P3 and first slices TS-01 to TS-14, decisions TPD-01 to TPD-10. Owns the reasoning; work items are tracker rows T-021 to T-033. |
| [`product/IDEAL_STATE_GAP_ANALYSIS.md`](product/IDEAL_STATE_GAP_ANALYSIS.md) | **Proposal, not authoritative** (2026-12-10): ten production-critical capabilities compared as current verified state, documented state and a suggested ideal state, each with decision status Proposed. First pass only; the areas it did not analyse are listed in the file. |
| [`reports/FEATURE_PLAN_2026-10-21.md`](reports/FEATURE_PLAN_2026-10-21.md) | Proposed releases, sprint goals and explicit decision gates. |
| [`governance/IDENTIFIER_CROSSWALK.md`](governance/IDENTIFIER_CROSSWALK.md) | Source-qualified inventory of existing ADR, GAP, feature, business-rule and journey identifiers. Citation map only; not a new ID allocator or owner register. |
| [`governance/IMPLEMENTATION_TRACKER.md`](governance/IMPLEMENTATION_TRACKER.md) | Living tracker: work items with priority, status, evidence and next action, the current test baseline, and how to resume. |

### Decisions

Decisions are kept where they are made; this list is the index, not a copy.

| Kind | Where |
| --- | --- |
| Approved decisions | Decision register in [`ARCHITECTURE.md`](ARCHITECTURE.md); full text of ADR-015 to ADR-051 in [`engineering/DECISIONS.md`](engineering/DECISIONS.md), with an [ADR review](engineering/DECISIONS.md#adr-review-2026-11-30) of which are still accurate. ARCHITECTURE and SSOT both use ADR-001 to ADR-011/013 with different meanings (C-13): cite them with the file name |
| Product decisions TPD-01 to TPD-10 | [`product/TRANSFORMATION_PLAN.md` §16](product/TRANSFORMATION_PLAN.md#16-decisions-this-plan-records-and-what-needs-the-owner) |
| Intended architecture decisions | ADR-001 to ADR-013 in [`SSOT.md`](SSOT.md) |
| Unresolved documentation conflicts (including C-8 and C-22) | [`governance/GOVERNANCE.md`](governance/GOVERNANCE.md#documentation-conflicts-open-2026-10-21) and the conflict register in [`system-model/03-conflicts-conditions-audit.md`](system-model/03-conflicts-conditions-audit.md) |
| Open product decisions awaiting the owner | GitHub issues #44 to #50 and the `REQUIRES_APPROVAL` rows in [`governance/IMPLEMENTATION_TRACKER.md`](governance/IMPLEMENTATION_TRACKER.md) |
| Proposed (unratified) blueprint decisions | [`blueprint/09_REGISTERS/OPEN_DECISIONS_REGISTER.md`](blueprint/09_REGISTERS/OPEN_DECISIONS_REGISTER.md) |
| How past decisions were reached | [`history/PROJECT_HISTORY.md`](history/PROJECT_HISTORY.md) |

### User journeys

Documented target journeys: [`experience/JOURNEY_REGISTRY.md`](experience/JOURNEY_REGISTRY.md) (J-01 to J-28) and navigation in [`experience/APP_FLOW.md`](experience/APP_FLOW.md). Journeys proven by the e2e suite at `dd1a8cb` (frozen snapshot; the current e2e suite is in `tests/e2e/`), with the screens and endpoints each one exercised: [`mindmap/catalog/JOURNEY_GRAPHS.md`](mindmap/catalog/JOURNEY_GRAPHS.md) and [`mindmap/journeys/USER_JOURNEYS.md`](mindmap/journeys/USER_JOURNEYS.md).

## 6. Intended product blueprint

[`blueprint/`](blueprint/README.md) is a from-scratch definition of the intended product: 30 modules and about 1,144 features, with registers and intended-product mind maps. It is **not ratified**. Sections `00`, `01`, `03` to `08`, `10` and `11` are one file each; the 30 module specs stay one file per module in [`blueprint/02_MODULES/`](blueprint/02_MODULES/); the large registers stay one file each in [`blueprint/09_REGISTERS/`](blueprint/09_REGISTERS/), and the seven small ones are in [`OTHER_REGISTERS.md`](blueprint/09_REGISTERS/OTHER_REGISTERS.md).

## 7. Reports (dated snapshots)

Each report is a point-in-time record. Even reports dated the same day can describe different source revisions; current code and the implementation inventory govern factual conflicts.

| [`reports/REPOSITORY_PRODUCT_AUDIT_2026-12-20.md`](reports/REPOSITORY_PRODUCT_AUDIT_2026-12-20.md) | 2026-12-20 | Repository/product audit at main `d631536`: current product, journeys, architecture, design system, persistence, security, test evidence, governance and owner-gated production blockers. |

Reading and editing rules for this folder: [`reports/README.md`](reports/README.md).

| Document | Date | Contents |
| --- | --- | --- |
| [`reports/FEATURE_STATUS_2026-10-21.md`](reports/FEATURE_STATUS_2026-10-21.md) | 2026-10-21 | **Historical.** Provisional inventory of 173 features; semantic acceptance and runtime coverage limits are explicit. Was read by the mind map generator (removed 2026-12-21). |
| [`reports/FEATURE_PLAN_2026-10-21.md`](reports/FEATURE_PLAN_2026-10-21.md) | 2026-10-21 | Plan that follows from the status cross-check. |
| [`reports/FEATURE_TRACEABILITY_MATRIX.md`](reports/FEATURE_TRACEABILITY_MATRIX.md) | 2026-10-22 | The 173 features traced to code and tests. |
| [`reports/IMPROVEMENT_PROGRAM_2026-10-10.md`](reports/IMPROVEMENT_PROGRAM_2026-10-10.md) | 2026-10-10 | Improvement program and open risks. |
| [`reports/AUDITS_2026-10.md`](reports/AUDITS_2026-10.md) | 2026-10-03 to 10-23 | Every October audit, oldest first: production audit (verdict: not ready), final validation, maintenance audit, E2E audit, master repository audit, payment audit, Stripe and Supabase audit. |
| [`reports/REPOSITORY_STATE_2026-10.md`](reports/REPOSITORY_STATE_2026-10.md) | 2026-10-22 to 10-23 | Architecture and durability review, git and issue reconciliation, release scope and backlog, and the second-pass re-audit with live Stripe/Supabase release gates. |
| [`reports/DOCUMENTATION_AUDIT_2026-12-22.md`](reports/DOCUMENTATION_AUDIT_2026-12-22.md) | 2026-12-22 | Repository-wide documentation audit at `58ab2c7d`: contradiction register, merges, code-versus-document gaps, validation and open owner decisions. |
| [`reports/DOCUMENTATION_REMEDIATION_2026-12-19.md`](reports/DOCUMENTATION_REMEDIATION_2026-12-19.md) | 2026-12-19 to 12-22 | The 2026-12-19 documentation audit, its tracker, gap register and migration register, merged from five files; open rows mapped to their live owners. |
| [`reports/REMEDIATION_AUDIT_2026-12-08.md`](reports/REMEDIATION_AUDIT_2026-12-08.md) | 2026-12-08 | Reconciliation against `main` at `22313ef`: corrected audit claims, current release blockers, durable-vs-ephemeral boundaries, source-derived erasure inventory counts and owner-gated remediation sequence. |
| [`reports/SPECIALIST_COUNCIL_2026-12-02.md`](reports/SPECIALIST_COUNCIL_2026-12-02.md) | 2026-12-02 | Specialist council review at `7e524a9` of a second external audit: claims checked against code, gaps GAP-227 to GAP-232, owner decisions D1 to D7, erasure acceptance criteria, test plan, release checklist. |
| [`reports/ENGINEERING_AUDIT_2026-12-02.md`](reports/ENGINEERING_AUDIT_2026-12-02.md) | 2026-12-02 | Engineering audit at `3e7220a`: route and authorization sweep, privacy findings reproduced in a test harness (GAP-217 to GAP-224), GAP-041 narrowed, web-to-API coverage, AI and test gaps. |
| [`reports/COUNCIL_AUDIT_2026-12-01.md`](reports/COUNCIL_AUDIT_2026-12-01.md) | 2026-12-01 | Council audit at `442c50e`: new findings with dispositions, feature and release decisions, fixes for GAP-050 and GAP-005, independent reviews, release-readiness verdict. |
| [`reports/DOCS_AUDIT_2026-11-30.md`](reports/DOCS_AUDIT_2026-11-30.md) | 2026-11-30 | Documentation-first audit at `466ba74`: inventory and disposition of every document, fresh test evidence, feature reconciliation, quality and change report. Gaps and roadmap are in [`governance/GAP_REGISTER.md`](governance/GAP_REGISTER.md). |
| [`reports/AI_ECOSYSTEM_AUDIT_2026-12-09.md`](reports/AI_ECOSYSTEM_AUDIT_2026-12-09.md) | 2026-12-09 | Audit of the AI tooling around this repository: inventory, measured Codex-finding baseline (41 PRs), root causes, evaluation protocol, and what needs the owner. Gaps: GAP-262 to GAP-269. |
| [`reports/FREE_FOR_DEV_REVIEW_2026-11-27.md`](reports/FREE_FOR_DEV_REVIEW_2026-11-27.md) | 2026-11-27 | Free for Developers list: all 56 categories judged for TalentSphere; evidence for ADR-030 and ADR-031 in [`engineering/DECISIONS.md`](engineering/DECISIONS.md). Moved from `engineering/` on 2026-12-16 (D4). |
| [`reports/DOC_DEDUP_2026-11-25.md`](reports/DOC_DEDUP_2026-11-25.md) | 2026-11-25 | Paragraph- and section-level duplicate scan of every Markdown file, the duplicate-resolution matrix, contradictions, and the doc-to-code sync edits. |
| [`reports/DOC_DISPOSITION_2026-12-15.md`](reports/DOC_DISPOSITION_2026-12-15.md) | 2026-12-15 | One disposition per tracked Markdown file (221), duplication measurements, files other code reads by path, and the owner decisions D1 to D7 before any archive, merge or removal. Proposal only: nothing was moved. |
| [`reports/D1_ARCHIVE_DECISION_2026-12-15.md`](reports/D1_ARCHIVE_DECISION_2026-12-15.md) | 2026-12-15 | Decision brief for D1: options, evidence and a per-file ledger for keeping or removing `archive/target-blueprint`. Recommendation only; nothing was moved. |
| [`reports/MANUAL_JOURNEY_AUDIT_2026-12-15.md`](reports/MANUAL_JOURNEY_AUDIT_2026-12-15.md) | 2026-12-15 | First slice of a manual journey audit at `62bbda4` (in-memory storage, scripted browser sessions): authentication, recruiter-to-candidate application lifecycle and job and application authorization. No defects found; lists what was not tested or is blocked. |
| [`reports/AUDIT_EVIDENCE_2026-10-21.md`](reports/AUDIT_EVIDENCE_2026-10-21.md) | 2026-10-21 | Evidence ledger (173 features, 248 rules, 28 journeys, routes, migrations and dated tests), converted from JSON to tables; continues in [part 2](reports/AUDIT_EVIDENCE_2026-10-21_PART2.md). |

## 8. Archive

The archive is frozen and not current; rules and contents: [`archive/README.md`](archive/README.md).

| Document | Contents |
| --- | --- |
| [`archive/target-blueprint/README.md`](archive/target-blueprint/README.md) | The earlier greenfield redesign blueprint (former `Yash_Final_Project_Document/`), one file per numbered section (`00` to `30` and `99`; large sections in parts). CSV, JSON and YAML became Markdown. Its content was mined into `blueprint/`. |
| [`history/PROJECT_HISTORY.md`](history/PROJECT_HISTORY.md) | Agent conceptual model, execution memory and audit log (former `BRAIN/`), and the 2026-10-21 maintenance plan. |
| [`history/AGENT_TEAMWORK_2026-10.md`](history/AGENT_TEAMWORK_2026-10.md) | The 116 Markdown working files of the October 2026 multi-agent audit (former `.agents/teamwork/`), byte for byte; its scripts and JSON output are in [`AGENT_TEAMWORK_2026-10_DATA.md`](history/AGENT_TEAMWORK_2026-10_DATA.md). |
| [`history/DOCUMENTATION_PHASE_STATUS.md`](history/DOCUMENTATION_PHASE_STATUS.md) | The unratified documentation-remediation plan of 2026-12-13 (specification, file-by-file plan, gates, open owner decisions, checkpoints to 2026-12-15). Moved from `governance/` on 2026-12-16 (owner decision D3); a record, not current governance. |
| [`archive/REMOVED_FILES.md`](archive/REMOVED_FILES.md) | Every path removed on 2026-11-25 and where its content is now, with the commit to restore from. |

## 9. Agent and tooling instructions

| Document | Purpose |
| --- | --- |
| [`../AGENTS.md`](../AGENTS.md) | Shared repository policy and authority for scope, permissions, risk, review and reporting. |
| [`../CLAUDE.md`](../CLAUDE.md) | Claude Code adapter; imports `AGENTS.md` and adds Claude-specific context and tool behavior. |
| [`../GEMINI.md`](../GEMINI.md) and [`../.gemini/settings.json`](../.gemini/settings.json) | Gemini CLI adapter and context discovery; `context.fileName` loads root and nested `AGENTS.md` plus `GEMINI.md`. |
| [`../.github/copilot-instructions.md`](../.github/copilot-instructions.md) | GitHub Copilot adapter; delegates shared policy to `AGENTS.md`. |
| [`../.cursor/rules/repository.mdc`](../.cursor/rules/repository.mdc) | Cursor always-applied adapter; delegates shared policy to `AGENTS.md`. |
| [`../.github/workflows/codex-review.yml`](../.github/workflows/codex-review.yml) | Requests Codex review and retries on silence; exact-head state is verified separately by the trusted gate. |
| [`../.github/workflows/claude-fallback-review.yml`](../.github/workflows/claude-fallback-review.yml) | Read-only Claude fallback only after an explicit Codex usage-limit signal; uploads an exact PR/head/base result artifact. |
| [`../scripts/verify-claude-fallback-artifact.sh`](../scripts/verify-claude-fallback-artifact.sh) | Verifies the artifact belongs to a successful run of the trusted default-branch fallback workflow. |
| [`../.github/workflows/agent-review-gate.yml`](../.github/workflows/agent-review-gate.yml) | Verifies Codex or trusted fallback evidence for the exact PR head/base; runs from the trusted default-branch `workflow_run` event (not `pull_request_target`) and must be a required check under the active main ruleset. |
| [`../.claude/commands/reticle.md`](../.claude/commands/reticle.md) | Optional `/reticle` procedure for relevant browser verification; setup remains optional and risk-gated. |
| `../.claude/skills/` and `../.agents/skills/` | Tool-native skill locations; `.agents/skills/` is canonical and `.claude/skills/` is a checked mirror. |

## Conventions

- Each definition lives in one canonical document. Other documents link to it rather than copying it (see [`governance/GOVERNANCE.md`](governance/GOVERNANCE.md) §2).
- Every project document is Markdown. Put human-readable diagrams and maps in fenced Mermaid blocks inside the relevant `.md` file; do not add standalone documentation `.mmd` or `.svg` files or rendered diagram exports. Machine-readable graph data (JSON, CSV, DOT), application assets, `.env.example` and configuration may retain formats required by their consumers.
- Before adding a document, inspect the canonical set and update an existing owner by default. A new file needs a distinct durable purpose, audience/ownership/lifecycle or fixed-path requirement; justify it and add its index/navigation link in the same change.
- Dated report filenames carry their date. Undated files are living documents.
- A merged file starts with a status block and a table of the former files it holds; each former file is a section under its original title. Old links resolve through [`archive/REMOVED_FILES.md`](archive/REMOVED_FILES.md).
- Markdown tables are written without column-alignment padding (`| a | b |`, delimiter `| --- | --- |`). Padding renders the same but once made up a third of the canonical files' bytes; `docs/` is outside the Prettier check, so nothing re-adds it.
- Paths read by tests, code comments or CI, or cited by the frozen mind-map snapshot, keep their exact names: `PRICING.md`, `system-model/01`, `02`, `06`, `quality/*`, `engineering/API_CONTRACTS.md`, `CODE_STYLE.md`, `experience/*`, `registries/*`, `reports/FEATURE_STATUS_2026-10-21.md`, `reports/IMPROVEMENT_PROGRAM_2026-10-10.md` and this file.
- On 2026-10-21, copies of SSOT sections that had drifted were replaced with pointers: the workflow sections of the former `WORKFLOWS_AND_BUSINESS_RULES.md`, `engineering/DATABASE.md` §15–§22 and §31–§32, and `experience/UI_UX_DESIGN_SYSTEM.md` Appendix D. Their content is canonical in [`SSOT.md`](SSOT.md).

## Documentation audits

- **2026-10-23:** the [file-by-file inventory](system-model/01-inventory-and-coverage.md#file-by-file-documentation-classification) classified every tracked Markdown document then; four redundant files were consolidated (197 to 193).
- **2026-11-25:** one documentation home. `PRODUCT_BLUEPRINT/` moved to `docs/blueprint/` (106 files to 49), `Yash_Final_Project_Document/` to `docs/archive/target-blueprint/` (246 files to 40), `BRAIN/` into `docs/history/`, and the rest of `docs/` went from 50 files to 32. The tool output in `graphify-out/` (127 files) and the empty Obsidian vault in `TalentSphere/` were deleted. See [`archive/REMOVED_FILES.md`](archive/REMOVED_FILES.md).
- **2026-11-26 (one folder):** the last documents outside `docs/` moved in with `git mv`, history kept: `ARCHITECTURE.md` and `SSOT.md` from the root to `docs/`, `project-mindmap/` to `docs/mindmap/` (its generator scripts now write there), and `supabase/hosted/README.md` to `engineering/HOSTED_SUPABASE.md`. Links were rewritten; the files that must stay where a tool reads them are listed under [Layout](#layout). Dated reports, history and archive text keep the old names as written at the time.
- **2026-11-26 (owner-approved cuts):** the 2 MB `reports/DOC_DEDUP_2026-11-25_GROUPS.md` appendix was retired, and the mind map catalog's 137 module pages became 9 files, one per application (in parts when large). Logged in [`archive/REMOVED_FILES.md` §7](archive/REMOVED_FILES.md#7-retired-or-folded-on-2026-11-26-owner-approved-cuts) and [`reports/DOC_DEDUP_2026-11-25.md` §12](reports/DOC_DEDUP_2026-11-25.md#12-owner-approved-cuts-2026-11-26).
- **2026-11-26 (fourth round, by reading):** superseded records moved out of living documents into [`history/PROJECT_HISTORY.md`](history/PROJECT_HISTORY.md): `system-model/MASTER_SYSTEM_MODEL.md` (a hand-built 2026-11-10 graph, now replaced by the generated `project-mindmap/`), the greenfield source reconciliation from `governance/GOVERNANCE.md`, and `engineering/TARGET_ARCHITECTURE.md` §11 (an older copy of SSOT §12.6 to §12.12). Stale statements fixed in `README.md`, `quality/TESTING.md`, `system-model/02-flows.md` and the `GOVERNANCE.md` authority list. See [`reports/DOC_DEDUP_2026-11-25.md` §11](reports/DOC_DEDUP_2026-11-25.md#11-fourth-round-by-reading).
- **2026-11-25 (third round):** the 130 files in `.agents/teamwork/` became two history files, `engineering/PROJECT_MAINTENANCE.md` became §10 of `quality/OPERATIONS.md`, and the canonical set above was mapped. Documentation files went from 429 to 313 with 0 broken relative links. Per-file inventory and classification: [`reports/DOC_DEDUP_2026-11-25.md` §10](reports/DOC_DEDUP_2026-11-25.md#10-third-round-inventory-and-consolidation).
- **2026-11-25 (second pass):** paragraph-level duplicate scan and doc-to-code sync; the copies of the feature and business-rule registries in `system-model/MASTER_SYSTEM_MODEL.md` §4 and §5 were replaced with links. See [`reports/DOC_DEDUP_2026-11-25.md`](reports/DOC_DEDUP_2026-11-25.md).
- **2026-11-30 (documentation-first audit):** every document inventoried and checked against the code at `466ba74`, with build, typecheck, lint and all test suites run fresh. Canonical docs corrected (API index now 298 of 298 routes, database with ER diagram, security controls as built, operations, testing, app flow, architecture diagrams, ADR review, tracker); the mind map regenerated with the split route modules; new [`governance/GAP_REGISTER.md`](governance/GAP_REGISTER.md) and [`reports/DOCS_AUDIT_2026-11-30.md`](reports/DOCS_AUDIT_2026-11-30.md). No document deleted.


## Agent instructions and governance

[Repository-root AGENTS.md](../AGENTS.md) is the shared authority for permissions, risk classes, approval, validation and merge rules. Nested instructions are additive only. Host adapters, skills, reviewer prompts and automation must link to that root policy; they do not establish separate authority.

| Scope / consumer | Canonical instruction or entrypoint |
| --- | --- |
| API, web and worker | [apps/api/AGENTS.md](../apps/api/AGENTS.md); [apps/web/AGENTS.md](../apps/web/AGENTS.md); [apps/worker/AGENTS.md](../apps/worker/AGENTS.md) |
| Shared packages and tests | [contracts](../packages/contracts/AGENTS.md); [domain](../packages/domain/AGENTS.md); [tests](../tests/AGENTS.md); [SQL migrations](../supabase/migrations/AGENTS.md) |
| Host adapters | [Claude](../CLAUDE.md); [Gemini](../GEMINI.md); [Copilot](../.github/copilot-instructions.md); [Cursor](../.cursor/rules/repository.mdc) |
| Claude specialists and commands | [QA reviewer](../.claude/agents/qa-reviewer.md); [security reviewer](../.claude/agents/security-reviewer.md); [Reticle command](../.claude/commands/reticle.md) |
| Canonical skills | [autonomous engineering](../.agents/skills/autonomous-engineering/SKILL.md); [autofix](../.agents/skills/autofix/SKILL.md); [CodeRabbit review](../.agents/skills/code-review/SKILL.md), including [auth recovery](../.agents/skills/code-review/references/auth-recovery.md) and [CLI workflows](../.agents/skills/code-review/references/cli-workflows.md) |
| Tool configuration | [Claude settings](../.claude/settings.json); [Gemini settings](../.gemini/settings.json); Claude skill mirrors are under ../.claude/skills/ and must remain byte-identical to .agents/skills/. |
| Trusted workflows | [agent governance](../.github/workflows/agent-governance.yml); [review gate](../.github/workflows/agent-review-gate.yml); [Codex review](../.github/workflows/codex-review.yml); [Claude fallback](../.github/workflows/claude-fallback-review.yml); [Gateway fallback](../.github/workflows/gateway-fallback-review.yml); [ready after CI](../.github/workflows/ready-after-ci.yml) |
| Structural validator and review policy | [agent governance validator](../scripts/validate-agent-governance.mjs); [CODE_REVIEW_SPEC](engineering/CODE_REVIEW_SPEC.md); [GOVERNANCE](governance/GOVERNANCE.md) |
| Agent system design and dated records | [autonomous-engineering design](engineering/AUTONOMOUS_ENGINEERING_SYSTEM.md); [October teamwork history](history/AGENT_TEAMWORK_2026-10.md) and [extracted data](history/AGENT_TEAMWORK_2026-10_DATA.md); [December AI ecosystem audit](reports/AI_ECOSYSTEM_AUDIT_2026-12-09.md). Historical reports preserve their original context; root AGENTS.md remains the current policy. |

The validator enforces root-policy links, scoped instruction indexing, sibling Claude adapters, canonical/mirror equality and read-only reviewer limits. Semantic consistency remains a contextual review responsibility; the validator does not use similarity heuristics or claim to prove that no semantic contradiction exists.

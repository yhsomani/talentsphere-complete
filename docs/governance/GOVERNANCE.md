# TalentSphere — GOVERNANCE.md v6.0

## 1. Authority

`SSOT.md` = canonical project intent and system definition.

Supporting documents specialize (current homes; see the [canonical set](../INDEX.md#canonical-set)):

- PRD (`docs/product/PRD.md`) = product/business;
- TRD = technical requirements, now part of `docs/engineering/TARGET_ARCHITECTURE.md`;
- ARCHITECTURE (`docs/ARCHITECTURE.md`) = architecture as built, the enforceable current state;
- TARGET_ARCHITECTURE (`docs/engineering/`) = intended architecture;
- UI/UX (`docs/experience/UI_UX_DESIGN_SYSTEM.md`) = visual/interaction;
- SECURITY (`docs/quality/SECURITY.md`) = security/privacy/AI/assessment;
- TESTING (`docs/quality/TESTING.md`) = verification;
- FEATURE_REGISTRY (`docs/registries/`) = features; the generated feature catalog (`docs/mindmap/catalog/FEATURE_CATALOG.md`) = the decomposition and status;
- APP_FLOW and JOURNEY_REGISTRY (`docs/experience/`) = application journeys;
- WORKFLOWS_AND_BUSINESS_RULES = behavioral corpus, now the second half of `docs/registries/BUSINESS_RULE_REGISTRY.md`;
- IMPLEMENTATION_PLAN = execution order, now a section of this file; live work items are in `IMPLEMENTATION_TRACKER.md`;
- AGENTS = coding-agent operation;
- CODE_STYLE = engineering conventions;
- DATABASE/API = current storage and HTTP references; target registers remain in SSOT;
- BRAIN = conceptual model, now `docs/history/PROJECT_HISTORY.md`.

### Authority classification

The ownership list above determines where a subject is defined. Its authority class determines how the material may be used; a class does not create a second owner.

| Class | Use | Governing source / limit |
|---|---|---|
| `APPROVED_REQUIREMENT` | Ratified product requirements, business rules and acceptance contracts. | SSOT and its approved specialist sources; approval must be explicit for the relevant scope. |
| `AS_BUILT_EVIDENCE` | What checked-in source, migrations, configuration or measured environments demonstrate. | ARCHITECTURE and exact-source/test/deployment evidence; it describes reality and does not silently amend product intent. |
| `DECISION_RECORD` | A decision with rationale, alternatives, consequences, owner and status. | The owning ADR/decision record; only an accepted decision authorizes the scope it states. Proposed records do not authorize implementation. |
| `EXECUTION_STATE` | Work-item state, next action and completion evidence. | IMPLEMENTATION_TRACKER and the live GitHub issue/PR; execution state is not product approval. |
| `GAP_OR_RISK` | A verified or qualified deficiency, uncertainty or risk. | GAP_REGISTER / SECURITY / relevant risk owner; a finding does not itself authorize a product or phase change. |
| `PROPOSAL` | Unratified target architecture, blueprint, roadmap option or recommendation. | Target documents and blueprint; no implementation authority until an explicit owner decision ratifies the exact scope. |
| `GENERATED` | Reproducible catalogues, maps, summaries and machine-generated views. | Generator and input sources own the meaning; generated output cannot override its inputs. |
| `HISTORICAL` | Dated audit, report, previous decision or retained source record. | Provenance only; it cannot be presented as current verified state without revalidation. |

A document may contain material with different statuses. Do not infer approval from its location, version, size, apparent completeness or a green CI run. The metadata pilot and approval rules are specified in [DOCUMENTATION_PHASE_STATUS.md](DOCUMENTATION_PHASE_STATUS.md); metadata is not a substitute for an explicit owner decision.

## 2. No Duplication

A definition belongs in one canonical place. Other documents reference it.

### Identifier ownership and citation

Identifiers remain owned by their existing canonical registers. The [identifier crosswalk](IDENTIFIER_CROSSWALK.md) inventories the current source-qualified families and numeric collisions; it does not allocate IDs or authorize renumbering.

- Use `F-*` from FEATURE_REGISTRY, `BR-*` from BUSINESS_RULE_REGISTRY, and `J-*` from JOURNEY_REGISTRY.
- Qualify colliding decision IDs as `SSOT ADR-nnn` or `ARCHITECTURE ADR-nnn`. Full decision text remains in DECISIONS.md where indexed.
- Inside SSOT, qualify intent gaps as `SSOT GAP-nnn`. Outside SSOT, bare `GAP-nnn` refers to GAP_REGISTER.md; use `GAP_REGISTER GAP-nnn` where the source could be unclear.
- Preserve the existing BR-01..BR-35 display format and all other legacy spellings until the owner resolves C-9. Do not zero-pad, alias, merge, reuse or globally renumber identifiers by automation.
- Target-blueprint IDs such as `FEAT-*`, `BR-T*` and `ADR-T*` remain distinct, unratified proposal identities. They are not aliases for current registry IDs.

The ADR and GAP collisions remain open owner decisions (C-13 and C-23). Source qualification makes a citation interpretable; it does not resolve the underlying policy or semantic conflict.

## 3. Change classes

C1–C7 are retained as legacy categories for traceability. For coding-agent work, use the mapping in SSOT §24.8.2 and the authoritative R0–R4 permission/approval policy in the repository-root AGENTS.md. The actual risk depends on the change's impact, not its label alone.

Do not infer a fixed number of human approvals from C1–C7. The owner sets required reviewers and merge rules through GitHub rulesets and branch protection. No category authorizes an agent to approve or merge. Every SQL migration is R3; production/destructive execution is R4.

## 4. Traceability

```text
Business outcome
→ User need / persona
→ Journey
→ Feature
→ Approved requirement or canonical feature contract
→ Business rule (when applicable)
→ Acceptance criterion
→ Data / API / event / permission boundary
→ Implementation reference
→ Test assertion
→ Exact-run evidence
→ Release decision
```

The existing owners supply these links: SSOT/PRD and detailed feature contracts for intent; FEATURE_REGISTRY for feature identity and dependencies; BUSINESS_RULE_REGISTRY for rule identity and text; JOURNEY_REGISTRY for journeys; API/DATABASE and security documents for technical boundaries; source symbols for implementation; TESTING and the test suite for verification; and dated CI/deployment evidence for outcomes.

A relationship that does not apply must be marked `NOT_APPLICABLE` with a reason. Do not invent a requirement, acceptance, or test ID to fill a blank. A route, screen, test filename or passing parent journey is not evidence that every business rule on that path passed. Generated catalog values such as `PATH_LEVEL` remain distinct from criterion-level `VERIFIED`.

A generated traceability view may join these sources, but must identify its inputs and exact source commit. It is an output, not a new manually maintained feature, rule, requirement, or evidence register.

The current generated `docs/mindmap/quality/TRACEABILITY_MATRIX.csv` links journeys, generated feature/screen/component/interaction/API/rule/service/database/test IDs. It has no functional-requirement or acceptance-criterion IDs; its rows are technical associations, not proof of requirement coverage. Its execution data is sourced from the dated `EXECUTION_RESULTS.json` snapshot (`e2fac96`, 2026-12-09), not a live test run. Preserve this limitation until a requirement/acceptance owner and source model are approved.

## 5. Status

Feature status is four independent dimensions. The model below is the target interpretation; existing labels and owners remain in place until each record has been mapped without losing its history.

| Dimension | Target values | Existing source and limitation |
|---|---|---|
| Requirement maturity | `PROPOSED`, `DRAFT`, `APPROVED`, `REJECTED`, `SUPERSEDED` | SSOT and approved product/feature contracts. Approval is scoped and explicit; there is not yet one normalized field on every feature. |
| Implementation | `NOT_STARTED`, `IN_PROGRESS`, `PARTIAL`, `IMPLEMENTED`, `NOT_APPLICABLE` | As-built source evidence and the generated feature catalogue. FEATURE_REGISTRY owns identity/dependencies, not implementation status. |
| Verification | `UNTESTED`, `PARTIALLY_VERIFIED`, `VERIFIED`, `FAILED`, `BLOCKED` | TESTING and generated catalog classifications. Preserve `ASSERTION_VERIFIED` / `VERIFIED`, `PATH_LEVEL`, `NOT_RUN`, `FAILING`, and `UNKNOWN` as distinct evidence states. |
| Release readiness | `BLOCKED`, `ELIGIBLE`, `RELEASED`, `WITHDRAWN` | Requires explicit release criteria, approvals, and environment-specific deployment evidence. No current document is a complete normalized per-feature release register. |

Existing feature lifecycle labels (`PLANNED`, `IN DEVELOPMENT`, `IMPLEMENTED`, `VERIFIED`, `RELEASED`) and side states (`BLOCKED`, `DEPRECATED`, `REJECTED`) are retained. IMPLEMENTATION_TRACKER has task statuses (`DISCOVERED` through `REQUIRES_APPROVAL`); the generated catalogue separately reports implementation and verification. These vocabularies must not be conflated or bulk-replaced.

Status invariants:

- `APPROVED` does not mean implemented; `IMPLEMENTED` does not mean verified.
- `IMPLEMENTED` requires a current source reference, not documentation prose alone.
- `VERIFIED` requires passing assertion-level evidence for every applicable acceptance criterion on the exact source revision. `PATH_LEVEL` is not criterion-level verification.
- `ELIGIBLE` requires the applicable release criteria and required approvals. It is not a deployment claim.
- `RELEASED` requires a deployment/release record for the named environment and version.
- A rejected, superseded, deprecated or withdrawn item cannot be reported as an active verified capability.
- Do not create a second feature-status JSON registry. A generated report may project the four dimensions only from the canonical source records and evidence.

## 6. Documentation Sync

Any change that alters canonical behavior must update the relevant artifact in the same change set.

For source-derived claims, record the exact source commit and the relevant test/CI/deployment run. A historical run may be retained as provenance but cannot certify a newer revision. Metadata fields such as `approval_status` and `source_commit` are evidence labels, not automatic approvals; do not mass-require YAML frontmatter on legacy documents before the metadata pilot and migration rules are approved.

### Ownership and review triggers (recorded 2026-12-14)

This subsection extends section 6; it creates no new process or register.

**Owners that are on record.** `.github/CODEOWNERS` assigns `@yhsomani` to `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` and every nested copy, `.claude/`, `.gemini/`, `.cursor/`, `.github/workflows/`, `supabase/migrations/`, `docs/engineering/CODE_REVIEW_SPEC.md`, `scripts/validate-agent-governance.mjs`, the Claude-fallback verifier and its test, `skills-lock.json` and `.github/CODEOWNERS` itself. No other document path has a CODEOWNERS entry. Accountable roles for the remaining canonical documents are an open owner decision ([`DOCUMENTATION_PHASE_STATUS.md` section 7](DOCUMENTATION_PHASE_STATUS.md#7-owner-decisions-that-must-remain-open)); none is assumed here.

**What an agent or author must update with the change** (each row is an existing rule restated as a trigger; the owning document keeps the detail):

| When this changes | Update in the same change set | Source of the rule |
| --- | --- | --- |
| A GAP row is added or removed | The gap counts and ranges in `scripts/docs_governance.py` and its unit test, and the matching lines in `IDENTIFIER_CROSSWALK.md`. The validator fails on a changed GAP count that is not updated. | `scripts/docs_governance.py` (`EXPECTED_COUNTS`) |
| A tracker (`T-nnn`) row is added | The T-row count lines in `IDENTIFIER_CROSSWALK.md`. Whether the validator enforces this was not checked; earlier changes updated both. | `IDENTIFIER_CROSSWALK.md` |
| Behaviour a canonical document describes | That document, the relevant tracker or gap rows, and the index entry if the document set changes. | Section 6 above; `AGENTS.md` "Engineering requirements" |
| A route, migration or other counted fact | Re-measure and add a dated measurement; do not overwrite the earlier dated figure. Counts are dated snapshots. | `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md` numeric-claims check |
| A document is superseded, merged or moved | Keep it, link the replacement, and record the path in `archive/REMOVED_FILES.md`. Nothing is deleted because it was mapped. | `INDEX.md` Conventions (merged files keep a status block and an entry in `archive/REMOVED_FILES.md`); section 7 only says prior editions cannot override canonical decisions. "Nothing is deleted because it was mapped" is this programme's own rule, not an existing one. |
| Two sources disagree | Add or extend a conflict row in the open-conflicts list; do not choose a side. The owner decides. | Section 1; `INDEX.md` "Authority order" |
| A relationship or claim has no source | Label it as an inference or open question, not a fact, using the SSOT evidence classes. | `SSOT.md` "Evidence classes" |
| A generated file is wrong | Fix the source or the generator through its own change and regenerate. Do not edit the generated file by hand. | `mindmap/DOCUMENTATION_MAP.md` section 5 |
| An agent entry file or adapter changes | Owner approval where CODEOWNERS covers the path (`.claude/`, `.gemini/`, `.cursor/`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, nested copies; `.github/copilot-instructions.md` and `.agents/` have no entry), and keep `AGENTS.md` within the 8 KB budget that `scripts/validate-agent-governance.mjs` enforces. | `.github/CODEOWNERS`; `AGENTS.md` |

**Review cadence.** None is ratified, so none is stated. A relationship is reviewed when the row above that covers it fires; a calendar cadence needs an owner decision.

## 7. Historical Material

Prior editions are evidence/provenance only. They cannot override current canonical decisions.

---

## TalentSphere — GAP_ANALYSIS.md v6.0

_Former file: `docs/governance/GAP_ANALYSIS.md`._

### Important reality

This register was written against the 2026-09-24 greenfield baseline. The repository now contains an implemented API, web shell, domain package and worker; current implementation status is recorded in [`docs/reports/FEATURE_STATUS_2026-10-21.md`](../reports/FEATURE_STATUS_2026-10-21.md). The gaps below are design and decision gaps; the verification gaps are still open.

### Resolved gaps

| Gap                                           | Resolution                                              |
| --------------------------------------------- | ------------------------------------------------------- |
| Direct table API vs domain API ambiguity      | Browser uses application API for domain mutations       |
| AI platform late in roadmap                   | Gateway/policy foundation moved to Phase 0              |
| Oversized shared kernel                       | Shared kernel narrowed to true cross-cutting primitives |
| 173 features treated as implementation target | Portfolio separated from GA scope                       |
| Consumer AI subscription assumption           | Explicitly separated from API authorization             |
| Free AI cost ambiguity                        | Hard cost policy                                        |
| Assessment AI escape routes                   | Session-aware gateway enforcement                       |
| Candidate-level hiring prediction risk        | Reframed as governed/descriptive intelligence           |
| Hard-coded retention                          | Policy-driven                                           |
| Low cohort threshold                          | Conservative configurable suppression                   |
| Hash commitment called ZK                     | Corrected terminology; stable VC 2.0 target             |
| LinkedIn runtime dependency                   | Adapter-only                                            |
| Realtime as correctness                       | Advisory only                                           |
| Queue exactly-once confusion                  | Idempotent side effects                                 |
| Production-ready documentation claims         | Separate specification vs runtime readiness             |

### Remaining decision-gated gaps

- legal review for interview recording;
- final licensed market-data providers;
- media provider selection;
- institution legal/controller-processor model;
- pricing validation;
- optional proctoring decision;
- AI provider support matrix;
- regional compliance mappings.

### Verification gaps

These cannot be closed by documentation:

- executable implementation;
- deployment;
- security penetration evidence;
- accessibility conformance evidence;
- performance under target load;
- backup/restore drill;
- incident-response drill;
- AI evaluation results;
- assessment anti-cheat validation.

### Gap closure rule

For each remaining gap:

```text
Owner
→ evidence required
→ decision
→ implementation impact
→ test
→ acceptance
→ closure date
```

### Documentation conflicts (open, 2026-10-21)

Found during the documentation consolidation. Each needs an owner decision; none was resolved by assumption.

**Status of each row (read 2026-12-14; the heading keeps its 2026-10-21 date so existing links work).** Resolved or closed in the row itself: C-1 (text change; founder confirmation recorded as still wanted), C-6, C-7, C-8 (ADR-028), C-10, C-11, C-12, C-14 (ADR-017), C-22 (ADR-029). No decision needed: C-4. Factual correction made, acceptance still open: C-15. Still open, as an owner decision or a verification not yet done: C-2, C-3, C-5, C-9, C-13, C-16, C-17, C-18, C-20, C-21, C-23. C-19 has no row (see the [identifier crosswalk](IDENTIFIER_CROSSWALK.md#71-unallocated-numbers-and-neighbouring-series-2026-12-14)). This summary adds no decision.

| #    | Conflict                                                         | Sources                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Evidence                                                                                                                                                                                                                                                                                                                                                                            | Owner decision needed                                                                                                                                                                                                                                         |
| ---- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C-1  | `SSOT.md` status said GREENFIELD / 0% verified                   | `SSOT.md` lines 5, 4192, 5675; `FEATURE_REGISTRY.md` line 5                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Resolved 2026-10-21 as a C1 text change (`GOVERNANCE.md` §3): status lines now cite the code-checked cross-check. No intent changed. SSOT body still describes the target system                                                                                                                                                                                                    | Founder: confirm the C1 change, or revert it                                                                                                                                                                                                                  |
| C-2  | Feature maturity counts                                          | Current audit and evidence ledger at source `a771a87b`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 6 implemented-unverified, 87 partial, 1 broken/regressed, 75 provisionally not implemented, 4 deprecated/not recommended. No feature newly certified end-to-end verified. Earlier 16/78/75, 47 and 51 counts are superseded                                                                                                                                                         | Complete semantic acceptance and journey verification; do not use inventory coverage as release approval                                                                                                                                                      |
| C-3  | Test counts and scope                                            | Current audit at source `a771a87b`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Executed: 1,172 Vitest assertions in 115 files, 5 migration-helper tests, ten non-emitting TypeScript project checks. Lint failed on seven files. Existing built workspace dependencies were reused. PostgreSQL and browser suites were not run                                                                                                                                     | Fresh build, database and browser verification remain required; protected-file restrictions apply                                                                                                                                                             |
| C-4  | SQL migration count                                              | Former index (41), README (46), `supabase/migrations/`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | 51 `.sql` files on 2026-10-21                                                                                                                                                                                                                                                                                                                                                       | None; README and index now use 51                                                                                                                                                                                                                             |
| C-5  | Intended stack vs built stack                                    | `SSOT.md`, `docs/engineering/TARGET_ARCHITECTURE.md` (former `TRD.md`), `docs/engineering/DATABASE.md` (Supabase Auth, TanStack Query, Edge Functions, Stripe, RLS)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `docs/ARCHITECTURE.md` §20 and §24: HMAC sessions, plain React state, no provider SDKs                                                                                                                                                                                                                                                                                              | Whether the SSOT stack is still the target, or the built stack replaces it                                                                                                                                                                                    |
| C-6  | Registry status ownership                                        | FEATURE_REGISTRY Authority section                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Registry explicitly delegates implementation status to the current audit; it is an identity inventory                                                                                                                                                                                                                                                                               | Resolved by existing separation; keep one status tracker                                                                                                                                                                                                      |
| C-7  | Stray Obsidian vault                                             | `TalentSphere/` (`Welcome.md` is the Obsidian template; `create a link.md` is empty)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Personal vault config under `TalentSphere/.obsidian/`                                                                                                                                                                                                                                                                                                                               | Delete the folder or keep it as the user's own notes. **Resolved 2026-11-25:** the owner approved deleting it in the documentation consolidation (PR #90); see [`../archive/REMOVED_FILES.md`](../archive/REMOVED_FILES.md)                                   |
| C-8  | Salary and small-cell privacy threshold                          | `SSOT.md` HDN-026 and the privacy sections say k ≥10 by default; `BUSINESS_RULE_REGISTRY.md` BR-178 says k ≥5 for salary cells and BR-158 says k ≥5 for aggregated career data; SSOT also uses k ≥3 (line ~1890) and k ≥5 (line ~597, ~1300)                                                                                                                                                                                                                                                                                                                                                                                                                | Registry and SSOT disagree for salary data; SSOT is internally inconsistent                                                                                                                                                                                                                                                                                                         | Owner and legal set one salary threshold and the default **Resolved 2026-11-26 (ADR-028):** k ≥ 10 distinct people everywhere. Salary benchmarks enforce it in code; BR-135, BR-158 and BR-178 carry it; review aggregates stay parked until they enforce it. |
| C-9  | Rule reference formatting and semantic mismatch                  | Canonical registry BR-001..BR-248; SSOT feature prose                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Leading zeroes differ, but matching numbers do not prove matching meaning: SSOT F-01 calls BR-001 auth-required and BR-002 role-separation, while registry BR-01 governs job-posting roles and BR-02 application roles. SSOT explicitly declares out-of-range IDs stale and non-authoritative. Locator (2026-12-14): `SSOT.md` feature prose cites `BR-247..BR-254`, `BR-255..BR-262` and `BR-263..BR-268` for the reputation, recommendation and search features; BR-249 and above have no registry row, and BR-247 and BR-248 mean alumni rules                                                                                       | Reconcile each feature reference by canonical rule meaning. Do not create BR-249+ from historical prose or renumber code/tests as a formatting fix                                                                                                            |
| C-10 | Stale duplicate copies (resolved)                                | Removed on 2026-10-21. Also removed from `WORKFLOWS_AND_BUSINESS_RULES.md`: a second copy of its journeys, workflows and state machines (no unique lines), a second copy of the business-rule corpus, and the journey register (identical to `JOURNEY_REGISTRY.md`). The business-rule text was identical to `BUSINESS_RULE_REGISTRY.md` for all 248 rules, and its eight MIG rules were moved there. Earlier duplicates, verbatim-older copies of SSOT: `WORKFLOWS_AND_BUSINESS_RULES.md` §11–§26 and Appendices A–D (said 31 journeys and 246 rules), `DATABASE.md` §15–§22 and §31–§32 (said k ≥5 for salary cells), `UI_UX_DESIGN_SYSTEM.md` Appendix D | Diffs showed replacements only, no unique text. The one unique sentence in DATABASE moved to §4                                                                                                                                                                                                                                                                                     | None. J count is 28 in `JOURNEY_REGISTRY.md` and SSOT                                                                                                                                                                                                         |
| C-11 | Stale ignored document path (closed) | `.prettierignore` previously listed the deleted `FINAL_DOCUMENT_INDEX.md`; the stale entry was removed in the agent-governance remediation. | No remaining reference or protected-file restriction. | None. Closed by PR remediation. |
| C-12 | Reticle instruction duplication (closed) | Root CLAUDE.md is a short adapter importing AGENTS.md. AGENTS.md contains only the short optional browser-verification rule. `.claude/commands/reticle.md` is the single detailed, optional Reticle procedure; the duplicated setup paragraph and managed Reticle block are no longer present. | No competing Reticle instruction source remains. | None. Closed by the Claude adapter and browser-verification consolidation (2026-12-13; source: agent instruction audit 2026-12-13). |
| C-13 | ADR numbering                                                    | Three lists disagree. `TARGET_ARCHITECTURE.md` §11 (21.3) says ADR-001 is "Supabase Auth sole session authority" and ADR-003 is "50 canonical tables"; `docs/ARCHITECTURE.md` §26 says ADR-001 is "modular monolith" and ADR-004 is HMAC tokens. `SSOT.md` uses ADR-001 to 013; `docs/ARCHITECTURE.md` §21.3 says "Locked at 13" and §26 uses ADR-001 to 011; ADR-015 supersedes "ADR-003 in ARCHITECTURE §26"                                                                                                                                                                                                                                              | ADR-015 file header                                                                                                                                                                                                                                                                                                                                                                 | Owner: adopt one ADR register                                                                                                                                                                                                                                 |
| C-14 | ADR-015 not ratified                                             | `docs/engineering/DECISIONS.md` (ADR-015) is "Accepted for this branch, pending owner ratification". Migration `00043` changes schema and drops `employment_references.token`                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | ADR-015 Escalation section; the `docs/ARCHITECTURE.md` header says it was revised on branch `improvement/core-loop-durability`                                                                                                                                                                                                                                                      | Owner ratifies ADR-015 and approves `00043` before any populated database is migrated **Resolved 2026-11-26:** ratified by ADR-017.                                                                                                                           |
| C-15 | Feature maturity overstatement                                   | Current feature matrix                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | F-94 and F-26 are now partial. Resend exists, but live delivery is unverified; portfolio state remains process-local. Earlier implemented labels are historical                                                                                                                                                                                                                     | No decision needed for this factual correction; acceptance remains open                                                                                                                                                                                       |
| C-16 | Migration inventory                                              | `supabase/migrations/` and audit evidence ledger                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | 51 migration files, with recorded hashes. Historical counts are dated snapshots; inventory is not migration execution proof                                                                                                                                                                                                                                                         | Verify populated migration and recovery before release                                                                                                                                                                                                        |
| C-17 | Table count vs target model                                      | `DATABASE.md` §3.1 lists 50 canonical tables; §3.2 says about 185 operational tables; the total is about 220                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Measured 2026-10-21: 111 distinct `CREATE TABLE` names across the migrations, and 130 `ENABLE ROW LEVEL SECURITY` statements (per-table coverage not checked here)                                                                                                                                                                                                                  | Owner: confirm §3 is the target and §3.2 is a plan, or record the migrated schema as the model. Banner added to §3                                                                                                                                            |
| C-18 | Routes in target docs but not built                              | `APP_FLOW.md` §1 lists about 30 routes that `apps/web/src/App.tsx` does not define (for example `/register`, `/courses`, `/recruiter/*`, `/feed`). `App.tsx` defines 30 `<Route>` entries, including layout, index and catch-all (re-counted 2026-12-10: 34 entries, the layout route plus 33 child routes)                                                                                                                                                                                                                                                                                                                                                                                                                            | Measured 2026-10-21                                                                                                                                                                                                                                                                                                                                                                 | Owner: keep these as planned routes, or drop them. Banner added to `APP_FLOW.md`; the root architecture doc's "9 leaf routes" is now counted directly from source                                                                                             |
| C-20 | Who owns the 173-feature register                                | `SSOT.md` §7 says it is the active feature identity and priority index. `docs/product/PRD.md` §11 says the canonical register lives in `FEATURE_REGISTRY.md`. The two inventories are identical except for heading numbers (checked 2026-10-21: 175 of 180 unique lines match, and the 5 others are headings). `FEATURE_STATUS_2026-10-21.md` uses the registry as its source                                                                                                                                                                                                                                                                               | Measured on the two files                                                                                                                                                                                                                                                                                                                                                           | Owner: pick one register. Until then the registry's §9 detail was moved to SSOT, so SSOT is the only detail source                                                                                                                                            |
| C-21 | Role count                                                       | `SSOT.md` §6.1 describes two tiers: three JWT roles (`ROLE_USER`, `ROLE_RECRUITER`, `ROLE_ADMIN`) and 24 contextual roles. The built `Role` union in `packages/domain/src/core.ts` has 10 values (candidate, recruiter, hiring_manager, course_author, instructor, institution_admin, platform_admin, moderator, verification_staff, service_account). `ARCHITECTURE.md` §12 says 10                                                                                                                                                                                                                                                                        | Measured 2026-10-21                                                                                                                                                                                                                                                                                                                                                                 | Owner: confirm whether the 24-role model is target. Measured role union is 10                                                                                                                                                                                 |
| C-22 | Rule text drift between SSOT and the registry (found 2026-11-25) | `SSOT.md` BR-065, BR-066, BR-35, BR-208; `BUSINESS_RULE_REGISTRY.md` same IDs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | SSOT says AI output follows a capability-specific evaluation policy with no universal confidence threshold; the registry still says below 0.7 shows a disclaimer (BR-065) and below 0.5 is suppressed (BR-066). BR-35 and BR-208 cite different sections. No code implements either AI threshold. See [`../reports/DOC_DEDUP_2026-11-25.md`](../reports/DOC_DEDUP_2026-11-25.md) §5 | Owner: confirm the SSOT wording and update the registry rows, or the reverse **Resolved 2026-11-26 (ADR-029):** SSOT wording kept; registry rows updated.                                                                                                     |
| C-23 | `GAP-` ID namespace (found 2026-12-09) | `SSOT.md` §24 (`SSOT GAP-001` to `SSOT GAP-038`: product and intent gaps, mostly closed by a decision); `docs/governance/GAP_REGISTER.md` (`GAP-001` onward: audit findings about the code and documents) | The same 25 IDs (numbers `001` to `014` and `020` to `030`) name different problems in the two files, so a bare `GAP-012` cited from a third document is ambiguous. Proposed rule, applied now without renumbering anything: outside `SSOT.md` itself (where a bare ID is an SSOT gap) a bare `GAP-nnn` means the governance register; cite an SSOT gap as `SSOT GAP-nnn` (`REP_Gamification_Reputation.md` and `OPEN_DECISIONS_REGISTER.md` now do, from this change). | Owner: either keep that rule or rename the SSOT series (for example `SG-nnn`), which touches every citation of those 38 IDs and is not done here. |

### Identifier allocation observations (2026-12-14)

Moved to the single identifier owner: see [`IDENTIFIER_CROSSWALK.md` §7.1](IDENTIFIER_CROSSWALK.md#71-unallocated-numbers-and-neighbouring-series-2026-12-14). It records which numbers have no row, the `C-`, `CF-` and `T-` series, and the rule that an unallocated number is never reused.

### Source reconciliation, 2026-10-23

C-2/C-3 remain dated evidence, not freshly measured feature/test totals. C-4 now
had 54 migrations in source (68 on 2026-12-10); the database reference owns the inventory. C-5's
?no provider SDKs? wording is historical: Stripe and the Resend adapter exist,
while Supabase Auth, TanStack Query and Edge Functions remain target differences.
The hosted manual adapter and migration 00054 exist; full live application and
isolation are unverified. Salary policy, rule-ID semantics and ADR authority
conflicts remain owner decisions. This audit changes documentation only and
preserves SSOT. See [coverage and disposition](../system-model/01-inventory-and-coverage.md).

---

## TalentSphere — IMPLEMENTATION_PLAN.md v6.0

_Former file: `docs/governance/IMPLEMENTATION_PLAN.md`._

### Current delivery baseline — 2026-10-21

The phases below preserve founder intent. For the evidence-based execution sequence,
read the [current audit](../reports/FEATURE_STATUS_2026-10-21.md) and
[delivery roadmap](../reports/FEATURE_PLAN_2026-10-21.md). They distinguish a proposed
restricted beta from the full PRD career-loop GA; neither scope is silently approved.
Prioritize honest assessment results, safe worker claims, recoverable erasure and
live verification evidence before expanding the portfolio. Registry scores remain
separate from P0–P3 delivery urgency. Persist only admitted user journeys, one complete
increment at a time. Existing mail adapters and durable stores must be reused.

Current memory-mode tests and non-emitting typechecks pass; formatting and missing
PostgreSQL/browser/deployment evidence remain explicit gates. Protected build files
stay read-only without explicit user authorization. See the audit for inspection
limits, moving-HEAD provenance and the remaining atomic-contract review.

### Founder execution order

#### Phase 0 — Platform Trust Foundation

Repository, environments, CI/CD, Supabase, Postgres, migrations, Auth, authorization, RLS, API boundary, audit, observability, design system, PWA shell, AI policy engine.

#### Phase 1 — Career Identity

Profile, goals, skills, ontology, experience, education, portfolio.

#### Phase 2 — Evidence & Learning

Evidence, verification foundation, courses, progress, challenges, assessment core.

#### Phase 3 — Opportunity Loop

Jobs, search, applications, recruiter pipeline, messaging, notifications.

#### Phase 4 — Hiring Depth

Interview, scorecards, application feedback, references, career outcomes.

#### Phase 5 — Intelligence

Talent/Evidence/Career graph, matching, recommendations, readiness, market signals.

#### Phase 6 — Trust & Ecosystem

Reputation, moderation, appeals, anti-gaming, mentorship, networking.

#### Phase 7 — Institutional/Enterprise

Institutions, licensing, reporting, procurement, enterprise controls.

#### Phase 8 — Advanced AI

Expanded AI capabilities after gateway/policy/evaluation foundations are proven.

#### Phase 9 — Expansion

Marketplace, advanced analytics, internal mobility, advanced forecasting, external ecosystem.

#### Phase 10 — Scale

Only measured search extraction, cache, replicas, selective service extraction, bounded agents/automation.

### Exit gates

Every phase must prove:

- user outcome;
- architecture integrity;
- security;
- accessibility;
- tests;
- observability;
- documentation;
- rollback/recovery.

### First implementation epics

1. monorepo/tooling
2. CI
3. database/migrations
4. Auth
5. authorization/RLS
6. audit
7. API contract
8. PWA shell
9. design system
10. observability
11. profile
12. ontology
13. evidence
14. learning
15. assessment
16. jobs
17. applications
18. recruiter workflow
19. career graph
20. AI Gateway

### Rule

Do not start downstream implementation merely because a feature has high priority. All blocking dependencies must be ready or intentionally mocked with a documented exit path.

---

## Historical records

The 2026-09-24 greenfield source reconciliation (former `docs/governance/SOURCE_RECONCILIATION.md`) is history, not governance. It was moved on 2026-11-26 to [`history/PROJECT_HISTORY.md`](../history/PROJECT_HISTORY.md#talentsphere--source-reconciliation-v10).

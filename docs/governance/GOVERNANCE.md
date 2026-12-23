# TalentSphere — GOVERNANCE.md v6.0

## 1. Authority

`SSOT.md` = canonical project intent and system definition.

Supporting documents specialize (current homes; see the [canonical set](../INDEX.md#canonical-set)):

- PRD (`docs/product/PRD.md`) = product/business;
- ARCHITECTURE (`docs/ARCHITECTURE.md`) = architecture as built, the enforceable current state;
- UI/UX (`docs/experience/UI_UX_DESIGN_SYSTEM.md`) = routes, navigation, screen states, design;
- SECURITY (`docs/quality/SECURITY.md`) = security/privacy/AI/assessment;
- TESTING (`docs/quality/TESTING.md`) = verification;
- FEATURE_REGISTRY (`docs/registries/`) = features and their current implementation status; source and tests at the commit under review win over it. The feature catalog (`docs/mindmap/catalog/FEATURE_CATALOG.md`) is a frozen snapshot of the code at `e5c598a`, 2026-12-21: a dated decomposition, not a current status owner;
- JOURNEY_REGISTRY (`docs/experience/`) = user journeys, target and as built;
- WORKFLOWS_AND_BUSINESS_RULES = behavioral corpus, now the second half of `docs/registries/BUSINESS_RULE_REGISTRY.md`;
- IMPLEMENTATION_PLAN = execution order, now a section of this file; live work items are in `IMPLEMENTATION_TRACKER.md`;
- AGENTS = coding-agent operation;
- CODE_STYLE = engineering conventions;
- DATABASE/API = current storage and HTTP references; target registers remain in SSOT;
- BRAIN = conceptual model, now `docs/history/PROJECT_HISTORY.md`.

### Authority classification

The ownership list above determines where a subject is defined. Its authority class determines how the material may be used; a class does not create a second owner.

| Class | Use | Governing source / limit |
| --- | --- | --- |
| `APPROVED_REQUIREMENT` | Ratified product requirements, business rules and acceptance contracts. | SSOT and its approved specialist sources; approval must be explicit for the relevant scope. |
| `AS_BUILT_EVIDENCE` | What checked-in source, migrations, configuration or measured environments demonstrate. | ARCHITECTURE and exact-source/test/deployment evidence; it describes reality and does not silently amend product intent. |
| `DECISION_RECORD` | A decision with rationale, alternatives, consequences, owner and status. | The owning ADR/decision record; only an accepted decision authorizes the scope it states. Proposed records do not authorize implementation. |
| `EXECUTION_STATE` | Work-item state, next action and completion evidence. | IMPLEMENTATION_TRACKER and the live GitHub issue/PR; execution state is not product approval. |
| `GAP_OR_RISK` | A verified or qualified deficiency, uncertainty or risk. | GAP_REGISTER / SECURITY / relevant risk owner; a finding does not itself authorize a product or phase change. |
| `PROPOSAL` | Unratified target architecture, blueprint, roadmap option or recommendation. | Target documents and blueprint; no implementation authority until an explicit owner decision ratifies the exact scope. |
| `GENERATED` | Catalogues, maps and views produced by the documentation generators removed on 2026-12-21 (`docs/mindmap/`, and the architecture views now in `docs/history/consolidated-2026-12/architecture/`). | Frozen snapshots of the commit they name; their source inputs own the meaning and a snapshot cannot override them. No new document may be generated (section 2, "Documentation is authored by hand"). |
| `HISTORICAL` | Dated audit, report, previous decision or retained source record. | Provenance only; it cannot be presented as current verified state without revalidation. |

A document may contain material with different statuses. Do not infer approval from its location, version, size, apparent completeness or a green CI run. A metadata pilot and approval rules were proposed in the unratified plan [DOCUMENTATION_PHASE_STATUS.md](../history/DOCUMENTATION_PHASE_STATUS.md) (moved to history on 2026-12-16, D3); none of it is adopted, and metadata is not a substitute for an explicit owner decision.

## 2. No Duplication

A definition belongs in one canonical place. Other documents reference it.

### Documentation creation minimisation

The default is to update an existing canonical document. Before creating a file, check `docs/INDEX.md`, the canonical set and the relevant owner; prefer adding a section, improving an existing register, or linking to the source rather than creating a parallel document.

A new document is justified only when the user explicitly requests a separate file, a fixed-path/platform requirement mandates one, or the subject has a distinct durable purpose, audience, ownership boundary or lifecycle that cannot reasonably be served by an existing document. Convenience, temporary work tracking, progress narration, duplicated feature explanations, or AI-generated summaries are not sufficient reasons.

Before creation, record in the task plan why existing documents are unsuitable, the intended audience and lifecycle, and the canonical owner/location. Add the document to `docs/INDEX.md` and link it to relevant canonical sources in the same change. Keep temporary execution state in the existing PR/issue or `IMPLEMENTATION_TRACKER.md`; use existing gap, decision and feature registers rather than creating alternatives.

Human-readable graphs, maps and diagrams belong inside the relevant Markdown document as fenced Mermaid. Do not add standalone documentation `.mmd` or `.svg` files or generated image exports. Machine-readable data sources needed by tools may retain their required formats. The web application's own assets are not documentation diagrams and are outside this restriction.

### Manual semantic deduplication (required)

Deduplication decisions are made by an accountable human or AI agent applying the reasoning procedure below. Structural tooling may locate paths, headings, IDs, links and exact byte/text matches; it must not decide that two passages mean the same thing, choose a canonical source, rewrite content or delete material.

Classify each reviewed overlap as exactly one of:

1. **Exact duplicate:** same content and same meaning; retain one canonical definition and replace the other occurrence with a pointer where useful.
2. **Semantic duplicate:** different wording but materially the same rule, requirement, behavior or explanation; consolidate into the authoritative owner while preserving any context that has a distinct audience or use.
3. **Partial overlap:** some concepts are shared but one or both passages contain unique scope, constraints, exceptions, examples, consequences or evidence; consolidate only the common definition and retain/link every unique part.
4. **Contradiction:** the sources disagree in meaning, authority, status or evidence; do not merge, choose a winner or erase either statement. Record or extend the existing conflict/decision row and leave resolution to the authorized owner.
5. **Intentional repetition:** the repeated text is required for a separate consumer, operational entry point or historical purpose; preserve it and, where practical, identify the canonical source and why the copy exists.

**Required reasoning sequence**

1. Identify each document's canonical subject, owner, authority class, lifecycle, approval status, audience and purpose. Read the full surrounding sections and relevant source/evidence; a matching heading or isolated paragraph is not enough.
2. Compare meaning across actors, scope, trigger/preconditions, state, obligations, constraints, permissions, exceptions, failure/recovery behavior, consequences, temporal/version context and evidence. Distinguish target intent from as-built facts and historical or proposed claims.
3. Assign one of the five overlap classes above. If evidence or authority is unresolved, classify it as a contradiction or unresolved overlap, not a duplicate.
4. Select the canonical home using the established subject owner and authority order. Do not select by filename, length, recency, edit frequency, search rank or apparent completeness. An unratified proposal, generated view or historical report cannot silently replace an approved source.
5. Consolidate only meaning that is genuinely shared. Keep unique requirements, rules, constraints, examples, rationale, exceptions, IDs, evidence and audience-specific instructions. Prefer a short contextual summary plus a link over a second full definition.
6. Before changing or removing a passage/file, inspect inbound links, anchors, identifier citations, code/test/tool path dependencies, generators, agent adapters and skills, host mirrors, templates, snapshots and archive/history references. Preserve path/history metadata and update dependants in the same change.
7. Re-read the resulting canonical and referencing passages. Check that no requirement, exception, approval boundary, evidence qualification or operational instruction was lost or made more authoritative than its source. Re-run link and structural checks.
8. Record material dispositions and unresolved owner decisions in the existing PR description, conflict register or decision record. Do not create a new duplicate register or audit report merely to record this work.

**Non-negotiable limits**

- No semantic similarity scores, embeddings, vector search, fuzzy matching, MinHash, Jaccard, token/phrase thresholds or other similarity heuristics may classify, merge, rewrite or delete documentation. Search and grep may discover candidates only; equivalence requires contextual reasoning.
- No code, script, generator, CI job or validator may perform semantic deduplication or destructive cleanup. Do not extend `scripts/documentation_integrity.py` or `scripts/docs_governance.py` into content-equivalence checkers. Their structural checks remain structural.
- Preserve intentional repetitions, including host-specific adapters and checked mirrors, generated views, templates, short contextual summaries, dated evidence, historical/archived records and unratified proposals. A copy is not disposable merely because wording overlaps.
- Contradictions are owner decisions, not deduplication work. Never resolve them by inference or merge.
- A file is not deleted because it was mapped, indexed, merged in a report or judged redundant by an automated scan. Removal requires an authorized decision, a documented canonical replacement, preservation of unique information and provenance, dependency/link checks and a verified migration/reference update. Where no owner authority exists, retain the material and ask for the decision.

### Documentation is authored by hand (no generators)

Owner rule, 2026-12-21. Every project document is researched, written, reviewed and maintained directly by an agent or person who understands what it describes. No script writes it.

**Not allowed in this repository**

- Scripts, tools, templates or CI jobs that generate, rewrite, synchronize or otherwise modify documentation files. The former generators (`docs/mindmap/tools/` and `docs/architecture/tools/build_architecture.py`, with the tests that existed only for them) were removed on 2026-12-21; the removal is recorded in [`archive/REMOVED_FILES.md`](../archive/REMOVED_FILES.md). Do not add one back, in any language or location.
- Documentation produced by a deterministic script or template, copied from source code without understanding it, or updated without technical review.
- Placeholder content or fabricated information.
- Third-party tools that write managed blocks into documents. In particular `reticle init` and `reticle heal` must not write `reticle:begin`/`reticle:end` blocks into `AGENTS.md`, `CLAUDE.md`, `RETICLE.md` or any other document; no such block exists today (checked 2026-12-21). The Reticle browser-verification packages themselves stay: they test the app and write no documentation.

**Allowed**

- Scripts and tools that inspect, analyze, test, validate or research the project: the read-only checks `scripts/docs_governance.py`, `scripts/documentation_integrity.py` and `scripts/validate-agent-governance.mjs`, which read documents and write only their JSON reports outside `docs/`; grep, parsers and test runs used while researching. Their output is evidence for a human-quality document, never the document itself.
- Editing tools used by an agent to apply text it has written, one deliberate change at a time.

**How a document is written or maintained**

1. Understand the change and its impact before writing: read the source code, architecture, implementation, APIs, database schema, dependencies and the existing documents that cover it.
2. Identify every affected document (use [INDEX.md](../INDEX.md) and the ownership list in section 1).
3. Research what the code does now, and use reliable, authoritative external sources where the subject needs them; cite them.
4. Analyze how the affected components relate; record inconsistencies, outdated statements, missing requirements and architectural gaps in the gap register rather than papering over them.
5. Write or update the document by hand: meaningful, accurate and in context, describing the actual implementation, not assumptions or planned behaviour (planned behaviour belongs in the intent documents and is labelled as such).
6. Validate every technical claim against the implementation or the cited source, cite code by file and symbol (next subsection), keep one canonical home per subject (this section) and keep terminology consistent with the canonical documents.
7. Review the result for accuracy, completeness and consistency before committing, and run the read-only validators.

**Former generated snapshots.** `docs/mindmap/` and the architecture views in `docs/architecture/` (moved on 2026-12-22 to `docs/history/consolidated-2026-12/architecture/`) were produced by the removed generators. They are frozen snapshots of the commit their pages name (the mind map: code at `e5c598a` with the `dd1a8cb` test results, 2026-12-21). They are documentation and are kept, but they are no longer regenerated: correct a passage by hand after verifying it against the source, or mark it stale, and never treat a snapshot count as current. The mind map's machine-readable datasets (`MASTER_PROJECT_GRAPH.json`, `ID_LEDGER.json`, `COMPLETE_FEATURE_INVENTORY.json`, `USER_JOURNEYS.json`, `EXECUTION_RESULTS.json`, `EVIDENCE_REGISTER.csv` and `TRACEABILITY_MATRIX.csv`) were removed on owner request on 2026-12-21 ([`archive/REMOVED_FILES.md`](../archive/REMOVED_FILES.md) section 10); the snapshot pages that cite them stay as written. `docs/architecture/knowledge_graph.json` and `docs/mindmap/master/MASTER_PROJECT_GRAPH.dot` followed later the same day (section 11), so no machine-readable dataset of the former generators remains.

`scripts/documentation_integrity.py` fails when a script file (`.py`, `.mjs`, `.js`, `.cjs`, `.ts`, `.sh`) is tracked under `docs/`, so a generator cannot return beside the documents it would write.

### Code references (no line numbers)

Owner rule, 2026-12-21. Code changes continuously, so a line number is wrong after the next edit of its file.

- Documentation never cites a code line number. This covers every Markdown or CSV document in the repository: specifications, architecture and implementation guides, registers, runbooks, audit reports and agent-generated reports. Forms such as `<file>:<line>`, `<file>:<start>-<end>`, `#L<line>`, `S:<line>` and "line <n> of `<file>`" are all excluded.
- Cite code by stable identifiers: file path, then the class, function, method, component, interface, module, API endpoint, configuration key or database entity, for example `apps/api/src/server.ts` (`buildApp`) or `POST /api/v1/settings/export`.
- When implementation changes, update the affected references to the current file structure and identifiers in the same change. When an existing document is updated, remove any line-number reference it still holds.
- Pull-request review findings are not documentation: a comment anchored to a line of the exact reviewed head (as GitHub anchors it) is allowed, and the location must also name the file and symbol. A finding copied into a committed document, register or issue follows this rule.
- `scripts/documentation_integrity.py` reports a code line-number reference in any tracked Markdown or CSV file as an error.

### Identifier ownership and citation

Identifiers remain owned by their existing canonical registers. The [identifier crosswalk](IDENTIFIER_CROSSWALK.md) inventories the current source-qualified families and numeric collisions; it does not allocate IDs or authorize renumbering.

- Use `F-*` from FEATURE_REGISTRY, `BR-*` from BUSINESS_RULE_REGISTRY, and `J-*` from JOURNEY_REGISTRY.
- Qualify colliding decision IDs as `SSOT ADR-nnn` or `ARCHITECTURE ADR-nnn`. Full decision text remains in DECISIONS.md where indexed.
- Inside SSOT, qualify intent gaps as `SSOT GAP-nnn`. Outside SSOT, bare `GAP-nnn` refers to GAP_REGISTER.md; use `GAP_REGISTER GAP-nnn` where the source could be unclear.
- Preserve the existing BR-01..BR-35 display format and all other legacy spellings until the owner resolves C-9. Do not zero-pad, alias, merge, reuse or globally renumber identifiers by automation.
- Target-blueprint IDs such as `FEAT-*`, `BR-T*` and `ADR-T*` remain distinct, unratified proposal identities. They are not aliases for current registry IDs.

The ADR collision is closed (C-13): both early series are frozen and listed in [DECISIONS.md](../engineering/DECISIONS.md#early-decisions-adr-001-to-adr-013). The GAP collision is still open (C-23). Source qualification makes a citation interpretable; it does not resolve the underlying policy or semantic conflict.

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

**Release scope is an explicit boundary.** Only feature and journey IDs expressly admitted to the approved release scope in the PRD count as committed release work. The full feature registry, proposed blueprint, screen register, architecture graph, and API surface are inventories or design inputs; none grants release approval. Priority (`Must`/`Should`/`Could`/`Won't-now`), architecture tier, implementation status, verification status and release membership are separate dimensions. Missing or ambiguous release membership means the item is not committed; do not infer approval. Scope changes require an owner decision and an impact review of dependencies, journeys, acceptance criteria, data, security/privacy, accessibility, NFRs, operations and cost. Record the decision and delivery state in existing canonical decision/tracker locations.

**Use a practical delivery hierarchy, not every graph level as a backlog level:** `Product → Domain → Capability → Feature → User story / use case → Acceptance criteria → Engineering task`. The L0–L10 knowledge graph remains useful for classification, implementation mapping and cross-cutting relationships. L5–L7 decomposition is optional and must be actionable; do not create tasks merely to represent every field, control, validation or error branch. Model journeys, rules, screens, APIs, data, NFRs and tests as linked many-to-many records where appropriate.

For a release-scoped feature, trace at minimum: feature ID → applicable journey/use case → approved rules and permissions → acceptance criteria → affected UX/API/data contracts → implementation references → automated test assertions → exact-run evidence. Mark genuinely inapplicable links `NOT_APPLICABLE` with a reason. Do not claim a journey complete from screen presence, endpoint presence, isolated API assertions or a successful route-smoke test.

A journey is release-verified only when its documented terminal outcome is exercised through the relevant user-facing flow, its critical alternate and failure/recovery paths are covered, persisted effects are asserted where applicable, and evidence identifies the exact commit and test run.

The former generated `docs/mindmap/quality/TRACEABILITY_MATRIX.csv` (removed 2026-12-21) linked journeys, generated feature/screen/component/interaction/API/rule/service/database/test IDs. It has no functional-requirement or acceptance-criterion IDs; its rows are technical associations, not proof of requirement coverage. Its execution data is sourced from the dated `EXECUTION_RESULTS.json` snapshot (`dd1a8cb`, 2026-12-21; previously `05ef130`, 2026-12-17, and `e2fac96`, 2026-12-09), not a live test run. Preserve this limitation until a requirement/acceptance owner and source model are approved.

## 5. Status

Feature status is four independent dimensions. The model below is the target interpretation; existing labels and owners remain in place until each record has been mapped without losing its history.

| Dimension | Target values | Existing source and limitation |
| --- | --- | --- |
| Requirement maturity | `PROPOSED`, `DRAFT`, `APPROVED`, `REJECTED`, `SUPERSEDED` | SSOT and approved product/feature contracts. Approval is scoped and explicit; there is not yet one normalized field on every feature. |
| Implementation | `NOT_STARTED`, `IN_PROGRESS`, `PARTIAL`, `IMPLEMENTED`, `NOT_APPLICABLE` | As-built source evidence at the commit under review. The feature catalogue is a frozen snapshot of the code at `e5c598a`, 2026-12-21, usable only as a dated reference. FEATURE_REGISTRY owns identity/dependencies, not implementation status. |
| Verification | `UNTESTED`, `PARTIALLY_VERIFIED`, `VERIFIED`, `FAILED`, `BLOCKED` | TESTING and the exact test run for the commit (the catalogue's classifications are a frozen snapshot of the code at `e5c598a`, 2026-12-21). Preserve `ASSERTION_VERIFIED` / `VERIFIED`, `PATH_LEVEL`, `NOT_RUN`, `FAILING`, and `UNKNOWN` as distinct evidence states. |
| Release readiness | `BLOCKED`, `ELIGIBLE`, `RELEASED`, `WITHDRAWN` | Requires explicit release criteria, approvals, and environment-specific deployment evidence. No current document is a complete normalized per-feature release register. |

Existing feature lifecycle labels (`PLANNED`, `IN DEVELOPMENT`, `IMPLEMENTED`, `VERIFIED`, `RELEASED`) and side states (`BLOCKED`, `DEPRECATED`, `REJECTED`) are retained. IMPLEMENTATION_TRACKER has task statuses (`DISCOVERED` through `REQUIRES_APPROVAL`); the frozen catalogue snapshot separately reported implementation and verification at `e5c598a`. These vocabularies must not be conflated or bulk-replaced.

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

**Owners that are on record (2026-12-20).** `.github/CODEOWNERS` assigns `@yhsomani` to root/nested agent instructions and adapters, `.agents/`, `.claude/`, `.gemini/`, `.cursor/`, Copilot instructions, agent workflows, migrations, CODE_REVIEW_SPEC, the agent/fallback validators and tests, skills lock, the index, governance/tracker/gap documents, code style, testing, security and operations docs, and CODEOWNERS itself. These entries request code-owner review; they do not enforce it unless the active GitHub ruleset requires code-owner approval. The observed Main ruleset is disabled as of 2026-12-20 (GAP-263); repository enforcement is an owner action. Accountable roles for other canonical documents remain an open owner decision ([DOCUMENTATION_PHASE_STATUS.md section 7](../history/DOCUMENTATION_PHASE_STATUS.md#7-owner-decisions-that-must-remain-open)).

**What an agent or author must update with the change** (each row is an existing rule restated as a trigger; the owning document keeps the detail):

| When this changes | Update in the same change set | Source of the rule |
| --- | --- | --- |
| A GAP row is added or removed | The gap counts and ranges in `scripts/docs_governance.py` and its unit test, and the matching lines in `IDENTIFIER_CROSSWALK.md`. The validator fails on a changed GAP count that is not updated. | `scripts/docs_governance.py` (`EXPECTED_COUNTS`) |
| A tracker (`T-nnn`) row is added | The T-row count lines in `IDENTIFIER_CROSSWALK.md`. Whether the validator enforces this was not checked; earlier changes updated both. | `IDENTIFIER_CROSSWALK.md` |
| Behaviour a canonical document describes | That document, the relevant tracker or gap rows, and the index entry if the document set changes. | Section 6 above; `AGENTS.md` "Engineering requirements" |
| A route, migration or other counted fact | Re-measure and add a dated measurement; do not overwrite the earlier dated figure. Counts are dated snapshots. | `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md` numeric-claims check |
| A document is superseded, merged, moved or proposed for removal | Keep provenance; link the canonical replacement; update inbound links, anchors and path-dependent consumers; record actual moves/removals in `archive/REMOVED_FILES.md`. Do not delete solely because a document was mapped or classified as overlapping. Removal requires an authorized decision plus the information-preservation and dependency checks in §2. | `GOVERNANCE.md` §2; `INDEX.md` Conventions; owner approval for destructive/path removal |
| Two sources disagree | Add or extend a conflict row in the open-conflicts list; do not choose a side. The owner decides. | Section 1; `INDEX.md` "Authority order" |
| A relationship or claim has no source | Label it as an inference or open question, not a fact, using the SSOT evidence classes. | `SSOT.md` "Evidence classes" |
| A former generated snapshot (`docs/mindmap/`, architecture views in `docs/history/consolidated-2026-12/architecture/`) is wrong | No generator exists any more. Verify against the source and correct the passage by hand, or mark it stale with the date; never add a script to rewrite it. | Section 2, "Documentation is authored by hand" |
| An agent entry file or adapter changes | Owner review is requested for paths covered by CODEOWNERS, including `.agents/`, `.claude/`, `.gemini/`, `.cursor/`, root/nested instructions, `.github/copilot-instructions.md`, agent workflows and the listed canonical governance documents. This is not enforcement unless an active ruleset requires it. Keep `AGENTS.md` within the 8 KB validator budget. | `.github/CODEOWNERS`; `AGENTS.md` |

**Review cadence.** None is ratified, so none is stated. A relationship is reviewed when the row above that covers it fires; a calendar cadence needs an owner decision.

## 7. Historical Material

Prior editions are evidence/provenance only. They cannot override current canonical decisions.

---

## TalentSphere — GAP_ANALYSIS.md v6.0

_Former file: `docs/governance/GAP_ANALYSIS.md`._

### Important reality

This register was written against the 2026-09-24 greenfield baseline. The repository now contains an implemented API, web shell, domain package and worker; current implementation status is recorded in the [feature registry](../registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22). The gaps below are design and decision gaps; the verification gaps are still open.

### Resolved gaps

| Gap | Resolution |
| --- | --- |
| Direct table API vs domain API ambiguity | Browser uses application API for domain mutations |
| AI platform late in roadmap | Gateway/policy foundation moved to Phase 0 |
| Oversized shared kernel | Shared kernel narrowed to true cross-cutting primitives |
| 173 features treated as implementation target | Portfolio separated from GA scope |
| Consumer AI subscription assumption | Explicitly separated from API authorization |
| Free AI cost ambiguity | Hard cost policy |
| Assessment AI escape routes | Session-aware gateway enforcement |
| Candidate-level hiring prediction risk | Reframed as governed/descriptive intelligence |
| Hard-coded retention | Policy-driven |
| Low cohort threshold | Conservative configurable suppression |
| Hash commitment called ZK | Corrected terminology; stable VC 2.0 target |
| LinkedIn runtime dependency | Adapter-only |
| Realtime as correctness | Advisory only |
| Queue exactly-once confusion | Idempotent side effects |
| Production-ready documentation claims | Separate specification vs runtime readiness |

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

**Status of each row (updated 2026-12-22; the heading keeps its 2026-10-21 date so existing links work).** Resolved or closed: C-1 (text change; founder confirmation recorded as still wanted), C-2, C-3 and C-15 (superseded by the current feature status and test records), C-4, C-6, C-7, C-10, C-11, C-12, C-14 (ADR-017), C-16, C-22 (ADR-029), C-26 (ADR-028 update). Resolved in the rule but not everywhere in the product: C-8 (ADR-028; review aggregates stay parked until they enforce it). Closed on 2026-12-23: C-13 and C-18. Open, waiting for the owner: C-5, C-9, C-17, C-20, C-21, C-23, C-24, C-25 and C-27. C-19 has no row (see the [identifier crosswalk](IDENTIFIER_CROSSWALK.md#71-unallocated-numbers-and-neighbouring-series-2026-12-14)). The full list of contradictions checked on 2026-12-22, including those corrected without an owner decision, is in the [audit report](../reports/DOCUMENTATION_AUDIT_2026-12-22.md#2-contradiction-register).

| # | Conflict | Sources | Evidence | Owner decision needed |
| --- | --- | --- | --- | --- |
| C-1 | `SSOT.md` status said GREENFIELD / 0% verified | `SSOT.md` header, roadmap and end-state status lines; `FEATURE_REGISTRY.md` Authority section | Resolved 2026-10-21 as a C1 text change (`GOVERNANCE.md` §3): status lines now cite the code-checked cross-check. No intent changed. SSOT body still describes the target system | Founder: confirm the C1 change, or revert it |
| C-2 | Feature maturity counts | Current audit and evidence ledger at source `a771a87b` | 6 implemented-unverified, 87 partial, 1 broken/regressed, 75 provisionally not implemented, 4 deprecated/not recommended. No feature newly certified end-to-end verified. Earlier 16/78/75, 47 and 51 counts are superseded. **Superseded 2026-12-22:** [current status](../registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22) is 8 implemented but not fully verified, 77 partial, 82 not implemented, 2 blocked, 4 deprecated or rejected, 0 accepted | Complete semantic acceptance and journey verification; do not use inventory coverage as release approval |
| C-3 | Test counts and scope | Current audit at source `a771a87b` | Executed: 1,172 Vitest assertions in 115 files, 5 migration-helper tests, ten non-emitting TypeScript project checks. Lint failed on seven files. Existing built workspace dependencies were reused. PostgreSQL and browser suites were not run. **Superseded:** all suites ran at `dd1a8cb` on 2026-12-21 ([TESTING](../quality/TESTING.md)) | Fresh build, database and browser verification remain required; protected-file restrictions apply |
| C-4 | SQL migration count | Former index (41), README (46), `supabase/migrations/` | 51 `.sql` files on 2026-10-21; 68 on 2026-12-22 | None. [DATABASE.md](../engineering/DATABASE.md#migration-inventory) owns the count |
| C-5 | Intended stack vs built stack | `SSOT.md`, the former `TARGET_ARCHITECTURE.md` (removed 2026-12-23), `docs/engineering/DATABASE.md` (Supabase Auth, TanStack Query, Edge Functions, Stripe, RLS) | `docs/ARCHITECTURE.md` §20 and §24: HMAC sessions, plain React state; the only provider SDK is Stripe's. ADR-017 (2026-11-26) ratified Fastify and PostgreSQL, TPD-06 keeps the PostgreSQL job queue instead of Supabase Queues, and ADR-019 chose the self-issued cookie session | Decided for the API, database, queue and session. Still open: whether SSOT §12.2 is rewritten to match (Supabase Auth, TanStack Query, Supabase Storage, Edge Functions and Queues are still listed there) |
| C-6 | Registry status ownership | FEATURE_REGISTRY Authority section | Registry explicitly delegates implementation status to the current audit; it is an identity inventory | Resolved by existing separation; keep one status tracker |
| C-7 | Stray Obsidian vault | `TalentSphere/` (`Welcome.md` is the Obsidian template; `create a link.md` is empty) | Personal vault config under `TalentSphere/.obsidian/` | Delete the folder or keep it as the user's own notes. **Resolved 2026-11-25:** the owner approved deleting it in the documentation consolidation (PR #90); see [`../archive/REMOVED_FILES.md`](../archive/REMOVED_FILES.md) |
| C-8 | Salary and small-cell privacy threshold | `SSOT.md` HDN-026 and the privacy sections say k ≥10 by default; `BUSINESS_RULE_REGISTRY.md` BR-178 says k ≥5 for salary cells and BR-158 says k ≥5 for aggregated career data; SSOT also used k ≥3 and k ≥5 in places | Registry and SSOT disagree for salary data; SSOT is internally inconsistent | Owner and legal set one salary threshold and the default **Resolved 2026-11-26 (ADR-028):** k ≥ 10 distinct people everywhere. Salary benchmarks enforce it in code; BR-135, BR-158 and BR-178 carry it; review aggregates stay parked until they enforce it. |
| C-9 | Rule reference formatting and semantic mismatch | Canonical registry BR-001..BR-248; SSOT feature prose | Leading zeroes differ, but matching numbers do not prove matching meaning: SSOT F-01 calls BR-001 auth-required and BR-002 role-separation, while registry BR-01 governs job-posting roles and BR-02 application roles. SSOT explicitly declares out-of-range IDs stale and non-authoritative. Locator (2026-12-14): `SSOT.md` feature prose cites `BR-247..BR-254`, `BR-255..BR-262` and `BR-263..BR-268` for the reputation, recommendation and search features; BR-249 and above have no registry row, and BR-247 and BR-248 mean alumni rules | Reconcile each feature reference by canonical rule meaning. Do not create BR-249+ from historical prose or renumber code/tests as a formatting fix |
| C-10 | Stale duplicate copies (resolved) | Removed on 2026-10-21. Also removed from `WORKFLOWS_AND_BUSINESS_RULES.md`: a second copy of its journeys, workflows and state machines (no unique lines), a second copy of the business-rule corpus, and the journey register (identical to `JOURNEY_REGISTRY.md`). The business-rule text was identical to `BUSINESS_RULE_REGISTRY.md` for all 248 rules, and its eight MIG rules were moved there. Earlier duplicates, verbatim-older copies of SSOT: `WORKFLOWS_AND_BUSINESS_RULES.md` §11–§26 and Appendices A–D (said 31 journeys and 246 rules), `DATABASE.md` §15–§22 and §31–§32 (said k ≥5 for salary cells), `UI_UX_DESIGN_SYSTEM.md` Appendix D | Diffs showed replacements only, no unique text. The one unique sentence in DATABASE moved to §4 | None. J count is 28 in `JOURNEY_REGISTRY.md` and SSOT |
| C-11 | Stale ignored document path (closed) | `.prettierignore` previously listed the deleted `FINAL_DOCUMENT_INDEX.md`; the stale entry was removed in the agent-governance remediation. | No remaining reference or protected-file restriction. | None. Closed by PR remediation. |
| C-12 | Reticle instruction duplication (closed) | Root CLAUDE.md is a short adapter importing AGENTS.md. AGENTS.md contains only the short optional browser-verification rule. `.claude/commands/reticle.md` is the single detailed, optional Reticle procedure; the duplicated setup paragraph and managed Reticle block are no longer present. | No competing Reticle instruction source remains. | None. Closed by the Claude adapter and browser-verification consolidation (2026-12-13; source: agent instruction audit 2026-12-13). |
| C-13 | ADR numbering | Three lists disagree. `TARGET_ARCHITECTURE.md` §11 (21.3) says ADR-001 is "Supabase Auth sole session authority" and ADR-003 is "50 canonical tables"; `docs/ARCHITECTURE.md` §26 says ADR-001 is "modular monolith" and ADR-004 is HMAC tokens. `SSOT.md` uses ADR-001 to 013; `docs/ARCHITECTURE.md` §21.3 says "Locked at 13" and §26 uses ADR-001 to 011; ADR-015 supersedes "ADR-003 in ARCHITECTURE §26" | ADR-015 file header | **Closed 2026-12-23** under the owner's delegation of 2026-12-22: no renumbering, because applied migrations cite the numbers. Both series are frozen and listed side by side in [DECISIONS.md](../engineering/DECISIONS.md#early-decisions-adr-001-to-adr-013); one series continues from ADR-015 |
| C-14 | ADR-015 not ratified | `docs/engineering/DECISIONS.md` (ADR-015) is "Accepted for this branch, pending owner ratification". Migration `00043` changes schema and drops `employment_references.token` | ADR-015 Escalation section; the `docs/ARCHITECTURE.md` header says it was revised on branch `improvement/core-loop-durability` | Owner ratifies ADR-015 and approves `00043` before any populated database is migrated **Resolved 2026-11-26:** ratified by ADR-017. |
| C-15 | Feature maturity overstatement | Current feature matrix | F-94 and F-26 are now partial. Resend exists, but live delivery is unverified; portfolio state remained process-local. **Superseded 2026-12-22:** Brevo replaced Resend (ADR-018) and the portfolio is durable; both features are still partial, see the [current status](../registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22) | None; acceptance remains open |
| C-16 | Migration inventory | `supabase/migrations/` and audit evidence ledger | 51 migration files at that date, 68 on 2026-12-22, with recorded hashes. Historical counts are dated snapshots; inventory is not migration execution proof | Verify populated migration and recovery before release |
| C-17 | Table count vs target model | `DATABASE.md` §3.1 lists 50 canonical tables; §3.2 says about 185 operational tables; the total is about 220 | Measured 2026-10-21: 111 distinct `CREATE TABLE` names across the migrations, and 130 `ENABLE ROW LEVEL SECURITY` statements. On 2026-12-22: 118 tables in 68 migrations, every one with row-level security enabled | Owner: confirm §3 is the target and §3.2 is a plan, or record the migrated schema as the model. Banner added to §3 |
| C-18 | Routes in target docs but not built | `APP_FLOW.md` §1 lists about 30 routes that `apps/web/src/App.tsx` does not define (for example `/register`, `/courses`, `/recruiter/*`, `/feed`). `App.tsx` defines 30 `<Route>` entries, including layout, index and catch-all (re-counted 2026-12-10: 34 entries, the layout route plus 33 child routes) | Measured 2026-10-21 | **Closed 2026-12-23** under the owner's delegation of 2026-12-22: the planned route list is gone with `APP_FLOW.md`. [UI_UX_DESIGN_SYSTEM.md](../experience/UI_UX_DESIGN_SYSTEM.md#5-routes-and-screens) lists the built routes only; what is not built is a feature in the registry, not a route |
| C-20 | Who owns the 173-feature register | `SSOT.md` §7 says it is the active feature identity and priority index. `docs/product/PRD.md` §11 says the canonical register lives in `FEATURE_REGISTRY.md`. The two inventories are identical except for heading numbers (checked 2026-10-21: 175 of 180 unique lines match, and the 5 others are headings). `FEATURE_STATUS_2026-10-21.md` uses the registry as its source | Measured on the two files | Owner: pick one register. Until then the registry's §9 detail was moved to SSOT, so SSOT is the only detail source |
| C-21 | Role count | `SSOT.md` §6.1 describes two tiers: three JWT roles (`ROLE_USER`, `ROLE_RECRUITER`, `ROLE_ADMIN`) and 24 contextual roles. The built `Role` union in `packages/domain/src/core.ts` has 10 values (candidate, recruiter, hiring_manager, course_author, instructor, institution_admin, platform_admin, moderator, verification_staff, service_account). `ARCHITECTURE.md` §12 says 10 | Measured 2026-10-21 | Owner: confirm whether the 24-role model is target. Measured role union is 10 |
| C-22 | Rule text drift between SSOT and the registry (found 2026-11-25) | `SSOT.md` BR-065, BR-066, BR-35, BR-208; `BUSINESS_RULE_REGISTRY.md` same IDs | SSOT says AI output follows a capability-specific evaluation policy with no universal confidence threshold; the registry still says below 0.7 shows a disclaimer (BR-065) and below 0.5 is suppressed (BR-066). BR-35 and BR-208 cite different sections. No code implements either AI threshold. See [`../reports/DOC_DEDUP_2026-11-25.md`](../reports/DOC_DEDUP_2026-11-25.md) §5 | Owner: confirm the SSOT wording and update the registry rows, or the reverse **Resolved 2026-11-26 (ADR-029):** SSOT wording kept; registry rows updated. |
| C-23 | `GAP-` ID namespace (found 2026-12-09) | `SSOT.md` §24 (`SSOT GAP-001` to `SSOT GAP-038`: product and intent gaps, mostly closed by a decision); `docs/governance/GAP_REGISTER.md` (`GAP-001` onward: audit findings about the code and documents) | The same 25 IDs (numbers `001` to `014` and `020` to `030`) name different problems in the two files, so a bare `GAP-012` cited from a third document is ambiguous. Proposed rule, applied now without renumbering anything: outside `SSOT.md` itself (where a bare ID is an SSOT gap) a bare `GAP-nnn` means the governance register; cite an SSOT gap as `SSOT GAP-nnn` (`REP_Gamification_Reputation.md` and `OPEN_DECISIONS_REGISTER.md` now do, from this change). | Owner: either keep that rule or rename the SSOT series (for example `SG-nnn`), which touches every citation of those 38 IDs and is not done here. |
| C-24 | Several roadmaps, none ratified (found 2026-12-22) | `SSOT.md` §23 (Ph0 to Ph10), the founder execution order in this file (Phase 0 to 10), `TRANSFORMATION_PLAN.md` §15 (P0 to P3; removed 2026-12-23), `GAP_REGISTER.md` §3 (R-items), `STABILIZATION_WORK_PACKAGES.md` (WP-01 to WP-05; merged into OPERATIONS §8 and removed 2026-12-23), `blueprint/08_ROADMAP.md` | "Phase 1" means Career Identity here and Candidate Core in SSOT; "P1" is a priority in the tracker and a phase in the plan. `IDEAL_STATE_GAP_ANALYSIS.md` called the plan "approved" while the plan calls itself proposed (corrected 2026-12-22) | Which document is used for which question is now stated in [INDEX](../INDEX.md#which-roadmap-to-use). **Release list: resolved 2026-12-22**, the owner approved it and PRD §8 records it (ADR-051). **Roadmap: resolved 2026-12-23** under the authority the owner gave for the documentation work: PRD §8 is the only product roadmap, and the transformation plan is closed (its decisions are TPD-01 to TPD-11 in DECISIONS) |
| C-25 | Job lifecycle states (found 2026-12-22; extends CF-15) | `BUSINESS_RULE_REGISTRY.md` BR-11 has a `scheduled` state; `SSOT.md` also has `rejected_by_moderation`; the code has neither | `packages/domain/src/jobs.ts` (`JobStatus`): draft, pending_approval, approved, published, paused, closed, archived. A recruiter can publish a draft directly | Owner: whether scheduled publishing and moderation approval are still wanted; then correct BR-11 and SSOT, or add them as gaps |
| C-26 | Small-group privacy threshold in practice (found 2026-12-22; reopens part of C-8) | ADR-028 and the privacy page say at least 10 people everywhere; BR-180 and the code let a company salary summary show at 3 | `salary-intelligence.ts` and CF-37: the floor of 3 is kept until counsel decides. The privacy page (`PrivacyPage.tsx`) also promises "Laplace noise injection, guaranteeing zero individual re-identification"; no code adds noise (CF-26). The salary routes are parked in deployed environments | Owner and counsel: one threshold for company pay, and remove or correct the noise promise on the privacy page before real users see it. **Resolved 2026-12-22 (owner decision, ADR-028 update):** company pay needs 10 different people, and the privacy page now describes only what the product does. Counsel review of the page is still required before release (T-002) |
| C-27 | Whether agents may install and build (found 2026-12-22) | `TESTING.md`, `ARCHITECTURE.md` §11, §22 and §27 and the implementation plan in this file speak of a build-file restriction (so did `OPERATIONS.md` §10, until that text about a local Windows script was shortened on 2026-12-23); `AGENTS.md` allows installs and builds within its risk classes | `AGENTS.md` "Commands and side effects" lists install, typecheck and build with their side effects and names no such restriction | Owner: `AGENTS.md` owns agent permissions, but the other text limits what agents may do, so it is left as written until the owner confirms it can go |

### Identifier allocation observations (2026-12-14)

Moved to the single identifier owner: see [`IDENTIFIER_CROSSWALK.md` §7.1](IDENTIFIER_CROSSWALK.md#71-unallocated-numbers-and-neighbouring-series-2026-12-14). It records which numbers have no row, the `C-`, `CF-` and `T-` series, and the rule that an unallocated number is never reused.

### Source reconciliation, 2026-10-23

C-2/C-3 remain dated evidence, not freshly measured feature/test totals. C-4 then
had 54 migrations in source (68 since 2026-12-10); the database reference owns the inventory. C-5's
"no provider SDKs" wording was historical: Stripe and an email adapter existed (Resend then, Brevo now),
while Supabase Auth, TanStack Query and Edge Functions remain target differences.
The hosted manual adapter and migration 00054 exist; full live application and
isolation are unverified. Salary policy, rule-ID semantics and ADR authority
conflicts remain owner decisions. This audit changes documentation only and
preserves SSOT. See [coverage and disposition](../history/consolidated-2026-12/system-model/01-inventory-and-coverage.md).

---


### Code-versus-document conflicts still open (CF-nn)

Moved here on 2026-12-22 from the system-model conflict register, whose full text (resolved rows, decision records, condition matrix and audit) is preserved in [the history copy](../history/consolidated-2026-12/system-model/03-conflicts-conditions-audit.md). Rows are unchanged and were not re-checked in the move. CF-31 to CF-45 are in [the route review of 2026-10 to 2026-12](../history/consolidated-2026-12/system-model/06-route-authorization.md): all are fixed or closed by an owner decision, except that some in-memory modules stay parked (CF-43).

| ID | Conflict (claim A versus claim B) | Evidence | Sev | Status | Needed |
| --- | --- | --- | --- | --- | --- |
| CF-11 | Email-ownership check is meant to prove the person works at the company, but the domain match runs only when the role has a company with a website. Otherwise any non-webmail address passes. A candidate can verify a mailbox they control. | `work-history-routes.ts` (the work-email verification route) | P1 | Fixed in code 2026-12-22 (`c169542`, owner approved): the domain must match the website of an organization with the role's company name (`resolveEmployerDomain`) | Residuals in [SECURITY](../quality/SECURITY.md#open-residuals-2026-12-22): roles verified earlier keep their points; self-serve organization creation can claim an employer name. |
| CF-13 | Hosted Supabase: migrations 00016, 00018, 00022 and 00023 reference `auth.users(id)`, but the app keeps users in `public.users` (decision D4). On hosted Supabase those inserts would fail, and `auth.uid()` policies do not recognise the app's own tokens. The migration runner refuses hosted Supabase for this reason. | `supabase/migrations/00016`, `00018`, `00022`, `00023`; `docs/engineering/DATABASE.md` (hosted migration gate section, former `HOSTED_SUPABASE_MIGRATION_GATE.md`); `scripts/lib/pg.mjs` | P1 | Confirmed, Blocked | Owner choice of a hosted-specific path (issue #46); rehearse on a disposable project. |
| CF-15 | Job approval: SSOT describes admin approval and a `rejected_by_moderation` state. Code lets an organization recruiter move `pending_approval` to `approved` themselves, allows `draft` to `published` directly, and has no moderation state. | `packages/domain/src/jobs.ts` | P2 | Reported, open - decision needed (re-checked 2026-12-22, unchanged; also conflict C-25) | Product decision on whether approval is required. |
| CF-16 | An organization owner without the `recruiter` role passes the route check but is refused by the domain layer when creating a job or changing its status. | `server.ts`; `jobs.ts` | P3 | Reported | Decide how the `recruiter` role is granted to organization creators. |
| CF-19 | Docs and comments mention a "banned" status; the user status type has `active`, `pending_verification`, `suspended`, `deactivated` and no `banned`. Any non-active status is treated as restricted. | `packages/domain/src/core.ts`; `server.ts` | P3 | Reported | Documentation update. |
| CF-21 | The domain layer (`auth.ts`) silently falls back to a random per-process key when `TOKEN_SECRET` is shorter than 32 characters, so every session would die on restart. The config layer rejects such a value (`env.ts` requires at least 32 characters when set, and deployed environments require it). `SECURITY.md` ("Session signing key") is therefore probably right. | `auth.ts`; `packages/config/src/env.ts` | P3 | Reported (corrected by the adversarial review) | Confirm that `validateServerEnv` runs at every boot, including the worker. |
| CF-22 | `ReferenceStatus` has `declined` and `flagged`, but no code sets them; a referee cannot decline. The domain token check is dead code (the real check is in the API). | `work-history-graph.ts` | P3 | Reported | Decide whether declining is a feature. |
| CF-23 | Background job enqueue errors are logged and swallowed, so the request succeeds and the event is lost. (The two email routes avoid this by returning 503 when the queue fails.) | `server.ts` | P2 | Reported | Decide per event kind. |
| CF-27 | Interview code evaluation is simulated: the result depends on the text of the code. It fails closed in staging and production only (`server.ts`). A second placeholder exists for challenge submissions (`assessment.ts`); it is mitigated because the evidence is stored unverified with `executed:false`. | `technical-interview.ts`; `assessment.ts` | P1 | Confirmed (adversarial review), open - decision needed | Issue #49: sandbox or disable. |
| CF-28 | Routes `/portfolio`, `/resumes`, `/network`, `/learning`, `/career`, `/assessments` have no navigation link; `GET /challenges` is public while `/assessments` is guarded. | `Layout.tsx`; `App.tsx` | P3 | **Mostly resolved** (GAP-061): all but `/career` are in the account menu, and `/career` is linked from the profile. `GET /challenges` is still public while the page needs sign-in | Product decision on the public list only. |
| CF-29 | `Layout.tsx` reads `.roles` from the stored user, whose type declares `role` but also has an index signature, so it compiles. The login response does return `roles`. Whether navigation is wrong before the session loads was not tested. | `Layout.tsx`; `session.ts` | P3 | Reported, speculative (corrected by the adversarial review) | Align the type if it is confusing. |
| CF-30 | Concurrent Checkout sessions can both be paid; the second subscription is ignored but still billed. Disputes and voided invoices are not handled. The Stripe webhook shares the global rate limit. | `docs/reports/AUDITS_2026-10.md` (Stripe and Supabase audit 2026-10-23, former `STRIPE_SUPABASE_AUDIT_2026-10-23.md`) O-1 to O-5 | P2 | Confirmed, open - decision needed | Pricing and entitlement policy (issue #50). |

### Documentation counting method (from the former documentation inventory)

Moved here on 2026-12-22; the dated counts and the authority map are preserved in [the history copy](../history/consolidated-2026-12/DOCUMENTATION_INVENTORY.md).

Counts are repository measurements at the exact source commit above. The 2026-12-19 filesystem inventory reported 238 files under `docs/` and 233 Markdown/MDX files repository-wide using a different working-directory method; those values are retained as a historical snapshot and are not directly comparable to this tracked-Git-tree count. Re-run the same Git-tree method before refreshing these numbers. Dated counts in older reports do not override this inventory.

Every frozen snapshot page must name the source commit it describes; no new view may be generated (GOVERNANCE.md §2). Every historical count must name its source commit/date. A document that says “current” without a source revision is a documentation defect.
## TalentSphere — IMPLEMENTATION_PLAN.md v6.0

_Former file: `docs/governance/IMPLEMENTATION_PLAN.md`._

### Current delivery baseline — 2026-10-21

The phases below preserve founder intent. They are not the current plan of work: see
[which roadmap to use](../INDEX.md#which-roadmap-to-use). The [2026-10-21 audit](../reports/FEATURE_STATUS_2026-10-21.md) and
[delivery roadmap](../reports/FEATURE_PLAN_2026-10-21.md) are the dated record this baseline was written from. They distinguish a proposed
restricted beta from the full PRD career-loop GA; neither scope is silently approved.
Prioritize honest assessment results, safe worker claims, recoverable erasure and
live verification evidence before expanding the portfolio. Registry scores remain
separate from P0–P3 delivery urgency. Persist only admitted user journeys, one complete
increment at a time. Existing mail adapters and durable stores must be reused.

At that date memory-mode tests and non-emitting typechecks passed, with formatting and
PostgreSQL, browser and deployment evidence missing. Since then formatting, PostgreSQL and browser
suites pass in CI; deployment evidence is still missing. Protected build files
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

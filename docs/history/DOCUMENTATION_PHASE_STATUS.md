# Documentation remediation specification and file-by-file plan

> **Moved to `docs/history/` on 2026-12-16 (owner decision D3).** The plan was never ratified. It is kept in full as a record of the 2026-12-13 to 2026-12-15 documentation programme; it is not current governance. Current rules are in [`../governance/GOVERNANCE.md`](../governance/GOVERNANCE.md) and [`../INDEX.md`](../INDEX.md). Former path: `docs/governance/DOCUMENTATION_PHASE_STATUS.md`.
>
> **Status: DRAFT PLAN — not ratified and not implementation authorization.**
> **Assessment baseline:** `main` at `96b5308620e417df97b28b84422935b516c94899`, inspected 2026-12-13 (includes owner-merged PRs #297–#301).
> **Scope:** documentation governance and documentation content only. This plan does not authorize product changes, application-code changes, SQL migrations, tests, dependencies, build configuration, CI/workflow changes, deployment changes or repository settings.
> **Document role:** this is the existing control document for the documentation-remediation programme. It is not a product requirements source, feature register, gap register, implementation tracker or second SSOT.

## 1. Purpose and governing decision

TalentSphere already has a large documentation corpus and several useful controls. The remediation objective is not to add more documents. It is to make the existing canonical documents trustworthy as a system by establishing:

1. One declared owner and authority class for each subject.
2. Stable, unambiguous identifiers and a preserved legacy-ID crosswalk.
3. Complete, reviewable links from approved requirements to acceptance criteria, implementation and verification evidence.
4. Separate requirement, implementation, verification and release-readiness states.
5. A dependency model that cannot silently contain cycles or impossible delivery ordering.
6. Evidence whose source commit, test run, environment and outcome can be checked.
7. A documented validation contract that can later be enforced mechanically.

The current change only records this specification and its file-by-file plan. It does not claim that any of the remediation workstreams below are complete.

## 2. Reconciled baseline

### 2.1 Inventory and provenance

The repository tree at the assessment baseline contains **194 files under `docs/`, of which 178 are Markdown files**. This count is explicitly scoped to tracked files under `docs/`; it excludes root-level instructions, tool-specific adapters, source comments and other repository files. The earlier 216-document / 38,071,071-byte inventory is a historical inventory with a different scope and must not be presented as a current count without reproducing its inclusion rules.

The following evidence references are dated snapshots, not fresh verification of current application behavior:

| Evidence | Recorded baseline | Current interpretation |
| --- | --- | --- |
| `docs/quality/TESTING.md` | `e2fac96` (2026-12-09) | Historical test execution record; not a fresh run on the current main commit. |
| `docs/governance/IMPLEMENTATION_TRACKER.md` | `73d264d` (2026-12-09) | Tracker claims and statuses require re-checking before execution. |
| `docs/mindmap/catalog/FEATURE_CATALOG.md` | Generator/test evidence references `c8548cb` / `e2fac96` | Generated discovery and test-link evidence are not proof for current main. |
| `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md` | `466ba74` | Historical source reconciliation. |
| `docs/quality/SECURITY.md` | Main controls section re-checked at `466ba74` | Control descriptions require current-source revalidation before release decisions. |

Commit comparisons show that current main has advanced substantially beyond these recorded baselines. That establishes evidence age, not that every documented statement is wrong. Re-run the relevant extraction, build and test procedures before updating a claim or closing a gap.

### 2.2 Confirmed documentation-control issues

| Finding | Current record | Disposition for this programme |
| --- | --- | --- |
| ADR identity collision | C-13; SSOT `ADR-001..013` and ARCHITECTURE `ADR-001..011` reuse 11 numbers for different decisions. The detailed records `ADR-015..049` remain in DECISIONS.md; ADR-049 is recorded as accepted in the current source. | Source-qualified inventory is recorded in [IDENTIFIER_CROSSWALK.md](../governance/IDENTIFIER_CROSSWALK.md). Keep C-13 open; do not rename or create new prefixes without an owner decision. |
| GAP identity collision | C-23; current row scan confirms 38 SSOT gap rows, 143 governance gap rows and 25 exact numeric overlaps (`001..014`, `020..030`). | Preserve IDs and source-qualified citation rules. The crosswalk inventories rows; it does not create aliases or resolve semantic conflicts. |
| Feature dependency ordering | Recomputed from all 173 FEATURE_REGISTRY rows: all dependency IDs resolve; one cycle (`F-45 ↔ F-115`) and 24 prerequisite-later-than-dependent findings remain. Five rows use bounded phase ranges, four use slash-multi labels, five use open-ended `PhN+` labels and F-38/F-39 have no phase. Five dependency edges touch slash-multi labels and remain sequencing-ambiguous. | GAP-273 remains open. The owner must decide which phase/dependency is wrong; this programme does not alter the feature roadmap. |
| Feature/business-rule/journey identity | Recomputed: 173 unique feature rows, 248 business-rule rows, and 28 journey rows. BR-01..BR-35 are displayed with two digits although the registry prose says BR-001..BR-248. | Preserve current spellings. C-9 and any semantic mismatch between SSOT rule summaries and canonical BR text remain owner/reconciliation work. |
| Requirement traceability | `TRACEABILITY_MATRIX.csv` has 305 technical-association rows and 3,787 ID references that resolve through `ID_LEDGER.json` to 9,497 unique IDs, but it has no functional-requirement or acceptance-criterion fields. Linked execution evidence is dated 2026-12-09 at `e2fac96`. | Structural referential integrity is testable; requirement-to-acceptance-to-test assertion coverage is not represented. Keep it open until an owner approves the source model and evidence contract. |
| Feature status | Feature lifecycle, tracker task status and generated implementation/verification labels are distinct. | Retain current vocabularies while mapping them to four independent dimensions; do not bulk-convert existing records. |
| Generated evidence freshness | Mindmap, tracker, test and security documents still refer to older source commits. | Regenerate/retest against one exact commit and label every snapshot with its evidence revision. |
| Documentation automation | Existing generators are not build/test/CI gates; documentation metadata and traceability are not currently mechanically enforced. | Add validators only in a separate engineering change. Tests for each claimed rule must land before the validator, and the workflow must demonstrate positive and negative cases before being called enforced. |
| Blueprint readiness | The blueprint explicitly remains unratified and records substantial unresolved decisions and unverified audit limits. | Keep it proposed. No blueprint item enters the active approved roadmap until its ratification gate is satisfied. |

### 2.3 Existing canonical homes

Continue using the existing owners. Do not create parallel copies of these registers:

| Subject | Existing owner |
| --- | --- |
| Navigation and authority order | `docs/INDEX.md` |
| Approved product intent | `docs/SSOT.md` and its approved requirement sources |
| As-built architecture | `docs/ARCHITECTURE.md` |
| Full decision records | `docs/engineering/DECISIONS.md`, with the as-built and intent summaries linked from their owning documents |
| Feature identity and dependencies | `docs/registries/FEATURE_REGISTRY.md` |
| Business-rule identity and canonical text | `docs/registries/BUSINESS_RULE_REGISTRY.md` |
| User journeys | `docs/experience/JOURNEY_REGISTRY.md` |
| Known gaps and roadmap hygiene | `docs/governance/GAP_REGISTER.md` |
| Work execution state | `docs/governance/IMPLEMENTATION_TRACKER.md` |
| Documentation conflicts and policy | `docs/governance/GOVERNANCE.md` |
| Source-qualified identifier inventory (not an allocation registry) | `docs/governance/IDENTIFIER_CROSSWALK.md` |
| Test method and execution snapshots | `docs/quality/TESTING.md` |
| Security controls and gaps | `docs/quality/SECURITY.md` |
| Operational controls and runbooks | `docs/quality/OPERATIONS.md` |
| Generated code/documentation map | `docs/mindmap/` and its existing generators |
| Unratified target product proposal | `docs/blueprint/` |
| Historical evidence | `docs/reports/`, `docs/history/`, and `docs/archive/` |

## 3. Target documentation governance contract

### 3.1 Authority classes

Every actively governed document must declare one primary class. Use the existing authority separation; do not infer approval from a filename, folder, detail level or generated count.

| Class | Meaning | Can independently authorize implementation? |
| --- | --- | --- |
| `AS_BUILT_EVIDENCE` | What source, migrations, checked-in configuration or a measured environment demonstrates. | No; it describes reality, not product intent. |
| `APPROVED_REQUIREMENT` | Ratified product requirement, business rule or acceptance contract. | Yes, within its approved scope and repository risk policy. |
| `DECISION_RECORD` | Owner-approved decision with rationale, alternatives, consequences and status. | Only for the decision and scope explicitly approved. |
| `EXECUTION_STATE` | Implementation tracker and work progress. | No; it reports work state. |
| `GAP_OR_RISK` | Verified or qualified deficiency, uncertainty or risk. | No; closure requires evidence and the owning approval where applicable. |
| `PROPOSAL` | Draft, target design, unratified blueprint or recommendation. | No. |
| `HISTORICAL` | Dated report, superseded decision, prior audit or retained source material. | No. |
| `GENERATED` | Reproducible output derived from canonical documents, code or evidence. | No; source inputs own the meaning. |

A document may contain several subjects, but it must have one primary authority class and explicitly link to the other canonical owners. Split content only when ownership is genuinely different and a reviewed move preserves all unique information.

### 3.2 Metadata schema

Pilot the following metadata on active canonical documents and generated evidence first. Do not mass-edit every archive file. Fields are required where applicable; a field must not be fabricated merely to satisfy a template.

```yaml
document_id: DOC-<stable-id>
owner: <accountable role or team>
authority_class: <class from section 3.1>
approval_status: <draft|proposed|pending-approval|approved|rejected|superseded>
version: <document version or revision>
last_reviewed: YYYY-MM-DD
source_commit: <40-character SHA when claims are source-bound>
supersedes: <document ID or legacy path, if applicable>
canonical_location: <repository path>
```

Rules:

- `document_id` identifies the document, not a feature or decision contained in it.
- `owner` identifies an accountable role/team, not an assumed reviewer.
- `approval_status` must be supported by an explicit owner decision or approved review record. A green CI run is not product ratification.
- `source_commit` is mandatory for source-derived assessments and generated outputs. For pure policy/intent documents without a source snapshot, omit it or state the applicable source of authority; do not use an arbitrary current SHA.
- Generated records also identify their generator version/commit and evidence run ID when those exist.
- `last_reviewed` means substantive content review, not last file modification.
- Superseded material remains retained and linked; it is not silently deleted.

### 3.3 Identifier policy and migration safety

No new global namespaces are adopted by this programme. The current source-qualified inventory is in [IDENTIFIER_CROSSWALK.md](../governance/IDENTIFIER_CROSSWALK.md), recomputed from the canonical owner documents at the assessment baseline.

Migration and citation rules:

1. The existing owner documents remain authoritative for their own IDs and meanings: FEATURE_REGISTRY, BUSINESS_RULE_REGISTRY, JOURNEY_REGISTRY, SSOT, ARCHITECTURE, DECISIONS and GAP_REGISTER.
2. Preserve every current spelling and source boundary. In particular, do not zero-pad BR-01..BR-35, merge the two ADR-001..011 families, or treat overlapping SSOT/GAP_REGISTER numbers as aliases.
3. Cite ADRs with their source (`SSOT ADR-nnn` or `ARCHITECTURE ADR-nnn`) and conflicting gaps with their source (`SSOT GAP-nnn` or `GAP_REGISTER GAP-nnn`).
4. Candidate target-blueprint families in SSOT V61-30 (`CAP-*`, `FEAT-*`, `BR-T*`, `INV-T*`, `ADR-T*`, `SM-*`, `OPEN-*`, `REVW-*`) remain separate and unratified. They must not be equated with active SSOT/as-built identities.
5. Any future namespaced migration needs an owner-approved target scheme, complete source-to-target mapping, reference inventory, collision disposition, alias/redirect policy and reversible migration plan before references are rewritten.
6. Do not introduce the uploaded package's `DOC-CONTROL`, `ADR-CUR`, `ADR-PROD`, `ADR-TGT`, `GAP-REPO`, `GAP-REQ`, `FR`, `AC`, `TEST` or `RISK` prefixes without an explicit owner decision.
7. A machine-readable report may derive identifier sets from these source owners. It must not become a second manually maintained ID or feature registry.

### 3.4 Requirement-to-evidence traceability

The target relationship is:

`Business outcome → user need/journey → approved feature → functional requirement → business rule → acceptance criterion → API/data/permission boundary → implementation → test → exact-run evidence → release decision`

Not every requirement needs every technical artifact. Where a relationship does not apply, record `NOT_APPLICABLE` with a short reason; never leave it blank or fabricate a link.

Minimum contract:

- Every approved functional requirement has a stable ID, a source/authority, one accountable owner and an owning feature or an explicit cross-cutting scope.
- Every requirement has atomic, observable acceptance criteria. Criteria include positive behavior and relevant negative/failure cases, authorization and data-integrity conditions where applicable.
- Every applicable acceptance criterion links to at least one verification method. A test filename or route reference alone is not sufficient.
- Tests link to the criteria they assert. A test that only visits a route or renders a screen is journey/path evidence, not proof of all business rules on that path.
- Implementation references identify current symbols/paths or generated source locations; they are not hand-maintained claims of completion.
- Generated traceability views derive from existing canonical registries and source/test evidence. Do not create a manually maintained second feature/requirements matrix. The existing mindmap/catalog is stale at the baseline recorded in its own header, so it is not a current traceability certificate; regenerate only after its inputs and generator are checked.
- Coverage reports distinguish `ASSERTION_VERIFIED`, `PATH_LEVEL`, `NOT_RUN`, `FAILING`, `UNKNOWN` and `NOT_APPLICABLE`. Only criterion-level assertions that pass on the exact source revision can satisfy criterion verification.

### 3.5 Evidence record

Every verification claim that affects status or release eligibility records, where applicable:

- requirement and acceptance-criterion IDs;
- test-case ID and test file/symbol;
- exact source commit SHA;
- CI workflow name, run ID and job;
- environment and relevant version/configuration identifiers (without secrets);
- execution timestamp and final conclusion;
- artifact/report reference;
- reviewer or approver where independent review is required;
- superseded evidence reference when a newer run replaces it.

Evidence is stale when the tested head differs from the current target revision, the relevant base/contract changed, a dependent requirement changed, or the environment/fixture no longer represents the claim. A stale result remains historical evidence and cannot certify the newer revision.

### 3.6 Four independent status dimensions

Adopt this as the target model; do not immediately replace existing labels. First map the current feature, tracker and catalog vocabularies.

| Dimension | Target values |
| --- | --- |
| Requirement maturity | `PROPOSED`, `DRAFT`, `APPROVED`, `REJECTED`, `SUPERSEDED` |
| Implementation | `NOT_STARTED`, `IN_PROGRESS`, `PARTIAL`, `IMPLEMENTED`, `NOT_APPLICABLE` |
| Verification | `UNTESTED`, `PARTIALLY_VERIFIED`, `VERIFIED`, `FAILED`, `BLOCKED` |
| Release readiness | `BLOCKED`, `ELIGIBLE`, `RELEASED`, `WITHDRAWN` |

Status invariants:

- `APPROVED` does not mean implemented.
- `IMPLEMENTED` does not mean verified.
- `VERIFIED` requires passing evidence for all applicable acceptance criteria on the current revision.
- `ELIGIBLE` requires all release criteria, required approvals and independent reviews; it is not a deployment record.
- `RELEASED` requires deployment/release evidence for the stated environment.
- A deprecated or rejected requirement cannot be reported as an active verified capability.
- Existing status values remain in place until a reviewed mapping preserves their meaning and historical records.

### 3.7 Dependency governance

The feature register remains the canonical owner of feature dependencies and phase labels. A derived validator must check:

1. Every dependency ID resolves to exactly one feature.
2. No self-dependency or directed cycle exists.
3. Mandatory prerequisites are not deprecated/rejected without an explicit approved exception.
4. A prerequisite is scheduled no later than its dependent feature, or the pair has an explicit owner-approved sequencing exception.
5. Cross-phase dependencies are visible in the roadmap and acceptance plans.
6. Every change to a dependency or phase preserves the prior value and decision evidence.

A fresh table scan at the assessment baseline reproduces the GAP-273 cycle `F-45 → F-115 → F-45` and 24 prerequisite-later-than-dependent findings, with no unknown dependency IDs. Ordering compares the prerequisite's earliest phase with the dependent's earliest phase. Five features use bounded ranges, four use slash-multi labels, five use open-ended `PhN+` labels, and F-38/F-39 have no phase. The five dependency edges touching slash-multi labels are excluded from automated ordering judgments and reported as ambiguous. GAP-273 is not closed by documenting these rules. Every cycle and phase-order pair needs a source-derived report and owner disposition. The auditor must not choose which feature phase or dependency is wrong.

## 4. File-by-file remediation plan

The file paths below identify existing owners. This plan deliberately creates no new feature register, ADR register, gap register, risk register, evidence ledger or second SSOT. Any new structured view must be generated from the source owner or placed inside the existing owner document after approval.

| File or file group | Planned documentation change | Dependency / approval |
| --- | --- | --- |
| `docs/INDEX.md` | Own the navigation and authority order; list each canonical owner once; clarify which reports are snapshots and link this remediation control document. | Documentation-only; no product decision. |
| `docs/governance/DOCUMENTATION_PHASE_STATUS.md` | Own the remediation specification, workstream sequence, gates, open decisions and resume point. Preserve prior audit checkpoints as dated history. | This document. |
| `docs/governance/GOVERNANCE.md` | Own authority classes, source-qualified citation rules, no-duplication policy, traceability chain and four-dimension status semantics. Keep C-13/C-23 open pending owner decisions. | Documentation policy only; no identifier or semantic migration without owner approval. |
| `docs/engineering/DECISIONS.md` | Retain full ADR/decision text and status in its current home; keep ARCHITECTURE and SSOT summaries linked to their own source families. Do not duplicate the crosswalk here. | Owner approval for ADR identity migration; no decision is inferred. |
| `docs/ARCHITECTURE.md` | Keep only the as-built decision summary and link to the canonical decision entries; distinguish implemented architectural facts from intended target choices. | Follow approved ADR crosswalk. |
| `docs/SSOT.md` | Preserve approved founder intent and its existing SSOT ADR/GAP identities; add links to the approved ID crosswalk and remove ambiguity only after the owner decision. Do not bulk-rewrite the 697 KB file before a semantic diff. | Owner approval for any intent or identifier changes. |
| `docs/engineering/TARGET_ARCHITECTURE.md` | Make superseded historical sections unmistakable; remove stale active-looking ADR descriptions only after the ADR crosswalk is approved. Keep genuinely proposed architecture as proposal. | Owner approval for target decisions. |
| `docs/registries/FEATURE_REGISTRY.md` | Remain the feature identity/dependency register; add stable requirement/acceptance references and explicit dependency type where approved. Do not own implementation status. Reconcile GAP-273 from the current 173-row register. | Owner disposition for phase/dependency contradictions. |
| `docs/registries/BUSINESS_RULE_REGISTRY.md` | Remain the sole owner of canonical BR identity and rule text; reconcile stale feature references by semantic meaning, not numeric similarity. | Preserve existing BR identities; owner review for semantic rule changes. |
| `docs/experience/JOURNEY_REGISTRY.md` | Link user outcome, persona, entry/exit conditions, feature and acceptance criteria; distinguish observed application journeys from proposed journeys. | Approved product intent for new behavior. |
| `docs/experience/APP_FLOW.md` | Label routes as observed/as-built, planned or retired; link observed routes to source evidence and journeys. | Source inspection; no route implementation. |
| `docs/engineering/API_CONTRACTS.md` | Link each documented endpoint to contract/schema, authorization rule, feature/requirement and relevant test; clearly date all source-derived endpoint inventories. | Current-source revalidation. |
| `docs/engineering/DATABASE.md` and `docs/system-model/` | Distinguish target schema from migrated schema; link tables, migrations, retention, RLS and authorization to their canonical rules and tests. | No SQL migration edits in this programme. |
| `docs/governance/IDENTIFIER_CROSSWALK.md` | Maintain the source-qualified inventory of existing ADR, GAP, feature, business-rule and journey IDs. It is a citation map only; source documents remain the owners. Recompute on canonical register changes. | Inventory only; no renaming, aliasing or namespace adoption. |
| `docs/governance/GAP_REGISTER.md` | Keep one gap owner; strengthen each active row with source, requirement/decision, severity, acceptance, validation and closure evidence. Recheck GAP-273; add new IDs only for independently verified findings. | Product phase choices require owner decisions. |
| `docs/governance/IMPLEMENTATION_TRACKER.md` | Keep work status only; align status definitions to the approved mapping; require PR/commit/CI evidence for completed rows; mark stale snapshots as historical. | Reconcile live GitHub issue/PR state before changing statuses. |
| `docs/product/TRANSFORMATION_PLAN.md` | Reconcile the feature dependency graph and sequence against owner-approved decisions; do not represent a proposed slice as an approved commitment. | Owner ratification of roadmap decisions. |
| `docs/quality/TESTING.md` | Separate execution procedure from dated run records; use the evidence schema; state exact commit, environment and suite outcomes; never reuse a historical result as current. | Fresh validation runs in the appropriate engineering scope. |
| `docs/quality/SECURITY.md` | Give each critical security requirement a requirement ID, implementation evidence, tests and operational runbook. Record ASVS 5.0 and obtain an owner decision on the target verification level; do not imply certification. | Owner/security approval of target level and policy. |
| `docs/quality/OPERATIONS.md` | Link each operational control to deployed configuration, owner, alert, runbook and latest drill/verification evidence. Separate designed targets from demonstrated operational outcomes. | Operational evidence; production actions are excluded here. |
| `docs/mindmap/` | Regenerate existing graph, catalog, reconciliation and evidence outputs only after canonical inputs and execution results are current. Label generator/input/test commits and retain generated-output ownership. | Generated output only; do not hand-edit. Generator/validator code changes require a separate scope review. |
| `docs/blueprint/` and `docs/archive/target-blueprint/` | Keep unratified proposal labels and decision gates; reconcile counts and acceptance reports; do not promote any proposal into the active roadmap before ratification. | Explicit owner ratification. |
| `docs/reports/`, `docs/history/`, `docs/archive/` | Preserve all historical information; add or correct as-of date, source commit, scope, known limitations and superseding report references. Never relabel an old snapshot as current. | No archive deletion in this programme. |
| `docs/engineering/CODE_REVIEW_SPEC.md` and agent skill documentation | Link documentation changes to existing review/authority rules; avoid copying policy or creating more agents. Generated mirrors remain generated/synchronized from one canonical source. | Agent instruction edits need separate focused review. |

### 4.1 Explicitly excluded from the current documentation-only change

The following are not changed by this plan or by the planning PR:

- application code, tests, schemas, contracts and database migrations;
- `.github/workflows/*`, branch protection, rulesets, repository settings and secrets;
- scripts under `scripts/` or generator implementation code under `docs/mindmap/tools/`;
- deployment infrastructure, operational environments or production data;
- feature phase assignments, business rules, pricing, product scope or blueprint ratification;
- deletion or relocation of archive/history material.

A future documentation quality gate will require workflow/validator changes and therefore must be proposed as a separate engineering change with its own approval, risk assessment and validation.

## 5. Execution phases and exit criteria

| Phase | Work | Exit criteria |
| --- | --- | --- |
| D0 — Baseline and owner decisions | Confirm source commit, inventory scope, canonical owners and outstanding decisions C-13, C-23, GAP-273 and blueprint ratification. | Baseline reproducible; every owner decision is recorded as approved, rejected or still open. |
| D1 — Authority and metadata | Pilot metadata on active canonical documents; correct INDEX and authority links; classify proposals, generated material and snapshots. | No active canonical document has ambiguous authority or missing accountable owner; proposals cannot be mistaken for approval. |
| D2 — Identifier reconciliation | Inventory ADR, GAP, FR, BR, AC, TEST, RISK and OPEN IDs; approve namespaces; create legacy crosswalk; validate references. | No unresolved active collision; all old IDs retained as aliases; every active reference resolves to one intended owner. |
| D3 — Requirements and traceability | Link outcomes, journeys, features, requirements, business rules, acceptance criteria, technical boundaries, tests and evidence. | Every approved in-scope requirement has complete criterion-level traceability or explicit `NOT_APPLICABLE` rationale. |
| D4 — Dependency and roadmap | Recompute the feature DAG from the canonical register; resolve cycles and phase-order exceptions through owner decisions. | No unresolved dependency cycle; every phase inversion has an approved exception or corrected source record. |
| D5 — Status and evidence | Migrate status semantics; re-run applicable validation; refresh tracker, test, security and generated evidence against exact commits. | Status dimensions are independent; every `VERIFIED`/ `RELEASED` claim has qualifying current evidence. |
| D6 — Automated documentation gate proposal | Specify and implement inventory, ID, link, authority, traceability, DAG, generated-output and evidence checks. | Separate approved engineering PR; required checks are observed to run and fail correctly on controlled negative cases before they are called enforced. |
| D7 — Independent audit and acceptance | Independent reviewer samples every canonical domain, conflicts, negative cases and evidence links; owner accepts remaining risks. | Independent review complete; all gates have evidence; unresolved items remain explicitly BLOCKED or accepted by the owner. |

Phases may overlap only where their inputs are stable. Identifier migration cannot precede owner decisions; dependency correction cannot precede owner disposition; generated outputs cannot be treated as fresh before their source evidence is refreshed.

## 6. Documentation acceptance gates

Each gate is recorded as `PASS`, `FAIL`, `PARTIAL`, `NOT RUN`, `BLOCKED` or `WAIVED BY OWNER`. A gate cannot be passed by the author merely because a document says it passed.

| Gate | Objective acceptance condition |
| --- | --- |
| DG-01 Inventory | A reproducible tracked-file inventory records scope, inclusion/exclusion rules, counts, bytes, source SHA and timestamp. |
| DG-02 Authority | Every active canonical subject has one owner; authority class and approval state are explicit; proposals and historical snapshots are visibly non-authoritative. |
| DG-03 Metadata | Required metadata is valid on the agreed active-document scope; values are not fabricated; generated evidence includes provenance. |
| DG-04 Identifiers | Duplicate active IDs are absent; legacy IDs resolve through a reviewed crosswalk; unqualified ambiguous references are absent from active canonical docs. |
| DG-05 Links | Local links and anchors in the governed scope resolve; excluded legacy links are listed with disposition rather than silently ignored. |
| DG-06 Traceability | Every approved requirement maps to acceptance criteria and each applicable criterion maps to implementation and a criterion-level verification method. |
| DG-07 Evidence freshness | Every verification claim used for status includes an exact source SHA and run evidence; old evidence is visibly historical. |
| DG-08 Status integrity | Requirement, implementation, verification and release states are independent and obey the invariants in §3.6. |
| DG-09 Dependency graph | The canonical feature graph is acyclic; all referenced nodes exist; phase inversions are resolved or carry owner-approved exceptions. |
| DG-10 Generated documents | Outputs reproduce deterministically from their declared inputs; generated files are not hand-edited; input and generator commits are recorded. |
| DG-11 Security/operations | Critical controls link to approved requirements, source/config evidence, tests and operating runbooks; unverified operational claims remain open. |
| DG-12 Independent review | A reviewer other than the author verifies conflicts, representative requirement chains, generated outputs, archive preservation and negative validation cases. |
| DG-13 Owner acceptance | Required owner decisions, remaining risks, exceptions and ratification states are explicit. |

The first documentation-only planning PR can pass only the narrow checks relevant to these two Markdown changes. It cannot pass DG-01 through DG-13 as programme-completion claims.

## 7. Owner decisions that must remain open

| Decision | Current record | What the owner must decide |
| --- | --- | --- |
| ADR identity policy | GOVERNANCE C-13 | Decide whether source-qualified citations remain the permanent policy or a new namespaced scheme is needed; approve any complete migration map before changing existing references. |
| GAP identity policy | GOVERNANCE C-23 | Decide whether source-qualified citation remains permanent or a namespaced migration is needed. The verified inventory shows 25 collisions; no mapping is inferred. |
| BR identifier formatting | GOVERNANCE C-9 / BUSINESS_RULE_REGISTRY.md | Decide whether the BR-01..BR-35 two-digit labels should remain as recorded or be migrated with a complete alias/reference plan. No padding is performed by this programme. |
| Feature ordering | GAP-273 | Resolve F-45/F-115 cycle and each verified phase-order inversion; choose whether the phase, dependency or scope is wrong. |
| Status migration | Existing governance, tracker and generated catalog vocabularies | Approve the orthogonal four-dimension model and legacy mapping. |
| Document ownership | INDEX canonical set | Confirm accountable roles/teams for active canonical documents. |
| Blueprint ratification | `docs/blueprint/README.md`, DEC-001 / OD-PRD-31 | Ratify a specific version or explicitly keep it proposed. No implicit ratification. |
| Security verification target | `docs/quality/SECURITY.md` (ASVS 5.0 referenced) | Approve target ASVS verification level and scope, or leave the decision open. |
| SSOT evidence classes | `SSOT.md` "Evidence classes" defines seven classes (`FACT`, `DOCUMENTED REQUIREMENT`, `IMPLEMENTED BEHAVIOR`, `EXTERNAL RESEARCH`, `FOUNDER DECISION`, `INFERENCE`, `OPEN QUESTION`). Counted 2026-12-14, each appears once or twice in the whole file (mostly in the definition and the Part 27 header), so the statements are not tagged. | Decide whether existing claims should be tagged, whether the classes apply only to new claims, or whether the vocabulary should be dropped. `SSOT.md` is preserved unchanged until then. |

No owner decision is inferred from this plan, from previous audit recommendations or from an automated check.

## 8. Completion and reporting rules

The programme is complete only when the relevant DG gates have evidence on the same declared baseline, all owner decisions are recorded, independent review is complete and the owner has accepted the residual-risk statement.

Every remediation batch must report:

- exact branch, head SHA and base SHA;
- files changed and why each file owns the change;
- IDs and links added/changed with legacy mapping;
- commands, validators and test suites actually run;
- exact results, including expected failures and NOT RUN/BLOCKED checks;
- generated artifacts and their input/generator/evidence SHAs;
- owner decisions required and decisions received;
- independent review result and unresolved findings.

A green Markdown formatting or link check does not establish correct product intent, complete traceability, security, production readiness or blueprint ratification.

## 9. Current execution status

### 9.1 Planning record (2026-12-13)

The remediation specification and file-by-file sequence were recorded in this document and linked from `docs/INDEX.md` by the planning change (PR #297). That change altered no other file and claimed no test or build.

### 9.2 Batch 1 — evidence reconciliation and safe corrections (2026-12-14)

**Scope:** documentation only. Base `3bf6b671077d72fe9815f3cb1af55f0a329c76f4` (`main`, merge of PR #297); working branch `claude/modest-mendel-re8hlc`. No application code, test, schema, migration, configuration, workflow, script, generator or archive file was edited, and no document was deleted. Every correction below preserves the prior information or records it as history. Only the read-only commands listed were run; no install, build, typecheck, lint or test suite was run (all **NOT RUN**).

**Checks run and results (at `3bf6b67`, before the edits in this batch unless stated):**

| Check | Method | Result |
| --- | --- | --- |
| Inventory (DG-01 input) | `git ls-files docs` | 194 files, 178 Markdown, 52,189,105 bytes. The remediation brief's 216-source / 38,071,071-byte inventory is a different scope and was not reproduced. |
| Reachability | Followed relative links transitively from `docs/INDEX.md` | 178 of 178 Markdown files reachable; no orphan. 14 files are not linked directly from INDEX (INDEX itself and 13 generated mind-map pages, excluding archive, history, blueprint and generated module pages); the 13 are reached through `mindmap/README.md`. |
| Local links and heading anchors | Script over every tracked `*.md` (5,078 relative links before the edits, 5,091 after; fenced code and inline code skipped; GitHub-style heading slugs) | Before: 635 reported, which fell to 12 after correcting the checker's own slug rule (underscores are kept). Of the 12: 2 were live broken links (`system-model/01-inventory-and-coverage.md` to the removed `autofix/github.md`), 1 a moved generated anchor (`archive/REMOVED_FILES.md`), 9 are `#L5-L10` line-range anchors in `archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART4.md` that never were heading anchors. After the edits: 9 remain, all those line-range anchors in the archived file, left as retained history. External `https://` URLs were not checked (network allow-list). |
| Feature dependency graph (GAP-273) | Parsed the 173 rows of `registries/FEATURE_REGISTRY.md` | Reproduced: 173 unique IDs, all dependencies resolve, no self-dependency, one cycle (F-45 ↔ F-115), 24 phase-order inversions. Recorded in GAP-273; still OPEN for the owner. |
| Identifier series | Enumerated rows in the GAP register, tracker, BR registry, feature registry, GOVERNANCE and `system-model/03` | C-23 confirmed (the same 25 GAP numbers 001–014 and 020–030 in two files). The GAP register has 143 rows over 001–276, so 133 numbers have no row (114–199 is one block). C-19, CF-08, CF-09 and ADR-012 to ADR-014 have no rows. No duplicate row ID and no unresolved `GAP-`, `T-` or `F-` reference was found in active documents. Written up in `governance/IDENTIFIER_CROSSWALK.md` §7.1; `GOVERNANCE.md` keeps a pointer. |
| ADR register completeness | Compared `ARCHITECTURE.md` §26 with `engineering/DECISIONS.md` | §26 did not list ADR-035 to ADR-048 (14 decisions) and listed ADR-016, which its own record calls Proposed, without that status. Corrected. |
| Count claims in active documents | Counted from the tree | Agree with the tree: 68 SQL migrations (`00001`–`00068`); 300 route registrations and 297 unique method and path pairs (regex over `apps/api/src`); 173 features; BR-001 to BR-248 (248 unique IDs); journeys J-01 to J-28; 30 blueprint modules; 1,144 blueprint `FR-` headings. |
| Blueprint acceptance form | Parsed every `### FR-` section in `docs/blueprint/02_MODULES/` | All 1,144 are unique, carry 19 labelled fields and at least three `Given` acceptance cases. The earlier "137 specifications lacking acceptance criteria" review note describes an older checkpoint. Form only; correctness and ratification are untouched. |
| Agent instruction mirror | `node scripts/validate-agent-governance.mjs` | **FAILED**: `Exact-head review gate is missing required marker: workflow_run.pull_requests[0].head.sha`. The skill-mirror comparison did not fail. The failing check concerns a `.github/workflows` file and the validator script, which are outside this documentation-only scope; reported, not changed. |
| Live issue state | `gh api repos/yhsomani/talentsphere-complete/issues/44` to `/50` | All seven open on 2026-12-14, consistent with INDEX ("Open product decisions awaiting the owner"). |

**Corrections made in this batch:**

| File | Change |
| --- | --- |
| `docs/INDEX.md` | Added the current inventory beside the historical consolidation counts; repaired a table row that contained a literal `\n` (the Specialist-council report row was fused into the Remediation-audit row); added the identifier-series warning and pointer. |
| `docs/ARCHITECTURE.md` §26 | Added the ADR-035 to ADR-048 row; marked ADR-016 as Proposed and moved it into numeric order; stated that ADR-012 to ADR-014 are unused here. No decision was changed or approved. |
| `docs/governance/IDENTIFIER_CROSSWALK.md`, `docs/governance/GOVERNANCE.md` | Added §7.1 (unallocated numbers; `C-`, `CF-`, `T-` series) to the crosswalk after merging `main`; `GOVERNANCE.md` points to it. C-13 and C-23 remain open. |
| `docs/governance/GAP_REGISTER.md` | Added the 2026-12-14 recomputation to GAP-273 (status unchanged) and a note that GAP numbering is non-consecutive. |
| `docs/quality/TESTING.md` | Added an evidence-status box (no current-head run; static file counts at `3bf6b67`) and retitled a superseded run that was headed "Latest". |
| `docs/quality/SECURITY.md` §12 | States that ASVS 5.0 is a named framework only: no approved level, no mapping, no assessment, no compliance claim. |
| `docs/blueprint/README.md` | Dated the 106-file count as pre-merge (49 today) and recorded the 2026-12-14 acceptance-form recount. The blueprint stays unratified. |
| `docs/system-model/01-inventory-and-coverage.md` | The two links to the removed `autofix/github.md` now name the commits that removed it. The file stays a dated snapshot. |
| `docs/archive/REMOVED_FILES.md` | One redirect target updated to the current generated module page. |

**Gate status after Batch 1** (an author's assertion; DG-12 needs a reviewer other than the author):

| Gate | Status | Basis |
| --- | --- | --- |
| DG-01 Inventory | PARTIAL | Counts reproducible from `git ls-files`; no committed generator, inclusion rules or timestamped artifact. |
| DG-02 Authority | PARTIAL | INDEX authority order and canonical-owner table exist; no per-document class or accountable owner is recorded (owner decision). |
| DG-03 Metadata | NOT RUN | The pilot needs owner-confirmed owners; none were invented. |
| DG-04 Identifiers | PARTIAL | Series enumerated and no duplicate IDs found; C-13 and C-23 decisions and the legacy crosswalk are open. |
| DG-05 Links | PARTIAL | Local links verified as above; checker is a scratch script and is not enforced; external URLs unchecked; 9 archived line-range anchors excepted. |
| DG-06 Traceability | NOT RUN | No requirement-to-criterion-to-test mapping was built or verified. |
| DG-07 Evidence freshness | PARTIAL | TESTING.md now states that all recorded runs are historical. Tracker, security, catalog and reconciliation evidence still name older commits. |
| DG-08 Status integrity | NOT RUN | The four-dimension mapping is not approved. |
| DG-09 Dependency graph | FAIL | The graph has a cycle and 24 inversions (reproduced). Owner dispositions are required before correction. |
| DG-10 Generated documents | NOT RUN | No generator was run; generated files were not edited. |
| DG-11 Security/operations | NOT RUN | Controls were not re-verified; only a claim boundary was added to SECURITY.md. |
| DG-12 Independent review | NOT RUN | No independent reviewer. |
| DG-13 Owner acceptance | NOT RUN | No owner decision was received. |

**Not done in this batch, with the reason:** identifier migration and namespace adoption (owner decision C-13/C-23); phase or dependency edits (GAP-273, owner); metadata pilot (owners unassigned); status-model migration (owner approval); regeneration of `docs/mindmap/` (needs fresh test evidence and generator-scope review); tracker row re-verification against GitHub pull requests (88 rows; only issues #44 to #50 were checked); security, operations and API-contract claim revalidation against current source (large; the endpoint and migration counts agree, individual statements were not re-read); `SSOT.md` and `TRANSFORMATION_PLAN.md` semantic review (697 KB and proposal respectively; no intent was changed); the automated documentation gate (D6): `main` now has `scripts/docs_governance.py` and a workflow, which this batch did not author or change.

**CI defects found and fixed after the owner asked for CI fixes (2026-12-14, R2, scoped to three files):** (1) `scripts/validate-agent-governance.mjs` required the literal marker `workflow_run.pull_requests[0].head.sha`, which commit `ed52e72` removed when the review gate was bound to the CI-tested SHA (`workflow_run.head_sha`, compared with the PR head and base before any review is accepted). The validator now requires `workflow_run.head_sha` and `EVENT_SHA`, the markers the gate actually uses. (2) `.github/workflows/docs-governance.yml` used tag-pinned actions, which the same validator forbids; checkout and upload-artifact are now pinned to the full SHAs already used by `ci.yml`, and `actions/setup-python` was dropped because the runner image provides `python3` (its SHA could not be resolved from this session). (3) `scripts/docs_governance.py` expected decisions ADR-015..048; ADR-049 (PR #301) is now in range. After the fixes, `node scripts/validate-agent-governance.mjs` passes, `python3 scripts/docs_governance.py` reports no errors (warnings for the owner-gated cycle and 24 inversions remain, by design), the 12 `test_docs_governance.py` tests pass and the 11 Node script tests pass locally. The GitHub Actions run on the pushed head is the authoritative result.

**Review-gate mechanics documented (2026-12-14):** `engineering/CODE_REVIEW_SPEC.md` §27 now describes, from the workflow files, why `Agent review gate` stays in progress (it polls up to 55 minutes for a clean exact-head review), when it fails, goes stale or neutral, and when the Claude fallback may run. No workflow was changed for this.

**Further read-only checks (2026-12-14), all consistent with the documents:** every one of the 297 unique API routes in code appears in `API_CONTRACTS.md`, and the only documented route absent from code (`POST /gamification/claim-activity`) is documented as removed by the GAP-254 remediation; all 33 web routes in `App.tsx` are named in `APP_FLOW.md`; all 68 migration numbers are named in `DATABASE.md` with no duplicate numbers; 118 distinct tables in 119 `CREATE TABLE` statements match `DATABASE.md`; nested `AGENTS.md` files agree with the root policy and the real scripts. One gap fixed: the root `AGENTS.md` repository map omitted `packages/config`, `packages/observability` and `packages/testing` (documented in `ARCHITECTURE.md`); a one-line pointer was added within the 8 KB policy budget enforced by `validate-agent-governance.mjs`. Out-of-range `BR-249`..`BR-268` citations in `SSOT.md` remain under C-9 (locator added; no rule IDs created). **Tracker vs GitHub (2026-12-14):** the pull requests cited in `IMPLEMENTATION_TRACKER.md` (75 numbers) were queried; no `IMPLEMENTED*` row cites an unmerged PR and no `PLANNED`/`APPROVED`/`DISCOVERED` row cites a merged one. One stale claim fixed: T-038 and T-040..T-045 said "draft PR" but their branches (`claude/project-thread-w5da8y`, `claude/project-thread-7ggbzh`) were merged as PRs #158, #159 and #163..#166 on 2026-12-01/02; the status cells now say merged. The rows' test and suite figures were not re-run. **ADR spot-checks against source (2026-12-14, existence only, tests not run):** ADR-035 (`ts_session` cookie, `X-TalentSphere-CSRF`, `mayReturnTokenInBody` in `apps/api/src/session-cookie.ts`, `HttpOnly`/`SameSite=Lax`), ADR-044 (`eraseAccount`, `runDueErasures`, `runRetentionPurge`, `isErasureDue`, `passwordResetPurgeBefore`; the sweep interval in `server.ts` is `60 * 60 * 1000`), ADR-047 (Zod `^4.6.7`) and ADR-048 (`types: ["node"]` in `packages/config` and `packages/domain`), and the named test files for ADR-035, ADR-044 and tracker row T-084 (`tests/integration/application-draft-race.test.ts`; "ADR-084" in an earlier version of this sentence was a typo, no such ADR exists), all exist as described. **Reference sweep over ADR-015..049 (2026-12-14):** every backticked repository path cited in those 35 decisions exists, and every backticked camelCase or snake_case identifier cited in ADR-035..049 occurs in source, migrations, scripts, tests or workflows, except `security_audit_events`, which ADR-037 names only as the rejected option (R-05b) and which correctly has no table. The same sweep over `SECURITY.md` (43 cited paths, 12 identifiers), `OPERATIONS.md` (14 paths), `TESTING.md`, `CODE_STYLE.md` and `ARCHITECTURE.md` (15 paths, 11 identifiers) found no dangling reference; the only unresolved path, `deploy/oracle/.env`, is the operator-created, untracked environment file the runbook tells the operator to write, and `noUnusedLocals`/`noUnusedParameters` are TypeScript compiler options, not code symbols. A mechanical pass over `SSOT.md` (6,868 lines) found no repository paths to resolve and identifier citations (BR 269, F 173, GAP 38, J 28, ADR 14 distinct) that all belong to documented series: the ADR-002..013 and GAP-001..038 numbers absent from the target registers are the SSOT's own namespaces, already recorded in `IDENTIFIER_CROSSWALK.md` (C-13, C-23). This is not the statement-by-statement review, which remains NOT DONE. **Behavioural spot-checks (2026-12-14, source read, tests not run):** ADR-041 (`isVerifiedHiringViewer` in `packages/domain/src/profile.ts` used by the portfolio check; `ORGANIZATION_CREATION` defaults to `admins_only` when deployed and `self_serve` otherwise in `packages/config/src/env.ts`), ADR-046 (`LOG_LEVEL` defaults to `info` in all four `deploy/oracle` compose services; `packageManager` is `pnpm@11.29.0`; Fastify `^5.12.8`; `ci.yml` no longer has `continue-on-error`, matching ADR-047) agree with the documents. ADR-043 (`compileDataExportArchive` in `packages/domain/src/settings.ts`, called by the export route in `server.ts`) and ADR-045 (pool routes resolve organizations through `review_candidates` in `talent-pool-routes.ts`) were also read and agree; resume routes in `resume-routes.ts` answer `NOT_FOUND` for ids that are not the caller's, as ADR-045 says. ADR-036 (candidate accepts only from `offered` to `hired`, `packages/domain/src/applications.ts`; "Offer accepted"/"Offer declined" notifications in `notifications.ts`) and ADR-042 (the parked feature groups `FEATURE_HIRING_EXTRAS`, `FEATURE_COMMUNITY`, `FEATURE_AI_ASSISTANT`, `FEATURE_SEARCH_HISTORY` in `PARKED_FEATURES`/`PARKED_ROUTES`; `SYSTEM_MAINTENANCE` stored as a feature flag) also match the source as read. **Defect found and fixed:** ADR-040 still called the maintenance switch "display-only", while ADR-042 (later) stores it as the `SYSTEM_MAINTENANCE` feature flag; a dated supersession note was added to ADR-040 and its original text kept. ADR-037 (`accountSecurityAudit` writes `adminAudit` for password change and reset) and ADR-038 (`applicationMoveAudit`) functions exist. **Defect found and annotated:** `FLOWMINDMAP.md` (checked 2026-12-01) still said the files volume is not backed up and that the maintenance switch and search history are lost on restart; `deploy/oracle/backup.sh` now archives uploaded files (GAP-209) and ADR-042 stores the switch and parks search history. Dated "Since" notes and a currency banner were added; the diagrams were not redrawn and other post-2026-12-01 drift in that file is not ruled out. **Wording defect fixed:** `mindmap/architecture/BACKEND_ARCHITECTURE.md` said 195 of 300 endpoints are "in `DURABLE_ROUTES`"; the code has 180 durable keys plus 12 stateless keys (195 registrations after duplicates), as `EVIDENCE_REGISTER.md` already stated. Dated count lines in `API_CONTRACTS.md` (163 durable at `6078e2e`) and the 2026-10-23 inventory snapshot are labelled as snapshots and left as history. ADR-039 compose claims (`clamav/clamav-debian:1.4`, `clamav_db` and `files_data` volumes, `CLAMAV_HOST`, both `deploy/oracle` and `deploy/coolify`) match the compose files as read; the arm64 clamd behaviour stays an owner staging check (T-038). ADR-049 is an architecture-direction decision with no behavioural claim to test; its factual context (pnpm modular monolith, 34 `apps/api/src/*-routes.ts` modules, a separate `apps/worker` with `claim.ts`/`loop.ts`/`queue.ts`, and the cited TPD-01/05/06 decisions) was confirmed to exist. **SECURITY.md control table spot-check (2026-12-14, files read, nothing run):** Helmet on the API (`@fastify/helmet` registered in `server.ts`), Caddy `X-Frame-Options DENY`, same-origin CSP (`script-src 'self'`) and one-year HSTS and Permissions-Policy in `deploy/oracle/Caddyfile`, `X-Frame-Options` in the coolify Caddyfile, `partialWithoutDefaults` for update schemas, `sessions_valid_after` (migration 00045), `BYPASSRLS` for `talentsphere_app` in `deploy/oracle/app-role.sql`, and the named tests and `scripts/check-client-secrets.mjs` all exist as described. Also confirmed by reading: PBKDF2-SHA512 default and deployed floor of 210,000 iterations (`auth.ts`, `env.ts`), `PASSWORD_RESET_MAX_PER_HOUR = 3`, a 15-minute login-failure window with `AUTH_RATE_LIMIT_MAX_REQUESTS` defaulting to 10 per address and email and `loginAttemptsPerAddressMax` at twice that (20), and `FILE_SIGNED_URL_TTL_SECONDS = 300`. Also confirmed: the 30-minute reset token life (`PASSWORD_RESET_TTL_MS`), IPv6 addresses counted by /64 (comment in `auth.ts`), and the upload path failing closed (`file-routes.ts`: a deployed API with no scanner refuses uploads, a scan error answers `SERVICE_UNAVAILABLE`, an infected file is refused). **Defect fixed:** the `SECURITY.md` boot-refusal row said `TRUST_PROXY` and rate-limit settings are not checked, but GAP-072 is CLOSED, `productionConfigProblems` refuses an unset `TRUST_PROXY`, and `OPERATIONS.md` already said so; the row now lists the extra refusals (`LOG_LEVEL` debug/trace, test `BILLING_WEBHOOK_SECRET`). Zero or negative rate-limit values fail the env schema (`.positive()` in `env.ts`) in every mode, not only when deployed; `OPERATIONS.md` already says "every environment refuses" these, so it is correct (an earlier note here that it called them deployed-only misread it). **`OPERATIONS.md` environment table (2026-12-14, read against `env.ts` and `server.ts`):** defaults for `PORT` 4000, `HOST` 0.0.0.0, `APP_VERSION` 0.1.0, `AUTH_ACCOUNT_FAILURE_MAX` 50, `BILLING_MODE` disabled, `STORAGE` pg/memory, and the server timeouts (10 s connection, 60 s request, 5 s keep-alive) match. Not verified: the backup, restore, deploy and incident runbooks, which need a host. **SSOT structure and command/name sweeps (2026-12-14, read only):** `SSOT.md` (6,868 lines, 462 headings) has top-level parts 1 to 27 with no gap and no duplicate heading number; its 176 distinct `§` references all resolve, except `§42`, which appears only inside the 2026-11-21 renumbering note as an old number. Its two `TBD` marks are the Premium Candidate price (OD-34) and that same note. Part 27 labels itself a dated record of `main` at `781866f`, so §27.8 item 3 ("CI currently runs nothing after lint") is a dated statement, not a current one: `ci.yml` now runs lint, types, tests, build, Postgres and Playwright. In the living documents (archive, history and reports excluded) every `pnpm` script, and every `node`, `bash`, `sh` or `python` script path written in backticks, exists; every upper-case configuration or constant name written in backticks in `OPERATIONS.md` (53), `SECURITY.md` (16), `ARCHITECTURE.md` (9) and `README.md` (3) exists in code or configuration (four of them live in `packages/domain`, outside the first search scope). This is a statement-by-statement read of none of these documents: the `SSOT.md` read is still not done. **ADR-040 (2026-12-14, read, tests not run):** `skill_freshness` (migration 00025) and `skill_relationships` (00002) tables exist; `skill-freshness-store.ts` and `skill-relationship-store.ts` exist, the latter maps the unique-key error `23505` to `CONFLICT`; `PaidPlans.tsx` asks for `/ai/usage` only when paid plans are offered, as the ADR says; the named tests `tests/pg/skill-freshness.test.ts` and `tests/e2e/durability-sweep.spec.ts` exist. The maintenance-switch residue is superseded by ADR-042 (noted in ADR-040). This proves references resolve, not that each decision's behavioural claim is true; **Corrected 2026-12-14 (a Claude fallback review of PR #312 noted that this sentence contradicted the checks above it):** what the checks recorded in this paragraph did not establish is: that the ADR-037 and ADR-038 audit rows are written in the same transaction as the change (only that the functions exist and are used); ADR-039's clamd behaviour on arm64; ADR-040's write-through and race behaviour (only the tables, stores and error mapping); that the ADR-043 export covers every store erasure clears; ADR-045's erasure delete order and its 503 on a failed object delete; and every `SECURITY.md` and `OPERATIONS.md` statement not named above. ADR-049 states a direction and has no behaviour to test. The earlier wording, "not individually verified", also covered ADR-036, 041, 042, 043, 045 and 046, and was out of date. The dated suite counts and ADR-035..049/SECURITY/OPERATIONS statement-level source checks, the SSOT statement-level read and the generated mind-map evidence refresh remain NOT DONE.

### 9.3 Reconciliation update merged from `main` (PRs #298, #299, #301, #302)

**Current documentation reconciliation update:** the source-qualified identifier inventory is in `docs/governance/IDENTIFIER_CROSSWALK.md`; this baseline refresh records ADR-049 and the generated traceability-matrix limitations. GOVERNANCE.md points to the same existing owners. This is inventory and policy clarification, not identifier migration or additional owner ratification.

**Completed in this documentation batch:** rechecked the canonical feature, business-rule, journey, ADR and GAP source rows at `main` `3bf6b671077d72fe9815f3cb1af55f0a329c76f4`; recorded 173 feature IDs, 248 business-rule rows, 28 journeys, 38 SSOT gap rows, 143 governance gap rows and 25 exact GAP-number overlaps; reproduced the 11-number ADR overlap and preserved the source-qualified citation convention.

**Still open:** C-9, C-13 and C-23 owner decisions; the F-45/F-115 cycle; 24 phase-order findings; five slash-phase dependency edges whose sequencing needs owner clarification; complete acceptance-criterion traceability; four-axis status mapping at individual feature level; refresh of stale generated/test/security evidence; blueprint ratification. No feature phase, dependency, business rule, target ID or approval state has been changed.

**Automation is a separate engineering change:** tests must be written first, then validators implemented against existing source documents, then a workflow exercised with positive and controlled-negative cases. No validator, script, workflow or branch-protection setting is included in this documentation batch.

### 9.4 Knowledge-graph baseline (2026-12-14, measured at `c76cd19`)

**Request.** A documentation knowledge-graph transformation (document structure, semantic, authority/evidence and agent-context layers) was requested on 2026-12-14. It is documentation-only: no scripts, generators, workflows, manifests or generated graph outputs may change. This section is the single progress record for it; no second register is created. Coverage is reported on four separate axes and none is inferred from another.

**Measured baseline** (read-only; `docs/mindmap/master/MASTER_PROJECT_GRAPH.json`, `git ls-files`):

| Axis | Measurement | Reading |
| --- | --- | --- |
| Structural, files | 219 tracked Markdown files; 181 under `docs/`. `docs/INDEX.md` names 72 of the 181 by relative path (0 by a `docs/`-prefixed path). `INDEX.md` itself states that every Markdown file is reachable by following links transitively; that was not re-run for this section. | Reachability rests on that statement; no per-file authority/owner/lifecycle table exists outside the groups in `INDEX.md` and the classes in section 3.1. |
| Structural, sections | The master graph has 9,672 nodes and 21,164 edges. Its node types are code, test, API, rule and feature-hierarchy types plus 449 documented-ID nodes (`DOCF` 173, `DOCBR` 248, `DOCJ` 28). It has **no** document, section, table or diagram node type. | Layer 1 (document structure) does not exist in the graph. |
| Evidence | 4 of the 181 `docs/` Markdown files are cited as evidence by any node or edge. 6,745 of 21,164 edges carry a file and 4,145 a line; 7,518 of 9,672 nodes have no confidence value. | The graph traces code and tests well and documentation hardly at all. |
| Semantic | 20 relation types in use: `CONTAINS` 8,436, `TESTED_BY` 4,713, `IMPLEMENTED_BY` 3,998 and 17 smaller ones. Absent: `DEFINES`, `DESCRIBES`, `GOVERNS`, `EVIDENCED_BY`, `CONFLICTS_WITH`, `SUPERSEDES`, `PROPOSES`, `DERIVED_FROM`, `APPLIES_TO`. | Authority, conflict and supersession are recorded only in prose (`GOVERNANCE.md`, `IDENTIFIER_CROSSWALK.md`, `GAP_REGISTER.md`). |
| Agent usability | `AGENTS.md` (8,189 of its 8,192-byte budget, enforced by `scripts/validate-agent-governance.mjs`) points to `docs/INDEX.md`. `CLAUDE.md` imports it; `GEMINI.md` and `.gemini/settings.json` load it; `.github/copilot-instructions.md` and `.cursor/rules/repository.mdc` direct to it. | Claude Code, Gemini, Copilot and Cursor each reach `AGENTS.md`, and `AGENTS.md` points to `INDEX.md`; whether every Copilot surface loads its instruction file is not verified (the file itself says so). The root file cannot grow. |

**What this means.** The generated graph is the single graph and must be extended, not duplicated. Adding document and section nodes or new relation types means changing `docs/mindmap/tools/*.py`, which is code and therefore outside this documentation-only authorisation. Hand-editing the generated JSON is forbidden. Both are recorded as owner-blocked below. Everything that can be done in Markdown goes into the existing owners: `INDEX.md` (document groups and the agent entry route), `mindmap/DOCUMENTATION_MAP.md` (which tree wins), `GOVERNANCE.md` and this document (authority, lifecycle, conflicts), `GAP_REGISTER.md` and `IMPLEMENTATION_TRACKER.md` (defects and work).

**Ownership for the writing batches** (one writer per file; others review only): `INDEX.md` and `DOCUMENTATION_MAP.md` — one writer per batch; `GAP_REGISTER.md`, `IMPLEMENTATION_TRACKER.md`, `IDENTIFIER_CROSSWALK.md` and `scripts/docs_governance.py` counts move together, so one writer per batch; this document — the integrating agent.

**Owner-blocked (not disguised as done):**

| Item | Why blocked | Needed |
| --- | --- | --- |
| Document and section nodes, the missing relation types, and edge provenance in `MASTER_PROJECT_GRAPH.json` | Needs a change to the generator under `docs/mindmap/tools/`, which is executable code; the generated JSON must not be edited by hand. | Owner authorisation of a separate code change with tests written first. |
| Per-document owner column | Document ownership is an open owner decision (section 7). | Owner names the accountable roles. |
| Semantic and evidence coverage | The graph already holds feature, module, API, rule, test and journey nodes (generated from code), but it records no requirement, decision, gap, risk, security-control, proposal or historical-claim nodes, and none of the missing relations; this baseline measures the gap and does not close it. | Later batches below, each reported on its own axis. |

**Next batches** (documentation only, each its own PR): (1) ontology and document-class table placed in `INDEX.md`/`DOCUMENTATION_MAP.md`, extending section 3.1; (2) per-group inventory with authority and lifecycle; (3) task context paths for the 17 task kinds, as pointers to existing sources with no copied requirements (done, PR #330); (4) maintenance ownership and review triggers (done, PR #331); (5) independent review (done 2026-12-14; ten findings by a read-only reviewer on a non-Opus model, none high and four medium; nine corrected in the follow-up change, and the remark that the ownership trigger table works as a de facto checklist stays open as a design caveat) and re-measurement (done 2026-12-15, PR #333; no axis is complete). No axis is reported complete until it is re-measured.

**Re-measurement after PRs #328 to #332 (2026-12-15, `main` at `916c427`; read-only script, each axis separate):**

| Axis | Result | Change since the baseline |
| --- | --- | --- |
| Structural, files | 181 of 181 `docs/` Markdown files are reached from `docs/INDEX.md` by following relative Markdown links (and a folder's `README.md`); 199 of 219 tracked Markdown files overall. The 20 outside the index's reach are nested agent instructions and adapters outside `docs/`. `INDEX.md` names 72 of the 181 by relative path. Every group of the 219 has a proposed authority class or is explicitly unclassified (`DOCUMENTATION_MAP.md` section 6); no class is ratified. | Reachability is now measured here, not only stated by `INDEX.md`. Classes by group are new. No per-file owner, authority or lifecycle exists. |
| Structural, sections | Unchanged: the generated graph still has no document or section nodes. | None; blocked on the generator change. |
| Semantic | Unchanged: 9,672 nodes, 21,164 edges, the same 20 relation types and none of the nine absent ones. The only semantic additions are in prose: 17 task paths in `INDEX.md` and a trigger table in `GOVERNANCE.md`. | No graph coverage added. |
| Evidence | Unchanged: 4 of 181 `docs/` files cited as graph evidence. | None. |
| Agent usability | 17 task paths, every path in them exists; an independent reviewer opened 9 or more rows and found two with wrong tests, since corrected. Not measured: whether an agent given a real task reaches the right sources using them. `AGENTS.md` is 8,189 of 8,192 bytes. | Paths verified; navigation outcome not tested. |

**Not complete, by axis:** structural coverage of sections, semantic coverage and evidence coverage are not started in the graph; they need the owner-blocked generator change. Per-file ownership needs the owner decision in section 7. No acceptance criterion is reported as satisfied by this re-measurement alone.

**After the document-structure layer (T-092, owner-authorized 2026-12-15; measured on the regenerated graph, each axis separate).** The step `docs/mindmap/tools/docgraph.py` was added with its tests first (`scripts/tests/test_docgraph.py`, 22 tests, red before the tool existed) and run once against the committed graph. The earlier rows above stay as the dated baseline.

| Axis | Result | Limit |
| --- | --- | --- |
| Structural, files | 219 `DOC` nodes, one per tracked Markdown file (the set equals `git ls-files '*.md'`). | None for files. |
| Structural, sections | 10,865 `SEC` nodes, one per ATX heading outside fenced code; the count equals an independent recount. Anchors follow GitHub rules and agree with every anchor the live documents link to (204 unresolved anchors, all under `docs/archive/`). | Tables, diagrams and setext headings are not nodes. |
| Semantic | New sourced relations: `NEXT_SECTION` 9,206, `LINKS_TO` 4,865, `DEFINES` 449 (every F-, BR- and J- row), `REFERENCES` 11,716, plus `CONTAINS` 10,865. The graph now uses 24 relation types. | `GOVERNS`, `SUPERSEDES`, `CONFLICTS_WITH`, `PROPOSES`, `APPLIES_TO`, `EVIDENCED_BY` and `DESCRIBES` are not produced: they need an owner's judgement and the tool does not infer them. Authority class and lifecycle are not attached. |
| Evidence | All 37,101 new edges carry a source file and line. 799 citations of F-, BR- or J- identifiers match no node and are counted, not linked. | This is provenance of where a relation was read from, not verification that the relation is correct. |
| Agent usability | Unchanged from the re-measurement above: the graph is machine-readable but no agent navigation was run against it. | Not measured. |

`MASTER_PROJECT_GRAPH.json` grew from about 10 MB to 25 MB and `ID_LEDGER.json` from 0.9 MB to 2.1 MB. Wiring the new test into `.github/workflows/docs-governance.yml` is a protected-path change and is left to the owner; until then the test runs locally (`python3 -m unittest scripts/tests/test_docgraph.py`). Generated files that print graph totals (`mindmap/catalog/GRAPH_VALIDATION.md`, `mindmap/master/MASTER_PROJECT_MINDMAP.md`) still show the pre-layer totals until the whole pipeline is regenerated.

---

## Historical checkpoint — 2026-12-10

> **Status: working record (2026-12-10).** It says honestly how far the documentation-only audit has got, which existing document plays the role of each register, and where to resume. It is not a requirements source and no gate below has been signed off by the owner.
>
> **Scope rule in force.** Documentation only. No application code, tests, configuration, workflows, `deploy/` or dependency files are changed; a finding that needs such a change becomes a row in [`GAP_REGISTER.md`](../governance/GAP_REGISTER.md). Existing documents are treated as evidence to check against code, not as authority.

## How the work has been done, and its main limit

One agent has done discovery, authorship and verification, working through the repository one document group at a time. Subagent specialists were not used. That means **no gate that requires an independent reviewer can be marked passed by the author.** The only independent look available is the automatic Codex review on each pull request, and it has not given a usable review of this audit's pull requests: it showed "Failed" on #261 and #262 and had not reported on #263 and #264 when they were merged, and #265 is still waiting. Each was reported to the owner at the time.

## Gates

| Gate | Requirement | Status | Evidence or reason |
| --- | --- | --- | --- |
| G0 | Scope and instructions understood | Met | `CLAUDE.md`, `AGENTS.md` read; read-only build-file rule applied (it is why GAP-272 is a register row and `deploy/oracle/README.md` was not edited). |
| G1 | Inventory sufficiently complete | Partly met | 197 Markdown files in the repository, 176 under `docs/`, were listed. No per-file verification table exists; coverage is in the table below. |
| G2 | Implementation evidence collected | Partly met | Routes, migrations, tables, pages, durability list, pricing constants and CI steps were counted against docs. Not every service, worker job or workflow was read. |
| G3 | Independent product discovery | Started | [`../product/IDEAL_STATE_GAP_ANALYSIS.md`](../history/consolidated-2026-12/IDEAL_STATE_GAP_ANALYSIS.md), ten capabilities, all Proposed. |
| G4 | Conflicts and omissions classified | Partly met | Findings are in `GAP_REGISTER.md` (through GAP-274) and `GOVERNANCE.md` conflicts C-xx. Not every register row has been re-verified. |
| G5 to G6 | Requirements and architecture reconstructed | Not met | Needs owner decisions on the Proposed rows. |
| G7 | SSOT and authority hierarchy | Exists, not re-validated | [`../INDEX.md`](../INDEX.md) canonical set and status read order. Duplicate authorities such as the two ADR numbering schemes (C-13) remain open. |
| G8 | Remediation complete | Not met | See "Not yet audited". |
| G9 | Independent review | Not met | See the limit above. |
| G10 | Validation passed | Partly | Prettier check on edited files and a repository link check were run per change. Mermaid syntax and duplicate-content checks were run only through the mind map generator's own validation. |
| G11 to G12 | Acceptance and engineering authorization | Not met | Need the owner. |

## Registers: where each one lives today

| Requested register | Existing home | Gap |
| --- | --- | --- |
| Document inventory and verification | [`../INDEX.md`](../INDEX.md) (canonical set); [`../mindmap/quality/DOC_CODE_RECONCILIATION.md`](../mindmap/quality/DOC_CODE_RECONCILIATION.md) (generated) | No per-file verification status table. |
| Conflict register | [`GOVERNANCE.md`](../governance/GOVERNANCE.md) C-xx; [`../system-model/03-conflicts-conditions-audit.md`](../history/consolidated-2026-12/system-model/03-conflicts-conditions-audit.md) (dated 2026-10-23) | The system-model copy is a snapshot. |
| Gap register | [`GAP_REGISTER.md`](../governance/GAP_REGISTER.md) | None for format. |
| Feature discovery | [`../product/IDEAL_STATE_GAP_ANALYSIS.md`](../history/consolidated-2026-12/IDEAL_STATE_GAP_ANALYSIS.md), [`../product/TRANSFORMATION_PLAN.md`](consolidated-2026-12/TRANSFORMATION_PLAN.md) | First pass only. |
| Requirements and traceability | [`../registries/FEATURE_REGISTRY.md`](../registries/FEATURE_REGISTRY.md), [`../registries/BUSINESS_RULE_REGISTRY.md`](../registries/BUSINESS_RULE_REGISTRY.md), [`../experience/JOURNEY_REGISTRY.md`](../experience/JOURNEY_REGISTRY.md) | No requirement-to-test matrix was checked end to end. |
| Decisions and architecture | [`../engineering/DECISIONS.md`](../engineering/DECISIONS.md) (ADR-015 to ADR-048), [`../ARCHITECTURE.md`](../ARCHITECTURE.md) | ADR numbering collision C-13 open. |
| Risk and technical debt | `GAP_REGISTER.md` severities; `TRANSFORMATION_PLAN.md` risk table | No separate risk register. |
| Remediation | [`IMPLEMENTATION_TRACKER.md`](../governance/IMPLEMENTATION_TRACKER.md) | None for format. |
| Engineering backlog | `GAP_REGISTER.md` rows marked OPEN or PARTIAL; tracker T-rows | Rows are not all in the backlog template (finding, requirement, acceptance criteria, tests). |
| Validation | [`../quality/TESTING.md`](../quality/TESTING.md) (code); this file (docs) | Validation results for the docs are recorded in pull request descriptions, not in one file. |

No new parallel register files were created on purpose: a second copy of the same list would become a second authority.

## Not yet audited (exact resume point)

`docs/experience/` (design system, journeys); `FEATURE_REGISTRY.md` statuses against code; `CODE_STYLE.md`, `CODE_REVIEW_SPEC.md`, `FREE_FOR_DEV_REVIEW.md`; the unchecked parts of `API_CONTRACTS.md` and `OPERATIONS.md`; `COMPANY.md`, `GEMINI.md`, `RETICLE.md`; `deploy/oracle/RECOVERY.md` and `NEW_SUPABASE_PROJECT.md` against their scripts; dated reports in `docs/reports/` (only whether any is presented as current). The blueprint (about 29,000 lines, target intent) was checked for status wording, not claim by claim.

## Three audits

| Audit | State |
| --- | --- |
| A, completeness | Partly done: missing deploy README content (GAP-272) and ten capability rows. |
| B, correctness | Most of the work so far: counts, paths, ADR range, constants, pricing, security claims, links. |
| C, ideal state | Started (ten rows). Separate findings, not yet reconciled by anyone other than the author. |

## Known open items needing the owner

GAP-271 (moderation appeal window), GAP-272 (deploy README), GAP-273 (feature register phase order), GAP-274 (status read order wording), BR-091 versus lessons rule (GAP-083), ADR numbering scheme (C-13), and the decision status of every row in the ideal-state analysis.

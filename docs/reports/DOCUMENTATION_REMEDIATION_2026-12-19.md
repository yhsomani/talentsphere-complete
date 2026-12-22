# Documentation remediation record, 2026-12-19 to 2026-12-22

> **Status.** Dated record, closed. Five overlapping files in `docs/governance/` described one documentation audit and its follow-up. They were merged here on 2026-12-22 with their text unchanged except heading levels and links. Rows below keep the state they had when merged; none of them is a live register.
>
> **Where the open rows live now.** Live registers own them, so nothing is tracked twice:
>
> | Open row here | Live owner |
> | --- | --- |
> | DOC-001, DG-009 (ADR namespaces) | [GOVERNANCE](../governance/GOVERNANCE.md#documentation-conflicts-open-2026-10-21) C-13 |
> | DOC-002, DG-010 (intended stack versus built stack) | GOVERNANCE C-5 |
> | DOC-003, DG-011 (business-rule IDs past BR-248) | GOVERNANCE C-9 |
> | DOC-006, DG-001 to DG-004 (endpoint, screen and journey traceability) | [GAP_REGISTER](../governance/GAP_REGISTER.md) GAP-113 |
> | DOC-009, DG-006 (hosted migrations, RLS, restore) | GAP-021 and GAP-101 |
> | DOC-010 (feature status) | [FEATURE_REGISTRY](../registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22) |
> | DOC-012, DOC-016, DG-015 (unratified authority model, unassigned owners) | [DOCUMENT_AUTHORITY](../governance/DOCUMENT_AUTHORITY.md) §9 |
>
> The baseline measured before this work is [`DOCUMENTATION_REMEDIATION_BASELINE.md`](DOCUMENTATION_REMEDIATION_BASELINE.md); the next audit is [`DOCUMENTATION_AUDIT_2026-12-22.md`](DOCUMENTATION_AUDIT_2026-12-22.md).

## 1. Audit report (findings DOC-001 to DOC-016)

_Former file: `docs/governance/DOCUMENTATION_AUDIT_REPORT.md` (title: "Documentation audit report")._

**Audit date:** 2026-12-19
**Scope:** project-wide documentation, generated views, architecture records, traceability, links, diagrams, and maintenance tooling.
**Method:** read-only inspection of 233 Markdown/MDX files, implementation references, generated inventories, source code, tests, CI, and all documentation artifacts.

### Executive result

The documentation system has strong authority and governance intent, but it is not current enough to support a clean traceability or release-readiness claim. No Critical issue was established from static documentation evidence. The highest risks are stale live counts, unresolved authority conflicts, unsafe business-rule references, incomplete feature/API traceability, non-current execution evidence, and broken historical links.

### Findings

| ID | Severity | Finding | Evidence | Status |
| --- | --- | --- | --- | --- |
| DOC-001 | High | ADR namespaces are ambiguous. `SSOT`, `ARCHITECTURE`, and `engineering/DECISIONS.md` use overlapping bare ADR numbers with different meanings. | `docs/governance/GOVERNANCE.md` (conflicts C-13 and C-23); `docs/governance/IDENTIFIER_CROSSWALK.md`; `docs/SSOT.md` §12.12; `docs/ARCHITECTURE.md` §26; `docs/engineering/DECISIONS.md` | Open; source-qualified citations required until owner decision |
| DOC-002 | High | Intended Supabase Auth/JWT architecture conflicts with the as-built custom PBKDF2/HMAC-cookie architecture. | `docs/SSOT.md` §12.8 and §12.12 (SSOT ADR-001); `docs/ARCHITECTURE.md` §12; `docs/governance/GOVERNANCE.md` (conflict C-5) | Open owner decision |
| DOC-003 | High | SSOT cites business-rule ranges beyond the canonical registry and overlaps existing BR meanings. | `docs/SSOT.md`; `docs/registries/BUSINESS_RULE_REGISTRY.md`; `docs/governance/IDENTIFIER_INTEGRITY.md` §3.4 | Open owner decision; do not invent IDs |
| DOC-004 | High | `docs/system-model/01-inventory-and-coverage.md` contained stale current-looking counts. | `docs/system-model/01-inventory-and-coverage.md`; current source inventory | Complete — current source banner added and old figures explicitly marked historical |
| DOC-005 | High | API contract documentation contained contradictory endpoint and durability snapshots in one current-looking section. | `docs/engineering/API_CONTRACTS.md` endpoint-index preamble | Complete — one current measurement added and older measurements explicitly marked historical |
| DOC-006 | High | Generated traceability is incomplete: 131/144 derived journeys match executed-test evidence; 30 features lack source/test citation; 200 endpoints and 29 screens lack canonical-ID trace. | `docs/mindmap/VALIDATION_REPORT.md`; `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md`; `docs/mindmap/quality/IMPLEMENTATION_GAPS.md` | Open evidence gap |
| DOC-007 | High | Generated PWA gap text contradicted code and as-built architecture. | `docs/mindmap/quality/IMPLEMENTATION_GAPS.md`; `apps/web/src/main.tsx`; `apps/web/public/sw.js` | Complete — registration, cached shell, API bypass, and offline-sync limitation are now stated |
| DOC-008 | High | Test evidence is not current-head evidence. Dated snapshots at `e2fac96` and `05ef130` are older than the PR head. | `docs/quality/TESTING.md` ("Evidence status"); `docs/mindmap/quality/EXECUTION_RESULTS.json` (removed 2026-12-21); current commit | Open; publish one current-head ledger |
| DOC-009 | High | Hosted Supabase parity for migrations 00056–00068, RLS, and restore acceptance is unverified. | `docs/engineering/HOSTED_SUPABASE.md` ("Behind the repository"); `docs/ARCHITECTURE.md` §3 and §23 | Explicitly unverified; release gate |
| DOC-010 | Medium | The feature registry is an identity register, not a complete implementation-status register. | `docs/registries/FEATURE_REGISTRY.md` (introduction); generated reconciliation | Open traceability work |
| DOC-011 | Medium | SSOT contains a stale live-document migration count of 55 versus current 68. | `docs/SSOT.md` §27.3; generated reconciliation | Needs historical label or correction |
| DOC-012 | Medium | Proposed document registry and document authority records use stale baseline counts and are not ratified. | `docs/governance/DOCUMENT_REGISTRY.md`; `DOCUMENT_AUTHORITY.md` | Explicitly proposed; refresh before enforcement |
| DOC-013 | Medium | Structural graph validation does not prove semantic coverage. 72 source files are inventory-only and dynamic SQL/ad-hoc transitions may be missed. | `docs/mindmap/catalog/GRAPH_VALIDATION.md` | Documented limitation |
| DOC-014 | Medium | 154 tracked local Markdown links are broken, mainly in retained archive/history documents. | `docs/archive/target-blueprint/23_MIGRATION_AND_EVOLUTION.md`; related archive/history files | Closed 2026-12-21: re-measured 0 broken link targets (see DG-012) |
| DOC-015 | Low | Legacy BR identifier formatting mixes two- and three-digit forms. | `docs/registries/BUSINESS_RULE_REGISTRY.md`; `tests/unit/registry-id-tags.test.ts` | Compatibility rule; retain and document |
| DOC-016 | Informational | Ownership and lifecycle controls remain proposals with unassigned owners. | `docs/governance/DOCUMENT_AUTHORITY.md`; `DOCUMENT_REGISTRY.md` | Owner decision required |

### Positive controls

- `docs/INDEX.md` defines an authority order and distinguishes intent, as-built, generated, and historical material.
- Governance documents preserve unresolved conflicts instead of silently choosing an authority.
- Architecture validation reports identify source revision, scope, and limitations.
- The current code and test checks pass independently of the documentation findings.

### Recommended order

1. Correct stale live counts and publish one current-head verification ledger.
2. Enforce source-qualified ADR references and resolve the SSOT/as-built stack decision.
3. Reconcile unsafe BR citations without allocating unapproved identifiers.
4. Close endpoint, screen, feature, and journey traceability gaps or mark them explicitly unmapped.
5. Disposition all broken retained links.
6. Retain the frozen machine-readable datasets until the owner decides otherwise (their generators were removed on 2026-12-21); remove only standalone visual derivatives.

### Remediation pass 2 — 2026-12-20

The follow-up pass after PR #396 updated the living system-model and API count summaries,
corrected the PWA gap classification, corrected the accessibility evidence limitation to
reflect the installed axe-based suite, and added explicit current-versus-historical source
navigation to the architecture README and documentation index. These edits do not resolve
owner decisions, hosted-environment evidence, or incomplete traceability.

### Repository refresh — 2026-12-21

**Current source baseline:** `main` at `2ad1143bb934a65b482263ab1faca51738b447d6` (tree `60b35e802e16df7f852a7075c94d98a3053d03f5`), after the documentation-only merge of PR #397.

A fresh recursive Git-tree measurement found:

| Measure | Result |
| --- | ---: |
| Tracked files under `docs/` | 223 |
| Tracked Markdown/MDX under `docs/` | 205 |
| Tracked Markdown/MDX across the repository | 242 |
| Directory entries below `docs/` | 28 |
| JSON / Python / CSV / DOT / MJS files under `docs/` | 6 / 7 / 2 / 1 / 2 |
| Standalone SVG / MMD / PNG files under `docs/` | 0 / 0 / 0 |

The earlier 2026-12-19 inventory's 238 files under `docs/` and 233 repository Markdown/MDX files came from a working-directory scan. The figures above count tracked Git-tree paths. They are different measurement methods and must not be interpreted as nine deleted files. The refreshed counting method and inventory are recorded in [DOCUMENTATION_INVENTORY.md](../history/consolidated-2026-12/DOCUMENTATION_INVENTORY.md), and the [documentation index](../INDEX.md) now points to that baseline.

#### Workflow evidence at the refresh

- The `docs-governance` workflow completed successfully for this main SHA (run [50667812620](https://github.com/yhsomani/talentsphere-complete/actions/runs/50667812620)).
- Agent governance validation completed successfully for this main SHA (run [50667812603](https://github.com/yhsomani/talentsphere-complete/actions/runs/50667812603)).
- Main CI run [50667812511](https://github.com/yhsomani/talentsphere-complete/actions/runs/50667812511) was still `in_progress` when inspected. No current-head full CI pass is claimed here.
- The GitHub branch endpoint reported `main` as `protected: false`; repository merge protection remains an owner/admin action.

These workflow results establish only the checks those workflows execute. They do not prove semantic equivalence, all-document content correctness, feature completion, an independent PR review, a hosted database state, staging delivery, restore acceptance or production readiness.

#### Scope and limitations of this refresh

This refresh remeasured the complete tracked documentation path inventory and re-reviewed the controlling authority, index, inventory, registry, PRD scope, feature registry, latest product audit and prior disposition decisions. It did **not** perform a line-by-line semantic review of all 242 Markdown/MDX files. No semantic duplicate classifier was used, no archive or mirror was deleted, and no unresolved contradiction or owner decision was silently resolved. A corpus-wide manual semantic review remains unclaimed; the structural validators remain structural checks only.

The latest product audit and PRD §8 continue to require stabilization before feature expansion. The exact owner-approved GA feature-ID and journey-ID set remains absent. No feature or journey is promoted to GA by this documentation refresh.

## 2. Final audit summary

_Former file: `docs/governance/FINAL_DOCUMENTATION_AUDIT.md` (title: "Final documentation audit")._

### Executive summary

The repository has a well-defined documentation authority model, but its current documentation is a mixture of current as-built records, dated generated snapshots, proposed governance, and retained historical material. The Markdown-only remediation completed the safe visual migration: seven architecture Mermaid sources and seven SVG derivatives were consolidated into [`docs/architecture/README.md`](../history/consolidated-2026-12/architecture/README.md), and standalone architecture HTML/visual outputs are no longer part of the maintained documentation set.

The repository is **PARTIAL**, not PASS. The second remediation pass corrected the stale current-looking count summaries, PWA contradiction, accessibility limitation, and current-versus-historical navigation. High-priority issues remain in authority conflicts, business-rule references, endpoint/feature/journey traceability, current-head full-suite evidence, hosted database parity, and retained broken archive links.

### Repository audit statistics

The table is the 2026-12-19 filesystem measurement that this audit used. Re-measured on 2026-12-21 with `git ls-files` at `dd1a8cb`: 242 tracked Markdown/MDX files, 205 Markdown/MDX and 223 tracked files under `docs/`, and 0 broken local Markdown link targets (DG-012).

| Measure | Result |
| --- | ---: |
| Tracked Markdown/MDX files inspected | 233 |
| Markdown files under `docs/` | 196 |
| Documentation files under `docs/` | 238 |
| Standalone SVG files migrated and removed | 7 |
| Standalone architecture MMD files migrated and removed | 7 |
| Master MMD source still requiring generator retirement | 1 |
| Machine-readable graph/inventory JSON datasets retained by exception (all removed 2026-12-21) | 6 |
| Broken tracked local Markdown targets | 154 |
| Critical findings established | 0 |
| High findings | 10 |
| Medium findings | 5 |
| Low findings | 1 |
| Informational findings | 1 |

### Final documentation architecture

The entry point remains [`../INDEX.md`](../INDEX.md). Authority is split by purpose: `SSOT.md` for intended product truth, `ARCHITECTURE.md` and code/tests for as-built truth, registries for canonical identity, quality documents for dated verification, governance registers for conflicts and gaps, generated Markdown views for source-derived navigation, and archive/history for historical evidence.

Visual architecture is now maintained in [`../architecture/README.md`](../history/consolidated-2026-12/architecture/README.md). Machine-readable graph and evidence datasets remain explicitly classified as generator data, not human documentation, until their consumers are migrated.

### Remaining high-priority findings

- ADR namespaces are ambiguous and require source-qualified citations plus an owner decision.
- SSOT intent and the as-built authentication/deployment stack conflict.
- SSOT business-rule ranges exceed the canonical registry and require semantic reconciliation.
- Feature, endpoint, screen, and journey traceability is incomplete.
- Existing execution snapshots do not prove the current PR head.
- Hosted Supabase parity, RLS, and restore evidence remain unverified.
- Historical archive links require disposition.

Detailed evidence and acceptance criteria are in [`DOCUMENTATION_AUDIT_REPORT.md`](#1-audit-report-findings-doc-001-to-doc-016) and [`DOCUMENTATION_GAP_REGISTER.md`](#4-documentation-gap-register-dg-001-to-dg-015). Work state is tracked in [`DOCUMENTATION_REMEDIATION_TRACKER.md`](#3-remediation-tracker).

### Validation performed

- Repository-wide Markdown, SVG, MMD, JSON, reference, and tooling inventory.
- Three independent read-only audit passes for structure/links, implementation traceability, and standalone artifact migration.
- Mermaid architecture content migrated into Markdown code fences.
- Architecture source documents preserved and linked.
- Post-main lint, typecheck, and build checks passed; the existing Vite bundle-size warning remains. The full-suite evidence is still dated and is not claimed as current-head evidence.
- The follow-up pass corrected current-count, PWA, accessibility, and source-provenance documentation conflicts without changing application behavior.
- Remaining validation work is tracked explicitly rather than claimed complete.

### Final verdict

**PARTIAL —** the safe Markdown-only migration and audit deliverables are complete. High-priority documentation correctness, traceability, ownership, and hosted-environment evidence gaps remain open or require owner decisions.

## 3. Remediation tracker

_Former file: `docs/governance/DOCUMENTATION_REMEDIATION_TRACKER.md` (title: "Documentation remediation tracker")._

| Track | Work item | State | Evidence / next action |
| --- | --- | --- | --- |
| Architecture | Embed seven architecture maps in Markdown | Complete | [`../architecture/README.md`](../history/consolidated-2026-12/architecture/README.md) |
| Architecture | Remove standalone SVG and MMD visual derivatives | Complete | [`MARKDOWN_MIGRATION_REGISTER.md`](#5-markdown-migration-register) |
| Audit | Create and refresh repository inventory | Complete | [`DOCUMENTATION_INVENTORY.md`](../history/consolidated-2026-12/DOCUMENTATION_INVENTORY.md); refreshed 2026-12-22 from main `e71face6b826d3a1c9146c4e66700c6db7ac61eb` using the recursive Git tree (205 tracked docs files, all Markdown; 242 Markdown/MDX repository-wide). |
| Audit | Record severity-ranked findings | Complete | [`DOCUMENTATION_AUDIT_REPORT.md`](#1-audit-report-findings-doc-001-to-doc-016) |
| Audit | Record documentation and traceability gaps | Complete | [`DOCUMENTATION_GAP_REGISTER.md`](#4-documentation-gap-register-dg-001-to-dg-015) |
| Governance | Record standalone artifact migration and retained data exceptions | Complete | [`MARKDOWN_MIGRATION_REGISTER.md`](#5-markdown-migration-register) |
| Governance | Record exact remediation states | Complete | This tracker |
| Current counts | Refresh stale system-model inventory | Complete | `docs/system-model/01-inventory-and-coverage.md`; the historical source banner remains dated and is not replaced by this repository-wide inventory. |
| Current counts | Reconcile API contract historical/current paragraphs | Complete | `docs/engineering/API_CONTRACTS.md`; active measurement is 300 registrations, 297 unique pairs, 180 durable, 12 stateless |
| Current evidence | Publish one current-head test/build ledger | Complete for `dd1a8cb` (2026-12-21) | `docs/quality/TESTING.md`, maintained by hand |
| Traceability | Resolve unmapped endpoint/screen/feature associations | Pending | DG-001 through DG-004 |
| Authority | Resolve ADR namespace conflict | Owner decision | DOC-001 / DG-009 |
| Authority | Resolve SSOT versus as-built stack conflict | Owner decision | DOC-002 / DG-010 |
| Identifiers | Reconcile SSOT BR ranges semantically | Owner decision | DOC-003 / DG-011 |
| Deployment | Verify hosted migrations, RLS, and restore acceptance | Blocked | DG-006; requires authorized target evidence |
| Links | Repair or disposition 154 archive/history links | Complete (re-measured 2026-12-21: 0 broken; DG-012) | DOC-014 / DG-012 |
| Generator | Replace standalone MMD/HTML/visual output generation | Complete | Markdown maps exist; the generators and their machine data were removed on 2026-12-21 |
| Generator | Retire architecture HTML explorer | Complete | Replaced by Markdown maps and hierarchy documents |
| Data contracts | Replace graph/ledger JSON only with tested Markdown-compatible contracts | Superseded 2026-12-21 | The owner had every dataset removed instead, with the generators that read them; see `MARKDOWN_MIGRATION_REGISTER.md` |
| PWA | Correct service-worker/offline-shell documentation | Complete | `docs/mindmap/quality/IMPLEMENTATION_GAPS.md` now matches `apps/web/src/main.tsx` and `apps/web/public/sw.js`; offline sync remains unimplemented |
| Navigation | Clarify current versus historical architecture sources and refresh tracked documentation counts | Complete | `docs/architecture/README.md`, `docs/INDEX.md`, `docs/DIAGRAM_MAP.md`, and `DOCUMENTATION_INVENTORY.md`; current Git-tree baseline `2ad1143bb934a65b482263ab1faca51738b447d6`. |
| Feature evidence | Refresh feature-status authority and prevent route/priority-based completion claims | Complete | `docs/registries/FEATURE_REGISTRY.md`; exact-commit source and test evidence remains authoritative, and the 2026-12-20 product audit is a dated domain-level snapshot. |
| Current main evidence | Record PR #397 baseline and actual workflow states | Complete | `DOCUMENTATION_AUDIT_REPORT.md`; docs-governance and agent-governance passed, while main CI run `50667812511` was still in progress at inspection. |
| Semantic deduplication | Full corpus-wide manual semantic review | Pending | Follow `GOVERNANCE.md` §2. No similarity-based classification, automated merge or deletion; no complete all-file semantic pass is claimed. |

### Completion rule

A row may move to Complete only when the stated evidence exists on the exact branch head. Product decisions and hosted-environment evidence cannot be marked complete by documentation edits alone.

## 4. Documentation gap register (DG-001 to DG-015)

_Former file: `docs/governance/DOCUMENTATION_GAP_REGISTER.md` (title: "Documentation gap register")._

This register separates missing documentation from missing implementation and from unverified deployment evidence. It does not convert an undocumented behavior into a product requirement. Counts below come from the cited audit or generated snapshots; unless a row names a fresh source revision, do not present them as current measurements. Rerun the relevant structural/generation checks before closing a count-based gap.

| Gap ID | Area | Description | Evidence | Severity | State | Acceptance evidence |
| --- | --- | --- | --- | --- | --- | --- |
| DG-001 | Traceability | 200 current API registrations have no feature/business-rule trace. | `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md` | High | Open | Every endpoint has an F-/BR-/J- link or an explicit `UNMAPPED — OWNER CONFIRMATION` row |
| DG-002 | Traceability | 29 of 33 screens have no documented-ID trace. | `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md` | High | Open | Screen inventory maps route, capability, journey, and test evidence |
| DG-003 | Traceability | 30 registered features lack source or test citation. | `docs/mindmap/quality/IMPLEMENTATION_GAPS.md` | High | Open | Feature evidence row with source path and executed test or explicit gap |
| DG-004 | Journeys | 13 of 144 derived journeys lack executed-test evidence. | `docs/mindmap/VALIDATION_REPORT.md` | High | Complete — re-measured 2026-12-21: the mind map regenerated from a full run at `dd1a8cb` matches 145/145 e2e-derived journeys to executed tests (`docs/mindmap/VALIDATION_REPORT.md`, 16/16 checks) | Current-head browser evidence or explicit `UNVERIFIED` status |
| DG-005 | Verification | No single current-head ledger covers source, typecheck, lint, unit, integration, security, PG, E2E, and build evidence. | `docs/quality/TESTING.md`; `docs/mindmap/quality/EXECUTION_RESULTS.json` (removed 2026-12-21) | High | Complete for `dd1a8cb` — `docs/quality/TESTING.md` "Latest measured run (2026-12-21, `main` at `dd1a8cb`)" names the SHA, date, commands and results of install, build, typecheck, lint, Vitest (unit, integration, security), PostgreSQL, Playwright and node tests. A later head needs its own row; CI runs remain the per-PR record | One Markdown ledger naming SHA, timestamp, commands, and results |
| DG-006 | Deployment | Hosted schema parity and restore/RLS acceptance for migrations 00056–00068 are unverified. | `docs/engineering/HOSTED_SUPABASE.md`; `docs/ARCHITECTURE.md` | High | Blocked | Owner-authorized disposable/hosted evidence and recorded target SHA |
| DG-007 | Documentation | System-model inventory had obsolete current-looking counts. | `docs/system-model/01-inventory-and-coverage.md` | High | Complete — documentation remediation | Current source-measured banner added; historical figures are explicitly scoped and retained |
| DG-008 | Documentation | API contract section contained conflicting historical and current counts. | `docs/engineering/API_CONTRACTS.md` | High | Complete — documentation remediation | One current source measurement added; older measurements are explicitly historical |
| DG-009 | Authority | ADR namespaces are ambiguous. | `docs/governance/GOVERNANCE.md:C-13` | High | Owner decision | Source-qualified references and ratified convention |
| DG-010 | Authority | SSOT and as-built architecture disagree on authentication/deployment stack. | `docs/governance/GOVERNANCE.md:C-5` | High | Owner decision | Transition statement naming intent, as-built state, and convergence conditions |
| DG-011 | Identifiers | SSOT cites BR ranges beyond canonical registry. | `docs/governance/IDENTIFIER_INTEGRITY.md` | High | Owner decision | Semantic crosswalk or approved new IDs; no invented rules |
| DG-012 | Links | Retained archive/history material had 154 broken local targets in the 2026-12-19 audit; current count has not been rerun at main `2ad1143bb934a65b482263ab1faca51738b447d6`. | Repository-wide Markdown link audit (2026-12-19 snapshot) | Medium | Complete — re-measured 2026-12-21 at this branch: 0 broken local link targets in `docs/archive/`; the 6 matches in `docs/history/` are regular-expression and prose fragments inside retained data records, not links. `scripts/documentation_integrity.py` also checked no link whose text is a code span until 2026-12-21; that blind spot is fixed with a regression test, and the 2 broken links it then exposed (`docs/architecture/GENERATOR_VALIDATION.md`) were fixed in their generator | Each link repaired, redirected to removal record, or explicitly marked historical |
| DG-013 | Generated evidence | 72 of 656 source-like files are inventory-only; structural presence is not semantic coverage. | `docs/mindmap/catalog/GRAPH_VALIDATION.md` | Medium | Documented limitation | Semantic sampling plan or explicit limitation in current reports |
| DG-014 | PWA | Generated gap text said no service worker while code registers one. | `docs/mindmap/quality/IMPLEMENTATION_GAPS.md`; `apps/web/src/main.tsx`; `apps/web/public/sw.js` | High | Complete — documentation remediation | Gap view now records production registration, cached app-shell behavior, API bypass, and remaining offline-sync limitation |
| DG-015 | Ownership | Proposed document authority and registry have unassigned owners. | `docs/governance/DOCUMENT_AUTHORITY.md`; `DOCUMENT_REGISTRY.md` | Informational | Owner decision | Ratified ownership/lifecycle metadata |

### State definitions

- **Open:** remediation is defined but not complete.
- **Unverified:** the repository does not contain the evidence needed to claim completion.
- **Blocked:** evidence requires an owner-authorized environment or product decision.
- **Owner decision:** the documentation cannot choose between contradictory intent or identifiers.
- **Documented limitation:** the limitation is recorded and must not be presented as coverage.

## 5. Markdown migration register

_Former file: `docs/governance/MARKDOWN_MIGRATION_REGISTER.md` (title: "Markdown migration register")._

**Policy:** Active documentation, diagrams, maps, and architecture representations are maintained in Markdown. Mermaid is embedded in Markdown code fences. This register records every standalone visual artifact and every machine-readable dataset that must not be silently deleted.

### Standalone visual artifacts

| Original artifact class | Count | Markdown destination | Migration state |
| --- | ---: | --- | --- |
| `docs/architecture/diagrams/01`–`07.mmd` | 7 | [`../architecture/README.md`](../history/consolidated-2026-12/architecture/README.md) | Migrated into fenced Mermaid blocks; standalone sources removed |
| `docs/architecture/diagrams/01`–`07.svg` | 7 | [`../architecture/README.md`](../history/consolidated-2026-12/architecture/README.md) | Rendered derivatives removed; no unique textual information lost |
| `docs/mindmap/master/MASTER_PROJECT_MINDMAP.mmd` | 1 | [`../mindmap/master/MASTER_PROJECT_MINDMAP.md`](../mindmap/master/MASTER_PROJECT_MINDMAP.md) | Embedded in the Markdown destination; the standalone source and its generator were removed (generators on 2026-12-21) |

### Machine-readable datasets (all removed)

These files were not human documentation or standalone rendered diagrams. They were machine data (graph, stable-ID ledger, inventories, execution evidence) from the documentation generators that were removed on 2026-12-21 ([GOVERNANCE.md §2](../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)); no tool or test read them after that. On owner request (2026-12-21) every one of them was removed, the mind-map datasets first and `knowledge_graph.json` after. Removals are recorded in [`../archive/REMOVED_FILES.md`](../archive/REMOVED_FILES.md) sections 10 and 11.

| Dataset | Role | Consumers | State |
| --- | --- | --- | --- |
| `../mindmap/master/MASTER_PROJECT_GRAPH.json` | Canonical graph and evidence dataset | none | Removed 2026-12-21 (owner request) |
| `../mindmap/master/ID_LEDGER.json` | Stable logical-key to ID ledger | none | Removed 2026-12-21 (owner request) |
| `../architecture/knowledge_graph.json` | Architecture projection generated from source graph | none | Removed 2026-12-21 (owner request) |
| `../mindmap/features/COMPLETE_FEATURE_INVENTORY.json` | Structured feature inventory | none | Removed 2026-12-21 (owner request) |
| `../mindmap/journeys/USER_JOURNEYS.json` | Detailed journey evidence | none | Removed 2026-12-21 (owner request) |
| `../mindmap/quality/EXECUTION_RESULTS.json` | Per-file execution evidence snapshot | none | Removed 2026-12-21 (owner request); the current-head ledger is `docs/quality/TESTING.md` |

### Reference migration rules

1. No dataset in the table above exists any more. The frozen snapshot pages still cite them by name; those citations stay as written.
2. Do not add a machine-readable dataset under `docs/` without an owner decision and a named consumer.
3. Do not recreate standalone SVG/MMD outputs, and do not reintroduce any documentation generator (GOVERNANCE.md §2).
4. Run a repository-wide basename search after each deletion.
5. Preserve historical information in Markdown before removing a visual derivative.

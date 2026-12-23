# Identifier crosswalk and source qualification

> **Status: DRAFT INVENTORY — not an owner-approved renumbering or namespace decision.**
> **Inventory baseline:** `main` at `96b5308620e417df97b28b84422935b516c94899`, inspected 2026-12-13.
> **Purpose:** identify the existing IDs, their canonical source, and collisions so references can be interpreted without changing their meaning.

## 1. Rules

1. An identifier is unique only within its declared source family unless the owner has explicitly approved a global namespace.
2. This file is an inventory and citation crosswalk. It does not own feature, business-rule, journey, decision, gap, requirement, implementation, or verification content.
3. Do not rename, zero-pad, merge, alias, reuse, or allocate identifiers as a documentation cleanup.
4. A colliding ID must be cited with its source, for example `SSOT ADR-001`, `ARCHITECTURE ADR-001`, `SSOT GAP-001`, or `GAP_REGISTER GAP-001`.
5. A matching number is not evidence that two rows describe the same concept. Semantic mapping requires source comparison and owner approval.
6. Target-blueprint identifiers remain proposal identifiers. They are not silently mapped to the active canonical registers.

## 2. Current canonical identity owners

Counts and ranges below were recomputed from the register rows at the inventory baseline, not copied from historical report counts.

| ID family | Canonical owner | Verified inventory | Identity rule |
| --- | --- | ---: | --- |
| `F-*` | [FEATURE_REGISTRY.md](../registries/FEATURE_REGISTRY.md) | 173 rows: `F-01` through `F-173` | This is the canonical feature identity and dependency register. Keep it distinct from target-blueprint `FEAT-*` IDs. |
| `AC-*` | [FEATURE_REGISTRY.md](../registries/FEATURE_REGISTRY.md#first-release-acceptance-criteria-21-features) | `AC-<feature>-<n>` for the 21 first-release features | A criterion number is never used again. |
| `TPD-*` | [DECISIONS.md](../engineering/DECISIONS.md#product-decisions-tpd-01-to-tpd-11) | 11 rows: `TPD-01` through `TPD-11` | Closed series. New decisions are ADRs. |
| `BR-*` | [BUSINESS_RULE_REGISTRY.md](../registries/BUSINESS_RULE_REGISTRY.md) | 248 rows: table labels `BR-01` through `BR-35`, then `BR-036` through `BR-248` | Preserve the recorded spelling. The prose says `BR-001` through `BR-248`, while the first 35 table labels use two digits; see governance conflict C-9. Do not normalize without an owner decision. |
| `MIG-*` | [BUSINESS_RULE_REGISTRY.md](../registries/BUSINESS_RULE_REGISTRY.md) | 8 rows: `MIG-01` through `MIG-08` | Separate migration-rule family; not part of the 248 BR rows. |
| `J-*` | [JOURNEY_REGISTRY.md](../experience/JOURNEY_REGISTRY.md) | 28 rows: `J-01` through `J-28` | Canonical target-journey identities. A journey row is not proof that its terminal outcome is implemented or verified. |
| SSOT `ADR-*` | [SSOT.md](../SSOT.md), §12.12 | 13 records: `ADR-001` through `ADR-013` | Intended architecture decisions in the SSOT. Cite with the `SSOT` source qualifier. |
| As-built `ADR-*` | [DECISIONS.md](../engineering/DECISIONS.md#early-decisions-adr-001-to-adr-013) | 11 records: `ADR-001` through `ADR-011` | Implemented-architecture decisions, closed series. Cite with the `ARCHITECTURE` source qualifier. |
| Detailed decision records | [DECISIONS.md](../engineering/DECISIONS.md) | `ADR-015` through `ADR-052` | Full decision text and status live here. `ADR-014` remains explicitly unassigned. ADR-049 is recorded as accepted by the owner in the current source; ADR-050 records the 2026-12-22 frontend rebuild; ADR-051 records the approved first release; ADR-052 records the restyle from the owner’s reference design; ADR-053 is the next free number. |

## 3. ADR collision map

The following identifiers have different meanings in the SSOT intent register and the as-built architecture register:

`ADR-001` through `ADR-011` — 11 numeric collisions.

| Source-qualified identifier | Owner | Meaning |
| --- | --- | --- |
| `SSOT ADR-001` … `SSOT ADR-011` | `docs/SSOT.md` | Intended-architecture decisions. |
| `ARCHITECTURE ADR-001` … `ARCHITECTURE ADR-011` | `docs/engineering/DECISIONS.md` | Decisions about the implemented architecture. |
| `ADR-012` … `ADR-013` | `docs/SSOT.md` | Additional SSOT intent decisions; no same-numbered original as-built register entry. |
| `ADR-015` … `ADR-052` | `docs/engineering/DECISIONS.md` | Detailed records, each with its own status; the current file records ADR-049 as accepted by the owner and ADR-050 as built at the owner’s request and ADR-051 as accepted by the owner, and ADR-052 as built at the owner’s request. |

The two early ADR ranges are not aliases. For example, SSOT ADR-001 concerns Supabase Auth as the initial identity/session authority; ARCHITECTURE ADR-001 concerns the Fastify modular monolith. Source-qualified identifiers are the permanent rule (C-13, closed 2026-12-23). Do not use bare `ADR-001` in new cross-document prose.

## 4. GAP collision map

The two canonical row inventories are:

| Source-qualified family | Verified row IDs | Count |
| --- | --- | ---: |
| `SSOT GAP-*` | `GAP-001` through `GAP-038` | 38 |
| `GAP_REGISTER GAP-*` | `GAP-001`–`GAP-014`, `GAP-020`–`GAP-030`, `GAP-040`–`GAP-046`, `GAP-050`–`GAP-055`, `GAP-060`–`GAP-067`, `GAP-070`–`GAP-072`, `GAP-080`–`GAP-085`, `GAP-090`–`GAP-091`, `GAP-100`–`GAP-104`, `GAP-110`–`GAP-113`, `GAP-200`–`GAP-319` | 186 |

There are **25 exact numeric overlaps** between the two row inventories:

- `GAP-001` through `GAP-014` (14 IDs).
- `GAP-020` through `GAP-030` (11 IDs).

The SSOT-only row IDs are `GAP-015` through `GAP-019` and `GAP-031` through `GAP-038`. The governance register's other listed ranges have no same-numbered SSOT row.

A matching number does not map one gap to the other. Keep the existing citation convention while C-23 remains open:

- Inside the SSOT, cite `SSOT GAP-nnn`.
- Outside the SSOT, bare `GAP-nnn` means the row owned by [GAP_REGISTER.md](GAP_REGISTER.md).
- When clarity matters in a crosswalk or audit, write `GAP_REGISTER GAP-nnn` explicitly.

Do not create `GAP-REPO-*` or `GAP-REQ-*` aliases unless the owner approves a migration and its complete reference map.

## 5. Proposed target-blueprint identifiers

The SSOT's V61-30 records separate target-blueprint families including `CAP-*`, `FEAT-*`, `BR-T*`, `INV-T*`, `ADR-T*`, `SM-*`, `OPEN-*`, and `REVW-*`. Their candidate crosswalks are explicitly awaiting owner approval. The blueprint remains unratified.

These identifiers must not be merged with or substituted for the current `F-*`, `BR-*`, SSOT `ADR-*`, or as-built `ADR-*` families. Their complete target-side inventory and semantic mapping are outside this legacy active-register inventory until the owner authorizes blueprint reconciliation.

## 6. Identifier proposals not adopted

The following prefixes from the proposed governance package are **not adopted by this inventory**: `DOC-CONTROL-*`, `ADR-CUR-*`, `ADR-PROD-*`, `ADR-TGT-*`, `GAP-REPO-*`, `GAP-REQ-*`, `FR-*`, `AC-*`, `TEST-*`, and `RISK-*`.

The current canonical set does not establish a single approved global allocation owner for those families. Requirements, acceptance criteria, tests, and risks must continue to use their existing source references until a specific owner and migration policy are approved. Do not create `ids.json`, `legacy-map.json`, or duplicate feature/status JSON registries as substitutes for the current owners.

## 7. Verification snapshot and limits

At the inventory baseline:

- Feature register: 173 unique feature rows; all dependency references resolve to a feature ID.
- Feature dependency graph: one cycle, `F-45 → F-115 → F-45`.
- Feature phase-order scan: 24 dependency/phase inversions remain when prerequisites are compared with the dependent feature's earliest declared phase. Phase metadata is not uniform: five bounded ranges (`Ph2–3` etc.), four slash-multi labels (`Ph1/2` or `Ph1/Ph4`), five open-ended labels (`PhN+`), and two missing phase values (`F-38`, `F-39`). Five dependency edges touch slash-multi labels and are reported as ambiguous rather than assigned an inferred order: `F-11 → F-12`, `F-44 → F-11`, `F-64 → F-12`, `F-65 → F-64`, and `F-80 → F-12`. No phase or dependency has been changed by this inventory.
- Business-rule register: 248 unique rows; first 35 use two-digit labels and the rest use three-digit labels.
- Journey register: 28 unique rows.
- SSOT gap rows: 38. Governance gap rows: 186. Exact overlapping IDs: 25.
- ADR identities: SSOT `ADR-001..013`; as-built `ADR-001..011`; detailed decisions `ADR-015..052`; `ADR-014` remains unassigned and `ADR-053` is the next free number.

### 7.1 Unallocated numbers and neighbouring series (2026-12-14)

Read-only enumeration at `3bf6b67`; nothing was renumbered or aliased. A number with no row is unallocated or retired and **must not be reused**; the repository does not record why each is empty.

| Series (owner) | Rows | Observed range | Numbers with no row | Note |
| --- | --- | --- | --- | --- |
| `GAP-nnn` ([`GAP_REGISTER.md`](GAP_REGISTER.md)) | 186 | 001–319 | 133: 15–19, 31–39, 47–49, 56–59, 68–69, 73–79, 86–89, 92–99, 105–109, 114–199 | `GAP-038` is cited but has no row. `git log -S` finds no row for `GAP-114` in any commit. |
| `T-nnn` ([`IMPLEMENTATION_TRACKER.md`](IMPLEMENTATION_TRACKER.md)) | 109 | 001–109 | none | No duplicate rows; every `T-nnn` cited in active documents resolves. |
| `C-n` ([`GOVERNANCE.md`](GOVERNANCE.md)) | 26 (22 until 2026-12-22) | C-1–C-27 | C-19 | Documentation conflicts. |
| `CF-nn` ([`03-conflicts-conditions-audit.md`](../history/consolidated-2026-12/system-model/03-conflicts-conditions-audit.md)) | 28 | CF-01–CF-30 | CF-08, CF-09 | A separate series from `C-n`: code-versus-document conflicts. CF-01 to CF-07 resolved, CF-10 to CF-30 open. Since 2026-12-22 the rows still open are also listed in [`GOVERNANCE.md`](GOVERNANCE.md#code-versus-document-conflicts-still-open-cf-nn). |
| `ADR-nnn` as-built register | see §3 | ADR-001–ADR-011, 015–049 | ADR-012 to ADR-014 | SSOT uses 012 and 013; 014 is unassigned. |

No active document cites an `F-` number above 173 or a `GAP-`, `T-` or `F-` ID without a row (SSOT, archive, history and blueprint excluded).

This is a documentation inventory, not a verification of application behavior, requirement completeness, gap closure, test coverage, blueprint ratification, or release readiness. The dependency findings require owner disposition before the graph can be treated as valid for sequencing.

## 8. Existing generated traceability inventory

The existing generated TRACEABILITY_MATRIX.csv (removed 2026-12-21) is a technical association view, not a requirements/acceptance register. At the inventory baseline it contains:

- 305 data rows and these columns: `journey_ids`, `feature_id`, `screen_ids`, `component_ids`, `interaction_ids`, `api_id`, `api`, `rule_ids`, `service_ids`, `db_ids`, `test_ids`, `status`, `confidence`, and `durability`.
- 3,787 identifier references across the ID-bearing columns. Each reference resolves to one of the 9,497 unique IDs in ID_LEDGER.json (removed 2026-12-21), and the ID prefix agrees with its column type.
- No functional-requirement (`FR-*`) or acceptance-criterion (`AC-*`) columns or IDs. The matrix therefore cannot prove requirement-to-criterion coverage or that a linked test asserts a criterion.
- Execution evidence in EXECUTION_RESULTS.json (removed 2026-12-21) was tied to `dd1a8cb9c84b5f411b0fed4879617fe42a18b99d` (2026-12-21; earlier snapshots `e2fac96` on 2026-12-09 and `05ef130` on 2026-12-17). It is a dated measurement of that commit, not a pass on any later source revision.

The graph generator's evidence convention creates implementation/test links when source files cite documented `F-*`, `J-*` or `BR-*` IDs. This is useful technical linkage, but it is not semantic proof that every relevant behavior or acceptance criterion is covered. A generated relation must never be promoted to criterion-level `ASSERTION_VERIFIED` without evidence that the test asserts the criterion on the exact source revision.

This inventory is a reproducibility check only. Do not add requirement/acceptance columns to the frozen snapshot CSV. A future source model for atomic requirements and acceptance criteria requires a documented owner decision and a hand-maintained document (no generator; GOVERNANCE.md §2) in a separate engineering scope.

## 9. Change control

Update this crosswalk only when a canonical source register changes. Record the exact source commit, recompute each affected source set and overlap, preserve prior IDs, and review the diff against the owning documents. A count change is a signal to reconcile, not permission to rename or delete an identifier.

## 10. Findings carried from the identifier integrity report

Moved here on 2026-12-22 from `IDENTIFIER_INTEGRITY.md` (measured at `74efbe99`, 2026-12-18); the full report is preserved in [the history copy](../history/consolidated-2026-12/IDENTIFIER_INTEGRITY.md). Nothing here was re-measured.

### 3.4 Migration 00027 references business-rule IDs beyond the canonical register

At repository commit `3ab8c610e04c69d306cbb31de36ad28c9177aef0` (2026-12-18), `supabase/migrations/00027_reputation_engine_schema.sql` labels the migration `F-144, S-03, BR-247..BR-254`. The test `tests/unit/database-migrations.test.ts` repeats that range.

The canonical `BUSINESS_RULE_REGISTRY.md` currently ends at `BR-248`. Its last two definitions are:
- `BR-247`: graduated students retain alumni status.
- `BR-248`: alumni networks are public or private by institution choice.

Those definitions do not, on their face, establish the semantic mapping for a multi-context reputation engine. No mapping from the migration to BR-247/248 or to additional rule records is asserted here.

The full repository CI run on merge commit `3ab8c610` reported `tests/unit/registry-id-tags.test.ts` failing because it found `BR-254` in `tests/unit/database-migrations.test.ts`. The test scans TypeScript/TSX files under `apps`, `packages` and `tests`; its ID regex sees the endpoints `BR-247` and `BR-254` in the range notation, not an expanded set of six rule records. The SQL migration header is not scanned by that test. This is a real traceability defect, but it does not prove that six additional business rules exist or that BR-247/248 are the intended rules.

**Classification: REQUIRES_OWNER_DECISION / UNVERIFIED semantic mapping.** The canonical registry does not define BR-249 through BR-254. Do not invent rule text, extend the registry by inference, or silently remove the migration's range. Determine whether the migration annotation should reference existing rules, whether separate approved rules are missing, or whether the source/test range notation is stale. Then update the canonical rule owner, migration annotation, test annotation and crosswalk together with evidence.

### Validation and traceability limits

Existing validation:
- scripts/docs_governance.py checks selected canonical inventories, expected membership, known source-qualified collisions, selected references and feature dependency structure.
- scripts/tests/test_docs_governance.py tests the parsers and graph checks.
- .github/workflows/docs-governance.yml runs those checks on configured documentation changes.

Known limits:
- These checks do not prove every identifier mention throughout every document resolves semantically.
- Repeated mentions of an ID are not duplicate records.
- Matching numeric suffixes across sources are not automatically duplicates.
- The validator does not perform semantic duplicate-definition review.
- A feature ID linked to a file, route or test does not prove acceptance criteria are covered.
- Graph validation cannot decide whether a product dependency or lifecycle policy is correct.

### Required next verification

1. Run the existing governance unit tests and scripts/docs_governance.py on the exact remediation branch head.
2. Compare its output with the reported 173 / 248 / 28 inventories and recorded collision map.
3. If a count or membership differs, inspect the changed canonical register and update its owner, crosswalk and validator together; do not force the old expected count.
4. Recheck the feature graph. Keep any new cycle or phase inversion visible for owner review.
5. Re-run link and identifier reference checks after every register migration.
6. Require explicit owner approval for any namespace, renumbering, alias, merge or retirement decision.


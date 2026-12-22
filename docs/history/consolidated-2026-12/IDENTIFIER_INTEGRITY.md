# TalentSphere — Identifier integrity and namespace findings

> **Lifecycle:** CURRENT baseline report; the underlying crosswalk remains a dated inventory until rerun.  
> **Measured repository baseline:** 74efbe99cbb55592efd7fdeb5261fa9623baa816 (2026-12-18).  
> **Crosswalk's stated inventory baseline:** 96b5308620e417df97b28b84422935b516c94899 (2026-12-13).  
> **Important:** this report does not allocate, normalize, alias, merge or renumber identifiers.

## 1. Governing rules

The current docs/governance/GOVERNANCE.md and IDENTIFIER_CROSSWALK.md remain the controlling policy. An identifier is interpreted within its owning source family unless an approved migration says otherwise. Numeric equality does not establish semantic identity.

- Preserve existing IDs and display spellings.
- Qualify collisions with their source document.
- Do not infer a global namespace.
- Do not reuse unallocated or retired numbers.
- Keep proposed target-blueprint IDs separate from active canonical IDs.
- Do not treat a generated graph or this report as an identifier owner.

## 2. Existing identifier families

The counts below are the existing crosswalk's reported inventory at its 2026-12-13 baseline. They are not represented as a newly executed count at commit 74efbe99.

| Family | Owning source | Reported inventory | Integrity rule |
| --- | --- | ---: | --- |
| F-* | docs/registries/FEATURE_REGISTRY.md | 173 rows, F-01 to F-173 | Canonical feature identity/dependencies; not implementation status. |
| BR-* | docs/registries/BUSINESS_RULE_REGISTRY.md | 248 rows | Preserve BR-01..BR-35 two-digit spellings and BR-036..BR-248 three-digit spellings. |
| MIG-* | docs/registries/BUSINESS_RULE_REGISTRY.md | 8 rows, MIG-01 to MIG-08 | Separate migration-rule family, not part of BR count. |
| J-* | docs/experience/JOURNEY_REGISTRY.md | 28 rows, J-01 to J-28 | Target journey identities, not test-case IDs or test pass claims. |
| SSOT ADR-* | docs/SSOT.md §12.12 | 13 records, ADR-001 to ADR-013 | Cite with SSOT source qualifier. |
| ARCHITECTURE ADR-* | docs/ARCHITECTURE.md §26 | 11 records, ADR-001 to ADR-011 | Cite with ARCHITECTURE source qualifier. |
| Detailed ADR-* | docs/engineering/DECISIONS.md | ADR-015 to ADR-051 | Detailed decision records; status remains per record. ADR-014 is unassigned in the crosswalk. |
| SSOT GAP-* | docs/SSOT.md | 38 records, GAP-001 to GAP-038 | Cite as SSOT GAP-nnn. |
| GAP_REGISTER GAP-* | docs/governance/GAP_REGISTER.md | 165 records | Outside SSOT, bare GAP-nnn points to GAP_REGISTER unless ambiguity requires qualification. |

## 3. Known cross-source collisions

### 3.1 ADR numeric collisions

ADR-001 through ADR-011 appear in both the SSOT intent register and the as-built ARCHITECTURE decision register. The numbers are not aliases and their meanings differ. Cite as SSOT ADR-001 or ARCHITECTURE ADR-001, etc.

The crosswalk leaves this conflict open as C-13. The new report does not decide whether permanent source qualification or a future owner-approved namespace migration is preferred.

### 3.2 GAP numeric collisions

The crosswalk identifies 25 exact numeric overlaps between SSOT GAP and GAP_REGISTER GAP families:

- GAP-001 through GAP-014 (14 values).
- GAP-020 through GAP-030 (11 values).

A matching number is not a mapping. Cite intent gaps as SSOT GAP-nnn and repository gap-register records as GAP_REGISTER GAP-nnn when context is ambiguous. C-23 remains owner-gated.

### 3.3 Business-rule display spelling

The current crosswalk preserves the first 35 rule labels as BR-01 through BR-35 and later labels as BR-036 through BR-248. Prose elsewhere may describe a normalized-looking range. Do not rewrite table IDs or references to BR-001 through BR-035 without an approved crosswalk and owner decision (C-9).

### 3.4 Migration 00027 references business-rule IDs beyond the canonical register

At repository commit `3ab8c610e04c69d306cbb31de36ad28c9177aef0` (2026-12-18), `supabase/migrations/00027_reputation_engine_schema.sql` labels the migration `F-144, S-03, BR-247..BR-254`. The test `tests/unit/database-migrations.test.ts` repeats that range.

The canonical `BUSINESS_RULE_REGISTRY.md` currently ends at `BR-248`. Its last two definitions are:
- `BR-247`: graduated students retain alumni status.
- `BR-248`: alumni networks are public or private by institution choice.

Those definitions do not, on their face, establish the semantic mapping for a multi-context reputation engine. No mapping from the migration to BR-247/248 or to additional rule records is asserted here.

The full repository CI run on merge commit `3ab8c610` reported `tests/unit/registry-id-tags.test.ts` failing because it found `BR-254` in `tests/unit/database-migrations.test.ts`. The test scans TypeScript/TSX files under `apps`, `packages` and `tests`; its ID regex sees the endpoints `BR-247` and `BR-254` in the range notation, not an expanded set of six rule records. The SQL migration header is not scanned by that test. This is a real traceability defect, but it does not prove that six additional business rules exist or that BR-247/248 are the intended rules.

**Classification: REQUIRES_OWNER_DECISION / UNVERIFIED semantic mapping.** The canonical registry does not define BR-249 through BR-254. Do not invent rule text, extend the registry by inference, or silently remove the migration's range. Determine whether the migration annotation should reference existing rules, whether separate approved rules are missing, or whether the source/test range notation is stale. Then update the canonical rule owner, migration annotation, test annotation and crosswalk together with evidence.

## 4. Known graph integrity findings

The existing scripts/docs_governance.py explicitly recognizes:
- One known feature dependency cycle: F-45 → F-115 → F-45.
- A fixed set of 24 dependency/phase inversions that is compared against the current feature register.
- Unknown dependencies as validator errors.
- Duplicate feature, business-rule, journey, gap and selected ADR IDs as validator errors.
- A changed collision set or unexpected graph finding as an owner-review condition.

These are existing validator expectations and owner-gated findings, not permission to alter the feature roadmap. The actual validator must be run against the exact branch head before a current pass/fail result is claimed.

## 5. Proposed target IDs are separate

The unratified blueprint contains proposed identifier families such as CAP-*, FEAT-*, BR-T*, INV-T*, ADR-T*, SM-*, OPEN-* and REVW-*. They are not aliases for F-*, BR-*, ADR-* or current journey/gap records. The full target-side inventory and semantic mappings remain subject to the blueprint's ratification gate.

## 6. Validation and traceability limits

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

## 7. Required next verification

1. Run the existing governance unit tests and scripts/docs_governance.py on the exact remediation branch head.
2. Compare its output with the reported 173 / 248 / 28 inventories and recorded collision map.
3. If a count or membership differs, inspect the changed canonical register and update its owner, crosswalk and validator together; do not force the old expected count.
4. Recheck the feature graph. Keep any new cycle or phase inversion visible for owner review.
5. Re-run link and identifier reference checks after every register migration.
6. Require explicit owner approval for any namespace, renumbering, alias, merge or retirement decision.


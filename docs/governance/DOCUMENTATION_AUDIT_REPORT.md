# Documentation audit report

**Audit date:** 2026-12-19
**Scope:** project-wide documentation, generated views, architecture records, traceability, links, diagrams, and maintenance tooling.
**Method:** read-only inspection of 233 Markdown/MDX files, implementation references, generated inventories, source code, tests, CI, and all documentation artifacts.

## Executive result

The documentation system has strong authority and governance intent, but it is not current enough to support a clean traceability or release-readiness claim. No Critical issue was established from static documentation evidence. The highest risks are stale live counts, unresolved authority conflicts, unsafe business-rule references, incomplete feature/API traceability, non-current execution evidence, and broken historical links.

## Findings

| ID | Severity | Finding | Evidence | Status |
| --- | --- | --- | --- | --- |
| DOC-001 | High | ADR namespaces are ambiguous. `SSOT`, `ARCHITECTURE`, and `engineering/DECISIONS.md` use overlapping bare ADR numbers with different meanings. | `docs/governance/GOVERNANCE.md:217,233`; `docs/governance/IDENTIFIER_CROSSWALK.md`; `docs/SSOT.md:3532-3548`; `docs/ARCHITECTURE.md:458-476`; `docs/engineering/DECISIONS.md` | Open; source-qualified citations required until owner decision |
| DOC-002 | High | Intended Supabase Auth/JWT architecture conflicts with the as-built custom PBKDF2/HMAC-cookie architecture. | `docs/SSOT.md:3453,3536`; `docs/ARCHITECTURE.md:211-235`; `docs/governance/GOVERNANCE.md:C-5` | Open owner decision |
| DOC-003 | High | SSOT cites business-rule ranges beyond the canonical registry and overlaps existing BR meanings. | `docs/SSOT.md`; `docs/registries/BUSINESS_RULE_REGISTRY.md`; `docs/governance/IDENTIFIER_INTEGRITY.md:56-68` | Open owner decision; do not invent IDs |
| DOC-004 | High | `docs/system-model/01-inventory-and-coverage.md` contained stale current-looking counts. | `docs/system-model/01-inventory-and-coverage.md`; current source inventory | Complete — current source banner added and old figures explicitly marked historical |
| DOC-005 | High | API contract documentation contained contradictory endpoint and durability snapshots in one current-looking section. | `docs/engineering/API_CONTRACTS.md` endpoint-index preamble | Complete — one current measurement added and older measurements explicitly marked historical |
| DOC-006 | High | Generated traceability is incomplete: 131/144 derived journeys match executed-test evidence; 30 features lack source/test citation; 200 endpoints and 29 screens lack canonical-ID trace. | `docs/mindmap/VALIDATION_REPORT.md`; `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md`; `docs/mindmap/quality/IMPLEMENTATION_GAPS.md` | Open evidence gap |
| DOC-007 | High | Generated PWA gap text contradicted code and as-built architecture. | `docs/mindmap/quality/IMPLEMENTATION_GAPS.md`; `apps/web/src/main.tsx`; `apps/web/public/sw.js` | Complete — registration, cached shell, API bypass, and offline-sync limitation are now stated |
| DOC-008 | High | Test evidence is not current-head evidence. Dated snapshots at `e2fac96` and `05ef130` are older than the PR head. | `docs/quality/TESTING.md:3-11`; `docs/mindmap/quality/EXECUTION_RESULTS.json`; current commit | Open; publish one current-head ledger |
| DOC-009 | High | Hosted Supabase parity for migrations 00056–00068, RLS, and restore acceptance is unverified. | `docs/engineering/HOSTED_SUPABASE.md:3-16`; `docs/ARCHITECTURE.md:67,384-386` | Explicitly unverified; release gate |
| DOC-010 | Medium | The feature registry is an identity register, not a complete implementation-status register. | `docs/registries/FEATURE_REGISTRY.md:3-10`; generated reconciliation | Open traceability work |
| DOC-011 | Medium | SSOT contains a stale live-document migration count of 55 versus current 68. | `docs/SSOT.md:6555`; generated reconciliation | Needs historical label or correction |
| DOC-012 | Medium | Proposed document registry and document authority records use stale baseline counts and are not ratified. | `docs/governance/DOCUMENT_REGISTRY.md`; `DOCUMENT_AUTHORITY.md` | Explicitly proposed; refresh before enforcement |
| DOC-013 | Medium | Structural graph validation does not prove semantic coverage. 72 source files are inventory-only and dynamic SQL/ad-hoc transitions may be missed. | `docs/mindmap/quality/GRAPH_VALIDATION.md` | Documented limitation |
| DOC-014 | Medium | 154 tracked local Markdown links are broken, mainly in retained archive/history documents. | `docs/archive/target-blueprint/23_MIGRATION_AND_EVOLUTION.md`; related archive/history files | Open; disposition each retained link |
| DOC-015 | Low | Legacy BR identifier formatting mixes two- and three-digit forms. | `docs/registries/BUSINESS_RULE_REGISTRY.md`; `tests/unit/registry-id-tags.test.ts` | Compatibility rule; retain and document |
| DOC-016 | Informational | Ownership and lifecycle controls remain proposals with unassigned owners. | `docs/governance/DOCUMENT_AUTHORITY.md`; `DOCUMENT_REGISTRY.md` | Owner decision required |

## Positive controls

- `docs/INDEX.md` defines an authority order and distinguishes intent, as-built, generated, and historical material.
- Governance documents preserve unresolved conflicts instead of silently choosing an authority.
- Architecture validation reports identify source revision, scope, and limitations.
- The current code and test checks pass independently of the documentation findings.

## Recommended order

1. Correct stale live counts and publish one current-head verification ledger.
2. Enforce source-qualified ADR references and resolve the SSOT/as-built stack decision.
3. Reconcile unsafe BR citations without allocating unapproved identifiers.
4. Close endpoint, screen, feature, and journey traceability gaps or mark them explicitly unmapped.
5. Disposition all broken retained links.
6. Retain machine-readable generator inputs until replacement contracts are approved; remove only standalone visual derivatives.

## Remediation pass 2 — 2026-12-20

The follow-up pass after PR #396 updated the living system-model and API count summaries,
corrected the PWA gap classification, corrected the accessibility evidence limitation to
reflect the installed axe-based suite, and added explicit current-versus-historical source
navigation to the architecture README and documentation index. These edits do not resolve
owner decisions, hosted-environment evidence, or incomplete traceability.

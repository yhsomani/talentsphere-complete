# TalentSphere — Canonical document registry

> **Lifecycle:** PROPOSED  
> **Authority:** draft inventory; not a ratified owner register.  
> **Baseline:** main at `2ad1143bb934a65b482263ab1faca51738b447d6` (tree `60b35e802e16df7f852a7075c94d98a3053d03f5`; measured 2026-12-21).  
> **Existing policy remains controlling:** docs/governance/GOVERNANCE.md and docs/INDEX.md.

## 1. Identity and coverage rules

The baseline Git tree had 223 tracked files under `docs/`, including 205 Markdown/MDX files, and 242 Markdown files across the complete repository; since the 2026-12-21 removals `docs/` holds only the 205 Markdown files. See [DOCUMENTATION_INVENTORY.md](../history/consolidated-2026-12/DOCUMENTATION_INVENTORY.md) for the exact counting method and file-type breakdown. This file registers the principal canonical documents and important non-canonical reference classes; it is not yet a per-file metadata register for all 205 docs Markdown/MDX files.

A repository-relative path is used as a provisional document identity. This avoids creating a new DOC-* namespace: the existing governance rules say proposed DOC-* prefixes are not adopted. If a path is moved, a migration record must preserve the old identity and point to the successor. A path must never be silently reused for a different document.

No YAML frontmatter is imposed on legacy documents. GOVERNANCE.md explicitly leaves metadata rollout pending an owner-approved pilot and migration policy. This registry is a controlled proposal, not permission to mass-edit 205 documents.

## 2. Canonical document records

| Document identity (repository-relative path) | Purpose / title | Authority role | Lifecycle | Accountable owner | Verification scope / dependencies | Supersession |
| --- | --- | --- | --- | --- | --- | --- |
| [docs/SSOT.md](../SSOT.md) | Canonical project and system intent; product scope, actors, principles and intended rules. | CANONICAL_INTENT | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Intent owner per existing governance; approvals and maturity remain section/record scoped. Implementation claims must be checked against source and tests. | Code-presence check at 3ab8c610e04c69d306cbb31de36ad28c9177aef0 (2026-12-18): React app and Fastify API source paths confirmed; per-feature status not assessed |
| [docs/ARCHITECTURE.md](../ARCHITECTURE.md) | Maintained as-built architecture narrative and implementation boundaries. | AS_BUILT_REFERENCE | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Source, migrations, configuration and exact-run evidence take precedence over narrative. | None recorded; not assessed |
| [docs/product/PRD.md](../product/PRD.md) | Product/business requirements and capability summary. | PRODUCT_REQUIREMENTS_REFERENCE | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Subordinate to SSOT authority and explicit requirement approval; do not assume all content is ratified. | None recorded; not assessed |
| [docs/registries/FEATURE_REGISTRY.md](../registries/FEATURE_REGISTRY.md) | Canonical active feature identities and dependency rows (F-*). | CANONICAL_FEATURE_IDENTITY | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Owns feature identity, dependencies and, since 2026-12-22, the current implementation status; source and tests win over it. | None recorded; not assessed |
| [docs/registries/BUSINESS_RULE_REGISTRY.md](../registries/BUSINESS_RULE_REGISTRY.md) | Canonical business-rule identities and definitions (BR-*), including workflow state-machine material. | CANONICAL_BUSINESS_RULES | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Preserve legacy BR spellings; resolve drift only through the existing owner process. | None recorded; not assessed |
| [docs/experience/JOURNEY_REGISTRY.md](../experience/JOURNEY_REGISTRY.md) | Canonical target journey identities and journey contracts (J-*). | CANONICAL_JOURNEY_REGISTER | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | A target journey or happy-path assertion is not proof of end-to-end completion. | None recorded; not assessed |
| [docs/experience/APP_FLOW.md](../experience/APP_FLOW.md) | Application routes, navigation and reachable user-flow description. | AS_BUILT_USER_FLOW | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Verify route and screen claims against the current web and API source. | None recorded; not assessed |
| [docs/engineering/API_CONTRACTS.md](../engineering/API_CONTRACTS.md) | HTTP API method/path contracts, request and response behavior. | API_CONTRACT_REFERENCE | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Actual route registrations, schemas, middleware and handlers are implementation evidence. | None recorded; not assessed |
| [docs/engineering/DATABASE.md](../engineering/DATABASE.md) | Database and persistence reference, migrations and lifecycle boundaries. | DATABASE_REFERENCE | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Migration files and current schema evidence take precedence; deployed-host state requires environment evidence. | None recorded; not assessed |
| [docs/engineering/DECISIONS.md](../engineering/DECISIONS.md) | Detailed architecture and engineering decision records. | DECISION_REGISTER | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Preserve decision status and source qualification; proposed decisions do not authorize implementation. | None recorded; not assessed |
| [docs/quality/SECURITY.md](../quality/SECURITY.md) | Security, privacy and trust-control reference. | SECURITY_REFERENCE | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Validate controls against implementation, configuration, tests and applicable approvals. | None recorded; not assessed |
| [docs/quality/TESTING.md](../quality/TESTING.md) | Test strategy, verification boundaries and quality practices. | VERIFICATION_REFERENCE | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Strategy is not test evidence; exact test results must name the commit and assertions. | None recorded; not assessed |
| [docs/quality/OPERATIONS.md](../quality/OPERATIONS.md) | Operational procedures, observability and recovery practices. | OPERATIONS_REFERENCE | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | A runbook is not proof a service or recovery process is deployed or exercised. | None recorded; not assessed |
| [docs/PRICING.md](../PRICING.md) | Pricing and entitlement description with enforced-versus-described limits. | PRODUCT_REQUIREMENTS_REFERENCE | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Distinguish displayed plan copy from actual entitlement enforcement and payment behavior. | None recorded; not assessed |
| [docs/governance/GOVERNANCE.md](GOVERNANCE.md) | Existing controlling documentation governance policy and open governance conflicts. | GOVERNANCE_POLICY | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Remains controlling over this proposed registry until an owner ratifies a replacement or amendment. | None recorded; not assessed |
| [docs/governance/IDENTIFIER_CROSSWALK.md](IDENTIFIER_CROSSWALK.md) | Source-qualified inventory of identifier families, collisions and spelling rules. | IDENTIFIER_CROSSWALK | UNVERIFIED | UNASSIGNED — OWNER DECISION REQUIRED | Its stated inventory baseline is 96b5308620e417df97b28b84422935b516c94899; rerun against the baseline commit before claiming current counts. | None recorded; not assessed |
| [docs/history/consolidated-2026-12/IDENTIFIER_INTEGRITY.md](../history/consolidated-2026-12/IDENTIFIER_INTEGRITY.md) | Findings and validation limits for cross-source identifier integrity as of 2026-12-18; the open findings are now in IDENTIFIER_CROSSWALK.md §10. | IDENTIFIER_INTEGRITY_REPORT | HISTORICAL | UNASSIGNED — OWNER DECISION REQUIRED | Reconciles the reported identifier families and records the BR-247..BR-254 reputation-migration mapping as owner-gated, based on repository evidence at 3ab8c610 and CI evidence at 6c0a274. | None recorded |
| [docs/governance/GAP_REGISTER.md](GAP_REGISTER.md) | Canonical repository gap and risk records with evidence and acceptance criteria. | GAP_REGISTER | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | A finding does not itself approve a product decision or implementation. | None recorded; not assessed |
| [docs/governance/IMPLEMENTATION_TRACKER.md](IMPLEMENTATION_TRACKER.md) | Live documentation/engineering execution tracking and resume state. | EXECUTION_TRACKER | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Tracker status is not requirement approval, implementation proof or release evidence; reconcile with live issues/PRs. | None recorded; not assessed |
| [docs/INDEX.md](../INDEX.md) | Navigation, reading order, task-context paths and pointers to authority owners. | NAVIGATION_ONLY | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Index does not own requirement, business-rule or implementation definitions. | None recorded; not assessed |
| [docs/mindmap/README.md](../mindmap/README.md) | Guide to the frozen mind-map snapshot (code at `e5c598a`); its generators were removed on 2026-12-21. | MINDMAP_SYSTEM_GUIDE | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Generated graph content derives from source records and generator; graph output cannot override inputs. | None recorded; not assessed |
| [docs/blueprint/README.md](../blueprint/README.md) | Greenfield intended-product blueprint and its ratification limits. | PROPOSAL | PROPOSED | UNASSIGNED — OWNER DECISION REQUIRED | Explicitly unratified; does not supersede SSOT or active canonical registries. | None recorded; not assessed |
| [docs/archive/README.md](../archive/README.md) | Archive policy and retained historical documentation disposition. | HISTORICAL | HISTORICAL | UNASSIGNED — OWNER DECISION REQUIRED | Historical material is preserved as provenance; do not treat as live requirements without revalidation. | None recorded; not assessed |
| [docs/reports/README.md](../reports/README.md) | Rules for dated audit and evidence snapshots. | HISTORICAL_REFERENCE_GUIDE | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Individual reports remain dated snapshots and must name their source revisions. | None recorded; not assessed |

## 3. Directory-level disposition defaults

These defaults are discovery guidance, not a substitute for inspecting a specific document. A file with mixed content or an explicit status banner must be classified at record level.

| Directory / family | Default disposition | Rule |
| --- | --- | --- |
| docs/archive/** | HISTORICAL | Preserve provenance and unique information. No automatic deletion or migration. |
| docs/history/** | HISTORICAL | Historical decisions and process evidence; revalidate before using as current state. |
| docs/reports/** | HISTORICAL | Dated snapshots; the report's own source revision and date govern its evidence. |
| docs/blueprint/** | PROPOSED | Unratified target design; does not override current SSOT. |
| docs/mindmap/** | GENERATED (FROZEN SNAPSHOT) | Produced by generators removed on 2026-12-21; source inputs own meaning; corrected by hand only. |
| docs/history/consolidated-2026-12/** | HISTORICAL | Documents and sections moved out of the living set on 2026-12-22 (dated architecture views, system model 01 to 03, flow map, diagram map and others), kept as provenance. |
| docs/system-model/** | CURRENT SPECIALIST REFERENCE | Holds the route-authorization record (06); the 2026-10-23 records 01 to 03 moved to history on 2026-12-22. |
| docs/registries/** | CURRENT CANONICAL REGISTERS | Identity and rule ownership as stated by GOVERNANCE.md; maturity and implementation remain separate. |
| docs/governance/** | MIXED CURRENT GOVERNANCE AND INVENTORY | Apply per-file and per-record status; a crosswalk or proposal is not automatically current. |
| docs/engineering/**, docs/experience/**, docs/quality/** | CURRENT SPECIALIST REFERENCES | Specialist ownership is bounded by the existing canonical set and source evidence. |
| docs/product/** | MIXED PRODUCT REFERENCE AND PROPOSAL | Read each document's authority banner and approval state; do not infer ratification from location. |
| docs/ root | MIXED CANONICAL, NAVIGATION AND REFERENCE | Classify each document by its stated purpose and the INDEX; do not infer authority from root location. |

## 4. Fields still missing for complete governance

The baseline established file identity and size, not full ownership or semantic metadata for all 192 docs Markdown/MDX files. These fields remain incomplete and must not be filled by guesswork:

- A unique per-document identity beyond the provisional repository path (requires an owner decision on whether a DOC-* family is wanted).
- An accountable human or team owner for each canonical document.
- A per-file purpose, lifecycle, dependencies and related-document map for every remaining document.
- Exact last-verified date, verification scope and source-evidence revision for every implementation-relevant claim.
- Explicit supersession/migration records for every document that has moved or been merged.
- A full-corpus semantic duplicate and contradiction assessment. The manual classification procedure is now defined in `GOVERNANCE.md` §2; this registry baseline does not claim that the corpus-wide review has been performed. No similarity heuristic or automated classification is accepted as that assessment.

No owner has been inferred from authorship, last commit, directory, repository administration rights or AI-agent role.

## 5. Change procedure

1. Confirm the target subject and existing canonical owner.
2. Read the relevant existing governance rule and source evidence.
3. Update the canonical owner, not a generated projection.
4. Update dependent references and migration records.
5. Record lifecycle and accountable owner only when verified.
6. Run the document-integrity and existing source-derived governance checks.
7. Record semantic, implementation and evidence limitations separately.
8. Preserve unique information and historical provenance.


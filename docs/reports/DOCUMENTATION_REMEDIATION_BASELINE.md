# Documentation remediation baseline

> **Measured:** 2026-12-19  
> **Repository:** yhsomani/talentsphere-complete  
> **Source branch:** main  
> **Exact source commit:** 74efbe99cbb55592efd7fdeb5261fa9623baa816  
> **Scope:** tracked repository tree; Markdown and MDX inventory plus documentation-specific tooling.  
> **Status:** initial evidence baseline. Counts are reproducible tree measurements; content-quality findings are explicitly separated from unrun checks.

## 1. Executive baseline

The source tree contains 1,014 file blobs (directories excluded). A recursive tree scan found:

| Measure | Result |
| --- | ---: |
| Markdown and MDX files across repository | 229 |
| Bytes across those Markdown and MDX files | 31,076,630 |
| Files under docs/ (all file types) | 225 |
| Markdown and MDX files under docs/ | 192 |
| Bytes across docs/ Markdown and MDX files | 30,956,649 |
| Markdown and MDX files outside docs/ | 37 |

The docs/ Markdown inventory is not the same as the entire repository documentation inventory. Root agent instructions, nested agent instructions, deployment runbooks and repository-level guides account for Markdown files outside docs/.

## 2. Directory-level distribution

Counts and byte totals below cover Markdown and MDX files only. Non-Markdown graph, diagram, HTML, CSV, JSON and image assets are excluded from these directory totals.

| Directory | Markdown / MDX files | Bytes |
| --- | ---: | ---: |
| docs/ | 6 | 629,142 |
| docs/architecture/ | 6 | 361,360 |
| docs/archive/ (including target-blueprint/) | 42 | 14,817,807 |
| docs/blueprint/ (including modules and registers) | 49 | 7,508,164 |
| docs/engineering/ | 8 | 241,216 |
| docs/experience/ | 3 | 40,528 |
| docs/governance/ | 4 | 296,051 |
| docs/history/ | 5 | 1,394,360 |
| docs/mindmap/ (including catalog, data and generated views) | 37 | 2,798,822 |
| docs/product/ | 3 | 107,091 |
| docs/quality/ | 3 | 76,012 |
| docs/registries/ | 2 | 38,015 |
| docs/reports/ | 20 | 2,512,010 |
| docs/system-model/ | 4 | 136,071 |
| **Total under docs/** | **192** | **30,956,649** |

## 3. Largest Markdown documents

The following are the largest tracked Markdown/MDX files in the source tree, measured by byte size.

| Rank | Path | Bytes |
| ---: | --- | ---: |
| 1 | docs/archive/target-blueprint/05_FEATURE_SPECIFICATIONS.md | 865,413 |
| 2 | docs/archive/target-blueprint/30_PRIOR_IMPLEMENTATION_REFERENCE.md | 858,330 |
| 3 | docs/archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART2.md | 833,720 |
| 4 | docs/archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART3.md | 829,481 |
| 5 | docs/archive/target-blueprint/28_TRACEABILITY_AND_COVERAGE_PART4.md | 788,808 |
| 6 | docs/archive/target-blueprint/06_BUSINESS_PROCESSES.md | 787,950 |
| 7 | docs/archive/target-blueprint/00_CONTROL_CENTRE.md | 743,914 |
| 8 | docs/reports/AUDIT_EVIDENCE_2026-10-21.md | 696,864 |
| 9 | docs/archive/target-blueprint/07_UI_UX_AND_DESIGN_SYSTEM.md | 692,427 |
| 10 | docs/history/AGENT_TEAMWORK_2026-10.md | 660,417 |
| 11 | docs/archive/target-blueprint/13_API_EVENTS_AND_INTEGRATIONS_PART3.md | 654,622 |
| 12 | docs/reports/AUDIT_EVIDENCE_2026-10-21_PART2.md | 637,846 |
| 13 | docs/archive/target-blueprint/13_API_EVENTS_AND_INTEGRATIONS.md | 620,486 |
| 14 | docs/archive/target-blueprint/12_DATA_AND_DATABASE.md | 572,795 |
| 15 | docs/archive/target-blueprint/13_API_EVENTS_AND_INTEGRATIONS_PART2.md | 550,006 |

Large size alone is not evidence that a document should be shortened or removed. The archive, history and dated reports contain provenance and unique information; disposition must be supported by semantic comparison and a recorded decision.

## 4. Existing documentation architecture

The current repository already has distinct documentation layers:

| Layer | Existing location | Baseline interpretation |
| --- | --- | --- |
| Canonical product and system intent | docs/SSOT.md | Current intent owner under the existing governance policy; sections and decisions can have different maturity. |
| As-built architecture | docs/ARCHITECTURE.md | Current architecture narrative; implementation evidence in source, migrations and exact test/deployment runs takes precedence. |
| Product blueprint | docs/blueprint/ | Explicitly unratified proposal, not current product authority. |
| Feature and business-rule registries | docs/registries/ | Canonical active F-* and BR-* identity owners. |
| Journey inventory | docs/experience/JOURNEY_REGISTRY.md | Canonical J-* target journey inventory; not a passing test inventory. |
| Governance and execution | docs/governance/ | Authority rules, identifier crosswalk, gaps and implementation tracker. |
| Architecture knowledge base | docs/architecture/ | Separate hierarchy, domain, technical/data and verification references, with graph and explorer assets. |
| Mind maps | docs/mindmap/ | Existing generator, datasets, generated maps and validation reports; do not create a competing graph. |
| Historical and dated evidence | docs/history/, docs/reports/, docs/archive/ | Retained provenance; not automatically current implementation truth. |

Existing specialized documents include API contracts, database, decisions, security, testing and operations. The INDEX already provides detailed task-context paths; this remediation does not introduce a competing task-context map.

## 5. Existing validation and automation

| Capability | Existing implementation | What it currently establishes |
| --- | --- | --- |
| Canonical inventory and feature dependency checks | scripts/docs_governance.py | Source-derived checks for selected feature, business-rule, journey, SSOT gap, governance gap and ADR inventories; known owner-gated graph conditions are explicitly encoded. |
| Unit and source-integration tests | scripts/tests/test_docs_governance.py | Tests for parsers, ID preservation, duplicate detection, dependency references, cycles and phase ordering. |
| Documentation CI | .github/workflows/docs-governance.yml | Runs the existing governance tests and validator for configured documentation paths; uploads a report artifact. |
| Mind-map generation | docs/mindmap/tools/generate.py | Existing generator for the mind-map system; it is large and should be extended only after understanding its data contract. |
| Graph / mind-map validation | docs/mindmap/tools/validate-*.mjs and scripts/tests/test_docgraph.py | Existing diagram and graph checks. |

The existing governance validator is intentionally source-specific. It does not provide a complete file-by-file document registry, a universal Markdown link audit, semantic duplicate detection, or proof that a test validates every requirement. The new integrity check added by this remediation is deliberately bounded and reports its limits.

## 6. Initial authority and lifecycle classification

The following classifications are supported by existing documentation:

- Canonical intent: docs/SSOT.md.
- As-built implementation description: docs/ARCHITECTURE.md, with code and exact evidence authoritative for implementation claims.
- Feature identities: docs/registries/FEATURE_REGISTRY.md.
- Business-rule identities and definitions: docs/registries/BUSINESS_RULE_REGISTRY.md.
- Target journey identities: docs/experience/JOURNEY_REGISTRY.md.
- Detailed decision records: docs/engineering/DECISIONS.md, with source-qualified SSOT and ARCHITECTURE decision families retained.
- Execution state: docs/governance/IMPLEMENTATION_TRACKER.md and the live GitHub issue/PR.
- Gaps and risks: docs/governance/GAP_REGISTER.md.
- Blueprint: PROPOSED / unratified.
- Archive, history and dated reports: HISTORICAL / snapshot evidence.
- Generated maps and catalogs: GENERATED; generators and inputs own meaning.

The existing GOVERNANCE.md states that YAML frontmatter is not required until a metadata pilot and migration rules are approved. It also records that accountable owners for canonical documents outside the CODEOWNERS paths remain an owner decision. This baseline does not bypass that policy or invent individual owners.

## 7. Findings confirmed in this baseline

### 7.1 Stale inventory statement in the documentation index

The opening inventory note in docs/INDEX.md cited 197 files and 181 Markdown files at commit c76cd19 (2026-12-14). At the measured source commit, docs/ contains 225 tracked file blobs and 192 Markdown/MDX files. The old figures are historical measurements, not the current inventory. The index is updated in this branch to state the new tree measurement and link this report.

### 7.2 Identifier crosswalk uses an older source baseline

docs/governance/IDENTIFIER_CROSSWALK.md identifies its inventory baseline as commit 96b5308620e417df97b28b84422935b516c94899 (2026-12-13). The repository baseline used here is 74efbe99cbb55592efd7fdeb5261fa9623baa816 (2026-12-18). The crosswalk must be rerun against the newer source revision before its counts are described as freshly verified at this baseline. No identifiers are renumbered by this change.

### 7.3 Canonical document ownership has no complete per-file register

The existing GOVERNANCE.md documents subject ownership and explicitly says that accountable roles for the remaining canonical documents have not been assigned. The current docs/governance/ directory had four Markdown files before this remediation. A proposed canonical document registry is added, with accountable ownership left visibly unassigned rather than fabricated.

### 7.4 Existing graph and identifier conditions remain owner-gated

scripts/docs_governance.py carries explicit expected inventories, a known F-45 / F-115 dependency cycle and 24 known phase inversions. These are validation expectations in the existing tool, not new product decisions. Their current-run output must be checked by CI after this branch is pushed. ADR and GAP numeric collisions and legacy BR display spellings remain governed by the existing source-qualified crosswalk and open owner decisions.

## 8. Checks not established by the baseline scan

The tree measurement does not execute repository code. The following must not be reported as passed based on this inventory:

| Check | Baseline result | Required evidence |
| --- | --- | --- |
| Full internal Markdown-link integrity | NOT RUN | Execute the new integrity audit and review its broken-link output; anchor validation remains outside its first version. |
| Existing canonical ID validator | NOT RUN in this environment | Run scripts/docs_governance.py and its unit tests on the exact branch head. |
| New document-registry validator | Added in this branch; NOT RUN in this environment | Run scripts/documentation_integrity.py and its unit tests on the exact branch head. |
| Semantic contradiction / duplicate-definition audit | NOT RUN | Compare canonical content and source evidence; do not infer semantics from repeated IDs or matching headings. |
| Feature micro-requirement coverage | NOT RUN | Inspect source, route registrations, domain logic, migrations, UI and test assertions feature by feature. |
| Journey end-to-end completeness | NOT RUN | Exercise each supported journey and its failure, boundary, unauthorized and recovery paths. |
| Implementation and deployment claims | NOT RUN | Verify source and migrations; deployment claims require environment-specific evidence. |
| Complete per-file owner and metadata coverage | INCOMPLETE | Requires owner assignment and an approved metadata migration policy. |

## 9. Scope and next actions

This branch begins the remediation programme; it does not declare the documentation complete. The initial implementation:

1. Updates the stale inventory claim in docs/INDEX.md.
2. Adds a proposed document-authority model and canonical document registry without overriding existing governance.
3. Records the identifier namespace and known-collision rules without renumbering.
4. Adds a bounded document-registry and local-link integrity validator with tests.
5. Extends the documentation-specific workflow to run the new checks and publish the result.

Remaining work includes a fresh run of the existing identifier validator, semantic reconciliation of SSOT and specialist documents, per-feature source reconciliation, journey and role/permission audits, graph validation, and a complete per-file disposition/owner review. Product policy, document ownership, namespace changes and retention/archive decisions remain owner-gated.

## 10. Measurement method

The counts in sections 1–3 were computed from the recursive Git tree for the exact source commit listed above. Directory counts include only tracked .md and .mdx blobs. The all-docs count includes Markdown/MDX files outside docs/. The directory-level byte totals sum Git tree blob sizes; they do not include Git object overhead, line endings introduced by checkout, generated build artifacts or untracked files.

The inventory is reproducible with the GitHub Git Trees API or an equivalent recursive git-tree listing. A local checked-out repository can independently reproduce the Markdown list using git ls-files and sum tracked file sizes.

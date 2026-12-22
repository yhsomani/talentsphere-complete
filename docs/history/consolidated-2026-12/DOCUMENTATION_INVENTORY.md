# Documentation inventory

> **Status.** Dated measurement, not a live count.

**Audit date:** 2026-12-21; counts re-measured 2026-12-22
**Audit branch:** `main`
**Source commit:** `e71face6b826d3a1c9146c4e66700c6db7ac61eb`
**Source tree:** `53ba0bb90c4330753119ab83f47b40e8050c3870`
**Scope:** tracked repository documentation, generated documentation views, diagrams, graph datasets, governance references, and tooling that reads or writes them. Counts below come from the recursive Git tree, not an untracked working-directory scan.

## Inventory counts

| Scope | Count | Measurement |
| --- | ---: | --- |
| Tracked Markdown/MDX files | 242 | Recursive Git tree at the source commit above; all repository paths |
| Markdown files under `docs/` | 205 | Tracked `.md` / `.mdx` paths under `docs/` |
| Tracked documentation files under `docs/` | 205 | All tracked files under `docs/`; every one is Markdown |
| JSON / CSV / DOT files under `docs/` | 0 / 0 / 0 | 6, 2 and 1 at `2ad1143` (2026-12-21); removed that day ([`REMOVED_FILES.md`](../../archive/REMOVED_FILES.md) sections 10 and 11) |
| Python / MJS files under `docs/` | 0 / 0 | 7 and 2 at `2ad1143`; the documentation generators, removed 2026-12-21 (GOVERNANCE.md §2) |
| Standalone SVG / MMD / PNG files under `docs/` | 0 / 0 / 0 | No such tracked files in this Git tree |
| After the merge of 2026-12-22 ([`REMOVED_FILES.md`](../../archive/REMOVED_FILES.md) section 12) | 202 in `docs/`, 239 in the repository | Five files merged into one report, and one audit report added |
| Tracked documentation directory entries | 26 | Directory entries below `docs/` in the recursive tree |

Counts are repository measurements at the exact source commit above. The 2026-12-19 filesystem inventory reported 238 files under `docs/` and 233 Markdown/MDX files repository-wide using a different working-directory method; those values are retained as a historical snapshot and are not directly comparable to this tracked-Git-tree count. Re-run the same Git-tree method before refreshing these numbers. Dated counts in older reports do not override this inventory.

## Authority and lifecycle map

| Area | Current owner | Status | Primary document |
| --- | --- | --- | --- |
| Project intent and requirements | SSOT and registries | Canonical intent | [`../SSOT.md`](../../SSOT.md) |
| As-built architecture | Code/tests, then architecture record | Current as-built | [`../ARCHITECTURE.md`](../../ARCHITECTURE.md) |
| Documentation reading order | Documentation index | Canonical navigation | [`../INDEX.md`](../../INDEX.md) |
| Features | Feature registry plus implementation evidence | Identity canonical; status requires evidence | [`../registries/FEATURE_REGISTRY.md`](../../registries/FEATURE_REGISTRY.md) |
| Business rules | Business-rule registry | Canonical identifiers and rule text | [`../registries/BUSINESS_RULE_REGISTRY.md`](../../registries/BUSINESS_RULE_REGISTRY.md) |
| Journeys | Journey registry and executed evidence | Intent plus evidence | [`../experience/JOURNEY_REGISTRY.md`](../../experience/JOURNEY_REGISTRY.md) |
| APIs and database | Engineering references and source | Current source wins | [`../engineering/API_CONTRACTS.md`](../../engineering/API_CONTRACTS.md), [`../engineering/DATABASE.md`](../../engineering/DATABASE.md) |
| Quality and operations | Quality documents and executed runs | Dated evidence | [`../quality/TESTING.md`](../../quality/TESTING.md), [`../quality/OPERATIONS.md`](../../quality/OPERATIONS.md) |
| Gaps and work | Governance registers | Action tracking | [`GAP_REGISTER.md`](../../governance/GAP_REGISTER.md), [`IMPLEMENTATION_TRACKER.md`](../../governance/IMPLEMENTATION_TRACKER.md) |
| Generated architecture views | Frozen Markdown outputs of the generators removed on 2026-12-21 | Frozen snapshot; source SHA required; maintained by hand | [`../mindmap/README.md`](../../mindmap/README.md) |
| Historical material | Reports, history, archive | Historical only | [`../archive/REMOVED_FILES.md`](../../archive/REMOVED_FILES.md) |

## Format policy

Active documentation and visual representations are maintained in Markdown. Mermaid diagrams are embedded in Markdown code fences. SVG and MMD files are not maintained as documentation outputs.

The six JSON datasets listed in [the 2026-12-19 remediation record](../../reports/DOCUMENTATION_REMEDIATION_2026-12-19.md#5-markdown-migration-register) were kept by exception as generator inputs, ID ledgers or execution evidence. All six were removed on 2026-12-21, so no machine-readable dataset remains under `docs/`.

## Maintenance rule

Every frozen snapshot page must name the source commit it describes; no new view may be generated (GOVERNANCE.md §2). Every historical count must name its source commit/date. A document that says “current” without a source revision is a documentation defect.

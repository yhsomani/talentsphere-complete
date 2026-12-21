# Documentation inventory

**Audit date:** 2026-12-21
**Audit branch:** `main`
**Source commit:** `2ad1143bb934a65b482263ab1faca51738b447d6`
**Source tree:** `60b35e802e16df7f852a7075c94d98a3053d03f5`
**Scope:** tracked repository documentation, generated documentation views, diagrams, graph datasets, governance references, and tooling that reads or writes them. Counts below come from the recursive Git tree, not an untracked working-directory scan.

## Inventory counts

| Scope | Count | Measurement |
| --- | ---: | --- |
| Tracked Markdown/MDX files | 242 | Recursive Git tree at `2ad1143bb934a65b482263ab1faca51738b447d6`; all repository paths |
| Markdown files under `docs/` | 205 | Tracked `.md` / `.mdx` paths under `docs/` |
| Tracked documentation files under `docs/` | 223 | All tracked files under `docs/`, across the extensions below |
| JSON files under `docs/` | 6 | Machine-readable graph, inventory, or evidence data |
| Python files under `docs/` | 7 at the measured commit; 0 since 2026-12-21 | Documentation generators, removed 2026-12-21 (GOVERNANCE.md §2) |
| CSV files under `docs/` | 2 | Machine-readable documentation data |
| DOT files under `docs/` | 1 | Graph source |
| MJS files under `docs/` | 2 | Documentation tooling |
| Standalone SVG / MMD / PNG files under `docs/` | 0 / 0 / 0 | No such tracked files in this Git tree |
| Tracked documentation directory entries | 28 | Directory entries below `docs/` in the recursive tree |

Counts are repository measurements at the exact source commit above. The 2026-12-19 filesystem inventory reported 238 files under `docs/` and 233 Markdown/MDX files repository-wide using a different working-directory method; those values are retained as a historical snapshot and are not directly comparable to this tracked-Git-tree count. Re-run the same Git-tree method before refreshing these numbers. Dated counts in older reports do not override this inventory.

## Authority and lifecycle map

| Area | Current owner | Status | Primary document |
| --- | --- | --- | --- |
| Project intent and requirements | SSOT and registries | Canonical intent | [`../SSOT.md`](../SSOT.md) |
| As-built architecture | Code/tests, then architecture record | Current as-built | [`../ARCHITECTURE.md`](../ARCHITECTURE.md) |
| Documentation reading order | Documentation index | Canonical navigation | [`../INDEX.md`](../INDEX.md) |
| Features | Feature registry plus implementation evidence | Identity canonical; status requires evidence | [`../registries/FEATURE_REGISTRY.md`](../registries/FEATURE_REGISTRY.md) |
| Business rules | Business-rule registry | Canonical identifiers and rule text | [`../registries/BUSINESS_RULE_REGISTRY.md`](../registries/BUSINESS_RULE_REGISTRY.md) |
| Journeys | Journey registry and executed evidence | Intent plus evidence | [`../experience/JOURNEY_REGISTRY.md`](../experience/JOURNEY_REGISTRY.md) |
| APIs and database | Engineering references and source | Current source wins | [`../engineering/API_CONTRACTS.md`](../engineering/API_CONTRACTS.md), [`../engineering/DATABASE.md`](../engineering/DATABASE.md) |
| Quality and operations | Quality documents and executed runs | Dated evidence | [`../quality/TESTING.md`](../quality/TESTING.md), [`../quality/OPERATIONS.md`](../quality/OPERATIONS.md) |
| Gaps and work | Governance registers | Action tracking | [`GAP_REGISTER.md`](GAP_REGISTER.md), [`IMPLEMENTATION_TRACKER.md`](IMPLEMENTATION_TRACKER.md) |
| Generated architecture views | Frozen Markdown outputs of the generators removed on 2026-12-21 | Frozen snapshot; source SHA required; maintained by hand | [`../mindmap/README.md`](../mindmap/README.md) |
| Historical material | Reports, history, archive | Historical only | [`../archive/REMOVED_FILES.md`](../archive/REMOVED_FILES.md) |

## Format policy

Active documentation and visual representations are maintained in Markdown. Mermaid diagrams are embedded in Markdown code fences. SVG and MMD files are not maintained as documentation outputs.

The six JSON datasets identified in [`MARKDOWN_MIGRATION_REGISTER.md`](MARKDOWN_MIGRATION_REGISTER.md) are retained only where they are machine-readable generator inputs, stable-ID ledgers, or execution evidence. They are not presented as human documentation or visual representations. Their retention is an explicit exception until the generator contracts are redesigned.

## Maintenance rule

Every generated Markdown view must record its source commit and generation date. Every historical count must name its source commit/date. A document that says “current” without a source revision is a documentation defect.

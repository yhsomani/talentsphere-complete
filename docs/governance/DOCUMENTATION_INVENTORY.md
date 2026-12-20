# Documentation inventory

**Audit date:** 2026-12-19
**Audit branch:** `docs/complete-architecture-artifacts`
**Scope:** tracked repository documentation, generated documentation views, diagrams, graph datasets, governance references, and tooling that reads or writes them.

## Inventory counts

| Scope | Count | Measurement |
| --- | ---: | --- |
| Tracked Markdown/MDX files | 233 | `find . -type f \( -name '*.md' -o -name '*.mdx' \)` excluding `.git` and `node_modules` |
| Markdown files under `docs/` | 196 | Recursive filesystem inventory |
| Documentation files under `docs/` | 238 | All files under `docs/`, including CSV/JSON/graph artifacts |
| Standalone SVG files under `docs/` | 7 | Architecture render derivatives targeted for Markdown migration |
| Standalone MMD files under `docs/` | 8 | Seven architecture sources plus master mind map source |
| Machine-readable graph/inventory JSON datasets | 6 | Active generator inputs or evidence snapshots; see migration register |
| Documentation directories | 20+ | `docs/` subdirectories, including architecture, engineering, governance, quality, mindmap, reports, history, and archive |

Counts are repository measurements at the audit baseline. Dated counts in older reports are historical snapshots and do not override this inventory.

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
| Generated architecture views | Mind-map generators and Markdown outputs | Generated; source SHA required | [`../mindmap/README.md`](../mindmap/README.md) |
| Historical material | Reports, history, archive | Historical only | [`../archive/REMOVED_FILES.md`](../archive/REMOVED_FILES.md) |

## Format policy

Active documentation and visual representations are maintained in Markdown. Mermaid diagrams are embedded in Markdown code fences. SVG and MMD files are not maintained as documentation outputs.

The six JSON datasets identified in [`MARKDOWN_MIGRATION_REGISTER.md`](MARKDOWN_MIGRATION_REGISTER.md) are retained only where they are machine-readable generator inputs, stable-ID ledgers, or execution evidence. They are not presented as human documentation or visual representations. Their retention is an explicit exception until the generator contracts are redesigned.

## Maintenance rule

Every generated Markdown view must record its source commit and generation date. Every historical count must name its source commit/date. A document that says “current” without a source revision is a documentation defect.

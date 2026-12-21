# Markdown migration register

**Policy:** Active documentation, diagrams, maps, and architecture representations are maintained in Markdown. Mermaid is embedded in Markdown code fences. This register records every standalone visual artifact and every machine-readable dataset that must not be silently deleted.

## Standalone visual artifacts

| Original artifact class | Count | Markdown destination | Migration state |
| --- | ---: | --- | --- |
| `docs/architecture/diagrams/01`–`07.mmd` | 7 | [`../architecture/README.md`](../architecture/README.md) | Migrated into fenced Mermaid blocks; standalone sources removed |
| `docs/architecture/diagrams/01`–`07.svg` | 7 | [`../architecture/README.md`](../architecture/README.md) | Rendered derivatives removed; no unique textual information lost |
| `docs/mindmap/master/MASTER_PROJECT_MINDMAP.mmd` | 1 | [`../mindmap/master/MASTER_PROJECT_MINDMAP.md`](../mindmap/master/MASTER_PROJECT_MINDMAP.md) | Embedded Markdown destination exists; generator retirement remains pending |

## Machine-readable datasets retained by exception

These files are not human documentation or standalone rendered diagrams. They are frozen machine data (graph, stable-ID ledger, inventories, execution evidence) from the documentation generators that were removed on 2026-12-21 ([GOVERNANCE.md §2](GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)); no tool or test reads them any more. On owner request (2026-12-21) the mind-map datasets were removed; `knowledge_graph.json` remains. Removals are recorded in [`../archive/REMOVED_FILES.md`](../archive/REMOVED_FILES.md) section 10.

| Dataset | Role | Consumers | State |
| --- | --- | --- | --- |
| `../mindmap/master/MASTER_PROJECT_GRAPH.json` | Canonical graph and evidence dataset | none | Removed 2026-12-21 (owner request) |
| `../mindmap/master/ID_LEDGER.json` | Stable logical-key to ID ledger | none | Removed 2026-12-21 (owner request) |
| `../architecture/knowledge_graph.json` | Architecture projection generated from source graph | none since 2026-12-21 | Retained temporarily for source audit; standalone explorer removed |
| `../mindmap/features/COMPLETE_FEATURE_INVENTORY.json` | Structured feature inventory | none | Removed 2026-12-21 (owner request) |
| `../mindmap/journeys/USER_JOURNEYS.json` | Detailed journey evidence | none | Removed 2026-12-21 (owner request) |
| `../mindmap/quality/EXECUTION_RESULTS.json` | Per-file execution evidence snapshot | none | Removed 2026-12-21 (owner request); the current-head ledger is `docs/quality/TESTING.md` |

## Reference migration rules

1. These datasets have no consumers since 2026-12-21. Removing one still needs an owner decision because the frozen snapshot pages cite them.
2. Do not call a retained dataset a current human documentation source unless it records the exact source SHA and generation date.
3. Do not recreate standalone SVG/MMD outputs, and do not reintroduce any documentation generator (GOVERNANCE.md §2).
4. Run a repository-wide basename search after each deletion.
5. Preserve historical information in Markdown before removing a visual derivative.

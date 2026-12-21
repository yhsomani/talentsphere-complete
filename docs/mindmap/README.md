# docs/mindmap — reverse-engineered map of the actual TalentSphere repository

> **Frozen snapshot, maintained by hand.** Every file in this folder was produced by the `docs/mindmap/tools/` generators from the repository at `e5c598a` (2026-12-21) and the test results recorded at `dd1a8cb` (no application code changed between those commits). Those generators were removed on 2026-12-21: documentation is written by hand and no script may generate or rewrite it ([GOVERNANCE.md §2](../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)). Counts and statuses here describe that commit, not the current code.

Evidence-backed, ID-stable, interconnected map that was generated from the source at `e5c598a`. It describes the **real** project (what code exists), not the intended product (see `docs/blueprint/` for that). Nothing in the application was changed.

Start with [`master/MASTER_PROJECT_MINDMAP.md`](master/MASTER_PROJECT_MINDMAP.md) for the overview, or [`catalog/FEATURE_CATALOG.md`](catalog/FEATURE_CATALOG.md) for the full feature hierarchy from module down to nano-feature.

## Structure

| Path | Contents |
| --- | --- |
| `master/MASTER_PROJECT_MINDMAP.md` | **Master mind map (Mermaid)**: 20 branches in three zones, legend, type-level cross-connection graph, module table; diagram source is embedded in this document |
| `master/MASTER_PROJECT_DIAGRAMS.md` | Mermaid only: hub/zone overview flowchart, cross-connection chain, and one detail mind map per branch (every item, with status emoji) |
| `master/MASTER_PROJECT_GRAPH.json` | **The master graph, the one canonical dataset**: 2,981 code and documentation nodes and 7,846 typed edges, plus the feature-hierarchy layer that the former `catalog.py` added (nodes and edges with `layer: feature-hierarchy`; counts in `catalog/GRAPH_VALIDATION.md`), and the document-structure layer that the former `docgraph.py` added (frozen at `e5c598a`; it no longer tracks new or changed Markdown files) (`DOC` and `SEC` nodes for every tracked Markdown file and heading, with `CONTAINS`, `NEXT_SECTION`, `LINKS_TO`, `DEFINES` and `REFERENCES` edges carrying `layer: document-structure`, a source file and a line; it asserts no authority, lifecycle, supersession or conflict, which stay in the prose registers) |
| `master/MASTER_PROJECT_GRAPH.dot` | The code and documentation graph for Graphviz (without the feature-hierarchy layer) |
| `catalog/` | **Feature catalog**: hierarchy PROJECT → APPLICATION → MODULE → MAJOR → MINOR → SUB → SMALL → TINY → NANO, one file per application (split into parts when large) with a section, Mermaid maps and a row per node for every module, plus journey, data-flow, API dependency, database, state, test-traceability and validation views, all generated from the graph at `e5c598a` |
| `master/ID_LEDGER.json` | Logical key → stable ID for every generated node; IDs are never renumbered or reused |
| `journeys/USER_JOURNEYS.md` / `.json` | Personas, navigation sets, 145 e2e-derived journeys with run results, 28 documented target journeys |
| `features/COMPLETE_FEATURE_INVENTORY.json` | Hierarchy with parent IDs, status, evidence, business rules |
| `ui/SCREEN_INTERACTION_INVENTORY.md` | Screens, components, interactions, navigation |
| `architecture/` | Frontend, backend/infra, API (all 300 endpoints), dependency graph, per-module subgraphs |
| `data/` | Database entity map, end-to-end data flows, state machines |
| `quality/` | Implementation gaps, test coverage map with execution results, documentation-vs-code reconciliation, traceability matrix (CSV), `EXECUTION_RESULTS.json` |
| `DOCUMENTATION_MAP.md` | Which document tree owns what (code, SSOT, `docs/` and its blueprint, archive and history), and where they overlap |
| `evidence/` | Evidence register (CSV + summary) |
| `VALIDATION_REPORT.md`, `FINAL_REPORT.md` | Phase 9–10 checks and computed totals |

## ID system

`PROJ ROLE JOUR MOD FEAT API SCR COMP INT ERR RULE SCH SVC DB STATE TEST EXT INFRA` for generated nodes, plus the project's own registry IDs `F-` (features), `J-` (journeys) and `BR-` (business rules) for documented entities, so a documented feature has exactly one ID everywhere.

Generated IDs were **stable across runs**: the former `enrich.py` kept `master/ID_LEDGER.json`, which maps each node's logical key (type, name, defining file, and an ordinal when the same triple repeats) to its ID. A new entity got the next free number for its prefix; a removed entity's ID was retired and never reused. The ledger is frozen with the snapshot at `e5c598a`; IDs in it stay valid as references to that commit.

## Hierarchy levels used

The deep feature hierarchy (MAJOR to NANO, prefixes `MIN SUB SML TNY NANO FLOW APP`) is defined in [`catalog/FEATURE_CATALOG.md`](catalog/FEATURE_CATALOG.md). The older, shallower inventory below is kept in `features/COMPLETE_FEATURE_INVENTORY.json`:

APPLICATION → MODULE (API module) → FEATURE (resource group, shared component, job kind) → SUB-FEATURE (endpoint, screen) → MICRO-FEATURE (UI interaction) → NANO-FEATURE (error branch). Business rules (exported domain functions) hang off domain modules and are linked by `CALLS` edges. Deeper levels (action, interaction, system response) are carried by the interaction's `handler`/`event` properties and the error branch; there is no separate evidence for finer nodes.

## Status and confidence

Statuses: IMPLEMENTED, PARTIALLY_IMPLEMENTED, NOT_IMPLEMENTED, BROKEN, MOCKED, UNREACHABLE, DEPRECATED, UNKNOWN. `HIGH` = source evidence plus a passing executed test: the journey's own e2e test passed, or every executed test file linked to the node passed (the link is path-level: a test that names the route or function, not an assertion-level trace). `MEDIUM` = supported by source. `LOW` = inferred.

## Method (historical)

The map was produced by Python scripts (standard library only) that read the repository and wrote only to `docs/mindmap/`: `extract.py` parsed route registrations, handler bodies, `durability.ts`, `core-store.ts`, `App.tsx`, page and component source, domain exports, contract schemas, migrations, test files and workflows; `enrich.py` applied the ID ledger, added the documented F-/J-/BR- entities and attached test results; `generate.py`, `mermaid_master.py`, `catalog.py` and `docgraph.py` wrote every artifact. They were removed on 2026-12-21. See VALIDATION_REPORT for the checks of the last run.

## Limits

See [FINAL_REPORT](FINAL_REPORT.md) "Known limitations".

## Maintaining this snapshot

There is no regeneration step, and none may be added ([GOVERNANCE.md §2](../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

- For current facts, read the code and the hand-maintained documents ([ARCHITECTURE.md](../ARCHITECTURE.md), [API_CONTRACTS.md](../engineering/API_CONTRACTS.md), [DATABASE.md](../engineering/DATABASE.md), [TESTING.md](../quality/TESTING.md)).
- When a passage here is found wrong, verify the fact against the source and correct it by hand with a date, or mark it stale; do not change the frozen JSON, CSV or ledger files, which are machine data from `e5c598a`.
- The test results recorded here are the `dd1a8cb` run described in [TESTING.md](../quality/TESTING.md); newer runs are recorded there, not here.

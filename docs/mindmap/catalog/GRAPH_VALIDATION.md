# Graph Validation

Checks run by `docs/mindmap/tools/catalog.py` on the merged graph at `3229d24`. The script exits with an error and writes nothing if any check fails, so this file only exists for a passing graph. Back to the [feature catalog](FEATURE_CATALOG.md).

| Check                                                                                     | Result                                             |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Node IDs unique                                                                           | pass (9666 nodes)                                  |
| Every edge has a relationship type                                                        | pass (21157 edges, 20 types)                       |
| No dangling edges (both ends exist)                                                       | pass                                               |
| Every hierarchy node has an existing parent of a shallower level                          | pass (7021 hierarchy nodes)                        |
| Every hierarchy node is reachable from PROJ-001                                           | pass                                               |
| Every new node has a description and source evidence; every evidence file exists          | pass (6746 new nodes)                              |
| Every API resource group (FEAT-) and registry feature (F-) is placed in the hierarchy     | pass                                               |
| Every endpoint has a MINOR node; every screen a MAJOR node; every interaction a TINY node | pass (300 endpoints, 33 screens, 243 interactions) |
| IDs stable: new IDs recorded in master/ID_LEDGER.json under catalog: keys, never reused   | pass (6994 catalog keys)                           |

## Counts (computed from the data)

| Level       | Nodes |
| ----------- | ----- |
| PROJECT     | 1     |
| APPLICATION | 4     |
| MODULE      | 145   |
| MAJOR       | 430   |
| MINOR       | 478   |
| SUB         | 1295  |
| SMALL       | 1148  |
| TINY        | 876   |
| NANO        | 2644  |

| Node type | Nodes |
| --------- | ----- |
| API       | 300   |
| APP       | 1     |
| COMP      | 45    |
| DB        | 118   |
| DOCBR     | 248   |
| DOCF      | 173   |
| DOCJ      | 28    |
| ERR       | 262   |
| EXT       | 6     |
| FEAT      | 257   |
| FLOW      | 114   |
| INFRA     | 14    |
| INT       | 243   |
| JOUR      | 122   |
| MIN       | 478   |
| MOD       | 275   |
| NANO      | 2644  |
| PROJ      | 1     |
| ROLE      | 12    |
| RULE      | 335   |
| SCH       | 148   |
| SCR       | 33    |
| SML       | 1148  |
| STATE     | 47    |
| SUB       | 1295  |
| SVC       | 142   |
| TEST      | 301   |
| TNY       | 876   |

| Relationship   | Edges |
| -------------- | ----- |
| AUTHORIZES     | 274   |
| BLOCKED_BY     | 20    |
| CALLS          | 989   |
| CONTAINS       | 8432  |
| CREATES        | 118   |
| DEPENDS_ON     | 452   |
| EXERCISES      | 191   |
| FALLBACK_TO    | 2     |
| IMPLEMENTED_BY | 3997  |
| IMPLEMENTS     | 423   |
| NAVIGATES_TO   | 222   |
| PRODUCES       | 385   |
| READS          | 70    |
| REQUIRES       | 1     |
| STARTS_AT      | 112   |
| TESTED_BY      | 4711  |
| TRIGGERS       | 442   |
| UPDATES        | 11    |
| VALIDATES      | 139   |
| WRITES         | 166   |

## Not checked here

- Whether each nano behaviour is correct at runtime: only tests can say that, and the verification column shows which ones a test asserts.
- Mermaid syntax: checked by `tools/validate-mermaid.mjs` (see README); its result for this run is in the PR description.
- Inline handlers that call helpers in other files: their state changes and requests are followed one hop inside the same file only.

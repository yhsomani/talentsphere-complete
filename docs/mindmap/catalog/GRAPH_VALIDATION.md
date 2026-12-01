# Graph Validation

Checks run by `docs/mindmap/tools/catalog.py` on the merged graph at `fb83870`. The script exits with an error and writes nothing if any check fails, so this file only exists for a passing graph. Back to the [feature catalog](FEATURE_CATALOG.md).

| Check                                                                                     | Result                                             |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Node IDs unique                                                                           | pass (9593 nodes)                                  |
| Every edge has a relationship type                                                        | pass (20199 edges, 20 types)                       |
| No dangling edges (both ends exist)                                                       | pass                                               |
| Every hierarchy node has an existing parent of a shallower level                          | pass (7024 hierarchy nodes)                        |
| Every hierarchy node is reachable from PROJ-001                                           | pass                                               |
| Every new node has a description and source evidence; every evidence file exists          | pass (6744 new nodes)                              |
| Every API resource group (FEAT-) and registry feature (F-) is placed in the hierarchy     | pass                                               |
| Every endpoint has a MINOR node; every screen a MAJOR node; every interaction a TINY node | pass (301 endpoints, 33 screens, 232 interactions) |
| IDs stable: new IDs recorded in master/ID_LEDGER.json under catalog: keys, never reused   | pass (6845 catalog keys)                           |

## Counts (computed from the data)

| Level       | Nodes |
| ----------- | ----- |
| PROJECT     | 1     |
| APPLICATION | 4     |
| MODULE      | 145   |
| MAJOR       | 430   |
| MINOR       | 475   |
| SUB         | 1300  |
| SMALL       | 1134  |
| TINY        | 870   |
| NANO        | 2665  |

| Node type | Nodes |
| --------- | ----- |
| API       | 301   |
| APP       | 1     |
| COMP      | 44    |
| DB        | 118   |
| DOCBR     | 248   |
| DOCF      | 173   |
| DOCJ      | 28    |
| ERR       | 261   |
| EXT       | 6     |
| FEAT      | 257   |
| FLOW      | 110   |
| INFRA     | 14    |
| INT       | 232   |
| JOUR      | 114   |
| MIN       | 475   |
| MOD       | 274   |
| NANO      | 2665  |
| PROJ      | 1     |
| ROLE      | 12    |
| RULE      | 326   |
| SCH       | 149   |
| SCR       | 33    |
| SML       | 1134  |
| STATE     | 47    |
| SUB       | 1300  |
| SVC       | 132   |
| TEST      | 268   |
| TNY       | 870   |

| Relationship   | Edges |
| -------------- | ----- |
| AUTHORIZES     | 275   |
| BLOCKED_BY     | 20    |
| CALLS          | 956   |
| CONTAINS       | 8405  |
| CREATES        | 118   |
| DEPENDS_ON     | 449   |
| EXERCISES      | 168   |
| FALLBACK_TO    | 2     |
| IMPLEMENTED_BY | 3719  |
| IMPLEMENTS     | 406   |
| NAVIGATES_TO   | 202   |
| PRODUCES       | 378   |
| READS          | 61    |
| REQUIRES       | 1     |
| STARTS_AT      | 108   |
| TESTED_BY      | 4195  |
| TRIGGERS       | 432   |
| UPDATES        | 11    |
| VALIDATES      | 140   |
| WRITES         | 153   |

## Not checked here

- Whether each nano behaviour is correct at runtime: only tests can say that, and the verification column shows which ones a test asserts.
- Mermaid syntax: checked by `tools/validate-mermaid.mjs` (see README); its result for this run is in the PR description.
- Inline handlers that call helpers in other files: their state changes and requests are followed one hop inside the same file only.

# Graph Validation

Checks run by `docs/mindmap/tools/catalog.py` on the merged graph at `6078e2e`. The script exits with an error and writes nothing if any check fails, so this file only exists for a passing graph. Back to the [feature catalog](FEATURE_CATALOG.md).

| Check                                                                                     | Result                                             |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Node IDs unique                                                                           | pass (9695 nodes)                                  |
| Every edge has a relationship type                                                        | pass (20731 edges, 20 types)                       |
| No dangling edges (both ends exist)                                                       | pass                                               |
| Every hierarchy node has an existing parent of a shallower level                          | pass (7077 hierarchy nodes)                        |
| Every hierarchy node is reachable from PROJ-001                                           | pass                                               |
| Every new node has a description and source evidence; every evidence file exists          | pass (6801 new nodes)                              |
| Every API resource group (FEAT-) and registry feature (F-) is placed in the hierarchy     | pass                                               |
| Every endpoint has a MINOR node; every screen a MAJOR node; every interaction a TINY node | pass (301 endpoints, 33 screens, 240 interactions) |
| IDs stable: new IDs recorded in master/ID_LEDGER.json under catalog: keys, never reused   | pass (6926 catalog keys)                           |

## Counts (computed from the data)

| Level       | Nodes |
| ----------- | ----- |
| PROJECT     | 1     |
| APPLICATION | 4     |
| MODULE      | 145   |
| MAJOR       | 431   |
| MINOR       | 478   |
| SUB         | 1300  |
| SMALL       | 1149  |
| TINY        | 877   |
| NANO        | 2692  |

| Node type | Nodes |
| --------- | ----- |
| API       | 301   |
| APP       | 1     |
| COMP      | 45    |
| DB        | 118   |
| DOCBR     | 248   |
| DOCF      | 173   |
| DOCJ      | 28    |
| ERR       | 263   |
| EXT       | 6     |
| FEAT      | 258   |
| FLOW      | 114   |
| INFRA     | 14    |
| INT       | 240   |
| JOUR      | 119   |
| MIN       | 478   |
| MOD       | 275   |
| NANO      | 2692  |
| PROJ      | 1     |
| ROLE      | 12    |
| RULE      | 334   |
| SCH       | 149   |
| SCR       | 33    |
| SML       | 1149  |
| STATE     | 47    |
| SUB       | 1300  |
| SVC       | 137   |
| TEST      | 283   |
| TNY       | 877   |

| Relationship   | Edges |
| -------------- | ----- |
| AUTHORIZES     | 274   |
| BLOCKED_BY     | 20    |
| CALLS          | 991   |
| CONTAINS       | 8481  |
| CREATES        | 118   |
| DEPENDS_ON     | 450   |
| EXERCISES      | 175   |
| FALLBACK_TO    | 2     |
| IMPLEMENTED_BY | 3858  |
| IMPLEMENTS     | 417   |
| NAVIGATES_TO   | 209   |
| PRODUCES       | 385   |
| READS          | 65    |
| REQUIRES       | 1     |
| STARTS_AT      | 112   |
| TESTED_BY      | 4425  |
| TRIGGERS       | 438   |
| UPDATES        | 11    |
| VALIDATES      | 140   |
| WRITES         | 159   |

## Not checked here

- Whether each nano behaviour is correct at runtime: only tests can say that, and the verification column shows which ones a test asserts.
- Mermaid syntax: checked by `tools/validate-mermaid.mjs` (see README); its result for this run is in the PR description.
- Inline handlers that call helpers in other files: their state changes and requests are followed one hop inside the same file only.

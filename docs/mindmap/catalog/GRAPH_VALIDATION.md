# Graph Validation

Checks run by `docs/mindmap/tools/catalog.py` on the merged graph at `032f241`. The script exits with an error and writes nothing if any check fails, so this file only exists for a passing graph. Back to the [feature catalog](FEATURE_CATALOG.md).

| Check                                                                                     | Result                                             |
| ----------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Node IDs unique                                                                           | pass (9552 nodes)                                  |
| Every edge has a relationship type                                                        | pass (20093 edges, 20 types)                       |
| No dangling edges (both ends exist)                                                       | pass                                               |
| Every hierarchy node has an existing parent of a shallower level                          | pass (7009 hierarchy nodes)                        |
| Every hierarchy node is reachable from PROJ-001                                           | pass                                               |
| Every new node has a description and source evidence; every evidence file exists          | pass (6729 new nodes)                              |
| Every API resource group (FEAT-) and registry feature (F-) is placed in the hierarchy     | pass                                               |
| Every endpoint has a MINOR node; every screen a MAJOR node; every interaction a TINY node | pass (301 endpoints, 33 screens, 233 interactions) |
| IDs stable: new IDs recorded in master/ID_LEDGER.json under catalog: keys, never reused   | pass (6759 catalog keys)                           |

## Counts (computed from the data)

| Level       | Nodes |
| ----------- | ----- |
| PROJECT     | 1     |
| APPLICATION | 4     |
| MODULE      | 145   |
| MAJOR       | 430   |
| MINOR       | 474   |
| SUB         | 1286  |
| SMALL       | 1079  |
| TINY        | 871   |
| NANO        | 2719  |

| Node type | Nodes |
| --------- | ----- |
| API       | 301   |
| APP       | 1     |
| COMP      | 44    |
| DB        | 118   |
| DOCBR     | 248   |
| DOCF      | 173   |
| DOCJ      | 28    |
| ERR       | 262   |
| EXT       | 6     |
| FEAT      | 257   |
| FLOW      | 110   |
| INFRA     | 14    |
| INT       | 233   |
| JOUR      | 108   |
| MIN       | 474   |
| MOD       | 273   |
| NANO      | 2719  |
| PROJ      | 1     |
| ROLE      | 12    |
| RULE      | 318   |
| SCH       | 149   |
| SCR       | 33    |
| SML       | 1079  |
| STATE     | 47    |
| SUB       | 1286  |
| SVC       | 129   |
| TEST      | 258   |
| TNY       | 871   |

| Relationship   | Edges |
| -------------- | ----- |
| AUTHORIZES     | 276   |
| BLOCKED_BY     | 20    |
| CALLS          | 906   |
| CONTAINS       | 8380  |
| CREATES        | 118   |
| DEPENDS_ON     | 448   |
| EXERCISES      | 161   |
| FALLBACK_TO    | 2     |
| IMPLEMENTED_BY | 3701  |
| IMPLEMENTS     | 409   |
| NAVIGATES_TO   | 188   |
| PRODUCES       | 379   |
| READS          | 61    |
| REQUIRES       | 51    |
| STARTS_AT      | 108   |
| TESTED_BY      | 4150  |
| TRIGGERS       | 432   |
| UPDATES        | 11    |
| VALIDATES      | 140   |
| WRITES         | 152   |

## Not checked here

- Whether each nano behaviour is correct at runtime: only tests can say that, and the verification column shows which ones a test asserts.
- Mermaid syntax: checked by `tools/validate-mermaid.mjs` (see README); its result for this run is in the PR description.
- Inline handlers that call helpers in other files: their state changes and requests are followed one hop inside the same file only.

# Graph Validation

Checks run by `docs/mindmap/tools/catalog.py` on the merged graph at `05ef130`. The script exits with an error and writes nothing if any check fails, so this file only exists for a passing graph. Back to the [feature catalog](FEATURE_CATALOG.md).

| Check | Result |
| --- | --- |
| Node IDs unique | pass (9705 nodes) |
| Every edge has a relationship type | pass (21278 edges, 20 types) |
| No dangling edges (both ends exist) | pass |
| Every hierarchy node has an existing parent of a shallower level | pass (7028 hierarchy nodes) |
| Every hierarchy node is reachable from PROJ-001 | pass |
| Every new node has a description and source evidence; every evidence file exists | pass (6753 new nodes) |
| Every API resource group (FEAT-) and registry feature (F-) is placed in the hierarchy | pass |
| Every endpoint has a MINOR node; every screen a MAJOR node; every interaction a TINY node | pass (300 endpoints, 33 screens, 245 interactions) |
| IDs stable: new IDs recorded in master/ID_LEDGER.json under catalog: keys, never reused | pass (7001 catalog keys) |

## Counts (computed from the data)

| Level | Nodes |
| --- | --- |
| PROJECT | 1 |
| APPLICATION | 4 |
| MODULE | 145 |
| MAJOR | 431 |
| MINOR | 480 |
| SUB | 1295 |
| SMALL | 1148 |
| TINY | 878 |
| NANO | 2646 |

| Node type | Nodes |
| --- | --- |
| API | 300 |
| APP | 1 |
| COMP | 45 |
| DB | 118 |
| DOCBR | 248 |
| DOCF | 173 |
| DOCJ | 28 |
| ERR | 262 |
| EXT | 6 |
| FEAT | 258 |
| FLOW | 114 |
| INFRA | 27 |
| INT | 245 |
| JOUR | 131 |
| MIN | 480 |
| MOD | 276 |
| NANO | 2646 |
| PROJ | 1 |
| ROLE | 12 |
| RULE | 335 |
| SCH | 148 |
| SCR | 33 |
| SML | 1148 |
| STATE | 47 |
| SUB | 1295 |
| SVC | 143 |
| TEST | 307 |
| TNY | 878 |

| Relationship | Edges |
| --- | --- |
| AUTHORIZES | 274 |
| BLOCKED_BY | 20 |
| CALLS | 990 |
| CONTAINS | 8456 |
| CREATES | 118 |
| DEPENDS_ON | 454 |
| EXERCISES | 207 |
| FALLBACK_TO | 2 |
| IMPLEMENTED_BY | 4016 |
| IMPLEMENTS | 423 |
| NAVIGATES_TO | 234 |
| PRODUCES | 385 |
| READS | 70 |
| REQUIRES | 1 |
| STARTS_AT | 112 |
| TESTED_BY | 4750 |
| TRIGGERS | 450 |
| UPDATES | 11 |
| VALIDATES | 139 |
| WRITES | 166 |

## Not checked here

- Whether each nano behaviour is correct at runtime: only tests can say that, and the verification column shows which ones a test asserts.
- Mermaid syntax: checked by `tools/validate-mermaid.mjs` (see README); its result for this run is in the PR description.
- Inline handlers that call helpers in other files: their state changes and requests are followed one hop inside the same file only.

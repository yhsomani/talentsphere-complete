# Graph Validation

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

Checks that the former `catalog.py` generator (removed on 2026-12-21) ran on the merged graph at `e5c598a`; it wrote this file only for a passing graph. This is a dated record and is not re-run. Back to the [feature catalog](FEATURE_CATALOG.md).

| Check | Result |
| --- | --- |
| Node IDs unique | pass (9739 nodes) |
| Every edge has a relationship type | pass (21463 edges, 20 types) |
| No dangling edges (both ends exist) | pass |
| Every hierarchy node has an existing parent of a shallower level | pass (7033 hierarchy nodes) |
| Every hierarchy node is reachable from PROJ-001 | pass |
| Every new node has a description and source evidence; every evidence file exists | pass (6758 new nodes) |
| Every API resource group (FEAT-) and registry feature (F-) is placed in the hierarchy | pass |
| Every endpoint has a MINOR node; every screen a MAJOR node; every interaction a TINY node | pass (300 endpoints, 33 screens, 245 interactions) |
| IDs stable: new IDs recorded in master/ID_LEDGER.json (removed 2026-12-21) under catalog: keys, never reused | pass (7007 catalog keys) |

## Counts (computed from the data)

| Level | Nodes |
| --- | --- |
| PROJECT | 1 |
| APPLICATION | 4 |
| MODULE | 145 |
| MAJOR | 431 |
| MINOR | 480 |
| SUB | 1296 |
| SMALL | 1149 |
| TINY | 878 |
| NANO | 2649 |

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
| INFRA | 29 |
| INT | 245 |
| JOUR | 145 |
| MIN | 480 |
| MOD | 276 |
| NANO | 2649 |
| PROJ | 1 |
| ROLE | 12 |
| RULE | 336 |
| SCH | 148 |
| SCR | 33 |
| SML | 1149 |
| STATE | 47 |
| SUB | 1296 |
| SVC | 144 |
| TEST | 318 |
| TNY | 878 |

| Relationship | Edges |
| --- | --- |
| AUTHORIZES | 274 |
| BLOCKED_BY | 20 |
| CALLS | 991 |
| CONTAINS | 8465 |
| CREATES | 118 |
| DEPENDS_ON | 454 |
| EXERCISES | 225 |
| FALLBACK_TO | 2 |
| IMPLEMENTED_BY | 4049 |
| IMPLEMENTS | 422 |
| NAVIGATES_TO | 243 |
| PRODUCES | 385 |
| READS | 70 |
| REQUIRES | 1 |
| STARTS_AT | 112 |
| TESTED_BY | 4866 |
| TRIGGERS | 450 |
| UPDATES | 11 |
| VALIDATES | 139 |
| WRITES | 166 |

## Not checked here

- Whether each nano behaviour is correct at runtime: only tests can say that, and the verification column shows which ones a test asserts.
- Mermaid syntax: checked by `tools/validate-mermaid.mjs` (see README); its result for this run is in the PR description.
- Inline handlers that call helpers in other files: their state changes and requests are followed one hop inside the same file only.

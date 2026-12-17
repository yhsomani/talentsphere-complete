# Final Report

All numbers are computed from the generated graph (`master/MASTER_PROJECT_GRAPH.json`) or from the stated source scan. Nothing is estimated.

| # | Item | Value | How it is counted |
| --- | --- | --- | --- |
| 1 | Repository investigation | 646 source-like files outside documentation/tool-output folders: 575 (89.0%) analysed in depth, 71 inventoried only | see VALIDATION_REPORT |
| 2 | Modules | 179 total: 48 API modules, 54 domain modules, 68 migrations, 3 applications | `MOD-` nodes |
| 3 | Features (feature groups + shared components + job kinds) | 255 | inventory level FEATURE |
| 4 | Sub-features (endpoints + screens) | 333 (300 endpoints + 33 screens) | level SUB-FEATURE |
| 5 | Micro-features (UI interactions) | 245 | level MICRO-FEATURE |
| 6 | Nano-features (error branches) | 262 | level NANO-FEATURE |
| 7 | User journeys | 131 executable (one per e2e test) + 28 documented targets | `JOUR-` and `J-` nodes |
| 8 | Screens | 33 | `SCR-` nodes |
| 9 | Interactions | 245 | `INT-` nodes |
| 10 | APIs | 300 (195 durable, 105 ephemeral) | `API-` nodes |
| 11 | Database entities | 118 tables | `DB-` nodes |
| 12 | Business rules | 335 exported domain functions/classes | `RULE-` nodes |
| 13 | Cross-connections | 6,320 non-hierarchy edges (7,749 total incl. 1,429 CONTAINS) | edges |
| 14 | Status distribution | IMPLEMENTED 1266, NOT_IMPLEMENTED 47, PARTIALLY_IMPLEMENTED 46, UNKNOWN 23, MOCKED 1 | capability nodes (API, SCR, INT, COMP, RULE, DB, EXT, JOUR, SVC, INFRA); per-type matrix in master map section 4 |
| 15 | Contract schemas | 148 | `SCH-` nodes |
| 16 | Tests | 307 files, 2259 static cases. Executed: vitest 1818/1818 passed, vitest-pg 116/116 passed, node-test 5/5 passed, e2e 338/338 passed | `TEST-` nodes; quality/EXECUTION_RESULTS.json |
| 16a | Confidence distribution | HIGH 750, MEDIUM 562, LOW 71 | same capability nodes as row 14 |
| 16b | Documented entities | 173 features, 28 journeys, 248 business rules; 423 IMPLEMENTS edges | `F-`, `J-`, `BR-` nodes |
| 16c | Documentation disagreements | 0 feature(s) documented as not implemented but cited by handlers; 30 documented as built but cited nowhere; 9 of 15 living-doc numeric claims differ | quality/DOC_CODE_RECONCILIATION.md |
| 17 | Validation | 15/16 checks pass | VALIDATION_REPORT |

## Known limitations

- Tests were executed once, on 2026-12-09, in a throwaway copy of the tracked files (dependencies installed there, never in the repository). Results reflect that commit and the in-memory API for unit, integration and e2e suites; the Postgres suite ran against a local PostgreSQL 16. No deployed environment, live provider or other browser was exercised.
- Executable journeys come from e2e specs; documented journeys (J-) are linked only where code or tests cite their ID. Per-journey fields such as business logic per step, decision branches and recovery paths are not derivable statically.
- Response shapes, request field-level validation, per-column constraints, RLS policy semantics and data retention rules are not extracted (see the evidence in migrations and contracts).
- Feature-flag gating is not extracted: the routes in `apps/api/src/parked.ts` (one list per `PARKED_FEATURES` flag; each answers 404 while its flag is off) are shown with their ordinary status, and `env_gated` only records a `NODE_ENV` development check. Read `parked.ts` for which routes are reachable by default.
- `TESTED_BY` is textual and path-level, so `HIGH` on an endpoint or rule means "a linked test file passed", not "an assertion covers this exact behaviour". `IMPLEMENTS` relies on code citing a documented ID.
- Mermaid diagrams are checked with the Mermaid 11.4.1 parser and the DOT file with a DOT parser (VALIDATION_REPORT), from a throwaway directory outside the repository. This run parsed them; it did not render or lay them out, so very large diagrams may still need a layout engine tuned for size. The lossless forms are the JSON and DOT.

## Remaining unknowns

- Whether the suites still pass after commit e2fac96: re-run them and regenerate (README).
- Live behaviour of Stripe, Brevo and hosted Supabase.
- Runtime state of the worker queue and the production database.
- Which ephemeral modules are intended to be persisted next (documented in ADR-015 and the roadmap, not decided by code).

## Output locations

All under `docs/mindmap/` (see [README](README.md)).

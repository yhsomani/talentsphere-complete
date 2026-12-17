# Evidence Register

The full register is [`EVIDENCE_REGISTER.csv`](EVIDENCE_REGISTER.csv): **3,036 rows** for 2,952 nodes (id, type, name, file, line, symbol, status, confidence, linked test files, notes). Machine-readable with full properties: [`../master/MASTER_PROJECT_GRAPH.json`](../master/MASTER_PROJECT_GRAPH.json).

## Evidence rules

1. A node exists only if a file location was found for it (route registration line, export, `CREATE TABLE`, `<Route>`, test title, workflow file).
2. A relationship exists only if a source construct implies it (call, import, SQL verb, JSX link, `parse(...)`). The edge's `file`/`line`/`note` say which.
3. Status is derived from structure, never from documentation (documented F-/J-/BR- nodes carry their documented status separately and are flagged where code disagrees). `HIGH` = source evidence plus a passing executed test: the journey's own e2e test passed, or every executed test file linked to the node passed (the link is path-level: a test that names the route or function, not an assertion-level trace). `MEDIUM` = supported by source. `LOW` = inferred.
4. Where the scan cannot tell, the node says `UNKNOWN` or the note says "not derivable" instead of a guess.

## Key findings with evidence

| # | Finding | Evidence | Confidence |
| --- | --- | --- | --- |
| 1 | 195 of 300 endpoint registrations are durable or stateless (180 keys in `DURABLE_ROUTES` + 12 in `STATELESS_ROUTES`; 3 billing routes are registered twice); the rest are in-memory | `apps/api/src/durability.ts` | MEDIUM |
| 2 | Worker performs real work for 2 of 46 dispatch kinds | `apps/worker/src/index.ts` claimHandlers | MEDIUM |
| 3 | 47 of 118 tables have no SQL consumer in source | graph `DB` nodes, `NOT_IMPLEMENTED` | LOW |
| 4 | Browser route guard checks token presence only | `apps/web/src/App.tsx` `RequireAuth` | MEDIUM |
| 5 | Only application and job lifecycles have explicit transition tables | `packages/domain/src/core.ts:99`, `jobs.ts:25` | MEDIUM |
| 6 | Interview meeting links are a fixed-host template | `packages/domain/src/technical-interview.ts` | MEDIUM |
| 7 | Stripe and Brevo are opt-in; behaviour not verified live | `billing-stripe.ts`, `apps/worker/src/email/brevo.ts` | MEDIUM |
| 8 | CI on `main` was red from 2026-10-26 until the Prettier step was fixed on 2026-11-25; the GitHub Actions runs for PRs #89 and #90 passed. Re-run on 2026-12-09: `pnpm lint` and every later CI step re-run here pass. | GitHub Actions run list; [execution results](../quality/EXECUTION_RESULTS.json) | HIGH |
| 9 | Test suites at the mapped commit: vitest 1818/1818 passed, vitest-pg 116/116 passed, node-test 5/5 passed, e2e 338/338 passed | [EXECUTION_RESULTS.json](../quality/EXECUTION_RESULTS.json) | HIGH |
| 10 | No service-worker registration in `apps/web`; the PWA has no offline behaviour | `apps/web/src/pwa.ts` (detection only); search of `apps/web` | MEDIUM |
| 11 | Web app keeps its own copies of the application and job transition tables | `apps/web/src/lib/types.ts` | MEDIUM |
| 12 | Documentation disagreements: 0 feature(s) documented as not implemented but cited by endpoint handlers, 30 documented as built but cited nowhere, 9 living-doc numeric claim(s) differ from source | [DOC_CODE_RECONCILIATION](../quality/DOC_CODE_RECONCILIATION.md) | MEDIUM |

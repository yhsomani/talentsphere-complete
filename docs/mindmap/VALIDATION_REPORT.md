# Validation Report (Phase 9/10)

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

Checks executed by the generator against the graph just written. A PASS means the stated invariant holds; it does not mean the map is complete.

| Check | Result | Detail |
| --- | --- | --- |
| Every node ID is unique | PASS | 2981 nodes |
| Every edge endpoint exists | PASS | 7846 edges, 0 dangling |
| Every inventory parent_id exists in the graph | PASS | 1147 entries, 0 bad |
| Every node has evidence | PASS | 0 without |
| Every feature-like node has a status | PASS | 0 without |
| No duplicate logical entities (type+name) | PASS | 0 duplicates: [] |
| Endpoint inventory reconciles with a separate grep of registrations | PASS | grep 300 vs inventory 300 |
| Screens reconcile with <Route> elements that render a *Page | PASS | 33 vs 33 |
| Tables reconcile with distinct CREATE TABLE names in migrations | PASS | 118 distinct names (119 statements) vs 118 nodes |
| Web API calls all resolve to a server route | PASS | 114 call sites, 0 unresolved |
| Mind map text is structurally valid (indent tree, sanitised labels) | PASS | syntax only; not rendered by mermaid |
| ID ledger: every generated node ID is recorded, no ID is assigned to two keys | PASS | 21138 ledger keys, 2532 generated nodes; new this run 0, retired (kept reserved) 11599 |
| Documented IDs (F-, J-, BR-) are graph nodes with their registry IDs | PASS | 173 F, 28 J, 248 BR |
| Every executed test file maps to a TEST node | PASS | 313 executed files, 0 unmatched [] |
| Every e2e-derived journey matches an executed test | PASS | 145/145 matched |
| Graph JSON contains every node and edge (no truncation) | PASS | 2981 nodes, 7846 edges written |

## Repository coverage

Tracked source-like files outside documentation and tool-output folders (`docs/`, `.playwright*`, `.agents`; `BRAIN/`, `Yash_Final_Project_Document/`, `PRODUCT_BLUEPRINT/` and `graphify-out/` moved into `docs/` or were deleted on 2026-11-25): 659. Files represented by at least one node: **659 (100.0%)**. Files whose *content* was analysed in depth (routes, handlers, components, SQL, rules, tests, workflows): **587 (89.1%)**. Files only **inventoried** as a support/config/seed/test-helper node, contents not decomposed: **72**.

Inventoried-only files: `.github/dependabot.yml`, `apps/api/src/durability.ts`, `apps/api/src/file-storage/malware-scanner.ts`, `apps/api/src/file-storage/object-store.ts`, `apps/api/src/index.ts`, `apps/api/src/lifecycle.ts`, `apps/api/src/load-env.ts`, `apps/api/src/log-safety.ts`, `apps/api/src/parked.ts`, `apps/api/src/session-cookie.ts`, `apps/api/src/storage/write-guard.ts`, `apps/web/public/sw.js`, `apps/web/src/components/RouteErrorBoundary.tsx`, `apps/web/src/components/ui/index.ts`, `apps/web/src/hooks/usePageMeta.ts`, `apps/web/src/lib/api.ts`, `apps/web/src/lib/career.ts`, `apps/web/src/lib/course.ts`, `apps/web/src/lib/durability.ts`, `apps/web/src/lib/format.ts`, `apps/web/src/lib/idempotency.ts`, `apps/web/src/lib/messages.ts`, `apps/web/src/lib/notifications.ts`, `apps/web/src/lib/session.ts`, `apps/web/src/lib/types.ts`, `apps/web/src/main.tsx`, `apps/web/src/reticle-dev.ts`, `apps/web/src/vite-env.d.ts`, `apps/web/vite.config.ts`, `apps/worker/src/claim.ts`, `apps/worker/src/email/config.ts`, `apps/worker/src/email/send-test.ts`, `apps/worker/src/email/templates.ts`, `apps/worker/src/email/types.ts`, `apps/worker/src/loop.ts`, `apps/worker/src/queue.ts`, `deploy/coolify/compose.yaml`, `deploy/oracle/app-role.sql`, `deploy/oracle/compose.supabase.yaml`, `deploy/oracle/compose.yaml`, `packages/config/src/env.ts`, `packages/config/src/index.ts`, `packages/domain/src/index.ts`, `packages/observability/src/audit.ts`, `packages/observability/src/index.ts`, `packages/observability/src/logger.ts`, `packages/testing/src/factories.ts`, `packages/testing/src/index.ts`, `packages/ui/src/index.ts`, `packages/ui/src/tokens.ts`, `playwright.config.ts`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `scripts/lib/architecture-rules.mjs`, `scripts/lib/migration-integrity.mjs`, `scripts/lib/pg.mjs`, `supabase/hosted/01_org_aliases.sql`, `supabase/hosted/02_data_api_lockdown.sql`, `supabase/seed/01_initial_seed.sql`, `test-secrets.mjs`, `tests/e2e/a11y-helpers.ts`, `tests/e2e/content.ts`, `tests/e2e/fixtures.ts`, `tests/helpers/content.ts`, `tests/helpers/erasure-inventory.ts`, `tests/helpers/route-tree.ts`, `tests/helpers/stripe.ts`, `tests/helpers/webhook.ts`, `tests/pg/test-db.ts`, `tests/unit/email/provider-contract.ts`, `vitest.config.ts`, `vitest.pg.config.ts`

## Second-pass completeness audit (Phase 10)

| Question | Answer |
| --- | --- |
| Missed directories? | Every directory under apps/, packages/, tests/, supabase/, deploy/, scripts/, .github/ was scanned; folders not scanned: docs/ and .agents/ (documentation and agent working files; since 2026-11-25 docs/ also holds the former PRODUCT_BLUEPRINT/, Yash_Final_Project_Document/ and BRAIN/). Non-evidence files listed above. |
| Missed endpoints? | grep of registrations = inventory (300). Routes registered by a different construct (`app.route`, plugins) were searched for: none found. |
| Missed screens? | Route elements = screens; page files not routed are listed in gaps. |
| Missed interactions? | JSX `on<Event>=` props counted; interactions via `addEventListener`, refs or library internals are not seen. |
| Missed business rules? | Rules = exported domain functions. Inline rules inside `server.ts` handlers (e.g. login throttling, plan limits) are visible only as ERR branches, not as separate RULE nodes. |
| Missed data operations? | SQL strings in source are scanned; ORM/dynamic SQL would be missed. |
| Missed state transitions? | Only exported transition tables and status unions. Ad hoc `status = ...` assignments in handlers are not modelled. |
| Missed integrations? | Hostname and SDK-import scan found Stripe and Brevo; Supabase appears as a hosting target only. |
| Missed journeys? | Executable journeys = e2e tests (145). Documented target journeys are nodes J-01..J-28; 25 of them are named by no code or test (see DOC_CODE_RECONCILIATION). |
| Relationships invented? | No: each edge carries file/line/note; heuristic edges are labelled (TESTED_BY is path-level). |

# TalentSphere

Career identity, evidence, learning and hiring in a React application backed by a
Fastify API and PostgreSQL worker. **In development; production readiness is not
established.**

## Start here

- [Documentation index](docs/INDEX.md): topic ownership and reading order.
- [Architecture](docs/ARCHITECTURE.md): implementation, boundaries and failure modes.
- [Project mind map](docs/mindmap/README.md): frozen 2026-12-21 snapshot of every
  route, screen, table, rule and test, with evidence and test results. Documentation
  is written by hand; no script generates it.
- [Feature status](docs/registries/FEATURE_REGISTRY.md#implementation-status-2026-12-22):
  what is built, partly built and not built, for all 173 features.
- [Implementation coverage](docs/history/consolidated-2026-12/system-model/01-inventory-and-coverage.md): the
  October 2026 source inventory, kept as a dated record.
- [SSOT](docs/SSOT.md): preserved canonical product intent; requirements are not proof
  of implementation.
- [API contracts](docs/engineering/API_CONTRACTS.md),
  [database](docs/engineering/DATABASE.md),
  [operations](docs/quality/OPERATIONS.md), and
  [testing](docs/quality/TESTING.md): developer references.

## What exists

The API persists accounts, profiles, organizations, jobs, applications, evidence,
work history, messaging and notifications through a boot-hydrated read model.
Dedicated SQL stores handle settings, erasure requests, saved searches/bookmarks,
application drafts, job alerts, professional connections, admin audit, feature flags
and billing. Run **one API process per database**;
an advisory lock refuses a second writer.

Stripe Checkout, Customer Portal, signed webhooks and subscription reconciliation
exist in source. Billing defaults to disabled. Brevo email delivery is opt-in. Neither
adapter's presence proves a successful live payment or mailbox delivery. AI uses
local heuristics; no external model provider is connected.

Durability is classified per API route, not by feature name. Selected routes
across courses, challenge submissions, moderation, technical interviews,
portfolio, résumés and salary reporting are PostgreSQL-backed; other routes in
the same or other modules may remain ephemeral or parked. Routes that are
neither durable nor stateless are marked with
`x-talentsphere-durability: ephemeral`. Check the
[durability map](apps/api/src/durability.ts) before assuming an entire feature
survives a restart.

Challenge submissions are stored but **not executed or scored**. The current
domain path returns `submitted`, score 0, zero passed cases, zero XP and
evidence with `executed: false`. Real execution and scoring remain disabled
until an isolated Judge0 runner is provisioned and verified ([issue #49](https://github.com/yhsomani/talentsphere-complete/issues/49)).

The PostgreSQL worker implements lease-based claims, handler timeouts, bounded
retries and dead-letter handling. Those code paths do not prove staging
monitoring, live Brevo delivery or database-and-file restore acceptance
([issue #44](https://github.com/yhsomani/talentsphere-complete/issues/44),
[issue #47](https://github.com/yhsomani/talentsphere-complete/issues/47)).
The privacy sweep is scheduled and tested, but legal approval, monitored
privacy/security contacts and staging erasure evidence remain outstanding
([issue #45](https://github.com/yhsomani/talentsphere-complete/issues/45)).
See the [conflict register](docs/history/consolidated-2026-12/system-model/03-conflicts-conditions-audit.md#system-model-03--conflict-register-and-decision-records) and
[route list with access rules](docs/engineering/API_CONTRACTS.md#complete-static-endpoint-index).

## Local development

Use Node 24 (the CI runtime), pnpm 11.29.0 (the root `packageManager`), and a local
PostgreSQL database. The commands below are operator setup instructions. **Agents
must follow [AGENTS.md](AGENTS.md): installs, builds, emitting typechecks and cache
writes must be scoped, understood and validated. Cross-module build or dependency
configuration changes follow R2; production credentials and destructive operations
retain R3/R4 controls.**

1. Run `pnpm install --frozen-lockfile`.
2. Copy `.env.example` to `.env`, then set `DATABASE_URL` and a private, stable
   `TOKEN_SECRET`. API and worker load `.env` from the root or two directories
   above their working directory. Existing environment values take precedence.
3. For **local PostgreSQL**, run `pnpm db:migrate`. This changes the database and
   may create it. Do not use this runner on hosted Supabase; follow the
   [hosted migration gate](docs/engineering/HOSTED_SUPABASE.md#hosted-supabase-migration-gate-and-dependency-audit).
4. Run `pnpm build` before `pnpm dev`. API and worker `dev` scripts execute
   `dist/index.js`; they do not compile or watch TypeScript. Rebuild and restart
   those processes after source changes. The web `dev` script runs Vite.
5. Open `http://localhost:5173`. The API defaults to port 4000; Vite proxies `/api`
   there. `/health` is liveness, not database or delivery acceptance.

For disposable development, `STORAGE=memory` avoids a database but loses data on
restart; the separate worker idles and does not process the API's memory queue.
It is refused by deployed API startup checks. Keep `BILLING_MODE=disabled` unless
intentionally configuring the billing adapter.

On Windows, use `pnpm.cmd` if PowerShell blocks the `pnpm.ps1` shim. No change to
machine execution policy is necessary.

## Checks and contribution

Root scripts: `pnpm test` (Vitest unit/integration/security), `pnpm test:pg`
(isolated PostgreSQL via `TEST_DATABASE_URL`), `pnpm test:e2e` (Playwright),
`pnpm lint` (Prettier and architecture-boundary checks), and `pnpm typecheck` (emitting project-reference
build). Prerequisites, read-only alternatives and evidence limits are in
[TESTING.md](docs/quality/TESTING.md). Dated test counts in reports describe their
recorded source revisions, not this checkout.

Keep domain rules in `packages/domain`, request validation in `packages/contracts`,
and persistence/provider code behind the API or worker boundaries. Update the
owning document by hand and the relevant tests when behavior changes; no script
may generate or rewrite documentation ([GOVERNANCE.md §2](docs/governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)). UI changes require
real browser evidence using any available authorized browser tool; Reticle is optional (see [.claude/commands/reticle.md](.claude/commands/reticle.md)). Never promote documented,
implemented, verified and production-ready to equivalent statuses.

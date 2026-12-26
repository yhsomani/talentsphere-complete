# TalentSphere

One connected platform for learning, proving, showing and using skills.

## Start here

- [SSOT.md](SSOT.md): what the product is, which decisions are fixed and which document owns each subject.
- [Spec Kit guide](.specify/README.md): specification-first workflow and project templates.
- [Platform product specification](specs/001-talent-sphere-platform/spec.md): cross-domain product outcomes and acceptance criteria.
- [Documentation entry point](docs/README.md): the deterministic reading order and architecture of the docs.
- [Documentation index](docs/INDEX.md): the complete document navigation map.
- [AGENTS.md](AGENTS.md): rules for agents, risk classes and merging.
- [ONBOARDING.md](ONBOARDING.md): first steps for a new contributor.

The documents describe the target product. They are not evidence that something is
built, tested or in production.

Run **one API process per database**.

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
   may create it. Never use this runner on hosted Supabase. A change to a
   hosted database needs the approval that AGENTS.md sets for R3 and R4.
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

Root scripts: `pnpm test` (Vitest unit/integration/security; `pnpm test:coverage` adds a
coverage report), `pnpm test:pg`
(isolated PostgreSQL via `TEST_DATABASE_URL`), `pnpm test:e2e` (Playwright),
`pnpm lint` (Prettier and architecture-boundary checks), and `pnpm typecheck` (emitting project-reference
build). What must be tested, and how, is in the
[test strategy](docs/04-engineering/TEST_STRATEGY.md).

Keep domain rules in `packages/domain`, request validation in `packages/contracts`,
and persistence/provider code behind the API or worker boundaries. Update the owning document and relevant tests when behavior changes. Spec Kit may structure drafts, but humans approve requirement semantics; no script or CI job may automatically rewrite canonical requirements ([GOVERNANCE.md §2](docs/governance/GOVERNANCE.md#human-owned-specifications-with-spec-kit-support)). UI changes require
real browser evidence using any available authorized browser tool; Reticle is optional (see [.claude/commands/reticle.md](.claude/commands/reticle.md)). Never promote documented,
implemented, verified and production-ready to equivalent statuses.

# Claude Code instructions

@AGENTS.md

This file is a Claude Code adapter. The imported `AGENTS.md` is the canonical repository policy; this file adds only Claude-specific context and tool behavior. It is the canonical repository policy for all coding agents; this file is only a Claude Code adapter and must not restate or override shared permissions, review gates, security controls or completion rules.

## Repository context

TalentSphere is a PWA-first career platform.
- Web: React 19, TypeScript, Vite, React Router (apps/web).
- API: Fastify 5 modular monolith (apps/api), Zod contracts (packages/contracts), domain rules (packages/domain).
- Data: PostgreSQL via pg; SQL migrations in supabase/migrations.
- Worker: apps/worker; background jobs use PostgreSQL locking.
- Auth: self-issued HMAC session tokens; Supabase Auth is not used.
- Payments: Stripe integration is disabled unless explicitly configured.
- Read docs/ARCHITECTURE.md for implemented behavior and docs/SSOT.md for intended product behavior.

## Task workflow

1. The imported `AGENTS.md` and relevant canonical docs are the governing context; open task-specific references before planning.
2. Inspect implementation, callers, tests and working-tree changes before editing.
3. Define scope, acceptance criteria, risk class and validation plan.
4. Make the smallest complete change; preserve unrelated work.
5. Add regression coverage for defects and test relevant failure paths.
6. Run applicable checks and report exact commands/results. Never claim a check ran when it did not.
7. Update canonical documentation/registers when the change affects them.
8. Obtain independent review for PRs and follow the exact-head review policy in AGENTS.md.

## Project conventions

- Business rules belong in packages/domain; routes must not duplicate them.
- Request/response schemas belong in packages/contracts.
- Preserve authorization, RLS, rate limits and persistence honesty.
- Follow docs/engineering/CODE_STYLE.md and design tokens in packages/ui/src/tokens.ts.
- Establish feature status from code using docs/INDEX.md, not plans or dated reports.

## Commands

Use repository scripts only after checking effects and prerequisites. Common commands include pnpm test, pnpm lint, pnpm typecheck, pnpm build and pnpm test:e2e. PostgreSQL tests require TEST_DATABASE_URL. Never run migrations against production without explicit authorization.

## Tool-specific behavior

Use Reticle only for relevant user-visible web verification when its tools and a running app are available. Setup must follow the risk and approval policy in AGENTS.md; do not automatically edit build configuration, entrypoints, dependencies, credentials or workflows. The optional procedure is in .claude/commands/reticle.md.

Do not commit, push, open or merge PRs unless the user or active environment explicitly authorizes that action. Never approve or merge a PR on the user's behalf.

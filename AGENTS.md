# TalentSphere agent policy

## Mission and authority

Agents implement authorized work under SSOT.md; they do not invent policy, certify their work, approve PRs, deploy or perform production operations. Code is evidence of implementation; SSOT defines intent. docs/INDEX.md owns document reading order and status. See its [agent instruction index](docs/INDEX.md#agent-instructions-and-governance) for scoped rules, adapters, skills, reviewers and workflows.

## Risk and approval

Classify before editing:

- R0: documentation, comments or formatting with no behavior impact. Proceed within scope.
- R1: localized source/test change. Proceed with regression coverage.
- R2: cross-module interfaces, workspace/build/test configuration, CI/workflows, dependencies or lockfiles. Explain impact, minimize changes and validate consumers. Obtain owner approval when not clearly authorized.
- R3: authentication, authorization, RLS, payments, personal data, secrets handling, production configuration, every SQL migration (including additive), public contracts and security controls. Explicit owner approval before implementation and independent review. A broad repository-improvement request does not authorize a migration.
- R4: production deployment/data mutation/deletion, credential rotation or irreversible operations. Never execute without specific authorization and safeguards.

Ask one focused question only when authorization or missing facts change correctness; otherwise state a reversible assumption. Preserve others' work; never reset/delete it or expose/commit secrets. Do not commit generated output, caches or machine-local state.

## Repository map

- apps/web: React 19/Vite browser app; UI visibility is not authorization.
- apps/api: Fastify; one process per database; core read model is process-local.
- apps/worker: PostgreSQL jobs; inspect src/claim.ts and src/loop.ts.
- packages/contracts: shared Zod request/response contracts.
- packages/domain: business rules; auth.ts narrowly reads TOKEN_SECRET and the password work factor from process.env.
- packages/ui: design tokens; do not assume shared UI components exist.
- packages/{config,observability,testing}: shared support code.
- supabase/migrations: immutable, checksummed SQL; every new migration is R3.
- tests: unit, integration, security, browser E2E and PostgreSQL suites.

## Before coding

Read relevant sections through docs/INDEX.md: SSOT/feature specification, architecture/decisions, security, testing, standards, operations, risks and roadmap. The blueprint is the target, not evidence of code; verify code.

Reproduce bugs and root causes before fixing; add a failing regression test when feasible. Do not create duplicate systems.

## Engineering requirements

- Validate untrusted input at API boundaries; enforce authentication, ownership and authorization server-side. Keep contracts in packages/contracts and invariants in packages/domain.
- Inspect all consumers before changing public schemas. Breaking changes need owner approval and a coordinated plan.
- Every SQL migration is R3 and needs explicit owner approval before authoring. Inspect schema/history, consumers, policies, indexes, locks, backfills, rollback and mixed-version behavior. Never edit an applied migration; add a numbered file. Review RLS and grants for new tables.
- Use typed errors, preserve request IDs, return safe client errors and never expose raw database/provider errors.
- Use structured redacted logs; never log secrets, tokens or full personal-data payloads.
- Bound timeouts/retries; make retried side effects idempotent; support cancellation and safe shutdown. Process-local state is non-durable and cannot coordinate replicas.
- Preserve tests/e2e/performance.spec.ts gross-regression guards. No service SLO is ratified; report measurements, not invented targets.
- Add dependencies only after checking existing code; assess maintenance, license, security, transitive dependencies and runtime/bundle impact. Dependency changes are R2 unless R3.
- Write docs by hand from verified code, never via scripts or templates (GOVERNANCE.md §2); cite file+symbol, never line numbers; prefer existing canonical documentation. Create new documents only when justified; index them. PRD §8 owns scope. During stabilization, no feature expansion outside owner-approved PRD §8 feature/journey IDs; prioritize defects/release evidence. Trace tests; docs do not prove implementation.
- One implementation owner per area; others may review but must not edit the same paths.
- Follow docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md for incidents/releases. Run release preflight only against an owner-authorized target. Production readiness is not established.

## Commands and side effects

Report exact commands/results. Run only relevant checks:
- Install: pnpm install --frozen-lockfile (writes node_modules).
- Typecheck: pnpm typecheck (project-reference build emits output).
- Lint: pnpm lint (read-only Prettier and architecture-boundary checks).
- Four suites: pnpm test:unit, pnpm test:integration, pnpm test:security, pnpm test:e2e.
- PostgreSQL: pnpm test:pg with TEST_DATABASE_URL set to a disposable test DB.
- Browser subsets: pnpm test:a11y and pnpm test:performance.
- Build: pnpm build (writes output); typecheck first for tests importing built workspace packages.
- pnpm db:migrate and pnpm db:seed mutate DB state; disposable local/test DB only. Never use the local runner against hosted Supabase.
- Release preflight (read-only): run one mode at a time: `node scripts/release-preflight.mjs --mode=<schema|operational|pre-00043>`. Each connects to the configured DB; use only an owner-authorized target.
- pnpm format writes files; scope formatting narrowly.

Inspect effects before installs, builds, migrations, seeds, deploys or target-DB checks.

## Code review rules

docs/engineering/CODE_REVIEW_SPEC.md owns detailed review method and finding format; this file owns authority, risk and merge rules.

- Use a topic branch; never push directly to main. Keep one coherent outcome per PR; split unrelated changes and explain unusually large diffs.
- Evidence must match exact head and base; either changing invalidates it. A push to the target branch also invalidates prior review: stale the previous check, request fresh Codex review and revalidate.
- Codex is primary. Require machine-readable state for the exact head: completed and has_unresolved_findings=false. A request or generic receipt is not completion.
- Fallback review is allowed only after Codex explicitly reports its usage limit for that head. It reads base policy and reviews the exact head/base; its trusted workflow must publish a matching clean result artifact. A bot comment alone is not gate evidence.
- Silence is not a clean review. Workflows retry Codex and fail closed.
- Never approve. Merge only under CODE_REVIEW_SPEC.md §Merge gates. CI success, old reviews and unverified bot comments are not review evidence.
- Keep actionable findings in PR threads; create issues only for durable follow-up work with distinct ownership/scope.
- The trusted workflow_run gate runs after CI from the trusted default-branch workflow, checks exact head/base, and accepts Claude/Gateway only via a trusted fallback artifact. The trusted workflow must publish a matching clean result artifact. It never executes PR workflow code. Branch protection must require it. See .github/workflows/agent-review-gate.yml.

## Definition of done

Trace acceptance and behavior; add/run regression and failure-path tests; pass relevant typecheck/lint/tests/CI on exact head or mark NOT RUN/BLOCKED; assess security/data/concurrency/performance; complete approvals and independent review; sync canonical docs/registers; leave no unrelated changes, secrets or unverified claims.

## Completion report

Report files, behavior, commands/results, security/migration impacts, documentation, limitations and status. Never report an older head's check as current.

## Browser verification

For changed web flows, obtain authorized browser evidence; Reticle is optional (.claude/commands/reticle.md). Do not silently change setup, dependencies or credentials.

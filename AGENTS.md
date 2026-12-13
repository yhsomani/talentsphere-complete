# TalentSphere agent policy

## Mission and authority

Agents implement the user's authorized work under docs/SSOT.md. They do not invent product policy, certify their own work, approve PRs, merge, deploy or perform production operations. Code establishes what is implemented; SSOT establishes intended behavior. docs/INDEX.md owns document reading order and status reconciliation.

## Risk and approval

Classify before editing:

- R0: documentation, comments or formatting with no behavior impact. Proceed within scope.
- R1: localized source/test change. Proceed with regression coverage.
- R2: cross-module interfaces, workspace/build/test configuration, CI/workflows, dependencies or lockfiles. Explain impact, minimize changes and validate consumers. Obtain owner approval when not clearly authorized.
- R3: authentication, authorization, RLS, payments, personal data, secrets handling, production configuration, every SQL migration (including additive), public contracts and security controls. Explicit owner approval before implementation and independent review. A broad repository-improvement request does not authorize a migration.
- R4: production deployment/data mutation/deletion, credential rotation or irreversible operations. Never execute without specific authorization and safeguards.

Ask if authorization is unclear. Preserve pre-existing/untracked work. Inspect write effects before commands. Never stage, overwrite, reset or delete another contributor's work. Never expose or commit secrets, personal data, generated output, caches or machine-local state.

## Repository map

- apps/web: React 19/Vite browser app; UI visibility is not authorization.
- apps/api: Fastify; one process per database; core read model is process-local.
- apps/worker: PostgreSQL jobs; inspect src/claim.ts and src/loop.ts.
- packages/contracts: shared Zod request/response contracts.
- packages/domain: business rules; auth.ts narrowly reads the password work factor from process.env.
- packages/ui: design tokens; do not assume shared UI components exist.
- supabase/migrations: immutable, checksummed SQL; every new migration is R3.
- tests: unit, integration, security, browser E2E and PostgreSQL suites.

## Before coding

Use docs/INDEX.md; read only relevant sections/rows:
1. Relevant SSOT sections and approved feature contract.
2. docs/ARCHITECTURE.md and relevant architecture decisions.
3. Applicable docs/quality/SECURITY.md, docs/quality/TESTING.md, docs/engineering/CODE_STYLE.md and docs/quality/OPERATIONS.md.
4. Relevant rows in docs/governance/GAP_REGISTER.md and docs/governance/IMPLEMENTATION_TRACKER.md.
5. Verify implementation status in code; dated reports are snapshots, not current truth.

Reproduce bugs and name the root cause before fixing. A regression test should fail on unfixed behavior when feasible. Do not create duplicate systems or new agents to compensate for missing context.

## Engineering requirements

- Validate untrusted input at API boundaries; enforce authentication, ownership and authorization server-side. Keep contracts in packages/contracts and invariants in packages/domain.
- Inspect all consumers before changing public schemas. Breaking changes need owner approval and a coordinated plan.
- Every SQL migration is R3 and needs explicit owner approval before authoring. Inspect schema/history, consumers, policies, indexes, locks, backfills, rollback and mixed-version behavior. Never edit an applied migration; add a numbered file. Review RLS and grants for new tables.
- Use typed errors, preserve request IDs, return safe client errors and never expose raw database/provider errors.
- Use structured logs and redaction helpers. Never log secrets, tokens or full personal-data payloads.
- Use bounded timeouts/retries, idempotent retried side effects, cancellation and safe shutdown. Process-local state is non-durable and does not coordinate replicas.
- Preserve tests/e2e/performance.spec.ts gross-regression guards. No service SLO is ratified; report measurements, not invented targets.
- Add dependencies only after checking existing code; assess maintenance, license, security, transitive dependencies and runtime/bundle impact. Dependency changes are R2 unless R3.
- Update owning docs, indexes, decisions and relevant tracker/gap rows when behavior changes. Plans/tests/docs do not prove implementation.
- One implementation owner per overlapping path/area. Claim scope in the existing tracker; other agents may review but must not edit the same area.
- Follow docs/quality/OPERATIONS.md for incidents/releases. Run release preflight only against an owner-authorized target. Production readiness is not established.

## Commands and side effects

Report exact commands/results. Run only relevant checks:
- Install: pnpm install --frozen-lockfile (writes node_modules).
- Typecheck: pnpm typecheck (project-reference build emits output).
- Lint: pnpm lint (read-only Prettier check).
- Four suites: pnpm test:unit, pnpm test:integration, pnpm test:security, pnpm test:e2e.
- PostgreSQL: pnpm test:pg with TEST_DATABASE_URL set to a disposable test DB.
- Browser subsets: pnpm test:a11y and pnpm test:performance.
- Build: pnpm build (writes output); typecheck first for tests importing built workspace packages.
- pnpm db:migrate and pnpm db:seed mutate DB state; disposable local/test DB only. Never use the local runner against hosted Supabase.
- Release preflight (read-only): run one command at a time: `node scripts/release-preflight.mjs --mode=schema`, `node scripts/release-preflight.mjs --mode=operational` or `node scripts/release-preflight.mjs --mode=pre-00043`. Each connects to the configured DB; use only an owner-authorized target.
- pnpm format writes files; scope formatting narrowly.

Inspect effects before installs, builds, migrations, seeds, deploys or target-DB checks.

## Code review rules

docs/engineering/CODE_REVIEW_SPEC.md owns detailed review method and finding format; this file owns authority, risk and merge rules.

- Use a topic branch; never push directly to main. Keep one coherent outcome per PR; split unrelated changes and explain unusually large diffs.
- Evidence must match exact head and base; either changing invalidates it. A push to the target branch also invalidates prior review: stale the previous check, request fresh Codex review and revalidate.
- Codex is primary. Require machine-readable state for the exact head: completed and has_unresolved_findings=false. A request or generic receipt is not completion.
- Claude fallback is allowed only after Codex explicitly reports its usage limit for that head. It reads policy from the immutable PR base, reviews that exact head/base pair and ends with Outcome: NO ISSUES FOUND to satisfy the clean gate.
- Silence is not a clean review. Workflows retry Codex and fail closed.
- Never approve or merge. CI success, old reviews and unverified bot comments are not review evidence.
- Keep actionable findings in PR threads; create issues only for durable follow-up work with distinct ownership/scope.
- The trusted gate loads from the base branch via pull_request_target, never checks out PR code, and publishes the exact-head Agent review gate check while validating base ref/SHA. Branch protection must require that check; a PR must not replace the trusted workflow. See .github/workflows/agent-review-gate.yml.

## Definition of done

Acceptance criteria and changed behavior are traced; regression/failure-path tests are added and run; relevant typecheck/lint/tests/CI pass on the exact final head or are marked NOT RUN/BLOCKED; security, data, concurrency and performance impacts are assessed; required owner approvals and independent review are complete; canonical docs/registers are synchronized; no unrelated changes, secrets or unverified claims remain.

## Completion report

Report files, behavior, commands/results, security/migration impacts, documentation, limitations and status. Never report an older head's check as current.

## Browser verification

For changed user-visible web flows, obtain browser evidence using an authorized browser tool. Reticle is optional; its procedure is in .claude/commands/reticle.md. Setup must not silently change dependencies, build configuration, workflows or credentials.

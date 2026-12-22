# TalentSphere — TESTING.md v6.0

## Evidence status (read first)

Every numeric run record below is a dated snapshot of the commit it names. The latest measured full local suite is the 2026-12-21 throwaway-copy run at main `dd1a8cb` (below), which the regenerated mind map records; the earlier 2026-12-21 run at `8a17cd2` and the `e2fac96` run (2026-12-09) are kept as history. Neither is a measurement of a later main. When this record was written, main was `dd1a8cb9c84b5f411b0fed4879617fe42a18b99d` (merge of PR #400, 2026-12-21); later merges have moved it. For that SHA, main CI [50730490377](https://github.com/yhsomani/talentsphere-complete/actions/runs/50730490377), documentation governance [50730490447](https://github.com/yhsomani/talentsphere-complete/actions/runs/50730490447) and agent governance [50730490392](https://github.com/yhsomani/talentsphere-complete/actions/runs/50730490392) completed successfully (read 2026-12-21). Earlier record kept for provenance: at `390108594` (PR #396, 2026-12-20) main CI [50666583295](https://github.com/yhsomani/talentsphere-complete/actions/runs/50666583295) was in progress when recorded and later failed in its end-to-end step (read 2026-12-21; cause not determined), and documentation governance [50666583326](https://github.com/yhsomani/talentsphere-complete/actions/runs/50666583326) and agent governance [50666583323](https://github.com/yhsomani/talentsphere-complete/actions/runs/50666583323) had passed. A passing governance workflow does not prove staging, live-provider delivery, restore capability, every user journey or production readiness.

PR #394 was merged with no submitted GitHub review records. The successful Agent review gate run above is a push-triggered workflow, not a submitted PR review; a review request or successful request-workflow run is not completed independent review evidence. The AI Gateway fallback still requires the repository variable `AI_GATEWAY_MODEL` (issue [#390](https://github.com/yhsomani/talentsphere-complete/issues/390)). The main branch API still reports `protected: false`; issue [#388](https://github.com/yhsomani/talentsphere-complete/issues/388) remains open. A passing workflow does not prove enforced merge protection, staging, live-provider delivery, restore capability, every user journey or production readiness.

Static file counts at `3bf6b67` (2026-12-14, files on disk only; this says nothing about how many tests ran or passed): Vitest 192 files (`tests/unit` 102, `tests/integration` 82, `tests/security` 8), PostgreSQL 35 files, Playwright 75 spec files. The `e2fac96` record below reports 190 Vitest files, 35 PostgreSQL files and 75 Playwright files, so the Vitest file count differs by two; the cause (files added since, or a counting difference) was not investigated. Recounted at `e71face6` (2026-12-22): Vitest 198 files (`tests/unit` 105, `tests/integration` 84, `tests/security` 9), PostgreSQL 36 files, Playwright 79 spec files.

## Latest measured run (2026-12-21, `main` at `dd1a8cb`, mind-map evidence)

In a throwaway copy of `git archive` of `dd1a8cb` (the PR #400 merge) under `/var/tmp`: `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm typecheck` and `pnpm lint` passed; `node --test scripts/tests/migration-integrity.test.mjs` 5/5. Vitest JSON report: 1,880 tests, 1,880 passed (the existing `it.fails` test counts as passed in the JSON report, as before). The PostgreSQL suite: 118/118 (local PostgreSQL 16, empty database). Playwright: 361 expected, 0 unexpected, 0 flaky, 0 skipped (8.2 minutes), with the same throwaway `executablePath` workaround as the run below. These reports were fed to `docs/mindmap/tools/enrich.py`, and the mind map and `EXECUTION_RESULTS.json` (removed 2026-12-21) were regenerated from them; the generator's validation report passes 16/16 (the "every e2e-derived journey matches an executed test" check had failed at 131/144 against the older `05ef130` results). One commit on one machine, not a CI result.

## Earlier measured run (2026-12-21, `main` at `8a17cd2` plus the request-log fix)

In the session checkout on branch `claude/nifty-heisenberg-13tj80` (one container, Node 22.23.5, pnpm 11.29.0): `pnpm install --frozen-lockfile`, `pnpm typecheck`, `pnpm lint` (Prettier and architecture rules, 221 source files) and `pnpm build` passed. Before the change, at `8a17cd2`: `pnpm test:unit` 1,106/1,106, `pnpm test:integration` 641 passed plus 1 expected failure in 83 files, and `pnpm test:security` 131/131. After the change, `pnpm test` (all Vitest) gave 1,879 passed plus 1 expected failure in 198 files. `pnpm test:pg` passed 118/118 in 36 files on a throwaway local PostgreSQL 16 database. `node --test scripts/tests/*.test.mjs` passed (migration integrity 5/5; the architecture-rule and three review-signal/artifact suites also passed). `scripts/docs_governance.py`, `scripts/documentation_integrity.py` and `scripts/validate-agent-governance.mjs` reported no errors. `pnpm audit --prod --audit-level=high` reported one moderate advisory and no high or critical ones.

Playwright passed 361/361 (Chromium, `--trace off`, 8.2 minutes). As in the `e2fac96` run, the preinstalled Chromium (build 1243) differs from the build the pinned Playwright 1.66.0 expects (1259), so the first `pnpm test:e2e` failed every browser test with "Executable doesn't exist". The passing run used a throwaway config outside the repository that sets `executablePath` to `/opt/pw-browsers/chromium` with `--no-sandbox`; the repository's `playwright.config.ts` was not changed. This is one commit measured on one machine, not a CI result, and it says nothing about staging, live providers or recovery.

## Earlier measured run (2026-12-09, `main` at `e2fac96`)

In a throwaway copy of `git archive HEAD` outside the repository (AGENTS.md forbids installs in it): `pnpm install --frozen-lockfile`, `pnpm build`, `pnpm typecheck` and `pnpm lint` passed. Vitest 1,817 passed and 1 expected failure (the existing `it.fails` test) in 190 files, 1,818 tests (the JSON report counts all 1,818 as passed); the PostgreSQL suite 116/116 in 35 files (local PostgreSQL 16, all 67 migrations applied to an empty database first); `node --test scripts/tests/migration-integrity.test.mjs` 5/5; Playwright 338/338 in 75 files (Chromium, `--trace off`, 8 minutes). The preinstalled Chromium is build 1243 while the pinned Playwright asks for 1255, so the throwaway copy's `playwright.config.ts` pointed `executablePath` at `/opt/pw-browsers/chromium` with `--no-sandbox`; the repository's config was not changed. A first Playwright run without that change failed all 188 browser tests with "Executable doesn't exist", which is an environment mismatch, not a product failure. The generated mind map and `EXECUTION_RESULTS.json` (removed 2026-12-21) describe this commit. This is a measurement of one commit on one machine, not a CI result.

## Measured run after the specialist council follow-up (2026-12-02)

On branch `claude/gracious-ritchie-0izkbx` (PR #170), in a throwaway copy (AGENTS.md forbids installs in the repository), on the final dependency set (zod 4.6.7, vitest 4.1.12, react-router-dom 7.18.7, vite 6.4.6, Fastify 5.12.8, pnpm 11.29.0): `pnpm install --frozen-lockfile`; `tsc -b --force` and `tsc -p tests` clean; `pnpm lint` clean; `pnpm build`; Vitest 1,790 passed and 1 expected failure in 184 files (vitest 4 reports the existing `it.fails` test separately); the PostgreSQL suite 105/105 (33 files, local PostgreSQL 16 with `TEST_DATABASE_URL`); `node --test scripts/tests/migration-integrity.test.mjs` 5/5; Playwright 287/287 (Chromium, one worker, about five minutes) plus the new `tests/e2e/route-smoke.spec.ts` 6/6 run on its own, so 293 end-to-end tests in total; `pnpm audit --prod` reports no known vulnerabilities. Screenshots of the main screens at 1280 and 390 pixels wide were looked at by hand.

New suites: `tests/integration/talent-pool-org-resolution.test.ts`, `tests/integration/erasure-file-failure.test.ts`, `tests/pg/erasure-completeness.test.ts` (with the ledger in `tests/helpers/erasure-inventory.ts`), `tests/unit/contract-partial-updates.test.ts`, `tests/integration/partial-updates-keep-fields.test.ts` and `tests/e2e/route-smoke.spec.ts`. The route smoke spec visits every route; it does not replace the accessibility spec, which still audits 9 routes (GAP-082). Reticle was not available in this session, so the running app was checked with Playwright and screenshots instead.

## Measured run (2026-12-01, branch of PR #156; superseded by the 2026-12-09 run above)

At commit `fb83870` on `claude/project-thread-uz0s91`, in a throwaway copy: `pnpm build`, `pnpm typecheck` and `pnpm lint` passed; Vitest 1,714/1,714; the PostgreSQL suite 88/88; `node --test scripts/tests/migration-integrity.test.mjs` 5/5; Playwright 279/279 (Chromium). The generated mind map and `EXECUTION_RESULTS.json` (removed 2026-12-21) describe this commit. Main's figures below stay the baseline until the PR merges.

## Measured run on main (2026-11-30)

At `main` commit `466ba74` (merge of PR #154), in a throwaway copy of the tracked files (dependencies installed there, never in the repository): `pnpm build`, `pnpm typecheck` (`tsc -b && tsc -p tests`) and `pnpm lint` passed; Vitest 1,675/1,675 tests; the PostgreSQL suite 85/85 against a local PostgreSQL 16; `node --test scripts/tests/migration-integrity.test.mjs` 5/5; Playwright 273/273 (Chromium). The same figures are the baseline in [`governance/IMPLEMENTATION_TRACKER.md`](../governance/IMPLEMENTATION_TRACKER.md#baseline-2026-11-30-main-466ba74); update both together. Per-file results are in `docs/mindmap/quality/EXECUTION_RESULTS.json` (removed 2026-12-21) and the [test coverage map](../mindmap/quality/TEST_COVERAGE_MAP.md). This is execution evidence for that commit, not deployment or live-provider acceptance; email and Stripe ran against their test doubles.

Static counts at the same commit (lines matching `it(` or `test(`; the run counts above are what executed): Vitest 163 files (unit 88, integration 69, security 6), PostgreSQL 28 files, Playwright 66 specs. Of the 66 Playwright specs, 33 drive only the API through `request` and never open a page, so "E2E" in this repository includes API-level tests (GAP-080).

**Prerequisite:** run `pnpm build` (or at least `pnpm typecheck`, which emits `dist` through `tsc -b`) before `pnpm test`. Three integration tests (`privacy-boundaries.test.ts`, `email-budget-race.test.ts`, `work-history-graph.test.ts`) import `packages/domain/dist`, and the integration tests load the API, which imports the built workspace packages (GAP-084). CI satisfies this because typecheck runs first.

Previous run (2026-11-25, `9b3032f`): Vitest 1,572/1,572 in 146 files, PostgreSQL 71/71 in 18 files, Playwright 265/265 in 61 files, node test 5/5.

## Historical measured baseline (2026-10-21)

At source `a771a87b`, the audit executed 1,172 passing Vitest assertions across
115 files and five passing migration-helper tests. Ten project TypeScript checks
passed with emission and incremental output disabled. Lint failed on seven files.
These tests reused existing built workspace dependencies; they do not establish a
fresh source build, PostgreSQL behavior, browser acceptance or deployment readiness.
See the [audit](../reports/FEATURE_STATUS_2026-10-21.md) and
[evidence ledger](../reports/AUDIT_EVIDENCE_2026-10-21.md#audit_evidence_2026-10-21json) for commands and scope.

The simulated-scoring and duplicate-worker findings in the 2026-10-21 audit
describe the historical source revision `a771a87b`; they must not be presented as
current behavior. The current challenge-submission implementation deliberately
fails closed: `evaluateChallengeSubmission` records an unverified submission
with status `submitted`, score 0, zero passed cases, zero XP and evidence
metadata `executed: false`. It does not execute submitted code or issue verified
assessment evidence. Isolated Judge0 execution and assessment-trust acceptance
remain open (issue [#49](https://github.com/yhsomani/talentsphere-complete/issues/49)).

The earlier worker duplicate-execution probe is also historical. The current
claim cycle bounds claim batches against the lease/handler-timeout budget and
records bounded retries and dead-letter transitions in
`apps/worker/src/claim.ts`. This source-level design does not replace staging
worker monitoring and recovery evidence (issue
[#47](https://github.com/yhsomani/talentsphere-complete/issues/47)). The
historical injection-scan observation from the 2026-10-21 audit was not
revalidated in this update and is not a current test result.

Agent checks must respect the repository build-file restriction: do not run emitting
builds, install dependencies or write tool caches. Database and browser verification
remain outstanding; documentation edits do not require Reticle.

## Documentation checks and read-only alternatives

For the 2026-10-23 documentation pass, current checks and limitations are recorded
in [the coverage inventory](../history/consolidated-2026-12/system-model/01-inventory-and-coverage.md).
The historical counts above and the [system-model test record](../history/consolidated-2026-12/system-model/03-conflicts-conditions-audit.md#system-model-05--audit-traceability-sample-and-limits)
were not rerun as application acceptance.

The root `typecheck` runs `tsc -b`, which emits protected files. A per-project
read-only substitute, when existing declarations are available, is:

```sh
node node_modules/typescript/bin/tsc -p apps/api/tsconfig.json --noEmit --incremental false --composite false --declaration false --declarationMap false
```

This does not replace the full reference build. For an authorized source check,
the existing Vitest can avoid config bundling and cache writes:

```sh
node node_modules/vitest/vitest.mjs run --configLoader native --no-cache
```

Inspect selected tests' own side effects before running them. This still imports
existing built workspace dependencies and cannot certify a fresh build. Default
Playwright startup uses compiled outputs; installing Chromium, rebuilding outputs
or starting Vite can write protected paths. The documentation pass therefore uses
static path/anchor/schema/migration checks and the pure migration-ledger helper
suite, without installing or building anything.

## 1. Testing Philosophy

Tests prove intended behavior, not accidental current behavior.

## 2. Layers

```text
Unit
→ Component
→ Integration
→ API/Contract
→ E2E
→ Security
→ Accessibility
→ Performance
→ Failure/Recovery
→ Regression
```

## 3. Coverage Ownership

### Unit
Domain rules, pure transformations, scoring, matching explanations, state transitions.

### Component
UI states, forms, validation, accessibility behavior.

### Integration
Database, RLS, queues, provider adapters, transactional workflows.

### API
AuthZ, schema validation, pagination, errors, idempotency, rate limits.

### E2E
Critical user journeys.

### Security
Authorization fuzzing, RLS deny tests, tenant isolation, SSRF, upload, webhook replay, secrets.

### Accessibility
Keyboard, focus, semantics, screen reader, zoom, contrast, reduced motion.

### Performance
Route startup, interaction latency, API p95/p99, DB queries, queue age.

## 4. Implemented Layers

Only layers with executable coverage are listed. A layer named in §2 but absent
below has **no** dedicated suite yet and must not be reported as covered.

| Layer | Command | Runner | Status |
| --- | --- | --- | --- |
| Unit | `pnpm test:unit` | Vitest | Executable |
| Integration | `pnpm test:integration` | Vitest + `app.inject`| Executable |
| API/Contract | `pnpm test` | Vitest + `app.inject`| Executable |
| Security | `pnpm test:security` | Vitest + `app.inject`| Executable |
| E2E | `pnpm test:e2e` | Playwright (Chromium)| Executable |
| Accessibility | `pnpm test:a11y` | Playwright (Chromium)| Executable (see limits below) |
| Performance | `pnpm test:performance` | Playwright (Chromium)| Baseline + regression guards only |
| Durability | `pnpm test:pg` | Vitest + real PostgreSQL | Executable when `TEST_DATABASE_URL` is set (`vitest.pg.config.ts`) |

Accessibility and performance run inside the full `pnpm test:e2e` gate, so
neither can be skipped by merging.

### Accessibility coverage

Real Chromium, no jsdom: semantics, landmarks, heading order, accessible names
(including `<label for>` association), image `alt`, positive `tabindex`, skip
link, keyboard reachability, visible focus, 320px reflow, 200% zoom, and
`prefers-reduced-motion`.

The axe-based suite (`tests/e2e/accessibility-axe.spec.ts`) runs automated WCAG 2.0/2.1/2.2 A/AA checks, including the available color-contrast rules, through `pnpm test:a11y`.

**Known limits — not covered:** screen-reader verification (no assistive technology in CI), complete manual keyboard/screen-reader conformance, and any route not included by the current accessibility specs. These limitations still require manual audit before a broad accessibility-conformance claim is made.

### Performance coverage

`tests/e2e/performance.spec.ts` measures route startup, client-side
interaction, and API latency, writing percentiles to
`test-results/performance/*.json` (uploaded as a CI artifact).

It asserts **gross-regression guards only** — a route that stops rendering, an
API that stops responding. It does not assert SLOs, because
`docs/quality/OPERATIONS.md` §3 defers SLOs until after baseline measurement.
Ratifying SLOs is what converts this layer into a real budget check.

**Known limits — not covered:** DB query counts and queue age are not measured
by this layer. The core career loop now persists to PostgreSQL (ADR-015, see
`docs/quality/OPERATIONS.md` §9); a measurement of those costs is still missing.

## 5. Critical E2E Suites

> **Status (re-checked 2026-12-22 at `e71face6`):** these are target suites, and most journeys are not driven to their terminal state. The exception is J-02, with the hire half of J-03: `tests/e2e/offer-to-hire.spec.ts` takes an application through the pipeline to an offer and then to a hire, or a declined offer, in the browser on both the candidate's and the hiring team's side, and `tests/e2e/journey-apply-to-hire.spec.ts` covers the failure cases of the same path ([evidence table](../experience/JOURNEY_REGISTRY.md#162-j-02-apply--track--hire-detailed)). `tests/e2e/core-loop.spec.ts` reaches a status change and withdrawal. 32 of the 79 Playwright specs drive only the API and never open a page. The 2026-11-30 count of 16 registry journeys without a spec was not repeated (GAP-080, roadmap R-60).

Candidate:
`signup → goal → skills → learning → assessment → evidence → job → apply`

Recruiter:
`org → job → search → review → message → interview → decision`

Institution:
`tenant → learner → learning → assessment → credential → verification`

**Release-qualifying journey evidence:** Each in-scope GA journey must have a browser-level test that exercises the user-facing path to its documented terminal outcome. Cover the highest-risk alternate and failure/recovery branches, assert meaningful server-side state changes, and verify role/ownership denials. Use PostgreSQL tests for durable persistence and concurrency guarantees; a memory-backed browser run or route-smoke test alone cannot prove durability or journey completion. Link each journey's acceptance criteria to the test IDs and exact CI run. If a path is not automated or was not run, report it as unverified and keep the release gate open.

Do not invent performance, availability, capacity or security thresholds. A measurable NFR needs an approved target and measurement method; until then, report observed values as measurements, not pass/fail targets.

## 6. Assessment Security Tests

Verify:
- session binding;
- timing;
- submission idempotency;
- answer protection;
- AI_PROHIBITED enforcement;
- AI escape-route closure;
- suspicious event capture;
- retry behavior;
- replay resistance.

## 7. AI Tests

- prompt injection;
- data boundary enforcement;
- provider fallback;
- free-user cost gate;
- provenance;
- malformed model output;
- policy denial;
- context minimization;
- hallucination/groundedness eval where applicable.

## 8. Data Integrity Tests

- unique constraints;
- FK constraints;
- state transition validity;
- audit records;
- evidence revocation impact;
- tenant isolation;
- migration verification.

## 9. Flaky Test Policy

A flaky test is a defect. Do not permanently quarantine critical tests without owner, reason and removal deadline.

## 10. CI Gates

No merge if required checks fail. High-risk domain changes require expanded test suites.

Enforced by `.github/workflows/ci.yml` on every push and pull request, in order (rewritten to match the workflow in the change that added actionlint to step 3 and added steps 9 and 10; it now also names the fallback-artifact tests of step 5, which an earlier version omitted. Re-check it on the next change to `ci.yml`):

1. `pnpm install --frozen-lockfile`, then `pnpm exec playwright install --with-deps chromium`
2. `pnpm lint` — Prettier, then `node scripts/check-architecture.mjs`, which fails on imports that cross the boundaries in [ARCHITECTURE §7](../ARCHITECTURE.md) and INVARIANT-003/005 (rules in `scripts/lib/architecture-rules.mjs`; its unit test, `node --test scripts/tests/architecture-rules.test.mjs`, runs as its own CI step right after the migration history guard)
3. Workflow linting, two steps. A Ruby `YAML.parse_file` step checks YAML syntax only; it is kept because `scripts/validate-agent-governance.mjs` requires it by name. Then actionlint (`go install github.com/rhysd/actionlint/cmd/actionlint@v1.7.12`, then `actionlint -ignore 'SC2129'`) parses every workflow, type-checks `${{ }}` expressions and step/output references, and runs shellcheck on every `run:` block. The version is pinned by hand and the Go module checksum database verifies the download; SC2129 (a style-only rule) is ignored so the review-control workflows need no edits
4. `pnpm typecheck` — `tsc -b`, then `tsc -p tests` (the suites themselves; Vitest and Playwright strip types without checking them)
5. Three `node --test` suites in `scripts/tests/` that bind the Claude and AI Gateway fallback artifacts and the Codex usage-limit signal to the exact head and base
6. `pnpm test` — unit, integration, API and security
7. `node --test scripts/tests/migration-integrity.test.mjs` — migration history guard
8. Hosted Supabase dependency scan of the migrations (inventory)
9. `node scripts/check-new-hosted-migrations.mjs` — a migration after 00051 may not reference platform Auth, and a new `SECURITY DEFINER` function needs a `hosted-guard` note. `hosted-supabase-audit.yml` also runs it, but only when migrations change, so it cannot be a required check; this step runs on every change
10. `bash scripts/check-deploy-compose.sh` — the Oracle, Coolify and Supabase compose files must resolve and publish no database or API host port; in the Oracle and Coolify files the API and worker must also connect as `talentsphere_app` (the Supabase file takes `DATABASE_URL` from the environment, so its role is not checked); the deploy shell scripts must parse. `oracle-staging.yml` runs the same script on `deploy/**` changes only
11. `node scripts/migrate.mjs` twice on a clean PostgreSQL service — the second run must report "Already up to date"
12. `node scripts/release-preflight.mjs --mode=schema` — schema and migration ledger after upgrade
13. `pnpm test:pg` — persistence tests on real PostgreSQL
14. `pnpm build` with sentinel secrets, then `node scripts/check-client-secrets.mjs` — no server-only value in the browser bundle
15. `pnpm test:e2e` — E2E, accessibility and performance (Chromium only)
16. Upload Playwright artifacts on failure, and the performance baseline on every run

A second job in the same workflow, `Dependency audit`, runs `pnpm audit --prod --audit-level=high` and fails on a high or critical advisory in a production dependency. It is separate from the numbered steps above, which all belong to the `Verify` job.

Concurrency: a newer push to the same pull request cancels the older run. A push to `main` runs in its own group per commit and is never cancelled by a later merge. A pull-request title or body edit that does not change the base runs in its own group, so its skipped run cannot cancel the CI run of the head it describes. That skipped run still completes, and `agent-review-gate.yml` still reports a skipped CI conclusion as a failure for that head, so editing a pull request description after opening it can still fail the gate until the gate is changed to ignore skipped CI runs (a review-control change that needs owner approval).

Not run by CI: the PowerShell scripts in `tests/*.ps1` (they exercise the root `clean-reinstall.ps1`, not the product), coverage measurement, container image scanning, and browsers other than Chromium (GAP-082, GAP-103). Production dependencies are audited by the separate job above.

`noUnusedLocals` and `noUnusedParameters` are enabled in every project
tsconfig, so the typecheck step (4) fails the build on dead imports, dead locals and unused
parameters. Deleting dead code is a compiler-enforced rule, not a review
convention. Intentionally-unused parameters take a leading underscore, and
parameters that are part of a published or cross-package signature are
prefixed rather than removed.

Playwright runs with `retries: 0` and `forbidOnly` in CI: a flaky test is a
defect (§9), not something to absorb with a retry. No trace is recorded today:
`playwright.config.ts` sets `trace: 'on-first-retry'`, and there is never a retry.
The only reporter is `list`, so a failed run uploads what Playwright leaves in
`test-results/` and no `playwright-report/`. The performance baseline uploads on
every run for later comparison.

## 11. Production Verification

Post-deploy smoke tests verify:
- authentication;
- authorization;
- critical API;
- database connectivity;
- queue health;
- storage;
- observability;
- critical user journey.

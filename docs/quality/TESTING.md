# TalentSphere testing

This file owns the test strategy, what each suite proves, which tests cover the first release, and what CI runs. Dated run records that stood here are in Git history.

## Latest full run

| Commit | Where | Result |
| --- | --- | --- |
| `f53c57dc` (`main`, 2026-12-23) | CI run [51217648716](https://github.com/yhsomani/talentsphere-complete/actions/runs/51217648716), all steps passed | Unit, integration and security: 1,973 passed and 1 expected failure in 202 files. PostgreSQL: 123 passed in 37 files, with all 68 migrations on an empty database. Browser: 406 passed in 8.5 minutes. Dependency audit passed |

It describes that commit only. It says nothing about staging, real email, a restore, or a person using a screen reader. The "expected failure" is one test marked `it.fails` that recorded a known limit (the order of a person's evidence list); the list was corrected on 2026-12-23 and the test now runs as a normal one.

**Files today (2026-12-24):** 110 unit, 104 integration, 11 security, 44 PostgreSQL and 93 browser spec files. 32 of the 93 browser specs open no page: they call the API only.

**What each suite runs on.** Unit, integration and security tests use in-memory storage. `tests/pg` uses real PostgreSQL. The browser suite runs the API with in-memory storage, parked features switched on, rate limits raised to 100,000 and simulated billing (`scripts/start-e2e-api.mjs`). So a green browser run does **not** prove that data survives a restart, that parked features are hidden, or that production limits work. No test drives a browser against PostgreSQL; [launch item 13](OPERATIONS.md#launch-list) is that check, by hand, on staging.

## Before you run them

Run `pnpm build`, or at least `pnpm typecheck`, before `pnpm test`: the integration tests load the API, which imports the built workspace packages, and three tests import `packages/domain/dist` on purpose. `pnpm test:pg` needs `TEST_DATABASE_URL` pointing at a disposable database.

Agent checks must respect the repository build-file restriction: do not run emitting builds, install dependencies or write tool caches. Whether that restriction still holds next to `AGENTS.md` is an open question ([C-27](../governance/GAP_REGISTER.md#4-open-conflicts)). Checks that write nothing, when the packages are already built:

```sh
node node_modules/typescript/bin/tsc -p apps/api/tsconfig.json --noEmit --incremental false --composite false --declaration false --declarationMap false
node node_modules/vitest/vitest.mjs run --configLoader native --no-cache
```

They do not replace a fresh build. Look at what a chosen test does before running it.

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
| Accessibility | `pnpm test:a11y` | Playwright (Chromium)| Two of the four specs; see below |
| Performance | `pnpm test:performance` | Playwright (Chromium)| Baseline + regression guards only |
| Durability | `pnpm test:pg` | Vitest + real PostgreSQL | Executable when `TEST_DATABASE_URL` is set (`vitest.pg.config.ts`) |

Accessibility and performance run inside the full `pnpm test:e2e` gate, so
neither can be skipped by merging.

### Accessibility coverage

Real Chromium, no jsdom. The target is WCAG 2.2 AA.

| Topic | Tested in `tests/e2e` | Not tested |
| --- | --- | --- |
| Automated axe rules, A and AA | `accessibility-axe.spec.ts`: 25 signed-in candidate routes, a course page and 10 signed-out addresses. `accessibility-public.spec.ts`: `/verify`, `/reference`. `journey-apply-to-hire.spec.ts`: the main J-02 states at 360 and 1280 px. `moderation-screens.spec.ts`: the report dialog, `/moderation`, `/reports` | `/hiring`, `/messages/:id`, `/admin` |
| Title, landmarks, one `h1`, heading order, names, labels, alternatives | `accessibility.spec.ts` on 25 routes, `accessibility-recruiter.spec.ts` on 7, `/admin` in the public spec | Loading states |
| Contrast | The same specs, and token pairs in `tests/unit/web-shell.test.ts` | |
| Reflow and text size | 320 px and 200% text in `accessibility.spec.ts`; 320 to 2560 px in `responsive.spec.ts` | |
| Keyboard, visible focus, focus after an action | `accessibility.spec.ts`, `journey-apply-to-hire.spec.ts` | |
| Target size | 24 px in `responsive.spec.ts` | Pages that spec does not list |
| Reduced motion | `/` | Other pages |
| Success and failure are announced | J-02 in `journey-apply-to-hire.spec.ts` | Other journeys |
| Text spacing (1.4.12), focus hidden under the fixed bars (2.4.11), redundant entry (3.3.7), consistent help (3.2.6), accessible authentication (3.3.8) | | All of it |

`pnpm test:a11y` runs only `accessibility.spec.ts` and `accessibility-axe.spec.ts`. The others run in the full `pnpm test:e2e`, which CI runs.

**Known limits:** nobody has used the product with a screen reader, so conformance is not claimed. The script below is launch item 17. Run it once with a screen reader and the keyboard, on one phone and one desktop browser, and record browser, reader, date and commit.

| Step in J-02 | Passes when |
| --- | --- |
| Sign in with a wrong password, then the right one | The error is announced, focus stays usable, and the new page is announced |
| Find a job with a filter | The change in the number of results is announced |
| Write and send an application | Saving the draft does not interrupt typing, and the result is announced |
| As the hiring team, open the applicants, shortlist, write a message, make an offer | Each stage and its count can be read, each move is announced, and dialogs take and return focus |
| As the candidate, read the notice and accept the offer | The dialog names the job and the effect, and the final state is announced |
| Repeat with text spacing raised to the WCAG 1.4.12 values | Nothing is cut off or overlaps |
| Tab through each page with the top bar and the phone tab bar on screen | The focused control is never fully hidden |

### Performance coverage

`tests/e2e/performance.spec.ts` measures route startup, client-side
interaction, and API latency, writing percentiles to
`test-results/performance/*.json` (uploaded as a CI artifact).

It measures 15 screens. The limits are 2,000 ms for a page, 500 ms for an API
answer and 1,500 ms for a navigation inside the app, at the 95th percentile.
They were set on 2026-12-24 from local results under load (GAP-082), and
the comment in the spec has the numbers.

It asserts **gross-regression guards only** — a route that stops rendering, an
API that stops responding. It does not assert SLOs, because
`docs/quality/OPERATIONS.md` §3 defers SLOs until after baseline measurement.
Ratifying SLOs is what converts this layer into a real budget check.

**Known limits — not covered:** DB query counts and queue age are not measured
by this layer. The core career loop now persists to PostgreSQL (ADR-015, see
`docs/quality/OPERATIONS.md` §9); a measurement of those costs is still missing.

## 5. Critical E2E Suites

**J-02, apply to hire, is the release journey.** Its proof, step by step, is in [JOURNEY_REGISTRY §16.2](../experience/JOURNEY_REGISTRY.md#162-j-02-apply--track--hire-detailed). In short:

| Proof | File |
| --- | --- |
| Browser, both sides, to a hire or a declined offer | `tests/e2e/offer-to-hire.spec.ts` |
| Browser, the failure cases of the same path | `tests/e2e/journey-apply-to-hire.spec.ts` |
| API on real PostgreSQL, with a restart after every step | `tests/pg/journey.test.ts` |
| A hire and a withdrawal at the same moment | `tests/pg/concurrency.test.ts` |
| Who may see and move an application | `tests/integration/journey-authorization.test.ts` |

No other journey is driven to its end in a browser (GAP-080).

### When a journey is accepted

Each feature on the path can be followed from the release scope to the feature, the journey, the rule, the screen or route, the access check, the state change, the stored data, the notice, the failure cases and the test, on an exact commit. The tests cover:

1. identity, role and company membership;
2. ownership checks for every read and write;
3. validation, loading, empty, error and offline states;
4. repeated requests, changes at the same moment, and safe retry;
5. state after an API and worker restart, and separate users;
6. a job paused or closed during the application;
7. the order in which drafts are saved, recovery, and the race with sending;
8. which moves are allowed, and what each side can see;
9. messages and notices, with the part that depends on email stated honestly;
10. keyboard, small screens and a screen reader;
11. the end state, shown and stored.

A route that opens, or a run on in-memory storage, proves neither durability nor a finished journey. If part of a path was not run, say so and keep the release item open. Do not invent thresholds for speed, availability, capacity or security: a target needs approval and a way to measure it.

### Tests for each feature of the first release

Mapped from file names, test titles and feature tags on 2026-12-22, not from every test body. A listed file exists; it does not mean that every acceptance criterion is covered. Four sweeps cover the routes and are not repeated: `route-authz-sweep` (a caller without a session is refused unless the route is public), `csrf-route-sweep`, and `route-access-rules` (every route that is not parked, tried as each kind of person, with the Access column as the expected result), and `ownership-sweep` (real records of one person, tried by strangers and then by the owner; a new route that takes an id must be added to it or excused there).

Names are files in `tests/unit`, `tests/integration`, `tests/security`, `tests/pg` and `tests/e2e`. "(API)" marks a browser spec that opens no page.

| Feature | Unit | Integration | Security (beyond the sweeps) | PostgreSQL | E2E |
| --- | --- | --- | --- | --- | --- |
| F-01 Sign-up and sign-in | password-hashing, password-reset-domain, login-throttle-domain, login-address-key, web-session-cookie, session-ended-reason | auth-profile, minimum-age, session-cookie, password-reset, offer-and-auth-audit | api-security, core-authz, session-sign-out | core-persistence, password-reset, account-security-audit | core-loop, account-security, password-reset, login-failures, signup-failures, hostile-user, session-resilience, restricted-account; auth-profile (API) |
| F-02 Landing page | web-shell, ui-copy | **none** (no API) | **none** | **none** (stores nothing) | web-ui, route-smoke, accessibility-axe, responsive, content-security-policy, privacy-contact |
| F-03 Dashboard | web-shell | **none dedicated** | **none** | **none** | web-ui, core-loop, fix-profile |
| F-04 Job marketplace | jobs-applications-domain | jobs-applications, job-experience-level | core-authz | core-persistence, journey | job-filters, core-loop, journey-apply-to-hire; jobs-applications (API) |
| F-05 Post a job | jobs-applications-domain, access-predicates, plan-limits-domain | jobs-applications, org-roles, plan-enforcement | core-authz | core-persistence, journey | core-loop, frontend-fixes, job-filters |
| F-06 Hiring pipeline | jobs-applications-domain | jobs-applications, journey-authorization, org-roles, offer-and-auth-audit | core-authz | journey, concurrency | pipeline-feedback, offer-to-hire, journey-apply-to-hire |
| F-10 Messaging | messaging-domain | messaging, messaging-rules, security-fixes, journey-authorization | private-data-rls (checks SQL text) | messaging, private-data-rls | messaging, conversation-switch, fix-candidate |
| F-12 Profile | profile-visibility | auth-profile, privacy-boundaries, connection-privacy, partial-updates-keep-fields | **sweeps only** | core-persistence | fix-profile, settings-page |
| F-13 Résumé and files | resumes-domain, files-domain, contract-partial-updates | resumes, files, route-trust-flags, erasure-file-failure | api-security, deploy-uploads | resumes, files | portfolio-resumes, resume-edit |
| F-14 Notifications | notifications-domain | notifications, core-notifications, job-closed-notice | private-data-rls (checks SQL text) | notifications, private-data-rls | notifications |
| F-15 Settings, export, deletion | settings-domain, settings-contract, web-settings-controls | settings, data-export-coverage, erasure-resume, erasure-ephemeral, privacy-sweep, security-fixes | core-authz (password change, restricted account) | erasure-completeness, erasure-concurrency, privacy-sweep | settings-page, account-deletion |
| F-17 Admin | admin-domain, feature-flag-store | admin, maintenance-mode | route-authz-sweep (role checks), api-security | admin-audit, feature-flags | moderation-screens (two admins lift a ban on `/admin`); gamification-billing-admin-search (API). **No browser test suspends an account or changes a role on that page.** |
| F-21 Error handling and resilience | web-api-json, web-idempotency, web-durability | api-server, malformed-input-sweep, maintenance-mode | api-security (no stack traces) | writer-lease, lost-connection, malformed-path-ids | mutation-feedback, session-resilience, offline-shell, not-found, login-failures, signup-failures, reference-failures |
| F-24 Moderation | moderation-domain, web-moderation | moderation, moderation-concurrency, moderation-messages-appeals, security-fixes | route-authz-sweep | moderation | moderation-screens; moderation (API) |
| F-25 Job detail | skill-signals-domain | job-match | core-authz (unpublished jobs hidden) | core-persistence | job-match, fix-candidate, journey-apply-to-hire |
| F-36 Application drafts | application-drafts-domain | application-drafts, application-draft-race | **sweeps only** | application-drafts | application-draft-autosave, fix-candidate, journey-apply-to-hire; application-drafts (API) |
| F-56 Organization and members | org-roles-domain | org-roles, route-coverage-gaps, privacy-boundaries | core-authz (who may add members) | org-roles, core-persistence | core-loop (company set-up only). **Adding a member has no screen and no browser test.** |
| F-60 Privacy controls | profile-visibility, access-predicates | privacy-boundaries, connection-privacy, evidence-visibility | **sweeps only** | **none dedicated** | settings-page |
| F-84 Skills | evidence-skills-domain, skill-relationship-duplicate, skill-signals-domain | evidence-skills, skill-profile | **sweeps only** | skill-signals, skill-freshness | skills-graph, job-match; evidence-skills (API) |
| F-94 Work history and references | work-history-graph-domain | work-history-graph, work-history-removal, email-budget-race, email-delivery-gate, security-fixes | core-authz (wrong codes are counted) | work-history-removal, core-persistence, concurrency | core-loop, reference-failures, work-history-removal, record-chart; work-history-graph (API) |
| F-96 Evidence | evidence-skills-domain | evidence-skills, evidence-visibility | **sweeps only** | core-persistence | credentials; evidence-skills (API) |

**Criteria with no test of their own** (found on 2026-12-22 by reading the code and the test bodies). The behaviour is in the code; a test should assert it: AC-F01-7, AC-F02-4, AC-F03-2, AC-F03-5, AC-F04-6, AC-F04-7, AC-F12-3, AC-F15-7 (on the page), AC-F25-1, AC-F56-2, AC-F60-4, and `/messages` and `/messages/:id` in AC-F21-2. The criteria are in [FEATURE_REGISTRY](../registries/FEATURE_REGISTRY.md#first-release-acceptance-criteria-21-features).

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

Enforced by `.github/workflows/ci.yml` on every pull request, on every push to `main` and by hand, in order (checked against the workflow on 2026-12-23):

1. `pnpm install --frozen-lockfile`, then `pnpm exec playwright install --with-deps chromium`
2. `pnpm lint` — Prettier, then `node scripts/check-architecture.mjs`, which fails on imports that cross the boundaries in [ARCHITECTURE §7](../ARCHITECTURE.md) and INVARIANT-003/005 (rules in `scripts/lib/architecture-rules.mjs`; its unit test, `node --test scripts/tests/architecture-rules.test.mjs`, runs as its own CI step right after the migration history guard)
3. Workflow linting, two steps. A Ruby `YAML.parse_file` step checks YAML syntax only; it is kept because `scripts/validate-agent-governance.mjs` requires it by name. Then actionlint (`go install github.com/rhysd/actionlint/cmd/actionlint@v1.7.12`, then `actionlint -ignore 'SC2129'`) parses every workflow, type-checks `${{ }}` expressions and step/output references, and runs shellcheck on every `run:` block. The version is pinned by hand and the Go module checksum database verifies the download; SC2129 (a style-only rule) is ignored so the review-control workflows need no edits
4. `pnpm typecheck` — `tsc -b`, then `tsc -p tests` (the suites themselves; Vitest and Playwright strip types without checking them)
5. Four `node --test` suites in `scripts/tests/`: they bind the Claude and AI Gateway fallback artifacts and the Codex usage-limit signal to the exact head and base, and check that an incomplete Claude review cannot count as clean
6. `pnpm test:coverage` — unit, integration, API and security, with line and branch coverage of `apps/api`, `apps/worker` and `packages`. The result is in the run summary and the `coverage-report` artifact. It is a report, not a gate: no target is ratified, and the PostgreSQL and browser suites are not counted, so the storage adapters read low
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

`oracle-staging.yml` also runs `bash scripts/check-deploy-images.sh`, on amd64 and arm64, when deploy files, dependencies, scripts or migrations change, and every Monday. It builds the three images, refuses development packages in the API and worker images, applies the migrations and the schema preflight with the API image on an empty PostgreSQL, starts the API and the worker, and fails on a high or critical vulnerability with a fix in our images (Trivy; not the libraries inside the Caddy program). It needs Docker; `SKIP_SCAN=1` leaves the scan out.

Concurrency: a newer push to the same pull request cancels the older run. A push to `main` runs in its own group per commit and is never cancelled by a later merge. A pull-request title or body edit that does not change the base runs in its own group, so its skipped run cannot cancel the CI run of the head it describes. That skipped run still completes; `agent-review-gate.yml` ignores it since 2026-12-24, so the check of the real run stands (GAP-280).

Not run by CI: the PowerShell scripts in `tests/*.ps1` (they exercise the root `clean-reinstall.ps1`, not the product) and browsers other than Chromium. Production dependencies are audited by the separate job above.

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

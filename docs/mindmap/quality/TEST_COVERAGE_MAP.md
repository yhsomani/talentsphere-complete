# Test Coverage Map (Branch 18)

> **A test file referencing a route or function is not evidence that the feature works.** Matching is textual: a test is linked to an endpoint when its source contains the endpoint path (with `:param` as a wildcard) near a matching HTTP-method marker; it is linked to a rule when it names the function. The suites were **executed on 2026-12-02** at commit `6078e2e` in a throwaway copy of the tracked files (so no protected file in the repository was written); results are in [EXECUTION_RESULTS.json](EXECUTION_RESULTS.json). A passing linked test raises a node to `HIGH` confidence, but the link itself stays path-level.

## 0. Execution results

| Suite     | Files | Tests | Passed | Failed | Skipped | Command                                                                                                                                                                 |
| --------- | ----- | ----- | ------ | ------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| vitest    | 179   | 1775  | 1775   | 0      | 0       | vitest run (root config: unit, integration, security) after pnpm build, in a throwaway copy of the tracked files                                                        |
| vitest-pg | 32    | 101   | 101    | 0      | 0       | vitest run --config vitest.pg.config.ts against a local PostgreSQL 16 cluster (TEST_DATABASE_URL), throwaway copy; plus tests/pg/privacy-sweep.test.ts from this branch |
| node-test | 1     | 5     | 5      | 0      | 0       | node --test scripts/tests/migration-integrity.test.mjs (as in ci.yml), throwaway copy                                                                                   |
| e2e       | 71    | 287   | 287    | 0      | 0       | playwright test --trace off (Chromium; API + Vite preview webServers from playwright.config.ts), throwaway copy                                                         |

| Other check                             | Result | Detail                        |
| --------------------------------------- | ------ | ----------------------------- |
| pnpm install --frozen-lockfile          | PASS   | clean worktree of origin/main |
| pnpm build (all packages and apps)      | PASS   | clean worktree                |
| pnpm typecheck (tsc -b && tsc -p tests) | PASS   | clean worktree                |
| pnpm lint (prettier --check)            | PASS   | pinned Prettier 3.9.9         |

Failing test files: none. Test files in the repository with no result: tests/unit/contract-partial-updates.test.ts, tests/unit/design-token-colors.test.ts, tests/unit/xp-awarder.test.ts, tests/integration/connection-block-list.test.ts, tests/integration/erasure-file-failure.test.ts, tests/integration/maintenance-mode.test.ts, tests/integration/networking-rate-limits.test.ts, tests/integration/partial-updates-keep-fields.test.ts, tests/integration/salary-erasure-race.test.ts, tests/integration/talent-pool-org-resolution.test.ts, tests/security/worker-shutdown.test.ts, tests/pg/erasure-completeness.test.ts, tests/pg/interviews.test.ts, tests/pg/salaries.test.ts, tests/e2e/accessibility-axe.spec.ts, tests/e2e/accessibility-public.spec.ts, tests/e2e/accessibility-recruiter.spec.ts, tests/e2e/route-smoke.spec.ts. Static `it/test` counts differ from executed counts where a test is generated in a loop or a file is excluded by the runner's config.

<details><summary>Per-file results</summary>

| Test file                                                | Runner     | Passed | Failed | Skipped | Static case count |
| -------------------------------------------------------- | ---------- | ------ | ------ | ------- | ----------------- |
| tests/unit/activity-contributions-domain.test.ts         | vitest     | 8      | 0      | 0       | 8                 |
| tests/unit/activity-visibility-domain.test.ts            | vitest     | 4      | 0      | 0       | 4                 |
| tests/unit/admin-domain.test.ts                          | vitest     | 18     | 0      | 0       | 18                |
| tests/unit/ai-gateway-domain.test.ts                     | vitest     | 13     | 0      | 0       | 14                |
| tests/unit/alumni-networks-domain.test.ts                | vitest     | 21     | 0      | 0       | 21                |
| tests/unit/analytics-domain.test.ts                      | vitest     | 19     | 0      | 0       | 19                |
| tests/unit/api-entry-order.test.ts                       | vitest     | 3      | 0      | 0       | 3                 |
| tests/unit/api-lifecycle.test.ts                         | vitest     | 6      | 0      | 0       | 6                 |
| tests/unit/application-drafts-domain.test.ts             | vitest     | 8      | 0      | 0       | 8                 |
| tests/unit/application-feedback-domain.test.ts           | vitest     | 8      | 0      | 0       | 8                 |
| tests/unit/background-jobs.test.ts                       | vitest     | 20     | 0      | 0       | 20                |
| tests/unit/behavioral-talent-discovery-domain.test.ts    | vitest     | 19     | 0      | 0       | 19                |
| tests/unit/billing-domain.test.ts                        | vitest     | 19     | 0      | 0       | 19                |
| tests/unit/billing-grants-migration.test.ts              | vitest     | 6      | 0      | 0       | 2                 |
| tests/unit/career-trajectory-domain.test.ts              | vitest     | 20     | 0      | 0       | 20                |
| tests/unit/certificate-revocations-rls-migration.test.ts | vitest     | 3      | 0      | 0       | 3                 |
| tests/unit/certificate-verification-domain.test.ts       | vitest     | 8      | 0      | 0       | 8                 |
| tests/unit/challenges-assessment-domain.test.ts          | vitest     | 8      | 0      | 0       | 8                 |
| tests/unit/contracts-url.test.ts                         | vitest     | 16     | 0      | 0       | 5                 |
| tests/unit/database-migrations.test.ts                   | vitest     | 44     | 0      | 0       | 44                |
| tests/unit/email/architecture.test.ts                    | vitest     | 2      | 0      | 0       | 2                 |
| tests/unit/email/brevo.test.ts                           | vitest     | 9      | 0      | 0       | 1                 |
| tests/unit/email/service.test.ts                         | vitest     | 14     | 0      | 0       | 14                |
| tests/unit/employer-reputation-domain.test.ts            | vitest     | 13     | 0      | 0       | 13                |
| tests/unit/evidence-skills-domain.test.ts                | vitest     | 20     | 0      | 0       | 20                |
| tests/unit/feature-flag-store.test.ts                    | vitest     | 2      | 0      | 0       | 2                 |
| tests/unit/foundation.test.ts                            | vitest     | 15     | 0      | 0       | 15                |
| tests/unit/gamification-domain.test.ts                   | vitest     | 15     | 0      | 0       | 15                |
| tests/unit/instructor-reputation-domain.test.ts          | vitest     | 13     | 0      | 0       | 13                |
| tests/unit/job-templates-domain.test.ts                  | vitest     | 6      | 0      | 0       | 6                 |
| tests/unit/jobs-applications-domain.test.ts              | vitest     | 17     | 0      | 0       | 17                |
| tests/unit/learning-impact-domain.test.ts                | vitest     | 9      | 0      | 0       | 9                 |
| tests/unit/lms-domain.test.ts                            | vitest     | 6      | 0      | 0       | 6                 |
| tests/unit/login-throttle-domain.test.ts                 | vitest     | 2      | 0      | 0       | 2                 |
| tests/unit/messaging-domain.test.ts                      | vitest     | 4      | 0      | 0       | 4                 |
| tests/unit/migration-references.test.ts                  | vitest     | 2      | 0      | 0       | 2                 |
| tests/unit/moderation-domain.test.ts                     | vitest     | 23     | 0      | 0       | 24                |
| tests/unit/networking-domain.test.ts                     | vitest     | 13     | 0      | 0       | 13                |
| tests/unit/notifications-domain.test.ts                  | vitest     | 13     | 0      | 0       | 13                |
| tests/unit/password-hashing.test.ts                      | vitest     | 6      | 0      | 0       | 6                 |
| tests/unit/peer-credibility-domain.test.ts               | vitest     | 13     | 0      | 0       | 14                |
| tests/unit/persistence-honesty.test.ts                   | vitest     | 12     | 0      | 0       | 12                |
| tests/unit/plan-limits-domain.test.ts                    | vitest     | 12     | 0      | 0       | 9                 |
| tests/unit/portfolio-domain.test.ts                      | vitest     | 10     | 0      | 0       | 10                |
| tests/unit/pricing-consistency.test.ts                   | vitest     | 5      | 0      | 0       | 5                 |
| tests/unit/private-data-rls-hardening.test.ts            | vitest     | 6      | 0      | 0       | 6                 |
| tests/unit/production-config.test.ts                     | vitest     | 29     | 0      | 0       | 26                |
| tests/unit/profile-visibility.test.ts                    | vitest     | 34     | 0      | 0       | 3                 |
| tests/unit/rate-limit-config.test.ts                     | vitest     | 4      | 0      | 0       | 4                 |
| tests/unit/referral-requests-domain.test.ts              | vitest     | 13     | 0      | 0       | 13                |
| tests/unit/reputation-engine-domain.test.ts              | vitest     | 8      | 0      | 0       | 8                 |
| tests/unit/resumes-domain.test.ts                        | vitest     | 6      | 0      | 0       | 6                 |
| tests/unit/salary-intelligence-domain.test.ts            | vitest     | 9      | 0      | 0       | 10                |
| tests/unit/saved-searches-domain.test.ts                 | vitest     | 13     | 0      | 0       | 13                |
| tests/unit/search-domain.test.ts                         | vitest     | 26     | 0      | 0       | 26                |
| tests/unit/session-ended-reason.test.ts                  | vitest     | 3      | 0      | 0       | 3                 |
| tests/unit/settings-contract.test.ts                     | vitest     | 17     | 0      | 0       | 1                 |
| tests/unit/settings-domain.test.ts                       | vitest     | 20     | 0      | 0       | 20                |
| tests/unit/skill-decay-domain.test.ts                    | vitest     | 5      | 0      | 0       | 5                 |
| tests/unit/skill-forecasting-domain.test.ts              | vitest     | 12     | 0      | 0       | 12                |
| tests/unit/stripe-billing-domain.test.ts                 | vitest     | 23     | 0      | 0       | 15                |
| tests/unit/stripe-event-processing.test.ts               | vitest     | 4      | 0      | 0       | 4                 |
| tests/unit/stripe-gateway.test.ts                        | vitest     | 4      | 0      | 0       | 4                 |
| tests/unit/subscription-lifecycle-edge.test.ts           | vitest     | 19     | 0      | 0       | 19                |
| tests/unit/talent-pool-intelligence-domain.test.ts       | vitest     | 18     | 0      | 0       | 18                |
| tests/unit/talent-segmentation-domain.test.ts            | vitest     | 31     | 0      | 0       | 32                |
| tests/unit/technical-interview-domain.test.ts            | vitest     | 13     | 0      | 0       | 13                |
| tests/unit/warm-introductions-domain.test.ts             | vitest     | 16     | 0      | 0       | 16                |
| tests/unit/web-api-json.test.ts                          | vitest     | 12     | 0      | 0       | 12                |
| tests/unit/web-career.test.ts                            | vitest     | 6      | 0      | 0       | 6                 |
| tests/unit/web-course.test.ts                            | vitest     | 7      | 0      | 0       | 7                 |
| tests/unit/web-domain-mirrors.test.ts                    | vitest     | 2      | 0      | 0       | 2                 |
| tests/unit/web-format.test.ts                            | vitest     | 6      | 0      | 0       | 6                 |
| tests/unit/web-idempotency.test.ts                       | vitest     | 2      | 0      | 0       | 2                 |
| tests/unit/web-landing-art.test.ts                       | vitest     | 1      | 0      | 0       | 1                 |
| tests/unit/web-settings-controls.test.ts                 | vitest     | 4      | 0      | 0       | 4                 |
| tests/unit/web-shell.test.ts                             | vitest     | 5      | 0      | 0       | 5                 |
| tests/unit/work-history-graph-domain.test.ts             | vitest     | 39     | 0      | 0       | 39                |
| tests/unit/worker-claim.test.ts                          | vitest     | 21     | 0      | 0       | 21                |
| tests/unit/worker-loop.test.ts                           | vitest     | 3      | 0      | 0       | 3                 |
| tests/unit/worker-queue.test.ts                          | vitest     | 4      | 0      | 0       | 4                 |
| tests/integration/activity-contributions.test.ts         | vitest     | 12     | 0      | 0       | 12                |
| tests/integration/admin.test.ts                          | vitest     | 9      | 0      | 0       | 9                 |
| tests/integration/ai-gateway.test.ts                     | vitest     | 6      | 0      | 0       | 6                 |
| tests/integration/alumni-networks.test.ts                | vitest     | 11     | 0      | 0       | 11                |
| tests/integration/analytics.test.ts                      | vitest     | 11     | 0      | 0       | 11                |
| tests/integration/api-server.test.ts                     | vitest     | 13     | 0      | 0       | 13                |
| tests/integration/application-drafts.test.ts             | vitest     | 10     | 0      | 0       | 10                |
| tests/integration/application-feedback.test.ts           | vitest     | 7      | 0      | 0       | 7                 |
| tests/integration/auth-profile.test.ts                   | vitest     | 9      | 0      | 0       | 9                 |
| tests/integration/behavioral-talent-discovery.test.ts    | vitest     | 14     | 0      | 0       | 14                |
| tests/integration/billing.test.ts                        | vitest     | 11     | 0      | 0       | 11                |
| tests/integration/career-trajectory.test.ts              | vitest     | 13     | 0      | 0       | 13                |
| tests/integration/certificate-verification.test.ts       | vitest     | 6      | 0      | 0       | 7                 |
| tests/integration/challenges-assessment.test.ts          | vitest     | 4      | 0      | 0       | 4                 |
| tests/integration/connection-privacy.test.ts             | vitest     | 2      | 0      | 0       | 2                 |
| tests/integration/core-notifications.test.ts             | vitest     | 8      | 0      | 0       | 8                 |
| tests/integration/email-budget-race.test.ts              | vitest     | 4      | 0      | 0       | 4                 |
| tests/integration/email-delivery-gate.test.ts            | vitest     | 2      | 0      | 0       | 0                 |
| tests/integration/employer-reputation.test.ts            | vitest     | 6      | 0      | 0       | 6                 |
| tests/integration/erasure-ephemeral.test.ts              | vitest     | 8      | 0      | 0       | 8                 |
| tests/integration/erasure-resume.test.ts                 | vitest     | 6      | 0      | 0       | 6                 |
| tests/integration/evidence-skills.test.ts                | vitest     | 10     | 0      | 0       | 10                |
| tests/integration/evidence-visibility.test.ts            | vitest     | 8      | 0      | 0       | 8                 |
| tests/integration/gamification.test.ts                   | vitest     | 9      | 0      | 0       | 7                 |
| tests/integration/instructor-reputation.test.ts          | vitest     | 7      | 0      | 0       | 7                 |
| tests/integration/job-observability.test.ts              | vitest     | 3      | 0      | 0       | 3                 |
| tests/integration/job-templates.test.ts                  | vitest     | 10     | 0      | 0       | 10                |
| tests/integration/jobs-applications.test.ts              | vitest     | 10     | 0      | 0       | 10                |
| tests/integration/learning-impact.test.ts                | vitest     | 12     | 0      | 0       | 12                |
| tests/integration/lms-courses.test.ts                    | vitest     | 7      | 0      | 0       | 7                 |
| tests/integration/messaging-rules.test.ts                | vitest     | 6      | 0      | 0       | 6                 |
| tests/integration/messaging.test.ts                      | vitest     | 4      | 0      | 0       | 4                 |
| tests/integration/moderation.test.ts                     | vitest     | 22     | 0      | 0       | 26                |
| tests/integration/networking.test.ts                     | vitest     | 9      | 0      | 0       | 9                 |
| tests/integration/notifications.test.ts                  | vitest     | 5      | 0      | 0       | 5                 |
| tests/integration/peer-credibility.test.ts               | vitest     | 7      | 0      | 0       | 8                 |
| tests/integration/plan-enforcement.test.ts               | vitest     | 4      | 0      | 0       | 4                 |
| tests/integration/portfolio.test.ts                      | vitest     | 8      | 0      | 0       | 8                 |
| tests/integration/referral-requests.test.ts              | vitest     | 6      | 0      | 0       | 6                 |
| tests/integration/reputation-engine.test.ts              | vitest     | 7      | 0      | 0       | 7                 |
| tests/integration/reputation-visibility.test.ts          | vitest     | 4      | 0      | 0       | 4                 |
| tests/integration/resumes.test.ts                        | vitest     | 6      | 0      | 0       | 7                 |
| tests/integration/review-r2-regressions.test.ts          | vitest     | 4      | 0      | 0       | 4                 |
| tests/integration/route-coverage-gaps.test.ts            | vitest     | 8      | 0      | 0       | 8                 |
| tests/integration/route-trust-flags.test.ts              | vitest     | 3      | 0      | 0       | 3                 |
| tests/integration/salary-intelligence.test.ts            | vitest     | 10     | 0      | 0       | 10                |
| tests/integration/saved-searches.test.ts                 | vitest     | 13     | 0      | 0       | 13                |
| tests/integration/search.test.ts                         | vitest     | 11     | 0      | 0       | 12                |
| tests/integration/settings.test.ts                       | vitest     | 10     | 0      | 0       | 10                |
| tests/integration/skill-decay.test.ts                    | vitest     | 6      | 0      | 0       | 6                 |
| tests/integration/skill-forecasting.test.ts              | vitest     | 10     | 0      | 0       | 10                |
| tests/integration/storage-boot.test.ts                   | vitest     | 2      | 0      | 0       | 2                 |
| tests/integration/stripe-billing.test.ts                 | vitest     | 27     | 0      | 0       | 27                |
| tests/integration/talent-pool-intelligence.test.ts       | vitest     | 11     | 0      | 0       | 12                |
| tests/integration/talent-segmentation.test.ts            | vitest     | 14     | 0      | 0       | 16                |
| tests/integration/technical-interview.test.ts            | vitest     | 7      | 0      | 0       | 7                 |
| tests/integration/warm-introductions.test.ts             | vitest     | 8      | 0      | 0       | 8                 |
| tests/integration/work-history-graph.test.ts             | vitest     | 39     | 0      | 0       | 39                |
| tests/integration/work-history-removal.test.ts           | vitest     | 5      | 0      | 0       | 5                 |
| tests/security/api-security.test.ts                      | vitest     | 46     | 0      | 0       | 43                |
| tests/security/core-authz.test.ts                        | vitest     | 31     | 0      | 0       | 31                |
| tests/security/injection-defenses.test.ts                | vitest     | 23     | 0      | 0       | 23                |
| tests/security/private-data-rls.test.ts                  | vitest     | 5      | 0      | 0       | 5                 |
| tests/security/route-authz-sweep.test.ts                 | vitest     | 8      | 0      | 0       | 8                 |
| tests/security/session-sign-out.test.ts                  | vitest     | 7      | 0      | 0       | 7                 |
| tests/pg/admin-audit.test.ts                             | vitest-pg  | 5      | 0      | 0       | 6                 |
| tests/pg/analytics-consent.test.ts                       | vitest-pg  | 2      | 0      | 0       | 2                 |
| tests/pg/billing.test.ts                                 | vitest-pg  | 8      | 0      | 0       | 8                 |
| tests/pg/concurrency.test.ts                             | vitest-pg  | 8      | 0      | 0       | 8                 |
| tests/pg/core-persistence.test.ts                        | vitest-pg  | 11     | 0      | 0       | 11                |
| tests/pg/erasure-concurrency.test.ts                     | vitest-pg  | 5      | 0      | 0       | 5                 |
| tests/pg/feature-flags.test.ts                           | vitest-pg  | 3      | 0      | 0       | 3                 |
| tests/pg/job-claim-fencing.test.ts                       | vitest-pg  | 4      | 0      | 0       | 5                 |
| tests/pg/messaging.test.ts                               | vitest-pg  | 5      | 0      | 0       | 5                 |
| tests/pg/notifications.test.ts                           | vitest-pg  | 4      | 0      | 0       | 4                 |
| tests/pg/private-data-rls.test.ts                        | vitest-pg  | 5      | 0      | 0       | 5                 |
| tests/pg/saved-jobs.test.ts                              | vitest-pg  | 1      | 0      | 0       | 1                 |
| tests/pg/saved-searches.test.ts                          | vitest-pg  | 2      | 0      | 0       | 2                 |
| tests/pg/work-history-removal.test.ts                    | vitest-pg  | 3      | 0      | 0       | 3                 |
| tests/pg/writer-lease.test.ts                            | vitest-pg  | 3      | 0      | 0       | 3                 |
| tests/e2e/accessibility.spec.ts                          | playwright | 17     | 0      | 0       | 26                |
| tests/e2e/account-deletion.spec.ts                       | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/account-security.spec.ts                       | playwright | 3      | 0      | 0       | 3                 |
| tests/e2e/activity-contributions.spec.ts                 | playwright | 4      | 0      | 0       | 5                 |
| tests/e2e/alumni-networks.spec.ts                        | playwright | 4      | 0      | 0       | 5                 |
| tests/e2e/analytics.spec.ts                              | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/application-drafts.spec.ts                     | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/application-feedback.spec.ts                   | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/assessment-lms.spec.ts                         | playwright | 2      | 0      | 0       | 3                 |
| tests/e2e/auth-profile.spec.ts                           | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/behavioral-talent-discovery.spec.ts            | playwright | 6      | 0      | 0       | 7                 |
| tests/e2e/career-readiness.spec.ts                       | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/career-trajectory.spec.ts                      | playwright | 6      | 0      | 0       | 7                 |
| tests/e2e/certificate-verification.spec.ts               | playwright | 4      | 0      | 0       | 5                 |
| tests/e2e/challenges.spec.ts                             | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/checkout-idempotency.spec.ts                   | playwright | 1      | 0      | 0       | 1                 |
| tests/e2e/core-loop.spec.ts                              | playwright | 7      | 0      | 0       | 7                 |
| tests/e2e/credentials.spec.ts                            | playwright | 5      | 0      | 0       | 6                 |
| tests/e2e/employer-reputation.spec.ts                    | playwright | 4      | 0      | 0       | 5                 |
| tests/e2e/evidence-skills.spec.ts                        | playwright | 2      | 0      | 0       | 3                 |
| tests/e2e/frontend-fixes.spec.ts                         | playwright | 6      | 0      | 0       | 6                 |
| tests/e2e/gamification-billing-admin-search.spec.ts      | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/hostile-user.spec.ts                           | playwright | 7      | 0      | 0       | 10                |
| tests/e2e/instructor-reputation.spec.ts                  | playwright | 4      | 0      | 0       | 5                 |
| tests/e2e/job-templates.spec.ts                          | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/jobs-applications.spec.ts                      | playwright | 2      | 0      | 0       | 3                 |
| tests/e2e/learning-impact.spec.ts                        | playwright | 6      | 0      | 0       | 7                 |
| tests/e2e/learning-page.spec.ts                          | playwright | 1      | 0      | 0       | 2                 |
| tests/e2e/lesson-player.spec.ts                          | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/messaging-notifications-ai.spec.ts             | playwright | 2      | 0      | 0       | 3                 |
| tests/e2e/messaging.spec.ts                              | playwright | 1      | 0      | 0       | 1                 |
| tests/e2e/moderation.spec.ts                             | playwright | 5      | 0      | 0       | 6                 |
| tests/e2e/mutation-feedback.spec.ts                      | playwright | 14     | 0      | 0       | 19                |
| tests/e2e/navigation.spec.ts                             | playwright | 12     | 0      | 0       | 17                |
| tests/e2e/network-page.spec.ts                           | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/notifications.spec.ts                          | playwright | 3      | 0      | 0       | 3                 |
| tests/e2e/peer-credibility.spec.ts                       | playwright | 4      | 0      | 0       | 5                 |
| tests/e2e/performance.spec.ts                            | playwright | 4      | 0      | 0       | 8                 |
| tests/e2e/portfolio-resumes.spec.ts                      | playwright | 4      | 0      | 0       | 5                 |
| tests/e2e/privacy-contact.spec.ts                        | playwright | 1      | 0      | 0       | 1                 |
| tests/e2e/referral-requests.spec.ts                      | playwright | 5      | 0      | 0       | 6                 |
| tests/e2e/reputation-engine.spec.ts                      | playwright | 4      | 0      | 0       | 5                 |
| tests/e2e/responsive.spec.ts                             | playwright | 5      | 0      | 0       | 7                 |
| tests/e2e/restricted-account.spec.ts                     | playwright | 1      | 0      | 0       | 2                 |
| tests/e2e/resumes-networking-portfolio.spec.ts           | playwright | 2      | 0      | 0       | 3                 |
| tests/e2e/salary-intelligence.spec.ts                    | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/saved-searches-alerts.spec.ts                  | playwright | 3      | 0      | 0       | 4                 |
| tests/e2e/session-resilience.spec.ts                     | playwright | 1      | 0      | 0       | 1                 |
| tests/e2e/settings-page.spec.ts                          | playwright | 5      | 0      | 0       | 6                 |
| tests/e2e/skill-decay.spec.ts                            | playwright | 4      | 0      | 0       | 5                 |
| tests/e2e/skill-forecasting.spec.ts                      | playwright | 6      | 0      | 0       | 7                 |
| tests/e2e/skills-graph.spec.ts                           | playwright | 1      | 0      | 0       | 2                 |
| tests/e2e/talent-pool-intelligence.spec.ts               | playwright | 6      | 0      | 0       | 7                 |
| tests/e2e/talent-segmentation.spec.ts                    | playwright | 6      | 0      | 0       | 7                 |
| tests/e2e/technical-interview.spec.ts                    | playwright | 6      | 0      | 0       | 7                 |
| tests/e2e/ui-sweep.spec.ts                               | playwright | 13     | 0      | 0       | 8                 |
| tests/e2e/unified-search.spec.ts                         | playwright | 4      | 0      | 0       | 5                 |
| tests/e2e/warm-introductions.spec.ts                     | playwright | 5      | 0      | 0       | 6                 |
| tests/e2e/web-ui.spec.ts                                 | playwright | 8      | 0      | 0       | 9                 |
| tests/e2e/work-history-graph.spec.ts                     | playwright | 6      | 0      | 0       | 7                 |
| tests/e2e/work-history-removal.spec.ts                   | playwright | 1      | 0      | 0       | 1                 |
| scripts/tests/migration-integrity.test.mjs               | node-test  | 5      | 0      | 0       | 5                 |
| tests/pg/application-drafts.test.ts                      | vitest-pg  | 1      | 0      | 0       | 1                 |
| tests/pg/connections.test.ts                             | vitest-pg  | 2      | 0      | 0       | 2                 |
| tests/pg/job-alerts.test.ts                              | vitest-pg  | 2      | 0      | 0       | 2                 |
| tests/unit/career-goals-domain.test.ts                   | vitest     | 4      | 0      | 0       | 4                 |
| tests/unit/files-domain.test.ts                          | vitest     | 8      | 0      | 0       | 8                 |
| tests/unit/imports-domain.test.ts                        | vitest     | 11     | 0      | 0       | 11                |
| tests/unit/org-roles-domain.test.ts                      | vitest     | 2      | 0      | 0       | 2                 |
| tests/unit/password-reset-domain.test.ts                 | vitest     | 4      | 0      | 0       | 4                 |
| tests/unit/skill-signals-domain.test.ts                  | vitest     | 5      | 0      | 0       | 5                 |
| tests/unit/web-session-cookie.test.ts                    | vitest     | 3      | 0      | 0       | 3                 |
| tests/integration/career-goals.test.ts                   | vitest     | 5      | 0      | 0       | 5                 |
| tests/integration/files.test.ts                          | vitest     | 7      | 0      | 0       | 7                 |
| tests/integration/imports.test.ts                        | vitest     | 9      | 0      | 0       | 9                 |
| tests/integration/job-experience-level.test.ts           | vitest     | 2      | 0      | 0       | 2                 |
| tests/integration/job-match.test.ts                      | vitest     | 4      | 0      | 0       | 4                 |
| tests/integration/org-roles.test.ts                      | vitest     | 6      | 0      | 0       | 6                 |
| tests/integration/parked-features.test.ts                | vitest     | 4      | 0      | 0       | 4                 |
| tests/integration/password-reset.test.ts                 | vitest     | 6      | 0      | 0       | 6                 |
| tests/integration/session-cookie.test.ts                 | vitest     | 12     | 0      | 0       | 10                |
| tests/integration/skill-profile.test.ts                  | vitest     | 3      | 0      | 0       | 3                 |
| tests/pg/career-goals.test.ts                            | vitest-pg  | 2      | 0      | 0       | 2                 |
| tests/pg/challenges.test.ts                              | vitest-pg  | 1      | 0      | 0       | 1                 |
| tests/pg/files.test.ts                                   | vitest-pg  | 2      | 0      | 0       | 2                 |
| tests/pg/imports.test.ts                                 | vitest-pg  | 3      | 0      | 0       | 3                 |
| tests/pg/lms.test.ts                                     | vitest-pg  | 1      | 0      | 0       | 1                 |
| tests/pg/moderation.test.ts                              | vitest-pg  | 1      | 0      | 0       | 1                 |
| tests/pg/org-roles.test.ts                               | vitest-pg  | 1      | 0      | 0       | 1                 |
| tests/pg/password-reset.test.ts                          | vitest-pg  | 1      | 0      | 0       | 1                 |
| tests/pg/portfolio.test.ts                               | vitest-pg  | 3      | 0      | 0       | 3                 |
| tests/pg/skill-signals.test.ts                           | vitest-pg  | 2      | 0      | 0       | 2                 |
| tests/e2e/career-goal.spec.ts                            | playwright | 3      | 0      | 0       | 3                 |
| tests/e2e/job-filters.spec.ts                            | playwright | 1      | 0      | 0       | 1                 |
| tests/e2e/job-match.spec.ts                              | playwright | 2      | 0      | 0       | 3                 |
| tests/e2e/password-reset.spec.ts                         | playwright | 2      | 0      | 0       | 2                 |
| tests/e2e/profile-import.spec.ts                         | playwright | 1      | 0      | 0       | 1                 |
| tests/unit/access-predicates.test.ts                     | vitest     | 5      | 0      | 0       | 5                 |
| tests/unit/hosted-migration-guard.test.ts                | vitest     | 5      | 0      | 0       | 5                 |
| tests/unit/log-redaction.test.ts                         | vitest     | 1      | 0      | 0       | 1                 |
| tests/unit/log-safety.test.ts                            | vitest     | 3      | 0      | 0       | 3                 |
| tests/unit/login-address-key.test.ts                     | vitest     | 2      | 0      | 0       | 2                 |
| tests/unit/registry-id-tags.test.ts                      | vitest     | 1      | 0      | 0       | 1                 |
| tests/unit/route-rules-in-domain.test.ts                 | vitest     | 3      | 0      | 0       | 3                 |
| tests/unit/web-durability.test.ts                        | vitest     | 2      | 0      | 0       | 2                 |
| tests/e2e/application-draft-autosave.spec.ts             | playwright | 2      | 0      | 0       | 2                 |
| tests/e2e/offline-shell.spec.ts                          | playwright | 1      | 0      | 0       | 1                 |
| tests/e2e/offer-to-hire.spec.ts                          | playwright | 2      | 0      | 0       | 2                 |
| tests/integration/offer-and-auth-audit.test.ts           | vitest     | 8      | 0      | 0       | 8                 |
| tests/pg/account-security-audit.test.ts                  | vitest-pg  | 3      | 0      | 0       | 3                 |
| tests/pg/resumes.test.ts                                 | vitest-pg  | 3      | 0      | 0       | 3                 |
| tests/pg/skill-freshness.test.ts                         | vitest-pg  | 2      | 0      | 0       | 2                 |
| tests/security/deploy-uploads.test.ts                    | vitest     | 7      | 0      | 0       | 4                 |
| tests/e2e/durability-sweep.spec.ts                       | playwright | 1      | 0      | 0       | 2                 |
| tests/unit/skill-relationship-duplicate.test.ts          | vitest     | 3      | 0      | 0       | 3                 |
| tests/unit/record-write-guard.test.ts                    | vitest     | 5      | 0      | 0       | 5                 |
| tests/integration/data-export-coverage.test.ts           | vitest     | 3      | 0      | 0       | 3                 |
| tests/integration/privacy-boundaries.test.ts             | vitest     | 8      | 0      | 0       | 8                 |
| tests/integration/privacy-sweep.test.ts                  | vitest     | 3      | 0      | 0       | 3                 |
| tests/integration/skill-freshness-write-guard.test.ts    | vitest     | 5      | 0      | 0       | 5                 |
| tests/pg/privacy-sweep.test.ts                           | vitest-pg  | 2      | 0      | 0       | 2                 |
| tests/e2e/content-security-policy.spec.ts                | playwright | 3      | 0      | 0       | 3                 |
| tests/unit/contract-partial-updates.test.ts              | not run    |        |        |         | 5                 |
| tests/unit/design-token-colors.test.ts                   | not run    |        |        |         | 3                 |
| tests/unit/xp-awarder.test.ts                            | not run    |        |        |         | 5                 |
| tests/integration/connection-block-list.test.ts          | not run    |        |        |         | 1                 |
| tests/integration/erasure-file-failure.test.ts           | not run    |        |        |         | 1                 |
| tests/integration/maintenance-mode.test.ts               | not run    |        |        |         | 1                 |
| tests/integration/networking-rate-limits.test.ts         | not run    |        |        |         | 2                 |
| tests/integration/partial-updates-keep-fields.test.ts    | not run    |        |        |         | 2                 |
| tests/integration/salary-erasure-race.test.ts            | not run    |        |        |         | 2                 |
| tests/integration/talent-pool-org-resolution.test.ts     | not run    |        |        |         | 3                 |
| tests/security/worker-shutdown.test.ts                   | not run    |        |        |         | 1                 |
| tests/pg/erasure-completeness.test.ts                    | not run    |        |        |         | 3                 |
| tests/pg/interviews.test.ts                              | not run    |        |        |         | 4                 |
| tests/pg/salaries.test.ts                                | not run    |        |        |         | 6                 |
| tests/e2e/accessibility-axe.spec.ts                      | not run    |        |        |         | 7                 |
| tests/e2e/accessibility-public.spec.ts                   | not run    |        |        |         | 1                 |
| tests/e2e/accessibility-recruiter.spec.ts                | not run    |        |        |         | 1                 |
| tests/e2e/route-smoke.spec.ts                            | not run    |        |        |         | 4                 |

</details>

## 1. Test inventory

| Category          | Files | Test cases (it/test) |
| ----------------- | ----- | -------------------- |
| scripts/tests     | 1     | 5                    |
| tests/e2e         | 75    | 370                  |
| tests/integration | 81    | 626                  |
| tests/pg          | 35    | 116                  |
| tests/security    | 8     | 122                  |
| tests/unit        | 101   | 973                  |

Total: 301 files, 2212 cases. Skipped/fixme markers: 1 (tests/e2e/hostile-user.spec.ts×1).

CI (`.github/workflows/ci.yml`): steps — Set up pnpm; Set up Node; Install dependencies; Install Playwright Chromium; Lint (Prettier); Typecheck; Unit, integration and security tests; Verify migration history guard; Detect unsafe hosted Supabase migration dependencies; Migrations on a clean database; Verify schema and migration ledger after upgrade; Persistence tests (real PostgreSQL); Build and scan browser bundle for server-only values; End-to-end, accessibility and performance.

## 2. Endpoint coverage (path-level)

- Endpoints referenced by at least one test file: **298/300**.
- **Endpoints with no test reference found (2)**: `POST /api/v1/billing/portal [disabled-mode]`, `POST /api/v1/billing/portal`.

| API module    | Endpoints | With a test reference | Web-called | Test-file links |
| ------------- | --------- | --------------------- | ---------- | --------------- |
| activity      | 5         | 5                     | 0          | 10              |
| admin         | 8         | 8                     | 5          | 37              |
| ai            | 6         | 6                     | 1          | 15              |
| alumni        | 11        | 11                    | 0          | 30              |
| analytics     | 3         | 3                     | 0          | 11              |
| applications  | 7         | 7                     | 2          | 40              |
| auth          | 8         | 8                     | 8          | 235             |
| billing       | 12        | 10                    | 4          | 33              |
| candidates    | 8         | 8                     | 6          | 57              |
| career        | 6         | 6                     | 1          | 18              |
| certificates  | 4         | 4                     | 1          | 17              |
| challenges    | 5         | 5                     | 3          | 18              |
| connections   | 6         | 6                     | 3          | 45              |
| courses       | 7         | 7                     | 4          | 38              |
| evidence      | 8         | 8                     | 2          | 63              |
| feature-flags | 1         | 1                     | 0          | 5               |
| feedback      | 1         | 1                     | 0          | 2               |
| files         | 5         | 5                     | 4          | 10              |
| gamification  | 4         | 4                     | 0          | 9               |
| goals         | 3         | 3                     | 3          | 7               |
| health        | 2         | 2                     | 0          | 12              |
| imports       | 7         | 7                     | 7          | 14              |
| internal      | 1         | 1                     | 0          | 24              |
| interviews    | 13        | 13                    | 0          | 36              |
| job-templates | 6         | 6                     | 0          | 11              |
| jobs          | 23        | 23                    | 9          | 230             |
| learning      | 4         | 4                     | 0          | 10              |
| lessons       | 1         | 1                     | 1          | 9               |
| moderation    | 10        | 10                    | 0          | 46              |
| modules       | 1         | 1                     | 0          | 1               |
| networking    | 8         | 8                     | 0          | 16              |
| notifications | 5         | 5                     | 3          | 33              |
| organizations | 7         | 7                     | 3          | 81              |
| portfolio     | 6         | 6                     | 2          | 25              |
| profile       | 3         | 3                     | 1          | 40              |
| ready         | 1         | 1                     | 0          | 2               |
| recruiter     | 13        | 13                    | 0          | 33              |
| references    | 1         | 1                     | 1          | 9               |
| referrals     | 6         | 6                     | 0          | 16              |
| reputation    | 15        | 15                    | 0          | 35              |
| resumes       | 7         | 7                     | 2          | 42              |
| salaries      | 5         | 5                     | 0          | 19              |
| search        | 5         | 5                     | 1          | 14              |
| settings      | 8         | 8                     | 4          | 71              |
| skills        | 17        | 17                    | 4          | 70              |
| threads       | 5         | 5                     | 4          | 23              |
| verify        | 1         | 1                     | 1          | 9               |
| xp            | 1         | 1                     | 0          | 1               |

## 3. Business-rule coverage (symbol-level)

Domain functions with **no test file naming them** (16/335): this is a name search; a function exercised only through an endpoint test is listed here too.

`candidateAcceptsOffer`, `loginAttemptsPerAddressMax`, `leaseExpiredError`, `activeJobPostingLimit`, `revokeEvidenceOfCertificate`, `importItemProblem`, `reviewImportItems`, `importProvenance`, `importedWorkHistoryFields`, `importedEvidenceFields`, `canCreateOrganization`, `assertPortfolioLinks`, `updateProfileEntity`, `isVerifiedHiringViewer`, `assertCorporateEmailEligible`, `referenceLinkExpired`

## 4. Screens without an e2e `goto`

/messages/:id, /\*

## 5. Journeys per spec

| Spec                       | Journeys |
| -------------------------- | -------- |
| accessibility              | 7        |
| account-deletion           | 3        |
| account-security           | 3        |
| application-draft-autosave | 2        |
| career-goal                | 3        |
| career-readiness           | 3        |
| challenges                 | 2        |
| checkout-idempotency       | 1        |
| content-security-policy    | 1        |
| core-loop                  | 7        |
| credentials                | 5        |
| durability-sweep           | 1        |
| frontend-fixes             | 6        |
| hostile-user               | 5        |
| job-filters                | 1        |
| job-match                  | 3        |
| learning-page              | 1        |
| lesson-player              | 2        |
| messaging                  | 1        |
| mutation-feedback          | 15       |
| navigation                 | 11       |
| network-page               | 3        |
| notifications              | 3        |
| offer-to-hire              | 2        |
| offline-shell              | 1        |
| password-reset             | 2        |
| performance                | 2        |
| portfolio-resumes          | 4        |
| privacy-contact            | 1        |
| profile-import             | 1        |
| responsive                 | 2        |
| restricted-account         | 1        |
| session-resilience         | 1        |
| settings-page              | 5        |
| skills-graph               | 1        |
| ui-sweep                   | 1        |
| web-ui                     | 8        |
| work-history-removal       | 1        |

## 6. What is not measured

No line/branch coverage percentages or mutation scores are measured. Accessibility (`accessibility.spec.ts`) and performance (`performance.spec.ts`) specs are part of the e2e run above; their pass means the asserted budgets held in one headless Chromium run, not a WCAG conformance or load-test result. Live Stripe, Brevo, hosted Supabase and deployment paths are not exercised by any suite. Features with weak evidence are in [implementation gaps](IMPLEMENTATION_GAPS.md).

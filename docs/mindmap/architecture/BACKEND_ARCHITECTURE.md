# Backend and Infrastructure Architecture

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

Evidence-based description of what the code does. For the *intended* architecture see `docs/blueprint/04_ARCHITECTURE.md`; for dated audits see `docs/reports/`.

## 1. Shape

- Fastify 5 modular monolith: `buildApp` in `apps/api/src/server.ts` (7,714 lines) wires hooks and storage, keeps the remaining routes and registers one route module per feature (`apps/api/src/*-routes.ts`, 34 files, ADR-022); domain rules are pure functions in `packages/domain/src` (54 modules, 336 exported functions/classes); request/response schemas in `packages/contracts/src/index.ts` (148 schemas).
- Controllers/handlers/services are not separate layers: a handler parses with a contract schema, calls domain functions, then persists. There is no `controller/service/repository` directory structure.
- **Persistence boundary** `apps/api/src/storage/index.ts`: mode `pg` (default) or `memory`; no automatic fallback. Core loop entities persist through `persist(...)` → `core-store.ts`; other stores: account metadata, erasure requests, saved searches, saved jobs, admin audit, feature flags, billing, background jobs.
- **Durable vs ephemeral**: 183 of 300 endpoints are in `DURABLE_ROUTES` and 12 in `STATELESS_ROUTES` (they keep no state); the other 105 keep state in process memory and are labelled `ephemeral` in a response header (ADR-015).
- Auth: self-issued HMAC session tokens (`packages/domain/src/auth.ts`); Supabase Auth is not used.

## 2. Domain modules (business-rule host)

| ID | Module | Exported functions/classes | Called directly by an endpoint | No non-test reference |
| --- | --- | --- | --- | --- |
| MOD-004 | domain/activity-contributions | 4 | 3 | 0 |
| MOD-005 | domain/admin | 10 | 10 | 0 |
| MOD-006 | domain/ai-gateway | 7 | 7 | 0 |
| MOD-007 | domain/alumni-networks | 10 | 8 | 1 |
| MOD-008 | domain/analytics | 6 | 4 | 0 |
| MOD-009 | domain/application-drafts | 3 | 3 | 0 |
| MOD-010 | domain/application-feedback | 5 | 5 | 0 |
| MOD-011 | domain/applications | 5 | 4 | 0 |
| MOD-012 | domain/assessment | 4 | 3 | 1 |
| MOD-013 | domain/auth | 15 | 14 | 0 |
| MOD-014 | domain/background-jobs | 7 | 0 | 0 |
| MOD-015 | domain/behavioral-talent-discovery | 7 | 2 | 0 |
| MOD-016 | domain/billing | 8 | 5 | 2 |
| MOD-252 | domain/career-goals | 3 | 2 | 0 |
| MOD-017 | domain/career-trajectory | 7 | 6 | 0 |
| MOD-018 | domain/challenges | 2 | 2 | 0 |
| MOD-019 | domain/core | 3 | 2 | 1 |
| MOD-020 | domain/employer-reputation | 6 | 3 | 0 |
| MOD-021 | domain/evidence | 10 | 10 | 0 |
| MOD-253 | domain/files | 4 | 1 | 0 |
| MOD-022 | domain/gamification | 5 | 4 | 0 |
| MOD-254 | domain/imports | 19 | 10 | 0 |
| MOD-023 | domain/input-security | 6 | 0 | 3 |
| MOD-024 | domain/instructor-reputation | 8 | 2 | 0 |
| MOD-025 | domain/job-templates | 4 | 4 | 0 |
| MOD-026 | domain/jobs | 3 | 2 | 0 |
| MOD-027 | domain/learning-impact | 4 | 4 | 0 |
| MOD-028 | domain/lms | 10 | 9 | 0 |
| MOD-274 | domain/log-redaction | 0 | 0 | 0 |
| MOD-029 | domain/messaging | 4 | 4 | 0 |
| MOD-030 | domain/moderation | 7 | 7 | 0 |
| MOD-031 | domain/networking | 6 | 6 | 0 |
| MOD-032 | domain/notifications | 7 | 7 | 0 |
| MOD-255 | domain/org-roles | 2 | 2 | 0 |
| MOD-033 | domain/peer-credibility | 7 | 3 | 0 |
| MOD-034 | domain/portfolio | 4 | 4 | 0 |
| MOD-035 | domain/profile | 5 | 5 | 0 |
| MOD-036 | domain/referral-requests | 3 | 3 | 0 |
| MOD-037 | domain/reputation-engine | 5 | 5 | 0 |
| MOD-038 | domain/resumes | 5 | 4 | 0 |
| MOD-039 | domain/salary-intelligence | 8 | 4 | 1 |
| MOD-040 | domain/saved-searches | 6 | 4 | 1 |
| MOD-041 | domain/search | 7 | 6 | 0 |
| MOD-042 | domain/settings | 9 | 7 | 0 |
| MOD-043 | domain/skill-decay | 4 | 3 | 0 |
| MOD-044 | domain/skill-forecasting | 3 | 3 | 0 |
| MOD-256 | domain/skill-signals | 4 | 1 | 0 |
| MOD-045 | domain/skills | 3 | 2 | 0 |
| MOD-046 | domain/stripe-billing | 6 | 2 | 0 |
| MOD-047 | domain/talent-pool-intelligence | 10 | 4 | 0 |
| MOD-048 | domain/talent-segmentation | 7 | 3 | 0 |
| MOD-049 | domain/technical-interview | 11 | 11 | 0 |
| MOD-050 | domain/warm-introductions | 3 | 3 | 0 |
| MOD-051 | domain/work-history-graph | 15 | 10 | 0 |

## 3. Data-access files (SQL found in source)

| ID | File | Tables touched |
| --- | --- | --- |
| SVC-046 | apps/api/src/storage/account-store.ts | data_export_requests, user_settings |
| SVC-047 | apps/api/src/storage/admin-audit-store.ts | admin_audit_logs |
| SVC-114 | apps/api/src/storage/application-draft-store.ts | application_draft_versions, application_drafts |
| SVC-048 | apps/api/src/storage/billing-store.ts | billing_events, entitlements, invoices, stripe_customers, subscriptions |
| SVC-119 | apps/api/src/storage/career-goal-store.ts | career_goals |
| SVC-120 | apps/api/src/storage/challenge-store.ts | assessment_sessions, challenge_skills, challenge_submissions, challenges |
| SVC-116 | apps/api/src/storage/connection-store.ts | connections |
| SVC-049 | apps/api/src/storage/core-store.ts | application_evidence, employment_references, evidence, evidence_skills, import_batches, job_applications, job_skills, jobs, message_threads, messages, notification_preferences, notifications, org_memb |
| SVC-050 | apps/api/src/storage/erasure-store.ts | data_erasure_requests, users |
| SVC-051 | apps/api/src/storage/feature-flag-store.ts | feature_flags |
| SVC-121 | apps/api/src/storage/file-store.ts | files |
| SVC-052 | apps/api/src/storage/index.ts | worker_health |
| SVC-138 | apps/api/src/storage/interview-store.ts | interview_ai_feedbacks, interview_assessments, interview_questions, interview_scorecards |
| SVC-117 | apps/api/src/storage/job-alert-store.ts | job_alerts, saved_searches |
| SVC-122 | apps/api/src/storage/lms-store.ts | certificate_revocations, course_certificates, course_enrollments, course_modules, course_skills, courses, lesson_progress, lessons |
| SVC-123 | apps/api/src/storage/moderation-store.ts | moderation_appeals, moderation_reports |
| SVC-124 | apps/api/src/storage/password-reset-store.ts | password_reset_tokens |
| SVC-125 | apps/api/src/storage/portfolio-store.ts | portfolio_project_evidence, portfolio_project_media, portfolio_project_skills, portfolio_projects |
| SVC-133 | apps/api/src/storage/resume-store.ts | resume_exports, resumes |
| SVC-139 | apps/api/src/storage/salary-store.ts | salary_reports |
| SVC-053 | apps/api/src/storage/saved-job-store.ts | saved_jobs |
| SVC-054 | apps/api/src/storage/saved-search-store.ts | saved_searches, users |
| SVC-134 | apps/api/src/storage/skill-freshness-store.ts | skill_freshness, skill_freshness_history |
| SVC-135 | apps/api/src/storage/skill-relationship-store.ts | skill_relationships |
| SVC-055 | apps/worker/src/index.ts | worker_health |
| SVC-056 | packages/domain/src/background-jobs.ts | background_jobs |
| SVC-140 | .github/dependabot.yml |  |
| SVC-057 | apps/api/src/durability.ts |  |
| SVC-126 | apps/api/src/file-storage/malware-scanner.ts |  |
| SVC-127 | apps/api/src/file-storage/object-store.ts |  |
| SVC-058 | apps/api/src/index.ts |  |
| SVC-059 | apps/api/src/lifecycle.ts |  |
| SVC-060 | apps/api/src/load-env.ts |  |
| SVC-130 | apps/api/src/log-safety.ts |  |
| SVC-128 | apps/api/src/parked.ts |  |
| SVC-129 | apps/api/src/session-cookie.ts |  |
| SVC-136 | apps/api/src/storage/write-guard.ts |  |
| SVC-131 | apps/web/public/sw.js |  |
| SVC-061 | apps/web/src/components/RouteErrorBoundary.tsx |  |
| SVC-062 | apps/web/src/components/ui/index.ts |  |
| SVC-063 | apps/web/src/hooks/usePageMeta.ts |  |
| SVC-064 | apps/web/src/lib/api.ts |  |
| SVC-065 | apps/web/src/lib/career.ts |  |
| SVC-066 | apps/web/src/lib/course.ts |  |
| SVC-132 | apps/web/src/lib/durability.ts |  |
| SVC-067 | apps/web/src/lib/format.ts |  |
| SVC-068 | apps/web/src/lib/idempotency.ts |  |
| SVC-069 | apps/web/src/lib/messages.ts |  |
| SVC-070 | apps/web/src/lib/notifications.ts |  |
| SVC-071 | apps/web/src/lib/session.ts |  |
| SVC-072 | apps/web/src/lib/types.ts |  |
| SVC-073 | apps/web/src/main.tsx |  |
| SVC-074 | apps/web/src/reticle-dev.ts |  |
| SVC-075 | apps/web/src/vite-env.d.ts |  |
| SVC-076 | apps/web/vite.config.ts |  |
| SVC-077 | apps/worker/src/claim.ts |  |
| SVC-078 | apps/worker/src/email/config.ts |  |
| SVC-115 | apps/worker/src/email/send-test.ts |  |
| SVC-079 | apps/worker/src/email/templates.ts |  |
| SVC-080 | apps/worker/src/email/types.ts |  |
| SVC-081 | apps/worker/src/loop.ts |  |
| SVC-082 | apps/worker/src/queue.ts |  |
| SVC-083 | deploy/coolify/compose.yaml |  |
| SVC-137 | deploy/oracle/app-role.sql |  |
| SVC-084 | deploy/oracle/compose.supabase.yaml |  |
| SVC-085 | deploy/oracle/compose.yaml |  |
| SVC-086 | packages/config/src/env.ts |  |
| SVC-087 | packages/config/src/index.ts |  |
| SVC-088 | packages/domain/src/index.ts |  |
| SVC-089 | packages/observability/src/audit.ts |  |
| SVC-090 | packages/observability/src/index.ts |  |
| SVC-091 | packages/observability/src/logger.ts |  |
| SVC-092 | packages/testing/src/factories.ts |  |
| SVC-093 | packages/testing/src/index.ts |  |
| SVC-094 | packages/ui/src/index.ts |  |
| SVC-095 | packages/ui/src/tokens.ts |  |
| SVC-096 | playwright.config.ts |  |
| SVC-097 | pnpm-lock.yaml |  |
| SVC-098 | pnpm-workspace.yaml |  |
| SVC-143 | scripts/lib/architecture-rules.mjs |  |
| SVC-099 | scripts/lib/migration-integrity.mjs |  |
| SVC-100 | scripts/lib/pg.mjs |  |
| SVC-101 | supabase/hosted/01_org_aliases.sql |  |
| SVC-102 | supabase/hosted/02_data_api_lockdown.sql |  |
| SVC-103 | supabase/seed/01_initial_seed.sql |  |
| SVC-104 | test-secrets.mjs |  |
| SVC-141 | tests/e2e/a11y-helpers.ts |  |
| SVC-105 | tests/e2e/content.ts |  |
| SVC-106 | tests/e2e/fixtures.ts |  |
| SVC-107 | tests/helpers/content.ts |  |
| SVC-142 | tests/helpers/erasure-inventory.ts |  |
| SVC-144 | tests/helpers/route-tree.ts |  |
| SVC-108 | tests/helpers/stripe.ts |  |
| SVC-109 | tests/helpers/webhook.ts |  |
| SVC-110 | tests/pg/test-db.ts |  |
| SVC-111 | tests/unit/email/provider-contract.ts |  |
| SVC-112 | vitest.config.ts |  |
| SVC-113 | vitest.pg.config.ts |  |

## 4. Worker (`apps/worker`)

Claims `background_jobs` rows with `FOR UPDATE SKIP LOCKED`; one handler per dispatch kind. **Only two kinds do real work (email delivery via the provider-independent email service); the other 44 are no-op "event record" handlers** — completing them means "recorded", not "delivered" (apps/worker/src/index.ts header comment). Email templates: auth.password_reset, reference.request, work_history.email_verification.

| ID | Kind | Handler | Status | Dispatched by (examples) |
| --- | --- | --- | --- | --- |
| SVC-001 | admin.user.status_updated | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | PATCH /api/v1/admin/users/:id/status |
| SVC-002 | ai.interaction.logged | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/ai/career-assistant/chat |
| SVC-003 | alumni.affiliation.created | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/alumni/affiliations |
| SVC-004 | alumni.affiliation.verified | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/alumni/affiliations/:id/verify |
| SVC-005 | alumni.mentorship.requested | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/alumni/mentorship/request |
| SVC-118 | auth.password_reset_requested | email delivery | IMPLEMENTED |  |
| SVC-006 | application.feedback_delivered | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/applications/:id/feedback |
| SVC-007 | application.status_changed | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/applications/:id/transition |
| SVC-008 | application.submitted | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/jobs/:id/apply |
| SVC-009 | billing.subscription.cancelled | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/billing/cancel |
| SVC-010 | billing.subscription.created | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/billing/subscribe |
| SVC-011 | billing.subscription.synced | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED |  |
| SVC-012 | billing.webhook.received | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/billing/webhook |
| SVC-013 | career.transition_recorded | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/career/transitions |
| SVC-014 | connection.accepted | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/connections/:id/respond |
| SVC-015 | connection.removed | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | DELETE /api/v1/connections/:id |
| SVC-016 | connection.rejected | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/connections/:id/respond |
| SVC-017 | connection.requested | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/connections/request |
| SVC-018 | connection.withdrawn | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/connections/:id/withdraw |
| SVC-019 | employer.reputation.updated | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/reputation/organizations/:organizationId/reviews |
| SVC-020 | evidence.propagate | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/evidence/:id/verify, POST /api/v1/evidence/:id/dispute, POST /api/v1/evidence/:id/revoke ... |
| SVC-021 | gamification.badge.unlocked | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | GET /api/v1/gamification/leaderboard |
| SVC-022 | gamification.xp.awarded | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | GET /api/v1/gamification/leaderboard |
| SVC-023 | gdpr.data.exported | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/settings/export |
| SVC-024 | gdpr.erasure.cancelled | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/settings/erasure/cancel |
| SVC-025 | gdpr.erasure.completed | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/settings/erasure/cancel |
| SVC-026 | gdpr.erasure.requested | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/settings/erasure/request |
| SVC-027 | instructor.reputation.updated | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/reputation/instructors/:instructorId/metrics |
| SVC-028 | learning.outcome_recorded | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/learning/impact/outcomes |
| SVC-029 | lms.course.completed | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/lessons/:id/complete |
| SVC-030 | messaging.message.sent | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/threads, POST /api/v1/threads/:id/messages |
| SVC-031 | moderation.appeal_reviewed | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/moderation/appeals/:id/review |
| SVC-032 | moderation.appeal_submitted | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/moderation/reports/:id/appeal |
| SVC-033 | moderation.report_created | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/moderation/reports |
| SVC-034 | moderation.report_resolved | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/moderation/reports/:id/resolve |
| SVC-035 | portfolio.project.created | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/portfolio/projects |
| SVC-036 | portfolio.project.removed | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | DELETE /api/v1/portfolio/projects/:id |
| SVC-037 | portfolio.project.updated | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | PATCH /api/v1/portfolio/projects/:id |
| SVC-038 | reference.requested | email delivery | IMPLEMENTED |  |
| SVC-039 | resume.exported | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/resumes/:id/export |
| SVC-040 | search.queried | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | GET /api/v1/search |
| SVC-041 | skill.endorsed | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/skills/endorsements |
| SVC-042 | skill.forecast_generated | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/skills/:skillId/forecast/generate |
| SVC-043 | skill.market_signal_recorded | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | POST /api/v1/skills/:skillId/market-signals |
| SVC-044 | user.settings.updated | recordEvent (no-op: marks the event recorded) | PARTIALLY_IMPLEMENTED | PATCH /api/v1/settings |
| SVC-045 | work_history.email_verification_requested | email delivery | IMPLEMENTED |  |

## 5. Environment variables (names only, from `packages/config/src/env.ts`)

`AI_CLOUD_FALLBACK_ENABLED`, `AI_ENABLED`, `AI_FREE_USER_PAID_INFERENCE`, `AI_REQUEST_TIMEOUT_MS`, `API_URL`, `APP_NAME`, `APP_URL`, `APP_VERSION`, `AUTH_ACCOUNT_FAILURE_MAX`, `AUTH_RATE_LIMIT_MAX_REQUESTS`, `BILLING_MODE`, `BILLING_WEBHOOK_SECRET`, `BREVO_API_KEY`, `BYO_AI_KEY_ENCRYPTION_KEY`, `CLAMAV_HOST`, `CLAMAV_PORT`, `CORS_ALLOWED_ORIGINS`, `DATABASE_URL`, `DIRECT_URL`, `EMAIL_FROM`, `EMAIL_FROM_NAME`, `EMAIL_PROVIDER`, `EMAIL_REPLY_TO`, `FILE_STORAGE`, `FILE_STORAGE_DIR`, `HOST`, `LOG_FORMAT`, `LOG_LEVEL`, `NODE_ENV`, `ORGANIZATION_CREATION`, `PASSWORD_PBKDF2_ITERATIONS`, `PORT`, `RATE_LIMIT_MAX_REQUESTS`, `RATE_LIMIT_WINDOW_MS`, `S3_ACCESS_KEY_ID`, `S3_BUCKET`, `S3_ENDPOINT`, `S3_REGION`, `S3_SECRET_ACCESS_KEY`, `STORAGE`, `STRIPE_PRICE_CANDIDATE_PRO_MONTHLY`, `STRIPE_PRICE_CANDIDATE_PRO_YEARLY`, `STRIPE_PRICE_RECRUITER_ENTERPRISE_MONTHLY`, `STRIPE_PRICE_RECRUITER_ENTERPRISE_YEARLY`, `STRIPE_PRICE_RECRUITER_STARTER_MONTHLY`, `STRIPE_PRICE_RECRUITER_STARTER_YEARLY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `SUPABASE_ANON_KEY`, `SUPABASE_BUCKET_AVATARS`, `SUPABASE_BUCKET_COURSE_CONTENT`, `SUPABASE_BUCKET_PORTFOLIO`, `SUPABASE_BUCKET_RESUMES`, `SUPABASE_JWKS_URL`, `SUPABASE_PROJECT_REF`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_URL`, `TOKEN_SECRET`, `TRUST_PROXY`

## 6. CI, deployment and scripts (Branch 19)

| ID | Path | Kind | Jobs / files |
| --- | --- | --- | --- |
| INFRA-018 | .github/workflows/agent-governance.yml | ci-workflow | validate |
| INFRA-019 | .github/workflows/agent-review-gate.yml | ci-workflow | verify, list-open-prs-after-base-advance, verify-open-prs-after-base-advance |
| INFRA-001 | .github/workflows/ci.yml | ci-workflow | verify, audit |
| INFRA-015 | .github/workflows/claude-fallback-review.yml | ci-workflow | review |
| INFRA-016 | .github/workflows/codex-review.yml | ci-workflow | request, request-after-base-advance |
| INFRA-020 | .github/workflows/docs-governance.yml | ci-workflow | validate |
| INFRA-021 | .github/workflows/gateway-fallback-review.yml | ci-workflow | review |
| INFRA-002 | .github/workflows/hosted-supabase-audit.yml | ci-workflow | audit |
| INFRA-003 | .github/workflows/oracle-staging.yml | ci-workflow | validate-compose |
| INFRA-017 | .github/workflows/ready-after-ci.yml | ci-workflow | ready |
| INFRA-004 | deploy/coolify | deployment | Caddyfile, compose.yaml |
| INFRA-005 | deploy/oracle | deployment | .env.example, Caddyfile, Dockerfile, NEW_SUPABASE_PROJECT.md, README.md, RECOVERY.md, app-role.sql, backup.sh, compose.supabase.yaml, compose.yaml, initdb, smoke.sh, systemd, verify-restore.sh |
| INFRA-006 | scripts/audit-hosted-supabase-migrations.mjs | script |  |
| INFRA-022 | scripts/capture-browser-audit.py | script |  |
| INFRA-023 | scripts/check-architecture.mjs | script |  |
| INFRA-007 | scripts/check-client-secrets.mjs | script |  |
| INFRA-008 | scripts/check-new-hosted-migrations.mjs | script |  |
| INFRA-024 | scripts/docs_governance.py | script |  |
| INFRA-028 | scripts/documentation_integrity.py | script |  |
| INFRA-009 | scripts/generate-icons.js | script |  |
| INFRA-010 | scripts/hosted-supabase-preflight.mjs | script |  |
| INFRA-011 | scripts/migrate.mjs | script |  |
| INFRA-012 | scripts/release-preflight.mjs | script |  |
| INFRA-013 | scripts/seed.mjs | script |  |
| INFRA-014 | scripts/start-e2e-api.mjs | script |  |
| INFRA-025 | scripts/validate-agent-governance.mjs | script |  |
| INFRA-026 | scripts/verify-claude-fallback-artifact.sh | script |  |
| INFRA-029 | scripts/verify-codex-usage-limit-signal.mjs | script |  |
| INFRA-027 | scripts/verify-gateway-fallback-artifact.sh | script |  |

Known state: the CI workflow on `main` has failed on every push since 2026-10-26 (GitHub Actions run list, read-only query on 2026-11-24). The cause was not investigated here.

## 7. External integrations (Branch 15)

| ID | Integration | Purpose | Status | Confidence | Note |
| --- | --- | --- | --- | --- | --- |
| EXT-001 | PostgreSQL (pg) | Primary store; migrations in supabase/migrations | IMPLEMENTED | MEDIUM |  |
| EXT-002 | Stripe | Checkout, Customer Portal, signed webhook (BILLING_MODE=stripe only) | PARTIALLY_IMPLEMENTED | MEDIUM | Active only with BILLING_MODE=stripe; default disabled. Live behaviour not verified here. |
| EXT-003 | Brevo (email) | Transactional email behind provider-independent service | PARTIALLY_IMPLEMENTED | MEDIUM | Opt-in; dev uses labelled outbox. Live delivery not established by source. |
| EXT-004 | Service worker / PWA | Offline shell and install support | IMPLEMENTED | MEDIUM |  |
| EXT-005 | Supabase (hosted Postgres tenancy) | Schema/RLS conventions and hosted-migration audit scripts; Supabase Auth is NOT used | PARTIALLY_IMPLEMENTED | MEDIUM | Used as a hosting target for Postgres only. |
| EXT-006 | Meeting links (technical interview) | Interview join URL is constructed from a fixed host string, not a provider API call | MOCKED | MEDIUM | URL template only; no provider SDK or API call found. |

Failure fallbacks: Stripe → `BILLING_MODE=disabled` stubs answer via `stripeOff`; Brevo → labelled dev outbox; Postgres → boot fails fast (no silent memory fallback).

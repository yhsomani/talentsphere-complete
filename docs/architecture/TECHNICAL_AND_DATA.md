# TalentSphere Technical & Data Reference

This document maps TalentSphere's technical hierarchy, 119-table PostgreSQL schema across 68 migrations, typed module relationships, and implementation/durability status.

---

## 1. Technical Hierarchy Mapped to Features (`F-XX`)

| App / Package | Module / Route / Job | Mapped Domain & Features | Implementation Status |
|---|---|---|---|
| [apps/web](../../apps/web) | `LandingPage.tsx`, `LoginPage.tsx`, `SignUpPage.tsx`, `ForgotPasswordPage.tsx`, `ResetPasswordPage.tsx` | Auth & Identity (`F-01`..`F-05`) | `IMPLEMENTED` |
| [apps/web](../../apps/web) | `DashboardPage.tsx`, `ProfilePage.tsx`, `SettingsPage.tsx`, `ImportPage.tsx`, `GoalPage.tsx` | Profile, Settings, Import, Career Goals | `IMPLEMENTED` |
| [apps/web](../../apps/web) | `EvidencePage.tsx`, `VerifyPage.tsx`, `ReferencePage.tsx`, `PortfolioPage.tsx`, `ResumesPage.tsx` | Evidence & Verification Graph, Portfolio, Resumes | `IMPLEMENTED` |
| [apps/web](../../apps/web) | `JobsPage.tsx`, `JobDetailPage.tsx`, `ApplicationsPage.tsx`, `HiringPage.tsx`, `HiringJobPage.tsx` | Jobs, Matching, Applications, Employer/ATS | `IMPLEMENTED` |
| [apps/web](../../apps/web) | `AssessmentsPage.tsx`, `LearningPage.tsx`, `CoursePage.tsx`, `CareerPage.tsx` | Assessments, LMS/Courses, Career Trajectory | `IMPLEMENTED` |
| [apps/web](../../apps/web) | `MessagesPage.tsx`, `ConversationPage.tsx`, `NotificationsPage.tsx`, `NetworkPage.tsx` | Messaging, Notifications, Connections | `IMPLEMENTED` |
| [apps/web](../../apps/web) | `CheckoutPage.tsx`, `AdminPage.tsx` | Billing/Stripe, Admin Governance | `IMPLEMENTED` |
| [apps/api](../../apps/api) | [server.ts](../../apps/api/src/server.ts) + [core-store.ts](../../apps/api/src/storage/core-store.ts) | Core Career Loop (Auth, Profile, Evidence, Jobs, Apps, Orgs, Work History) | `IMPLEMENTED` (Durable Postgres) |
| [apps/api](../../apps/api) | `notification-routes.ts`, `connection-routes.ts`, `import-routes.ts`, `file-routes.ts`, `billing-stripe.ts` | Notifications, Connections, Imports, Files, Billing | `IMPLEMENTED` (Durable Postgres) |
| [apps/api](../../apps/api) | `challenge-routes.ts`, `resume-routes.ts`, `portfolio-routes.ts`, `interview-routes.ts` | Challenges, Résumés, Portfolio, Technical Interviews | `IMPLEMENTED` (Durable Postgres in `DURABLE_ROUTES`; `interview-routes.ts` routes except stateless `/code` are in `DURABLE_ROUTES` and gated by `FEATURE_HIRING_EXTRAS` in `parked.ts`) |
| [apps/api](../../apps/api) | `server.ts` (`POST /api/v1/settings/export`), `ai-routes.ts` (`GET /api/v1/ai/usage`) | Settings full-snapshot export, AI usage meter (when `BILLING_MODE=stripe`) | `PARTIALLY_IMPLEMENTED` (Intentional ephemeral in-process memory; `x-talentsphere-durability: ephemeral`) |
| [apps/api](../../apps/api) | [parked.ts](../../apps/api/src/parked.ts) (`ai-routes.ts`, `endorsement-routes.ts`, `analytics-routes.ts`, `behavioral-discovery-routes.ts`, `reputation-routes.ts`, `gamification-routes.ts`, `salary-routes.ts`, `skill-forecast-routes.ts`, `learning-impact-routes.ts`, etc.) | Parked Features (`121` route entries across `9` `PARKED_FEATURES` keys) | `NOT_IMPLEMENTED` / Parked (returns `404` when disabled in deployed environments) |
| [apps/worker](../../apps/worker) | [index.ts](../../apps/worker/src/index.ts), [loop.ts](../../apps/worker/src/loop.ts), [claim.ts](../../apps/worker/src/claim.ts), [email/service.ts](../../apps/worker/src/email/service.ts) | Background Jobs & Transactional Email | `IMPLEMENTED` (`DEV OUTBOX` in dev when `EMAIL_PROVIDER=none`; `DISPATCH_EVENT_KINDS` are no-op event records) |

---

## 2. Data Hierarchy (119 Tables Across 68 Migrations)

All schema definitions live in [supabase/migrations/](../../supabase/migrations/) (`00001_core_schema.sql` through `00068_job_alert_uniqueness_and_cascade_indexes.sql`), defining 119 `CREATE TABLE` statements.

- **Core Identity & Auth**: `users`, `sessions`, `session_revocations`, `password_reset_tokens` (`00001`, `00045`, `00046`, `00054`, `00058`).
- **Profiles, Evidence & Skills**: `profiles`, `evidence_items`, `evidence_verifications`, `skills`, `user_skills`, `skill_signals`, `career_goals` (`00001`, `00002`, `00060`, `00066`).
- **Organizations, Jobs & Applications**: `organizations`, `organization_members`, `jobs`, `applications`, `saved_searches`, `saved_jobs`, `job_alerts` (`00003`, `00018`, `00061`, `00068`).
- **Verified Work History & References**: `work_history_entries`, `work_history_references` (`00041`).
- **Messaging & Notifications**: `threads`, `thread_participants`, `messages`, `notifications`, `notification_preferences` (`00006`, `00007`, `00044`, `00048`).
- **LMS, Files, Imports, Billing, Admin, Worker**: `courses`, `enrollments`, `certificates`, `certificate_revocations` (`00005`, `00021`, `00055`, `00062`), `files` (`00059`), `import_batches` (`00065`), `billing_subscriptions`, `billing_invoices` (`00014`, `00052`, `00053`), `admin_audit_logs`, `feature_flags` (`00050`, `00051`, `00067`), `background_jobs`, `worker_heartbeats` (`00042`, `00049`).
- **RLS & Security**: Enforced and hardened via `00047_private_data_rls_hardening.sql`, `00048_notification_preferences_rls_scope.sql`, `00053_billing_role_grants_hardening.sql`, `00055_certificate_revocations_rls.sql`.

---

## 3. Typed Relationships

- [apps/web/src/lib/api.ts](../../apps/web/src/lib/api.ts) **CALLS** [apps/api/src/server.ts](../../apps/api/src/server.ts) (`/api/v1/*`) using [packages/contracts/src/index.ts](../../packages/contracts/src/index.ts) Zod schemas.
- [apps/api/src/server.ts](../../apps/api/src/server.ts) **IMPLEMENTS** [packages/contracts/src/index.ts](../../packages/contracts/src/index.ts) & **DEPENDS_ON** [packages/domain](../../packages/domain/src/index.ts).
- [apps/api/src/storage/core-store.ts](../../apps/api/src/storage/core-store.ts) **READS / WRITES** PostgreSQL tables ([supabase/migrations](../../supabase/migrations/)) for all `DURABLE_ROUTES` ([durability.ts](../../apps/api/src/durability.ts)).
- [apps/api/src/server.ts](../../apps/api/src/server.ts) **TRIGGERS** [apps/worker/src/index.ts](../../apps/worker/src/index.ts) via `background_jobs` (`00042_background_jobs_schema.sql`).
- [apps/api/src/session-cookie.ts](../../apps/api/src/session-cookie.ts) **AUTHORIZES** requests via signed/hashed session tokens checked against `sessions` / `session_revocations`.
- [apps/api/src/stripe-gateway.ts](../../apps/api/src/stripe-gateway.ts) **CALLS** Stripe SDK; [apps/api/src/file-storage/malware-scanner.ts](../../apps/api/src/file-storage/malware-scanner.ts) **CALLS** ClamAV (`clamd`) over TCP `INSTREAM`.

---

## 4. Micro-Detail Audit & Implementation Status

- **UI States (`apps/web`)**:
  - PWA offline/service-worker support ([pwa.ts](../../apps/web/src/pwa.ts)).
  - Session hydration & auth guards ([SessionContext.tsx](../../apps/web/src/lib/SessionContext.tsx), [App.tsx](../../apps/web/src/App.tsx)).
  - Client-side idempotency key generation ([idempotency.ts](../../apps/web/src/lib/idempotency.ts)).
  - Durability awareness ([durability.ts](../../apps/web/src/lib/durability.ts)).
- **Backend Validation, Rate Limits & Idempotency (`apps/api/src/server.ts`)**:
  - **Security Headers & CORS**: `@fastify/helmet`, `@fastify/cors` (exposing `x-talentsphere-durability` and `x-request-id`).
  - **Rate Limiting**: `@fastify/rate-limit` with per-route/group limiters (`loginRateLimit`, `registerRateLimit`, password reset, moderation).
  - **Idempotency**: Durable billing idempotency keys preventing duplicate charges/subscriptions.
  - **Error Handling**: Centralized `app.setErrorHandler` mapping `DomainError` to safe client responses without leaking raw DB/provider errors.
- **Health & Readiness**: `/health`, `/ready`, `/api/v1/health` (rate-limit exempt).
- **Overall Status**: Core career loop (plus challenges, résumés, portfolio, skills freshness, and moderation) is `IMPLEMENTED` and durable; `POST /api/v1/settings/export` and `GET /api/v1/ai/usage` are intentional `ephemeral` routes; `121` route entries across `9` `PARKED_FEATURES` keys in `parked.ts` return `404` when disabled.

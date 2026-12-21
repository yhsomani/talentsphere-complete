# API Architecture and Endpoint Inventory

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

300 endpoint registrations (6 are mode variants of the same route: billing disabled-mode stubs in `server.ts` and Stripe-mode handlers in `billing-stripe.ts`, marked `*`). All routes are REST over Fastify; no GraphQL, WebSocket or RPC server routes were found.

## 1. Cross-cutting behaviour (read from `apps/api/src/server.ts`)

| Concern | Behaviour | Evidence |
| --- | --- | --- |
| Authentication | Signed session token from the httpOnly `ts_session` cookie (browser; state-changing cookie requests also need `X-TalentSphere-CSRF: 1` and an allowed Origin) or an `Authorization: Bearer` header (API clients), verified by `verifySessionToken` (`session-cookie.ts`, ADR-019); `extractUser` throws UNAUTHENTICATED; `resolveSession` re-checks account state, revocation and password-change cut-off | server.ts `extractUser`, `resolveSession` |
| Authorization | Mostly per-handler: ownership checks and guard functions (`canViewProfile`, `canManageJobs`, ...); explicit role check `platform_admin` in 0 endpoints; organization roles in `packages/domain/src/org-roles.ts` (ADR-032) | server.ts and `*-routes.ts` handlers |
| Rate limiting | Global `@fastify/rate-limit`, keyed per user id or IP; per-route overrides on auth routes; health routes exempt | server.ts `app.register(rateLimit)` |
| Security headers / CORS | helmet (CSP only when deployed); CORS from `CORS_ALLOWED_ORIGINS` | server.ts |
| Error envelope | `{ error: { code, message, request_id, details? } }`; ZodError → VALIDATION_FAILED with issue list | server.ts `setErrorHandler` |
| Status mapping | UNAUTHENTICATED 401, FORBIDDEN/UNAUTHORIZED/TENANT_ISOLATION_VIOLATION/ASSESSMENT_AI_PROHIBITED 403, NOT_FOUND 404, CONFLICT 409, VALIDATION_FAILED/INVALID_STATE_TRANSITION/POLICY_VIOLATION 422, PAYMENT_REQUIRED/FREE_USER_AI_QUOTA_EXCEEDED 402, RATE_LIMIT_EXCEEDED 429, SERVICE_UNAVAILABLE 503, else 400; unknown errors 500 | server.ts setErrorHandler |
| Durability label | Responses from routes not in `DURABLE_ROUTES` carry `x-talentsphere-durability: ephemeral` | `apps/api/src/durability.ts`, server.ts onSend |
| Tracing | `x-request-id` on every response | server.ts onSend |
| Writer lease | In pg mode, a lost advisory-lock lease returns 503 on every request | server.ts onRequest |
| Versioning | Path prefix `/api/v1`; no other version found | routes |
| Idempotency | 4 endpoints reference idempotency keys; web helper `apps/web/src/lib/idempotency.ts` | handlers |

## 2. Error branches (nano-features, Branch 17)

262 distinct (code, message) branches across 385 throw sites.

| Code | Distinct branches | Throw sites |
| --- | --- | --- |
| CONFLICT | 20 | 20 |
| FORBIDDEN | 82 | 97 |
| INVALID_STATE_TRANSITION | 2 | 2 |
| NOT_FOUND | 99 | 201 |
| POLICY_VIOLATION | 1 | 1 |
| RATE_LIMIT_EXCEEDED | 4 | 4 |
| SERVICE_UNAVAILABLE | 17 | 17 |
| TENANT_ISOLATION_VIOLATION | 3 | 3 |
| UNAUTHENTICATED | 10 | 11 |
| UNAUTHORIZED | 3 | 3 |
| VALIDATION_FAILED | 21 | 26 |

Full list with route and line: nodes `ERR-*` in [master graph](../master/MASTER_PROJECT_GRAPH.json) and in the [feature inventory](../features/COMPLETE_FEATURE_INVENTORY.json) (level NANO-FEATURE).

## 3. Endpoint inventory

Columns: auth level · explicit role/guard checks · contract schemas parsed · domain rules called · persistence (persist kinds + storage objects) · tables written through persist kinds · durability · error codes thrown · per-route rate limit · test files referencing the path · first-party web call sites · status/confidence.

| ID | Method | Path | Module | Auth | Role/guard | Schemas | Rules | Persistence | Tables (via persist) | Durability | Errors | RL | Tests | Web | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| API-001 | GET | /health | health | public |  |  | 0 |  |  | stateless |  | Y | 8 | 0 | IMPLEMENTED/HIGH |
| API-002 | GET | /ready | ready | public |  |  | 0 |  |  | stateless |  | Y | 3 | 0 | IMPLEMENTED/HIGH |
| API-003 | GET | /api/v1/health | health | public |  |  | 1 | featureFlags |  | stateless | SERVICE_UNAVAILABLE | Y | 8 | 0 | IMPLEMENTED/HIGH |
| API-004 | GET | /api/v1/feature-flags | feature-flags | session-required |  |  | 10 | featureFlags |  | durable | FORBIDDEN, UNAUTHENTICATED |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-005 | POST | /api/v1/auth/register | auth | public |  | RegisterInputSchema | 4 | profile, user | users, profiles | durable | CONFLICT |  | 158 | 1 | IMPLEMENTED/HIGH |
| API-006 | POST | /api/v1/auth/login | auth | public |  | LoginInputSchema | 7 | user | users | durable | RATE_LIMIT_EXCEEDED, UNAUTHENTICATED |  | 47 | 1 | IMPLEMENTED/HIGH |
| API-007 | POST | /api/v1/auth/password | auth | session-required |  | ChangePasswordInputSchema | 6 | adminAudit, user, passwordResets | users | durable | UNAUTHENTICATED, VALIDATION_FAILED | Y | 4 | 1 | IMPLEMENTED/HIGH |
| API-283 | POST | /api/v1/auth/password-reset/request | auth | public |  | PasswordResetRequestInputSchema | 2 | jobs, passwordResets, passwordResets, passwordResets |  | durable |  | Y | 8 | 1 | IMPLEMENTED/HIGH |
| API-284 | POST | /api/v1/auth/password-reset/confirm | auth | public |  | PasswordResetConfirmInputSchema | 5 | adminAudit, user, passwordResets, passwordResets | users | durable | VALIDATION_FAILED | Y | 4 | 1 | IMPLEMENTED/HIGH |
| API-008 | POST | /api/v1/auth/sign-out | auth | session-required |  |  | 0 | sessionRevocation | revoked_sessions | durable |  |  | 6 | 1 | IMPLEMENTED/HIGH |
| API-009 | POST | /api/v1/auth/sign-out-others | auth | session-required |  |  | 3 | adminAudit, user | users | durable | UNAUTHENTICATED |  | 5 | 1 | IMPLEMENTED/HIGH |
| API-010 | GET | /api/v1/auth/session | auth | session-required |  |  | 0 |  |  | durable |  |  | 12 | 1 | IMPLEMENTED/HIGH |
| API-011 | GET | /api/v1/profile/me | profile | session-required |  |  | 1 |  |  | durable | NOT_FOUND |  | 14 | 0 | IMPLEMENTED/HIGH |
| API-012 | PATCH | /api/v1/profile/me | profile | session-required |  | UpdateProfileInputSchema | 2 | profile | profiles | durable | NOT_FOUND |  | 11 | 1 | IMPLEMENTED/HIGH |
| API-013 | GET | /api/v1/profile/:id | profile | session-optional | canViewProfile |  | 6 | notification | notifications | durable | FORBIDDEN, NOT_FOUND |  | 15 | 0 | IMPLEMENTED/HIGH |
| API-014 | POST | /api/v1/evidence | evidence | session-required |  | CreateEvidenceInputSchema | 2 | evidence | evidence, evidence_skills | durable | NOT_FOUND |  | 20 | 0 | IMPLEMENTED/HIGH |
| API-015 | GET | /api/v1/evidence/:id | evidence | session-optional | canSeeEvidenceInternals, canViewProfile |  | 4 |  |  | durable | FORBIDDEN, NOT_FOUND |  | 11 | 0 | IMPLEMENTED/HIGH |
| API-016 | GET | /api/v1/evidence/mine | evidence | session-required |  |  | 0 |  |  | durable |  |  | 6 | 3 | IMPLEMENTED/HIGH |
| API-017 | GET | /api/v1/evidence/subject/:subjectId | evidence | session-optional | canSeeEvidenceInternals, canViewProfile |  | 3 |  |  | durable | FORBIDDEN, NOT_FOUND |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-018 | POST | /api/v1/evidence/:id/verify | evidence | session-required |  | VerifyEvidenceInputSchema | 2 | evidence | evidence, evidence_skills | durable | NOT_FOUND |  | 8 | 0 | IMPLEMENTED/HIGH |
| API-019 | POST | /api/v1/evidence/:id/dispute | evidence | session-required |  | DisputeEvidenceInputSchema | 2 | evidence | evidence, evidence_skills | durable | NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-020 | POST | /api/v1/evidence/:id/revoke | evidence | session-required |  | RevokeEvidenceInputSchema | 2 | evidence | evidence, evidence_skills | durable | NOT_FOUND |  | 7 | 0 | IMPLEMENTED/HIGH |
| API-021 | GET | /api/v1/evidence/:id/verify-public | evidence | public |  |  | 2 |  |  | durable | NOT_FOUND |  | 3 | 1 | IMPLEMENTED/HIGH |
| API-022 | GET | /api/v1/skills | skills | public |  |  | 0 |  |  | durable |  |  | 17 | 3 | UNKNOWN/LOW |
| API-023 | POST | /api/v1/skills | skills | session-required |  | CreateSkillInputSchema | 2 | skill | skills | durable | CONFLICT, UNAUTHORIZED |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-024 | POST | /api/v1/skills/relationships | skills | session-required |  | CreateSkillRelationshipInputSchema | 3 | skillRelationships |  | durable | NOT_FOUND, UNAUTHORIZED |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-025 | GET | /api/v1/skills/:id/graph | skills | public |  |  | 5 |  |  | durable | NOT_FOUND |  | 4 | 1 | IMPLEMENTED/HIGH |
| API-031 | POST | /api/v1/jobs | jobs | session-required |  | CreateJobInputSchema | 4 | job, jobAlerts, savedSearches | jobs, job_skills | durable | FORBIDDEN, NOT_FOUND |  | 40 | 1 | IMPLEMENTED/HIGH |
| API-032 | GET | /api/v1/jobs | jobs | public |  |  | 0 |  |  | durable |  |  | 43 | 2 | IMPLEMENTED/HIGH |
| API-033 | GET | /api/v1/jobs/:id | jobs | session-optional |  |  | 1 |  |  | durable | NOT_FOUND |  | 24 | 2 | IMPLEMENTED/HIGH |
| API-034 | PATCH | /api/v1/jobs/:id/status | jobs | session-required |  | UpdateJobStatusInputSchema | 3 | job, jobAlerts, savedSearches | jobs, job_skills | durable | NOT_FOUND |  | 39 | 2 | IMPLEMENTED/HIGH |
| API-047 | POST | /api/v1/jobs/:id/apply | jobs | session-required |  | SubmitApplicationInputSchema | 3 | application, notification | job_applications, application_evidence, notifications | durable | FORBIDDEN, NOT_FOUND |  | 33 | 1 | IMPLEMENTED/HIGH |
| API-048 | GET | /api/v1/applications/my | applications | session-required |  |  | 2 |  |  | durable | NOT_FOUND |  | 5 | 4 | IMPLEMENTED/HIGH |
| API-049 | GET | /api/v1/applications/:id | applications | session-required |  |  | 3 |  |  | durable | FORBIDDEN, NOT_FOUND |  | 14 | 0 | IMPLEMENTED/HIGH |
| API-050 | GET | /api/v1/jobs/:id/applications | jobs | session-required |  |  | 2 |  |  | durable | FORBIDDEN, NOT_FOUND |  | 5 | 1 | IMPLEMENTED/HIGH |
| API-051 | POST | /api/v1/applications/:id/transition | applications | session-required |  | TransitionApplicationInputSchema | 5 | adminAudit, application, notification | job_applications, application_evidence, notifications | durable | NOT_FOUND |  | 12 | 2 | IMPLEMENTED/HIGH |
| API-096 | POST | /api/v1/ai/assistant/query | ai | session-required |  | AIAssistantQueryInputSchema | 1 |  |  | ephemeral |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-097 | GET | /api/v1/xp/ledger | xp | session-required |  |  | 0 |  |  | ephemeral |  |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-098 | GET | /api/v1/courses | courses | public |  |  | 0 |  |  | durable |  |  | 6 | 1 | IMPLEMENTED/HIGH |
| API-099 | POST | /api/v1/courses | courses | session-required |  | CreateCourseInputSchema | 1 | lms |  | durable | CONFLICT, FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-100 | GET | /api/v1/courses/:id | courses | session-optional |  |  | 2 |  |  | durable | NOT_FOUND |  | 14 | 1 | IMPLEMENTED/HIGH |
| API-101 | POST | /api/v1/courses/:id/modules | courses | session-required |  | CreateCourseModuleInputSchema | 1 | lms |  | durable | CONFLICT, FORBIDDEN, NOT_FOUND |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-102 | POST | /api/v1/modules/:id/lessons | modules | session-required |  | CreateLessonInputSchema | 1 | lms |  | durable | CONFLICT, FORBIDDEN, NOT_FOUND |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-103 | POST | /api/v1/courses/:id/publish | courses | session-required |  |  | 2 | lms |  | durable | FORBIDDEN, NOT_FOUND, VALIDATION_FAILED |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-104 | POST | /api/v1/courses/:id/enroll | courses | session-required |  |  | 2 | lms |  | durable | FORBIDDEN, NOT_FOUND |  | 12 | 2 | IMPLEMENTED/HIGH |
| API-105 | GET | /api/v1/courses/:id/progress | courses | session-required |  | CourseProgressResponseSchema | 2 |  |  | durable | NOT_FOUND |  | 3 | 1 | IMPLEMENTED/HIGH |
| API-106 | POST | /api/v1/lessons/:id/complete | lessons | session-required |  |  | 6 | evidence, lms | evidence, evidence_skills | durable | FORBIDDEN, NOT_FOUND |  | 9 | 1 | IMPLEMENTED/HIGH |
| API-107 | GET | /api/v1/certificates/:certificateNumber | certificates | public |  |  | 1 |  |  | durable | NOT_FOUND |  | 6 | 0 | IMPLEMENTED/HIGH |
| API-108 | GET | /api/v1/verify/:hash | verify | public |  |  | 3 |  |  | durable | NOT_FOUND |  | 9 | 1 | IMPLEMENTED/HIGH |
| API-109 | GET | /api/v1/certificates/verify/:hash | certificates | public |  |  | 2 |  |  | durable | NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-110 | GET | /api/v1/certificates/my | certificates | session-required |  |  | 1 |  |  | durable | NOT_FOUND |  | 3 | 1 | IMPLEMENTED/HIGH |
| API-111 | POST | /api/v1/certificates/:certificateNumber/revoke | certificates | session-required |  | RevokeCertificateInputSchema | 3 | evidence, message, notification, threadRead, lms | evidence, evidence_skills, thread_participants, messages, notifications | durable | NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-112 | GET | /api/v1/threads | threads | session-required |  |  | 2 |  |  | durable | NOT_FOUND |  | 4 | 1 | IMPLEMENTED/HIGH |
| API-113 | POST | /api/v1/threads | threads | session-required |  | CreateThreadInputSchema | 3 | messageThread | message_threads, thread_participants | durable | FORBIDDEN, NOT_FOUND, VALIDATION_FAILED |  | 9 | 1 | IMPLEMENTED/HIGH |
| API-114 | GET | /api/v1/threads/:id | threads | session-required |  |  | 3 | notification, threadRead | thread_participants, notifications | durable | NOT_FOUND |  | 4 | 1 | IMPLEMENTED/HIGH |
| API-115 | POST | /api/v1/threads/:id/messages | threads | session-required |  | SendMessageInputSchema | 3 | messageThread | message_threads, thread_participants | durable | NOT_FOUND |  | 7 | 1 | IMPLEMENTED/HIGH |
| API-116 | POST | /api/v1/threads/:id/read | threads | session-required | canViewProfile |  | 8 | threadRead, accountMetadata, accountMetadata | thread_participants | durable | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-212 | GET | /api/v1/settings | settings | session-required |  |  | 0 |  |  | durable |  |  | 15 | 1 | IMPLEMENTED/HIGH |
| API-213 | PATCH | /api/v1/settings | settings | session-required |  | UpdateUserSettingsInputSchema | 2 | profile, accountMetadata | profiles | durable | SERVICE_UNAVAILABLE |  | 9 | 1 | IMPLEMENTED/HIGH |
| API-214 | POST | /api/v1/settings/export | settings | session-required |  | RequestDataExportInputSchema | 3 | accountMetadata, applicationDrafts, billing, billing, careerGoals, erasureRequests, files, jobAlerts, savedJobs, savedSearches |  | ephemeral | NOT_FOUND, SERVICE_UNAVAILABLE |  | 7 | 1 | IMPLEMENTED/HIGH |
| API-215 | GET | /api/v1/settings/export/latest | settings | session-required |  |  | 0 | accountMetadata |  | durable |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-216 | POST | /api/v1/settings/erasure/request | settings | session-required |  | RequestErasureInputSchema | 2 | erasureRequests |  | durable |  |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-217 | GET | /api/v1/settings/erasure/status | settings | session-required |  |  | 0 | erasureRequests |  | durable |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-218 | POST | /api/v1/settings/erasure/cancel | settings | session-required |  | CancelErasureInputSchema | 1 | application, evidenceDelete, importBatchesDeleteForOwner, messagesDeleteForProfile, notificationsDeleteForRecipient, profile, user, workHistoryDelete, accountMetadata, applicationDrafts, careerGoals, challenges, connections, erasureRequests, erasureRequests, erasureRequests, jobAlerts, lms, passwordResets, portfolio, resumes, savedJobs, savedSearches, skillFreshness | users, profiles, evidence, job_applications, application_evidence, thread_participants, messages, notifications, verified_work_histories, import_batches | durable |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-219 | POST | /api/v1/settings/erasure/execute | settings | session-required |  | ExecuteErasureInputSchema | 6 | importBatchDelete, erasureRequests, erasureRequests, passwordResets | import_batches | durable | CONFLICT, NOT_FOUND, SERVICE_UNAVAILABLE, VALIDATION_FAILED | Y | 28 | 1 | IMPLEMENTED/HIGH |
| API-220 | POST | /api/v1/billing/checkout * | billing | session-required |  |  | 0 |  |  | durable |  |  | 3 | 0 | UNKNOWN/LOW |
| API-221 | POST | /api/v1/billing/portal * | billing | session-required |  |  | 0 |  |  | durable |  |  | 1 | 0 | UNKNOWN/LOW |
| API-222 | POST | /api/v1/billing/stripe-webhook * | billing | public |  |  | 2 | billing, billing, billing, billing |  | durable |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-223 | GET | /api/v1/billing/plans | billing | public |  |  | 0 |  |  | stateless |  |  | 6 | 1 | IMPLEMENTED/HIGH |
| API-224 | GET | /api/v1/billing/subscription | billing | session-required |  |  | 1 | billing |  | durable |  |  | 6 | 1 | IMPLEMENTED/HIGH |
| API-225 | POST | /api/v1/billing/subscribe | billing | session-required |  | SubscribePlanInputSchema | 2 | billing, billing, billing, billing |  | durable | CONFLICT, POLICY_VIOLATION, SERVICE_UNAVAILABLE |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-226 | POST | /api/v1/billing/cancel | billing | session-required |  | CancelSubscriptionInputSchema | 3 | billing |  | durable | INVALID_STATE_TRANSITION, SERVICE_UNAVAILABLE |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-227 | GET | /api/v1/billing/invoices | billing | session-required |  |  | 0 | billing |  | durable |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-228 | POST | /api/v1/billing/webhook | billing | public-signed-webhook |  | ProcessPaymentWebhookInputSchema | 1 | billing |  | durable | NOT_FOUND, SERVICE_UNAVAILABLE, UNAUTHENTICATED |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-229 | GET | /api/v1/admin/users | admin | session-required |  |  | 1 |  |  | durable |  |  | 5 | 1 | IMPLEMENTED/HIGH |
| API-230 | PATCH | /api/v1/admin/users/:id/status | admin | session-required |  | AdminUpdateUserStatusInputSchema | 4 | adminAudit, user | users | durable | NOT_FOUND |  | 7 | 1 | IMPLEMENTED/HIGH |
| API-231 | PATCH | /api/v1/admin/users/:id/roles | admin | session-required |  | AdminUpdateUserRolesInputSchema | 4 | adminAudit, user | users | durable | NOT_FOUND |  | 11 | 0 | IMPLEMENTED/HIGH |
| API-232 | GET | /api/v1/admin/feature-flags | admin | session-required |  |  | 1 | featureFlags |  | durable |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-233 | PUT | /api/v1/admin/feature-flags/:key | admin | session-required |  | AdminToggleFeatureFlagInputSchema | 3 | adminAudit, featureFlag, featureFlags |  | durable |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-234 | GET | /api/v1/admin/audit-logs | admin | session-required |  | AdminQueryAuditLogsSchema | 1 | adminAudit |  | durable |  |  | 2 | 1 | IMPLEMENTED/HIGH |
| API-235 | GET | /api/v1/admin/health-diagnostics | admin | session-required |  |  | 2 | jobs |  | stateless |  |  | 6 | 1 | IMPLEMENTED/HIGH |
| API-236 | POST | /api/v1/admin/maintenance | admin | session-required |  | AdminSetMaintenanceModeInputSchema | 3 | adminAudit, featureFlag, featureFlags |  | durable |  |  | 3 | 1 | IMPLEMENTED/HIGH |
| API-242 | POST | /api/v1/moderation/scan | moderation | session-required |  | ScanContentInputSchema | 1 |  |  | stateless |  | Y | 3 | 0 | IMPLEMENTED/HIGH |
| API-243 | POST | /api/v1/moderation/reports | moderation | session-required |  | CreateModerationReportInputSchema | 1 | moderation |  | durable |  | Y | 6 | 0 | IMPLEMENTED/HIGH |
| API-244 | GET | /api/v1/moderation/reports/my | moderation | session-required |  |  | 0 |  |  | durable |  |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-245 | GET | /api/v1/moderation/reports | moderation | session-required |  |  | 1 |  |  | durable |  |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-246 | GET | /api/v1/moderation/reports/:id | moderation | session-required | moderator |  | 2 |  |  | durable | FORBIDDEN, NOT_FOUND |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-247 | PATCH | /api/v1/moderation/reports/:id/status | moderation | session-required |  | UpdateModerationReportStatusInputSchema | 2 | moderation |  | durable | NOT_FOUND |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-248 | POST | /api/v1/moderation/reports/:id/resolve | moderation | session-required |  | ResolveModerationReportInputSchema | 3 | job, user, moderation | users, jobs, job_skills | durable | FORBIDDEN, INVALID_STATE_TRANSITION, NOT_FOUND |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-249 | POST | /api/v1/moderation/reports/:id/appeal | moderation | session-required |  | CreateModerationAppealInputSchema | 2 | moderation |  | durable | FORBIDDEN, NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-250 | GET | /api/v1/moderation/appeals | moderation | session-required |  |  | 1 |  |  | durable |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-251 | POST | /api/v1/moderation/appeals/:id/review | moderation | session-required |  | ReviewModerationAppealInputSchema | 3 | user, moderation | users | durable | NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-271 | POST | /api/v1/candidates/work-history | candidates | session-required |  | CreateWorkHistoryInputSchema | 2 | workHistory | verified_work_histories | durable | VALIDATION_FAILED |  | 15 | 1 | IMPLEMENTED/HIGH |
| API-272 | POST | /api/v1/candidates/work-history/:id/verify-email | candidates | session-required |  | VerifyWorkHistoryEmailInputSchema | 5 | emailChallenge, emailChallengeDelete, workHistory, jobs | verified_work_histories, work_history_email_challenges, work_history_email_challenges | durable | FORBIDDEN, NOT_FOUND, RATE_LIMIT_EXCEEDED, SERVICE_UNAVAILABLE, VALIDATION_FAILED |  | 5 | 1 | IMPLEMENTED/HIGH |
| API-273 | POST | /api/v1/candidates/work-history/:id/references/request | candidates | session-required |  | RequestEmploymentReferenceInputSchema | 4 | reference, referenceDelete, jobs | employment_references, employment_references | durable | FORBIDDEN, NOT_FOUND, SERVICE_UNAVAILABLE |  | 12 | 1 | IMPLEMENTED/HIGH |
| API-274 | GET | /api/v1/references/:refId | references | public |  |  | 2 |  |  | durable | NOT_FOUND |  | 10 | 1 | IMPLEMENTED/HIGH |
| API-275 | POST | /api/v1/candidates/work-history/references/:refId/submit | candidates | session-required | canViewProfile | SubmitEmploymentReferenceInputSchema | 7 | notification, reference, workHistory | notifications, verified_work_histories, employment_references | durable | FORBIDDEN, NOT_FOUND, UNAUTHORIZED |  | 7 | 1 | IMPLEMENTED/HIGH |
| API-276 | GET | /api/v1/candidates/:candidateId/work-history | candidates | public |  |  | 0 |  |  | durable |  |  | 11 | 3 | IMPLEMENTED/HIGH |
| API-277 | GET | /api/v1/candidates/:candidateId/work-history-graph | candidates | public |  | QueryWorkHistoryGraphSchema | 1 |  |  | durable |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-278 | DELETE | /api/v1/candidates/work-history/:id | candidates | session-required |  |  | 1 | workHistoryDelete, jobs | verified_work_histories | durable | FORBIDDEN, NOT_FOUND |  | 2 | 1 | IMPLEMENTED/HIGH |
| API-279 | GET | /api/v1/internal/worker-jobs | internal | public |  |  | 0 | jobs |  | stateless |  |  | 24 | 0 | IMPLEMENTED/HIGH |
| API-280 | POST | /api/v1/billing/checkout * | billing | session-required |  | CreateCheckoutSessionInputSchema | 1 |  |  | durable | CONFLICT, FORBIDDEN, NOT_FOUND, SERVICE_UNAVAILABLE |  | 3 | 1 | IMPLEMENTED/HIGH |
| API-281 | POST | /api/v1/billing/portal * | billing | session-required |  |  | 1 |  |  | durable | NOT_FOUND |  | 1 | 1 | IMPLEMENTED/HIGH |
| API-282 | POST | /api/v1/billing/stripe-webhook * | billing | public-signed-webhook |  |  | 0 |  |  | durable |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-196 | POST | /api/v1/activity/events | activity | session-required |  | RecordActivityEventInputSchema | 3 |  |  | ephemeral |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-197 | GET | /api/v1/activity/events | activity | session-required |  |  | 0 |  |  | ephemeral |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-198 | GET | /api/v1/activity/scores/me | activity | session-required |  |  | 1 |  |  | ephemeral |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-199 | GET | /api/v1/activity/users/:userId/score | activity | session-required | canViewActivity |  | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-200 | POST | /api/v1/activity/recalculate | activity | session-required |  |  | 1 |  |  | ephemeral |  |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-122 | POST | /api/v1/ai/conversations | ai | session-required |  | CreateAIConversationInputSchema | 1 |  |  | ephemeral |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-123 | GET | /api/v1/ai/conversations | ai | session-required |  |  | 0 |  |  | ephemeral |  |  | 1 | 0 | UNKNOWN/LOW |
| API-124 | GET | /api/v1/ai/conversations/:id | ai | session-required |  |  | 1 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-125 | POST | /api/v1/ai/career-assistant/chat | ai | session-required |  | AIChatInputSchema | 9 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-126 | GET | /api/v1/ai/usage | ai | session-required |  |  | 2 |  |  | ephemeral |  |  | 4 | 1 | IMPLEMENTED/HIGH |
| API-185 | POST | /api/v1/alumni/affiliations | alumni | session-required |  | CreateAlumniAffiliationInputSchema | 2 |  |  | ephemeral | CONFLICT, NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-186 | POST | /api/v1/alumni/affiliations/:id/verify | alumni | session-required |  | VerifyAlumniAffiliationInputSchema | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND, VALIDATION_FAILED |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-187 | GET | /api/v1/alumni/affiliations/my | alumni | session-required |  |  | 0 |  |  | ephemeral |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-188 | GET | /api/v1/alumni/institutions/:institutionId/directory | alumni | session-required |  | QueryAlumniDirectoryInputSchema | 2 |  |  | ephemeral | NOT_FOUND, TENANT_ISOLATION_VIOLATION |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-189 | POST | /api/v1/alumni/institutions/:institutionId/groups | alumni | session-required |  | CreateAlumniGroupInputSchema | 2 |  |  | ephemeral | NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-190 | GET | /api/v1/alumni/institutions/:institutionId/groups | alumni | session-required |  |  | 1 |  |  | ephemeral | NOT_FOUND, TENANT_ISOLATION_VIOLATION |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-191 | POST | /api/v1/alumni/groups/:id/join | alumni | session-required |  | JoinAlumniGroupInputSchema | 2 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-192 | GET | /api/v1/alumni/groups/:id/members | alumni | session-required |  |  | 1 |  |  | ephemeral | NOT_FOUND, TENANT_ISOLATION_VIOLATION |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-193 | POST | /api/v1/alumni/mentorship/request | alumni | session-required |  | RequestAlumniMentorshipInputSchema | 3 |  |  | ephemeral | FORBIDDEN |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-194 | POST | /api/v1/alumni/mentorship/:id/respond | alumni | session-required |  | RespondAlumniMentorshipInputSchema | 2 |  |  | ephemeral | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-195 | GET | /api/v1/alumni/mentorship/my | alumni | session-required |  |  | 0 |  |  | ephemeral |  |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-268 | POST | /api/v1/analytics/events | analytics | session-optional |  | RecordAnalyticsEventBatchInputSchema, RecordAnalyticsEventInputSchema | 3 |  |  | ephemeral |  |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-269 | GET | /api/v1/analytics/events | analytics | session-required |  |  | 1 |  |  | ephemeral |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-270 | GET | /api/v1/analytics/kpis | analytics | session-required |  |  | 2 |  |  | ephemeral |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-263 | PUT | /api/v1/jobs/:jobId/draft | jobs | session-required |  | SaveApplicationDraftInputSchema | 2 | applicationDrafts, applicationDrafts |  | durable | CONFLICT, NOT_FOUND |  | 4 | 1 | IMPLEMENTED/HIGH |
| API-264 | GET | /api/v1/jobs/:jobId/draft | jobs | session-required |  |  | 1 | applicationDrafts, applicationDrafts |  | durable | NOT_FOUND |  | 4 | 1 | IMPLEMENTED/HIGH |
| API-265 | DELETE | /api/v1/jobs/:jobId/draft | jobs | session-required |  |  | 1 | applicationDrafts |  | durable | NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-266 | POST | /api/v1/jobs/:jobId/draft/restore | jobs | session-required |  | RestoreApplicationDraftVersionInputSchema | 2 | applicationDrafts, applicationDrafts, applicationDrafts |  | durable | NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-267 | GET | /api/v1/applications/drafts | applications | session-required |  |  | 2 | applicationDrafts, applicationDrafts, applicationDrafts |  | durable | NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-052 | POST | /api/v1/applications/:id/feedback | applications | session-required |  | CreateApplicationFeedbackInputSchema | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND, VALIDATION_FAILED |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-053 | GET | /api/v1/applications/:id/feedback | applications | session-required |  |  | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-054 | POST | /api/v1/applications/:id/feedback/request | applications | session-required |  |  | 2 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-055 | POST | /api/v1/organizations/:orgId/feedback-templates | organizations | session-required |  | CreateFeedbackTemplateInputSchema | 3 |  |  | ephemeral | FORBIDDEN |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-056 | GET | /api/v1/organizations/:orgId/feedback-templates | organizations | session-required |  |  | 2 |  |  | ephemeral | FORBIDDEN |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-057 | GET | /api/v1/feedback/aggregate-insights | feedback | public |  |  | 1 |  |  | ephemeral |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-178 | POST | /api/v1/recruiter/discovery/behavioral/compute | recruiter | session-required |  | ComputeBehavioralProfileInputSchema | 3 |  |  | ephemeral | FORBIDDEN |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-179 | GET | /api/v1/recruiter/discovery/behavioral | recruiter | session-required |  | DiscoverBehavioralTalentQuerySchema | 2 |  |  | ephemeral | FORBIDDEN |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-180 | GET | /api/v1/recruiter/discovery/behavioral/:candidateId | recruiter | session-required |  |  | 2 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-162 | POST | /api/v1/career/transitions | career | session-required |  | RecordCareerTransitionInputSchema | 2 |  |  | ephemeral | NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-163 | GET | /api/v1/career/transitions/my | career | session-required |  |  | 1 |  |  | ephemeral | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-164 | GET | /api/v1/career/benchmarks | career | public |  | QueryCareerBenchmarksQuerySchema | 2 |  |  | ephemeral |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-165 | POST | /api/v1/career/transition-probability | career | public |  | CalculateTransitionProbabilityInputSchema | 1 |  |  | ephemeral |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-166 | GET | /api/v1/career/pathways | career | public |  | CareerProgressionPathwaysQuerySchema | 2 |  |  | ephemeral |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-167 | POST | /api/v1/career/milestones/readiness | career | session-required |  | EvaluateMilestoneReadinessInputSchema | 2 |  |  | stateless | NOT_FOUND |  | 3 | 1 | IMPLEMENTED/HIGH |
| API-091 | GET | /api/v1/challenges | challenges | public |  |  | 1 |  |  | durable |  |  | 4 | 1 | IMPLEMENTED/HIGH |
| API-092 | GET | /api/v1/challenges/:id | challenges | public |  |  | 2 |  |  | durable | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-093 | POST | /api/v1/challenges | challenges | session-required |  | CreateChallengeInputSchema | 2 | challenges |  | durable | CONFLICT, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-094 | POST | /api/v1/challenges/:id/start-session | challenges | session-required |  |  | 2 | challenges |  | durable | NOT_FOUND |  | 5 | 1 | IMPLEMENTED/HIGH |
| API-095 | POST | /api/v1/challenges/:id/submit | challenges | session-required |  | SubmitChallengeSolutionInputSchema | 2 | evidence, challenges | evidence, evidence_skills | durable | NOT_FOUND |  | 5 | 1 | IMPLEMENTED/HIGH |
| API-134 | POST | /api/v1/connections/request | connections | session-required |  | RequestConnectionInputSchema | 2 | connections |  | durable | NOT_FOUND |  | 20 | 1 | IMPLEMENTED/HIGH |
| API-135 | GET | /api/v1/connections | connections | session-required |  |  | 0 |  |  | durable |  |  | 4 | 1 | IMPLEMENTED/HIGH |
| API-136 | GET | /api/v1/connections/status/:targetUserId | connections | session-required |  |  | 1 |  |  | durable |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-137 | POST | /api/v1/connections/:id/respond | connections | session-required |  | RespondConnectionInputSchema | 3 | connections |  | durable | NOT_FOUND |  | 15 | 1 | IMPLEMENTED/HIGH |
| API-138 | POST | /api/v1/connections/:id/withdraw | connections | session-required |  |  | 2 | connections |  | durable | NOT_FOUND |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-139 | DELETE | /api/v1/connections/:id | connections | session-required |  |  | 1 | connections |  | durable | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-087 | GET | /api/v1/reputation/organizations/:organizationId | reputation | public |  |  | 2 |  |  | ephemeral | NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-088 | POST | /api/v1/reputation/organizations/:organizationId/reviews | reputation | session-required |  | SubmitEmployerReviewInputSchema | 4 |  |  | ephemeral | CONFLICT, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-089 | POST | /api/v1/reputation/organizations/:organizationId/metrics | reputation | session-required |  | SubmitEmployerMetricsInputSchema | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-090 | GET | /api/v1/reputation/organizations/:organizationId/reviews | reputation | session-optional |  |  | 2 |  |  | ephemeral | NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-154 | POST | /api/v1/skills/endorsements | skills | session-required |  | CreateSkillEndorsementInputSchema | 2 |  |  | ephemeral | CONFLICT, NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-155 | GET | /api/v1/skills/endorsements/recipients/:recipientId | skills | session-optional | canViewProfile |  | 4 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-156 | DELETE | /api/v1/skills/endorsements/:id | skills | session-required |  |  | 2 |  |  | ephemeral | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-157 | GET | /api/v1/skills/endorsements/my/given | skills | session-required |  |  | 0 |  |  | ephemeral |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-285 | POST | /api/v1/files | files | session-required |  | FileUploadQuerySchema | 2 |  |  | durable | SERVICE_UNAVAILABLE, VALIDATION_FAILED |  | 3 | 1 | IMPLEMENTED/HIGH |
| API-286 | GET | /api/v1/files | files | session-required |  |  | 0 |  |  | durable |  |  | 2 | 1 | UNKNOWN/LOW |
| API-287 | GET | /api/v1/files/:id/url | files | public |  |  | 0 |  |  | durable |  |  | 2 | 1 | IMPLEMENTED/HIGH |
| API-288 | GET | /api/v1/files/:id/content | files | public |  | FileContentQuerySchema | 1 |  |  | durable | FORBIDDEN |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-289 | DELETE | /api/v1/files/:id | files | public |  |  | 1 | files, files |  | durable | SERVICE_UNAVAILABLE |  | 2 | 1 | IMPLEMENTED/HIGH |
| API-207 | GET | /api/v1/gamification/summary | gamification | session-required |  |  | 1 |  |  | ephemeral |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-208 | GET | /api/v1/gamification/transactions | gamification | session-required |  |  | 0 |  |  | ephemeral |  |  | 1 | 0 | UNKNOWN/LOW |
| API-209 | GET | /api/v1/gamification/badges | gamification | session-required |  |  | 0 |  |  | ephemeral |  |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-210 | GET | /api/v1/gamification/leaderboard | gamification | session-required |  | GetLeaderboardQuerySchema | 3 |  |  | ephemeral |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-290 | POST | /api/v1/imports | imports | session-required |  | CreateImportInputSchema | 2 | importBatch | import_batches | durable |  |  | 3 | 1 | IMPLEMENTED/HIGH |
| API-291 | GET | /api/v1/imports | imports | session-required |  |  | 1 |  |  | durable |  |  | 3 | 1 | IMPLEMENTED/HIGH |
| API-292 | GET | /api/v1/imports/templates/:source | imports | session-required |  | ImportTemplateParamsSchema | 1 |  |  | durable |  |  | 1 | 1 | IMPLEMENTED/HIGH |
| API-293 | GET | /api/v1/imports/:id | imports | session-required |  |  | 0 |  |  | durable |  |  | 2 | 1 | UNKNOWN/LOW |
| API-294 | POST | /api/v1/imports/:id/commit | imports | session-required |  | CommitImportInputSchema | 7 | evidence, importBatch, workHistory | evidence, evidence_skills, verified_work_histories, import_batches | durable | NOT_FOUND |  | 2 | 1 | IMPLEMENTED/HIGH |
| API-295 | POST | /api/v1/imports/:id/undo | imports | session-required |  |  | 2 | evidence, evidenceDelete, importBatch, workHistory, workHistoryDelete | evidence, evidence, evidence_skills, verified_work_histories, verified_work_histories, import_batches | durable |  |  | 2 | 1 | IMPLEMENTED/HIGH |
| API-296 | DELETE | /api/v1/imports/:id | imports | session-required |  |  | 1 | importBatchDelete | import_batches | durable | CONFLICT |  | 1 | 1 | IMPLEMENTED/HIGH |
| API-082 | GET | /api/v1/reputation/instructors/:instructorId | reputation | public |  |  | 1 |  |  | ephemeral |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-083 | POST | /api/v1/reputation/instructors/:instructorId/metrics | reputation | session-required |  | SubmitInstructorMetricsInputSchema | 3 |  |  | ephemeral | FORBIDDEN |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-084 | POST | /api/v1/reputation/instructors/:instructorId/endorse | reputation | session-required |  | CreateInstructorEndorsementInputSchema | 3 |  |  | ephemeral | CONFLICT |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-085 | POST | /api/v1/reputation/instructors/:instructorId/reviews | reputation | session-required |  | SubmitInstructorReviewInputSchema | 2 |  |  | ephemeral | FORBIDDEN |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-086 | POST | /api/v1/reputation/instructors/recompute | reputation | session-required |  |  | 2 |  |  | ephemeral |  |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-063 | POST | /api/v1/interviews/questions | interviews | session-required |  | CreateInterviewQuestionInputSchema | 3 | interviews |  | durable | FORBIDDEN |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-064 | GET | /api/v1/interviews/questions | interviews | session-required | requireInterviewPanel, requireInterviewParticipant |  | 3 |  |  | durable | FORBIDDEN, VALIDATION_FAILED |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-065 | POST | /api/v1/interviews/assessments | interviews | session-required |  | ScheduleInterviewAssessmentInputSchema | 3 | interviews |  | durable | FORBIDDEN, NOT_FOUND, VALIDATION_FAILED |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-066 | GET | /api/v1/interviews/assessments/:id | interviews | session-required | requireInterviewParticipant |  | 1 |  |  | durable | NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-067 | POST | /api/v1/interviews/assessments/:id/join | interviews | session-required | requireInterviewParticipant |  | 2 | interviews |  | durable | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-068 | POST | /api/v1/interviews/assessments/:id/consent | interviews | session-required | requireInterviewParticipant | SetRecordingConsentInputSchema | 2 | interviews |  | durable | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-069 | POST | /api/v1/interviews/assessments/:id/end | interviews | session-required | requireInterviewPanel |  | 2 | interviews |  | durable | NOT_FOUND, VALIDATION_FAILED |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-070 | POST | /api/v1/interviews/assessments/:id/code | interviews | session-required | requireInterviewParticipant | ExecuteInterviewCodeInputSchema | 2 |  |  | stateless | NOT_FOUND, SERVICE_UNAVAILABLE |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-071 | POST | /api/v1/interviews/assessments/:id/scorecard | interviews | session-required | canTransitionApplication, requireInterviewPanel | SubmitInterviewScorecardInputSchema | 3 | application, interviews | job_applications, application_evidence | durable | FORBIDDEN, NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-072 | POST | /api/v1/interviews/assessments/:id/scorecard/compensate | interviews | session-required | requireInterviewPanel | CompensateInterviewScorecardInputSchema | 2 | interviews |  | durable | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-073 | GET | /api/v1/interviews/assessments/:id/scorecards | interviews | session-required | requireInterviewParticipant |  | 1 |  |  | durable | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-074 | POST | /api/v1/interviews/assessments/:id/ai-feedback | interviews | session-required | requireInterviewPanel |  | 2 | interviews |  | durable | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-075 | POST | /api/v1/interviews/assessments/:id/review | interviews | session-required | requireInterviewPanel |  | 2 | interviews |  | durable | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-035 | POST | /api/v1/job-templates | job-templates | session-required |  | CreateJobTemplateInputSchema | 3 |  |  | ephemeral | FORBIDDEN, VALIDATION_FAILED |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-036 | GET | /api/v1/job-templates | job-templates | session-required |  |  | 2 |  |  | ephemeral | FORBIDDEN |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-037 | GET | /api/v1/job-templates/:id | job-templates | session-required |  |  | 2 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-038 | PATCH | /api/v1/job-templates/:id | job-templates | session-required |  | UpdateJobTemplateInputSchema | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND, VALIDATION_FAILED |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-039 | DELETE | /api/v1/job-templates/:id | job-templates | session-required |  |  | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-040 | POST | /api/v1/job-templates/:id/instantiate | job-templates | session-required |  | InstantiateJobFromTemplateInputSchema | 3 | job | jobs, job_skills | ephemeral | FORBIDDEN, NOT_FOUND, VALIDATION_FAILED |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-041 | POST | /api/v1/jobs/:id/save-as-template | jobs | session-required |  | SaveJobAsTemplateInputSchema | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-168 | POST | /api/v1/learning/impact/outcomes | learning | session-required |  | RecordLearningOutcomeInputSchema | 2 |  |  | ephemeral | CONFLICT, FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-169 | GET | /api/v1/learning/impact/courses/:courseId | learning | public |  | QueryLearningImpactInputSchema | 2 |  |  | ephemeral |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-170 | POST | /api/v1/learning/impact/courses/:courseId/compute | learning | session-required |  | ComputeLearningImpactInputSchema | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-171 | GET | /api/v1/learning/impact/dashboard | learning | public |  | LearningImpactDashboardQuerySchema | 2 |  |  | ephemeral |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-117 | GET | /api/v1/notifications | notifications | session-required |  |  | 1 |  |  | durable | NOT_FOUND |  | 18 | 1 | IMPLEMENTED/HIGH |
| API-118 | GET | /api/v1/notifications/summary | notifications | session-required |  |  | 0 |  |  | durable |  |  | 4 | 1 | IMPLEMENTED/HIGH |
| API-119 | POST | /api/v1/notifications/mark-read | notifications | session-required |  | MarkNotificationsReadInputSchema | 3 | notification | notifications | durable | NOT_FOUND |  | 4 | 1 | IMPLEMENTED/HIGH |
| API-120 | GET | /api/v1/notifications/preferences | notifications | session-required |  |  | 2 |  |  | durable | NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-121 | PATCH | /api/v1/notifications/preferences | notifications | session-required |  | UpdateNotificationPreferencesInputSchema | 2 | notificationPreferences | notification_preferences | durable | NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-026 | POST | /api/v1/organizations | organizations | session-required |  | CreateOrganizationInputSchema | 2 | membership, organization | organizations, org_memberships | durable | CONFLICT, FORBIDDEN |  | 55 | 1 | IMPLEMENTED/HIGH |
| API-027 | GET | /api/v1/organizations/mine | organizations | session-required |  |  | 1 |  |  | durable |  |  | 2 | 2 | IMPLEMENTED/HIGH |
| API-028 | GET | /api/v1/organizations/:id/jobs | organizations | session-required |  |  | 1 |  |  | durable | FORBIDDEN, NOT_FOUND |  | 3 | 2 | IMPLEMENTED/HIGH |
| API-029 | GET | /api/v1/organizations/:id | organizations | public |  |  | 1 |  |  | durable | NOT_FOUND |  | 6 | 0 | IMPLEMENTED/HIGH |
| API-030 | POST | /api/v1/organizations/:id/members | organizations | session-required |  | AddOrganizationMemberInputSchema | 2 | membership | org_memberships | durable | CONFLICT, FORBIDDEN, NOT_FOUND |  | 12 | 0 | IMPLEMENTED/HIGH |
| API-201 | POST | /api/v1/portfolio/projects | portfolio | session-required |  | CreatePortfolioProjectInputSchema | 2 | portfolio |  | durable |  |  | 7 | 1 | IMPLEMENTED/HIGH |
| API-202 | GET | /api/v1/portfolio/projects | portfolio | session-required |  |  | 0 |  |  | durable |  |  | 4 | 1 | UNKNOWN/LOW |
| API-203 | GET | /api/v1/portfolio/projects/:id | portfolio | session-optional | canViewPortfolioProject |  | 3 |  |  | durable | FORBIDDEN, NOT_FOUND |  | 6 | 0 | IMPLEMENTED/HIGH |
| API-204 | PATCH | /api/v1/portfolio/projects/:id | portfolio | session-required |  | UpdatePortfolioProjectInputSchema | 3 | portfolio |  | durable | FORBIDDEN, NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-205 | DELETE | /api/v1/portfolio/projects/:id | portfolio | session-required |  |  | 1 | portfolio |  | durable | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-206 | GET | /api/v1/portfolio/showcase/:targetUserId | portfolio | session-optional | canViewPortfolioProject |  | 2 |  |  | durable |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-148 | POST | /api/v1/referrals/requests | referrals | session-required |  | CreateReferralRequestInputSchema | 3 |  |  | ephemeral | NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-149 | GET | /api/v1/referrals/requests/incoming | referrals | session-required |  |  | 0 |  |  | ephemeral |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-150 | GET | /api/v1/referrals/requests/outgoing | referrals | session-required |  |  | 0 |  |  | ephemeral |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-151 | GET | /api/v1/referrals/requests/:id | referrals | session-required |  |  | 2 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-152 | POST | /api/v1/referrals/requests/:id/respond | referrals | session-required |  | RespondReferralRequestInputSchema | 2 | application | job_applications, application_evidence | ephemeral | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-153 | GET | /api/v1/referrals/outcomes | referrals | session-required |  |  | 2 |  |  | ephemeral | FORBIDDEN |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-076 | POST | /api/v1/reputation/signals | reputation | session-required |  | AddReputationSignalInputSchema | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-077 | GET | /api/v1/reputation/users/:userId | reputation | session-required |  |  | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-078 | GET | /api/v1/reputation/my/signals | reputation | session-required |  |  | 0 |  |  | ephemeral |  |  | 3 | 0 | UNKNOWN/LOW |
| API-079 | POST | /api/v1/reputation/recovery | reputation | session-required |  | StartRecoveryPlanInputSchema | 2 |  |  | ephemeral | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-080 | POST | /api/v1/reputation/recovery/:planId/tasks/:taskId/complete | reputation | session-required |  |  | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-081 | POST | /api/v1/reputation/recalculate-all | reputation | session-required |  |  | 3 |  |  | ephemeral | FORBIDDEN |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-127 | POST | /api/v1/resumes | resumes | session-required |  | CreateResumeInputSchema | 1 | resumes |  | durable |  |  | 9 | 1 | IMPLEMENTED/HIGH |
| API-128 | GET | /api/v1/resumes | resumes | session-required |  |  | 0 |  |  | durable |  |  | 14 | 1 | UNKNOWN/LOW |
| API-129 | GET | /api/v1/resumes/:id | resumes | session-required |  |  | 1 |  |  | durable | NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-130 | PATCH | /api/v1/resumes/:id | resumes | session-required |  | UpdateResumeInputSchema | 2 | resumes |  | durable | NOT_FOUND |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-131 | POST | /api/v1/resumes/:id/export | resumes | session-required |  | ExportResumeInputSchema | 2 | resumes |  | durable | NOT_FOUND |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-132 | GET | /api/v1/resumes/:id/exports | resumes | session-required |  |  | 1 |  |  | durable | NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-133 | DELETE | /api/v1/resumes/exports/:exportId | resumes | session-required |  |  | 2 | resumes |  | durable | NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-042 | POST | /api/v1/salaries/reports | salaries | session-required |  | SubmitSalaryReportInputSchema | 2 | salaries |  | durable | FORBIDDEN, RATE_LIMIT_EXCEEDED |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-043 | GET | /api/v1/salaries/reports/my | salaries | session-required |  |  | 0 |  |  | durable |  |  | 3 | 0 | UNKNOWN/LOW |
| API-044 | DELETE | /api/v1/salaries/reports/:id | salaries | session-required |  |  | 2 | salaries |  | durable | NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-045 | GET | /api/v1/salaries/benchmarks | salaries | public |  | SalaryBenchmarkQuerySchema | 1 |  |  | durable |  |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-046 | GET | /api/v1/salaries/company/:companyName | salaries | public |  |  | 1 | salaries |  | durable |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-252 | POST | /api/v1/jobs/saved-searches | jobs | session-required |  | CreateSavedSearchInputSchema | 1 | savedSearches, savedSearches |  | durable |  |  | 5 | 0 | IMPLEMENTED/HIGH |
| API-253 | GET | /api/v1/jobs/saved-searches | jobs | session-required |  |  | 0 | savedSearches |  | durable |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-254 | GET | /api/v1/jobs/saved-searches/:id | jobs | session-required |  |  | 1 | savedSearches |  | durable | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-255 | PATCH | /api/v1/jobs/saved-searches/:id | jobs | session-required |  | UpdateSavedSearchInputSchema | 2 | savedSearches, savedSearches |  | durable | FORBIDDEN, NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-256 | DELETE | /api/v1/jobs/saved-searches/:id | jobs | session-required |  |  | 1 | savedSearches, savedSearches |  | durable | FORBIDDEN, NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-257 | POST | /api/v1/jobs/saved-searches/:id/run | jobs | session-required |  |  | 2 | savedSearches |  | durable | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-258 | GET | /api/v1/jobs/alerts | jobs | session-required |  |  | 0 | jobAlerts |  | durable |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-259 | PATCH | /api/v1/jobs/alerts/:id/read | jobs | session-required |  |  | 0 | jobAlerts |  | durable |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-260 | POST | /api/v1/jobs/:id/save | jobs | session-required |  |  | 1 | savedJobs |  | durable | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-261 | DELETE | /api/v1/jobs/:id/save | jobs | session-required |  |  | 0 | savedJobs |  | durable |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-262 | GET | /api/v1/jobs/saved | jobs | session-required |  |  | 0 | savedJobs |  | durable |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-237 | GET | /api/v1/search | search | session-optional | canViewPortfolioProject, canViewProfile | SearchQueryInputSchema | 7 |  |  | stateless |  |  | 6 | 1 | IMPLEMENTED/HIGH |
| API-238 | GET | /api/v1/search/autocomplete | search | session-optional | canViewProfile | AutocompleteQueryInputSchema | 2 |  |  | stateless |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-239 | GET | /api/v1/search/commands | search | session-optional |  |  | 1 |  |  | stateless |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-240 | GET | /api/v1/search/history | search | session-required |  |  | 0 |  |  | ephemeral |  |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-241 | DELETE | /api/v1/search/history | search | session-required |  | ClearSearchHistoryInputSchema | 0 |  |  | ephemeral |  |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-158 | GET | /api/v1/skills/forecast/top-growth | skills | public |  | TopEmergingSkillsQuerySchema | 2 |  |  | ephemeral |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-159 | POST | /api/v1/skills/:skillId/market-signals | skills | session-required |  | RecordSkillMarketSignalInputSchema | 3 |  |  | ephemeral | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-160 | GET | /api/v1/skills/:skillId/forecast | skills | public |  | QuerySkillForecastInputSchema | 2 |  |  | ephemeral | NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-161 | POST | /api/v1/skills/:skillId/forecast/generate | skills | session-required |  | GenerateSkillForecastInputSchema | 2 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-058 | POST | /api/v1/skills/freshness | skills | session-required |  | RegisterSkillFreshnessInputSchema | 2 | skillFreshness |  | durable | NOT_FOUND, VALIDATION_FAILED |  | 7 | 1 | IMPLEMENTED/HIGH |
| API-059 | GET | /api/v1/skills/freshness/my | skills | session-required |  |  | 1 |  |  | durable | NOT_FOUND |  | 3 | 2 | IMPLEMENTED/HIGH |
| API-060 | GET | /api/v1/candidates/:candidateProfileId/skills/freshness | candidates | session-required |  |  | 2 |  |  | durable | FORBIDDEN, NOT_FOUND |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-061 | POST | /api/v1/skills/:skillId/reverify | skills | session-required |  | ReverifySkillInputSchema | 3 | skillFreshness |  | durable | NOT_FOUND, VALIDATION_FAILED |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-062 | POST | /api/v1/skills/freshness/refresh-all | skills | session-required |  |  | 3 | skillFreshness, skillFreshness |  | durable | FORBIDDEN |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-297 | GET | /api/v1/skills/profile/me | skills | session-required |  |  | 1 | careerGoals |  | durable |  |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-298 | GET | /api/v1/goals/mine | goals | session-required |  |  | 0 |  |  | durable |  |  | 2 | 2 | UNKNOWN/LOW |
| API-299 | PUT | /api/v1/goals/mine | goals | session-required |  | SetCareerGoalInputSchema | 1 | careerGoals |  | durable |  |  | 3 | 1 | IMPLEMENTED/HIGH |
| API-300 | DELETE | /api/v1/goals/mine | goals | session-required |  |  | 0 | careerGoals |  | durable |  |  | 2 | 1 | IMPLEMENTED/HIGH |
| API-301 | GET | /api/v1/jobs/:id/match | jobs | session-required |  |  | 2 |  |  | durable | NOT_FOUND |  | 2 | 1 | IMPLEMENTED/HIGH |
| API-172 | POST | /api/v1/recruiter/talent-pools | recruiter | session-required |  | CreateTalentPoolInputSchema | 1 |  |  | ephemeral |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-173 | GET | /api/v1/recruiter/talent-pools | recruiter | session-required |  |  | 0 |  |  | ephemeral |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-174 | GET | /api/v1/recruiter/talent-pools/:poolId | recruiter | session-required |  |  | 2 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-175 | POST | /api/v1/recruiter/talent-pools/:poolId/members | recruiter | session-required | canViewProfile | AddPoolMemberInputSchema | 4 |  |  | ephemeral | CONFLICT, FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-176 | PATCH | /api/v1/recruiter/talent-pools/:poolId/members/:memberId | recruiter | session-required |  | UpdatePoolMemberStatusInputSchema | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-177 | GET | /api/v1/recruiter/talent-pools/:poolId/intelligence | recruiter | session-required |  | QueryPoolIntelligenceInputSchema | 3 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-181 | POST | /api/v1/recruiter/talent-segmentation/classify | recruiter | session-required |  | ClassifyCandidateInputSchema | 3 |  |  | ephemeral | FORBIDDEN |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-182 | GET | /api/v1/recruiter/talent-segmentation/segments | recruiter | session-required |  | QuerySegmentDistributionInputSchema | 2 |  |  | ephemeral | FORBIDDEN |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-183 | GET | /api/v1/recruiter/talent-segmentation/candidates | recruiter | session-required |  | FilterSegmentedTalentQuerySchema | 2 |  |  | ephemeral | FORBIDDEN |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-184 | GET | /api/v1/recruiter/talent-segmentation/candidates/:candidateId | recruiter | session-required |  |  | 2 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-140 | POST | /api/v1/networking/warm-intros/preferences | networking | session-required |  | UpdateWarmIntroPreferencesInputSchema | 0 |  |  | ephemeral |  |  | 4 | 0 | IMPLEMENTED/HIGH |
| API-141 | GET | /api/v1/networking/warm-intros/preferences | networking | session-required |  |  | 0 |  |  | ephemeral |  |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-142 | GET | /api/v1/networking/warm-intros/paths | networking | session-required |  |  | 2 |  |  | ephemeral | VALIDATION_FAILED |  | 3 | 0 | IMPLEMENTED/HIGH |
| API-143 | POST | /api/v1/networking/warm-intros/requests | networking | session-required |  | CreateWarmIntroRequestInputSchema | 1 |  |  | ephemeral |  |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-144 | GET | /api/v1/networking/warm-intros/requests/incoming | networking | session-required |  |  | 0 |  |  | ephemeral |  |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-145 | GET | /api/v1/networking/warm-intros/requests/outgoing | networking | session-required |  |  | 0 |  |  | ephemeral |  |  | 1 | 0 | IMPLEMENTED/HIGH |
| API-146 | GET | /api/v1/networking/warm-intros/requests/:id | networking | session-required |  |  | 2 |  |  | ephemeral | FORBIDDEN, NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |
| API-147 | POST | /api/v1/networking/warm-intros/requests/:id/respond | networking | session-required |  | RespondWarmIntroRequestInputSchema | 2 |  |  | ephemeral | NOT_FOUND |  | 2 | 0 | IMPLEMENTED/HIGH |

Purpose text, line ranges and the full evidence record per endpoint are in the graph JSON. Request and response shapes live in `packages/contracts/src/index.ts` (148 exported schemas); the static scan links a route to a schema only when the handler calls `Schema.parse/safeParse`, so response shapes are **not** mapped (handlers build responses inline).

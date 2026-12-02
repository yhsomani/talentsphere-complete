/**
 * What account erasure does to every table that holds a person's id (GAP-231).
 * `tests/pg/erasure-completeness.test.ts` finds those tables in the migrated
 * schema, so a new one fails the test until it is classified here.
 *
 * - erased: the test seeds a row, erases through the API, and the row is gone.
 * - retained: the test seeds a row and it survives. `decided: true` means the
 *   reason is in the code or an ADR; `decided: false` means the behaviour was
 *   observed and nobody has recorded a decision (owner to confirm, R-09b).
 * - not-written: no code under apps/api/src or packages/domain/src reads or
 *   writes the table, so it cannot hold real rows (its module is in memory or
 *   parked, ADR-042). The test checks this by scanning the source, so adding
 *   SQL for the table forces a new classification.
 * - unverified: the app does write the table but the test could not seed it.
 *   "Erasure is complete" stays a partial claim until this list is empty.
 */
export type ErasureState = 'erased' | 'retained' | 'not-written' | 'unverified';

export interface ErasureEntry {
  state: ErasureState;
  decided?: boolean;
  note?: string;
}

export const ERASURE_LEDGER: Record<string, ErasureEntry> = {
  activity_events: { state: 'not-written' },
  admin_audit_logs: {
    state: 'retained',
    decided: true,
    note: 'Admin and account-security audit rows keep the opaque account id and the event only (ADR-037, GAP-005); the retention period is an owner decision (D3, R-09b).',
  },
  ai_conversations: { state: 'not-written' },
  ai_usage_meters: { state: 'not-written' },
  alumni_affiliations: { state: 'not-written' },
  alumni_group_members: { state: 'not-written' },
  alumni_groups: { state: 'not-written' },
  alumni_mentorship: { state: 'not-written' },
  analytics_events: { state: 'not-written' },
  application_drafts: { state: 'erased' },
  application_feedback: { state: 'not-written' },
  assessment_sessions: { state: 'erased' },
  audit_logs: { state: 'not-written' },
  behavioral_talent_profiles: { state: 'not-written' },
  billing_events: { state: 'erased' },
  candidate_segmentations: { state: 'not-written' },
  career_goals: { state: 'erased' },
  career_milestone_evaluations: { state: 'not-written' },
  career_transitions: { state: 'not-written' },
  certificate_revocations: {
    state: 'retained',
    decided: false,
    note: 'Observed kept: records which administrator revoked a certificate. No decision recorded; owner to confirm (R-09b).',
  },
  challenge_submissions: {
    state: 'unverified',
    note: 'Generic seed refused (check constraint); not exercised.',
  },
  connections: {
    state: 'unverified',
    note: 'Generic seed refused (no-self-connection check); erasure removes them via storage.connections.eraseUser (read in code), not exercised here.',
  },
  contribution_scores: { state: 'not-written' },
  course_certificates: {
    state: 'retained',
    decided: true,
    note: 'Stays verifiable with its enrollment link nulled (migration 00062, packages/domain/src/lms.ts); holds the user id and certificate number.',
  },
  course_enrollments: { state: 'erased' },
  courses: {
    state: 'retained',
    decided: false,
    note: 'Observed kept: a course the person authored. No decision recorded; owner to confirm (R-09b).',
  },
  data_erasure_requests: {
    state: 'retained',
    decided: true,
    note: 'The record of the erasure itself (ADR-024): opaque ids, dates and the anonymised hash.',
  },
  data_export_requests: { state: 'erased' },
  employer_reviews: { state: 'not-written' },
  employment_references: {
    state: 'unverified',
    note: 'Generic seed refused (check constraint); deleted with the work history (read in code), not exercised here.',
  },
  entitlements: { state: 'erased' },
  evidence: {
    state: 'unverified',
    note: 'Generic seed refused (not-null column); deleted by the core erasure step (read in code), not exercised here.',
  },
  files: {
    state: 'unverified',
    note: 'Generic seed refused (not-null column); covered by tests/pg/files.test.ts and tests/integration/erasure-file-failure.test.ts.',
  },
  import_batches: {
    state: 'unverified',
    note: 'Generic seed refused (check constraint); erased through importBatchesDeleteForOwner (read in code), not exercised here.',
  },
  instructor_endorsements: { state: 'not-written' },
  instructor_reputation_breakdown: { state: 'not-written' },
  interview_assessments: { state: 'not-written' },
  interview_questions: { state: 'not-written' },
  interview_scorecards: { state: 'not-written' },
  invoices: { state: 'erased' },
  job_alerts: { state: 'erased' },
  job_applications: {
    state: 'retained',
    decided: true,
    note: "Kept as the employer's minimal pipeline record: open applications are withdrawn, the cover letter is blanked and attached evidence is cleared (server.ts, eraseAccount).",
  },
  job_templates: { state: 'not-written' },
  learning_outcomes: { state: 'not-written' },
  memberships: { state: 'not-written' },
  messages: { state: 'erased' },
  moderation_appeals: {
    state: 'retained',
    decided: false,
    note: 'Observed kept: records which moderator reviewed an appeal. No decision recorded; owner to confirm (R-09b).',
  },
  moderation_reports: {
    state: 'unverified',
    note: 'Generic seed refused (check constraint); not exercised.',
  },
  notification_preferences: {
    state: 'retained',
    decided: false,
    note: 'Observed kept: delivery preferences keyed by user id, no free text. No decision recorded; owner to confirm.',
  },
  notifications: {
    state: 'unverified',
    note: 'Generic seed refused (check constraint); erased through notificationsDeleteForRecipient (read in code), not exercised here.',
  },
  org_memberships: {
    state: 'retained',
    decided: false,
    note: 'Observed kept: the link between the opaque user id, an organization and a role, so an employer still lists the deactivated member. No decision recorded; owner to confirm whether memberships should also be removed.',
  },
  organization_members: { state: 'not-written' },
  organization_memberships: { state: 'not-written' },
  password_reset_tokens: {
    state: 'unverified',
    note: 'Generic seed refused (check constraint); erased through passwordResets.eraseUser (read in code), not exercised here.',
  },
  platform_config: { state: 'not-written' },
  portfolio_projects: { state: 'erased' },
  profiles: {
    state: 'retained',
    decided: true,
    note: 'Anonymised in place by the core erasure step: name and free text are cleared and the row keeps the account id (server.ts, eraseAccount).',
  },
  referral_outcomes: { state: 'not-written' },
  referral_requests: { state: 'not-written' },
  reputation_history: { state: 'not-written' },
  reputation_recovery_plans: { state: 'not-written' },
  reputation_scores: { state: 'not-written' },
  reputation_signals: { state: 'not-written' },
  resume_exports: {
    state: 'unverified',
    note: 'Generic seed refused (check constraint); erased with the resumes (read in code), not exercised here.',
  },
  resumes: { state: 'erased' },
  revoked_sessions: {
    state: 'retained',
    decided: true,
    note: "Keeps the erased account's old session tokens revoked.",
  },
  salary_reports: { state: 'not-written' },
  saved_jobs: { state: 'erased' },
  saved_searches: { state: 'erased' },
  search_history: { state: 'not-written' },
  skill_endorsements: { state: 'not-written' },
  skill_freshness: {
    state: 'unverified',
    note: 'Generic seed refused (check constraint); not exercised.',
  },
  skill_freshness_history: {
    state: 'retained',
    decided: false,
    note: 'Observed kept: freshness scores and dates keyed to the person. No decision recorded; owner to confirm (R-09b).',
  },
  skill_signals: {
    state: 'unverified',
    note: 'Generic seed refused (check constraint); not exercised.',
  },
  stripe_customers: { state: 'erased' },
  subscriptions: {
    state: 'unverified',
    note: 'Generic seed refused (check constraint); billing erasure removes them (read in code), not exercised here.',
  },
  talent_pool_members: { state: 'not-written' },
  talent_pools: { state: 'not-written' },
  thread_participants: { state: 'erased' },
  user_badges: { state: 'not-written' },
  user_gamification_profiles: { state: 'not-written' },
  user_settings: { state: 'erased' },
  verified_work_histories: { state: 'erased' },
  warm_introduction_preferences: { state: 'not-written' },
  warm_introduction_requests: { state: 'not-written' },
  xp_transactions: { state: 'not-written' },
};

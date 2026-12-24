-- ============================================================================
-- Migration: 00071_foreign_key_indexes.sql
-- Description: Owner-approved 2026-12-24 (ADR-056): an index for each foreign key
--              without one on a table the product writes (GAP-028). Without it,
--              deleting the row a key points at reads the whole table. No data
--              changes.
--
-- The migration runner applies a file in one transaction, so the indexes are not
-- built CONCURRENTLY: writes to these tables wait until the file is done. Apply it
-- when few people use the product. Code from before it works with the indexes.
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_assessment_sessions_challenge_id
  ON public.assessment_sessions (challenge_id);
CREATE INDEX IF NOT EXISTS idx_certificate_revocations_revoked_by
  ON public.certificate_revocations (revoked_by);
CREATE INDEX IF NOT EXISTS idx_challenge_submissions_challenge_id
  ON public.challenge_submissions (challenge_id);
CREATE INDEX IF NOT EXISTS idx_challenge_submissions_session_id
  ON public.challenge_submissions (session_id);
CREATE INDEX IF NOT EXISTS idx_course_certificates_course_id
  ON public.course_certificates (course_id);
CREATE INDEX IF NOT EXISTS idx_course_certificates_evidence_id
  ON public.course_certificates (evidence_id);
CREATE INDEX IF NOT EXISTS idx_course_certificates_user_id
  ON public.course_certificates (user_id);
CREATE INDEX IF NOT EXISTS idx_interview_assessments_application_id
  ON public.interview_assessments (application_id);
CREATE INDEX IF NOT EXISTS idx_interview_assessments_interviewer_user_id
  ON public.interview_assessments (interviewer_user_id);
CREATE INDEX IF NOT EXISTS idx_interview_questions_created_by_user_id
  ON public.interview_questions (created_by_user_id);
CREATE INDEX IF NOT EXISTS idx_interview_scorecards_interviewer_user_id
  ON public.interview_scorecards (interviewer_user_id);
CREATE INDEX IF NOT EXISTS idx_interview_scorecards_parent_scorecard_id
  ON public.interview_scorecards (parent_scorecard_id);
CREATE INDEX IF NOT EXISTS idx_invoices_subscription_id
  ON public.invoices (subscription_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_lesson_id
  ON public.lesson_progress (lesson_id);
CREATE INDEX IF NOT EXISTS idx_moderation_appeals_reviewed_by
  ON public.moderation_appeals (reviewed_by);
CREATE INDEX IF NOT EXISTS idx_moderation_reports_resolved_by
  ON public.moderation_reports (resolved_by);
CREATE INDEX IF NOT EXISTS idx_portfolio_project_evidence_evidence_id
  ON public.portfolio_project_evidence (evidence_id);
CREATE INDEX IF NOT EXISTS idx_revoked_sessions_user_id
  ON public.revoked_sessions (user_id);
CREATE INDEX IF NOT EXISTS idx_saved_jobs_job_id
  ON public.saved_jobs (job_id);

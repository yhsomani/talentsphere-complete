-- ============================================================================
-- Migration: 00069_identity_keys_and_profile_owned_rls.sql
-- Description: Owner-approved 2026-12-24 (ADR-055): GAP-022, GAP-027, GAP-214
--              and the access rules of GAP-023. No row is read into the app,
--              changed or deleted.
--
-- If a row already points at an account that does not exist, ADD CONSTRAINT
-- fails and the runner rolls the whole file back. That is intended: such a row
-- has to be looked at by a person. The queries are in docs/engineering/DATABASE.md.
-- ============================================================================

-- 1. These columns hold account ids (GAP-022). Accounts are erased in place and
--    never deleted, so a delete is refused rather than passed on: it would take
--    the profile, and with it a person's applications and evidence.
--    job_applications.referral_id stays without a key: referrals (F-142) are
--    kept in memory only, so there is no row it could point at.
ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_user_id_fkey;
ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE RESTRICT;

ALTER TABLE public.org_memberships
  DROP CONSTRAINT IF EXISTS org_memberships_user_id_fkey;
ALTER TABLE public.org_memberships
  ADD CONSTRAINT org_memberships_user_id_fkey
  FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE RESTRICT;

ALTER TABLE public.evidence
  DROP CONSTRAINT IF EXISTS evidence_verified_by_fkey;
ALTER TABLE public.evidence
  ADD CONSTRAINT evidence_verified_by_fkey
  FOREIGN KEY (verified_by) REFERENCES public.users(id) ON DELETE RESTRICT;
CREATE INDEX IF NOT EXISTS idx_evidence_verified_by
  ON public.evidence (verified_by) WHERE verified_by IS NOT NULL;

-- 2. An organization that has jobs cannot be deleted (GAP-027). Before, the
--    delete went on to its jobs and from there to candidates' applications.
ALTER TABLE public.jobs
  DROP CONSTRAINT IF EXISTS jobs_org_id_fkey;
ALTER TABLE public.jobs
  ADD CONSTRAINT jobs_org_id_fkey
  FOREIGN KEY (org_id) REFERENCES public.organizations(id) ON DELETE RESTRICT;

-- 3. The policies of 00005 and 00025 compared auth.uid(), an account id, with
--    columns that hold profile ids, so they matched nobody (GAP-214, GAP-023).
--    The read rules now go through profiles.user_id, as in 00047. The write
--    rules are removed, not corrected: a corrected one would let a person set
--    the freshness of their own skills, enrol themselves or mark lessons as
--    done. Only the API writes these tables, and it does not use these rules.
DROP POLICY IF EXISTS candidate_view_own_freshness ON public.skill_freshness;
CREATE POLICY candidate_view_own_freshness ON public.skill_freshness
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = skill_freshness.candidate_id AND p.user_id = auth.uid()
  ));
DROP POLICY IF EXISTS candidate_manage_own_freshness ON public.skill_freshness;

DROP POLICY IF EXISTS candidate_view_freshness_history ON public.skill_freshness_history;
CREATE POLICY candidate_view_freshness_history ON public.skill_freshness_history
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = skill_freshness_history.candidate_id AND p.user_id = auth.uid()
  ));

DROP POLICY IF EXISTS courses_select_policy ON public.courses;
CREATE POLICY courses_select_policy ON public.courses
  FOR SELECT USING (
    status = 'published' OR
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = courses.instructor_id AND p.user_id = auth.uid()
    )
  );
DROP POLICY IF EXISTS courses_insert_policy ON public.courses;
DROP POLICY IF EXISTS courses_update_policy ON public.courses;

DROP POLICY IF EXISTS course_modules_select_policy ON public.course_modules;
CREATE POLICY course_modules_select_policy ON public.course_modules
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.courses c
      LEFT JOIN public.profiles p ON p.id = c.instructor_id AND p.user_id = auth.uid()
      WHERE c.id = course_modules.course_id
        AND (c.status = 'published' OR p.id IS NOT NULL)
    )
  );
DROP POLICY IF EXISTS course_modules_write_policy ON public.course_modules;

DROP POLICY IF EXISTS lessons_select_policy ON public.lessons;
CREATE POLICY lessons_select_policy ON public.lessons
  FOR SELECT USING (
    is_free_preview = TRUE OR
    EXISTS (
      SELECT 1 FROM public.course_modules m
      JOIN public.courses c ON c.id = m.course_id
      JOIN public.profiles p ON p.user_id = auth.uid()
      LEFT JOIN public.course_enrollments e ON e.course_id = c.id AND e.user_id = p.id
      WHERE m.id = lessons.module_id
        AND (c.instructor_id = p.id OR e.id IS NOT NULL)
    )
  );

DROP POLICY IF EXISTS course_enrollments_select_policy ON public.course_enrollments;
CREATE POLICY course_enrollments_select_policy ON public.course_enrollments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.user_id = auth.uid()
        AND (
          p.id = course_enrollments.user_id OR
          EXISTS (
            SELECT 1 FROM public.courses c
            WHERE c.id = course_enrollments.course_id AND c.instructor_id = p.id
          )
        )
    )
  );
DROP POLICY IF EXISTS course_enrollments_insert_policy ON public.course_enrollments;

DROP POLICY IF EXISTS lesson_progress_all_policy ON public.lesson_progress;
DROP POLICY IF EXISTS lesson_progress_select_policy ON public.lesson_progress;
CREATE POLICY lesson_progress_select_policy ON public.lesson_progress
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.course_enrollments e
      JOIN public.profiles p ON p.id = e.user_id
      WHERE e.id = lesson_progress.enrollment_id AND p.user_id = auth.uid()
    )
  );

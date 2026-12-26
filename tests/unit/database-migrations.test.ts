import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

describe('Schema content authority (E-04, E-05) — SQL text assertions, does NOT execute SQL', () => {
  const migrationsDir = path.resolve('supabase/migrations');
  const migrationFile = path.join(migrationsDir, '00001_core_schema.sql');

  it('contains the foundational migration file', () => {
    expect(fs.existsSync(migrationFile)).toBe(true);
  });

  it('defines the required canonical core tables', () => {
    const sql = fs.readFileSync(migrationFile, 'utf8');
    const requiredTables = [
      'public.users',
      'public.profiles',
      'public.evidence',
      'public.organizations',
      'public.org_memberships',
      'public.jobs',
      'public.job_applications',
      'public.audit_logs',
      'public.feature_flags',
    ];

    for (const table of requiredTables) {
      expect(sql).toContain(`CREATE TABLE IF NOT EXISTS ${table}`);
    }
  });

  it('enforces RLS enablement across all core tables', () => {
    const sql = fs.readFileSync(migrationFile, 'utf8');
    const requiredRlsTables = [
      'public.users',
      'public.profiles',
      'public.evidence',
      'public.organizations',
      'public.org_memberships',
      'public.jobs',
      'public.job_applications',
      'public.audit_logs',
      'public.feature_flags',
    ];

    for (const table of requiredRlsTables) {
      expect(sql).toContain(`ALTER TABLE ${table} ENABLE ROW LEVEL SECURITY;`);
    }
  });

  it('contains seed file with baseline feature flags', () => {
    const seedFile = path.resolve('supabase/seed/01_initial_seed.sql');
    expect(fs.existsSync(seedFile)).toBe(true);
    const seedSql = fs.readFileSync(seedFile, 'utf8');
    expect(seedSql).toContain('FEATURE_LMS');
    expect(seedSql).toContain('FEATURE_CODE_ARENA');
  });

  it('contains and validates migration 00002 evidence and skills schema', () => {
    const migrationFile2 = path.join(migrationsDir, '00002_evidence_skills_schema.sql');
    expect(fs.existsSync(migrationFile2)).toBe(true);
    const sql = fs.readFileSync(migrationFile2, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.skills');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.skill_relationships');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.evidence_skills');
    expect(sql).toContain('ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.skill_relationships ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.evidence_skills ENABLE ROW LEVEL SECURITY;');
  });

  it('contains and validates migration 00003 jobs and applications schema', () => {
    const migrationFile3 = path.join(migrationsDir, '00003_jobs_applications_schema.sql');
    expect(fs.existsSync(migrationFile3)).toBe(true);
    const sql = fs.readFileSync(migrationFile3, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.job_skills');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.application_evidence');
    expect(sql).toContain('ALTER TABLE public.job_skills ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.application_evidence ENABLE ROW LEVEL SECURITY;');
  });

  it('contains and validates migration 00004 challenges and assessment schema', () => {
    const migrationFile4 = path.join(migrationsDir, '00004_challenges_assessment_schema.sql');
    expect(fs.existsSync(migrationFile4)).toBe(true);
    const sql = fs.readFileSync(migrationFile4, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.challenges');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.assessment_sessions');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.challenge_submissions');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.xp_transactions');
    expect(sql).toContain('ALTER TABLE public.challenges ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.assessment_sessions ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.challenge_submissions ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.xp_transactions ENABLE ROW LEVEL SECURITY;');
  });

  it('contains and validates migration 00005 lms courses schema', () => {
    const migrationFile5 = path.join(migrationsDir, '00005_lms_courses_schema.sql');
    expect(fs.existsSync(migrationFile5)).toBe(true);
    const sql = fs.readFileSync(migrationFile5, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.courses');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.course_modules');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.lessons');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.course_enrollments');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.lesson_progress');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.course_certificates');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.course_skills');
    expect(sql).toContain('ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.course_modules ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.course_enrollments ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.course_certificates ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.course_skills ENABLE ROW LEVEL SECURITY;');
  });

  it('contains and validates migration 00006 messaging schema', () => {
    const migrationFile6 = path.join(migrationsDir, '00006_messaging_schema.sql');
    expect(fs.existsSync(migrationFile6)).toBe(true);
    const sql = fs.readFileSync(migrationFile6, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.message_threads');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.thread_participants');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.messages');
    expect(sql).toContain('ALTER TABLE public.message_threads ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.thread_participants ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;');
  });

  it('contains and validates migration 00007 notifications schema', () => {
    const migrationFile7 = path.join(migrationsDir, '00007_notifications_schema.sql');
    expect(fs.existsSync(migrationFile7)).toBe(true);
    const sql = fs.readFileSync(migrationFile7, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.notifications');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.notification_preferences');
    expect(sql).toContain('ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;');
  });

  it('contains and validates migration 00008 ai gateway schema', () => {
    const migrationFile8 = path.join(migrationsDir, '00008_ai_gateway_schema.sql');
    expect(fs.existsSync(migrationFile8)).toBe(true);
    const sql = fs.readFileSync(migrationFile8, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.ai_conversations');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.ai_messages');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.ai_usage_meters');
    expect(sql).toContain('ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.ai_messages ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.ai_usage_meters ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('CONSTRAINT uq_ai_usage_meter UNIQUE (user_id, period_date)');
  });

  it('contains and validates migration 00009 resumes schema (BR-26)', () => {
    const migrationFile9 = path.join(migrationsDir, '00009_resumes_schema.sql');
    expect(fs.existsSync(migrationFile9)).toBe(true);
    const sql = fs.readFileSync(migrationFile9, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.resumes');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.resume_exports');
    expect(sql).toContain('ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.resume_exports ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain("status VARCHAR(32) NOT NULL DEFAULT 'active'");
    expect(sql).toContain('deleted_at TIMESTAMPTZ');
  });

  it('contains and validates migration 00010 networking connections schema (F-09)', () => {
    const migrationFile10 = path.join(migrationsDir, '00010_networking_connections_schema.sql');
    expect(fs.existsSync(migrationFile10)).toBe(true);
    const sql = fs.readFileSync(migrationFile10, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.connections');
    expect(sql).toContain('ALTER TABLE public.connections ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('CONSTRAINT chk_connections_no_self CHECK (sender_id != recipient_id)');
    expect(sql).toContain('CONSTRAINT uq_connections_pair UNIQUE (sender_id, recipient_id)');
    expect(sql).toContain("status VARCHAR(32) NOT NULL DEFAULT 'pending'");
  });

  it('contains and validates migration 00011 portfolio showcase schema (F-26)', () => {
    const migrationFile11 = path.join(migrationsDir, '00011_portfolio_showcase_schema.sql');
    expect(fs.existsSync(migrationFile11)).toBe(true);
    const sql = fs.readFileSync(migrationFile11, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.portfolio_projects');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.portfolio_project_skills');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.portfolio_project_media');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.portfolio_project_evidence');
    expect(sql).toContain('ALTER TABLE public.portfolio_projects ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.portfolio_project_skills ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.portfolio_project_media ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain(
      'ALTER TABLE public.portfolio_project_evidence ENABLE ROW LEVEL SECURITY;'
    );
    expect(sql).toContain('CONSTRAINT uq_portfolio_project_skill UNIQUE (project_id, skill_id)');
    expect(sql).toContain(
      'CONSTRAINT uq_portfolio_project_evidence UNIQUE (project_id, evidence_id)'
    );
  });

  it('contains and validates migration 00012 gamification xp ledger schema (F-22, F-23)', () => {
    const migrationFile12 = path.join(migrationsDir, '00012_gamification_xp_ledger_schema.sql');
    expect(fs.existsSync(migrationFile12)).toBe(true);
    const sql = fs.readFileSync(migrationFile12, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.user_gamification_profiles');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.gamification_badges');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.user_badges');
    expect(sql).toContain(
      'ALTER TABLE public.user_gamification_profiles ENABLE ROW LEVEL SECURITY;'
    );
    expect(sql).toContain('ALTER TABLE public.gamification_badges ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('CONSTRAINT uq_user_badge UNIQUE (user_id, badge_id)');
  });

  it('contains and validates migration 00013 account settings and privacy schema (F-15)', () => {
    const migrationFile13 = path.join(migrationsDir, '00013_account_settings_privacy_schema.sql');
    expect(fs.existsSync(migrationFile13)).toBe(true);
    const sql = fs.readFileSync(migrationFile13, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.user_settings');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.data_erasure_requests');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.data_export_requests');
    expect(sql).toContain('ALTER TABLE public.user_settings ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.data_erasure_requests ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.data_export_requests ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain("profile_visibility VARCHAR(32) NOT NULL DEFAULT 'public'");
    expect(sql).toContain("status VARCHAR(32) NOT NULL DEFAULT 'grace_period'");
  });

  it('contains and validates migration 00014 billing and subscriptions schema (F-16)', () => {
    const migrationFile14 = path.join(migrationsDir, '00014_billing_subscriptions_schema.sql');
    expect(fs.existsSync(migrationFile14)).toBe(true);
    const sql = fs.readFileSync(migrationFile14, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.subscriptions');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.invoices');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.entitlements');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.billing_events');
    expect(sql).toContain('ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.entitlements ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.billing_events ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0)');
    expect(sql).toContain('idempotency_key VARCHAR(128) UNIQUE');
  });

  it('contains and validates migration 00015 platform admin governance schema (F-17, F-35)', () => {
    const migrationFile15 = path.join(migrationsDir, '00015_admin_governance_schema.sql');
    expect(fs.existsSync(migrationFile15)).toBe(true);
    const sql = fs.readFileSync(migrationFile15, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.platform_config');
    expect(sql).toContain('ALTER TABLE public.platform_config ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('p_platform_config_modify');
    expect(sql).toContain('platform_admin');
  });

  it('contains and validates migration 00016 search and discovery schema (F-20, F-34, F-32)', () => {
    const migrationFile16 = path.join(migrationsDir, '00016_search_discovery_schema.sql');
    expect(fs.existsSync(migrationFile16)).toBe(true);
    const sql = fs.readFileSync(migrationFile16, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.search_history');
    expect(sql).toContain('ALTER TABLE public.search_history ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('idx_search_history_user_created');
  });

  it('contains and validates migration 00017 moderation and trust safety schema (F-24)', () => {
    const file = path.join(migrationsDir, '00017_moderation_trust_safety_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.moderation_reports');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.moderation_appeals');
    expect(sql).toContain('ALTER TABLE public.moderation_reports ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.moderation_appeals ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('idx_moderation_reports_status');
    expect(sql).toContain('idx_moderation_appeals_report');
    expect(sql).toContain('CREATE POLICY "Users can create reports"');
    expect(sql).toContain('CREATE POLICY "Moderators and platform admins can view all reports"');
    expect(sql).toContain('CREATE POLICY "Appellants can create appeals"');
    expect(sql).toContain(
      'CREATE POLICY "Moderators and platform admins can view and update appeals"'
    );
  });

  it('contains and validates migration 00018 saved searches and job alerts schema (F-32, F-04, F-25)', () => {
    const file = path.join(migrationsDir, '00018_saved_searches_job_alerts_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.saved_searches');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.job_alerts');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.saved_jobs');
    expect(sql).toContain('CONSTRAINT uq_saved_jobs_user_job UNIQUE (user_id, job_id)');
    expect(sql).toContain('idx_saved_searches_active');
    expect(sql).toContain('idx_job_alerts_unread');
    expect(sql).toContain('ALTER TABLE public.saved_searches ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.job_alerts ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.saved_jobs ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('CREATE POLICY "Users can manage own saved searches"');
    expect(sql).toContain('CREATE POLICY "Users can manage own saved jobs"');
  });

  it('contains and validates migration 00019 application drafts schema (F-36, BR-18)', () => {
    const file = path.join(migrationsDir, '00019_application_drafts_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.application_drafts');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.application_draft_versions');
    expect(sql).toContain(
      'CONSTRAINT chk_cover_letter_length CHECK (cover_letter IS NULL OR char_length(cover_letter) <= 5000)'
    );
    expect(sql).toContain('CONSTRAINT uq_candidate_job_draft UNIQUE (candidate_id, job_id)');
    expect(sql).toContain('CONSTRAINT uq_draft_version UNIQUE (draft_id, version)');
    expect(sql).toContain('ALTER TABLE public.application_drafts ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain(
      'ALTER TABLE public.application_draft_versions ENABLE ROW LEVEL SECURITY;'
    );
    expect(sql).toContain('CREATE POLICY "Candidates manage own application drafts"');
    expect(sql).toContain('CREATE POLICY "Candidates view own draft version history"');
  });

  it('contains and validates migration 00020 product analytics schema (F-19, F-31, BR-27)', () => {
    const file = path.join(migrationsDir, '00020_product_analytics_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.analytics_events');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.analytics_daily_kpis');
    expect(sql).toContain('CONSTRAINT uq_daily_kpi UNIQUE (date, metric_name, dimensions)');
    expect(sql).toContain('idx_analytics_events_timestamp');
    expect(sql).toContain('ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.analytics_daily_kpis ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('CREATE POLICY "Users can ingest analytics events"');
    expect(sql).toContain('CREATE POLICY "Platform admins can view analytics events"');
    expect(sql).toContain('CREATE POLICY "Platform admins can manage analytics KPIs"');
  });

  it('contains and validates migration 00021 certificate verification schema (F-52, BR-150)', () => {
    const file = path.join(migrationsDir, '00021_certificate_verification_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('ALTER TABLE public.course_certificates');
    expect(sql).toContain('ADD COLUMN IF NOT EXISTS revocation_reason TEXT');
    expect(sql).toContain('ADD COLUMN IF NOT EXISTS revoked_at TIMESTAMPTZ');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.certificate_revocations');
    expect(sql).toContain('idx_certificate_revocations_cert');
    expect(sql).toContain('CREATE OR REPLACE VIEW public.public_certificate_verifications AS');
  });

  it('contains and validates migration 00022 job templates schema (F-37, BR-01, BR-12)', () => {
    const file = path.join(migrationsDir, '00022_job_templates_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.job_templates');
    expect(sql).toContain('CONSTRAINT job_templates_salary_check CHECK');
    expect(sql).toContain('idx_job_templates_org_id');
    expect(sql).toContain('idx_job_templates_archived');
    expect(sql).toContain('ALTER TABLE public.job_templates ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('CREATE POLICY "Org members can read their organization job templates"');
    expect(sql).toContain('CREATE POLICY "Org recruiters can insert job templates"');
    expect(sql).toContain('CREATE POLICY "Org recruiters can update job templates"');
  });

  it('contains and validates migration 00023 salary intelligence schema (F-86, BR-177..BR-183)', () => {
    const file = path.join(migrationsDir, '00023_salary_intelligence_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS salary_reports');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS salary_aggregates');
    expect(sql).toContain('cohort_key VARCHAR(255) NOT NULL UNIQUE');
    expect(sql).toContain('base_salary_minor BIGINT NOT NULL CHECK (base_salary_minor > 0)');
    expect(sql).toContain('sample_count INTEGER NOT NULL CHECK (sample_count >= 1)');
    expect(sql).toContain('idx_salary_reports_cohort');
    expect(sql).toContain('idx_salary_aggregates_cohort');
    expect(sql).toContain('ALTER TABLE salary_reports ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE salary_aggregates ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('CREATE POLICY insert_own_salary_report ON salary_reports');
    expect(sql).toContain('CREATE POLICY view_salary_aggregates ON salary_aggregates');
  });

  it('contains and validates migration 00024 application feedback schema (F-122, BR-217..BR-224)', () => {
    const file = path.join(migrationsDir, '00024_application_feedback_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS feedback_templates');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS application_feedback');
    expect(sql).toContain('idx_application_feedback_app_id');
    expect(sql).toContain('idx_application_feedback_candidate');
    expect(sql).toContain('idx_feedback_templates_org');
    expect(sql).toContain('ALTER TABLE application_feedback ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE feedback_templates ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('CREATE POLICY candidate_view_own_feedback ON application_feedback');
    expect(sql).toContain('CREATE POLICY org_members_manage_feedback ON application_feedback');
  });

  it('contains and validates migration 00025 skill decay and freshness schema (F-123, BR-225..BR-232)', () => {
    const file = path.join(migrationsDir, '00025_skill_decay_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS skill_freshness');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS skill_freshness_history');
    expect(sql).toContain('UNIQUE(candidate_id, skill_id)');
    expect(sql).toContain(
      'freshness_score INTEGER NOT NULL CHECK (freshness_score >= 0 AND freshness_score <= 100)'
    );
    expect(sql).toContain('idx_skill_freshness_candidate');
    expect(sql).toContain('idx_skill_freshness_history');
    expect(sql).toContain('ALTER TABLE skill_freshness ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE skill_freshness_history ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('CREATE POLICY candidate_view_own_freshness ON skill_freshness');
    expect(sql).toContain('CREATE POLICY candidate_manage_own_freshness ON skill_freshness');
    expect(sql).toContain(
      'CREATE POLICY candidate_view_freshness_history ON skill_freshness_history'
    );
  });

  it('contains and validates migration 00026 technical interview platform schema (F-88, BR-169..BR-176)', () => {
    const file = path.join(migrationsDir, '00026_technical_interview_platform_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.interview_questions');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.interview_assessments');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.interview_scorecards');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.interview_ai_feedbacks');
    expect(sql).toContain(
      'technical_correctness INT NOT NULL CHECK (technical_correctness BETWEEN 1 AND 5)'
    );
    expect(sql).toContain('is_advisory BOOLEAN NOT NULL DEFAULT true');
    expect(sql).toContain('requires_human_review BOOLEAN NOT NULL DEFAULT true');
    expect(sql).toContain('ALTER TABLE public.interview_questions ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.interview_assessments ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.interview_scorecards ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.interview_ai_feedbacks ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain(
      'CREATE POLICY interview_assessments_participant_select ON public.interview_assessments'
    );
    expect(sql).toContain(
      'CREATE POLICY interview_scorecards_org_select ON public.interview_scorecards'
    );
  });

  it('contains and validates migration 00027 reputation engine schema (F-144, BR-247..BR-248)', () => {
    const file = path.join(migrationsDir, '00027_reputation_engine_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.reputation_scores');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.reputation_signals');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.reputation_history');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.reputation_recovery_plans');
    expect(sql).toContain('UNIQUE(user_id, context, domain)');
    expect(sql).toContain('ALTER TABLE public.reputation_scores ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.reputation_signals ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.reputation_history ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain(
      'ALTER TABLE public.reputation_recovery_plans ENABLE ROW LEVEL SECURITY;'
    );
    expect(sql).toContain(
      'CREATE POLICY reputation_signals_owner_select ON public.reputation_signals'
    );
    expect(sql).toContain(
      'CREATE POLICY reputation_recovery_owner_all ON public.reputation_recovery_plans'
    );
  });

  it('contains and validates migration 00028 warm introductions schema (F-121, BR-209..BR-216)', () => {
    const file = path.join(migrationsDir, '00028_warm_introductions_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.warm_introduction_preferences');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.warm_introduction_requests');
    expect(sql).toContain(
      "CHECK (status IN ('pending_introducer', 'approved', 'declined', 'completed', 'cancelled'))"
    );
    expect(sql).toContain('idx_warm_intro_requester');
    expect(sql).toContain(
      'ALTER TABLE public.warm_introduction_preferences ENABLE ROW LEVEL SECURITY;'
    );
    expect(sql).toContain(
      'ALTER TABLE public.warm_introduction_requests ENABLE ROW LEVEL SECURITY;'
    );
    expect(sql).toContain(
      'CREATE POLICY warm_intro_prefs_owner_all ON public.warm_introduction_preferences'
    );
    expect(sql).toContain(
      'CREATE POLICY warm_intro_requests_participant_select ON public.warm_introduction_requests'
    );
  });

  it('contains and validates migration 00029 referral requests schema (F-142, BR-233..BR-240)', () => {
    const file = path.join(migrationsDir, '00029_referral_requests_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.referral_requests');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.referral_outcomes');
    expect(sql).toContain('pitch VARCHAR(300) NOT NULL');
    expect(sql).toContain('reward_xp INTEGER NOT NULL DEFAULT 500');
    expect(sql).toContain('idx_referral_requests_candidate');
    expect(sql).toContain('idx_referral_outcomes_org');
    expect(sql).toContain('ALTER TABLE public.referral_requests ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.referral_outcomes ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain(
      'CREATE POLICY referral_requests_candidate_select ON public.referral_requests'
    );
    expect(sql).toContain(
      'CREATE POLICY referral_outcomes_participant_select ON public.referral_outcomes'
    );
  });

  it('contains and validates migration 00030 activity and contributions schema (F-146)', () => {
    const file = path.join(migrationsDir, '00030_activity_contributions_schema.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.activity_events');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.contribution_scores');
    expect(sql).toContain(
      'composite_score INTEGER NOT NULL DEFAULT 0 CHECK (composite_score >= 0 AND composite_score <= 100)'
    );
    expect(sql).toContain('idx_activity_events_occurred_at');
    expect(sql).toContain('idx_contribution_scores_band');
    expect(sql).toContain('ALTER TABLE public.activity_events ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.contribution_scores ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('CREATE POLICY activity_events_owner_all ON public.activity_events');
    expect(sql).toContain(
      'CREATE POLICY contribution_scores_owner_all ON public.contribution_scores'
    );
  });

  it('contains and validates migration 00031 instructor reputation schema (F-148)', () => {
    const migrationFile31 = path.join(migrationsDir, '00031_instructor_reputation_schema.sql');
    expect(fs.existsSync(migrationFile31)).toBe(true);
    const sql = fs.readFileSync(migrationFile31, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.instructor_reputation_breakdown');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.instructor_endorsements');
    expect(sql).toContain(
      'ALTER TABLE public.instructor_reputation_breakdown ENABLE ROW LEVEL SECURITY;'
    );
    expect(sql).toContain('ALTER TABLE public.instructor_endorsements ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('course_quality_score NUMERIC(5, 2)');
    expect(sql).toContain('teaching_effectiveness_score NUMERIC(5, 2)');
    expect(sql).toContain('community_standing_score NUMERIC(5, 2)');
  });

  it('contains and validates migration 00032 peer credibility and endorsement weights schema (F-150)', () => {
    const migrationFile32 = path.join(migrationsDir, '00032_peer_credibility_schema.sql');
    expect(fs.existsSync(migrationFile32)).toBe(true);
    const sql = fs.readFileSync(migrationFile32, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.skill_endorsements');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.endorsement_weights');
    expect(sql).toContain('ALTER TABLE public.skill_endorsements ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.endorsement_weights ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('endorser_credibility NUMERIC(4, 3)');
    expect(sql).toContain('final_weight NUMERIC(5, 3)');
  });

  it('contains and validates migration 00033 alumni networks schema (F-125)', () => {
    const migrationFile33 = path.join(migrationsDir, '00033_alumni_networks_schema.sql');
    expect(fs.existsSync(migrationFile33)).toBe(true);
    const sql = fs.readFileSync(migrationFile33, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.alumni_affiliations');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.alumni_groups');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.alumni_group_members');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.alumni_mentorship');
    expect(sql).toContain('ALTER TABLE public.alumni_affiliations ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.alumni_groups ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.alumni_group_members ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.alumni_mentorship ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('idx_alumni_affiliations_lookup');
    expect(sql).toContain('CHECK (mentor_id != mentee_id)');
  });

  it('contains and validates migration 00034 employer reputation schema (F-149)', () => {
    const migrationFile34 = path.join(migrationsDir, '00034_employer_reputation_schema.sql');
    expect(fs.existsSync(migrationFile34)).toBe(true);
    const sql = fs.readFileSync(migrationFile34, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.employer_reputation_breakdown');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.employer_reviews');
    expect(sql).toContain(
      'ALTER TABLE public.employer_reputation_breakdown ENABLE ROW LEVEL SECURITY;'
    );
    expect(sql).toContain('ALTER TABLE public.employer_reviews ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('hiring_score NUMERIC(5, 2)');
    expect(sql).toContain('culture_score NUMERIC(5, 2)');
    expect(sql).toContain('growth_score NUMERIC(5, 2)');
    expect(sql).toContain('compensation_reliability_score NUMERIC(5, 2)');
    expect(sql).toContain('leadership_score NUMERIC(5, 2)');
    expect(sql).toContain('UNIQUE(organization_id, reviewer_id)');
  });

  it('contains and validates migration 00035 skill forecasting schema (F-151)', () => {
    const migrationFile35 = path.join(migrationsDir, '00035_skill_forecasting_schema.sql');
    expect(fs.existsSync(migrationFile35)).toBe(true);
    const sql = fs.readFileSync(migrationFile35, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.skill_market_signals');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.skill_forecasts');
    expect(sql).toContain('ALTER TABLE public.skill_market_signals ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.skill_forecasts ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('demand_growth_pct NUMERIC(6, 2)');
    expect(sql).toContain('supply_growth_pct NUMERIC(6, 2)');
    expect(sql).toContain('scarcity_index NUMERIC(4, 3)');
    expect(sql).toContain('projected_median_salary NUMERIC(12, 2)');
    expect(sql).toContain('confidence_level NUMERIC(4, 3)');
    expect(sql).toContain('historical_accuracy_mape NUMERIC(5, 2)');
    expect(sql).toContain('UNIQUE(skill_id, forecast_horizon_months)');
  });

  it('contains and validates migration 00036 career trajectory schema (F-152, F-85)', () => {
    const migrationFile36 = path.join(migrationsDir, '00036_career_trajectory_schema.sql');
    expect(fs.existsSync(migrationFile36)).toBe(true);
    const sql = fs.readFileSync(migrationFile36, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.career_transitions');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.progression_benchmarks');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.career_milestone_evaluations');
    expect(sql).toContain('ALTER TABLE public.career_transitions ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.progression_benchmarks ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain(
      'ALTER TABLE public.career_milestone_evaluations ENABLE ROW LEVEL SECURITY;'
    );
    expect(sql).toContain('sample_count >= 20');
    expect(sql).toContain('time_in_role_months INT NOT NULL CHECK (time_in_role_months >= 1)');
    expect(sql).toContain('UNIQUE(from_role, to_role, industry)');
  });

  it('contains and validates migration 00037 learning impact schema (F-153, F-114)', () => {
    const migrationFile37 = path.join(migrationsDir, '00037_learning_impact_schema.sql');
    expect(fs.existsSync(migrationFile37)).toBe(true);
    const sql = fs.readFileSync(migrationFile37, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.learning_outcomes');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.learning_impact_metrics');
    expect(sql).toContain('ALTER TABLE public.learning_outcomes ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.learning_impact_metrics ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('sample_count >= 30');
    expect(sql).toContain('path_effectiveness_score NUMERIC(5, 2)');
    expect(sql).toContain('UNIQUE(course_id)');
    expect(sql).toContain('Correlational finding based on observational learner data. Not causal.');
  });

  it('contains and validates migration 00038 talent pool intelligence schema (F-158, F-92)', () => {
    const migrationFile38 = path.join(migrationsDir, '00038_talent_pool_intelligence_schema.sql');
    expect(fs.existsSync(migrationFile38)).toBe(true);
    const sql = fs.readFileSync(migrationFile38, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.talent_pools');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.talent_pool_members');
    expect(sql).toContain('ALTER TABLE public.talent_pools ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.talent_pool_members ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('cost_minor_units INT NOT NULL DEFAULT 0');
    expect(sql).toContain('uq_talent_pool_candidate UNIQUE(pool_id, candidate_id)');
    expect(sql).toContain('idx_talent_pool_members_source');
  });

  it('contains and validates migration 00039 behavioral talent discovery schema (F-159, F-146)', () => {
    const migrationFile39 = path.join(
      migrationsDir,
      '00039_behavioral_talent_discovery_schema.sql'
    );
    expect(fs.existsSync(migrationFile39)).toBe(true);
    const sql = fs.readFileSync(migrationFile39, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.behavioral_talent_profiles');
    expect(sql).toContain(
      'ALTER TABLE public.behavioral_talent_profiles ENABLE ROW LEVEL SECURITY;'
    );
    expect(sql).toContain('composite_behavioral_score NUMERIC(5, 2)');
    expect(sql).toContain('uq_behavioral_profile_candidate UNIQUE(candidate_id)');
    expect(sql).toContain('idx_behavioral_composite_score');
  });

  it('contains and validates migration 00040 talent segmentation schema (F-160, F-84, F-85)', () => {
    const migrationFile40 = path.join(migrationsDir, '00040_talent_segmentation_schema.sql');
    expect(fs.existsSync(migrationFile40)).toBe(true);
    const sql = fs.readFileSync(migrationFile40, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.candidate_segmentations');
    expect(sql).toContain('ALTER TABLE public.candidate_segmentations ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('specialization VARCHAR(50) NOT NULL');
    expect(sql).toContain('seniority_tier VARCHAR(30) NOT NULL');
    expect(sql).toContain('engagement_segment VARCHAR(30) NOT NULL');
    expect(sql).toContain('readiness_band VARCHAR(30) NOT NULL');
    expect(sql).toContain('uq_candidate_segmentation UNIQUE(candidate_id)');
    expect(sql).toContain('idx_segmentation_specialization');
  });

  it('contains and validates migration 00041 verified work history schema (F-162, F-94, F-84)', () => {
    const migrationFile41 = path.join(migrationsDir, '00041_verified_work_history_schema.sql');
    expect(fs.existsSync(migrationFile41)).toBe(true);
    const sql = fs.readFileSync(migrationFile41, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.verified_work_histories');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.employment_references');
    expect(sql).toContain('ALTER TABLE public.verified_work_histories ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.employment_references ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('corporate_email VARCHAR(255)');
    expect(sql).toContain('badge_tier VARCHAR(20)');
    expect(sql).toContain('chk_work_history_dates');
    expect(sql).toContain('chk_ref_relationship');
    expect(sql).toContain('idx_work_history_candidate');
    expect(sql).toContain('idx_references_work_history');
  });

  it('contains and validates migration 00042 background jobs schema (ADR-009 §27.4)', () => {
    const migrationFile42 = path.join(migrationsDir, '00042_background_jobs_schema.sql');
    expect(fs.existsSync(migrationFile42)).toBe(true);
    const sql = fs.readFileSync(migrationFile42, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.background_jobs');
    // §27.4 lifecycle statuses; 'canceled' added per M-06/UXC-006.
    expect(sql).toContain("status VARCHAR(16) NOT NULL DEFAULT 'queued'");
    expect(sql).toContain("'queued', 'running', 'succeeded', 'failed', 'dead', 'canceled'");
    // Idempotency via business key, UNIQUE(kind, idempotency_key) (§27.4).
    expect(sql).toContain('idempotency_key VARCHAR(128)');
    expect(sql).toContain('uq_background_jobs_kind_idempotency');
    expect(sql).toContain('ON public.background_jobs(kind, idempotency_key)');
    // Claim path (FOR UPDATE SKIP LOCKED scan) and lease columns.
    expect(sql).toContain('run_after TIMESTAMPTZ NOT NULL DEFAULT NOW()');
    expect(sql).toContain('lock_expires_at TIMESTAMPTZ');
    expect(sql).toContain('idx_background_jobs_claim');
    expect(sql).toContain('ON public.background_jobs(status, run_after)');
    // Bounded error capture + retention index.
    expect(sql).toContain('last_error VARCHAR(4096)');
    expect(sql).toContain('ON public.background_jobs(updated_at)');
    // Infrastructure table: service-role only, no user policies (least privilege).
    expect(sql).toContain('ALTER TABLE public.background_jobs ENABLE ROW LEVEL SECURITY;');
    expect(sql).not.toContain('CREATE POLICY');
  });

  it('contains and validates migration 00043 core persistence alignment (ADR-015)', () => {
    const file = path.join(migrationsDir, '00043_core_persistence_alignment.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('ADD CONSTRAINT chk_evidence_conflict_state');
    expect(sql).toContain('ADD CONSTRAINT chk_jobs_status');
    expect(sql).toContain('ADD CONSTRAINT chk_jobs_work_mode');
    expect(sql).toContain('ADD CONSTRAINT chk_jobs_job_type');
    expect(sql).toContain('ADD CONSTRAINT chk_jobs_salary_range');
    expect(sql).toContain('DROP CONSTRAINT IF EXISTS job_applications_job_id_candidate_id_key');
    expect(sql).toContain('CREATE UNIQUE INDEX IF NOT EXISTS uq_job_applications_one_active');
    expect(sql).toContain('verified_work_histories_candidate_id_fkey');
    expect(sql).toContain('employment_references_candidate_id_fkey');
    expect(sql).toContain(
      'ALTER TABLE public.employment_references ADD COLUMN IF NOT EXISTS token_hash CHAR(64)'
    );
    expect(sql).toContain('ALTER TABLE public.employment_references DROP COLUMN IF EXISTS token');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.work_history_email_challenges');
    expect(sql).toContain(
      'ALTER TABLE public.work_history_email_challenges ENABLE ROW LEVEL SECURITY;'
    );
    expect(sql).toContain(
      'CREATE UNIQUE INDEX IF NOT EXISTS uq_users_email_lower ON public.users (lower(email));'
    );
  });

  it('contains and validates migration 00045 session revocation on password change', () => {
    const file = path.join(migrationsDir, '00045_session_revocation.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain(
      'ALTER TABLE public.users ADD COLUMN IF NOT EXISTS sessions_valid_after TIMESTAMPTZ;'
    );
    expect(sql).not.toMatch(/DROP TABLE|DELETE FROM|TRUNCATE/i);
  });

  it('contains and validates migration 00046 session sign-out revocation table (ASVS V3.3.1)', () => {
    const file = path.join(migrationsDir, '00046_session_sign_out.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.revoked_sessions');
    expect(sql).toContain('REFERENCES public.users(id) ON DELETE CASCADE');
    expect(sql).toContain('CREATE INDEX IF NOT EXISTS idx_revoked_sessions_expires_at');
    expect(sql).toContain('ALTER TABLE public.revoked_sessions ENABLE ROW LEVEL SECURITY;');
    expect(sql).not.toContain('CREATE POLICY');
  });

  it('contains and validates migration 00047 private data RLS hardening', () => {
    const file = path.join(migrationsDir, '00047_private_data_rls_hardening.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain(
      'CREATE OR REPLACE FUNCTION public.is_message_thread_participant(target_thread_id UUID)'
    );
    expect(sql).toContain('SECURITY DEFINER');
    expect(sql).toContain("SET search_path = ''");
    expect(sql).toContain(
      'REVOKE ALL ON FUNCTION public.is_message_thread_participant(UUID) FROM PUBLIC, anon;'
    );
    expect(sql).toContain(
      'GRANT EXECUTE ON FUNCTION public.is_message_thread_participant(UUID) TO authenticated;'
    );
    expect(sql).toContain(
      'REVOKE INSERT ON public.thread_participants FROM PUBLIC, anon, authenticated;'
    );
    expect(sql).toContain(
      'REVOKE UPDATE ON public.notifications FROM PUBLIC, anon, authenticated;'
    );
    expect(sql).toContain(
      'GRANT UPDATE (is_read, read_at) ON public.notifications TO authenticated;'
    );
    expect(sql).toContain('ALTER TABLE public.message_threads ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.thread_participants ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;');
  });

  it('contains and validates migration 00048 notification preferences RLS correlation fix', () => {
    const file = path.join(migrationsDir, '00048_notification_preferences_rls_scope.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE POLICY notification_preferences_select_policy');
    expect(sql).toContain('CREATE POLICY notification_preferences_insert_policy');
    expect(sql).toContain('CREATE POLICY notification_preferences_update_policy');
    expect(sql).toContain('WHERE p.id = notification_preferences.user_id');
  });

  it('contains and validates migration 00049 worker liveness table', () => {
    const file = path.join(migrationsDir, '00049_worker_liveness.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.worker_health');
    expect(sql).toContain('id SMALLINT PRIMARY KEY CHECK (id = 1)');
    expect(sql).toContain('ALTER TABLE public.worker_health ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('REVOKE ALL ON public.worker_health FROM PUBLIC;');
    expect(sql).not.toContain('CREATE POLICY');
  });

  it('contains and validates migration 00050 admin audit logs table (F-17, BR-067)', () => {
    const file = path.join(migrationsDir, '00050_admin_audit_logs.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.admin_audit_logs');
    expect(sql).toContain('idx_admin_audit_logs_created_at');
    expect(sql).toContain('ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('REVOKE ALL ON public.admin_audit_logs FROM PUBLIC;');
    expect(sql).not.toContain('CREATE POLICY');
  });

  it('contains and validates migration 00051 durable feature flags table (F-35)', () => {
    const file = path.join(migrationsDir, '00051_feature_flags.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.feature_flags');
    expect(sql).toContain('FEATURE_LMS');
    expect(sql).toContain('FEATURE_CODE_ARENA');
    expect(sql).toContain('ON CONFLICT (key) DO NOTHING');
    expect(sql).toContain('ALTER TABLE public.feature_flags ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('REVOKE ALL ON public.feature_flags FROM PUBLIC;');
    expect(sql).not.toContain('CREATE POLICY');
  });

  it('contains and validates migration 00052 billing persistence and Stripe linkage (F-16)', () => {
    const file = path.join(migrationsDir, '00052_billing_persistence_and_stripe.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('CREATE UNIQUE INDEX IF NOT EXISTS uq_subscriptions_user');
    expect(sql).toContain('CREATE UNIQUE INDEX IF NOT EXISTS uq_subscriptions_stripe');
    expect(sql).toContain('DROP CONSTRAINT IF EXISTS invoices_idempotency_key_key');
    expect(sql).toContain('CREATE UNIQUE INDEX IF NOT EXISTS uq_invoices_user_idempotency');
    expect(sql).toContain('CREATE UNIQUE INDEX IF NOT EXISTS uq_invoices_stripe');
    expect(sql).toContain('CREATE UNIQUE INDEX IF NOT EXISTS uq_billing_events_provider_event');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.stripe_customers');
    expect(sql).toContain('ALTER TABLE public.stripe_customers ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('REVOKE ALL ON public.stripe_customers FROM PUBLIC;');
  });

  it('contains and validates migration 00053 billing role grants hardening', () => {
    const file = path.join(migrationsDir, '00053_billing_role_grants_hardening.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('REVOKE ALL ON public.stripe_customers FROM anon, authenticated;');
    expect(sql).toContain(
      'REVOKE INSERT, UPDATE, DELETE ON public.subscriptions FROM anon, authenticated;'
    );
    expect(sql).toContain(
      'REVOKE INSERT, UPDATE, DELETE ON public.invoices FROM anon, authenticated;'
    );
    expect(sql).toContain(
      'REVOKE INSERT, UPDATE, DELETE ON public.entitlements FROM anon, authenticated;'
    );
    expect(sql).toContain(
      'REVOKE INSERT, UPDATE, DELETE ON public.billing_events FROM anon, authenticated;'
    );
  });

  it('contains and validates migration 00054 repoint auth.users foreign keys to public.users', () => {
    const file = path.join(migrationsDir, '00054_repoint_auth_users_foreign_keys.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain("IF to_regclass('auth.users') IS NULL THEN");
    expect(sql).toContain("c.confrelid = 'auth.users'::regclass");
    expect(sql).toContain("c.connamespace = 'public'::regnamespace");
    expect(sql).toContain(
      'ALTER TABLE %s ADD CONSTRAINT %I FOREIGN KEY (%I) REFERENCES public.users(id) ON DELETE %s'
    );
  });

  it('contains and validates migration 00055 certificate revocations RLS and grant revocation', () => {
    const file = path.join(migrationsDir, '00055_certificate_revocations_rls.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('ALTER TABLE public.certificate_revocations ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('REVOKE ALL ON public.certificate_revocations FROM anon, authenticated;');
    expect(sql).not.toContain('CREATE POLICY');
  });

  it('contains and validates migration 00056 application drafts durable hardening (F-36)', () => {
    const file = path.join(migrationsDir, '00056_application_drafts_durable.sql');
    expect(fs.existsSync(file)).toBe(true);
    const sql = fs.readFileSync(file, 'utf8');
    expect(sql).toContain('DROP CONSTRAINT IF EXISTS application_drafts_resume_id_fkey');
    expect(sql).toContain('REVOKE ALL ON public.application_drafts FROM anon, authenticated;');
    expect(sql).toContain(
      'REVOKE ALL ON public.application_draft_versions FROM anon, authenticated;'
    );
  });
});

describe('Connections durable (migration 00057, F-09)', () => {
  it('replaces the directional pair key with an open-pair index and revokes client roles', () => {
    const sql = fs.readFileSync(
      path.resolve('supabase/migrations/00057_connections_durable.sql'),
      'utf8'
    );
    expect(sql).toContain('DROP CONSTRAINT IF EXISTS uq_connections_pair');
    expect(sql).toContain('CREATE UNIQUE INDEX IF NOT EXISTS uq_connections_open_pair');
    expect(sql).toContain('LEAST(sender_id, recipient_id), GREATEST(sender_id, recipient_id)');
    expect(sql).toContain("WHERE status IN ('pending', 'accepted')");
    expect(sql).toContain('REVOKE ALL ON public.connections FROM anon, authenticated;');
    // Alterations only: no table is dropped and no row is deleted.
    expect(sql).not.toMatch(/DROP TABLE|DELETE FROM|TRUNCATE/i);
  });
});

describe('Password reset tokens (migration 00058, ADR-019)', () => {
  it('stores hashes only, goes with the account and is closed to client roles', () => {
    const sql = fs.readFileSync(
      path.resolve('supabase/migrations/00058_password_reset_tokens.sql'),
      'utf8'
    );
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.password_reset_tokens');
    expect(sql).toContain('token_hash CHAR(64) NOT NULL UNIQUE');
    expect(sql).not.toMatch(/\btoken\s+(TEXT|VARCHAR)/i);
    expect(sql).toContain('REFERENCES public.users(id) ON DELETE CASCADE');
    expect(sql).toContain('ALTER TABLE public.password_reset_tokens ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('REVOKE ALL ON public.password_reset_tokens FROM anon, authenticated;');
    expect(sql).not.toContain('CREATE POLICY');
    expect(sql).not.toMatch(/DROP TABLE|DELETE FROM|TRUNCATE|ALTER TABLE public\.users/i);
  });
});

describe('Uploaded files (migration 00059, ADR-020)', () => {
  it('keeps metadata only, matches the domain purposes and is closed to client roles', async () => {
    const { FILE_PURPOSES, FILE_MAX_BYTES } = await import('../../packages/domain/src/files.js');
    const sql = fs.readFileSync(path.resolve('supabase/migrations/00059_files.sql'), 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.files');
    expect(sql).toContain('REFERENCES public.users(id) ON DELETE CASCADE');
    expect(sql).not.toMatch(/BYTEA/i);
    const purposes = /purpose IN \(([^)]*)\)/
      .exec(sql)![1]
      .match(/'([a-z_]+)'/g)!
      .map((p) => p.slice(1, -1));
    expect(purposes.sort()).toEqual([...FILE_PURPOSES].sort());
    expect(sql).toContain(`size_bytes <= ${FILE_MAX_BYTES}`);
    expect(sql).toContain('ALTER TABLE public.files ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('REVOKE ALL ON public.files FROM anon, authenticated;');
    expect(sql).not.toContain('CREATE POLICY');
    expect(sql).not.toMatch(/DROP TABLE|DELETE FROM|TRUNCATE/i);
  });
});

describe('Skill-signal ledger (migration 00060, TS-07)', () => {
  it('matches the domain sources and rungs, keeps one live signal per source and skill, and is closed to client roles', async () => {
    const { SKILL_SIGNAL_SOURCES } = await import('../../packages/domain/src/skill-signals.js');
    const sql = fs.readFileSync(
      path.resolve('supabase/migrations/00060_skill_signals.sql'),
      'utf8'
    );
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.skill_signals');
    expect(sql).toContain('REFERENCES public.profiles(id) ON DELETE CASCADE');
    expect(sql).toContain('rung verification_level NOT NULL');
    const sources = /source_module IN \(([^)]*)\)/
      .exec(sql)![1]
      .match(/'([a-z_]+)'/g)!
      .map((p) => p.slice(1, -1));
    expect(sources.sort()).toEqual([...SKILL_SIGNAL_SOURCES].sort());
    expect(sql).toMatch(
      /UNIQUE INDEX[^;]*\(source_module, source_ref, skill_id\)[^;]*WHERE status = 'live'/
    );
    expect(sql).toContain('ALTER TABLE public.skill_signals ENABLE ROW LEVEL SECURITY;');
    expect(sql).toContain('REVOKE ALL ON public.skill_signals FROM anon, authenticated;');
    expect(sql).not.toContain('CREATE POLICY');
    expect(sql).not.toMatch(/DROP TABLE|DELETE FROM|TRUNCATE/i);
  });
});
describe('Job experience level (migration 00061, TS-09)', () => {
  it('adds a nullable column whose values match the domain and the contract', async () => {
    const { EXPERIENCE_LEVELS } = await import('../../packages/domain/src/jobs.js');
    const { CreateJobInputSchema } = await import('../../packages/contracts/src/index.js');
    const sql = fs.readFileSync(
      path.resolve('supabase/migrations/00061_job_experience_level.sql'),
      'utf8'
    );
    expect(sql).toContain(
      'ALTER TABLE public.jobs ADD COLUMN IF NOT EXISTS experience_level TEXT;'
    );
    const values = /experience_level IN \(([^)]*)\)/
      .exec(sql)![1]
      .match(/'([a-z_]+)'/g)!
      .map((v) => v.slice(1, -1));
    expect(values).toEqual([...EXPERIENCE_LEVELS]);
    expect(CreateJobInputSchema.shape.experienceLevel.unwrap().options).toEqual([
      ...EXPERIENCE_LEVELS,
    ]);
    expect(sql).not.toMatch(/NOT NULL|DROP |DELETE FROM|TRUNCATE|UPDATE public/i);
  });
});
describe('Certificate outlives its enrolment (migration 00062, TS-03)', () => {
  it('makes the enrolment link optional and nulls it instead of deleting the certificate', () => {
    const sql = fs.readFileSync(
      path.resolve('supabase/migrations/00062_certificate_outlives_enrollment.sql'),
      'utf8'
    );
    expect(sql).toContain(
      'ALTER TABLE public.course_certificates ALTER COLUMN enrollment_id DROP NOT NULL;'
    );
    expect(sql).toMatch(
      /FOREIGN KEY \(enrollment_id\) REFERENCES public\.course_enrollments\(id\) ON DELETE SET NULL/
    );
    expect(sql).not.toMatch(/DROP TABLE|DROP COLUMN|DELETE FROM|TRUNCATE|UPDATE public/i);
  });
});
describe('Challenge skills and submitted status (migration 00063, TS-03)', () => {
  it('adds a closed join table and lets a submission be stored as submitted', () => {
    const sql = fs.readFileSync(
      path.resolve('supabase/migrations/00063_challenge_skills_and_submitted_status.sql'),
      'utf8'
    );
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.challenge_skills');
    expect(sql).toContain('REFERENCES public.challenges(id) ON DELETE CASCADE');
    expect(sql).toContain('REVOKE ALL ON public.challenge_skills FROM anon, authenticated;');
    const statuses = /status IN \(([^)]*)\)/
      .exec(sql)![1]
      .match(/'([a-z_]+)'/g)!
      .map((v) => v.slice(1, -1));
    // Every status the 00004 check allowed is still allowed.
    expect(statuses).toEqual(
      expect.arrayContaining([
        'passed',
        'failed',
        'compilation_error',
        'runtime_error',
        'timed_out',
      ])
    );
    expect(statuses).toContain('submitted');
    expect(sql).not.toMatch(/DROP TABLE|DROP COLUMN|DELETE FROM|TRUNCATE|UPDATE public/i);
  });
});
describe('Moderation people are users (migration 00064, TS-03)', () => {
  it('re-points every person column of reports and appeals at users, as the RLS policies assume', () => {
    const sql = fs.readFileSync(
      path.resolve('supabase/migrations/00064_moderation_people_are_users.sql'),
      'utf8'
    );
    for (const [table, column] of [
      ['moderation_reports', 'reporter_id'],
      ['moderation_reports', 'resolved_by'],
      ['moderation_appeals', 'appellant_id'],
      ['moderation_appeals', 'reviewed_by'],
    ]) {
      expect(sql).toContain(`ADD CONSTRAINT ${table}_${column}_fkey`);
      expect(sql).toMatch(
        new RegExp(`FOREIGN KEY \\(${column}\\) REFERENCES public\\.users\\(id\\)`)
      );
    }
    expect(sql).not.toMatch(/REFERENCES public\.profiles/);
    expect(sql).not.toMatch(/DROP TABLE|DROP COLUMN|DELETE FROM|TRUNCATE|UPDATE public/i);
  });
});
describe('Import batches (migration 00065, TS-08)', () => {
  it('creates a closed table whose sources and statuses match the domain', async () => {
    const { IMPORT_SOURCES } = await import('../../packages/domain/src/imports.js');
    const sql = fs.readFileSync(
      path.resolve('supabase/migrations/00065_import_batches.sql'),
      'utf8'
    );
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.import_batches');
    expect(sql).toContain('REFERENCES public.users(id) ON DELETE CASCADE');
    expect(sql).toContain('ENABLE ROW LEVEL SECURITY');
    expect(sql).toContain('REVOKE ALL ON public.import_batches FROM anon, authenticated;');
    const sources = [.../source IN \(([^)]*)\)/.exec(sql)![1].matchAll(/'([a-z_]+)'/g)].map(
      (m) => m[1]
    );
    expect(sources.sort()).toEqual([...IMPORT_SOURCES].sort());
    expect(sql).not.toMatch(/DROP TABLE|DROP COLUMN|DELETE FROM|TRUNCATE|UPDATE public/i);
  });
});
describe('Career goals (migration 00066, TS-13)', () => {
  it('creates a closed, owner-keyed table and changes nothing else', () => {
    const sql = fs.readFileSync(path.resolve('supabase/migrations/00066_career_goals.sql'), 'utf8');
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS public.career_goals');
    expect(sql).toContain('user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE');
    expect(sql).toContain('ENABLE ROW LEVEL SECURITY');
    expect(sql).toContain('REVOKE ALL ON public.career_goals FROM anon, authenticated;');
    expect(sql).not.toMatch(/DROP TABLE|DROP COLUMN|DELETE FROM|TRUNCATE|UPDATE public/i);
  });
});
describe('Admin audit filter indexes (migration 00067, GAP-210)', () => {
  it('adds the two filter indexes and changes nothing else', () => {
    const sql = fs.readFileSync(
      path.resolve('supabase/migrations/00067_admin_audit_log_filter_indexes.sql'),
      'utf8'
    );
    expect(sql).toContain(
      'CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_actor_created ON public.admin_audit_logs (actor_id, created_at DESC, id DESC)'
    );
    expect(sql).toContain(
      'CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_event_created ON public.admin_audit_logs (event_name, created_at DESC, id DESC)'
    );
    expect(sql).not.toMatch(/DROP |DELETE FROM|TRUNCATE|UPDATE public|ALTER TABLE/i);
  });
});

describe('Job-alert uniqueness and cascade indexes (migration 00068, GAP-028)', () => {
  const sql = () =>
    fs.readFileSync(
      path.resolve('supabase/migrations/00068_job_alert_uniqueness_and_cascade_indexes.sql'),
      'utf8'
    );

  it('removes repeat alerts, then guards the pair and indexes the cascade paths', () => {
    expect(sql()).toContain(
      'CREATE UNIQUE INDEX IF NOT EXISTS uq_job_alerts_search_job ON public.job_alerts (saved_search_id, job_id)'
    );
    expect(sql()).toContain(
      'CREATE INDEX IF NOT EXISTS idx_job_alerts_job_id ON public.job_alerts (job_id)'
    );
    // The repeats go before the unique index is built, or it would fail.
    expect(sql().indexOf('DELETE FROM public.job_alerts')).toBeGreaterThan(-1);
    expect(sql().indexOf('DELETE FROM public.job_alerts')).toBeLessThan(
      sql().indexOf('CREATE UNIQUE INDEX')
    );
  });

  it('touches nothing but job_alerts', () => {
    expect(sql()).not.toMatch(/DROP |TRUNCATE|ALTER TABLE|UPDATE public/i);
    expect(sql().match(/DELETE FROM public\.\w+/g)).toEqual(['DELETE FROM public.job_alerts']);
  });
});

describe('Identity keys and company jobs (migration 00069, ADR-055)', () => {
  // What it does is tested on PostgreSQL in tests/pg/identity-keys.test.ts.
  const sql = fs.readFileSync(
    path.resolve('supabase/migrations/00069_identity_keys_and_company_jobs.sql'),
    'utf8'
  );

  it('adds four keys that refuse a delete, and changes no row', () => {
    expect(sql.match(/FOREIGN KEY \(\w+\) REFERENCES public\.\w+\(id\) ON DELETE \w+/g)).toEqual([
      'FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE RESTRICT',
      'FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE RESTRICT',
      'FOREIGN KEY (verified_by) REFERENCES public.users(id) ON DELETE RESTRICT',
      'FOREIGN KEY (org_id) REFERENCES public.organizations(id) ON DELETE RESTRICT',
    ]);
    expect(sql).not.toMatch(
      /DELETE FROM|TRUNCATE|UPDATE public|INSERT INTO|DROP TABLE|DROP COLUMN/i
    );
  });
});

describe('Sign-in history (migration 00070, ADR-056)', () => {
  const sql = fs.readFileSync(path.resolve('supabase/migrations/00070_sign_in_events.sql'), 'utf8');

  it('adds one table that no client role can reach and that holds hashes only', () => {
    expect(sql.match(/CREATE TABLE IF NOT EXISTS public\.\w+/g)).toEqual([
      'CREATE TABLE IF NOT EXISTS public.sign_in_events',
    ]);
    expect(sql).toContain('ALTER TABLE public.sign_in_events ENABLE ROW LEVEL SECURITY');
    expect(sql).toContain('REVOKE ALL ON public.sign_in_events FROM PUBLIC, anon, authenticated');
    expect(sql).not.toMatch(/CREATE POLICY|GRANT |^\s+(email|ip|address) /im);
    expect(sql).not.toMatch(/DELETE FROM|UPDATE public|INSERT INTO|DROP /i);
  });
});

describe('Foreign-key indexes (migration 00071, GAP-028)', () => {
  // That no key of a table in use is left without one: tests/pg/retention.test.ts.
  it('adds 19 indexes and nothing else', () => {
    const sql = fs.readFileSync(
      path.resolve('supabase/migrations/00071_foreign_key_indexes.sql'),
      'utf8'
    );
    const statements = sql
      .replace(/^--.*$/gm, '')
      .split(';')
      .map((s) => s.trim())
      .filter(Boolean);
    expect(statements).toHaveLength(19);
    for (const statement of statements) {
      expect(statement).toMatch(/^CREATE INDEX IF NOT EXISTS idx_\w+\s+ON public\.\w+ \(\w+\)$/);
    }
  });
});

describe('Notification types: database and domain agree (migration 00044)', () => {
  it('the CHECK constraint lists exactly the domain NotificationType values', async () => {
    const { NOTIFICATION_TYPES } = await import('../../packages/domain/src/notifications.js');
    const sql = fs.readFileSync(
      path.resolve('supabase/migrations/00044_notifications_persistence.sql'),
      'utf8'
    );
    const check = /CHECK \(type IN \(([\s\S]*?)\)\)/.exec(sql);
    expect(check).not.toBeNull();
    const inDatabase = [...check![1].matchAll(/'([a-z_]+)'/g)].map((m) => m[1]).sort();
    expect(inDatabase).toEqual([...NOTIFICATION_TYPES].sort());
  });
});

describe('Generic per-migration RLS rule (GAP-085)', () => {
  // Every table any migration creates must have row level security enabled by
  // some migration. A table added without it is open to client roles.
  // Exceptions go here with a reason; there are none today.
  const rlsExceptions = new Set<string>();

  it('enables RLS on every table created across all migrations', () => {
    const dir = path.resolve('supabase/migrations');
    const files = fs.readdirSync(dir).filter((name) => name.endsWith('.sql'));
    expect(files.length).toBeGreaterThanOrEqual(66);
    const created = new Map<string, string>();
    const protectedTables = new Set<string>();
    for (const name of files) {
      const sql = fs.readFileSync(path.join(dir, name), 'utf8');
      for (const m of sql.matchAll(/create table (?:if not exists )?(?:public\.)?"?(\w+)"?/gi)) {
        if (!created.has(m[1].toLowerCase())) created.set(m[1].toLowerCase(), name);
      }
      for (const m of sql.matchAll(
        /alter table (?:if exists )?(?:only )?(?:public\.)?"?(\w+)"?\s+enable row level security/gi
      )) {
        protectedTables.add(m[1].toLowerCase());
      }
    }
    expect(created.size).toBeGreaterThan(100);
    const missing = [...created]
      .filter(([table]) => !protectedTables.has(table) && !rlsExceptions.has(table))
      .map(([table, file]) => `${table} (${file})`);
    expect(missing).toEqual([]);
  });

  it('references every migration SQL file explicitly in this test suite (GAP-085)', () => {
    const dir = path.resolve('supabase/migrations');
    const files = fs
      .readdirSync(dir)
      .filter((name) => name.endsWith('.sql'))
      .sort();
    expect(files.length).toBeGreaterThanOrEqual(68);

    const unitTestDir = path.resolve('tests/unit');
    const testFiles = fs
      .readdirSync(unitTestDir, { recursive: true, encoding: 'utf8' })
      .filter((filename) => filename.endsWith('.test.ts'));
    const testSources = testFiles.map((filename) =>
      fs.readFileSync(path.join(unitTestDir, filename), 'utf8')
    );
    const testSource = testSources.join('\n');
    const unnamed = files.filter((filename) => !testSource.includes(filename));
    expect(unnamed).toEqual([]);
  });
});

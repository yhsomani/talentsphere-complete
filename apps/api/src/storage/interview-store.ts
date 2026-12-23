import type pg from 'pg';
import {
  DomainError,
  type InterviewAiFeedback,
  type InterviewAssessment,
  type InterviewQuestion,
  type InterviewScorecard,
} from '@talentsphere/domain';

/**
 * Technical interviews (F-88, BR-169..BR-176; migration 00026; CF-43). The API
 * keeps questions, assessments, scorecards and AI feedback in Maps as a read
 * model; this store is the write-through source of truth the Maps are rebuilt
 * from at boot. Writes go here first, then to the Maps. Users are anonymised on
 * erasure rather than deleted, so a candidate's assessments are removed here by
 * profile id (their scorecards and feedback cascade).
 */
export interface InterviewState {
  questions: InterviewQuestion[];
  assessments: InterviewAssessment[];
  scorecards: InterviewScorecard[];
  aiFeedbacks: InterviewAiFeedback[];
}

export interface InterviewStore {
  loadAll(): Promise<InterviewState>;
  saveQuestion(question: InterviewQuestion): Promise<void>;
  saveAssessment(assessment: InterviewAssessment): Promise<void>;
  /** One transaction: the assessment's new state and the scorecard that caused it. */
  saveScorecard(assessment: InterviewAssessment, scorecard: InterviewScorecard): Promise<void>;
  saveAiFeedback(feedback: InterviewAiFeedback): Promise<void>;
  /** Removes a candidate's assessments, with their scorecards and feedback. */
  eraseCandidate(candidateProfileId: string): Promise<void>;
}

/** Memory mode keeps nothing across restarts; the Maps in server.ts are the data. */
export class MemoryInterviewStore implements InterviewStore {
  async loadAll(): Promise<InterviewState> {
    return { questions: [], assessments: [], scorecards: [], aiFeedbacks: [] };
  }
  async saveQuestion(): Promise<void> {}
  async saveAssessment(): Promise<void> {}
  async saveScorecard(): Promise<void> {}
  async saveAiFeedback(): Promise<void> {}
  async eraseCandidate(): Promise<void> {}
}

type Db = Pick<pg.PoolClient, 'query'>;
type Row = Record<string, any>;

const iso = (d: Date | string) => new Date(d).toISOString();
const isoOrUndefined = (d: Date | string | null) => (d ? iso(d) : undefined);

async function upsertAssessment(db: Db, a: InterviewAssessment): Promise<void> {
  await db.query(
    `INSERT INTO public.interview_assessments
       (id, org_id, application_id, candidate_profile_id, interviewer_user_id, title,
        scheduled_at, duration_minutes, status, meeting_url, question_ids,
        candidate_joined_at, interviewer_joined_at, ended_at,
        recording_consent_candidate, recording_consent_interviewer, recording_status,
        retention_expires_at, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb, $12, $13, $14, $15, $16, $17,
             $18, $19, $20)
     ON CONFLICT (id) DO UPDATE SET
       status = EXCLUDED.status, question_ids = EXCLUDED.question_ids,
       candidate_joined_at = EXCLUDED.candidate_joined_at,
       interviewer_joined_at = EXCLUDED.interviewer_joined_at, ended_at = EXCLUDED.ended_at,
       recording_consent_candidate = EXCLUDED.recording_consent_candidate,
       recording_consent_interviewer = EXCLUDED.recording_consent_interviewer,
       recording_status = EXCLUDED.recording_status,
       retention_expires_at = EXCLUDED.retention_expires_at, updated_at = EXCLUDED.updated_at`,
    [
      a.id,
      a.orgId,
      a.applicationId ?? null,
      a.candidateProfileId,
      a.interviewerUserId,
      a.title,
      a.scheduledAt,
      a.durationMinutes,
      a.status,
      // The column is NOT NULL, so an empty text stands for "no link".
      a.meetingUrl ?? '',
      JSON.stringify(a.questionIds),
      a.candidateJoinedAt ?? null,
      a.interviewerJoinedAt ?? null,
      a.endedAt ?? null,
      a.recordingConsentCandidate,
      a.recordingConsentInterviewer,
      a.recordingStatus,
      a.retentionExpiresAt ?? null,
      a.createdAt,
      a.updatedAt,
    ]
  );
}

async function insertScorecard(db: Db, s: InterviewScorecard): Promise<void> {
  await db.query(
    `INSERT INTO public.interview_scorecards
       (id, assessment_id, interviewer_user_id, technical_correctness, communication,
        problem_solving, code_quality, recommendation, overall_score, strengths,
        areas_for_improvement, private_notes, revision_number, parent_scorecard_id,
        compensation_reason, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
     ON CONFLICT (id) DO NOTHING`,
    [
      s.id,
      s.assessmentId,
      s.interviewerUserId,
      s.technicalCorrectness,
      s.communication,
      s.problemSolving,
      s.codeQuality,
      s.recommendation,
      s.overallScore,
      s.strengths,
      s.areasForImprovement,
      s.privateNotes ?? null,
      s.revisionNumber,
      s.parentScorecardId ?? null,
      s.compensationReason ?? null,
      s.createdAt,
    ]
  );
}

export class PgInterviewStore implements InterviewStore {
  constructor(private readonly pool: pg.Pool) {}

  async loadAll(): Promise<InterviewState> {
    const q = (sql: string) => this.pool.query<Row>(sql).then((r) => r.rows);
    const [questions, assessments, scorecards, feedbacks] = await Promise.all([
      q('SELECT * FROM public.interview_questions ORDER BY created_at, id'),
      q('SELECT * FROM public.interview_assessments ORDER BY created_at, id'),
      // Revision order, not time: the routes treat the last card as the latest
      // revision, and a compensation can share its parent's timestamp.
      q('SELECT * FROM public.interview_scorecards ORDER BY revision_number, created_at, id'),
      q('SELECT * FROM public.interview_ai_feedbacks ORDER BY created_at, id'),
    ]);
    return {
      questions: questions.map((r): InterviewQuestion => ({
        id: r.id,
        orgId: r.org_id,
        createdByUserId: r.created_by_user_id,
        title: r.title,
        statement: r.statement,
        category: r.category,
        difficulty: r.difficulty,
        durationMinutes: r.duration_minutes,
        expectedCompetencies: r.expected_competencies,
        testCases: r.test_cases,
        isActive: r.is_active,
        createdAt: iso(r.created_at),
        updatedAt: iso(r.updated_at),
      })),
      assessments: assessments.map((r): InterviewAssessment => ({
        id: r.id,
        orgId: r.org_id,
        applicationId: r.application_id ?? undefined,
        candidateProfileId: r.candidate_profile_id,
        interviewerUserId: r.interviewer_user_id,
        title: r.title,
        scheduledAt: iso(r.scheduled_at),
        durationMinutes: r.duration_minutes,
        status: r.status,
        meetingUrl: r.meeting_url || undefined,
        questionIds: r.question_ids,
        candidateJoinedAt: isoOrUndefined(r.candidate_joined_at),
        interviewerJoinedAt: isoOrUndefined(r.interviewer_joined_at),
        endedAt: isoOrUndefined(r.ended_at),
        recordingConsentCandidate: r.recording_consent_candidate,
        recordingConsentInterviewer: r.recording_consent_interviewer,
        recordingStatus: r.recording_status,
        retentionExpiresAt: isoOrUndefined(r.retention_expires_at),
        createdAt: iso(r.created_at),
        updatedAt: iso(r.updated_at),
      })),
      scorecards: scorecards.map((r): InterviewScorecard => ({
        id: r.id,
        assessmentId: r.assessment_id,
        interviewerUserId: r.interviewer_user_id,
        technicalCorrectness: r.technical_correctness,
        communication: r.communication,
        problemSolving: r.problem_solving,
        codeQuality: r.code_quality,
        recommendation: r.recommendation,
        overallScore: Number(r.overall_score),
        strengths: r.strengths,
        areasForImprovement: r.areas_for_improvement,
        privateNotes: r.private_notes ?? undefined,
        revisionNumber: r.revision_number,
        parentScorecardId: r.parent_scorecard_id ?? undefined,
        compensationReason: r.compensation_reason ?? undefined,
        createdAt: iso(r.created_at),
      })),
      aiFeedbacks: feedbacks.map((r): InterviewAiFeedback => ({
        id: r.id,
        assessmentId: r.assessment_id,
        communicationClarityScore: r.communication_clarity_score,
        technicalSummary: r.technical_summary,
        suggestedImprovements: r.suggested_improvements,
        isAdvisory: r.is_advisory,
        requiresHumanReview: r.requires_human_review,
        excludedProtectedAttributes: r.excluded_protected_attributes,
        createdAt: iso(r.created_at),
      })),
    };
  }

  async saveQuestion(q: InterviewQuestion): Promise<void> {
    await this.pool.query(
      `INSERT INTO public.interview_questions
         (id, org_id, created_by_user_id, title, statement, category, difficulty,
          duration_minutes, expected_competencies, test_cases, is_active, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10::jsonb, $11, $12, $13)
       ON CONFLICT (id) DO UPDATE SET
         title = EXCLUDED.title, statement = EXCLUDED.statement, is_active = EXCLUDED.is_active,
         updated_at = EXCLUDED.updated_at`,
      [
        q.id,
        q.orgId,
        q.createdByUserId,
        q.title,
        q.statement,
        q.category,
        q.difficulty,
        q.durationMinutes,
        JSON.stringify(q.expectedCompetencies),
        JSON.stringify(q.testCases),
        q.isActive,
        q.createdAt,
        q.updatedAt,
      ]
    );
  }

  async saveAssessment(assessment: InterviewAssessment): Promise<void> {
    await upsertAssessment(this.pool, assessment);
  }

  async saveScorecard(
    assessment: InterviewAssessment,
    scorecard: InterviewScorecard
  ): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      // Serializes scorecard writes per assessment across API instances. A
      // compensation must extend the latest revision; a stale parent means
      // another request got there first.
      await client.query('SELECT id FROM public.interview_assessments WHERE id = $1 FOR UPDATE', [
        assessment.id,
      ]);
      if (scorecard.parentScorecardId) {
        const latest = await client.query<Row>(
          'SELECT id FROM public.interview_scorecards WHERE assessment_id = $1 ORDER BY revision_number DESC, created_at DESC, id DESC LIMIT 1',
          [assessment.id]
        );
        if (latest.rows[0]?.id !== scorecard.parentScorecardId) {
          throw new DomainError(
            'CONFLICT',
            'The scorecard changed while you were compensating it; reload and try again.'
          );
        }
      }
      await upsertAssessment(client, assessment);
      await insertScorecard(client, scorecard);
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK').catch(() => undefined);
      throw err;
    } finally {
      client.release();
    }
  }

  async saveAiFeedback(f: InterviewAiFeedback): Promise<void> {
    await this.pool.query(
      `INSERT INTO public.interview_ai_feedbacks
         (id, assessment_id, communication_clarity_score, technical_summary,
          suggested_improvements, is_advisory, requires_human_review,
          excluded_protected_attributes, created_at)
       VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7, $8, $9)
       ON CONFLICT (id) DO NOTHING`,
      [
        f.id,
        f.assessmentId,
        f.communicationClarityScore,
        f.technicalSummary,
        JSON.stringify(f.suggestedImprovements),
        f.isAdvisory,
        f.requiresHumanReview,
        f.excludedProtectedAttributes,
        f.createdAt,
      ]
    );
  }

  async eraseCandidate(candidateProfileId: string): Promise<void> {
    await this.pool.query(
      'DELETE FROM public.interview_assessments WHERE candidate_profile_id = $1',
      [candidateProfileId]
    );
  }
}

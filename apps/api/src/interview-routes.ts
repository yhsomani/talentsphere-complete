/**
 * Technical interview assessments (F-88, S-06, BR-169..BR-176). Moved out of
 * server.ts with no behaviour change (ADR-022, plan TS-12). The by-candidate
 * assessment index stays owned by server.ts because account erasure clears
 * it; the question, assessment, scorecard and AI feedback Maps are read only
 * here, so this module owns them.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  canTransitionApplication,
  compensateInterviewScorecard,
  createInterviewQuestion,
  DomainError,
  endInterviewAssessment,
  executeInterviewCode,
  generateAdvisoryAiFeedback,
  joinInterviewAssessment,
  reviewInterviewAssessment,
  scheduleInterviewAssessment,
  submitInterviewScorecard,
  updateRecordingConsent,
  type AuthPayload,
  type InterviewAiFeedback,
  type InterviewAssessment,
  type InterviewQuestion,
  type InterviewScorecard,
  type Job,
  type JobApplication,
  type OrgAction,
} from '@talentsphere/domain';
import {
  CompensateInterviewScorecardInputSchema,
  CreateInterviewQuestionInputSchema,
  ExecuteInterviewCodeInputSchema,
  ScheduleInterviewAssessmentInputSchema,
  SetRecordingConsentInputSchema,
  SubmitInterviewScorecardInputSchema,
} from '@talentsphere/contracts';
import type { CoreOp, StoredOrgMembership } from './storage/index.js';

export interface InterviewRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  memberMay(userId: string, orgId: string, action: OrgAction): boolean;
  persist(...ops: CoreOp[]): Promise<void>;
  auditLogs: { push(entry: unknown): void };
  nodeEnv: string;
  profilesByUserId: ReadonlyMap<string, { id: string }>;
  profilesById: ReadonlyMap<string, unknown>;
  orgMembershipsByUserId: ReadonlyMap<string, StoredOrgMembership[]>;
  applicationsById: ReadonlyMap<string, JobApplication>;
  jobsById: ReadonlyMap<string, Job>;
  interviewAssessmentsByCandidateId: Map<string, InterviewAssessment[]>;
}

export function registerInterviewRoutes(app: FastifyInstance, deps: InterviewRouteDeps): void {
  const {
    extractUser,
    memberMay,
    persist,
    auditLogs,
    nodeEnv,
    profilesByUserId,
    profilesById,
    orgMembershipsByUserId,
    applicationsById,
    jobsById,
    interviewAssessmentsByCandidateId,
  } = deps;

  const interviewQuestionsById = new Map<string, InterviewQuestion>();
  const interviewQuestionsByOrgId = new Map<string, InterviewQuestion[]>();
  const interviewAssessmentsById = new Map<string, InterviewAssessment>();
  const interviewAssessmentsByOrgId = new Map<string, InterviewAssessment[]>();
  const interviewScorecardsByAssessmentId = new Map<string, InterviewScorecard[]>();
  const interviewAiFeedbacksByAssessmentId = new Map<string, InterviewAiFeedback[]>();

  app.post('/api/v1/interviews/questions', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = CreateInterviewQuestionInputSchema.parse(req.body);

    const isMember = memberMay(session.userId, input.orgId, 'review_candidates');
    const isAdmin = session.roles.includes('platform_admin');
    if (!isMember && !isAdmin) {
      throw new DomainError(
        'FORBIDDEN',
        'User is not authorized to create questions for this organization.'
      );
    }

    const question = createInterviewQuestion({
      orgId: input.orgId,
      createdByUserId: session.userId,
      title: input.title,
      statement: input.statement,
      category: input.category,
      difficulty: input.difficulty,
      durationMinutes: input.durationMinutes,
      expectedCompetencies: input.expectedCompetencies,
      testCases: input.testCases,
    });

    interviewQuestionsById.set(question.id, question);
    const orgQuestions = interviewQuestionsByOrgId.get(question.orgId) || [];
    orgQuestions.push(question);
    interviewQuestionsByOrgId.set(question.orgId, orgQuestions);

    auditLogs.push({
      event: 'interview_question.created',
      actorId: session.userId,
      targetId: question.id,
      metadata: { orgId: question.orgId, title: question.title, category: question.category },
      timestamp: new Date().toISOString(),
    });

    return reply.status(201).send({ question });
  });

  app.get(
    '/api/v1/interviews/questions',
    async (req: FastifyRequest<{ Querystring: { orgId?: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { orgId } = req.query;
      if (!orgId) {
        throw new DomainError('VALIDATION_FAILED', 'orgId query parameter is required.');
      }

      // BR-173: Candidate cannot view company question bank
      if (
        session.roles.includes('candidate') &&
        !session.roles.includes('recruiter') &&
        !session.roles.includes('platform_admin')
      ) {
        throw new DomainError(
          'FORBIDDEN',
          'Interview question bank is company-scoped and not accessible to candidates (BR-173).'
        );
      }

      const isMember = memberMay(session.userId, orgId, 'review_candidates');
      const isAdmin = session.roles.includes('platform_admin');
      if (!isMember && !isAdmin) {
        throw new DomainError('FORBIDDEN', 'User is not a member of the requested organization.');
      }

      const questions = interviewQuestionsByOrgId.get(orgId) || [];
      return reply.status(200).send({ questions });
    }
  );

  // Who may act on an interview assessment. Every route below used to load
  // the assessment by id and act on it for ANY signed-in user — joining as
  // the interviewer, ending it, scoring it, and (through a scorecard) moving
  // another company's job application. The panel is the hiring org's members,
  // the assigned interviewer and platform admins; the candidate is the
  // assessed profile.
  function interviewAccess(session: { userId: string; roles: string[] }, a: InterviewAssessment) {
    const profile = profilesByUserId.get(session.userId);
    const isCandidate = profile !== undefined && profile.id === a.candidateProfileId;
    const isOrgMember = memberMay(session.userId, a.orgId, 'review_candidates');
    const isPanel =
      !isCandidate &&
      (isOrgMember ||
        session.userId === a.interviewerUserId ||
        session.roles.includes('platform_admin'));
    return { isCandidate, isPanel, isParticipant: isCandidate || isPanel };
  }

  function requireInterviewPanel(
    session: { userId: string; roles: string[] },
    a: InterviewAssessment
  ) {
    if (!interviewAccess(session, a).isPanel) {
      throw new DomainError('FORBIDDEN', 'Only the hiring team can do this for this interview.');
    }
  }

  function requireInterviewParticipant(
    session: { userId: string; roles: string[] },
    a: InterviewAssessment
  ) {
    const access = interviewAccess(session, a);
    if (!access.isParticipant) {
      throw new DomainError('FORBIDDEN', 'Access to this interview assessment is restricted.');
    }
    return access;
  }

  app.post('/api/v1/interviews/assessments', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = ScheduleInterviewAssessmentInputSchema.parse(req.body);

    const isMember = memberMay(session.userId, input.orgId, 'review_candidates');
    const isAdmin = session.roles.includes('platform_admin');
    if (!isMember && !isAdmin) {
      throw new DomainError(
        'FORBIDDEN',
        'User is not authorized to schedule interviews for this organization.'
      );
    }

    const candidateProfile = profilesById.get(input.candidateProfileId);
    if (!candidateProfile) {
      throw new DomainError(
        'NOT_FOUND',
        `Candidate profile ${input.candidateProfileId} not found.`
      );
    }

    // The interviewer must belong to the hiring organization: being assigned
    // grants panel access (scoring, ending, private notes).
    const interviewerIsMember = (orgMembershipsByUserId.get(input.interviewerUserId) || []).some(
      (m) => m.orgId === input.orgId
    );
    if (!interviewerIsMember) {
      throw new DomainError(
        'VALIDATION_FAILED',
        'The interviewer must be a member of the hiring organization.'
      );
    }

    // A linked application must be this organization's, for this candidate —
    // a scorecard on the assessment later moves that application.
    if (input.applicationId) {
      const linked = applicationsById.get(input.applicationId);
      const linkedJob = linked ? jobsById.get(linked.jobId) : undefined;
      if (
        !linked ||
        !linkedJob ||
        linkedJob.orgId !== input.orgId ||
        linked.candidateId !== input.candidateProfileId
      ) {
        throw new DomainError(
          'VALIDATION_FAILED',
          "applicationId must be an application to one of this organization's jobs from this candidate."
        );
      }
    }

    // Questions must be this organization's own: the panel reads each
    // question's hidden test cases, so another company's question ids would
    // open its private question bank (security audit SEC-03).
    for (const qid of input.questionIds ?? []) {
      if (interviewQuestionsById.get(qid)?.orgId !== input.orgId) {
        throw new DomainError(
          'VALIDATION_FAILED',
          "questionIds must be questions from this organization's own question bank."
        );
      }
    }

    const assessment = scheduleInterviewAssessment({
      orgId: input.orgId,
      applicationId: input.applicationId,
      candidateProfileId: input.candidateProfileId,
      interviewerUserId: input.interviewerUserId,
      title: input.title,
      scheduledAt: input.scheduledAt,
      durationMinutes: input.durationMinutes,
      meetingUrl: input.meetingUrl,
      questionIds: input.questionIds,
    });

    interviewAssessmentsById.set(assessment.id, assessment);
    const orgList = interviewAssessmentsByOrgId.get(assessment.orgId) || [];
    orgList.push(assessment);
    interviewAssessmentsByOrgId.set(assessment.orgId, orgList);

    const candList = interviewAssessmentsByCandidateId.get(assessment.candidateProfileId) || [];
    candList.push(assessment);
    interviewAssessmentsByCandidateId.set(assessment.candidateProfileId, candList);

    auditLogs.push({
      event: 'interview_assessment.scheduled',
      actorId: session.userId,
      targetId: assessment.id,
      metadata: { orgId: assessment.orgId, candidateProfileId: assessment.candidateProfileId },
      timestamp: new Date().toISOString(),
    });

    return reply.status(201).send({ assessment });
  });

  app.get(
    '/api/v1/interviews/assessments/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }

      const { isCandidate } = requireInterviewParticipant(session, assessment);

      // BR-173: Candidates receive questions with hidden test cases stripped
      const questions = assessment.questionIds
        .map((qid) => interviewQuestionsById.get(qid))
        // Never another organization's question, even on an assessment
        // scheduled before that was checked (SEC-03).
        .filter((q): q is InterviewQuestion => q !== undefined && q.orgId === assessment.orgId)
        .map((q) => {
          if (isCandidate) {
            return {
              ...q,
              testCases: q.testCases.filter((tc) => !tc.isHidden),
            };
          }
          return q;
        });

      return reply.status(200).send({ assessment, questions });
    }
  );

  app.post(
    '/api/v1/interviews/assessments/:id/join',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }

      const { isCandidate } = requireInterviewParticipant(session, assessment);
      const role: 'candidate' | 'interviewer' = isCandidate ? 'candidate' : 'interviewer';

      const updated = joinInterviewAssessment(assessment, role);
      interviewAssessmentsById.set(updated.id, updated);

      auditLogs.push({
        event: 'interview.joined',
        actorId: session.userId,
        targetId: updated.id,
        metadata: { role, status: updated.status },
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({ assessment: updated, meetingUrl: updated.meetingUrl });
    }
  );

  app.post(
    '/api/v1/interviews/assessments/:id/consent',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }

      const { isCandidate } = requireInterviewParticipant(session, assessment);
      const input = SetRecordingConsentInputSchema.parse(req.body);
      const role: 'candidate' | 'interviewer' = isCandidate ? 'candidate' : 'interviewer';

      const updated = updateRecordingConsent(assessment, role, input.consent);
      interviewAssessmentsById.set(updated.id, updated);

      return reply.status(200).send({ assessment: updated });
    }
  );

  app.post(
    '/api/v1/interviews/assessments/:id/end',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }

      requireInterviewPanel(session, assessment);

      const body = (req.body as any) || {};
      const resolution = body.resolution || 'completed';
      if (!['completed', 'cancelled', 'no_show'].includes(resolution)) {
        throw new DomainError(
          'VALIDATION_FAILED',
          `Invalid resolution '${resolution}'. Must be completed, cancelled, or no_show.`
        );
      }

      const updated = endInterviewAssessment(assessment, resolution);
      interviewAssessmentsById.set(updated.id, updated);

      auditLogs.push({
        event: 'interview.ended',
        actorId: session.userId,
        targetId: updated.id,
        metadata: { resolution: updated.status },
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({ assessment: updated });
    }
  );

  app.post(
    '/api/v1/interviews/assessments/:id/code',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }
      const { isCandidate } = requireInterviewParticipant(session, assessment);

      // No sandbox executes submitted programs. Never publish simulated test
      // results as real hiring-assessment evidence outside local development.
      if (nodeEnv === 'production' || nodeEnv === 'staging') {
        throw new DomainError(
          'SERVICE_UNAVAILABLE',
          'Automated code execution is unavailable until a real isolated sandbox is configured.'
        );
      }
      const input = ExecuteInterviewCodeInputSchema.parse(req.body);
      let testCases = input.customTestCases || [];
      if (input.questionId) {
        // Only this assessment's questions: any other id could be another
        // company's private question bank.
        if (!assessment.questionIds.includes(input.questionId)) {
          throw new DomainError('NOT_FOUND', 'That question is not part of this interview.');
        }
        const q = interviewQuestionsById.get(input.questionId);
        if (q && q.orgId === assessment.orgId) {
          testCases = q.testCases;
        }
      }

      const result = executeInterviewCode(input.code, testCases);
      // BR-173: the candidate learns whether hidden tests passed, never their
      // inputs or expected outputs.
      if (isCandidate) {
        return reply.status(200).send({
          result: {
            ...result,
            runs: result.runs.map((run, index) =>
              testCases[index]?.isHidden ? { hidden: true, passed: run.passed } : run
            ),
          },
        });
      }
      return reply.status(200).send({ result });
    }
  );

  app.post(
    '/api/v1/interviews/assessments/:id/scorecard',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }

      // Candidate is forbidden from submitting scorecard (BR-176)
      const userProfile = profilesByUserId.get(session.userId);
      if (userProfile && userProfile.id === assessment.candidateProfileId) {
        throw new DomainError(
          'FORBIDDEN',
          'Candidates are not authorized to submit interview scorecards.'
        );
      }
      requireInterviewPanel(session, assessment);

      const input = SubmitInterviewScorecardInputSchema.parse(req.body);
      const { assessment: scoredAssessment, scorecard } = submitInterviewScorecard(assessment, {
        interviewerUserId: session.userId,
        technicalCorrectness: input.technicalCorrectness,
        communication: input.communication,
        problemSolving: input.problemSolving,
        codeQuality: input.codeQuality,
        recommendation: input.recommendation,
        strengths: input.strengths,
        areasForImprovement: input.areasForImprovement,
        privateNotes: input.privateNotes,
      });

      interviewAssessmentsById.set(scoredAssessment.id, scoredAssessment);
      const cards = interviewScorecardsByAssessmentId.get(id) || [];
      cards.push(scorecard);
      interviewScorecardsByAssessmentId.set(id, cards);

      // If linked to job application, update application notes/evaluation
      // Only along the ATS state machine: a scorecard must not resurrect a
      // rejected, withdrawn or hired application (it used to set the status
      // directly, bypassing BR-03/BR-40 and the persisted record).
      if (assessment.applicationId) {
        const linked = applicationsById.get(assessment.applicationId);
        const linkedJob = linked ? jobsById.get(linked.jobId) : undefined;
        // Re-checked here, not only at scheduling: the application must still
        // be this organization's (BR-12) before a scorecard may move it.
        if (
          linked &&
          linkedJob?.orgId === assessment.orgId &&
          canTransitionApplication(linked.status, 'interviewing')
        ) {
          await persist({
            kind: 'application',
            base: linked,
            value: { ...linked, status: 'interviewing', updatedAt: new Date().toISOString() },
          });
        }
      }

      auditLogs.push({
        event: 'interview.scorecard_submitted',
        actorId: session.userId,
        targetId: scorecard.id,
        metadata: {
          assessmentId: id,
          overallScore: scorecard.overallScore,
          recommendation: scorecard.recommendation,
        },
        timestamp: new Date().toISOString(),
      });

      return reply.status(201).send({ scorecard, assessment: scoredAssessment });
    }
  );

  app.post(
    '/api/v1/interviews/assessments/:id/scorecard/compensate',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }

      const userProfile = profilesByUserId.get(session.userId);
      if (userProfile && userProfile.id === assessment.candidateProfileId) {
        throw new DomainError(
          'FORBIDDEN',
          'Candidates are not authorized to submit scorecard compensations.'
        );
      }
      requireInterviewPanel(session, assessment);

      const cards = interviewScorecardsByAssessmentId.get(id) || [];
      if (cards.length === 0) {
        throw new DomainError('NOT_FOUND', 'No existing scorecard found to compensate.');
      }

      const latest = cards[cards.length - 1];
      const input = CompensateInterviewScorecardInputSchema.parse(req.body);

      const { assessment: scoredAssessment, scorecard: compensated } = compensateInterviewScorecard(
        latest,
        assessment,
        {
          interviewerUserId: session.userId,
          technicalCorrectness: input.technicalCorrectness,
          communication: input.communication,
          problemSolving: input.problemSolving,
          codeQuality: input.codeQuality,
          recommendation: input.recommendation,
          strengths: input.strengths,
          areasForImprovement: input.areasForImprovement,
          compensationReason: input.compensationReason,
          privateNotes: input.privateNotes,
        }
      );

      interviewAssessmentsById.set(scoredAssessment.id, scoredAssessment);
      cards.push(compensated);
      interviewScorecardsByAssessmentId.set(id, cards);

      auditLogs.push({
        event: 'interview.scorecard_compensated',
        actorId: session.userId,
        targetId: compensated.id,
        metadata: { parentScorecardId: latest.id, revisionNumber: compensated.revisionNumber },
        timestamp: new Date().toISOString(),
      });

      return reply.status(201).send({ scorecard: compensated, assessment: scoredAssessment });
    }
  );

  app.get(
    '/api/v1/interviews/assessments/:id/scorecards',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }

      const { isCandidate } = requireInterviewParticipant(session, assessment);

      const cards = interviewScorecardsByAssessmentId.get(id) || [];

      // BR-176: Candidate view strips private notes and revision details
      if (isCandidate) {
        const publicCards = cards.map((c) => ({
          id: c.id,
          assessmentId: c.assessmentId,
          overallScore: c.overallScore,
          strengths: c.strengths,
          areasForImprovement: c.areasForImprovement,
          recommendation: c.recommendation,
          createdAt: c.createdAt,
        }));
        return reply.status(200).send({ scorecards: publicCards });
      }

      return reply.status(200).send({ scorecards: cards });
    }
  );

  app.post(
    '/api/v1/interviews/assessments/:id/ai-feedback',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }
      requireInterviewPanel(session, assessment);

      const feedback = generateAdvisoryAiFeedback(assessment);
      const list = interviewAiFeedbacksByAssessmentId.get(id) || [];
      list.push(feedback);
      interviewAiFeedbacksByAssessmentId.set(id, list);

      return reply.status(200).send({ feedback });
    }
  );

  app.post(
    '/api/v1/interviews/assessments/:id/review',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }

      requireInterviewPanel(session, assessment);
      const reviewed = reviewInterviewAssessment(assessment);
      interviewAssessmentsById.set(reviewed.id, reviewed);

      auditLogs.push({
        event: 'interview.reviewed',
        actorId: session.userId,
        targetId: reviewed.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({ assessment: reviewed });
    }
  );
}

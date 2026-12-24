/**
 * Technical interview assessments (F-88, S-06, BR-169..BR-176). Moved out of
 * server.ts with no behaviour change (ADR-022, plan TS-12). Durable (CF-43,
 * migration 00026): every write goes to `storage.interviews` first, then the
 * Maps below, which this module owns and which `hydrate` rebuilds at boot.
 * Account erasure calls `eraseCandidate` on the returned handle.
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
  isPlatformAdmin,
  assertMayViewQuestionBank,
} from '@talentsphere/domain';
import {
  CompensateInterviewScorecardInputSchema,
  CreateInterviewQuestionInputSchema,
  ExecuteInterviewCodeInputSchema,
  ScheduleInterviewAssessmentInputSchema,
  SetRecordingConsentInputSchema,
  SubmitInterviewScorecardInputSchema,
} from '@talentsphere/contracts';
import { runFollowUp } from './follow-up.js';
import type { CoreOp, Storage, StoredOrgMembership } from './storage/index.js';
import type { InterviewState } from './storage/interview-store.js';

export interface InterviewRoutes {
  /** Rebuilds the read model from the durable store at boot. */
  hydrate(state: InterviewState): void;
  /** Account erasure: drops a candidate's assessments, scorecards and feedback. */
  eraseCandidate(candidateProfileId: string): Promise<void>;
}

export interface InterviewRouteDeps {
  storage: Pick<Storage, 'interviews'>;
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
}

export function registerInterviewRoutes(
  app: FastifyInstance,
  deps: InterviewRouteDeps
): InterviewRoutes {
  const {
    storage,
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
  } = deps;

  const isMemberOf = (userId: string, orgId: string): boolean =>
    (orgMembershipsByUserId.get(userId) || []).some((m) => m.orgId === orgId);

  const interviewQuestionsById = new Map<string, InterviewQuestion>();
  const interviewQuestionsByOrgId = new Map<string, InterviewQuestion[]>();
  const interviewAssessmentsById = new Map<string, InterviewAssessment>();
  const interviewAssessmentsByOrgId = new Map<string, InterviewAssessment[]>();
  const interviewAssessmentsByCandidateId = new Map<string, InterviewAssessment[]>();
  const interviewScorecardsByAssessmentId = new Map<string, InterviewScorecard[]>();
  const interviewAiFeedbacksByAssessmentId = new Map<string, InterviewAiFeedback[]>();

  const push = <T>(map: Map<string, T[]>, key: string, value: T) =>
    map.set(key, [...(map.get(key) || []), value]);
  const indexQuestion = (q: InterviewQuestion) => {
    interviewQuestionsById.set(q.id, q);
    push(interviewQuestionsByOrgId, q.orgId, q);
  };
  const indexAssessment = (a: InterviewAssessment) => {
    interviewAssessmentsById.set(a.id, a);
    push(interviewAssessmentsByOrgId, a.orgId, a);
    push(interviewAssessmentsByCandidateId, a.candidateProfileId, a);
  };

  // Handlers read an assessment, await the store, then write a full snapshot
  // back. Without this, two requests on one assessment (a consent grant and a
  // withdrawal, two compensations) could both read the same state and the
  // later write would undo the earlier one. One chain per assessment, in this
  // process; the store's transaction guards the cross-replica case.
  const assessmentLocks = new Map<string, Promise<unknown>>();
  const locked =
    <R>(
      handler: (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => Promise<R>
    ) =>
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply): Promise<R> => {
      const id = req.params.id;
      const previous = assessmentLocks.get(id) ?? Promise.resolve();
      const run = previous.catch(() => undefined).then(() => handler(req, reply));
      const tail = run.catch(() => undefined);
      assessmentLocks.set(id, tail);
      try {
        return await run;
      } finally {
        if (assessmentLocks.get(id) === tail) assessmentLocks.delete(id);
      }
    };

  const handle: InterviewRoutes = {
    hydrate(state) {
      for (const q of state.questions) indexQuestion(q);
      for (const a of state.assessments) indexAssessment(a);
      for (const s of state.scorecards) push(interviewScorecardsByAssessmentId, s.assessmentId, s);
      for (const f of state.aiFeedbacks)
        push(interviewAiFeedbacksByAssessmentId, f.assessmentId, f);
    },
    async eraseCandidate(candidateProfileId) {
      await storage.interviews.eraseCandidate(candidateProfileId);
      const gone = interviewAssessmentsByCandidateId.get(candidateProfileId) || [];
      for (const a of gone) {
        interviewAssessmentsById.delete(a.id);
        interviewScorecardsByAssessmentId.delete(a.id);
        interviewAiFeedbacksByAssessmentId.delete(a.id);
      }
      const goneIds = new Set(gone.map((a) => a.id));
      for (const orgId of new Set(gone.map((a) => a.orgId))) {
        interviewAssessmentsByOrgId.set(
          orgId,
          (interviewAssessmentsByOrgId.get(orgId) || []).filter((a) => !goneIds.has(a.id))
        );
      }
      interviewAssessmentsByCandidateId.delete(candidateProfileId);
    },
  };

  app.post('/api/v1/interviews/questions', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = CreateInterviewQuestionInputSchema.parse(req.body);

    const isMember = memberMay(session.userId, input.orgId, 'review_candidates');
    const isAdmin = isPlatformAdmin(session.roles);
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

    await storage.interviews.saveQuestion(question);
    indexQuestion(question);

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

      assertMayViewQuestionBank(session.roles);

      const isMember = memberMay(session.userId, orgId, 'review_candidates');
      const isAdmin = isPlatformAdmin(session.roles);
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
  // another company's job application. The panel is the hiring org's members
  // who may review candidates, the assigned interviewer for as long as they
  // are a member, and platform admins; the candidate is the assessed profile.
  function interviewAccess(session: { userId: string; roles: string[] }, a: InterviewAssessment) {
    const profile = profilesByUserId.get(session.userId);
    const isCandidate = profile !== undefined && profile.id === a.candidateProfileId;
    const isReviewer = memberMay(session.userId, a.orgId, 'review_candidates');
    const isAssignedInterviewer =
      session.userId === a.interviewerUserId && isMemberOf(session.userId, a.orgId);
    const isPanel =
      !isCandidate && (isReviewer || isAssignedInterviewer || isPlatformAdmin(session.roles));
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
    const isAdmin = isPlatformAdmin(session.roles);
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
    if (!isMemberOf(input.interviewerUserId, input.orgId)) {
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

    await storage.interviews.saveAssessment(assessment);
    indexAssessment(assessment);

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
    locked(async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }

      const { isCandidate } = requireInterviewParticipant(session, assessment);
      const role: 'candidate' | 'interviewer' = isCandidate ? 'candidate' : 'interviewer';

      const updated = joinInterviewAssessment(assessment, role);
      await storage.interviews.saveAssessment(updated);
      interviewAssessmentsById.set(updated.id, updated);

      auditLogs.push({
        event: 'interview.joined',
        actorId: session.userId,
        targetId: updated.id,
        metadata: { role, status: updated.status },
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({ assessment: updated, meetingUrl: updated.meetingUrl });
    })
  );

  app.post(
    '/api/v1/interviews/assessments/:id/consent',
    locked(async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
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
      await storage.interviews.saveAssessment(updated);
      interviewAssessmentsById.set(updated.id, updated);

      return reply.status(200).send({ assessment: updated });
    })
  );

  app.post(
    '/api/v1/interviews/assessments/:id/end',
    locked(async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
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
      await storage.interviews.saveAssessment(updated);
      interviewAssessmentsById.set(updated.id, updated);

      auditLogs.push({
        event: 'interview.ended',
        actorId: session.userId,
        targetId: updated.id,
        metadata: { resolution: updated.status },
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({ assessment: updated });
    })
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
    locked(async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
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

      await storage.interviews.saveScorecard(scoredAssessment, scorecard);
      interviewAssessmentsById.set(scoredAssessment.id, scoredAssessment);
      push(interviewScorecardsByAssessmentId, id, scorecard);

      // A scorecard moves its linked application, only along the ATS state
      // machine: it must not resurrect a rejected, withdrawn or hired one
      // (BR-03/BR-040). The scorecard is saved by now, so a move that fails
      // must not answer that scoring failed: a second try would add a second
      // scorecard.
      const { applicationId } = assessment;
      if (applicationId) {
        await runFollowUp(req.log, 'move application after scorecard', async () => {
          const linked = applicationsById.get(applicationId);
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
        });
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
    })
  );

  app.post(
    '/api/v1/interviews/assessments/:id/scorecard/compensate',
    locked(async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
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

      await storage.interviews.saveScorecard(scoredAssessment, compensated);
      interviewAssessmentsById.set(scoredAssessment.id, scoredAssessment);
      push(interviewScorecardsByAssessmentId, id, compensated);

      auditLogs.push({
        event: 'interview.scorecard_compensated',
        actorId: session.userId,
        targetId: compensated.id,
        metadata: { parentScorecardId: latest.id, revisionNumber: compensated.revisionNumber },
        timestamp: new Date().toISOString(),
      });

      return reply.status(201).send({ scorecard: compensated, assessment: scoredAssessment });
    })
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

      // No AI provider reads the interview. Never store simulated feedback about
      // a real candidate outside local development (GAP-344).
      if (nodeEnv === 'production' || nodeEnv === 'staging') {
        throw new DomainError(
          'SERVICE_UNAVAILABLE',
          'AI interview feedback is unavailable until an AI provider is connected.'
        );
      }
      const feedback = generateAdvisoryAiFeedback(assessment);
      await storage.interviews.saveAiFeedback(feedback);
      push(interviewAiFeedbacksByAssessmentId, id, feedback);

      return reply.status(200).send({ feedback });
    }
  );

  app.post(
    '/api/v1/interviews/assessments/:id/review',
    locked(async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const assessment = interviewAssessmentsById.get(id);
      if (!assessment) {
        throw new DomainError('NOT_FOUND', `Interview assessment ${id} not found.`);
      }

      requireInterviewPanel(session, assessment);
      const reviewed = reviewInterviewAssessment(assessment);
      await storage.interviews.saveAssessment(reviewed);
      interviewAssessmentsById.set(reviewed.id, reviewed);

      auditLogs.push({
        event: 'interview.reviewed',
        actorId: session.userId,
        targetId: reviewed.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({ assessment: reviewed });
    })
  );

  return handle;
}

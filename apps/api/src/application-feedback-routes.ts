/**
 * Application feedback loop (F-122, BR-217..BR-224, P-02). Moved out of
 * server.ts with no behaviour change (ADR-022, plan TS-12). The feedback and
 * template Maps are read only here, so this module owns them.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  computeFeedbackAggregateInsights,
  createApplicationFeedback,
  createFeedbackTemplate,
  DomainError,
  markFeedbackViewed,
  requestApplicationFeedback,
  type ApplicationFeedback,
  type AuthPayload,
  type FeedbackTemplate,
  type Job,
  type JobApplication,
  type OrgAction,
  type Skill,
} from '@talentsphere/domain';
import {
  CreateApplicationFeedbackInputSchema,
  CreateFeedbackTemplateInputSchema,
} from '@talentsphere/contracts';

export interface ApplicationFeedbackRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  memberMay(userId: string, orgId: string, action: OrgAction): boolean;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  auditLogs: { push(entry: unknown): void };
  applicationsById: ReadonlyMap<string, JobApplication>;
  jobsById: ReadonlyMap<string, Job>;
  profilesById: ReadonlyMap<string, { userId: string }>;
  skillsById: ReadonlyMap<string, Skill>;
}

export function registerApplicationFeedbackRoutes(
  app: FastifyInstance,
  deps: ApplicationFeedbackRouteDeps
): void {
  const {
    extractUser,
    memberMay,
    dispatchJob,
    auditLogs,
    applicationsById,
    jobsById,
    profilesById,
    skillsById,
  } = deps;

  const applicationFeedbackByAppId = new Map<string, ApplicationFeedback>();
  const feedbackTemplatesByOrgId = new Map<string, FeedbackTemplate[]>();

  app.post(
    '/api/v1/applications/:id/feedback',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const input = CreateApplicationFeedbackInputSchema.parse(req.body);

      const application = applicationsById.get(id);
      if (!application) {
        throw new DomainError('NOT_FOUND', `Application with ID ${id} not found.`);
      }

      const job = jobsById.get(application.jobId);
      if (!job) {
        throw new DomainError('NOT_FOUND', `Associated job for application ${id} not found.`);
      }

      const isRecruiterForJob = memberMay(session.userId, job.orgId, 'review_candidates');
      const isAdmin = session.roles.includes('platform_admin');

      if (!isRecruiterForJob && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          'Only recruiters of the hiring organization can provide feedback (BR-12).'
        );
      }

      if (input.suggestedSkillIds && input.suggestedSkillIds.length > 0) {
        for (const skillId of input.suggestedSkillIds) {
          if (!skillsById.has(skillId)) {
            throw new DomainError(
              'VALIDATION_FAILED',
              `Skill ID ${skillId} is not a valid canonical skill (BR-144).`
            );
          }
        }
      }

      const feedback = createApplicationFeedback({
        applicationId: application.id,
        candidateId: application.candidateId,
        jobId: application.jobId,
        orgId: job.orgId,
        stage: input.stage,
        reasonCategory: input.reasonCategory,
        strengths: input.strengths,
        areasForImprovement: input.areasForImprovement,
        actionableAdvice: input.actionableAdvice,
        suggestedSkillIds: input.suggestedSkillIds,
        isAiAssisted: input.isAiAssisted,
        humanReviewed: input.humanReviewed,
        actor: {
          userId: session.userId,
          roles: session.roles,
          orgId: job.orgId,
        },
      });

      applicationFeedbackByAppId.set(application.id, feedback);

      await dispatchJob({
        type: 'application.feedback_delivered',
        payload: { applicationId: application.id, candidateId: application.candidateId },
        enqueuedAt: new Date().toISOString(),
      });

      auditLogs.push({
        event: 'application.feedback_provided',
        actorId: session.userId,
        targetId: feedback.id,
        metadata: {
          applicationId: application.id,
          reasonCategory: feedback.reasonCategory,
        },
        timestamp: new Date().toISOString(),
      });

      return reply.status(201).send({
        message: 'Application feedback provided successfully.',
        feedback,
      });
    }
  );

  app.get(
    '/api/v1/applications/:id/feedback',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;

      const application = applicationsById.get(id);
      if (!application) {
        throw new DomainError('NOT_FOUND', `Application with ID ${id} not found.`);
      }

      const feedback = applicationFeedbackByAppId.get(id);
      if (!feedback) {
        throw new DomainError('NOT_FOUND', `No feedback recorded for application ${id}.`);
      }

      const candidateProfile = profilesById.get(application.candidateId);
      const isCandidateOwner = candidateProfile?.userId === session.userId;

      const job = jobsById.get(application.jobId);
      const isRecruiterForJob = job
        ? memberMay(session.userId, job.orgId, 'review_candidates')
        : false;
      const isAdmin = session.roles.includes('platform_admin');

      if (!isCandidateOwner && !isRecruiterForJob && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          'Application feedback is private and visible only to the candidate (BR-219).'
        );
      }

      let result = feedback;
      if (isCandidateOwner && candidateProfile) {
        result = markFeedbackViewed(feedback, candidateProfile.userId, session.userId);
        applicationFeedbackByAppId.set(id, result);
      }

      return reply.status(200).send({ feedback: result });
    }
  );

  app.post(
    '/api/v1/applications/:id/feedback/request',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;

      const application = applicationsById.get(id);
      if (!application) {
        throw new DomainError('NOT_FOUND', `Application with ID ${id} not found.`);
      }

      const candidateProfile = profilesById.get(application.candidateId);
      if (!candidateProfile || candidateProfile.userId !== session.userId) {
        throw new DomainError(
          'FORBIDDEN',
          'Candidates may only request feedback for their own applications.'
        );
      }

      const reqResult = requestApplicationFeedback(
        application.updatedAt,
        candidateProfile.userId,
        session.userId
      );

      const existingFeedback = applicationFeedbackByAppId.get(id);
      if (existingFeedback) {
        if (existingFeedback.status === 'provided' || existingFeedback.status === 'viewed') {
          return reply.status(200).send({
            message: 'Feedback has already been provided for this application.',
            feedback: existingFeedback,
          });
        }
        existingFeedback.status = 'requested';
        existingFeedback.requestedAt = reqResult.requestedAt;
        applicationFeedbackByAppId.set(id, existingFeedback);
      }

      auditLogs.push({
        event: 'application.feedback_requested',
        actorId: session.userId,
        targetId: application.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({
        message: 'Feedback requested successfully from hiring team.',
        requestedAt: reqResult.requestedAt,
      });
    }
  );

  app.post(
    '/api/v1/organizations/:orgId/feedback-templates',
    async (req: FastifyRequest<{ Params: { orgId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { orgId } = req.params;
      const input = CreateFeedbackTemplateInputSchema.parse(req.body);

      const isMember = memberMay(session.userId, orgId, 'manage_jobs');
      const isAdmin = session.roles.includes('platform_admin');

      if (!isMember && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          'Only organization members can configure feedback templates (BR-224).'
        );
      }

      const template = createFeedbackTemplate({
        orgId,
        templateName: input.templateName,
        stage: input.stage,
        reasonCategory: input.reasonCategory,
        defaultStrengths: input.defaultStrengths,
        defaultAreasForImprovement: input.defaultAreasForImprovement,
        defaultActionableAdvice: input.defaultActionableAdvice,
        actor: {
          userId: session.userId,
          roles: session.roles,
          orgId,
        },
      });

      const list = feedbackTemplatesByOrgId.get(orgId) || [];
      list.push(template);
      feedbackTemplatesByOrgId.set(orgId, list);

      return reply.status(201).send({
        message: 'Feedback template created successfully.',
        template,
      });
    }
  );

  app.get(
    '/api/v1/organizations/:orgId/feedback-templates',
    async (req: FastifyRequest<{ Params: { orgId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { orgId } = req.params;

      const isMember = memberMay(session.userId, orgId, 'review_candidates');
      const isAdmin = session.roles.includes('platform_admin');

      if (!isMember && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          'Access to feedback templates is restricted to organization members.'
        );
      }

      const templates = feedbackTemplatesByOrgId.get(orgId) || [];
      return reply.status(200).send({ templates });
    }
  );

  app.get(
    '/api/v1/feedback/aggregate-insights',
    async (_req: FastifyRequest, reply: FastifyReply) => {
      const allFeedbacks = Array.from(applicationFeedbackByAppId.values());
      const insights = computeFeedbackAggregateInsights(allFeedbacks, 10);
      return reply.status(200).send({ insights });
    }
  );
}

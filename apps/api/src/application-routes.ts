/**
 * Job applications: apply, list one's own, read one, the hiring team's list
 * and every move after submission (F-06, BR-02, BR-15..BR-041). Moved out of
 * server.ts with no behaviour change (ADR-022, plan TS-12); the shared read
 * model is passed in, so these routes see exactly what they saw before.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  applicationForCandidate,
  sharesCandidateWithTeam,
  withdrawnApplicationForTeam,
  applicationMoveAudit,
  assertAttachableEvidence,
  candidateApplicationUpdate,
  type createNotificationEntity,
  DomainError,
  evidenceSummaryForReviewers,
  rolesForReviewers,
  hiringTeamApplicationUpdate,
  isPlatformAdmin,
  submitJobApplication,
  transitionApplicationState,
  type AuthPayload,
  type Evidence,
  type Job,
  type JobApplication,
  type Notification,
  type OrgAction,
  type Profile,
  type VerifiedWorkHistory,
} from '@talentsphere/domain';
import {
  SubmitApplicationInputSchema,
  TransitionApplicationInputSchema,
} from '@talentsphere/contracts';
import { runFollowUp } from './follow-up.js';
import type { CoreOp, StoredOrganization } from './storage/index.js';

export interface ApplicationRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  memberMay(userId: string, orgId: string, action: OrgAction): boolean;
  persist(...ops: CoreOp[]): Promise<void>;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  /** The notification to store, or null when the recipient does not want it. */
  notificationFor(
    params: Parameters<typeof createNotificationEntity>[0],
    options?: { always: boolean }
  ): Notification | null;
  /** Profile ids of the company's hiring team, without the given account. */
  orgMemberProfileIds(orgId: string, exceptUserId?: string): string[];
  /** Whether the job was announced, is the team's own, or already has a draft or application of the person (GAP-331). */
  mayKnowJob(session: AuthPayload, candidateProfileId: string, job: Job): Promise<boolean>;
  /** Closes the candidate's draft for a job after they applied to it (F-36). */
  markDraftSubmitted(candidateProfileId: string, jobId: string): Promise<void>;
  auditLogs: { push(entry: unknown): void };
  organizationsById: ReadonlyMap<string, StoredOrganization>;
  profilesById: ReadonlyMap<string, Profile>;
  profilesByUserId: ReadonlyMap<string, Profile>;
  jobsById: ReadonlyMap<string, Job>;
  evidenceById: ReadonlyMap<string, Evidence>;
  applicationsById: ReadonlyMap<string, JobApplication>;
  applicationsByJobId: ReadonlyMap<string, JobApplication[]>;
  applicationsByCandidateId: ReadonlyMap<string, JobApplication[]>;
  /** The roles in a person's work history, by user id. */
  workHistoriesOf(userId: string): VerifiedWorkHistory[];
}

export function registerApplicationRoutes(app: FastifyInstance, deps: ApplicationRouteDeps): void {
  const {
    extractUser,
    memberMay,
    persist,
    dispatchJob,
    notificationFor,
    orgMemberProfileIds,
    mayKnowJob,
    markDraftSubmitted,
    auditLogs,
    organizationsById,
    profilesById,
    profilesByUserId,
    jobsById,
    evidenceById,
    applicationsById,
    applicationsByJobId,
    applicationsByCandidateId,
    workHistoriesOf,
  } = deps;

  /**
   * How a person may use an application: as its candidate, as a member of the
   * team who reviews candidates, or as a platform admin. To everybody else it
   * does not exist: the same answer as for an unknown id (GAP-291).
   */
  const accessTo = (id: string, session: AuthPayload) => {
    const application = applicationsById.get(id);
    const job = application && jobsById.get(application.jobId);
    const isCandidate =
      !!application && profilesByUserId.get(session.userId)?.id === application.candidateId;
    const isReviewer = !!job && memberMay(session.userId, job.orgId, 'review_candidates');
    if (!application || !(isCandidate || isReviewer || isPlatformAdmin(session.roles))) {
      throw new DomainError('NOT_FOUND', `Application ${id} not found.`);
    }
    return { application, job, isCandidate, isReviewer };
  };

  app.post(
    '/api/v1/jobs/:id/apply',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id: jobId } = req.params;
      const input = SubmitApplicationInputSchema.parse(req.body);

      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Profile required before submitting job applications.');
      }

      const job = jobsById.get(jobId);
      if (!job || !(await mayKnowJob(session, profile.id, job))) {
        throw new DomainError('NOT_FOUND', `Job with ID ${jobId} not found.`);
      }

      if (input.attachedEvidenceIds && input.attachedEvidenceIds.length > 0) {
        for (const evId of input.attachedEvidenceIds) {
          const ev = evidenceById.get(evId);
          if (!ev) {
            throw new DomainError('NOT_FOUND', `Evidence item ${evId} not found.`);
          }
          if (ev.subjectId !== profile.id) {
            throw new DomainError(
              'FORBIDDEN',
              `Evidence item ${evId} does not belong to your profile.`
            );
          }
          assertAttachableEvidence(ev);
        }
      }

      const existingApps = Array.from(applicationsById.values());
      const application = submitJobApplication({
        jobId,
        jobStatus: job.status,
        candidateProfileId: profile.id,
        actor: {
          userId: session.userId,
          roles: session.roles,
          isOrgMember: memberMay(session.userId, job.orgId, 'view_jobs'),
        },
        existingApplications: existingApps,
        coverLetter: input.coverLetter,
        attachedEvidenceIds: input.attachedEvidenceIds,
      });

      // The hiring team hears about it in the same transaction. No candidate
      // name in the text: notifications outlive a candidate's erasure.
      const hiringNotices = orgMemberProfileIds(job.orgId, session.userId)
        .map((recipientId) =>
          notificationFor({
            recipientId,
            type: 'application_received',
            title: `New application: ${job.title}`,
            body: `A candidate applied to ${job.title}. Review them in your pipeline.`,
            referenceType: 'job',
            referenceId: job.id,
          })
        )
        .filter((n): n is Notification => n !== null);
      await persist(
        { kind: 'application', value: application },
        ...hiringNotices.map((value) => ({ kind: 'notification' as const, value }))
      );

      // Mark candidate draft as submitted if exists (F-36). It runs in the
      // draft's own write queue, after any autosave already in flight (GAP-268).
      await runFollowUp(req.log, 'close application draft', () =>
        markDraftSubmitted(profile.id, jobId)
      );

      await dispatchJob({
        type: 'application.submitted',
        payload: { applicationId: application.id, jobId, candidateId: profile.id },
        enqueuedAt: new Date().toISOString(),
      });

      auditLogs.push({
        event: 'application.submitted',
        actorId: session.userId,
        targetId: application.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(201).send({
        message: 'Application submitted successfully.',
        application,
      });
    }
  );

  app.get('/api/v1/applications/my', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Profile not found.');
    }

    const list = [...(applicationsByCandidateId.get(profile.id) || [])].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
    const withJobDetails = list.map((app) => {
      const job = jobsById.get(app.jobId);
      const org = job ? organizationsById.get(job.orgId) : undefined;
      return {
        ...applicationForCandidate(app),
        job: job
          ? { ...job, organization: org ? { id: org.id, name: org.name } : undefined }
          : undefined,
      };
    });

    return reply.status(200).send({ applications: withJobDetails });
  });

  app.get(
    '/api/v1/applications/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const { application, isCandidate } = accessTo(id, session);

      // The candidate never sees the hiring team's private rejection note (C-18),
      // also when they have joined that team since (GAP-335).
      const visible = isCandidate
        ? applicationForCandidate(application)
        : sharesCandidateWithTeam(application)
          ? application
          : withdrawnApplicationForTeam(application);
      return reply.status(200).send({ application: visible });
    }
  );

  app.get(
    '/api/v1/jobs/:id/applications',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id: jobId } = req.params;

      const job = jobsById.get(jobId);
      if (!job) {
        throw new DomainError('NOT_FOUND', `Job with ID ${jobId} not found.`);
      }

      const isMember = memberMay(session.userId, job.orgId, 'review_candidates');
      const isAdmin = isPlatformAdmin(session.roles);

      if (!isMember && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          'Access to candidate applications is restricted to authorized recruiters for this organization (BR-040).'
        );
      }

      const list = [...(applicationsByJobId.get(jobId) || [])].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt)
      );
      const enriched = list.map((app) => {
        const candidate = profilesById.get(app.candidateId);
        if (!sharesCandidateWithTeam(app)) {
          return {
            ...withdrawnApplicationForTeam(app),
            candidate: candidate && {
              id: candidate.id,
              userId: candidate.userId,
              fullName: candidate.fullName,
            },
            evidence: [],
            workHistorySummary: { roles: 0, emailVerifiedRoles: 0, bestTier: 'none' as const },
            workHistory: [],
          };
        }
        // Verified work history is the evidence recruiters weigh most; give the
        // pipeline a summary without a request per applicant.
        const histories = candidate ? workHistoriesOf(candidate.userId) : [];
        return {
          ...(candidate?.userId === session.userId ? applicationForCandidate(app) : app),
          candidate,
          evidence: app.attachedEvidenceIds
            .map((evId) => evidenceById.get(evId))
            .filter((ev): ev is Evidence => Boolean(ev))
            .map(evidenceSummaryForReviewers),
          workHistorySummary: {
            roles: histories.length,
            emailVerifiedRoles: histories.filter((h) => h.emailVerifiedAt).length,
            bestTier:
              (['gold', 'silver', 'bronze'] as const).find((tier) =>
                histories.some((h) => h.badgeTier === tier)
              ) ?? 'none',
          },
          workHistory: rolesForReviewers(histories),
        };
      });

      return reply.status(200).send({ applications: enriched });
    }
  );

  app.post(
    '/api/v1/applications/:id/transition',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const input = TransitionApplicationInputSchema.parse(req.body);

      // A request that names two applications is refused, whatever they are (GAP-308).
      if (input.applicationId.toLowerCase() !== id.toLowerCase()) {
        throw new DomainError(
          'VALIDATION_FAILED',
          'The applicationId in the body is not the application in the address.'
        );
      }

      const {
        application,
        job,
        isCandidate: isCandidateOwner,
        isReviewer: isRecruiterForJob,
      } = accessTo(id, session);
      const candidateProfile = profilesById.get(application.candidateId);

      const updated = transitionApplicationState(
        application,
        input.targetState,
        {
          userId: session.userId,
          roles: session.roles,
          isCandidateOwner,
          isRecruiterForJob,
        },
        input.reason
      );

      // Whoever did not make the move hears about it: the candidate when the
      // hiring team moves them, the hiring team when the candidate withdraws
      // or answers an offer (GAP-050).
      const notices: Notification[] = [];
      const teamMessage = isCandidateOwner
        ? hiringTeamApplicationUpdate(application.status, updated.status, job?.title ?? '')
        : null;
      if (job && teamMessage) {
        for (const recipientId of orgMemberProfileIds(job.orgId, session.userId)) {
          const notice = notificationFor({
            recipientId,
            type: 'application_status',
            ...teamMessage,
            referenceType: 'job',
            referenceId: job.id,
          });
          if (notice) notices.push(notice);
        }
      } else if (job && !isCandidateOwner && candidateProfile) {
        const message = candidateApplicationUpdate(
          updated.status,
          job.title,
          organizationsById.get(job.orgId)?.name ?? 'the company'
        );
        const notice = message
          ? notificationFor(
              {
                recipientId: candidateProfile.id,
                type: 'application_status',
                ...message,
                referenceType: 'job_application',
                referenceId: updated.id,
              },
              { always: updated.status === 'offered' }
            )
          : null;
        if (notice) notices.push(notice);
      }
      await persist(
        { kind: 'application', value: updated, base: application },
        ...notices.map((value) => ({ kind: 'notification' as const, value })),
        {
          kind: 'adminAudit',
          value: applicationMoveAudit(
            session.userId,
            updated.id,
            application.status,
            updated.status
          ),
        }
      );

      await dispatchJob({
        type: 'application.status_changed',
        payload: { applicationId: updated.id, status: updated.status },
        enqueuedAt: new Date().toISOString(),
      });

      return reply.status(200).send({
        message: 'Application status transitioned successfully.',
        application: isCandidateOwner ? applicationForCandidate(updated) : updated,
      });
    }
  );
}

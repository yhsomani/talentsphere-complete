/**
 * Jobs: post, list, read and change status (F-04, F-05, BR-01..BR-12). Moved
 * out of server.ts with no behaviour change (ADR-022, plan TS-12); the shared
 * read model is passed in, so these routes see exactly what they saw before.
 */
import crypto from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  assertCanPublishAnotherJob,
  createJobPosting,
  DomainError,
  evaluateJobAlertsForPublishedJob,
  isPlatformAdmin,
  transitionJobStatus,
  type AuthPayload,
  type Job,
  type OrgAction,
  type Skill,
} from '@talentsphere/domain';
import {
  CreateJobInputSchema,
  ListJobsQuerySchema,
  UpdateJobStatusInputSchema,
} from '@talentsphere/contracts';
import { runFollowUp } from './follow-up.js';
import { createTurns } from './in-turn.js';
import { pageOf } from './list-page.js';
import type { CoreOp, Storage, StoredOrganization } from './storage/index.js';

export interface JobRouteDeps {
  storage: Pick<Storage, 'savedSearches' | 'jobAlerts'>;
  extractUser(req: FastifyRequest): AuthPayload;
  maybeExtractUser(req: FastifyRequest): AuthPayload | null;
  memberMay(userId: string, orgId: string, action: OrgAction): boolean;
  canInOrg(
    session: Pick<AuthPayload, 'userId' | 'roles'> | null | undefined,
    orgId: string,
    action: OrgAction
  ): boolean;
  persist(...ops: CoreOp[]): Promise<void>;
  /** The caller's plan, with elapsed cancellations settled first. */
  currentEntitlements(userId: string): Promise<Parameters<typeof assertCanPublishAnotherJob>[0]>;
  auditLogs: { push(entry: unknown): void };
  /** Tells the applicants of a job that closes (GAP-306). */
  jobClosingNotices(from: Job, to: Job): CoreOp[];
  organizationsById: ReadonlyMap<string, StoredOrganization>;
  jobsById: ReadonlyMap<string, Job>;
  skillsById: ReadonlyMap<string, Skill>;
}

/** The id of the job that one submission of the form creates: the same for every retry. */
function jobIdForRequest(userId: string, orgId: string, clientRequestId: string): string {
  const hex = crypto
    .createHash('sha256')
    .update(JSON.stringify([userId, orgId, clientRequestId]))
    .digest('hex');
  // Version 8 (custom) and the RFC 9562 variant.
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-8${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

export function registerJobRoutes(app: FastifyInstance, deps: JobRouteDeps): void {
  const {
    storage,
    extractUser,
    maybeExtractUser,
    memberMay,
    canInOrg,
    persist,
    currentEntitlements,
    auditLogs,
    jobClosingNotices,
    organizationsById,
    jobsById,
    skillsById,
  } = deps;

  /**
   * Serialises "count published jobs, check the plan, persist" per organisation.
   * Without it, parallel publishes all read the same count and exceed the limit.
   */
  const orgPublishTails = new Map<string, Promise<unknown>>();
  const withOrgPublishLock = <T>(orgId: string, fn: () => Promise<T>): Promise<T> => {
    const run = (orgPublishTails.get(orgId) ?? Promise.resolve()).catch(() => undefined).then(fn);
    const tail = run.catch(() => undefined);
    orgPublishTails.set(orgId, tail);
    void tail.then(() => {
      if (orgPublishTails.get(orgId) === tail) orgPublishTails.delete(orgId);
    });
    return run;
  };

  /** Plan posting limit (BR plan limits): count the organisation's published jobs. */
  const assertJobPlanAllowsPublishing = async (userId: string, orgId: string) => {
    const published = [...jobsById.values()].filter(
      (j) => j.orgId === orgId && j.status === 'published'
    ).length;
    assertCanPublishAnotherJob(await currentEntitlements(userId), published);
  };

  const createTurn = createTurns();

  app.post('/api/v1/jobs', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = CreateJobInputSchema.parse(req.body);

    const isMember = memberMay(session.userId, input.orgId, 'manage_jobs');
    const isAdmin = isPlatformAdmin(session.roles);

    if (!isMember && !isAdmin) {
      throw new DomainError(
        'FORBIDDEN',
        'Only owners, admins and recruiters of this organization can post its jobs (BR-12).'
      );
    }

    if (input.requiredSkillIds && input.requiredSkillIds.length > 0) {
      for (const skillId of input.requiredSkillIds) {
        if (!skillsById.has(skillId)) {
          throw new DomainError('NOT_FOUND', `Canonical skill ${skillId} does not exist (BR-144).`);
        }
      }
    }

    // A retry has the same id, also after a restart and while the first request
    // is still being saved, so it gets the first job back (GAP-337).
    const id = input.clientRequestId
      ? jobIdForRequest(session.userId, input.orgId, input.clientRequestId)
      : crypto.randomUUID();
    return createTurn(id, async () => {
      const existing = jobsById.get(id);
      if (existing) return reply.status(200).send({ job: existing, deduplicated: true });

      const job = createJobPosting({
        id,
        orgId: input.orgId,
        title: input.title,
        description: input.description,
        location: input.location,
        workMode: input.workMode,
        jobType: input.jobType,
        experienceLevel: input.experienceLevel,
        requiredSkillIds: input.requiredSkillIds,
        salaryRange:
          input.salaryMinMinor !== undefined && input.salaryMaxMinor !== undefined
            ? {
                minMinor: input.salaryMinMinor,
                maxMinor: input.salaryMaxMinor,
                currency: input.currency,
              }
            : undefined,
        actor: {
          userId: session.userId,
          roles: session.roles,
          orgId: input.orgId,
        },
      });

      // Always a draft (createJobPosting): the plan limit and the job alerts
      // belong to publishing, in the status route below.
      await persist({ kind: 'job', value: job });

      auditLogs.push({
        event: 'job.created',
        actorId: session.userId,
        targetId: job.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(201).send({ job });
    });
  });

  app.get('/api/v1/jobs', async (req: FastifyRequest) => {
    const asked = ListJobsQuerySchema.parse(req.query);
    const published = Array.from(jobsById.values())
      .filter((j) => j.status === 'published')
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    const words = asked.search?.toLowerCase();
    const matching = published.filter(
      (job) =>
        (!asked.workMode || job.workMode === asked.workMode) &&
        (!asked.jobType || job.jobType === asked.jobType) &&
        (!asked.experienceLevel || job.experienceLevel === asked.experienceLevel) &&
        (!words ||
          [job.title, job.location, organizationsById.get(job.orgId)?.name ?? '', job.description]
            .join(' ')
            .toLowerCase()
            .includes(words))
    );
    const jobs = pageOf(matching, asked).map((job) => {
      const org = organizationsById.get(job.orgId);
      return {
        ...job,
        organization: org ? { id: org.id, name: org.name, slug: org.slug } : undefined,
      };
    });
    // A caller that asks for nothing gets the answer it always got.
    const plain = Object.values(asked).every((option) => option === undefined);
    return plain ? { jobs } : { jobs, total: matching.length, totalOpen: published.length };
  });

  app.get(
    '/api/v1/jobs/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const { id } = req.params;
      const job = jobsById.get(id);
      // Unpublished postings (drafts, paused, closed) are visible only to the
      // hiring organization; to everyone else they do not exist (same 404),
      // so a draft's existence is not disclosed either.
      const viewer = maybeExtractUser(req);
      if (!job || (job.status !== 'published' && !canInOrg(viewer, job.orgId, 'view_jobs'))) {
        throw new DomainError('NOT_FOUND', `Job with ID ${id} not found.`);
      }

      const org = organizationsById.get(job.orgId);
      const skills = job.requiredSkillIds.map((sid) => skillsById.get(sid)).filter(Boolean);

      return reply.status(200).send({ job, organization: org, requiredSkills: skills });
    }
  );

  app.patch(
    '/api/v1/jobs/:id/status',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const input = UpdateJobStatusInputSchema.parse(req.body);

      const job = jobsById.get(id);
      if (!job) {
        throw new DomainError('NOT_FOUND', `Job with ID ${id} not found.`);
      }

      // BR-12 tenant isolation: the actor's organization comes from their
      // memberships, never from the job being edited. (Previously the job's
      // own orgId was passed as the actor's, so any recruiter could pause,
      // close or archive any other company's postings.)
      const actorOrgId = canInOrg(session, job.orgId, 'manage_jobs') ? job.orgId : undefined;
      const updated = transitionJobStatus(job, input.status, {
        userId: session.userId,
        roles: session.roles,
        orgId: actorOrgId,
      });

      if (updated.status === 'published' && job.status !== 'published') {
        await withOrgPublishLock(job.orgId, async () => {
          await assertJobPlanAllowsPublishing(session.userId, job.orgId);
          await persist({ kind: 'job', value: updated, base: job });
        });
      } else {
        await persist(
          { kind: 'job', value: updated, base: job },
          ...jobClosingNotices(job, updated)
        );
      }

      if (updated.status === 'published' && job.status !== 'published') {
        await runFollowUp(req.log, 'store job alerts', async () => {
          const activeSearches = (await storage.savedSearches.listAll()).filter((s) => s.isActive);
          await storage.jobAlerts.createMany(
            evaluateJobAlertsForPublishedJob(updated, activeSearches)
          );
        });
      }

      return reply.status(200).send({
        message: 'Job status updated successfully.',
        job: updated,
      });
    }
  );
}

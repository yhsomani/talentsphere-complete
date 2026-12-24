/**
 * Application draft autosave and version recovery (F-36, BR-18, SSOT 1015).
 * Moved out of server.ts with no behaviour change (ADR-022, plan TS-12). Drafts
 * live in their own SQL-backed store; only the read models are passed in.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  DomainError,
  markDraftSubmitted,
  restoreApplicationDraftVersion,
  saveApplicationDraft,
  type AuthPayload,
  type Job,
} from '@talentsphere/domain';
import {
  RestoreApplicationDraftVersionInputSchema,
  SaveApplicationDraftInputSchema,
} from '@talentsphere/contracts';
import type { Storage } from './storage/index.js';

export interface ApplicationDraftRouteDeps {
  storage: Pick<Storage, 'applicationDrafts'>;
  extractUser(req: FastifyRequest): AuthPayload;
  assertOwnedResume(resumeId: string | undefined, userId: string): void;
  profilesByUserId: ReadonlyMap<string, { id: string }>;
  jobsById: ReadonlyMap<string, Job>;
  /** Whether the job was announced, is the team's own, or already has a draft or application of the person (GAP-331). */
  mayKnowJob(session: AuthPayload, candidateProfileId: string, job: Job): Promise<boolean>;
  /** Whether the candidate has an active application to the job (BR-15). */
  hasActiveApplication(candidateProfileId: string, jobId: string): boolean;
}

export interface ApplicationDraftRoutes {
  /**
   * The apply handler's draft step (F-36): marks the candidate's draft for the
   * job submitted, in the same per-draft queue as saves, discards and restores,
   * so an autosave still in flight is applied first and then closed (GAP-268).
   */
  markSubmittedAfterApply(candidateProfileId: string, jobId: string): Promise<void>;
}

export function registerApplicationDraftRoutes(
  app: FastifyInstance,
  deps: ApplicationDraftRouteDeps
): ApplicationDraftRoutes {
  const {
    storage,
    extractUser,
    assertOwnedResume,
    profilesByUserId,
    jobsById,
    mayKnowJob,
    hasActiveApplication,
  } = deps;

  // The API is the only writer (exclusive writer lease), so writes to one draft
  // are queued here, in arrival order. A save, a discard and a restore for the
  // same candidate and job never interleave, and a discard cannot be undone by a
  // save that read the draft before it. The store's version check stays as the
  // backstop.
  const queues = new Map<string, Promise<void>>();
  async function serialized<T>(key: string, work: () => Promise<T>): Promise<T> {
    const run = (queues.get(key) ?? Promise.resolve()).then(work);
    const tail = run.then(
      () => undefined,
      () => undefined
    );
    queues.set(key, tail);
    try {
      return await run;
    } finally {
      if (queues.get(key) === tail) queues.delete(key);
    }
  }

  // The newest edit stored for each draft (GAP-267). A page sends its last edit when
  // it closes, without waiting for the save before it, and the two can arrive in
  // the other order: the queue alone would then keep the older text. In this
  // process only. That is enough: a request does not outlive a restart, and it is
  // never minutes late, so an entry is dropped after ten.
  const newestEdit = new Map<string, { writer: string; number: number; at: number }>();
  const EDIT_MEMORY_MS = 10 * 60 * 1000;
  const forgetOldEdits = (now: number) => {
    for (const [key, edit] of newestEdit) {
      if (now - edit.at <= EDIT_MEMORY_MS) return; // Oldest first.
      newestEdit.delete(key);
    }
  };

  app.put(
    '/api/v1/jobs/:jobId/draft',
    async (req: FastifyRequest<{ Params: { jobId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Candidate profile not found.');
      }

      const { jobId } = req.params;
      const job = jobsById.get(jobId);
      if (!job || !(await mayKnowJob(session, profile.id, job))) {
        throw new DomainError('NOT_FOUND', `Job with ID "${jobId}" not found.`);
      }

      const input = SaveApplicationDraftInputSchema.parse(req.body);
      assertOwnedResume(input.resumeId, session.userId);

      const key = `${profile.id}:${jobId}`;
      const draft = await serialized(key, async () => {
        const newest = newestEdit.get(key);
        if (
          input.revision &&
          newest?.writer === input.revision.writer &&
          input.revision.number < newest.number
        ) {
          throw new DomainError('CONFLICT', 'A newer edit of this draft is already saved.');
        }
        const stored = await storage.applicationDrafts.get(profile.id, jobId);
        const hasActive = hasActiveApplication(profile.id, jobId);
        // The earlier application ended (withdrawn, rejected, expired), so its
        // draft is finished: applying again starts a new one (BR-15, ADR-051).
        const finished = stored?.isSubmitted === true && !hasActive;
        if (finished) await storage.applicationDrafts.remove(profile.id, jobId);
        const existingDraft = finished ? undefined : (stored ?? undefined);

        // Optimistic concurrency (M-66, UI_UX_DESIGN_SYSTEM.md): if the caller names the version it
        // read, refuse to overwrite a draft another writer has since advanced.
        if (
          input.expectedVersion !== undefined &&
          existingDraft &&
          existingDraft.version !== input.expectedVersion
        ) {
          throw new DomainError(
            'CONFLICT',
            `Draft has changed (version ${existingDraft.version}, expected ${input.expectedVersion}). Reload before saving.`
          );
        }

        const saved = saveApplicationDraft({
          candidateId: profile.id,
          jobId,
          actor: {
            userId: session.userId,
            roles: session.roles,
          },
          resumeId: input.resumeId,
          coverLetter: input.coverLetter,
          answers: input.answers,
          attachedEvidenceIds: input.attachedEvidenceIds,
          stepIndex: input.stepIndex,
          existingDraft,
          hasActiveApplication: hasActive,
        });

        // The store re-checks the version it was read at, so a writer outside
        // this queue that advanced the draft is a CONFLICT, not a lost write.
        await storage.applicationDrafts.save(
          saved.draft,
          saved.versionSnapshot,
          existingDraft?.version ?? null
        );
        const now = Date.now();
        newestEdit.delete(key);
        if (input.revision) newestEdit.set(key, { ...input.revision, at: now });
        forgetOldEdits(now);
        return saved.draft;
      });

      return reply.status(200).send({
        message: 'Application draft saved successfully.',
        draft,
        version: draft.version,
      });
    }
  );

  app.get(
    '/api/v1/jobs/:jobId/draft',
    async (req: FastifyRequest<{ Params: { jobId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Candidate profile not found.');
      }

      const { jobId } = req.params;
      const draft = await storage.applicationDrafts.get(profile.id, jobId);
      if (!draft || draft.isSubmitted) {
        throw new DomainError('NOT_FOUND', 'No active application draft found for this job.');
      }

      const versions = await storage.applicationDrafts.listVersions(draft.id);

      return reply.status(200).send({
        draft,
        versions,
      });
    }
  );

  app.delete(
    '/api/v1/jobs/:jobId/draft',
    async (req: FastifyRequest<{ Params: { jobId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Candidate profile not found.');
      }

      const { jobId } = req.params;
      const removed = await serialized(`${profile.id}:${jobId}`, () =>
        storage.applicationDrafts.remove(profile.id, jobId)
      );
      if (!removed) {
        throw new DomainError('NOT_FOUND', 'No active application draft found for this job.');
      }

      return reply.status(200).send({
        message: 'Application draft discarded successfully.',
      });
    }
  );

  app.post(
    '/api/v1/jobs/:jobId/draft/restore',
    async (req: FastifyRequest<{ Params: { jobId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Candidate profile not found.');
      }

      const { jobId } = req.params;
      const input = RestoreApplicationDraftVersionInputSchema.parse(req.body);
      const restored = await serialized(`${profile.id}:${jobId}`, async () => {
        const draft = await storage.applicationDrafts.get(profile.id, jobId);
        if (!draft || draft.isSubmitted) {
          throw new DomainError('NOT_FOUND', 'No active application draft found for this job.');
        }
        const versions = await storage.applicationDrafts.listVersions(draft.id);
        const result = restoreApplicationDraftVersion(draft, input.targetVersion, versions, {
          userId: session.userId,
          candidateProfileId: profile.id,
        });
        await storage.applicationDrafts.save(result.draft, result.versionSnapshot, draft.version);
        return result;
      });

      return reply.status(200).send({
        message: `Application draft restored to version ${input.targetVersion}.`,
        draft: restored.draft,
        version: restored.draft.version,
      });
    }
  );

  app.get('/api/v1/applications/drafts', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Candidate profile not found.');
    }

    const candidateDrafts = (await storage.applicationDrafts.listActive(profile.id)).map(
      (draft) => {
        const job = jobsById.get(draft.jobId);
        return {
          ...draft,
          job: job
            ? { id: job.id, title: job.title, orgId: job.orgId, location: job.location }
            : undefined,
        };
      }
    );

    return reply.status(200).send({
      drafts: candidateDrafts,
      total: candidateDrafts.length,
    });
  });

  return {
    markSubmittedAfterApply: (candidateProfileId, jobId) =>
      serialized(`${candidateProfileId}:${jobId}`, async () => {
        const draft = await storage.applicationDrafts.get(candidateProfileId, jobId);
        if (draft && !draft.isSubmitted) {
          const submitted = markDraftSubmitted(draft);
          await storage.applicationDrafts.markSubmitted(
            candidateProfileId,
            jobId,
            submitted.updatedAt
          );
        }
      }),
  };
}

/**
 * Application draft autosave and version recovery (F-36, BR-18, SSOT 1015).
 * Moved out of server.ts with no behaviour change (ADR-022, plan TS-12). Drafts
 * live in their own SQL-backed store; only the read models are passed in.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  DomainError,
  restoreApplicationDraftVersion,
  saveApplicationDraft,
  type ApplicationDraft,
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
}

export function registerApplicationDraftRoutes(
  app: FastifyInstance,
  deps: ApplicationDraftRouteDeps
): void {
  const { storage, extractUser, assertOwnedResume, profilesByUserId, jobsById } = deps;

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
      if (!job) {
        throw new DomainError('NOT_FOUND', `Job with ID "${jobId}" not found.`);
      }

      const input = SaveApplicationDraftInputSchema.parse(req.body);
      assertOwnedResume(input.resumeId, session.userId);

      // A save that names no version is "latest wins": when a concurrent save
      // advances the draft between our read and write (the page-close flush
      // overlaps an earlier autosave), read again and retry instead of dropping
      // the newer text. A save that names a version still gets the CONFLICT.
      const maxAttempts = input.expectedVersion === undefined ? 3 : 1;
      let draft: ApplicationDraft | undefined;
      for (let attempt = 1; draft === undefined; attempt++) {
        const existingDraft = (await storage.applicationDrafts.get(profile.id, jobId)) ?? undefined;

        // Optimistic concurrency (SSOT M-66): if the caller names the version it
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
        });

        try {
          // The store re-checks the version it was read at, so a concurrent save
          // that advanced the draft in between is a CONFLICT, not a lost write.
          await storage.applicationDrafts.save(
            saved.draft,
            saved.versionSnapshot,
            existingDraft?.version ?? null
          );
          draft = saved.draft;
        } catch (err) {
          const raced = err instanceof DomainError && err.code === 'CONFLICT';
          if (!raced || attempt >= maxAttempts) throw err;
        }
      }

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
      if (!(await storage.applicationDrafts.remove(profile.id, jobId))) {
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
      const draft = await storage.applicationDrafts.get(profile.id, jobId);
      if (!draft || draft.isSubmitted) {
        throw new DomainError('NOT_FOUND', 'No active application draft found for this job.');
      }

      const input = RestoreApplicationDraftVersionInputSchema.parse(req.body);
      const versions = await storage.applicationDrafts.listVersions(draft.id);

      const restored = restoreApplicationDraftVersion(draft, input.targetVersion, versions, {
        userId: session.userId,
        candidateProfileId: profile.id,
      });

      await storage.applicationDrafts.save(restored.draft, restored.versionSnapshot, draft.version);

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
}

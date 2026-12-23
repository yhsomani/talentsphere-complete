/**
 * Evidence: create, read, verify, dispute, revoke and the public proof (F-96).
 * Moved out of server.ts with no behaviour change (ADR-022, plan TS-12). The
 * Maps stay owned by server.ts because persist(), boot hydration, data export
 * and account erasure read or fill them; every write goes through persist().
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  DomainError,
  canSeeEvidenceInternals,
  canViewProfile,
  createEvidence,
  disputeEvidence,
  evidenceSummaryForReviewers,
  generatePublicProof,
  revokeEvidence,
  verifyEvidence,
  type AuthPayload,
  type Evidence,
  type Profile,
  type Role,
  type Skill,
} from '@talentsphere/domain';
import {
  CreateEvidenceInputSchema,
  DisputeEvidenceInputSchema,
  RevokeEvidenceInputSchema,
  VerifyEvidenceInputSchema,
} from '@talentsphere/contracts';
import type { CoreOp, StoredReference } from './storage/index.js';

export interface EvidenceRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  /** Null when the request has no valid session, instead of a 401. */
  maybeExtractUser(req: FastifyRequest): AuthPayload | null;
  persist(...ops: CoreOp[]): Promise<void>;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  auditLogs: { push(entry: unknown): void };
  viewerIsConnected(viewerId: string | undefined, profile: { userId: string }): boolean;
  hasHiringMembership(userId: string | undefined): boolean;
  profilesById: ReadonlyMap<string, Profile>;
  profilesByUserId: ReadonlyMap<string, Profile>;
  skillsById: ReadonlyMap<string, Skill>;
  evidenceById: ReadonlyMap<string, Evidence>;
  evidenceBySubjectId: ReadonlyMap<string, Evidence[]>;
  /** Evidence id to the ids of the skills it supports. */
  evidenceSkills: ReadonlyMap<string, ReadonlySet<string>>;
  employmentReferencesById: ReadonlyMap<string, StoredReference>;
}

/** Newest first; of two created at the same moment, the one added last. */
const newestFirst = (list: readonly Evidence[]): Evidence[] =>
  [...list].reverse().sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export function registerEvidenceRoutes(app: FastifyInstance, deps: EvidenceRouteDeps): void {
  const {
    extractUser,
    maybeExtractUser,
    persist,
    dispatchJob,
    auditLogs,
    viewerIsConnected,
    hasHiringMembership,
    profilesById,
    profilesByUserId,
    skillsById,
    evidenceById,
    evidenceBySubjectId,
    evidenceSkills,
    employmentReferencesById,
  } = deps;

  // Evidence Endpoints (F-96, BR-149..155)
  app.post('/api/v1/evidence', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = CreateEvidenceInputSchema.parse(req.body);

    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Profile required before creating evidence.');
    }

    const evidence = createEvidence({
      subjectId: profile.id,
      type: input.type,
      title: input.title,
      description: input.description,
      source: input.source,
      provenance: input.provenance,
      recencyDate: input.recencyDate,
    });

    // Validate every referenced skill BEFORE writing: an unknown skill used to
    // fail the request after the evidence had already been stored.
    const skillIds = Array.from(new Set(input.skillIds ?? []));
    for (const skillId of skillIds) {
      if (!skillsById.has(skillId)) {
        throw new DomainError('NOT_FOUND', `Canonical skill ${skillId} does not exist (BR-144).`);
      }
    }

    await persist({
      kind: 'evidence',
      value: evidence,
      skillIds: skillIds.length > 0 ? skillIds : undefined,
    });

    auditLogs.push({
      event: 'evidence.created',
      actorId: session.userId,
      targetId: evidence.id,
      timestamp: new Date().toISOString(),
    });

    return reply.status(201).send({ evidence });
  });

  app.get(
    '/api/v1/evidence/:id',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const { id } = req.params;
      const evidence = evidenceById.get(id);
      if (!evidence) {
        throw new DomainError('NOT_FOUND', `Evidence with ID ${id} not found.`);
      }

      const profile = profilesById.get(evidence.subjectId);
      const viewer = maybeExtractUser(req);
      const viewerId: string | undefined = viewer?.userId;
      const viewerRoles: Role[] = viewer?.roles ?? [];

      if (
        profile &&
        !canViewProfile(profile, viewerId, viewerRoles, {
          isConnected: viewerIsConnected(viewerId, profile),
          hasHiringMembership: hasHiringMembership(viewerId),
        })
      ) {
        throw new DomainError(
          'FORBIDDEN',
          'Access to this evidence is restricted by profile privacy.'
        );
      }

      const mappedSkillIds = evidenceSkills.get(evidence.id);
      const skills = mappedSkillIds
        ? Array.from(mappedSkillIds)
            .map((sid) => skillsById.get(sid))
            .filter(Boolean)
        : [];

      // Non-owners and non-staff get the reviewer projection (K-03).
      const view = canSeeEvidenceInternals(viewerId, viewerRoles, profile?.userId)
        ? evidence
        : evidenceSummaryForReviewers(evidence);
      return reply.status(200).send({ evidence: view, skills });
    }
  );

  // The signed-in candidate's own evidence, newest first.
  app.get('/api/v1/evidence/mine', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    const evidence = newestFirst(profile ? evidenceBySubjectId.get(profile.id) || [] : []);
    return reply.status(200).send({ evidence });
  });

  app.get(
    '/api/v1/evidence/subject/:subjectId',
    async (req: FastifyRequest<{ Params: { subjectId: string } }>, reply: FastifyReply) => {
      const { subjectId } = req.params;
      const profile = profilesById.get(subjectId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', `Profile with ID ${subjectId} not found.`);
      }

      const viewer = maybeExtractUser(req);
      const viewerId: string | undefined = viewer?.userId;
      const viewerRoles: Role[] = viewer?.roles ?? [];

      if (
        !canViewProfile(profile, viewerId, viewerRoles, {
          isConnected: viewerIsConnected(viewerId, profile),
          hasHiringMembership: hasHiringMembership(viewerId),
        })
      ) {
        throw new DomainError(
          'FORBIDDEN',
          'Access to evidence is restricted by subject privacy settings.'
        );
      }

      const list = newestFirst(evidenceBySubjectId.get(subjectId) || []);
      // Non-owners and non-staff get the reviewer projection (K-03).
      const evidence = canSeeEvidenceInternals(viewerId, viewerRoles, profile.userId)
        ? list
        : list.map(evidenceSummaryForReviewers);
      return reply.status(200).send({ evidence });
    }
  );

  /**
   * The evidence subject's account, and whether this account has a recorded
   * relationship with them: a reference it submitted, signed in and holding
   * the emailed token, for one of their roles. Peer review and disputes
   * require it (gap G-01). Not matched by email: account addresses are not
   * verified (review REV-03).
   */
  const evidenceRelationship = (evidence: Evidence, actorUserId: string) => {
    const subjectUserId = profilesById.get(evidence.subjectId)?.userId;
    const isConfirmedReferee =
      !!subjectUserId &&
      subjectUserId !== actorUserId &&
      Array.from(employmentReferencesById.values()).some(
        (r) =>
          r.candidateId === subjectUserId && r.status === 'submitted' && r.refereeId === actorUserId
      );
    return { subjectUserId, isConfirmedReferee };
  };

  app.post(
    '/api/v1/evidence/:id/verify',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const input = VerifyEvidenceInputSchema.parse(req.body);

      const evidence = evidenceById.get(id);
      if (!evidence) {
        throw new DomainError('NOT_FOUND', `Evidence with ID ${id} not found.`);
      }

      const relationship = evidenceRelationship(evidence, session.userId);
      const updated = verifyEvidence(
        evidence,
        { userId: session.userId, roles: session.roles },
        input.verificationLevel,
        input.notes,
        relationship.subjectUserId,
        relationship
      );

      await persist({ kind: 'evidence', value: updated, base: evidence });

      await dispatchJob({
        type: 'evidence.propagate',
        payload: {
          evidenceId: updated.id,
          status: updated.status,
          level: updated.verificationLevel,
        },
        enqueuedAt: new Date().toISOString(),
      });

      auditLogs.push({
        event: 'evidence.verified',
        actorId: session.userId,
        targetId: updated.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({
        message: 'Evidence verified successfully.',
        evidence: updated,
      });
    }
  );

  app.post(
    '/api/v1/evidence/:id/dispute',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const input = DisputeEvidenceInputSchema.parse(req.body);

      const evidence = evidenceById.get(id);
      if (!evidence) {
        throw new DomainError('NOT_FOUND', `Evidence with ID ${id} not found.`);
      }

      const updated = disputeEvidence(
        evidence,
        { userId: session.userId, roles: session.roles },
        input.reason,
        evidenceRelationship(evidence, session.userId)
      );

      await persist({ kind: 'evidence', value: updated, base: evidence });

      await dispatchJob({
        type: 'evidence.propagate',
        payload: { evidenceId: updated.id, status: updated.status },
        enqueuedAt: new Date().toISOString(),
      });

      auditLogs.push({
        event: 'evidence.disputed',
        actorId: session.userId,
        targetId: updated.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({
        message: 'Evidence disputed.',
        evidence: updated,
      });
    }
  );

  app.post(
    '/api/v1/evidence/:id/revoke',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { id } = req.params;
      const input = RevokeEvidenceInputSchema.parse(req.body);

      const evidence = evidenceById.get(id);
      if (!evidence) {
        throw new DomainError('NOT_FOUND', `Evidence with ID ${id} not found.`);
      }

      const updated = revokeEvidence(
        evidence,
        { userId: session.userId, roles: session.roles },
        input.reason,
        profilesById.get(evidence.subjectId)?.userId
      );

      await persist({ kind: 'evidence', value: updated, base: evidence });

      await dispatchJob({
        type: 'evidence.propagate',
        payload: { evidenceId: updated.id, status: updated.status },
        enqueuedAt: new Date().toISOString(),
      });

      auditLogs.push({
        event: 'evidence.revoked',
        actorId: session.userId,
        targetId: updated.id,
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({
        message: 'Evidence revoked.',
        evidence: updated,
      });
    }
  );

  app.get(
    '/api/v1/evidence/:id/verify-public',
    async (req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) => {
      const { id } = req.params;
      const evidence = evidenceById.get(id);
      if (!evidence) {
        throw new DomainError('NOT_FOUND', `Evidence with ID ${id} not found.`);
      }

      const proof = generatePublicProof(evidence);
      return reply.status(200).send({ proof });
    }
  );
}

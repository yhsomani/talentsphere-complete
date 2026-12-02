/**
 * Skill decay and freshness tracking (F-123, BR-225..BR-232). Moved out of
 * server.ts with no behaviour change (ADR-022, plan TS-12). The freshness Map
 * stays owned by server.ts (talent segmentation and account erasure read it).
 * Every write goes to storage.skillFreshness first (GAP-040, ADR-040), then
 * to the Map, which is rebuilt from Postgres at boot.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  calculateFreshnessScore,
  createSkillFreshnessRecord,
  DomainError,
  reverifySkill,
  type AuthPayload,
  type Job,
  type JobApplication,
  type OrgAction,
  type Skill,
  type SkillFreshnessRecord,
  isPlatformAdmin,
} from '@talentsphere/domain';
import {
  RegisterSkillFreshnessInputSchema,
  ReverifySkillInputSchema,
} from '@talentsphere/contracts';
import type { SkillFreshnessStore } from './storage/skill-freshness-store.js';

export interface SkillFreshnessRouteDeps {
  storage: { skillFreshness: SkillFreshnessStore };
  extractUser(req: FastifyRequest): AuthPayload;
  orgIdsWhere(userId: string, action: OrgAction): Set<string>;
  auditLogs: { push(entry: unknown): void };
  skillFreshnessByCandidateId: Map<string, Map<string, SkillFreshnessRecord>>;
  profilesByUserId: ReadonlyMap<string, { id: string }>;
  profilesById: ReadonlyMap<string, { userId: string }>;
  skillsById: ReadonlyMap<string, Skill>;
  applicationsByCandidateId: ReadonlyMap<string, JobApplication[]>;
  jobsById: ReadonlyMap<string, Job>;
}

export function registerSkillFreshnessRoutes(
  app: FastifyInstance,
  deps: SkillFreshnessRouteDeps
): void {
  const {
    storage,
    extractUser,
    orgIdsWhere,
    auditLogs,
    skillFreshnessByCandidateId,
    profilesByUserId,
    profilesById,
    skillsById,
    applicationsByCandidateId,
    jobsById,
  } = deps;

  app.post('/api/v1/skills/freshness', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Candidate profile required to track skill freshness.');
    }

    const input = RegisterSkillFreshnessInputSchema.parse(req.body);
    if (!skillsById.has(input.skillId)) {
      throw new DomainError(
        'VALIDATION_FAILED',
        `Skill ID ${input.skillId} is not a valid canonical skill (BR-144).`
      );
    }

    const record = createSkillFreshnessRecord({
      candidateId: profile.id,
      skillId: input.skillId,
      category: input.category,
      lastVerifiedAt: input.lastVerifiedAt,
      verificationSource: input.verificationSource,
    });

    await storage.skillFreshness.save(record);
    let userMap = skillFreshnessByCandidateId.get(profile.id);
    if (!userMap) {
      userMap = new Map();
      skillFreshnessByCandidateId.set(profile.id, userMap);
    }
    userMap.set(record.skillId, record);

    auditLogs.push({
      event: 'skill_freshness.registered',
      actorId: session.userId,
      targetId: record.id,
      metadata: { skillId: record.skillId, score: record.freshnessScore },
      timestamp: new Date().toISOString(),
    });

    return reply.status(201).send({ freshness: record });
  });

  app.get('/api/v1/skills/freshness/my', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Profile not found.');
    }

    const records = Array.from(skillFreshnessByCandidateId.get(profile.id)?.values() || []);
    return reply.status(200).send({ records });
  });

  app.get(
    '/api/v1/candidates/:candidateProfileId/skills/freshness',
    async (
      req: FastifyRequest<{ Params: { candidateProfileId: string } }>,
      reply: FastifyReply
    ) => {
      const session = extractUser(req);
      const { candidateProfileId } = req.params;

      const targetProfile = profilesById.get(candidateProfileId);
      if (!targetProfile) {
        throw new DomainError('NOT_FOUND', `Candidate profile ${candidateProfileId} not found.`);
      }

      const isOwner = targetProfile.userId === session.userId;
      const isAdmin = isPlatformAdmin(session.roles);

      const recruiterOrgIds = orgIdsWhere(session.userId, 'review_candidates');
      const candidateApps = applicationsByCandidateId.get(candidateProfileId) || [];
      const hasAppliedToRecruiterOrg = candidateApps.some((app) => {
        const job = jobsById.get(app.jobId);
        return job && recruiterOrgIds.has(job.orgId);
      });

      if (!isOwner && !isAdmin && !hasAppliedToRecruiterOrg) {
        throw new DomainError(
          'FORBIDDEN',
          'Skill freshness is private to the candidate and visible to recruiters only within application context (BR-230).'
        );
      }

      const records = Array.from(
        skillFreshnessByCandidateId.get(candidateProfileId)?.values() || []
      );
      return reply.status(200).send({ records });
    }
  );

  app.post(
    '/api/v1/skills/:skillId/reverify',
    async (req: FastifyRequest<{ Params: { skillId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { skillId } = req.params;
      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Candidate profile required for skill re-verification.');
      }

      if (!skillsById.has(skillId)) {
        throw new DomainError(
          'VALIDATION_FAILED',
          `Skill ID ${skillId} is not a valid canonical skill (BR-144).`
        );
      }

      const input = ReverifySkillInputSchema.parse(req.body || {});

      let userMap = skillFreshnessByCandidateId.get(profile.id);
      if (!userMap) {
        userMap = new Map();
        skillFreshnessByCandidateId.set(profile.id, userMap);
      }

      let existing = userMap.get(skillId);
      if (!existing) {
        existing = createSkillFreshnessRecord({
          candidateId: profile.id,
          skillId,
          category: 'moderate',
          verificationSource: input.source,
        });
      }

      const updated = reverifySkill(existing, input.source);
      await storage.skillFreshness.save(updated);
      userMap.set(skillId, updated);

      auditLogs.push({
        event: 'skill_freshness.reverified',
        actorId: session.userId,
        targetId: updated.id,
        metadata: { skillId, source: input.source, newScore: updated.freshnessScore },
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({
        message: 'Skill successfully re-verified.',
        freshness: updated,
      });
    }
  );

  app.post(
    '/api/v1/skills/freshness/refresh-all',
    async (req: FastifyRequest, reply: FastifyReply) => {
      // Recomputes every candidate's scores: an operator action, not an
      // open endpoint (gap G-04).
      const session = extractUser(req);
      if (!isPlatformAdmin(session.roles)) {
        throw new DomainError(
          'FORBIDDEN',
          'Only a platform admin can recompute every freshness score.'
        );
      }
      for (const userMap of skillFreshnessByCandidateId.values()) {
        for (const [skillId, record] of userMap.entries()) {
          const { score, band, isDemoted } = calculateFreshnessScore(
            record.lastVerifiedAt,
            record.category
          );
          const refreshed: SkillFreshnessRecord = {
            ...record,
            freshnessScore: score,
            freshnessBand: band,
            isDemoted,
            updatedAt: new Date().toISOString(),
          };
          await storage.skillFreshness.save(refreshed);
          userMap.set(skillId, refreshed);
        }
      }

      return reply
        .status(200)
        .send({ message: 'Skill freshness scores updated successfully (BR-225).' });
    }
  );
}

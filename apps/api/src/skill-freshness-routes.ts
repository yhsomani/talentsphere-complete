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
  sharesCandidateWithTeam,
} from '@talentsphere/domain';
import {
  RegisterSkillFreshnessInputSchema,
  ReverifySkillInputSchema,
} from '@talentsphere/contracts';
import type { SkillFreshnessStore } from './storage/skill-freshness-store.js';
import { RecordWriteGuard } from './storage/write-guard.js';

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
  const guard = new RecordWriteGuard();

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

    // One write at a time per candidate and skill (GAP-212).
    const record = await guard.run(`freshness:${profile.id}:${input.skillId}`, async () => {
      // Registering a skill again is a self-attestation of it (BR-229), not a
      // way to reset its date or replace a trusted source.
      const held = skillFreshnessByCandidateId.get(profile.id)?.get(input.skillId);
      const created = held
        ? reverifySkill(held, input.verificationSource)
        : createSkillFreshnessRecord({
            candidateId: profile.id,
            skillId: input.skillId,
            category: input.category,
            verificationSource: input.verificationSource,
          });

      await storage.skillFreshness.save(created);
      let userMap = skillFreshnessByCandidateId.get(profile.id);
      if (!userMap) {
        userMap = new Map();
        skillFreshnessByCandidateId.set(profile.id, userMap);
      }
      userMap.set(created.skillId, created);
      return created;
    });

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
        return sharesCandidateWithTeam(app) && job && recruiterOrgIds.has(job.orgId);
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

      // One write at a time per candidate and skill, so refresh-all and another
      // re-verify cannot overwrite this one (GAP-212).
      const updated = await guard.run(`freshness:${profile.id}:${skillId}`, async () => {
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

        const next = reverifySkill(existing, input.source);
        await storage.skillFreshness.save(next);
        userMap.set(skillId, next);
        return next;
      });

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
      // A record being written right now was just computed by that write, so it
      // is skipped and counted, never overwritten with an older copy (GAP-212).
      // An erased candidate's map is removed from the live index. A write that
      // was already under way when that happened must not leave its row behind
      // (account erasure, server.ts): the row is erased again after the write.
      const stillHeld = (candidateId: string, userMap: Map<string, SkillFreshnessRecord>) =>
        skillFreshnessByCandidateId.get(candidateId) === userMap;
      let skipped = 0;
      // One record that cannot be saved must not keep the rest from being refreshed.
      let failed = 0;
      for (const [candidateId, userMap] of [...skillFreshnessByCandidateId.entries()]) {
        for (const [skillId] of [...userMap.entries()]) {
          const key = `freshness:${candidateId}:${skillId}`;
          if (guard.isBusy(key)) {
            skipped += 1;
            continue;
          }
          if (!stillHeld(candidateId, userMap)) break;
          const refreshing = guard.run(key, async () => {
            const record = userMap.get(skillId);
            if (!record || !stillHeld(candidateId, userMap)) return;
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
            if (!stillHeld(candidateId, userMap)) {
              await storage.skillFreshness.eraseCandidate(candidateId);
              return;
            }
            userMap.set(skillId, refreshed);
          });
          await refreshing.catch((err: unknown) => {
            failed += 1;
            req.log.error({ err }, 'skill freshness record not refreshed');
          });
        }
      }

      return reply.status(200).send({
        message:
          failed === 0
            ? 'Skill freshness scores updated successfully (BR-225).'
            : 'Some skill freshness scores could not be saved. Run this again.',
        skipped,
        failed,
      });
    }
  );
}

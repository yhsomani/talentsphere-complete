/**
 * Talent segmentation and classification (F-160, F-84, F-85, BR-200). Moved out
 * of server.ts (ADR-022, plan TS-12). The segmentation Map stays owned by
 * server.ts (boot fills it from storage, and the candidate access check reads a
 * declared stealth segment from it), and so do the access checks. Activity
 * events are read through a function because their Map is declared later in
 * server.ts.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  aggregateSegmentDistribution,
  classifyCandidate,
  DomainError,
  filterSegmentedTalent,
  type ActivityEvent,
  type AssessmentSession,
  type AuthPayload,
  type CandidateClassificationInput,
  type CandidateSegmentation,
  type EngagementSegment,
  type Evidence,
  type JobApplication,
  type ReadinessBand,
  type SeniorityTier,
  type Skill,
  type SkillEndorsement,
  type SkillFreshnessRecord,
  type TalentSpecialization,
  isPlatformAdmin,
} from '@talentsphere/domain';
import {
  ClassifyCandidateInputSchema,
  FilterSegmentedTalentQuerySchema,
  QuerySegmentDistributionInputSchema,
} from '@talentsphere/contracts';
import { createTurns } from './in-turn.js';
import type { SegmentationStore } from './storage/segmentation-store.js';

export interface TalentSegmentationRouteHandle {
  /** Account erasure: drops the candidate's classification. */
  eraseCandidate(candidateProfileId: string): Promise<void>;
}

export interface TalentSegmentationRouteDeps {
  storage: { segmentations: SegmentationStore };
  extractUser(req: FastifyRequest): AuthPayload;
  mayProfileCandidate(session: AuthPayload, candidateId: string): boolean;
  assertMayProfileCandidate(session: AuthPayload, candidateId: string): void;
  activityEventsFor(userId: string): ActivityEvent[] | undefined;
  candidateInStealth(profile: { id: string; userId: string }): boolean;
  candidateSegmentationsById: Map<string, CandidateSegmentation>;
  usersById: ReadonlyMap<string, { id: string; status?: string }>;
  profilesByUserId: ReadonlyMap<string, { id: string; userId: string }>;
  evidenceBySubjectId: ReadonlyMap<string, Evidence[]>;
  evidenceSkills: ReadonlyMap<string, Set<string>>;
  skillsById: ReadonlyMap<string, Skill>;
  skillEndorsementsByRecipientId: ReadonlyMap<string, SkillEndorsement[]>;
  applicationsById: ReadonlyMap<string, JobApplication>;
  assessmentSessionsByCandidateId: ReadonlyMap<string, AssessmentSession[]>;
  skillFreshnessByCandidateId: ReadonlyMap<string, Map<string, SkillFreshnessRecord>>;
}

export function registerTalentSegmentationRoutes(
  app: FastifyInstance,
  deps: TalentSegmentationRouteDeps
): TalentSegmentationRouteHandle {
  const {
    storage,
    extractUser,
    mayProfileCandidate,
    assertMayProfileCandidate,
    activityEventsFor,
    candidateInStealth,
    candidateSegmentationsById,
    usersById,
    profilesByUserId,
    evidenceBySubjectId,
    evidenceSkills,
    skillsById,
    skillEndorsementsByRecipientId,
    applicationsById,
    assessmentSessionsByCandidateId,
    skillFreshnessByCandidateId,
  } = deps;

  // One classification per person, whichever id the caller names: the Map and
  // the table are keyed by profile id and hold the account id.
  const turn = createTurns();
  const profileFor = (candidateId: string) =>
    profilesByUserId.get(candidateId) ||
    Array.from(profilesByUserId.values()).find((p) => p.id === candidateId);

  function synthesizeCandidateClassificationInput(
    candidateId: string
  ): CandidateClassificationInput {
    const candidateUser = usersById.get(candidateId);
    const candidateProfile =
      profilesByUserId.get(candidateId) ||
      Array.from(profilesByUserId.values()).find((p) => p.id === candidateId);
    const userId = candidateUser?.id || candidateProfile?.userId || candidateId;

    // Skills
    const userEvidences = candidateProfile
      ? evidenceBySubjectId.get(candidateProfile.id) || evidenceBySubjectId.get(userId) || []
      : [];
    const skillNames: string[] = [];
    for (const ev of userEvidences) {
      const sids = evidenceSkills.get(ev.id) || [];
      for (const sid of sids) {
        const sk = skillsById.get(sid);
        if (sk) skillNames.push(sk.name);
      }
    }
    const endorsements = skillEndorsementsByRecipientId.get(userId) || [];
    for (const e of endorsements) {
      const sk = skillsById.get(e.skillId);
      if (sk) skillNames.push(sk.name);
    }
    const uniqueSkills = Array.from(new Set(skillNames));

    // Activity & recency
    const userEvents = activityEventsFor(userId) || [];
    const lastEvent = userEvents[0];
    let lastActiveDays = 30;
    if (lastEvent) {
      const diffMs = Date.now() - new Date(lastEvent.createdAt).getTime();
      lastActiveDays = Math.max(0, Math.floor(diffMs / (24 * 60 * 60 * 1000)));
    }

    // Experience
    const yearsOfExperience =
      (candidateProfile as any)?.yearsOfExperience || (uniqueSkills.length > 3 ? 4 : 1);

    // Applications count
    const recentApps = Array.from(applicationsById.values()).filter(
      (a) => a.candidateId === (candidateProfile?.id || userId)
    ).length;

    // Assessments passed
    const sessions =
      assessmentSessionsByCandidateId.get(candidateProfile?.id || '') ||
      assessmentSessionsByCandidateId.get(userId) ||
      [];
    const assessmentsPassed = sessions.filter((s) => s.status === 'submitted').length;

    // Skill decay risk
    const userFreshnessMap =
      skillFreshnessByCandidateId.get(candidateProfile?.id || '') ||
      skillFreshnessByCandidateId.get(userId);
    const freshnessRecords = userFreshnessMap
      ? Array.from(userFreshnessMap.values()).filter(
          (r) => r.freshnessBand === 'stale' || r.freshnessBand === 'expired'
        ).length
      : 0;

    // Privacy
    // A stealth the candidate declared earlier counts: a reclassification that
    // does not mention it must not end it.
    const isStealthMode = candidateProfile ? candidateInStealth(candidateProfile) : false;

    return {
      candidateId,
      skills: uniqueSkills,
      yearsOfExperience,
      lastActiveDays,
      isStealthMode,
      recentApplicationCount: recentApps,
      verifiedEvidenceCount: userEvidences.filter((e) => e.status === 'verified').length,
      assessmentsPassedCount: assessmentsPassed,
      skillDecayRiskCount: freshnessRecords,
    };
  }

  // 1. Classify Candidate into Multidimensional Talent Segments (F-160)
  app.post(
    '/api/v1/recruiter/talent-segmentation/classify',
    async (req: FastifyRequest, reply: FastifyReply) => {
      const session = extractUser(req);
      const input = ClassifyCandidateInputSchema.parse(req.body || {});
      const targetCandidateId = input.candidateId || session.userId;

      const isPrivileged = session.roles.some((r) =>
        ['recruiter', 'hiring_manager', 'platform_admin'].includes(r)
      );
      if (targetCandidateId !== session.userId && !isPrivileged) {
        throw new DomainError(
          'FORBIDDEN',
          'Insufficient permissions to classify other candidates.'
        );
      }
      assertMayProfileCandidate(session, targetCandidateId);
      // What may be supplied rather than read from records (gap G-28):
      // - declared facts (skills, years, stealth) — the candidate about
      //   themselves, or an admin;
      // - measured figures (activity, verified evidence, assessments, skill
      //   decay, readiness) — an admin only, as behavioural rawSignals: a
      //   self-reported "3 verified evidence items" would put a candidate in
      //   the "ready now" band recruiters filter on (review REV-04).
      // A recruiter classifies only from what is recorded.
      const supplied = (keys: string[]) =>
        keys.filter((k) => (input as Record<string, unknown>)[k] !== undefined);
      const declared = supplied(['skills', 'yearsOfExperience', 'isStealthMode']);
      const measured = supplied([
        'lastActiveDays',
        'recentApplicationCount',
        'verifiedEvidenceCount',
        'assessmentsPassedCount',
        'skillDecayRiskCount',
        'milestoneReadinessScore',
      ]);
      const isAdmin = isPlatformAdmin(session.roles);
      const isSelf = targetCandidateId === session.userId;
      if (measured.length > 0 && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          `${measured.join(', ')} are measured from the candidate's records; only a platform admin can supply them.`
        );
      }
      if (declared.length > 0 && !isSelf && !isAdmin) {
        throw new DomainError(
          'FORBIDDEN',
          `Only the candidate or a platform admin can supply ${declared.join(', ')}; recruiters classify from recorded data.`
        );
      }

      const profile = profileFor(targetCandidateId);
      const key = profile?.id ?? targetCandidateId;
      // In turn: a classification that read the old stealth while another was
      // being saved would write it back.
      const segmentation = await turn(key, async () => {
        const defaultInput = synthesizeCandidateClassificationInput(targetCandidateId);
        const classificationParams: CandidateClassificationInput = {
          candidateId: targetCandidateId,
          skills: input.skills ?? defaultInput.skills,
          yearsOfExperience: input.yearsOfExperience ?? defaultInput.yearsOfExperience,
          lastActiveDays: input.lastActiveDays ?? defaultInput.lastActiveDays,
          isStealthMode: input.isStealthMode ?? defaultInput.isStealthMode,
          recentApplicationCount:
            input.recentApplicationCount ?? defaultInput.recentApplicationCount,
          verifiedEvidenceCount: input.verifiedEvidenceCount ?? defaultInput.verifiedEvidenceCount,
          assessmentsPassedCount:
            input.assessmentsPassedCount ?? defaultInput.assessmentsPassedCount,
          skillDecayRiskCount: input.skillDecayRiskCount ?? defaultInput.skillDecayRiskCount,
          milestoneReadinessScore: input.milestoneReadinessScore,
        };

        const classified = classifyCandidate(classificationParams);
        // Saved first, so a failed write changes nothing. An erased account
        // (deactivated) gets no new row.
        const stored = { ...classified, candidateId: profile?.userId ?? targetCandidateId };
        if (profile && usersById.get(profile.userId)?.status !== 'deactivated') {
          await storage.segmentations.save(profile.id, stored);
        }
        candidateSegmentationsById.set(key, stored);
        return classified;
      });

      return reply.status(200).send({ segmentation });
    }
  );

  // 2. Query Aggregate Talent Segment Distribution with K-Anonymity (F-160, BR-200)
  app.get(
    '/api/v1/recruiter/talent-segmentation/segments',
    async (
      req: FastifyRequest<{
        Querystring: { kThreshold?: string };
      }>,
      reply: FastifyReply
    ) => {
      const session = extractUser(req);
      const isPrivileged = session.roles.some((r) =>
        ['recruiter', 'hiring_manager', 'platform_admin'].includes(r)
      );
      if (!isPrivileged) {
        throw new DomainError('FORBIDDEN', 'Access denied to recruiter talent segmentation.');
      }

      const query = QuerySegmentDistributionInputSchema.parse(req.query || {});
      const segmentations = Array.from(candidateSegmentationsById.values());
      const report = aggregateSegmentDistribution(segmentations, query.kThreshold);

      return reply.status(200).send({ report });
    }
  );

  // 3. Filter and List Segmented Talent Candidates (F-160)
  app.get(
    '/api/v1/recruiter/talent-segmentation/candidates',
    async (
      req: FastifyRequest<{
        Querystring: {
          specialization?: string;
          seniorityTier?: string;
          engagementSegment?: string;
          readinessBand?: string;
          minConfidenceScore?: string;
          minYearsOfExperience?: string;
          maxYearsOfExperience?: string;
          limit?: string;
          offset?: string;
        };
      }>,
      reply: FastifyReply
    ) => {
      const session = extractUser(req);
      const isPrivileged = session.roles.some((r) =>
        ['recruiter', 'hiring_manager', 'platform_admin'].includes(r)
      );
      if (!isPrivileged) {
        throw new DomainError('FORBIDDEN', 'Access denied to recruiter talent segmentation.');
      }

      const query = FilterSegmentedTalentQuerySchema.parse(req.query || {});
      const specializations = query.specialization
        ? (query.specialization.split(',').map((s) => s.trim()) as TalentSpecialization[])
        : undefined;
      const seniorityTiers = query.seniorityTier
        ? (query.seniorityTier.split(',').map((s) => s.trim()) as SeniorityTier[])
        : undefined;
      const engagementSegments = query.engagementSegment
        ? (query.engagementSegment.split(',').map((s) => s.trim()) as EngagementSegment[])
        : undefined;
      const readinessBands = query.readinessBand
        ? (query.readinessBand.split(',').map((s) => s.trim()) as ReadinessBand[])
        : undefined;

      const segmentations = Array.from(candidateSegmentationsById.values()).filter((s) =>
        mayProfileCandidate(session, s.candidateId)
      );
      const result = filterSegmentedTalent(segmentations, {
        specializations,
        seniorityTiers,
        engagementSegments,
        readinessBands,
        minConfidenceScore: query.minConfidenceScore,
        minYearsOfExperience: query.minYearsOfExperience,
        maxYearsOfExperience: query.maxYearsOfExperience,
        limit: query.limit,
        offset: query.offset,
      });

      return reply.status(200).send({
        candidates: result.results,
        total: result.total,
      });
    }
  );

  // 4. Get Candidate Segmentation Profile Breakdown (F-160)
  app.get(
    '/api/v1/recruiter/talent-segmentation/candidates/:candidateId',
    async (req: FastifyRequest<{ Params: { candidateId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { candidateId } = req.params;

      const isPrivileged = session.roles.some((r) =>
        ['recruiter', 'hiring_manager', 'platform_admin'].includes(r)
      );
      if (candidateId !== session.userId && !isPrivileged) {
        throw new DomainError('FORBIDDEN', 'Access denied to candidate segmentation profile.');
      }
      assertMayProfileCandidate(session, candidateId);

      const key = profileFor(candidateId)?.id ?? candidateId;
      let segmentation = candidateSegmentationsById.get(key);
      if (!segmentation) {
        const candidateUser = usersById.get(candidateId);
        const candidateProfile =
          profilesByUserId.get(candidateId) ||
          Array.from(profilesByUserId.values()).find((p) => p.id === candidateId);
        if (!candidateUser && !candidateProfile) {
          throw new DomainError('NOT_FOUND', `Candidate with ID "${candidateId}" not found.`);
        }
        const defaultInput = synthesizeCandidateClassificationInput(candidateId);
        segmentation = classifyCandidate(defaultInput);
        // Derived from records, so not saved: only the classify route writes.
        segmentation = {
          ...segmentation,
          candidateId: profileFor(candidateId)?.userId ?? candidateId,
        };
        candidateSegmentationsById.set(key, segmentation);
      }

      return reply.status(200).send({ segmentation: { ...segmentation, candidateId } });
    }
  );

  return {
    eraseCandidate: (candidateProfileId) =>
      turn(candidateProfileId, async () => {
        await storage.segmentations.eraseCandidate(candidateProfileId);
        candidateSegmentationsById.delete(candidateProfileId);
      }),
  };
}

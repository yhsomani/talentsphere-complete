/**
 * Behavioral talent discovery (F-159, F-146, F-130, F-150). Moved out of
 * server.ts with no behaviour change (ADR-022, plan TS-12). The profile cache
 * stays owned by server.ts (account erasure clears it), and so do the access
 * checks, which candidate segmentation uses too. Activity events are read
 * through a function because their Map is declared later in server.ts.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  DomainError,
  evaluateBehavioralTalentProfile,
  filterAndRankBehavioralTalent,
  type ActivityEvent,
  type AssessmentSession,
  type AuthPayload,
  type BehavioralTalentProfile,
  type CandidateRawSignals,
  type CourseEnrollment,
  type Evidence,
  type ReputationScore,
  type Skill,
  type SkillEndorsement,
  type UserSettings,
  isPlatformAdmin,
} from '@talentsphere/domain';
import {
  ComputeBehavioralProfileInputSchema,
  DiscoverBehavioralTalentQuerySchema,
} from '@talentsphere/contracts';

export interface BehavioralDiscoveryRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  hiringRoles: readonly string[];
  mayProfileCandidate(session: AuthPayload, candidateId: string): boolean;
  assertMayProfileCandidate(session: AuthPayload, candidateId: string): void;
  activityEventsFor(userId: string): ActivityEvent[] | undefined;
  behavioralProfilesByCandidateId: Map<string, BehavioralTalentProfile>;
  usersById: ReadonlyMap<string, { id: string }>;
  profilesByUserId: ReadonlyMap<string, { id: string; userId: string; isPublic?: boolean }>;
  assessmentSessionsByCandidateId: ReadonlyMap<string, AssessmentSession[]>;
  reputationScoresByUserContextDomain: ReadonlyMap<string, ReputationScore>;
  skillEndorsementsByRecipientId: ReadonlyMap<string, SkillEndorsement[]>;
  enrollmentsById: ReadonlyMap<string, CourseEnrollment>;
  evidenceBySubjectId: ReadonlyMap<string, Evidence[]>;
  evidenceSkills: ReadonlyMap<string, Set<string>>;
  skillsById: ReadonlyMap<string, Skill>;
  userSettingsByUserId: ReadonlyMap<string, UserSettings>;
}

export function registerBehavioralDiscoveryRoutes(
  app: FastifyInstance,
  deps: BehavioralDiscoveryRouteDeps
): void {
  const {
    extractUser,
    hiringRoles: HIRING_ROLES,
    mayProfileCandidate,
    assertMayProfileCandidate,
    activityEventsFor,
    behavioralProfilesByCandidateId,
    usersById,
    profilesByUserId,
    assessmentSessionsByCandidateId,
    reputationScoresByUserContextDomain,
    skillEndorsementsByRecipientId,
    enrollmentsById,
    evidenceBySubjectId,
    evidenceSkills,
    skillsById,
    userSettingsByUserId,
  } = deps;

  function synthesizeCandidateRawSignals(candidateId: string): CandidateRawSignals {
    const candidateUser = usersById.get(candidateId);
    const candidateProfile =
      profilesByUserId.get(candidateId) ||
      Array.from(profilesByUserId.values()).find((p) => p.id === candidateId);
    const userId = candidateUser?.id || candidateProfile?.userId || candidateId;

    // 1. Contributions in last 30d
    const userEvents = activityEventsFor(userId) || [];
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
    const contributionsCount30d = userEvents.filter(
      (e) => new Date(e.createdAt).getTime() >= thirtyDaysAgo
    ).length;

    // 2. Challenges completed/passed
    const candidateSessions =
      assessmentSessionsByCandidateId.get(candidateProfile?.id || '') ||
      assessmentSessionsByCandidateId.get(userId) ||
      [];
    const userChallenges = candidateSessions.filter((s) => s.status === 'submitted').length;

    // 3. Overall reputation score
    const repKey = `${userId}:candidate:general`;
    const repScore = reputationScoresByUserContextDomain.get(repKey);
    const reputationOverallScore = repScore ? repScore.score : 70;

    // 4. Endorsements with anti-gaming reciprocal ring detection
    const endorsements = skillEndorsementsByRecipientId.get(userId) || [];
    const verifiedEndorsements = endorsements.map((e) => {
      const endorserReceived = skillEndorsementsByRecipientId.get(e.endorserId) || [];
      const isReciprocal =
        e.weight?.isReciprocalDampened ||
        endorserReceived.some((back) => back.endorserId === userId);
      const endorserWeight =
        typeof e.weight === 'object' && e.weight !== null ? e.weight.finalWeight : 1.0;
      return {
        endorserWeight,
        isReciprocalRing: isReciprocal,
      };
    });

    // 5. Courses completed in last 90d
    const ninetyDaysAgo = Date.now() - 90 * 24 * 60 * 60 * 1000;
    const coursesCompletedLast90d = Array.from(enrollmentsById.values()).filter(
      (e) =>
        (e.userId === userId || e.userId === candidateProfile?.id) &&
        e.status === 'completed' &&
        new Date(e.completedAt || e.updatedAt).getTime() >= ninetyDaysAgo
    ).length;

    // 6. Highlighted skills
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
    for (const e of endorsements) {
      const sk = skillsById.get(e.skillId);
      if (sk) skillNames.push(sk.name);
    }
    const uniqueSkills = Array.from(new Set(skillNames));
    const emergingSkillsCount = Math.min(5, Math.floor(uniqueSkills.length / 2));

    const lastEvent = userEvents[0];
    const lastActiveDate = lastEvent ? lastEvent.createdAt : new Date().toISOString();

    const userSettings = userSettingsByUserId.get(userId);
    const isStealthMode = userSettings ? (userSettings as any).stealthMode === true : false;
    const privacyLevel = candidateProfile?.isPublic === false ? 'private' : 'recruiters_only';

    return {
      candidateId,
      contributionsCount30d,
      challengesCompleted: userChallenges,
      reputationOverallScore,
      verifiedEndorsements,
      coursesCompletedLast90d,
      emergingSkillsCount,
      highlightedSkills: uniqueSkills,
      lastActiveDate,
      isStealthMode,
      privacyLevel,
    };
  }

  // 1. Compute or Update Behavioral Talent Profile (F-159)
  app.post(
    '/api/v1/recruiter/discovery/behavioral/compute',
    async (req: FastifyRequest, reply: FastifyReply) => {
      const session = extractUser(req);
      const input = ComputeBehavioralProfileInputSchema.parse(req.body || {});
      const targetCandidateId = input.candidateId || session.userId;

      if (
        targetCandidateId !== session.userId &&
        !session.roles.some((r) => [...HIRING_ROLES, 'platform_admin'].includes(r))
      ) {
        throw new DomainError(
          'FORBIDDEN',
          'Insufficient permissions to compute behavioral profile for other candidates.'
        );
      }
      assertMayProfileCandidate(session, targetCandidateId);
      // Activity figures are measured, not declared: a profile built from
      // supplied numbers could rank anyone anywhere (gap G-28).
      if (input.rawSignals && !isPlatformAdmin(session.roles)) {
        throw new DomainError(
          'FORBIDDEN',
          'Behavioral profiles are computed from recorded activity; supplied signals are accepted from platform admins only.'
        );
      }

      let signals: CandidateRawSignals;
      if (input.rawSignals) {
        signals = {
          candidateId: targetCandidateId,
          contributionsCount30d: input.rawSignals.contributionsCount30d,
          challengesCompleted: input.rawSignals.challengesCompleted,
          reputationOverallScore: input.rawSignals.reputationOverallScore,
          verifiedEndorsements: input.rawSignals.verifiedEndorsements,
          coursesCompletedLast90d: input.rawSignals.coursesCompletedLast90d,
          emergingSkillsCount: input.rawSignals.emergingSkillsCount,
          highlightedSkills: input.rawSignals.highlightedSkills,
          lastActiveDate: input.rawSignals.lastActiveDate,
        };
      } else {
        signals = synthesizeCandidateRawSignals(targetCandidateId);
      }

      const profile = evaluateBehavioralTalentProfile(signals, input.weights);
      behavioralProfilesByCandidateId.set(targetCandidateId, profile);

      return reply.status(200).send({ profile });
    }
  );

  // 2. Discover & Rank Candidates by Behavioral Signals (F-159, F-146, F-130)
  app.get(
    '/api/v1/recruiter/discovery/behavioral',
    async (
      req: FastifyRequest<{
        Querystring: {
          skills?: string;
          minCompositeScore?: string;
          minActivityScore?: string;
          minReputationScore?: string;
          maxDaysSinceActive?: string;
          minEndorsements?: string;
          limit?: string;
          offset?: string;
        };
      }>,
      reply: FastifyReply
    ) => {
      const session = extractUser(req);
      const isPrivileged = session.roles.some((r) =>
        ['recruiter', 'employer', 'hiring_manager', 'platform_admin'].includes(r)
      );
      if (!isPrivileged) {
        throw new DomainError('FORBIDDEN', 'Access denied to recruiter talent discovery.');
      }

      const query = DiscoverBehavioralTalentQuerySchema.parse(req.query || {});
      const requiredSkills = query.skills
        ? query.skills
            .split(',')
            .map((s: string) => s.trim())
            .filter(Boolean)
        : undefined;

      const allProfiles = Array.from(behavioralProfilesByCandidateId.values()).filter((p) =>
        mayProfileCandidate(session, p.candidateId)
      );
      const result = filterAndRankBehavioralTalent(allProfiles, {
        requiredSkills,
        minCompositeScore: query.minCompositeScore,
        minActivityScore: query.minActivityScore,
        minReputationScore: query.minReputationScore,
        maxDaysSinceActive: query.maxDaysSinceActive,
        minEndorsements: query.minEndorsements,
        limit: query.limit,
        offset: query.offset,
      });

      return reply.status(200).send({
        profiles: result.profiles,
        total: result.total,
      });
    }
  );

  // 3. Get Behavioral Profile Breakdown for Candidate (F-159)
  app.get(
    '/api/v1/recruiter/discovery/behavioral/:candidateId',
    async (req: FastifyRequest<{ Params: { candidateId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { candidateId } = req.params;

      const isPrivileged = session.roles.some((r) =>
        ['recruiter', 'employer', 'hiring_manager', 'platform_admin'].includes(r)
      );
      if (candidateId !== session.userId && !isPrivileged) {
        throw new DomainError('FORBIDDEN', 'Access denied to candidate behavioral profile.');
      }
      assertMayProfileCandidate(session, candidateId);

      let profile = behavioralProfilesByCandidateId.get(candidateId);
      if (!profile) {
        // Try to compute automatically if candidate exists
        const candidateUser = usersById.get(candidateId);
        const candidateProfile =
          profilesByUserId.get(candidateId) ||
          Array.from(profilesByUserId.values()).find((p) => p.id === candidateId);
        if (!candidateUser && !candidateProfile) {
          throw new DomainError(
            'NOT_FOUND',
            `Behavioral profile for candidate "${candidateId}" not found.`
          );
        }
        const signals = synthesizeCandidateRawSignals(candidateId);
        profile = evaluateBehavioralTalentProfile(signals);
        behavioralProfilesByCandidateId.set(candidateId, profile);
      }

      return reply.status(200).send({ profile });
    }
  );
}

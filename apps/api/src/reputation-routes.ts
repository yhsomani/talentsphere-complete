/**
 * Multi-context reputation engine (F-144, S-03). Moved out of
 * server.ts with no behaviour change (ADR-022, plan TS-12). The signal, score
 * and recovery plan Maps stay owned by server.ts: endorsements, employer
 * reputation and account erasure read or write them too, so these routes
 * update them in place, as before.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  calculateReputationScore,
  completeRecoveryTask,
  createReputationSignal,
  DomainError,
  startReputationRecoveryPlan,
  type AuthPayload,
  type Job,
  type JobApplication,
  type OrgAction,
  type ReputationContext,
  type ReputationRecoveryPlan,
  type ReputationScore,
  type ReputationSignal,
  isPlatformAdmin,
  sharesCandidateWithTeam,
} from '@talentsphere/domain';
import {
  AddReputationSignalInputSchema,
  StartRecoveryPlanInputSchema,
} from '@talentsphere/contracts';
import type { StoredUser } from './storage/index.js';

export interface ReputationRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  orgIdsWhere(userId: string, action: OrgAction): Set<string>;
  auditLogs: { push(entry: unknown): void };
  usersById: ReadonlyMap<string, StoredUser>;
  profilesByUserId: ReadonlyMap<string, { id: string }>;
  applicationsByCandidateId: ReadonlyMap<string, JobApplication[]>;
  jobsById: ReadonlyMap<string, Job>;
  reputationSignalsByUserId: Map<string, ReputationSignal[]>;
  reputationScoresByUserContextDomain: Map<string, ReputationScore>;
  reputationRecoveryPlansById: Map<string, ReputationRecoveryPlan>;
}

export function registerReputationRoutes(app: FastifyInstance, deps: ReputationRouteDeps): void {
  const {
    extractUser,
    orgIdsWhere,
    auditLogs,
    usersById,
    profilesByUserId,
    applicationsByCandidateId,
    jobsById,
    reputationSignalsByUserId,
    reputationScoresByUserContextDomain,
    reputationRecoveryPlansById,
  } = deps;

  app.post('/api/v1/reputation/signals', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    // Reputation is what others and the system record about a person, with a
    // weight and a sign the caller chooses: an operator or moderator action,
    // never self-service (security audit SEC-01 — any account could raise its
    // own score or penalise a rival's).
    if (!session.roles.some((r) => r === 'platform_admin' || r === 'moderator')) {
      throw new DomainError(
        'FORBIDDEN',
        'Reputation signals are recorded by moderators and platform admins.'
      );
    }
    const input = AddReputationSignalInputSchema.parse(req.body);

    const targetUserId = input.targetUserId || session.userId;
    const targetUser = usersById.get(targetUserId);
    if (!targetUser) {
      throw new DomainError('NOT_FOUND', `User ${targetUserId} not found.`);
    }

    const signal = createReputationSignal({
      userId: targetUserId,
      sourceUserId: session.userId,
      context: input.context,
      domain: input.domain,
      signalType: input.signalType,
      rawValue: input.rawValue,
      weight: input.weight,
      decayHalfLifeDays: input.decayHalfLifeDays,
      evidenceReferenceId: input.evidenceReferenceId,
      notes: input.notes,
    });

    const userSignals = reputationSignalsByUserId.get(targetUserId) || [];
    userSignals.push(signal);
    reputationSignalsByUserId.set(targetUserId, userSignals);

    // Compute updated score
    const updatedScore = calculateReputationScore(
      targetUserId,
      signal.context,
      signal.domain,
      userSignals
    );
    const scoreKey = `${targetUserId}:${signal.context}:${signal.domain}`;
    reputationScoresByUserContextDomain.set(scoreKey, updatedScore);

    auditLogs.push({
      event: 'reputation.signal_added',
      actorId: session.userId,
      targetId: signal.id,
      metadata: {
        targetUserId,
        context: signal.context,
        domain: signal.domain,
        newScore: updatedScore.score,
      },
      timestamp: new Date().toISOString(),
    });

    return reply.status(201).send({ signal, updatedScore });
  });

  app.get(
    '/api/v1/reputation/users/:userId',
    async (
      req: FastifyRequest<{
        Params: { userId: string };
        Querystring: { context?: string; domain?: string };
      }>,
      reply: FastifyReply
    ) => {
      const session = extractUser(req); // must be authenticated
      const { userId } = req.params;
      const { context, domain } = req.query;

      const user = usersById.get(userId);
      if (!user) {
        throw new DomainError('NOT_FOUND', `User ${userId} not found.`);
      }

      // BR-167: reputation is private by default. The candidate, a platform
      // admin, or a hiring account whose organization the candidate applied to
      // may read it. No reputation consent setting exists yet, so the consent
      // route is not modelled and a recruiter without an application is refused
      // (audit finding F-01).
      const isSelf = session.userId === userId;
      const isAdmin = isPlatformAdmin(session.roles);
      const hiringAccount = session.roles.some((r) => ['recruiter', 'hiring_manager'].includes(r));
      const candidateProfile = profilesByUserId.get(userId);
      const appliedToMyOrg =
        hiringAccount && candidateProfile
          ? (() => {
              const orgIds = orgIdsWhere(session.userId, 'review_candidates');
              return (applicationsByCandidateId.get(candidateProfile.id) || []).some((a) => {
                const job = jobsById.get(a.jobId);
                return sharesCandidateWithTeam(a) && !!job && orgIds.has(job.orgId);
              });
            })()
          : false;
      if (!isSelf && !isAdmin && !appliedToMyOrg) {
        throw new DomainError(
          'FORBIDDEN',
          'Reputation is visible to the candidate and to hiring teams they applied to (BR-167).'
        );
      }

      const userSignals = reputationSignalsByUserId.get(userId) || [];
      const prefix = `${userId}:`;
      const matchingScores: ReputationScore[] = [];

      // Ensure baseline score exists if no precomputed scores
      if (userSignals.length === 0) {
        const baseContext = (context as ReputationContext) || 'candidate';
        const baseDomain = (domain || 'general').toLowerCase();
        const baseScore = calculateReputationScore(userId, baseContext, baseDomain, []);
        return reply.status(200).send({ scores: [baseScore] });
      }

      for (const [key, score] of reputationScoresByUserContextDomain.entries()) {
        if (key.startsWith(prefix)) {
          if (context && score.context !== context) continue;
          if (domain && score.domain !== domain.toLowerCase()) continue;
          matchingScores.push(score);
        }
      }

      return reply.status(200).send({ scores: matchingScores });
    }
  );

  app.get('/api/v1/reputation/my/signals', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const signals = reputationSignalsByUserId.get(session.userId) || [];
    return reply.status(200).send({ signals });
  });

  app.post('/api/v1/reputation/recovery', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const input = StartRecoveryPlanInputSchema.parse(req.body);

    const userSignals = reputationSignalsByUserId.get(session.userId) || [];
    const penaltySignal = userSignals.find((s) => s.id === input.penaltySignalId);
    if (!penaltySignal) {
      throw new DomainError('NOT_FOUND', `Penalty signal ${input.penaltySignalId} not found.`);
    }

    const plan = startReputationRecoveryPlan({
      userId: session.userId,
      context: input.context,
      penaltySignalId: input.penaltySignalId,
      targetReboundPoints: input.targetReboundPoints,
      tasks: input.tasks,
    });

    reputationRecoveryPlansById.set(plan.id, plan);

    auditLogs.push({
      event: 'reputation.recovery_started',
      actorId: session.userId,
      targetId: plan.id,
      metadata: { targetReboundPoints: plan.targetReboundPoints },
      timestamp: new Date().toISOString(),
    });

    return reply.status(201).send({ plan });
  });

  app.post(
    '/api/v1/reputation/recovery/:planId/tasks/:taskId/complete',
    async (
      req: FastifyRequest<{ Params: { planId: string; taskId: string } }>,
      reply: FastifyReply
    ) => {
      const session = extractUser(req);
      const { planId, taskId } = req.params;

      const plan = reputationRecoveryPlansById.get(planId);
      if (!plan) {
        throw new DomainError('NOT_FOUND', `Recovery plan ${planId} not found.`);
      }

      // A task is confirmed by a moderator or admin, not ticked off by the
      // person whose penalty it lifts (security audit SEC-01).
      if (!session.roles.some((r) => r === 'platform_admin' || r === 'moderator')) {
        throw new DomainError(
          'FORBIDDEN',
          'A recovery task is confirmed by a moderator or platform admin.'
        );
      }

      const {
        plan: updatedPlan,
        completedTask,
        isFullyRecovered,
      } = completeRecoveryTask(plan, taskId);
      reputationRecoveryPlansById.set(planId, updatedPlan);

      let updatedScore: ReputationScore | undefined;
      if (isFullyRecovered) {
        // Offset or deactivate penalty signal to restore reputation
        const userSignals = reputationSignalsByUserId.get(plan.userId) || [];
        const penalty = userSignals.find((s) => s.id === plan.penaltySignalId);
        if (penalty) {
          penalty.isActive = false;
          updatedScore = calculateReputationScore(
            plan.userId,
            plan.context,
            penalty.domain,
            userSignals
          );
          const scoreKey = `${plan.userId}:${plan.context}:${penalty.domain}`;
          reputationScoresByUserContextDomain.set(scoreKey, updatedScore);
        }
      }

      auditLogs.push({
        event: 'reputation.recovery_task_completed',
        actorId: session.userId,
        targetId: planId,
        metadata: { taskId, isFullyRecovered },
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({
        plan: updatedPlan,
        completedTask,
        isFullyRecovered,
        updatedScore,
      });
    }
  );

  app.post(
    '/api/v1/reputation/recalculate-all',
    async (req: FastifyRequest, reply: FastifyReply) => {
      // Recomputes every person's reputation: an operator action, not an
      // open endpoint (gap G-04).
      const session = extractUser(req);
      if (!isPlatformAdmin(session.roles)) {
        throw new DomainError(
          'FORBIDDEN',
          'Only a platform admin can recompute every reputation score.'
        );
      }
      let updatedCount = 0;
      for (const [userId, signals] of reputationSignalsByUserId.entries()) {
        const distinctContextDomains = new Set(signals.map((s) => `${s.context}:${s.domain}`));
        for (const cd of distinctContextDomains) {
          const [context, domain] = cd.split(':') as [ReputationContext, string];
          const score = calculateReputationScore(userId, context, domain, signals);
          const key = `${userId}:${context}:${domain}`;
          reputationScoresByUserContextDomain.set(key, score);
          updatedCount++;
        }
      }

      return reply.status(200).send({
        message: 'Reputation scores recomputed successfully.',
        updatedCount,
      });
    }
  );
}

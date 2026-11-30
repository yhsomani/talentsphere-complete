/**
 * Career trajectory and progression benchmarks (F-152, F-85, BR-157..BR-163).
 * Moved out of server.ts with no behaviour change (ADR-022, plan TS-12). The
 * transition and milestone stores stay owned by server.ts (account erasure
 * removes a person's entries from them); these routes update them in place.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  calculateCareerTransitionProbability,
  DomainError,
  evaluateMilestoneReadiness,
  generateProgressionPathways,
  projectSalaryTrajectory,
  recordCareerTransition,
  type AuthPayload,
  type CareerMilestoneReadiness,
  type CareerTransition,
  type ProgressionBenchmark,
} from '@talentsphere/domain';
import {
  CalculateTransitionProbabilityInputSchema,
  CareerProgressionPathwaysQuerySchema,
  EvaluateMilestoneReadinessInputSchema,
  QueryCareerBenchmarksQuerySchema,
  RecordCareerTransitionInputSchema,
} from '@talentsphere/contracts';

export interface CareerTrajectoryRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  auditLogs: { push(entry: unknown): void };
  profilesByUserId: ReadonlyMap<string, { id: string; headline?: string }>;
  careerTransitionsById: Map<string, CareerTransition>;
  careerTransitionsByUserId: Map<string, CareerTransition[]>;
  allCareerTransitions: CareerTransition[];
  careerMilestoneEvaluationsByUserId: Map<string, CareerMilestoneReadiness[]>;
}

export function registerCareerTrajectoryRoutes(
  app: FastifyInstance,
  deps: CareerTrajectoryRouteDeps
): void {
  const {
    extractUser,
    dispatchJob,
    auditLogs,
    profilesByUserId,
    careerTransitionsById,
    careerTransitionsByUserId,
    allCareerTransitions,
    careerMilestoneEvaluationsByUserId,
  } = deps;

  // No transitions are pre-loaded. Benchmarks are built only from people who
  // recorded a move with consent, so a rare move honestly shows too few figures.

  // 1. Record Opt-in Career Transition (BR-157, BR-159, BR-161)
  app.post('/api/v1/career/transitions', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Candidate profile required to record career transition.');
    }

    const input = RecordCareerTransitionInputSchema.parse(req.body);

    const transition = recordCareerTransition({
      userId: profile.id,
      fromRole: input.fromRole,
      toRole: input.toRole,
      fromCompanyId: input.fromCompanyId,
      toCompanyId: input.toCompanyId,
      transitionDate: input.transitionDate,
      salaryDelta: input.salaryDelta,
      timeInRoleMonths: input.timeInRoleMonths,
      consentFlag: input.consentFlag,
    });

    careerTransitionsById.set(transition.id, transition);
    allCareerTransitions.push(transition);

    const userList = careerTransitionsByUserId.get(profile.id) || [];
    userList.push(transition);
    careerTransitionsByUserId.set(profile.id, userList);

    auditLogs.push({
      event: 'career.transition_recorded',
      actorId: session.userId,
      targetId: transition.id,
      metadata: {
        fromRole: transition.fromRole,
        toRole: transition.toRole,
        salaryDelta: transition.salaryDelta,
        timeInRoleMonths: transition.timeInRoleMonths,
      },
      timestamp: new Date().toISOString(),
    });

    await dispatchJob({
      type: 'career.transition_recorded',
      payload: {
        transitionId: transition.id,
        userId: profile.id,
        fromRole: transition.fromRole,
        toRole: transition.toRole,
      },
      enqueuedAt: transition.createdAt,
    });

    return reply.status(201).send({
      message: 'Career transition recorded successfully.',
      transition,
    });
  });

  // 2. Get My Career Transitions (BR-159: Individual career transitions visible only to the user)
  app.get('/api/v1/career/transitions/my', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Candidate profile not found.');
    }

    const transitions = careerTransitionsByUserId.get(profile.id) || [];
    return reply.status(200).send({
      transitions,
      total: transitions.length,
    });
  });

  // 3. Query Progression Benchmarks (BR-160: requires sample count >= 20 to publish)
  /** BR-160: progression figures are published for at least this many people. */
  const CAREER_BENCHMARK_MIN_SAMPLES = 20;

  app.get('/api/v1/career/benchmarks', async (req: FastifyRequest, reply: FastifyReply) => {
    const query = QueryCareerBenchmarksQuerySchema.parse(req.query);
    // The caller may ask for a stricter threshold, never a looser one: with
    // ?minSamples=0 a rare role pair was one person's salary change (SEC-05).
    const minSamples = Math.max(CAREER_BENCHMARK_MIN_SAMPLES, query.minSamples ?? 0);

    // Discover distinct pairs
    const pairs = new Set<string>();
    for (const t of allCareerTransitions) {
      if (t.consentFlag) {
        pairs.add(`${t.fromRole}:::${t.toRole}`);
      }
    }

    const benchmarks: ProgressionBenchmark[] = [];
    for (const pair of pairs) {
      const [fromRole, toRole] = pair.split(':::');

      if (query.fromRole && fromRole.toLowerCase() !== query.fromRole.toLowerCase()) {
        continue;
      }
      if (query.toRole && toRole.toLowerCase() !== query.toRole.toLowerCase()) {
        continue;
      }

      const bm = calculateCareerTransitionProbability(allCareerTransitions, fromRole, toRole, {
        industry: query.industry,
      });

      // BR-160: Progression benchmarks by role require >= 20 data points to publish
      if (bm.sampleCount >= minSamples) {
        benchmarks.push(bm);
      }
    }

    return reply.status(200).send({
      benchmarks,
      total: benchmarks.length,
      kAnonymityThreshold: minSamples,
    });
  });

  // 4. Calculate Transition Probability (BR-163: disclose data sources and confidence intervals)
  app.post(
    '/api/v1/career/transition-probability',
    async (req: FastifyRequest, reply: FastifyReply) => {
      const input = CalculateTransitionProbabilityInputSchema.parse(req.body);

      const benchmark = calculateCareerTransitionProbability(
        allCareerTransitions,
        input.fromRole,
        input.toRole,
        {
          industry: input.industry,
          baselineSalary: input.baselineSalary,
        }
      );

      // BR-160: below the threshold no figure leaves the server — the medians
      // of one or two transitions are those people's own (SEC-05).
      if (!benchmark.isPublishable) {
        return reply.status(200).send({
          status: 'insufficient_data',
          fromRole: input.fromRole,
          toRole: input.toRole,
          sampleCount: benchmark.sampleCount,
          minRequired: CAREER_BENCHMARK_MIN_SAMPLES,
          message: `Too few people have made this move to publish figures (at least ${CAREER_BENCHMARK_MIN_SAMPLES} required, BR-160).`,
        });
      }

      return reply.status(200).send({ status: 'available', benchmark });
    }
  );

  // 5. Discover Career Progression Pathways & Salary Trajectory (F-152, BR-160, BR-161)
  app.get('/api/v1/career/pathways', async (req: FastifyRequest, reply: FastifyReply) => {
    const query = CareerProgressionPathwaysQuerySchema.parse(req.query);

    const pathway = generateProgressionPathways(allCareerTransitions, query.originRole, {
      industry: query.industry,
      // Always on: suppression is the server's rule, not a query option
      // (SEC-05). The parameter is still accepted and ignored.
      enforceKAnonymity: true,
      baselineSalary: query.baselineSalary,
    });

    const salaryProjections = projectSalaryTrajectory(
      query.baselineSalary || 120000,
      pathway.pathways,
      5
    );

    return reply.status(200).send({
      pathway,
      salaryProjections,
    });
  });

  // 6. Evaluate Candidate Milestone Readiness (F-85, F-152)
  app.post(
    '/api/v1/career/milestones/readiness',
    async (req: FastifyRequest, reply: FastifyReply) => {
      const session = extractUser(req);
      const profile = profilesByUserId.get(session.userId);
      if (!profile) {
        throw new DomainError('NOT_FOUND', 'Candidate profile required to evaluate milestones.');
      }

      const input = EvaluateMilestoneReadinessInputSchema.parse(req.body);

      const readiness = evaluateMilestoneReadiness({
        userId: profile.id,
        currentRole: profile.headline || 'Software Engineer',
        targetRole: input.targetRole,
        candidateSkills: input.candidateSkills,
        requiredSkills: input.requiredSkills,
        yearsOfExperience: input.yearsOfExperience,
        requiredYearsOfExperience: input.requiredYearsOfExperience,
        educationLevel: input.educationLevel,
        requiredEducationLevel: input.requiredEducationLevel,
      });

      const list = careerMilestoneEvaluationsByUserId.get(profile.id) || [];
      list.push(readiness);
      careerMilestoneEvaluationsByUserId.set(profile.id, list);

      auditLogs.push({
        event: 'career.milestone_readiness_evaluated',
        actorId: session.userId,
        targetId: readiness.id,
        metadata: {
          targetRole: readiness.targetRole,
          overallReadinessScore: readiness.overallReadinessScore,
          skillsOverlapPct: readiness.skillsOverlapPct,
        },
        timestamp: new Date().toISOString(),
      });

      return reply.status(200).send({ readiness });
    }
  );
}

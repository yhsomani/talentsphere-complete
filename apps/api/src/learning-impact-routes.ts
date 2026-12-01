/**
 * Learning impact dashboard and outcome correlation (F-153, F-114, BR-189..BR-193,
 * OD-51). Moved out of server.ts with no behaviour change (ADR-022, plan TS-12).
 * The outcome and metrics stores stay owned by server.ts (account erasure removes
 * a learner's outcomes and the course metrics built from them); these routes
 * update them in place, as before.
 */
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import {
  aggregateLearningImpactDashboard,
  computeLearningImpactMetrics,
  DomainError,
  LEARNING_IMPACT_MIN_COHORT,
  recordLearningOutcome,
  type AuthPayload,
  type Course,
  type CourseEnrollment,
  type LearningImpactMetrics,
  type LearningOutcome,
  isPlatformAdmin,
} from '@talentsphere/domain';
import {
  ComputeLearningImpactInputSchema,
  LearningImpactDashboardQuerySchema,
  QueryLearningImpactInputSchema,
  RecordLearningOutcomeInputSchema,
} from '@talentsphere/contracts';

export interface LearningImpactRouteDeps {
  extractUser(req: FastifyRequest): AuthPayload;
  dispatchJob(event: {
    type: string;
    payload: Record<string, unknown>;
    enqueuedAt?: string;
  }): Promise<void>;
  auditLogs: { push(entry: unknown): void };
  profilesByUserId: ReadonlyMap<string, { id: string }>;
  coursesById: ReadonlyMap<string, Course>;
  enrollmentsByUserAndCourse: ReadonlyMap<string, CourseEnrollment>;
  learningOutcomesById: Map<string, LearningOutcome>;
  learningOutcomesByCourseId: Map<string, LearningOutcome[]>;
  learningOutcomesByUserId: Map<string, LearningOutcome[]>;
  learningImpactMetricsByCourseId: Map<string, LearningImpactMetrics>;
}

export function registerLearningImpactRoutes(
  app: FastifyInstance,
  deps: LearningImpactRouteDeps
): void {
  const {
    extractUser,
    dispatchJob,
    auditLogs,
    profilesByUserId,
    coursesById,
    enrollmentsByUserAndCourse,
    learningOutcomesById,
    learningOutcomesByCourseId,
    learningOutcomesByUserId,
    learningImpactMetricsByCourseId,
  } = deps;

  // No outcomes are pre-loaded: impact figures come only from learners who recorded
  // their own outcome, and are published only past the cohort threshold (BR-189).

  // 1. Record Learner Career Outcome (F-114, BR-190)
  app.post('/api/v1/learning/impact/outcomes', async (req: FastifyRequest, reply: FastifyReply) => {
    const session = extractUser(req);
    const profile = profilesByUserId.get(session.userId);
    if (!profile) {
      throw new DomainError('NOT_FOUND', 'Candidate profile required to record learning outcome.');
    }

    const input = RecordLearningOutcomeInputSchema.parse(req.body);

    // An outcome is a learner's own, for a course they took, once per course
    // (review REV-01): otherwise one account could fill a cohort past the
    // publication threshold with figures it knows and subtract them out.
    const enrollment = enrollmentsByUserAndCourse.get(`${profile.id}:${input.courseId}`);
    if (!enrollment || (enrollment.status !== 'enrolled' && enrollment.status !== 'completed')) {
      throw new DomainError(
        'FORBIDDEN',
        'Only learners enrolled in this course can record an outcome for it.'
      );
    }
    const outcome = recordLearningOutcome({
      userId: profile.id,
      courseId: input.courseId,
      hiredWithin12m: input.hiredWithin12m,
      salaryGrowthPct: input.salaryGrowthPct,
      jobSatisfactionScore: input.jobSatisfactionScore,
      retentionMonths: input.retentionMonths,
      promotedWithin18m: input.promotedWithin18m,
      skillsUsedOnJob: input.skillsUsedOnJob,
      consentFlag: input.consentFlag,
    });
    if (
      (learningOutcomesByUserId.get(profile.id) || []).some((o) => o.courseId === input.courseId)
    ) {
      throw new DomainError('CONFLICT', 'You have already recorded an outcome for this course.');
    }

    learningOutcomesById.set(outcome.id, outcome);

    const courseList = learningOutcomesByCourseId.get(input.courseId) || [];
    courseList.push(outcome);
    learningOutcomesByCourseId.set(input.courseId, courseList);

    const userList = learningOutcomesByUserId.get(profile.id) || [];
    userList.push(outcome);
    learningOutcomesByUserId.set(profile.id, userList);

    // Invalidate cached metrics so subsequent calls compute freshly
    learningImpactMetricsByCourseId.delete(input.courseId);

    auditLogs.push({
      event: 'learning.outcome_recorded',
      actorId: session.userId,
      targetId: outcome.id,
      metadata: {
        courseId: outcome.courseId,
        hiredWithin12m: outcome.hiredWithin12m,
        salaryGrowthPct: outcome.salaryGrowthPct,
      },
      timestamp: new Date().toISOString(),
    });

    await dispatchJob({
      type: 'learning.outcome_recorded',
      payload: {
        outcomeId: outcome.id,
        courseId: outcome.courseId,
        userId: profile.id,
      },
      enqueuedAt: outcome.createdAt,
    });

    return reply.status(201).send({
      message: 'Learning outcome recorded successfully.',
      outcome,
    });
  });

  // 2. Get Course Learning Impact Metrics (F-153, F-114, BR-189, BR-193, OD-51)
  app.get(
    '/api/v1/learning/impact/courses/:courseId',
    async (req: FastifyRequest<{ Params: { courseId: string } }>, reply: FastifyReply) => {
      const { courseId } = req.params;
      const query = QueryLearningImpactInputSchema.parse(req.query);
      // The caller may ask for a stricter threshold, never a looser one (G-27).
      const minCohortSize = Math.max(LEARNING_IMPACT_MIN_COHORT, query.minCohortSize ?? 0);

      let metrics = learningImpactMetricsByCourseId.get(courseId);
      if (!metrics) {
        const outcomes = learningOutcomesByCourseId.get(courseId) || [];
        metrics = computeLearningImpactMetrics(courseId, outcomes);
        learningImpactMetricsByCourseId.set(courseId, metrics);
      }

      // BR-189: Course outcome correlation requires >= 30 enrolled learners with measurable outcomes
      if (metrics.sampleCount < minCohortSize) {
        return reply.status(200).send({
          courseId,
          isPublishable: false,
          sampleCount: metrics.sampleCount,
          cohortSize: metrics.cohortSize,
          message:
            'Insufficient measurable outcome data yet (k >= 30 required per BR-189 to publish outcome correlations).',
          correlationalClaimLabel: metrics.correlationalClaimLabel,
        });
      }

      return reply.status(200).send({ metrics });
    }
  );

  // 3. Compute/Recompute Course Impact Metrics (Instructor / Admin authority, BR-191)
  app.post(
    '/api/v1/learning/impact/courses/:courseId/compute',
    async (req: FastifyRequest<{ Params: { courseId: string } }>, reply: FastifyReply) => {
      const session = extractUser(req);
      const { courseId } = req.params;
      const input = ComputeLearningImpactInputSchema.parse(req.body);

      const course = coursesById.get(courseId);
      if (!course) {
        throw new DomainError('NOT_FOUND', `Course with ID "${courseId}" not found.`);
      }
      // BR-191: the course's instructor or a platform admin (review REV-01:
      // the comment said so, nothing checked it).
      const callerProfileId = profilesByUserId.get(session.userId)?.id;
      if (!isPlatformAdmin(session.roles) && course.instructorId !== callerProfileId) {
        throw new DomainError(
          'FORBIDDEN',
          "Only the course's instructor or a platform admin can recompute its impact metrics."
        );
      }

      const outcomes = learningOutcomesByCourseId.get(courseId) || [];
      const metrics = computeLearningImpactMetrics(courseId, outcomes, input.enrolledCount);
      learningImpactMetricsByCourseId.set(courseId, metrics);

      auditLogs.push({
        event: 'learning.impact_computed',
        actorId: session.userId,
        targetId: courseId,
        metadata: {
          cohortSize: metrics.cohortSize,
          sampleCount: metrics.sampleCount,
          hireRatePct: metrics.hireRatePct,
          pathEffectivenessScore: metrics.pathEffectivenessScore,
        },
        timestamp: new Date().toISOString(),
      });

      return reply.status(201).send({
        message: 'Course learning impact metrics computed successfully.',
        metrics,
      });
    }
  );

  // 4. Learning Impact Platform Dashboard (F-153)
  app.get('/api/v1/learning/impact/dashboard', async (req: FastifyRequest, reply: FastifyReply) => {
    const query = LearningImpactDashboardQuerySchema.parse(req.query);

    // Ensure all registered courses with outcomes are reflected in cached metrics
    for (const [cId, outcomes] of learningOutcomesByCourseId.entries()) {
      if (!learningImpactMetricsByCourseId.has(cId)) {
        learningImpactMetricsByCourseId.set(cId, computeLearningImpactMetrics(cId, outcomes));
      }
    }

    const allMetrics = Array.from(learningImpactMetricsByCourseId.values());
    const dashboard = aggregateLearningImpactDashboard(allMetrics);

    if (query.limit && dashboard.topPerformingCourses.length > query.limit) {
      dashboard.topPerformingCourses = dashboard.topPerformingCourses.slice(0, query.limit);
    }

    return reply.status(200).send({ dashboard });
  });
}

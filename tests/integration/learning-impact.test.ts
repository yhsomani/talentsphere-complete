import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';
import { CORRELATION_DISCLAIMER_LABEL } from '../../packages/domain/src/learning-impact.js';
import { createPublishedCourse, grantRoles } from '../helpers/content.js';

describe('Learning Impact Dashboard & Tracking Integration (F-153, F-114, BR-189..BR-193, OD-51)', () => {
  let app: FastifyInstance;
  let candidateToken: string;
  let candidateId: string;
  let courseId = '';

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/talentsphere_test',
      // The suite registers a cohort of learners; sign-up has its own throttle.
      RATE_LIMIT_MAX_REQUESTS: '100000',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '1000',
    });
    await app.ready();

    // Register Candidate
    const reg = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'learner.impact@talentsphere.test',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Impact Learner',
        role: 'candidate',
      },
    });
    const d = JSON.parse(reg.body);
    candidateId = d.user.id;
    candidateToken = d.token;

    // An instructor publishes a course; a cohort of learners enrols and records
    // its own outcomes. Impact figures come only from those recorded outcomes.
    const instructor = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'instructor.impact@talentsphere.test',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Impact Instructor',
        role: 'candidate',
      },
    });
    const instructorBody = JSON.parse(instructor.body);
    await grantRoles(app, instructorBody.user.id, ['candidate', 'instructor']);
    courseId = (await createPublishedCourse(app, instructorBody.token, 'impact-course')).id;

    for (let i = 0; i < 32; i++) {
      const learner = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: `learner.cohort.${i}@talentsphere.test`,
          password: 'Password123!Secure',
          dateOfBirth: '1990-05-17',
          fullName: `Cohort Learner ${i}`,
          role: 'candidate',
        },
      });
      const learnerToken = JSON.parse(learner.body).token;
      const headers = { authorization: `Bearer ${learnerToken}` };
      const enrolled = await app.inject({
        method: 'POST',
        url: `/api/v1/courses/${courseId}/enroll`,
        headers,
      });
      expect(enrolled.statusCode).toBe(201);
      const recorded = await app.inject({
        method: 'POST',
        url: '/api/v1/learning/impact/outcomes',
        headers,
        payload: {
          courseId,
          hiredWithin12m: i < 24,
          salaryGrowthPct: 18 + (i % 8) * 1.5,
          jobSatisfactionScore: 4 + (i % 3) * 0.2,
          retentionMonths: i < 20 ? 10 : 3,
          promotedWithin18m: i < 12,
          skillsUsedOnJob: ['TypeScript'],
          consentFlag: true,
        },
      });
      expect(recorded.statusCode).toBe(201);
    }
  });

  const outcomePayload = () => ({
    courseId,
    hiredWithin12m: true,
    salaryGrowthPct: 24.5,
    jobSatisfactionScore: 4.8,
    retentionMonths: 12,
    promotedWithin18m: true,
    skillsUsedOnJob: ['TypeScript', 'Fastify'],
    consentFlag: true,
  });

  afterAll(async () => {
    await app.close();
  });

  describe('POST /api/v1/learning/impact/outcomes (BR-190)', () => {
    it('refuses an outcome for a course the person is not enrolled in (REV-01)', async () => {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/learning/impact/outcomes',
        headers: { authorization: `Bearer ${candidateToken}` },
        payload: outcomePayload(),
      });
      expect(res.statusCode).toBe(403);
    });

    it('records a learner career outcome with explicit consent (201)', async () => {
      const enrolled = await app.inject({
        method: 'POST',
        url: `/api/v1/courses/${courseId}/enroll`,
        headers: { authorization: `Bearer ${candidateToken}` },
      });
      expect(enrolled.statusCode).toBe(201);
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/learning/impact/outcomes',
        headers: { authorization: `Bearer ${candidateToken}` },
        payload: {
          courseId: courseId,
          hiredWithin12m: true,
          salaryGrowthPct: 24.5,
          jobSatisfactionScore: 4.8,
          retentionMonths: 12,
          promotedWithin18m: true,
          skillsUsedOnJob: ['TypeScript', 'Fastify'],
          consentFlag: true,
        },
      });

      expect(res.statusCode).toBe(201);
      const data = JSON.parse(res.body);
      expect(data.outcome).toBeDefined();
      expect(data.outcome.courseId).toBe(courseId);
      expect(data.outcome.hiredWithin12m).toBe(true);
      expect(data.outcome.salaryGrowthPct).toBe(24.5);
      expect(data.outcome.jobSatisfactionScore).toBe(4.8);
      expect(data.outcome.consentFlag).toBe(true);
    });

    it('rejects recording when consentFlag is false (BR-190 policy violation, 422)', async () => {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/learning/impact/outcomes',
        headers: { authorization: `Bearer ${candidateToken}` },
        payload: {
          courseId: courseId,
          hiredWithin12m: true,
          consentFlag: false,
        },
      });

      expect(res.statusCode).toBe(422);
      const data = JSON.parse(res.body);
      expect(data.error.code).toBe('POLICY_VIOLATION');
      expect(data.error.message).toContain('BR-190');
    });

    it('accepts one outcome per learner per course (REV-01)', async () => {
      const again = await app.inject({
        method: 'POST',
        url: '/api/v1/learning/impact/outcomes',
        headers: { authorization: `Bearer ${candidateToken}` },
        payload: outcomePayload(),
      });
      expect(again.statusCode).toBe(409);
    });

    it('rejects unauthenticated outcome submissions (401)', async () => {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/learning/impact/outcomes',
        payload: {
          courseId: courseId,
          hiredWithin12m: true,
          consentFlag: true,
        },
      });

      expect(res.statusCode).toBe(401);
    });
  });

  describe('GET /api/v1/learning/impact/courses/:courseId (BR-189, BR-193, OD-51)', () => {
    it('retrieves publishable course impact metrics when sample count >= 30', async () => {
      const res = await app.inject({
        method: 'GET',
        url: `/api/v1/learning/impact/courses/${courseId}?minCohortSize=30`,
      });

      expect(res.statusCode).toBe(200);
      const data = JSON.parse(res.body);
      expect(data.metrics).toBeDefined();
      expect(data.metrics.courseId).toBe(courseId);
      expect(data.metrics.sampleCount).toBeGreaterThanOrEqual(30);
      expect(data.metrics.isPublishable).toBe(true);
      expect(data.metrics.hireRatePct).toBeGreaterThan(0);
      expect(data.metrics.pathEffectivenessScore).toBeGreaterThan(0);
      // BR-193, OD-51: All outcome claims labelled as correlational
      expect(data.metrics.correlationalClaimLabel).toBe(CORRELATION_DISCLAIMER_LABEL);
    });

    it('never lets the caller lower the cohort floor (G-27)', async () => {
      // A course with no outcomes, asked for with a floor of 0: still nothing.
      const res = await app.inject({
        method: 'GET',
        url: '/api/v1/learning/impact/courses/c0000000-0000-0000-0000-00000000beef?minCohortSize=0',
      });
      expect(res.statusCode).toBe(200);
      const data = JSON.parse(res.body);
      expect(data.isPublishable).toBe(false);
      expect(data.metrics).toBeUndefined();
    });

    it('suppresses publication when cohort size is below threshold', async () => {
      const res = await app.inject({
        method: 'GET',
        url: `/api/v1/learning/impact/courses/${courseId}?minCohortSize=100`, // Requesting higher threshold
      });

      expect(res.statusCode).toBe(200);
      const data = JSON.parse(res.body);
      expect(data.isPublishable).toBe(false);
      expect(data.message).toContain('Insufficient measurable outcome data');
      expect(data.correlationalClaimLabel).toBe(CORRELATION_DISCLAIMER_LABEL);
    });
  });

  describe('POST /api/v1/learning/impact/courses/:courseId/compute (BR-191)', () => {
    it("refuses a recompute by anyone but the course's instructor or an admin (REV-01)", async () => {
      const res = await app.inject({
        method: 'POST',
        url: `/api/v1/learning/impact/courses/${courseId}/compute`,
        headers: { authorization: `Bearer ${candidateToken}` },
        payload: { enrolledCount: 50 },
      });
      expect(res.statusCode).toBe(403);
    });

    it('recomputes course impact metrics successfully (201)', async () => {
      const adminToken = createSessionToken(
        '00000000-0000-4000-a000-0000000000b3',
        'admin.impact@talentsphere.internal',
        ['platform_admin']
      );
      const res = await app.inject({
        method: 'POST',
        url: `/api/v1/learning/impact/courses/${courseId}/compute`,
        headers: { authorization: `Bearer ${adminToken}` },
        payload: {
          enrolledCount: 50,
        },
      });

      expect(res.statusCode).toBe(201);
      const data = JSON.parse(res.body);
      expect(data.metrics).toBeDefined();
      expect(data.metrics.cohortSize).toBe(50);
      expect(data.metrics.sampleCount).toBeGreaterThan(0);
    });

    it('returns 404 for non-existent course', async () => {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/learning/impact/courses/00000000-0000-0000-0000-000000000999/compute',
        headers: { authorization: `Bearer ${candidateToken}` },
        payload: { enrolledCount: 10 },
      });

      expect(res.statusCode).toBe(404);
    });
  });

  describe('GET /api/v1/learning/impact/dashboard (F-153)', () => {
    it('retrieves the platform learning impact dashboard', async () => {
      const res = await app.inject({
        method: 'GET',
        url: '/api/v1/learning/impact/dashboard?limit=5',
      });

      expect(res.statusCode).toBe(200);
      const data = JSON.parse(res.body);
      expect(data.dashboard).toBeDefined();
      expect(data.dashboard.totalCoursesTracked).toBeGreaterThan(0);
      expect(data.dashboard.totalOutcomesSampled).toBeGreaterThanOrEqual(30);
      expect(data.dashboard.averageHireRatePct).toBeGreaterThan(0);
      expect(data.dashboard.topPerformingCourses).toBeDefined();
      expect(data.dashboard.correlationalDisclaimer).toBe(CORRELATION_DISCLAIMER_LABEL);
    });
  });
});

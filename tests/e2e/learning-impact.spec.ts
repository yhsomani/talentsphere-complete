import { test, expect } from '@playwright/test';
import { createSessionToken } from '../../packages/domain/src/index.js';
import { ensureCourse } from './content.js';

const API_BASE = 'http://127.0.0.1:4000/api/v1';

test.describe('E2E: Learning Impact Dashboard & Tracking (F-153, F-114, BR-189..BR-193, OD-51, P-02)', () => {
  let candidateToken: string;
  let candidateId: string;
  let courseId = '';

  test.beforeAll(async ({ request }) => {
    const ts = Date.now();

    // Register Candidate
    const reg = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email: `learner.impact.${ts}@academy.test`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Impact Learner E2E',
        role: 'candidate',
      },
    });
    expect(reg.status()).toBe(201);
    const d = await reg.json();
    candidateId = d.user.id;
    candidateToken = d.token;

    // A course exists only because an instructor created it, and its impact is
    // measured only from learners who enrolled and recorded their own outcome.
    courseId = (await ensureCourse(request, 'impact-course', 'Impact Course')).id;
    for (let i = 0; i < 32; i++) {
      const learner = await request.post(`${API_BASE}/auth/register`, {
        data: {
          email: `cohort.impact.${i}.${ts}@academy.test`,
          password: 'Password123!Secure',
          dateOfBirth: '1990-05-17',
          fullName: `Cohort Learner ${i}`,
          role: 'candidate',
        },
      });
      expect(learner.status()).toBe(201);
      const headers = { authorization: `Bearer ${(await learner.json()).token}` };
      const enrolled = await request.post(`${API_BASE}/courses/${courseId}/enroll`, { headers });
      expect(enrolled.status()).toBe(201);
      const recorded = await request.post(`${API_BASE}/learning/impact/outcomes`, {
        headers,
        data: {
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
      expect(recorded.status()).toBe(201);
    }
  });

  test('records an opt-in learner career outcome (F-114, BR-190)', async ({ request }) => {
    // Only enrolled learners record an outcome for a course (REV-01).
    const enrolled = await request.post(`${API_BASE}/courses/${courseId}/enroll`, {
      headers: { authorization: `Bearer ${candidateToken}` },
    });
    expect(enrolled.status()).toBe(201);
    const res = await request.post(`${API_BASE}/learning/impact/outcomes`, {
      headers: { authorization: `Bearer ${candidateToken}` },
      data: {
        courseId: courseId,
        hiredWithin12m: true,
        salaryGrowthPct: 26.0,
        jobSatisfactionScore: 4.7,
        retentionMonths: 14,
        promotedWithin18m: true,
        skillsUsedOnJob: ['TypeScript', 'Fastify', 'Architecture'],
        consentFlag: true,
      },
    });

    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.outcome).toBeDefined();
    expect(data.outcome.courseId).toBe(courseId);
    expect(data.outcome.hiredWithin12m).toBe(true);
    expect(data.outcome.salaryGrowthPct).toBe(26.0);
    expect(data.outcome.jobSatisfactionScore).toBe(4.7);
    expect(data.outcome.consentFlag).toBe(true);
  });

  test('enforces explicit consent policy on learner outcome tracking (BR-190)', async ({
    request,
  }) => {
    const res = await request.post(`${API_BASE}/learning/impact/outcomes`, {
      headers: { authorization: `Bearer ${candidateToken}` },
      data: {
        courseId: courseId,
        hiredWithin12m: true,
        consentFlag: false,
      },
    });

    expect(res.status()).toBe(422);
    const err = await res.json();
    expect(err.error.code).toBe('POLICY_VIOLATION');
    expect(err.error.message).toContain('BR-190');
  });

  test('retrieves publishable course impact metrics when cohort >= 30 with correlational claim label (BR-189, BR-193, OD-51)', async ({
    request,
  }) => {
    const res = await request.get(
      `${API_BASE}/learning/impact/courses/${courseId}?minCohortSize=30`
    );
    expect(res.status()).toBe(200);
    const data = await res.json();

    expect(data.metrics).toBeDefined();
    expect(data.metrics.courseId).toBe(courseId);
    expect(data.metrics.sampleCount).toBeGreaterThanOrEqual(30);
    expect(data.metrics.isPublishable).toBe(true);
    expect(data.metrics.hireRatePct).toBeGreaterThan(0);
    expect(data.metrics.pathEffectivenessScore).toBeGreaterThan(0);
    // BR-193, OD-51: All outcome claims labelled as correlational
    expect(data.metrics.correlationalClaimLabel).toContain('Correlational finding');
  });

  test('suppresses course impact metrics when sample cohort is below threshold (BR-189)', async ({
    request,
  }) => {
    const res = await request.get(
      `${API_BASE}/learning/impact/courses/${courseId}?minCohortSize=200`
    );
    expect(res.status()).toBe(200);
    const data = await res.json();

    expect(data.isPublishable).toBe(false);
    expect(data.message).toContain('Insufficient measurable outcome data');
    expect(data.correlationalClaimLabel).toContain('Correlational finding');
  });

  test('recomputes course impact metrics with updated cohort parameters (BR-191)', async ({
    request,
  }) => {
    // BR-191: the course's instructor or a platform admin, not any learner.
    const refused = await request.post(`${API_BASE}/learning/impact/courses/${courseId}/compute`, {
      headers: { authorization: `Bearer ${candidateToken}` },
      data: { enrolledCount: 60 },
    });
    expect(refused.status()).toBe(403);
    const adminToken = createSessionToken(
      `user_admin_impact_${Date.now()}`,
      `admin.impact.${Date.now()}@talentsphere.internal`,
      ['platform_admin']
    );
    const res = await request.post(`${API_BASE}/learning/impact/courses/${courseId}/compute`, {
      headers: { authorization: `Bearer ${adminToken}` },
      data: {
        enrolledCount: 60,
      },
    });

    expect(res.status()).toBe(201);
    const data = await res.json();
    expect(data.metrics).toBeDefined();
    expect(data.metrics.cohortSize).toBe(60);
    expect(data.metrics.sampleCount).toBeGreaterThan(0);
    expect(data.metrics.pathEffectivenessScore).toBeGreaterThan(0);
  });

  test('retrieves platform-wide learning impact dashboard with top performing courses (F-153)', async ({
    request,
  }) => {
    const res = await request.get(`${API_BASE}/learning/impact/dashboard?limit=5`);
    expect(res.status()).toBe(200);
    const data = await res.json();

    expect(data.dashboard).toBeDefined();
    expect(data.dashboard.totalCoursesTracked).toBeGreaterThan(0);
    expect(data.dashboard.totalOutcomesSampled).toBeGreaterThanOrEqual(30);
    expect(data.dashboard.averageHireRatePct).toBeGreaterThan(0);
    expect(data.dashboard.topPerformingCourses).toBeDefined();
    expect(data.dashboard.correlationalDisclaimer).toContain('Correlational finding');
  });
});

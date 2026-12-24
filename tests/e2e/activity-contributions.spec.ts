import { test, expect } from '@playwright/test';

const API_BASE = 'http://127.0.0.1:4000/api/v1';

test.describe('E2E: Activity & Contribution Tracking (F-146, S-09, P-02)', () => {
  let candidateToken: string;
  let candidateUserId: string;
  let recruiterToken: string;
  let recruiterUserId: string;

  test.beforeAll(async ({ request }) => {
    // 1. Register Candidate
    const candRes = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email: `cand.act.e2e.${Date.now()}@example.com`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Alex Contributor',
        role: 'candidate',
      },
    });
    expect(candRes.status()).toBe(201);
    const candData = await candRes.json();
    candidateToken = candData.token;
    candidateUserId = candData.user.id;

    // 2. Register Recruiter
    const recRes = await request.post(`${API_BASE}/auth/register`, {
      data: {
        email: `rec.act.e2e.${Date.now()}@talentcloud.io`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Jordan Scout',
        role: 'recruiter',
      },
    });
    expect(recRes.status()).toBe(201);
    const recData = await recRes.json();
    recruiterToken = recData.token;
    recruiterUserId = recData.user.id;
  });

  test('candidate initializes with neutral passive engagement score of 0', async ({ request }) => {
    const res = await request.get(`${API_BASE}/activity/scores/me`, {
      headers: { authorization: `Bearer ${candidateToken}` },
    });

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.score.compositeScore).toBe(0);
    expect(body.score.engagementBand).toBe('passive');
    expect(body.score.totalEventsCount).toBe(0);
  });

  test('records diverse activity events across categories and advances engagement band', async ({
    request,
  }) => {
    const activities = [
      { category: 'learning', activityType: 'course_completed', times: 4 },
      { category: 'creation', activityType: 'portfolio_project_published', times: 4 },
      { category: 'collaboration', activityType: 'peer_review_submitted', times: 2 },
      { category: 'social', activityType: 'connection_accepted', times: 1 },
    ];
    let last;
    for (const { category, activityType, times } of activities) {
      for (let i = 0; i < times; i++) {
        const res = await request.post(`${API_BASE}/activity/events`, {
          headers: { authorization: `Bearer ${candidateToken}` },
          data: { category, activityType },
        });
        expect(res.status()).toBe(201);
        last = await res.json();
      }
    }
    expect(last.score.totalEventsCount).toBe(11);
    expect(last.score.compositeScore).toBeGreaterThanOrEqual(20);
    expect(['active', 'power_contributor', 'luminary']).toContain(last.score.engagementBand);
  });

  test('candidate queries chronological activity feed with category filtering', async ({
    request,
  }) => {
    // All
    const allRes = await request.get(`${API_BASE}/activity/events`, {
      headers: { authorization: `Bearer ${candidateToken}` },
    });
    expect(allRes.status()).toBe(200);
    const allBody = await allRes.json();
    expect(allBody.events).toHaveLength(11);

    // Category filter: creation
    const filterRes = await request.get(`${API_BASE}/activity/events?category=creation`, {
      headers: { authorization: `Bearer ${candidateToken}` },
    });
    expect(filterRes.status()).toBe(200);
    const filterBody = await filterRes.json();
    expect(filterBody.events).toHaveLength(4);
    expect(filterBody.events[0].category).toBe('creation');
  });

  test('recruiter inspects candidate aggregate engagement profile with zero event leakage (F-146, P-02)', async ({
    request,
  }) => {
    const res = await request.get(`${API_BASE}/activity/users/${candidateUserId}/score`, {
      headers: { authorization: `Bearer ${recruiterToken}` },
    });

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.userId).toBe(candidateUserId);
    expect(body.compositeScore).toBeGreaterThanOrEqual(20);
    expect(body.totalEventsCount).toBe(11);
    expect(body.learningScore).toBe(20); // 4 * 5
    expect(body.creationScore).toBe(40); // 4 * 10
    expect(body.collaborationScore).toBe(16); // 2 * 8
    expect(body.socialScore).toBe(3); // 1 * 3
    // Ensure zero private raw event rows leaked
    expect(body.events).toBeUndefined();
  });
});

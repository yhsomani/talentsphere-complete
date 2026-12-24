import { describe, it, expect, beforeAll } from 'vitest';
import { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createPublishedCourse, grantRoles } from '../helpers/content.js';

describe('Gamification & XP Ledger Integration (F-22, F-23, BR-25)', () => {
  let app: FastifyInstance;
  let userToken: string;
  let userId: string;

  // XP comes only from server events; finishing a published course (xpReward 50)
  // is the earnable one here.
  async function completeCourse(token: string): Promise<void> {
    const course = (await app.inject({ method: 'GET', url: '/api/v1/courses/xp-course' })).json()
      .course;
    const headers = { authorization: `Bearer ${token}` };
    const enroll = await app.inject({
      method: 'POST',
      url: `/api/v1/courses/${course.id}/enroll`,
      headers,
    });
    expect(enroll.statusCode).toBe(201);
    for (const lesson of [
      course.modules[0].lessons[0],
      course.modules[0].lessons[1],
      course.modules[1].lessons[0],
    ]) {
      const res = await app.inject({
        method: 'POST',
        url: `/api/v1/lessons/${lesson.id}/complete`,
        headers,
      });
      expect(res.statusCode).toBe(200);
    }
  }

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: 3000,
    });
    await app.ready();

    // Register a test candidate
    const regRes = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'gamification_player@example.com',
        password: 'Password123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Jordan Sparks',
        role: 'candidate',
      },
    });
    expect(regRes.statusCode).toBe(201);
    const regBody = regRes.json();
    userToken = regBody.token;
    userId = regBody.user.id;

    const instRes = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'gamification_instructor@example.com',
        password: 'Password123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Casey Teach',
        role: 'candidate',
      },
    });
    await grantRoles(app, instRes.json().user.id, ['candidate', 'instructor']);
    await createPublishedCourse(app, instRes.json().token, 'xp-course');
  });

  it('1. returns initial gamification summary with 0 XP, level 1, and 200 XP remaining cap', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/gamification/summary',
      headers: {
        authorization: `Bearer ${userToken}`,
      },
    });

    expect(res.statusCode).toBe(200);
    const body = res.json();

    expect(body.profile).toBeDefined();
    expect(body.profile.userId).toBe(userId);
    expect(body.profile.totalXp).toBe(0);
    expect(body.profile.currentLevel).toBe(1);
    expect(body.profile.currentStreak).toBe(0);

    expect(body.levelInfo).toBeDefined();
    expect(body.levelInfo.level).toBe(1);
    expect(body.levelInfo.nextLevelXp).toBe(100);
    expect(body.levelInfo.progressPercent).toBe(0);

    expect(body.todayXp).toBe(0);
    expect(body.dailyCap).toBe(200);
    expect(body.remainingDailyCap).toBe(200);
    expect(body.badgesCount).toBe(0);
    expect(body.recentTransactions).toEqual([]);
  });

  it('2. lists baseline platform badges catalog with none earned initially', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/gamification/badges',
      headers: {
        authorization: `Bearer ${userToken}`,
      },
    });

    expect(res.statusCode).toBe(200);
    const body = res.json();

    expect(Array.isArray(body.badges)).toBe(true);
    expect(body.badges.length).toBeGreaterThanOrEqual(6);

    const firstChallengeBadge = body.badges.find((b: any) => b.slug === 'first_challenge');
    expect(firstChallengeBadge).toBeDefined();
    expect(firstChallengeBadge.isEarned).toBe(false);

    const firstCourseBadge = body.badges.find((b: any) => b.slug === 'first_course');
    expect(firstCourseBadge).toBeDefined();
    expect(firstCourseBadge.isEarned).toBe(false);
  });

  it('3. has no self-claim route: a client cannot name its own XP (CF-31, BR-25)', async () => {
    const claimRes = await app.inject({
      method: 'POST',
      url: '/api/v1/gamification/claim-activity',
      headers: { authorization: `Bearer ${userToken}` },
      payload: { amount: 200, referenceType: 'challenge', referenceId: 'ch-self-award' },
    });
    expect(claimRes.statusCode).toBe(404);

    const summary = (
      await app.inject({
        method: 'GET',
        url: '/api/v1/gamification/summary',
        headers: { authorization: `Bearer ${userToken}` },
      })
    ).json();
    expect(summary.profile.totalXp).toBe(0);
  });

  it('4. completing a course credits the gamification profile, badge, ledger and worker jobs (CF-32)', async () => {
    await completeCourse(userToken);

    const summary = (
      await app.inject({
        method: 'GET',
        url: '/api/v1/gamification/summary',
        headers: { authorization: `Bearer ${userToken}` },
      })
    ).json();
    expect(summary.profile.totalXp).toBe(50);
    expect(summary.todayXp).toBe(50);
    expect(summary.remainingDailyCap).toBe(150);
    expect(summary.badgesCount).toBe(1);

    const badges = (
      await app.inject({
        method: 'GET',
        url: '/api/v1/gamification/badges',
        headers: { authorization: `Bearer ${userToken}` },
      })
    ).json().badges;
    expect(badges.filter((b: any) => b.isEarned).map((b: any) => b.slug)).toEqual(['first_course']);

    const txs = (
      await app.inject({
        method: 'GET',
        url: '/api/v1/gamification/transactions',
        headers: { authorization: `Bearer ${userToken}` },
      })
    ).json().transactions;
    expect(txs.map((t: any) => [t.referenceType, t.amount])).toEqual([['course', 50]]);

    const jobs = (await app.inject({ method: 'GET', url: '/api/v1/internal/worker-jobs' })).json()
      .jobs;
    expect(
      jobs.some((j: any) => j.type === 'gamification.xp.awarded' && j.payload.userId === userId)
    ).toBe(true);
    expect(
      jobs.some(
        (j: any) =>
          j.type === 'gamification.badge.unlocked' &&
          j.payload.userId === userId &&
          j.payload.badgeSlug === 'first_course'
      )
    ).toBe(true);
  });

  it('8. requires valid authentication token', async () => {
    const unauthSummary = await app.inject({
      method: 'GET',
      url: '/api/v1/gamification/summary',
    });
    expect(unauthSummary.statusCode).toBe(401);
  });

  it('9. computes weekly and all-time leaderboard rankings with current user rank (OD-06, F-23)', async () => {
    // Register a second player who has earned no XP
    const regRes2 = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'gamification_player2@example.com',
        password: 'Password123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Taylor Swiftly',
        role: 'candidate',
      },
    });
    expect(regRes2.statusCode).toBe(201);
    const token2 = regRes2.json().token;

    // Query all-time leaderboard
    const allTimeRes = await app.inject({
      method: 'GET',
      url: '/api/v1/gamification/leaderboard?period=all_time',
      headers: {
        authorization: `Bearer ${userToken}`,
      },
    });

    expect(allTimeRes.statusCode).toBe(200);
    const allTimeBody = allTimeRes.json();
    expect(allTimeBody.period).toBe('all_time');
    expect(allTimeBody.leaderboard.length).toBeGreaterThanOrEqual(2);

    // Player 1 (50 XP) should rank above Player 2 (0 XP)
    expect(allTimeBody.leaderboard[0].userId).toBe(userId);
    expect(allTimeBody.leaderboard[0].rank).toBe(1);
    expect(allTimeBody.leaderboard[0].xp).toBe(50);
    expect(allTimeBody.currentUserRank).toBe(1);

    // Query weekly leaderboard
    const weeklyRes = await app.inject({
      method: 'GET',
      url: '/api/v1/gamification/leaderboard?period=weekly',
      headers: {
        authorization: `Bearer ${token2}`,
      },
    });

    expect(weeklyRes.statusCode).toBe(200);
    const weeklyBody = weeklyRes.json();
    expect(weeklyBody.period).toBe('weekly');
    // Player 2 (no XP) ranks behind Player 1
    expect(weeklyBody.currentUserRank).toBeGreaterThan(1);
  });

  it('10. accepting a connection awards the connection badge without any XP (CF-31)', async () => {
    const reg = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'gamification_peer@example.com',
        password: 'Password123!',
        dateOfBirth: '1990-05-17',
        fullName: 'Riley Peer',
        role: 'candidate',
      },
    });
    const peerToken = reg.json().token;

    const request = await app.inject({
      method: 'POST',
      url: '/api/v1/connections/request',
      headers: { authorization: `Bearer ${peerToken}` },
      payload: { recipientId: userId },
    });
    expect(request.statusCode).toBe(201);
    const accept = await app.inject({
      method: 'POST',
      url: `/api/v1/connections/${request.json().connection.id}/respond`,
      headers: { authorization: `Bearer ${userToken}` },
      payload: { action: 'accept' },
    });
    expect(accept.statusCode).toBe(200);

    const earned = (
      await app.inject({
        method: 'GET',
        url: '/api/v1/gamification/badges',
        headers: { authorization: `Bearer ${peerToken}` },
      })
    )
      .json()
      .badges.filter((b: any) => b.isEarned)
      .map((b: any) => b.slug);
    expect(earned).toEqual(['first_connection']);
  });
});

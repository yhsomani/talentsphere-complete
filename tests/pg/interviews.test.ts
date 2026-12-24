/**
 * Technical interviews against real PostgreSQL (CF-43, migration 00026).
 * Proves a question, an assessment's life (join, consent, end, scorecard,
 * compensation, AI feedback, review) survives restarts, that scorecards keep
 * their append-only order, and that account erasure removes the candidate's
 * assessments (with scorecards and feedback) from the database.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import pg from 'pg';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { dropTestDatabase } from './test-db.js';

const baseUrl = process.env.TEST_DATABASE_URL;
if (!baseUrl) {
  throw new Error('TEST_DATABASE_URL is required for interview tests.');
}

const dbName = `ts_pginterviews_${crypto.randomBytes(4).toString('hex')}`;
const withDb = (url: string, name: string) => {
  const target = new URL(url);
  target.pathname = `/${name}`;
  return target.toString();
};
const databaseUrl = withDb(baseUrl, dbName);
const boot = () =>
  buildApp({
    NODE_ENV: 'test',
    STORAGE: 'pg',
    DATABASE_URL: databaseUrl,
    LOG_LEVEL: 'error',
    RATE_LIMIT_MAX_REQUESTS: '100000',
    AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
  } as never);

type Json = Record<string, any>;
async function call(
  app: FastifyInstance,
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
  url: string,
  token?: string,
  payload?: unknown
): Promise<{ status: number; data: Json }> {
  const res = await app.inject({
    method,
    url,
    headers: token ? { authorization: `Bearer ${token}` } : {},
    payload: payload as never,
  });
  return { status: res.statusCode, data: res.body ? JSON.parse(res.body) : {} };
}

describe('Technical interview persistence', () => {
  let app: FastifyInstance;
  let pool: pg.Pool;
  const password = 'long-enough-interview-password';
  const email = (who: string) => `${who}@interviews-pg.example`;
  const WHO = ['candidate', 'recruiter', 'interviewer'] as const;
  const tokens: Record<string, string> = {};
  const ids: Record<string, string> = {};
  let profileId = '';
  let orgId = '';
  let questionId = '';
  let assessmentId = '';

  const login = async () => {
    for (const who of WHO) {
      tokens[who] = (
        await call(app, 'POST', '/api/v1/auth/login', undefined, { email: email(who), password })
      ).data.token;
    }
  };
  const restart = async () => {
    await app.close();
    app = await boot();
    await login();
  };
  const count = async (table: string) =>
    (await pool.query(`SELECT count(*)::int AS n FROM public.${table}`)).rows[0].n as number;

  beforeAll(async () => {
    const root = new pg.Client({ connectionString: withDb(baseUrl, 'postgres') });
    await root.connect();
    try {
      await root.query(`CREATE DATABASE ${dbName}`);
    } finally {
      await root.end();
    }
    execFileSync('node', ['scripts/migrate.mjs'], {
      env: { ...process.env, DATABASE_URL: databaseUrl },
      stdio: 'pipe',
    });
    pool = new pg.Pool({ connectionString: databaseUrl });
    app = await boot();
    for (const who of WHO) {
      const res = await call(app, 'POST', '/api/v1/auth/register', undefined, {
        email: email(who),
        password,
        dateOfBirth: '1990-05-17',
        fullName: who,
        role: who === 'candidate' ? 'candidate' : 'recruiter',
      });
      expect(res.status).toBe(201);
      ids[who] = res.data.user.id;
      if (who === 'candidate') profileId = res.data.profile.id;
    }
    await login();

    const org = await call(app, 'POST', '/api/v1/organizations', tokens.recruiter, {
      name: 'Interview Pg Co',
      slug: `interview-pg-${crypto.randomBytes(3).toString('hex')}`,
    });
    expect(org.status).toBe(201);
    orgId = org.data.organization.id;
    const member = await call(
      app,
      'POST',
      `/api/v1/organizations/${orgId}/members`,
      tokens.recruiter,
      { userId: ids.interviewer, role: 'recruiter' }
    );
    expect(member.status).toBe(201);
  }, 120_000);

  afterAll(async () => {
    await app?.close();
    await pool?.end();
    await dropTestDatabase(withDb(baseUrl, 'postgres'), dbName);
  });

  it('keeps a question and an assessment across a restart', async () => {
    const q = await call(app, 'POST', '/api/v1/interviews/questions', tokens.recruiter, {
      orgId,
      title: 'Implement a rate limiter',
      statement: 'Build a token bucket.',
      category: 'code',
      difficulty: 'medium',
      durationMinutes: 30,
      expectedCompetencies: ['Algorithms'],
      testCases: [
        { input: 'take(1)', expectedOutput: 'true', isHidden: false },
        { input: 'take(1000)', expectedOutput: 'false', isHidden: true },
      ],
    });
    expect(q.status).toBe(201);
    questionId = q.data.question.id;

    const scheduled = await call(app, 'POST', '/api/v1/interviews/assessments', tokens.recruiter, {
      orgId,
      candidateProfileId: profileId,
      interviewerUserId: ids.interviewer,
      title: 'Round 1',
      scheduledAt: new Date(Date.now() + 3_600_000).toISOString(),
      durationMinutes: 45,
      questionIds: [questionId],
    });
    expect(scheduled.status).toBe(201);
    assessmentId = scheduled.data.assessment.id;

    await restart();

    const questions = await call(
      app,
      'GET',
      `/api/v1/interviews/questions?orgId=${orgId}`,
      tokens.recruiter
    );
    expect(questions.status).toBe(200);
    expect(questions.data.questions.map((x: Json) => x.id)).toEqual([questionId]);

    const seen = await call(
      app,
      'GET',
      `/api/v1/interviews/assessments/${assessmentId}`,
      tokens.candidate
    );
    expect(seen.status).toBe(200);
    expect(seen.data.assessment.status).toBe('scheduled');
    // No link was given, and none is made up (GAP-312).
    expect(seen.data.assessment.meetingUrl).toBeUndefined();
    // BR-173: hidden test cases stay stripped for the candidate after a restart.
    expect(seen.data.questions[0].testCases).toHaveLength(1);
  });

  it('keeps joins, consent, end, scorecards, AI feedback and review across restarts', async () => {
    const path = `/api/v1/interviews/assessments/${assessmentId}`;
    expect((await call(app, 'POST', `${path}/join`, tokens.candidate)).status).toBe(200);
    expect((await call(app, 'POST', `${path}/join`, tokens.interviewer)).status).toBe(200);
    for (const who of ['candidate', 'interviewer']) {
      const consent = await call(app, 'POST', `${path}/consent`, tokens[who], { consent: true });
      expect(consent.status).toBe(200);
    }
    const ended = await call(app, 'POST', `${path}/end`, tokens.interviewer, {
      resolution: 'completed',
    });
    expect(ended.status).toBe(200);

    await restart();
    const afterEnd = await call(app, 'GET', path, tokens.interviewer);
    expect(afterEnd.data.assessment.status).toBe('completed');
    expect(afterEnd.data.assessment.recordingConsentCandidate).toBe(true);
    expect(afterEnd.data.assessment.recordingConsentInterviewer).toBe(true);
    expect(afterEnd.data.assessment.candidateJoinedAt).toBeDefined();

    const card = {
      technicalCorrectness: 5,
      communication: 4,
      problemSolving: 5,
      codeQuality: 4,
      recommendation: 'strong_yes',
      strengths: 'Clean token bucket with correct refill handling.',
      areasForImprovement: 'Discuss clock skew handling earlier.',
    };
    const first = await call(app, 'POST', `${path}/scorecard`, tokens.interviewer, {
      ...card,
      privateNotes: 'Strong hire.',
    });
    expect(first.status).toBe(201);
    const second = await call(app, 'POST', `${path}/scorecard/compensate`, tokens.interviewer, {
      ...card,
      communication: 5,
      codeQuality: 5,
      compensationReason: 'Reviewed the recorded design walkthrough.',
    });
    expect(second.status).toBe(201);
    expect((await call(app, 'POST', `${path}/ai-feedback`, tokens.interviewer)).status).toBe(200);
    const reviewed = await call(app, 'POST', `${path}/review`, tokens.interviewer);
    expect(reviewed.status).toBe(200);

    await restart();

    const cards = await call(app, 'GET', `${path}/scorecards`, tokens.interviewer);
    expect(cards.data.scorecards.map((c: Json) => c.revisionNumber)).toEqual([1, 2]);
    expect(cards.data.scorecards[0].overallScore).toBe(first.data.scorecard.overallScore);
    expect(cards.data.scorecards[0].privateNotes).toBe('Strong hire.');
    expect(cards.data.scorecards[1].parentScorecardId).toBe(first.data.scorecard.id);
    // BR-176: the candidate still never sees private notes.
    const candidateCards = await call(app, 'GET', `${path}/scorecards`, tokens.candidate);
    expect(candidateCards.data.scorecards[0].privateNotes).toBeUndefined();

    const final = await call(app, 'GET', path, tokens.interviewer);
    expect(final.data.assessment.status).toBe(reviewed.data.assessment.status);
    expect(await count('interview_scorecards')).toBe(2);
    expect(await count('interview_ai_feedbacks')).toBe(1);
  });

  it('serializes overlapping consent changes and compensations on one assessment', async () => {
    const scheduled = await call(app, 'POST', '/api/v1/interviews/assessments', tokens.recruiter, {
      orgId,
      candidateProfileId: profileId,
      interviewerUserId: ids.interviewer,
      title: 'Round 2',
      scheduledAt: new Date(Date.now() + 7_200_000).toISOString(),
      durationMinutes: 30,
      questionIds: [questionId],
    });
    expect(scheduled.status).toBe(201);
    const path = `/api/v1/interviews/assessments/${scheduled.data.assessment.id}`;
    await call(app, 'POST', `${path}/join`, tokens.candidate);
    await call(app, 'POST', `${path}/join`, tokens.interviewer);
    await call(app, 'POST', `${path}/consent`, tokens.candidate, { consent: true });
    await call(app, 'POST', `${path}/consent`, tokens.interviewer, { consent: true });

    // The interviewer withdraws while the candidate re-confirms: the
    // withdrawal must survive whichever request lands last.
    const [grant, withdraw] = await Promise.all([
      call(app, 'POST', `${path}/consent`, tokens.candidate, { consent: true }),
      call(app, 'POST', `${path}/consent`, tokens.interviewer, { consent: false }),
    ]);
    expect([grant.status, withdraw.status]).toEqual([200, 200]);
    await restart();
    const afterConsent = await call(app, 'GET', path, tokens.interviewer);
    expect(afterConsent.data.assessment.recordingConsentInterviewer).toBe(false);

    await call(app, 'POST', `${path}/end`, tokens.interviewer, { resolution: 'completed' });
    const card = {
      technicalCorrectness: 4,
      communication: 4,
      problemSolving: 4,
      codeQuality: 4,
      recommendation: 'yes',
      strengths: 'Solid fundamentals and clear explanations.',
      areasForImprovement: 'Test more edge cases.',
    };
    expect((await call(app, 'POST', `${path}/scorecard`, tokens.interviewer, card)).status).toBe(
      201
    );
    const [a, b] = await Promise.all(
      [1, 2].map((n) =>
        call(app, 'POST', `${path}/scorecard/compensate`, tokens.interviewer, {
          ...card,
          communication: 4 + (n % 2),
          compensationReason: `Second look number ${n} at the recording.`,
        })
      )
    );
    expect([a.status, b.status]).toEqual([201, 201]);

    await restart();
    const cards = (await call(app, 'GET', `${path}/scorecards`, tokens.interviewer)).data
      .scorecards as Json[];
    // One linear history, no sibling revisions with the same parent.
    expect(cards.map((c) => c.revisionNumber)).toEqual([1, 2, 3]);
    expect(cards[1].parentScorecardId).toBe(cards[0].id);
    expect(cards[2].parentScorecardId).toBe(cards[1].id);

    // Revisions written in the same instant still load in revision order, so
    // the next compensation extends the true latest card after a restart.
    await pool.query(
      "UPDATE public.interview_scorecards SET created_at = '2026-01-01T00:00:00Z' WHERE assessment_id = $1",
      [scheduled.data.assessment.id]
    );
    await restart();
    const tied = (await call(app, 'GET', `${path}/scorecards`, tokens.interviewer)).data
      .scorecards as Json[];
    expect(tied.map((c) => c.revisionNumber)).toEqual([1, 2, 3]);
    const next = await call(app, 'POST', `${path}/scorecard/compensate`, tokens.interviewer, {
      ...card,
      compensationReason: 'Final adjustment after the tie.',
    });
    expect(next.status).toBe(201);
    expect(next.data.scorecard.revisionNumber).toBe(4);
  });

  it('removes the candidate’s assessments, scorecards and feedback on account erasure', async () => {
    expect(await count('interview_assessments')).toBe(2);
    const erased = await call(app, 'POST', '/api/v1/settings/erasure/execute', tokens.candidate, {
      currentPassword: password,
    });
    expect(erased.status).toBe(200);

    expect(await count('interview_assessments')).toBe(0);
    expect(await count('interview_scorecards')).toBe(0);
    expect(await count('interview_ai_feedbacks')).toBe(0);
    // The hiring org's question bank is not the candidate's data.
    expect(await count('interview_questions')).toBe(1);

    await app.close();
    app = await boot();
    const recruiter = (
      await call(app, 'POST', '/api/v1/auth/login', undefined, {
        email: email('recruiter'),
        password,
      })
    ).data.token;
    const gone = await call(
      app,
      'GET',
      `/api/v1/interviews/assessments/${assessmentId}`,
      recruiter
    );
    expect(gone.status).toBe(404);
  });
});

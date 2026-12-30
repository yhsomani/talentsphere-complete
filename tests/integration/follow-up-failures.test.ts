import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryApplicationDraftStore } from '../../apps/api/src/storage/application-draft-store.js';
import { MemoryCoreStore } from '../../apps/api/src/storage/core-store.js';
import { MemoryJobAlertStore } from '../../apps/api/src/storage/job-alert-store.js';

/**
 * Once an application, a publication or a scorecard is saved, a failing
 * follow-up (closing the draft, storing job alerts, moving the application) must not answer that it failed: the person
 * tries again and is refused, because the first try did work.
 */
describe('A follow-up that fails after the change is saved', () => {
  let app: FastifyInstance;
  const lines: string[] = [];
  const tokens: Record<string, string> = {};
  let orgId: string;

  const call = async (
    method: 'GET' | 'POST' | 'PATCH' | 'PUT',
    url: string,
    who: string,
    payload?: object
  ) => {
    const res = await app.inject({
      method,
      url: `/api/v1${url}`,
      headers: tokens[who] ? { authorization: `Bearer ${tokens[who]}` } : {},
      ...(payload ? { payload } : {}),
    });
    return { status: res.statusCode, body: res.body ? JSON.parse(res.body) : undefined };
  };
  const register = async (who: string, role: string) => {
    const res = await call('POST', '/auth/register', who, {
      email: `${who}@follow-up.example`,
      password: 'Password123!Secure',
      dateOfBirth: '1990-05-17',
      fullName: who,
      role,
    });
    expect(res.status).toBe(201);
    tokens[who] = res.body.token;
  };
  const draftJob = async () => {
    const res = await call('POST', '/jobs', 'owner', {
      orgId,
      title: 'Follow-up engineer',
      description: 'A role used to check what happens when a follow-up fails.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
    });
    expect(res.status).toBe(201);
    return res.body.job.id as string;
  };
  const publish = (jobId: string) =>
    call('PATCH', `/jobs/${jobId}/status`, 'owner', { status: 'published' });
  const alertsFor = async (jobId: string) =>
    (await call('GET', '/jobs/alerts', 'pat')).body.alerts.filter(
      (alert: { jobId: string }) => alert.jobId === jobId
    );

  beforeAll(async () => {
    app = await buildApp(
      { NODE_ENV: 'test', PORT: '0', LOG_LEVEL: 'error' },
      { logStream: { write: (line) => void lines.push(line) } }
    );
    await register('owner', 'recruiter');
    await register('pat', 'candidate');
    const org = await call('POST', '/organizations', 'owner', {
      name: 'Follow Up',
      slug: 'follow-up',
    });
    orgId = org.body.organization.id;
    const search = await call('POST', '/jobs/saved-searches', 'pat', {
      title: 'Follow-up roles',
    });
    expect(search.status).toBe(201);
  });
  afterEach(() => {
    vi.restoreAllMocks();
    lines.length = 0;
  });
  afterAll(() => app.close());

  it('says the application was sent when its draft cannot be closed, and logs why', async () => {
    const jobId = await draftJob();
    await publish(jobId);
    vi.spyOn(MemoryApplicationDraftStore.prototype, 'get').mockRejectedValue(new Error('down'));

    const applied = await call('POST', `/jobs/${jobId}/apply`, 'pat', { coverLetter: 'Hello' });

    expect(applied.status).toBe(201);
    expect((await call('GET', '/applications/my', 'pat')).body.applications).toHaveLength(1);
    expect(lines.join('')).toContain('close application draft');
  });

  it('says the job was published when its alerts cannot be stored, and logs why', async () => {
    const jobId = await draftJob();
    vi.spyOn(MemoryJobAlertStore.prototype, 'createMany').mockRejectedValue(new Error('down'));

    const published = await publish(jobId);

    expect(published.status).toBe(200);
    expect(published.body.job.status).toBe('published');
    expect(lines.join('')).toContain('store job alerts');
  });

  it('tries the job alerts a second time, so one short failure loses nothing', async () => {
    const jobId = await draftJob();
    vi.spyOn(MemoryJobAlertStore.prototype, 'createMany').mockRejectedValueOnce(new Error('blip'));

    expect((await publish(jobId)).status).toBe(200);

    expect(await alertsFor(jobId)).toHaveLength(1);
    expect(lines).toEqual([]);
  });

  it('says the scorecard was saved when its application cannot be moved, and logs why', async () => {
    const jobId = await draftJob();
    await publish(jobId);
    const applied = await call('POST', `/jobs/${jobId}/apply`, 'pat', {});
    const { id: applicationId, candidateId } = applied.body.application;
    for (const targetState of ['in_review', 'shortlisted']) {
      const moved = await call('POST', `/applications/${applicationId}/transition`, 'owner', {
        applicationId,
        targetState,
      });
      expect(moved.status).toBe(200);
    }
    const scheduled = await call('POST', '/interviews/assessments', 'owner', {
      orgId,
      applicationId,
      candidateProfileId: candidateId,
      interviewerUserId: (await call('GET', '/auth/session', 'owner')).body.user.id,
      title: 'Technical round',
      scheduledAt: new Date(Date.now() + 3_600_000).toISOString(),
      durationMinutes: 45,
      questionIds: [],
    });
    expect(scheduled.status).toBe(201);
    const interview = `/interviews/assessments/${scheduled.body.assessment.id}`;
    await call('POST', `${interview}/join`, 'pat');
    await call('POST', `${interview}/join`, 'owner');
    expect((await call('POST', `${interview}/end`, 'owner', {})).status).toBe(200);
    vi.spyOn(MemoryCoreStore.prototype, 'commit').mockRejectedValue(new Error('down'));

    const scored = await call('POST', `${interview}/scorecard`, 'owner', {
      technicalCorrectness: 4,
      communication: 4,
      problemSolving: 4,
      codeQuality: 4,
      recommendation: 'yes',
      strengths: 'Clear reasoning.',
      areasForImprovement: 'None noted.',
    });

    expect(scored.status).toBe(201);
    expect((await call('GET', `${interview}/scorecards`, 'owner')).body.scorecards).toHaveLength(1);
    expect(lines.join('')).toContain('move application after scorecard');
  });
});

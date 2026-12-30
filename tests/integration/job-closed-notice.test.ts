/**
 * What applicants hear when a job closes (GAP-306), and that nobody can miss an
 * offer (GAP-317). Before 2026-12-24 a closed job told its applicants nothing,
 * and an offer was not announced to somebody who had application notices off.
 */
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

type Json = Record<string, any>;
type Method = 'GET' | 'POST' | 'PATCH';

describe('Notices about a job that closes, and about an offer', () => {
  let app: FastifyInstance;
  let owner: string;
  let orgId: string;
  let jobId: string;
  let n = 0;

  const call = async (method: Method, url: string, token?: string, payload?: Json) => {
    const res = await app.inject({
      method,
      url: `/api/v1${url}`,
      remoteAddress: `10.2.0.${n}`,
      headers: token ? { authorization: `Bearer ${token}` } : {},
      ...(payload ? { payload } : {}),
    });
    expect(res.statusCode, `${method} ${url}: ${res.body}`).toBeLessThan(300);
    return res.json() as Json;
  };
  const register = async (role: string) => {
    n += 1;
    const { token } = await call('POST', '/auth/register', undefined, {
      email: `person${n}@closing.example`,
      password: 'Password123!Secure',
      dateOfBirth: '1990-05-17',
      fullName: `Person ${n}`,
      role,
    });
    return token as string;
  };
  const apply = async () => {
    const token = await register('candidate');
    const { application } = await call('POST', `/jobs/${jobId}/apply`, token, {});
    return { token, id: application.id as string };
  };
  const move = (id: string, token: string, targetState: string) =>
    call('POST', `/applications/${id}/transition`, token, { applicationId: id, targetState });
  const setStatus = (status: string) => call('PATCH', `/jobs/${jobId}/status`, owner, { status });
  const titles = async (token: string) =>
    ((await call('GET', '/notifications', token)).notifications as Json[]).map((x) => x.title);

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'fatal',
      RATE_LIMIT_MAX_REQUESTS: '100000',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
    } as never);
    owner = await register('recruiter');
    orgId = (await call('POST', '/organizations', owner, { name: 'Acme', slug: 'acme-closing' }))
      .organization.id;
  });
  afterAll(() => app.close());
  beforeEach(async () => {
    jobId = (
      await call('POST', '/jobs', owner, {
        orgId,
        title: 'Platform Engineer',
        description: 'Own the deployment platform.',
        location: 'Remote',
        salaryMinMinor: 5_000_000,
        salaryMaxMinor: 7_000_000,
      })
    ).job.id;
    await setStatus('published');
  });

  const CLOSED = 'Platform Engineer: closed';

  it('tells each person who still waits, once, and leaves their application open', async () => {
    const waiting = await apply();
    const offered = await apply();
    for (const to of ['in_review', 'shortlisted', 'interviewing', 'offered']) {
      await move(offered.id, owner, to);
    }
    const rejected = await apply();
    await move(rejected.id, owner, 'rejected');
    const withdrawn = await apply();
    await move(withdrawn.id, withdrawn.token, 'withdrawn');

    await setStatus('paused');
    expect(await titles(waiting.token), 'a pause is not the end').toEqual([]);
    await setStatus('closed');

    const { notifications } = await call('GET', '/notifications', waiting.token);
    expect(notifications).toHaveLength(1);
    expect(notifications[0]).toMatchObject({
      type: 'application_status',
      title: CLOSED,
      referenceType: 'job_application',
      referenceId: waiting.id,
    });
    expect(notifications[0].body).toContain('Acme');
    expect(await titles(offered.token)).toContain(CLOSED);
    expect(await titles(rejected.token)).not.toContain(CLOSED);
    expect(await titles(withdrawn.token)).not.toContain(CLOSED);

    await setStatus('archived');
    expect(await titles(waiting.token)).toEqual([CLOSED]);
    const { application } = await call('GET', `/applications/${waiting.id}`, waiting.token);
    expect(application.status).toBe('submitted');
    await move(waiting.id, owner, 'in_review');
  });

  it('announces an offer to somebody who turned application notices off', async () => {
    const person = await apply();
    await call('PATCH', '/notifications/preferences', person.token, { allowApplications: false });
    for (const to of ['in_review', 'shortlisted', 'interviewing']) await move(person.id, owner, to);
    expect(await titles(person.token)).toEqual([]);
    await move(person.id, owner, 'offered');
    expect(await titles(person.token)).toHaveLength(1);
  });
});

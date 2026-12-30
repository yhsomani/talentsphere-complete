import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';
import { grantPlatformAdmin } from '../helpers/admins.js';

/**
 * What a candidate, a reporter and our own staff may see and do around a job
 * (GAP-326, GAP-327, GAP-331, GAP-333 to GAP-337, GAP-339).
 */
type Json = Record<string, any>;
const PASSWORD = 'Password123!Secure';

describe('jobs and applications: who may know and do what', () => {
  let app: FastifyInstance;
  let n = 0;
  const staff = createSessionToken(
    '00000000-0000-4000-a000-0000000000d2',
    'staff@staff.invalid',
    ['platform_admin'],
    3600
  );
  const secondStaff = createSessionToken(
    '00000000-0000-4000-a000-0000000000d3',
    'staff2@staff.invalid',
    ['platform_admin'],
    3600
  );
  const call = async (method: string, url: string, token?: string, payload?: object) => {
    const res = await app.inject({
      method: method as never,
      url: `/api/v1${url}`,
      headers: token ? { authorization: `Bearer ${token}` } : {},
      ...(payload ? { payload } : {}),
    });
    return { status: res.statusCode, body: (res.body ? JSON.parse(res.body) : {}) as Json };
  };
  const register = async (role = 'candidate') => {
    const res = await call('POST', '/auth/register', undefined, {
      email: `person${++n}@job-access.example`,
      password: PASSWORD,
      dateOfBirth: '1990-05-17',
      fullName: `Person ${n}`,
      role,
    });
    expect(res.status).toBe(201);
    return { token: res.body.token as string, id: res.body.user.id as string };
  };
  const company = async () => {
    const owner = await register('recruiter');
    const res = await call('POST', '/organizations', owner.token, { name: 'Co', slug: `co-${n}` });
    expect(res.status).toBe(201);
    return { owner, orgId: res.body.organization.id as string };
  };
  const details = (orgId: string) => ({
    orgId,
    title: 'Backend engineer',
    description: 'A role used to check who may see it.',
    location: 'Remote',
    salaryMinMinor: 5_000_000,
    salaryMaxMinor: 7_000_000,
  });
  const status = (jobId: string, token: string, to: string) =>
    call('PATCH', `/jobs/${jobId}/status`, token, { status: to });
  const job = async (orgId: string, token: string, publish = true) => {
    const res = await call('POST', '/jobs', token, details(orgId));
    expect(res.status).toBe(201);
    if (publish) expect((await status(res.body.job.id, token, 'published')).status).toBe(200);
    return res.body.job.id as string;
  };
  const apply = async (jobId: string, token: string) => {
    const res = await call('POST', `/jobs/${jobId}/apply`, token, {});
    expect(res.status).toBe(201);
    return res.body.application.id as string;
  };
  const move = (id: string, token: string, targetState: string, reason?: string) =>
    call('POST', `/applications/${id}/transition`, token, {
      applicationId: id,
      targetState,
      reason,
    });

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'fatal',
      RATE_LIMIT_MAX_REQUESTS: '100000',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
    } as never);
  });
  afterAll(async () => {
    await app.close();
  });

  it('answers about an unpublished job as if it did not exist (GAP-331)', async () => {
    const { owner, orgId } = await company();
    const hidden = await job(orgId, owner.token, false);
    const stranger = await register();
    for (const [method, path] of [
      ['POST', 'apply'],
      ['PUT', 'draft'],
    ]) {
      expect((await call(method, `/jobs/${hidden}/${path}`, stranger.token, {})).status).toBe(404);
    }

    // A job that was announced and is paused now still says so (AC-F25-4).
    const known = await job(orgId, owner.token);
    expect((await status(known, owner.token, 'paused')).status).toBe(200);
    expect((await call('POST', `/jobs/${known}/apply`, stranger.token, {})).status).toBe(422);
    // An archived one may never have been: only who wrote to it before knows it.
    const writer = await register();
    const save = (token: string) =>
      call('PUT', `/jobs/${known}/draft`, token, { coverLetter: 'Hi' });
    expect((await save(writer.token)).status).toBe(200);
    expect((await status(known, owner.token, 'archived')).status).toBe(200);
    expect((await save(writer.token)).status).toBe(200);
    expect((await save(stranger.token)).status).toBe(404);
  });

  it('shows a job that is not published to its team only (AC-F04-6)', async () => {
    const { owner, orgId } = await company();
    const stranger = await register();
    for (const state of ['paused', 'closed', 'archived']) {
      const id = await job(orgId, owner.token);
      const read = (token?: string) => call('GET', `/jobs/${id}`, token);
      expect((await read()).status, state).toBe(200);
      expect((await status(id, owner.token, state)).status, state).toBe(200);
      expect((await read()).status, state).toBe(404);
      expect((await read(stranger.token)).status, state).toBe(404);
      expect((await read(owner.token)).status, state).toBe(200);
    }
  });

  it('lets only the candidate withdraw an application (GAP-334)', async () => {
    const { owner, orgId } = await company();
    const candidate = await register();
    const id = await apply(await job(orgId, owner.token), candidate.token);
    expect((await move(id, staff, 'withdrawn')).status).toBe(403);
    expect((await move(id, candidate.token, 'withdrawn')).status).toBe(200);
  });

  it('hides the private note from a candidate who joined the team (GAP-335)', async () => {
    const { owner, orgId } = await company();
    const candidate = await register();
    const jobId = await job(orgId, owner.token);
    const id = await apply(jobId, candidate.token);
    expect((await move(id, owner.token, 'rejected', 'PRIVATE-NOTE')).status).toBe(200);
    const joined = await call('POST', `/organizations/${orgId}/members`, owner.token, {
      userId: candidate.id,
      role: 'recruiter',
    });
    expect(joined.status).toBe(201);
    for (const path of [`/applications/${id}`, `/jobs/${jobId}/applications`]) {
      const own = await call('GET', path, candidate.token);
      expect(own.status).toBe(200);
      expect(JSON.stringify(own.body)).not.toContain('PRIVATE-NOTE');
      expect(JSON.stringify((await call('GET', path, owner.token)).body)).toContain('PRIVATE-NOTE');
    }
  });

  it('refuses one end of a salary range instead of dropping it (GAP-336)', async () => {
    const { owner, orgId } = await company();
    for (const half of [{ salaryMinMinor: 100_00 }, { salaryMaxMinor: 100_00 }]) {
      const { salaryMinMinor, salaryMaxMinor, ...unpaid } = details(orgId);
      const res = await call('POST', '/jobs', owner.token, { ...unpaid, ...half });
      expect(res.status).toBe(400);
      expect(JSON.stringify(res.body)).toContain('both ends of the salary range');
    }
  });

  it('creates one job for one submission, however often it is sent (GAP-337)', async () => {
    const { owner, orgId } = await company();
    const send = (clientRequestId: string, token = owner.token) =>
      call('POST', '/jobs', token, { ...details(orgId), clientRequestId });
    const both = await Promise.all([send('one'), send('one')]);
    expect(both.map((r) => r.status).sort()).toEqual([200, 201]);
    expect(both[0].body.job.id).toBe(both[1].body.job.id);
    expect((await send('two')).body.job.id).not.toBe(both[0].body.job.id);
    // The same id from a colleague is another submission.
    const colleague = await register('recruiter');
    await call('POST', `/organizations/${orgId}/members`, owner.token, {
      userId: colleague.id,
      role: 'recruiter',
    });
    const theirs = await send('one', colleague.token);
    expect(theirs.status).toBe(201);
    expect(theirs.body.job.id).not.toBe(both[0].body.job.id);
  });

  it('closes the jobs when only our own staff are left in the company (GAP-333)', async () => {
    const helper = await register('recruiter');
    const { owner, orgId } = await company();
    const added = await call('POST', `/organizations/${orgId}/members`, owner.token, {
      userId: helper.id,
      role: 'admin',
    });
    expect(added.status).toBe(201);
    await grantPlatformAdmin(
      async (token) =>
        (
          await call('PATCH', `/admin/users/${helper.id}/roles`, token, {
            roles: ['platform_admin'],
          })
        ).status
    );
    const jobId = await job(orgId, owner.token);
    const erased = await call('POST', '/settings/erasure/execute', owner.token, {
      currentPassword: PASSWORD,
    });
    expect(erased.status).toBe(200);
    expect((await call('GET', `/jobs/${jobId}`, staff)).body.job.status).toBe('closed');
  });

  it('pauses the jobs when nobody runs the company any more (GAP-376)', async () => {
    const addMember = async (orgId: string, by: string, userId: string, role: string) => {
      const res = await call('POST', `/organizations/${orgId}/members`, by, { userId, role });
      expect(res.status).toBe(201);
    };
    const stateOf = async (jobId: string) =>
      (await call('GET', `/jobs/${jobId}`, staff)).body.job.status as string;
    const suspend = (userId: string, to = 'suspended') =>
      call('PATCH', `/admin/users/${userId}/status`, staff, { status: to, reason: 'A test case' });
    const member = (orgId: string, userId: string) => `/organizations/${orgId}/members/${userId}`;

    // The owner is suspended in each case, which leaves one admin; that admin then goes.
    const ways: [string, (orgId: string, admin: { id: string; token: string }) => Promise<Json>][] =
      [
        ['leaves', (orgId, admin) => call('DELETE', member(orgId, admin.id), admin.token)],
        ['is removed', (orgId, admin) => call('DELETE', member(orgId, admin.id), staff)],
        [
          'is demoted',
          (orgId, admin) => call('PATCH', member(orgId, admin.id), staff, { role: 'recruiter' }),
        ],
        ['is suspended', (_orgId, admin) => suspend(admin.id)],
        [
          'is banned after a report',
          async (_orgId, admin) => {
            const reporter = await register();
            const filed = await call('POST', '/moderation/reports', reporter.token, {
              targetType: 'user',
              targetId: admin.id,
              reason: 'harassment',
            });
            const url = `/moderation/reports/${filed.body.report.id}/resolve`;
            const ban = { action: 'user_banned', resolutionNotes: 'Decided in a test.' };
            expect((await call('POST', url, staff, ban)).status).toBe(202);
            return call('POST', url, secondStaff, ban);
          },
        ],
        [
          'joins our own staff',
          async (_orgId, admin) => {
            await grantPlatformAdmin(async (token) => {
              const url = `/admin/users/${admin.id}/roles`;
              return (await call('PATCH', url, token, { roles: ['platform_admin'] })).status;
            });
            return { status: 200 };
          },
        ],
        [
          'is suspended after a report',
          async (_orgId, admin) => {
            const reporter = await register();
            const filed = await call('POST', '/moderation/reports', reporter.token, {
              targetType: 'user',
              targetId: admin.id,
              reason: 'harassment',
            });
            return call('POST', `/moderation/reports/${filed.body.report.id}/resolve`, staff, {
              action: 'user_suspended',
              resolutionNotes: 'Decided in a test.',
            });
          },
        ],
      ];
    for (const [way, go] of ways) {
      const { owner, orgId } = await company();
      const admin = await register('recruiter');
      const recruiter = await register('recruiter');
      await addMember(orgId, owner.token, admin.id, 'admin');
      await addMember(orgId, owner.token, recruiter.id, 'recruiter');
      const open = await job(orgId, owner.token);
      const draft = await job(orgId, owner.token, false);

      expect((await suspend(owner.id)).status).toBe(200);
      expect(await stateOf(open), way).toBe('published');
      const gone = await go(orgId, admin);
      expect(gone.status, `${way}: ${JSON.stringify(gone.body)}`).toBe(200);
      expect(await stateOf(open), way).toBe('paused');
      expect(await stateOf(draft), way).toBe('draft');
      const late = await register();
      expect((await call('POST', `/jobs/${open}/apply`, late.token, {})).status, way).toBe(422);

      // Somebody who runs the company again can open it again.
      expect((await suspend(owner.id, 'active')).status).toBe(200);
      expect((await status(open, owner.token, 'published')).status, way).toBe(200);
      // A recruiter who leaves takes nothing with them.
      expect((await call('DELETE', member(orgId, recruiter.id), owner.token)).status).toBe(200);
      expect(await stateOf(open), way).toBe('published');
    }
  });

  it('takes a cover letter of 5,000 characters, as the draft does (GAP-382)', async () => {
    const { owner, orgId } = await company();
    const jobId = await job(orgId, owner.token);
    const person = await register();
    const letter = (length: number) => ({ coverLetter: 'x'.repeat(length) });
    expect((await call('PUT', `/jobs/${jobId}/draft`, person.token, letter(5000))).status).toBe(
      200
    );
    expect((await call('POST', `/jobs/${jobId}/apply`, person.token, letter(5001))).status).toBe(
      400
    );
    expect((await call('POST', `/jobs/${jobId}/apply`, person.token, letter(5000))).status).toBe(
      201
    );
  });

  it('does not tell a reporter which moderator decided, or the note on the decision (GAP-327)', async () => {
    const reporter = await register();
    const target = await register();
    const filed = await call('POST', '/moderation/reports', reporter.token, {
      targetType: 'user',
      targetId: target.id,
      reason: 'harassment',
    });
    const id = filed.body.report.id as string;
    const decided = await call('POST', `/moderation/reports/${id}/resolve`, staff, {
      action: 'warning',
      resolutionNotes: 'Decided in a test.',
    });
    expect(decided.status, JSON.stringify(decided.body)).toBe(200);
    for (const path of ['/moderation/reports/my', `/moderation/reports/${id}`]) {
      const res = await call('GET', path, reporter.token);
      expect(res.status).toBe(200);
      expect(JSON.stringify(res.body)).toContain(id);
      expect(JSON.stringify(res.body)).toContain('"actionTaken":"warning"');
      expect(JSON.stringify(res.body)).not.toMatch(/resolvedBy|resolutionNotes|Decided in a test/);
    }
    expect((await call('GET', `/moderation/reports/${id}`, staff)).body.report).toMatchObject({
      resolvedBy: '00000000-0000-4000-a000-0000000000d2',
      resolutionNotes: 'Decided in a test.',
    });
    // The person it is about still reads the reason: they need it to appeal.
    expect((await call('GET', '/moderation/reports/my', target.token)).body.aboutMe).toMatchObject([
      { id, resolutionNotes: 'Decided in a test.' },
    ]);
  });

  it('refuses a saved search for a skill id that cannot exist (GAP-339)', async () => {
    const person = await register();
    const save = (requiredSkillIds: string[]) =>
      call('POST', '/jobs/saved-searches', person.token, {
        title: 'Mine',
        criteria: { requiredSkillIds },
      });
    expect((await save(['not-an-id'])).status).toBe(400);
    expect((await save(['11111111-1111-4111-8111-111111111111'])).status).toBe(201);
  });
});

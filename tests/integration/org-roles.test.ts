import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';

// The member's organization role decides what they may do (TS-04, ADR-032;
// conflicts CF-14, CF-45). Before this, any membership allowed everything.
describe('Organization roles (TS-04)', () => {
  let app: FastifyInstance;
  const tokens: Record<string, string> = {};
  const userIds: Record<string, string> = {};
  let orgId: string;
  let jobId: string;
  let applicationId: string;

  const call = async (
    method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
    url: string,
    who: string,
    payload?: unknown
  ) => {
    const res = await app.inject({
      method,
      url,
      headers: { authorization: `Bearer ${tokens[who]}` },
      payload: payload as never,
    });
    return { status: res.statusCode, body: res.body ? JSON.parse(res.body) : {} };
  };
  const register = async (who: string, role: 'candidate' | 'recruiter') => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `${who}@roles.example`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: who,
        role,
      },
    });
    expect(res.statusCode).toBe(201);
    const body = JSON.parse(res.body);
    tokens[who] = body.token;
    userIds[who] = body.user.id;
  };
  const newJob = (who: string) =>
    call('POST', '/api/v1/jobs', who, {
      orgId,
      title: `Role test job by ${who}`,
      description: 'A job used to test organization roles.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
      workMode: 'remote',
      jobType: 'full_time',
    });

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0' });
    await app.ready();
    await register('owner', 'recruiter');
    for (const who of ['admin', 'recruiter', 'hiring_manager', 'member'])
      await register(who, 'recruiter');
    await register('candidate', 'candidate');

    const org = await call('POST', '/api/v1/organizations', 'owner', {
      name: 'Role Test Labs',
      slug: 'role-test-labs',
    });
    expect(org.status).toBe(201);
    orgId = org.body.organization.id;
    for (const role of ['admin', 'recruiter', 'hiring_manager', 'member']) {
      const added = await call('POST', `/api/v1/organizations/${orgId}/members`, 'owner', {
        userId: userIds[role],
        role,
      });
      expect(added.status).toBe(201);
    }

    const job = await newJob('owner');
    expect(job.status).toBe(201);
    jobId = job.body.job.id;
    expect(
      (await call('PATCH', `/api/v1/jobs/${jobId}/status`, 'owner', { status: 'published' })).status
    ).toBe(200);
    const applied = await call('POST', `/api/v1/jobs/${jobId}/apply`, 'candidate', {
      coverLetter: 'Please consider me.',
    });
    expect(applied.status).toBe(201);
    applicationId = applied.body.application.id;
  });

  afterAll(async () => {
    await app.close();
  });

  it('lets every member see the organization’s jobs', async () => {
    for (const who of ['admin', 'recruiter', 'hiring_manager', 'member']) {
      expect((await call('GET', `/api/v1/organizations/${orgId}/jobs`, who)).status).toBe(200);
    }
  });

  it('tells each member what their role allows', async () => {
    const permissions = async (who: string) =>
      (await call('GET', '/api/v1/organizations/mine', who)).body.organizations[0].permissions;
    expect(await permissions('member')).toEqual(['view_jobs']);
    expect(await permissions('hiring_manager')).toEqual(['view_jobs', 'review_candidates']);
    expect(await permissions('owner')).toEqual([
      'view_jobs',
      'manage_jobs',
      'review_candidates',
      'manage_organization',
    ]);
  });

  it('lets only owners, admins and recruiters post and change jobs', async () => {
    expect((await newJob('admin')).status).toBe(201);
    const byRecruiter = await newJob('recruiter');
    expect(byRecruiter.status).toBe(201);
    expect((await newJob('hiring_manager')).status).toBe(403);
    expect((await newJob('member')).status).toBe(403);
    const draftId = byRecruiter.body.job.id;
    // A draft is visible to every member, but only job managers can change it.
    expect((await call('GET', `/api/v1/jobs/${draftId}`, 'member')).status).toBe(200);
    expect(
      (
        await call('PATCH', `/api/v1/jobs/${draftId}/status`, 'hiring_manager', {
          status: 'published',
        })
      ).status
    ).toBe(403);
  });

  it('keeps applicants from members whose role does not review candidates', async () => {
    expect((await call('GET', `/api/v1/jobs/${jobId}/applications`, 'member')).status).toBe(403);
    expect((await call('GET', `/api/v1/applications/${applicationId}`, 'member')).status).toBe(404);
    expect(
      (
        await call('POST', `/api/v1/applications/${applicationId}/transition`, 'member', {
          applicationId,
          targetState: 'in_review',
        })
      ).status
    ).toBe(404);
    expect((await call('GET', `/api/v1/jobs/${jobId}/applications`, 'hiring_manager')).status).toBe(
      200
    );
    const moved = await call(
      'POST',
      `/api/v1/applications/${applicationId}/transition`,
      'hiring_manager',
      {
        applicationId,
        targetState: 'in_review',
      }
    );
    expect(moved.status).toBe(200);
  });

  it('notifies only members who review candidates about a new application', async () => {
    const notices = async (who: string) =>
      ((await call('GET', '/api/v1/notifications', who)).body.notifications ?? []) as unknown[];
    expect((await notices('recruiter')).length).toBeGreaterThan(0);
    expect(await notices('member')).toEqual([]);
  });

  // GAP-302: one person with a candidate account and a seat in the company
  // could apply to its job and move the application to hired alone.
  describe('nobody decides their own application (BR-02, GAP-302)', () => {
    const addMember = async (who: string, role: string) =>
      expect(
        (
          await call('POST', `/api/v1/organizations/${orgId}/members`, 'owner', {
            userId: userIds[who],
            role,
          })
        ).status
      ).toBe(201);
    const move = (id: string, who: string, targetState: string) =>
      call('POST', `/api/v1/applications/${id}/transition`, who, {
        applicationId: id,
        targetState,
      });

    it('refuses an application from a member of the company, whatever their role', async () => {
      for (const role of ['hiring_manager', 'member']) {
        const who = `insider_${role}`;
        await register(who, 'candidate');
        await addMember(who, role);
        const res = await call('POST', `/api/v1/jobs/${jobId}/apply`, who, {});
        expect(res.status).toBe(403);
        expect(res.body.error.code).toBe('FORBIDDEN');
        expect((await call('GET', '/api/v1/applications/my', who)).body.applications).toEqual([]);
      }
    });

    it('refuses hiring moves by a candidate who joined the company after applying', async () => {
      await register('joiner', 'candidate');
      const applied = await call('POST', `/api/v1/jobs/${jobId}/apply`, 'joiner', {});
      expect(applied.status).toBe(201);
      const id = applied.body.application.id;
      await addMember('joiner', 'admin');

      for (const state of ['in_review', 'rejected']) {
        const res = await move(id, 'joiner', state);
        expect(res.status).toBe(403);
        expect(res.body.error.code).toBe('FORBIDDEN');
      }
      expect(
        (await call('GET', `/api/v1/applications/${id}`, 'owner')).body.application.status
      ).toBe('submitted');

      // A colleague still can, and the candidate can still answer the offer.
      for (const state of ['in_review', 'shortlisted', 'interviewing', 'offered']) {
        expect((await move(id, 'hiring_manager', state)).status).toBe(200);
      }
      const accepted = await move(id, 'joiner', 'hired');
      expect(accepted.status).toBe(200);
      expect(accepted.body.application.status).toBe('hired');
    });

    it('still lets a candidate who joined the company withdraw', async () => {
      await register('leaver', 'candidate');
      const applied = await call('POST', `/api/v1/jobs/${jobId}/apply`, 'leaver', {});
      await addMember('leaver', 'recruiter');
      expect((await move(applied.body.application.id, 'leaver', 'withdrawn')).status).toBe(200);
    });
  });

  it('lets only owners and admins add members', async () => {
    await register('newcomer', 'candidate');
    for (const who of ['recruiter', 'hiring_manager', 'member']) {
      const res = await call('POST', `/api/v1/organizations/${orgId}/members`, who, {
        userId: userIds.newcomer,
        role: 'member',
      });
      expect(res.status).toBe(403);
    }
    const byAdmin = await call('POST', `/api/v1/organizations/${orgId}/members`, 'admin', {
      userId: userIds.newcomer,
      role: 'member',
    });
    expect(byAdmin.status).toBe(201);
  });

  // GAP-303: nobody could be removed from a company or given another role.
  describe('removing a member and changing a role (GAP-303)', () => {
    const memberUrl = (who: string) => `/api/v1/organizations/${orgId}/members/${userIds[who]}`;
    const add = async (who: string, role: string) => {
      await register(who, 'recruiter');
      const res = await call('POST', `/api/v1/organizations/${orgId}/members`, 'owner', {
        userId: userIds[who],
        role,
      });
      expect(res.status).toBe(201);
    };
    const applicants = async (who: string) =>
      (await call('GET', `/api/v1/jobs/${jobId}/applications`, who)).status;

    it('ends access to applicants and jobs at once, with the same session', async () => {
      await add('departing', 'recruiter');
      expect(await applicants('departing')).toBe(200);
      expect((await call('DELETE', memberUrl('departing'), 'owner')).status).toBe(200);
      expect(await applicants('departing')).toBe(403);
      expect((await call('GET', `/api/v1/organizations/${orgId}/jobs`, 'departing')).status).toBe(
        403
      );
      expect((await newJob('departing')).status).toBe(403);
      expect(
        (await call('GET', '/api/v1/organizations/mine', 'departing')).body.organizations
      ).toEqual([]);
      // Removing again finds nobody, and the person can be added again.
      expect((await call('DELETE', memberUrl('departing'), 'owner')).status).toBe(404);
      const again = await call('POST', `/api/v1/organizations/${orgId}/members`, 'owner', {
        userId: userIds.departing,
        role: 'member',
      });
      expect(again.status).toBe(201);
    });

    it('applies a changed role at once', async () => {
      await add('changing', 'recruiter');
      const res = await call('PATCH', memberUrl('changing'), 'admin', { role: 'member' });
      expect(res.status).toBe(200);
      expect(res.body.membership.role).toBe('member');
      expect(await applicants('changing')).toBe(403);
      expect((await call('PATCH', memberUrl('changing'), 'admin', { role: 'owner' })).status).toBe(
        400
      );
    });

    it('lets only owners, admins and platform admins do it', async () => {
      await add('target', 'member');
      await register('outsider', 'recruiter');
      for (const who of ['recruiter', 'hiring_manager', 'member', 'outsider']) {
        expect((await call('DELETE', memberUrl('target'), who)).status).toBe(403);
        expect((await call('PATCH', memberUrl('target'), who, { role: 'admin' })).status).toBe(403);
        expect((await call('GET', `/api/v1/organizations/${orgId}/members`, who)).status).toBe(403);
      }
      // Nobody raises their own role either.
      expect(
        (await call('PATCH', memberUrl('recruiter'), 'recruiter', { role: 'admin' })).status
      ).toBe(403);
      tokens.staff = createSessionToken(
        '00000000-0000-4000-a000-0000000000f1',
        'staff@staff.invalid',
        ['platform_admin'],
        3600
      );
      expect((await call('DELETE', memberUrl('target'), 'staff')).status).toBe(200);
    });

    it('never removes or demotes the owner', async () => {
      for (const who of ['admin', 'owner', 'staff']) {
        expect((await call('DELETE', memberUrl('owner'), who)).status).toBe(403);
        expect((await call('PATCH', memberUrl('owner'), who, { role: 'member' })).status).toBe(403);
      }
    });

    it('never brings a removed member back through a role change at the same moment', async () => {
      await add('racing', 'recruiter');
      const results = await Promise.all([
        call('DELETE', memberUrl('racing'), 'owner'),
        call('PATCH', memberUrl('racing'), 'admin', { role: 'admin' }),
        call('DELETE', memberUrl('racing'), 'admin'),
      ]);
      expect(results.filter((r) => r.status === 200)).toHaveLength(1);
      expect(await applicants('racing')).toBe(403);
    });

    it('lets a member leave', async () => {
      await add('quitting', 'hiring_manager');
      expect((await call('DELETE', memberUrl('quitting'), 'quitting')).status).toBe(200);
      expect(await applicants('quitting')).toBe(403);
    });

    it('lists the members with their roles for those who manage them', async () => {
      const { status, body } = await call('GET', `/api/v1/organizations/${orgId}/members`, 'admin');
      expect(status).toBe(200);
      expect(body.members).toContainEqual(
        expect.objectContaining({ userId: userIds.owner, role: 'owner', fullName: 'owner' })
      );
      expect(JSON.stringify(body)).not.toContain('@roles.example');
    });

    it('records who removed whom', async () => {
      const { body } = await call(
        'GET',
        '/api/v1/admin/audit-logs?eventName=organization.member_removed&limit=100',
        'staff'
      );
      const removed = body.logs.filter(
        (l: { eventName: string }) => l.eventName === 'organization.member_removed'
      );
      expect(removed).toContainEqual(
        expect.objectContaining({
          actorId: userIds.owner,
          targetId: userIds.departing,
          metadata: { orgId, role: 'recruiter' },
        })
      );
    });
  });
});

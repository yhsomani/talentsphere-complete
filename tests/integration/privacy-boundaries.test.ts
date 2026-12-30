import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';
// The API loads the built package, so the spy must patch that copy's class.
import { MemoryJobStore } from '../../packages/domain/dist/index.js';

// Privacy boundaries found by the 2026-12-02 engineering audit
// (docs/reports/ENGINEERING_AUDIT_2026-12-02.md, GAP-217 to GAP-223, ADR-041).
// Each test seeds a restricted record and checks that a stranger, or an
// account with only a self-chosen role, cannot read it.

const TEST_ENV = {
  NODE_ENV: 'test',
  PORT: '0',
  DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/talentsphere_test',
};

type Account = { token: string; userId: string; profileId: string };

describe('Privacy boundaries (GAP-217 to GAP-223)', () => {
  let app: FastifyInstance;
  let seq = 0;
  const adminToken = createSessionToken(
    '00000000-0000-4000-a000-0000000000a1',
    'audit.admin@example.com',
    ['platform_admin']
  );

  const call = async (
    method: string,
    url: string,
    token?: string,
    payload?: unknown,
    remoteAddress?: string
  ) => {
    const res = await app.inject({
      method: method as 'GET',
      url,
      ...(remoteAddress && { remoteAddress }),
      headers: token ? { authorization: `Bearer ${token}` } : {},
      ...(payload !== undefined ? { payload: payload as Record<string, unknown> } : {}),
    });
    return { status: res.statusCode, body: res.body ? JSON.parse(res.body) : null };
  };
  // BR-131: endorsements need an accepted connection.
  const connect = async (from: Account, to: Account) => {
    const request = await call('POST', '/api/v1/connections/request', from.token, {
      recipientId: to.userId,
    });
    expect(request.status).toBe(201);
    const accepted = await call(
      'POST',
      `/api/v1/connections/${request.body.connection.id}/respond`,
      to.token,
      { action: 'accept' }
    );
    expect(accepted.status).toBe(200);
  };

  const register = async (role: 'candidate' | 'recruiter'): Promise<Account> => {
    seq += 1;
    const account = {
      email: `privacy.${role}.${seq}@example.com`,
      password: 'Password123!Secure',
      dateOfBirth: '1990-05-17',
      fullName: `Privacy ${role} ${seq}`,
      role,
    };
    // Sign-ups are limited per address; these are different people.
    const address = `10.0.0.${seq}`;
    const res = await call('POST', '/api/v1/auth/register', undefined, account, address);
    expect(res.status).toBe(201);
    return { token: res.body.token, userId: res.body.user.id, profileId: res.body.profile.id };
  };
  const setPrivacy = async (who: Account, privacy: string) => {
    const res = await call('PATCH', '/api/v1/profile/me', who.token, { privacy });
    expect(res.status).toBe(200);
  };
  const orgFor = async (owner: Account) => {
    seq += 1;
    const res = await call('POST', '/api/v1/organizations', owner.token, {
      name: `Privacy Org ${seq}`,
      slug: `privacy-org-${seq}`,
    });
    expect(res.status).toBe(201);
    return res.body.organization.id as string;
  };
  const firstSkillId = async () => {
    const res = await call('GET', '/api/v1/skills');
    return res.body.skills[0].id as string;
  };

  beforeAll(async () => {
    app = await buildApp(TEST_ENV);
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GAP-217: recruiter-only data needs a hiring membership, not just the role', () => {
    it('refuses a self-registered recruiter with no organization and admits a hiring member', async () => {
      const candidate = await register('candidate');
      await setPrivacy(candidate, 'recruiters_only');
      const loneRecruiter = await register('recruiter');
      const hiringRecruiter = await register('recruiter');
      await orgFor(hiringRecruiter);

      for (const url of [
        `/api/v1/profile/${candidate.profileId}`,
        `/api/v1/evidence/subject/${candidate.profileId}`,
        `/api/v1/candidates/${candidate.userId}/work-history`,
      ]) {
        expect((await call('GET', url)).status, `anonymous ${url}`).toBe(403);
        expect((await call('GET', url, loneRecruiter.token)).status, `lone ${url}`).toBe(403);
        expect((await call('GET', url, hiringRecruiter.token)).status, `member ${url}`).toBe(200);
      }
    });

    it('applies the same rule to recruiters-only portfolio projects', async () => {
      const owner = await register('candidate');
      const created = await call('POST', '/api/v1/portfolio/projects', owner.token, {
        title: 'Recruiter only build',
        description: 'Only hiring teams should see this project.',
        visibility: 'recruiters_only',
      });
      expect(created.status).toBe(201);
      const id = created.body.project.id as string;
      const loneRecruiter = await register('recruiter');
      const hiringRecruiter = await register('recruiter');
      await orgFor(hiringRecruiter);

      expect(
        (await call('GET', `/api/v1/portfolio/projects/${id}`, loneRecruiter.token)).status
      ).toBe(404);
      expect(
        (await call('GET', `/api/v1/portfolio/projects/${id}`, hiringRecruiter.token)).status
      ).toBe(200);
    });
  });

  describe('GAP-321: a hiring team sees the roles of a person who applied', () => {
    it('gives company, title, dates and level of each role, and nothing else about it', async () => {
      const candidate = await register('candidate');
      await setPrivacy(candidate, 'private');
      const roles = [
        { companyName: 'Older Works', title: 'Engineer', startDate: '2018-01-01' },
        { companyName: 'Newer Works', title: 'Lead', startDate: '2021-05-01', isCurrent: true },
      ];
      for (const role of roles) {
        const added = await call('POST', '/api/v1/candidates/work-history', candidate.token, {
          endDate: role.isCurrent ? undefined : '2021-04-01',
          description: 'A private note about this role.',
          corporateEmail: `privacy.${seq}@newer-works.example`,
          ...role,
        });
        expect(added.status).toBe(201);
      }

      const recruiter = await register('recruiter');
      const orgId = await orgFor(recruiter);
      const created = await call('POST', '/api/v1/jobs', recruiter.token, {
        orgId,
        title: 'Site reliability engineer',
        description: 'Run the platform with a small team.',
        location: 'Remote',
        salaryMinMinor: 5_000_000,
        salaryMaxMinor: 7_000_000,
        employmentType: 'full_time',
      });
      expect(created.status).toBe(201);
      const jobId = created.body.job.id as string;
      for (const status of ['pending_approval', 'approved', 'published']) {
        await call('PATCH', `/api/v1/jobs/${jobId}/status`, recruiter.token, { status });
      }
      const list = () => call('GET', `/api/v1/jobs/${jobId}/applications`, recruiter.token);
      expect((await list()).body.applications).toEqual([]);
      expect((await call('POST', `/api/v1/jobs/${jobId}/apply`, candidate.token, {})).status).toBe(
        201
      );

      const [applicant] = (await list()).body.applications;
      expect(applicant.workHistory).toEqual([
        {
          id: expect.any(String),
          companyName: 'Newer Works',
          title: 'Lead',
          startDate: '2021-05-01',
          isCurrent: true,
          badgeTier: 'none',
          emailVerified: false,
        },
        {
          id: expect.any(String),
          companyName: 'Older Works',
          title: 'Engineer',
          startDate: '2018-01-01',
          endDate: '2021-04-01',
          isCurrent: false,
          badgeTier: 'none',
          emailVerified: false,
        },
      ]);
      expect(JSON.stringify(applicant)).not.toContain('newer-works.example');
      // The privacy setting does not hide the person from the team they applied to (AC-F60-4).
      expect(applicant.candidate.fullName).toEqual(expect.stringMatching(/\S/));
      const outsider = await register('recruiter');
      await orgFor(outsider);
      const refused = await call('GET', `/api/v1/jobs/${jobId}/applications`, outsider.token);
      expect(refused.status).toBe(403);

      // After a withdrawal the team keeps the name, the status and the dates (GAP-373).
      const proof = await call('POST', '/api/v1/evidence', candidate.token, {
        type: 'self_declaration',
        title: 'Private proof',
        description: 'Only for the team.',
        source: 'Self',
        provenance: 'Self-declared',
        recencyDate: '2026-01-15',
      });
      expect(proof.status).toBe(201);
      const sent = { coverLetter: 'Private words.', attachedEvidenceIds: [proof.body.evidence.id] };
      const history = `/api/v1/candidates/${candidate.userId}/work-history`;
      const freshness = `/api/v1/candidates/${candidate.profileId}/skills/freshness`;
      const reputation = `/api/v1/reputation/users/${candidate.userId}`;
      const readable = async () =>
        Promise.all(
          [history, freshness, reputation].map(
            async (url) => (await call('GET', url, recruiter.token)).status
          )
        );
      const pool = await call('POST', '/api/v1/recruiter/talent-pools', recruiter.token, {
        orgId,
        name: 'Reliability engineers',
      });
      expect(pool.status, JSON.stringify(pool.body)).toBe(201);
      const members = `/api/v1/recruiter/talent-pools/${pool.body.pool?.id ?? pool.body.talentPool?.id}/members`;
      const addToPool = async () =>
        (await call('POST', members, recruiter.token, { candidateId: candidate.userId })).status;
      const withdraw = async (applicationId: string) =>
        call('POST', `/api/v1/applications/${applicationId}/transition`, candidate.token, {
          applicationId,
          targetState: 'withdrawn',
        });
      expect(await readable()).toEqual([200, 200, 200]);
      expect((await withdraw(applicant.id)).status).toBe(200);
      expect(await readable()).toEqual([403, 403, 403]);
      expect(await addToPool()).toBe(403);

      const again = await call('POST', `/api/v1/jobs/${jobId}/apply`, candidate.token, sent);
      expect(again.status).toBe(201);
      const secondId = again.body.application.id as string;
      // Another application to the same team still stands: the team may read.
      expect(await readable()).toEqual([200, 200, 200]);
      expect(await addToPool()).toBe(201);
      const headline = 'Changed after the withdrawal';
      expect((await withdraw(secondId)).status).toBe(200);
      await call('PATCH', '/api/v1/profile/me', candidate.token, { headline });

      const rows = (await list()).body.applications;
      expect(rows).toHaveLength(2);
      for (const row of rows) {
        expect(row).toMatchObject({ status: 'withdrawn', evidence: [], workHistory: [] });
        expect(Object.keys(row.candidate).sort()).toEqual(['fullName', 'id', 'userId']);
        expect(row.withdrawnAt).toEqual(expect.any(String));
      }
      const one = await call('GET', `/api/v1/applications/${secondId}`, recruiter.token);
      expect(one.status).toBe(200);
      for (const body of [rows, one.body]) {
        expect(JSON.stringify(body)).not.toMatch(/Private words|Private proof|Changed after/);
      }
      expect(one.body.application.attachedEvidenceIds).toEqual([]);
      // The candidate keeps what they wrote.
      const own = await call('GET', `/api/v1/applications/${secondId}`, candidate.token);
      expect(own.body.application.coverLetter).toBe('Private words.');

      // A rejection takes nothing away from the team.
      const third = await call('POST', `/api/v1/jobs/${jobId}/apply`, candidate.token, sent);
      expect(third.status).toBe(201);
      const thirdId = third.body.application.id as string;
      const rejected = await call(
        'POST',
        `/api/v1/applications/${thirdId}/transition`,
        recruiter.token,
        { applicationId: thirdId, targetState: 'rejected', reason: 'Another person was chosen.' }
      );
      expect(rejected.status, JSON.stringify(rejected.body)).toBe(200);
      expect(await readable()).toEqual([200, 200, 200]);
    });
  });

  describe('GAP-218: search applies the portfolio visibility rule', () => {
    it('lists connections-only and recruiters-only projects only to those allowed to see them', async () => {
      const owner = await register('candidate');
      for (const visibility of ['connections_only', 'recruiters_only', 'public']) {
        const res = await call('POST', '/api/v1/portfolio/projects', owner.token, {
          title: `Quokkaline ${visibility}`,
          description: 'A project used to check search visibility.',
          visibility,
        });
        expect(res.status).toBe(201);
      }
      const titles = async (token?: string) =>
        (
          await call('GET', '/api/v1/search?query=Quokkaline&type=projects', token)
        ).body.results.map((r: { title: string }) => r.title);

      expect(await titles()).toEqual(['Quokkaline public']);
      expect(await titles((await register('recruiter')).token)).toEqual(['Quokkaline public']);

      const hiringRecruiter = await register('recruiter');
      await orgFor(hiringRecruiter);
      expect((await titles(hiringRecruiter.token)).sort()).toEqual([
        'Quokkaline public',
        'Quokkaline recruiters_only',
      ]);
      expect((await titles(owner.token)).length).toBe(3);
    });
  });

  describe('GAP-219: endorsements follow the recipient profile privacy', () => {
    it('refuses strangers for a private recipient and hides endorsers from other viewers', async () => {
      const skillId = await firstSkillId();
      const giver = await register('candidate');
      const hidden = await register('candidate');
      const open = await register('candidate');
      await setPrivacy(hidden, 'private');
      for (const recipient of [hidden, open]) {
        await connect(giver, recipient);
        const res = await call('POST', '/api/v1/skills/endorsements', giver.token, {
          recipientId: recipient.userId,
          skillId,
          notes: 'Private note from the endorser',
        });
        expect(res.status).toBe(201);
      }

      const url = (who: Account) => `/api/v1/skills/endorsements/recipients/${who.userId}`;
      expect((await call('GET', url(hidden))).status).toBe(403);
      expect((await call('GET', url(hidden), hidden.token)).status).toBe(200);

      const anonymous = await call('GET', url(open));
      expect(anonymous.status).toBe(200);
      expect(anonymous.body.aggregate.totalCount).toBe(1);
      expect(anonymous.body.endorsements[0].endorserId).toBeUndefined();
      expect(anonymous.body.endorsements[0].notes).toBeUndefined();

      const own = await call('GET', url(open), open.token);
      expect(own.body.endorsements[0].endorserId).toBe(giver.userId);
      const byGiver = await call('GET', url(open), giver.token);
      expect(byGiver.body.endorsements[0].notes).toBe('Private note from the endorser');

      expect(
        (
          await call(
            'GET',
            '/api/v1/skills/endorsements/recipients/11111111-2222-4333-8444-555555555555'
          )
        ).status
      ).toBe(404);
    });
  });

  describe('GAP-220: talent pools refuse hidden and unknown candidates', () => {
    it('answers 403 for a candidate the recruiter may not see and 404 for an unknown id', async () => {
      const recruiter = await register('recruiter');
      const orgId = await orgFor(recruiter);
      const pool = await call('POST', '/api/v1/recruiter/talent-pools', recruiter.token, {
        orgId,
        name: 'Privacy pool',
        description: 'Checks who may be added',
      });
      expect(pool.status).toBe(201);
      const members = `/api/v1/recruiter/talent-pools/${pool.body.pool.id}/members`;

      const hidden = await register('candidate');
      await setPrivacy(hidden, 'connections_only');
      expect(
        (await call('GET', `/api/v1/profile/${hidden.profileId}`, recruiter.token)).status
      ).toBe(403);
      const refused = await call('POST', members, recruiter.token, { candidateId: hidden.userId });
      expect(refused.status).toBe(403);

      const ghost = await call('POST', members, recruiter.token, {
        candidateId: '11111111-2222-4333-8444-555555555555',
      });
      expect(ghost.status).toBe(404);

      const visible = await register('candidate');
      const added = await call('POST', members, recruiter.token, { candidateId: visible.userId });
      expect(added.status).toBe(201);
    });
  });

  describe('GAP-223: a specialist endorser gets the specialization weight', () => {
    it('reads the endorser evidence by profile id', async () => {
      const skillId = await firstSkillId();
      const specialist = await register('candidate');
      const generalist = await register('candidate');
      const recipient = await register('candidate');

      const evidence = await call('POST', '/api/v1/evidence', specialist.token, {
        type: 'project',
        title: 'Specialist project',
        description: 'Work that uses the endorsed skill.',
        source: 'self',
        provenance: 'self',
        recencyDate: '2026-11-01',
        skillIds: [skillId],
      });
      expect(evidence.status).toBe(201);
      const verified = await call(
        'POST',
        `/api/v1/evidence/${evidence.body.evidence.id}/verify`,
        adminToken,
        { verificationLevel: 'authority_verified' }
      );
      expect(verified.status).toBe(200);

      const weightOf = async (endorser: Account) => {
        await connect(endorser, recipient);
        const res = await call('POST', '/api/v1/skills/endorsements', endorser.token, {
          recipientId: recipient.userId,
          skillId,
        });
        expect(res.status).toBe(201);
        return res.body.endorsement.weight.specializationMultiplier as number;
      };
      expect(await weightOf(specialist)).toBeGreaterThan(1);
      expect(await weightOf(generalist)).toBe(1);
    });
  });
});

describe('GAP-221: organization creation during the closed beta', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({ ...TEST_ENV, ORGANIZATION_CREATION: 'admins_only' });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('lets only a platform admin create an organization', async () => {
    const reg = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'beta.recruiter@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Beta Recruiter',
        role: 'recruiter',
      },
    });
    const token = JSON.parse(reg.body).token as string;
    const create = (bearer: string, slug: string) =>
      app.inject({
        method: 'POST',
        url: '/api/v1/organizations',
        headers: { authorization: `Bearer ${bearer}` },
        payload: { name: 'Acme Corporation', slug },
      });

    const refused = await create(token, 'acme-by-recruiter');
    expect(refused.statusCode).toBe(403);
    expect(JSON.parse(refused.body).error.message).toMatch(/closed beta/);
    const mayCreate = async (bearer: string) =>
      (
        await app.inject({
          method: 'GET',
          url: '/api/v1/organizations/mine',
          headers: { authorization: `Bearer ${bearer}` },
        })
      ).json().mayCreate;
    // The page asks first instead of offering a form that is refused (GAP-318).
    expect(await mayCreate(token)).toBe(false);

    const admin = createSessionToken(
      '00000000-0000-4000-a000-0000000000a2',
      'beta.admin@example.com',
      ['platform_admin']
    );
    expect(await mayCreate(admin)).toBe(true);
    expect((await create(admin, 'acme-by-admin')).statusCode).toBe(201);
  });
});

describe('GAP-222: a password reset whose email cannot be queued leaves no token', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp(TEST_ENV);
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('does not count the failed request against the hourly limit', async () => {
    const email = 'reset.queue.down@example.com';
    await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Queue Down',
        role: 'candidate',
      },
    });
    const request = () =>
      app.inject({
        method: 'POST',
        url: '/api/v1/auth/password-reset/request',
        payload: { email },
      });
    const queued = async () => {
      const res = await app.inject({ method: 'GET', url: '/api/v1/internal/worker-jobs' });
      return (
        JSON.parse(res.body).jobs as { type: string; payload: Record<string, string> }[]
      ).filter((j) => j.type === 'auth.password_reset_requested' && j.payload.to === email);
    };

    const enqueue = vi
      .spyOn(MemoryJobStore.prototype, 'enqueue')
      .mockRejectedValueOnce(new Error('queue down'));
    try {
      expect((await request()).statusCode).toBe(202);
    } finally {
      enqueue.mockRestore();
    }
    expect(await queued()).toHaveLength(0);

    // The limit is 3 per hour (PASSWORD_RESET_MAX_PER_HOUR); all three still send.
    for (let i = 0; i < 3; i += 1) expect((await request()).statusCode).toBe(202);
    expect(await queued()).toHaveLength(3);
  });
});

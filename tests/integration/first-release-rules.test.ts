/**
 * Rules of the first release that could be removed without a test failing
 * (release audit, 2026-12-23). Each test here failed when its rule was taken
 * out of the code: privacy of evidence, profiles and work emails, expiry of
 * codes and links, unpublished jobs in lists and search, and the stage order.
 */
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';
import { buildApp } from '../../apps/api/src/server.js';
import { addEmployers } from './employer.js';
import {
  resolveEmployerDomain,
  ALLOWED_APPLICATION_TRANSITIONS,
} from '../../packages/domain/src/index.js';
import { LocalDiskObjectStore } from '../../apps/api/src/file-storage/object-store.js';
let app: FastifyInstance;
let n = 0;
let scanFails = false;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rules-'));
const call = async (method: any, url: string, token?: string, payload?: any, headers: any = {}) => {
  const r = await app.inject({
    method,
    url,
    headers: { ...(token ? { authorization: `Bearer ${token}` } : {}), ...headers },
    payload,
  });
  let body: any;
  try {
    body = JSON.parse(r.body);
  } catch {
    body = r.body;
  }
  return { status: r.statusCode, body };
};
const reg = async (role = 'candidate') =>
  (
    await call('POST', '/api/v1/auth/register', undefined, {
      email: `rules${++n}@example.com`,
      password: 'Password123!Secure',
      dateOfBirth: '1990-05-17',
      fullName: `Person ${n}`,
      role,
    })
  ).body;
const outbox = async (kind: string) =>
  (await call('GET', '/api/v1/internal/worker-jobs')).body.jobs
    .filter((j: any) => j.type === kind)
    .map((j: any) => j.payload);
const at = async (ms: number, fn: () => Promise<void>) => {
  vi.useFakeTimers({ toFake: ['Date'], now: Date.now() + ms });
  try {
    await fn();
  } finally {
    vi.useRealTimers();
  }
};
beforeAll(async () => {
  app = await buildApp(
    {
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://x@localhost/x',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '1000',
    } as any,
    {
      objectStore: new LocalDiskObjectStore(dir),
      malwareScanner: {
        scan: async () => {
          if (scanFails) throw new Error('clamd down');
          return { clean: true };
        },
      } as any,
    }
  );
  await app.ready();
  await addEmployers(app, { 'Acme Rules': 'acmerules.io' });
});
afterAll(async () => {
  await app.close();
  fs.rmSync(dir, { recursive: true, force: true });
});
const role = async (t: string) =>
  (
    await call('POST', '/api/v1/candidates/work-history', t, {
      companyName: 'Acme Rules',
      title: 'Eng',
      employmentType: 'full_time',
      startDate: '2022-01-01',
      endDate: '2024-01-01',
      isCurrent: false,
      skills: [],
    })
  ).body.workHistory.id;
describe('First-release rules', () => {
  it('attaches only your own evidence, keeps private evidence private and lists published jobs only', async () => {
    const r = await reg('recruiter'),
      c = await reg(),
      o = await reg();
    const org = await call('POST', '/api/v1/organizations', r.token, {
      name: 'Rules Org',
      slug: `rules-org-${n}`,
    });
    const orgId = org.body.organization?.id;
    const job = (
      await call('POST', '/api/v1/jobs', r.token, {
        orgId,
        title: 'Rules Job',
        description: 'A long enough description.',
        location: 'Remote',
        salaryMinMinor: 5_000_000,
        salaryMaxMinor: 7_000_000,
      })
    ).body.job;
    expect((await call('GET', '/api/v1/jobs')).body.jobs.map((j: any) => j.id)).not.toContain(
      job.id
    );
    await call('PATCH', `/api/v1/jobs/${job.id}/status`, r.token, { status: 'published' });
    expect((await call('GET', '/api/v1/jobs')).body.jobs.map((j: any) => j.id)).toContain(job.id);
    const made = await call('POST', '/api/v1/evidence', o.token, {
      type: 'project',
      title: 'Mine',
      description: 'My own work here.',
      source: 'github',
      provenance: 'direct',
      recencyDate: '2026-01-01',
    });
    expect(made.body).toHaveProperty('evidence');
    const ev = made.body.evidence;
    const res = await call('POST', `/api/v1/jobs/${job.id}/apply`, c.token, {
      attachedEvidenceIds: [ev.id],
    });
    expect([res.status, res.body.error?.code]).toEqual([403, 'FORBIDDEN']);
    expect((await call('GET', '/api/v1/applications/my', c.token)).body.applications).toHaveLength(
      0
    );
    expect(
      (await call('PATCH', '/api/v1/profile/me', o.token, { privacy: 'private' })).status
    ).toBe(200);
    for (const t of [undefined, c.token, r.token])
      expect((await call('GET', `/api/v1/evidence/${ev.id}`, t)).status).toBe(403);
    expect((await call('GET', `/api/v1/evidence/${ev.id}`, o.token)).status).toBe(200);
  });
  it('refuses a reference that comes with a wrong token', async () => {
    const c = await reg();
    const wh = await role(c.token);
    const ref = (
      await call('POST', `/api/v1/candidates/work-history/${wh}/references/request`, c.token, {
        refereeName: 'Dana',
        refereeEmail: 'dana.q@example.com',
        relationship: 'peer',
      })
    ).body.reference;
    const res = await call(
      'POST',
      `/api/v1/candidates/work-history/references/${ref.id}/submit`,
      undefined,
      {
        token: '0'.repeat(32),
        confirmDates: true,
        confirmTitle: true,
        technicalProficiency: 5,
        collaborationRating: 5,
        deliveryReliability: 5,
      }
    );
    expect(res.status).toBe(403);
    expect(
      (await call('GET', `/api/v1/candidates/${c.user.id}/work-history`, c.token)).body
        .workHistories[0].references[0].status
    ).toBe('requested');
  });
  it('accepts a work-email code only for its own address and for 15 minutes', async () => {
    const c = await reg();
    const wh = await role(c.token);
    const u = `/api/v1/candidates/work-history/${wh}/verify-email`;
    expect((await call('POST', u, c.token, { corporateEmail: 'a.q@acmerules.io' })).status).toBe(
      202
    );
    const code = (await outbox('work_history.email_verification_requested')).at(-1).code;
    const other = await call('POST', u, c.token, {
      corporateEmail: 'ceo@acmerules.io',
      verificationCode: code,
    });
    expect([other.status, other.body.error?.message]).toEqual([
      422,
      expect.stringContaining('No verification is pending'),
    ]);
    await at(15 * 60_000 + 1000, async () => {
      const late = await call('POST', u, c.token, {
        corporateEmail: 'a.q@acmerules.io',
        verificationCode: code,
      });
      expect([late.status, late.body.error?.message]).toEqual([
        422,
        expect.stringContaining('expired'),
      ]);
    });
  });
  it('drops the email of an earlier code that still waits to be sent', async () => {
    const c = await reg();
    const wh = await role(c.token);
    const ask = () =>
      call('POST', `/api/v1/candidates/work-history/${wh}/verify-email`, c.token, {
        corporateEmail: 'again@acmerules.io',
      });
    expect((await ask()).status).toBe(202);
    await at(61_000, async () => expect((await ask()).status).toBe(202));
    const jobs = (await call('GET', '/api/v1/internal/worker-jobs')).body.jobs.filter(
      (j: any) => j.payload.workHistoryId === wh
    );
    expect(jobs.map((j: any) => [j.status, 'code' in j.payload])).toEqual([
      ['canceled', false],
      ['queued', true],
    ]);
  });
  it('refuses a password reset link after 30 minutes', async () => {
    const c = await reg();
    await call('POST', '/api/v1/auth/password-reset/request', undefined, { email: c.user.email });
    const token = (await outbox('auth.password_reset_requested')).at(-1).token;
    await at(30 * 60_000 + 1000, async () => {
      expect(
        (
          await call('POST', '/api/v1/auth/password-reset/confirm', undefined, {
            token,
            newPassword: 'Another123!Secure',
          })
        ).status
      ).toBe(422);
    });
    expect(
      (
        await call('POST', '/api/v1/auth/login', undefined, {
          email: c.user.email,
          password: 'Password123!Secure',
        })
      ).status
    ).toBe(200);
  });
  it('refuses an upload when the scanner fails, and a signed link after five minutes', async () => {
    const c = await reg();
    const up = () =>
      call('POST', '/api/v1/files?purpose=resume&name=cv.pdf', c.token, Buffer.from('%PDF-1.7 x'), {
        'content-type': 'application/pdf',
      });
    scanFails = true;
    expect((await up()).status).toBe(503);
    scanFails = false;
    expect((await call('GET', '/api/v1/files', c.token)).body.files).toHaveLength(0);
    const f = (await up()).body.file;
    const { url } = (await call('GET', `/api/v1/files/${f.id}/url`, c.token)).body;
    expect((await call('GET', url)).status).toBe(200);
    await at(301_000, async () => {
      expect((await call('GET', url)).status).toBe(403);
    });
  });
  it('does not open a recruiters-only profile to a member without a hiring role (AC-F60-2)', async () => {
    const own = await reg('recruiter'),
      m = await reg('recruiter'),
      c = await reg();
    const orgId = (
      await call('POST', '/api/v1/organizations', own.token, {
        name: `Rules ${n}`,
        slug: `rules-${n}`,
      })
    ).body.organization.id;
    expect(
      (
        await call('POST', `/api/v1/organizations/${orgId}/members`, own.token, {
          userId: m.user.id,
          role: 'member',
        })
      ).status
    ).toBe(201);
    await call('PATCH', '/api/v1/profile/me', c.token, { privacy: 'recruiters_only' });
    expect((await call('GET', `/api/v1/profile/${c.profile.id}`, own.token)).status).toBe(200);
    expect((await call('GET', `/api/v1/profile/${c.profile.id}`, m.token)).status).toBe(403);
  });
  it('never returns an unpublished job from search or its suggestions', async () => {
    const r = await reg('recruiter');
    const orgId = (
      await call('POST', '/api/v1/organizations', r.token, {
        name: `Rules ${n}`,
        slug: `rules-${n}`,
      })
    ).body.organization.id;
    const job = (
      await call('POST', '/api/v1/jobs', r.token, {
        orgId,
        title: 'Zyxwv Secret Role',
        description: 'A long enough description.',
        location: 'Remote',
        salaryMinMinor: 5_000_000,
        salaryMaxMinor: 7_000_000,
      })
    ).body.job;
    const seen = async () =>
      [
        await call('GET', '/api/v1/search?query=Zyxwv'),
        await call('GET', '/api/v1/search/autocomplete?query=Zyxwv'),
      ].map((x) => {
        expect(x.status).toBe(200);
        return JSON.stringify(x.body.results ?? x.body.suggestions).includes('Zyxwv Secret');
      });
    expect(await seen()).toEqual([false, false]);
    await call('PATCH', `/api/v1/jobs/${job.id}/status`, r.token, { status: 'published' });
    expect(await seen()).toEqual([true, true]);
  });
  it('shows strangers verified roles only, and nobody else the work email (AC-F94-7)', async () => {
    const c = await reg(),
      s = await reg(),
      r = await reg('recruiter');
    const wh = await role(c.token);
    const url = `/api/v1/candidates/${c.user.id}/work-history`;
    await call('POST', '/api/v1/organizations', r.token, {
      name: `Rules ${n}`,
      slug: `rules-${n}`,
    });
    await call('PATCH', '/api/v1/profile/me', c.token, { privacy: 'public' });
    expect((await call('GET', url, s.token)).body.workHistories).toEqual([]);
    expect((await call('GET', url)).body.workHistories).toEqual([]);
    await call('POST', `/api/v1/candidates/work-history/${wh}/verify-email`, c.token, {
      corporateEmail: 'role.owner@acmerules.io',
    });
    const code = (await outbox('work_history.email_verification_requested')).at(-1).code;
    expect(
      (
        await call('POST', `/api/v1/candidates/work-history/${wh}/verify-email`, c.token, {
          corporateEmail: 'role.owner@acmerules.io',
          verificationCode: code,
        })
      ).status
    ).toBe(200);
    expect((await call('GET', url, c.token)).body.workHistories[0].corporateEmail).toBe(
      'role.owner@acmerules.io'
    );
    for (const t of [undefined, s.token, r.token]) {
      const x = await call('GET', url, t);
      expect(x.body.workHistories).toHaveLength(1);
      expect(JSON.stringify(x.body)).not.toContain('role.owner@acmerules.io');
    }
  });
  it('takes an employer domain only when it is the named company and there is one', () => {
    const o = (id: string, name: string, website?: string) => ({ id, name, website });
    expect(
      resolveEmployerDomain({ companyName: 'Acme' }, [o('1', ' ACME ', 'https://www.acme.io')])
    ).toBe('acme.io');
    expect(
      resolveEmployerDomain({ companyName: 'Acme' }, [
        o('1', 'Acme', 'https://acme.io'),
        o('2', 'Acme', 'https://evil.io'),
      ])
    ).toBeUndefined();
    expect(
      resolveEmployerDomain({ companyName: 'Acme', companyId: '2' }, [
        o('1', 'Acme', 'https://acme.io'),
        o('2', 'Other', 'https://other.io'),
      ])
    ).toBeUndefined();
  });
  it('refuses a current role with an end date, and an end date in the future', async () => {
    const c = await reg();
    const add = (x: object) =>
      call('POST', '/api/v1/candidates/work-history', c.token, {
        companyName: 'X Corp',
        title: 'Eng',
        employmentType: 'full_time',
        startDate: '2022-01-01',
        skills: [],
        ...x,
      });
    const a = await add({ isCurrent: true, endDate: '2024-01-01' });
    expect([a.status, a.body.error?.message]).toEqual([
      422,
      'Current employment cannot have an end date.',
    ]);
    const b = await add({ isCurrent: false, endDate: '2099-01-01' });
    expect([b.status, b.body.error?.message]).toEqual([422, 'End date cannot be in the future.']);
  });
  it('refuses a job that names an unknown skill', async () => {
    const r = await reg('recruiter');
    const orgId = (
      await call('POST', '/api/v1/organizations', r.token, {
        name: `Rules ${n}`,
        slug: `rules-${n}`,
      })
    ).body.organization.id;
    expect(
      (
        await call('POST', '/api/v1/jobs', r.token, {
          orgId,
          title: 'Some Role',
          description: 'A long enough description.',
          location: 'Remote',
          salaryMinMinor: 5_000_000,
          salaryMaxMinor: 7_000_000,
          requiredSkillIds: ['99999999-9999-4999-a999-999999999999'],
        })
      ).status
    ).toBe(404);
  });
  it('allows exactly the approved application stages', () => {
    expect(ALLOWED_APPLICATION_TRANSITIONS).toEqual({
      draft: ['submitted', 'withdrawn'],
      submitted: ['in_review', 'withdrawn', 'rejected'],
      in_review: ['shortlisted', 'rejected', 'withdrawn'],
      shortlisted: ['interviewing', 'rejected', 'withdrawn'],
      interviewing: ['offered', 'rejected', 'withdrawn'],
      offered: ['hired', 'rejected', 'withdrawn'],
      hired: [],
      rejected: [],
      withdrawn: [],
      expired: [],
    });
  });
  it('does not notify a person about their own withdrawal', async () => {
    const r = await reg('recruiter'),
      c = await reg();
    const orgId = (
      await call('POST', '/api/v1/organizations', r.token, {
        name: `Rules ${n}`,
        slug: `rules-${n}`,
      })
    ).body.organization.id;
    const job = (
      await call('POST', '/api/v1/jobs', r.token, {
        orgId,
        title: 'Withdrawn Role',
        description: 'A long enough description.',
        location: 'Remote',
        salaryMinMinor: 5_000_000,
        salaryMaxMinor: 7_000_000,
      })
    ).body.job;
    await call('PATCH', `/api/v1/jobs/${job.id}/status`, r.token, { status: 'published' });
    const a = (await call('POST', `/api/v1/jobs/${job.id}/apply`, c.token, {})).body.application;
    await call('POST', `/api/v1/organizations/${orgId}/members`, r.token, {
      userId: c.user.id,
      role: 'recruiter',
    });
    expect(
      (
        await call('POST', `/api/v1/applications/${a.id}/transition`, c.token, {
          applicationId: a.id,
          targetState: 'withdrawn',
        })
      ).status
    ).toBe(200);
    const titles = async (t: string) =>
      (await call('GET', '/api/v1/notifications', t)).body.notifications.map((x: any) => x.title);
    expect(await titles(r.token)).toContain('Application withdrawn: Withdrawn Role');
    expect(await titles(c.token)).not.toContain('Application withdrawn: Withdrawn Role');
  });
  it('shows only the agreed fields in a public proof', async () => {
    const c = await reg();
    const e = (
      await call('POST', '/api/v1/evidence', c.token, {
        type: 'project',
        title: 'Mine',
        description: 'My own work here.',
        source: 'github',
        provenance: 'direct',
        recencyDate: '2026-01-01',
      })
    ).body.evidence;
    const x = await call('GET', `/api/v1/evidence/${e.id}/verify-public`);
    expect(x.status).toBe(200);
    expect(x.body.proof.evidenceId).toBe(e.id);
    expect(
      Object.keys(x.body.proof).filter(
        (k) =>
          ![
            'evidenceId',
            'title',
            'type',
            'verificationLevel',
            'status',
            'verifiedAt',
            'recencyDate',
            'issuerRole',
            'proofHash',
            'verificationUrl',
          ].includes(k)
      )
    ).toEqual([]);
  });
});

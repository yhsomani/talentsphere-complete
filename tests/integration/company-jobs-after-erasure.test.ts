import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryAccountMetadataStore } from '../../apps/api/src/storage/account-store.js';
import { MemoryCoreStore, type CoreOp } from '../../apps/api/src/storage/core-store.js';
import { createSessionToken } from '../../packages/domain/src/index.js';

/**
 * GAP-313 (ADR-024): deleting the account of a company's last owner or admin
 * left its jobs published, so people applied to a job that nobody could answer.
 */
describe('Company jobs after an owner or admin deletes their account (GAP-313)', () => {
  let app: FastifyInstance;
  const PASSWORD = 'Password123!Secure';
  const tokens: Record<string, string> = {};
  const ids: Record<string, string> = {};

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0', LOG_LEVEL: 'fatal' });
  });
  afterAll(async () => {
    vi.restoreAllMocks();
    await app.close();
  });

  const call = async (
    method: 'GET' | 'POST' | 'PATCH',
    url: string,
    who?: string,
    payload?: object
  ) => {
    const res = await app.inject({
      method,
      url: `/api/v1${url}`,
      headers: who ? { authorization: `Bearer ${tokens[who]}` } : {},
      ...(payload ? { payload } : {}),
    });
    return { status: res.statusCode, body: res.body ? JSON.parse(res.body) : undefined };
  };
  const register = async (who: string, role = 'recruiter') => {
    const res = await call('POST', '/auth/register', undefined, {
      email: `${who}@company-erasure.example`,
      password: PASSWORD,
      dateOfBirth: '1990-05-17',
      fullName: who,
      role,
    });
    expect(res.status).toBe(201);
    tokens[who] = res.body.token;
    ids[who] = res.body.user.id;
  };
  const company = async (owner: string) => {
    await register(owner);
    const res = await call('POST', '/organizations', owner, { name: owner, slug: `co-${owner}` });
    expect(res.status).toBe(201);
    return res.body.organization.id as string;
  };
  const member = async (orgId: string, owner: string, who: string, role: string) => {
    await register(who);
    const res = await call('POST', `/organizations/${orgId}/members`, owner, {
      userId: ids[who],
      role,
    });
    expect(res.status).toBe(201);
  };
  const job = async (orgId: string, who: string, ...statuses: string[]) => {
    const res = await call('POST', '/jobs', who, {
      orgId,
      title: 'Backend engineer',
      description: 'A role used to check what happens after an erasure.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
    });
    expect(res.status).toBe(201);
    for (const status of statuses) {
      expect((await call('PATCH', `/jobs/${res.body.job.id}/status`, who, { status })).status).toBe(
        200
      );
    }
    return res.body.job.id as string;
  };
  const erase = (who: string) =>
    call('POST', '/settings/erasure/execute', who, { currentPassword: PASSWORD });
  const staffView = async (jobId: string) => {
    tokens.staff ??= createSessionToken(
      '00000000-0000-4000-a000-0000000000f2',
      'staff@staff.invalid',
      ['platform_admin'],
      3600
    );
    return (await call('GET', `/jobs/${jobId}`, 'staff')).body.job.status as string;
  };

  it('closes the open jobs when nobody who runs the company is left', async () => {
    const orgId = await company('sole');
    await member(orgId, 'sole', 'helper', 'recruiter');
    const published = await job(orgId, 'sole', 'published');
    const paused = await job(orgId, 'sole', 'published', 'paused');
    const draft = await job(orgId, 'sole');
    const otherCompany = await company('bystander');
    const elsewhere = await job(otherCompany, 'bystander', 'published');

    expect((await erase('sole')).status).toBe(200);

    expect(await staffView(published)).toBe('closed');
    expect(await staffView(paused)).toBe('closed');
    expect(await staffView(draft)).toBe('draft');
    expect(await staffView(elsewhere)).toBe('published');
    await register('applicant', 'candidate');
    expect((await call('POST', `/jobs/${published}/apply`, 'applicant', {})).status).not.toBe(201);
  });

  it('leaves the jobs to the company while another active owner or admin remains', async () => {
    const orgId = await company('first');
    await member(orgId, 'first', 'second', 'admin');
    const published = await job(orgId, 'first', 'published');
    expect((await erase('first')).status).toBe(200);
    expect(await staffView(published)).toBe('published');
    // The last one leaving closes them.
    expect((await erase('second')).status).toBe(200);
    expect(await staffView(published)).toBe('closed');
  });

  it('does not count an owner whose account is suspended', async () => {
    const orgId = await company('blocked');
    await member(orgId, 'blocked', 'leaving', 'admin');
    const published = await job(orgId, 'leaving', 'published');
    await staffView(published);
    expect(
      (
        await call('PATCH', `/admin/users/${ids.blocked}/status`, 'staff', {
          status: 'suspended',
          reason: 'Test of a suspended owner',
        })
      ).status
    ).toBe(200);
    expect((await erase('leaving')).status).toBe(200);
    expect(await staffView(published)).toBe('closed');
  });

  it('leaves the jobs alone when a member who does not run the company leaves', async () => {
    const orgId = await company('steady');
    await member(orgId, 'steady', 'hire', 'recruiter');
    const published = await job(orgId, 'hire', 'published');
    expect((await erase('hire')).status).toBe(200);
    expect(await staffView(published)).toBe('published');
  });

  it('closes them when two admins leave at the same moment', async () => {
    const orgId = await company('left');
    await member(orgId, 'left', 'right', 'admin');
    const published = await job(orgId, 'left', 'published');
    const results = await Promise.all([erase('left'), erase('right')]);
    expect(results.map((r) => r.status)).toEqual([200, 200]);
    expect(await staffView(published)).toBe('closed');
  });

  it('closes them when the two deletions write at the same time', async () => {
    const orgId = await company('north');
    await member(orgId, 'north', 'south', 'admin');
    const published = await job(orgId, 'north', 'published');
    // Both accounts are closed before either deletion looks at the jobs, and
    // storing a job takes a moment, as on a real database.
    let accountsClosing = 0;
    let bothClosed = () => {};
    const both = new Promise<void>((resolve) => (bothClosed = resolve));
    const commit = vi.spyOn(MemoryCoreStore.prototype, 'commit');
    commit.mockImplementation(async (ops: CoreOp[] = []) => {
      if (ops.some((op) => op.kind === 'user')) {
        accountsClosing += 1;
        if (accountsClosing === 2) bothClosed();
        await both;
      }
      if (ops.some((op) => op.kind === 'job')) await new Promise((r) => setTimeout(r, 30));
    });

    const results = await Promise.all([erase('north'), erase('south')]);

    commit.mockRestore();
    expect(accountsClosing).toBe(2);
    expect(results.map((r) => r.status)).toEqual([200, 200]);
    expect(await staffView(published)).toBe('closed');
  });

  it('closes them when an interrupted erasure is finished', async () => {
    const orgId = await company('interrupted');
    const published = await job(orgId, 'interrupted', 'published');
    vi.spyOn(MemoryAccountMetadataStore.prototype, 'erase').mockRejectedValueOnce(
      new Error('simulated crash after core transaction')
    );
    expect((await erase('interrupted')).status).toBeGreaterThanOrEqual(500);
    expect((await call('POST', '/settings/erasure/execute', 'interrupted')).status).toBe(200);
    expect(await staffView(published)).toBe('closed');
  });
});

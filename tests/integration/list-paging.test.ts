/**
 * Paging and search on the two lists that grow without limit (GAP-357). They
 * are optional: a caller that asks for nothing gets the whole list, as before.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';

describe('Paging the job list and the user list (GAP-357)', () => {
  let app: FastifyInstance;
  let recruiter: string;
  const admin = createSessionToken('00000000-0000-4000-a000-000000000099', 'paging@example.com', [
    'platform_admin',
  ]);

  const call = async (
    method: 'GET' | 'POST' | 'PATCH',
    url: string,
    token?: string,
    body?: object
  ) => {
    const res = await app.inject({
      method,
      url: `/api/v1${url}`,
      headers: token ? { authorization: `Bearer ${token}` } : {},
      payload: body,
    });
    return { status: res.statusCode, body: res.json() };
  };
  const titles = (body: { jobs: Array<{ title: string }> }) => body.jobs.map((job) => job.title);

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0' });
    await app.ready();
    for (const name of ['one', 'two', 'three']) {
      const made = await call('POST', '/auth/register', undefined, {
        email: `paging.${name}@example.com`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: `Paging ${name}`,
        role: 'recruiter',
      });
      recruiter ??= made.body.token;
    }
    const org = await call('POST', '/organizations', recruiter, {
      name: 'Pagination Works',
      slug: 'pagination-works',
    });
    for (let n = 1; n <= 5; n += 1) {
      const made = await call('POST', '/jobs', recruiter, {
        orgId: org.body.organization.id,
        title: `Paged role ${n}`,
        description: n === 2 ? 'Look after the lighthouse.' : 'Build and run services.',
        location: 'Pune',
        salaryMinMinor: 5_000_000,
        salaryMaxMinor: 7_000_000,
        workMode: n % 2 ? 'remote' : 'onsite',
        jobType: n === 5 ? 'internship' : 'full_time',
        experienceLevel: n === 5 ? 'fresher' : 'senior',
      });
      // Role 4 stays a draft and must never be counted or found.
      if (n !== 4) {
        await call('PATCH', `/jobs/${made.body.job.id}/status`, recruiter, { status: 'published' });
      }
    }
  });
  afterAll(() => app.close());

  it('sends the whole job list, in the shape it always had, when nothing is asked', async () => {
    const { body } = await call('GET', '/jobs');
    expect(Object.keys(body)).toEqual(['jobs']);
    expect(body.jobs).toHaveLength(4);
    // An option it does not know was ignored before, and still is.
    expect((await call('GET', '/jobs?utm_source=mail')).body).toEqual(body);
  });

  it('cuts the same order into pages without a gap or a repeat', async () => {
    const whole = titles((await call('GET', '/jobs')).body);
    const first = (await call('GET', '/jobs?limit=3')).body;
    const second = (await call('GET', '/jobs?limit=3&page=2')).body;
    expect([...titles(first), ...titles(second)]).toEqual(whole);
    expect(first).toMatchObject({ total: 4, totalOpen: 4 });
    expect((await call('GET', '/jobs?limit=3&page=9')).body).toMatchObject({ jobs: [], total: 4 });
  });

  it('searches title, place, company and description, and never finds a draft', async () => {
    const find = async (query: string) => (await call('GET', `/jobs?${query}`)).body;
    expect(titles(await find('search=LIGHTHOUSE'))).toEqual(['Paged role 2']);
    expect((await find('search=pagination+works')).total).toBe(4);
    expect(await find('search=role+4')).toEqual({ jobs: [], total: 0, totalOpen: 4 });
    expect(
      titles(await find('workMode=remote&jobType=internship&experienceLevel=fresher'))
    ).toEqual(['Paged role 5']);
    expect(await find('workMode=remote&limit=1')).toMatchObject({ total: 3, totalOpen: 4 });
  });

  it('refuses an option it cannot follow', async () => {
    for (const query of [
      'limit=0',
      'limit=101',
      'limit=ten',
      'page=0',
      'page=1.5',
      'workMode=moon',
      `search=${'x'.repeat(201)}`,
      'search=a&search=b',
    ]) {
      expect((await call('GET', `/jobs?${query}`)).status, query).toBe(400);
    }
    expect((await call('GET', '/admin/users?search=a&search=b', admin)).status).toBe(400);
  });

  it('pages the user list for a platform admin only, and counts every match', async () => {
    const whole = (await call('GET', '/admin/users?search=paging.', admin)).body;
    expect(whole.users).toHaveLength(3);
    const second = (await call('GET', '/admin/users?search=paging.&limit=2&page=2', admin)).body;
    expect(second).toEqual({ users: [whole.users[2]], total: 3 });
    expect((await call('GET', '/admin/users?limit=2', recruiter)).status).toBe(403);
  });
});

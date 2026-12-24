/**
 * Which organization a talent-pool request acts on (GAP-229). Before this, a
 * pool created or listed without `orgId` used the person's first membership,
 * whatever their role there, so a plain member could manage pools and a person
 * in several organizations acted in the wrong one.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

type Json = Record<string, any>;

async function call(
  app: FastifyInstance,
  method: 'GET' | 'POST',
  url: string,
  token?: string,
  payload?: unknown
): Promise<{ status: number; body: Json }> {
  const res = await app.inject({
    method,
    url,
    headers: token ? { authorization: `Bearer ${token}` } : {},
    payload: payload as never,
  });
  return { status: res.statusCode, body: res.body ? JSON.parse(res.body) : {} };
}

async function register(app: FastifyInstance, email: string) {
  const res = await call(app, 'POST', '/api/v1/auth/register', undefined, {
    email,
    password: 'Password123!Secure',
    dateOfBirth: '1990-05-17',
    fullName: email.split('@')[0],
    role: 'recruiter',
  });
  expect(res.status).toBe(201);
  return { token: res.body.token as string, id: res.body.user.id as string };
}

describe('Talent pool organization resolution (GAP-229)', () => {
  let app: FastifyInstance;
  let multi: { token: string; id: string };
  let single: { token: string; id: string };
  let mixed: { token: string; id: string };
  let orgA: string;
  let orgB: string;
  let orgSolo: string;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/talentsphere_test',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '1000',
    } as never);
    await app.ready();

    multi = await register(app, 'multi.owner@pools.test');
    single = await register(app, 'single.owner@pools.test');
    mixed = await register(app, 'mixed.member@pools.test');

    const mk = async (token: string, name: string, slug: string) => {
      const r = await call(app, 'POST', '/api/v1/organizations', token, { name, slug });
      expect(r.status).toBe(201);
      return r.body.organization.id as string;
    };
    orgA = await mk(multi.token, 'Pools Alpha', 'pools-alpha');
    orgB = await mk(multi.token, 'Pools Beta', 'pools-beta');
    orgSolo = await mk(single.token, 'Pools Solo', 'pools-solo');

    // `mixed` is a plain member of Alpha (no review_candidates) and a recruiter at Beta.
    const asMember = await call(app, 'POST', `/api/v1/organizations/${orgA}/members`, multi.token, {
      userId: mixed.id,
      role: 'member',
    });
    expect(asMember.status).toBe(201);
    const asRecruiter = await call(
      app,
      'POST',
      `/api/v1/organizations/${orgB}/members`,
      multi.token,
      { userId: mixed.id, role: 'recruiter' }
    );
    expect(asRecruiter.status).toBe(201);
  });
  afterAll(() => app.close());

  const createPool = (token: string, orgId?: string) =>
    call(app, 'POST', '/api/v1/recruiter/talent-pools', token, {
      ...(orgId ? { orgId } : {}),
      name: 'Platform engineers',
    });
  const listPools = (token: string, orgId?: string) =>
    call(app, 'GET', `/api/v1/recruiter/talent-pools${orgId ? `?orgId=${orgId}` : ''}`, token);

  it('asks a person who manages pools in several organizations to name one', async () => {
    const create = await createPool(multi.token);
    expect(create.status).toBe(422);
    expect(create.body.error.code).toBe('VALIDATION_FAILED');
    expect((await listPools(multi.token)).status).toBe(422);

    const named = await createPool(multi.token, orgB);
    expect(named.status).toBe(201);
    expect(named.body.pool.orgId).toBe(orgB);
    expect((await listPools(multi.token, orgB)).status).toBe(200);
  });

  it('still defaults to the only organization a person manages pools in', async () => {
    const create = await createPool(single.token);
    expect(create.status).toBe(201);
    expect(create.body.pool.orgId).toBe(orgSolo);
    const list = await listPools(single.token);
    expect(list.status).toBe(200);
    expect(list.body.pools.map((p: Json) => p.orgId)).toEqual([orgSolo]);
  });

  it('does not let a plain member act through the organization where they hold no pool permission', async () => {
    // Naming the organization was already refused; omitting it must be too.
    expect((await createPool(mixed.token, orgA)).status).toBe(403);
    expect((await listPools(mixed.token, orgA)).status).toBe(403);

    // Alpha is their first membership but grants nothing, so the request resolves
    // to Beta, the only organization where they can manage pools.
    const create = await createPool(mixed.token);
    expect(create.status).toBe(201);
    expect(create.body.pool.orgId).toBe(orgB);
    expect((await listPools(mixed.token)).status).toBe(200);
  });
});

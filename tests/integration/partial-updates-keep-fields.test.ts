/**
 * A PATCH that names one field must leave every other field alone (GAP-235,
 * zod 4). Zod 4 applies defaults inside `.partial()`, which would have reset a
 * private project to public and a resume to its default template and no
 * evidence on any title-only edit.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

describe('A partial update leaves the fields it does not name unchanged', () => {
  let app: FastifyInstance;
  let token: string;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://x@localhost/x',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '1000',
    } as never);
    await app.ready();
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'partial.updates@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Partial Updates',
        role: 'candidate',
      },
    });
    expect(res.statusCode).toBe(201);
    token = JSON.parse(res.body).token;
  });
  afterAll(() => app.close());

  const call = (method: 'POST' | 'PATCH' | 'GET', url: string, payload?: object) =>
    app.inject({ method, url, headers: { authorization: `Bearer ${token}` }, payload });

  it('keeps a private project private and its other settings when only the title changes', async () => {
    const created = await call('POST', '/api/v1/portfolio/projects', {
      title: 'Private prototype',
      description: 'A prototype that is not ready to be shown to anyone.',
      visibility: 'private',
      featured: true,
      orderIndex: 3,
    });
    expect(created.statusCode).toBe(201);
    const id = created.json().project.id as string;

    const patched = await call('PATCH', `/api/v1/portfolio/projects/${id}`, {
      title: 'Renamed prototype',
    });
    expect(patched.statusCode).toBe(200);

    const read = await call('GET', `/api/v1/portfolio/projects/${id}`);
    expect(read.json().project).toMatchObject({
      title: 'Renamed prototype',
      visibility: 'private',
      featured: true,
      orderIndex: 3,
    });
  });

  it('keeps a resume template, primary flag and evidence links when only the title changes', async () => {
    const evidenceId = '00000000-0000-0000-0000-000000000001';
    const created = await call('POST', '/api/v1/resumes', {
      title: 'Original title',
      template: 'executive',
      isPrimary: true,
      evidenceIds: [evidenceId],
    });
    expect(created.statusCode).toBe(201);
    const id = created.json().resume.id as string;

    const patched = await call('PATCH', `/api/v1/resumes/${id}`, { title: 'Renamed resume' });
    expect(patched.statusCode).toBe(200);

    const read = await call('GET', `/api/v1/resumes/${id}`);
    expect(read.json().resume).toMatchObject({
      title: 'Renamed resume',
      template: 'executive',
      isPrimary: true,
      evidenceIds: [evidenceId],
    });
  });
});

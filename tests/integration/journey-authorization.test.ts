/**
 * Who may do what on the way from application to hire (J-02, T-105).
 *
 * One table: every read and write of the journey, tried by everyone it does
 * not belong to. A refusal must also leave nothing changed, which the last
 * test checks by reading the records back as their owners. Another person's
 * application answers exactly like one that does not exist (GAP-291).
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
const PEOPLE = {
  casey: 'candidate',
  stranger: 'candidate',
  recruiter: 'recruiter',
  colleague: 'recruiter',
  outsider: 'recruiter',
} as const;
type Person = keyof typeof PEOPLE;

describe('J-02 authorization: apply, review, talk, offer, hire', () => {
  let app: FastifyInstance;
  const tokens = {} as Record<Person, string>;
  const users = {} as Record<Person, string>;
  const profiles = {} as Record<Person, string>;
  const ids: Record<string, string> = {};

  const call = async (method: Method, url: string, who?: Person, payload?: unknown) => {
    const res = await app.inject({
      method,
      url: url.replace(/:(\w+)/g, (_, key: string) => ids[key]),
      headers: who ? { authorization: `Bearer ${tokens[who]}` } : {},
      payload: payload as never,
    });
    return { status: res.statusCode, body: res.body ? JSON.parse(res.body) : {} };
  };
  const ok = async (...args: Parameters<typeof call>) => {
    const res = await call(...args);
    expect(res.status, `${args[0]} ${args[1]} as ${args[2]}`).toBeLessThan(300);
    return res.body;
  };
  const move = (who: Person | undefined, targetState: string) =>
    call('POST', '/api/v1/applications/:application/transition', who, {
      applicationId: ids.application,
      targetState,
    });

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0' });
    await app.ready();
    for (const [who, role] of Object.entries(PEOPLE) as [Person, string][]) {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: `${who}@journey.example`,
          password: 'Password123!Secure',
          dateOfBirth: '1990-05-17',
          fullName: who,
          role,
        },
      });
      expect(res.statusCode).toBe(201);
      const body = JSON.parse(res.body);
      tokens[who] = body.token;
      users[who] = body.user.id;
      profiles[who] = body.profile.id;
    }
    const newOrg = async (who: Person, slug: string) =>
      (await ok('POST', '/api/v1/organizations', who, { name: slug, slug })).organization.id;
    const newJob = async (orgId: string) =>
      (
        await ok('POST', '/api/v1/jobs', 'recruiter', {
          orgId,
          title: 'Platform Engineer',
          description: 'Run the deployment platform.',
          location: 'Remote',
          salaryMinMinor: 5_000_000,
          salaryMaxMinor: 7_000_000,
        })
      ).job.id;
    ids.org = await newOrg('recruiter', 'journey-labs');
    // The outsider owns another company, so only the tenant boundary stops them.
    await newOrg('outsider', 'other-labs');
    await ok('POST', '/api/v1/organizations/:org/members', 'recruiter', {
      userId: users.colleague,
      role: 'member',
    });
    ids.draftJob = await newJob(ids.org);
    ids.job = await newJob(ids.org);
    await ok('PATCH', '/api/v1/jobs/:job/status', 'recruiter', { status: 'published' });
    ids.openJob = await newJob(ids.org);
    await ok('PATCH', '/api/v1/jobs/:openJob/status', 'recruiter', { status: 'published' });
    await ok('PUT', '/api/v1/jobs/:openJob/draft', 'casey', { coverLetter: 'Private note.' });
    ids.application = (
      await ok('POST', '/api/v1/jobs/:job/apply', 'casey', { coverLetter: 'Please read this.' })
    ).application.id;
    ids.thread = (
      await ok('POST', '/api/v1/threads', 'recruiter', {
        recipientId: profiles.casey,
        initialMessage: 'Are you free on Thursday?',
      })
    ).thread.id;
  });

  afterAll(async () => {
    await app.close();
  });

  const job = { title: 'Taken over', description: 'Not theirs to post.', location: 'Remote' };
  // [what, method, url, payload, who is refused and with which status]
  const CASES: [string, Method, string, unknown, Partial<Record<Person | 'nobody', number>>][] = [
    [
      'read an unpublished job',
      'GET',
      '/api/v1/jobs/:draftJob',
      undefined,
      { nobody: 404, casey: 404, outsider: 404 },
    ],
    [
      'post a job for the company',
      'POST',
      '/api/v1/jobs',
      () => ({ ...job, orgId: ids.org }),
      { nobody: 401, casey: 403, colleague: 403, outsider: 403 },
    ],
    [
      'publish, pause or close a job',
      'PATCH',
      '/api/v1/jobs/:job/status',
      { status: 'closed' },
      { nobody: 401, casey: 403, colleague: 403, outsider: 403 },
    ],
    ['apply', 'POST', '/api/v1/jobs/:openJob/apply', {}, { nobody: 401, outsider: 403 }],
    [
      'read a saved application note',
      'GET',
      '/api/v1/jobs/:openJob/draft',
      undefined,
      { nobody: 401, stranger: 404, recruiter: 404 },
    ],
    [
      'discard a saved application note',
      'DELETE',
      '/api/v1/jobs/:openJob/draft',
      undefined,
      { nobody: 401, stranger: 404, recruiter: 404 },
    ],
    [
      'save an application note as a recruiter',
      'PUT',
      '/api/v1/jobs/:openJob/draft',
      { coverLetter: 'Mine now.' },
      { nobody: 401, recruiter: 403 },
    ],
    [
      'list the applicants',
      'GET',
      '/api/v1/jobs/:job/applications',
      undefined,
      { nobody: 401, casey: 403, stranger: 403, colleague: 403, outsider: 403 },
    ],
    [
      'read an application',
      'GET',
      '/api/v1/applications/:application',
      undefined,
      { nobody: 401, stranger: 404, colleague: 404, outsider: 404 },
    ],
    [
      'read the conversation',
      'GET',
      '/api/v1/threads/:thread',
      undefined,
      { nobody: 401, stranger: 403, colleague: 403, outsider: 403 },
    ],
    [
      'write in the conversation',
      'POST',
      '/api/v1/threads/:thread/messages',
      { content: 'Let me in.' },
      { nobody: 401, stranger: 403, colleague: 403, outsider: 403 },
    ],
    ['list their applications', 'GET', '/api/v1/applications/my', undefined, { nobody: 401 }],
    ['read their notices', 'GET', '/api/v1/notifications', undefined, { nobody: 401 }],
    ['list their conversations', 'GET', '/api/v1/threads', undefined, { nobody: 401 }],
  ];
  const rows = CASES.flatMap(([what, method, url, payload, refused]) =>
    Object.entries(refused).map(([who, status]) => ({ who, what, method, url, payload, status }))
  );
  it.each(rows)('$who cannot $what ($status)', async ({ who, method, url, payload, status }) => {
    const body = typeof payload === 'function' ? payload() : payload;
    const res = await call(method, url, who === 'nobody' ? undefined : (who as Person), body);
    expect(res.status).toBe(status);
  });

  // The whole path is walked once; at every stop everyone else tries every next step.
  it('only the hiring team moves an application, and only the applicant withdraws it', async () => {
    const steps = ['in_review', 'shortlisted', 'interviewing', 'offered'];
    for (const next of steps) {
      for (const who of ['stranger', 'colleague', 'outsider'] as const) {
        for (const target of [next, 'rejected', 'withdrawn']) {
          expect((await move(who, target)).status, `${who} to ${target}`).toBe(404);
        }
      }
      expect((await move(undefined, next)).status).toBe(401);
      // The applicant cannot promote or reject themselves, nor accept before an offer.
      for (const target of [next, 'rejected', 'hired']) {
        expect([403, 422], `applicant to ${target}`).toContain(
          (await move('casey', target)).status
        );
      }
      expect((await move('recruiter', 'withdrawn')).status, 'recruiter to withdrawn').toBe(403);
      expect((await move('recruiter', next)).status).toBe(200);
    }
    for (const who of ['stranger', 'colleague', 'outsider'] as const) {
      expect((await move(who, 'hired')).status).toBe(404);
    }
    expect((await move('casey', 'hired')).status).toBe(200);
  });

  it('refuses a move whose body names another application (GAP-308)', async () => {
    const res = await call('POST', '/api/v1/applications/:application/transition', 'recruiter', {
      applicationId: '3f8c2a54-7d1e-4b6a-9c0f-1a2b3c4d5e6f',
      targetState: 'rejected',
    });
    expect(res.status).toBe(422);
    expect(res.body.error.message).toContain('is not the application in the address');
  });

  it('answers a stranger alike for a real application and one that does not exist (GAP-291)', async () => {
    const unknown = '3f8c2a54-7d1e-4b6a-9c0f-1a2b3c4d5e6f';
    for (const [method, path] of [
      ['GET', ''],
      ['POST', '/transition'],
    ] as const) {
      const [real, missing] = await Promise.all(
        [ids.application, unknown].map(async (id) => {
          const res = await call(
            method,
            `/api/v1/applications/${id}${path}`,
            'stranger',
            method === 'POST' ? { applicationId: id, targetState: 'withdrawn' } : undefined
          );
          const { code, message } = res.body.error;
          return { status: res.status, code, message: message.replace(id, 'ID') };
        })
      );
      expect(real).toEqual(missing);
      expect(real.status).toBe(404);
    }
  });

  it('shows other people nothing of it, and the refusals above changed nothing', async () => {
    for (const who of ['stranger', 'colleague', 'outsider'] as const) {
      expect((await ok('GET', '/api/v1/applications/my', who)).applications).toEqual([]);
      expect((await ok('GET', '/api/v1/threads', who)).threads).toEqual([]);
      expect((await ok('GET', '/api/v1/notifications', who)).notifications).toEqual([]);
    }
    expect((await ok('GET', '/api/v1/jobs/:job', 'casey')).job.status).toBe('published');
    expect((await ok('GET', '/api/v1/jobs/:openJob/draft', 'casey')).draft).toMatchObject({
      coverLetter: 'Private note.',
      version: 1,
    });
    const mine = (await ok('GET', '/api/v1/applications/my', 'casey')).applications;
    expect(mine).toHaveLength(1);
    expect(mine[0]).toMatchObject({ id: ids.application, status: 'hired' });
    expect(
      (await ok('GET', '/api/v1/jobs/:openJob/applications', 'recruiter')).applications
    ).toEqual([]);
    const thread = await ok('GET', '/api/v1/threads/:thread', 'recruiter');
    expect(JSON.stringify(thread)).not.toContain('Let me in.');
  });
});

/**
 * Object-level authorization sweep (GAP-231). A candidate and a company each
 * own real records. A stranger with a valid session (another candidate, and a
 * recruiter with a company of their own) sends a valid request for each of
 * them and must get 403 or 404; the owner then sends the same request and must
 * not. Every route outside the parked features that takes an id from the path
 * and requires a session is either driven here or listed in NOT_OWNED with a
 * reason, so a new one fails this file.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';

/** Routes with an id in the path where "someone else's record" has no meaning. */
const NOT_OWNED: Record<string, string> = {
  'GET /api/v1/imports/templates/:source': 'the same template for everyone',
  'GET /api/v1/jobs/:id/match': "compares a published job with the caller's own profile",
  'POST /api/v1/jobs/:id/apply': "creates the caller's own application",
  'POST /api/v1/jobs/:id/save': "the caller's own bookmark",
  'DELETE /api/v1/jobs/:id/save': "the caller's own bookmark",
  'PUT /api/v1/jobs/:jobId/draft': "the caller's own draft, found by their session",
  'GET /api/v1/jobs/:jobId/draft': "the caller's own draft, found by their session",
  'DELETE /api/v1/jobs/:jobId/draft': "the caller's own draft, found by their session",
  'POST /api/v1/jobs/:jobId/draft/restore': "the caller's own draft, found by their session",
  'POST /api/v1/skills/:skillId/reverify': "the caller's own record of a shared skill",
  'POST /api/v1/challenges/:id/start-session': "the caller's own session",
  'POST /api/v1/challenges/:id/submit': "the caller's own submission",
  'POST /api/v1/courses/:id/enroll': "the caller's own enrolment",
  'GET /api/v1/courses/:id/progress': "the caller's own progress",
  'POST /api/v1/lessons/:id/complete': "the caller's own progress",
  'PATCH /api/v1/admin/users/:id/status': 'platform admin only: route-authz-sweep.test.ts',
  'PATCH /api/v1/admin/users/:id/roles': 'platform admin only: route-authz-sweep.test.ts',
  'PUT /api/v1/admin/feature-flags/:key': 'platform admin only: route-authz-sweep.test.ts',
  'PATCH /api/v1/moderation/reports/:id/status': 'moderators only: route-authz-sweep.test.ts',
  'POST /api/v1/moderation/reports/:id/resolve': 'moderators only: route-authz-sweep.test.ts',
  'POST /api/v1/moderation/appeals/:id/review': 'moderators only: route-authz-sweep.test.ts',
  'POST /api/v1/evidence/:id/verify':
    'never the owner; who may is tested in tests/integration/evidence-skills.test.ts',
  'POST /api/v1/evidence/:id/dispute':
    'never the owner; who may is tested in tests/integration/evidence-skills.test.ts',
  'POST /api/v1/moderation/reports/:id/appeal':
    'needs a decided case: tests/integration/moderation.test.ts',
  'POST /api/v1/certificates/:certificateNumber/revoke':
    'needs a finished course: tests/integration/lms-courses.test.ts',
};

const ID = /[0-9a-f]{8}-[0-9a-f-]{27}/;

interface Person {
  token: string;
  user: { id: string };
  profile: { id: string };
}
interface Case {
  /** The route as registered. */
  route: string;
  url: string;
  owner: Person;
  body?: object;
}

describe('SEC: a stranger never reaches a record through its id (GAP-231)', () => {
  let app: FastifyInstance;
  let strangers: Array<[string, Person]>;
  const cases: Case[] = [];

  const send = (method: string, url: string, person: Person, body?: object) =>
    app.inject({
      method: method as never,
      url: `/api/v1${url}`,
      headers: { authorization: `Bearer ${person.token}` },
      ...(body ? { payload: body } : {}),
    });
  const make = async (url: string, person: Person, body: object) => {
    const res = await send('POST', url, person, body);
    expect(res.statusCode, `POST ${url}: ${res.body}`).toBeLessThan(300);
    return res.json();
  };
  const register = async (name: string, role: 'candidate' | 'recruiter'): Promise<Person> => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `${name}@owners.example`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: name,
        role,
      },
    });
    expect(res.statusCode, res.body).toBe(201);
    return res.json();
  };
  const company = async (person: Person, slug: string) =>
    (
      await make('/organizations', person, {
        name: slug,
        slug,
        website: `https://${slug}.example`,
      })
    ).organization.id as string;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      LOG_LEVEL: 'fatal',
      RATE_LIMIT_MAX_REQUESTS: '100000',
      AUTH_RATE_LIMIT_MAX_REQUESTS: '100000',
    } as never);
    const casey = await register('casey', 'candidate');
    const rita = await register('rita', 'recruiter');
    const mallory = await register('mallory', 'candidate');
    const rival = await register('rival', 'recruiter');
    const colleague = await register('colleague', 'recruiter');
    await company(rival, 'rival-co');
    strangers = [
      ['candidate', mallory],
      ['recruiter of another company', rival],
    ];

    // The company's records.
    const org = await company(rita, 'contoso');
    await make(`/organizations/${org}/members`, rita, { userId: colleague.user.id });
    const newJob = async (title: string) =>
      (
        await make('/jobs', rita, {
          orgId: org,
          title,
          description: 'Run the production platform with a small team.',
          location: 'Berlin',
          salaryMinMinor: 5_000_000,
          salaryMaxMinor: 7_000_000,
        })
      ).job.id as string;
    const draftJob = await newJob('Unpublished role');
    const job = await newJob('Platform engineer');
    const publish = async (id: string) => {
      for (const status of ['pending_approval', 'approved', 'published']) {
        await send('PATCH', `/jobs/${id}/status`, rita, { status });
      }
    };
    await publish(job);

    // The candidate's records.
    const evidence = (
      await make('/evidence', casey, {
        type: 'project',
        title: 'Deploy pipeline',
        description: 'Blue/green rollout with automated rollback.',
        source: 'github',
        provenance: 'https://example.com/repo',
        recencyDate: '2026-06-01',
      })
    ).evidence.id as string;
    const role = (
      await make('/candidates/work-history', casey, {
        companyName: 'Contoso',
        title: 'Engineer',
        startDate: '2021-01-01',
        isCurrent: true,
      })
    ).workHistory.id as string;
    const resume = (
      await make('/resumes', casey, {
        title: 'Backend',
        template: 'technical',
        headline: 'Backend engineer',
        contactEmail: 'casey@owners.example',
      })
    ).resume.id as string;
    const resumeExport = (await make(`/resumes/${resume}/export`, casey, { format: 'markdown' }))
      .export.id as string;
    const project = (
      await make('/portfolio/projects', casey, {
        title: 'Private tool',
        description: 'A tool that only its owner may see.',
        visibility: 'private',
      })
    ).project.id as string;
    const importOf = async (title: string) =>
      (
        await make('/imports', casey, {
          source: 'csv_positions',
          content: `company,title,start_date\nAcme,${title},2021-04\n`,
        })
      ).import.id as string;
    const batch = await importOf('Engineer');
    const batchToDelete = await importOf('Analyst');
    const search = (await make('/jobs/saved-searches', casey, { title: 'Berlin jobs' })).savedSearch
      .id as string;
    const application = (
      await make(`/jobs/${job}/apply`, casey, { coverLetter: 'Six years of platforms.' })
    ).application.id as string;
    const thread = (
      await make('/threads', rita, {
        recipientId: casey.profile.id,
        subject: 'Platform role',
        initialMessage: 'Are you free on Thursday?',
      })
    ).thread.id as string;
    const report = (
      await make('/moderation/reports', casey, {
        targetType: 'user',
        targetId: mallory.user.id,
        reason: 'harassment',
      })
    ).report.id as string;
    const uploaded = await app.inject({
      method: 'POST',
      url: '/api/v1/files?purpose=resume&name=cv.pdf',
      headers: { authorization: `Bearer ${casey.token}`, 'content-type': 'application/pdf' },
      payload: Buffer.from('%PDF-1.7\n% a tiny resume\n'),
    });
    expect(uploaded.statusCode, uploaded.body).toBe(201);
    const file = uploaded.json().file.id as string;

    // Two instructors, so that the role alone does not open the other's course.
    const ina = await register('ina', 'candidate');
    const admin = createSessionToken(crypto.randomUUID(), 'ops@owners.example', ['platform_admin']);
    for (const [person, roles] of [
      [ina, ['candidate', 'instructor']],
      [rival, ['recruiter', 'instructor']],
    ] as const) {
      const granted = await send(
        'PATCH',
        `/admin/users/${person.user.id}/roles`,
        { ...person, token: admin },
        { roles }
      );
      expect(granted.statusCode, granted.body).toBe(200);
    }
    const course = (
      await make('/courses', ina, {
        title: 'Platform basics',
        slug: 'platform-basics',
        description: 'How a small platform team works.',
      })
    ).course.id as string;
    const module = (
      await make(`/courses/${course}/modules`, ina, { title: 'Module one', orderIndex: 0 })
    ).module.id as string;

    // With the lesson added below, the three that a course needs before it is published.
    for (const orderIndex of [0, 1]) {
      await make(`/modules/${module}/lessons`, ina, {
        title: `Lesson ${orderIndex + 1}`,
        contentBody: 'What the team owns.',
        orderIndex,
      });
    }

    // Raised when a job that matches the saved search is published.
    await publish(await newJob('Second platform engineer'));
    const alerts = (await send('GET', '/jobs/alerts', casey)).json().alerts as { id: string }[];
    expect(alerts.length).toBeGreaterThan(0);

    const add = (route: string, url: string, owner: Person, body?: object) =>
      cases.push({ route: route.replace(' ', ' /api/v1'), url, owner, body });

    add('GET /files/:id/url', `/files/${file}/url`, casey);
    add('POST /evidence/:id/revoke', `/evidence/${evidence}/revoke`, casey, {
      reason: 'No longer accurate.',
    });
    add('GET /organizations/:id/jobs', `/organizations/${org}/jobs`, rita);
    add('POST /organizations/:id/members', `/organizations/${org}/members`, rita, {
      userId: mallory.user.id,
      role: 'member',
    });
    add('GET /organizations/:id/members', `/organizations/${org}/members`, rita);
    add(
      'PATCH /organizations/:id/members/:userId',
      `/organizations/${org}/members/${colleague.user.id}`,
      rita,
      { role: 'hiring_manager' }
    );
    add(
      'DELETE /organizations/:id/members/:userId',
      `/organizations/${org}/members/${colleague.user.id}`,
      rita
    );
    add('PATCH /jobs/:id/status', `/jobs/${draftJob}/status`, rita, { status: 'archived' });
    add('GET /jobs/:id/applications', `/jobs/${job}/applications`, rita);
    add('GET /applications/:id', `/applications/${application}`, casey);
    add('POST /applications/:id/transition', `/applications/${application}/transition`, rita, {
      applicationId: application,
      targetState: 'in_review',
    });
    add('GET /imports/:id', `/imports/${batch}`, casey);
    add('POST /imports/:id/commit', `/imports/${batch}/commit`, casey, { accept: [] });
    add('POST /imports/:id/undo', `/imports/${batch}/undo`, casey);
    add('DELETE /imports/:id', `/imports/${batchToDelete}`, casey);
    add(
      'GET /candidates/:candidateProfileId/skills/freshness',
      `/candidates/${casey.profile.id}/skills/freshness`,
      casey
    );
    add('GET /threads/:id', `/threads/${thread}`, casey);
    add('POST /threads/:id/messages', `/threads/${thread}/messages`, casey, {
      content: 'Thursday works.',
    });
    add('POST /threads/:id/read', `/threads/${thread}/read`, casey);
    add('GET /resumes/:id', `/resumes/${resume}`, casey);
    add('PATCH /resumes/:id', `/resumes/${resume}`, casey, { title: 'Renamed' });
    add('POST /resumes/:id/export', `/resumes/${resume}/export`, casey, { format: 'json' });
    add('GET /resumes/:id/exports', `/resumes/${resume}/exports`, casey);
    add('DELETE /resumes/exports/:exportId', `/resumes/exports/${resumeExport}`, casey);
    add('DELETE /resumes/:id', `/resumes/${resume}`, casey);
    add('PATCH /portfolio/projects/:id', `/portfolio/projects/${project}`, casey, {
      title: 'Renamed tool',
    });
    add('DELETE /portfolio/projects/:id', `/portfolio/projects/${project}`, casey);
    add('GET /moderation/reports/:id', `/moderation/reports/${report}`, casey);
    add('GET /jobs/saved-searches/:id', `/jobs/saved-searches/${search}`, casey);
    add('PATCH /jobs/saved-searches/:id', `/jobs/saved-searches/${search}`, casey, {
      title: 'Renamed search',
    });
    add('POST /jobs/saved-searches/:id/run', `/jobs/saved-searches/${search}/run`, casey);
    add('DELETE /jobs/saved-searches/:id', `/jobs/saved-searches/${search}`, casey);
    add(
      'POST /candidates/work-history/:id/verify-email',
      `/candidates/work-history/${role}/verify-email`,
      casey,
      { corporateEmail: 'casey@contoso.example' }
    );
    add(
      'POST /candidates/work-history/:id/references/request',
      `/candidates/work-history/${role}/references/request`,
      casey,
      { refereeName: 'Morgan', refereeEmail: 'morgan@contoso.example', relationship: 'peer' }
    );
    add('DELETE /candidates/work-history/:id', `/candidates/work-history/${role}`, casey);
    add('PATCH /jobs/alerts/:id/read', `/jobs/alerts/${alerts[0].id}/read`, casey);
    add('POST /courses/:id/modules', `/courses/${course}/modules`, ina, {
      title: 'Module two',
      orderIndex: 1,
    });
    add('POST /modules/:id/lessons', `/modules/${module}/lessons`, ina, {
      title: 'Lesson three',
      contentBody: 'What the team owns.',
      orderIndex: 2,
    });
    add('POST /courses/:id/publish', `/courses/${course}/publish`, ina);
    add('DELETE /files/:id', `/files/${file}`, casey);
  });

  afterAll(async () => {
    await app.close();
  });

  it('drives every route that takes an id and requires a session, or says why not', () => {
    const doc = readFileSync('docs/engineering/API_CONTRACTS.md', 'utf8');
    // route-authz-sweep.test.ts holds this table equal to the live router.
    const wanted = [...doc.matchAll(/^\| `([A-Z]+ \/api\/v1\/[^`]*:[^`]*)` \| ([^|]+) \|/gm)]
      .filter(([, , access]) => !/^(public|link token)\b|\bparked\b/.test(access))
      .map(([, route]) => route);
    expect(wanted.length).toBeGreaterThan(50);
    const covered = [...cases.map((c) => c.route), ...Object.keys(NOT_OWNED)];
    expect(wanted.filter((route) => !covered.includes(route)).sort()).toEqual([]);
    expect(covered.filter((route) => !wanted.includes(route)).sort()).toEqual([]);
    expect(new Set(covered).size).toBe(covered.length);
  });

  it('refuses strangers with 403 or 404, and lets the owner through', async () => {
    const failures: string[] = [];
    for (const { route, url, body } of cases) {
      const method = route.split(' ')[0];
      for (const [who, stranger] of strangers) {
        const res = await send(method, url, stranger, body);
        if (![403, 404].includes(res.statusCode)) {
          failures.push(`${route} [${who}] -> ${res.statusCode} ${res.body.slice(0, 120)}`);
        }
      }
    }
    // The control: the same requests, so a wrong id cannot pass as a refusal.
    for (const { route, url, owner, body } of cases) {
      const res = await send(route.split(' ')[0], url, owner, body);
      if (res.statusCode >= 400) {
        failures.push(`${route} [owner] -> ${res.statusCode} ${res.body.slice(0, 160)}`);
      }
    }
    expect(failures).toEqual([]);
  });

  it('answers a stranger the same for a record that exists and one that does not', async () => {
    const differing: string[] = [];
    for (const { route, url } of cases.filter((c) => c.route.startsWith('GET '))) {
      const real = await send('GET', url, strangers[0][1]);
      if (real.statusCode !== 404) continue;
      const other = url.replace(ID, crypto.randomUUID());
      const missing = await send('GET', other, strangers[0][1]);
      // Some messages repeat the id that was asked for.
      const said = [real, missing].map((r) => r.json().error?.message?.replace(ID, 'ID'));
      if (missing.statusCode !== 404 || said[0] !== said[1]) differing.push(route);
    }
    expect(differing).toEqual([]);
  });
});

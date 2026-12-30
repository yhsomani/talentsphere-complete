/**
 * Regression tests for the 2026-12-22 security audit findings Q1-01, Q1-02,
 * Q1-04, Q1-10, Q1-17 and C1-01.
 */
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';
// The API runs on the built domain package; spy on the class it instantiates.
import { MemoryJobStore } from '../../packages/domain/dist/index.js';

type Json = Record<string, any>;
interface Person {
  token: string;
  user: { id: string };
  profile: { id: string };
}

let app: FastifyInstance;
let seq = 0;

async function call(
  method: 'GET' | 'POST' | 'PATCH' | 'PUT',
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

async function register(role = 'candidate'): Promise<Person> {
  const email = `sec.fix.${++seq}@example.org`;
  const res = await call('POST', '/api/v1/auth/register', undefined, {
    email,
    password: 'a-long-enough-passphrase',
    dateOfBirth: '1990-05-17',
    fullName: `Person ${seq}`,
    role,
  });
  expect(res.status).toBe(201);
  return res.body as Person;
}

async function hiringSetup(name: string, website?: string) {
  const recruiter = await register('recruiter');
  const org = await call('POST', '/api/v1/organizations', recruiter.token, {
    name,
    slug: `sec-${++seq}`,
    website,
  });
  expect(org.status).toBe(201);
  const job = await call('POST', '/api/v1/jobs', recruiter.token, {
    orgId: org.body.organization.id,
    title: 'Platform Engineer',
    description: 'Own the deployment platform.',
    location: 'Remote',
    salaryMinMinor: 5_000_000,
    salaryMaxMinor: 7_000_000,
  });
  const jobId = job.body.job.id as string;
  await call('PATCH', `/api/v1/jobs/${jobId}/status`, recruiter.token, { status: 'published' });
  return { recruiter, jobId, orgId: org.body.organization.id as string };
}

const staff = (id: string, roles: string[]) => ({
  id,
  token: createSessionToken(id, `${id}@staff.invalid`, roles as never, 3600),
});

beforeAll(async () => {
  app = await buildApp({
    NODE_ENV: 'test',
    LOG_LEVEL: 'error',
    RATE_LIMIT_MAX_REQUESTS: '100000',
    AUTH_RATE_LIMIT_MAX_REQUESTS: '1000',
  } as never);
  await app.ready();
});
afterAll(() => app.close());

describe('Q1-01: the data export never carries the hiring team’s private note (BR-19)', () => {
  it('strips rejectionReason from the candidate’s exported applications', async () => {
    const { recruiter, jobId } = await hiringSetup('Export Co');
    const candidate = await register();
    const applied = await call('POST', `/api/v1/jobs/${jobId}/apply`, candidate.token, {});
    const id = applied.body.application.id;
    for (const targetState of ['in_review', 'rejected']) {
      const moved = await call('POST', `/api/v1/applications/${id}/transition`, recruiter.token, {
        applicationId: id,
        targetState,
        ...(targetState === 'rejected' ? { reason: 'INTERNAL weak in the panel' } : {}),
      });
      expect(moved.status).toBe(200);
    }
    const exported = await call('POST', '/api/v1/settings/export', candidate.token, {
      format: 'json',
    });
    expect(exported.status).toBe(200);
    expect(exported.body.data.applications).toHaveLength(1);
    expect(JSON.stringify(exported.body)).not.toContain('INTERNAL');
    expect(exported.body.data.applications[0]).not.toHaveProperty('rejectionReason');
  });
});

describe('C1-01: allowDirectMessages is enforced', () => {
  const prefer = (who: Person, allowDirectMessages: string) =>
    call('PATCH', '/api/v1/settings', who.token, { allowDirectMessages });
  const start = (from: Person, to: Person) =>
    call('POST', '/api/v1/threads', from.token, {
      recipientId: to.profile.id,
      initialMessage: 'Hello',
    });
  const reply = (from: Person, threadId: string) =>
    call('POST', `/api/v1/threads/${threadId}/messages`, from.token, { content: 'Again' });
  async function connect(a: Person, b: Person) {
    const sent = await call('POST', '/api/v1/connections/request', a.token, {
      recipientId: b.user.id,
    });
    expect(sent.status).toBe(201);
    const accepted = await call(
      'POST',
      `/api/v1/connections/${sent.body.connection.id}/respond`,
      b.token,
      { action: 'accept' }
    );
    expect(accepted.status).toBe(200);
  }

  it('none refuses a new conversation and a message into an existing one', async () => {
    const [a, b] = [await register(), await register()];
    await connect(a, b);
    const first = await start(a, b);
    expect(first.status).toBe(201);
    expect((await prefer(b, 'none')).status).toBe(200);

    for (const res of [await start(a, b), await reply(a, first.body.thread.id)]) {
      expect(res.status).toBe(403);
      expect(res.body.error.message).toBe('This person is not accepting messages from you.');
    }
  });

  it('connections_only needs a connection that still exists', async () => {
    const [a, b] = [await register(), await register()];
    await connect(a, b);
    const thread = (await start(a, b)).body.thread.id as string;
    await prefer(b, 'connections_only');
    expect((await reply(a, thread)).status).toBe(201);

    const { recruiter, jobId } = await hiringSetup('Closed Co');
    const candidate = await register();
    const applied = await call('POST', `/api/v1/jobs/${jobId}/apply`, candidate.token, {});
    const open = (await start(recruiter, candidate)).body.thread.id as string;
    await prefer(candidate, 'connections_only');
    await call(
      'POST',
      `/api/v1/applications/${applied.body.application.id}/transition`,
      recruiter.token,
      { applicationId: applied.body.application.id, targetState: 'rejected' }
    );
    // The application is over, so the hiring team is a stranger again.
    expect((await reply(recruiter, open)).status).toBe(403);
  });

  it('an open application keeps the hiring team and the candidate able to talk', async () => {
    const { recruiter, jobId } = await hiringSetup('Open Co');
    const candidate = await register();
    await call('POST', `/api/v1/jobs/${jobId}/apply`, candidate.token, {});
    await prefer(candidate, 'none');
    await prefer(recruiter, 'none');
    const started = await start(recruiter, candidate);
    expect(started.status).toBe(201);
    expect((await reply(candidate, started.body.thread.id)).status).toBe(201);
  });
});

describe('Q1-02: a work email verifies only a domain matched to the employer', () => {
  async function role(who: Person, companyName: string, companyId?: string) {
    const res = await call('POST', '/api/v1/candidates/work-history', who.token, {
      companyName,
      companyId,
      title: 'Engineer',
      employmentType: 'full_time',
      startDate: '2022-01-01',
      isCurrent: true,
    });
    expect(res.status).toBe(201);
    return res.body.workHistory.id as string;
  }
  const ask = (who: Person, id: string, corporateEmail: string) =>
    call('POST', `/api/v1/candidates/work-history/${id}/verify-email`, who.token, {
      corporateEmail,
    });

  it('refuses a self-owned domain for a company the platform does not know', async () => {
    const who = await register();
    const id = await role(who, 'Globex Famous Corp');
    const res = await ask(who, id, 'me@mydomain.example');
    expect(res.status).toBe(422);
    expect(res.body.error.message).toContain('cannot check this email domain');
  });

  it('refuses when the organization has no website, or the named company is another one', async () => {
    const { orgId: bare } = await hiringSetup('No Site Ltd');
    const { orgId: mine } = await hiringSetup('My Shell', 'https://mydomain.example');
    const who = await register();
    for (const [name, companyId] of [
      ['No Site Ltd', bare],
      ['Globex Famous Corp', mine],
    ]) {
      const id = await role(who, name, companyId);
      expect((await ask(who, id, 'me@mydomain.example')).status).toBe(422);
    }
  });

  it('accepts the employer’s domain, matched by company name, and refuses another', async () => {
    await hiringSetup('Initech  Systems', 'https://www.initech.example');
    const who = await register();
    const id = await role(who, 'initech systems');
    expect((await ask(who, id, 'me@other.example')).status).toBe(422);
    expect((await ask(who, id, 'me@initech.example')).status).toBe(202);
  });

  it('accepts nothing when two organizations of that name claim different domains', async () => {
    await hiringSetup('Twin Name', 'https://twin.example');
    await hiringSetup('Twin Name', 'https://twin-copy.example');
    const who = await register();
    const id = await role(who, 'Twin Name');
    expect((await ask(who, id, 'me@twin-copy.example')).status).toBe(422);
  });
});

describe('Q1-04: moderators do not decide their own cases', () => {
  const modA = staff('00000000-0000-4000-a000-00000000a001', ['moderator']);
  const modB = staff('00000000-0000-4000-a000-00000000a002', ['moderator']);
  const admin1 = staff('00000000-0000-4000-a000-00000000b001', ['platform_admin']);
  const admin2 = staff('00000000-0000-4000-a000-00000000b002', ['platform_admin']);
  const admin3 = staff('00000000-0000-4000-a000-00000000b003', ['platform_admin']);

  async function report(token: string, targetId: string) {
    const res = await call('POST', '/api/v1/moderation/reports', token, {
      targetType: 'user',
      targetId,
      reason: 'spam',
    });
    expect(res.status).toBe(201);
    return res.body.report.id as string;
  }
  const move = (token: string, id: string, status: string) =>
    call('PATCH', `/api/v1/moderation/reports/${id}/status`, token, { status });
  const resolve = (token: string, id: string, action: string) =>
    call('POST', `/api/v1/moderation/reports/${id}/resolve`, token, {
      action,
      resolutionNotes: 'Reviewed the evidence.',
    });
  const appeal = async (who: Person, id: string) => {
    const res = await call('POST', `/api/v1/moderation/reports/${id}/appeal`, who.token, {
      reason: 'This decision was a mistake.',
    });
    expect(res.status).toBe(201);
    return res.body.appeal.id as string;
  };
  const review = (token: string, id: string) =>
    call('POST', `/api/v1/moderation/appeals/${id}/review`, token, {
      decision: 'upheld',
      decisionNotes: 'Reviewed again.',
    });
  async function status(who: Person) {
    const res = await call('GET', `/api/v1/admin/users?search=&limit=100`, admin1.token);
    return (res.body.users as Json[]).find((u) => u.id === who.user.id)?.status;
  }

  it('refuses to move or resolve a report the moderator filed or is the subject of', async () => {
    const other = await register();
    const own = await report(modA.token, other.user.id);
    const aboutMe = await report(other.token, modA.id);
    for (const id of [own, aboutMe]) {
      expect((await move(modA.token, id, 'dismissed')).status).toBe(403);
      expect((await move(modA.token, id, 'under_review')).status).toBe(403);
      expect((await resolve(modA.token, id, 'dismissed')).status).toBe(403);
    }
    expect((await move(modB.token, own, 'under_review')).status).toBe(200);
  });

  it('refuses the appeal to whoever resolved the report', async () => {
    const [reporter, target] = [await register(), await register()];
    const id = await report(reporter.token, target.user.id);
    await move(modA.token, id, 'under_review');
    expect((await resolve(modA.token, id, 'warning')).status).toBe(200);
    const appealId = await appeal(target, id);
    expect((await review(modA.token, appealId)).status).toBe(403);
    expect((await review(modB.token, appealId)).status).toBe(200);
  });

  it('a moderator cannot reverse a ban, directly or through another sanction', async () => {
    const [r1, r2, r3, target] = [
      await register(),
      await register(),
      await register(),
      await register(),
    ];
    const warned = await report(r1.token, target.user.id);
    await move(modA.token, warned, 'under_review');
    await resolve(modA.token, warned, 'warning');
    const warningAppeal = await appeal(target, warned);

    const banned = await report(r2.token, target.user.id);
    await move(admin1.token, banned, 'under_review');
    expect((await resolve(admin1.token, banned, 'user_banned')).status).toBe(202);
    expect((await resolve(admin2.token, banned, 'user_banned')).status).toBe(200);
    const banAppeal = await appeal(target, banned);

    expect((await review(modB.token, banAppeal)).status).toBe(403);
    expect((await review(admin2.token, banAppeal)).status).toBe(403);

    // Neither a later suspension nor an upheld appeal of the warning lifts it.
    const again = await report(r3.token, target.user.id);
    await move(modB.token, again, 'under_review');
    expect((await resolve(modB.token, again, 'user_suspended')).status).toBe(200);
    expect(await status(target)).toBe('deactivated');
    expect((await review(modB.token, warningAppeal)).status).toBe(200);
    expect(await status(target)).toBe('deactivated');

    // Another platform admin may reverse it; the suspension still stands.
    expect((await review(admin3.token, banAppeal)).status).toBe(200);
    expect(await status(target)).toBe('suspended');
  });
});

describe('Q1-10: a client cannot claim a trusted skill verification', () => {
  it('refuses trusted sources and ignores a supplied verification date', async () => {
    const who = await register();
    const skills = (await call('GET', '/api/v1/skills')).body.skills as Json[];
    const [first, second] = [skills[0].id, skills[1].id];
    for (const verificationSource of ['challenge', 'course', 'certification', 'evidence']) {
      const res = await call('POST', '/api/v1/skills/freshness', who.token, {
        skillId: first,
        verificationSource,
      });
      expect(res.status).toBe(400);
    }
    const created = await call('POST', '/api/v1/skills/freshness', who.token, {
      skillId: first,
      lastVerifiedAt: '2001-01-01T00:00:00.000Z',
    });
    expect(created.status).toBe(201);
    expect(created.body.freshness.verificationSource).toBe('self_attestation');
    expect(Date.parse(created.body.freshness.lastVerifiedAt)).toBeGreaterThan(Date.now() - 60_000);
    const re = await call('POST', `/api/v1/skills/${second}/reverify`, who.token, {
      source: 'challenge',
    });
    expect(re.status).toBe(400);
  });
});

describe('Q1-17: finished jobs, which may hold codes and tokens, are purged on the sweep', () => {
  it('runs the job retention purge with the hourly retention sweep', async () => {
    const purge = vi.spyOn(MemoryJobStore.prototype, 'purgeOlderThan');
    await (
      app as unknown as { runRetentionPurge(now: string): Promise<unknown> }
    ).runRetentionPurge('2030-01-08T00:00:00.000Z');
    expect(purge).toHaveBeenCalledWith('2030-01-01T00:00:00.000Z');
    purge.mockRestore();
  });
});

describe('ADR-051: a submitted draft restarts once no application to the job is open', () => {
  it('saves again after withdrawal, without the old content', async () => {
    const { jobId } = await hiringSetup('Draft Co');
    const who = await register();
    const save = (body: object) => call('PUT', `/api/v1/jobs/${jobId}/draft`, who.token, body);
    expect((await save({ coverLetter: 'First try' })).status).toBe(200);
    const applied = await call('POST', `/api/v1/jobs/${jobId}/apply`, who.token, {});
    const id = applied.body.application.id;
    expect((await save({ coverLetter: 'late' })).status).toBe(422);

    await call('POST', `/api/v1/applications/${id}/transition`, who.token, {
      applicationId: id,
      targetState: 'withdrawn',
    });
    const again = await save({ stepIndex: 1 });
    expect(again.status).toBe(200);
    expect(again.body.draft).toMatchObject({ isSubmitted: false, stepIndex: 1 });
    expect(again.body.draft.coverLetter).toBeUndefined();
    const read = await call('GET', `/api/v1/jobs/${jobId}/draft`, who.token);
    expect(read.status).toBe(200);
    // A new draft, so nothing of the one already sent is offered back.
    expect(read.body.versions).toHaveLength(1);
  });
});

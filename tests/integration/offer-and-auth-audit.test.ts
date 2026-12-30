import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';

// GAP-050: the candidate answers an offer (J-02 ends at "Offer accepted").
// GAP-005: password change, reset and sign-out-others leave a durable audit
// row (admin_audit_logs), written in the same transaction as the change.
describe('Offer response and durable account-security audit (GAP-050, GAP-005)', () => {
  let app: FastifyInstance;
  let recruiterToken: string;
  let candidateToken: string;
  let candidateUserId: string;
  let otherCandidateToken: string;
  const adminToken = createSessionToken(
    '00000000-0000-4000-a000-000000000098',
    'audit.reader@talentsphere.internal',
    ['platform_admin']
  );

  const register = async (email: string, role: string) => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: `User ${role}`,
        role,
      },
    });
    expect(res.statusCode).toBe(201);
    return JSON.parse(res.body);
  };
  const call = (method: 'GET' | 'POST' | 'PATCH', url: string, token: string, payload?: object) =>
    app.inject({ method, url, headers: { authorization: `Bearer ${token}` }, payload });
  const transition = (id: string, token: string, targetState: string) =>
    call('POST', `/api/v1/applications/${id}/transition`, token, {
      applicationId: id,
      targetState,
    });
  const auditEvents = async (actorId: string) => {
    const res = await call('GET', `/api/v1/admin/audit-logs?actorId=${actorId}`, adminToken);
    expect(res.statusCode).toBe(200);
    return (JSON.parse(res.body).logs as { eventName: string; targetId: string }[]).map(
      (l) => l.eventName
    );
  };

  /** A published job with one application moved to `offered`. */
  const offeredApplication = async (slug: string, token: string) => {
    const org = await call('POST', '/api/v1/organizations', recruiterToken, {
      name: `Offer Org ${slug}`,
      slug,
    });
    const orgId = JSON.parse(org.body).organization.id;
    const job = await call('POST', '/api/v1/jobs', recruiterToken, {
      orgId,
      title: `Backend Engineer ${slug}`,
      description: 'Build and run the hiring API for a growing team.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
      requiredSkillIds: [],
    });
    const jobId = JSON.parse(job.body).job.id;
    await call('PATCH', `/api/v1/jobs/${jobId}/status`, recruiterToken, { status: 'published' });
    const applied = await call('POST', `/api/v1/jobs/${jobId}/apply`, token, {
      attachedEvidenceIds: [],
    });
    expect(applied.statusCode).toBe(201);
    const id = JSON.parse(applied.body).application.id;
    for (const state of ['in_review', 'shortlisted', 'interviewing', 'offered']) {
      expect((await transition(id, recruiterToken, state)).statusCode).toBe(200);
    }
    return id as string;
  };

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0' });
    await app.ready();
    recruiterToken = (await register('offer.recruiter@example.com', 'recruiter')).token;
    const candidate = await register('offer.candidate@example.com', 'candidate');
    candidateToken = candidate.token;
    candidateUserId = candidate.user.id;
    otherCandidateToken = (await register('offer.other@example.com', 'candidate')).token;
  });

  afterAll(async () => {
    await app.close();
  });

  it('lets the candidate accept an offer and tells the hiring team', async () => {
    const id = await offeredApplication('offer-accept', candidateToken);
    const accepted = await transition(id, candidateToken, 'hired');
    expect(accepted.statusCode).toBe(200);
    expect(JSON.parse(accepted.body).application).toMatchObject({ status: 'hired' });
    expect(JSON.parse(accepted.body).application.hiredAt).toBeTruthy();

    const notices = await call('GET', '/api/v1/notifications', recruiterToken);
    const titles = (JSON.parse(notices.body).notifications as { title: string }[]).map(
      (n) => n.title
    );
    expect(titles).toContain('Offer accepted: Backend Engineer offer-accept');
  });

  it('lets the candidate decline an offer and tells the hiring team', async () => {
    const id = await offeredApplication('offer-decline', candidateToken);
    const declined = await transition(id, candidateToken, 'withdrawn');
    expect(declined.statusCode).toBe(200);
    const notices = await call('GET', '/api/v1/notifications', recruiterToken);
    const titles = (JSON.parse(notices.body).notifications as { title: string }[]).map(
      (n) => n.title
    );
    expect(titles).toContain('Offer declined: Backend Engineer offer-decline');
  });

  it('refuses an offer answer from anyone but the candidate', async () => {
    const id = await offeredApplication('offer-stranger', candidateToken);
    expect((await transition(id, otherCandidateToken, 'hired')).statusCode).toBe(404);
  });

  it('gives the candidate no other new move: no hire before an offer, no reject', async () => {
    const id = await offeredApplication('offer-limits', candidateToken);
    expect((await transition(id, candidateToken, 'rejected')).statusCode).toBe(403);

    // A second application that has only reached interviews.
    const org = await call('POST', '/api/v1/organizations', recruiterToken, {
      name: 'Offer Org early',
      slug: 'offer-early',
    });
    const job = await call('POST', '/api/v1/jobs', recruiterToken, {
      orgId: JSON.parse(org.body).organization.id,
      title: 'Backend Engineer early',
      description: 'Build and run the hiring API for a growing team.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
      requiredSkillIds: [],
    });
    const jobId = JSON.parse(job.body).job.id;
    await call('PATCH', `/api/v1/jobs/${jobId}/status`, recruiterToken, { status: 'published' });
    const applied = await call('POST', `/api/v1/jobs/${jobId}/apply`, candidateToken, {
      attachedEvidenceIds: [],
    });
    const early = JSON.parse(applied.body).application.id;
    for (const state of ['in_review', 'shortlisted', 'interviewing']) {
      await transition(early, recruiterToken, state);
    }
    const tooEarly = await transition(early, candidateToken, 'hired');
    expect(tooEarly.statusCode).toBe(422);
    expect(JSON.parse(tooEarly.body).error.message).toContain('interviewing to hired');
  });

  it('keeps the old notices: a recruiter hire tells the candidate, a plain withdrawal the team', async () => {
    const hiredId = await offeredApplication('offer-team-hire', otherCandidateToken);
    expect((await transition(hiredId, recruiterToken, 'hired')).statusCode).toBe(200);
    const candidateNotices = await call('GET', '/api/v1/notifications', otherCandidateToken);
    expect(
      (JSON.parse(candidateNotices.body).notifications as { title: string }[]).map((n) => n.title)
    ).toContain('Backend Engineer offer-team-hire: hired');

    const org = await call('POST', '/api/v1/organizations', recruiterToken, {
      name: 'Offer Org plain',
      slug: 'offer-plain',
    });
    const job = await call('POST', '/api/v1/jobs', recruiterToken, {
      orgId: JSON.parse(org.body).organization.id,
      title: 'Backend Engineer plain',
      description: 'Build and run the hiring API for a growing team.',
      location: 'Remote',
      salaryMinMinor: 5_000_000,
      salaryMaxMinor: 7_000_000,
      requiredSkillIds: [],
    });
    const jobId = JSON.parse(job.body).job.id;
    await call('PATCH', `/api/v1/jobs/${jobId}/status`, recruiterToken, { status: 'published' });
    const applied = await call('POST', `/api/v1/jobs/${jobId}/apply`, otherCandidateToken, {
      attachedEvidenceIds: [],
    });
    const id = JSON.parse(applied.body).application.id;
    expect((await transition(id, otherCandidateToken, 'withdrawn')).statusCode).toBe(200);
    const teamNotices = await call('GET', '/api/v1/notifications', recruiterToken);
    expect(
      (JSON.parse(teamNotices.body).notifications as { title: string }[]).map((n) => n.title)
    ).toContain('Application withdrawn: Backend Engineer plain');
  });

  it('audits every pipeline move durably, with no rejection reason text (CA-15)', async () => {
    const id = await offeredApplication('offer-audit', otherCandidateToken);
    expect(
      (
        await call('POST', `/api/v1/applications/${id}/transition`, recruiterToken, {
          applicationId: id,
          targetState: 'rejected',
          reason: 'Private note about the candidate',
        })
      ).statusCode
    ).toBe(200);
    const res = await call(
      'GET',
      '/api/v1/admin/audit-logs?eventName=application.status_changed&limit=100',
      adminToken
    );
    expect(res.statusCode).toBe(200);
    const moves = (
      JSON.parse(res.body).logs as {
        targetId: string;
        targetType: string;
        metadata: { fromStatus: string; toStatus: string };
      }[]
    ).filter((l) => l.targetId === id);
    expect(moves.map((m) => `${m.metadata.fromStatus}>${m.metadata.toStatus}`).sort()).toEqual(
      [
        'submitted>in_review',
        'in_review>shortlisted',
        'interviewing>offered',
        'offered>rejected',
        'shortlisted>interviewing',
      ].sort()
    );
    for (const m of moves) expect(m.targetType).toBe('application');
    expect(res.body).not.toContain('Private note about the candidate');
  });

  it('audits a password change and sign-out-others durably, without secrets', async () => {
    const changed = await call('POST', '/api/v1/auth/password', candidateToken, {
      currentPassword: 'Password123!Secure',
      newPassword: 'AnotherPassword456!',
    });
    expect(changed.statusCode).toBe(200);
    const fresh = JSON.parse(changed.body).token as string;
    expect((await call('POST', '/api/v1/auth/sign-out-others', fresh)).statusCode).toBe(200);

    const events = await auditEvents(candidateUserId);
    expect(events).toContain('auth.password_changed');
    expect(events).toContain('auth.signed_out_other_sessions');

    const raw = await call(
      'GET',
      `/api/v1/admin/audit-logs?actorId=${candidateUserId}`,
      adminToken
    );
    expect(raw.body).not.toContain('AnotherPassword456!');
    expect(raw.body).not.toContain('passwordHash');
    expect(raw.body).not.toContain('offer.candidate@example.com');
    // This candidate also answered offers above; those rows are pipeline moves.
    const securityRows = (JSON.parse(raw.body).logs as Record<string, unknown>[]).filter((row) =>
      String(row.eventName).startsWith('auth.')
    );
    expect(securityRows.length).toBeGreaterThanOrEqual(2);
    for (const row of securityRows) {
      expect(row).toMatchObject({
        actorId: candidateUserId,
        targetId: candidateUserId,
        targetType: 'user',
        metadata: {},
      });
      expect(Object.keys(row).sort()).toEqual(
        ['actorId', 'createdAt', 'eventName', 'id', 'metadata', 'targetId', 'targetType'].sort()
      );
    }
  });

  it('audits a completed password reset durably', async () => {
    const who = await register('reset.audit@example.com', 'candidate');
    await app.inject({
      method: 'POST',
      url: '/api/v1/auth/password-reset/request',
      payload: { email: 'reset.audit@example.com' },
    });
    const jobs = await app.inject({ method: 'GET', url: '/api/v1/internal/worker-jobs' });
    const job = (
      JSON.parse(jobs.body).jobs as { type: string; payload: Record<string, string> }[]
    ).find(
      (j) =>
        j.type === 'auth.password_reset_requested' && j.payload.to === 'reset.audit@example.com'
    );
    expect(job).toBeDefined();
    const confirmed = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/password-reset/confirm',
      payload: { token: job!.payload.token, newPassword: 'ResetPassword789!' },
    });
    expect(confirmed.statusCode).toBe(200);
    expect(await auditEvents(who.user.id)).toContain('auth.password_reset');
  });
});

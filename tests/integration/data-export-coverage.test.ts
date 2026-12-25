import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';

// GAP-213: the data export (GDPR Art 15 and 20) must include the durable
// personal data that erasure removes: skill freshness records and résumé
// exports. The export used to omit both.
describe('Integration: data export covers skill freshness and résumé exports (GAP-213)', () => {
  let app: FastifyInstance;
  let token: string;
  let userId: string;
  let profileId: string;
  let skillId: string;
  let resumeId: string;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/talentsphere_test',
    });
    await app.ready();

    const reg = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: `export.coverage.${Date.now()}@example.com`,
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Export Coverage Candidate',
        role: 'candidate',
      },
    });
    expect(reg.statusCode).toBe(201);
    const body = JSON.parse(reg.body);
    token = body.token;
    userId = body.user.id;
    profileId = body.profile.id;

    const skills = JSON.parse(
      (await app.inject({ method: 'GET', url: '/api/v1/skills' })).body
    ).skills;
    skillId = skills[0].id;

    const fresh = await app.inject({
      method: 'POST',
      url: '/api/v1/skills/freshness',
      headers: { authorization: `Bearer ${token}` },
      payload: { skillId },
    });
    expect(fresh.statusCode).toBe(201);

    const resume = await app.inject({
      method: 'POST',
      url: '/api/v1/resumes',
      headers: { authorization: `Bearer ${token}` },
      payload: { title: 'Export coverage résumé' },
    });
    expect(resume.statusCode).toBe(201);
    resumeId = JSON.parse(resume.body).resume.id;

    const exported = await app.inject({
      method: 'POST',
      url: `/api/v1/resumes/${resumeId}/export`,
      headers: { authorization: `Bearer ${token}` },
      payload: { format: 'markdown' },
    });
    expect(exported.statusCode).toBe(201);
  });

  afterAll(async () => {
    await app.close();
  });

  it('includes the skill freshness records the person tracks', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/export',
      headers: { authorization: `Bearer ${token}` },
      payload: { format: 'json' },
    });
    expect(res.statusCode).toBe(200);
    const { data } = JSON.parse(res.body);
    expect(data.exportMetadata.subjectId).toBe(userId);
    expect(data.skillFreshness).toHaveLength(1);
    expect(data.skillFreshness[0].skillId).toBe(skillId);
    expect(data.skillFreshness[0].candidateId).toBe(profileId);
  });

  it('includes the résumé exports made from the person’s résumés', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/export',
      headers: { authorization: `Bearer ${token}` },
      payload: { format: 'json' },
    });
    const { data } = JSON.parse(res.body);
    expect(data.resumeExports).toHaveLength(1);
    expect(data.resumeExports[0].resumeId).toBe(resumeId);
    expect(data.resumeExports[0].userId).toBe(userId);
    expect(data.resumeExports[0].format).toBe('markdown');
  });

  it('includes the notification choices the person made (GAP-380)', async () => {
    const saved = await app.inject({
      method: 'PATCH',
      url: '/api/v1/notifications/preferences',
      headers: { authorization: `Bearer ${token}` },
      payload: { allowMessages: false },
    });
    expect(saved.statusCode, saved.body).toBe(200);
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/export',
      headers: { authorization: `Bearer ${token}` },
      payload: { format: 'json' },
    });
    expect(JSON.parse(res.body).data.notificationPreferences).toMatchObject({
      allowMessages: false,
      allowApplications: true,
    });
  });

  // ADR-043: the export also answers for the other durable stores erasure clears.
  it('includes the career goal and saved searches the person set', async () => {
    const goal = await app.inject({
      method: 'PUT',
      url: '/api/v1/goals/mine',
      headers: { authorization: `Bearer ${token}` },
      payload: { title: 'Staff engineer' },
    });
    expect(goal.statusCode).toBe(200);
    const search = await app.inject({
      method: 'POST',
      url: '/api/v1/jobs/saved-searches',
      headers: { authorization: `Bearer ${token}` },
      payload: { title: 'Remote TypeScript', criteria: { query: 'typescript' } },
    });
    expect(search.statusCode).toBe(201);

    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/export',
      headers: { authorization: `Bearer ${token}` },
      payload: { format: 'json' },
    });
    const { data } = JSON.parse(res.body);
    expect(data.careerGoals).toHaveLength(1);
    expect(data.savedSearches).toHaveLength(1);
    expect(data.savedSearches[0].title).toBe('Remote TypeScript');
    for (const key of [
      'savedJobs',
      'connections',
      'files',
      'applicationDrafts',
      'courseEnrollments',
      'assessments',
      'imports',
      'organizationMemberships',
      'billing',
      'erasureRequests',
    ]) {
      expect(Array.isArray(data[key]), key).toBe(true);
    }
  });

  // Owner decision 2026-12-24 (GAP-233): the reports a person filed, as they may
  // read them on the site: without who decided and without the moderator's note.
  it('includes the reports and appeals the person wrote, without the moderator or their note', async () => {
    const register = async (name: string) => {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/auth/register',
        payload: {
          email: `export.${name}.${Date.now()}@example.com`,
          password: 'Password123!Secure',
          dateOfBirth: '1990-05-17',
          fullName: `Export ${name}`,
          role: 'candidate',
        },
      });
      expect(res.statusCode).toBe(201);
      return JSON.parse(res.body);
    };
    const secondModeratorToken = createSessionToken(
      '00000000-0000-4000-a000-00000000a010',
      'export.moderator.2@example.com',
      ['moderator']
    );
    const report = async (by: string, targetId: string, details: string) => {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/moderation/reports',
        headers: { authorization: `Bearer ${by}` },
        payload: { targetType: 'user', targetId, reason: 'harassment', details },
      });
      expect(res.statusCode).toBe(201);
      return JSON.parse(res.body).report;
    };
    const other = await register('other');
    const moderatorToken = createSessionToken(
      '00000000-0000-4000-a000-00000000a009',
      'export.moderator@example.com',
      ['moderator']
    );
    const mine = await report(token, other.user.id, 'They keep sending me insults.');
    await report(other.token, userId, 'A complaint about the person exporting.');
    const decided = await app.inject({
      method: 'POST',
      url: `/api/v1/moderation/reports/${mine.id}/resolve`,
      headers: { authorization: `Bearer ${moderatorToken}` },
      payload: { action: 'warning', resolutionNotes: 'PRIVATE-NOTE to the person' },
    });
    expect(decided.statusCode, decided.body).toBe(200);

    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/export',
      headers: { authorization: `Bearer ${token}` },
      payload: { format: 'json' },
    });
    expect(res.statusCode).toBe(200);
    const { data } = JSON.parse(res.body);
    expect(data.reportsFiled).toHaveLength(1);
    expect(data.reportsFiled[0]).toMatchObject({
      id: mine.id,
      targetId: other.user.id,
      details: 'They keep sending me insults.',
      status: 'resolved',
    });
    expect(data.reportsFiled[0]).not.toHaveProperty('resolvedBy');
    expect(data.appealsWritten).toEqual([]);

    // The person the warning is about appeals it; only their export holds the appeal.
    const appealed = await app.inject({
      method: 'POST',
      url: `/api/v1/moderation/reports/${mine.id}/appeal`,
      headers: { authorization: `Bearer ${other.token}` },
      payload: { reason: 'I never wrote to this person.' },
    });
    expect(appealed.statusCode, appealed.body).toBe(201);
    const reviewed = await app.inject({
      method: 'POST',
      url: `/api/v1/moderation/appeals/${JSON.parse(appealed.body).appeal.id}/review`,
      headers: { authorization: `Bearer ${secondModeratorToken}` },
      payload: { decision: 'denied', decisionNotes: 'PRIVATE-APPEAL-NOTE' },
    });
    expect(reviewed.statusCode, reviewed.body).toBe(200);
    const theirs = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/export',
      headers: { authorization: `Bearer ${other.token}` },
      payload: { format: 'json' },
    });
    const [appeal, ...more] = JSON.parse(theirs.body).data.appealsWritten;
    expect(more).toEqual([]);
    expect(appeal).toMatchObject({ reason: 'I never wrote to this person.', status: 'denied' });
    expect(appeal).not.toHaveProperty('reviewedBy');
    expect(theirs.body).not.toContain('PRIVATE-APPEAL-NOTE');
    expect(theirs.body).not.toContain('They keep sending me insults.');

    // The report about this person stays out, and so does the private note.
    expect(res.body).not.toContain('PRIVATE-NOTE');
    expect(res.body).not.toContain('A complaint about the person exporting.');
  });
});

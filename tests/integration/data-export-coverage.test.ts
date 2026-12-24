import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';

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
});

import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../../apps/api/src/server.js';
import { createSessionToken } from '../../packages/domain/src/index.js';

describe('Account Settings, Privacy Control & GDPR Erasure Integration (F-15, §31, BR-06)', () => {
  let app: FastifyInstance;
  let candidateToken: string;
  let candidateUserId: string;
  let candidateProfileId: string;

  beforeAll(async () => {
    app = await buildApp({
      NODE_ENV: 'test',
      PORT: '0',
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/talentsphere_test',
    });
    await app.ready();

    // Register a candidate user
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'maya.privacy@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Maya Privacy Candidate',
        role: 'candidate',
      },
    });

    expect(res.statusCode).toBe(201);
    const body = JSON.parse(res.body);
    candidateToken = body.token;
    candidateUserId = body.user.id;
    candidateProfileId = body.profile.id;
  });

  afterAll(async () => {
    await app.close();
  });

  it('rejects unauthenticated requests with 401 UNAUTHENTICATED', async () => {
    const resGet = await app.inject({
      method: 'GET',
      url: '/api/v1/settings',
    });
    expect(resGet.statusCode).toBe(401);
    const getBody = JSON.parse(resGet.body);
    expect(getBody.error.code).toBe('UNAUTHENTICATED');
    expect(getBody.error.message).toContain('Missing or malformed Authorization header');

    const resPatch = await app.inject({
      method: 'PATCH',
      url: '/api/v1/settings',
      payload: { theme: 'dark' },
    });
    expect(resPatch.statusCode).toBe(401);
    const patchBody = JSON.parse(resPatch.body);
    expect(patchBody.error.code).toBe('UNAUTHENTICATED');
    expect(patchBody.error.message).toContain('Missing or malformed Authorization header');
  });

  it('fetches default settings on initial access', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/v1/settings',
      headers: { authorization: `Bearer ${candidateToken}` },
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(body.settings.userId).toBe(candidateUserId);
    expect(body.settings.theme).toBe('system');
    expect(body.settings.profileVisibility).toBe('public');
    expect(body.settings.showEmail).toBe(false);
    expect(body.settings.digestFrequency).toBe('daily');
    expect(body.settings).not.toHaveProperty('byoAiKey');
  });

  it('refuses an AI key instead of storing it (GAP-224)', async () => {
    const res = await app.inject({
      method: 'PATCH',
      url: '/api/v1/settings',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: { theme: 'dark', byoAiKey: 'sk-antigravity-private-key-12345' },
    });
    expect(res.statusCode).toBe(400);
    expect(res.body).toContain('AI keys cannot be saved.');
    expect(res.body).not.toContain('sk-antigravity');
  });

  it('updates account settings', async () => {
    const res = await app.inject({
      method: 'PATCH',
      url: '/api/v1/settings',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: {
        theme: 'dark',
        showEmail: true,
        digestFrequency: 'weekly',
        profileVisibility: 'connections_only',
      },
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(body.settings.theme).toBe('dark');
    expect(body.settings.showEmail).toBe(true);
    expect(body.settings.digestFrequency).toBe('weekly');
    expect(body.settings.profileVisibility).toBe('connections_only');

    // Verify profile privacy is synchronized
    const profileRes = await app.inject({
      method: 'GET',
      url: '/api/v1/profile/me',
      headers: { authorization: `Bearer ${candidateToken}` },
    });
    expect(profileRes.statusCode).toBe(200);
    const profileBody = JSON.parse(profileRes.body);
    expect(profileBody.profile.privacy).toBe('connections_only');
  });

  it('compiles and returns GDPR Art 15 & 20 data portability archive', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/export',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: { format: 'json' },
    });

    expect(res.statusCode).toBe(200);
    const body = JSON.parse(res.body);
    expect(body.exportRequest.status).toBe('completed');
    expect(body.exportRequest.format).toBe('json');
    expect(body.data.exportMetadata.subjectId).toBe(candidateUserId);
    expect(body.data.account.email).toBe('maya.privacy@example.com');
    expect(body.data.settings.theme).toBe('dark');
    expect(body.exportRequest.downloadUrl).toBeUndefined(); // No nonexistent route advertised

    // Check latest export endpoint
    const latestRes = await app.inject({
      method: 'GET',
      url: '/api/v1/settings/export/latest',
      headers: { authorization: `Bearer ${candidateToken}` },
    });
    expect(latestRes.statusCode).toBe(200);
    const latestBody = JSON.parse(latestRes.body);
    expect(latestBody.latestExport.id).toBe(body.exportRequest.id);
  });

  it('shows one profile visibility whichever page changed it (C-25)', async () => {
    const auth = { authorization: `Bearer ${candidateToken}` };
    // Changed on the Profile page...
    const profilePatch = await app.inject({
      method: 'PATCH',
      url: '/api/v1/profile/me',
      headers: auth,
      payload: { privacy: 'private' },
    });
    expect(profilePatch.statusCode).toBe(200);
    // ...Settings shows it,
    const settings = await app.inject({ method: 'GET', url: '/api/v1/settings', headers: auth });
    expect(JSON.parse(settings.body).settings.profileVisibility).toBe('private');
    // and the archive carries one value, not two.
    const exported = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/export',
      headers: auth,
      payload: { format: 'json' },
    });
    const data = JSON.parse(exported.body).data;
    expect(data.profile.privacy).toBe('private');
    expect(data.settings.profileVisibility).toBe('private');

    // Changed on Settings, the profile follows.
    const settingsPatch = await app.inject({
      method: 'PATCH',
      url: '/api/v1/settings',
      headers: auth,
      payload: { profileVisibility: 'recruiters_only' },
    });
    expect(JSON.parse(settingsPatch.body).settings.profileVisibility).toBe('recruiters_only');
    const profile = await app.inject({ method: 'GET', url: '/api/v1/profile/me', headers: auth });
    expect(JSON.parse(profile.body).profile.privacy).toBe('recruiters_only');

    // A settings save that does not touch visibility still reports the profile's.
    const unrelated = await app.inject({
      method: 'PATCH',
      url: '/api/v1/settings',
      headers: auth,
      payload: { digestFrequency: 'weekly' },
    });
    expect(JSON.parse(unrelated.body).settings.profileVisibility).toBe('recruiters_only');
    await app.inject({
      method: 'PATCH',
      url: '/api/v1/profile/me',
      headers: auth,
      payload: { privacy: 'connections_only' },
    });
    const after = await app.inject({ method: 'GET', url: '/api/v1/settings', headers: auth });
    expect(JSON.parse(after.body).settings.profileVisibility).toBe('connections_only');
  });

  it('rejects unsupported CSV rather than labeling JSON as a CSV download', async () => {
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/export',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: { format: 'csv' },
    });
    expect(res.statusCode).toBe(503);
    const body = JSON.parse(res.body);
    expect(body.error.code).toBe('SERVICE_UNAVAILABLE');
    expect(body.error.message).toContain('CSV exports are not available');
  });

  it('manages GDPR Art 17 erasure request lifecycle: initiate, status, conflict, cancel', async () => {
    // 1. Request erasure
    const reqRes = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/request',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: {
        reason: 'Relocating and closing account',
        confirm: true,
      },
    });

    expect(reqRes.statusCode).toBe(201);
    const reqBody = JSON.parse(reqRes.body);
    expect(reqBody.erasureRequest.status).toBe('grace_period');
    expect(reqBody.erasureRequest.userId).toBe(candidateUserId);
    expect(reqBody.erasureRequest.gracePeriodEndsAt).toBeDefined();
    const requestedAt = Date.parse(reqBody.erasureRequest.createdAt);
    const day = 24 * 60 * 60 * 1000;
    expect(Date.parse(reqBody.erasureRequest.gracePeriodEndsAt) - requestedAt).toBe(14 * day);
    expect(Date.parse(reqBody.completeBy) - requestedAt).toBe(30 * day);
    const requestId = reqBody.erasureRequest.id;

    // 2. Check active erasure status
    const statusRes = await app.inject({
      method: 'GET',
      url: '/api/v1/settings/erasure/status',
      headers: { authorization: `Bearer ${candidateToken}` },
    });
    expect(statusRes.statusCode).toBe(200);
    const statusBody = JSON.parse(statusRes.body);
    expect(statusBody.hasPendingErasure).toBe(true);
    expect(statusBody.activeRequest.id).toBe(requestId);

    // 3. Duplicate request should be rejected with 409 CONFLICT
    const dupRes = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/request',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: { confirm: true },
    });
    expect(dupRes.statusCode).toBe(409);
    const dupBody = JSON.parse(dupRes.body);
    expect(dupBody.error.code).toBe('CONFLICT');
    expect(dupBody.error.message).toContain('An active erasure request already exists');

    // 4. Cancel erasure within grace period
    const cancelRes = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/cancel',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: { requestId },
    });
    expect(cancelRes.statusCode).toBe(200);
    const cancelBody = JSON.parse(cancelRes.body);
    expect(cancelBody.erasureRequest.status).toBe('cancelled');

    // 5. Status should now report no pending erasure
    const afterCancelStatus = await app.inject({
      method: 'GET',
      url: '/api/v1/settings/erasure/status',
      headers: { authorization: `Bearer ${candidateToken}` },
    });
    expect(afterCancelStatus.statusCode).toBe(200);
    const afterCancelBody = JSON.parse(afterCancelStatus.body);
    expect(afterCancelBody.hasPendingErasure).toBe(false);
  });

  // C-04: a session alone must not be able to destroy the account.
  it('refuses to erase without the current password and leaves the account intact', async () => {
    const noBody = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/execute',
      headers: { authorization: `Bearer ${candidateToken}` },
    });
    expect(noBody.statusCode).toBe(400);
    const noBodyJson = JSON.parse(noBody.body);
    expect(noBodyJson.error.code).toBe('VALIDATION_FAILED');
    expect(noBodyJson.error.message).toContain('failed schema validation');

    const wrong = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/execute',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: { currentPassword: 'not-my-password' },
    });
    expect(wrong.statusCode).toBe(422);
    const wrongBody = JSON.parse(wrong.body);
    expect(wrongBody.error.code).toBe('VALIDATION_FAILED');
    expect(wrongBody.error.message).toContain('current password is not correct');
    expect(wrongBody.error.details.field).toBe('currentPassword');

    const me = await app.inject({
      method: 'GET',
      url: '/api/v1/profile/me',
      headers: { authorization: `Bearer ${candidateToken}` },
    });
    expect(me.statusCode).toBe(200);
    const relogin = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email: 'maya.privacy@example.com', password: 'Password123!Secure' },
    });
    expect(relogin.statusCode).toBe(200);
  });

  it('throttles password guesses on erasure per account', async () => {
    const reg = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'erasure.guess@example.com',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Guess Target',
        role: 'candidate',
      },
    });
    const token = JSON.parse(reg.body).token as string;
    const statuses: number[] = [];
    const bodies: Array<{ error?: { code?: string; message?: string } }> = [];
    for (let i = 0; i < 11; i++) {
      const res = await app.inject({
        method: 'POST',
        url: '/api/v1/settings/erasure/execute',
        headers: { authorization: `Bearer ${token}` },
        payload: { currentPassword: `guess-${i}` },
      });
      statuses.push(res.statusCode);
      bodies.push(JSON.parse(res.body));
    }
    expect(statuses.slice(0, 10)).toEqual(Array(10).fill(422));
    expect(bodies[0].error?.code).toBe('VALIDATION_FAILED');
    expect(bodies[0].error?.message).toContain('current password is not correct');
    expect(statuses[10]).toBe(429);
    expect(bodies[10].error?.code).toBe('RATE_LIMIT_EXCEEDED');
    expect(bodies[10].error?.message).toContain('Too many requests');
  });

  it('executes logical anonymization & deactivation under §31.4 severance pattern', async () => {
    const execRes = await app.inject({
      method: 'POST',
      url: '/api/v1/settings/erasure/execute',
      headers: { authorization: `Bearer ${candidateToken}` },
      payload: { currentPassword: 'Password123!Secure' },
    });

    expect(execRes.statusCode).toBe(200);
    const execBody = JSON.parse(execRes.body);
    expect(execBody.anonymizedHash).toBeDefined();
    expect(execBody.anonymizedHash.length).toBe(64);

    // Erasure closes the account: the session that requested it is dead
    // immediately, not when the token expires.
    const deadSession = await app.inject({
      method: 'GET',
      url: '/api/v1/profile/me',
      headers: { authorization: `Bearer ${candidateToken}` },
    });
    expect(deadSession.statusCode).toBe(401);
    const deadSessionBody = JSON.parse(deadSession.body);
    expect(deadSessionBody.error.code).toBe('UNAUTHENTICATED');
    expect(deadSessionBody.error.message).toContain('account has been closed');

    // ...and the credential is destroyed: the old password no longer works.
    const relogin = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: { email: 'maya.privacy@example.com', password: 'Password123!Secure' },
    });
    expect(relogin.statusCode).toBe(401);
    const reloginBody = JSON.parse(relogin.body);
    expect(reloginBody.error.code).toBe('UNAUTHENTICATED');
    expect(reloginBody.error.message).toContain('Invalid email or password');

    // Verify (as a platform admin) that the profile is anonymized and private
    const adminToken = createSessionToken(
      '00000000-0000-4000-a000-00000000ad01',
      'admin.privacy@talentsphere.internal',
      ['platform_admin']
    );
    const adminView = await app.inject({
      method: 'GET',
      url: `/api/v1/profile/${candidateProfileId}`,
      headers: { authorization: `Bearer ${adminToken}` },
    });
    expect(adminView.statusCode).toBe(200);
    const profileBody = JSON.parse(adminView.body);
    expect(profileBody.profile.fullName).toBe('Anonymized User');
    expect(profileBody.profile.privacy).toBe('private');

    // Verify async worker events were dispatched
    const workerRes = await app.inject({
      method: 'GET',
      url: '/api/v1/internal/worker-jobs',
    });
    expect(workerRes.statusCode).toBe(200);
    const workerBody = JSON.parse(workerRes.body);
    const jobTypes = workerBody.jobs.map((j: any) => j.type);
    expect(jobTypes).toContain('user.settings.updated');
    expect(jobTypes).toContain('gdpr.data.exported');
    expect(jobTypes).toContain('gdpr.erasure.requested');
    expect(jobTypes).toContain('gdpr.erasure.cancelled');
    expect(jobTypes).toContain('gdpr.erasure.completed');
  });
});

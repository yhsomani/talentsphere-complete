import crypto from 'node:crypto';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { createSessionToken, FILE_MAX_PER_USER } from '../../packages/domain/src/index.js';
import { UPLOADS_IN_TURN_MAX } from '../../apps/api/src/file-routes.js';
import { buildApp } from '../../apps/api/src/server.js';
import { MemoryCoreStore } from '../../apps/api/src/storage/core-store.js';
import { MemoryFileStore } from '../../apps/api/src/storage/file-store.js';
import { MemorySkillRelationshipStore } from '../../apps/api/src/storage/skill-relationship-store.js';

const pause = (ms = 20) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Each of these reads what is stored, waits for the store and then writes. Two
 * requests at the same moment used to read the same state, so both passed a
 * rule that allows only one. Memory answers too fast to show it, so the stores
 * are slowed down here to the pace of a database.
 */
describe('Requests sent at the same moment', () => {
  let app: FastifyInstance;
  let token: string;
  let userId: string;
  let adminToken: string;

  const post = (url: string, payload: object, as = token) =>
    app.inject({ method: 'POST', url, headers: { authorization: `Bearer ${as}` }, payload });
  const slowSaves = () =>
    vi.spyOn(MemoryCoreStore.prototype, 'commit').mockImplementation(() => pause());
  const role = { companyName: 'Turn Corp', title: 'Engineer', startDate: '2020-01-01' };
  const addRole = async () =>
    (await post('/api/v1/candidates/work-history', { ...role, isCurrent: true })).json().workHistory
      .id as string;
  const referee = { refereeName: 'Rae Referee', relationship: 'manager' };

  beforeAll(async () => {
    app = await buildApp({ NODE_ENV: 'test', PORT: '0', LOG_LEVEL: 'fatal' } as never);
    const res = await app.inject({
      method: 'POST',
      url: '/api/v1/auth/register',
      payload: {
        email: 'together@turns.example',
        password: 'Password123!Secure',
        dateOfBirth: '1990-05-17',
        fullName: 'Together Turns',
        role: 'candidate',
      },
    });
    token = res.json().token;
    userId = res.json().user.id;
    adminToken = createSessionToken(crypto.randomUUID(), 'staff@turns.example', ['platform_admin']);
  });
  afterEach(() => void vi.restoreAllMocks());
  afterAll(() => app.close());

  it('one referee is asked once about one role', async () => {
    const id = await addRole();
    slowSaves();
    const ask = () =>
      post(`/api/v1/candidates/work-history/${id}/references/request`, {
        ...referee,
        refereeEmail: 'rae@turns-referee.example',
      });
    const statuses = (await Promise.all([ask(), ask(), ask()])).map((r) => r.statusCode);
    expect(statuses.sort()).toEqual([201, 409, 409]);
  });

  it('a repeated reference request gets the first one back', async () => {
    const id = await addRole();
    slowSaves();
    const clientRequestId = crypto.randomUUID();
    const ask = () =>
      post(`/api/v1/candidates/work-history/${id}/references/request`, {
        ...referee,
        refereeEmail: 'repeat@turns-referee.example',
        clientRequestId,
      });
    const [first, second] = await Promise.all([ask(), ask()]);
    expect([first.statusCode, second.statusCode]).toEqual([201, 200]);
    expect(second.json().reference.id).toBe(first.json().reference.id);
  });

  it('a repeated role is added once', async () => {
    slowSaves();
    const clientRequestId = crypto.randomUUID();
    const add = () =>
      post('/api/v1/candidates/work-history', { ...role, isCurrent: true, clientRequestId });
    const [first, second] = await Promise.all([add(), add()]);
    expect([first.statusCode, second.statusCode]).toEqual([201, 200]);
    expect(second.json().workHistory.id).toBe(first.json().workHistory.id);
  });

  it('uploads never pass the file limit', async () => {
    let kept = FILE_MAX_PER_USER - 1;
    const files = MemoryFileStore.prototype;
    vi.spyOn(files, 'countByOwner').mockImplementation(async (owner) => {
      expect(owner).toBe(userId);
      return kept;
    });
    vi.spyOn(files, 'create').mockImplementation(async () => {
      await pause();
      kept += 1;
    });
    const upload = () =>
      app.inject({
        method: 'POST',
        url: '/api/v1/files?purpose=resume&name=cv.pdf',
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/pdf' },
        payload: Buffer.from('%PDF-1.7\n% a tiny resume\n'),
      });
    const statuses = (await Promise.all([upload(), upload(), upload()])).map((r) => r.statusCode);
    expect(statuses.sort()).toEqual([201, 409, 409]);
    expect(kept).toBe(FILE_MAX_PER_USER);
  });

  it('a person can only have a few uploads waiting', async () => {
    vi.spyOn(MemoryFileStore.prototype, 'create').mockImplementation(() => pause());
    const upload = () =>
      app.inject({
        method: 'POST',
        url: '/api/v1/files?purpose=resume&name=cv.pdf',
        headers: { authorization: `Bearer ${token}`, 'content-type': 'application/pdf' },
        payload: Buffer.from('%PDF-1.7\n% a tiny resume\n'),
      });
    const many = await Promise.all(Array.from({ length: UPLOADS_IN_TURN_MAX + 2 }, upload));
    const count = (status: number) => many.filter((r) => r.statusCode === status).length;
    expect([count(201), count(429)]).toEqual([UPLOADS_IN_TURN_MAX, 2]);
    expect((await upload()).statusCode).toBe(201);
  });

  it('two skills never become prerequisites of each other', async () => {
    const skill = async (slug: string) =>
      (await post('/api/v1/skills', { slug, name: slug, category: 'Turns' }, adminToken)).json()
        .skill.id as string;
    const [a, b] = [await skill('turn-a'), await skill('turn-b')];
    vi.spyOn(MemorySkillRelationshipStore.prototype, 'insert').mockImplementation(() => pause());
    const link = (sourceSkillId: string, targetSkillId: string) =>
      post(
        '/api/v1/skills/relationships',
        { sourceSkillId, targetSkillId, relationshipType: 'prerequisite_of' },
        adminToken
      );
    const statuses = (await Promise.all([link(a, b), link(b, a)])).map((r) => r.statusCode);
    expect(statuses).toEqual([201, 422]);
  });
});

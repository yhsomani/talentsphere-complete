/**
 * Overlapping draft writes (GAP-053, GAP-262): the page-close flush can reach
 * the API while an earlier autosave is still being written, and a discard can
 * arrive between a save's read and its write. Writes to one draft are applied
 * in arrival order, so the newest edit wins and a discard stays discarded.
 */
import { describe, it, expect } from 'vitest';
import Fastify from 'fastify';
import type { Job } from '../../packages/domain/src/index.js';
import { registerApplicationDraftRoutes } from '../../apps/api/src/application-draft-routes.js';
import { MemoryApplicationDraftStore } from '../../apps/api/src/storage/application-draft-store.js';
import type { Storage } from '../../apps/api/src/storage/index.js';

const JOB_ID = '11111111-1111-4111-8111-111111111111';
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function build() {
  const store = new MemoryApplicationDraftStore();
  // Each read of the draft can be made slow, one delay per call in order, so a
  // request is held between its read and its write like a slow database round trip.
  const delays: number[] = [];
  const originalGet = store.get.bind(store);
  store.get = async (candidateId, jobId) => {
    const draft = await originalGet(candidateId, jobId);
    const delay = delays.shift();
    if (delay) await sleep(delay);
    return draft;
  };
  const app = Fastify();
  app.setErrorHandler((err, _req, reply) => {
    const code = (err as { code?: string }).code;
    void reply.status(code === 'CONFLICT' ? 409 : code === 'NOT_FOUND' ? 404 : 500).send({ code });
  });
  registerApplicationDraftRoutes(app, {
    storage: { applicationDrafts: store } as unknown as Storage,
    extractUser: () => ({ userId: 'user-1', roles: ['candidate'] }) as never,
    assertOwnedResume: () => undefined,
    profilesByUserId: new Map([['user-1', { id: 'cand-1' }]]) as never,
    jobsById: new Map([[JOB_ID, { id: JOB_ID }]]) as unknown as ReadonlyMap<string, Job>,
  });
  await app.ready();
  const url = `/api/v1/jobs/${JOB_ID}/draft`;
  const put = (payload: Record<string, unknown>) => app.inject({ method: 'PUT', url, payload });
  const del = () => app.inject({ method: 'DELETE', url });
  return { app, store, put, del, delays };
}

describe('application draft: overlapping writes', () => {
  it('keeps the newest edit when the earlier save is the slower one', async () => {
    const { app, store, put, delays } = await build();
    delays.push(40, 0); // the older save is held up; the newer one reads at once
    const older = put({ coverLetter: 'Older edit' });
    const newer = put({ coverLetter: 'Newest edit' });
    const results = await Promise.all([older, newer]);
    expect(results.map((r) => r.statusCode)).toEqual([200, 200]);
    const draft = await store.get('cand-1', JOB_ID);
    expect(draft?.coverLetter).toBe('Newest edit');
    expect(draft?.version).toBe(2);
    await app.close();
  });

  it('does not bring back a draft that was discarded during a save', async () => {
    const { app, store, put, del, delays } = await build();
    expect((await put({ coverLetter: 'First' })).statusCode).toBe(200);
    delays.push(40); // the next save reads the draft, then is held up
    const save = put({ coverLetter: 'Edit while discarding' });
    await sleep(5);
    const discard = del();
    const [saved, discarded] = await Promise.all([save, discard]);
    expect(saved.statusCode).toBe(200);
    expect(discarded.statusCode).toBe(200);
    expect(await store.get('cand-1', JOB_ID)).toBeNull();
    await app.close();
  });

  it('still answers 409 when a save names a version the draft has moved past', async () => {
    const { app, put } = await build();
    expect((await put({ coverLetter: 'v1' })).statusCode).toBe(200);
    expect((await put({ coverLetter: 'v2' })).statusCode).toBe(200);
    const stale = await put({ coverLetter: 'based on v1', expectedVersion: 1 });
    expect(stale.statusCode).toBe(409);
    await app.close();
  });

  it('applies a save that arrives during a restore after the restore', async () => {
    const { app, store, put, delays } = await build();
    expect((await put({ coverLetter: 'A' })).statusCode).toBe(200);
    expect((await put({ coverLetter: 'B' })).statusCode).toBe(200);
    delays.push(40); // the restore reads the draft, then is held up
    const restore = app.inject({
      method: 'POST',
      url: `/api/v1/jobs/${JOB_ID}/draft/restore`,
      payload: { targetVersion: 1 },
    });
    await sleep(5);
    const save = put({ coverLetter: 'Typed during restore' });
    const [restored, saved] = await Promise.all([restore, save]);
    expect(restored.statusCode).toBe(200);
    expect(saved.statusCode).toBe(200);
    const draft = await store.get('cand-1', JOB_ID);
    expect(draft?.coverLetter).toBe('Typed during restore');
    expect(draft?.version).toBe(4);
    await app.close();
  });

  it('keeps accepting writes after a queued write fails', async () => {
    const { app, store, put } = await build();
    expect((await put({ coverLetter: 'v1' })).statusCode).toBe(200);
    const [stale, next] = await Promise.all([
      put({ coverLetter: 'stale', expectedVersion: 5 }),
      put({ coverLetter: 'after the failure' }),
    ]);
    expect(stale.statusCode).toBe(409);
    expect(next.statusCode).toBe(200);
    expect((await store.get('cand-1', JOB_ID))?.coverLetter).toBe('after the failure');
    await app.close();
  });
});

/**
 * Overlapping draft saves (GAP-053 follow-up): the page-close flush can reach
 * the API while an earlier autosave is still being written. Both read the same
 * version; the second write must not be dropped.
 */
import { describe, it, expect } from 'vitest';
import Fastify from 'fastify';
import type { Job } from '../../packages/domain/src/index.js';
import { registerApplicationDraftRoutes } from '../../apps/api/src/application-draft-routes.js';
import { MemoryApplicationDraftStore } from '../../apps/api/src/storage/application-draft-store.js';
import type { Storage } from '../../apps/api/src/storage/index.js';

const JOB_ID = '11111111-1111-4111-8111-111111111111';

async function build() {
  const store = new MemoryApplicationDraftStore();
  // Both requests read before either writes, as two real connections would.
  let reads = 0;
  const release: Array<() => void> = [];
  const originalGet = store.get.bind(store);
  store.get = async (candidateId, jobId) => {
    const draft = await originalGet(candidateId, jobId);
    if (reads++ < 2) await new Promise<void>((resolve) => release.push(resolve));
    return draft;
  };
  const app = Fastify();
  app.setErrorHandler((err, _req, reply) => {
    const code = (err as { code?: string }).code;
    void reply.status(code === 'CONFLICT' ? 409 : 500).send({ code });
  });
  registerApplicationDraftRoutes(app, {
    storage: { applicationDrafts: store } as unknown as Storage,
    extractUser: () => ({ userId: 'user-1', roles: ['candidate'] }) as never,
    assertOwnedResume: () => undefined,
    profilesByUserId: new Map([['user-1', { id: 'cand-1' }]]) as never,
    jobsById: new Map([[JOB_ID, { id: JOB_ID }]]) as unknown as ReadonlyMap<string, Job>,
  });
  await app.ready();
  const send = (payload: Record<string, unknown>) =>
    app.inject({ method: 'PUT', url: `/api/v1/jobs/${JOB_ID}/draft`, payload });
  return { app, store, send, release };
}

describe('application draft: overlapping saves', () => {
  it('keeps both unversioned saves instead of failing the second with a conflict', async () => {
    const { app, store, send, release } = await build();
    const first = send({ coverLetter: 'Older edit' });
    const second = send({ coverLetter: 'Newest edit' });
    await new Promise((r) => setTimeout(r, 20));
    release.forEach((r) => r());
    const results = await Promise.all([first, second]);
    expect(results.map((r) => r.statusCode)).toEqual([200, 200]);
    const draft = await store.get('cand-1', JOB_ID);
    expect(draft?.version).toBe(2);
    expect(draft?.coverLetter).toBe('Newest edit');
    await app.close();
  });

  it('still answers 409 to an overlapping save that names a version', async () => {
    const { app, send, release } = await build();
    const first = send({ coverLetter: 'A', expectedVersion: 1 });
    const second = send({ coverLetter: 'B', expectedVersion: 1 });
    await new Promise((r) => setTimeout(r, 20));
    release.forEach((r) => r());
    const results = await Promise.all([first, second]);
    // Nothing exists yet, so expectedVersion is not enforced for the first
    // write; the loser of the compare-and-set is refused rather than retried.
    expect(results.map((r) => r.statusCode).sort()).toEqual([200, 409]);
    await app.close();
  });
});

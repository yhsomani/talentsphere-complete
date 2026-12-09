import { describe, expect, it } from 'vitest';
import crypto from 'node:crypto';
import { MemoryJobAlertStore } from '../../apps/api/src/storage/job-alert-store.js';

// GAP-028: a job that is paused and published again matches the same saved
// search a second time. The candidate must get one alert, not one per publish.
describe('MemoryJobAlertStore keeps one alert per saved search and job', () => {
  const now = new Date().toISOString();
  const alert = (userId: string, savedSearchId: string, jobId: string) => ({
    id: crypto.randomUUID(),
    userId,
    savedSearchId,
    jobId,
    isRead: false,
    deliveredAt: now,
    createdAt: now,
  });

  it('ignores a repeat of the same search and job, across calls and inside one call', async () => {
    const store = new MemoryJobAlertStore();
    const user = crypto.randomUUID();
    const search = crypto.randomUUID();
    const job = crypto.randomUUID();
    const first = alert(user, search, job);
    await store.createMany([first]);
    await store.createMany([alert(user, search, job), alert(user, search, job)]);
    expect((await store.listByUser(user)).map((a) => a.id)).toEqual([first.id]);
  });

  it('still stores a different job or a different search', async () => {
    const store = new MemoryJobAlertStore();
    const user = crypto.randomUUID();
    const search = crypto.randomUUID();
    const job = crypto.randomUUID();
    await store.createMany([
      alert(user, search, job),
      alert(user, search, crypto.randomUUID()),
      alert(user, crypto.randomUUID(), job),
    ]);
    expect(await store.listByUser(user)).toHaveLength(3);
  });
});

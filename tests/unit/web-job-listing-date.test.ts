import { describe, expect, it } from 'vitest';
import { formatDate, jobPostedLine } from '../../apps/web/src/lib/format.js';

/** An edit must not make an old posting look new (a common stale-listing complaint). */
describe('jobPostedLine', () => {
  const createdAt = '2026-01-05T10:00:00.000Z';

  it('dates the posting from when it was created, not last changed', () => {
    const line = jobPostedLine({ createdAt, updatedAt: '2026-03-20T10:00:00.000Z' });
    expect(line).toBe(
      `Posted ${formatDate(createdAt)}, edited ${formatDate('2026-03-20T10:00:00.000Z')}`
    );
  });

  it('says nothing about an edit made the same day', () => {
    expect(jobPostedLine({ createdAt, updatedAt: createdAt })).toBe(
      `Posted ${formatDate(createdAt)}`
    );
  });
});

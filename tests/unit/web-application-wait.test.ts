import { describe, expect, it } from 'vitest';
import { waitingLine } from '../../apps/web/src/lib/format.js';

/** Silence after applying is the most repeated complaint; say how long it has been. */
describe('waitingLine', () => {
  const now = new Date('2026-03-20T12:00:00.000Z');

  it('counts whole days since the last change', () => {
    expect(waitingLine('2026-03-06T12:00:00.000Z', now)).toBe('No change for 14 days');
  });

  it('stays quiet in the first week and for unreadable dates', () => {
    expect(waitingLine('2026-03-14T12:00:00.000Z', now)).toBeNull();
    expect(waitingLine('2026-03-25T12:00:00.000Z', now)).toBeNull();
    expect(waitingLine('not a date', now)).toBeNull();
  });
});

import { describe, expect, it } from 'vitest';
import { formatSalaryRange, jobPayLine } from '../../apps/web/src/lib/format.js';

/** Hidden pay is a repeated complaint: say that it is missing rather than show nothing. */
describe('jobPayLine', () => {
  it('shows the range when the employer gave one', () => {
    const range = { minMinor: 5_000_000, maxMinor: 7_000_000, currency: 'INR' };
    expect(jobPayLine(range)).toBe(formatSalaryRange(range));
  });

  it('says so when no pay was given', () => {
    expect(jobPayLine(undefined)).toBe('Pay not stated');
  });
});

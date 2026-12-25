import { describe, expect, it } from 'vitest';
import {
  evidenceStatusLabel,
  formatDateTime,
  formatMoney,
  formatSalaryRange,
  sayCode,
} from '../../apps/web/src/lib/format.js';

describe('web format: formatMoney', () => {
  it('keeps whole-dollar amounts without cents', () => {
    expect(formatMoney(9900, 'USD')).toBe('$99');
    expect(formatMoney(9000000, 'USD')).toBe('$90,000');
    expect(formatMoney(0, 'USD')).toBe('$0');
  });

  it('shows cents when the amount is not whole dollars', () => {
    expect(formatMoney(1999, 'USD')).toBe('$19.99');
    expect(formatMoney(19990, 'USD')).toBe('$199.90');
    expect(formatMoney(5, 'USD')).toBe('$0.05');
    expect(formatMoney(299901, 'USD')).toBe('$2,999.01');
  });

  it('falls back to a plain string for an invalid currency code', () => {
    expect(formatMoney(1999, 'not-a-currency')).toContain('not-a-currency');
  });

  it('formats a salary range with mixed precision', () => {
    expect(formatSalaryRange({ minMinor: 9000000, maxMinor: 12000050, currency: 'USD' })).toBe(
      '$90,000 – $120,000.50'
    );
    expect(formatSalaryRange(undefined)).toBeNull();
  });
});

describe('web format: evidenceStatusLabel (C-12)', () => {
  it('says a revoked or expired record is revoked or expired, not its old level', () => {
    expect(
      evidenceStatusLabel({ status: 'revoked', verificationLevel: 'authority_verified' })
    ).toBe('revoked');
    expect(evidenceStatusLabel({ status: 'expired', verificationLevel: 'peer_reviewed' })).toBe(
      'expired'
    );
  });
  it('labels live records by level', () => {
    expect(evidenceStatusLabel({ status: 'pending', verificationLevel: 'unverified' })).toBe(
      'self-reported'
    );
    expect(
      evidenceStatusLabel({ status: 'verified', verificationLevel: 'authority_verified' })
    ).toBe('authority verified');
  });
});

describe('web format: sayCode', () => {
  it('says stored codes as words', () => {
    expect(sayCode('USER_STATUS_UPDATED')).toBe('User status updated');
    expect(sayCode('platform_admin')).toBe('Platform admin');
    expect(sayCode('application.status_changed')).toBe('Application status changed');
    expect(sayCode('')).toBe('');
  });
});

describe('web format: formatDateTime', () => {
  it('names the year of a time that is not from this year', () => {
    const now = new Date('2026-12-24T12:00:00Z');
    expect(formatDateTime('2025-10-11T12:00:00Z', now)).toContain('2025');
    expect(formatDateTime('2026-10-11T12:00:00Z', now)).not.toContain('2026');
    expect(formatDateTime('not a time', now)).toBe('not a time');
  });
});

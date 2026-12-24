import { describe, expect, it } from 'vitest';
import {
  deriveFileUrlKey,
  deriveWorkEmailCodeKey,
  redactUrl,
  requestIdFrom,
} from '../../apps/api/src/log-safety.js';

describe('log safety (GAP-008)', () => {
  it('keeps the path and the parameter names, and no value', () => {
    expect(redactUrl('/api/v1/files/abc/download?expires=1&signature=deadbeef')).toBe(
      '/api/v1/files/abc/download?expires=[redacted]&signature=[redacted]'
    );
    expect(redactUrl('/x?token=secret&token=other')).toBe('/x?token=[redacted]&token=[redacted]');
    expect(redactUrl('/x?query=Ann%20Lee?Bo=1')).toBe('/x?query=[redacted]');
    expect(redactUrl('/plain/path')).toBe('/plain/path');
    expect(redactUrl('/x?')).toBe('/x?');
  });

  it('keeps nothing of a query that is not a plain name and a value', () => {
    expect(redactUrl('/x?Ann%20Lee')).toBe('/x?[redacted]');
    expect(redactUrl('/x?ann@example.com=1&page=2')).toBe('/x?[redacted]&page=[redacted]');
    expect(redactUrl('/x?;query=Ann')).toBe('/x?[redacted]');
  });

  it('keeps a short plain request id and replaces anything else', () => {
    expect(requestIdFrom('req_custom_tracer_999')).toBe('req_custom_tracer_999');
    for (const bad of [
      'x'.repeat(129),
      'a\nfake log line',
      'id with spaces',
      '',
      undefined,
      ['a', 'b'],
    ]) {
      const id = requestIdFrom(bad as string | string[] | undefined);
      expect(id).toMatch(/^req_[0-9a-f-]{36}$/);
    }
  });

  it('derives a file-link key that is stable and differs from the session secret', () => {
    const secret = 's'.repeat(64);
    expect(deriveFileUrlKey(secret)).toBe(deriveFileUrlKey(secret));
    expect(deriveFileUrlKey(secret)).not.toBe(secret);
    expect(deriveFileUrlKey(secret)).not.toBe(deriveFileUrlKey('t'.repeat(64)));
  });

  it('derives a separate key for work-email codes (GAP-314)', () => {
    const secret = 's'.repeat(64);
    expect(deriveWorkEmailCodeKey(secret)).toBe(deriveWorkEmailCodeKey(secret));
    expect([
      secret,
      deriveFileUrlKey(secret),
      deriveWorkEmailCodeKey('t'.repeat(64)),
    ]).not.toContain(deriveWorkEmailCodeKey(secret));
  });
});

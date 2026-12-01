import { describe, expect, it } from 'vitest';
import { deriveFileUrlKey, redactUrl, requestIdFrom } from '../../apps/api/src/log-safety.js';

describe('log safety (GAP-008)', () => {
  it('redacts a signed link signature and keeps the rest of the URL', () => {
    expect(redactUrl('/api/v1/files/abc/download?expires=1&signature=deadbeef')).toBe(
      '/api/v1/files/abc/download?expires=1&signature=[redacted]'
    );
    expect(redactUrl('/x?signature=aa&b=1')).toBe('/x?signature=[redacted]&b=1');
    expect(redactUrl('/x?token=secret')).toBe('/x?token=[redacted]');
    expect(redactUrl('/plain/path')).toBe('/plain/path');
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
});

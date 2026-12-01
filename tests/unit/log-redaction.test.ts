import { describe, expect, it } from 'vitest';
import { LOG_REDACT_PATHS } from '../../packages/domain/src/log-redaction.js';

describe('one log redaction list (GAP-044)', () => {
  it('covers credentials, cookies, passwords and tokens', () => {
    for (const path of [
      'req.headers.authorization',
      'req.headers.cookie',
      'password',
      'currentPassword',
      'token',
      'accessToken',
    ]) {
      expect(LOG_REDACT_PATHS).toContain(path);
    }
  });
});

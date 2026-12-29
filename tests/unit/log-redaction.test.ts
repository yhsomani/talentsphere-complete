import { describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import path from 'node:path';
import { LOG_REDACT_PATHS } from '../../packages/domain/src/log-redaction.js';

// The logger both apps use; it is a dependency of that package, not of the tests.
const { pino } = createRequire(path.resolve('packages/observability/package.json'))('pino');

describe('one log redaction list (GAP-044)', () => {
  it('hides credentials, cookies, passwords and tokens, also inside other objects', () => {
    const lines: string[] = [];
    const log = pino(
      { redact: [...LOG_REDACT_PATHS] },
      { write: (l: string) => void lines.push(l) }
    );
    const secret = 'do-not-print';
    log.info({
      password: secret,
      currentPassword: secret,
      token: secret,
      headers: { authorization: secret, cookie: secret },
      req: { headers: { authorization: secret, cookie: secret }, body: { password: secret } },
      body: { password: secret, newPassword: secret, email: 'kept@example.org' },
      user: { token: secret, passwordHash: secret },
      config: { apiKey: secret, secret },
    });
    expect(lines).toHaveLength(1);
    expect(lines[0]).not.toContain(secret);
    expect(lines[0]).toContain('kept@example.org');
  });
});

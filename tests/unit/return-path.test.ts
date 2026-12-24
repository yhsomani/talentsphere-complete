import { describe, expect, it } from 'vitest';
import { resolveReturnPath } from '../../apps/web/src/lib/return-path.js';

/** Sign-in must never send a person to another site (GAP-325). */
describe('resolveReturnPath', () => {
  const at = (value: string | null) => resolveReturnPath(value, 'https://talentsphere.example');

  it.each(['/jobs/1?from=mail#apply', '/', '/evidence'])('keeps %s', (path) => {
    expect(at(path)).toBe(path);
  });

  it.each([
    null,
    '',
    'jobs',
    'https://evil.example/',
    '//evil.example',
    '/\\evil.example',
    '/\t/evil.example',
    '/\n\\evil.example',
    '\\\\evil.example',
    'javascript:alert(1)',
    '//',
  ])('answers %j with the dashboard', (value) => {
    expect(at(value)).toBe('/dashboard');
  });
});

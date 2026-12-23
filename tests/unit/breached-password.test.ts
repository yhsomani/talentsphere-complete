import crypto from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import {
  assertPasswordNotBreached,
  breachedPasswordKey,
  isListedInRange,
} from '../../packages/domain/src/index.js';
import { createBreachedPasswordLookup } from '../../apps/api/src/breached-passwords.js';

// SHA-1("password") = 5BAA6 1E4C9B93F3F0682250B6CF8331B7EE68FD8
const SUFFIX = '1E4C9B93F3F0682250B6CF8331B7EE68FD8';

describe('breached passwords (T-108, ADR-031): the rule', () => {
  it('splits the hash so that only five characters need to leave the server', () => {
    expect(breachedPasswordKey('password')).toEqual({ prefix: '5BAA6', suffix: SUFFIX });
    const unicode = 'pässwörd 🔑';
    const hash = crypto.createHash('sha1').update(unicode, 'utf8').digest('hex').toUpperCase();
    const key = breachedPasswordKey(unicode);
    expect(key.prefix + key.suffix).toBe(hash);
  });

  it('finds a listed password, and does not count padding lines', () => {
    expect(isListedInRange(SUFFIX, `0018A45C4D1DEF81644B54AB7F969B88D65:1\r\n${SUFFIX}:42`)).toBe(
      true
    );
    expect(isListedInRange(SUFFIX, `${SUFFIX}:0`)).toBe(false);
    expect(isListedInRange(SUFFIX, '0018A45C4D1DEF81644B54AB7F969B88D65:1')).toBe(false);
    expect(isListedInRange(SUFFIX, '')).toBe(false);
  });

  it('refuses a listed password and names the field', () => {
    expect(() => assertPasswordNotBreached(false, 'password')).not.toThrow();
    expect(() => assertPasswordNotBreached(true, 'newPassword')).toThrowError(
      expect.objectContaining({ code: 'VALIDATION_FAILED', details: { field: 'newPassword' } })
    );
  });
});

describe('breached passwords: asking Pwned Passwords', () => {
  const answering = (body: string, status = 200) =>
    vi.fn<typeof fetch>(async () => new Response(body, { status }));

  it('sends the prefix only, asks for padding, and sets a time limit', async () => {
    const fetchImpl = answering(`${SUFFIX}:7`);
    expect(await createBreachedPasswordLookup(fetchImpl)('password')).toBe(true);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe('https://api.pwnedpasswords.com/range/5BAA6');
    expect(init).toMatchObject({ headers: { 'Add-Padding': 'true' }, redirect: 'error' });
    expect(init?.signal).toBeInstanceOf(AbortSignal);
    expect(JSON.stringify([url, init?.headers])).not.toMatch(/1E4C9|password"/);
  });

  it('reports a failure instead of an answer', async () => {
    await expect(createBreachedPasswordLookup(answering('', 503))('password')).rejects.toThrow(
      '503'
    );
  });

  it('gives up when the service does not answer in time', async () => {
    const hanging: typeof fetch = (_url, init) =>
      new Promise((_resolve, reject) => {
        init!.signal!.addEventListener('abort', () => reject(init!.signal!.reason));
      });
    await expect(createBreachedPasswordLookup(hanging, 20)('password')).rejects.toThrow(/timeout/i);
  });
});

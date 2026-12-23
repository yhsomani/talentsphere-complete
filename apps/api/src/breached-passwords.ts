import { breachedPasswordKey, isListedInRange } from '@talentsphere/domain';

/** Answers whether a password is known from a breach; rejects when it cannot tell. */
export type BreachedPasswordLookup = (password: string) => Promise<boolean>;

const RANGE_URL = 'https://api.pwnedpasswords.com/range/';

/**
 * Asks Pwned Passwords (ADR-031). Only the hash prefix is sent; `Add-Padding`
 * hides the size of the answer from anyone who watches the connection.
 */
export function createBreachedPasswordLookup(
  fetchImpl: typeof fetch = fetch,
  timeoutMs = 2_000
): BreachedPasswordLookup {
  return async (password) => {
    const { prefix, suffix } = breachedPasswordKey(password);
    const res = await fetchImpl(`${RANGE_URL}${prefix}`, {
      headers: { 'Add-Padding': 'true' },
      redirect: 'error',
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) throw new Error(`Pwned Passwords answered ${res.status}`);
    return isListedInRange(suffix, await res.text());
  };
}

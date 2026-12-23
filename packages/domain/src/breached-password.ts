import crypto from 'node:crypto';
import { DomainError } from './core.js';

/**
 * Passwords known from data breaches are refused (T-108, ADR-031).
 *
 * Pwned Passwords is asked by range: only the first five characters of the
 * password's SHA-1 leave the server, and the answer lists every known hash
 * that starts with them. SHA-1 is the format of that list. It is never stored
 * and has nothing to do with how passwords are kept (see `hashPassword`).
 */
export function breachedPasswordKey(password: string): { prefix: string; suffix: string } {
  const hash = crypto.createHash('sha1').update(password, 'utf8').digest('hex').toUpperCase();
  return { prefix: hash.slice(0, 5), suffix: hash.slice(5) };
}

/** Whether a range answer (`SUFFIX:COUNT` lines) lists the hash. Padding lines have the count 0. */
export function isListedInRange(suffix: string, range: string): boolean {
  return range.split('\n').some((line) => {
    const [listed, count] = line.trim().split(':');
    return listed === suffix && Number(count) > 0;
  });
}

export function assertPasswordNotBreached(
  breached: boolean,
  field: 'password' | 'newPassword'
): void {
  if (!breached) return;
  throw new DomainError(
    'VALIDATION_FAILED',
    'This password is known from a data breach at another service, so it is easy to guess. Choose a different one.',
    { field }
  );
}

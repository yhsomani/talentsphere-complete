import crypto from 'node:crypto';
import { Role } from './core.js';

const KEY_LEN = 64;
const DIGEST = 'sha512';
/**
 * OWASP Password Storage Cheat Sheet (2023): PBKDF2-HMAC-SHA512 needs at
 * least 210,000 iterations. The original 10,000 is ~20x too cheap to resist
 * offline guessing of a leaked hash table.
 */
export const PBKDF2_DEFAULT_ITERATIONS = 210_000;
/** Iteration count of hashes written before the versioned format existed. */
const LEGACY_ITERATIONS = 10_000;
const FORMAT = 'pbkdf2-sha512';

/**
 * Work factor for NEW hashes. Read at call time (not module load) so a test
 * run can lower it for speed via PASSWORD_PBKDF2_ITERATIONS; anything below
 * 1,000 is ignored. Stored hashes record their own count, so verification is
 * independent of this setting.
 */
export function configuredPasswordIterations(): number {
  const raw = Number(process.env.PASSWORD_PBKDF2_ITERATIONS);
  return Number.isInteger(raw) && raw >= 1000 ? raw : PBKDF2_DEFAULT_ITERATIONS;
}

interface ParsedHash {
  iterations: number;
  salt: string;
  hash: string;
}

/** `pbkdf2-sha512$<iterations>$<salt>$<hash>`, or legacy `<salt>:<hash>`. */
function parseStoredHash(stored: string): ParsedHash | null {
  if (stored.startsWith(`${FORMAT}$`)) {
    const [, iterations, salt, hash] = stored.split('$');
    const n = Number(iterations);
    if (!Number.isInteger(n) || n < 1 || !salt || !hash) return null;
    return { iterations: n, salt, hash };
  }
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return null;
  return { iterations: LEGACY_ITERATIONS, salt, hash };
}

const derive = (password: string, salt: string, iterations: number): Promise<Buffer> =>
  new Promise((resolve, reject) => {
    crypto.pbkdf2(password, salt, iterations, KEY_LEN, DIGEST, (err, key) =>
      err ? reject(err) : resolve(key)
    );
  });

/**
 * Hashes a plaintext password with PBKDF2-HMAC-SHA512 and a random salt.
 * Stored as `pbkdf2-sha512$<iterations>$<salt>$<hash>` so the work factor can
 * be raised later without breaking existing accounts.
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString('hex');
  const iterations = configuredPasswordIterations();
  const key = await derive(password, salt, iterations);
  return `${FORMAT}$${iterations}$${salt}$${key.toString('hex')}`;
}

/**
 * Verifies a password against a stored hash (current or legacy format) using
 * a constant-time comparison. Any malformed stored value verifies as false.
 */
export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  const parsed = parseStoredHash(storedHash);
  if (!parsed) return false;
  try {
    const derived = await derive(password, parsed.salt, parsed.iterations);
    const expected = Buffer.from(parsed.hash, 'hex');
    if (expected.length !== derived.length) return false;
    return crypto.timingSafeEqual(expected, derived);
  } catch {
    return false;
  }
}

/**
 * True when a stored hash is weaker than what hashPassword would write today
 * (legacy format or fewer iterations). Callers re-hash on the next successful
 * sign-in, when the plaintext is briefly available.
 */
export function passwordNeedsRehash(storedHash: string): boolean {
  const parsed = parseStoredHash(storedHash);
  if (!parsed) return false;
  return !storedHash.startsWith(`${FORMAT}$`) || parsed.iterations < configuredPasswordIterations();
}

/**
 * Per-account sign-in throttle (CWE-307). Counts only FAILED sign-ins for one
 * email address, from any client address, over a sliding window; a correct
 * password clears the count. Unknown emails are counted the same way, so the
 * refusal does not reveal which addresses are registered.
 */
export const LOGIN_ACCOUNT_FAILURE_WINDOW_MS = 15 * 60 * 1000;

/** Failure timestamps (ms) still inside the window ending at nowMs. */
export function recentLoginFailures(failureTimesMs: readonly number[], nowMs: number): number[] {
  return failureTimesMs.filter((t) => nowMs - t < LOGIN_ACCOUNT_FAILURE_WINDOW_MS);
}

export function loginFailureDecision(failuresInWindow: number, max: number): 'allow' | 'refuse' {
  return failuresInWindow >= max ? 'refuse' : 'allow';
}

/**
 * Sign-in attempts one client address may make per window, whichever emails
 * they name (GAP-007). The per-(address, email) limit alone let one address
 * try a new email on every request, each costing a full password hash. Twice
 * the per-pair limit, like sign-up, so a shared office address still works.
 */
export function loginAttemptsPerAddressMax(perPairMax: number): number {
  return perPairMax * 2;
}

/**
 * The bucket a client address is counted in (GAP-007). One IPv6 holder
 * usually has a whole /64, so counting each address separately would let it
 * use a fresh one per attempt; IPv6 addresses are counted by their /64.
 */
export function loginAddressKey(ip: string): string {
  const address = ip.startsWith('::ffff:') ? ip.slice(7) : ip;
  if (!address.includes(':')) return address;
  const [head, tail = ''] = address.toLowerCase().split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  const groups = address.includes('::')
    ? [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right]
    : left;
  return `${groups
    .slice(0, 4)
    .map((g) => g.replace(/^0+(?=.)/, '') || '0')
    .join(':')}::/64`;
}

/**
 * Token payload structure
 */
export interface AuthPayload {
  userId: string;
  email: string;
  roles: Role[];
  issuedAt: number;
  expiresAt: number;
  /**
   * Random per-token id, so one session can be ended without ending the
   * others (sign-out). Absent on tokens minted before 2026-10-11; those can
   * only be ended by a password change or expiry.
   */
  sessionId?: string;
}

/**
 * HMAC key for session token signing.
 *
 * A hardcoded fallback would let anyone read a valid signing key out of the source
 * tree and mint a token with arbitrary `roles`, which every authorization check in
 * the API trusts. So when TOKEN_SECRET is unset we generate a random per-process
 * key instead: tokens stay unforgeable, and the only cost is that sessions do not
 * survive a restart. Set TOKEN_SECRET to a stable random value (>= 32 bytes) for
 * any environment where sessions must outlive the process.
 */
const TOKEN_SECRET =
  process.env.TOKEN_SECRET && process.env.TOKEN_SECRET.length >= 32
    ? process.env.TOKEN_SECRET
    : crypto.randomBytes(48).toString('hex');

/**
 * Creates a signed session token using HMAC-SHA256.
 */
export function createSessionToken(
  userId: string,
  email: string,
  roles: Role[],
  ttlSeconds: number = 86400,
  /** Issue time in ms; defaults to now. Used to mint a token just after a session cut-off. */
  issuedAtMs: number = Date.now()
): string {
  const issuedAt = Math.floor(issuedAtMs / 1000);
  const expiresAt = issuedAt + ttlSeconds;
  const sessionId = crypto.randomBytes(16).toString('base64url');
  const payload: AuthPayload = { userId, email, roles, issuedAt, expiresAt, sessionId };
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(payloadB64)
    .digest('base64url');
  return `${payloadB64}.${signature}`;
}

/**
 * Verifies a signed session token. Returns null if invalid or expired.
 */
export function verifySessionToken(token: string): AuthPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, signature] = parts;
  if (!payloadB64 || !signature) return null;

  const expectedSig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(payloadB64)
    .digest('base64url');
  if (signature.length !== expectedSig.length) return null;

  try {
    if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSig))) {
      return null;
    }

    const payload: AuthPayload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    const now = Math.floor(Date.now() / 1000);
    if (now > payload.expiresAt) {
      return null; // Expired
    }

    return payload;
  } catch {
    return null;
  }
}

/**
 * A password change, a reset or "sign out other devices" ends every session
 * issued before it. Issue times are in whole seconds, the cut-off in ISO time.
 */
export function sessionEndedByCutoff(
  issuedAt: number,
  sessionsValidAfter: string | null | undefined
): boolean {
  return !!sessionsValidAfter && issuedAt * 1000 < Date.parse(sessionsValidAfter);
}

/**
 * Password reset (ADR-019). A reset link carries a random token; only its
 * SHA-256 hash is stored, so a copy of the database cannot be used to reset
 * anyone's password. A token works once and for 30 minutes, and using it ends
 * every session (the same cut-off as a password change).
 */
export const PASSWORD_RESET_TTL_MS = 30 * 60 * 1000;
/** Reset emails one account may be sent per hour; more requests are answered the same way but send nothing. */
export const PASSWORD_RESET_MAX_PER_HOUR = 3;
export const PASSWORD_RESET_WINDOW_MS = 60 * 60 * 1000;
/**
 * Retention (GAP-026, ADR-044): a reset record is deleted a day after it
 * expired. By then it can neither be used nor count toward the hourly limit.
 */
export const PASSWORD_RESET_RETAIN_AFTER_EXPIRY_MS = 24 * 60 * 60 * 1000;
export function passwordResetPurgeBefore(nowIso: string): string {
  return new Date(Date.parse(nowIso) - PASSWORD_RESET_RETAIN_AFTER_EXPIRY_MS).toISOString();
}

export interface PasswordResetToken {
  id: string;
  userId: string;
  tokenHash: string;
  expiresAt: string;
  usedAt: string | null;
  createdAt: string;
}

export function hashPasswordResetToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

/** A new reset token for a user: the raw token goes in the email, the record is stored. */
export function issuePasswordResetToken(
  userId: string,
  nowMs: number = Date.now()
): { token: string; record: PasswordResetToken } {
  const token = crypto.randomBytes(32).toString('base64url');
  return {
    token,
    record: {
      id: crypto.randomUUID(),
      userId,
      tokenHash: hashPasswordResetToken(token),
      expiresAt: new Date(nowMs + PASSWORD_RESET_TTL_MS).toISOString(),
      usedAt: null,
      createdAt: new Date(nowMs).toISOString(),
    },
  };
}

/** Whether another reset email may be sent, given how many were sent in the last hour. */
export function passwordResetSendDecision(sentInWindow: number): 'send' | 'skip' {
  return sentInWindow >= PASSWORD_RESET_MAX_PER_HOUR ? 'skip' : 'send';
}

/** True while a claimed token is inside its 30 minutes. */
export function passwordResetTokenUsable(
  record: Pick<PasswordResetToken, 'expiresAt'>,
  nowMs: number = Date.now()
): boolean {
  return nowMs < Date.parse(record.expiresAt);
}

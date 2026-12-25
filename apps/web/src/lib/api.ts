import {
  CSRF_HEADER,
  clearSession,
  hasSession,
  peekSessionEnded,
  rememberSessionEnded,
  sessionMark,
} from './session.js';
import { reportDurability } from './durability.js';

/**
 * fetch for authenticated API calls: the browser sends the httpOnly session
 * cookie, this adds the CSRF header the API requires for cookie-signed writes
 * (ADR-019), and 401 has exactly one meaning.
 *
 * 401 = the session is no longer valid (expired, revoked, or the API
 * restarted and reissued its signing key). The stale token is cleared and
 * the browser returns to sign-in with the current destination preserved in
 * ?return=, so the user is never parked on a protected page whose every
 * request can only fail.
 *
 * 403 is deliberately NOT handled here: it means "you lack this feature",
 * which callers surface inline without destroying the session.
 *
 * The login endpoint must NOT use this helper — for it, 401 means
 * "wrong credentials", not "dead session".
 */
export async function apiFetch(input: string, init: RequestInit = {}): Promise<Response> {
  const signedIn = hasSession();
  const mark = sessionMark();
  const headers = new Headers(init.headers);
  headers.set(CSRF_HEADER, '1');

  const pathname = typeof window === 'undefined' ? '' : window.location.pathname;
  const res = await fetch(input, { credentials: 'same-origin', ...init, headers });
  reportDurability(res, pathname);

  if (res.status === 401 && signedIn) {
    // Say why on the sign-in page (another device ended it, it expired, the
    // account was closed) instead of dropping the person there unexplained.
    let reason: string | undefined;
    try {
      reason = (await res.clone().json())?.error?.message;
    } catch {
      // No JSON body: fall back to the generic wording.
    }
    // The session of this request is over already. Its 401 must not end the one of
    // now, or reload the sign-in page (GAP-325). It may still say why it ended.
    if (sessionMark() !== mark) {
      if (typeof reason === 'string' && reason && peekSessionEnded() && !hasSession()) {
        rememberSessionEnded(reason);
      }
      return res;
    }
    // Several requests can fail together (an in-app navigation fires a few);
    // one whose body cannot be read must not overwrite another's reason.
    if (typeof reason === 'string' && reason) rememberSessionEnded(reason);
    else if (!peekSessionEnded()) rememberSessionEnded('Your session ended. Sign in again.');
    clearSession({ quietly: true });
    const returnTo = `${window.location.pathname}${window.location.search}`;
    window.location.replace(`/login?return=${encodeURIComponent(returnTo)}`);
  }
  return res;
}

/** "contactEmail" → "Contact email", so a field issue reads as a sentence. */
const fieldLabel = (path: string): string => {
  const words = path
    .replace(/\[\d+\]/g, '')
    .split('.')
    .pop()!
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/** First field issue of the API's validation envelope, e.g. "Project url: Invalid url". */
export function validationMessage(details: unknown): string | undefined {
  if (!Array.isArray(details) || details.length === 0) return undefined;
  const first = details[0] as { path?: unknown; message?: unknown };
  if (typeof first?.message !== 'string' || !first.message) return undefined;
  return typeof first.path === 'string' && first.path
    ? `${fieldLabel(first.path)}: ${first.message}`
    : first.message;
}

/** API messages name the rule behind them, e.g. "(BR-041)". That is for logs and tests, not readers. */
const withoutRuleCodes = (message: unknown): string | undefined =>
  typeof message === 'string'
    ? message.replace(/ \((?:(?:BR|GAP|ADR|WIT|C)-\d|SSOT )[^()]*\)/g, '')
    : undefined;

/** A non-2xx API response, carrying the server's own explanation. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly code?: string,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/** A 5xx says which request failed, so support can find it in the logs (GAP-063). */
function withReference(message: string, requestId: unknown): string {
  return typeof requestId === 'string' && /^[A-Za-z0-9._:-]{1,128}$/.test(requestId)
    ? `${message} (Reference: ${requestId})`
    : message;
}

/** What to show when fetch itself rejects: a timeout, or no connection at all. */
export function requestFailureMessage(err: unknown): string {
  return err instanceof DOMException && err.name === 'TimeoutError'
    ? 'The request timed out. Check your connection and try again.'
    : 'Could not reach TalentSphere. Check your connection and try again.';
}

/**
 * The ApiError for a non-2xx response and its parsed JSON body (null when none).
 * Shared by apiJson and the pages that call fetch directly (LoginPage), so a
 * 5xx body is masked the same way everywhere.
 */
export function apiErrorFromResponse(res: Response, body: any): ApiError {
  if (res.status === 429) {
    // Refreshing would only spend more of the budget. When the server says
    // how long to wait (Retry-After), say exactly that; otherwise show the
    // server's own explanation.
    const retryAfter = Number(res.headers.get('retry-after'));
    const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'}`;
    const wait =
      retryAfter <= 60
        ? plural(Math.ceil(retryAfter), 'second')
        : plural(Math.ceil(retryAfter / 60), 'minute');
    return new ApiError(
      429,
      Number.isFinite(retryAfter) && retryAfter > 0
        ? `Too many requests right now. Try again in ${wait}.`
        : (withoutRuleCodes(body?.error?.message) ??
            'Too many requests right now. Wait a moment, then try again.'),
      body?.error?.code ?? 'RATE_LIMIT_EXCEEDED'
    );
  }
  // A 5xx body can carry internals; only an explicit 503 (maintenance, outage) is
  // allowed to speak for itself.
  const masked = res.status >= 500 && res.status !== 503;
  return new ApiError(
    res.status,
    masked
      ? withReference(
          'TalentSphere had a problem on its side. Try again in a moment.',
          body?.error?.request_id ?? res.headers.get('x-request-id')
        )
      : (body?.error?.code === 'VALIDATION_FAILED' && validationMessage(body.error.details)) ||
          withoutRuleCodes(body?.error?.message) ||
          (res.status >= 500
            ? 'TalentSphere had a problem on its side. Try again in a moment.'
            : `The request failed (HTTP ${res.status}).`),
    body?.error?.code,
    body?.error?.details
  );
}

/**
 * apiFetch + JSON in one step. Resolves with the parsed body on 2xx; throws
 * ApiError with the API's error-envelope message otherwise (or a plain,
 * honest fallback when the server sent none). Callers render `err.message`.
 */
export async function apiJson<T = unknown>(input: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  let res: Response;
  try {
    // A hung request must end: without a deadline a page sits on its spinner forever.
    res = await apiFetch(input, {
      ...init,
      headers,
      signal: init.signal ?? AbortSignal.timeout(20_000),
    });
  } catch (err) {
    throw new ApiError(0, requestFailureMessage(err));
  }
  let text = '';
  try {
    text = await res.text();
  } catch (err) {
    // The connection ended, or the time ran out, in the middle of the answer.
    if (res.ok) throw new ApiError(0, requestFailureMessage(err));
  }
  let body: any = null;
  let readable = true;
  try {
    if (text) body = JSON.parse(text);
  } catch {
    readable = false;
  }
  if (res.ok && !readable) {
    // A proxy or gateway error page served with 200: callers expect JSON and would
    // otherwise show "Cannot read properties of null" to the person using the app.
    throw new ApiError(
      res.status,
      'TalentSphere sent an unexpected response. Try again in a moment.'
    );
  }
  if (!res.ok) throw apiErrorFromResponse(res, body);
  return body as T;
}

/** Message to show for any thrown value from apiJson. */
export const errorMessage = (err: unknown): string =>
  err instanceof Error ? err.message : 'Something went wrong. Please try again.';

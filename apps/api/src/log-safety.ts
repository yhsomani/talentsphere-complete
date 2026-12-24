/**
 * Log and key hygiene for the API (GAP-008, plan R-07).
 *
 * - Request logs record the URL. Its query can hold a link signature, a token,
 *   the words of a search or an email address, so every value is replaced and
 *   only the parameter names are kept. A new parameter is covered by itself.
 * - The client may send `x-request-id` to trace a call. It is echoed in logs and
 *   headers, so only a short id of safe characters is kept; anything else is
 *   replaced by a server id.
 * - File links are signed with their own key, derived from TOKEN_SECRET, so a
 *   leaked link key cannot be used to forge sessions.
 */
import crypto from 'node:crypto';
import type { FastifyRequest } from 'fastify';

const SAFE_REQUEST_ID = /^[A-Za-z0-9._:-]{1,128}$/;
const PLAIN_QUERY_PARAM = /^([A-Za-z][A-Za-z0-9_-]{0,39})=/;

export function redactUrl(url: string): string {
  const start = url.indexOf('?');
  if (start === -1 || start === url.length - 1) return url;
  const names = url
    .slice(start + 1)
    .split('&')
    .map((part) => {
      const name = PLAIN_QUERY_PARAM.exec(part)?.[1];
      return name ? `${name}=[redacted]` : '[redacted]';
    });
  return `${url.slice(0, start)}?${names.join('&')}`;
}

export function requestIdFrom(header: string | string[] | undefined): string {
  if (typeof header === 'string' && SAFE_REQUEST_ID.test(header)) {
    return header;
  }
  return `req_${crypto.randomUUID()}`;
}

/** Key for the hashes of work-email codes; the database never holds it (GAP-314). */
export function deriveWorkEmailCodeKey(tokenSecret: string): string {
  return crypto
    .createHmac('sha256', tokenSecret)
    .update('talentsphere:work-email-code:v1')
    .digest('hex');
}

/** Key for the emails and addresses in the sign-in history (ADR-056). */
export function deriveSignInHistoryKey(tokenSecret: string): string {
  return crypto
    .createHmac('sha256', tokenSecret)
    .update('talentsphere:sign-in-history:v1')
    .digest('hex');
}

export function deriveFileUrlKey(tokenSecret: string): string {
  return crypto.createHmac('sha256', tokenSecret).update('talentsphere:file-url:v1').digest('hex');
}

/** Fastify `req` log serializer: the default fields with the URL redacted. */
export function serializeRequest(req: FastifyRequest) {
  return {
    method: req.method,
    url: redactUrl(req.url),
    host: req.host,
    remoteAddress: req.ip,
    remotePort: req.socket?.remotePort,
  };
}

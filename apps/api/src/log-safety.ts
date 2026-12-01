/**
 * Log and key hygiene for the API (GAP-008, plan R-07).
 *
 * - Signed download links carry `signature=` in the query string. Request logs
 *   record the URL, so the signature is replaced before it is written.
 * - The client may send `x-request-id` to trace a call. It is echoed in logs and
 *   headers, so only a short id of safe characters is kept; anything else is
 *   replaced by a server id.
 * - File links are signed with their own key, derived from TOKEN_SECRET, so a
 *   leaked link key cannot be used to forge sessions.
 */
import crypto from 'node:crypto';
import type { FastifyRequest } from 'fastify';

const SAFE_REQUEST_ID = /^[A-Za-z0-9._:-]{1,128}$/;
const SECRET_QUERY_PARAM = /([?&](?:signature|token)=)[^&#]*/gi;

export function redactUrl(url: string): string {
  return url.replace(SECRET_QUERY_PARAM, '$1[redacted]');
}

export function requestIdFrom(header: string | string[] | undefined): string {
  if (typeof header === 'string' && SAFE_REQUEST_ID.test(header)) {
    return header;
  }
  return `req_${crypto.randomUUID()}`;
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

const SECRET_FIELDS = [
  'password',
  'currentPassword',
  'newPassword',
  'passwordHash',
  'token',
  'tokenHash',
  'accessToken',
  'refreshToken',
  'apiKey',
  'secret',
];

/**
 * The one list of log fields the API and the worker redact (GAP-044), in pino's
 * redact syntax. A pino path names one depth only, so each secret field is listed at the top
 * of the logged object and one and two levels down (`body.password`,
 * `req.body.password`). Deeper values are not covered: do not log whole payloads.
 */
export const LOG_REDACT_PATHS: readonly string[] = [
  'req.headers.authorization',
  'headers.authorization',
  'req.headers.cookie',
  'headers.cookie',
  ...['', '*.', '*.*.'].flatMap((at) => SECRET_FIELDS.map((field) => at + field)),
];

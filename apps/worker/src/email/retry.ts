import { PermanentJobError, RetryableJobError, type RetryPolicy } from '../claim.js';
import type { EmailError, EmailTemplateId } from './types.js';

const SECOND = 1_000;
const MINUTE = 60 * SECOND;

/**
 * How long an email waits for a provider that is down. A lost email costs the
 * person something they cannot always repeat (the same referee cannot be asked
 * again while the first request is open), so it outlasts a short outage. It
 * must still arrive before what it carries expires: the code after 15 minutes,
 * the reset link after 30 minutes, the referee's link after 30 days. The bound
 * is held by tests/unit/email/retry.test.ts.
 */
export const EMAIL_RETRY_POLICY: Record<EmailTemplateId, RetryPolicy> = {
  // About 6 minutes.
  'work_history.email_verification': {
    maxAttempts: 10,
    backoffMs: 5 * SECOND,
    maxBackoffMs: MINUTE,
  },
  // About 15 minutes.
  'auth.password_reset': { maxAttempts: 12, backoffMs: 5 * SECOND, maxBackoffMs: 2 * MINUTE },
  // About 9 hours.
  'reference.request': { maxAttempts: 16, backoffMs: 30 * SECOND, maxBackoffMs: 60 * MINUTE },
};

/**
 * A timed-out send may have gone out, and the provider cannot tell a repeat
 * from a new message. So a timeout gives up sooner than a clear refusal.
 */
export const MAX_ATTEMPTS_AFTER_TIMEOUT = 5;

/** The job error for a failed send: whether to try again, and how patiently. */
export function failedSend(templateId: EmailTemplateId, err: EmailError): Error {
  if (!err.retryable) return new PermanentJobError(err.message);
  const policy = EMAIL_RETRY_POLICY[templateId];
  return new RetryableJobError(
    err.message,
    err.code === 'timeout' ? { ...policy, maxAttempts: MAX_ATTEMPTS_AFTER_TIMEOUT } : policy
  );
}

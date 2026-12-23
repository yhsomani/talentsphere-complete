import { describe, expect, it } from 'vitest';
import {
  computeBackoffMs,
  decideFailure,
  MemoryJobStore,
  PASSWORD_RESET_TTL_MS,
} from '../../../packages/domain/src/index.js';
import {
  DEFAULT_HANDLER_TIMEOUT_MS,
  PermanentJobError,
  RetryableJobError,
  runClaimCycle,
} from '../../../apps/worker/src/claim.js';
import {
  EMAIL_MAX_ATTEMPTS_BY_KIND,
  EMAIL_RETRY_POLICY,
  failedSend,
  MAX_ATTEMPTS_WHEN_UNCONFIRMED,
} from '../../../apps/worker/src/email/retry.js';
import { EmailError, type EmailTemplateId } from '../../../apps/worker/src/email/types.js';

const MINUTE = 60_000;

/** Time from the first attempt to the last: `jitter` 0 is shortest, 1 longest. */
function span(templateId: EmailTemplateId, jitter: number): number {
  const policy = EMAIL_RETRY_POLICY[templateId];
  let total = 0;
  for (let attempt = 1; attempt < policy.maxAttempts; attempt += 1) {
    total += computeBackoffMs(policy.backoffMs, attempt, () => jitter, policy.maxBackoffMs);
  }
  return total;
}

describe('Email retry policy', () => {
  it.each([
    ['work_history.email_verification', 4 * MINUTE],
    ['auth.password_reset', 10 * MINUTE],
    ['reference.request', 6 * 60 * MINUTE],
  ] as const)('%s outlasts an outage of %i ms', (templateId, outage) => {
    expect(span(templateId, 0)).toBeGreaterThan(outage);
  });

  it.each([
    // EMAIL_CHALLENGE_TTL_MS in apps/api/src/work-history-routes.ts.
    ['work_history.email_verification', 15 * MINUTE],
    ['auth.password_reset', PASSWORD_RESET_TTL_MS],
  ] as const)('%s gives up before what it carries expires', (templateId, lifetime) => {
    // The slowest case: the longest waits, and every attempt runs to its limit.
    const attempts = EMAIL_RETRY_POLICY[templateId].maxAttempts * DEFAULT_HANDLER_TIMEOUT_MS;
    expect(span(templateId, 1) + attempts).toBeLessThan(lifetime);
  });

  it('keeps a referee invitation, with its token, through a long run of refusals', async () => {
    const store = new MemoryJobStore();
    await store.enqueue({ kind: 'reference.requested', payload: { token: 't' } });
    const handlers = new Map([
      [
        'reference.requested',
        async () => {
          throw failedSend('reference.request', new EmailError('unavailable', 'down (503)'));
        },
      ],
    ]);
    expect(await runClaimCycle({ store, handlers })).toMatchObject({ retried: 1, dead: 0 });
    const [job] = await store.list();
    expect(job).toMatchObject({ status: 'queued', attempts: 1, payload: { token: 't' } });

    const { policy } = failedSend(
      'reference.request',
      new EmailError('unavailable', 'down (503)')
    ) as RetryableJobError;
    const after = (attempts: number) =>
      decideFailure({ disposition: 'retry', attempts, ...policy });
    expect(after(15).nextStatus).toBe('queued');
    expect(after(16).nextStatus).toBe('dead');
  });

  it.each(['timeout', 'unconfirmed'] as const)(
    'gives up sooner after "%s", which may have delivered the email',
    (code) => {
      const error = failedSend('reference.request', new EmailError(code, 'no answer'));
      expect(error).toBeInstanceOf(RetryableJobError);
      expect((error as RetryableJobError).policy.maxAttempts).toBe(MAX_ATTEMPTS_WHEN_UNCONFIRMED);
    }
  );

  it('survives a worker that stops during a late attempt, up to the same limit', async () => {
    const store = new MemoryJobStore();
    await store.enqueue({ kind: 'reference.requested', payload: { token: 't' } });
    const claim = () =>
      store.claim({
        limit: 1,
        leaseMs: -1, // Lapsed at once: the worker never came back.
        maxAttempts: 3,
        maxAttemptsByKind: EMAIL_MAX_ATTEMPTS_BY_KIND,
      });
    for (let attempt = 1; attempt <= 16; attempt += 1) {
      expect(await claim()).toMatchObject([{ attempts: attempt, payload: { token: 't' } }]);
    }
    expect(await claim()).toEqual([]);
    expect(await store.list()).toMatchObject([{ status: 'dead', payload: {} }]);
  });

  it('never retries what the provider rejected for good', () => {
    const error = failedSend('reference.request', new EmailError('authentication', 'refused'));
    expect(error).toBeInstanceOf(PermanentJobError);
  });
});

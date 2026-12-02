// Durable claim → execute → acknowledge cycle (SSOT §13.5 ADR-009, §13.8).
// One cycle claims due jobs under a lease (SKIP LOCKED in pg), runs each
// handler under a hard timeout, and records exactly one terminal transition:
//   succeeded | retry (bounded, jittered backoff) | failed (permanent) | dead.
// The in-memory JobQueueEngine in queue.ts keeps its unit-tested standalone
// queue; this runner is the durable path the API's dispatch events travel.
import { createLogger } from '@talentsphere/observability';
import {
  LOG_REDACT_PATHS,
  truncateError,
  type BackgroundJobRecord,
  type JobStore,
} from '@talentsphere/domain';

const logger = createLogger({ name: 'talentsphere-worker', redact: [...LOG_REDACT_PATHS] });

/** Thrown by a handler when the failure is non-retryable (validation, bad input). */
export class PermanentJobError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PermanentJobError';
  }
}

export type ClaimHandler = (
  payload: Record<string, unknown>,
  record: BackgroundJobRecord
) => Promise<void>;

export interface ClaimCycleOptions {
  store: JobStore;
  handlers: Map<string, ClaimHandler>;
  /** Claim lease; must exceed handlerTimeoutMs so a live handler is never double-claimed. */
  leaseMs?: number;
  handlerTimeoutMs?: number;
  maxAttempts?: number;
  /** Base backoff; actual delay is base * 2^(attempts-1), capped, ±20% jitter. */
  backoffMs?: number;
  batchSize?: number;
  /** Clock, injectable for tests. */
  now?: () => number;
}

export interface ClaimCycleResult {
  claimed: number;
  succeeded: number;
  retried: number;
  permanent: number;
  dead: number;
  /** Finished after a concurrent cancel, or record left terminal by cancel — no double-write. */
  superseded: number;
  /** Not started because its lease could expire mid-run; released back to the queue unspent. */
  lapsed: number;
}

/** Default per-handler timeout; the claim lease must exceed it. */
export const DEFAULT_HANDLER_TIMEOUT_MS = 30_000;
/**
 * How long a stopping worker waits for its current cycle (GAP-225): longer
 * than one handler, so a send in flight is finished and acknowledged rather
 * than cut and sent again, and shorter than the compose `stop_grace_period`
 * (40 s), so the worker exits before Docker kills it.
 */
export const WORKER_STOP_DEADLINE_MS = 35_000;

// The timer does not cancel the handler: it only stops waiting for it. Handlers
// with external side effects must bound themselves below handlerTimeoutMs
// (the email provider's own timeout is pinned below it by a unit test, K-21).
async function runWithTimeout(
  handler: ClaimHandler,
  record: BackgroundJobRecord,
  timeoutMs: number
): Promise<void> {
  let timer: NodeJS.Timeout | undefined;
  try {
    await Promise.race([
      handler(record.payload, record),
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new Error(`handler timed out after ${timeoutMs}ms`)),
          timeoutMs
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

export async function runClaimCycle(options: ClaimCycleOptions): Promise<ClaimCycleResult> {
  const {
    store,
    handlers,
    // 60s lease > 30s handler timeout: a running handler always finishes (or
    // times out) before its lease expires, so redelivery cannot double-run it.
    leaseMs = 60_000,
    handlerTimeoutMs = DEFAULT_HANDLER_TIMEOUT_MS,
    maxAttempts = 3,
    backoffMs = 1_000,
    batchSize = 10,
    now = Date.now,
  } = options;

  const result: ClaimCycleResult = {
    claimed: 0,
    succeeded: 0,
    retried: 0,
    permanent: 0,
    dead: 0,
    superseded: 0,
    lapsed: 0,
  };

  // Handlers run one after another, so claim only as many jobs as can run
  // back to back inside one lease. Claiming more let later jobs' leases lapse
  // while earlier handlers ran: another worker could then run them too
  // (duplicate side effects such as a second email), or they were skipped with a
  // retry attempt already burned. With the defaults this claims one job per
  // cycle; the worker loop re-cycles immediately while there is work.
  const safeBatch = Math.max(1, Math.min(batchSize, Math.floor(leaseMs / handlerTimeoutMs) - 1));
  // The lease is enforced by the database clock (lock_expires_at vs NOW()), so
  // its real length is leaseMs from when the claim ran, whatever this
  // machine's clock says. Measure it with the worker's own clock from just
  // before the claim: conservative (it also counts the round trip) and immune
  // to clock skew between worker and database.
  const claimStartedAt = now();
  const claimed = await store.claim({ limit: safeBatch, leaseMs, maxAttempts });
  result.claimed = claimed.length;

  for (const record of claimed) {
    const handler = handlers.get(record.kind);
    if (!handler) {
      // Unregistered kind = a dispatch drift bug; dead-letter it visibly
      // rather than retrying a permanent configuration gap.
      await store.fail(record.id, {
        disposition: 'dead',
        error: `no handler registered for job kind: ${record.kind}`,
        maxAttempts,
        backoffMs,
        attempts: record.attempts,
        fence: record.attempts,
      });
      result.dead += 1;
      logger.warn({ jobId: record.id, kind: record.kind }, 'no handler for job kind; marked dead');
      continue;
    }

    // Handlers run one after another, so a later job in the batch may have
    // waited out most of its lease. Starting it now could outlive the lease and
    // let another worker claim and run it too (duplicate side effects such as a
    // second email). Release it with its attempt given back, so jobs that are
    // never started cannot use up their attempts and die unrun (GAP-226). If
    // the release fails, the job is redelivered once its lease lapses.
    const leaseEnd = claimStartedAt + leaseMs;
    if (now() + handlerTimeoutMs >= leaseEnd) {
      result.lapsed += 1;
      await store.release(record.id, record.attempts).catch(() => false);
      logger.warn(
        { jobId: record.id, kind: record.kind },
        'lease too short to finish safely; not started, released to the queue'
      );
      continue;
    }

    try {
      await runWithTimeout(handler, record, handlerTimeoutMs);
      const acked = await store.complete(record.id, record.attempts);
      if (acked) {
        result.succeeded += 1;
        logger.debug({ jobId: record.id, kind: record.kind }, 'job succeeded');
      } else {
        // Canceled while running, or the lease lapsed and another worker
        // re-claimed it (attempts fence): the store refused the success transition.
        // The handler's side effects are not rolled back — cancel is a
        // cooperative request honored at the acknowledgment boundary.
        result.superseded += 1;
        logger.info(
          { jobId: record.id, kind: record.kind },
          'job finished after cancel; transition superseded'
        );
      }
    } catch (err) {
      const permanent = err instanceof PermanentJobError;
      const failed = await store.fail(record.id, {
        disposition: permanent ? 'permanent' : 'retry',
        error: truncateError(err),
        maxAttempts,
        backoffMs,
        attempts: record.attempts,
        fence: record.attempts,
      });
      if (!failed) {
        result.superseded += 1;
        continue;
      }
      if (permanent) {
        result.permanent += 1;
        logger.warn(
          { jobId: record.id, kind: record.kind, error: failed.lastError },
          'permanent failure; not retried'
        );
      } else if (failed.status === 'dead') {
        result.dead += 1;
        logger.error(
          { jobId: record.id, kind: record.kind, attempts: failed.attempts },
          'retries exhausted; marked dead'
        );
      } else {
        result.retried += 1;
        logger.warn(
          {
            jobId: record.id,
            kind: record.kind,
            attempts: failed.attempts,
            runAfter: failed.runAfter,
          },
          'transient failure; retry scheduled'
        );
      }
    }
  }

  return result;
}

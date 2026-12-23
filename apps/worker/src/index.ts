import pg from 'pg';
import { createLogger } from '@talentsphere/observability';
import {
  createPgJobStore,
  DISPATCH_EVENT_KINDS,
  limitStatementTime,
  LOG_REDACT_PATHS,
  type JobStore,
} from '@talentsphere/domain';
import { WORKER_STOP_DEADLINE_MS, type ClaimHandler } from './claim.js';
import { createStopSignal, runLoop } from './loop.js';
import { loadEmailConfig, emailConfigProblems } from './email/config.js';
import { createEmailService } from './email/service.js';
import { EMAIL_MAX_ATTEMPTS_BY_KIND, failedSend } from './email/retry.js';
import { renderTemplate } from './email/templates.js';
import { EmailError, type EmailTemplateId } from './email/types.js';

// Load .env natively (Node process.loadEnvFile) exactly like the API entry
// (apps/api/src/index.ts): found from the repo root, or two levels up when
// started from apps/worker (pnpm --filter dev). A missing file is fine — CI
// and production pass environment variables directly — and values already in
// process.env are never overridden by the file.
for (const candidate of ['.env', '../../.env']) {
  try {
    process.loadEnvFile(candidate);
    break;
  } catch {
    // not here — try the next location
  }
}

const logger = createLogger({ name: 'talentsphere-worker', redact: [...LOG_REDACT_PATHS] });

// Durable claim registry: one handler per kind the API dispatches.
//
// Every kind except the two emails below is an EVENT RECORD: the API commits
// the event's effect before it dispatches (in-app notifications in the same
// transaction as their event, ADR-015; evidence status is read by id wherever
// it is shown, so a change needs no propagation; exports are compiled in the
// request). Completing such a job means "recorded", not "delivered", and the
// handler does nothing else on purpose. A kind that needs work done here —
// a delivery, a recomputation — gets its own handler that does that work and
// fails when it cannot, like the emails (external audit TS-006).
const recordEvent: ClaimHandler = async (_payload, record) => {
  logger.debug({ jobId: record.id, kind: record.kind }, 'event recorded');
};
const claimHandlers = new Map<string, ClaimHandler>();
for (const kind of DISPATCH_EVENT_KINDS) {
  claimHandlers.set(kind, recordEvent);
}

// Transactional email is opt-in and provider-independent: handlers name a
// logical template and variables; apps/worker/src/email owns validation,
// rendering and the provider adapter. Development with no provider keeps its
// clearly labelled outbox.
const emailConfig = (() => {
  try {
    return loadEmailConfig(process.env);
  } catch (err) {
    // A stale or mistyped EMAIL_PROVIDER must stop the worker with one clear line.
    logger.error({ reason: (err as Error).message }, 'invalid email configuration; exiting');
    return process.exit(1);
  }
})();
const emailService = createEmailService(emailConfig);
const deliverEmail = (
  templateId: EmailTemplateId,
  variables: (payload: Record<string, unknown>) => Record<string, unknown>
): ClaimHandler => {
  return async (payload, record) => {
    const to = String(payload.to);
    const vars = variables(payload);
    if (
      emailConfig.provider === 'none' &&
      (process.env.NODE_ENV ?? 'development') === 'development'
    ) {
      const rendered = renderTemplate({ templateId, variables: vars }, emailConfig.appUrl);
      logger.warn(
        { jobId: record.id, to, subject: rendered.subject, text: rendered.text },
        'DEV OUTBOX: email NOT sent (no provider configured)'
      );
      return;
    }
    try {
      const result = await emailService.send({
        templateId,
        to,
        variables: vars,
        idempotencyKey: record.id,
      });
      // Acceptance by the provider is not proof of mailbox delivery.
      logger.info(
        { jobId: record.id, templateId, provider: result.provider, messageId: result.messageId },
        'email accepted by provider'
      );
    } catch (err) {
      if (err instanceof EmailError) {
        logger.warn({ jobId: record.id, templateId, code: err.code }, 'email send failed');
        throw failedSend(templateId, err);
      }
      throw err;
    }
  };
};

claimHandlers.set(
  'work_history.email_verification_requested',
  deliverEmail('work_history.email_verification', (p) => ({
    code: p.code,
    expiresAt: p.expiresAt,
  }))
);
claimHandlers.set(
  'reference.requested',
  deliverEmail('reference.request', (p) => ({
    candidateName: p.candidateName,
    title: p.title,
    companyName: p.companyName,
    referenceId: p.referenceId,
    token: p.token,
  }))
);

claimHandlers.set(
  'auth.password_reset_requested',
  deliverEmail('auth.password_reset', (p) => ({
    token: p.token,
    expiresAt: p.expiresAt,
  }))
);

/** pg store from DATABASE_URL; null when this process must not claim (memory). */
function resolveStore(): {
  store: JobStore;
  heartbeat: () => Promise<void>;
  close: () => Promise<void>;
} | null {
  const mode =
    process.env.STORAGE === 'pg' || process.env.STORAGE === 'memory'
      ? process.env.STORAGE
      : process.env.NODE_ENV === 'test'
        ? 'memory'
        : 'pg';

  if (mode === 'memory') {
    // The API's memory records live in the API process; this process cannot
    // see them, and memory is not durable. Idling is the honest behavior.
    return null;
  }
  if (!process.env.DATABASE_URL) {
    logger.error('STORAGE=pg requires DATABASE_URL; refusing to start without a durable store');
    process.exit(1);
  }
  const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    onConnect: limitStatementTime,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 30_000,
    // Same transport settings as the API pool (K-10): detect silent drops.
    keepAlive: true,
    keepAliveInitialDelayMillis: 10_000,
  });
  // Without this listener an idle-client error would crash the process.
  pool.on('error', (err: Error) => {
    logger.error({ err }, 'idle postgres client error');
  });
  return {
    store: createPgJobStore((sql, params) => pool.query(sql, params)),
    heartbeat: async () => {
      await pool.query(
        'INSERT INTO public.worker_health (id, last_seen_at) VALUES (1, now()) ON CONFLICT (id) DO UPDATE SET last_seen_at = EXCLUDED.last_seen_at'
      );
    },
    close: () => pool.end(),
  };
}

async function runWorker(): Promise<void> {
  if (process.env.NODE_ENV === 'production' || process.env.NODE_ENV === 'staging') {
    const problems = emailConfigProblems(emailConfig);
    if (emailConfig.provider !== 'none' && !emailConfig.appUrl.startsWith('https://')) {
      problems.push('APP_URL must be HTTPS for emailed links');
    }
    if (problems.length > 0) {
      throw new Error(`Email provider configuration invalid: ${problems.join('; ')}.`);
    }
  }
  // Graceful SIGTERM/SIGINT (C-08): stop claiming, let the current cycle
  // finish, release the pool and exit 0. The hard deadline (35 s) outlasts the
  // 30 s handler timeout, so a send in flight finishes and is acknowledged
  // instead of being cut and sent again (GAP-225). It stays under the 40 s
  // `stop_grace_period` the compose files give the worker; a handler still
  // running then is cut and its job redelivered after its lease, as on any crash.
  const signal = createStopSignal();
  const onSignal = (name: NodeJS.Signals) => {
    if (signal.stopping) return;
    logger.info({ signal: name }, 'stop requested; finishing the current cycle');
    signal.stop();
    setTimeout(() => process.exit(0), WORKER_STOP_DEADLINE_MS).unref();
  };
  process.once('SIGTERM', onSignal);
  process.once('SIGINT', onSignal);

  const runner = resolveStore();
  if (!runner) {
    logger.warn(
      'TalentSphere Async Worker started with STORAGE=memory: background jobs are NOT durable and are NOT processed; idling.'
    );
    while (!signal.stopping) {
      await signal.sleep(60_000);
    }
    logger.info('worker stopped');
    process.exit(0);
  }

  const { store, heartbeat, close } = runner;
  logger.info({ mode: store.mode }, 'TalentSphere Async Worker started (durable claim loop)');
  await runLoop({
    store,
    handlers: claimHandlers,
    maxAttemptsByKind: EMAIL_MAX_ATTEMPTS_BY_KIND,
    heartbeat,
    signal,
    onError: (err) => logger.error({ err }, 'claim cycle failed; retrying in 5s'),
  });
  await close();
  logger.info('worker stopped');
  process.exit(0);
}

if (process.env.NODE_ENV !== 'test') {
  runWorker().catch((err) => {
    logger.error(err, 'Worker process crashed');
    process.exit(1);
  });
}

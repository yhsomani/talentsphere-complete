# Worker instructions

Follow [repository-root AGENTS.md](../../AGENTS.md); this file adds only worker-specific constraints.

- Trace job creation, claim/lease ownership, processing, retries, completion, failure and shutdown paths.
- The durable claim cycle is in apps/worker/src/claim.ts; the stoppable worker loop is in apps/worker/src/loop.ts. Trace their callers and JobStore implementation before editing.
- Preserve safe claim semantics and database locking; do not assume in-process state coordinates multiple worker instances.
- Jobs must be idempotent or have explicit duplicate-delivery protection.
- Bound retries and backoff; distinguish retryable from terminal failures.
- Handle lease expiry, process termination, partial side effects, poison jobs and graceful shutdown.
- Keep secrets and personal data out of logs. Never log full payloads when they may contain user data.
- Run pnpm test:unit for worker logic, pnpm test:integration for worker/API integration, and pnpm test:pg for database lease behavior with a disposable TEST_DATABASE_URL.
- Test duplicate delivery, concurrent workers, timeout, crash/restart, retry exhaustion and recovery.

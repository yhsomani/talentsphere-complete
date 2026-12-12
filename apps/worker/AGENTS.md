# Worker instructions

Follow the repository-root AGENTS.md; this file adds only worker-specific constraints.

- Trace job creation, claim/lease ownership, processing, retries, completion, failure and shutdown paths.
- Preserve safe claim semantics and database locking; do not assume in-process state coordinates multiple worker instances.
- Jobs must be idempotent or have explicit duplicate-delivery protection.
- Bound retries and backoff; distinguish retryable from terminal failures.
- Handle lease expiry, process termination, partial side effects, poison jobs and graceful shutdown.
- Keep secrets and personal data out of logs. Never log full payloads when they may contain user data.
- Test duplicate delivery, concurrent workers, timeout, crash/restart, retry exhaustion and recovery.

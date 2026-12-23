# API instructions

Follow [repository-root AGENTS.md](../../AGENTS.md); this file adds only API-specific constraints.

- Trace route registration, middleware, schemas, domain/service calls, persistence and all consumers before editing.
- Validate untrusted request input at the route boundary using packages/contracts and existing Zod conventions.
- Keep business rules in packages/domain. Routes orchestrate; they must not duplicate domain decisions.
- Enforce authentication, role, ownership and resource authorization server-side. Never rely on frontend visibility.
- Classify every route in apps/api/src/durability.ts as DURABLE_ROUTES or STATELESS_ROUTES as appropriate. A route whose data lives only in process memory belongs in neither list, so that its response is labelled ephemeral.
- Run exactly one API process per database: the core read model is boot-hydrated and process-local. Several long-tail modules also retain process-local state; consult docs/quality/OPERATIONS.md before assuming restart durability or horizontal scaling.
- Respect maintenance mode, idempotency, rate limits, timeouts and error conventions.
- Focused validation: pnpm test:integration for API flows; pnpm test:pg for database-backed behavior with TEST_DATABASE_URL pointing to a disposable database; pnpm test:security for auth/security boundaries.
- Test unauthorized, foreign-resource, missing-resource, invalid-input, retry, duplicate-submit and concurrency paths. Do not weaken auth, RLS, security sweeps or persistence-honesty checks.

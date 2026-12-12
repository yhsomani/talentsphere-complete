# API instructions

Follow the repository-root AGENTS.md; this file adds only API-specific constraints.

- Trace route registration, middleware, schemas, domain/service calls, persistence and all consumers before editing.
- Validate untrusted request input at the route boundary using packages/contracts and existing Zod conventions.
- Keep business rules in packages/domain. Routes orchestrate; they must not duplicate domain decisions.
- Enforce authentication, role, ownership and resource authorization server-side. Never rely on frontend visibility.
- Classify every route in apps/api/src/durability.ts as DURABLE_ROUTES or STATELESS_ROUTES as appropriate; do not claim durability for ephemeral storage.
- Respect maintenance-mode behavior, idempotency, rate limits, timeout and error conventions.
- Test unauthorized, foreign-resource, missing-resource, invalid-input, retry, duplicate-submit and concurrency paths.
- Do not weaken auth, RLS, security sweeps or persistence-honesty checks.

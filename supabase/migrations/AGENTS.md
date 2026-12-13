# Database migration instructions

Follow the repository-root AGENTS.md; this file adds only migration-specific constraints.

- Classify each migration using the root `AGENTS.md` R0–R4 model. Routine additive, backward-compatible schema changes are generally R2 and require impact analysis, consumer validation and independent review. Changes to authorization/RLS, payments, sensitive-data lifecycle, public contracts, or destructive/data-transforming operations are R3 and require explicit owner approval before implementation unless the user's request explicitly authorizes that specific work. Production data operations remain R4.
- Inspect current schema, migration history, generated types, application queries, foreign keys, indexes, triggers, policies and dependent code.
- Prefer additive, backward-compatible expand-and-contract changes. Consider mixed application versions during rollout.
- Make migrations safe against existing production-shaped data; do not assume an empty database.
- New tables must have appropriate RLS policies. Review grants, policies, ownership, indexes and foreign-key behavior.
- Consider locking, table rewrites, long-running operations, defaults, nullability, backfills, rollback and recovery.
- Preserve personal-data lifecycle and erasure-ledger requirements.
- Never run migrations against production or perform destructive data changes without explicit, specific authorization.
- Validate using the documented disposable/test database workflow and report exactly which database was used.

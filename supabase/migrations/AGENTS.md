# Database migration instructions

Follow the repository-root AGENTS.md; this file adds only migration-specific constraints.

- Treat migrations as R3 by default: obtain explicit owner approval before authoring or changing a migration unless the task explicitly authorizes that migration work.
- Inspect the current schema, migration history, generated types, application queries, foreign keys, indexes, triggers, policies and all dependent code.
- Prefer additive, backward-compatible expand-and-contract changes. Consider mixed application versions during rollout.
- Make migrations safe against existing production-shaped data; do not assume an empty database.
- New tables must have appropriate RLS policies. Review grants, policies, ownership, indexes and foreign-key behavior.
- Consider locking, table rewrites, long-running operations, defaults, nullability, backfills, rollback and recovery.
- Preserve personal-data lifecycle and erasure-ledger requirements.
- Never run migrations against production or perform destructive data changes without explicit, specific authorization.
- Validate using the documented disposable/test database workflow and report exactly which database was used.

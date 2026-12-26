# Database migration instructions

Follow [repository-root AGENTS.md](../../AGENTS.md); this file adds only migration-specific constraints.

- Every SQL migration is R3, including additive and backward-compatible migrations. Obtain explicit owner approval before authoring or changing one, then obtain independent review. A general repository-improvement request is not migration approval.
- Inspect current schema, migration history, generated types, application queries, foreign keys, indexes, triggers, policies and dependent code.
- Prefer additive, backward-compatible expand-and-contract changes. Consider mixed application versions during rollout.
- Make migrations safe against existing production-shaped data; do not assume an empty database.
- New tables require appropriate RLS. Review grants, policies, ownership, indexes and foreign-key behavior.
- Consider locking, table rewrites, long-running operations, defaults, nullability, backfills, rollback and recovery.
- Preserve personal-data lifecycle and erasure-ledger requirements.
- Never edit an applied migration; add a new numbered file. Never run migrations against production or perform destructive data changes without explicit, specific R4 authorization and operational safeguards.
- For every new migration, add meaningful static regression coverage under `tests/unit/**/*.test.ts` and include the exact migration filename in that test. The GAP-085 inventory must discover references across the complete unit-test tree recursively; do not rely on a single monolithic test file or a test that only mentions the filename without checking its important behavior.
- Run `pnpm test:unit` and validate the SQL using the existing disposable PostgreSQL migration/test workflow. Run `pnpm test:pg` only with `TEST_DATABASE_URL` pointing to a disposable test database.
- Validate using the documented disposable/test database workflow and report exactly which database was used.

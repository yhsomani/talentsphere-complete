# Test suite instructions

Follow [repository-root AGENTS.md](../AGENTS.md); this file adds only test-specific constraints.

- Unit: tests/unit; run pnpm test:unit.
- Integration: tests/integration; run pnpm test:integration.
- Security: tests/security; run pnpm test:security.
- Browser E2E: tests/e2e; run pnpm test:e2e. Accessibility and performance subsets use pnpm test:a11y and pnpm test:performance.
- PostgreSQL integration: tests/pg; run pnpm test:pg only with TEST_DATABASE_URL pointing to a disposable test database.
- Tests must prove observable behavior with meaningful assertions, not merely execute code.
- Every SQL migration must be named by at least one meaningful regression test under `tests/unit/**/*.test.ts`. Keep the GAP-085 migration inventory check exhaustive: it must scan the entire unit-test tree recursively, not only one test file. When adding a migration, add its filename to the relevant test and verify the inventory test detects it.
- For migration changes, run `pnpm test:unit` and validate the SQL through the existing disposable PostgreSQL migration/test workflow. Run `pnpm test:pg` only with `TEST_DATABASE_URL` pointing to a disposable test database; never use production or hosted Supabase for local migration validation.
- For bug fixes, demonstrate that the regression test fails against unfixed behavior when feasible.
- Prefer realistic integration/contract/database/browser tests for boundaries where mocks would hide defects.
- Cover failure paths: invalid input, missing/foreign resources, retries, duplicate requests, concurrency, timeout, cancellation, restart and partial failure as relevant.
- Avoid brittle timing, shared mutable state, test-order dependencies and excessive mocking. Clean up test data; never point destructive tests at production.
- Existing tests/*.ps1 scripts are manual PowerShell helpers, not package scripts or CI suites. Do not count them as automated validation; remove only in a separately reviewed cleanup after confirming no operator relies on them.
- Report exact commands and outcomes; distinguish PASSED, FAILED, NOT RUN, BLOCKED and PARTIAL.

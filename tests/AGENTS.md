# Test suite instructions

Follow the repository-root AGENTS.md; this file adds only test-specific constraints.

- Tests must prove observable behavior with meaningful assertions, not merely execute code.
- For bug fixes, demonstrate that the regression test fails against the unfixed behavior when feasible, then passes with the fix.
- Prefer realistic integration/contract/database/browser tests for boundaries where mocks would hide defects.
- Cover failure paths: invalid input, missing/foreign resources, retries, duplicate requests, concurrency, timeout, cancellation, restart and partial failure as relevant.
- Avoid brittle timing, shared mutable state, test-order dependencies and excessive mocking.
- Clean up test data and resources. Never point destructive tests at production.
- Report exact commands and outcomes; distinguish PASSED, FAILED, NOT RUN, BLOCKED and PARTIAL.

# Domain package instructions

Follow [repository-root AGENTS.md](../../AGENTS.md); this file adds only domain-specific constraints.

- Keep business rules, invariants and state transitions in this package; avoid framework, HTTP, database and UI dependencies.
- Prefer deterministic, side-effect-free functions and explicit inputs/outputs.
- Known narrow exception: packages/domain/src/auth.ts reads PASSWORD_PBKDF2_ITERATIONS from process.env at call time so tests can override the password-hash work factor. Keep this configuration read isolated; do not spread environment access or side effects through domain modules.
- Validate invariants at domain boundaries and return typed, actionable errors using existing conventions.
- Preserve compatibility for existing callers; search all consumers before changing exported types or behavior.
- Test normal, boundary, invalid, transition, repeated-call and conflicting-state cases with pnpm test:unit; use pnpm test:integration for cross-package behavior.
- Do not duplicate domain rules in API routes, workers or frontend components.

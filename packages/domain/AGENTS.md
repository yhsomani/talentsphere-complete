# Domain package instructions

Follow the repository-root AGENTS.md; this file adds only domain-specific constraints.

- Keep business rules, invariants and state transitions in this package; avoid framework, HTTP, database and UI dependencies.
- Prefer deterministic, side-effect-free functions and explicit inputs/outputs.
- Validate invariants at domain boundaries and return typed, actionable errors using existing conventions.
- Preserve compatibility for existing callers; search all consumers before changing exported types or behavior.
- Test normal, boundary, invalid, transition, repeated-call and conflicting-state cases.
- Do not duplicate domain rules in API routes, workers or frontend components.

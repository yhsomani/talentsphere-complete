# Shared contracts instructions

Follow [repository-root AGENTS.md](../../AGENTS.md); this file adds only contract-specific constraints.

- Treat exported request/response schemas and types as public interfaces shared by web and API.
- Inspect all consumers before changing field names, optionality, defaults, validation or response shape.
- Prefer additive, backward-compatible evolution. Breaking changes require explicit owner approval and a coordinated migration plan.
- Keep runtime validation and inferred TypeScript types aligned.
- Add boundary-value, malformed-input and compatibility tests under tests/unit; run pnpm test:unit. Add API boundary coverage under tests/integration and run pnpm test:integration.
- Do not place business decisions here; those belong in packages/domain.

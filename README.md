Use Node 24 (the CI runtime), pnpm 11.29.0 (the root `packageManager`), and a
local PostgreSQL database. The commands below are operator setup instructions.
**Agents must follow [AGENTS.md](AGENTS.md): classify changes by risk and task
authorization. Installs, builds, emitting typechecks and cache writes must be
scoped, understood and validated; cross-module build or dependency configuration
changes follow R2, while production credentials and destructive operations
retain R3/R4 controls.**

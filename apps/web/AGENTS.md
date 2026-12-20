# Web application instructions

Follow [repository-root AGENTS.md](../../AGENTS.md); this file adds only web-specific constraints.

- Inspect route definitions, component tree, API clients and all callers before changing behavior; follow only routes and data flows that are present in source.
- packages/ui/src/tokens.ts contains design tokens. Use those tokens and verify component exports in source before relying on them.
- Cover loading, empty, error, success, disabled and permission-denied states as applicable.
- Preserve keyboard navigation, semantic HTML, accessible names, focus management, screen-reader announcements and reduced-motion behavior.
- Authenticated JSON requests follow established API client conventions in apps/web/src/lib/api.ts; inspect documented exceptions before changing them.
- A UI restriction is not authorization. Enforce permissions on the server.
- Test responsive layouts, long content, slow/failed requests, duplicate actions and stale state. For user-visible changes run pnpm test:e2e and, where relevant, pnpm test:a11y; obtain browser evidence using any available authorized browser tool. Reticle is optional.
- Keep business rules in packages/domain and request/response types in packages/contracts.

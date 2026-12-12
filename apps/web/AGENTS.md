# Web application instructions

Follow the repository-root AGENTS.md; this file adds only web-specific constraints.

- Inspect route definitions, loaders/actions, shared components, API clients and all callers before changing behavior.
- Use shared UI primitives and design tokens from packages/ui/src/tokens.ts. Do not introduce hard-coded colors or spacing when tokens exist.
- Cover loading, empty, error, success, disabled and permission-denied states as applicable.
- Preserve keyboard navigation, semantic HTML, accessible names, focus management, screen-reader announcements and reduced-motion behavior.
- Authenticated JSON requests must follow the established API client conventions in apps/web/src/lib/api.ts; inspect documented exceptions before changing them.
- Do not infer that a UI restriction is authorization. Enforce permissions on the server.
- Test responsive layouts, long content, slow/failed requests, duplicate actions and stale state. Use browser verification for user-visible changes when available and authorized.
- Keep business rules in packages/domain and request/response types in packages/contracts.

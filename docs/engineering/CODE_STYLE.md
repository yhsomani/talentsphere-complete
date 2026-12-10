# TalentSphere — CODE_STYLE.md v6.0

## 1. TypeScript

- strict mode;
- explicit public types;
- avoid `any`;
- prefer discriminated unions for domain states;
- no implicit `undefined` assumptions;
- validate external input.

## 2. Naming

- `camelCase`: variables/functions.
- `PascalCase`: components/classes/types.
- `UPPER_SNAKE_CASE`: true constants only.
- IDs use stable prefixes (`F-`, `J-`, `BR-`, etc.).
- filenames use `kebab-case` or repository-standard convention consistently.

## 3. Structure

> **State at 2026-12-10 (checked against the code).** There is no use-case layer: route modules (`apps/api/src/*-routes.ts` and `server.ts`) call `packages/domain` rules and the stores in `apps/api/src/storage/` directly, and `server.ts` is still large while ADR-022 moves routes out one PR at a time. "Routes are thin" is a target, not a description. Persistence sits behind the stores; provider adapters (email, billing, files) are the adapters named below. The "avoid `any`" rule in section 1 is not met everywhere: a search of `apps` and `packages` source (excluding `dist` and `node_modules`) finds 45 `: any`, `as any` or `<any>` sites, 37 of them in `apps/api/src/server.ts`.

- Routes are thin.
- Use cases contain application orchestration.
- Domain contains business rules.
- Repositories hide persistence.
- Adapters hide providers.

## 4. React

- functional components;
- hooks for behavior;
- no business rules buried in JSX;
- accessible semantics;
- explicit loading/error/empty states.

## 5. Errors

Use typed/canonical error codes. Do not throw strings. Preserve request IDs through error paths.

## 6. Async

- timeout external calls;
- bounded retries;
- idempotency for retriable side effects;
- abort/cancel when relevant.

## 7. Database

- migrations are reviewed;
- constraints preferred over application-only assumptions;
- no ad hoc production schema edits;
- RLS policy tests accompany policy migrations.

## 8. Security

Never:
- commit secrets;
- log tokens/passwords;
- trust client role flags;
- expose raw DB errors;
- pass unrestricted user content to external providers.

## 9. Abstraction Rule

Do not create an abstraction before a real reuse or boundary need exists. Shared abstractions require ownership and tests.

## 10. PR Rule

A PR changing behavior must update affected:
- tests;
- analytics;
- docs;
- migration;
- feature status;
- ADR/decision record where material.

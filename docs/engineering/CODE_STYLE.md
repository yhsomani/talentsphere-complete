# TalentSphere — CODE_STYLE.md v6.0

> **Status.** Living document: coding conventions. [AGENTS.md](../../AGENTS.md) wins where the two differ.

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

> **As-built snapshot at `eaa26ad06af4a8ec3ce0c901c9c66240cded3006` (2026-12-20).** TalentSphere is a pnpm modular monolith: React/Vite web, Fastify API and PostgreSQL worker, with six shared packages. There is no repository-wide application use-case layer. Feature route modules have been extracted incrementally, while `apps/api/src/server.ts` remains a large composition/route file (7,712 lines in this snapshot). Routes call domain functions and storage adapters directly in several flows. The central `packages/contracts/src/index.ts` contains about 216 Zod schema declarations (1,909 lines); `apps/api/src/storage/core-store.ts` contains the store contract plus memory and PostgreSQL implementations (1,250 lines). These are measured facts about this revision, not thresholds or requirements.

**Rules for evolution**

- Keep the modular-monolith boundary. Do not create a service, process, package layer or abstraction merely because a file is large or a graph level exists.
- Extract routes one coherent feature slice at a time. Preserve route paths, middleware order, validation, authorization, error semantics and side effects; update contract/integration/E2E evidence in the same change. Do not do a whole-server rewrite based on line count.
- Introduce an application/use-case layer only when a real orchestration boundary or reuse need is demonstrated. Do not force every route through a generic use-case wrapper.
- Split contracts by domain only when ownership and navigation materially improve. Keep the public `packages/contracts` barrel stable, avoid duplicate schema definitions and add compatibility/consumer checks before moving exports.
- Split storage contracts, memory storage and PostgreSQL adapters incrementally only at clear responsibility boundaries. Preserve identical behavior, transaction semantics, single-writer assumptions and test-adapter parity.
- Replace unsafe `any` use opportunistically with `unknown`, explicit public types and validated/narrowed values. Do not run a blind mass replacement that obscures runtime shape or breaks public contracts.
- Classify route/state behavior as durable, stateless or ephemeral using `apps/api/src/durability.ts`. A SQL table's existence does not prove an entire feature is durable; verify writes, reads, restart behavior, ownership and failure recovery.
- Introduce route-level lazy loading or other performance optimizations only after measuring a relevant user-facing baseline and demonstrating a regression or material benefit.

The target responsibilities remain useful where implemented: routes/adapters handle transport and provider boundaries; domain modules own business rules; storage adapters hide persistence; orchestration belongs in an explicit application boundary only when the code has a real need for one.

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

# Frontend Architecture

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

> **Interface rebuilt on 2026-12-22 (ADR-050).** The component names, control counts and CSS files on this page describe the old interface and no longer exist; routes, guards and API calls are unchanged. Current design: [UI_UX_DESIGN_SYSTEM.md](../../experience/UI_UX_DESIGN_SYSTEM.md).

React 19 + TypeScript + Vite, `react-router-dom`. Server state is a small `fetch` helper; there is no TanStack Query, Redux or Zustand (no import of them in `apps/web/src`).

| Concern | Finding | Evidence |
| --- | --- | --- |
| Bootstrap | `main.tsx` renders `<App/>` in StrictMode; `App` wraps `BrowserRouter` in `SessionProvider` | `apps/web/src/main.tsx`, `App.tsx` |
| Routing | 33 route entries under a single `Layout` route; 20 guarded with `RequireAuth`; `*` → NotFoundPage | `App.tsx` |
| Global state | One React context (`SessionContext`): `status` anonymous/loading/ready/error, user, profile, memberships, `isRecruiter`, `isRestricted` | `lib/SessionContext.tsx` |
| Local state | `useState`/`useEffect` per page; no shared cache layer | pages |
| API client | `apiFetch` (sends the `ts_session` cookie with `credentials: 'same-origin'` and the `X-TalentSphere-CSRF` header, ADR-019; one 401 policy) and `apiJson` (JSON, 20 s timeout, `ApiError` with server message) | `lib/api.ts` |
| Storage | `localStorage` key `talentsphere_user` (non-secret signed-in marker; the legacy `talentsphere_token` key is only removed); `sessionStorage` `talentsphere_session_ended`; no IndexedDB use found | `lib/session.ts` |
| Offline / PWA | web manifest present; `usePwaCapability` only *detects* display mode and a controlling service worker. Service-worker registration in `apps/web`: apps/web/src/main.tsx, so there is no offline cache, sync or queue | `pwa.ts`, `public/manifest.webmanifest` |
| Hooks | `usePageMeta` (title/description) and `usePwaCapability`; no data-fetching hooks | `hooks/usePageMeta.ts`, `pwa.ts` |
| Client libraries | `api` (fetch helpers), `session` (storage + `talentsphere:session` event), `notifications` (`talentsphere:notifications-changed` event, link targets), `format` (dates, money, status labels, `safeHref`), `idempotency`, `career`, `course`, `messages`, `types` | `lib/*.ts` |
| Rule copies | `APPLICATION_TRANSITIONS` mirrors domain `ALLOWED_APPLICATION_TRANSITIONS` (identical today); `JOB_TRANSITIONS` mirrors domain `ALLOWED_JOB_TRANSITIONS` (identical today): used to offer only valid status changes in the UI; the API re-checks with the domain function | `lib/types.ts` |
| Layout | one-row header at every width; role-specific nav sets; account menu; live-region route announcer; unread-notification badge polled on route change | `components/Layout.tsx` |
| UI primitives | 29 components in `components/ui` (Badge, Button, Card, EmptyState, Field, Input, LoadError, Modal, Notice, PageHeader, ...) | `components/ui` |
| Error boundary | `RouteErrorBoundary` | `components/RouteErrorBoundary.tsx` |
| Idempotency | client helper for idempotency keys (used by checkout) | `lib/idempotency.ts` |
| Tokens / design | colours read from `packages/ui` tokens in Layout | `Layout.tsx` imports |

Every screen, its API calls and interactions: [Screen and interaction inventory](../ui/SCREEN_INTERACTION_INVENTORY.md). Component → API edges are `CALLS` edges in the graph (screens: 28/33 call at least one API directly).

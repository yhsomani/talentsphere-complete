# TalentSphere — UI_UX_DESIGN_SYSTEM.md v8.0

> **Status.** Sections 1 to 4 describe the web app as built, read from `packages/ui/src/tokens.ts` and `apps/web/src` on 2026-12-22, after the frontend was removed and rebuilt from nothing at the owner's request ([ADR-050](../engineering/DECISIONS.md#adr-050--replace-the-web-frontend-with-a-new-design-built-from-the-product-requirements)) and then restyled from the owner's reference design ([ADR-052](../engineering/DECISIONS.md#adr-052--restyle-the-web-app-from-the-owners-reference-design)). Sections 5 to 9 hold requirements; each says what is built and what is still a target.
>
> **Targets not built:** dark mode, bottom sheets, the SYNCING state, and the onboarding, skill-explorer, recruiter-search, interview, community and institution screen families. See GAP-066 in the [gap register](../governance/GAP_REGISTER.md).

## 1. Design Intent

TalentSphere should feel:
- trustworthy;
- calm;
- intelligent without being theatrical;
- dense enough for professionals;
- progressive rather than overwhelming;
- mobile-native;
- accessible.

### The idea: claim and proof

The product exists because anyone can write anything in a résumé. Its one special thing is that a claim can carry the name of someone who stands behind it. So every record that can be confirmed is drawn like a tear-off form: what the person says on the left, a dotted perforation, and who stands behind it on the right. On a phone the proof side sits below the claim and the perforation runs across. This is the `Claim` component (`apps/web/src/components/ui/Proof.tsx`), used for work history (`EvidencePage.tsx`), applicants (`HiringJobPage.tsx`) and, in a smaller form with its score, the example on the landing, sign-in and sign-up pages (`ExampleRecord.tsx`). Everything around it is quiet on purpose.

How far a claim is confirmed is shown by a drawn mark and by words, never by colour alone (`ProofMark`, `TIER_MEANING`):

| Level | Mark | Meaning |
| --- | --- | --- |
| `none` | Open dashed box | Not claimed or not shown yet |
| `said` | Empty box | Only the person says so |
| `part` | Ticked box | Confirmed in part |
| `full` | Box ticked twice | Vouched for by someone they worked with |

## 2. Core Rules

- Progressive disclosure, honest loading, actionable empty states, error recovery, consistent keyboard and focus behaviour.
- Motion only answers something the person did. A page does not animate when it opens; the only repeating motion is the spinner on a busy button.
- No critical information is encoded only through colour.
- Three layers, each a step lighter: the page, a panel for a section, an item inside it for one record. There is no fourth layer; a list inside a record is separated by lines.
- One primary button in a region.
- At most one solid amber card on a page, for the thing that page is about: the next step on a dashboard, the example on the landing, sign-in and sign-up pages. Text on it is ink and its button is ink.
- Sentence case everywhere. Buttons say what happens ("Publish job", not "Submit"). Errors say what went wrong and what to do.
- No invented numbers, charts, people, photos or quotes. An account without a photo shows its initials. The landing page shows an example record and says that it is an example.
- Dark mode is a target and is not built.

## 3. Design Tokens

`packages/ui/src/tokens.ts` is the only source. `apps/web/src/styles/tokens.css` repeats the values as custom properties, and `tests/unit/design-token-colors.test.ts` fails when the two differ, when a colour is written anywhere else in the web app's CSS or TypeScript, or when text is set below 12px.

### Colour

The palette follows the owner's reference: a warm light page, soft panels and amber. Each colour has one job.

| Role | Token | Used for |
| --- | --- | --- |
| Warm ink | `ink.strong`, `ink.base`, `ink.muted` | Text, in three strengths; the focus outline; the selected segment |
| Amber | `action.base`, `action.hover`, `action.soft`, `action.tint` | The main action, progress, the selected option, and three strengths of bar in a chart |
| Dark amber | `action.text` | Links and quiet buttons |
| Yellow | `flag.*` | Something is waiting on the person reading. Nothing else is yellow |
| Red | `danger.*` | Errors and actions that cannot be undone |
| Warm grey to near-white | `surface.page`, `surface.panel`, `surface.item`, `surface.inset` | The page, a section, a record or field, and chips set back from them |
| Navigation | `surface.nav`, `surface.navActive` | The pill that holds the destinations, and the page someone is on |
| Lines | `line.soft`, `line.control` | Dividers; edges of fields (at least 3:1) |

Amber is too light to carry white text or to be read as text. Buttons therefore have ink on amber, links use dark amber, and the focus outline is ink. `tests/unit/web-shell.test.ts` checks every text colour on every surface (at least 4.5:1).

Green is not used. In this product "confirmed" is ink and a tick, not a traffic light.

### Type

One family, Urbanist (variable weight, SIL Open Font License, served from `apps/web/public/fonts`). Page titles and figures are large and light; labels are small and heavier. Text sizes run from 13px to 38px, and dashboard figures are 44px. Body text is 17px, because Urbanist's letters are small for their size; line length is capped for reading.

### Space, shape, layers and motion

- Space: 4, 8, 16, 24, 32, 48 and 72px.
- Corners: 12px on fields, 16px on items, 22px on panels and dialogs (`radius.control`, `radius.item`, `radius.panel`). Buttons, chips, counts and the navigation are pills (`radius.pill`); icon buttons are circles.
- Layers: tabs, header, menu, dialog, palette, skip link (`zIndex`).
- Motion: 120ms and 200ms; `prefers-reduced-motion` removes both (`styles/base.css`).

## 4. Component Architecture

Promotion rule: a component stays feature-local until a second meaningful reuse.

| File in `apps/web/src/components/ui` | What it holds |
| --- | --- |
| `Page.tsx` | Page frame and heading (with an optional quiet line above it), sections, rows and fact lists |
| `Button.tsx` | Buttons and links that look like buttons, with a busy state |
| `Field.tsx` | Label, control, hint and error, tied together for screen readers |
| `Feedback.tsx` | Notices, loading, empty and failed-to-load states. `Notice` with `takeFocus` moves focus to the message |
| `Modal.tsx` | Dialog with focus trap, Escape and focus return. With `dirty`, closing asks before discarding what was typed |
| `ConfirmDialog.tsx` | The question asked before an action that cannot be undone |
| `Proof.tsx` | `Claim`, `ProofMark` and the words for each level |
| `Status.tsx` | One word per application or job status, the same on both sides; an offer is flagged in yellow because it waits on the candidate |
| `Stages.tsx` | `StageTrack`, one application's journey, and `StageCounts`, how many applicants stand at each stage |
| `Avatar.tsx` | Initials in a circle for a person, a rounded square for a company; always beside the name and hidden from screen readers |
| `Icons.tsx` | The icons used by navigation and controls; none is decorative |

### How the main screens are laid out

| Screen | Layout |
| --- | --- |
| Dashboard | The next step in one amber card (`NextMove.tsx`: the first open step is large and carries the button, the rest stay in a short list), beside one picture: verification score per role for a candidate (`ProofChart.tsx`), applicants by stage for a hiring team. Then the figures, then recent records |
| Applications | One card per application: company, status, the named stages, then what the status means and what can be done |
| Messages | From 1024px a list of conversations beside the open one; below that, one at a time. Their messages are on the left, yours on the right |
| Landing, sign-in, sign-up | The words or the form on one side, the example record on the other |
| Courses, challenges, projects | Tiles. Records to be read or compared (jobs, applicants, notifications) stay in rows |
| Forms | From 1024px short fields share a line; long text and buttons take the whole width |

A chart is drawn only from numbers the API returned, and each bar has its number in text beside it.

Two shared hooks in `apps/web/src/hooks`: `useAction` tracks busy state per action, so a second click on one in flight is ignored and other rows stay usable; `useUnsavedChanges` asks before a reload, a closed tab or a followed link discards typed input (the browser's Back button is not covered). Buttons, icon buttons and segmented controls have a pressed (`:active`) style (`styles/ui.css`).

Styles are plain CSS in `apps/web/src/styles`: `tokens.css` (values), `base.css` (elements), `shell.css` (the frame and navigation), `ui.css` (shared components) and `pages.css` (what only one page needs).

## 5. Canonical States

This is the required vocabulary; not every screen has been checked against every state. `SYNCING` is not built, because nothing is changed offline. `OFFLINE` is a bar under the header (`Layout.tsx`); `RESTRICTED` limits navigation to the dashboard and profile (`navigation.ts`).

```text
IDLE
HOVER
FOCUS
PRESSED
LOADING
SUCCESS
ERROR
EMPTY
DISABLED
VALIDATION
PARTIAL
OFFLINE
SYNCING
PERMISSION_DENIED
RESTRICTED
```

Domain lifecycle:
`PENDING`, `PROCESSING`, `VERIFIED`, `REJECTED`, `EXPIRED`, `REVOKED`, `DISPUTED`, `ARCHIVED`.

## 6. Micro-Interaction Contract

```text
Trigger
→ User action
→ State change
→ Immediate feedback
→ Result
→ Next best action
```

Define interaction behavior for:
- save/bookmark;
- autosave;
- upload/processing;
- assessment timer/submission;
- streaming AI;
- application submission;
- matching explanation;
- messaging;
- notification;
- offline sync;
- destructive actions.

## 7. Accessibility

Target WCAG 2.2 AA. Automated checks: `tests/e2e/accessibility*.spec.ts`. No manual audit with assistive technology is recorded.

Required:
- keyboard navigation;
- visible focus;
- logical focus management;
- semantic HTML;
- labels and descriptions;
- screen reader status messages;
- accessible dialogs;
- accessible tables;
- reduced motion;
- sufficient touch target sizing;
- zoom/reflow support.

## 8. Responsive Behavior

Do not simply scale a desktop layout down.

| | Below 1024px | From 1024px |
| --- | --- | --- |
| Signed in | One-row top bar (60px) with the bell and a menu that lists every destination, and a tab bar at the bottom with the main ones. The tab bar is left out when the window is 480px high or less | One top bar (72px): the destinations in a centred pill, then round buttons for "Go to page" (also Ctrl K), Messages, Notifications and the account menu, which shows the person's initials. Below 1200px the brand is its mark alone |
| Signed out | One-row top bar and menu | One top bar, with the destinations in the same pill |

- The reference design shows a wide screen only. The narrow layout keeps the earlier structure in the new colours and shapes.
- Records put their proof beside the claim from 768px and below it on narrower screens.
- Every page works at 320px, and at 200% zoom, without sideways scrolling (`tests/e2e/responsive.spec.ts`).
- The main destinations depend on the role: `destinationsFor` in `apps/web/src/components/navigation.ts`.
- Bottom sheets remain a target; dialogs are used instead.

## 9. Core Screen Families

- Landing
- Auth
- Onboarding
- Dashboard
- Profile
- Evidence portfolio
- Skill explorer
- Goal/readiness
- Learning catalog
- Course player
- Challenge/assessment
- Job search/detail
- Application tracker
- Recruiter search/pipeline
- Interview
- Messages
- Notifications
- Communities
- Institution admin
- Admin/moderation
- Settings/privacy
- Career workspace

## 10. Detailed Micro-Interaction Corpus

The 100-pattern micro-interaction register is canonical in [`SSOT.md`](../SSOT.md), Appendix D. The copy that was here has been removed to keep one authority per topic.

## 11. UX Acceptance

Every major feature needs:
- happy path;
- loading;
- empty;
- error;
- offline/reconnect where applicable;
- permission denied;
- destructive action safety;
- keyboard/focus;
- reduced-motion behavior.

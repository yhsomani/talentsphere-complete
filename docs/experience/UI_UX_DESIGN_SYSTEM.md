# TalentSphere experience: screens, states and design

> **Status.** Describes the web app as built, read from `apps/web/src` and `packages/ui/src/tokens.ts` at `d26e015c` on 2026-12-22, after the frontend was replaced ([ADR-050](../engineering/DECISIONS.md#adr-050--replace-the-web-frontend-with-a-new-design-built-from-the-product-requirements)) and restyled ([ADR-052](../engineering/DECISIONS.md#adr-052--restyle-the-web-app-from-the-owners-reference-design)); §1 to §4 were updated for [ADR-053](../engineering/DECISIONS.md#adr-053--one-sheet-for-each-page-and-nothing-that-only-decorates) on 2026-12-23, and §2 to §4 for [ADR-057](../engineering/DECISIONS.md#adr-057--review-every-screen-against-the-ui-ux-pro-max-guidelines) on 2026-12-24. It is a read of the source, not a test result. Anything required but not built says so.
>
> **This document owns** routes, navigation, screen states, design and wording. Journeys are in [JOURNEY_REGISTRY.md](JOURNEY_REGISTRY.md), what is in the release is in [PRD §8](../product/PRD.md#approved-first-release-2026-12-22), API errors are in [API_CONTRACTS.md](../engineering/API_CONTRACTS.md), and how the web app is built is in [ARCHITECTURE.md](../ARCHITECTURE.md) §15.

## 1. Design intent

TalentSphere should feel trustworthy, calm and accessible. It should be dense enough for professionals, reveal detail step by step, and work as well on a phone as on a desk.

### The idea: claim and proof

Anyone can write anything in a résumé. The one special thing here is that a claim can carry the name of someone who stands behind it. That idea is drawn in two ways, and everything around them is quiet on purpose.

- **The career record** (`apps/web/src/components/RecordChart.tsx`) shows a career as one picture.
  - Each line is a slice of time, as tall as the role held then is proven (`verificationScore`, out of 100). A role only its owner vouches for is short and grey. A gap stays empty.
  - Two rules mark what a confirmed work email (40) and a manager's reference as well (70) reach.
  - The roles are listed under it as buttons with their score in text. Choosing one lights up its lines and brings it in front of a role it overlaps.
  - Every role has at least two lines. The picture covers at least three years and is lower while nothing is proven.
  - It stands on the candidate dashboard and the work history page. On the landing, sign-in and sign-up pages it shows made-up data and says that it is an example (`ExampleRecord.tsx`).
- **The claim card** (`Claim` in `apps/web/src/components/ui/Proof.tsx`) shows what the person says and, set into the same card, who stands behind it. It is used for work history (`EvidencePage.tsx`) and applicants (`HiringJobPage.tsx`).

How far a claim is confirmed is shown by a drawn mark and by words, never by colour alone (`ProofMark`, `TIER_MEANING`):

| Level | Mark | Meaning |
| --- | --- | --- |
| `none` | Dashed circle | Not claimed or not shown yet |
| `said` | Empty circle | Only the person says so |
| `part` | Circle with a tick | Confirmed in part |
| `full` | Filled circle, ticked twice | Vouched for by someone they worked with |

## 2. Core rules

- Motion only answers something the person did. A page does not animate when it opens. The only repeating motion is the spinner on a busy button.
- There are two layers: the warm page and one soft white sheet on it. Sections that follow each other share the sheet, with a hairline where they meet, and so do the records in a section. Only things to pick from (tiles) and applicants on the board are cards of their own. A choice, a message or the proof side of a claim is set back into the sheet with a tint.
- Nothing that lies flat on the page has a shadow. A shadow means that something is in front of the page: a menu, the tab bar, a round button under the pointer.
- A line under a page title or a heading says something the title does not. If it would only repeat it, it is left out.
- A picture comes before its numbers. The numbers stand under it in the size of text.
- A region has one primary button. On the hiring board only applicants waiting for a first review have one.
- Amber comes in small amounts: the main action, progress, the chart and the selected option. No large area is solid amber.
- A link inside a sentence is underlined. A record's name, a link beside a heading and a quiet button are not, until they are pointed at.
- Small facts about a record (place, type, date) are plain text after an icon that says what kind of fact it is (`Meta.tsx`).
- A finger has room: below 1024px, or wherever the pointer is coarse, every button and stand-alone link is at least 44px high (`--touch`). What should look small keeps its look and grows its target. `tests/e2e/ui-controls.spec.ts` checks it.
- A button that needs something first stays usable and says what is missing beside the field. It is switched off only while its request runs. Exceptions, because they wait for a deliberate step: deleting an account, and submitting a reference.
- What takes something away is red before it is pressed (`quiet-danger`), and the question that follows has the solid step (`danger`).
- A success, a warning and an error each have a mark of their own as well as a tint (`Notice`).
- Nothing is invented: no numbers, charts, people, photos or quotes. An account without a photo shows its initials. A chart is drawn only from numbers the API returned, the labelled example aside, and every number in it is also in text beside it.

## 3. Design Tokens

`packages/ui/src/tokens.ts` is the only source. `apps/web/src/styles/tokens.css` repeats the values as custom properties. `tests/unit/design-token-colors.test.ts` fails when the two differ, when a colour is written anywhere else in the web app's CSS or TypeScript, or when text is set below 12px.

### Colour

The palette follows the owner's reference: a warm light page, soft panels and amber. Each colour has one job.

| Role | Token | Used for |
| --- | --- | --- |
| Warm ink | `ink.strong`, `ink.base`, `ink.muted` | Text, in three strengths; the focus outline; the selected segment |
| Amber | `action.base`, `action.hover`, `action.soft`, `action.tint` | The main action, progress, the selected option, and the lines of a chart |
| Dark amber | `action.text` | Links and quiet buttons |
| Yellow | `flag.*` | Something is waiting on the person reading. Nothing else is yellow |
| Red | `danger.*` | Errors and actions that cannot be undone |
| Warm grey to white | `surface.page`, `surface.panel`, `surface.item`, `surface.inset` | The page, a card, a field or round button, and what is set back into a card |
| Navigation | `surface.nav`; `ink.strong` for the current page | The pill that holds the destinations. The page someone is on is ink with white text, like a chosen filter |
| Lines | `line.soft`, `line.control` | Dividers; edges of fields (at least 3:1) |

Amber is too light to carry white text or to be read as text. Buttons therefore have ink on amber, links use dark amber, and the focus outline is ink. `tests/unit/web-shell.test.ts` checks every text colour on every surface (at least 4.5:1).

Green is not used. In this product "confirmed" is ink and a tick, not a traffic light.

### Type

One family, Urbanist (variable weight, SIL Open Font License, served from `apps/web/public/fonts`). Page titles and figures are large and light; labels are small and heavier. Body text is 15.5px, and 16px below 1024px, secondary text and small facts 14px, statuses and hints 12.5px, page titles and figures up to 34px. The landing headline goes up to 64px. Field text stays at 16px or more below 1024px, because phones zoom into smaller fields. Line length is capped for reading.

### Space, shape, layers and motion

- Space: 4, 8, 16, 24, 32, 48 and 72px.
- Corners: 10px on fields, 14px on what is set into a card, 20px on cards and dialogs (`radius.control`, `radius.item`, `radius.panel`). Buttons, chips, counts and the navigation are pills (`radius.pill`); icon buttons are circles.
- Layers: tabs, header, menu, dialog, palette, skip link (`zIndex`).
- Widths: 640, 768, 1024 and 1280px (`breakpoints`). The styles also change at 1200px, which has no token.
- Motion: 120ms for a control that answers the pointer and for a menu, 200ms for a dialog and the chart (`motion`, repeated as `--duration-fast`, `--duration-normal` and `--ease-out`). `prefers-reduced-motion` removes both (`styles/base.css`). What opens may move, but its text is never see-through on the way: a backdrop fades its colour, not its opacity.

## 4. Components and layouts

A component stays with its page until a second real use.

| File in `apps/web/src/components/ui` | What it holds |
| --- | --- |
| `Page.tsx` | Page frame and heading, sections, rows and fact lists. `Facts` with `under` holds the numbers behind a picture |
| `Button.tsx` | Buttons and links that look like buttons, with a busy state |
| `Field.tsx` | Label, control, hint and error, tied together for screen readers. A password has a button that shows it; sending the form hides it again |
| `Feedback.tsx` | Notices, loading, empty and failed-to-load states. `Notice` with `takeFocus` moves focus to the message |
| `Modal.tsx` | Dialog with focus trap, Escape and focus return. With `dirty`, closing asks before discarding what was typed |
| `ConfirmDialog.tsx` | The question asked before an important action |
| `Proof.tsx` | `Claim`, `ProofMark` and the words for each level |
| `Status.tsx` | One word per application or job status, the same on both sides. An offer is flagged in yellow because it waits on the candidate |
| `Stages.tsx` | `StageTrack`, one application's journey, and `StageCounts`, how many applicants stand at each stage, with a line for each (in proportion when a stage holds more than 30) |
| `LongList.tsx` | A list with no upper limit: 50 rows, then 50 more on request. Focus goes to the first new row, and Back finds the list as long as it was left. Use it for every list that grows with the product; pass `more` from `usePagedList` when the server holds the rest |
| `Meta.tsx` | Small facts under a record, each after its icon |
| `Avatar.tsx` | Initials in a circle for a person, a rounded square for a company; always beside the name and hidden from screen readers |
| `Icons.tsx` | The icons used by navigation, controls and small facts; none is decorative |

| Shared part in `apps/web/src/components` | What it does |
| --- | --- |
| `Layout.tsx`, `navigation.ts`, `CommandPalette.tsx` | The frame, the destinations for each role, and "Go to page" |
| `NextMove.tsx` | The next step on the dashboard |
| `ConversationList.tsx`, `ReportButton.tsx` | The list of conversations; the report dialog for a job or a message |
| `SessionErrorNotice.tsx`, `DurabilityNotice.tsx`, `RouteErrorBoundary.tsx` | A failed session check; data the API says it does not keep; a page that crashed |
| `SkillsSection.tsx`, `CredentialsSection.tsx`, `ChangePasswordForm.tsx`, `SignOutOtherDevices.tsx` | Parts of the profile page |
| `ResumeFiles.tsx`, `PaidPlans.tsx`, `AuthFrame.tsx` | Résumé uploads; paid plans when checkout is enabled; the frame of the sign-in pages |

Eight hooks are shared (`apps/web/src/hooks`). `useScrollMemory` returns Back and Forward to the same place once the content has loaded. `useShownRows` remembers how much of a long list was open; `usePagedList` loads such a list from the server 50 rows at a time, and `useSettled` waits for typing to pause before it searches. `useAction` tracks busy state for each action, so a second click on one in flight is ignored and other rows stay usable. `useUnsavedChanges` asks before typed input is lost (§7). `useMediaQuery` loads content only where it is shown. `usePageMeta` sets the page title and description.

Styles are plain CSS in `apps/web/src/styles`: `tokens.css` (values), `base.css` (elements), `shell.css` (the frame and navigation), `ui.css` (shared components) and `pages.css` (what only one page needs).

### How the main screens are laid out

| Screen | Layout |
| --- | --- |
| Dashboard | A narrow column with the next step: the first open step is open and carries the button, the rest stay in a short list. When every step is done, what is waiting now takes the place of the list. Beside it one sheet with the picture that matters to the role and its numbers under it: the career record for a candidate, applicants by stage for a hiring team. Recent applications or open jobs follow. The page is headed with the person's name |
| Work history | The career record, then a claim card for each role. The proof sits beside the claim from 768px and below it on narrower screens |
| Applicants for a job | From 1200px a board with a column for each active stage. Below that the stages follow one another, with their cards side by side from 640px, and empty ones are left out. The proof is always below the claim. Hired and closed applicants are a list behind a filter. An application's note and evidence open in a dialog |
| Jobs | From 1024px the filters stay beside the list; below that they sit above it |
| Applications | One row per application: company and dates, what the status means with the named stages, and what can be done |
| Messages | From 1024px a list of conversations beside the open one; below that, one at a time. Switching clears the last conversation and its draft at once. Their messages are on the left, yours on the right |
| Landing | The promise, then the example record at the full width of the page, directly on it, with the steps that prove a role above it. Choosing a step changes the record. From 900px the steps stand side by side; below that only the chosen one is open. One sheet follows: looking for work, hiring, and what “verified” means |
| Pricing | One sheet with the two readers side by side from 768px |
| Sign-in, sign-up | The form; from 1024px the example record beside it |
| Courses, challenges, projects | Tiles. Records to be read or compared (jobs, applications, notifications) stay in rows |
| Forms | From 1024px short fields share a line; long text and buttons take the whole width |
| Dialogs | Below 640px a sheet at the bottom of the screen. From 640px a centred panel |

Every page must work at 320px, and at 200% text size, without sideways scrolling (`tests/e2e/responsive.spec.ts`, `tests/e2e/accessibility.spec.ts`).

## 5. Routes and screens

`App.tsx` holds 35 routes inside one `Layout`: 12 public, 22 behind `RequireAuth`, and one catch-all. `RequireAuth` checks only that the browser has a signed-in marker, which holds no secret, and sends everyone else to `/login?return=<address>`. No route has a role guard. `/hiring`, `/moderation` and `/admin` check the role inside the page. **What a page shows is a convenience. The API decides access on every call.**

Release follows PRD §8. "Outside" means that the feature has no release decision. "Support" means a page the release needs that has no feature of its own.

| Path | Page | Who can open it | Purpose | Release |
| --- | --- | --- | --- | --- |
| `/` | `LandingPage` | Everyone | Explain the product, lead to sign-up and jobs | GA (F-02) |
| `/login`, `/signup` | `LoginPage`, `SignUpPage` | Everyone | Sign in, then go to the return address or the dashboard. Create a candidate or recruiter account (`?role=recruiter`) | GA (F-01) |
| `/forgot-password`, `/reset-password` | `ForgotPasswordPage`, `ResetPasswordPage` | Everyone; the second needs the emailed link | Set a new password | GA (F-01) |
| `/checkout` | `CheckoutPage` | Everyone | Pricing. Paid plans, and the text about them, show only when checkout is enabled. Coming back from checkout shows a notice that does not claim a payment | Support (ADR-027) |
| `/privacy`, `/terms` | `PrivacyPage`, `TermsPage` | Everyone | Legal text, still a draft (T-002) | Support |
| `/jobs` | `JobsPage` | Everyone | Search and filter published jobs | GA (F-04) |
| `/jobs/:id` | `JobDetailPage` | Everyone; applying needs an unrestricted candidate account | Read a job, see the match, apply, report it | GA (F-25, F-36) |
| `/reference/:id` | `ReferencePage` | Whoever holds the emailed token (in the `#token=` fragment) | A referee answers a request | GA (F-94) |
| `/verify/:hash` | `VerifyPage` | Everyone | Check a proof or a certificate | GA for evidence proofs (F-96), NEXT for certificates (F-52) |
| `/dashboard` | `DashboardPage` | Signed in; different for candidate, hiring and restricted accounts | Next step and current figures | GA (F-03) |
| `/applications` | `ApplicationsPage` | Signed in; written for candidates | Track, withdraw, accept or decline | GA (F-04, F-06) |
| `/evidence` | `EvidencePage` | Signed in | "Work history": roles and their proof | GA (F-94) |
| `/resumes` | `ResumesPage` | Signed in | Create, edit, delete and upload résumés | GA (F-13) |
| `/profile` | `ProfilePage` | Signed in; a restricted account sees sign-in, export and delete only | Profile, skills, credentials, password, export, delete | GA (F-12, F-15, F-84) |
| `/settings` | `SettingsPage` | Signed in | Who can see and reach this person; whether the app can be installed and opens offline in this browser | GA (F-15, F-60) |
| `/messages`, `/messages/:id` | `MessagesPage`, `ConversationPage` | Signed in; participants only | Applicant and hiring team talk | GA (F-10) |
| `/notifications` | `NotificationsPage` | Signed in | In-app notices | GA (F-14) |
| `/hiring` | `HiringPage` | Signed in; other accounts see a notice | Company set-up, job posts and their status | GA (F-05, F-56) |
| `/hiring/jobs/:id` | `HiringJobPage` | Signed in; members who may review | Applicants by stage, decisions, first message | GA (F-06) |
| `/reports` | `ReportsPage` | Signed in, restricted accounts included | Own reports, decisions about this account or its content, appeals | GA (F-24) |
| `/moderation` | `ModerationPage` | Signed in; content for moderators and platform admins | Decide reports and appeals | GA (F-24) |
| `/admin` | `AdminPage` | Signed in; content for platform admins | Users, system health, maintenance, audit log | GA (F-17) |
| `/import` | `ImportPage` | Signed in, by address only | Import a profile file | NEXT (F-112) |
| `/career` | `CareerPage` | Signed in, by address only | Readiness check | NEXT (F-91) |
| `/goal` | `GoalPage` | Signed in, by address only | Career goal and the skills postings ask for | NEXT (F-95) |
| `/learning`, `/learning/:id` | `LearningPage`, `CoursePage` | Signed in, by address only | Courses and lessons | NEXT (F-07) |
| `/assessments` | `AssessmentsPage` | Signed in, by address only | "Challenges" | NEXT (F-08) |
| `/portfolio` | `PortfolioPage` | Signed in, by address only | Projects | NEXT (ADR-051) |
| `/network` | `NetworkPage` | Signed in, by address only | Connections | NEXT (F-09) |
| `*` | `NotFoundPage` | Everyone | Unknown address | Support |

**Reporting.** A signed-in person can report a job from its page and a message from its conversation. A job's own hiring team does not get the button. A moderator sees the reported message and who sent it, not the rest of the conversation, and only when the person who reported it received it. The report dialog says so.

## 6. Navigation

`destinationsFor` in `navigation.ts` decides what each person sees, and `Layout.tsx` places it.

| Who | Main | Also | Account |
| --- | --- | --- | --- |
| Signed out | Jobs, Pricing | Sign in, Create account | |
| Candidate | Dashboard, Jobs, Applications, Work history, Messages | Resumes | Profile, Settings, Reports and decisions |
| Recruiter, hiring manager, platform admin | Dashboard, Hiring, Jobs, Messages | Resumes; Moderation and Admin for a platform admin | The same |
| Moderator | As for a candidate, or for hiring with a hiring role | Resumes, Moderation | The same |
| Suspended or banned account | Dashboard, Profile, Reports and decisions | Nothing | |

| | Below 1024px | From 1024px |
| --- | --- | --- |
| Signed in | A top bar (60px) with the bell and a menu that lists every destination, and a tab bar at the bottom with the main ones. The tab bar is left out when the window is 480px high or less | One top bar (72px): the destinations in a centred pill, then round buttons for "Go to page", Messages, Notifications and the account menu. Below 1200px the brand is its mark alone |
| Signed out | A top bar and a menu | One top bar with the destinations in the same pill |

- "Go to page" (Ctrl or Cmd K) finds any of the person's own destinations by name. It counts as part of F-21. Searching jobs or people (the rest of F-20) is outside the release.
- Portfolio, Network, Learning and Challenges have no menu entry, because they are not in the first release (ADR-051). Hiding a page is not access control: it still opens by address.
- "Only my connections" is offered as a profile visibility only to a person who already chose it (`visibilityOptions` in `apps/web/src/lib/visibility.ts`).
- Released pages do not link to `NEXT` pages. Links to `/goal`, `/career` and `/import` come back when those pages are accepted (T-109).
- Settings offers who can send messages. It does not show "show email" or "show activity", because only parked routes read them. It does not show "Allow connection requests" either, while connections are outside the release (GAP-353). Bring them back with those routes; saved values are unchanged.

## 7. Screen states

### What every screen must do

| State | What the person sees | Built |
| --- | --- | --- |
| Loading | The page heading and an announced loading message (`Loading`) | Yes |
| Empty, first use | What will appear here and the one action that starts it | On every J-02 screen that lists records |
| Empty after a filter | That nothing matches, and a way to clear the filter | `/jobs` |
| Part of the page failed | The rest stays, the failed part is named and has its own retry | `/jobs`, `/jobs/:id`, `/dashboard` |
| Failed, can be retried | What failed, in plain words, and "Try again" (`LoadError`). Typed text is kept | On every J-02 screen |
| Failed, cannot be retried | A final message and a way back, without "Try again" | `/jobs/:id`, `/messages/:id`, `/hiring/jobs/:id`, `/reference/:id` |
| Not allowed | What this account cannot do, and what it can do instead. An outsider reads the same words for a private record as for a missing one | On the J-02 screens |
| Restricted account | Only the pages it may use, and the way to appeal | Navigation, dashboard, jobs, job page, applications, hiring and profile. Every other signed-in page is replaced by `RestrictedPage` |
| Session ended | The sign-in page says why, then returns to the same address | Yes. Typed text is lost, except an application draft |
| Changed by someone else | What changed, with the current value on screen | `/applications`, `/hiring/jobs/:id` |
| Offline | One message for the whole app. No action pretends to succeed | Yes |

### The J-02 screens as built

| Screen | Empty | Error and recovery | Not allowed or not found | Session check failed | Notes |
| --- | --- | --- | --- | --- | --- |
| `/jobs` | No jobs; no match for the filters | Retry. If only the "already applied" check fails, the list stays | Public | Applied labels are missing without a message | A restricted account is not asked for its applications |
| `/jobs/:id` | | Retry reloads the page. Match, evidence and earlier application each fail alone | Missing job: final message. The apply panel explains: signed out, hiring account, restricted, job not open | Said in the apply panel | The heading is "Job" until the job is loaded |
| Apply form | | Draft not loaded, draft conflict and failed save each have a message. A failed submit keeps the text | As above | As above | |
| `/applications` | Yes | Retry. A failed action is shown in its dialog | A notice for hiring accounts, and one for restricted accounts with the way to appeal | The list is loaded all the same | Refreshes when the tab is opened again, but not while a dialog is open |
| `/notifications` | Yes | Retry. "Mark all" reports its result | `RestrictedPage` for restricted accounts | Not handled | A notice that could not be marked as read goes back to unread, with a message. The page says that nothing is emailed |
| `/messages` | One text for each side | Retry | `RestrictedPage` for restricted accounts | Yes | |
| `/messages/:id` | Yes | Retry. A failed send keeps the text. A stale list says so | One final message | Yes | |
| `/hiring` | No company, with set-up only where the server allows it; no jobs | Retry for companies, for jobs and for the skills in the job form | A notice for candidates, for restricted accounts, and for members who cannot manage jobs | Yes | Waits for the session before it shows anything that depends on the account. An account that may not create a company reads that the TalentSphere team sets it up |
| `/hiring/jobs/:id` | No applicants; job not open | Retry. Two teammates changing one applicant is explained | One final message | Not used | A member of the company who may not review reads that their role does not include it |
| `/dashboard` | The next steps | Failed parts are named, with retry | Restricted accounts get their own content | Yes | A hiring account sees the jobs of all its companies together |

Every one of these screens has a loading state.

### Errors by status

| Answer | What the web app does |
| --- | --- |
| 401 while signed in | Clears the marker and goes to sign-in with the return address. A wrong password at sign-in is not treated as an ended session |
| 403, 404 | Left to the page. `/messages/:id` and `/hiring/jobs/:id` give both the same message |
| 409 | Handled by the page: current state, or which field to change |
| 429 | Says how long to wait when the server says so, otherwise the server's own words |
| 5xx | A general message with the request reference. A 503 speaks for itself |
| No answer | After 20 seconds says that the request timed out, or that TalentSphere could not be reached. Résumé uploads have 120 seconds |
| Maintenance | A refused change shows the server's message where it failed. There is no banner for the whole site |

`apiErrorFromResponse` and `requestFailureMessage` in `apps/web/src/lib/api.ts` hold these rules. A page that crashes shows the message of `RouteErrorBoundary`. A failed save or send is never repeated automatically.

### Keeping what someone typed

- Only the application form is saved while typing: 800 ms after an edit, and once more when the person leaves. The order rules are in JOURNEY_REGISTRY, J-02.
- `useUnsavedChanges` asks before a reload, a closed tab or a followed link on: conversation reply, settings, profile, challenge, reference, add role and reference request, post a job, appeal, a moderation decision, and an application whose draft could not be saved. Dialogs with `dirty` ask before closing. The browser's Back button is not covered.
- A question comes before an action with lasting effect: offer, hire, rejection and closing a job; accepting, declining and withdrawing; removing a role; submitting a reference; suspending or reactivating a user; turning maintenance on; clearing a goal; cancelling or undoing an import; declining or withdrawing a connection request; deleting a résumé, a résumé file or the account.
- **Deleting an account on the profile page is immediate** and cannot be undone. The 14-day cancellation window (ADR-024) exists in the API only; no page offers it.

### Pattern IDs that code cites

Comments in the code name three patterns by ID. This is what they mean here.

| ID | Rule | As built |
| --- | --- | --- |
| M-17 | Ask once before an action with lasting effect, and never ask twice | `ConfirmDialog`. Deleting the account also needs the word DELETE and the password |
| M-56 | Warn before typed input is lost | `useUnsavedChanges`, on the forms listed above. The Back button is not covered |
| M-66 | A save based on an old version is refused, not written over the newer one | Only the draft API does it. The web app numbers the edits of one page, and an older one gets 409. Two open pages are not compared, so there the last save wins; `expectedVersion` could refuse that, and the web app does not send it. If the saved draft differs from what is on screen after a failed load, `/jobs/:id` asks which one to keep |

### Offline

| Surface | Read offline | Write offline | Queued | Needs the server | Kept on the device |
| --- | --- | --- | --- | --- | --- |
| Page frame and `/assets/` files | Yes, after an online visit, in a production build | No | No | No | The page shell, script, stylesheet and fonts |
| Every screen's data and every action | No | No | No | Yes | Nothing. The service worker never stores `/api` answers |
| Sign-in marker | Yes | No | No | Yes, for every permission | `talentsphere_user` in localStorage, and the reason a session ended in sessionStorage (`talentsphere_session_ended`) |

`Layout` shows "You are offline. Pages and changes will not load or save until you reconnect." After reconnecting it says so for six seconds. The session is checked again; pages do not reload their data by themselves.

## 8. Accessibility

The target is WCAG 2.2 AA. What is tested, what is not, and the manual script are in [TESTING.md](../quality/TESTING.md). Nobody has yet used the product with a screen reader, so conformance is not claimed.

Beyond the standard, every screen must:

- have one `h1`, and headings that do not skip a level;
- announce the new page's title after navigation (`route-announcer` in `Layout.tsx`);
- give focus to a dialog when it opens and return it when it closes;
- move focus to the message when the control that had focus goes away;
- move focus to the first wrong field when a form is refused;
- keep focus on a button while its request runs;
- announce success and failure, and interrupt only for an error that blocks the person;
- keep the focused control visible beside the fixed bars, and stay readable with the text spacing of WCAG 1.4.12 (neither is tested yet).

## 9. Wording

1. Use sentence case, and one word for one thing: Work history, Job, Application, Applicant, Offer, Message, Conversation, Notification, Sign in, Sign out, Create account.
2. A button says what happens: "Publish job", not "Submit".
3. An error says what went wrong and what to do. It never shows a rule code or a provider's text.
4. A confirmation names the thing and the effect. If it cannot be undone, it says so.
5. Say how something is proven. Do not write "verified" without saying by whom or how.
6. Promise only what the deployed product does for the person reading.

## 10. Not built

Dark mode; offline changes and sync; and screens for onboarding, recruiter search, interviews, scorecards, communities, institutions, adding a team member and editing a company. This list gives none of them a release. That is decided in PRD §8. Remaining design gaps are in GAP-066 in the [gap register](../governance/GAP_REGISTER.md).

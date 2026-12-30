# Screen specifications

This file owns the rules that every screen inherits and the index of the parts that specify screens one by one. Navigation is in the [information architecture](INFORMATION_ARCHITECTURE.md), interaction patterns in the [UX specification](UX_SPECIFICATION.md), components and tokens in the [design system](DESIGN_SYSTEM.md).

## 1. Parts

| Part | Domains |
| --- | --- |
| [identity-profile](../features/identity-profile/SCREENS.md) | IDN, PRO |
| [skills-assessment-credentials](../features/skills-assessment-credentials/SCREENS.md) | SKL, ASM, CRD |
| [learning](../features/learning/SCREENS.md) | LRN |
| [social-community-events](../features/social-community-events/SCREENS.md) | SOC, MSG, COM, EVT |
| [jobs-recruitment](../features/jobs-recruitment/SCREENS.md) | JOB, REC |
| [campus-freelance-ventures](../features/campus-freelance-ventures/SCREENS.md) | CAM, FRL, VEN |
| [portfolio-career-mentorship](../features/portfolio-career-mentorship/SCREENS.md) | PRJ, CAR, MNT |
| [organizations-commerce](../features/organizations-commerce/SCREENS.md) | ORG, PAY |
| [trust-platform](../features/trust-platform/SCREENS.md) | TRS, PLT |

## 2. Layout templates

| Code | Template | Use | Small screen (under 640 px) |
| --- | --- | --- | --- |
| LT-FOCUS | One centred column, no navigation | Sign-in, checkout, tests | Full width, primary action fixed at the bottom |
| LT-LIST | Filters, list, optional preview | Search, queues | Filters in a sheet; preview becomes its own page |
| LT-DETAIL | Header, main column, side column | Job, course, person | Side column moves under the header summary; primary action fixed |
| LT-FORM | Steps or sections with a summary | Create and edit | One section at a time |
| LT-BOARD | Columns of cards | Pipelines, plans | One column at a time with a stage switcher; every drag has a menu alternative |
| LT-DASH | Priority list, then metrics | Homes and overviews | Single column in priority order |
| LT-PLAYER | Content, outline, tools | Lessons, code, rooms | Content first; outline and tools in tabs. Code editing states that a wide screen is better and still allows it |
| LT-SETTINGS | Section list and panel | Settings, administration | Section list is a page of its own |

Medium screens (640 to 1024 px) use two columns at most. Wide screens limit text to 75 characters a line.

## 3. States every screen has

A screen entry states only what differs.

| State | Default |
| --- | --- |
| Loading | Page frame and title at once; placeholders in the shape of the content after 300 ms; no spinner over the whole page. After 10 seconds a message with "Try again" |
| Empty | One sentence on what belongs here, why it helps, and one action. A filtered list with no result names the filters that are on and shows "Clear filters" instead |
| Error, part of a page | The failed section shows what failed and "Try again"; the rest works |
| Error, whole page | Plain message, request ID, "Try again" and a way home |
| No permission | "You don't have access to this", who can grant it if known, and a way back. A record that must stay hidden shows "not found" |
| Offline | A banner with the time of the last update; actions that need the network are disabled with a reason, unless the queue rule of the UX specification lets them be sent later; drafts are kept |
| Success | Inline confirmation beside the changed thing, and a polite announcement for screen readers. A toast is used only when the changed thing has left the view |
| Unsaved changes | Forms marked **autosave** save 2 seconds after typing stops and show the time. Others warn before leaving |
| Conflict | "This changed while you were editing", both versions, and a choice |
| Restricted account | Read-only with the reason and the appeal link. A deep link opens only the person's own data this way; any other target shows the restriction notice |

## 4. Form fields

A field table has the columns **ID**, **Label**, **Type**, **Req.**, **Default**, **Validation and limits**, **Error message**, **Notes**. These defaults apply unless the table says otherwise:

- **Visibility and permission:** visible and editable to anyone who may use the form.
- **Persistence:** saved to the attribute with the same name in the domain's entity. A different target is given in Notes.
- **Validation time:** when leaving a field that has been changed, and again on submit. The server repeats every check.
- **On failed submit:** a summary at the top links to each field, and focus moves to the summary.
- **Labels** are always visible. Placeholder text is never the only instruction. Optional fields say "(optional)".
- **Errors** say what to do: "Enter a title of at least 5 characters", not "Invalid".
- Text counts appear when 80% of a limit is used.

| Shared type | Rule |
| --- | --- |
| Email | RFC 5321 length, normalized for comparison, verified by a code before use |
| Phone | E.164 with a country picker |
| URL | `https` only, at most 2,048 characters, checked against the unsafe-link service |
| Date | Text entry and picker; range stated beside the label |
| Money | Currency shown; minor units per currency; never negative |
| Skill picker | Searches the taxonomy; a term that is not found can be proposed |
| Organization picker | Searches verified and unverified organizations; free text allowed where stated |
| File | Types and size shown before choosing; progress, cancel, retry; usable only after the safety scan |
| Rich text | Headings, lists, links, quotes, code; paste is cleaned |

## 5. Accessibility every screen has

WCAG 2.2 level AA is the target ([accessibility](ACCESSIBILITY.md)). Each screen has one `h1`, landmarks, a logical focus order, visible focus, full keyboard use, 24 px minimum targets (44 px on touch), text alternatives, no information by colour alone, and support for 400% zoom and reduced motion. Entries list only extra needs.

## 6. Analytics every screen has

`screen_viewed` with the screen ID, context and referrer screen, only with analytics consent, never with free text or personal content. Entries list extra events in the form `object_action`.

## 7. Navigation row of every screen

Each screen has one navigation row, written `Reached from / leads to`, `From / to` or `Path`. The first half names every entry, the second half every exit. Each half names exact screen IDs, one of the tags below, or both. A half that says only "back", "settings" or "the queue" is a defect.

Every screen that an entry half names must name this screen in its exit half, or reach it through a tag or the notification rule. An entry names the main ways in, so not every exit is repeated in the destination's entry. The [transition catalogue](MASTER_SCREEN_TRANSITION_CATALOGUE.md) gives each screen-to-screen edge its number.

### Destination and entry tags

A tag is a kind of destination, not an identifier. Global surfaces are defined in the [information architecture](INFORMATION_ARCHITECTURE.md) §3, §4 and §9.

| Tag | Half | Meaning | Rule that defines the target |
|---|---|---|---|
| `[return]` | Exit | Back to the screen or state that opened this one, with filters, position and selection kept | Information architecture §3 rule 4 |
| `[stay]` | Exit | Terminal result shown on the same screen (saved, sent, reference number) | The screen's own States row |
| `[next]` | Exit | Next item of the same queue; the queue screen named in the row when none waits | The queue's order and assignment rules |
| `[external]` | Both | A provider or partner outside TalentSphere, with the return written beside the tag | [Integration specification §7.2](../02-architecture/INTEGRATION_SPECIFICATION.md#72-screen-hand-offs-to-outside-services), which names the contract, data, consent, return and failure for each |
| `[exit]` | Exit | Safety quick exit to a neutral page outside TalentSphere | CAM-S07 |
| `[any]` | Both | Any page, or a target chosen at run time by a stated rule | The rule named in the row (home blocks, command menu, item menu) |
| `[rail]` | Entry | First-level or second-level navigation of the active context | Information architecture §2.3–§2.5 and §3 |
| `[header]` | Entry | Header element: search, create, messages, bell, calendar, help, switcher | Information architecture §3, §4 |
| `[person menu]` | Entry | Person menu and its settings | Information architecture §2.3 |
| `[staff rail]`, `[staff sign-in]` | Both | Staff console navigation and its separate sign-in | Information architecture §2.6 |
| `[footer]` | Entry | Public footer links | Information architecture §2.7 |
| `[email]`, `[link]` | Entry | A message or a shared or direct address | Information architecture §6, §9 |
| `[system]` | Entry | The platform opens the screen (age change, ended session) | The owning feature specification |

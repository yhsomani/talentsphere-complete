# Design system

This file owns the visual language, its tokens and the components from which screens are built. Behaviour across components is in the [UX specification](UX_SPECIFICATION.md) (PAT codes), layout templates are in the [screen specifications](SCREEN_SPECIFICATIONS.md), and access rules are in [accessibility](ACCESSIBILITY.md). Nothing here is built. Contrast figures were calculated from the hex values with the WCAG 2.x formula and rounded down to two decimals.

## 1. Brand

TalentSphere is about proof. The nearest physical object is a checked document: ink, paper, a stamp. The design borrows its calm and its one strong mark.

| Attribute | In the design | It excludes |
| --- | --- | --- |
| Credible | Facts, sources and dates have their own fixed place | Praise words, badges for decoration |
| Clear | One primary action, large readable text, few colours | Dense marketing panels |
| Calm | Quiet surfaces; strong colour only where something needs a person | Confetti, flashing, false urgency |
| For everyone | Works in Latin and Devanagari, on a small phone, for any occupation | Developer slang, pictures of offices only |

**The one memorable element is the evidence mark** (section 4). Marigold belongs to it and to the logo. It is not used for buttons, links or decoration. Everything around the mark stays quiet.

Pictures show real kinds of work and people of different ages, places and abilities, with their agreement. No stock pictures of handshakes, no 3D figures, no AI pictures of people presented as real.

## 2. Tokens

### 2.1 Structure

| Layer | Name form | Rule |
| --- | --- | --- |
| Base | `color.peacock.700` | Raw values. Never used in a screen or component |
| Role | `color.text.primary` | Meaning. Has a value for light, dark and high contrast |
| Component | `button.primary.background` | Only where a component must differ from its role |

Tokens live in one source file and are exported for web, email and mobile. A value that is not a token is refused by a check in the pipeline.

### 2.2 Colour roles

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| `surface.canvas` | `#F3F6F6` | `#0C1C20` | Page |
| `surface.base` | `#FFFFFF` | `#14272C` | Cards, panels, fields |
| `surface.sunken` | `#E8EEEE` | `#091518` | Code, wells, table heads |
| `surface.tint` | `#DDEEF0` | `#1B3D45` | Selected rows, current item |
| `text.primary` | `#10282D` | `#E9F1F1` | Text |
| `text.secondary` | `#44595E` | `#A9BCBF` | Supporting text, never below 14 px |
| `text.link` | `#0A5C6E` | `#7CCBD8` | Links, always underlined inside text |
| `text.disabled` | `#8A999C` | `#6C7E82` | Disabled labels; the reason stands beside them in secondary text |
| `border.quiet` | `#C7D2D3` | `#2F474D` | Dividers with no meaning of their own |
| `border.control` | `#6B8084` | `#76898D` | Edge of fields, checkboxes, switches |
| `action.primary` | `#0A5C6E` | `#7CCBD8` | Primary button, current navigation bar |
| `action.primary.hover` | `#084A59` | `#9BDAE4` | |
| `action.primary.pressed` | `#063C48` | `#B9E6EC` | |
| `action.on-primary` | `#FFFFFF` | `#0C1C20` | Text on the three above |
| `focus.ring` | `#0A3FBF` | `#FFD24A` | Focus only |
| `mark.fill` | `#F2B33D` | `#F2B33D` | Verified evidence mark and logo |
| `mark.on` | `#10282D` | `#10282D` | Drawing on the mark |

Dark values are chosen, not computed by inversion. Dark, light and "follow my device" are offered in preferences.

### 2.3 Meaning colours

| Meaning | Text and icon, light | Background, light | Text and icon, dark | Background, dark | Fixed icon |
| --- | --- | --- | --- | --- | --- |
| Success | `#1B6B3A` | `#E3F3E7` | `#7FD19A` | `#17372A` | Tick in a circle |
| Information | `#1F5AA6` | `#E4EEFA` | `#9CC3F5` | `#1A3350` | "i" in a circle |
| Warning | `#7A4B00` | `#FDF0D2` | `#F2C46B` | `#3C2F12` | Triangle |
| Danger | `#B3261E` | `#FBE7E5` | `#F5A8A1` | `#45211F` | Octagon |
| Promoted | `#5B4A8A` | `#EEEAF7` | `#C6B8EE` | `#2E2947` | None; the word is the sign |

A meaning colour never stands without its icon and a word. Danger is for harm and errors, not for "rejected", "not known" or "date passed"; those use neutral text.

### 2.4 Contrast

Minimum: 4.5:1 for text, 3:1 for large text, control edges, icons that carry meaning, and focus.

| Pair | Light | Dark |
| --- | --- | --- |
| `text.primary` on canvas / base / sunken / tint | 14.17 / 15.40 / 13.12 / 12.88 | 15.23 / 13.50 / 16.18 / 10.17 |
| `text.secondary` on canvas / base / sunken / tint | 6.81 / 7.40 / 6.30 / 6.19 | 8.84 / 7.83 / 9.39 / 5.90 |
| `text.link` on canvas / base / sunken / tint | 6.97 / 7.58 / 6.46 / 6.34 | 9.47 / 8.39 / 10.06 / 6.32 |
| `border.control` on canvas / base / sunken / tint | 3.82 / 4.16 / 3.54 / 3.48 | 4.76 / 4.22 / 5.06 / 3.18 |
| `action.on-primary` on primary / hover / pressed | 7.58 / 9.84 / 12.01 | 9.47 / 11.26 / 12.96 |
| `focus.ring` on canvas / base | 7.80 / 8.48 | 12.11 / 10.74 |
| `mark.on` on `mark.fill` | 8.28 | 8.28 |
| Success on its background / base | 5.68 / 6.54 | 7.10 / 8.47 |
| Information on its background / base | 5.83 / 6.83 | 7.06 / 8.50 |
| Warning on its background / base | 6.55 / 7.41 | 8.01 / 9.49 |
| Danger on its background / base | 5.49 / 6.53 | 7.37 / 8.10 |
| Promoted on its background / base | 6.35 / 7.52 | 7.53 / 8.47 |
| Danger button: label on fill (white on `#B3261E`; `#0C1C20` on `#F5A8A1`) | 6.53 | 9.14 |

Known limits, handled by rule:

- `mark.fill` on a white surface is 1.85:1. The mark therefore always has a `mark.on` outline (15.40:1 on white) in light mode, and a word.
- `border.quiet` is 1.54:1 on white. It never marks the edge of a control or carries meaning.
- `text.disabled` is 2.95:1 on white. Disabled controls are exempt from the criterion, but the reason next to them is not and uses `text.secondary`.
- `focus.ring` on a primary button is 1.11:1 in light mode. The ring is therefore drawn outside the control with a 2 px gap in the surface colour (section 2.8).

**High contrast.** With the system's higher-contrast setting, quiet borders become control borders and secondary text becomes primary text. In forced-colours mode, system colours replace all tokens; borders, icons and words keep the meaning, and no component relies on a background colour alone.

### 2.5 Typography

| Role | Family | Why |
| --- | --- | --- |
| Headings and numbers that stand alone | Anek Latin with Anek Devanagari | Drawn as one family for Indian scripts, so mixed headings look like one voice |
| Text and interface | Noto Sans with Noto Sans Devanagari | Wide language cover for later languages, clear at small sizes |
| Code | Noto Sans Mono, then Noto Sans Devanagari for comments | Distinct `0 O`, `1 l I` |

All three are reported to be under the SIL Open Font License; the licence files are checked when the fonts are added. Fonts are served from our own domain, in subsets by script, with a system fallback of adjusted size so that text does not jump. "Use less data" loads the system font only.

| Token | Size / line height, Latin | Line height, Devanagari | Weight | Use |
| --- | --- | --- | --- | --- |
| `type.display` | 40 / 48 px | 60 px | 600 | Public landing only |
| `type.h1` | 30 / 38 px | 46 px | 600 | Page title |
| `type.h2` | 24 / 32 px | 38 px | 600 | Section |
| `type.h3` | 20 / 28 px | 32 px | 600 | Card title, group |
| `type.body-large` | 18 / 28 px | 32 px | 400 | Lessons, articles |
| `type.body` | 16 / 24 px | 28 px | 400 | Default |
| `type.label` | 16 / 24 px | 28 px | 600 | Field label, button |
| `type.small` | 14 / 20 px | 24 px | 400 | Supporting text, tables in compact density |
| `type.code` | 15 / 24 px | 28 px | 400 | Code |

On small screens `display` is 32 / 40 px and `h1` is 26 / 34 px (Devanagari 48 and 42 px). Rules:

1. Sizes are in `rem`. Nothing is under 14 px, and nothing under 16 px is needed for a decision.
2. The line height follows the language of the text, not of the interface, so vowel signs and conjuncts are never cut.
3. No capitals for whole words, no letter spacing, no italics in Devanagari (it has none; weight is used instead). Emphasis is weight 600.
4. Text is aligned to the start, never justified. Lines are at most 75 characters (Devanagari about 65).
5. Numbers in tables have equal width (`tabular-nums`). Elsewhere they are proportional.
6. One `h1` on each page; the visual size never decides the heading level.

### 2.6 Space, grid, shape

| Token group | Values |
| --- | --- |
| Space | `space.1` 4, `space.2` 8, `space.3` 12, `space.4` 16, `space.5` 24, `space.6` 32, `space.7` 48, `space.8` 64 px |
| Use of space | 8 inside a control group, 16 between related items, 32 between sections, 48 between parts of a public page. Space groups things before a line or a box does |
| Grid, small | 4 columns, 16 px margin, 16 px gap |
| Grid, medium | 8 columns, 24 px margin, 24 px gap |
| Grid, wide | 12 columns, 32 px margin, 24 px gap, content at most 1,280 px; boards and tables may use the full width |
| Control height | 44 px default; 36 px in compact density, with a pointer only |
| Radius | `radius.control` 6 px for fields and buttons, `radius.panel` 10 px for cards and dialogs, `radius.full` for avatars and switches. Tables, code and full-width bands have none |
| Border | 1 px default, 2 px for selected and error |

### 2.7 Elevation

| Level | Use | Light | Dark |
| --- | --- | --- | --- |
| 0 | Everything in the page, cards included | Border `border.quiet` | Same |
| 1 | Menu, picker, sticky bar | `0 2px 8px rgba(16,40,45,0.16)` | Border and `surface.base`; no visible shadow |
| 2 | Dialog, sheet | `0 8px 28px rgba(16,40,45,0.24)` and a backdrop of 50% ink | Same backdrop |

Cards have no shadow. Shadow means "above the page and temporary".

### 2.8 Focus

A solid 3 px ring in `focus.ring`, 2 px outside the control, with the gap in the surface colour. Inside a clipped area the ring is drawn inwards with the same gap. It appears with `:focus-visible`, and always on text fields. A sticky header or bar never covers it.

### 2.9 Motion

| Token | Value | Use |
| --- | --- | --- |
| `motion.quick` | 100 ms, ease-out | Pressed, checked |
| `motion.base` | 180 ms, ease-out | Menu, expand |
| `motion.large` | 260 ms, ease-in-out | Sheet, dialog |

Motion answers an action and shows where something came from or went. Nothing moves by itself, nothing loops except a progress sign, nothing flashes. With reduced motion, movement and scaling are replaced by an instant change or a fade of at most 100 ms; progress shows a changing text. No information exists only in motion.

#### Interaction records

The design stays; the quality of the interaction changes. Easing is that of the named token unless stated.

##### MI-01 Theme switching

- **Trigger:** Choosing light, dark or system
- **Start:** Current theme
- **Sequence:** Choice is stored; colours change
- **End:** New theme, choice marked
- **Animation:** Colour cross-fade; no full-screen wipe
- **Duration and easing:** `motion.base`
- **Reversal:** Choose again
- **Errors:** Storing fails: theme applies for this visit
- **Touch:** Setting in the menu
- **Pointer:** Same
- **Keyboard:** Radio group
- **Reduced motion:** Instant change
- **Accessibility:** First paint already has the chosen theme; contrast holds in both
- **Performance:** No reload of layout or images

##### MI-02 Progress

- **Trigger:** Work over 2 seconds (PAT-25)
- **Start:** Idle
- **Sequence:** Bar or steps follow measured progress; without a measure, a moving sign and the current step in words
- **End:** Result, or failure with retry
- **Animation:** Grows from real values only; a percentage is never invented
- **Duration and easing:** Follows the measure
- **Reversal:** Cancel where the task allows
- **Errors:** Stalled: say it takes longer and keep the task; after 10 seconds it can move to the background with a notification (PAT-25)
- **Touch:** Full width
- **Pointer:** Inline
- **Keyboard:** Cancel is a button
- **Reduced motion:** Text updates
- **Accessibility:** Announced at start, large steps and end
- **Performance:** Updates at most 4 times a second

##### MI-03 Skeleton to content

- **Trigger:** Data arrives
- **Start:** Skeleton in the final layout
- **Sequence:** Placeholder is replaced in place
- **End:** Content
- **Animation:** Cross-fade, no movement
- **Duration and easing:** `motion.base`
- **Reversal:** None
- **Errors:** Error block of the same size with retry
- **Touch:** Same
- **Pointer:** Same
- **Keyboard:** Not needed
- **Reduced motion:** Instant swap
- **Accessibility:** Busy state announced once
- **Performance:** No layout shift (NFR-PERF-05)

##### MI-04 Input feedback

- **Trigger:** Typing and leaving a field
- **Start:** Plain field
- **Sequence:** Format hints while typing; errors after leaving or submitting; fixed errors clear at once
- **End:** Valid, or error under the field
- **Animation:** Colour and icon change
- **Duration and easing:** `motion.quick`
- **Reversal:** Edit again
- **Errors:** The service cannot check: say so, do not block typing
- **Touch:** Keyboard type fits the field
- **Pointer:** Same
- **Keyboard:** Native
- **Reduced motion:** Instant
- **Accessibility:** Error is linked to the field and announced; never colour alone
- **Performance:** Service checks follow NFR-PERF-18

##### MI-05 Elastic overscroll

- **Trigger:** Pulling past an edge
- **Start:** List at rest
- **Sequence:** Content follows with resistance and returns
- **End:** At rest
- **Animation:** The platform's own effect only
- **Duration and easing:** Platform
- **Reversal:** Release
- **Errors:** None
- **Touch:** Platform default
- **Pointer:** None added
- **Keyboard:** Not needed
- **Reduced motion:** Platform setting
- **Accessibility:** No information is in the effect
- **Performance:** No custom scroll handling

##### MI-06 Swipe actions

- **Trigger:** Horizontal swipe on a row
- **Start:** Row at rest
- **Sequence:** Row moves, action shows, release past half commits
- **End:** Action done with undo, or row returns
- **Animation:** Follows the finger
- **Duration and easing:** Return in `motion.base`
- **Reversal:** Swipe back, or Undo
- **Errors:** Action fails: row returns with a message
- **Touch:** Yes
- **Pointer:** Visible buttons instead
- **Keyboard:** Menu on the row
- **Reduced motion:** Row does not slide; actions open as a menu
- **Accessibility:** Screen readers get the same actions
- **Performance:** Moves only that row

##### MI-07 Hold to confirm

- **Trigger:** Press and hold the confirm button of a confirmation (PAT-32)
- **Start:** Button labelled with Hold and the action
- **Sequence:** A fill grows while held
- **End:** Action runs on release after the fill is full; earlier release cancels
- **Animation:** Fill inside the button
- **Duration and easing:** 1.5 s (config), linear
- **Reversal:** Release before the fill is full, or move off the button
- **Errors:** Button returns; message with retry
- **Touch:** Touch hold
- **Pointer:** Pointer hold
- **Keyboard:** Enter or Space on the button confirms, without a hold
- **Reduced motion:** Words such as "Keep holding" and "Release to" followed by the action, instead of the fill
- **Accessibility:** The instruction is in the label. Activation by a screen reader, switch or voice control confirms like the keyboard, without a hold
- **Performance:** Negligible

##### MI-08 Floating toolbar

- **Trigger:** One or more items selected
- **Start:** Hidden
- **Sequence:** Bar appears with count and actions
- **End:** Gone when the selection ends
- **Animation:** Slides in
- **Duration and easing:** `motion.base`
- **Reversal:** Clear selection
- **Errors:** Partial failure lists what did not change (PAT-06)
- **Touch:** Bottom, above the system bar
- **Pointer:** Top or bottom of the list
- **Keyboard:** Reachable by Tab; Escape clears
- **Reduced motion:** Appears without movement
- **Accessibility:** Count announced; never hides the focused row
- **Performance:** One layer

##### MI-09 Particle feedback

- **Trigger:** A rare, meaningful completion (not used, OD-A22)
- **Start:** Page at rest
- **Sequence:** Short burst near the result
- **End:** Page at rest
- **Animation:** Small, inside the card
- **Duration and easing:** At most 1 s, ease-out
- **Reversal:** None
- **Errors:** Never before the service confirms or on failure
- **Touch:** Fewer particles
- **Pointer:** Same
- **Keyboard:** Not needed
- **Reduced motion:** No particles; the message alone
- **Accessibility:** The message carries all meaning
- **Performance:** Skipped on weak devices

##### MI-10 Multi-selection stacking

- **Trigger:** Dragging several selected items
- **Start:** Items selected
- **Sequence:** They gather into a stack with a count
- **End:** Moved, or back in place
- **Animation:** Items move to the pointer
- **Duration and easing:** `motion.base`
- **Reversal:** Escape or drop outside
- **Errors:** Failed move returns items and names them
- **Touch:** Menu action Move
- **Pointer:** Drag or menu
- **Keyboard:** Move command with a list of targets
- **Reduced motion:** Count badge without movement
- **Accessibility:** Result announced
- **Performance:** Draws at most 3 layers

##### MI-11 Empty-state transition

- **Trigger:** The last item is removed
- **Start:** List with one item
- **Sequence:** Item leaves, then the [empty state](UX_SPECIFICATION.md#111-empty-states) appears
- **End:** Empty state with its next step
- **Animation:** Fade
- **Duration and easing:** `motion.base`
- **Reversal:** Undo brings the item back
- **Errors:** Removal fails: item returns, with a message and retry
- **Touch:** Same
- **Pointer:** Same
- **Keyboard:** Focus goes to the list heading (AX-05); the empty-state action is next
- **Reduced motion:** Instant
- **Accessibility:** The change is announced
- **Performance:** Negligible

### 2.10 Icons

- One outline set, 24 px grid, 2 px line, round joins. 20 px with small text. The filled version shows "on" (saved) together with a changed label.
- An icon stands beside a word. Icon-only buttons are limited to those in CMP-02.
- Direction icons turn with right-to-left scripts, which are not in the first languages but are allowed for in layout by using "start" and "end".
- Fixed meanings: bookmark = save, flag = report, eye = who can see it, seal = verified evidence. A sparkle or magic wand is not used for AI; the words "Drafted with AI" are.

## 3. Component rules

Every component:

- uses tokens only, works in both scripts, at 200% text size, in light, dark and forced colours;
- has the states default, hover, focus, pressed, disabled, and where it applies loading, error, selected and read-only. The tables name only what is special;
- has a minimum target of 24 × 24 px, and 44 × 44 px on touch screens;
- uses a native element where one exists. Custom widgets follow the keyboard model of the WAI-ARIA Authoring Practices.

In the tables, **Keyboard and access** states role, keys and announcements. "Native" means the browser's own behaviour is kept.

## 4. The evidence mark

The five levels are owned by the [domain architecture](../02-architecture/DOMAIN_ARCHITECTURE.md#7-evidence-strength). Each has a word, a different shape and a fill, so it can be read in black and white, by people who do not see colour, and by a screen reader.

| Level | Word shown | Shape | Fill |
| --- | --- | --- | --- |
| E0 | Claimed | Dotted circle, empty | None |
| E1 | Supported | Solid circle with a paper clip | None |
| E2 | Confirmed | Circle with a person and tick | None |
| E3 | Assessed | Square with a check list | Ink outline, tint inside |
| E4 | Verified | Eight-point seal with a tick | Marigold with ink outline |

- The code "E3" is not shown to the public. It stands in the details for people who want the exact scale.
- The shapes are not a row of stars or bars, because a higher level says how something was checked, not how good the person is. The details say this in one sentence.
- States beside the level: "Expired" (level shape in grey outline and the word), "In review" (clock and the word), "Revoked" (only where PAT-20 allows it).
- Freshness is text: "Recent", "Ageing" or "Old" with the date.
- Minimum size 20 px. Under that, the word alone is used.

## 5. Basic components

### 5.1 Actions

| ID | Component | Purpose and anatomy | Variants and states | Behaviour and content | Keyboard and access |
| --- | --- | --- | --- | --- | --- |
| CMP-01 | Button | Starts an action. Label, optional icon before it | Primary (one a screen), secondary (outline), quiet (text), danger. Loading keeps the width and says "Sending…" | Verb and object. Never disabled for missing input; pressing explains (PAT-03). A repeated press while loading does nothing | Native `button`. Enter, Space. Loading is announced once, the button keeps focus |
| CMP-02 | Icon button | Known action where space is tight: close, menu, search, notifications, play, save | Default, selected | A tooltip shows the name. Not for delete, send or pay | Native `button` with a name. State by `aria-pressed` |
| CMP-03 | Link | Goes to a place | In text (underlined), standalone, external (word "opens in a new tab") | Says where it leads. A new tab only when work would be lost | Native `a`. Never a button in disguise |
| CMP-19 | Menu | Short list of actions for one object | Plain, with groups, with check marks | At most 8 actions; the dangerous one last and separated. Everything in it can also be reached on the object's page | `menu` pattern. Arrow keys, first letters, Escape returns focus to the button |

### 5.2 Input

| ID | Component | Purpose and anatomy | Variants and states | Behaviour and content | Keyboard and access |
| --- | --- | --- | --- | --- | --- |
| CMP-04 | Text field | One line. Label above, help under the label, field, error under the field | With prefix or suffix, password with "Show", code of 6 digits as one field | Paste, autofill and password managers always work. Error text replaces nothing | Native `input`, `autocomplete` set. Help and error joined by `aria-describedby`, `aria-invalid` |
| CMP-05 | Text area | Several lines, grows to 12 lines, then scrolls | With count from 80% of the limit | Typing over the limit is allowed and marked, so pasted text is not lost | Count announced at 80%, 100% and when over, not at each key |
| CMP-06 | Select and combobox | Choose from 6 or more | Select (native) up to 15 fixed options; combobox with search above; several choices as tags | Shows loading and "No match" with what to do. Own text only where stated | Combobox pattern. Down opens, Enter chooses, Escape closes, Backspace removes the last tag. Number of results announced |
| CMP-07 | Checkbox | Zero or more choices, or one agreement | Mixed state for "select all" | Never ticked in advance for anything optional | Native. Group has `fieldset` and `legend` |
| CMP-08 | Radio group | One of 2 to 5 | With description; card form | No preselected answer where the choice matters | Native. Arrow keys inside, one tab stop |
| CMP-09 | Switch | A setting that works at once | On, off, saving, failed (returns and explains) | Label names the thing, not "on". Not in forms with a save button | `switch` role with state |
| CMP-10 | Date and time field | A day, a time, or a range | Date, time, range, month and year | Typing in the reader's format with an example; the calendar is an extra. The zone stands beside times | Grid pattern: arrows by day, Page Up and Down by month. Errors name the allowed range |
| CMP-11 | Money field | An amount and currency | Single, range, with period (hour, month, year) | Groups digits when leaving the field: 1,20,000 for `en-IN`. Shows yearly and monthly value for pay | Currency is part of the accessible name |
| CMP-12 | Skill picker | Skills from the taxonomy | With level; with "required" or "preferred" | Shows a short definition for similar names. "Propose a new skill" at the end | Combobox plus a list of chosen skills, each with a named remove button |
| CMP-13 | Rich text editor | Formatted text | Short (bold, lists, link), long (headings, images, code, quotes) | Paste is cleaned. Images ask for alternative text. Autosave (PAT-05) | Toolbar pattern, one tab stop. Shortcuts listed. Tab leaves the field; lists indent by buttons |
| CMP-14 | File uploader | Section 6.12 | | | |
| CMP-15 | Error summary | All form errors at the top after a failed submit | — | "3 things need attention", each a link to its field, same words as at the field | Receives focus, `role="alert"` not needed because focus moves |
| CMP-16 | Stepper | Position in a multi-step task (PAT-04) | Horizontal on wide screens, "Step 2 of 4: Pay" on small | Done steps are links; later ones are plain text | Ordered list, `aria-current="step"` |
| CMP-27 | Filter panel | Section 6.11 | | | |

### 5.3 Structure and navigation

| ID | Component | Purpose and anatomy | Variants and states | Behaviour and content | Keyboard and access |
| --- | --- | --- | --- | --- | --- |
| CMP-17 | Dialog | A short task or question that must interrupt | Question (PAT-10), form up to 5 fields | Title is the task. One level only, no dialog over a dialog. Longer work gets a page | Modal `dialog`, focus on the first field or the safe button, focus kept inside, Escape closes if nothing is lost, focus returns |
| CMP-18 | Sheet | Panel from the side (wide) or bottom (small) | Filter, details, preview | Close button always visible; dragging down is an extra | As dialog when modal; as a region when beside the content |
| CMP-20 | Tabs | Views of the same object | Scrolling on small screens, with counts | Not for steps or for different objects. Each tab has an address | Tabs that load a page are links in a `nav`. In-page tabs use the tab pattern with arrow keys |
| CMP-21 | Tooltip and toggletip | Name of an icon button (tooltip); short explanation opened by an "i" button (toggletip) | — | No needed information only in a tooltip. No links in a tooltip | Tooltip on hover and focus, stays while pointed at, Escape hides it. Toggletip is a button; its text is announced |
| CMP-24 | Card | One object in a grid or a home block | Plain, link card, selected | Not used to box ordinary text. One main link; other controls are outside that link | `article` or list item with a heading; not one large link around everything |
| CMP-25 | List row | One object in a list | With checkbox, with preview, unread | Title, two facts, state, one action. Unread is weight plus the word for screen readers | Inside `ul`. Title is the link |
| CMP-28 | Load more | Next part of a list | Loading, end, failed | "Show 25 more. 50 shown so far". At the end "That's all" | Focus moves to the first new item; the count is announced |
| CMP-33 | Navigation rail and bar | First-level destinations | Rail (wide), icons over words (medium), bottom bar (small) | At most 5. Count means "waits for you" | `nav` with a name. Current item `aria-current="page"`. Count is part of the name: "Work, 2 waiting" |
| CMP-34 | Header | Context, search, create, messages, notifications, person menu | Personal, organization, staff; focus version with exit only | Stays at the top on small screens but never covers more than 64 px | `header`, with the skip link before it |
| CMP-35 | Search and command field | Find or do (IA section 7) | Closed, suggestions, commands with `>` | Groups with headings; keeps the typed text | Combobox with grouped list. `/` works only when no field has focus and can be turned off |

### 5.4 Feedback

| ID | Component | Purpose and anatomy | Variants and states | Behaviour and content | Keyboard and access |
| --- | --- | --- | --- | --- | --- |
| CMP-22 | Toast | Confirms something that left the view, or offers undo | Neutral, with undo | One at a time. Undo stays 10 seconds and while pointed at or focused; the same undo is in the object's history. Errors never use a toast | `role="status"`. Reached with F6. Does not take focus |
| CMP-23 | Inline message and banner | Information that belongs to a part (inline) or the whole page (banner) | Information, success, warning, danger | Icon, one sentence, one action. At most one banner; the most serious wins | Appears by an action: `status`. Danger to work or safety: `alert` |
| CMP-29 | Placeholder and progress | Waiting | Shape placeholder, bar with known share, text for unknown time | Times and texts as in the default states and PAT-25 | Region has `aria-busy`; "Loading applications" announced once after 1 second |
| CMP-30 | Empty state | Nothing here yet | First use, all done, no match, not enough data | UX specification section 11.1 | Heading and text; drawing hidden |
| CMP-32 | Tag and status label | A short fact or state | Neutral, meaning colours, removable | State words come from the domain's glossary, at most 3 words | Text only. The remove button is named "Remove Python" |
| CMP-55 | Promoted label | Marks paid placement (PAT-19) | One | The word "Promoted" first in the card, plus "Why am I seeing this?" | Read before the title. Part of the card's accessible description |

### 5.5 People and data

| ID | Component | Purpose and anatomy | Variants and states | Behaviour and content | Keyboard and access |
| --- | --- | --- | --- | --- | --- |
| CMP-31 | Avatar and logo | Recognise a person or organization | 24, 40, 72 px; people round, organizations with corners | Without a picture: first letters of the name, in its script. No colour by group. Hidden in blind review | Decorative beside a name. Alone: the name |
| CMP-26 | Data table | Section 6.10 | | | |
| CMP-53 | Message thread | A conversation | Direct, with context header, request, group | Sender, time, state in words (sent, delivered, read where shared). Date separators. Warning messages of the system look different and are named "TalentSphere" | List with headings by day. New messages announced politely, joined when many. Enter sends or makes a new line, by preference |
| CMP-54 | Chart | Section 7 | | | |
| CMP-56 | Person card | A person in results | Candidate search, mentor, co-founder, member | Name, headline, place at the level shared, up to 3 skills with evidence, why shown, action. No age, no photo in candidate search before opening | Heading with link; reason read after the name |
| CMP-57 | Version comparison | What changed between two versions | Side by side, one column | Added and removed text have words, signs and underline or strike, not colour alone | "Added" and "Removed" are read out. Next and previous change buttons |
| CMP-58 | Test timer bar | Time, position and save state in a test | Normal, last 5 minutes, time credited, offline | "42 minutes left". Seconds only in the last minute. Can be hidden, except the notice at 5 minutes. No red flashing | Announces at half, 10, 5 and 1 minute. Time can be asked for with a key at any moment |

## 6. Domain components

### 6.1 CMP-36 Evidence badge and CMP-37 Skill chip

| Aspect | CMP-36 Evidence badge | CMP-37 Skill chip |
| --- | --- | --- |
| Purpose | Shows how a claim was checked | Names a skill and leads to it |
| Anatomy | Shape, word, and in the full form source and date | Skill name, optional level word, optional evidence shape |
| Variants | Compact (shape and word), full (adds source and date), details (opened) | Plain, with evidence, required, preferred, removable |
| States | Active, ageing, expired, in review, revoked | Default, selected in filters |
| Behaviour | Opens the details in a sheet: level explained, issuer, conditions, criteria, date, who can see it, check, dispute | Opens the skill page; on a profile it opens the evidence for that person's skill |
| Keyboard and access | Button named "Assessed. SQL, skill exam, March 2027. Show details" | Link named "SQL, working level, assessed". A row of chips is a list |
| Content rules | Claimed level and proven level are two texts (SKL-B06). Never "certified genius" or a number | Name from the taxonomy in the reader's language. At most 10 in view, then "Show all 14" |

### 6.2 CMP-38 Fit explanation

| Aspect | Specification |
| --- | --- |
| Purpose | Answers "what do I meet, what not, and what does nobody know?" for a job (JOB-F03). The same component serves the recruiter's view |
| Anatomy | Heading "How this job fits what you've shown"; a list by dimension; each with a state word, reason and source; a line "We don't know" for unknowns; "Why am I seeing this?" |
| Variants | Full on the job page; short on a card: "Meets 4 of 6 requirements, 2 not known"; gap view with the states of CAR-B04 |
| States | "Meets" (tick), "Partly" (half circle), "Does not meet" (open circle), "Not known" (question mark). All in neutral ink. Loading, nothing on the profile yet, post without structured requirements |
| Behaviour | Each reason links to the evidence or the profile field. "Something wrong?" leads to the correction. It is under the job's own facts and never between the person and the apply button |
| Keyboard and access | List. The state word is read before the requirement: "Not known: night shifts" |
| Content rules | The short form counts requirements by state and is never turned into a share, bar, ring or ranking |

### 6.3 CMP-39 Job card and CMP-40 Course card

| Aspect | CMP-39 Job card | CMP-40 Course card |
| --- | --- | --- |
| Order of facts | Title; organization and verification word; pay or "Pay not stated"; place and mode; type and hours; posted date and closing date; short fit | Title; provider and instructor; what you will be able to do, one line; effort in hours; language and captions; price or "Free"; evidence the certificate gives; rating with number of reviews |
| Actions | Open, save | Open, save |
| Variants | List, compact in a home, promoted, internal role, closed | List, continue (with next lesson), assigned (with due date), promoted |
| States | New since the last visit, saved, applied with its status, closed | Enrolled, completed, no longer offered |
| Access | Title is the heading and link. Save is named "Save Weekend nurse at City Clinic" | Same; rating read as "4.4 out of 5, 38 reviews" |
| Content rules | Pay is never hidden behind a click. No "hot", "urgent" or applicant counts used as pressure | No crossed-out price unless it was the real price in the last 30 days (config). No promise of a job |

### 6.4 CMP-41 Status timeline

| Aspect | Specification |
| --- | --- |
| Purpose | Shows where an application, case, order, booking or verification stands (PAT-22) |
| Anatomy | Steps with word, date and who acted; current step with who acts next and by when; the expected steps after it |
| Variants | Vertical full, one-line summary |
| States | Done, current, expected, late ("They haven't answered by the date they gave"), ended |
| Keyboard and access | Ordered list; current step `aria-current="step"`; details open with buttons |
| Content rules | Active sentences with a name. "Ended: Example Ltd chose another candidate", never a red cross |

### 6.5 CMP-42 Pipeline card and board

| Aspect | Specification |
| --- | --- |
| Purpose | Work with candidates, plan items or project tasks by stage |
| Anatomy of a card | Name, applied date, waiting time in stage, open task, evidence summary by requirement, assigned person |
| Variants | Candidate, plan item, project task. Blind form without name and picture |
| Behaviour | Drag, or "Move to…" in the card's menu. A move that sends a message or ends an application opens its confirmation. No column runs an unseen action |
| Large lists | 50 cards a column, then "Show more"; the table view is one switch away and holds everything |
| Small screen | One column with a stage switcher |
| Keyboard and access | Each column is a region with heading and count. Card: Enter opens, `M` opens "Move to…". After a move: "Sana Khan moved to Interview, 4 of 6"; focus stays with the card |
| Content rules | No score, no star, no order by fit. The current order is named above the column |

### 6.6 CMP-43 Scorecard

| Aspect | Specification |
| --- | --- |
| Purpose | Structured feedback on job-related criteria (REC-F06) |
| Anatomy | Criterion with its description; a 4-step rating (not shown, partly, shown, strongly shown) or "Not assessed", as in REC-E07; an observation for each rated topic; optional summary; advice "Continue", "Do not continue" or "Unsure", which is not a decision |
| States | Draft, submitted (locked), corrected (with history), others hidden until own is submitted |
| Behaviour | Autosave. Total and average are not computed. A reminder about unlawful or unrelated subjects stands above the notes |
| Keyboard and access | One radio group for each criterion; notes joined to their criterion |
| Content rules | "What did you see or hear?" as the prompt. Candidates may be able to read the notes under data rights; the form says so |

### 6.7 CMP-44 Credential

| Aspect | Specification |
| --- | --- |
| Purpose | Shows a certificate, badge or verified claim and its state |
| Anatomy | Name, holder, issuer with verification word, issue and end date, evidence mark, status, criteria link, check link and code |
| Variants | Card, full page, public check result, printable |
| States | Valid, suspended, expired, revoked, replaced, in dispute, claimed (scan without issuer) |
| Behaviour | Check, share, hide, download. A QR code is always accompanied by the address and code in text |
| Keyboard and access | The status is the first thing read on the check page: "Valid. Checked now, 2027-03-04, 10:12" |
| Content rules | Says what the credential proves and what it does not: "Shows that the course was completed. It is not a test of skill" for E1 |

### 6.8 CMP-45 AI draft panel and CMP-47 Consent control

| Aspect | CMP-45 AI draft panel | CMP-47 Consent control |
| --- | --- | --- |
| Purpose | Presents AI output as a draft (PAT-21) | One purpose, one free choice (PAT-15) |
| Anatomy | Label "Drafted with AI"; editable text; sources; "Check this" marks; Use, Change, Try again, Discard, Report | Purpose as heading; what, who, how long; two equal buttons or a switch in the consent centre; link to the full text; date of the last choice |
| States | Before use (what will be sent), working with stop, ready, refused, limit reached, provider down, off during tests | Not asked, allowed, not allowed, text changed and needs a new answer, controlled by guardian |
| Behaviour | Text appears in full, or in parts with a stop button. Use puts it in the field and keeps the earlier text for undo | Saves at once and confirms. Withdrawal names what stops and when |
| Keyboard and access | Announced once when ready, not while it is written. "Check this" marks can be reached one by one | `fieldset` with the purpose as legend; no choice in advance; both buttons the same size and style |
| Content rules | No "I", no personality, no praise | No reward for agreeing, no warning in vague words |

### 6.9 CMP-46 Context switcher, CMP-48 Report dialog, CMP-49 Price summary, CMP-50 Calendar slot picker

| Aspect | CMP-46 Context switcher | CMP-48 Report dialog | CMP-49 Price summary | CMP-50 Calendar slot picker |
| --- | --- | --- | --- | --- |
| Purpose | Change the acting context | Report harm (PAT-26) | Show the whole cost | Choose a time (PAT-12) |
| Anatomy | Current name and role; groups Personal, Spaces, Organizations; waiting counts | Reason list; details; block option; what happens next; help lines | Lines with name and amount; discount with its reason; tax; total; renewal; refund rule | Zone line; days; free slots as buttons; length; the other person's time |
| States | One context (hidden), many (search), access ended | Reason, details, sent, already reported | Calculating, changed since last view, code refused with reason | Loading, none free (next date offered), taken just now, chosen |
| Behaviour | Opens the home of the context. Asks when work is unsaved | At most 2 steps. Works without sign-in on public pages. The report carries the object by itself | Every change shows the old and new total. Nothing is added by the system | List by day first; month grid as an extra. A slot is held for 10 minutes (config) during payment |
| Keyboard and access | Button named "Acting as Recruiter, Example Ltd. Change". List with arrow keys | Dialog rules. Reasons are radio buttons | Definition list or table; the total is announced on change | Days are headings, slots are buttons named with date, time and zone |
| Content rules | Role in words | No question that asks the person to prove harm | "Total ₹1,499, tax included" | "10:00 to 10:30, India time" |

### 6.10 CMP-26 Data table

| Aspect | Specification |
| --- | --- |
| Purpose | Compare many records by the same facts |
| Anatomy | Caption, column heads with sort, rows, row menu, selection, density choice, column choice, export where permitted |
| States | Loading rows, empty, filtered to none, part failed, stale with "Refresh" |
| Behaviour | Head and first column stay in view. Sorting is by the server. Selection survives paging and shows its number. Small screen: cards |
| Keyboard and access | Native `table` with `th` and scope. Sort heads are buttons with `aria-sort`. Tab moves through controls; no custom grid keys, except in the import correction table, which uses the grid pattern and says so |
| Content rules | Numbers to the end side, text to the start side. "Not given" instead of an empty cell or a dash. Long text is wrapped, not cut |

### 6.11 CMP-27 Filter panel

| Aspect | Specification |
| --- | --- |
| Purpose | Narrow a list (PAT-02) |
| Anatomy | Groups with headings, controls, "More filters", active filters as removable tags, "Clear all", result count |
| Variants | Side panel, row above a table, sheet on small screens |
| States | None active, active, no result, value no longer available |
| Behaviour | Counts beside options only where they cannot reveal private records. Option "Include unknown" where facts can be missing |
| Keyboard and access | A `search` region. After a change the new count is announced once, with a delay of 500 ms. Focus does not move |
| Content rules | Same names as on the object. No filter by age, gender, photo, college rank or name origin in any people search |

### 6.12 CMP-14 File uploader

| Aspect | Specification |
| --- | --- |
| Purpose | Add files safely (PAT-11) |
| Anatomy | Button "Choose a file", limits in text, drop area on wide screens, list of files with name, size, state, actions |
| Variants | One file, several, image with preview and alternative text, large video that continues after a break |
| States | Waiting, uploading (share and time), checking, ready, refused with reason, failed with retry, cancelled |
| Keyboard and access | The button is the main way; the drop area has no focus of its own. Progress is announced at 25, 50, 75 and 100% |
| Content rules | Says who will be able to see the file |

### 6.13 CMP-51 Code editor

| Aspect | Specification |
| --- | --- |
| Purpose | Write, run and test code (ASM-F02) |
| Anatomy | Language, file tabs, editor, input, output, test results, run and submit as separate buttons, state of saving |
| Variants | Practice, test (AI and paste rule shown), interview (shared, with names of who types), read-only for review |
| States | Ready, running with stop, output cut, time or memory limit, "We could not run this" (ASM-B08), offline (typing works, running does not) |
| Behaviour | Changes sizes, theme, tab width, wrap, line numbers. Results: passed and failed by category, never hidden inputs. The same work can be done in a plain text area |
| Keyboard and access | Tab indents; Escape and then Tab leaves the editor, stated above it. Shortcuts for run, output and next error. Screen-reader mode with line by line reading. More rules in [accessibility](ACCESSIBILITY.md) |
| Colours | Syntax uses meaning-free tints of information, promoted, success and warning text colours on `surface.sunken`: at least 5.57:1 in light and 9.71:1 in dark. Errors have an underline, a sign at the line and a text |

### 6.14 CMP-52 Video player

| Aspect | Specification |
| --- | --- |
| Purpose | Lessons, recordings and introductions |
| Anatomy | Play, back and forward 10 seconds, position with chapters, sound, captions, speed, quality with data use, transcript, full screen, picture in picture |
| States | Ready, loading, playing, paused, waiting for connection, only sound, saved offline, not available |
| Behaviour | Never starts by itself. Remembers position, speed, caption choice. Moves on only by choice. Transcript follows and can be used to jump |
| Keyboard and access | All controls are buttons in reading order. Space, arrows, `C`, `M`, `F` only while the player has focus. Controls stay visible while focused |
| Captions | White on `#10282D` (15.40:1), size and background can be changed, never over burned-in text |
| Content rules | Length and languages before playing: "8 minutes, Hindi, captions in Hindi and English" |

## 7. Data display (CMP-54)

First decide whether a chart is needed. One figure is a sentence or a figure with its comparison. A list of up to 5 values is a table.

| Question | Form |
| --- | --- |
| How much of each | Horizontal bars, sorted, from zero |
| Change over time | Line; bars for few periods |
| Parts of a whole | One stacked bar, up to 5 parts. No pie or ring |
| Steps where people leave | Bars by step with numbers and share |
| Spread, such as pay | Range bar with middle value and number of people |
| Two different measures | Two charts. Never two value axes in one |

Never used: gauges, rings, radar charts, 3D, or any chart of one person's worth.

**Series colours**, in fixed order. Colour follows the thing, not its rank; a filter does not recolour the rest.

| Slot | Name | Light, contrast on white | Dark, contrast on `#14272C` |
| --- | --- | --- | --- |
| 1 | Teal | `#0084A0`, 4.36 | `#2E9DB3`, 4.85 |
| 2 | Amber | `#C8741A`, 3.51 | `#D07A28`, 4.78 |
| 3 | Magenta | `#C2407A`, 4.87 | `#D9619A`, 4.51 |
| 4 | Olive | `#8A6D00`, 4.92 | `#A88A1C`, 4.65 |
| 5 | Violet | `#5B4BB5`, 6.73 | `#8E7FE0`, 4.61 |
| 6 | Green | `#3E8E41`, 4.07 | `#4E9F52`, 4.72 |

In a computed simulation of red-green colour blindness, neighbours in this order stay apart (smallest OKLab difference ×100: 11.0 in light, 13.1 in dark, target 8). For blue-yellow colour blindness the dark set falls to 3.4, so colour is never enough: every series also has a direct label, a line style or a pattern. Above 6 series: join as "Other" or use small multiples.

**Amounts** use one hue: `#D3E9ED`, `#9CCBD5`, `#5BA8B8`, `#23809A`, `#0A5C6E`, `#063C48` from low to high (reversed on dark). **Two directions** use `#8A4300`, `#C8741A`, `#E9B983`, neutral `#E3E7E7`, `#9CCBD5`, `#23809A`, `#084A59`. Light steps are under 3:1 on white, so cells have values or edges.

| Rule | Detail |
| --- | --- |
| Title | Says the finding or the question, with unit, period and place |
| Honest base | Bars start at zero. A cut axis on a line is marked |
| Number of people | Always shown. Under 10: "Not shown, because fewer than 10 people are in this group". Neighbouring parts are hidden too if they would reveal it |
| Uncertainty | Range or confidence word beside the value. Forecasts are dashed and named |
| Missing | A gap with "No data", not zero |
| Text | Ordinary text colours, not series colours |
| Reading values | On pointing, focus and tap. Important values are written on the chart |
| Table | "Show as table" on every chart, with the same numbers, and download where permitted |
| Access | A summary sentence, a name, arrow keys between points. Details in [accessibility](ACCESSIBILITY.md) |
| Definition | "How is this calculated?" opens the metric definition of PLT-F09 |

## 8. Email and documents

| Matter | Email | Documents (résumé, certificate, invoice, report, data copy) |
| --- | --- | --- |
| Layout | One column, 600 px at most, works without images and in dark mode | A4, margins of 18 mm, also readable on a phone as a page |
| Order | Logo and context, what happened, one button, details, why you get this, settings, address, help | By type; title, date, issuer and page numbers always |
| Text | Plain text version with the same content; subject says the matter in about 50 characters; privacy limits of PLT-B06 | Real text, never a picture of text; tagged PDF with title, language, headings and reading order |
| Safety | Never asks for a password or code. Shows the sending domain. Links lead to our domain | Certificates carry an address and code to check. Invoices carry the tax fields of PAY-F09 |
| Résumé | — | Two layouts to start: plain and compact. One column, no skill bars, no photo by default, readable by hiring systems. Evidence appears as text with a check link |
| Templates | Account, security, application, interview, offer, learning, booking, order, digest, safety | Owned by the domain that issues them; layout owned here |
| Languages | Each language is a full template with its own fonts and line heights, system fonts as fallback | Both scripts embedded; tested with Hindi names and amounts |

## 9. Governance

| Matter | Rule |
| --- | --- |
| Owner | One design lead and one front-end lead decide together. Each component has a named keeper |
| Ready means | Tokens only; all states; both scripts; light, dark, forced colours; 320 px and 400% zoom; keyboard and screen-reader test; content rules; examples; tests |
| Status | `proposed`, `trial` (one product area), `stable`, `retiring` (replacement and end date named). Only `stable` is used without asking |
| Contribution | 1. Show the need with a screen and why existing parts fail. 2. The two leads answer in 5 working days. 3. Build in trial. 4. Review access and content. 5. Stable after use in two areas |
| Versions | Semantic. A breaking change has a migration note and one release of overlap |
| Differences | An organization may set its logo and one accent for its page header, only if it reaches 4.5:1 with its text. It cannot change evidence, promoted, safety, consent or payment components |
| Checks | Contrast of all token pairs, picture comparison in both scripts and modes, access rules, unused and copied components: in the pipeline at each change |
| Health | Each quarter: share of screens that use only stable components, open defects, requests refused and why |
| IDs | CMP codes are never reused |

New parts follow the release that needs them: basic components, header, navigation, evidence, fit, job, timeline, pipeline, scorecard, slot picker, report and consent by R1 at the latest, with account and consent parts in R0; course, player, editor, timer, credential, price and AI panel by R2. The chart starts with staff dashboards in R1 and serves organizations from R2.

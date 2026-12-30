# Accessibility

This file owns the accessibility target, the rules for each kind of component and content, the test matrix, adjustments for people, and the release gate. Component details are in the [design system](DESIGN_SYSTEM.md), general patterns in the [UX specification](UX_SPECIFICATION.md), and test organization in the [test strategy](../04-engineering/TEST_STRATEGY.md). No conformance is claimed: nothing is built or tested yet.

## 1. Target

| Matter | Decision |
| --- | --- |
| Standard | WCAG 2.2, level A and AA, for every page and every complete process, on web and in emails and documents. Mobile apps (PLT-F14, R4) meet the same criteria as they apply to apps |
| Beyond AA | 44 px touch targets; captions for all published course video and event recordings (PLT-B23); text at 200% without loss in every component; help in the same place on every screen; no time limit outside tests, payment holds and security |
| Scope | Public pages, personal and organization contexts, staff console, help, emails, generated documents, embedded parts of suppliers |
| Content by others | We require, help and check (section 7). A course or test that people must use has a stricter gate than a social post |
| Suppliers | Payment page, meeting room, identity check and CAPTCHA are accepted only with a current conformance report and our own test. A failing part needs an equal way before release |
| From when | R0. Accessibility is never planned as a later phase |

## 2. Who we design for

| Need | What decides success |
| --- | --- |
| Blind | Correct names, roles, order and announcements; no task that needs sight only |
| Low vision | 400% zoom, large text, strong contrast, nothing that disappears when enlarged |
| Colour vision | Words and shapes beside colour |
| Deaf or hard of hearing | Captions, transcripts, chat beside voice, interpreter in live sessions |
| Limited movement | Keyboard, switch, voice control, large targets, no drag as the only way |
| Dyslexia, attention, memory | Short text, steps, saved progress, no pressure of time, quiet pages |
| Speech | Written alternative to every spoken task |
| Anxiety, fatigue, long-term illness | Breaks, clear rules in advance, no sudden changes |
| Temporary and situational | One hand, bright sun, noisy room, old phone, slow network |

Disability is never asked for in registration, never inferred, and never a filter, a ranking input or an analytics field.

## 3. Rules for every screen

| ID | Rule | WCAG |
| --- | --- | --- |
| AX-01 | Native HTML elements first. ARIA only where HTML has no equal | 4.1.2 |
| AX-02 | One `h1`, headings without gaps, landmarks with names, page title "Page, context, TalentSphere" | 1.3.1, 2.4.2, 2.4.6 |
| AX-03 | The skip link is the first stop. Repeated parts have the same order everywhere | 2.4.1, 3.2.3 |
| AX-04 | Everything works by keyboard, in visual order, without traps. Single-letter shortcuts act only inside a focused part, or can be turned off | 2.1.1, 2.1.2, 2.1.4, 2.4.3 |
| AX-05 | Focus is always visible and never hidden by sticky parts. After a page change it goes to the `h1`; after a dialog, to where it came from; after removing an item, to the next one or the list heading | 2.4.7, 2.4.11 |
| AX-06 | Changes without a page load are announced politely, once, in a full sentence. Only danger to work or safety interrupts | 4.1.3 |
| AX-07 | At 400% zoom (320 CSS px) one column, no sideways scrolling except tables, code, boards, maths | 1.4.10 |
| AX-08 | Text spacing of the user is respected; text resizes to 200% | 1.4.4, 1.4.12 |
| AX-09 | Contrast as in the design system. Meaning never by colour, shape, position or sound alone | 1.3.3, 1.4.1, 1.4.3, 1.4.11 |
| AX-10 | Every drag, swipe and gesture has a simple button. Actions happen on release and can be cancelled by moving away | 2.5.1, 2.5.2, 2.5.7 |
| AX-11 | Targets are at least 24 px, on touch 44 px. The visible word is part of the accessible name, so voice control works | 2.5.3, 2.5.8 |
| AX-12 | Nothing changes by itself on focus or input, except filter results, which are announced | 3.2.1, 3.2.2 |
| AX-13 | Errors are named in text, joined to the field and suggest a fix. Legal, money and data actions can be checked, reversed or confirmed | 3.3.1, 3.3.3, 3.3.4 |
| AX-14 | Nothing already given in a process is asked again | 3.3.7 |
| AX-15 | Sign-in needs no puzzle and no memory test: paste, password managers, passkeys and codes that can be pasted are all allowed | 3.3.8 |
| AX-16 | A warning comes before time runs out, with an extension, except in timed tests, which use adjustments | 2.2.1 |
| AX-17 | Nothing flashes more than three times a second. Movement over 5 seconds can be stopped. Reduced motion is respected | 2.2.2, 2.3.1 |
| AX-18 | The page and each passage carry the right language code, such as `hi` and `en-IN`, so that voices pronounce them correctly | 3.1.1, 3.1.2 |
| AX-19 | Help is in the same place on every screen | 3.2.6 |
| AX-20 | Extra content on hover or focus can be pointed at, dismissed with Escape, and stays until dismissed | 1.4.13 |

## 4. Rules by component type

| Type | Rule beyond the design system | Test question |
| --- | --- | --- |
| Buttons and links (CMP-01, CMP-02, CMP-03) | Repeated names are made unique: "Save, Weekend nurse" | Does a list of all links make sense by itself? |
| Fields (CMP-04 to CMP-12) | Label, help, required state and error are read in this order. Groups have a legend. `autocomplete` is set for personal data | Can the form be completed with eyes closed? |
| Dialogs and sheets (CMP-17, CMP-18) | Content behind cannot be reached. Closing returns focus | Where is focus after Escape? |
| Lists and filters (CMP-25, CMP-27, CMP-28) | Number of results is announced; focus stays on the filter | Is the result of a filter known without looking? |
| Tables (CMP-26) | Caption, heads, sort state. As cards on small screens, each value keeps its label | Does a cell make sense when read alone? |
| Tabs, menus, comboboxes (CMP-20, CMP-19, CMP-06) | The published keyboard pattern, without own inventions | Do arrows, Home, End, Escape work as expected? |
| Toasts and banners (CMP-22, CMP-23) | Nothing important is only in a toast. Undo can be reached by keyboard | Can a slow person still undo? |
| Evidence and state (CMP-36, CMP-32, CMP-41) | The word is always present; shape is hidden from screen readers | Is the level clear in a black-and-white print? |
| Fit (CMP-38) | State before requirement. No meaning by icon alone | Can the person repeat what is not known? |
| Messages (CMP-53) | New messages are announced politely and joined; the field keeps focus | Can one read back while messages arrive? |
| Pictures | Alternative text by purpose; decorative pictures are empty; text in a picture is repeated as text | Is something lost without the picture? |
| Documents | Tagged PDF or an HTML version of the same content | Is the reading order right? |
| Emails | One column of simple structure, real text, meaningful link names, language code | Does it work with images off? |

## 5. Complex cases

### 5.1 Code editor (ASM-F02, ASM-F12)

| Matter | Rule |
| --- | --- |
| Leaving | Tab indents. Escape, then Tab, leaves. This is stated before the editor and by the editor's description |
| Plain way | A switch "Use plain text area" keeps the same file, tests and time. The choice is remembered |
| Reading | Screen-reader mode reads by line with line number on request. Errors are listed as links under the editor: "Line 12: missing bracket" |
| Results | A heading for each category, passed and failed as words, first failure in focus on request. Running and finished are announced |
| Shared editor | Names of who types and where are given on request, not all the time. Chat stands beside it |
| Zoom and voice | Wraps at 400% zoom. All buttons have visible names |
| Open exercises with a canvas (ASM-F10) | The canvas has a text form: list of parts and connections, equal in grading. Shapes can be added and joined by keyboard |
| Interviewer | Sees no message that a person uses the plain way or an assistive tool |

### 5.2 Boards with drag and drop (CMP-42)

"Move to…" exists on every card with stage and position. The keyboard way is shown in the help of the board. After a move the new place is announced and focus stays on the card. The table view has every function of the board. Automatic scrolling during a drag stops when the pointer stops. Touch needs a short hold, so that scrolling does not move cards.

### 5.3 Timed tests (ASM-F06)

| Matter | Rule |
| --- | --- |
| Before | Rules, length, tools allowed and format can be read without a time limit. A practice test with the same functions is available |
| Extra time | 25% or 50% on request, without documents (ASM-B12, config). Other adjustments: breaks that stop the clock, no limit for each section, other formats, a reader or writer, another day, a supervised place |
| Time | Can be hidden. Announcements at half, 10, 5 and 1 minute, which can be turned off except the one at 5 minutes. No countdown sound |
| Assistive tools | Allowed in every monitoring mode. Tool windows, a change of window by a tool, looking away or unusual typing rhythm are not treated as signs of cheating. Reviewers are trained for this |
| Controlled mode | If camera or screen recording does not work with a person's tool or condition, the supervised place or an agreed form is offered. The strength of the evidence follows the conditions, not the disability |
| Questions | Each question is checked for access before use. One that cannot be made accessible has an equal replacement of the same skill and difficulty |
| Lost connection | The rules of ASM-B08 and ASM-B10; the state of saving is in words |
| Break of a tool | Time lost to a fault of our screen is credited by the support desk |

### 5.4 Video and audio

| Matter | Rule |
| --- | --- |
| Captions | For all recorded speech. Automatic captions are labelled until checked; paid courses need checked captions (PLT-B23). They name speakers and important sounds |
| Languages | Captions in the spoken language first, translations in addition |
| Transcript | For every lesson; can be searched and read alone |
| Description | If something important is only shown, the speaker says it, or a described version or a text follows. The author is asked: "Can someone who only listens follow this?" |
| Sound | Speech is clear of background music. Voice recordings have a transcript |
| Player | Rules of CMP-52. No start by itself |

### 5.5 Live rooms (PLT-F11, LRN-F09, EVT-F04, MNT-F04, REC-F05)

- Live captions are available where the language is supported, with their limits stated. A person can bring a human caption writer or interpreter as an extra participant, free, who does not count towards capacity.
- An interpreter's picture can be fixed and enlarged. The active speaker is shown by name and border.
- Chat can replace voice for everything. Raising a hand, voting and leaving work by keyboard. The state of microphone and camera can be asked for at any time.
- Joining by phone is possible where the supplier supports it in the country. The camera is never required, except in controlled tests.
- Slides and files are given before or with the session. Speakers are asked to describe what they show.
- For every event and interview the organizer sees access requests in time and names a contact.
- Recordings follow 5.4 before they are published.

### 5.6 Charts (CMP-54)

One sentence says the main point, written by a person or built from the figures. "Show as table" gives all values. Each chart has a name and unit. Points can be visited with arrow keys and read as "March 2027: 34 applications". Series differ by label, line style or pattern. Under forced colours, lines have different styles. Sound for charts is not planned.

### 5.7 Maths and science

Formulas are stored as MathML or LaTeX and shown as MathML, never as a picture only. They can be enlarged, wrapped and read by a screen reader. In tests, a formula can be typed in a simple linear form with a preview, or by buttons. Diagrams have a text that gives what the task needs and does not give the answer. Chemical and electrical diagrams are given as a list of parts and connections.

### 5.8 Robot checks

The order is: no visible check, risk signals and rate limits on our side, a code by email or phone. A visible challenge is the last step. It never asks to recognise objects or distorted text or sound, and never is the only way: a person can ask support or choose the code. The same rule binds suppliers.

### 5.9 Identity and age checks (CRD-F05, IDN-F09)

A selfie check can fail for people who are blind, cannot hold still, or look different from their document. At least one way without a face comparison is offered, such as a digital document service or a human check at an appointment. Instructions are spoken as well as shown. A failure is never shown as suspicion.

### 5.10 Calendars, maps, comparisons

Free times are a list first (CMP-50). Any map has a list of the same places with distance and address. Comparisons are real tables; on small screens each value names its option.

### 5.11 Offline and low data

A change between online and offline is announced once. "Use less data" never removes captions, alternative text or transcripts. The text version of a lesson is loaded first.

## 6. Adjustments for people

| Matter | Rule |
| --- | --- |
| Settings that need no request | Text size, contrast, motion, captions, plain editor, time display, language, reading width. They follow the account if the person wants |
| Where to ask | On the page where the need appears: test start, interview invitation, event registration, course, placement drive, support |
| What is asked | "What do you need?" with examples and free text. Never "What is your disability?". Documents only where the organizer must have them, and then after the reason is stated |
| Tests | States and answers as in ASM. A refusal has a written reason, another offer and an appeal |
| Interviews | The candidate may tell the recruiter or ask through the platform. The interviewer sees what to arrange, not why |
| Answer time | Within 2 working days (config); before the deadline of the test or event in every case. If the answer is late, the deadline moves |
| Reuse | A person can ask for an adjustment for all tests; it then stays valid for 24 months (config) and can be ended at any time. Otherwise it covers that event only |
| Privacy | Class P4. Never in the application snapshot, scorecards, reports, analytics, AI requests or results. Kept for the event and an appeal period, then removed; a request for all tests is kept until it ends |
| Organizations | See the arrangement needed for their event only. The number of requests is reported to them only at 10 or more |
| Failure | "My adjustment didn't work" during a test or session is a priority request; the attempt is not counted until it is settled |

## 7. Duties of authors

| Author | Must do | The product helps by |
| --- | --- | --- |
| Instructor, content author | Checked captions, transcript, alternative text, real headings, contrast in slides, no meaning by colour only, documents with real text | Checks while writing, caption draft for correction, list of problems with their place, blocking of publication when a required item is missing (LRN-F12) |
| Question author | Text alternative that does not reveal the answer, written form for spoken tasks, no puzzles that need sight without an equal | A check before review; reviewer's list of questions |
| Employer | Plain words, real requirements only ("driving licence" only if driving is part of the job), access facts of the workplace, a contact for adjustments | Field "How we can adjust the process", hints on excluding wording |
| Event organizer | Access facts for place and room, captions or interpreter on request with a last date, food and quiet place if in person | Required access section, request list, reminders |
| Mentor, interviewer | Send material before, ask about needs, use the chat as well | Notes in the preparation page |
| Person who posts | Alternative text for pictures | A field beside every picture, "decorative" as a choice, one gentle reminder that can be turned off |
| Designer or creator | A text about the main idea of each work shown | Help text: "What would you say about it on the phone?" |
| Staff | Help articles, messages and policies that follow this file | Templates |

**Good alternative text** says what the picture is for: "Bar chart: completion rose from 40 to 62% in 2027" and not "chart". It is short, has no "picture of", and names people only if they agreed and it matters. AI may draft it; the author checks and confirms it.

## 8. Test matrix

| Combination | Share of attention | From |
| --- | --- | --- |
| Android, Chrome, TalkBack, on an entry-level phone | Primary | R0 |
| Windows, NVDA, Firefox and Chrome | Primary | R0 |
| Windows, JAWS, Chrome or Edge | Primary for organization and staff screens | R1 |
| iPhone, Safari, VoiceOver | Primary | R1 |
| Mac, Safari, VoiceOver | Secondary | R1 |
| Keyboard only, all supported browsers | Primary | R0 |
| 400% zoom, 200% text size, own text spacing | Primary | R0 |
| Windows contrast themes, dark mode | Secondary | R0 |
| Screen magnifier on Windows and Android | Secondary | R1 |
| Voice control on Windows, Android and iPhone | Secondary | R2 |
| Switch access on Android and iPhone | Secondary | R2 |
| Braille display with NVDA | Secondary, for learning and tests | R2 |

Each screen-reader test is done in English and in Hindi with a Hindi voice, including mixed pages. The current and the previous main version of each tool are covered. "Primary" means every release and every journey; "secondary" means each new pattern and the core tasks once a release.

## 9. Testing and release gate

| Stage | What is done | Who | Blocks |
| --- | --- | --- | --- |
| Design | Heading order, focus order, names, announcements and small-screen form are written in the design. Contrast is checked | Designer | Start of building |
| Component | Automatic rules, keyboard test, name and state test, both scripts, forced colours | Developer | Merge |
| Page | Automatic rules on every state: empty, error, loading, filled | Pipeline | Merge |
| Feature | One pass by keyboard only, one at 400% zoom, one with each primary screen reader | Tester who did not build it | Feature is done |
| Release | All journeys of the release with the primary combinations; content samples; documents and emails | Test team | Release |
| People | At least 5 people who use assistive technology, with different needs, paid, for each release (UX specification section 12) | Research | Release, for problems of class 1 and 2 |
| Outside review | Independent audit of core journeys before R1, then yearly and after a large redesign | External specialist | Publishing a conformance report |

| Class | Meaning | Rule |
| --- | --- | --- |
| 1 | A person cannot complete a core task, or may lose work, money or a test result | Release stops. In live use: treated as an incident, first answer the same day |
| 2 | A task is possible only with great effort or help | Release stops. In live use: repaired within 7 days in a core journey, otherwise 30 days (NFR-ACC-07) |
| 3 | A criterion fails but the task works | Repaired within 30 days (NFR-ACC-07), listed in the statement |
| 4 | Improvement | Planned |

Times are starting assumptions (config by policy). A blocking problem for one group of people blocks the release for everybody. An exception needs the product owner and the accessibility lead, a named equal way, an end date and an entry in the public statement; class 1 has no exceptions. Automatic tests find only part of the problems and are never reported as proof of conformance. Usage by people with assistive tools is not tracked, because it would reveal disability.

**Roles.** The accessibility lead owns this file, training and the statement, and can stop a release. Every designer, developer, tester and content editor is trained before working on screens, with a yearly refresher.

## 10. Statement and feedback

The public page `/accessibility` contains, in English and Hindi:

1. the standard aimed at and the state of conformance, as found by the latest review and not before one exists;
2. known problems, whom they affect, the other way, and the planned date;
3. tools and browsers tested;
4. how to ask for an adjustment or another format;
5. how to complain, expected answer time, and the next instance;
6. date of the statement and of the last review.

**Feedback path.** Every page has "Accessibility problem?" under Help. It can be used without sign-in, by form, email or phone. It asks what the person tried to do, and optionally the tool; the page address is added with the person's agreement. The answer comes from a person within 2 working days (config) and offers a way to finish the task now. Reports become TRS-F05 tickets with their own category, are classed as in section 9, and the person hears when the problem is repaired. If they do not agree, the case goes to the grievance officer (TRS-F10).

## 11. Legal context, for counsel

The following is reported from secondary sources and was not checked in the legal texts. It is not legal advice. Our target does not depend on it.

| Place | Reported | Question for counsel |
| --- | --- | --- |
| India | The Rights of Persons with Disabilities Act 2016 covers private service providers; its Rule 15 refers to the standard IS 17802 for digital services. Reported: a Supreme Court judgment of 2024 asked for binding rules, and draft amendment rules of July 2026 would make IS 17802 a minimum and ask for published conformance reports. Not reported as final on 2026-12-05 | What applies at launch, in which form a report must be published, and which transition period holds? |
| India, employment and education | Duties of reasonable adjustment for employers and institutions may reach tests and placement run on the platform | How are duties divided between us, the employer and the institution? |
| European Union | The European Accessibility Act is reported to apply since 2025-06-28 to e-commerce services, with an exemption for micro-enterprises providing services. The harmonised standard is EN 301 549 | Which services are covered when we open in the EU, and does the exemption ever apply? |
| Other countries | Not researched in depth | To be done before each country opens |

The product keeps the records that such rules usually ask for from R1: test results by criterion, known problems, exceptions, feedback and answer times.

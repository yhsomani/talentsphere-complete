# EVT-F01 Event creation and pages

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Publish an event that a person can judge and plan for |
| Users | `event_organizer`, community owners, visitors |
| User story | EVT-F01.U1 As an organizer I create an event with agenda, speakers and access facts. <br>EVT-F01.U2 As a visitor I find events by subject, date, place and language and see them in my time |
| Preconditions | EVT-B01 is met |
| Trigger | "Create an event" |
| Main flow | 1. The organizer picks kind and format. <br>2. They enter title, description, skills, language and access facts. <br>3. They add sessions with time zone, place or online room, and speakers. <br>4. They set places and tickets (EVT-F02). <br>5. A check names what is missing. <br>6. They preview and publish |
| Alternative flows | Copy an earlier event. Postpone, change or cancel after publishing. Host for a community. Limit to members, institution or invitation |
| Result | A page with one address and calendar entries |
| Rules | EVT-B01, EVT-B02, EVT-B03, EVT-B04, EVT-B08, EVT-B28, EVT-B29 |
| Input | Event, sessions, speakers, access facts, audience |
| Output | Event page, list entry, calendar file |
| Permissions | `events.event.manage`, `events.event.publish`, `events.event.cancel` |
| Validation | Title 10 to 120, description 50 to 10,000 characters; 1 to 100 sessions; end after start; start in the future; a place or an online room for each session |
| Errors | "This session starts before the event opens." "Say whether the place has step-free access" |
| Edge cases | A speaker did not agree: the name shows only after they confirm. A clock change falls inside the event. The organizer loses verification: sales stop and TRS decides |
| Depends on | ORG-F02 |
| Integrations | INT-40, INT-41, INT-50; produces EVT-V01, EVT-V05, EVT-V06; consumes ORG-V02, TRS-V01, TRS-V02 |
| Screens / Data / API | EVT-S01, EVT-S02, EVT-S05, EVT-S06 / EVT-E01, EVT-E02 / EVT-P01, EVT-P02, EVT-P03, EVT-P04, EVT-P05, EVT-P06, EVT-P07, EVT-P08, EVT-P09, EVT-P50, EVT-P52, EVT-P62 |

| ID | The system must |
| --- | --- |
| EVT-F01.R1 | Store local time, zone and UTC time for each session and show the reader's time with the zone name |
| EVT-F01.R2 | Refuse to publish an event that lacks a fact named in EVT-B03 |
| EVT-F01.R3 | Tell every registered person within 10 minutes of a change named in EVT-B04, and open the refund right |
| EVT-F01.R4 | On cancellation stop registration at once, publish EVT-V05 and show "Cancelled" on the page; cancel by itself, with full refunds, an event still without a date 90 days (config) after its postponement |
| EVT-F01.R5 | Show a speaker's or judge's name only after that person agreed |
| EVT-F01.R6 | Keep the page of a past event with its status, and offer similar open events |
| EVT-F01.R7 | When an event is restricted stop sales, tell registrants, give paid ones a refund right, and cancel with full refunds if the restriction is not lifted before the start (GAP-493) |
| EVT-F01.R8 | Let the organizer delete an event that was never published; a published event is cancelled, not deleted |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F01.A1 | Given a session at 18:00 Asia/Kolkata, when a reader in Europe/Berlin opens the page in January, then it shows 13:30 with their zone and the local time | EVT-F01.T1 | unit |
| EVT-F01.A2 | Given a draft without an access statement, when it is published, then it is refused and the field is named | EVT-F01.T2 | API |
| EVT-F01.A3 | Given 50 registered people, when the start moves by one hour, then each gets one message and paid ones may cancel for a full refund | EVT-F01.T3 | integration |
| EVT-F01.A4 | Given an event with sold tickets, when it is cancelled without a recent second factor, then the answer is 401 `step_up_required` | EVT-F01.T4 | security |
| EVT-F01.A5 | Given a person without organization, when they publish a paid event, then it is refused with rule EVT-B01 | EVT-F01.T5 | API |
| EVT-F01.A6 | Given an event postponed without a date 40 days ago, when a paid attendee cancels, then the refund is 100% | EVT-F01.T6 | integration |
| EVT-F01.A7 | Given an event postponed 90 days ago with no new date, when the timer runs, then it is cancelled, every paid attendee is refunded in full and each is told once | EVT-F01.T7 | integration |
| EVT-F01.A8 | Given a restricted event with paid registrations, when its start arrives, then it is cancelled and every payment is refunded | EVT-F01.T8 | integration |
| EVT-F01.A9 | Given a published event, when its organizer asks to delete it, then the answer is 409 and the event stays | EVT-F01.T9 | API |

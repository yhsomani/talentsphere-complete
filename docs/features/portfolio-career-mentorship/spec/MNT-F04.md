# MNT-F04 Sessions and notes

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Hold a useful session and leave with agreed actions. |
| Users | Mentees, mentors. |
| User story | MNT-F04.U1 As a mentee I want actions with dates in my plan so that the talk leads to something.<br>MNT-F04.U2 As a mentor I want to see the question and shared plan before we start. |
| Preconditions | Confirmed booking. |
| Trigger | Reminder, or "Join". |
| Main flow | 1. Both see question, shared plan and last actions.<br>2. The room opens 10 minutes before.<br>3. They talk and write shared notes together.<br>4. They agree up to 5 actions, each with a person and date.<br>5. The session ends; the mentee may add actions to the plan.<br>6. The mentee is asked for a review. |
| Alternative flows | A. External link, phone or place: both confirm that it took place; no answer in 48 hours counts as held.<br>B. One side absent: MNT-B13.<br>C. Room failure: the mentee chooses a refund or a new time (MNT-F04.R9).<br>D. Recording, only if all agree.<br>E. "Report a problem" within 72 hours: the parties try to settle for 3 days, then a named person decides a refund of 0 to 100% within 5 working days (config) and gives both sides the reason; either side can appeal through support (TRS-F05).<br>F. Book again. |
| Result | Session `ended`; booking `completed`; MNT-V02 published. |
| Rules | MNT-B13, MNT-B16, MNT-B17, MNT-B19 |
| Input | Notes, actions, attendance answers, problem text. |
| Output | Shared record, plan items, export. |
| Permissions | Parties only; host controls: `mentorship.session.host`. Supervisor of a minor's session: join and read shared notes. |
| Validation | Shared notes up to 20,000 characters. Action 5 to 200. Problem 20 to 2,000. |
| Errors | Joining early: the opening time. Reports of attendance differ: room records are shown to both and a person decides. |
| Edge cases | Both join but one loses the connection: a break under 10 minutes is ignored. Session runs over: the room closes after 15 extra minutes, or earlier when the next one starts. One party erases the account: shared notes stay for the other with "Former member". |
| Depends on | MNT-F03. |
| Integrations (INT and event IDs) | INT-29, INT-40, INT-50; MNT-V02, MNT-V03; consumes PLT-V03. |
| Screens / Data / API | MNT-S07, MNT-S08, MNT-S09 / MNT-E04, MNT-E05 / MNT-P22, MNT-P23, MNT-P24, MNT-P25, MNT-P26, MNT-P27, MNT-P28, MNT-P29, MNT-P54, MNT-P59 |

| ID | The system must |
| --- | --- |
| MNT-F04.R1 | Give joining rights only to the parties and, in supervised programmes, the named supervisor. |
| MNT-F04.R2 | Decide attendance from PLT-V03 and let either side contest it within 72 hours. |
| MNT-F04.R3 | Publish MNT-V02 once for each booking that took place or that the mentee missed, and MNT-V03 with the end kind in every other case; while a choice under R9 is open, publish neither. |
| MNT-F04.R4 | Keep private notes unreadable to the other party, supervisors and staff outside a logged grant. |
| MNT-F04.R5 | Add an action to a plan only when the plan's owner chooses it. |
| MNT-F04.R6 | Show who changed a shared note and when, and restore earlier text for 30 days. |
| MNT-F04.R7 | Tell PAY to pause the release within 5 minutes after a problem is reported. |
| MNT-F04.R8 | Let a named staff member with `mentorship.mentor.review`, who is not a party, decide a booking problem with a refund of 0 to 100% and a reason shown to both sides, within 5 working days (config) of the request, with an alert to the lead when the time passes. Either side may appeal once through TRS-F05 to a different person; an appeal can raise the refund and never takes back money already refunded, so a mentor's appeal can change the recorded reason but not the amount. (pending finance confirmation) |
| MNT-F04.R9 | After both were absent or the room failed for over 10 minutes, ask the mentee of a one-to-one booking to choose a full refund or a new time, showing the end date (72 hours, config); refund in full when the date passes, and refund a group seat in full at once. A new time publishes MNT-V01 `moved`; a refund publishes MNT-V03 once. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MNT-F04.A1 | Given both attended, when the room closes, then the booking is `completed` and MNT-V02 appears once even if PLT-V03 is repeated. | MNT-F04.T1 | integration |
| MNT-F04.A2 | Given only the mentor was present for 15 minutes, then the status is `mentee_no_show`, the refund 0% and the mentee can contest. | MNT-F04.T2 | integration |
| MNT-F04.A3 | Given a private note, when the other party reads all note routes, then it is absent. | MNT-F04.T3 | security |
| MNT-F04.A4 | Given a problem reported 70 hours after the end, then the release is paused; at 73 hours the form is closed and support is offered. | MNT-F04.T4 | API |
| MNT-F04.A5 | Given two actions, when the mentee adds one to the plan, then one plan item exists with a link to the session. | MNT-F04.T5 | E2E |
| MNT-F04.A6 | Given nobody joined for 15 minutes, then the mentee is asked to choose a full refund or a new time and sees the end date, and no money is released meanwhile | MNT-F04.T6 | integration |
| MNT-F04.A7 | Given a problem with staff, when a named person decides a refund of 50%, then the problem is `settled`, MNT-V03 carries 50 once and both sides read the reason. | MNT-F04.T7 | integration |
| MNT-F04.A8 | Given an open choice, when the end date passes, then the booking is `cancelled` with `both_absent` or `technical`, a 100% refund is sent once in MNT-V03 and a later MNT-P59 answers 409. | MNT-F04.T8 | integration |

# MNT-F06 Group mentoring and office hours

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let one mentor help several people at a lower cost or free. |
| Users | Mentors, mentees. |
| User story | MNT-F06.U1 As a mentor I want a weekly open hour with a question list so that I help more people.<br>MNT-F06.U2 As a shy attendee I want to send my question in writing. |
| Preconditions | Approved mentor. |
| Trigger | "Create group session". |
| Main flow | 1. The mentor sets topic, kind (group or office hours), date, seats, minimum and price.<br>2. People book a seat and may add a question.<br>3. In the room the mentor works through the list.<br>4. Shared notes go to all attendees. |
| Alternative flows | A. Full: waiting list; a free seat is offered for 12 hours, or 30 minutes on the last day (config).<br>B. Weekly series, up to 12 dates.<br>C. Minimum not reached: MNT-B23.<br>D. The mentor removes a disruptive person, which creates a report. |
| Result | One session with a booking for each seat. |
| Rules | MNT-B06, MNT-B11, MNT-B12, MNT-B13, MNT-B23 |
| Input | Topic, dates, seats, minimum, price, questions. |
| Output | Page, question list, notes. |
| Permissions | Mentor manages; seat holders join and ask. |
| Validation | 2 to 100 seats; minimum not above seats; length 30 to 120 minutes. |
| Errors | Last seat taken: waiting list is offered. |
| Edge cases | One attendee is absent: treated as mentee no-show for that seat only. Date moved: every attendee can keep the seat or take a full refund. Names are shown to other attendees only by first name unless they choose more. |
| Depends on | MNT-F03. |
| Integrations (INT and event IDs) | INT-29, INT-40, INT-41; MNT-V01, MNT-V02, MNT-V03. |
| Screens / Data / API | MNT-S05, MNT-S08, MNT-S15, MNT-S16 / MNT-E03, MNT-E04 / MNT-P41, MNT-P42, MNT-P43, MNT-P44, MNT-P45, MNT-P46 |

| ID | The system must |
| --- | --- |
| MNT-F06.R1 | Never confirm more seats than set, also under simultaneous payment. |
| MNT-F06.R2 | Offer a freed seat in waiting-list order and pass it on when the time ends. |
| MNT-F06.R3 | Let attendees send questions with or without their name shown to the group. |
| MNT-F06.R4 | Cancel with full refunds 24 hours before when the minimum is not reached and the mentor has not chosen to go on. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MNT-F06.A1 | Given one seat left, when three people book at once, then one is confirmed and two are offered the waiting list. | MNT-F06.T1 | integration |
| MNT-F06.A2 | Given minimum 5 and 3 bookings, when 24 hours remain without a choice, then all 3 get a full refund case. | MNT-F06.T2 | integration |
| MNT-F06.A3 | Given a question without a name, when attendees read the list, then no answer field identifies the person; the mentor and trust staff can still act on abuse. | MNT-F06.T3 | security |

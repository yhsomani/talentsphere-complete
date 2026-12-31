# MNT-F03 Availability and booking

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Agree on a time, purpose and price, and treat both sides fairly when plans change. |
| Users | Mentees, mentors. |
| User story | MNT-F03.U1 As a mentee I want to see the refund amount before I cancel so that there is no surprise.<br>MNT-F03.U2 As a mentor I want pauses between sessions and a limit for each day.<br>MNT-F03.U3 As a mentee in another country I want both local times shown so that nobody comes an hour late. |
| Preconditions | Active offering, free slot, adult mentee, no conflict under MNT-B05. |
| Trigger | "Book" on an offering. |
| Main flow | 1. The mentee picks a slot shown in their own zone.<br>2. The slot is held for 10 minutes with a visible end time.<br>3. They write their question and may share the active plan.<br>4. They see price, tax, refund times as dates, and conduct rules.<br>5. They pay, or confirm a free booking.<br>6. Both get a confirmation, calendar entry and thread. |
| Alternative flows | A. By request: the mentor accepts or declines; payment follows acceptance.<br>B. Move by the mentee; proposal by the mentor.<br>C. Cancel by either side, with the exact refund shown first.<br>D. Hold or payment time ends: the slot is free again and the text is kept for 24 hours.<br>E. Slot taken: three nearest free times. |
| Result | Booking `confirmed`, `cancelled`, `declined` or `expired`, and at most one refund case. |
| Rules | MNT-B05, MNT-B06, MNT-B07, MNT-B08, MNT-B09, MNT-B10, MNT-B11, MNT-B12, MNT-B15 |
| Input | Offering, slot, question, plan sharing, payment through PAY, reason for a change. |
| Output | Booking, order, calendar entry, thread, refund quote. |
| Permissions | Mentee: `mentorship.booking.create`. Mentor: `mentorship.booking.decide`. Both: read, move, cancel. |
| Validation | Question 20 to 1,000 characters. Slot inside notice and horizon. At most 5 open bookings for a mentee (config). |
| Errors | "This time was just taken" with three others. Payment failed: the hold stays until its end. Under 18: 403 `account_restricted`. |
| Edge cases | Clocks change between booking and session: the instant stays; the shown local time follows the zone. Payment and expiry cross: MNT-B08. A quote is read at 24 hours and 30 seconds before the start and used later: the rule at the moment of cancelling applies, and a changed amount needs a new confirmation. One side blocks the other: the booking is offered for cancelling with a full refund. Mentor account restricted: all future bookings are cancelled with full refund. |
| Depends on | MNT-F01, PAY-F02, PLT-F11. |
| Integrations (INT and event IDs) | INT-29, INT-40, INT-50; MNT-V01, MNT-V03; consumes PAY-V01, PAY-V02, SOC-V03, IDN-V02. |
| Screens / Data / API | MNT-S02, MNT-S05, MNT-S06, MNT-S07 / MNT-E03, MNT-E10 / MNT-P12, MNT-P13, MNT-P14, MNT-P15, MNT-P16, MNT-P17, MNT-P18, MNT-P19, MNT-P20, MNT-P21, MNT-P56, MNT-P57, MNT-P58 |

| ID | The system must |
| --- | --- |
| MNT-F03.R1 | Never confirm two bookings of one mentor whose times, with pauses, overlap. |
| MNT-F03.R2 | Free a held slot within 1 minute after the hold ends. |
| MNT-F03.R3 | Show the refund end times as dates in the mentee's zone before payment, and copy the rule to the booking. |
| MNT-F03.R4 | Show the exact refund before a cancellation and apply it only after confirmation. |
| MNT-F03.R5 | Compute each refund case from MNT-B11, MNT-B12 and MNT-B13, and send PAY the percentage once in MNT-V03. |
| MNT-F03.R6 | Confirm a paid booking only from PAY-V01. |
| MNT-F03.R7 | Store the instant and both zones, and show both local times wherever a session time appears. |
| MNT-F03.R8 | Refuse a conflicted booking with the neutral text of MNT-B05, the same text as for other refusals by the mentor. |
| MNT-F03.R9 | Apply the limit of MNT-B15 and tell the mentee the reason and the end date |
| MNT-F03.R10 | Let a mentee share chosen items, such as a résumé or a mock result, with the mentor of one booking, revocable and ending 7 days (config) after the session (GAP-506) |
| MNT-F03.R11 | When a mentor cancels, offer the next free times and up to 3 other mentors with the same topic (GAP-513) |
| MNT-F03.R12 | For R10: only an adult mentee shares, only their own résumé, mock result or project, only the mentor of that booking reads, and no supervisor or other person does. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MNT-F03.A1 | Given a paid instant offering, when the mentee pays within the hold, then the booking is confirmed once and both have a calendar entry. | MNT-F03.T1 | E2E |
| MNT-F03.A2 | Given two mentees and one slot, when both hold it at once, then one succeeds and the other gets 409 with three times. | MNT-F03.T2 | integration |
| MNT-F03.A3 | Given a booking of INR 1,000, when the mentee cancels 25, 23 and 1 hours before (three cases), then the refund is 100%, 50% and 0%. | MNT-F03.T3 | unit |
| MNT-F03.A4 | Given a mentor cancels 1 hour before, then the refund is 100% and the event is counted for MNT-B14. | MNT-F03.T4 | integration |
| MNT-F03.A5 | Given payment arrives after expiry and the slot was taken, then no booking is confirmed and a full refund starts. | MNT-F03.T5 | integration |
| MNT-F03.A6 | Given a mentor on the hiring team for the mentee's open application, when the slot is held, then the neutral refusal appears and nothing names the job. | MNT-F03.T6 | security |
| MNT-F03.A7 | Given a screen reader, when a slot is chosen, then day, time, zone and hold end are announced. | MNT-F03.T7 | accessibility |
| MNT-F03.A8 | Given a mentee under the limit of MNT-B15 who has one open free booking, when they book another free session, then it is refused with the end date and a paid booking still works | MNT-F03.T8 | API |
| MNT-F03.A9 | Given a booking moved twice, or 23 hours before the start, when the mentee moves it, then the answer is 422 MNT-B10 | MNT-F03.T9 | API |
| MNT-F03.A10 | Given a mentee in Delhi and a mentor in Berlin, when either opens the booking, the reminder or the calendar entry, then both local times are shown | MNT-F03.T10 | E2E |
| MNT-F03.A11 | Given a shared résumé, when the mentee revokes it, then the mentor's next read fails | MNT-F03.T11 | security |
| MNT-F03.A12 | Given a mentor cancellation, when the mentee opens the notice, then free times and up to 3 mentors are shown | MNT-F03.T12 | E2E |
| MNT-F03.A13 | Given a share, when another mentor, a supervisor or the same mentor after 7 days or after cancellation reads it, then the answer is 404; a mentee under 18 who tries to share gets 403. | MNT-F03.T13 | security |

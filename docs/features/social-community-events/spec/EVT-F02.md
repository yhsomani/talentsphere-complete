# EVT-F02 Registration and ticketing

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Give out places fairly and correctly, free or paid |
| Users | Attendees, organizers |
| User story | EVT-F02.U1 As a visitor I register or buy a ticket. <br>EVT-F02.U2 As a person on the waiting list I get a fair offer. <br>EVT-F02.U3 As an organizer I manage registrations |
| Preconditions | Event published; registration open |
| Trigger | "Register" or "Get ticket" |
| Main flow | 1. The person picks a ticket type. <br>2. They answer up to 10 questions; each states why it is asked. <br>3. The system takes or holds a seat. <br>4. A paid ticket goes through PAY's checkout. <br>5. The registration is confirmed. <br>6. The person gets a ticket code, a calendar entry and reminders |
| Alternative flows | Full: join the waiting list. Approval by the organizer. Coupon or sponsored place. Cancel by the refund rule. Transfer of a ticket to another person is not offered; cancel and register again |
| Result | A registration with one state and one seat |
| Rules | EVT-B04, EVT-B05, EVT-B06, EVT-B07, EVT-B08, EVT-B09, EVT-B28 |
| Input | Ticket type, answers, coupon |
| Output | Ticket code, order reference, place in the waiting list |
| Permissions | `events.registration.create`; organizer `events.ticket.manage`, `events.registration.read`, `events.registration.manage`, `events.registration.export` |
| Validation | One registration for each person and event; ticket type on sale; questions must not ask for protected characteristics except optional access needs |
| Errors | "Only the waiting list is open. You are number 4." "Your seat was held until 14:20. Choose again" |
| Edge cases | Two people take the last seat at once; payment arrives late; capacity is lowered below the confirmed number (refused); an offer and a cancellation cross; the person is erased (seat freed, order kept by PAY) |
| Depends on | EVT-F01, PAY-F02 |
| Integrations | INT-30, INT-40, INT-50; produces EVT-V02; consumes PAY-V01, PAY-V02, IDN-V04 |
| Screens / Data / API | EVT-S02, EVT-S03, EVT-S04, EVT-S05, EVT-S06 / EVT-E03, EVT-E04, EVT-E12 / EVT-P10, EVT-P11, EVT-P12, EVT-P13, EVT-P14, EVT-P15, EVT-P16, EVT-P54, EVT-P60, EVT-P61, EVT-P63, EVT-P64, EVT-P65 |

| ID | The system must |
| --- | --- |
| EVT-F02.R1 | Take or hold a seat in one atomic step, so that confirmed, held and offered seats never exceed capacity |
| EVT-F02.R2 | Release a held seat after 15 minutes, or 30 when extended, or 24 hours (config) after an organizer's approval, and offer it to the first person on the waiting list |
| EVT-F02.R3 | Confirm a paid registration only from PAY-V01 |
| EVT-F02.R4 | Refund at once and in full a payment for which no seat is left |
| EVT-F02.R5 | Show the full price with tax and the refund rule before payment |
| EVT-F02.R6 | Show the person their waiting-list place and the end of an offer |
| EVT-F02.R7 | Give organizers answers only for the stated purpose and delete them 90 days after the event (config) |
| EVT-F02.R8 | Show an applicant for a ticket that needs approval the date by which the organizer must answer, and decline the request with the reason "no answer" after 7 days or 24 hours before the start, whichever is first (config), telling the person; take no request that needs approval later than that |
| EVT-F02.R9 | When an organizer removes a paid registration, refund it in full, give the reason and offer a way to contest (GAP-494) |
| EVT-F02.R10 | Let organizers send announcements by registration state, at most 3 a day (config), without marketing content and with a report link (GAP-498) |
| EVT-F02.R11 | For R9: take one contest within 14 days (config), have a different person with `events.registration.manage` decide it with a reason within 7 days (config), and offer support (TRS-F05) when nobody else can or the time passes. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F02.A1 | Given one free seat, when 100 people register at the same moment, then one is confirmed or held and 99 are offered the waiting list | EVT-F02.T1 | performance |
| EVT-F02.A2 | Given a held seat, when 15 minutes pass without payment, then the first person on the waiting list has an offer | EVT-F02.T2 | integration |
| EVT-F02.A3 | Given a payment that arrives after the hold ended and no free seat, when PAY-V01 is handled, then a full refund starts and the person is told | EVT-F02.T3 | integration |
| EVT-F02.A4 | Given PAY-V01 arrives twice, when both are handled, then one confirmed registration exists | EVT-F02.T4 | integration |
| EVT-F02.A5 | Given a buyer inside the refund period, when they cancel, then the refund amount is shown before confirming and the seat is freed | EVT-F02.T5 | E2E |
| EVT-F02.A6 | Given a member of another organization, when they read the registrations, then the answer is 404 | EVT-F02.T6 | security |
| EVT-F02.A7 | Given a paid ticket that needs approval, when the organizer approves, then the registration is `held`, not `confirmed`, and becomes `confirmed` only from PAY-V01 and the seat is held for 24 hours (config) | EVT-F02.T7 | integration |
| EVT-F02.A8 | Given 5 people waiting when offers end before the start (EVT-B07), then each registration is `released` and each person is told once | EVT-F02.T8 | integration |
| EVT-F02.A9 | Given a request without an answer for 7 days, when the timer runs, then it is `declined` with the reason "no answer" and the person is told | EVT-F02.T9 | integration |
| EVT-F02.A10 | Given a paid registration, when the organizer removes it, then the person is refunded and can contest | EVT-F02.T10 | integration |
| EVT-F02.A11 | Given a registered and a waiting person, when the organizer announces to registered people, then only registered people get it | EVT-F02.T11 | integration |
| EVT-F02.A12 | Given a contested removal, when the person who removed decides it, then the answer is 403 | EVT-F02.T12 | security |
| EVT-F02.A13 | Given 3 announcements today, when a fourth is sent, then the answer is 429 and nobody receives it | EVT-F02.T13 | API |

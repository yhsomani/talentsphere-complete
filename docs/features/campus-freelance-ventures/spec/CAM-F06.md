# CAM-F06 Student placement workspace

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Show a student in one place what they can join, what is due, what each result means and what the rules are |
| Users | Students of an institution that uses CAM-F05 |
| User story | **CAM-F06.U1** As a student, I want today's deadlines, slots and results first.<br>**CAM-F06.U2** As a student, I want to choose to take part or opt out, and change my mind.<br>**CAM-F06.U3** As a student, I want to correct a wrong record before it costs me a drive |
| Preconditions | The student's account is linked to an active student record |
| Trigger | The student opens "Campus", or a drive notice |
| Main flow | 1. At season start the student reads the policy and chooses "Take part" or "Opt out" with a reason.<br>2. The student checks academic facts and their résumé.<br>3. The home lists what is due, then open drives by deadline with the eligibility result.<br>4. The student registers, confirms slots and sees results.<br>5. For an offer, the page shows pay, answer date and the policy effect, then leads to the offer in REC |
| Alternative flows | **Record wrong:** the student asks for a record check with a file; the institution corrects ORG data or answers with a reason.<br>**Offer from outside:** the student may add it with employer, role, fixed yearly pay and date; it is `student_confirmed`.<br>**Institution recorded an offer:** the student confirms or rejects it.<br>**Opt back in:** possible until the report cut-off date |
| Result | A current choice, registrations, confirmed slots and recorded outcomes |
| Rules | CAM-B15, CAM-B16, CAM-B17, CAM-B18, CAM-B19, CAM-B22, CAM-B30 |
| Input | Fields of CAM-S17; appeal text and files |
| Output | Due list, drives, calendar entries, policy text, history |
| Permissions | `campus.drive.join`, own data only. The officer sees registrations and outcomes, not outside applications |
| Validation | Opt-out reason from a list; outside offer pay above 0; appeal text 30 to 2,000 characters; at most 5 files |
| Errors | Registration after the deadline: "Registration closed on 2026-12-20 at 18:00 IST" with the officer's contact |
| Edge cases | A student in two programmes chooses the record for each season. A student who leaves the institution keeps read access to their history for 12 months (config) and can export it. No connection: the due list and slots of the last visit stay readable |
| Depends on | CAM-F05, PRO-F04, PLT-F11 |
| Integrations | INT-24, INT-25, INT-40; consumes REC-V01, REC-V03, REC-V05 |
| Screens / Data / API | CAM-S15, CAM-S16, CAM-S17, CAM-S18 / CAM-E08, CAM-E10, CAM-E12, CAM-E13 / CAM-P30, CAM-P31, CAM-P32, CAM-P33, CAM-P36, CAM-P44, CAM-P45, CAM-P46, CAM-P47, CAM-P51 |

| ID | The system must |
| --- | --- |
| CAM-F06.R1 | order the due list by time left and show each time in the student's time zone |
| CAM-F06.R2 | record the choice of the student with time and reason, keep its history, and refuse a change made by anyone else |
| CAM-F06.R3 | show for every drive the eligibility result, each rule with the recorded value, and a link to ask for a record check |
| CAM-F06.R4 | show round results within 1 minute of their release, in plain words such as "Not selected after the technical round" |
| CAM-F06.R5 | show the policy effect of accepting an offer before the student accepts it |
| CAM-F06.R6 | never show the institution that a student applied to a job outside a drive, unless the student adds that result |
| CAM-F06.R7 | remind the student 24 hours and 2 hours (config) before a deadline or slot, within their notification settings |
| CAM-F06.R8 | Let a student withdraw from a drive after seeing the consequence and the penalty rule, and register again until the deadline (GAP-496) |
| CAM-F06.R9 | For R8: before the deadline, register again on the same participation only with a new, unticked sharing consent and a chosen résumé; keep the policy version by CAM-B17 and every penalty, and reopen the linked application |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F06.A1 | Given an open season, when the student opts out with "Higher study", then the choice is stored and drive notices stop | CAM-F06.T1 | E2E |
| CAM-F06.A2 | Given an officer's session, when it sends a choice for a student, then it is refused and the choice is unchanged | CAM-F06.T2 | security |
| CAM-F06.A3 | Given an outside application, when the officer views the student, then nothing refers to it | CAM-F06.T3 | security |
| CAM-F06.A4 | Given a missing mark, when the student asks for a record check and the record is corrected before the deadline, then the drive shows eligible without a new request | CAM-F06.T4 | integration |
| CAM-F06.A5 | Given an offer, when the student opens it, then the answer date and the registrations that would end are shown before the accept action | CAM-F06.T5 | UI |
| CAM-F06.A6 | Given an open drive with a registration, when the student withdraws before the deadline, then they can register again | CAM-F06.T6 | E2E |
| CAM-F06.A7 | Given a withdrawn registration, when the student registers again without a new consent, or after the deadline, then it is refused | CAM-F06.T7 | API |

# ORG-F08 Corporate learning

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Employees learn on one account for life. The design question is what the employer may see. The answer is fixed in ORG-B18 and ORG-B19, shown to the person before they start, and cannot be widened by a contract.

| Aspect | Specification |
| --- | --- |
| Objective | An employer trains its people and can show that training was done, without watching them learn |
| Users | `learning_admin`, line managers, employees |
| User story | **ORG-F08.U1** As a learning lead I want to assign a path to a group with a due date. **ORG-F08.U2** As a manager I want to see who has finished. **ORG-F08.U3** As an employee I want to know what my employer sees, and keep what I earned when I leave |
| Preconditions | Learning seats or course licences available (PAY-F05); course allows organization purchase |
| Trigger | "Assign learning"; a person joins a unit with a standing assignment |
| Main flow | 1. Learning lead chooses a course or path<br>2. Chooses people by unit, by position or by name<br>3. Sets due date, purpose, whether it is required, and whether pass or fail is reported<br>4. System shows seats needed and free, and people who cannot be assigned<br>5. Lead confirms; ORG-V04 is published; LRN creates funded enrolments<br>6. Employee sees the assignment, its reason and the "What your employer sees" panel<br>7. Progress returns as the permitted fields only |
| Alternative flows | **Standing assignment:** new unit members are added on joining. **Already completed:** counted if the employee reports it and it is within the validity set by the lead. **Waive:** with a reason. **Not enough seats:** save as draft, buy more, or confirm for as many people as there are seats, chosen by the learning lead; the others are listed as "Waiting for a seat". **Employee leaves:** seat returns; the person keeps completed courses and certificates, and may continue unfinished courses at their own cost |
| Result | Funded enrolments, reports by unit |
| Rules | ORG-B18, ORG-B19, ORG-B23, ORG-B24 |
| Input | Content, people, due date, purpose, reporting options |
| Output | Assignment status, report, export |
| Permissions | `organizations.training.assign`, `organizations.training.read`; line manager for direct reports |
| Validation | Up to 5,000 people per assignment (config); due date at least 1 day ahead; purpose 10 to 300 characters |
| Errors | "You need 14 more seats. Remove people or add seats." |
| Edge cases | Employee already has the course: LRN keeps one enrolment. The assignment is linked to it, and earlier progress is counted, only after the employee agrees. Until then the lead sees "Assigned". Course withdrawn: recipients keep access until the due date and the lead is told. Reporting option changed after start: applies only to people who have not started. Two assignments of the same course: one enrolment, both report |
| Depends on | ORG-F03, LRN-F02, PAY-F05 |
| Integrations | INT-27, INT-39, ORG-V04; consumes LRN-V02, LRN-V03, LRN-V05 (LRN-V05 leads to a private reminder to the employee, not to the employer) |
| Screens / Data / API | ORG-S16, ORG-S17, ORG-S18 / ORG-E11 / ORG-P53, ORG-P54, ORG-P55, ORG-P56, ORG-P57 |

| ID | The system must |
| --- | --- |
| ORG-F08.R1 | Show the seat shortage before confirmation, reserve a seat per recipient without overselling, and list each person without a seat with the cause `no_seat` |
| ORG-F08.R2 | Cause one funded enrolment per person and course, even when the event is delivered twice |
| ORG-F08.R3 | Show the employee, before the first lesson, the list of fields the employer sees, with the reporting option for results |
| ORG-F08.R4 | Return to the employer only the fields listed in ORG-B18; no operation, export or event may hold another field |
| ORG-F08.R5 | Never include personal-context learning in any employer view, and give no hint that it exists |
| ORG-F08.R6 | Send reminders 7 days and 1 day before the due date and 1 day after, to the employee only |
| ORG-F08.R7 | On departure, set unfinished recipients to `ended`, release the seat and leave completed learning with the person |
| ORG-F08.R8 | Suppress unit totals under 10 people for viewers who are not the learning lead or the direct manager of those people |
| ORG-F08.R9 | Define close, cancel and remove recipient for a training assignment: release unused seats, keep the employee's progress, stop reminders and tell the employee (GAP-468) |
| ORG-F08.R10 | Let the lead accept an equivalent activity as completion of mandatory training, with a reason, as the equal alternative to the course (GAP-515) |
| ORG-F08.R11 | Assign single courses without learning paths, and offer a path as a choice only where LRN-F07 is released (GAP-521) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F08.A1 | Given 50 people and 50 free seats, when the lead assigns a path, then 50 funded enrolments exist and 50 seats are used | ORG-F08.T1 | E2E |
| ORG-F08.A2 | Given an employee who also takes a private course, when the lead opens or exports any report, then that course does not appear in any form | ORG-F08.T2 | security |
| ORG-F08.A3 | Given ORG-V04 delivered twice, when LRN handles it, then there is one enrolment per person | ORG-F08.T3 | integration |
| ORG-F08.A4 | Given result reporting off, when an employee fails, then the lead sees "In progress" and no attempt count | ORG-F08.T4 | API |
| ORG-F08.A5 | Given an employee who leaves with one finished and one open course, when removal completes, then the certificate stays, the open course asks the person to pay to go on, and one seat is free | ORG-F08.T5 | E2E |
| ORG-F08.A6 | Given a line manager, when they ask for the training of a person who is not their report, then the answer is 404 | ORG-F08.T6 | security |
| ORG-F08.A7 | Given 100 people and 90 free seats, when the lead confirms, then 90 seats are taken, 10 people are listed with `no_seat` and can be retried | ORG-F08.T7 | integration |
| ORG-F08.A8 | Given an assignment with an unfinished recipient, when the lead removes them, then the seat is free, progress stays and no reminder is sent | ORG-F08.T8 | integration |
| ORG-F08.A9 | Given an employee who did an equivalent activity, when the lead accepts it, then the assignment is complete and records the activity | ORG-F08.T9 | API |
| ORG-F08.A10 | Given a release without LRN-F07, when a lead creates an assignment, then a course can be assigned and no path is offered | ORG-F08.T10 | integration |

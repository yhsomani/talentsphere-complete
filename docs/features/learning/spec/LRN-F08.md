# LRN-F08 Cohort learning

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Use a shared pace and group support for people who do not finish alone |
| Users | Learners; instructors; facilitators; institutions |
| User story | LRN-F08.U1 As a learner, I want dates and a group, so that I keep going.<br>LRN-F08.U2 As an instructor, I want to plan release dates, sessions and facilitators once, so that each run is less work.<br>LRN-F08.U3 As a learner, I want fair choices if the cohort does not start |
| Preconditions | Published course; organizer permission |
| Trigger | Organizer creates a cohort; learner picks a date |
| Main flow | 1. The organizer sets dates, time zone, size, language, facilitators and price product.<br>2. The system makes a schedule from the course outline.<br>3. Learners enrol; a community space opens.<br>4. The cohort starts if the minimum is met.<br>5. Lessons open by date, and deadlines apply.<br>6. The cohort ends; unfinished learners continue at their own pace |
| Alternative flows | Minimum missed: move, start anyway, or cancel with choices. Join late: possible until day 7 (config) with adjusted dates. Change of cohort: once without a fee if a place is free. A facilitator leaves or the course is withdrawn: course staff or platform staff may stop the running cohort |
| Result | A running group with a schedule; results by learner |
| Rules | LRN-B10, LRN-B20, LRN-B21, LRN-B30 |
| Input | Dates, size, release plan, facilitators |
| Output | Schedule, calendar entries, space, reminders |
| Permissions | `learning.cohort.manage`; platform staff with `learning.course.unpublish` may stop a cohort; `learning.enrolment.manage` to move people; facilitators see their group only |
| Validation | Start at least 3 days ahead; size 2 to 500; end after start; at least one facilitator |
| Errors | Full: "This cohort is full" and the next dates. Maximum set below current members: refused |
| Edge cases | Several time zones: deadlines are stored in UTC and shown locally. A holiday shift moves all later dates together. A person aged 13 to 17 can join only a cohort of their own institution |
| Depends on | LRN-F02; COM-F01; PLT-F11 |
| Integrations | COM space through the COM interface; PLT calendar; publishes LRN-V02 and LRN-V06; INT-28, INT-40 |
| Screens / Data / API | LRN-S13, LRN-S14 / LRN-E11, LRN-E05 / LRN-P33, LRN-P34, LRN-P35, LRN-P36, LRN-P37 |

| ID | The system must |
| --- | --- |
| LRN-F08.R1 | Pin every learner of a cohort to the course version named by the cohort |
| LRN-F08.R2 | Check the minimum 3 days (config) before the start and ask the organizer to start anyway, move or cancel; without an answer within 24 hours the cohort is cancelled |
| LRN-F08.R3 | Let course staff or platform staff stop a running cohort at any time with a reason, and cancel its future live sessions. On a move, cancellation or stop let each learner choose the new date, self-paced access or a refund request for 7 days (config), and keep access until they choose. A choice that is no longer possible, such as a withdrawn course, is not offered. A stop caused by the provider or the platform allows a full refund (PAY-B25; pending finance confirmation) |
| LRN-F08.R4 | Never give more places than the maximum, also under simultaneous orders |
| LRN-F08.R5 | Open a private cohort space for members and facilitators, and close it to new posts 90 days (config) after the end |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F08.A1 | Given a minimum of 10 and 6 learners 3 days before the start, when the check runs, then the organizer is asked and learners are told nothing until a decision or 24 hours have passed | LRN-F08.T1 | integration |
| LRN-F08.A2 | Given a cancelled cohort, when a learner chooses a refund, then PAY receives one request with the cohort as reason | LRN-F08.T2 | integration |
| LRN-F08.A3 | Given a facilitator of group A, when they request the list of group B, then they get "not found" | LRN-F08.T3 | security |
| LRN-F08.A4 | Given a running cohort, when a new major version is published, then its members see no change | LRN-F08.T4 | integration |
| LRN-F08.A5 | Given a cohort in its third week, when it is stopped, then its future live sessions are cancelled and each member can choose a new date, self-paced access or a refund for 7 days | LRN-F08.T5 | integration |

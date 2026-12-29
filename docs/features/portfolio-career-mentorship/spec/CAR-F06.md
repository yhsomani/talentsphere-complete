# CAR-F06 Interview preparation

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Prepare for one real interview: know the format, collect examples, practise and plan the day. |
| Users | Job seekers. |
| User story | CAR-F06.U1 As a candidate with an interview on Friday I want a short list for the time I have so that I do the useful things first.<br>CAR-F06.U2 As a past candidate I want to share how the process went without being identified so that others can prepare. |
| Preconditions | 18 or older. An interview, an application or a goal helps but is not needed. |
| Trigger | Interview scheduled, "Prepare", or "Share your experience" after an interview. |
| Main flow | 1. The person picks the interview, job or role and the date.<br>2. The system builds a list for the time left: format as the employer gave it, likely topics from the job's requirements, practice sets, own examples, questions to ask, practical checks.<br>3. The person writes examples (situation, what I did, result) and links them to projects.<br>4. They book a mock interview or practise alone.<br>5. After the date they may note what to do next time. |
| Alternative flows | A. Under 24 hours left: only the four most useful items are shown.<br>B. Share an experience: the person is taken to the interview review of JOB-F08, which publishes it.<br>C. Experiences are shown, withdrawn and reported under JOB-F08. |
| Result | A private preparation record. Experiences appear by CAR-B16. |
| Rules | CAR-B16, CAR-B19 |
| Input | Date, role, examples, checklist state, experience fields. |
| Output | Checklist, examples, experiences with "Interview took place on TalentSphere" where known. |
| Permissions | Preparation: owner. Experiences: signed-in adults read, the author withdraws, moderators review. |
| Validation | Each part of an example up to 1,500 characters. Experience text 50 to 2,000 characters, checked for names, contact details and copied test items. One experience for each application. |
| Errors | Name found: "Please remove the name of a person" with the place marked. |
| Edge cases | The employer has 2 reviewed experiences: they wait, and the author sees "Held until enough people have shared, to protect you". A withdrawal leaves 2: the others go back to waiting. The process is still open: sharing is offered only after the application closes or 90 days after the interview. |
| Depends on | ASM-F11, JOB-F03. |
| Integrations (INT and event IDs) | INT-21, INT-23, INT-35; INT-40 |
| Screens / Data / API | CAR-S08, CAR-S09 / CAR-E08, CAR-E09 / CAR-P19, CAR-P20, CAR-P21, CAR-P22, CAR-P23, CAR-P24, CAR-P25, CAR-P26, CAR-P42 |

| ID | The system must |
| --- | --- |
| CAR-F06.R1 | Build the list from the job's own requirements and the interview details given by the employer, and state the source of each item. |
| CAR-F06.R2 | Fit the list to the hours left before the interview. |
| CAR-F06.R3 | Show the interview reviews of an organization only when 3 are published, with quarter and role family only. |
| CAR-F06.R4 | Refuse texts that contain a person's name, contact details or a protected assessment item, before human review. |
| CAR-F06.R5 | Collect no rating of the employer here; ratings belong to JOB-F08. |
| CAR-F06.R6 | Publish interview experiences only through JOB-F08; show its published interview reviews here and hold no second publishing path. This replaces the publishing parts of this feature and of CAR-B16 (GAP-522) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAR-F06.A1 | Given an interview in 20 hours, when preparation opens, then at most 4 items are shown and practical checks are among them. | CAR-F06.T1 | unit |
| CAR-F06.A2 | Given 2 published interview reviews, when a third is published, then all three appear in preparation at the next request. | CAR-F06.T2 | integration |
| CAR-F06.A3 | Given a published interview review, when preparation is read, then no author, exact date or application reference is present. | CAR-F06.T3 | security |
| CAR-F06.A4 | Given an application still in progress, when the candidate tries to share, then it is refused with the date from which it is possible. | CAR-F06.T4 | API |
| CAR-F06.A5 | Given a review that JOB-F08 removes or its author withdraws, when preparation is read, then it is not shown | CAR-F06.T5 | API |
| CAR-F06.A6 | Given a person who wants to share an experience, when they choose "Share your experience", then the JOB-F08 interview review opens | CAR-F06.T6 | integration |

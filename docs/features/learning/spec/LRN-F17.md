# LRN-F17 Academic programmes and credit

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

An institution remains the only source of academic authority. LRN carries its structure and records and prints its name; it adds none of its own.

| Aspect | Specification |
| --- | --- |
| Objective | Let a verified institution deliver credit-bearing programmes and give students a transcript that can be checked |
| Users | Institution administrators; faculty; students; receiving institutions |
| User story | LRN-F17.U1 As an institution, I want terms, credit values and grading scales of my own, so that the platform fits my regulations.<br>LRN-F17.U2 As a student, I want my credits and transcript, so that I can transfer or apply.<br>LRN-F17.U3 As a faculty member, I want recorded grades to be final and corrections to be visible, so that the record is trusted |
| Preconditions | Verified institution (ORG-F05); administrative programme ORG-E08; students in ORG-E10 |
| Trigger | Institution creates a programme; a term ends; a student requests a transcript |
| Main flow | 1. The administrator links the programme to ORG-E08 and adds terms, courses, credits and scale.<br>2. A second person of the institution approves it.<br>3. Students of the batch get enrolments when the term opens.<br>4. Faculty submit final grades.<br>5. A holder of the approval right confirms them, and credit is recorded.<br>6. The student requests a transcript; CRD issues it in the institution's name |
| Alternative flows | Credit recognized from another institution: entered with source and approver. Repeat of a course: both attempts stay; the institution's rule decides which counts. Student leaves: record frozen |
| Result | Append-only credit records; verifiable transcript |
| Rules | LRN-B06, LRN-B16, LRN-B40, LRN-B41 |
| Input | Programme, terms, courses, credits, scale, final grades |
| Output | Credit record, credit total, transcript |
| Permissions | `learning.programme.manage`; `learning.credit.approve`; `learning.submission.grade` for final grades; the student reads their own |
| Validation | Credits 0.5 to 60 for each course in steps of 0.5; terms do not overlap within a batch; the approver is not the person who submitted |
| Errors | Missing final grades at term end: list by faculty member |
| Edge cases | Institution loses verification: no new records; old ones stay with the date. It leaves the platform: records are returned or kept under RT-EDU. Programme rules change: a batch keeps the rules of its intake |
| Depends on | LRN-F07; ORG-F07; CRD-F02 |
| Integrations | Consumes ORG-V05; INT-04. Transfer to a national credit system only with the institution's own access |
| Screens / Data / API | LRN-S33, LRN-S34 / LRN-E17, LRN-E18, LRN-E27 / LRN-P79, LRN-P80, LRN-P81, LRN-P82, LRN-P83, LRN-P84, LRN-P106, LRN-P107 |

| ID | The system must |
| --- | --- |
| LRN-F17.R1 | Accept a programme only from an institution with current verification, and show that institution as awarding body wherever credit appears |
| LRN-F17.R2 | Need approval by a second person of the institution before a programme becomes active |
| LRN-F17.R3 | Record credit once for each student, course and attempt, and correct it only by a new record that names the old one |
| LRN-F17.R4 | Request a transcript from CRD that lists terms, courses, credits, grades, scale, records in force and awarding body |
| LRN-F17.R5 | Keep each batch on the programme rules of its intake |
| LRN-F17.R6 | Let the student report an error and see its answer within the institution's stated period, 15 working days by default (config) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F17.A1 | Given an unverified organization, when it creates a programme, then it is refused | LRN-F17.T1 | API |
| LRN-F17.A2 | Given a recorded grade, when it is changed, then a second record exists, names the first and holds the reason | LRN-F17.T2 | integration |
| LRN-F17.A3 | Given the person who submitted a programme, when they approve it, then it is refused | LRN-F17.T3 | security |
| LRN-F17.A4 | Given a transcript, when it is verified publicly, then the institution is the awarding body and TalentSphere appears only as the delivery service | LRN-F17.T4 | E2E |
| LRN-F17.A5 | Given an error report, when the institution answers, then the student reads the answer and, where corrected, sees the new record below the replaced one | LRN-F17.T5 | E2E |

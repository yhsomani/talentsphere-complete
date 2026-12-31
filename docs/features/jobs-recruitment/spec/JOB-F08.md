# JOB-F08 Employer reviews

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | People learn what work and interviews are like from those who were there |
| Users | Eligible reviewers, readers, employers, moderators |
| User story | JOB-F08.U1 As a former employee I describe my work without being exposed.<br>JOB-F08.U2 As a job seeker I read fair, recent reviews.<br>JOB-F08.U3 As an employer I answer a review and report one that breaks a rule |
| Preconditions | Eligibility under JOB-B23 |
| Trigger | "Write a review" on an organization page, or a prompt 30 days after an interview process ends |
| Main flow | 1. The person picks work or interview review.<br>2. The system checks eligibility without telling the employer.<br>3. They rate fixed topics and write what was good and what should improve.<br>4. The system points out text that may identify them or others.<br>5. A moderator decides, with a target of 3 working days (config).<br>6. The review is published in the next weekly batch with role family, city group and year only |
| Alternative flows | Not eligible: the reason and how to verify employment.<br>Changes asked: the text returns with the quoted passage.<br>Employer reply: one reply, moderated, shown below the review.<br>Report by the employer: the review stays online during the check, unless it exposes a person |
| Result | Published review marked "Confirmed employee" or "Confirmed candidate" |
| Rules | JOB-B23, JOB-B24, JOB-B25 |
| Input | Form JOB-S09 |
| Output | Reviews, topic averages from 10 reviews upwards, employer replies |
| Permissions | `jobs.employer_review.create` for the author; `jobs.employer_review.respond` for the reply; staff moderate through TRS-F02 |
| Validation | Each text 50 to 3,000 characters; no names of private persons, contact details or confidential figures |
| Errors | Second review inside 12 months: link to edit the existing one |
| Edge cases | Small employer: with fewer than 10 confirmed members the author is warned that they may be recognized, and can delay publication by up to 90 days.<br>Employment later disputed: the review is suspended until CRD decides.<br>Author deletes the account: the review stays as "Former member" unless they withdraw it first |
| Depends on | CRD-F04, TRS-F02, TRS-F03 |
| Integrations | INT-35; consumes CRD-V03, REC-V02, TRS-V01, TRS-V02 |
| Screens / Data / API | JOB-S08, JOB-S09 / JOB-E07 / JOB-P32, JOB-P33, JOB-P34, JOB-P35, JOB-P36, JOB-P56 |

| ID | The system must |
| --- | --- |
| JOB-F08.R1 | verify eligibility from CRD or REC records and store only the result, the type and the year |
| JOB-F08.R2 | keep the author's identity out of every response, export and notification that the employer can receive |
| JOB-F08.R3 | publish averages only from at least 10 published reviews, and show the count and period |
| JOB-F08.R4 | show reviews newest first and state the order; no paid option may change it |
| JOB-F08.R5 | inform author and employer of a removal decision with the rule, and offer an appeal to both |
| JOB-F08.R6 | Keep the published version of an employer review visible while an edit is reviewed, and let an employer edit and resubmit a refused reply (GAP-475) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F08.A1 | Given a person without a confirmed link to the employer / When they submit / Then the answer is 422 with JOB-B23 | JOB-F08.T1 | API |
| JOB-F08.A2 | Given a published review / When an organization owner reads it through any interface / Then no field identifies the author | JOB-F08.T2 | security |
| JOB-F08.A3 | Given 9 published reviews / When a visitor opens the page / Then reviews are readable and no average is shown | JOB-F08.T3 | unit |
| JOB-F08.A4 | Given a removed review and a successful appeal / When the action is reversed / Then the review is visible again with its original date | JOB-F08.T4 | integration |
| JOB-F08.A5 | Given a published review with a pending edit, when a visitor opens it, then the published version is shown | JOB-F08.T5 | integration |
| JOB-F08.A6 | Given a refused reply, when the employer edits and sends it again, then it is moderated again and the review stays unchanged | JOB-F08.T6 | API |

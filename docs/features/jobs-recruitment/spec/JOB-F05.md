# JOB-F05 Application

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | A person applies once, with proof they chose, and knows exactly what was sent |
| Users | Signed-in people aged 18 or over |
| User story | JOB-F05.U1 As a job seeker I apply with a résumé, selected evidence and answers in a few minutes.<br>JOB-F05.U2 As a job seeker I stop and continue later on another device.<br>JOB-F05.U3 As a job seeker I apply again when something has changed |
| Preconditions | Post is open; no active application for it; no waiting period running |
| Trigger | "Apply" on a job, a referral, an accepted outreach or a confirmed agency submission |
| Main flow | 1. The form opens with contact details, preferred résumé version and the post's questions.<br>2. The person picks the résumé and profile sections.<br>3. Evidence that relates to the required skills is suggested, not selected. The person chooses up to 10 items.<br>4. They answer the questions. Knock-out questions say that a person will check the answer.<br>5. The preview shows exactly what the employer receives.<br>6. They confirm the sharing notice and submit.<br>7. The page shows what happens next and by when, and how to ask for adjustments |
| Alternative flows | Leaving early: the draft stays for 30 days.<br>Post closes while drafting: submission is refused with the reason, and the draft can be used for a similar job.<br>Post changed since the draft began: the changes are shown before the preview.<br>Applying again: earlier answers are offered as a start, and the employer sees that there was an earlier application, with its date |
| Result | One submitted application, one snapshot, one consent record; the pipeline receives it once |
| Rules | JOB-B08, JOB-B13, JOB-B14, JOB-B15, JOB-B16, JOB-B17, JOB-B18, JOB-B27 |
| Input | Fields of form JOB-S04 |
| Output | Confirmation with time and reference; notification; copy of the sent content |
| Permissions | `jobs.application.submit` on own records. The hiring team gets the snapshot (`jobs.application.read`), never access to the live profile through the application |
| Validation | Required answers present; files scanned clean; at least one contact channel; confirmed sharing notice |
| Errors | Duplicate: "You already applied on 12 January. Open your application."<br>Waiting period: the first date on which a new application is possible.<br>File not safe: the file is refused, other content is kept |
| Edge cases | Double click or lost connection: the idempotency key returns the first result.<br>Evidence revoked between preview and submit: the person confirms again without it.<br>Account restricted: drafts stay, submission is blocked with the appeal link.<br>Employer blocked by the person: a warning that applying shares their data with that employer |
| Depends on | JOB-F01, PRO-F04, SKL-F03, PLT-F06 |
| Integrations | INT-19, INT-37; publishes JOB-V03; consumes SKL-V02, PLT-V01 |
| Screens / Data / API | JOB-S04, JOB-S06 / JOB-E05, JOB-E06 / JOB-P22, JOB-P25, JOB-P26, JOB-P27, JOB-P29, JOB-P55 |

The snapshot contains: name and chosen contact channels, chosen profile sections as text, the résumé version and its file hash, chosen evidence with level, status and date, answers with the question text, the post version, the accepted notice version, and the time. The form never asks for, and the snapshot never adds, sex, date of birth, photo, religion, caste, marital status, pay expectation, private notes, fit results or activity on the platform. If a person puts such details in a résumé file, the file is sent unchanged and the preview says that they are not needed.

| ID | The system must |
| --- | --- |
| JOB-F05.R1 | keep one draft per person and post, save it 2 seconds after typing stops, and delete it 30 days after the last change |
| JOB-F05.R2 | show a preview equal to the content the employer will receive, and refuse to submit without the confirmed notice |
| JOB-F05.R3 | select no evidence and no optional profile section in advance |
| JOB-F05.R4 | write application, snapshot, consent reference and event in one transaction |
| JOB-F05.R5 | refuse a second active application for the same post under concurrent requests, and return the existing one |
| JOB-F05.R6 | allow a new application after a withdrawal or conclusion unless a waiting period stated on the post at the time of the earlier application is still running |
| JOB-F05.R7 | let a person without a résumé file apply with profile sections only, unless the post says that a file is needed |
| JOB-F05.R8 | mark evidence in the snapshot as revoked within 5 minutes of SKL-V02, and keep the original entry visible with that mark |
| JOB-F05.R9 | ask no question about protected characteristics or current pay in the application form |
| JOB-F05.R10 | say in the submission preview, before "Submit", that a later withdrawal stops the employer's access but cannot undo what was already read, and which parts stay in the employer's record after withdrawal: that the person applied, the dates, and the team's notes, scorecards and decisions until REC-B27 ends them (wording pending counsel confirmation) |
| JOB-F05.R11 | remind the person, where a file is added as proof, to remove personal data of other people before sending it |
| JOB-F05.R12 | Let the applicant replace one attached file once, only before anyone in the employer organization has opened the application, keeping the first version in the record (GAP-466). The file is the résumé file of the snapshot; after any team member opened or exported the application the answer is a refusal. The first version is not shown to the employer |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F05.A1 | Given an open post / When a person selects two evidence items, answers and submits / Then the employer sees exactly those items and the preview content | JOB-F05.T1 | E2E |
| JOB-F05.A2 | Given two submissions of one draft at the same moment / When both arrive / Then one application exists and both callers receive it | JOB-F05.T2 | integration |
| JOB-F05.A3 | Given a submitted application / When the person edits the profile / Then the snapshot is unchanged | JOB-F05.T3 | integration |
| JOB-F05.A4 | Given a waiting period of 90 days on the post / When the person applies again after 30 days / Then the answer is 422 with JOB-B14 and the first possible date | JOB-F05.T4 | API |
| JOB-F05.A5 | Given an account aged 17 / When it calls submit / Then the answer is 403 and nothing is stored | JOB-F05.T5 | security |
| JOB-F05.A6 | Given a recruiter of another organization / When they request the snapshot / Then the answer is 404 | JOB-F05.T6 | security |
| JOB-F05.A7 | Given 400% zoom and keyboard only / When a person completes the form / Then every step, error and preview can be used | JOB-F05.T7 | accessibility |
| JOB-F05.A8 | Given the submission preview / When it opens / Then both sentences of JOB-F05.R10 are shown before "Submit" | JOB-F05.T8 | UI |
| JOB-F05.A9 | Given an application form / When the person adds a file as proof / Then the reminder about other people's data is shown before it is sent | JOB-F05.T9 | UI |
| JOB-F05.A10 | Given a submitted application nobody has opened, when the person replaces the file, then the employer sees the new file only | JOB-F05.T10 | security |
| JOB-F05.A11 | Given an application a team member has opened, or one already replaced, when the person replaces the file, then the answer is 409 and the snapshot is unchanged | JOB-F05.T11 | integration |

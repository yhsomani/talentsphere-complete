# REC-F06 Scorecards and hiring decision

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Decide on job-related evidence that was written down independently |
| Users | `interviewer`, `hiring_manager`, `recruiter` |
| User story | REC-F06.U1 As an interviewer I record what I observed before I hear others.<br>REC-F06.U2 As a hiring manager I compare candidates by topic and record my decision with a reason.<br>REC-F06.U3 As a rejected candidate I learn the reason in plain words |
| Preconditions | Interview held, or a decision without one is explained |
| Trigger | End of an interview; "Decide" |
| Main flow | 1. The interviewer rates each topic on a 4-step scale with described steps, or "Not assessed", and writes what they observed.<br>2. They submit; others' cards open.<br>3. The hiring manager sees topics side by side, with gaps and disagreement.<br>4. They choose "Prepare offer" or "Reject", with reason and the topics that support it.<br>5. For a rejection they choose the message and whether to share feedback.<br>6. After the undo period the decision is sent |
| Alternative flows | Missing card: reminder after 1 and 2 working days (config), or waived with a reason.<br>Correction: an amendment; the first text stays visible.<br>Later correction of a decision: a new decision replaces it, and the candidate sees "Corrected".<br>Candidate contests: the request goes to a different person in the organization within 5 working days (config), or to platform staff as in REC-F06.R8 when there is only one active member |
| Result | A decision with name, reason, time and supporting topics |
| Rules | REC-B03, REC-B04, REC-B05, REC-B14, REC-B15, REC-B16 |
| Input | Forms REC-S09 and REC-S10 |
| Output | Comparison, decision, optional feedback by requirement (INT-23) |
| Permissions | `recruitment.scorecard.submit`, `recruitment.scorecard.read`, `recruitment.decision.record`, `recruitment.candidate.reject` |
| Validation | Observation at least 20 characters for each rated topic; reason code; note at least 20 characters for `other` |
| Errors | Opening others' cards too early: "Submit your own scorecard first. This keeps feedback independent." |
| Edge cases | Interviewer who only observed: marked as observer, no card.<br>Last interviewer decides alone in a small company: allowed, recorded as "One assessor".<br>Interviewer with a declared tie: the card is marked and they cannot decide |
| Depends on | REC-F05 |
| Integrations | INT-20, INT-23; publishes REC-V01, REC-V05 |
| Screens / Data / API | REC-S09, REC-S10, JOB-S06 / REC-E07, REC-E08 / REC-P26, REC-P27, REC-P28, REC-P29, REC-P30, REC-P73 |

| ID | The system must |
| --- | --- |
| REC-F06.R1 | return other people's scorecards only to those who submitted or were not asked for one |
| REC-F06.R2 | calculate no average, total or ranking from scorecards |
| REC-F06.R3 | require a reason code and at least one supporting topic or requirement for each rejection after an interview |
| REC-F06.R4 | store the decider as a person and refuse a decision from a service account, an AI feature or a person with a declared tie |
| REC-F06.R5 | wait for the undo period before REC-V05 and any candidate message |
| REC-F06.R6 | warn about protected topics in notes and store that the warning was shown |
| REC-F06.R7 | send the candidate the reason text, shared feedback if chosen, and how to ask for a review, and let the candidate send one request for each sent rejection from the application (REC-P73) |
| REC-F06.R8 | send a contest to platform staff when the organization has only one active member: a staff task with the normal due date, holding the decision, reasons, supporting topics and history; staff check process and reasons, never the choice of candidate, and cannot change the decision |
| REC-F06.R9 | Cancel open interviews and test invitations when a rejection is sent or the job is filled, free the slots and tell the interviewers (GAP-462) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F06.A1 | Given two interviewers and one submitted card / When the other asks for all cards / Then only their own is returned and the count "1 submitted" | REC-F06.T1 | security |
| REC-F06.A2 | Given a missing card / When a rejection is recorded without explanation / Then the answer is 422 with REC-B15 | REC-F06.T2 | API |
| REC-F06.A3 | Given a rejection undone after 5 minutes / When the period ends / Then no message and no REC-V05 exist | REC-F06.T3 | integration |
| REC-F06.A4 | Given an API client credential / When it records a decision / Then the answer is 403 | REC-F06.T4 | security |
| REC-F06.A5 | Given a sent rejection with feedback / When the candidate opens the application / Then they see reason, feedback and the way to contest it | REC-F06.T5 | E2E |
| REC-F06.A6 | Given an organization with one member / When a candidate contests a rejection / Then a staff task exists with the normal due date and the first decider cannot answer it | REC-F06.T6 | integration |
| REC-F06.A7 | Given a candidate with an open interview, when the rejection is sent, then the interview is cancelled and the interviewers are told | REC-F06.T7 | integration |
| REC-F06.A8 | Given a sent rejection, when the candidate asks for a review on the application, then another person than the decider receives it and a second request is refused | REC-F06.T8 | E2E |

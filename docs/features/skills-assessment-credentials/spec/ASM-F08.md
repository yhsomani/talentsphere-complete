# ASM-F08 Skill validation exams

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Offer platform exams whose result an employer can rely on, at two strengths |
| Users | All individuals; employers as readers |
| User story | ASM-F08.U1 As a self-taught developer, I want one exam that many employers accept, so that I do not repeat the same test for each application.<br>ASM-F08.U2 As a recruiter, I want to know what the exam covered and under which conditions, so that I can judge its value |
| Preconditions | An active exam for the skill. For the controlled form: identity check passed (CRD-F05) and consent to recording |
| Trigger | "Prove this skill" on a skill, plan or exam page |
| Main flow | 1. The person reads outline, length, conditions, price, retake rule and what the badge will say.<br>2. They choose the standard or the controlled form.<br>3. They pay if there is a price, or use an entitlement.<br>4. They take the exam.<br>5. A pass issues a badge and evidence: E3 for standard, E4 for controlled.<br>6. The result page suggests next steps |
| Alternative flows | Fail: section results and the date of the next possible attempt; nothing is published. Reuse: the person attaches the badge to applications without a new test |
| Result | A badge with level, date, expiry, conditions and outline, or a private result |
| Rules | ASM-B03, ASM-B15, ASM-B17, ASM-B18, ASM-B19, SKL-B08, SKL-B10 |
| Input | Form choice, payment, consent, answers |
| Output | Result, badge, evidence |
| Permissions | `assessment.attempt.take`, adults only. Publishing an exam needs `assessment.definition.publish` and a second person |
| Validation | Retake wait and yearly limit. One open booking per exam |
| Errors | "You can take this exam again from 12 March". "The identity check did not finish, so only the standard form is open to you" |
| Edge cases | Paid but unable to sit because of a platform incident: free new booking or full refund by choice. The verified name differs from the profile name: the badge uses the verified name with the person's consent. An exam is retired: valid badges stay valid until expiry |
| Depends on | ASM-F06, ASM-F07, CRD-F02; the controlled form also CRD-F05 |
| Integrations | INT-07, INT-08; ASM-V02, CRD-V01, PAY-V01 |
| Screens / Data / API | ASM-S08, ASM-S10, ASM-S13 / ASM-E03, ASM-E05, ASM-E06 / ASM-P29, ASM-P34, ASM-P41, ASM-P42, ASM-P73 |

| ID | The system must |
| --- | --- |
| ASM-F08.R1 | Publish for each exam an outline with weights, length, form, pass mark, conditions, price, validity and, once at least 30 people took it, their number |
| ASM-F08.R2 | Require a passed identity check for the controlled form before the clock starts |
| ASM-F08.R3 | Issue one badge on a pass with the evidence level that the conditions justify, within 10 minutes after the result is final |
| ASM-F08.R4 | Enforce the 14-day wait and 4 attempts in 12 months (config), counting from each start, late cancellation and no show (R9), and leaving out technical voids |
| ASM-F08.R5 | Show failed attempts to nobody but the person |
| ASM-F08.R6 | Set the pass mark by a documented method with at least three subject experts and review it yearly or after 200 attempts (config) |
| ASM-F08.R7 | Give a new booking or a refund, by the person's choice, when the platform prevented the attempt |
| ASM-F08.R8 | Offer the controlled form with online supervision only (recorded screen and camera reviewed by a person). In-person supervised places are not specified and are not offered in any current release (GAP-479) |
| ASM-F08.R9 | Let a booked exam be cancelled or moved once, up to 48 hours (config) before its start, with a full refund on cancellation and no attempt used. Later than that, or on a no show, the attempt is used and nothing is refunded, except after a platform fault or under an approved accommodation |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F08.A1 | Given a pass in the standard form, when the result is final, then one badge exists and the skill has E3, not E4 | ASM-F08.T1 | integration |
| ASM-F08.A2 | Given no passed identity check, when the person starts the controlled form, then the start is refused before the clock runs | ASM-F08.T2 | API |
| ASM-F08.A3 | Given a failed attempt 5 days ago, when a new booking is made, then it is refused with the next date | ASM-F08.T3 | API |
| ASM-F08.A4 | Given a failed attempt, when a recruiter, a connection or a visitor looks at the person, then nothing shows it | ASM-F08.T4 | security |
| ASM-F08.A5 | Given the badge job runs twice for one pass, when it ends, then one badge exists | ASM-F08.T5 | integration |
| ASM-F08.A6 | Retired by OD-A23: in-person supervised places are not specified for current releases. The ID is not reused | ASM-F08.T6 (retired) | — |
| ASM-F08.A7 | Given a booking 72 hours ahead, when it is cancelled, then the order is refunded in full and no attempt is counted | ASM-F08.T7 | integration |
| ASM-F08.A8 | Given a person who does not start a booked exam, when the window closes, then one attempt is counted and nothing is refunded, unless a platform fault or an approved accommodation applies | ASM-F08.T8 | integration |
| ASM-F08.A9 | Given a person who refuses recording, when they book, then only the standard form is offered and no in-person place | ASM-F08.T9 | E2E |

# JOB-F10 Job promotion

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | An employer can buy visibility without harming the quality of search |
| Users | `recruiter`, `billing_manager` |
| User story | JOB-F10.U1 As a recruiter I promote an urgent job for a fixed price and see the result.<br>JOB-F10.U2 As a job seeker I can tell which results are paid |
| Preconditions | Post is open |
| Trigger | "Promote" on a post |
| Main flow | 1. The recruiter picks a package: number of days and audience by role and place.<br>2. The page shows price, tax, what the label looks like and what promotion does not change.<br>3. They pay through PAY.<br>4. The campaign starts when payment is confirmed; with a later start date it is `scheduled` and a daily job starts it on that date.<br>5. The report shows impressions, opens and applications |
| Alternative flows | Post pauses: the campaign pauses and unused days are kept.<br>Post closes early or is removed: unused days are refunded for the part not delivered (GEN-B47) |
| Result | Labelled placement for the bought days |
| Rules | JOB-B22 |
| Input | Package, start date |
| Output | Campaign, order, report |
| Permissions | `jobs.promotion.manage` |
| Validation | One active campaign per post; end date not after the closing date |
| Errors | Payment failed: the campaign waits 24 hours and is then cancelled |
| Edge cases | More campaigns than places: places rotate evenly by the hour, and price never decides order.<br>A person who hid the employer never sees its promotion |
| Depends on | JOB-F01, PAY-F02 |
| Integrations | INT-39; consumes PAY-V01, PAY-V02, JOB-V02; INT-56 |
| Screens / Data / API | JOB-S01, JOB-S15 / JOB-E10 / JOB-P40, JOB-P41, JOB-P42 |

| ID | The system must |
| --- | --- |
| JOB-F10.R1 | show the text "Promoted" on every paid placement, before the title in reading order for screen readers |
| JOB-F10.R2 | apply JOB-B22 to every result page, including after filtering and paging |
| JOB-F10.R3 | start a campaign only after PAY-V01 and start it once when the event repeats |
| JOB-F10.R4 | target only by role, skill and place, never by age, sex or other protected facts |
| JOB-F10.R5 | report results as counts, with person groups under 10 hidden |
| JOB-F10.R6 | Give a paid promotion with a future date the state scheduled, start it on the date, and refund it in full when cancelled before the start (GAP-477). A scheduled campaign also ends with a full refund when the post closes or is removed before the start; on the start date a post that is not open makes the campaign `paused` |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F10.A1 | Given 25 results and 8 matching campaigns / When the page loads / Then at most 5 are promoted, never two within 5 consecutive places | JOB-F10.T1 | unit |
| JOB-F10.A2 | Given a promoted post / When a person views its fit / Then the fit equals that of the same post without promotion | JOB-F10.T2 | integration |
| JOB-F10.A3 | Given PAY-V01 is delivered twice / When both are processed / Then one campaign period is used | JOB-F10.T3 | integration |
| JOB-F10.A4 | Given a campaign for a post that closes / When it closes / Then the promotion ends within 5 minutes and one refund for unused days is requested | JOB-F10.T4 | integration |
| JOB-F10.A5 | Given a scheduled promotion, when the recruiter cancels it before the start, then the full amount is refunded | JOB-F10.T5 | integration |

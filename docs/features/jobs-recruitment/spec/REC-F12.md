# REC-F12 Recruitment analytics

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Show where hiring is slow, leaky or unequal |
| Users | `recruiter`, `hiring_manager`, `analyst`, `org_admin` |
| User story | REC-F12.U1 As a recruiting lead I see time in stage, conversion and source.<br>REC-F12.U2 As a recruiting lead I see differences between groups so that I can check my process.<br>REC-F12.U3 As a candidate I choose whether to give equality data |
| Preconditions | Finished stages; group figures need consent-based answers |
| Trigger | "Reports" |
| Main flow | 1. The user picks period, job family and unit.<br>2. They see applications, conversion by stage, median time in stage, reply record, source and offer results.<br>3. Each figure shows its definition and count.<br>4. The fairness page shows selection rates by group at each stage, with counts and unknowns |
| Alternative flows | Too few people: "Not shown, fewer than 10 people".<br>Export: a file under the same rules |
| Result | Figures for groups, never a rating of a named recruiter or candidate |
| Rules | REC-B06, REC-B26 |
| Input | Period, filters; candidate's voluntary answers after applying |
| Output | Tables, charts with table view, export |
| Permissions | `recruitment.analytics.read` |
| Validation | Period at most 36 months; at most 3 filters together |
| Errors | Data late: the time of the last update |
| Edge cases | Two overlapping filters could reveal a person: the second is suppressed.<br>One group is 10 or more and the rest fewer: the remainder is hidden too.<br>Erased people stay only in counts |
| Depends on | REC-F02, PLT-F09 |
| Integrations | INT-37; PLT-F09 metric definitions |
| Screens / Data / API | REC-S18, JOB-S06 / REC-E05, REC-E16, PLT-E12 / REC-P55, REC-P56, REC-P57 |

A selection rate of a group below 80% of the highest group's rate (config) is marked "Look closer" with questions to check: wording, sources, knock-out questions, test, panel. The mark is a prompt for people. It is not a finding of discrimination, and the 80% figure is a starting assumption for counsel.

| ID | The system must |
| --- | --- |
| REC-F12.R1 | hide every figure with fewer than 10 people in the numerator's base or in the difference between shown figures |
| REC-F12.R2 | keep equality answers apart, readable by no organization member, and out of all other features |
| REC-F12.R3 | show the share of people without an equality answer beside each fairness figure |
| REC-F12.R4 | show the definition, period, count and update time of each figure |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F12.A1 | Given a group of 9 / When the report loads / Then the figure and the remainder that would reveal it are hidden | REC-F12.T1 | unit |
| REC-F12.A2 | Given a candidate gave equality data / When any candidate operation is called / Then no field shows it | REC-F12.T2 | security |
| REC-F12.A3 | Given rates of 30% and 20% with 50 people each / When the page loads / Then "Look closer" is shown with counts and questions | REC-F12.T3 | unit |
| REC-F12.A4 | Given an export / When it is compared with the page / Then the same figures are hidden | REC-F12.T4 | integration |

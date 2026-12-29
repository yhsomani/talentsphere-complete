# TRS-F09 Platform health and business dashboard

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let staff run the platform from the same defined figures |
| Users | All staff, with the sections of their role |
| User story | TRS-F09.U1 As an operator, I see in one minute whether anything needs me.<br>TRS-F09.U2 As a product lead, I read the main loop from sign-up to hire with definitions beside each figure. |
| Preconditions | Metrics approved in PLT-F09 |
| Trigger | Staff open the dashboard, or an alert links to it |
| Main flow | 1. The page starts with missed or endangered targets.<br>2. It then shows service state, queues and business measures by section.<br>3. Each figure shows its definition, time of last update and comparison period.<br>4. A figure opens the list behind it if the role allows. |
| Alternative flows | A figure older than its freshness limit is greyed and marked. A section without permission is not shown. |
| Result (postconditions) | Nothing changes; views of personal lists are logged |
| Rules (IDs) | TRS-B18, PLT-B34, PLT-B35 |
| Input | Period, country, organization type |
| Output | Figures, trends, links |
| Permissions | `trust.dashboard.read`, then the permission of each section |
| Validation | Period at most 24 months |
| Errors (user-visible outcome) | Source down: the last value with its time, never zero |
| Edge cases | Small countries (the privacy floor applies to staff views of groups too); restated figures (marked with the date of the restatement) |
| Depends on | PLT-F09 |
| Integrations (INT and event IDs) | None of its own; reads approved metrics from PLT-F09 |
| Screens / Data / API (IDs) | PLT-S29, TRS-S21 / PLT-E12 / TRS-P55 |

| ID | The system must |
| --- | --- |
| TRS-F09.R1 | Show the sections Operations (availability, errors, event lag, provider state), Trust (queue age, targets met, reversal rate), Support (open, overdue, satisfaction), Career loop (verified evidence, qualified applications, response within 7 days, accepted offers), Learning (starts, completions, evidence issued) and Money (sales, refunds, payouts, unreconciled items) |
| TRS-F09.R2 | Take every figure from an approved metric definition with an owner |
| TRS-F09.R3 | Show the time of last update and mark a figure as stale when it passes the metric's limit |
| TRS-F09.R4 | Load within 3 seconds (95th percentile target) for a 90-day period |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| TRS-F09.A1 | Given an S0 case past 50% of its clock, when a trust lead opens the dashboard, then it is the first item | TRS-F09.T1 | UI |
| TRS-F09.A2 | Given a support agent, when they open the dashboard, then the Money section is absent and its API answers 403 | TRS-F09.T2 | security |
| TRS-F09.A3 | Given a data pipeline that stopped, when the limit passes, then figures show their age and are not replaced by zero | TRS-F09.T3 | integration |

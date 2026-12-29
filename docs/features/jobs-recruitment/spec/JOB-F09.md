# JOB-F09 Pay insight

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Show what a role pays, how sure the figure is, and where it comes from |
| Users | Job seekers, employers |
| User story | JOB-F09.U1 As a job seeker I compare an offer with the market.<br>JOB-F09.U2 As an employer I set a fair range before posting |
| Preconditions | Enough data under JOB-B25 |
| Trigger | Opening "Pay", a link from a job, the post editor or an offer comparison |
| Main flow | 1. The person chooses role, place and experience band.<br>2. The system shows lower quartile, median and upper quartile, per source.<br>3. It shows sample size, date range and method.<br>4. The person may add their own pay in private |
| Alternative flows | Too little data: the next wider group (state, then country; then role family) is offered and named.<br>Contributor withdraws: the report leaves the next calculation |
| Result | Figures change once a week, so that single additions cannot be traced |
| Rules | JOB-B20, JOB-B25 |
| Input | Role, place, experience; own report: pay, period, role, city, employer, year |
| Output | Figures for "Ranges in job posts" and "Reported by people", never mixed into one |
| Permissions | `jobs.pay_insight.read`; `jobs.pay_report.create` for own reports |
| Validation | Amount between limits per country (config); one report per job and year |
| Errors | "We cannot show a figure for this group because too few people contributed" |
| Edge cases | Outliers are excluded by a published method and stay visible to their author.<br>One employer supplies more than half of a group: the group is widened.<br>Groups are never mixed across currencies |
| Depends on | JOB-F01, PLT-F09, IDN-F07 |
| Integrations | INT-37, INT-43; consumes JOB-V01 |
| Screens / Data / API | JOB-S10 / JOB-E08, JOB-E02 / JOB-P37, JOB-P38, JOB-P39 |

For "Ranges in job posts" the floor counts posts instead of people: at least 10 posts from at least 3 employers.

| ID | The system must |
| --- | --- |
| JOB-F09.R1 | apply the floor of JOB-B25 to every figure, every combination of filters and every download |
| JOB-F09.R2 | show source, count rounded down to the nearest 5, period and method beside each figure |
| JOB-F09.R3 | use an accepted offer's pay only with the candidate's separate consent |
| JOB-F09.R4 | recalculate weekly and leave out withdrawn reports in the next run |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F09.A1 | Given 9 reports for a role in a city / When it is requested / Then no figure is returned and the wider group is offered | JOB-F09.T1 | unit |
| JOB-F09.A2 | Given 12 reports from 2 employers / When it is requested / Then no figure is returned | JOB-F09.T2 | unit |
| JOB-F09.A3 | Given two groups that differ by one person / When both are requested / Then one is suppressed, so the difference reveals nobody | JOB-F09.T3 | security |
| JOB-F09.A4 | Given a withdrawn report / When the weekly run ends / Then the figure no longer includes it | JOB-F09.T4 | integration |

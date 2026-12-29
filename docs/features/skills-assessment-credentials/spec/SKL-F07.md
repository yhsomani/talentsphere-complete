# SKL-F07 Skill demand insight

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Show which skills are asked for, where, and how sure the figure is |
| Users | Learners, institutions, employers |
| User story | SKL-F07.U1 As a placement officer, I want to see demand by region with its uncertainty, so that I can advise on curricula without overreacting |
| Preconditions | At least three monthly snapshots exist |
| Trigger | Opening the insight page; a monthly job |
| Main flow | 1. The job counts distinct open posts and employers per skill, role, region and month, after removing duplicates and promoted copies.<br>2. It stores a snapshot with sample size and a confidence label.<br>3. The person filters by role, region and period and sees a trend, a table and the method |
| Alternative flows | Below the floor the cell shows "Not enough data". A taxonomy release changes a skill: past figures are recalculated with a note |
| Result | A figure with a period, sample and method |
| Rules | SKL-B18 |
| Input | Filters |
| Output | Trend, table, CSV download, method text |
| Permissions | Public summary; filters for signed-in people; the CSV file needs `skills.demand.read` (organization or staff) and, for an organization, an entitlement (PAY-F04) |
| Validation | Period of 1 to 36 months; one country at a time |
| Errors | "Not enough data for this place. Try a wider area" |
| Edge cases | One employer posts most of the roles: the label drops to "Low confidence" when one employer holds more than 40% (config). Figures cover posts on TalentSphere only, and the page says so |
| Depends on | SKL-F06, PLT-F09 |
| Integrations | INT-43; JOB-V01 |
| Screens / Data / API | SKL-S07 / SKL-E08 / SKL-P24 |

| ID | The system must |
| --- | --- |
| SKL-F07.R1 | Show each figure with period, region, number of posts, number of employers and a confidence label of high, medium or low |
| SKL-F07.R2 | Suppress every cell below the floor in SKL-B18, including in downloads and in totals that would reveal it |
| SKL-F07.R3 | Count a post once per month even if it is reposted, distributed or promoted |
| SKL-F07.R4 | State on the page that figures describe posts on the platform, not the whole labour market |
| SKL-F07.R5 | Give the figures file only to a holder of `skills.demand.read` in an organization or staff context, with the plan entitlement for an organization |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F07.A1 | Given a skill with 29 posts, when the page or CSV is opened, then the figure is suppressed in both | SKL-F07.T1 | API |
| SKL-F07.A2 | Given one job distributed to three channels, when the snapshot runs, then it counts once | SKL-F07.T2 | integration |
| SKL-F07.A3 | Given one employer holds 60% of the posts, when the figure is shown, then confidence is "Low" with the reason | SKL-F07.T3 | unit |
| SKL-F07.A4 | Given an organization member without `skills.demand.read`, when they ask for the file, then the answer is 403 | SKL-F07.T4 | security |

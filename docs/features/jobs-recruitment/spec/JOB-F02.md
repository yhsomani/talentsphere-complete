# JOB-F02 Job search and filters

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | A person finds the posts that match hard needs, and knows why the list looks as it does |
| Users | Everyone, signed in or not |
| User story | JOB-F02.U1 As a job seeker I filter by role, pay, place and mode so that I only read jobs I could take.<br>JOB-F02.U2 As a visitor I search without an account.<br>JOB-F02.U3 As a person returning to work I exclude requirements I cannot meet |
| Preconditions | None. Personal options need sign-in |
| Trigger | Opening "Jobs", a query, a shared link, a filter change |
| Main flow | 1. The person types a role, skill or company, and a place.<br>2. Results appear with the active filters written out.<br>3. They add filters; the count updates.<br>4. They open a job in the preview or on its page.<br>5. They return to the same place in the list |
| Alternative flows | No result: the system names the filter that removes most posts and offers to relax it.<br>Unknown term: suggestions from the taxonomy; the original term stays available.<br>Signed-in person: filters may be pre-filled from work preferences, shown as removable chips, never applied silently |
| Result | A shareable address holds the query and filters, without personal data |
| Rules | JOB-B03, JOB-B19, JOB-B20, JOB-B22 |
| Input | Query and the filters in the table below |
| Output | Job cards: title, organization with verification mark, place and mode, pay or "Pay not stated", employment type, published and confirmed dates, closing date, "Promoted" where paid |
| Permissions | Public. Hidden employers and applied jobs need the signed-in person |
| Validation | Query at most 200 characters; radius 0 to 200 km; at most 20 values per filter |
| Errors | Search service down: a plain list of recent posts with a notice that search is limited |
| Edge cases | Pay in other periods is compared as a yearly amount, with the original shown.<br>Remote jobs respect the countries they accept.<br>A post closed after indexing shows "Closed" and is gone on the next load.<br>Imported and native copies of one job appear once |
| Depends on | PLT-F03, PLT-F12, SKL-F01 |
| Integrations | INT-41, INT-43; PLT indexes from JOB-V01, JOB-V02, JOB-V05 |
| Screens / Data / API | JOB-S01 / JOB-E01, JOB-E02, JOB-E10 / JOB-P12 |

| Filter | Values | Default |
| --- | --- | --- |
| Text | Role, skill, organization or words | Empty |
| Country and place | Country, city or region, radius | The visitor's chosen country; radius 25 km when a city is given |
| Work mode | On site, hybrid, remote | All |
| Role family and skill | Taxonomy terms; any or all skills | Any |
| Employment type | Permanent, fixed term, part time, contract, temporary, internship, apprenticeship | All |
| Pay at least | Amount, currency, period | Not set |
| Include "Pay not stated" | Yes or no | Yes |
| Experience | Years the person has; matches posts whose minimum is not above it | Not set |
| Education | "No degree required" or a level | Not set |
| Hours and shift | Day, night, rotating, flexible, weekend | All |
| Working language | Language | All |
| Published within | 1, 3, 7, 14, 30 days or any | Any |
| Closing within | 3, 7, 14 days or any | Any |
| No experience needed | Yes or no | No |
| Applied jobs and hidden employers | Show or hide | Hidden for signed-in people |

| ID | The system must |
| --- | --- |
| JOB-F02.R1 | offer every filter in the table, combine different filters with "and" and values inside one filter with "or", except skills, where the person may choose "all" |
| JOB-F02.R2 | return only posts in state `open` whose closing date has not passed |
| JOB-F02.R3 | sort by relevance when a query is given and by newest otherwise, offer newest, highest pay and closing soon, and explain relevance as text match, role match, place match and freshness only |
| JOB-F02.R4 | show each active filter as a removable chip, including those pre-filled from preferences |
| JOB-F02.R5 | return the first page within 500 ms at the 95th percentile at the planned load (target) |
| JOB-F02.R6 | name the single filter whose removal adds most results when nothing matches |
| JOB-F02.R7 | place promoted posts only under JOB-B22 and label them in text, not by colour alone |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F02.A1 | Given open posts in Pune and Mumbai / When a visitor searches "data analyst" within 25 km of Pune / Then only posts inside the radius, or remote for India, appear | JOB-F02.T1 | API |
| JOB-F02.A2 | Given a post without pay / When "Pay at least" is set and "Include Pay not stated" is no / Then the post is not returned | JOB-F02.T2 | unit |
| JOB-F02.A3 | Given a post is closed / When 10 seconds have passed / Then no search, alert or suggestion returns it | JOB-F02.T3 | integration |
| JOB-F02.A4 | Given filters with no match / When results load / Then the page names the most limiting filter and removing it shows results | JOB-F02.T4 | UI |
| JOB-F02.A5 | Given a screen reader user / When they change a filter / Then the new count is announced and focus stays on the filter | JOB-F02.T5 | accessibility |
| JOB-F02.A6 | Given the planned load / When searches run for 10 minutes / Then the 95th percentile meets JOB-F02.R5 | JOB-F02.T6 | performance |

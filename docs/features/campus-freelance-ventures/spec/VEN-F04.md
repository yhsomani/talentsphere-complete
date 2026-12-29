# VEN-F04 Venture showcase

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let a team show progress to people it chooses, without any fundraising function |
| Users | Founders; supporters, mentors and programme staff as readers |
| User story | **VEN-F04.U1** As a founder, I want one page that shows problem, proof and team to people I pick.<br>**VEN-F04.U2** As a supporter, I want to follow progress and offer help |
| Preconditions | An active venture; every member named on the page has agreed |
| Trigger | The founder chooses "Create showcase" |
| Main flow | 1. The founder chooses blocks: problem, solution, tests and results, milestones, team, help wanted.<br>2. Members agree to be named.<br>3. The founder picks the audience: named people, anyone with the link, or public.<br>4. The system checks the text for investment content.<br>5. The page is published.<br>6. Readers can follow updates or offer help, which opens a message request |
| Alternative flows | **Link expired or withdrawn:** the reader sees "This page is no longer shared".<br>**Update:** the founder posts a dated progress note to followers |
| Result | A `published` page with a known audience |
| Rules | VEN-B01, VEN-B08, VEN-B09 |
| Input | Fields of VEN-S09 |
| Output | Page VEN-S10; for founders a list of named readers who opened it |
| Permissions | `ventures.showcase.share`; readers by audience |
| Validation | Title 5 to 80; at most 12 blocks; link valid 1 to 180 days, default 30 |
| Errors | "Showcase pages can't state amounts sought, valuations or share offers. Remove the marked text" |
| Edge cases | A named member leaves: the name goes from the page at once. A reader without an account opens a link: the page works and the view is counted without identity. The venture closes: the page is withdrawn |
| Depends on | VEN-F01, PRJ-F02 |
| Integrations | INT-34 rules through MSG, INT-35, INT-40 |
| Screens / Data / API | VEN-S09, VEN-S10 / VEN-E08 / VEN-P27, VEN-P28, VEN-P29, VEN-P30, VEN-P31 |

| ID | The system must |
| --- | --- |
| VEN-F04.R1 | refuse publishing while text states an amount sought, a valuation, a share offer or a return |
| VEN-F04.R2 | mark figures and names of supporters as "Stated by the founders, not verified" |
| VEN-F04.R3 | stop access within 1 minute after a link or a reader is withdrawn |
| VEN-F04.R4 | tell a named reader that the founders can see that they opened the page |
| VEN-F04.R5 | offer no field, button or payment for investing, pledging or donating |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| VEN-F04.A1 | Given a page shared with two people, when a third opens it, then "not found" is shown | VEN-F04.T1 | security |
| VEN-F04.A2 | Given the text "raising INR 2 crore for 10%", when publishing is tried, then it is refused and the text is marked | VEN-F04.T2 | API |
| VEN-F04.A3 | Given a member has not agreed to be named, when the page is published, then the member is not on it | VEN-F04.T3 | integration |
| VEN-F04.A4 | Given a withdrawn link, when it is opened after 1 minute, then the page is not shown | VEN-F04.T4 | integration |

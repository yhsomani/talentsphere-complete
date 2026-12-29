# VEN-F02 Co-founder and early-team matching

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Help people find a partner whose skills and commitment complete their own, without pressure or exposure |
| Users | Founders; people who want to join an early team |
| User story | **VEN-F02.U1** As a founder, I want to see people whose skills fill my gap.<br>**VEN-F02.U2** As an employed professional, I want to look around without my employer knowing.<br>**VEN-F02.U3** As anyone, I want contact only when both agree |
| Preconditions | `founder` capability; at least three skills in SKL; matching switched on |
| Trigger | The person opens "Find people" |
| Main flow | 1. The person states what they bring, what they look for, hours a week, time frame, region, languages and ways of working.<br>2. They choose whom to hide from and switch matching on.<br>3. The page shows people with the reasons and the unknowns for each.<br>4. They send an interest with a note of up to 300 characters.<br>5. The other person agrees, declines or does nothing.<br>6. On mutual interest names are shown and a thread opens.<br>7. After talks one invites the other to a venture |
| Alternative flows | **No match:** the page says which condition removes most people and offers to widen it.<br>**Try a small project first:** a two-week PRJ project template is offered before joining.<br>**Contact ends:** either closes it, without a reason |
| Result | A mutual contact or a new member; no trace for others |
| Rules | VEN-B03, VEN-B04, VEN-B05, VEN-B06, VEN-B14 |
| Input | Fields of VEN-S05; interest note |
| Output | Cards with reasons such as "Brings: sales, E3. You look for: sales" and "Not known: when they can start" |
| Permissions | `ventures.match.use` with own preference `on` |
| Validation | 1 to 5 skills on each side; hours 2 to 60; at most 10 open interests and 5 new a day (config) |
| Errors | "You have 10 open interests. Withdraw one or wait" |
| Edge cases | Blocked people never see each other. Both send at the same time: one mutual contact. A person switches off while an interest is open: it lapses without notice. Protected characteristics are not fields and are refused in filters |
| Depends on | VEN-F01, REC-F09 for the search rules of consenting people |
| Integrations | INT-41, INT-34 rules through MSG; consumes SOC-V03, PRO-V02, IDN-V05, SKL-V02 |
| Screens / Data / API | VEN-S05, VEN-S06 / VEN-E04, VEN-E07 / VEN-P12, VEN-P13, VEN-P14, VEN-P15, VEN-P16, VEN-P17 |

| ID | The system must |
| --- | --- |
| VEN-F02.R1 | show a person only while their preference is `on` and only to people whose preference is `on` |
| VEN-F02.R2 | show reasons and unknowns for each card and no overall score or percentage |
| VEN-F02.R3 | reveal names, profiles and the thread only after interest from both sides |
| VEN-F02.R4 | exclude people hidden by employer, organization or person, in both directions |
| VEN-F02.R5 | send no notice when an interest is declined, lapses or is withdrawn |
| VEN-F02.R6 | hide a preference after 90 days (config) without a visit, with a notice 7 days before |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| VEN-F02.A1 | Given two people with matching on, when both send interest, then one thread opens and names are shown | VEN-F02.T1 | E2E |
| VEN-F02.A2 | Given a colleague at the hidden employer, when they search, then the person is absent and the count does not reveal it | VEN-F02.T2 | security |
| VEN-F02.A3 | Given only one side is interested, when the API response is inspected, then it has no name, photo, employer or account ID | VEN-F02.T3 | security |
| VEN-F02.A4 | Given a declined interest, when the sender looks, then it shows "Sent" until it lapses | VEN-F02.T4 | UI |
| VEN-F02.A5 | Given the preference is switched off, when search runs after 1 minute, then the person is not found | VEN-F02.T5 | integration |

# FRL-F08 Teams and agencies for services

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let several people deliver one contract with visible roles and shares |
| Users | Agencies, freelancers who work together |
| User story | **FRL-F08.U1** As a team lead, I want to show who does what and how money is shared.<br>**FRL-F08.U2** As a team member, I want to agree to my share before work starts |
| Preconditions | A contract draft; every member is an adult |
| Trigger | The lead chooses "Add team" |
| Main flow | 1. The lead adds members, roles and shares in percent for each milestone.<br>2. Every member agrees.<br>3. The client sees names and roles, not shares.<br>4. The lead delivers.<br>5. On release PAY pays each member with a usable seller account by share |
| Alternative flows | **Agency:** the organization is the seller and receives all; members are named without shares.<br>**Member leaves:** the lead proposes new shares for milestones that are not yet funded; those affected agree.<br>**Member without a seller account:** the share stays held until ready, or is sent to the lead when the member agrees |
| Result | A contract with a confirmed team |
| Rules | FRL-B01, FRL-B07, FRL-B15 |
| Input | Fields of FRL-S18 |
| Output | Team list, share table for members, contribution records |
| Permissions | `freelance.team.manage`; members see only their own share and the total; client sees roles |
| Validation | 2 to 15 members; shares per milestone add up to 100.00% |
| Errors | "The shares add up to 98.5%. They must be 100%" |
| Edge cases | A member disagrees after funding: the shares agreed at funding stand. A member is erased: the share due is paid out first. A client objects to a new member: they may decline it within 3 days for confidentiality reasons |
| Depends on | FRL-F04, ORG-F02 |
| Integrations | INT-31, INT-32 for each member's confirmed skills |
| Screens / Data / API | FRL-S18 / FRL-E04 / FRL-P52, FRL-P53 |

| ID | The system must |
| --- | --- |
| FRL-F08.R1 | block signing by the lead until every member has agreed to the current shares |
| FRL-F08.R2 | fix the shares of a milestone when its money is secured |
| FRL-F08.R3 | give rounding remainders in minor units to the lead and show this |
| FRL-F08.R4 | keep shares from the client and each member's share from other members |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F08.A1 | Given three members with 50%, 30% and 20%, when INR 10,000.01 is released, then the parts add up exactly and the lead gets the remainder | FRL-F08.T1 | unit |
| FRL-F08.A2 | Given one member has not agreed, when the lead signs, then it is refused and the member is named | FRL-F08.T2 | API |
| FRL-F08.A3 | Given the client opens the team, when the response is read, then it has no shares | FRL-F08.T3 | security |

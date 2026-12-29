# PLT-F02 Role-aware home

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

The block content for each context is listed in the [information architecture](../../../03-experience/INFORMATION_ARCHITECTURE.md). This feature owns how items reach the home, their order and their life.

| Aspect | Specification |
| --- | --- |
| Objective | Show the next useful action for the active context within seconds of arrival |
| Users | Everyone; organization members; staff see TRS-F09 |
| User story | PLT-F02.U1 As a job seeker, I see first what has a deadline or waits for me.<br>PLT-F02.U2 As a recruiter, I see candidates who wait for an answer before any statistic.<br>PLT-F02.U3 As a new member, I see one clear first step instead of an empty page. |
| Preconditions | Active context known |
| Trigger | Sign-in, context switch, opening the home |
| Main flow | 1. Domains keep their home items current through events and calls: class, due time, title, action, waiting person.<br>2. The home reads the items for person and context.<br>3. It orders them by PLT-B10 and PLT-B11 and picks the first P1 or P2 as the primary action.<br>4. The person acts, snoozes or dismisses.<br>5. A finished item leaves at once. |
| Alternative flows | a. **New person:** steps from PRO-F01 fill P2.<br>b. **Under 18:** no P3; editorial content instead.<br>c. **One domain is slow:** its block shows its own error after 2 seconds; the rest is shown. |
| Result (postconditions) | The person starts an action or knows that nothing waits |
| Rules (IDs) | PLT-B10, PLT-B11, PLT-B18, PLT-B46 |
| Input | Context, items, snooze choice |
| Output | Ordered blocks and one primary action |
| Permissions | Own context only; items for organization work need the permission of their action |
| Validation | Snooze 1 day, 3 days or 1 week, never past the due time; P1 cannot be dismissed, only done or snoozed within its deadline |
| Errors (user-visible outcome) | "We could not load your interviews. Try again." inside the block |
| Edge cases | The same matter from two domains (one item by subject); a deadline in another time zone; an item for work the person no longer has access to (removed); more than 20 P1 items (first 5 and "See all") |
| Depends on | IDN-F05 |
| Integrations (INT and event IDs) | INT-40 for the shared facts; consumes REC-V02, REC-V03, JOB-V04, ORG-V03, CAR-V01, LRN-V02 |
| Screens / Data / API (IDs) | PLT-S03 / PLT-E26 / PLT-P11, PLT-P12 |

| ID | The system must |
| --- | --- |
| PLT-F02.R1 | Show the first block within 1.5 seconds and the complete home within 2.5 seconds on a mid-range phone with a 4G connection (95th percentile targets) |
| PLT-F02.R2 | Order by class, then due time, then waiting person, then age, with the same result for the same data |
| PLT-F02.R3 | Show at most 6 blocks, at most 5 items in a block, and hide empty blocks |
| PLT-F02.R4 | Remove an item within 5 seconds after its action is finished on any device |
| PLT-F02.R5 | Never mix items of two contexts; other contexts show only their count in the switcher |
| PLT-F02.R6 | Mark promoted content as "Promoted" and never place it in P1 or P2 |
| PLT-F02.R7 | Let a person hide and reorder home blocks, keep the choice for each context across devices, and never hide an item of class P1 (GAP-457) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F02.A1 | Given an offer that ends tomorrow and a course in progress, when the home opens, then the offer is the primary action | PLT-F02.T1 | unit |
| PLT-F02.A2 | Given a recruiter in organization A who also belongs to B, when the home of A opens, then no item, name or count detail of B is on the page | PLT-F02.T2 | security |
| PLT-F02.A3 | Given the jobs service does not answer, when the home opens, then the other blocks appear and one block shows its error | PLT-F02.T3 | integration |
| PLT-F02.A4 | Given a member of 16 years, when the home opens, then no personalized suggestion is present | PLT-F02.T4 | security |
| PLT-F02.A5 | Given a new account, when the home opens for the first time, then one first step is shown and no empty block | PLT-F02.T5 | UI |
| PLT-F02.A6 | Given a home with four blocks, when the person hides one and reorders the rest, then every device shows the same order and P1 items stay | PLT-F02.T6 | E2E |

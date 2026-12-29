# PLT-F04 Recommendations

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Suggest a few fitting items, say why, and stop when asked |
| Users | Adults with consent; everyone else gets editorial choices |
| User story | PLT-F04.U1 As a learner, I see one course that closes a named gap, with the reason.<br>PLT-F04.U2 As any member, I say "not interested" and do not see it again.<br>PLT-F04.U3 As any member, I switch personal suggestions off in one step. |
| Preconditions | Consent purpose `recommendations`; age 18 or more |
| Trigger | A place that shows suggestions is opened; a goal or preference changes; nightly refresh |
| Main flow | 1. The owning domain gives candidates that the person may see and use.<br>2. PLT drops blocked, dismissed, finished and closed items.<br>3. It orders by fit to goal, missing skill, preference and freshness.<br>4. It limits any one organization or creator to 2 of 10 items.<br>5. It shows each item with its reason and a menu: "Why this?", "Not interested", "Less from this source". |
| Alternative flows | a. **Cold start:** goal, chosen interests and place from onboarding; without them, items chosen by editors, labelled "Picked by our team".<br>b. **Off:** filters and editorial choices remain.<br>c. **Too little fits:** the place shows fewer items or nothing. |
| Result (postconditions) | Suggestion stored with its reason and model version; response recorded |
| Rules (IDs) | PLT-B16, PLT-B17, PLT-B18, PLT-B19, PLT-B14 |
| Input | Goal, skills, preferences, own actions, item facts |
| Output | Up to 10 items for a place, each with reason and reason codes |
| Permissions | Own suggestions; consent |
| Validation | A new signal needs a review against PLT-B16 and PLT-B17, and a check of outcomes by voluntary group data where it exists |
| Errors (user-visible outcome) | Service down: the place is hidden or shows editorial choices; no error for the person |
| Edge cases | All good candidates dismissed; the goal changed yesterday; a shared family device; an item that becomes unavailable between list and click |
| Depends on | PLT-F03, IDN-F07 |
| Integrations (INT and event IDs) | INT-17, INT-18, INT-37; consumes CAR-V01, PRO-V04, SKL-V03, IDN-V05 |
| Screens / Data / API (IDs) | PLT-S03, PLT-S06 / PLT-E06 / PLT-P22, PLT-P23, PLT-P24 |

| ID | The system must |
| --- | --- |
| PLT-F04.R1 | Show a reason built from the signals really used, for example "Because your goal needs SQL, and you have no checked proof yet" |
| PLT-F04.R2 | Hide a dismissed item for good and a dismissed source for 90 days (config) |
| PLT-F04.R3 | Stop personal suggestions at once when consent ends, and delete stored ones within 24 hours |
| PLT-F04.R4 | Refuse accounts under 18 before any computation |
| PLT-F04.R5 | Record signals used, weights version and time with each suggestion for 90 days |
| PLT-F04.R6 | Measure usefulness by actions that help the person (enrolled, applied, booked, finished) and by dismissals, not by time spent |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F04.A1 | Given a goal that needs SQL and no evidence, when suggestions load, then a fitting SQL course appears with that reason | PLT-F04.T1 | integration |
| PLT-F04.A2 | Given a dismissed course, when suggestions are computed again, then it is absent | PLT-F04.T2 | unit |
| PLT-F04.A3 | Given consent withdrawn, when 24 hours have passed, then no stored suggestion exists for the person | PLT-F04.T3 | integration |
| PLT-F04.A4 | Given an account of a 17-year-old, when the operation is called directly, then it answers with editorial items and no computation is logged | PLT-F04.T4 | security |
| PLT-F04.A5 | Given a new signal that reads message text, when it is registered, then registration is refused | PLT-F04.T5 | unit |

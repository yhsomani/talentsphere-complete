# PLT-F05 Command menu and quick actions

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Reach any page or action without the mouse |
| Users | Everyone on a keyboard; strongest value for recruiters and staff |
| User story | PLT-F05.U1 As a recruiter, I type "post a job" and start.<br>PLT-F05.U2 As a keyboard user, I switch context without leaving the keys. |
| Preconditions | Signed in |
| Trigger | `Ctrl+K` or `Cmd+K`; `>` in the search field |
| Main flow | 1. The menu opens with recent actions for the context.<br>2. The person types; actions, pages and objects match by name and synonym.<br>3. Arrow keys choose, Enter opens. |
| Alternative flows | An action that sends, pays or deletes opens its normal screen or confirmation. On touch, the same list is reached from the search field. |
| Result (postconditions) | Page or action opened in the active context |
| Rules (IDs) | PLT-B12, PLT-B46 |
| Input | Up to 100 characters |
| Output | Up to 12 matches in groups |
| Permissions | Only actions that the person may do now |
| Validation | None beyond length |
| Errors (user-visible outcome) | Offline: pages opened before and local actions stay available |
| Edge cases | A browser extension that uses the same keys (the search field always works); a screen reader in browse mode; a permission lost while the menu is open |
| Depends on | PLT-F02 |
| Integrations (INT and event IDs) | INT-38 for permissions; consumes IDN-V06, ORG-V03 |
| Screens / Data / API (IDs) | PLT-S07 / no entity; recent actions stay on the device / PLT-P25 |

| ID | The system must |
| --- | --- |
| PLT-F05.R1 | Open within 100 ms and answer typing within 100 ms for actions and pages (targets) |
| PLT-F05.R2 | Offer every action of the menu also on a screen |
| PLT-F05.R3 | List only permitted actions and never explain a missing one |
| PLT-F05.R4 | Follow the combobox pattern with announced result counts, and return focus on close |
| PLT-F05.R5 | Match action names in the interface language and in English |
| PLT-F05.R6 | Until this menu is released in R2, offer quick actions inside the search field of PLT-F03 and no separate menu (GAP-528) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F05.A1 | Given an interviewer, when they type "offer", then no offer action is listed | PLT-F05.T1 | security |
| PLT-F05.A2 | Given a keyboard only, when a person opens the menu, chooses "Switch to Example Ltd" and presses Enter, then the context changes and focus is on the new page heading | PLT-F05.T2 | accessibility |
| PLT-F05.A3 | Given "Delete résumé" chosen in the menu, when Enter is pressed, then the normal confirmation opens and nothing is deleted yet | PLT-F05.T3 | UI |
| PLT-F05.A4 | Given an R1 user, when they type an action name in search, then the permitted action is offered | PLT-F05.T4 | integration |

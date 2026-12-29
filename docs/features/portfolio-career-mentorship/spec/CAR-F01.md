# CAR-F01 Career goals

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let a person state a direction, or state that they have none yet, and get useful help either way. |
| Users | All individuals. |
| User story | CAR-F01.U1 As a final-year student I want to say I am exploring so that I get things to try and not a list of failures.<br>CAR-F01.U2 As a nurse who wants to move into health data I want to set a target role with my reason and limits so that advice fits my life.<br>CAR-F01.U3 As a professional I want to keep two directions and focus on one so that I do not lose the other. |
| Preconditions | Signed in. |
| Trigger | Onboarding, "Set a goal", or "Set as my goal" on a role, job or path page. |
| Main flow | 1. The person chooses: a role, one job, or exploring.<br>2. For a role they pick from the taxonomy; for exploring they pick up to 5 interests or kinds of work they enjoy.<br>3. They may add a reason, a target month, hours a week and limits such as place or care duties.<br>4. They save. The first goal becomes active.<br>5. The system shows the next step: gap view for a role or job (from R2), or three things to try for exploring. |
| Alternative flows | A. The role is missing: the person types it, picks the nearest role for comparison, and the term is proposed to the taxonomy.<br>B. Make another goal active: the earlier one waits with its plan paused.<br>C. Pause, achieve, drop or reopen a goal.<br>D. Turn an exploring goal into a role goal; notes are kept. |
| Result | A goal is stored. If it is active, recommendations and alerts use it. |
| Rules | CAR-B01, CAR-B02, CAR-B19 |
| Input | Kind, role or job, interests, reason, target month, hours a week, limits, preferred places. |
| Output | Goal card with the next step. |
| Permissions | Owner only. A mentor sees a goal only through plan sharing (CAR-F03). |
| Validation | Role goal needs a role. Job goal needs a job the person can open. Reason up to 500 characters. Hours 1 to 60. Target month from this month to 10 years ahead. |
| Errors | Sixth open goal: "You have 5 open goals. Close or drop one first." |
| Edge cases | A job used as a goal closes: the goal stays, uses the last copy of the requirements, and says "This job closed on …". A taxonomy release merges the role: the goal moves to the successor and says so. Limits may reveal health or family facts: they are class P3 and never leave CAR. |
| Depends on | SKL-F01. |
| Integrations (INT and event IDs) | INT-15, INT-17, INT-18, INT-43; CAR-V01; INT-16, INT-36 |
| Screens / Data / API | CAR-S01, CAR-S02 / CAR-E01 / CAR-P01, CAR-P02, CAR-P03, CAR-P04, CAR-P05 |

| ID | The system must |
| --- | --- |
| CAR-F01.R1 | Offer role, one job and exploring as equal choices in the first step, with no choice preselected. |
| CAR-F01.R2 | Keep at most one goal `active` for each person, also under simultaneous requests. |
| CAR-F01.R3 | From the release that offers trials (R2 or later), show exploring goals three trials that take at most 3 hours each (a short project, a practice set, a talk or a conversation), and replace any of them on request. |
| CAR-F01.R4 | Never ask an exploring person to choose a role as a condition for another feature. |
| CAR-F01.R5 | Publish CAR-V01 when a goal becomes active, waits, closes or changes its role, without reason, limits or free text. |
| CAR-F01.R6 | Keep a goal's plan, history and items when it waits, closes or is reopened. |
| CAR-F01.R7 | At R1 store the goal and its role or interests only, and show no trial, gap view or plan until the feature that provides it is released (GAP-520) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAR-F01.A1 | Given a new person who chooses exploring with two interests, when they save, then the goal is active, three trials are shown and no gap or readiness view is offered. | CAR-F01.T1 | E2E |
| CAR-F01.A2 | Given two waiting goals, when both are made active at the same moment, then exactly one is active afterwards. | CAR-F01.T2 | integration |
| CAR-F01.A3 | Given 5 open goals, when a sixth is created, then it is refused with 422 and CAR-B01. | CAR-F01.T3 | API |
| CAR-F01.A4 | Given a goal on a job that closes, when the person opens it, then the requirements are still shown with the closing date. | CAR-F01.T4 | integration |
| CAR-F01.A5 | Given another signed-in person, when they request the goal by its ID, then the answer is 404. | CAR-F01.T5 | security |
| CAR-F01.A6 | Given an R1 account with an exploring goal, when the goal is saved, then it is stored and no trial is offered | CAR-F01.T6 | integration |

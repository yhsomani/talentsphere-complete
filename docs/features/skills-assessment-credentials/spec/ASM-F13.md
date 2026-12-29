# ASM-F13 Assessment history and analytics

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Give people their results in one place and tell authors which questions work |
| Users | Test takers, authors, exam owners |
| User story | ASM-F13.U1 As a learner, I want to see my results over time, so that I know what improved.<br>ASM-F13.U2 As an author, I want to see questions that confuse people, so that I can fix them |
| Preconditions | At least one attempt; for item figures at least 30 attempts (config) |
| Trigger | Opening "Tests" or the analytics tab of a test |
| Main flow | 1. The person sees upcoming, finished and expired tests with conditions, result and next step.<br>2. The author sees attempts, completion, score spread and time.<br>3. For each question: share correct, discrimination, median time, chosen wrong options, exposure and fault reports.<br>4. Weak questions carry a reason and lead to the editor |
| Alternative flows | The person exports results through the data export. An author compares two versions |
| Result | Private history; better questions |
| Rules | ASM-B03, ASM-B12, ASM-B16, ASM-B18 |
| Input | Filters |
| Output | History list, item statistics |
| Permissions | The person reads their own. `assessment.analytics.read` shows groups, never one person's score |
| Validation | Group figures need at least 10 people; item statistics at least 30 attempts (config) |
| Errors | "Figures appear after 30 attempts. There are 12 so far" |
| Edge cases | Voided and trial attempts are left out. A question used in several tests shows figures for each and overall |
| Depends on | ASM-F07 |
| Integrations | INT-41; no outgoing events |
| Screens / Data / API | ASM-S01, ASM-S20, ASM-S21 / ASM-E01, ASM-E06, ASM-E09 / ASM-P61, ASM-P62 |

| ID | The system must |
| --- | --- |
| ASM-F13.R1 | List all attempts of the person with purpose, organization, state, result when released and actions allowed now |
| ASM-F13.R2 | Compute for each question the share correct, the discrimination (correlation of item and rest score) and the median time |
| ASM-F13.R3 | Mark a question for review when discrimination is under 0.15, or the share correct is under 10% or over 95% (config) |
| ASM-F13.R4 | Suppress figures below the group floors, including after filtering |
| ASM-F13.R5 | Leave out trial, voided and practice attempts, and never report adjustments |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F13.A1 | Given 29 attempts, when the author opens item statistics, then the figure is withheld with the count needed | ASM-F13.T1 | API |
| ASM-F13.A2 | Given a filter leaves 8 people, when group figures are requested, then they are suppressed | ASM-F13.T2 | security |
| ASM-F13.A3 | Given a hiring result not yet released, when the candidate opens the history, then it shows "Waiting for Example Ltd" and the latest release rule | ASM-F13.T3 | UI |

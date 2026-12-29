# CAR-F09 Outcome check-ins

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Learn what happened after a plan, application or programme, and use it to correct advice. |
| Users | Individuals of 18 or older. |
| User story | CAR-F09.U1 As a person who found work elsewhere I want to say so in one tap so that the reminders stop and my goal closes.<br>CAR-F09.U2 As a learner I want to know that my answer is used only in groups so that I answer honestly. |
| Preconditions | A closed goal, a finished plan, or an accepted offer. Check-ins are on. |
| Trigger | 30, 90 and 180 days after the event (config). |
| Main flow | 1. A message asks up to 3 questions: what happened, whether the plan helped, what was missing.<br>2. The person answers, skips or turns check-ins off.<br>3. The system proposes fitting changes: close the goal, add an experience entry, set a new goal.<br>4. With consent the answer enters group figures. |
| Alternative flows | A. A placement cell or programme asks for outcomes: that is a separate request in CAM, and an answer here is not passed on.<br>B. The person changes or deletes an answer. |
| Result | An answer that belongs to the person. |
| Rules | CAR-B18, CAR-B19 |
| Input | Outcome (found work, still looking, studying, changed direction, taking a break, prefer not to say), helpfulness, what was missing. |
| Output | Next-step proposals; group figures. |
| Permissions | Owner. Staff see group figures only. |
| Validation | One outcome. Text up to 500 characters. |
| Errors | Answer after 21 days: it is still accepted. |
| Edge cases | "Taking a break" or "prefer not to say": no follow-up question. The account is restricted or closing: scheduled check-ins are cancelled. Figures by course or employer below 10 people are suppressed. |
| Depends on | CAR-F03. |
| Integrations (INT and event IDs) | INT-22, INT-23, INT-37, INT-40; CAR-V03; consumes REC-V04, CAM-V04. |
| Screens / Data / API | CAR-S12 / CAR-E06 / CAR-P36, CAR-P37, CAR-P38 |

| ID | The system must |
| --- | --- |
| CAR-F09.R1 | Send at most 3 check-ins for one goal and stop after 2 without an answer. |
| CAR-F09.R2 | Let the person turn off all check-ins from the message itself, without signing in. |
| CAR-F09.R3 | Publish CAR-V03 only with consent for group use, and without free text. |
| CAR-F09.R4 | Take a changed or deleted answer out of the next computation of group figures. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAR-F09.A1 | Given two unanswered check-ins, when the third date comes, then nothing is sent. | CAR-F09.T1 | integration |
| CAR-F09.A2 | Given an answer without consent for group use, when stored, then CAR-V03 is not published. | CAR-F09.T2 | integration |
| CAR-F09.A3 | Given 9 answers for a course, when the figure is requested, then it is suppressed. | CAR-F09.T3 | unit |
| CAR-F09.A4 | Given the "turn off" link in an email, when it is used, then every scheduled check-in is cancelled. | CAR-F09.T4 | E2E |

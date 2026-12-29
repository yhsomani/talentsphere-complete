# PRO-F01 Guided onboarding

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

The first session must give something useful before it asks for much. The person says what they came for, and the next screens follow that. Every question can be skipped.

| Aspect | Specification |
| --- | --- |
| Objective | Turn a new account into a started profile and one useful action in a few minutes |
| Users | New users, and people who return to unfinished steps |
| User story | PRO-F01.U1 As a new member I want to say what I came for so that I see relevant next steps.<br>PRO-F01.U2 As a busy person I want to skip and return so that I am not blocked |
| Preconditions | Account `active` |
| Trigger | First arrival after registration without another destination, or "Finish setting up" |
| Main flow | 1. The person picks up to 2 intents: find work, learn, prove skills, hire, teach or mentor, explore.<br>2. They enter a display name and, if they like, a headline and city.<br>3. They choose to import a résumé, type the latest role or study, or skip.<br>4. They pick up to 10 skills or skip.<br>5. They see the proposed audience for each filled section and confirm or change it.<br>6. They land on a page that fits the first intent with one suggested action |
| Alternative flows | Arrived from a job, course or invitation: only the name is asked, then they return there; the rest waits on the home page.<br>Intent "hire": led to ORG-F01 or to accept an invitation.<br>Under 18: "find work" and "hire" are absent, and audiences are limited by PRO-B13 |
| Result (postconditions) | Steps stored; profile started; audiences confirmed or still "only me" |
| Rules (IDs) | PRO-B01, PRO-B05, PRO-B13, PRO-B24 |
| Input | Intents, name, headline, city, import file, first entry, skills, audiences |
| Output | Started profile, next action |
| Permissions | `profile.profile.update`, `profile.visibility.manage`; own profile |
| Validation | Name has 1 to 120 characters. At most 2 intents and 10 skills |
| Errors (user-visible outcome) | One step fails to save: the answer stays on the page with "Try again"; other steps are unaffected |
| Edge cases | The person closes the browser: the next visit continues at the first open step. Import is still reading: the flow goes on and a notice appears when it is ready. The account event has not arrived: the profile is created when first asked for |
| Depends on | PRO-F02 |
| Integrations (INT and event IDs) | INT-01; produces PRO-V01, PRO-V02; hands skills to SKL-F02 and a goal to CAR-F01 |
| Screens / Data / API (IDs) | PRO-S01 / PRO-E01, PRO-E07 / PRO-P03, PRO-P04, PRO-P02, PRO-P29 |

| ID | The system must |
| --- | --- |
| PRO-F01.R1 | Let the person skip every step and leave onboarding from every step |
| PRO-F01.R2 | Save each step on its own and resume at the first open step on any device |
| PRO-F01.R3 | Show no more than 6 steps, and only a name step when the person came from another task |
| PRO-F01.R4 | Send the person back to the task that brought them as soon as the needed step is done |
| PRO-F01.R5 | Change no audience until the person confirms the audience step |
| PRO-F01.R6 | Stop showing the reminder on the home page after the person dismisses it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F01.A1 | Given a new adult with intent "find work", when all steps are done, then the profile holds the answers and one job action is offered | PRO-F01.T1 | E2E |
| PRO-F01.A2 | Given a new member who skips every step, when they finish, then the home page opens, the profile is private and no section is visible to others | PRO-F01.T2 | E2E |
| PRO-F01.A3 | Given a person who left at step 3 on a phone, when they sign in on a laptop, then step 3 opens with earlier answers kept | PRO-F01.T3 | integration |
| PRO-F01.A4 | Given a person who registered from a job page, when they enter a name, then the job page opens with the application ready to start | PRO-F01.T4 | E2E |
| PRO-F01.A5 | Given a teen account, when onboarding opens, then work and hiring intents and the audiences "public" and "signed-in people" are absent | PRO-F01.T5 | API |

# PRJ-F05 Team projects and milestones

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

This is a light shared plan, not a project-management product. It exists so that student teams, cohorts and hackathon teams can agree who does what, and so that contribution statements later match what was planned.

| Aspect | Specification |
| --- | --- |
| Objective | Let a small team agree roles, milestones and dates, and finish with agreed contributions. |
| Users | Student teams, cohorts, hackathon teams, volunteers. |
| User story | PRJ-F05.U1 As a team lead I want milestones with one responsible person each so that nothing is left to "someone".<br>PRJ-F05.U2 As a member I want my contribution drafted from the milestones I finished so that writing it is quick. |
| Preconditions | A project whose owner turns on teamwork. |
| Trigger | "Work on this as a team". |
| Main flow | 1. The owner invites up to 14 people and gives each a role title and access.<br>2. Members accept.<br>3. The team adds milestones with outcome, responsible person and due date.<br>4. Members move milestones and add result links.<br>5. A group conversation is created if the owner chooses.<br>6. The owner ends the teamwork, and each member gets a drafted contribution statement to edit and accept. |
| Alternative flows | A. A member leaves: their open milestones become unassigned and the owner is told.<br>B. The owner hands over ownership to an accepted member who agrees.<br>C. A cohort or hackathon creates the team with its members. |
| Result | A shared plan with history, and contribution drafts. |
| Rules | PRJ-B09, PRJ-B15, PRJ-B18 |
| Input | Members, role titles, access, milestones, dates, result links. |
| Output | Board and list, reminders, contribution drafts. |
| Permissions | `manage`: members, milestones, settings. `edit`: content and milestones. `view`: read. Only the owner publishes, deletes or hands over. |
| Validation | 2 to 15 members with the owner (config). At most 50 milestones. Milestone title 3 to 120 characters, one responsible person, due date within 2 years. |
| Errors | Invitee cannot be contacted: "This person can't be invited." Full team: the limit is stated. |
| Edge cases | The owner's account closes: ownership is offered to members with `manage` access for 30 days; if none accepts, each member keeps their own accepted contribution text and the project is removed. The same offer is made when the owner deletes the project. Two members move the same milestone: the later one sees the conflict and chooses. |
| Depends on | PRJ-F01, MSG-F04. |
| Integrations (INT and event IDs) | INT-40; consumes EVT-V04 for team results; INT-14 |
| Screens / Data / API | PRJ-S08 / PRJ-E02, PRJ-E06 / PRJ-P27, PRJ-P28, PRJ-P35, PRJ-P36, PRJ-P37, PRJ-P50, PRJ-P54 |

| ID | The system must |
| --- | --- |
| PRJ-F05.R1 | Enforce the access levels `view`, `edit` and `manage` on every team operation. |
| PRJ-F05.R2 | Record who changed the state of each milestone and when. |
| PRJ-F05.R3 | Remind the responsible person 2 days before the due date (config) and once after it, and never notify the whole team about one person's late date. |
| PRJ-F05.R4 | Draft a contribution statement for each member from their finished milestones, for that member to edit; never publish it without their acceptance. |
| PRJ-F05.R5 | Move ownership only after the new owner accepts. |
| PRJ-F05.R6 | Offer a deleted or closing owner's project with members to those with `manage` access for 30 days (config); if nobody accepts, remove its content but keep each member's confirmed statement and its E2 evidence, marked "Project no longer available" |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F05.A1 | Given a team of 4 with 6 finished milestones, when the owner ends the teamwork, then each member with finished milestones has one draft statement that names only their own milestones. | PRJ-F05.T1 | integration |
| PRJ-F05.A2 | Given a member with `view` access, when they move a milestone, then the answer is 403 and nothing changes. | PRJ-F05.T2 | security |
| PRJ-F05.A3 | Given a team with one place left, when two invitations are accepted at once, then one is accepted and the other is told the team is full. | PRJ-F05.T3 | API |
| PRJ-F05.A4 | Given a phone or a keyboard only, when a member moves a milestone through the menu, then the move works and is announced. | PRJ-F05.T4 | accessibility |
| PRJ-F05.A5 | Given a project with a confirmed contributor, when the owner deletes it and nobody takes it over, then the contributor's E2 evidence remains and the statement is marked "Project no longer available" | PRJ-F05.T5 | integration |

# EVT-F08 Leaderboards and recognition

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Recognize results of people who want it, with the method in view |
| Users | Participants, organizers, visitors |
| User story | EVT-F08.U1 As a participant I choose whether and how I appear. <br>EVT-F08.U2 As a visitor I see how a ranking was made |
| Preconditions | Final results of an event or of a named series |
| Trigger | Publication of final results; the participant's choice |
| Main flow | 1. The organizer sets method, period and size. <br>2. Each participant sees their own rank in private and is asked whether to appear. <br>3. They choose name, alias or not at all. <br>4. The board shows the chosen people and the method. <br>5. A person may share the result (SOC-F05) |
| Alternative flows | Change or withdraw at any time. Series: points from several events by a published table |
| Result | A public ranking by consent |
| Rules | EVT-B24, EVT-B25, SOC-B21 |
| Input | Method, period, choice, alias |
| Output | Board, own rank, method text |
| Permissions | `events.leaderboard.join`; organizer `events.event.manage` |
| Validation | Alias 3 to 30 characters, checked for impersonation and abuse; top 100 at most |
| Errors | "This board opens when 10 people have results" |
| Edge cases | A corrected result moves people: the board changes within 5 minutes. A person is erased: the place shows "Participant". Fewer than 10 participants: no board |
| Depends on | EVT-F06 |
| Integrations | INT-33; consumes ASM-V03, IDN-V04, IDN-V05 |
| Screens / Data / API | EVT-S05, EVT-S13 / EVT-E09 / EVT-P41, EVT-P42, EVT-P55 |

| ID | The system must |
| --- | --- |
| EVT-F08.R1 | Show nobody by name or alias before they chose it, for each event or series |
| EVT-F08.R2 | Show method, period, number of participants and last change on every board |
| EVT-F08.R3 | Remove a person's name from the board and its public copies within 5 minutes of withdrawal |
| EVT-F08.R4 | Never combine boards into one score for a person |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F08.A1 | Given a winner who made no choice, when a visitor opens the board, then rank 1 shows "Participant" | EVT-F08.T1 | E2E |
| EVT-F08.A2 | Given a shown person, when they withdraw, then the name is gone within 5 minutes and their private rank stays | EVT-F08.T2 | integration |
| EVT-F08.A3 | Given a participant aged 16, when they ask to appear by name, then it is refused | EVT-F08.T3 | security |

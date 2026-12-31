# MNT-F05 Mentorship programmes

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let an organization run mentoring over months with explained matching and safeguards. |
| Users | Institutions, enterprises, incubators; mentors and mentees they invite. |
| User story | MNT-F05.U1 As a programme lead I want proposed pairs with reasons so that I can approve them quickly.<br>MNT-F05.U2 As an employee I want to join without my manager reading my notes.<br>MNT-F05.U3 As a school coordinator I want to join any session with a minor. |
| Preconditions | Verified organization with the needed plan. For minors: an institution. |
| Trigger | "New programme". |
| Main flow | 1. The lead sets goal, dates, audience, meeting rhythm, capacity and rules.<br>2. People are invited or sign up and state topics, language and limits.<br>3. The system proposes pairs, each with reasons and open points.<br>4. The lead approves, changes or discards pairs.<br>5. Both people agree or refuse.<br>6. Pairs book sessions within the programme at no cost to them.<br>7. The lead sees participation and group figures. |
| Alternative flows | A. Manual pairing.<br>B. Opt out of automatic matching and choose from a list.<br>C. End a pair and match again.<br>D. Close early: open bookings are cancelled and people told. |
| Result | Active pairs, sessions, a closing report. |
| Rules | MNT-B05, MNT-B17, MNT-B18, MNT-B19, MNT-B24 |
| Input | Settings, participants, preferences, approvals. |
| Output | Matches with reasons, participation, figures for groups of 10 or more. |
| Permissions | `mentorship.programme.manage`, `mentorship.match.decide`, `mentorship.report.read`. |
| Validation | Length 1 to 24 months. Mentor capacity 1 to 10. Up to 2,000 participants (config). |
| Errors | Too few mentors: unmatched people are listed with the reason. |
| Edge cases | A mentor is the mentee's direct manager: never proposed, and manual pairing warns. A mentee turns 18 during the programme: supervision ends after they are told. Guardian withdraws consent: sessions stop at once. |
| Depends on | MNT-F04, ORG-F03. |
| Integrations (INT and event IDs) | INT-25, INT-38, INT-40; MNT-V01, MNT-V02; consumes ORG-V03, ORG-V05, IDN-V05; INT-37, INT-39 |
| Screens / Data / API | MNT-S08, MNT-S12, MNT-S13, MNT-S14 / MNT-E06, MNT-E07, MNT-E09 / MNT-P30, MNT-P31, MNT-P32, MNT-P33, MNT-P34, MNT-P35, MNT-P36, MNT-P37, MNT-P38, MNT-P39, MNT-P40, MNT-P53, MNT-P55 (staff, MNT-S17) |

| ID | The system must |
| --- | --- |
| MNT-F05.R1 | Match only on topics, language, time overlap, stated preferences and capacity, and show which of them applied. |
| MNT-F05.R2 | Contact nobody about a pair before the organizer approved it. |
| MNT-F05.R3 | Offer opt-out from automatic matching at sign-up and at any later time, with the same access to mentors. |
| MNT-F05.R4 | Refuse a session with a minor when consent, mentor check, supervisor or platform room is missing. |
| MNT-F05.R5 | Show organizers sessions held and participation, never questions, notes or problem texts. |
| MNT-F05.R6 | Count a mentor as passing the further safeguarding check only while a `passed` result recorded by a named person with `mentorship.safeguarding.handle` (MNT-P55) is within its end date; the mentor cannot write it. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MNT-F05.A1 | Given 40 mentees and 20 mentors with capacity 2, when matching runs, then no capacity is exceeded and every pair lists its reasons. | MNT-F05.T1 | integration |
| MNT-F05.A2 | Given a mentee opted out, when matching runs, then they are in no proposal. | MNT-F05.T2 | unit |
| MNT-F05.A3 | Given a minor's session without a supervisor, when it is booked, then it is refused. | MNT-F05.T3 | security |
| MNT-F05.A4 | Given 8 participants, when the report is opened, then satisfaction figures are suppressed. | MNT-F05.T4 | unit |
| MNT-F05.A5 | Given a mentor who sends the check date through MNT-P02, or whose check is withdrawn or past its end date, when a session with a minor is booked, then it is refused. | MNT-F05.T5 | security |

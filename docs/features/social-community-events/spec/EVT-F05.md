# EVT-F05 Hackathons

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let teams build something in limited time and be judged fairly |
| Users | Builders, judges, organizers, sponsors |
| User story | EVT-F05.U1 As a builder I form a team and submit our work. <br>EVT-F05.U2 As a judge I score blind against a rubric and step back on a conflict. <br>EVT-F05.U3 As an organizer I publish results that hold up to questions |
| Preconditions | Rules, rubric, deadlines, prizes and judge plan are published before registration opens |
| Trigger | "Create a team"; "Submit"; "Start judging" |
| Main flow | 1. Participants register and form teams by invitation or code. <br>2. The team works; a team thread and a draft entry are open. <br>3. The team submits before the deadline. <br>4. Judges declare conflicts and score. <br>5. The organizer checks open reviews and computes results. <br>6. Provisional results appear. <br>7. After the appeal time they are final, and the team may link the entry to its project |
| Alternative flows | Look for a team or members on a board, by choice. A member leaves before the deadline. Pre-selection round. Extra judge when scores differ. A participant appeals |
| Result | Final ranking with method, and evidence for listed members |
| Rules | EVT-B14, EVT-B15, EVT-B16, EVT-B17, EVT-B18, EVT-B19, EVT-B22, EVT-B23, EVT-B28, EVT-B29 |
| Input | Team, entry (title, summary, links, files, video, contributions, third-party work and AI use), scores |
| Output | Ranking, awards, feedback for each team |
| Permissions | `events.registration.create` for participants; `events.entry.judge`; `events.result.publish` |
| Validation | Summary 100 to 3,000 characters; at least one link or file; a part that its member has not confirmed is marked "not confirmed" and does not block submitting; score inside the rubric scale with a comment of at least 30 characters for each criterion below half |
| Errors | "Submissions closed at 18:00. Your last complete version from 17:42 counts" |
| Edge cases | Two members submit at once: the later complete version counts. The deadline is extended for all or for nobody. Every judge of an entry has a conflict: a new judge is named. A member is erased before results: the team stays, the name goes |
| Depends on | EVT-F02, PRJ-F05 |
| Integrations | INT-33; opens a team thread in MSG; produces EVT-V04 |
| Screens / Data / API | EVT-S05, EVT-S09, EVT-S10, EVT-S11, EVT-S13, EVT-S04, EVT-S06 / EVT-E06, EVT-E07, EVT-E08, EVT-E13, EVT-E14 / EVT-P25, EVT-P26, EVT-P27, EVT-P28, EVT-P29, EVT-P30, EVT-P31, EVT-P32, EVT-P33, EVT-P34, EVT-P35, EVT-P36, EVT-P37, EVT-P51, EVT-P57, EVT-P66, EVT-P67, EVT-P68 |

| ID | The system must |
| --- | --- |
| EVT-F05.R1 | Accept submissions by server time and keep every submitted version with its time |
| EVT-F05.R2 | Hide the identity of teams from judges until their scores are locked |
| EVT-F05.R3 | Ask each judge for a conflict declaration for each entry and remove access to conflicted entries |
| EVT-F05.R4 | Hide other judges' scores until a judge has locked their own |
| EVT-F05.R5 | Refuse results while an entry has fewer locked judgements than the published number, or an open review in a prize place |
| EVT-F05.R6 | Show each team its scores by criterion and the comments, without judge names |
| EVT-F05.R7 | Accept a complete entry when some members have not confirmed their part, mark those parts "not confirmed", and give evidence only to members who confirm before the end of 48 hours (config) after the submission deadline |
| EVT-F05.R8 | List event sponsors, and share a participant's contact with a sponsor only after opt-in for that sponsor, off by default (GAP-504) |
| EVT-F05.R9 | For R8: keep one choice for each sponsor and participant, stop later exports at once on withdrawal, and offer no sharing and return no contact for a person under 18. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F05.A1 | Given a deadline of 18:00, when a submission arrives at 18:06 whose upload began at 18:01, then it is refused and the last complete version counts | EVT-F05.T1 | API |
| EVT-F05.A2 | Given a judge who mentors a team member on the platform, when entries are assigned, then the conflict is proposed and the entry goes to another judge | EVT-F05.T2 | integration |
| EVT-F05.A3 | Given a judge calls the entry operation, when scores are open, then no name, photo, school or employer is in the answer | EVT-F05.T3 | security |
| EVT-F05.A4 | Given two judges differ by 40% of the scale, when results are computed, then a further judge is required first | EVT-F05.T4 | unit |
| EVT-F05.A5 | Given provisional results, when a participant appeals within 48 hours, then that place does not become final before a decision | EVT-F05.T5 | integration |
| EVT-F05.A6 | Given a team of 4 with one unconfirmed part, when the lead submits before the deadline, then the entry is received and that member gets no evidence until they confirm | EVT-F05.T6 | integration |
| EVT-F05.A7 | Given a participant who did not opt in, when the sponsor asks for contacts, then their contact is not returned | EVT-F05.T7 | security |
| EVT-F05.A8 | Given a consent for sponsor A, a withdrawn consent or a participant under 18, when sponsor B or A exports, then none of these contacts is returned beyond a live consent for that sponsor by an adult; sponsor staff are also refused the attendee list and another event | EVT-F05.T8 | security |

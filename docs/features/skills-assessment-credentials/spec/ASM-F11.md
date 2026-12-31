# ASM-F11 Mock interviews

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Practise an interview with a peer, a mentor or a guided simulator and get useful, private feedback |
| Users | Job seekers, students, mentors |
| User story | ASM-F11.U1 As a job seeker, I want to practise with someone at my level, so that the real interview feels familiar.<br>ASM-F11.U2 As a nervous candidate, I want to rehearse alone first, so that I can make mistakes in private |
| Preconditions | Adults only. A chosen role or topic |
| Trigger | "Practise an interview" on an application, the plan or the practice page |
| Main flow | 1. The person picks topic, language, length and partner type.<br>2. **Peer:** they give free times; the system pairs people; each interviews the other for half the time with a guide and questions. **Mentor:** booking goes through MNT-F03. **Simulator:** an AI partner, labelled as such, asks from a reviewed question set by text or speech.<br>3. They meet in the mock room.<br>4. Each gives feedback in four areas: understanding, approach, explaining ideas, next step.<br>5. The person keeps notes and picks one thing to improve |
| Alternative flows | No match in 72 hours: offer more times, a mentor or the simulator. Partner missing after 15 minutes: the room offers the simulator; two no-shows in 60 days pause peer matching for that person for 14 days (config) |
| Result | Private feedback and an optional plan item |
| Rules | ASM-B23, ASM-B26, ASM-B27 |
| Input | Topic, times, feedback, notes |
| Output | Room, questions, feedback, simulator summary |
| Permissions | `assessment.practice.use`; only the participants see the session. No recruiter or organization can see that it took place |
| Validation | Length 20 to 90 minutes. Feedback 20 to 2,000 characters per area |
| Errors | "Nobody is free at these times yet. Add two more times or start with the simulator" |
| Edge cases | One person blocks or reports the other during the session: the room closes for both and TRS gets the report. The AI service is down: a fixed question list with a timer replaces the simulator |
| Depends on | MNT-F03, PLT-F07 |
| Integrations | INT-18, INT-40, INT-42; MNT-V01, PLT-V03 |
| Screens / Data / API | ASM-S17, ASM-S18 / ASM-E12 / ASM-P53, ASM-P54, ASM-P55, ASM-P56 |

| ID | The system must |
| --- | --- |
| ASM-F11.R1 | Pair peers by topic, language, level and time, never by photo, age, gender or institution |
| ASM-F11.R2 | Show only first name, language and topic until both confirm the time |
| ASM-F11.R3 | Label the simulator as AI at all times and base its feedback on the text of the answers, never on voice, face or mood |
| ASM-F11.R4 | Keep all mock interview data out of evidence, applications, recruiter search and organization reports |
| ASM-F11.R5 | Provide report, block and leave on the room screen at all times |
| ASM-F11.R6 | When a person deletes a session or their account, keep the feedback they wrote for a partner with that partner and remove the author name (to be confirmed by counsel) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F11.A1 | Given two people with one common time and topic, when matching runs, then one room is scheduled and both are told in their time zones | ASM-F11.T1 | integration |
| ASM-F11.A2 | Given a person of 16 with guardian consent, when they ask for a peer interview, then it is not offered | ASM-F11.T2 | security |
| ASM-F11.A3 | Given a finished simulator session, when the ledger and applications are checked, then nothing was added | ASM-F11.T3 | integration |
| ASM-F11.A4 | Given the AI service is unavailable, when a session starts, then the fixed question list is offered | ASM-F11.T4 | E2E |
| ASM-F11.A5 | Given feedback written for a partner, when the author deletes the account, then the partner still reads it and no author name is shown | ASM-F11.T5 | integration |

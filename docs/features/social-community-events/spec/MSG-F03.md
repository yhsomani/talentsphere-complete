# MSG-F03 Context threads

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Keep the talk about a piece of work beside that work |
| Users | Candidates, recruiters, mentors, mentees, clients, freelancers, learners, instructors, event teams |
| User story | MSG-F03.U1 As a candidate I talk with the hiring team in the thread of my application. <br>MSG-F03.U2 As a recruiter I hand a thread to a colleague without losing it. <br>MSG-F03.U3 As a mentee I prepare a session in its thread |
| Preconditions | The owning domain confirms the context and its parties |
| Trigger | An application, booking, contract, course enrolment, event registration, event team or venture membership is created |
| Main flow | 1. The owning domain asks MSG to open a thread with context, parties and title. <br>2. MSG opens one thread for that context. <br>3. The parties write. <br>4. Each message shows the role in which it was written, for example "Recruiter at Acme Labs". <br>5. The context ends. <br>6. The thread turns read-only at its closing date |
| Alternative flows | The hiring team changes: new members see the thread from its start, former ones lose it. System notes such as "Interview moved to 10:00" appear in the thread without counting as messages. The context is reopened |
| Result | One thread for each context, with a known end |
| Rules | MSG-B01, MSG-B09, MSG-B10, MSG-B11, MSG-B12, MSG-B17, SOC-B06 |
| Input | Context type and ID, parties and roles (internal call); messages |
| Output | Thread with a header that links to the record |
| Permissions | Party in the owning domain. The organization side needs `messaging.org_thread.read` and `messaging.org_thread.reply` for a record in scope |
| Validation | As MSG-F01 |
| Errors | "This conversation is closed because the application ended on {date}" |
| Edge cases | The same person is candidate and employee of the organization: roles stay separate by acting context. The opening call arrives twice: one thread. An organization is restricted: its side cannot write, the other side can read. A minor and an adult share a course: all teachers of that course can see the thread, and the header says so |
| Depends on | MSG-F01 |
| Integrations | INT-21; consumes REC-V02, FRL-V01, VEN-V01, MNT-V01, COM-V01, ORG-V03; opened by interface calls from JOB, REC, LRN, EVT, FRL, VEN and MNT |
| Screens / Data / API | MSG-S01, MSG-S02, MSG-S06 / MSG-E01, MSG-E02, MSG-E03 / MSG-P01, MSG-P03, MSG-P04, MSG-P05, MSG-P17 |

| ID | The system must |
| --- | --- |
| MSG-F03.R1 | Keep one thread for each context type and context ID, also when the opening call is repeated |
| MSG-F03.R2 | Ask the owning domain for the party check at each send and at each read on an organization's side |
| MSG-F03.R3 | Show the acting role and organization on each message |
| MSG-F03.R4 | Close the thread on the date of MSG-B10 and show that date 7 days before |
| MSG-F03.R5 | Remove access within 60 seconds when a person leaves the organization or hiring team |
| MSG-F03.R6 | Keep system notes free of confidential facts such as scores or internal comments |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MSG-F03.A1 | Given a submitted application, when its thread is opened twice by retry, then one thread exists | MSG-F03.T1 | integration |
| MSG-F03.A2 | Given a recruiter who left the hiring team, when they open the thread, then the answer is 404 | MSG-F03.T2 | security |
| MSG-F03.A3 | Given an application that ended 31 days ago, when either side writes, then it is refused and the history is readable | MSG-F03.T3 | API |
| MSG-F03.A4 | Given a candidate blocked the recruiter personally, when the recruiter writes about the active application, then the message arrives collapsed | MSG-F03.T4 | E2E |
| MSG-F03.A5 | Given a colleague joins the hiring team, when they open the thread, then the full history is shown with roles | MSG-F03.T5 | UI |

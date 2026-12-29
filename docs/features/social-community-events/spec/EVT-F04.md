# EVT-F04 Webinars and workshops

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Run a live online session in which people can take part |
| Users | Organizers, hosts, speakers, attendees |
| User story | EVT-F04.U1 As a host I present, answer questions and run a poll. <br>EVT-F04.U2 As an attendee I ask, follow captions and get the resources |
| Preconditions | An online session with a room; the person is registered |
| Trigger | "Join", from 15 minutes before the start |
| Main flow | 1. The attendee tests sound and picture, sees the recording notice and joins muted. <br>2. The host opens the session. <br>3. Attendees write questions and mark questions as useful. <br>4. The host answers live or in text. <br>5. Resources are shared. <br>6. The session ends and the follow-up page opens |
| Alternative flows | Workshop with breakout groups. Weak network: sound only, or slides with captions. The host loses the connection: a co-host takes over. The room fails: a replacement link is sent to all |
| Result | A held session with questions, resources and, if announced, a recording |
| Rules | EVT-B12, EVT-B13, SOC-B18 |
| Input | Questions, poll answers, resources |
| Output | Question list with answers, presence time, recording |
| Permissions | `events.session.host` for hosts; attendees need a confirmed registration |
| Validation | Question 10 to 500 characters; 5 open questions for each person |
| Errors | "This session opens at 17:45." "The host has closed questions" |
| Edge cases | An attendee joins from two devices: presence is counted once. A question may be sent without a public name; hosts see the name. A removed attendee cannot rejoin that session |
| Depends on | EVT-F01, PLT-F11 |
| Integrations | Uses PLT-E19 rooms; INT-40; consumes PLT-V03, PLT-V01 |
| Screens / Data / API | EVT-S08 / EVT-E02, EVT-E05 / EVT-P22, EVT-P23, EVT-P24, EVT-P56 |

| ID | The system must |
| --- | --- |
| EVT-F04.R1 | Admit only registered people and give each a room token that ends with the session |
| EVT-F04.R2 | Show the recording notice before joining and a recording sign during the session |
| EVT-F04.R3 | Offer captions, keyboard use of all controls and a text way to ask |
| EVT-F04.R4 | Count presence time once for each person across devices and reconnections |
| EVT-F04.R5 | Publish recording and resources to registered people within 24 hours, for as long as the page states |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F04.A1 | Given a registered attendee, when they join 10 minutes early, then they enter the waiting area and see the recording notice | EVT-F04.T1 | E2E |
| EVT-F04.A2 | Given a forwarded link, when an unregistered person uses it, then they are sent to registration | EVT-F04.T2 | security |
| EVT-F04.A3 | Given one person on two devices for the same 30 minutes, when presence is counted, then it is 30 minutes | EVT-F04.T3 | unit |
| EVT-F04.A4 | Given a screen reader user, when they open the room, then they can ask a question and hear that it was answered | EVT-F04.T4 | accessibility |

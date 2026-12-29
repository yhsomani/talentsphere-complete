# MSG-F05 Message safety

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Warn early, stop harm, and give staff exactly the evidence they need |
| Users | All individuals; `staff_moderator`, `staff_trust_analyst` |
| User story | MSG-F05.U1 As a candidate I am warned when a message looks like a job scam. <br>MSG-F05.U2 As a recipient I report messages with evidence I choose. <br>MSG-F05.U3 As a moderator I see the reported messages and nothing else |
| Preconditions | The reporter is or was a participant |
| Trigger | A message matches a pattern; a link is pressed; "Report" |
| Main flow | 1. A message with a risky request arrives. <br>2. The recipient sees a warning that names the risk and what to do. <br>3. They press "Report" and select messages. <br>4. They see exactly what will be shared and confirm. <br>5. A frozen copy goes to TRS and the reporter gets a reference. <br>6. They are offered a block |
| Alternative flows | The sender is asked "This looks like a one-time code. Send anyway?" A link found unsafe later is disabled in old messages. The warning was wrong: "This is not a scam" sends feedback |
| Result | A report with evidence, a safer reader |
| Rules | MSG-B13, MSG-B14, MSG-B15, MSG-B17, MSG-B18 |
| Input | Selected messages, reason, optional text |
| Output | Report reference, warning, link state |
| Permissions | `trust.report.create`; staff read with `messaging.reported_message.read` |
| Validation | 1 to 20 messages from one conversation |
| Errors | "Choose at least one message" |
| Edge cases | The sender deletes the message before the report: its text is still available for 30 days. The reporter deletes their account: the evidence stays with the case. Pattern checks are down: messages are delivered and links are checked when pressed |
| Depends on | MSG-F01, TRS-F02 |
| Integrations | INT-35; produces MSG-V01; consumes TRS-V01, TRS-V02, PLT-V01 |
| Screens / Data / API | MSG-S02, MSG-S07 / MSG-E03 / MSG-P22, MSG-P23 |

| ID | The system must |
| --- | --- |
| MSG-F05.R1 | Check every link before it opens and block one that is known to be unsafe |
| MSG-F05.R2 | Show a warning for the patterns of MSG-B18 beside the message, in the reader's language |
| MSG-F05.R3 | Copy only the selected messages and agreed neighbours into the report, with sender, time and earlier text |
| MSG-F05.R4 | Give staff no way to open the rest of a conversation without an access grant (TRS-E07) that a second person approved |
| MSG-F05.R5 | Never tell the reported person who reported them |
| MSG-F05.R6 | Create a report with top priority when a minor takes part in the conversation |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MSG-F05.A1 | Given a recruiter message that asks for a fee, when the candidate opens it, then a warning names the risk and offers "Report" | MSG-F05.T1 | E2E |
| MSG-F05.A2 | Given a report with 3 selected messages, when a moderator opens the case, then only those and the agreed neighbours are shown | MSG-F05.T2 | security |
| MSG-F05.A3 | Given a message deleted for everyone 2 hours ago, when the recipient reports it, then the evidence holds its text | MSG-F05.T3 | integration |
| MSG-F05.A4 | Given a link marked unsafe after sending, when it is pressed, then it does not open and the reason is shown | MSG-F05.T4 | integration |
| MSG-F05.A5 | Given a person who never took part, when they report by message ID, then the answer is 404 | MSG-F05.T5 | security |

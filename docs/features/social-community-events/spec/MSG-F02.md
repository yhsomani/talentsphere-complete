# MSG-F02 Message requests and contact rules

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let strangers ask politely and let people decide who may ask |
| Users | All individuals aged 18 or older; recruiters |
| User story | MSG-F02.U1 As a professional I ask to write to someone I do not know. <br>MSG-F02.U2 As a recipient I read a request safely and decide. <br>MSG-F02.U3 As a member I set who may contact me |
| Preconditions | Both are 18 or older; the recipient's contact rule allows a request |
| Trigger | "Message" on a person without a relationship; opening "Requests" |
| Main flow | 1. The sender writes one text. <br>2. The system checks age, contact rule, limits, blocks and risk. <br>3. The recipient sees the request in its own list, with who the sender is and what they share. <br>4. The recipient accepts. <br>5. The conversation opens with that text as its first message |
| Alternative flows | Decline; decline and block; report; no answer. A recruiter's outreach arrives with organization, job and pay range. Changing the contact rule applies to new requests only |
| Result | An accepted conversation, or a silent end |
| Rules | MSG-B01, MSG-B02, MSG-B03, MSG-B04, MSG-B05, MSG-B14, MSG-B18 |
| Input | Text; contact rule choices |
| Output | Request list, contact rule, answer to "can I write to this person" |
| Permissions | `messaging.request.send`; the contact rule is the person's own record |
| Validation | 20 to 500 characters, no links or files |
| Errors | "This person does not take message requests." The same words are used for a block and for an age rule. "You can send more requests tomorrow" |
| Edge cases | The two connect while a request is open: it is accepted. Two people ask each other: one conversation opens. The sender is restricted: open requests are cancelled. A recipient turned 18 today: the adult rules apply from that date in their time zone |
| Depends on | MSG-F01, TRS-F01 |
| Integrations | INT-34, INT-35, INT-40; consumes SOC-V01, SOC-V03, PRO-V04, IDN-V02 |
| Screens / Data / API | MSG-S03, MSG-S04, MSG-S05 / MSG-E04, MSG-E05 / MSG-P02, MSG-P11, MSG-P12, MSG-P13, MSG-P14, MSG-P15, MSG-P16, MSG-P25 |

| ID | The system must |
| --- | --- |
| MSG-F02.R1 | Decide each send by the table "Who may write to whom", on the server |
| MSG-F02.R2 | Accept no second message in a request that is not accepted |
| MSG-F02.R3 | Refuse a request over the limits of MSG-B03 and stop new requests after repeated declines or reports |
| MSG-F02.R4 | Let the recipient open a request without telling the sender |
| MSG-F02.R5 | Answer a block, a closed contact rule and an age restriction with the same words |
| MSG-F02.R6 | Create no direct conversation or request in which either person is under 18 |
| MSG-F02.R7 | Mark recruiter outreach with organization and job, and refuse it when the person has the recruiter switch off |
| MSG-F02.R8 | Let a message request name one project of the recipient that the sender can see, and show it to the recipient (GAP-511) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MSG-F02.A1 | Given two adults without a relationship, when A sends a request and B accepts, then a direct conversation opens with A's text | MSG-F02.T1 | E2E |
| MSG-F02.A2 | Given a pending request, when A sends more text, then it is refused | MSG-F02.T2 | API |
| MSG-F02.A3 | Given B is 16, when an adult sends a request, then it is refused with the general words and B learns nothing | MSG-F02.T3 | security |
| MSG-F02.A4 | Given B blocked A, when A sends a request, then the answer equals the answer for a closed contact rule | MSG-F02.T4 | security |
| MSG-F02.A5 | Given an account 5 days old with 3 requests today, when it sends a fourth, then it is refused with the time of the next one | MSG-F02.T5 | unit |
| MSG-F02.A6 | Given A and B connect while a request is open, when either opens messages, then one direct conversation is open | MSG-F02.T6 | integration |
| MSG-F02.A7 | Given a public project, when a visitor sends a request about it, then the recipient sees the project name | MSG-F02.T7 | API |

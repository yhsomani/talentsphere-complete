# COM-F05 Community moderation

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let communities keep their own order, with a sure path to the platform |
| Users | Owners, moderators, members, `staff_moderator` |
| User story | COM-F05.U1 As a member I report content and learn the result. <br>COM-F05.U2 As a moderator I work a queue with rules and history. <br>COM-F05.U3 As a member I appeal a local action |
| Preconditions | The community has written rules |
| Trigger | A report, an automatic flag, or a moderator's own finding |
| Main flow | 1. A member reports and chooses "breaks a community rule" or "breaks a platform rule". <br>2. A local report enters the queue; a platform report goes to TRS. <br>3. A moderator opens it and sees content, context, the rule and earlier actions here. <br>4. They choose an action and write a reason. <br>5. The person is told, with the right to appeal. <br>6. The reporter is told that it was handled |
| Alternative flows | Escalate at any time. Serious category: hidden and sent to TRS automatically. Nobody acts in 72 hours: escalated. Appeal: another moderator upholds or reverses. TRS decides differently: its decision replaces the local one |
| Result | A logged local decision or a platform case |
| Rules | COM-B13, COM-B14, COM-B15, COM-B16, COM-B17 |
| Input | Report, rule, action, reason, duration |
| Output | Queue, action log, notices |
| Permissions | `community.content.moderate`, `community.member.manage`, `community.case.escalate`; members report with `trust.report.create` |
| Validation | Reason 20 to 1,000 characters; suspension 1 to 90 days |
| Errors | "You cannot act on a report about yourself" |
| Edge cases | Two moderators act on one item: the first action stands and the second sees it. A moderator tries to act on an owner: refused, with "Escalate" offered. The content was edited after the report: the copy at report time is shown |
| Depends on | COM-F01, TRS-F02 |
| Integrations | INT-35; a report is a TRS-E01 record with a community route; consumes TRS-V01, TRS-V02 |
| Screens / Data / API | COM-S05, COM-S08 / COM-E02, COM-E08 / COM-P30, COM-P31, COM-P32, COM-P33, COM-P37, COM-P39 |

| ID | The system must |
| --- | --- |
| COM-F05.R1 | Send reports of the categories in COM-B14 to TRS within 60 seconds and hide the content until TRS decides |
| COM-F05.R2 | Escalate a local report that is open for 72 hours, once |
| COM-F05.R3 | Require a rule and a reason for each action and send both to the person |
| COM-F05.R4 | Refuse a decision by a person who is the subject, the reporter, or, for an appeal, the first decider |
| COM-F05.R5 | Never show moderators who reported an item |
| COM-F05.R6 | Limit every local action to its own community |
| COM-F05.R7 | Let TRS override a local decision and refuse a local action that contradicts it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F05.A1 | Given a report of a threat, when it is sent, then the content is hidden, a TRS case exists, and the moderator cannot close it | COM-F05.T1 | integration |
| COM-F05.A2 | Given a local report without action, when 72 hours pass, then it is escalated once | COM-F05.T2 | integration |
| COM-F05.A3 | Given a removed reply, when the author appeals, then the first moderator cannot decide the appeal | COM-F05.T3 | API |
| COM-F05.A4 | Given a moderator of community X, when they act on content of community Y, then the answer is 404 | COM-F05.T4 | security |
| COM-F05.A5 | Given two moderators act at once, when both calls end, then one action exists and the second gets 409 | COM-F05.T5 | integration |

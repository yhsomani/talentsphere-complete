# COM-F03 Questions and accepted answers

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Produce answers that others can reuse, and credit those who help |
| Users | Members, experts |
| User story | COM-F03.U1 As a member I ask a question and accept the answer that worked. <br>COM-F03.U2 As an expert I answer with sources. <br>COM-F03.U3 As a helper I let accepted answers support my skill |
| Preconditions | A space of kind `questions` |
| Trigger | "Ask a question" |
| Main flow | 1. The asker writes a question and what they tried, and names 1 to 3 skills. <br>2. Members answer and add sources. <br>3. Members vote "Useful". <br>4. The asker accepts one answer. <br>5. The answer moves to the top. <br>6. After 7 days it becomes E1 evidence if COM-B10 is met |
| Alternative flows | An expert or moderator accepts when the asker is silent for 14 days (config). Acceptance moves to a better answer. "Needs correction" with a reason. A question without an answer for 3 days is shown to experts |
| Result | A question with a marked answer, and evidence by choice |
| Rules | COM-B08, COM-B09, COM-B10, COM-B11, COM-B12 |
| Input | Question, answer, sources, vote, acceptance |
| Output | Ordered answers; mark with who accepted; evidence state for the answerer |
| Permissions | `community.thread.create` to ask, answer and vote; acceptance by the asker, or by role `expert`, `moderator` or `owner` |
| Validation | Title 15 to 150 characters; question and answer 30 to 20,000; a source has an address or citation |
| Errors | "You cannot accept your own answer to someone else's question" |
| Edge cases | Two accept at the same moment: one accepted answer, the asker's choice wins. The accepted answer is edited afterwards: "Edited after acceptance". An answer written with AI must be declared and gives no evidence |
| Depends on | COM-F02 |
| Integrations | INT-44; produces COM-V02 |
| Screens / Data / API | COM-S04, COM-S05, COM-S06 / COM-E02, COM-E04, COM-E05, COM-E06 / COM-P16, COM-P20, COM-P23, COM-P24, COM-P25, COM-P26, COM-P36 |

| ID | The system must |
| --- | --- |
| COM-F03.R1 | Keep at most one accepted answer for a question and show who accepted it |
| COM-F03.R2 | Order answers by accepted first, then useful votes, then time |
| COM-F03.R3 | Publish COM-V02 with state `accepted` only when every condition of COM-B10 and COM-B11 is met, and with state `unaccepted` when one ends |
| COM-F03.R4 | Refuse a vote on one's own content and keep one vote per person and answer |
| COM-F03.R5 | Ask for a declaration when an answer was written with AI, show it, and exclude the answer from evidence |
| COM-F03.R6 | Show the answerer which answers count as evidence and let them switch this off, which withdraws them |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F03.A1 | Given an accepted answer with a named skill and the switch on, when 7 days pass, then one E1 evidence record exists for that skill | COM-F03.T1 | integration |
| COM-F03.A2 | Given that evidence, when the acceptance is withdrawn, then the evidence is withdrawn | COM-F03.T2 | integration |
| COM-F03.A3 | Given 3 counted answers between the same two people in 90 days, when a fourth is accepted, then it shows as accepted and gives no evidence | COM-F03.T3 | unit |
| COM-F03.A4 | Given a member who is neither asker, expert nor moderator, when they accept an answer, then the answer is 403 | COM-F03.T4 | security |
| COM-F03.A5 | Given asker and expert accept different answers at once, when both calls end, then the asker's choice is the only accepted answer | COM-F03.T5 | integration |

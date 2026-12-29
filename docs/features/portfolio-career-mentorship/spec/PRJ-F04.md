# PRJ-F04 Contribution confirmation

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

First release: R1, because a confirmed contribution is one of the few proofs above E1 that a person can have before tests and certificates arrive in R2. Everything it needs is in R1 or earlier: projects, the evidence ledger, notifications, message rules and trust cases. Three later features add to it and are not needed. Portfolio pages (R2) show the confirmation; in R1 the project page and the profile show it. Checked repository signals (R2) stand beside the statement; in R1 the confirmer reads plain links. Drafts from finished milestones (PRJ-F05, R3) save typing; in R1 the person writes the statement. A confirmer is chosen by exact profile address, from accepted people on the project, or by email invitation, so no network connection (SOC, R3) is needed.

| Aspect | Specification |
| --- | --- |
| Objective | Turn "I did this" into a statement that another named person stands behind. |
| Users | Team members, clients, supervisors, instructors. |
| User story | PRJ-F04.U1 As a team member I want my lead to confirm my exact part so that employers can rely on it.<br>PRJ-F04.U2 As someone named on a project I want to refuse or correct it so that my name is not used for work I did not do.<br>PRJ-F04.U3 As a confirmer I want to suggest a better wording so that I do not have to choose between a false statement and a refusal. |
| Preconditions | A project. The statement has been accepted by the person it is about. The confirmer has an account with a verified email address or phone. |
| Trigger | "Ask someone to confirm", or a request received. |
| Main flow | 1. The person writes their role, statement, dates and up to 5 skills.<br>2. They choose a confirmer and state the relationship.<br>3. The confirmer receives a request with the exact text and the project page.<br>4. The confirmer chooses confirm, suggest a change or decline, and states how they know.<br>5. On confirmation the page shows who confirmed, the relationship and the date.<br>6. SKL records E2 for the named skills. |
| Alternative flows | A. The owner names a collaborator: the collaborator accepts, edits or refuses first.<br>B. Suggested change: the person accepts the new wording, or edits and asks again.<br>C. No answer after 30 days: the request ends quietly; one reminder is sent on day 7.<br>D. The confirmer withdraws later with a reason: evidence is withdrawn.<br>E. Dispute: a contributor or confirmer marks the statement as wrong with a reason; PRJ-B11 applies.<br>F. Confirmer without an account: an email invitation is sent; the answer counts only after sign-up. |
| Result | The contribution is `confirmed`, `declined`, `disputed` or unchanged. The project page shows the true state in words. |
| Rules | PRJ-B07, PRJ-B08, PRJ-B09, PRJ-B10, PRJ-B11 |
| Input | Person, role, statement, dates, skills, confirmer, relationship, decision, reason, basis of knowledge. |
| Output | Confirmation line, E2 evidence, notices to both sides. |
| Permissions | The person it is about asks for confirmation and withdraws. The chosen confirmer decides. The owner may name people and remove a statement from the page. Any accepted contributor or confirmer may dispute. |
| Validation | Statement 30 to 1,000 characters. Dates inside the project's dates. Reason 10 to 500 characters for a dispute. At most 10 open requests for each person (config) and 3 requests to the same confirmer in 30 days. |
| Errors | Own confirmation: "Someone else has to confirm this." Request already answered: the answer is shown. Blocked person: the request cannot be sent, and the message does not say why. |
| Edge cases | The confirmer deletes their account: the page says "Confirmed by a former member" and the confirmation no longer counts above E1. Two devices answer one request at the same time: the first answer stands. A decline is shown only to the person who asked, never to readers. |
| Depends on | PRJ-F01, SKL-F03. |
| Integrations (INT and event IDs) | INT-14, INT-35, INT-40; PRJ-V02, PRJ-V03; INT-36 |
| Screens / Data / API | PRJ-S01, PRJ-S02, PRJ-S03, PRJ-S07 / PRJ-E02 / PRJ-P26, PRJ-P27, PRJ-P28, PRJ-P29, PRJ-P30, PRJ-P31, PRJ-P32, PRJ-P33, PRJ-P34, PRJ-P52 |

| ID | The system must |
| --- | --- |
| PRJ-F04.R1 | Hide a named collaborator from everyone except the owner until that person accepts. |
| PRJ-F04.R2 | Store with a confirmation the exact text confirmed, the confirmer, the relationship, the basis and the time. |
| PRJ-F04.R3 | Refuse confirmation by the person the statement is about, on every route. |
| PRJ-F04.R4 | Publish PRJ-V02 only when the status becomes `confirmed`, and PRJ-V03 when a confirmed statement is edited, disputed, withdrawn or restricted. |
| PRJ-F04.R5 | Label mutual confirmations "Mutual" on the page and in the event payload. |
| PRJ-F04.R6 | Show a decline and its reason only to the person who asked. |
| PRJ-F04.R7 | Return a request without an answer to `accepted` after 30 days (config) with one reminder on day 7 and none later. |
| PRJ-F04.R8 | Let either side ask for staff review once 14 days have passed in dispute, and pass the statement, history and reasons to the case. |
| PRJ-F04.R9 | Send TRS a signal when one account confirms more than 20 statements in 7 days (config); never block or label the person on that basis alone. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRJ-F04.A1 | Given an accepted statement, when the lead confirms it, then the page shows the lead's name, relationship and date, and SKL holds E2 evidence for the named skills. | PRJ-F04.T1 | E2E |
| PRJ-F04.A2 | Given a person named by an owner, when they refuse, then their name is gone from the page at once and the owner sees "Not accepted". | PRJ-F04.T2 | E2E |
| PRJ-F04.A3 | Given the person the statement is about, when they call the confirm operation, then it answers 422 `rule_violated` with PRJ-B08. | PRJ-F04.T3 | security |
| PRJ-F04.A4 | Given a confirmed statement, when one word is edited, then the status is `accepted`, PRJ-V03 is published once and the evidence no longer counts. | PRJ-F04.T4 | integration |
| PRJ-F04.A5 | Given a request answered on two devices at once, when both arrive, then the first is stored and the second answers 409. | PRJ-F04.T5 | API |
| PRJ-F04.A6 | Given a confirmed statement in dispute for 14 days, when a party asks for review, then one trust case exists and the statement shows "Under discussion" without reasons to readers. | PRJ-F04.T6 | integration |
| PRJ-F04.A7 | Given a confirmer erases their account, when erasure ends, then no name remains and the evidence level is E1 at most. | PRJ-F04.T7 | integration |
| PRJ-F04.A8 | Given an open request, when the person withdraws the statement, then the request to the confirmer closes and can no longer be answered | PRJ-F04.T8 | API |

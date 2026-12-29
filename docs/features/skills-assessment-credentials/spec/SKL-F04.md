# SKL-F04 Skill endorsement by qualified peers

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let someone who saw the work confirm a skill, in a stated context |
| Users | Professionals, former managers, classmates, project partners |
| User story | SKL-F04.U1 As a professional, I want a former manager to confirm how I used a skill, so that others can trust it.<br>SKL-F04.U2 As an endorser, I want to state exactly what I saw, so that I am not vouching for more |
| Preconditions | Both accounts are active and connected. The subject lists the skill |
| Trigger | The subject asks, or the endorser offers |
| Main flow | 1. The subject picks a skill, a shared context and up to 5 people.<br>2. The endorser sees the context, chooses the relationship, the level they observed and writes one or two sentences.<br>3. The system checks SKL-B15 and shows the endorser how it will appear.<br>4. The subject accepts.<br>5. Evidence is recorded and shown with the endorser's name, relationship and context |
| Alternative flows | The endorser declines; the subject sees only "Not given". The subject declines or later removes an endorsement. The endorser withdraws and the evidence is revoked. The endorser does not hold the skill and did not supervise: the text can still be given and is stored as E1 "Peer comment" |
| Result | An endorsement with context, or nothing visible |
| Rules | SKL-B08, SKL-B09, SKL-B15 |
| Input | Skill, context reference, relationship, observed level, statement |
| Output | Endorsement card; evidence E2 or E1 |
| Permissions | Connected signed-in adults. People aged 13 to 17 cannot give or receive endorsements |
| Validation | Statement 30 to 500 characters. Not oneself. 5 requests per skill and 20 requests a week (config) |
| Errors | "Choose something you both have on your record", "You already endorsed this skill" |
| Edge cases | The endorser's account is closed: the text stays as "Former member" and drops to E1, because nobody named stands behind it. A block between the two removes the endorsement. An endorsement loop inside a small group raises a signal for TRS |
| Depends on | SKL-F03, SOC-F01 |
| Integrations | INT-40; SKL-V01, SKL-V02, SOC-V03 |
| Screens / Data / API | SKL-S05, SKL-S02 / SKL-E06, SKL-E05 / SKL-P16, SKL-P17, SKL-P18, SKL-P19 |

| ID | The system must |
| --- | --- |
| SKL-F04.R1 | Require a shared context that both records show and a relationship chosen from colleague, manager, report, teacher, classmate, client, project partner or community peer |
| SKL-F04.R2 | Set E2 only when SKL-B15 is met and E1 otherwise, and tell the endorser before sending |
| SKL-F04.R3 | Publish nothing before the subject accepts |
| SKL-F04.R4 | Revoke the evidence within 60 seconds when the endorsement is withdrawn or removed, or when either person blocks the other |
| SKL-F04.R5 | Label mutual endorsements of the same skill given within 30 days (config) and hold them at E1 |
| SKL-F04.R6 | Request endorsements and references through one request, with an optional skill tag; a tagged answer follows SKL-F04 and an untagged one PRO-F08 (GAP-525) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F04.A1 | Given a former manager in the same verified organization, when the endorsement is accepted, then E2 evidence shows name, relationship and context | SKL-F04.T1 | E2E |
| SKL-F04.A2 | Given two people endorse each other for Python within 30 days, when both are accepted, then both are E1 and labelled mutual | SKL-F04.T2 | integration |
| SKL-F04.A3 | Given no shared context, when an endorsement is submitted, then it is refused with the reason | SKL-F04.T3 | API |
| SKL-F04.A4 | Given an offered endorsement, when the subject has not accepted, then no other person can read it | SKL-F04.T4 | security |
| SKL-F04.A5 | Given a request with a skill tag, when the person answers, then the answer is stored as an endorsement once | SKL-F04.T5 | API |

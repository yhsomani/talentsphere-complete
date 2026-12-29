# FRL-F03 Proposals and selection

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let freelancers answer a brief in one shape and clients compare the answers on scope, evidence and price |
| Users | Freelancers, clients |
| User story | **FRL-F03.U1** As a freelancer, I want to propose milestones and prices, so that the contract writes itself.<br>**FRL-F03.U2** As a client, I want proposals side by side, so that I choose on more than price.<br>**FRL-F03.U3** As a freelancer, I want an answer, even when it is no |
| Preconditions | The brief is `open`; the freelancer capability is active |
| Trigger | The freelancer chooses "Write a proposal" |
| Main flow | 1. The freelancer writes how they will do the work, proposes milestones, prices and dates, and answers the client's questions.<br>2. They choose portfolio items and evidence, and see what they will receive and what the client will pay in total.<br>3. They submit.<br>4. The client reads, shortlists and compares up to four.<br>5. The client selects one; a contract draft opens.<br>6. When that contract is active, the brief is `awarded` and the client answers the others |
| Alternative flows | **Several awards:** a client may award up to the number of places in the brief.<br>**Edit:** possible until the client opens the proposal; later changes make a new version.<br>**Withdraw:** at any time before selection |
| Result | One proposal `selected`; others `not_selected` with a reason category |
| Rules | FRL-B03, FRL-B07 |
| Input | Fields of FRL-S07 |
| Output | Comparison by scope, milestones, price, dates, evidence, reviews and open questions |
| Permissions | `freelance.proposal.submit`, `freelance.proposal.read`. Proposals are never visible to other freelancers |
| Validation | Approach 100 to 5,000 characters; 1 to 20 milestones; total equals the sum of milestones; valid until 7 to 60 days ahead |
| Errors | Limit reached: "You have 20 open proposals. Withdraw one or wait for an answer" |
| Edge cases | Price above the budget is allowed and marked for the client. The brief closes while a draft is open: the draft is kept for reuse. A freelancer who is blocked by the client gets "not found". The same person cannot propose alone and as part of a team |
| Depends on | FRL-F02 |
| Integrations | INT-40; MSG context thread opens on shortlisting |
| Screens / Data / API | FRL-S06, FRL-S07, FRL-S08, FRL-S17 / FRL-E03 / FRL-P16, FRL-P17, FRL-P18, FRL-P19, FRL-P20, FRL-P21, FRL-P22 |

| ID | The system must |
| --- | --- |
| FRL-F03.R1 | store one active proposal for each freelancer and brief |
| FRL-F03.R2 | show the freelancer, before submission, the amount they will receive, tax that may be withheld, and the total that the client pays with the fee |
| FRL-F03.R3 | list proposals by time received by default, and allow sorting by price, date and rating; no computed order of people |
| FRL-F03.R4 | create a contract draft with the milestones of the selected proposal version |
| FRL-F03.R5 | tell every other proposer the result within 24 hours of the contract becoming active, with the reason category chosen by the client |
| FRL-F03.R6 | keep prices and texts of proposals from every other freelancer, before and after selection |
| FRL-F03.R7 | return the proposal to the state it had before selection when its contract is cancelled before it is active, and keep the brief open; a brief is `awarded` only when the contract is active |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F03.A1 | Given three proposals, when the client selects one, then a contract draft holds its milestones, prices and dates | FRL-F03.T1 | E2E |
| FRL-F03.A2 | Given a freelancer with 20 open proposals, when they submit another, then it is refused under FRL-B03 | FRL-F03.T2 | API |
| FRL-F03.A3 | Given a second submit of the same proposal, when it arrives with the same key, then the first result is returned | FRL-F03.T3 | API |
| FRL-F03.A4 | Given a competing freelancer, when they request the proposal list, then 404 is returned | FRL-F03.T4 | security |
| FRL-F03.A5 | Given the comparison page, when it is read by a screen reader, then each cell is announced with freelancer and criterion | FRL-F03.T5 | accessibility |
| FRL-F03.A6 | Given a selected proposal, when the contract draft is declined, then the brief is open and the proposal can be changed and selected again | FRL-F03.T6 | integration |

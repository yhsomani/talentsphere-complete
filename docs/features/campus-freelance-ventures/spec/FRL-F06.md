# FRL-F06 Work disputes

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Settle a disagreement about held money by evidence, in known time |
| Users | Freelancers, clients, `staff_trust_analyst`, `staff_finance` |
| User story | **FRL-F06.U1** As a party, I want to show my side with the contract and files in one place.<br>**FRL-F06.U2** As a party, I want to know every deadline and what happens if I miss it.<br>**FRL-F06.U3** As a trust analyst, I want the agreed criteria beside the delivery, so that I decide on facts |
| Preconditions | A milestone in `funded`, `submitted`, `changes_requested` or `accepted` (not yet released) with money held |
| Trigger | A party chooses "Open a dispute"; or no agreement on ending the contract in 14 days while money is held |
| Main flow | 1. The opener picks a reason, names the criterion or date, and proposes a result.<br>2. FRL-V04 blocks release.<br>3. The other party answers within 5 days with a proposal.<br>4. They have 7 days for talks; either may offer a split.<br>5. Without agreement a trust analyst reviews contract, deliveries, messages in the contract thread and statements.<br>6. The analyst decides: release, return or split, with reasons for each criterion.<br>7. After 7 days without a request for review, PAY carries it out |
| Alternative flows | **No answer:** straight to staff review on the evidence present.<br>**Agreement at any time:** a signed split ends it.<br>**Withdrawn:** work goes on and the due date moves by the days lost.<br>**Review:** another analyst decides once more; that decision is final on the platform. Rights outside the platform are not affected, and the page says so |
| Result | Milestone `settled` or back to `funded`; both know why |
| Rules | FRL-B15, FRL-B16, FRL-B17, FRL-B18 |
| Input | Fields of FRL-S14 and FRL-S15 |
| Output | Case timeline, evidence list, decision with reasons, amounts |
| Permissions | Parties: `freelance.dispute.create`. Staff: `freelance.dispute.decide`; money: `payments.held_fund.release` with a second person |
| Validation | Statement 100 to 5,000 characters; at most 20 files of 50 MB; one open dispute per milestone |
| Errors | After release: "This milestone is already paid. You can review the contract or contact support" |
| Edge cases | Opened one second before automatic acceptance: no release. Evidence contains another person's private data: staff can hide it from the other party with a note. A party is sanctioned during the case: it goes on. Both open at once: one case with both reasons. Opened after acceptance: the release waits; a release instruction already sent to the partner cannot be stopped, and if the partner confirms it the case closes as already paid |
| Depends on | FRL-F05, TRS-F05 |
| Integrations | INT-31, INT-35; produces FRL-V04; consumes PAY-V06 |
| Screens / Data / API | FRL-S14, FRL-S15 / FRL-E08 / FRL-P39, FRL-P40, FRL-P41, FRL-P42, FRL-P43, FRL-P44, FRL-P45, FRL-P46, FRL-P47 |

| ID | The system must |
| --- | --- |
| FRL-F06.R1 | stop automatic acceptance and release in the same transaction that opens the dispute |
| FRL-F06.R2 | show both parties each deadline with date and time zone, and remind them 48 and 24 hours before |
| FRL-F06.R3 | give the decider the signed criteria, deliveries, change rounds and dates in one view |
| FRL-F06.R4 | require a reason for each disputed criterion and amounts that add up to the held sum |
| FRL-F06.R5 | require a second staff member above the amount of FRL-B18 and a different person for a review |
| FRL-F06.R6 | carry out a result once, after agreement or after the review time has ended |
| FRL-F06.R7 | keep a dispute's existence and result out of public reviews and count only disputes decided against a party in its facts |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F06.A1 | Given a dispute opened one second before automatic acceptance, when the timer runs, then no release happens | FRL-F06.T1 | integration |
| FRL-F06.A2 | Given no answer in 5 days, when the deadline passes, then the case is in `staff_review` and no result has been set | FRL-F06.T2 | unit |
| FRL-F06.A3 | Given a decision of 60% and 40% on INR 33,333.33, when it is carried out, then the transfers and fee add up to the held amount | FRL-F06.T3 | integration |
| FRL-F06.A4 | Given the analyst who decided, when they open the review, then they cannot decide it | FRL-F06.T4 | security |
| FRL-F06.A5 | Given a party proposes a split and the other signs, when it is recorded, then the case is `agreed` and staff review stops | FRL-F06.T5 | E2E |
| FRL-F06.A6 | Given an amount of INR 50,001, when one analyst decides, then nothing is carried out until a second approves | FRL-F06.T6 | API |
| FRL-F06.A7 | Given an accepted milestone whose release is not yet sent, when the freelancer opens a dispute, then it is opened and no release is sent until it ends. | FRL-F06.T7 | integration |

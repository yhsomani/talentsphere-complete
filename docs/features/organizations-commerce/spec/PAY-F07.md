# PAY-F07 Held funds and milestone release

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

FRL decides when work is accepted or a dispute is settled. PAY only carries out that decision with the licensed partner and records it.

| Aspect | Specification |
| --- | --- |
| Objective | A freelancer starts knowing that the money is there; a client pays out only for accepted work |
| Users | Clients, freelancers, `staff_finance` |
| User story | **PAY-F07.U1** As a client I want to secure the first milestone. **PAY-F07.U2** As a freelancer I want to see that the money is secured before I start. **PAY-F07.U3** As finance staff I want to carry out a dispute decision exactly |
| Preconditions | Active contract (FRL-V01); freelancer's seller account active; partner offers holding in both parties' countries |
| Trigger | FRL-V01; client chooses "Secure milestone"; FRL-V02; dispute decision |
| Main flow | 1. Contract becomes active; PAY prepares a held fund per milestone<br>2. Client sees the milestone amount, TalentSphere's fee on top and tax, and pays the total into the partner's hold<br>3. Partner confirms; PAY publishes PAY-V05; the freelancer sees "Secured"<br>4. Client accepts, or the contract's review time passes; FRL-V02<br>5. PAY tells the partner to release; partner confirms; PAY-V06; the earning becomes payable without a further hold |
| Alternative flows | **Dispute:** hold is frozen on FRL-V04; the decision gives amounts for each side that add up to the held amount. **Bank dispute:** the fund is frozen and nothing leaves it while the bank decides; lost returns it, won makes it `secured` again, and both parties are told each time. **Contract ends before work:** money returns to the client. **Partner's maximum holding time is near:** both parties and finance are told 14 days before; they release, return or open a dispute |
| Result | Money released, returned or split; both sides see the same state |
| Rules | PAY-B03, PAY-B22, PAY-B24, PAY-B34 |
| Input | Milestone amount, payment, release or return instruction |
| Output | Held fund state, receipt, earning |
| Permissions | Parties of the contract; `payments.held_fund.release` for staff after a decision, with a second person |
| Validation | Amount equals the milestone; one held fund per milestone; split adds up exactly |
| Errors | "The release has been accepted by the payment partner and is on its way. This can take up to 1 working day." |
| Edge cases | Acceptance and dispute in the same minute: the first recorded by FRL wins. Partner does not answer a release: state stays `secured` with "release on its way"; it is asked again, never sent as a second instruction with another key. Client's card payment is disputed after release: PAY-F08 applies. No partner in the country: protected payment is not offered and the contract says so before signing |
| Depends on | PAY-F06 |
| Integrations | INT-31, INT-49, PAY-V05, PAY-V06; consumes FRL-V01, FRL-V02, FRL-V04 |
| Screens / Data / API | PAY-S13, PAY-S16 / PAY-E16, PAY-E11 / PAY-P50, PAY-P51, PAY-P52 |

| ID | The system must |
| --- | --- |
| PAY-F07.R1 | Show "Secured" only after the partner's signed confirmation for the full amount |
| PAY-F07.R2 | Send each release, return or split with one stable key, so that a repeat moves no money twice |
| PAY-F07.R3 | Refuse a release while the fund is `frozen`, except by a recorded dispute decision; while a bank dispute is open nothing leaves it |
| PAY-F07.R4 | Mirror each hold in the ledger as held money and never as revenue or own cash |
| PAY-F07.R5 | Compare the mirror with the partner's balance per fund every day |
| PAY-F07.R6 | Carry out a dispute decision within 1 working day and require a second person |
| PAY-F07.R7 | End a bank-dispute freeze by the bank result (lost: `returned`; won: `secured`, or `frozen` while a work dispute is open), tell FRL, and tell both parties when the freeze starts and when it ends (pending finance and counsel confirmation) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F07.A1 | Given a secured milestone, when the client accepts, then the release is sent once and both sides see it as released after the partner confirms | PAY-F07.T1 | E2E |
| PAY-F07.A2 | Given FRL-V02 delivered 3 times, when processed, then one release exists | PAY-F07.T2 | integration |
| PAY-F07.A3 | Given a frozen fund, when the client tries to get the money back, then it is refused with the dispute as reason | PAY-F07.T3 | API |
| PAY-F07.A4 | Given a split of 60 and 40 percent of 999.99, when carried out, then the parts add up to 999.99 | PAY-F07.T4 | unit |
| PAY-F07.A5 | Given a partner balance that differs from the mirror, when the daily check runs, then an exception is open and further releases of that fund wait | PAY-F07.T5 | integration |
| PAY-F07.A6 | Given a fund frozen only by a bank dispute, when the bank dispute is won, then the fund is `secured` and both parties are told. | PAY-F07.T6 | integration |

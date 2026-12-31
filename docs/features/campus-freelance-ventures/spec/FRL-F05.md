# FRL-F05 Protected payment

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Make sure that the money exists before work starts and moves only by acceptance, agreement or decision |
| Users | Freelancers, clients, `billing_manager` of a client organization, `staff_finance` |
| User story | **FRL-F05.U1** As a freelancer, I want to see that the money is secured before I start.<br>**FRL-F05.U2** As a client, I want to release money only for work I accepted.<br>**FRL-F05.U3** As either party, I want a warning before I pay or work outside the protection |
| Preconditions | Active contract; the client passed FRL-B02; the freelancer's seller account is usable |
| Trigger | The client chooses "Secure milestone" |
| Main flow | 1. The client sees amount, fee, tax lines, who holds the money and when it is released.<br>2. PAY takes the payment through the licensed partner.<br>3. PAY-V05 arrives; the milestone is `funded` and the freelancer is told to start.<br>4. Acceptance publishes FRL-V02.<br>5. PAY releases and splits; PAY-V06 arrives; the milestone is `released`.<br>6. PAY issues the invoices and tax documents |
| Alternative flows | **Several milestones:** the client may secure up to three at once.<br>**Payment fails:** the milestone returns to `planned`, with the reason and another method.<br>**Holding limit near:** 14 days before the partner's limit both are told and may agree to release or return. The limit cannot be extended. Without agreement, accepted work is released (FRL-B10, FRL-B11); otherwise a dispute opens before the limit and staff decide (FRL-F04).<br>**Split or return:** by agreement or decision, carried out by PAY.<br>**Payout blocked:** the money stays held and the freelancer sees the exact step |
| Result | Money secured, released, returned or split, always with a visible state |
| Rules | FRL-B02, FRL-B07, FRL-B08, FRL-B15, FRL-B20, FRL-B23 |
| Input | Payment method in PAY's checkout; no card or bank data reaches FRL |
| Output | "INR 40,000 secured with (partner) on 2027-02-03"; statement for each milestone |
| Permissions | Secure: client with `freelance.milestone.secure` (held by `billing_manager`, which cannot accept work or release money). State: both parties |
| Validation | Amount equals the milestone price plus the shown lines; currency equals the contract currency |
| Errors | "The payment was not completed. No money was taken" or "We are waiting for the bank. Don't pay again" |
| Edge cases | Card dispute while money is held: PAY freezes it, the milestone shows "Bank review" and automatic acceptance stops. If the bank dispute is won, the fund is secured again and a waiting acceptance period starts again with new reminders; if lost, the money goes back to the client, the milestone is `settled` and any work dispute on it is closed; both are told (PAY-B27). The partner is down: securing is queued only by the client's own retry; releases retry by themselves. A freelancer delivers before funding: delivery is possible as a draft and the warning of FRL-B08 is shown |
| Depends on | FRL-F04, PAY-F07 |
| Integrations | INT-31, INT-49; consumes PAY-V05, PAY-V06; produces FRL-V02 |
| Screens / Data / API | FRL-S10, FRL-S12, FRL-S13, FRL-S17 / FRL-E05, PAY-E16 / FRL-P33, FRL-P34, FRL-P54 |

| ID | The system must |
| --- | --- |
| FRL-F05.R1 | show "Money secured" only after PAY-V05, never after a browser return |
| FRL-F05.R2 | request release once for each accepted milestone, with the milestone ID as natural key |
| FRL-F05.R3 | name the licensed partner that holds the money, and never describe the platform as the holder |
| FRL-F05.R4 | show both parties the same amounts: milestone price, client fee on top, tax lines, payout and expected date |
| FRL-F05.R5 | show the outside-payment warning in the contract thread when text or an image caption proposes it, at most once a day for each thread, and let the reader report it |
| FRL-F05.R6 | refuse signing off a split whose parts do not add up to the held amount in minor units |
| FRL-F05.R7 | let a freelancer export yearly days with an open contract and payout totals |
| FRL-F05.R8 | never renew or extend a hold; before the partner's limit, release accepted money, carry out an agreed release or return, or open a dispute that staff decide before the limit |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F05.A1 | Given a planned milestone, when the partner confirms the payment, then both see "Money secured" and the freelancer is told to start | FRL-F05.T1 | E2E |
| FRL-F05.A2 | Given the browser returns with success and no PAY-V05 has come, when the page loads, then it says that confirmation is awaited | FRL-F05.T2 | integration |
| FRL-F05.A3 | Given acceptance is sent twice, when PAY handles both, then one release is made | FRL-F05.T3 | integration |
| FRL-F05.A4 | Given a held milestone price of INR 40,000.00 and an agreed split of 25,000.00 and 15,000.01, when it is signed, then it is refused | FRL-F05.T4 | unit |
| FRL-F05.A5 | Given a message "pay me directly", when it is shown, then the warning appears and the message is delivered | FRL-F05.T5 | integration |
| FRL-F05.A6 | Given a person who is not a party, when they request the milestone's money state, then 404 is returned | FRL-F05.T6 | security |
| FRL-F05.A7 | Given held money 14 days before the partner's limit, no agreement and no acceptance, when the time to open passes, then a dispute exists for staff and no action offers to renew | FRL-F05.T7 | integration |

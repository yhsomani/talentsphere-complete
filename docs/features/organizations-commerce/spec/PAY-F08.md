# PAY-F08 Refunds, disputes and chargebacks

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Money goes back fairly and quickly, and everyone's share is corrected |
| Users | Buyers, sellers, `staff_support`, `staff_finance` |
| User story | **PAY-F08.U1** As a buyer I want to know before asking whether I will get a refund. **PAY-F08.U2** As finance staff I want to answer a chargeback before the deadline. **PAY-F08.U3** As a seller I want to see why money was taken back |
| Preconditions | A paid order |
| Trigger | "Ask for a refund"; cancellation event (EVT-V05, MNT-V03); withdrawn course; dispute message from the partner |
| Main flow | 1. Buyer chooses a line; system shows the rule, the use so far and the amount<br>2. Buyer chooses a reason and confirms<br>3. Rule met: approved at once. Rule not met: buyer can explain and staff decide within 3 working days (config)<br>4. System sends the refund to the partner, posts the reversal and ends the access<br>5. Buyer sees each step and the expected bank time |
| Alternative flows | **Partial:** amount or units, by finance or by rule. **Cancelled event or session:** refund starts without a request. **Bank refuses the refund:** finance asks for another account in the buyer's name. **Chargeback:** share is frozen, evidence is collected (order, access record, terms shown, messages with staff), a person reviews and sends it before the deadline; the result is posted. **Declined:** reason, and a way to complain through TRS-F05 |
| Result | Refund `succeeded`, reversal posted, access ended, PAY-V02 |
| Rules | PAY-B23, PAY-B24, PAY-B25, PAY-B26, PAY-B27, PAY-B34 |
| Input | Order line, reason, explanation, amount for staff |
| Output | Decision with rule, timeline, credit note |
| Permissions | `payments.refund.request`; staff: `payments.refund.approve`, `payments.dispute.manage`, `payments.order.read` |
| Validation | Amount above 0 and up to what is left; explanation 10 to 1,000 characters when the rule is not met |
| Errors | "You opened 45% of this course. The rule allows up to 30%. You can still ask, and a person will look at it." |
| Edge cases | Two refund requests at once: one is taken. Refund asked while a chargeback is open: refused with an explanation. Partner reports the refund as failed after success: state returns to `failed`, access is not given back automatically, finance decides. Order with a grant: the sponsor's part returns to the grant, not to the buyer. Many refunds by one person: a risk signal for review, never automatic refusal of a rule that is met |
| Depends on | PAY-F02 |
| Integrations | INT-28, INT-29, INT-30, INT-49, PAY-V02; consumes EVT-V05, MNT-V03 |
| Screens / Data / API | PAY-S04, PAY-S05, PAY-S16 / PAY-E13, PAY-E14 / PAY-P53, PAY-P54, PAY-P55, PAY-P56, PAY-P57, PAY-P58, PAY-P59 |

| ID | The system must |
| --- | --- |
| PAY-F08.R1 | Show rule, result and amount before the buyer sends the request |
| PAY-F08.R2 | Approve without a person when the rule is met, and send the refund to the partner within 1 hour |
| PAY-F08.R3 | Keep refunded plus disputed plus credited amounts at or below the paid amount (a credit note replaced by a corrected document does not count), under concurrent requests |
| PAY-F08.R4 | Reverse earning, commission, tax and withholding in proportion, with rounding differences on the platform's share |
| PAY-F08.R5 | Publish PAY-V02 when the partner accepts the refund, so that access ends at that time and not on request |
| PAY-F08.R6 | Require a second person for refunds outside the rule above INR 5,000 (config) |
| PAY-F08.R7 | Freeze the seller's share when a dispute opens, warn finance 7 and 2 days before the deadline, and post won or lost |
| PAY-F08.R8 | Refund all paid tickets of a cancelled event within 24 hours without requests (target for up to 10,000 tickets) |
| PAY-F08.R9 | Tell the seller about each reversal with order, reason group and amount, without the buyer's explanation |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F08.A1 | Given a course bought 5 days ago with 10% opened, when a refund is asked, then it is approved at once and access ends when the partner accepts it | PAY-F08.T1 | E2E |
| PAY-F08.A2 | Given a 40% partial refund of 1,180.00, when posted, then 472.00 is reversed in the same proportion on every account | PAY-F08.T2 | unit |
| PAY-F08.A3 | Given two full refund requests at the same moment, when processed, then one refund exists | PAY-F08.T3 | integration |
| PAY-F08.A4 | Given an open chargeback, when staff start a refund for the payment, then it is refused | PAY-F08.T4 | API |
| PAY-F08.A5 | Given a lost chargeback after payout, when posted, then the seller balance is reduced and the ledger balances | PAY-F08.T5 | integration |
| PAY-F08.A6 | Given a learner with a certificate, when the payment is lost in a dispute, then access to the course ends and the certificate stays valid | PAY-F08.T6 | integration |
| PAY-F08.A7 | Given a staff member who created an exception refund above the limit, when they approve it, then it is refused | PAY-F08.T7 | security |

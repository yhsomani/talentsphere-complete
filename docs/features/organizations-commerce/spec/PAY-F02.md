# PAY-F02 Checkout and orders

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | A buyer pays once, knows the full price first, and gets access without doubt |
| Users | Adults buying for themselves; members with the right to buy for an organization |
| User story | **PAY-F02.U1** As a buyer I want to see the total before I pay. **PAY-F02.U2** As a buyer whose connection dropped I want to know whether I paid. **PAY-F02.U3** As a buyer I want all my orders in one place |
| Preconditions | Adult account; product on sale in the buyer's country |
| Trigger | "Buy", "Book" or "Upgrade" in another domain |
| Main flow | 1. The owning domain asks PAY for an order with product and subject<br>2. System checks that the subject can still be bought, applies price, discount and tax and holds the price<br>3. Buyer checks lines, billing country, refund rule and total<br>4. Buyer pays in the partner's hosted form by UPI, card, net banking or wallet, as offered in the country<br>5. The partner sends a signed message; the attempt becomes `succeeded`, the order `paid`, the ledger entry is posted and access is granted in one transaction<br>6. Buyer sees the result, the next step and the receipt |
| Alternative flows | **Total is zero:** no payment form, order becomes `paid`. **Payment refused:** plain reason, other method, same order. **No answer:** state "We are checking your payment", no second payment is asked for; the system asks the partner by itself. **Paid after expiry:** access is granted if the item is still available at that price, otherwise refunded in full. **Paid twice:** the second payment is refunded automatically. **Organization purchase:** see PAY-F05 |
| Result | Order `paid`, entitlement or enrolment, ledger entry, receipt |
| Rules | PAY-B02, PAY-B03, PAY-B04, PAY-B05, PAY-B16, PAY-B33 |
| Input | Product, subject, quantity, code, billing name and address where the law asks, tax number |
| Output | Order, payment state, receipt |
| Permissions | `payments.order.create` |
| Validation | Quantity 1 to 500; at most 20 lines, one currency per order; tax number checked by format |
| Errors | "Your bank did not approve this payment. You have not been charged. Try again or choose another method." |
| Edge cases | Seat or slot taken while paying: the owning domain holds it, and the order expires with that hold. Browser closed after paying: access still arrives. Two tabs: same order is reopened. Message arrives before the browser returns: the return page reads the state from the server. Buyer already has the course: order refused with a link to it |
| Depends on | PAY-F01 |
| Integrations | INT-28, INT-29, INT-30, INT-49, PAY-V01; EVT-V02, MNT-V01 confirm subjects |
| Screens / Data / API | PAY-S02, PAY-S03, PAY-S04 / PAY-E04, PAY-E05, PAY-E06, PAY-E21 / PAY-P08, PAY-P09, PAY-P10, PAY-P11, PAY-P12, PAY-P72 |

| ID | The system must |
| --- | --- |
| PAY-F02.R1 | Compute all amounts on the server in minor units, rounding half up per line and tax component, and ignore amounts sent by the client |
| PAY-F02.R2 | Show item price, discount, each tax, total, renewal date and refund rule on one screen before the pay button |
| PAY-F02.R3 | Allow at most one `processing` attempt per order |
| PAY-F02.R4 | Mark the order paid, post the ledger entry, create the entitlement and write PAY-V01 in one transaction |
| PAY-F02.R5 | Ask the partner for the state of every attempt without an answer after 1, 5, 15 and 60 minutes, then daily for 5 days, and give an attempt still without an answer to finance |
| PAY-F02.R6 | Refund automatically within 1 hour a payment that cannot be matched to a deliverable order |
| PAY-F02.R7 | Never receive, log or store card numbers or security codes; the payment form is loaded from the partner |
| PAY-F02.R8 | Reach access within 10 seconds of the partner's message at the 95th percentile (target) |
| PAY-F02.R9 | Refuse checkout for accounts under 18 and say that a guardian can buy it from their own account, without showing a payment form |
| PAY-F02.R10 | Accept a beneficiary only under PAY-B38, checked on the server when the order is created and again at payment. A guardian picks the teen from the list of active links (IDN-P65) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F02.A1 | Given a course, when payment is confirmed, then the order is paid, the learner is enrolled once and the ledger balances | PAY-F02.T1 | E2E |
| PAY-F02.A2 | Given the browser returns with "success" but no signed message exists, when the result page opens, then no access is given and it says that the payment is being checked | PAY-F02.T2 | security |
| PAY-F02.A3 | Given the same success message delivered 5 times, when processed, then one ledger entry and one entitlement exist | PAY-F02.T3 | integration |
| PAY-F02.A4 | Given "failed" arrives after "succeeded", when processed, then the order stays paid | PAY-F02.T4 | integration |
| PAY-F02.A5 | Given two attempts that both succeed, when the second is confirmed, then it is refunded and the buyer is told | PAY-F02.T5 | integration |
| PAY-F02.A6 | Given a request with a lower amount in the body, when sent, then it is refused as an unknown field | PAY-F02.T6 | security |
| PAY-F02.A7 | Given only a keyboard and a screen reader, when a buyer pays, then every step including errors can be completed | PAY-F02.T7 | accessibility |
| PAY-F02.A8 | Given a buyer with no guardian link to an account, when an order names it as beneficiary, then it is refused with `beneficiary_not_allowed`, the same as for an unknown ID | PAY-F02.T8 | security |

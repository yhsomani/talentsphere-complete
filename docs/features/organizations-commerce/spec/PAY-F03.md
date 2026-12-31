# PAY-F03 Discounts, coupons and grants

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

A discount lowers a price. A grant is money or places that a sponsor gives to named or eligible people. LRN-F20 decides who gets course aid; PAY makes the grant valid at checkout.

| Aspect | Specification |
| --- | --- |
| Objective | Price reductions are controlled, honest and paid for by a known party |
| Users | Sellers, `staff_finance`, sponsors, buyers |
| User story | **PAY-F03.U1** As an instructor I want a code for 50 people until Friday. **PAY-F03.U2** As a sponsor I want to fund 200 places and see how many are used. **PAY-F03.U3** As a buyer I want to know why a code does not work |
| Preconditions | Seller account active for seller codes; paid or approved funding for grants |
| Trigger | "New code"; "Fund places"; entering a code |
| Main flow | 1. Creator sets kind, value, products, limit in total and per person, dates<br>2. System shows the result on a real price, including the seller's earning<br>3. Code becomes active on its date<br>4. Buyer enters the code; system checks and shows the new total<br>5. A use is reserved while paying and counted when paid |
| Alternative flows | **Pause or end:** no new uses; held orders finish. **Grant:** sponsor buys an amount or a number of places; people qualify by list, institution batch or aid award; each use reduces the grant. **Unused grant:** returned to the sponsor or extended, by the contract |
| Result | Lower price with a known funder; usage report |
| Rules | PAY-B06, PAY-B07, PAY-B08, PAY-B34 |
| Input | Kind (percent, amount, free, grant), value, scope, limits, dates |
| Output | Code, uses, remaining amount |
| Permissions | `payments.discount.manage`; platform-funded codes above the limit need a second person |
| Validation | Percent 1 to 100; code 4 to 24 letters and digits, not case-sensitive; end at most 12 months after start; total uses 1 to 100,000 |
| Errors | "This code ended on 2027-03-01." "This code is for another course." "You have already used this code." |
| Edge cases | Last use claimed by two buyers: one gets it, the other sees that the code is used up. Refund: the use is given back while the code is active. Buying one's own course with a code: refused. Guessing codes: limited to 10 tries per hour. Sponsor sees numbers, and names only of people who agreed |
| Depends on | PAY-F02 |
| Integrations | INT-28; LRN-F20 reads grants |
| Screens / Data / API | PAY-S02, PAY-S12, PAY-S15 / PAY-E03 / PAY-P13, PAY-P14, PAY-P15, PAY-P16, PAY-P17, PAY-P18, PAY-P19, PAY-P20, PAY-P73, PAY-P74 |

| ID | The system must |
| --- | --- |
| PAY-F03.R1 | Apply coupon first and grant second, at most one of each per line, never below zero |
| PAY-F03.R2 | Reserve a use for the life of the order and release it on expiry, cancellation or full refund |
| PAY-F03.R3 | Never exceed total or per-person limits under concurrent checkouts |
| PAY-F03.R4 | Record the funder on the order line and compute commission by PAY-B07 |
| PAY-F03.R5 | Return a specific reason for a refused code, except that an unknown and a private code give the same answer |
| PAY-F03.R6 | Stop a grant when its balance is used, and tell the sponsor at 80% and 100% |
| PAY-F03.R7 | Let finance pause, resume, end or extend a platform code, and the sponsor or finance do the same for a grant, with a reason; an end date stays within 12 months of the start; a second person approves resuming or extending a platform-funded one above the limit; orders already holding a use finish |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F03.A1 | Given a price of 1,000.00, a 20% seller code and a grant of 500.00, when applied, then the buyer pays 300.00 before tax and commission is computed on 800.00 | PAY-F03.T1 | unit |
| PAY-F03.A2 | Given one use left and 20 checkouts at once, when all apply the code, then one succeeds | PAY-F03.T2 | integration |
| PAY-F03.A3 | Given an expired order, when 30 minutes have passed, then its reserved use is free again | PAY-F03.T3 | integration |
| PAY-F03.A4 | Given 11 wrong codes in an hour, when the next is tried, then the answer is 429 | PAY-F03.T4 | security |
| PAY-F03.A5 | Given a paused grant, when a buyer applies it, then it is refused, and when it is resumed, then it applies again | PAY-F03.T5 | integration |
| PAY-F03.A6 | Given an ended grant, when someone extends it, then it is refused | PAY-F03.T6 | API |

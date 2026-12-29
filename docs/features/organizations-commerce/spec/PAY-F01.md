# PAY-F01 Product and price catalogue

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Finance can change what is sold and for how much without a release, and every past price stays explainable |
| Users | `staff_finance`; buyers see the result |
| User story | **PAY-F01.U1** As finance staff I want to plan a price from a date. **PAY-F01.U2** As a second approver I want to see exactly what changes and for whom. **PAY-F01.U3** As a visitor I want to compare plans honestly |
| Preconditions | Staff session with step-up; tax category approved |
| Trigger | "New product" or "New price"; opening `/pricing` |
| Main flow | 1. Staff drafts a product: kind, name, what it grants, tax category, refund rule<br>2. Staff drafts a price: amount, currency, country group, billing period, start date, who it applies to<br>3. System shows a comparison with the current price and the number of affected subscribers<br>4. A second person approves<br>5. On the start date the new price becomes active and the old one is retired<br>6. The pricing page shows it |
| Alternative flows | **Renewal at a new price:** existing subscribers keep the old price until they were told at least 30 days before (config) and the next period starts. **Withdraw:** a scheduled price can be withdrawn; an active one can only be replaced or retired. **Seller prices:** course, session, event ticket and paid community prices are set by the seller in the owning domain and become prices of kind `seller` without staff approval, inside the limits set by finance |
| Result | Dated price versions; PAY-V03 when an entitlement definition changes |
| Rules | PAY-B01, PAY-B02, PAY-B08, PAY-B34, PAY-B37 |
| Input | Product, entitlement values, price fields |
| Output | Catalogue, public plans, change record |
| Permissions | `payments.product.manage`, `payments.price.publish` (reason and second person) |
| Validation | Amount from 0 in minor units; one active price per product, country group, period and segment at any time; start at least 1 hour ahead; tax category required |
| Errors | "This price overlaps with version 4 from 2027-04-01. Change the start date or replace that version." |
| Edge cases | Buyer is in checkout when the price changes: the held price is valid until the order expires. Country without a price: product is shown as "Not available in your country yet". Approver edits: not possible, they send it back. A plan that stops being sold keeps running for current subscribers |
| Depends on | TRS-F07 |
| Integrations | INT-39, TRS-V03, PAY-V03 |
| Screens / Data / API | PAY-S01, PAY-S14 / PAY-E01, PAY-E02 / PAY-P01, PAY-P02, PAY-P03, PAY-P04, PAY-P05, PAY-P06, PAY-P07 |

| ID | The system must |
| --- | --- |
| PAY-F01.R1 | Keep each price as an immutable version with validity, country group, currency, period and segment |
| PAY-F01.R2 | Refuse two versions of the same key whose validity overlaps |
| PAY-F01.R3 | Require approval by a second person who did not draft or edit the version |
| PAY-F01.R4 | Compute for any past date the price, tax rule and entitlements that were valid then |
| PAY-F01.R5 | Refuse products whose grant list contains a key marked `never_sold` (PAY-B37) |
| PAY-F01.R6 | Show on the pricing page the same amounts as checkout, with tax shown according to the country's rule |
| PAY-F01.R7 | Keep the old price for a running subscription until notice was given and the next period starts |
| PAY-F01.R8 | Let a seller mark a course as purchasable by organizations with a seat price and licence terms that define ORG-F08 course licences (GAP-508) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F01.A1 | Given a price approved for 1 April, when a quote is made on 31 March and on 1 April, then each has the price valid that day | PAY-F01.T1 | unit |
| PAY-F01.A2 | Given the author of a price, when they approve it, then the answer is 403 | PAY-F01.T2 | security |
| PAY-F01.A3 | Given an active version, when any field is changed by any route, then it is refused | PAY-F01.T3 | API |
| PAY-F01.A4 | Given two overlapping drafts approved at the same time, when both commit, then one fails | PAY-F01.T4 | integration |
| PAY-F01.A5 | Given a product that grants a verified badge, when it is saved, then it is refused with PAY-B37 | PAY-F01.T5 | unit |
| PAY-F01.A6 | Given a course not marked purchasable, when an organization tries to buy seats, then the purchase is refused | PAY-F01.T6 | API |

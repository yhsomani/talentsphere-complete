# PAY-F05 Organization billing

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | An organization can buy the way organizations buy: seats, approval, purchase orders, one invoice, cost centres |
| Users | `billing_manager`, `org_owner`, `learning_admin` (seats), `staff_finance` |
| User story | **PAY-F05.U1** As a billing manager I want to add 20 seats and pay by invoice. **PAY-F05.U2** As a finance department we want our purchase order number on the invoice. **PAY-F05.U3** As a learning lead I want to move a seat to someone else |
| Preconditions | Verified organization; billing details complete; for credit: approved terms |
| Trigger | "Billing"; seat shortage in another feature; contract signed |
| Main flow | 1. Billing manager enters legal billing name, address, tax number and billing contacts<br>2. Chooses plan and seats, or accepts a quote prepared by staff<br>3. If the organization's rule asks for approval, a second member approves<br>4. Pays at once, or by invoice with a purchase order number<br>5. Seats are given by name, by unit or on joining<br>6. Spend is shown by cost centre |
| Alternative flows | **Credit terms:** the organization applies; finance decides limit and days (30 by default, config). **Add seats:** charged for the remaining period, starts at once. **Remove seats:** from the next period; seats in use must be freed first. **Bank transfer:** matched by reference; an unmatched transfer goes to a work list. **Customer deducts tax:** the invoice accepts the net amount plus the certificate |
| Result | Active seats, invoice, spend report |
| Rules | PAY-B12, PAY-B34, PAY-B35, PAY-B36 |
| Input | Billing details, seats, purchase order number, cost centre split, contacts |
| Output | Quote, invoice, seat list, usage report |
| Permissions | `payments.billing.read`, `payments.billing.manage` with step-up, `payments.seat.assign`; `payments.credit.decide` for staff |
| Validation | Purchase order number up to 40 characters; cost centre split adds up to 100%; seats 1 to 50,000; at least one billing contact |
| Errors | "This order is above your open credit of {amount}. Pay now or ask for a higher limit." |
| Edge cases | Last seat given to two people at once: one succeeds. Member leaves: seat is free at once and the learner keeps finished work. Purchase order limit reached: next invoice waits for a new number and the contact is told 14 days before. Overdue: messages on day 1, 7, 14 and 30, then PAY-B36. Organization closes: unused prepaid months are credited only if the contract says so |
| Depends on | PAY-F04, ORG-F02 |
| Integrations | INT-27, INT-39, INT-40, PAY-V03; consumes ORG-V03, ORG-V02 |
| Screens / Data / API | PAY-S07, PAY-S08, PAY-S09, PAY-S19 / PAY-E07, PAY-E08, PAY-E15, PAY-E19 / PAY-P29, PAY-P30, PAY-P31, PAY-P32, PAY-P33, PAY-P34, PAY-P35, PAY-P36, PAY-P75 |

| ID | The system must |
| --- | --- |
| PAY-F05.R1 | Never give more seats than bought, also under concurrent requests |
| PAY-F05.R2 | Free a seat within 60 seconds after ORG-V03 reports that the membership ended |
| PAY-F05.R3 | Print the purchase order number, tax number and cost centres on the invoice |
| PAY-F05.R4 | Refuse an order on account when open invoices plus the order exceed the approved limit |
| PAY-F05.R5 | Show spend by cost centre, unit and product for any period up to 24 months |
| PAY-F05.R6 | Send reminders on days 1, 7, 14 and 30 after the due date, block new purchases on day 30, and apply free limits on day 60, without stopping work in progress |
| PAY-F05.R7 | Match incoming transfers by reference and amount, and place the others on a work list within 1 working day |
| PAY-F05.R8 | Let finance write off an overdue invoice only with a reason, evidence and a second person, and keep the invoice and the written-off amount visible (pending finance confirmation) |
| PAY-F05.R9 | Let a billing manager accept a quote until its validity date, once, as an order with the quoted lines and prices; refuse an expired, accepted or replaced quote |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F05.A1 | Given 10 seats with 9 used, when 3 people are given a seat at once, then one succeeds and two get 402 | PAY-F05.T1 | integration |
| PAY-F05.A2 | Given approved terms of 30 days, when an order is placed on account, then access starts and an invoice with the purchase order number is issued | PAY-F05.T2 | E2E |
| PAY-F05.A3 | Given an invoice 60 days overdue, when an interview is running, then it goes on, and a new job post is limited by the free plan | PAY-F05.T3 | integration |
| PAY-F05.A4 | Given a `recruiter`, when they open invoices, then the answer is 403 | PAY-F05.T4 | security |
| PAY-F05.A5 | Given an application for credit, when the same staff member prepares and approves it above the limit, then it is refused | PAY-F05.T5 | security |
| PAY-F05.A6 | Given an overdue invoice, when one person writes it off alone, then it stays `overdue`. | PAY-F05.T6 | security |
| PAY-F05.A7 | Given a quote past its validity date, when it is accepted, then the answer is `quote_expired` and no order exists | PAY-F05.T7 | API |
| PAY-F05.A8 | Given two acceptances of one quote at once, when both run, then one order exists | PAY-F05.T8 | integration |

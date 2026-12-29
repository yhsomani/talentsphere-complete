# PAY-F04 Subscriptions and entitlements

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | People and organizations get exactly what their plan says, can change it any time, and are never surprised by a charge |
| Users | Individuals, `org_owner`, `billing_manager` |
| User story | **PAY-F04.U1** As a person I want to try a plan without giving a card. **PAY-F04.U2** As a subscriber I want to be told before I am charged. **PAY-F04.U3** As a subscriber I want to cancel in a minute. **PAY-F04.U4** As an organization I want to upgrade in the middle of a month and pay only the difference |
| Preconditions | Plan on sale in the country; for a paid period, a payment method that allows recurring debits or payment by request |
| Trigger | "Choose plan", "Change plan", "Cancel plan"; renewal date |
| Main flow | 1. Buyer compares plans and chooses one and a period<br>2. Buyer starts a trial or pays at checkout and approves the recurring debit with the bank<br>3. System creates subscription and entitlements; limits change everywhere<br>4. System announces each renewal, charges, issues the invoice and extends the period<br>5. Buyer can see use against each limit at any time |
| Alternative flows | **Upgrade:** preview shows credit for unused time, charge today and next renewal; starts at once. **Downgrade:** takes effect at period end; screen lists what will be above the new limits. **Cancel:** two steps, access to period end, can be taken back until then. **Failed charge:** retry on day 1, 3, 7 and 14, message each time with a payment link; the subscriber can pay by another method. **Debit approval withdrawn at the bank:** treated as "pay by request", not as cancellation; the buyer is asked. **Amount above the debit limit:** payment request 7 days before the date |
| Result | Current subscription, entitlements, PAY-V03 |
| Rules | PAY-B09, PAY-B10, PAY-B11, PAY-B12, PAY-B13, PAY-B14, PAY-B15, PAY-B16 |
| Input | Plan, period, quantity, payment method |
| Output | Subscription, next charge, usage |
| Permissions | `payments.subscription.manage`; `payments.billing.read` to see an organization's plan |
| Validation | One subscription per plan family and holder; quantity at least the seats in use, unless seats are freed first |
| Errors | "Your plan allows 3 active jobs. Close one or change the plan." with both actions |
| Edge cases | Two people change the organization's plan at once: 412 for the second. Renewal and cancellation in the same minute: a cancellation recorded before the charge is created wins; if the charge already went out, it is refunded. Free feature later moves to a plan: current users keep it for 12 months (config). Account erasure: subscription ends, no further charge. Clock: periods end at 23:59:59 in the billing time zone; a plan started on the 31st renews on the last day of a shorter month |
| Depends on | PAY-F01 |
| Integrations | INT-39, INT-49, INT-40, PAY-V03, PAY-V01 |
| Screens / Data / API | PAY-S01, PAY-S06, PAY-S07 / PAY-E07, PAY-E08 / PAY-P21, PAY-P22, PAY-P23, PAY-P24, PAY-P25, PAY-P26, PAY-P27, PAY-P28 |

| ID | The system must |
| --- | --- |
| PAY-F04.R1 | Answer "may this holder use this key, and how much is left" within 20 ms at the 95th percentile (target), from one service that every domain calls |
| PAY-F04.R2 | Reserve and count use of a limited key in one step so that two requests cannot both take the last unit |
| PAY-F04.R3 | Compute proration by day: unused days of the old price as credit, remaining days of the new price as charge, and show both before confirmation |
| PAY-F04.R4 | Send the renewal notice 7 days (monthly) or 30 days (yearly) before the charge, and not charge if the notice was not accepted for delivery on any channel; the charge then moves to 7 days after a new notice |
| PAY-F04.R5 | Offer cancellation on the plan page with at most two confirmations, without contact with staff, and confirm it in writing |
| PAY-F04.R6 | End a trial on the free plan when the buyer did not choose to continue, with reminders 3 days and 1 day before |
| PAY-F04.R7 | On going over a limit after a downgrade: block new items, keep all data readable, let the owner choose what stays active for 14 days, then pause the least recently used |
| PAY-F04.R8 | Retry a failed renewal on days 1, 3, 7 and 14, keep access until then, and stop retrying at once when the bank says that the method is closed |
| PAY-F04.R9 | Publish PAY-V03 on each change, and make new limits effective in all domains within 60 seconds |
| PAY-F04.R10 | Keep access to a person's own data, export, applications, credentials and safety tools in every state, including after non-payment |
| PAY-F04.R11 | End the subscription, revoke the recurring debit approval and stop further charges when a plan payment is refunded in full or lost in a dispute (GAP-461) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F04.A1 | Given a monthly plan at 300.00 with 20 of 30 days left, when the person upgrades to 600.00, then today's charge before tax is 200.00 | PAY-F04.T1 | unit |
| PAY-F04.A2 | Given a limit of 3 jobs and 2 in use, when two jobs are published at once, then one is published and the other gets 402 | PAY-F04.T2 | integration |
| PAY-F04.A3 | Given 8 active jobs and a downgrade to 3, when the period ends, then no job is deleted, new jobs are refused, and after 14 days 3 are active and 5 paused with their applications open to the team | PAY-F04.T3 | E2E |
| PAY-F04.A4 | Given a subscriber, when they cancel, then it takes no more steps than subscribing, and access lasts to the period end | PAY-F04.T4 | UI |
| PAY-F04.A5 | Given a trial without a decision, when it ends, then no charge exists and the plan is free | PAY-F04.T5 | integration |
| PAY-F04.A6 | Given a renewal whose notice failed on every channel, when the renewal date comes, then no charge is made | PAY-F04.T6 | integration |
| PAY-F04.A7 | Given a person whose plan ended for non-payment, when they export their data or withdraw an application, then it works | PAY-F04.T7 | E2E |
| PAY-F04.A8 | Given a plan whose last charge was refunded in full, when the next renewal date arrives, then no charge is made | PAY-F04.T8 | integration |

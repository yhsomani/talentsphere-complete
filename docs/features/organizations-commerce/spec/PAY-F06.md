# PAY-F06 Seller accounts, commissions and payouts

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Instructors, mentors, creators, organizers, freelancers and training providers are paid the right amount on a known day |
| Users | Sellers (persons and organizations), `staff_finance` |
| User story | **PAY-F06.U1** As an instructor I want to see what I earn from each sale and when I am paid. **PAY-F06.U2** As finance staff I want to hold a risky payout. **PAY-F06.U3** As a seller I want to fix a failed payout myself |
| Preconditions | Adult or verified organization; country supported by the partner |
| Trigger | "Start selling"; a sale; the weekly payout run |
| Main flow | 1. Seller accepts seller terms and sees the commission rule that applies<br>2. Seller completes the partner's checks on the partner's page and enters tax details<br>3. Account becomes `active` and paid offers can be published<br>4. Each sale adds an earning with price, discount, commission, tax and withholding, and its release date<br>5. Released earnings are paid in the weekly run<br>6. Seller gets a statement per payout |
| Alternative flows | **Checks need more:** list of what is missing. **Payout failed:** reason and "Correct bank details". **Hold:** finance holds with a reason and a review date at most 30 days ahead, renews once, and tells the seller, unless that would harm an investigation; the seller can contest it through support (TRS-F05). After 60 days it is released unless a legal order, partner block or open dispute is named. **Revenue share:** if a plan ever includes other sellers' content, its pool is divided by a published formula and appears as an earning line each month. No plan does so at the start. **Close:** remaining balance is paid out below the minimum, after the last hold ends |
| Result | Earnings, payouts and statements that add up to the ledger |
| Rules | PAY-B03, PAY-B07, PAY-B17, PAY-B18, PAY-B19, PAY-B20, PAY-B21, PAY-B29, PAY-B34 |
| Input | Terms, legal name, tax details, bank account on the partner's page |
| Output | Balance (pending, payable, on its way), statement, payout state |
| Permissions | `payments.seller_account.manage` with step-up, `payments.payout.read`; staff: `payments.seller_account.review`, `payments.commission.manage`, `payments.payout.hold`, `payments.payout.release` |
| Validation | Bank account holder matches the verified name by the partner's check; tax number format; commission rate 0 to 50% |
| Errors | "Your bank returned the payout because the account number is not valid. Your money is safe in your balance. Correct the account to be paid in the next run." |
| Edge cases | Commission rule changes: only later sales. Refund after payout: balance may become negative. Two co-instructors: split is set in the course, adds up to 100% and is copied to each line. Seller's verification expires: sales stop, payouts of earned money continue unless the partner forbids it. Bank details changed in the last 72 hours: payout waits and the seller is told by all channels. Seller restricted for fraud: money is held, not taken |
| Depends on | PAY-F02, CRD-F05 |
| Integrations | INT-49, INT-28, INT-29, INT-30, PAY-V04; consumes CRD-V03, ORG-V02, MNT-V02, LRN-V01; INT-55 |
| Screens / Data / API | PAY-S10, PAY-S11, PAY-S17 / PAY-E09, PAY-E10, PAY-E11, PAY-E12, PAY-E18 / PAY-P37, PAY-P38, PAY-P39, PAY-P40, PAY-P41, PAY-P42, PAY-P43, PAY-P44, PAY-P45, PAY-P46, PAY-P47, PAY-P48, PAY-P49 |

| ID | The system must |
| --- | --- |
| PAY-F06.R1 | Copy the commission rule version and rate to the order line at sale and use only that copy later |
| PAY-F06.R2 | Show the seller for each sale: list price, discount and funder, net price, commission, tax, withholding, earning, release date |
| PAY-F06.R3 | Release an earning on its date only if it is not refunded, disputed or held |
| PAY-F06.R4 | Create at most one payout per seller, currency and run, with an amount equal to the sum of its lines |
| PAY-F06.R5 | Put a failed or returned payout back to the payable balance on the day of the message |
| PAY-F06.R6 | Offset a negative balance against new earnings, oldest first, and show each offset |
| PAY-F06.R7 | Delay payouts by 72 hours after a change of bank details and tell the seller on every verified channel |
| PAY-F06.R8 | Require a second person for commission rules and for release of a payout above the limit |
| PAY-F06.R9 | Store no full bank account number; show the last 4 characters returned by the partner |
| PAY-F06.R10 | Let a seller download statements for at least 24 months |
| PAY-F06.R11 | Give each payout hold set by finance a reason and a review date at most 30 days ahead, allow one renewal, and let a seller who was told contest it through TRS-F05 (pending finance and counsel confirmation) |
| PAY-F06.R12 | On day 60 of a hold without a named legal order, partner block or open dispute, create a release task and an alert for finance in the daily job |
| PAY-F06.R13 | Let finance write off a seller balance that has been negative for 90 days (config) only with a reason, evidence and a second person, and keep the debt visible on the seller record (pending finance confirmation) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F06.A1 | Given a sale at a 20% commission, when the rule changes to 25% the next day, then the first sale still has 20% in earnings, payout and refund | PAY-F06.T1 | integration |
| PAY-F06.A2 | Given a payout returned by the bank, when the message arrives, then the balance is restored, the ledger is reversed and the seller sees how to correct it | PAY-F06.T2 | E2E |
| PAY-F06.A3 | Given a refund after payout, when it is done, then the balance is negative and the next earning reduces it | PAY-F06.T3 | integration |
| PAY-F06.A4 | Given the payout run starts twice, when both finish, then each seller has one payout | PAY-F06.T4 | integration |
| PAY-F06.A5 | Given bank details changed 10 hours ago, when the run starts, then this seller is skipped and told | PAY-F06.T5 | security |
| PAY-F06.A6 | Given an account not yet `active`, when a paid course is published, then publishing is refused with the missing steps | PAY-F06.T6 | integration |
| PAY-F06.A7 | Given a hold on day 60 without a named ground, when the daily job runs, then finance gets a release task and an alert. | PAY-F06.T7 | integration |

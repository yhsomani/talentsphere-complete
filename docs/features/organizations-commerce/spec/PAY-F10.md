# PAY-F10 Ledger, reconciliation and reporting

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | The books are complete, balanced and equal to partner and bank, and a month can be closed with confidence |
| Users | `staff_finance`, `staff_auditor` |
| User story | **PAY-F10.U1** As finance staff I want to see every difference between our books and the partner. **PAY-F10.U2** As a second approver I want to close a month only when all checks pass. **PAY-F10.U3** As an auditor I want to follow one payment from order to bank |
| Preconditions | Chart of accounts and posting rules approved |
| Trigger | Any money event; daily run at 04:00 in the entity's time zone; month end |
| Main flow | 1. Each money event posts one balanced entry in the same transaction<br>2. Daily run reads the partner's settlement report and bank statement<br>3. System matches by partner reference, then by amount and date<br>4. Differences become exceptions with kind, amount and owner<br>5. Finance resolves each: wait, match by hand, correct by reversal, or ask the partner<br>6. At month end the checklist runs, one person prepares and another closes |
| Alternative flows | **Correction:** reversal plus new entry, with reason and second person. **Report missing:** run is `failed`, alert, repeated each hour. **Export:** journal lines for the accounting system, each entry once |
| Result | Closed month, reports by product, seller type, country and cost |
| Rules | PAY-B30, PAY-B31, PAY-B32, PAY-B33, PAY-B34 |
| Input | Money events, partner report, bank statement |
| Output | Ledger, exceptions, trial balance, deferred revenue, amounts owed to sellers, tax registers, export |
| Permissions | `payments.ledger.read`, `payments.ledger.adjust`, `payments.ledger.export`, `payments.reconciliation.run`, `payments.period.close` |
| Validation | Postings balance per currency; account exists and is open; period open; reason 10 to 500 characters |
| Errors | "This month cannot be closed: 2 exceptions are open and 1 seller balance does not match its lines." |
| Edge cases | Money event at midnight: belongs to the day of the partner's time in the entity's time zone. Two currencies: never netted; exchange is an entry with both sides. Partner changes a past report: a new run shows only the differences. Entry fails: the money event fails with it, nothing is half done |
| Depends on | PAY-F02 |
| Integrations | INT-49 |
| Screens / Data / API | PAY-S18 / PAY-E11, PAY-E17, PAY-E20, PAY-E21 / PAY-P65, PAY-P66, PAY-P67, PAY-P68, PAY-P69, PAY-P70, PAY-P71, PAY-P72 |

| ID | The system must |
| --- | --- |
| PAY-F10.R1 | Refuse an entry whose debits and credits differ in any currency, in the application and in the database |
| PAY-F10.R2 | Allow no update or delete of entries for any role |
| PAY-F10.R3 | Post each money event once, using the event's own ID as a unique key |
| PAY-F10.R4 | Finish the daily match before 08:00 and open an exception for each difference above the rounding limit |
| PAY-F10.R5 | Verify a partner message's signature and time, store it, answer within 2 seconds and process it afterwards |
| PAY-F10.R6 | Close a month only when: all days are matched or their exceptions explained, trial balance is zero, seller balances equal their lines, held funds equal the partner's, and document numbers have no gap |
| PAY-F10.R7 | Spread plan revenue by day over the paid period |
| PAY-F10.R8 | Show the full chain order, attempt, message, entry, settlement and bank line from any of them |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F10.A1 | Given an entry of 100.00 debit and 99.99 credit, when posted, then it is refused at both levels | PAY-F10.T1 | integration |
| PAY-F10.A2 | Given a message with a wrong signature, when received, then the answer is 401, nothing is processed and an alert is raised | PAY-F10.T2 | security |
| PAY-F10.A3 | Given "refund done" arrives before "payment succeeded", when both are processed, then the final state has the payment and the refund and the ledger balances | PAY-F10.T3 | integration |
| PAY-F10.A4 | Given a partner report with one payment that we do not have, when matched, then an exception `missing_in_ledger` exists with the amount | PAY-F10.T4 | integration |
| PAY-F10.A5 | Given a closed June, when a June mistake is corrected, then the reversal is in July with a reference and June's report is unchanged | PAY-F10.T5 | integration |
| PAY-F10.A6 | Given the person who prepared the close, when they approve it, then the answer is 403 | PAY-F10.T6 | security |

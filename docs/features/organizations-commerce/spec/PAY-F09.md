# PAY-F09 Invoices and tax documents

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Each buyer and seller gets the document that their country asks for, correct the first time |
| Users | Buyers, sellers, billing managers, `staff_finance` |
| User story | **PAY-F09.U1** As a business buyer I want our tax number on the invoice. **PAY-F09.U2** As a seller I want proof of tax withheld. **PAY-F09.U3** As finance staff I want to load a new tax rate from a date |
| Preconditions | Tax rules approved for the country; legal entity set up |
| Trigger | Order paid or placed on account; refund; end of tax period |
| Main flow | 1. System finds supplier, buyer, place of supply, category and rule valid on that date<br>2. Computes tax per line<br>3. Issues the document with the next number<br>4. Sends or offers it for download as PDF and as data<br>5. At period end prepares registers of tax charged, collected and withheld |
| Alternative flows | **Marketplace sale:** the seller is the supplier of the course; TalentSphere issues the document in the seller's name if the seller agreed, and a separate invoice to the seller for commission. **Buyer's details wrong:** the buyer asks within 30 days (config); a full credit note and a new linked document are issued and no money moves. **Customer's tax certificate:** stored against its invoice. **Registered electronic invoice:** where the law asks, sent to the authority's service and reference printed. **Withholding:** computed at sale, certificate offered to the seller when finance uploads it |
| Result | Document `issued`, registers complete |
| Rules | PAY-B28, PAY-B29, PAY-B31 |
| Input | Tax profile, order, tax rules |
| Output | Invoice, bill of supply, credit note, commission invoice, statement, register |
| Permissions | Own documents: owner of the record; `payments.billing.read` for organizations; `payments.tax_rule.manage` for staff with a second person |
| Validation | Tax number format and check digit by country; rate 0 to 100%; no gap or overlap in dates of a rule |
| Errors | "This GSTIN does not match the state you chose. Check both." |
| Edge cases | Seller without registration: document without tax, as the rules allow; sales can be limited by rule (config). Tax service down: order goes on with the local rule, document follows when it is back. Buyer deletes the account: documents are kept for the legal period with reduced personal data. Correction after month end: credit note in the open month. Foreign buyer: export rule |
| Depends on | PAY-F02 |
| Integrations | INT-49, INT-40 |
| Screens / Data / API | PAY-S04, PAY-S08, PAY-S09, PAY-S19, PAY-S20 / PAY-E15, PAY-E18, PAY-E22 / PAY-P60, PAY-P61, PAY-P62, PAY-P63, PAY-P64, PAY-P76, PAY-P77 |

| ID | The system must |
| --- | --- |
| PAY-F09.R1 | Give numbers without a gap per legal entity, document type and financial year, also under concurrent issue |
| PAY-F09.R2 | Refuse any change of an issued document and link each credit note to its original |
| PAY-F09.R3 | Choose the rule by country, region, category, supplier and buyer status and date, and store the rule version on the line |
| PAY-F09.R4 | Issue the document within 5 minutes of payment (target) |
| PAY-F09.R5 | Keep per seller and financial year: gross sales, commission, tax, collected and deducted amounts |
| PAY-F09.R6 | Require approval by a second person and a note of the adviser's confirmation for each tax rule version |
| PAY-F09.R7 | Produce documents as tagged, readable PDF and as structured data |
| PAY-F09.R8 | Let the buyer ask within 30 days (config) of issue for a corrected document, and then issue a full credit note and a new linked document without moving money or changing a ledger balance (pending tax adviser confirmation, OD-14) |
| PAY-F09.R9 | Store each tax certificate against its invoice, and refuse one that names no invoice or an amount above what is unpaid |
| PAY-F09.R10 | Keep an unmatched or excess bank transfer in a queue with a 10 working day deadline (config; pending finance confirmation), let finance allocate, return or hold it as customer credit, with a second person for each decision, and tell the customer when known (GAP-478) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F09.A1 | Given 200 orders paid at the same moment, when documents are issued, then numbers are unique and without a gap | PAY-F09.T1 | integration |
| PAY-F09.A2 | Given a rate that changes on 1 July, when a June order is refunded in July, then the credit note uses the June rate | PAY-F09.T2 | unit |
| PAY-F09.A3 | Given an issued invoice, when any role tries to edit it, then it is refused | PAY-F09.T3 | security |
| PAY-F09.A4 | Given buyer and supplier in the same state and in different states, when tax is computed, then the split of components follows the rule for each case | PAY-F09.T4 | unit |
| PAY-F09.A5 | Given a seller, when they open another seller's document, then the answer is 404 | PAY-F09.T5 | security |
| PAY-F09.A6 | Given a wrong tax number, when a correction is accepted, then the original is `credited`, the new document is linked and the ledger change is zero. | PAY-F09.T6 | integration |
| PAY-F09.A7 | Given a tax certificate that names no invoice, when it is uploaded, then it is refused. | PAY-F09.T7 | API |
| PAY-F09.A8 | Given a transfer above the invoice amount, when it is received, then it appears in the queue and the customer is told | PAY-F09.T8 | integration |
| PAY-F09.A9 | Given an unmatched transfer, when one person decides alone to allocate or return it, then nothing moves until a second person approves | PAY-F09.T9 | security |
| PAY-F09.A10 | Given a transfer with no known customer, when finance tries to hold it as credit, then it is refused | PAY-F09.T10 | API |

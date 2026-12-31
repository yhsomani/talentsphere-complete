# Features: organizations and commerce

This file specifies the features of two domains. ORG covers organizations, institutions, their people and their workforce. PAY covers prices, orders, subscriptions, money owed to sellers, tax documents and the books. Who pays for what, and what is never sold, is in the [business model](../../01-product/BUSINESS_MODEL.md). All values marked "(config)" are starting assumptions that staff change through TRS-F07 without a release.

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour).

## ORG — Organizations and institutions

An organization is the tenant of the platform. It gives a company, agency, institution, training provider, nonprofit or community body one place to hold its people, structure, rules and public facts. ORG decides who belongs to an organization, how it is structured, whether it has been shown to be real, and what its institution and workforce records say. It does not evaluate permissions (IDN), run hiring (REC) or placement (CAM), hold courses (LRN), or take money (PAY). It never owns a person: a member, student or employee keeps the same account, profile, learning and credentials when they leave.

### Organization types

The type selects which modules are offered and which verification evidence is asked for. It does not change the permission model.

| Type | Typical body | Modules offered | Official evidence asked for (config by country) |
| --- | --- | --- | --- |
| `company` | Employer of any size | Hiring, corporate learning, workforce, page | Company or partnership register entry, or business tax registration |
| `startup` | Early venture, may not be registered yet | Hiring, page, link to a venture | Register entry; an unregistered venture stays unverified and cannot post jobs |
| `agency` | Recruitment or staffing firm | Hiring for clients, client units, page | Register entry and, where the law asks for one, a recruitment licence number |
| `institution` | School, college, university | Programmes, batches, students, placement, credentials | Recognition by the education regulator or affiliating university |
| `training_provider` | Academy, coaching firm | Courses, cohorts, credentials, sales | Register entry or business tax registration |
| `nonprofit` | Charity, foundation, sponsor | Grants, mentoring programmes, events | Charity, trust or society registration |
| `community_body` | Professional association, chapter | Community, events, memberships | Registration, or a letter from a parent body that is already verified |
| `incubator` | Incubator or accelerator | Ventures, mentorship, events | Registration, or a letter from a verified host institution |

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| ORG-B01 | A person may own at most 3 unverified organizations at a time (config) | Limits fake employers; assumption |
| ORG-B02 | An organization in state `active` or `restricted` always has at least one active owner. A removal, demotion or departure that would leave none is refused | An organization without an owner cannot be secured or closed |
| ORG-B03 | When the last owner's account is erased or permanently restricted, which ORG-B02 cannot refuse, the longest-serving active `org_admin` is offered ownership. If nobody accepts in 30 days (config), staff handle it as a support case with verification evidence. The same applies to a last owner who dies, is incapable or cannot recover the account, once two staff members have checked evidence of it (pending counsel confirmation of the evidence accepted). Without an active `org_admin`, staff appoint an owner only after a repeated authority check (ORG-B11) and a second approval | Prevents both orphaned tenants and silent takeover |
| ORG-B04 | Every organization record carries `org_id`. A request reads or writes only the organization of the active context. No context covers two organizations | Tenant isolation |
| ORG-B05 | One account has at most one membership in one organization. Several roles and units sit inside that membership | One place to remove access |
| ORG-B06 | A person can grant only permissions they hold themselves, and only inside their own unit scope. Only an owner can grant or remove `org_owner` | Stops privilege escalation |
| ORG-B07 | An invitation is bound to one email address, works once and expires after 14 days (config), 7 days for an ownership transfer (config). Its secret is stored only as a hash | A forwarded or old link must not open a tenant |
| ORG-B08 | Units form one tree, at most 6 levels deep including the root (config). A role granted at a unit applies to that unit and everything below it, never upwards or sideways | Predictable scope |
| ORG-B09 | A unit policy may be stricter than its parent's, never looser. No organization policy can weaken a platform rule | Central control; lawful operation |
| ORG-B10 | An unverified organization may have at most 10 members (config). It cannot publish jobs, issue credentials, confirm claims about people, sell, have its page indexed or contact candidates | An unproven body must not reach the public in its own name |
| ORG-B11 | Verification needs one item of official evidence plus one independent link between the applicant and the organization: a checked domain, a letter from an officer named in the register, or a call back to a published number. An email domain alone never verifies | Existence and authority are two different facts |
| ORG-B12 | Verification lasts 24 months (config). A change of legal name, registration number, type or country, or the replacement of all owners within 30 days, requires a new check at once | Facts go stale; takeover signal |
| ORG-B13 | Owners are reminded 60, 30 and 7 days before expiry (config). After expiry there is a 30-day grace period with full function, then state `lapsed`: no new posts, credentials or claims; existing posts and applications continue; the page says "Verification has lapsed" | Candidates in progress must not be harmed by an employer's late paperwork |
| ORG-B14 | A person who decides a verification has no membership in that organization. A rejection states its reason and can be appealed | Fairness |
| ORG-B15 | A student record belongs to the institution. The person's profile belongs to the person. They are linked only after the person accepts, and neither overwrites the other | Ownership and consent |
| ORG-B16 | A bulk import writes nothing before a person has seen the preview and confirmed it. It can be rolled back within 72 hours (config). A row changed after the import is not rolled back and is listed | Bulk mistakes are the main risk in institution data |
| ORG-B17 | When a student graduates, leaves or transfers, the record is closed with a date and reason, seats and campus eligibility end, and the institution sees nothing new about the person unless the person agrees as an alumnus. Staying linked as an alumnus is recorded as consent purpose `alumni_link`, given when the person accepts the alumni invitation. | Purpose has ended |
| ORG-B18 | For learning that an employer assigned or paid for, the employer may see: assigned, due date, started, completed with its date, and passed or not passed for a mandatory test. The person is told this before they start. It never sees scores, percentage complete, notes, course questions, answers, attempts, time of day or time spent (same rule as LRN-B39) | Enough to manage training, not to watch people |
| ORG-B19 | Learning, assessments, goals, applications and mentoring that a person does in personal context are never shown to an employer, not even as a count | Private career development must be safe |
| ORG-B20 | An employee's skills appear in the workforce directory only by that person's agreement, skill by skill if wanted, and stop within 24 hours of withdrawal. Someone who has not agreed is shown as "Not shared" | Agreement is not real if refusal is visible as refusal |
| ORG-B21 | Interest in an internal opportunity is visible only to the opportunity's named reviewers. The current manager is told only when the employee has confirmed that they may be | People stop applying if their manager finds out |
| ORG-B22 | A succession list is visible only to its named editors and viewers, needs a job-related reason per entry, never uses protected characteristics, and never changes how the system treats the person elsewhere. The person receives their own entry in a data export unless the law allows it to be withheld | Accountable planning |
| ORG-B23 | Group statistics need at least 10 people in every shown cell (config, never below 10). Smaller cells, and any cell that would let one be worked out by subtraction, are suppressed | Shared privacy floor |
| ORG-B24 | Removing a member ends their access in every session within 60 seconds. Personal learning, credentials and history stay with the person | Security, and personal ownership |
| ORG-B25 | Closing an organization takes effect after 30 days (config) and can be cancelled in that time. It is refused while there are unpaid invoices, held funds, active placements, open offers, undecided applications, accepted offers not yet started, paid learners, booked sessions, open refunds or a seller balance. Two staff members can close an insolvent organization with evidence despite these; no claim is cancelled (pending counsel and finance confirmation) | Obligations to others come first |
| ORG-B26 | Staff memberships need an adult account. Student records may refer to people aged 13 to 17 only when IDN-F09 is live and a guardian link is confirmed | Shared age decision |
| ORG-B27 | An organization can see its own membership, student and workforce records. It cannot see that a member also belongs to another organization | Private affiliation |

### Permissions

Permissions, their default roles and their checks are defined in [access control](../../02-architecture/ACCESS_CONTROL.md) under the names `organizations.…` and `identity.…`. Three rights come from a relation in a record and not from a role:

| Relation | Where it is stored | What it gives |
| --- | --- | --- |
| Line manager | Manager in the workforce record | Training state and agreed skills of direct reports, nothing else |
| Named reviewer | Internal opportunity | Interest sent to that opportunity. Nobody else sees it, owners and admins included |
| Assigned faculty | Batch | Student records of that batch, read only |

### Life cycles

Organization:

```mermaid
stateDiagram-v2
  [*] --> active: created
  active --> restricted: trust action
  restricted --> active: action reversed
  active --> closing: owner closes
  closing --> active: cancelled within 30 days
  closing --> closed: waiting period ends
  restricted --> closed: staff decision, or ban final after the appeal time
  active --> closed: insolvent, two staff with evidence
  restricted --> closed: insolvent, two staff with evidence
  closed --> [*]
```

Verification request (the organization shows the outcome as `unverified`, `pending`, `verified`, `lapsed` or `revoked`):

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> submitted: evidence complete
  submitted --> in_review: reviewer takes it
  submitted --> withdrawn
  in_review --> info_requested: something is missing
  info_requested --> in_review: answered
  info_requested --> rejected: no answer in 14 days
  in_review --> approved
  in_review --> rejected
  approved --> lapsed: expiry and grace passed
  approved --> revoked: false evidence or trust action
  approved --> superseded: newer approval
```

Invitation:

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> accepted: creates the membership
  pending --> declined
  pending --> revoked
  pending --> expired: 14 days, or 7 for an ownership transfer
```

Membership:

```mermaid
stateDiagram-v2
  [*] --> active
  active --> suspended
  suspended --> active
  active --> ended
  suspended --> ended
```

A unit is `active` or `archived`; a batch is `planned`, `active`, `completed` or `archived`. Student record:

```mermaid
stateDiagram-v2
  [*] --> active
  active --> on_leave
  on_leave --> active
  active --> graduated
  active --> left
  on_leave --> left
  active --> transferred
  graduated --> active: correction within 90 days
  left --> active: re-admitted
```

Import batch:

```mermaid
stateDiagram-v2
  [*] --> uploaded
  uploaded --> checking
  checking --> ready: preview available
  checking --> failed: file unreadable
  ready --> cancelled
  ready --> expired: 7 days without a decision
  ready --> committing: person confirms
  committing --> committed
  committing --> failed: nothing kept
  committed --> rolling_back: within 72 hours
  rolling_back --> rolled_back
  rolling_back --> partly_rolled_back: some rows changed since
```

Training recipient:

```mermaid
stateDiagram-v2
  [*] --> assigned
  [*] --> waiting_seat: no free seat
  waiting_seat --> assigned
  assigned --> started
  started --> completed
  assigned --> waived
  started --> waived
  assigned --> ended: person left
  started --> ended: person left
  waiting_seat --> ended: person left
```

Internal opportunity:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> open
  open --> filled
  open --> closed
  draft --> closed
```

Internal interest:

```mermaid
stateDiagram-v2
  [*] --> submitted
  submitted --> in_discussion
  in_discussion --> accepted
  submitted --> not_selected
  in_discussion --> not_selected
  submitted --> withdrawn
  in_discussion --> withdrawn
```

### ORG features

| Feature | Name |
| --- | --- |
| [ORG-F01](spec/ORG-F01.md) | Organization creation |
| [ORG-F02](spec/ORG-F02.md) | Members, invitations and roles |
| [ORG-F03](spec/ORG-F03.md) | Units and workspaces |
| [ORG-F04](spec/ORG-F04.md) | Organization settings and policies |
| [ORG-F05](spec/ORG-F05.md) | Organization verification |
| [ORG-F06](spec/ORG-F06.md) | Organization page |
| [ORG-F07](spec/ORG-F07.md) | Institution administration |
| [ORG-F08](spec/ORG-F08.md) | Corporate learning |
| [ORG-F09](spec/ORG-F09.md) | Workforce directory and skills |
| [ORG-F10](spec/ORG-F10.md) | Internal mobility |
| [ORG-F11](spec/ORG-F11.md) | Organization analytics |

## PAY — Commerce and finance

PAY decides what is sold, at which price, who may use what they bought, who is owed what, and what the books say. Other domains place an order, react to a result and never hold payment state. PAY does not decide course completion (LRN), session outcomes (MNT), milestone acceptance or disputes about work (FRL), or advertising rules (JOB). TalentSphere never pools customers' money: a licensed payment partner collects, holds and splits it, and PAY keeps an exact mirror. Card data never reaches TalentSphere; PAY stores only the partner's token.

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| PAY-B01 | Prices, limits, commissions, taxes and periods are dated configuration. A published version is never edited; a change is a new version approved by a second person | Every past sale can be explained |
| PAY-B02 | The buyer sees item price, discount, tax, total, renewal date and refund rule before paying. No paid extra is pre-selected, no fee appears at the last step, and no invented scarcity or countdown is shown | Fair dealing; reported Indian dark-pattern rules (assumption until counsel confirms) |
| PAY-B03 | An order line copies price, discount, tax treatment, commission rule and refund rule at the moment of sale. Later changes never touch it | No later surprises |
| PAY-B04 | Access is granted only on the partner's signed confirmation, checked by reading the payment from the partner (INT-49), or on an approved credit invoice, never on the browser's return | A browser can lie or close |
| PAY-B05 | A price shown at checkout is held for 30 minutes (config). A seat or time slot that its domain holds for less time shortens this. After that the order expires and is priced again. Leaving checkout unpaid ends the same way, and any held seat or slot is released. An order waiting for an organization's approval lasts 7 days (config) instead and is priced again when approved. | Limits stale prices |
| PAY-B06 | A line takes one coupon at most. A coupon may be used together with one grant; the coupon is applied first, then the grant. A price never goes below zero. Total discount paid by a seller is limited by the seller's own floor | Predictable stacking |
| PAY-B07 | A discount states who pays for it: platform, seller or sponsor. Commission is computed on the price after seller-funded discount and before platform-funded or sponsor-funded discount | A seller is not charged for a gift by others |
| PAY-B08 | A shown earlier price is the lowest price of the last 30 days (config), otherwise no comparison is shown | Honest discounts |
| PAY-B09 | One trial per person or organization and plan family. Trials last 14 days (config), need no payment method, and end on the free plan unless the buyer chose to continue | No trap |
| PAY-B10 | A renewal is announced 7 days before a monthly and 30 days before a yearly charge (config) with amount, date and a cancel link. The bank's own notice for recurring debits, reported in India as at least 24 hours before, comes on top and is monitored | Prior notice; assumption until counsel confirms |
| PAY-B11 | A recurring debit above the amount that needs new approval by the payer, reported in India as INR 15,000, is sent as a payment request instead of an automatic charge (config by country and method) | Reported e-mandate framework, assumption |
| PAY-B12 | An upgrade starts at once and charges the difference for the rest of the period. A downgrade starts at the period end | The buyer never loses paid value |
| PAY-B13 | When use is above a new, lower limit, nothing is deleted. New items are blocked. The owner has 14 days (config) to choose what stays active; then the most recently used items stay active and the rest are paused. Running applications, attempts and enrolments always finish | People other than the payer must not be harmed |
| PAY-B14 | A failed renewal is retried 4 times in 14 days (config) with full access. Then the plan ends and the free limits apply | Most failures are accidental |
| PAY-B15 | Cancelling takes at most as many steps as subscribing, in the same place, with no call or chat. One optional question and one alternative may be shown, never as an obstacle. Access lasts until the paid period ends | Cancellation as easy as sign-up |
| PAY-B16 | People under 18 cannot buy, sell or be sent to checkout. A guardian or an institution can pay for them. A guardian pays from their own session; no "ask your guardian" request is offered until an operation exists. | Shared age decision |
| PAY-B17 | A seller can publish a paid offer only when the seller account is `active`: identity checked (CRD-F05), partner checks passed, tax details complete | Prevents earnings that cannot be paid |
| PAY-B18 | Earnings become payable after a hold: 15 days after a course or membership sale, 4 days after a mentoring session (after its 72-hour reporting window) and 3 days after an event has ended (config). The hold is never shorter than the refund window | Money must be there for refunds |
| PAY-B19 | Payouts run weekly when the payable balance is at least INR 500 (config). Below that, the balance is carried over and paid out in full on closing the account | Transfer cost |
| PAY-B20 | A returned or failed payout goes back to the seller's balance. A temporary fault is retried once the next working day; a wrong account needs correction by the seller with step-up | No lost money |
| PAY-B21 | A seller's negative balance is settled from future earnings only. No debit from the seller's bank without agreement. After 90 days (config) finance reviews it: wait, agree on repayment, or write off with a second approval. Finance may also write off an overdue invoice. A write-off needs a reason, evidence and a second person, and the debt stays visible | Fairness and control |
| PAY-B22 | Money for freelance work is held only by the licensed partner. TalentSphere cannot spend, pool or earn interest on it. It leaves the hold only by the client's acceptance, the contract's automatic acceptance, agreement of both parties, or a decided dispute | Reported payment-aggregator rules; trust |
| PAY-B23 | A refund goes back to the original payment method. If that is closed, finance may approve a transfer to an account in the buyer's own name | Stops laundering and fraud |
| PAY-B24 | The sum of refunds, lost disputes and credit notes never exceeds the amount paid; a credit note whose document is replaced by a corrected one does not count. A line can have only one open refund request | Correctness |
| PAY-B25 | Default refund rules by product kind are in the table below. A rule in the law or a failure by the platform or seller always wins over them | Clear expectations |
| PAY-B26 | A refund reverses seller earning, commission and taxes in the same proportion and ends the access that this purchase gave. Access from another source stays. It never revokes a credential by itself | Consistent books; learning is a fact |
| PAY-B27 | A card or bank dispute freezes the seller's share at once. No refund can be sent for the same payment while it is open. For money held for a contract it also freezes the held fund and stops automatic acceptance; the bank result ends this: lost, the fund is `returned`; won, it is `secured` again, or stays `frozen` while a work dispute is open. Both parties are told each time | No double return |
| PAY-B28 | Fiscal documents have unbroken numbers per legal entity, document type and financial year. An issued document is never changed or deleted; a credit note corrects it | Reported tax practice |
| PAY-B29 | Tax and withholding rates come from dated rules approved by finance. Reported Indian rates (GST on services, 0.5% collection at source and 0.1% deduction at source for operators) are only starting assumptions and need a tax adviser's approval before use | Tax law decides, not code |
| PAY-B30 | Every ledger entry has at least two postings whose debits and credits are equal in each currency. Entries are only added. A mistake is corrected by a reversing entry and a new one | Books that can be audited |
| PAY-B31 | A closed month accepts no entries. A correction is posted in the open month with a reference to the original | Stable reports |
| PAY-B32 | Ledger, partner report and bank statement are compared daily. Every difference becomes an exception with an owner. Only rounding of up to 1.00 per currency and day (config) is posted automatically | Differences are found while they can be explained |
| PAY-B33 | A partner message is accepted only with a valid signature, stored before it is processed, applied once, and never moves a payment backwards | Messages arrive late, twice and out of order |
| PAY-B34 | A person never approves their own price, refund, credit, payout release, adjustment or month end | Separation of duties |
| PAY-B35 | One seat belongs to one active member at a time. A seat can be moved at any time, at most twice in 30 days per seat (config). Ending a membership frees the seat | Prevents seat sharing |
| PAY-B36 | Buying on credit needs approved terms and a limit. An invoice overdue by 30 days (config) blocks new purchases; after 60 days paid limits fall to the free plan. Candidates, students and learners in progress are never cut off | Credit risk stays with the contract parties |
| PAY-B37 | Evidence strength, verification, reviews, search rank outside marked places, refusal reasons and people's data are not products and cannot be entered in the catalogue | Trust is the product |
| PAY-B38 | A buyer can name as beneficiary only themselves, a teen for whom they hold an active guardian link, or, when buying for an organization, its active member or linked student. Any other account, known or not, is refused alike | Nothing is bought onto a stranger's account |

Default refund rules (config, shown at checkout and copied to the order line):

| Product kind | Buyer's own request | Seller or platform fault |
| --- | --- | --- |
| Course | Full, within 14 days and with at most 30% of required items opened; a course with an issued certificate counts as fully used | Full, also for a cohort stopped for a reason of the provider or platform, and for a learner who can no longer finish a course withdrawn under LRN-B45 (pending finance confirmation) |
| Mentoring session | Full until 24 hours before; 50% until 2 hours before; then none | Full if the mentor cancels or does not come |
| Event ticket | By the option the organizer chose, which publishing requires (EVT-B03, EVT-B08). After a postponement, full while there is no new date and until 7 days after it is announced, or until the new start if earlier (EVT-B04) | Full on cancellation, also when no date is set within 90 days of a postponement; choice of refund or new date on a move (pending finance confirmation) |
| Plan, monthly | Not refunded; access to the period end | The part not delivered |
| Plan, yearly | Full within 14 days of the first purchase or a renewal; then not refunded | The part not delivered |
| Job promotion | The part not yet delivered | Full for the affected days |
| Assessment credits | Unused credits within 14 days | Voided attempts are credited back |
| Community membership | As plan, monthly or yearly | The part not delivered |
| Freelance milestone | By agreement or dispute decision (FRL-F06) | By dispute decision |

### Permissions

Names and default roles are in [access control](../../02-architecture/ACCESS_CONTROL.md) under `payments.…`. A person acts on their own orders, plans and seller account as owner of the record. For an organization, the acting context must hold the permission. Sensitive staff actions need a written reason and a second person.

### Life cycles

Order:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> awaiting_approval: organization needs approval
  awaiting_approval --> awaiting_payment
  awaiting_approval --> cancelled: refused
  draft --> awaiting_payment: buyer confirms
  draft --> expired: 30 minutes
  awaiting_payment --> paid: signed confirmation
  awaiting_payment --> on_account: credit invoice issued
  awaiting_payment --> expired
  awaiting_payment --> cancelled
  draft --> paid: total is zero
  on_account --> paid: invoice settled
  expired --> paid: late confirmation, still deliverable
  paid --> partly_refunded
  paid --> refunded
  on_account --> cancelled: credited in full
  partly_refunded --> refunded
```

Payment attempt:

```mermaid
stateDiagram-v2
  [*] --> created
  created --> action_required: approval by the payer
  created --> processing
  action_required --> processing
  processing --> succeeded
  processing --> failed
  processing --> unknown: no answer in 15 minutes
  unknown --> succeeded: asked the partner
  unknown --> failed: asked the partner
  created --> abandoned
  action_required --> abandoned
```

Subscription:

```mermaid
stateDiagram-v2
  [*] --> trialing
  [*] --> active
  trialing --> active: buyer chose to continue
  trialing --> ended: trial over
  active --> past_due: renewal failed
  past_due --> active: paid
  past_due --> ended: 14 days
  active --> ended: period end after cancellation
```

Entitlement:

```mermaid
stateDiagram-v2
  [*] --> scheduled
  [*] --> active
  scheduled --> active
  active --> grace: renewal failed
  grace --> active
  grace --> ended
  active --> ended: period over or seat moved
  active --> revoked: refund, lost dispute or abuse
```

Price:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> in_approval
  in_approval --> draft: sent back
  in_approval --> scheduled: approved
  scheduled --> active: start date
  scheduled --> retired: withdrawn
  active --> retired: replaced or withdrawn
```

Seller account and payout:

```mermaid
stateDiagram-v2
  [*] --> in_progress
  in_progress --> in_review: details complete
  in_review --> active
  in_review --> in_progress: more needed
  in_review --> refused
  active --> restricted: check expired or risk
  restricted --> active
  active --> closed: balance settled
  restricted --> closed
```

```mermaid
stateDiagram-v2
  [*] --> scheduled
  scheduled --> held: risk or finance
  held --> scheduled: released
  scheduled --> sent
  scheduled --> cancelled
  sent --> settled
  sent --> failed
  settled --> returned: bank sends it back
```

Refund and payment dispute:

```mermaid
stateDiagram-v2
  [*] --> requested
  requested --> declined: rule not met, with reason
  requested --> awaiting_approval: above limit or exception
  requested --> approved: rule met
  awaiting_approval --> approved
  awaiting_approval --> declined
  approved --> processing
  processing --> succeeded
  processing --> failed
  failed --> processing: retried or other account
  succeeded --> failed: partner reports failure
```

```mermaid
stateDiagram-v2
  [*] --> opened
  opened --> evidence_sent
  opened --> accepted: we agree or deadline passed
  evidence_sent --> won
  evidence_sent --> lost
  accepted --> [*]
```

Held fund, invoice and accounting period:

```mermaid
stateDiagram-v2
  [*] --> requested
  requested --> secured: partner confirms
  requested --> cancelled
  secured --> frozen: work or bank dispute opened
  frozen --> secured: work dispute withdrawn or bank dispute won
  secured --> released
  secured --> returned
  frozen --> released
  frozen --> returned: also a lost bank dispute
  frozen --> split
```

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> issued
  issued --> part_paid
  issued --> paid
  issued --> overdue
  part_paid --> paid
  part_paid --> overdue
  overdue --> paid
  issued --> credited
  part_paid --> credited: corrected document
  paid --> credited: corrected document
  overdue --> credited
  overdue --> written_off
```

```mermaid
stateDiagram-v2
  [*] --> open
  open --> closing: checks run
  closing --> open: a check failed
  closing --> closed: second person approves
```

### PAY features

| Feature | Name |
| --- | --- |
| [PAY-F01](spec/PAY-F01.md) | Product and price catalogue |
| [PAY-F02](spec/PAY-F02.md) | Checkout and orders |
| [PAY-F03](spec/PAY-F03.md) | Discounts, coupons and grants |
| [PAY-F04](spec/PAY-F04.md) | Subscriptions and entitlements |
| [PAY-F05](spec/PAY-F05.md) | Organization billing |
| [PAY-F06](spec/PAY-F06.md) | Seller accounts, commissions and payouts |
| [PAY-F07](spec/PAY-F07.md) | Held funds and milestone release |
| [PAY-F08](spec/PAY-F08.md) | Refunds, disputes and chargebacks |
| [PAY-F09](spec/PAY-F09.md) | Invoices and tax documents |
| [PAY-F10](spec/PAY-F10.md) | Ledger, reconciliation and reporting |

### Posting examples

The numbers are arithmetic illustrations, not prices or approved rates: price 1,000.00 before tax, tax 18%, commission 20%, collection at source 0.5%, deduction at source 0.1%, partner fee 20.00 plus tax 3.60. It is assumed that TalentSphere acts as agent for marketplace sales, so only the commission is revenue; finance must confirm this.

| Account | Kind |
| --- | --- |
| 1000 Bank | Asset |
| 1100 Partner clearing | Asset: collected by the partner, not yet paid out |
| 1200 Receivable from customers | Asset |
| 1250 Tax deducted by customers | Asset |
| 1300 Input tax | Asset |
| 1400 Owed by sellers | Asset: negative seller balances |
| 1500 Held at partner | Memorandum asset |
| 1600 Disputed payments | Asset |
| 2100 Sellers, pending | Liability |
| 2110 Sellers, payable | Liability |
| 2120 Sellers, frozen | Liability |
| 2200 Output tax | Liability |
| 2300 Collected at source | Liability |
| 2310 Deducted at source | Liability |
| 2400 Deferred revenue | Liability |
| 2500 Held for contracts | Memorandum liability |
| 4100 Commission | Revenue |
| 4200 Subscriptions | Revenue |
| 5100 Partner fees | Expense |
| 5200 Dispute losses | Expense |
| 5300 Rounding | Expense |

| Event | Debit | Credit |
| --- | --- | --- |
| Course sold for 1,180.00 | 1100: 1,180.00 | 2100: 938.00 · 4100: 200.00 · 2200: 36.00 · 2300: 5.00 · 2310: 1.00 |
| Partner fee | 5100: 20.00 · 1300: 3.60 | 1100: 23.60 |
| Hold ends | 2100: 938.00 | 2110: 938.00 |
| Payout settled by the partner | 2110: 938.00 | 1100: 938.00 |
| Payout returned by the bank | 1100: 938.00 | 2110: 938.00 |
| TalentSphere's share reaches the bank | 1000: 218.40 | 1100: 218.40 |
| Full refund before payout | 2100: 938.00 · 4100: 200.00 · 2200: 36.00 · 2300: 5.00 · 2310: 1.00 | 1100: 1,180.00 |
| Partial refund of 40% before payout | 2100: 375.20 · 4100: 80.00 · 2200: 14.40 · 2300: 2.00 · 2310: 0.40 | 1100: 472.00 |
| Full refund after payout | 1400: 938.00 · 4100: 200.00 · 2200: 36.00 · 2300: 5.00 · 2310: 1.00 | 1100: 1,180.00 |
| Later earning offsets the negative balance | 2110: 938.00 | 1400: 938.00 |
| Chargeback opened before payout | 1600: 1,180.00 | 1100: 1,180.00 |
| Seller share frozen with it | 2100: 938.00 | 2120: 938.00 |
| Chargeback lost | 2120: 938.00 · 4100: 200.00 · 2200: 36.00 · 2300: 5.00 · 2310: 1.00 | 1600: 1,180.00 |
| Chargeback won | 1100: 1,180.00 · 2120: 938.00 | 1600: 1,180.00 · 2100: 938.00 |
| Yearly plan of 12,000.00 plus tax paid | 1100: 14,160.00 | 2400: 12,000.00 · 2200: 2,160.00 |
| One twelfth earned (posted by day, shown as a month) | 2400: 1,000.00 | 4200: 1,000.00 |
| The same plan sold on account | 1200: 14,160.00 | 2400: 12,000.00 · 2200: 2,160.00 |
| Customer pays and deducts 1,200.00 of tax | 1000: 12,960.00 · 1250: 1,200.00 | 1200: 14,160.00 |
| Milestone of 50,000.00 secured with a client fee of 10% (5,000.00) and 900.00 tax on the fee | 1500: 55,900.00 | 2500: 55,900.00 |
| Milestone released: hold ends | 2500: 55,900.00 | 1500: 55,900.00 |
| Milestone released: sale recorded | 1100: 55,900.00 | 2110: 49,700.00 · 4100: 5,000.00 · 2200: 900.00 · 2300: 250.00 · 2310: 50.00 |

For freelance work the client pays the fee on top of the milestone, so the freelancer's earning has no commission taken off. A reversal repeats the original postings with the sides exchanged and carries the ID of the original entry.

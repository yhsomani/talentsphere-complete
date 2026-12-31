# Business model

This file owns how TalentSphere earns, what stays free, the structure of plans and commissions, the unit economics and the financial controls behind a pricing decision. The business case is in the [BRD](BRD.md), market evidence in the [competitive strategy](COMPETITIVE_STRATEGY.md), and the exact behaviour of prices, orders, refunds and payouts in the [commerce features](../features/organizations-commerce/SPEC.md).

## 1. Status and limits

- Nothing has been sold. There is no revenue, no signed customer and no cost history.
- **This file contains no forecast** and no estimate of market size, conversion or growth. It gives the formulas and the evidence that a forecast will need.
- A price or rate marked **(config)** is a starting value for a test, chosen by judgement. It is not derived from cost or from customer research. The owner approves each one before use ([OD-15](../05-project-management/RISKS_AND_OPEN_DECISIONS.md#4-open-decisions)).
- Prices exclude tax unless stated. The tax treatment and our role in each sale are open (OD-13, OD-14).

## 2. Principles

| # | Principle | Effect on the model |
| --- | --- | --- |
| 1 | The side that saves money or earns money pays | Employers, institutions and sellers pay. A person looking for work does not |
| 2 | Free means complete enough to reach an outcome | A person can be hired, and a small firm can hire, without paying |
| 3 | Trust is not a product | The list in section 3.2 cannot be entered in the price catalogue (PAY-B37) |
| 4 | One disclosed fee for each kind of sale | No fee that appears late, no payment to apply or to propose |
| 5 | Safety is not an upgrade | Verification, reporting, blocking, second factor and data rights are the same on every plan |
| 6 | Limits, not lock-in | A paid plan raises limits and adds tools. Ending it never removes a person's data or stops work in progress |
| 7 | Prices are dated configuration | Every past sale can be explained, and existing customers get notice before a change |

## 3. What is free and what is never sold

### 3.1 Free for good

| Audience | Free |
| --- | --- |
| Every person | Account, profile, visibility, project records, evidence record, wallet, sharing, export, deletion, dispute, support for safety and account access |
| Job seekers | Search, explained fit, alerts, applying, status, messages, interviews and offers. The first level of résumé building |
| Test takers | Tests that an employer or institution sends; platform skill exams within the normal attempt rule. Extra attempts are not sold |
| Learners | Free courses, their progress and their credential |
| Employers | Verification, organization page, pipeline and scorecards for free posts, answers to candidates; 3 open posts at a time (config, JOB-B02) |
| Mentors | Free mentoring carries no fee |
| Organizers | Free events carry no fee |
| Guardians and minors | Everything that a limited account offers. No purchase by a person under 18 |

A free feature that later becomes part of a plan stays free for its current users for 12 months (config, PAY-F04).

### 3.2 Never sold

Evidence levels, verification results, reviews and their order, search rank outside a marked place, place in an application list, rejection reasons, personal data, contact with minors, faster or milder moderation, and a higher limit on unwanted contact.

**Why skill exams are free.** If only paying people could show strong evidence, the record would measure money. The cost of an exam is carried by employers who use evidence. A limit on attempts for each period protects items and cost.

## 4. Revenue streams

| ID | Stream | Payer | What is bought | Release | Features | Role assumed | Recognized when (finance to confirm) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RVS-01 | Employer plan | Small and medium employers | More open posts, people search, analytics, more team members | R2 | PAY-F04, REC-F09, REC-F10, REC-F12 | Seller | Over the period |
| RVS-02 | Job promotion | Employers | Marked visibility for a stated time | R2 | JOB-F10 | Seller | As delivered |
| RVS-03 | Employer assessment credits | Employers | Tests sent to candidates | R2 | REC-F04, ASM-F05 | Seller | When a credit is used |
| RVS-04 | Individual plan | Learners, professionals | More practice, résumé and planning tools | R2 | PAY-F04 | Seller | Over the period |
| RVS-05 | Course commission | Instructors, training providers | Reach, delivery, payment, assessment | R2 | LRN-F02, PAY-F06 | Agent | When the course is supplied, less expected refunds |
| RVS-06 | Institution contract | Colleges, universities, training providers | Placement, student administration, reports, cohorts | R3 | ORG-F07, CAM-F05, CAM-F08 | Seller | Over the contract |
| RVS-07 | Mentoring commission | Mentors | Booking, payment, safety | R3 | MNT-F03, PAY-F06 | Agent | When the session took place |
| RVS-08 | Ticket commission | Organizers | Registration and payment | R3 | EVT-F02 | Agent | When the event took place |
| RVS-09 | Sponsorship | Companies, foundations | Funded places, prizes, marked presence at an event | R3 | LRN-F20, EVT-F05 | Seller of the service; funds for people pass through the partner | As delivered |
| RVS-10 | Enterprise contract | Large employers | Units, approvals, own sign-in, corporate learning, workforce skills, connectors | R4 | PAY-F05, IDN-F10, ORG-F08, ORG-F09, PLT-F10 | Seller | Over the contract |
| RVS-11 | Agency plan | Recruitment agencies | Client spaces, ownership record | R4 | REC-F13 | Seller | Over the period |
| RVS-12 | Freelance fee | Client | Contract, protected payment, dispute process | R5 | FRL-F05, PAY-F07 | Agent | When a milestone is released |
| RVS-13 | Paid community commission | Community owners | Membership and payment | R5 | COM-F07 | Agent | Over the membership period |
| RVS-14 | Partner interface plan | Partners with high volume | Higher limits and support | R4 | PLT-F10 | Seller | Over the period |

**Order of importance [our judgement].** RVS-01 and RVS-03 test whether evidence is worth paying for, so they come first. RVS-06 and RVS-10 bring larger, longer contracts and slow sales. RVS-05, RVS-07 and RVS-12 grow only if people already come for proof and work. RVS-02 stays small on purpose, because promotion that outweighs relevance damages the marketplace.

## 5. Plans

Plans bundle limits and tools. The numbers are (config). "Same rule" means that the plan makes no difference.

### 5.1 Employers

| Item | Free | Small team | Growing team | Enterprise |
| --- | --- | --- | --- | --- |
| For | A few hires a year | Regular hiring without a recruiter | A small people team | Several units, procurement and own systems |
| Release | R1 | R2 | R2 | R4 |
| Open posts at a time | 3 | 10 | 30 | By contract |
| Team members with a hiring role | 3 | 10 | 30 | By contract |
| Pipeline, interviews, scorecards, offers | Included | Included | Included | Included, with own workflow and approval |
| Search of people who chose to be found | No | 100 full profiles opened a month | 400 a month | By contract |
| Talent pools | No | 3 | 20 | By contract |
| Contact limits that protect people | Same rule | Same rule | Same rule | Same rule |
| Assessment credits each month | Available from R2 (5 for each organization, once) | 10 | 40 | By contract |
| Recruitment analytics | Own counts for each post | Speed and conversion | Adds source and fairness view above the privacy floor | Adds units and export |
| Second factor for the team | Included | Included | Included | Included |
| Enterprise sign-in and user sync | No | No | Available as an addition from R4 | Included |
| Hand-over to one hiring or HR system | File export | File export | One connector from R4 | Several |
| Support | Help pages and tickets | Tickets | Tickets with priority for hiring problems | Named contact and agreed hours |

The research shows that safe sign-in and connectors are often reserved for the top price. We therefore offer them below the enterprise contract, as an opening with mid-size firms.

### 5.2 Individuals

| Item | Free | Plus (R2) |
| --- | --- | --- |
| Applying, status, evidence, wallet, privacy, export | Complete | The same |
| Résumé variants kept | 3 | 20 |
| Practice library | A broad set in every skill area | Whole library, with worked solutions |
| Skill exams | Normal attempt rule | The same rule |
| Career plan | One active plan | Several plans and earlier versions |
| AI drafting and explanation | A monthly allowance that covers ordinary use | A larger allowance with a stated limit |
| Paid courses of other sellers | Bought singly | Bought singly. Not included, so that authors keep clear earnings |

**What Plus never does:** show the person higher, mark the person to employers as a payer, reveal who rejected them, or reach a recruiter outside the contact rules. The plan is small at the start. If people buy it out of fear about their job search, the offer is wrong and is changed.

### 5.3 Institutions (R3)

| Item | Specification |
| --- | --- |
| Basis of price | Active students in the current season, in bands. Not the number of placements, which would reward pressure on students |
| Core | Student records and import, placement policy, drives, student workspace, outcome report |
| Additions | Assessments for a batch, cohorts (from R3), academic programmes (from R4), mentoring programmes (from R4), enterprise sign-in (from R4) |
| Contract | Yearly, starting before the season. A pilot covers one season with a stated price for the second |
| Students | Pay nothing to take part. Keep their profile and evidence when the contract ends |
| Employers in a drive | Take part free within the institution's drive. Other posts follow the employer plan |

### 5.4 Enterprise and agency (R4)

- **Enterprise:** a platform fee by number of employees in scope, plus additions for corporate learning, workforce skills and connectors. Setup help is priced apart and shown apart. Payment on account needs approved credit terms (PAY-B36).
- **Agency:** price by active recruiter seat with a stated number of client spaces. No fee taken from candidates. The candidate knows who acts for whom.

## 6. Commissions

One rate for each kind of sale, fixed at the moment of sale (GEN-B41) and computed as PAY-B07 states.

| Sale | Starting rate (config) | Paid by | Reported reference | Reason |
| --- | --- | --- | --- | --- |
| Course | 20% of the price before tax | Seller | Udemy keeps 63% without the instructor's own link and 3% with it; Topmate 20% through its marketplace | Low enough to attract good teachers, high enough to carry review and delivery |
| Mentoring session | 15% | Mentor | Topmate 10% to 20%; MentorCruise 16.6% on average | Safeguarding and booking cost more than a link page |
| Event ticket | 5% | Organizer, shown to buyers | Luma 5% on its free plan | Low delivery cost |
| Paid community | 10% | Owner | Substack 10% | Comparable service |
| Freelance milestone | 10% on top of the milestone | Client | Upwork 0% to 15% from the freelancer plus 5% or 10% from the client | The freelancer receives the agreed amount; the total stays easy to read |

References are reported facts of 2026-12-25 with sources in the [competitive strategy](COMPETITIVE_STRATEGY.md#12-sources). They are not like-for-like and must be rechecked before use.

- The payment partner's fee is part of our cost for agent sales and is not added at the end, unless law or the partner's contract requires another treatment.
- A lower rate for buyers that a seller brings through an own link is a later test. It needs a rule for attribution, which commerce does not have yet.
- A minimum commission for each sale is not used at first. Section 8.3 shows the lowest price that makes sense.
- Sellers get notice of at least 30 days (config) before a new rate, and it applies only to later sales.

## 7. Starting prices to test

The R1 payment test (OD-A03) has one stream, RVS-01: a pilot employer agreement that charges for the screening and pipeline work saved during the pilot (OD-A23). It is invoiced and collected outside the product, with no payment integration, no money held for others and no change to plan limits (OD-A22). A legal entity and tax advice are needed before the first invoice. No price is fixed here (OD-15), and no invoice goes out before a legal entity can sign (DPN-03). Free practice sets 50 questions for each role family (config); solutions follow ASM-F04.R3.

These are test prices, not a price list. They exist so that AS-B06 can ask for a real signature.

| Product | Test price before tax (config) | Reported reference | What the test must answer |
| --- | --- | --- | --- |
| Employer, Small team | INR 1,499 a month, or 10 months' price for a year | Internshala premium internship post INR 2,999 and job post INR 4,999 | Will a founder pay monthly without a sales call? |
| Employer, Growing team | INR 4,999 a month, or 10 months' price for a year | Ashby about USD 400 a month, HackerRank USD 79 to USD 419 a month, both third-party figures | Which limit makes a customer move up? |
| Assessment credit | INR 99 for one completed test; taken when the test starts and returned if the attempt is voided | CodeSignal extra credit reported at USD 20 | Is evidence bought when the candidate has none yet? |
| Job promotion | INR 499 for 7 days | Handshake from USD 34 a day | Do suitable applications rise, or only views? |
| Individual Plus | INR 199 a month or INR 1,499 a year | Unstop Pro INR 999 | What do people use after the first month? |
| Institution | By band, quoted in the pilot | No public price found at Superset | Is the season's saved work enough for a second year? |
| Enterprise and agency | Quoted | Mostly quoted in the market | R4 design partners |

**How the test runs.** Show one price to each comparable group for a fixed period. Never show two people different prices for the same product in the same place and time without a stated reason, and never vary a price by a person's behaviour, need or device. Count signed or paid agreements, not answers to "would you pay?".

**Limit from payment rules.** A recurring debit above INR 15,000 is reported to need a new approval each time. Yearly prices of the Growing team plan are therefore collected by payment request (PAY-B11).

## 8. Unit economics

### 8.1 Definitions

| Term | Definition |
| --- | --- |
| Net revenue | For agent sales, our commission. For own products, the price. In both cases without tax and after refunds |
| Variable cost | Payment, message delivery, media and code execution, AI use, human verification, moderation, support, content review, and credit losses, each caused by the unit |
| Contribution | Net revenue less variable cost |
| Acquisition cost | Sales, marketing and onboarding cost of a period ÷ new paying customers of that period, including the pay of the people involved |
| Payback | Acquisition cost ÷ monthly contribution of one customer |

Lifetime value is **not reported** until at least 12 months of renewals exist. Before that it would be a guess that looks like a measurement.

### 8.2 Contribution by unit

| Unit | Formula | Costs that are easy to miss |
| --- | --- | --- |
| Employer plan, one month | price − payment fee − support − post checks − search and messages | Verification of the firm, spread over 12 months; fraud losses |
| Free employer, one month | 0 − post checks − moderation − support | Must be carried by paying employers. Watch the ratio of free to paid |
| Job promotion | price − payment fee − refunds for undelivered days | Lost relevance for seekers, watched by BM-05 |
| Assessment credit | price − execution − item creation spread over uses − review of signals and appeals | Item replacement after leaks |
| Free skill exam | 0 − the same costs | Budget for each period; counted as a cost of evidence |
| Individual plan, one month | price − payment fee − AI use − support | Heavy use near the limit |
| Course sale | commission − payment fee − video delivery − review spread over sales − support | Refunds after delivery cost |
| Mentoring session | commission − payment fee − meeting room − support | No-shows and conduct cases |
| Institution contract, one season | price − onboarding − import help − season support − assessments | Two busy months need extra staff |
| Enterprise contract, one year | price − onboarding − connectors − agreed support − security questions and audits | Work done before signing |
| Freelance milestone | fee − partner fee for holding − dispute cost spread over all contracts | One dispute can cost more than many fees |

### 8.3 Arithmetic illustrations

These calculations show how the formulas behave. **Every input is an example, not an expectation.**

**A. One course sale.** This uses the same example as the posting table in the commerce features: price 1,000 before tax, commission 20%, partner fee 20 with recoverable tax on it.

| Line | INR |
| --- | --- |
| Commission | 200 |
| Partner fee | −20 |
| Left for delivery, review, support and fixed cost | 180 |

A refund returns the whole commission. The partner fee may stay with us. At these numbers one refunded sale uses the margin of one ninth of a good sale before any support cost.

**B. Lowest sensible price of an agent sale.** With commission rate `c`, partner fee rate `v` on the amount paid including tax rate `t`, and service cost `s` for each sale:

`lowest price = s ÷ (c − v × (1 + t))`

With c = 20%, v = 2%, t = 18% and s = INR 25, the result is 25 ÷ 0.1764 = about INR 142. Below that, each sale loses money. Finance sets the minimum price of a paid course or session from real values of `s` and `v`, before R2 opens.

**C. Employers needed to cover a team.** `paying employers = monthly fixed cost ÷ monthly contribution of one paying employer after its share of free employers`. If one paying employer contributes 1,000 and supports four free employers that cost 100 each, 600 is left. The share of free employers changes the answer as much as the price does.

### 8.4 What must be known before a forecast

| Input | Source | Earliest |
| --- | --- | --- |
| Time to verify a firm and check a post | R1 pilot records | R1 |
| Support and moderation time for each active employer and each 1,000 people | R1 pilot records | R1 |
| Share of pilot employers that sign | AS-B06 | R1 |
| Payment fee and cost of split settlement | Two written offers | Before the R2 build |
| Delivery cost for each course hour and each code run | Load tests with real files | R2 |
| Refund and dispute rate | First 90 days of sales | R2 |
| Renewal of employers and institutions | BM-14, BM-19 | 12 months after the first sale |

Finance builds the first forecast when the inputs dated R1 exist. It shows a low, middle and high case, names the source of each input, and marks the ones that are still judgement.

## 9. Cost structure

| Group | Main drivers | Behaviour | How it is controlled |
| --- | --- | --- | --- |
| People: product, engineering, design | Release scope | Fixed | One loop at a time (RSK-26) |
| Trust, verification and support | Number of new firms, posts, reports, languages | Grows with use; needs a minimum for daily cover | Better prevention, clear forms, limits for new accounts |
| Assessment content | Number of skills and leak rate | Mostly fixed for each skill | Open a skill only where real posts ask for it |
| Course review | New and changed courses | Variable | Standards before submission |
| Hosting and storage | Active people, files | Partly variable | Budget by service, reviewed monthly |
| Video, live rooms, code execution, AI | Minutes, runs, requests | Variable, can rise suddenly | Limits for each person and use case, daily alert |
| Messages | SMS, email | Variable | Email and push first, combining |
| Payment | Amount and count | Variable | Minimum price, comparison of partners |
| Sales and customer success | Institutions and enterprises | Fixed in steps | Hire after signed design partners |
| Legal, tax, insurance, outside tests | Release gates and countries | In steps | Planned for each gate, never cut to meet a date |

## 10. Funding by release

This table says what has to be paid for before income can begin. Amounts depend on OD-02.

| Release | Income | What the money buys | Evidence to release the next part |
| --- | --- | --- | --- |
| Before R0 | None | Discovery, counsel, prototypes | AS-B01 to AS-B04 decided |
| R0 | None | Safety base, delivery base | R0 gate |
| R1 | None by design | Pilot, verification, moderation, support | R1 gate and signed agreements (AS-B06) |
| R2 | RVS-01 to RVS-05 begin | Assessment, courses, commerce, finance staff | Positive contribution from paying employers, before fixed cost |
| R3 | RVS-06 to RVS-09 begin | Institution onboarding, community and child safety | Institutions sign a second season |
| R4 | RVS-10, RVS-11, RVS-14 begin | Enterprise functions, outside tests, sales | Design partners have paid |
| R5 | RVS-12, RVS-13 begin | Held payment, disputes, countries | Contribution positive after disputes |

**Cash rule.** The owner sets the number of months of cash (BM-21) at which spending is cut, and the lower number at which an orderly closing starts. The closing plan protects people first: notice, export of records, credentials that can still be checked, payout of all seller balances.

## 11. Scenarios for decisions

These describe situations and responses, without probabilities or amounts.

| Situation | Sign | Response |
| --- | --- | --- |
| Employers value evidence and pay | BM-03 and BM-09 rise, plans are bought without calls | Deepen the cluster, then the next one. Keep prices for existing customers for the period promised |
| Employers use the product but do not pay | Good BM-08, few plans | Test a success fee paid by the employer after a confirmed start, or lower the free limit for new organizations. Never charge candidates |
| Employers pay for tests and not for the pipeline | RVS-03 above RVS-01 | Lead with assessment inside other hiring systems and move connectors forward |
| Institutions pay first | Signed season agreements early | Bring R3 campus work forward, keep the student's ownership of the record |
| People buy Plus and employers do not pay | RVS-04 above RVS-01 | Treat as a warning: we would earn from hope and not from outcomes. Recheck AS-B01 |
| Variable cost for each person rises faster than income | BM-28 up, BM-20 down | Limit costly functions, raise minimum prices, reduce free allowances for tools, never for safety or data rights |
| Payment partner is late or refuses | DPN-10 late | Sell only own products by simple invoice or checkout; hold back agent sales |

A **success fee** is the main alternative to a subscription. For it: the employer pays only for a result, and Wellfound is reported to combine a monthly fee with 10% on a hire. Against it: employers may hide hires, and we gain an interest in who is hired. If it is tested, the fee is the same for every candidate of a post, and hiring teams see no difference between candidates in cost.

## 12. How prices are governed

1. A proposal states the customer problem, the expected effect on the measures in section 13, the effect on current customers, and the way back.
2. Finance prepares it, a second person approves it (PAY-B34), and the owner approves a new kind of charge, a commission change or a change to section 3.
3. The person responsible for trust and safety can stop a price that would create a reason to hide information or to weaken a check.
4. Existing subscribers get at least 30 days of notice (config). Cancelling takes no more steps than subscribing.
5. Discounts state who pays for them. Earlier prices are shown only as PAY-B08 allows.
6. Every price is reviewed twice in its first year and then yearly.

## 13. Measures

Definitions are in the [BRD](BRD.md#14-success-measures): BM-09 employer return, BM-14 institution renewal, BM-17 sellers who earn, BM-18 payout on time, BM-19 recurring revenue kept, BM-20 contribution by customer type, BM-21 months of cash, BM-28 cost to serve, BM-29 unresolved money differences.

Two further figures are kept for pricing decisions:

| ID | Measure | Definition |
| --- | --- | --- |
| BM-30 | Paid share of active employers | Organizations with a paid plan or a paid order in the month ÷ verified organizations with at least one stage decision in the month |
| BM-31 | Revenue concentration | Net revenue from the five largest customers and sellers ÷ total net revenue of the last 12 months |

Revenue is always reported as net revenue. The total value of sales by others may be shown beside it under that name, never as our revenue.

## 14. Assumptions of the model

Assumptions about demand are AS-B06, AS-B09, AS-B10, AS-B11, AS-B12, AS-B18 and AS-B19 in the BRD. These concern the model itself:

| ID | Assumption | If it is wrong | Validated by | When |
| --- | --- | --- | --- | --- |
| AS-M01 | Three free posts are enough to start and few enough to give a reason to pay | No upgrades, or few new firms | Use of the limit by active employers in the pilot | R1 pilot |
| AS-M02 | People search is what makes an employer choose a plan | The plan needs another main reason | First use after purchase and reasons at cancellation | First 90 days of R2 |
| AS-M03 | Free skill exams can be paid for from employer income | Fewer skills or fewer attempts | Cost for each exam against RVS-01 and RVS-03 | First 90 days of R2 |
| AS-M04 | One rate for each kind of sale is accepted by good sellers | Sellers bring their audience elsewhere | Terms accepted by the first 10 instructors (AS-B10) | Before the R2 build ends |
| AS-M05 | A fee on top, paid by the client, does not move contracts off the platform | Loss of protection and income | Share of contracts that continue after the first milestone | R5 pilot |
| AS-M06 | Agent treatment holds for sales by others | Revenue, tax and invoices change | Finance, counsel and tax adviser (OD-13) | Before the R2 build of payments |

## 15. Commercial opportunities kept in view

| Opportunity | Why it may fit | What would have to be decided |
| --- | --- | --- |
| Programmes paid by an employer, with openings committed | Learning, proof and work in one contract | Fair access and what happens when openings are withdrawn |
| Issuing for certification bodies | They need checkable credentials | Support duties over many years |
| Public skilling and employment programmes | One checkable outcome definition | Procurement, payment delay, data terms |
| Anonymous skill-demand reports | Useful to institutions and employers | Sample size, privacy floor, no resale of personal data |
| Verification for outside employers | They could check a shared credential in volume | The single public check stays free |

Not pursued: advertising based on personal data, sale of contact lists, fees from candidates for jobs, loans to learners, and income tied to the number of rejected or stored résumés.

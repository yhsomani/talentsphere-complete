# Risks and open decisions

This file owns the risk register, the dependency register and the decisions that only the owner, counsel or finance can take. Assumptions of the business are in the [BRD](../01-product/BRD.md#17-assumptions-and-how-they-are-tested), and technical assumptions and decisions in the [system architecture](../02-architecture/SYSTEM_ARCHITECTURE.md).

Legal entries here are planning notes, not legal advice or compliance findings. A limited primary-source check of the DPDP Act commencement notification and Rules 2025, the 2026 IT Rules amendment, the 2026 E-Commerce Amendment Rules and the CCPA dark-pattern instruments is recorded in [the production-readiness crosswalk §7](../04-engineering/PRODUCTION_READINESS_CROSSWALK.md#7-india-legal-source-verification-note), as checked on 2026-12-26. The DPDP Gazette issue date and e-Gazette identifier differ by one day; counsel must verify the operative publication date before relying on exact commencement anniversaries. This is not a complete review of applicable law; counsel must verify current consolidated instruments, later notices, TalentSphere's intermediary/e-commerce classification, applicability and required launch duties before public launch.

## 1. How the registers work

- **Likelihood and impact** are judgements (Low, Medium, High), not calculations. Impact High means that people are harmed, the law is broken or the business may end.
- **Review:** monthly by the owner, and before each release gate. A risk with High impact always has a named person, not only a role, before the release that exposes it.
- **Status** is not kept here until work starts. Then each review records the date and any change.
- A new risk takes the next number. A closed risk keeps its row and the reason.

## 2. Risk register

### 2.1 Product

| ID | Risk | Cause | Effect | Likelihood | Impact | Response | Early sign | Owner role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RSK-01 | Employers do not use the evidence | Habit, lack of time, evidence unlike the job | The central idea fails | Medium | High | Test AS-B01 before the build; show at most a few relevant items for each requirement; stop rule | BM-03 low while employers still shortlist by college | Chief Product Officer |
| RSK-02 | R1 holds too little strong evidence | Tests and issued credentials arrive in R2; organizations answer verification slowly | "Verified" career loop shows mostly claims and links | High | High | Decide OD-03; ask for verification early; reviewed work samples by hand in the pilot; honest wording | BM-02 stays low after the pilot's first month | Chief Product Officer |
| RSK-03 | People leave before adding any proof | Too much typing, unclear benefit | No supply | Medium | High | Import, one small project first, apply without a complete profile | Many started, few first evidence items | Chief Product Officer |
| RSK-04 | Evidence levels are misunderstood as a ranking of people | A scale from E0 to E4 looks like a grade | Unfair filtering, complaints | Medium | High | Words before codes, "not shown" instead of "missing", no filter that hides people without stating it | Employers ask for "E4 only" | Chief Product Officer |
| RSK-05 | Assessments are leaked, unfair or beaten with AI tools | Items reused, no trials, weak conditions | Strong evidence loses meaning | High | High | Item trials, rotation, stated conditions, reviews, appeal, honest level for each test type | Sudden score changes, items found online | Assessment lead |

### 2.2 Market

| ID | Risk | Cause | Effect | Likelihood | Impact | Response | Early sign | Owner role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RSK-06 | Both sides never meet in sufficient number | Cold start, clusters too wide | Empty lists, people leave | High | High | One cluster at a time, employers first, minimum number of openings before inviting people | Few applicants for each post, or many without interviews | Head of Hiring Business |
| RSK-07 | A larger group offers a similar path first | upGrad owns learning, test preparation and most of Internshala; Unstop and Superset serve campuses | Less attention from students and colleges | High | Medium | Neutral acceptance of outside proof; better candidate status; small employers | Shared accounts or lifetime profiles announced | Founder |
| RSK-08 | A large network or job site adds skill checks | They hold users and employers | Our difference shrinks | Medium | High | Open standards, so that our proof works there; depth in one segment | New skill badges with outside issuers | Founder |
| RSK-09 | Small employers will not pay | Low prices and free alternatives | No early income | Medium | High | Signed agreements in the pilot; charge for saved work; test a success fee | Praise without signatures | Head of Finance |
| RSK-10 | Institutions decide slowly or refuse shared ownership of records | Yearly budgets, existing vendor, fear of bad figures | R3 loses a season, which means a year | High | Medium | Start talks during R2; college checks figures first; agreement on student record | No signed pilot six months before the season | Head of Institutions |
| RSK-11 | A decision rests on a wrong market fact | Research from search summaries only | Wrong price or position; misleading claim | Medium | Medium | GEN-W07; no public use before recheck | Official page contradicts the file | Chief Product Officer |

### 2.3 Legal and social

| ID | Risk | Cause | Effect | Likelihood | Impact | Response | Early sign | Owner role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RSK-12 | Law changes or is read differently from the plan | Indian data, platform, labour and accessibility rules are moving | Rework, delay, penalties | High | High | Settings by country, age and purpose; twice-yearly check; counsel at gates | Consultations, new dates | Data Protection Lead |
| RSK-13 | Hiring on the platform disadvantages a group | Biased posts, stand-in factors, uneven tests or access | Harm to people, claims, loss of trust | Medium | High | Excluded inputs, structured scorecards, BM-10 review, adjustments, contest route | Selection rates differ by group | Head of Trust and Safety |
| RSK-14 | A minor is harmed | False age, weak guardian check, contact outside the platform | Severe harm; end of trust | Low | High | 18 or older until R3; no exceptions to the gate; limited accounts; independent review; trained staff | Adults trying to contact minors, accounts that give a new age | Child-safety lead |
| RSK-15 | A legal removal period or grievance period is missed | Very short periods, no cover at night | Loss of legal protection, harm continues | Medium | High | Daily cover before R1 opens, automatic temporary hiding, rehearsal | Slowest tenth of cases gets slower | Head of Trust and Safety |
| RSK-16 | The platform is treated as employer, aggregator, agent or recruiter | Unsettled definitions | Contributions, licences, changed contracts | Medium | High | OD-11 and OD-21 before the features open; exportable records | Inquiry or new notification | Counsel |

### 2.4 Security and trust

| ID | Risk | Cause | Effect | Likelihood | Impact | Response | Early sign | Owner role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RSK-17 | Personal data is exposed | Access error, attack, supplier, lost device | Harm to people, notices, penalties | Medium | High | Isolation tests, least access, separate keys, outside tests, rehearsed response | Unusual exports, failed access tests | Chief Technology Officer |
| RSK-18 | Submitted code escapes its sandbox | Flaw in isolation | Access to other data | Low | High | Separate account without route to core data; outside test before R2; stop switch | Unexpected network attempts | Chief Technology Officer |
| RSK-19 | An account or staff right is misused | Stolen sign-in, insider, weak recovery | Impersonation, false offers, wrong payouts | Medium | High | Second factor, step-up, two-person approval, waiting period after recovery, visible staff access | New device followed by payout change | Head of Trust and Safety |
| RSK-20 | Fake employers or recruiters reach candidates | Real company names used by outsiders, verified firm sold or misused | Fraud on people with least protection | High | High | Verification before posting, check of the person as well as the firm (OD-16), fee warnings, early limits, notice to all applicants | First messages that move people off the platform | Head of Trust and Safety |

### 2.5 Technical

| ID | Risk | Cause | Effect | Likelihood | Impact | Response | Early sign | Owner role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RSK-21 | Erasure, consent or revocation does not reach every copy | Many domains, caches, exports | Broken promise, unlawful processing | Medium | High | One request with proof from each domain, repeated tests, reconciliation | Confirmation missing after the time limit | Chief Technology Officer |
| RSK-22 | A supplier fails, changes price or leaves | Dependence for messages, media, identity, payment or AI | Parts of the service stop | Medium | Medium | Adapters, second provider for sign-in codes, exit plan, no core data only at a supplier | Error rate, contract notices | Chief Technology Officer |
| RSK-23 | AI gives wrong, unsafe or costly help | Model limits, hostile text in documents, uncontrolled use | Harmful advice, leaked data, high bills | High | Medium | One gateway, labels, confirmation, evaluation set, limits on spending, works without AI | More corrections, reports, cost for each person | Chief Product Officer |
| RSK-24 | The technical base is built for imagined scale | Wide blueprint read as a building order | Months without users | Medium | High | Only what the release needs; one application; gate reviews | Base work grows while no journey runs end to end | Chief Technology Officer |

### 2.6 Financial and people

| ID | Risk | Cause | Effect | Likelihood | Impact | Response | Early sign | Owner role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RSK-25 | Cash ends before income arrives | R1 earns nothing by design; long sales to colleges and enterprises | The company stops, people lose the service | High | High | Release-based budget, signed agreements early, stop rule, plan for orderly closing and data export | BM-21 below the level set in OD-02 | Head of Finance |
| RSK-26 | The scope is too wide for money and people available | 214 features in 22 domains | Many half-finished parts, poor quality | High | High | One loop per release; no work on later domains before the gate; removal is an accepted result | Several domains open, no exit condition met | Founder |
| RSK-27 | Money, tax or seller statements are wrong | Complex rules, refunds, several parties | Losses, claims, tax penalties | Medium | High | Property tests, rehearsal month, adviser, two-person control | BM-29 above zero | Head of Finance |
| RSK-28 | A payment partner refuses the model or stops service | Partner's risk policy; rules on collecting for others | Paid features close | Medium | High | Two candidates assessed, written approval of each flow, free flows independent | Long due diligence, new conditions | Head of Finance |
| RSK-29 | Dependence on the founder | All roles start with one person | Delay, no second opinion, burn-out | High | High | Written decisions, named deputy, early hire for product or technology, duties kept apart | Decisions wait more than a week | Founder |
| RSK-30 | Key specialists cannot be found or afforded | Assessment, trust, child safety and finance skills are scarce | A gate cannot be met | Medium | High | Contract experts early; delay the feature, not the control | Open role two months before the gate | Founder |
| RSK-31 | Moderators and support staff are harmed or overloaded | Upsetting material, volume, short legal periods | Wrong decisions, people leave | Medium | Medium | Limits by shift, rotation, support, staffing rule before growth | More reversed decisions, absence | Head of Trust and Safety |

### 2.7 Further trust and equity risks

| ID | Risk | Cause | Effect | Likelihood | Impact | Response | Early sign | Owner role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RSK-32 | An issuer or employer confirms false claims | Friendship, payment, weak control at an institution | E2 and E4 lose meaning | Medium | High | Named confirmer, sampling, withdrawal of issuing rights, corrected evidence everywhere | One confirmer with unusual volume | Head of Trust and Safety |
| RSK-33 | The product favours people with time, devices and good connections | Proof takes effort; tests need equipment | Repeats the unfairness it should reduce | Medium | High | Several forms of proof, low-data use, phone-first tasks, adjustments, "not shown" wording | Completion differs by device or language | Chief Product Officer |
| RSK-34 | Skill vocabulary cannot be used as planned | Licence limits or poor fit with Indian roles | Rework of matching | Medium | Medium | OD-08; own vocabulary with mappings; attribution | No written permission before the build | Chief Product Officer |

### 2.8 Product governance and target ratification

| ID | Risk | Cause | Effect | Likelihood | Impact | Response | Early sign | Owner role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RSK-35 | Numeric NFR targets are treated as approved service objectives without explicit ratification | The greenfield blueprint contains detailed numeric thresholds (including NFR-PERF-01–22, NFR-SCAL-01–07, NFR-REL-01–08, NFR-AVL-01–06 and NFR-REC-01–06) before real workload, team capacity, budget and service ownership are measured and approved | Overbuilt or underbuilt capacity, release gates that cannot be met, or misleading external service commitments | Medium | High | Treat values as proposed product targets; approve a release-specific workload profile, target set, capacity, cost and operating cover under OD-44; validate assumptions in NFR §16; do not describe targets as measured SLOs or contractual SLAs | A plan, vendor quote, sales claim or customer contract cites an NFR target as an approved SLO/SLA without a recorded decision | Owner and CTO, with Finance |

## 3. Dependency register

| ID | Dependency | Needed for | Needed before | If it is late or fails | Owner role |
| --- | --- | --- | --- | --- | --- |
| DPN-01 | Results of discovery (INI-01) | Decision to build | R0 build | No build of profile, evidence or hiring starts | Founder |
| DPN-02 | Budget and team | Every release | R0 build | Smaller first release, same controls | Founder |
| DPN-03 | Legal entity with authority to sign | Providers, employers, institutions | R0 | Pilot by hand only | Founder |
| DPN-04 | Counsel's review of notice, consent, terms, hiring and grievance | Opening to people outside the team | R1 opens | The opening waits | Counsel |
| DPN-05 | Hosting region and log location | Personal data storage | R0 build | Provisional choice in India with an exit plan | Chief Technology Officer |
| DPN-06 | Email and SMS providers, with registered senders for India | Sign-in codes and notices | R0 opens | Email first; SMS later | Chief Technology Officer |
| DPN-07 | Skill vocabulary source and permission | SKL-F01, fit, gaps | R1 build | Small own vocabulary for the first cluster | Chief Product Officer |
| DPN-08 | Employers and institutions that answer verification | CRD-F04 | R1 pilot | Documents and second contact; claim stays "claimed" | Head of Hiring Business |
| DPN-09 | Moderation, support and grievance cover | TRS, MSG, JOB | R1 opens | The opening waits | Head of Trust and Safety |
| DPN-10 | Licensed payment partner with split settlement | PAY, LRN, MNT, EVT | R2 build of payments | Free features open without it | Head of Finance |
| DPN-11 | Tax adviser and invoice rules | PAY-F09, payouts | R2 opens | No sale by third parties | Head of Finance |
| DPN-12 | Identity-check provider | CRD-F05, seller payouts, mentors | R2 | Manual check for few people | Data Protection Lead |
| DPN-13 | Outside test of the code sandbox | ASM-F03 | R2 opens | No code execution for the public | Chief Technology Officer |
| DPN-14 | AI supplier contract without training on user data | PLT-F07 | R2 features with AI | Features work without AI | Chief Technology Officer |
| DPN-15 | Subject experts and first instructors | ASM, LRN | During R2 build | Fewer skills covered | Head of Learning |
| DPN-16 | Institution agreement with data roles | CAM, ORG-F07 | R3 opens, before the season | A season is missed | Head of Institutions |
| DPN-17 | Independent child-safety review and approved guardian check | IDN-F09 | Any account under 18 | Stay at 18 or older | Child-safety lead |
| DPN-18 | Approval to use official document systems | Stronger verification at lower cost | R4, with application before R1 opens | Verification by organizations and documents | Data Protection Lead |
| DPN-19 | Connections to hiring, HR and identity systems | INT-48, INT-51, INT-53 | R4 | Files exchanged by hand | Chief Technology Officer |
| DPN-20 | Lawful arrangement for held money | FRL-F05, PAY-F07 | R5 build | No protected payment, therefore no freelance contracts | Head of Finance |
| DPN-21 | Local counsel, tax, payment and moderation for each country | INI-22 | Opening in that country | The country stays closed | Founder |

### 2.9 Elevated risks from owner scope decisions

Merged from `RISK_REGISTER.md` on 2026-12-29; the status lines below apply to this section only.

Canonical summary of elevated governance risks. The complete current risk, dependency, decision, and conflict register is [Risks and Open Decisions](#2-risk-register). Formal owner decisions are recorded only in the [Decision Register](../00-governance/DECISION_REGISTER.md).

#### 2.9.1 Elevated Risks from Owner Scope Decisions (`2026-12-25`)

- **R-SCOPE-01 (`OD-A01`):** Keeping `R1`–`R5` as committed scope increases maintenance, staffing, and coordination risk across 22 domains and 214 features. *Mitigation:* Enforce domain/surface tiering in documentation and gate each release on verifiable evidence.
- **R-WEDGE-01 (`OD-A02`):** Broad Indian final-year student + startup launch without a concierge evidence bundle increases cold-start and thin-liquidity churn risk. *Mitigation:* Track employer response rates and candidate conversion weekly; trigger pivot if `AS-B01` fails.

## 4. Open decisions

Each decision has a working assumption, so that the blueprint is complete without it. If the answer differs, the files that use the assumption change in the same piece of work. "Before" names the latest safe moment.

| ID | Question | Why it matters | Options | Working assumption in the blueprint | Decides | Before |
| --- | --- | --- | --- | --- | --- | --- |
| OD-01 | Is the entry plan accepted: early-career people in India with start-ups and small businesses, first in software, data and digital roles? | Sets every launch choice | Accept; begin with colleges; begin with another role family | OD-A02 in the Decision Register approves the broad student and startup entry; small businesses, role families and the ideal customer profile remain open | Owner | INI-01 starts |
| OD-02 | What money, team and dates are available, and at how many months of cash do we change the plan? | No date in the roadmap is meaningful without it | Own funds; outside investors; grants; smaller first release | Order is fixed, dates are not. No budget is stated | Owner with finance | R0 build |
| OD-03 | Is the evidence in R1 enough for new graduates? | Tests and issued credentials arrive in R2. Many new graduates have no verified job | Confirmed contributions only; add a work sample reviewed by hand; bring one test forward | Contribution confirmation (PRJ-F04) is in R1, and the pilot adds work samples reviewed by hand | Owner | R1 build |
| OD-04 | May we use the name TalentSphere, and in which classes and countries? | A forced change later costs trust and money | Clear and register; choose another name | The name is a working title | Counsel, then owner | Any public use |
| OD-05 | Where may personal data and logs be stored, and may a supplier process them outside India? | Hosting and supplier contracts | India only; India with approved exceptions; wider | Stored in India until R5; exceptions only by contract and record | Counsel | R0 build |
| OD-06 | How long must system and security logs be kept? | One reported Indian rule asks for 180 days, another for at least one year | 180 days; 12 months; longer for some types | 12 months, and deletion within 13 months (class RT-LOG). If the law asks for more, the limit rises | Counsel | R0 build |
| OD-07 | Are the retention classes right, above all 24 months for hiring records? | Some countries are reported to ask for three years for automated decisions; shorter is better for people | Keep; longer by country; shorter | 24 months in India; a country pack may set more | Counsel | R1 opens |
| OD-08 | Which skill and occupation sources may be copied, changed and shown? | Base of matching and gaps | ESCO with attribution; Indian national classification by permission; own list only | Own vocabulary with mappings; codes of other sources as references | Counsel with Chief Product Officer | R1 build |
| OD-09 | Which named officers and contacts must the company have, and when do larger duties begin? | Legal protection of the platform depends on it | Officers from the first day; at thresholds | A grievance officer from R1; fields and reports ready for larger duties | Counsel | R1 opens |
| OD-10 | Do we apply for official Indian documents and academic credit data, and for which purpose? | Could give strong evidence at low cost; approval may be slow | Apply now; apply after R1; do not apply | Apply before R1 opens. The product connects in R4 under INT-54 and works without it. Never mandatory | Owner, with counsel | R1 opens |
| OD-11 | Do job posting, candidate search or placement support need a licence, by state or for work abroad? | Work without a licence would be unlawful | No licence; register; restrict features | Domestic posts by verified employers only. Posts for work abroad are blocked until counsel answers. Candidates never pay for a job | Counsel | R1 opens |
| OD-12 | What age evidence is enough, how is a guardian verified, and does any education exemption apply? Do state limits on social features apply? | Opening to people under 18 | Approved identity token; school as witness; stay at 18 or older | 18 or older until R3; no exemption is assumed; social features can be switched off by age and region | Counsel and child-safety reviewer, then owner | Design of IDN-F09 for R3 |
| OD-13 | What is TalentSphere in each paid sale: agent for the seller or seller itself? | Contract, invoice, tax, refunds and revenue figures | Agent; seller; different by product | Agent for courses, mentoring and services of others; seller of its own subscriptions, promotion and assessments | Finance with counsel and tax adviser | R2 build of payments |
| OD-14 | Which taxes do we collect, deduct and report for each seller type, and is registration needed for small sellers? | Wrong amounts are hard to repair | By adviser's rule table | Rules are data, not code. No payout before tax details are complete | Tax adviser, finance | R2 opens |
| OD-15 | What are the first prices, commissions, free limits and refund rules? | Income and trust | Scenarios in the [business model](../01-product/BUSINESS_MODEL.md) | Values marked (config) are starting assumptions. Core use stays free for individuals | Owner with finance | R2 opens |
| OD-16 | How do we check the person who posts for a verified company before CRD-F05 arrives in R2? | Fraud often uses the name of a real firm | Work email and call back; manual document check; bring CRD-F05 forward | Proof of authority from the company domain or a call back to a published number; lower limits for new accounts | Owner, on advice of Head of Trust and Safety | R1 opens |
| OD-17 | May we ask people for demographic data to test fairness, and in what form? | Without data, unequal results may stay unseen; the data is sensitive | Voluntary and separate; outside study; none | Voluntary, separate consent, never shown to employers, only group results of 10 or more | Counsel, then owner | R2 opens |
| OD-18 | Which AI supplier and contract terms are acceptable? | Personal data, cost, location | Two suppliers under equal terms; one; none at first | No training on user data; approved location; every task works without AI | Owner with Data Protection Lead | R2 build of PLT-F07 |
| OD-19 | Who is responsible for student data when a college uses the platform, and what stays with the student? | Rights, breach duties, end of contract | College responsible for its records and we for the personal account; shared; other | The college controls its student record, and the person controls the profile and evidence | Counsel | First institution agreement |
| OD-20 | How may we present programmes with credit or degrees? | Rules restrict outsourcing of degrees | Tools only for the institution; joint display; none | The institution offers and awards. We provide tools and never market a degree as ours | Counsel | R4, LRN-F17 |
| OD-21 | Does freelance or mentoring work make us an aggregator or create employment duties? | Contributions, registration, price | Not in scope; in scope; depends on control | Not assumed either way. Worker payout totals and days can be exported. No opening in R5 without an answer. Mentoring is checked before R3 | Counsel | R3 for mentoring, R5 for freelance |
| OD-22 | What lawful product holds client money until acceptance? | The platform must not hold it | Partner's delayed settlement; bank escrow; no protection | A licensed partner or bank holds it. PAY-F07 does not open without written approval | Finance with counsel | R5 build |
| OD-23 | On what terms may employer reviews and pay reports be published? | Defamation, privacy, false reviews | Verified and moderated; summary figures only; none | Verified contributors, moderation, right of reply, at least 10 people for figures | Counsel, then owner | R4, JOB-F08 and JOB-F09 |
| OD-24 | Which country follows India, and do hiring and assessment features open there? | Several places treat them as high risk | One country with a small rule set; one with large demand; none | None chosen. Each country needs a completed country check | Owner | R5 |
| OD-25 | What insurance and limits of liability do we need? | Hiring, data, payments and advice create claims | Cover by release; self-insure | Offers are obtained before R1 opens and again before R2 | Owner with finance and counsel | R1 opens |
| OD-44 | Which NFR targets are accepted as release-specific product gates, and are any targets approved as external service objectives or contractual SLAs? | Numeric targets affect hosting cost, team coverage, release gates and customer commitments; none has been measured | Accept all blueprint targets; approve a subset per release after workload and cost evidence; revise targets; separately approve named external SLOs/SLAs | NFR values remain proposed design targets; no external service objective or SLA is approved. Security and safety controls remain governed by their owning specifications and cannot be weakened by treating performance targets as provisional | Owner with CTO and Finance | Before the R1 release target set is approved; before any external SLA/SLO is offered |

### 4.1 Order of answers

| Before | Decisions |
| --- | --- |
| INI-01 starts | OD-01 |
| R0 build | OD-02, OD-05, OD-06, OD-38, OD-39 |
| R1 build | OD-03, OD-08, OD-37, OD-44 |
| R1 opens, or any public use | OD-04, OD-07, OD-09, OD-10, OD-11, OD-16, OD-25, OD-27, OD-31, OD-32, OD-33, OD-35 |
| R2 build or opening | OD-13, OD-14, OD-15, OD-17, OD-18, OD-28, OD-29, OD-30, OD-40, OD-43 |
| R3 design or opening | OD-12, OD-19, OD-21 (mentoring), OD-26, OD-34, OD-41 |
| R4 | OD-20, OD-23 |
| R5 | OD-21 (freelance), OD-22, OD-24, OD-36, OD-42 |

## 5. Open decisions of single domains

These follow the same rules as section 4 but touch fewer files. A question that one domain can settle within the [business rules](../01-product/BUSINESS_RULES.md) is not listed.

| ID | Question | Why it matters | Options | Working assumption in the blueprint | Decides | Before |
| --- | --- | --- | --- | --- | --- | --- |
| OD-26 | Which evidence of age, guardian relationship and parental consent is accepted, and how often is it renewed? | IDN-F09 opens accounts for people aged 13 to 17 | Document check; official identity service; statement plus check of the adult | Check of the adult and a stated relationship; renewal after 12 months | Counsel | R3 design |
| OD-27 | Which recovery is offered to a person who has lost every way to sign in? | Too easy invites theft; too hard loses a career record | No recovery; repeated identity check with waiting time; staff decision | Two staff accept a repeated identity check, then 7 days of waiting. Accounts that never proved an identity cannot be recovered this way | Owner, on advice of the security lead | R1 opens |
| OD-28 | May controlled exams record camera and screen, and for how long? | Strong evidence (E4) against privacy | No recording; recording for 30 days; test centres only | Recording by separate consent, kept 30 days, with an alternative without recording | Counsel | R2 design |
| OD-29 | Which identity-check provider and documents are used, and is any national identity number excluded? | Cost per check, exclusion of people without documents | One provider; two; official service | One provider behind an adapter; no national number is stored | Owner and counsel | R2 build |
| OD-30 | Is automatic extra time in tests given without a document? | Dignity against misuse | Always ask for a document; never; automatic up to a limit | 25% or 50% extra time without a document | Owner | R2 opens |
| OD-31 | Does accepting an offer in the product form a contract, and which wording is needed? | Legal effect for candidate and employer | Contract; statement of intent; depends on country | The product records an answer to a letter from the employer and does not claim more | Counsel | R1 opens |
| OD-32 | Which words and requirements in a job post are refused, and which legal exceptions exist? | Discrimination | One list; list by country; warnings only | One list with a reviewed exception | Counsel | R1 opens |
| OD-33 | What are the exact clocks for urgent removal, complaints and breach notices, and can they be staffed at all hours from R1? | Legal duty and cost of a duty rota | Own rota; contracted service; narrower launch | The reported clocks in the security specification, with a duty rota from R1 | Counsel for the clocks, owner for the rota | R1 opens |
| OD-34 | On which ground may an employer or institution process data about its people here, when consent is not free? | Employment, learning and placement records | Contract; legal duty; consent for each optional use | Consent only for optional sharing; the organization states its own ground for the rest | Counsel | R3 design |
| OD-35 | May people outside India open accounts before their country has opened? | Foreign privacy and consumer rules may apply | Refuse; allow without targeting; allow | Allowed for individuals aged 18 or older without local marketing or sales | Counsel | R1 opens |
| OD-36 | Who bears a payment reversed after a milestone was released, and how long may money be held? | Loss and licence limits | Platform; freelancer; shared reserve | The platform does not take it from the freelancer without a decided dispute | Finance and counsel | R5 design |
| OD-37 | Which load and data volume must each release carry? | Size of tests and hosting cost | By pilot results; by partner lists | The assumptions in the [NFR](../01-product/NFR.md) (AS-N01) | Owner with the Chief Technology Officer | R1 build |
| OD-38 | Is the brand direction accepted, and is there money for paid research participants, a Hindi editor and an outside accessibility audit? | Quality claims need outside eyes | Accept; other direction; later audit | Accepted, with the audit before R1 opens | Owner | R0 build |
| OD-39 | Is a second factor required for recruiters, owners and sellers from the first day? | Safety against friction | Required; offered; required after a limit | Required | Owner | R0 build |
| OD-40 | Are the limits for unpaid internships and the terms for apprenticeships right? | Unpaid work can be unlawful; apprenticeship contracts have their own law and approvals | Refuse unpaid internships; allow with limits; leave to the employer | Unpaid internships at most 8 weeks and 20 hours a week, clearly marked; apprentices are 18 or older | Counsel | R2 opens for internships, R4 for apprenticeships |
| OD-41 | May a placement drive be limited to women or another group where the law supports it? | Lawful positive action against the rule that protected traits never filter | Refuse all; allow with a reviewed legal basis | Refused (CAM-B14) | Owner and counsel | R3 design |
| OD-42 | Do silent acceptance after 14 days and the standard rights clause hold for freelance work, in each country? | Payment to freelancers and ownership of work | Silent acceptance; reminder only; escrow agent decides | Silent acceptance after two reminders | Counsel | R5 design |
| OD-43 | Which money limits need a second approver, and how are fee and tax shared when a milestone is split? | Fraud control and correct books | Fixed limit; limit by risk | Second approver above INR 5,000 (config) for a refund outside the rule (CF-71); the fee follows the split in proportion | Finance | R2 build for refunds, R5 for splits |

## 6. Decisions taken

Formal project-owner decisions are recorded only in the [Decision Register](../00-governance/DECISION_REGISTER.md). This section intentionally does not maintain a second completed-decision table. Open decision IDs remain here until the owner or qualified professional resolves them; working assumptions and current design defaults are not approvals.

## 7. Conflicts between documents and unresolved source items

Found by review on 2026-12-26, 2026-12-28 and 2026-12-29. None is decided here: each side stays as written until the named person chooses; the choice is then made in the owning document and the line removed. Where a value protects people, build to the stricter side meanwhile.

| ID | Conflict or gap | Where | Decides |
| --- | --- | --- | --- |
| CF-01 | Shortest password: 10 or 12 characters | CTL-01; IDN-B06 | Owner with security lead |
| CF-02 | A personal session ends after 90 or 180 days in total | CTL-06; IDN-B08 | Security lead |
| CF-03 | Staff session: 15 minutes idle and 8 hours, 30 minutes and 10 hours, or 30 minutes and 8 hours | CTL-06; IDN-B08; TRS-F06.R8 | Security lead |
| CF-04 | Organization session: 12 hours idle, or 12 hours of age | CTL-06; IDN-B08 | Security lead |
| CF-05 | Which roles must use a second factor Note: CTL-02 was aligned to IDN-B10 on 2026-12-29, adding guardians and holders of an active payout account, before this was decided; confirm or restore | CTL-02 and NFR-SEC-05; IDN-B10 | Owner with security lead |
| CF-06 | The sign-in limit counts passkey attempts, or never blocks passkeys | Rate class RL-AUTH; IDN-F02.R3 | Security lead |
| CF-07 | Private file link: 5 minutes, or 15 for exports | PLT-B21; IDN-P56 | Security lead |
| CF-08 | Hidden data is removed from images only, or also from documents and video | System architecture §12; PLT-B22 | Security lead |
| CF-09 | The converter has no network, or a route to two buckets | CTL-15; system architecture §12 | Architect |
| CF-10 | An infected file is removed (no time stated), or erased after 24 hours | Security §8.5; PLT-F06 | Security lead |
| CF-11 | Permissions may be 60 seconds old, or a change must apply sooner: at the next request, or within 5 seconds on cached decisions | System architecture §11 and §24; access control; NFR-SEC-04 | Architect |
| CF-12 | Retries inside a request: once, or at most 3 | System architecture §23; engineering standards §4 | Architect |
| CF-13 | A 15-second whole request against a 30-second AI answer and the rule that a limit is shorter than the caller's | System architecture §23; engineering standards §4 | Architect |
| CF-14 | Search latency of 500 ms or 800 ms | NFR-PERF-07; PLT-F03.R1 | Product owner |
| CF-15 | 300 KB is script only, or the whole first view without media | NFR-PERF-12; PLT-B45 | Architect |
| CF-16 | Offline actions are disabled, or queued to send later | Screen specifications §3; PAT-24 | UX lead |
| CF-17 | A filtered empty list offers "Clear filters", or names the filter to remove | Screen specifications §3; PAT-02 | UX lead |
| CF-18 | A material change asks for acceptance again, but no record keeps the history: IDN-E01 holds one terms version and IDN-E10 has no terms purpose; TRS-E11 lacks several document kinds of security §12 | TRS-F07; IDN-E01; IDN-E10; TRS-E11 | Product owner with counsel |
| CF-19 | Consent purposes for research and partner sharing are missing; a visitor's consent needs no account but the record requires one | Security §8.15; IDN-E10; PLT-P45 | Product owner with counsel |
| CF-20 | Every class of data has an end, but accounts are kept without one | Security §8.16; retention class RT-ACC | Counsel |
| CF-21 | A particle celebration is asked for; the design system avoids confetti. MI-09 stays proposed | Design system §1 and §2.9 | Owner |
| CF-22 | Product choice remains open: offer password reset by one-time link, or retain code-based recovery. Security §8.1 and CTL-73 now specify the conditional token lifecycle if links are approved; this is not approval to enable the link flow | IDN-F04; Security §8.1; CTL-05/CTL-73 | Owner with security lead |
| CF-23 | Idempotency keys last 24 hours, the same as the longest offline wait, leaving no margin | API specification §3; NFR-COMP-05 | Architect |
| CF-25 | Scripts run by nonce, while public pages are cached at the edge, where one nonce would be reused | CTL-13; system architecture §11 | Security lead with architect |
| CF-26 | A file that fails conversion stays available to its owner, while a file that does not parse is refused | PLT-F06 alternative flows; CTL-67 | Security lead |
| CF-27 | Time until a file is ready: 10 MB in 30 s and a 1-hour video in 60 minutes, or 25 MB in 30 s and a first rendition of a 10-minute video in 10 minutes | NFR-PERF-14; PLT-F06.R2 | Product owner |
| CF-28 | No values yet for the limits on pixels, frames, pages, unpacked size, entries, nesting, uploads per day and open uploads; no types for recordings, exports and evidence | CTL-67, CTL-69; PLT-F06 | Security lead |
| CF-29 | Learning packages run active content on an isolated content domain that no architecture or control defines, while the file domain runs no script | PLT-F06; CTL-64 | Architect |
| CF-30 | An unsubscribe link stops working after 90 days, while every marketing message needs a working unsubscribe | PLT-P05; launch list | Owner with counsel |
| CF-31 | Consent is required by channel for marketing and separately for model training, but the record holds one marketing purpose and only external training | Security §8.15; GEN-B57; IDN-E10 | Product owner with counsel |
| CF-32 | A person with only a password or code cannot add a first second factor, export or delete the account, because each needs step-up | IDN-B09, IDN-P16; IDN-S04 | Product owner with security lead |
| CF-33 | A candidate can ask for a review of a rejection on JOB-S06, but no candidate operation sends the request | JOB-S06; REC-P30 | Product owner |
| CF-34 | A guardian is offered export and deletion for a child, but the only operation acts on the caller's own account | IDN-S18; IDN-P54 | Product owner with counsel |
| CF-35 | An approver or hiring manager with a tie to a candidate may not decide, but has no way to declare the tie | REC-B15; REC-S08 | Product owner |
| CF-36 | An organization must answer a correction request, but no role, queue or screen is named | IDN-F08; TRS-P57 | Product owner |
| CF-37 | Candidate search lists "saved search" as an output; nothing stores one | REC-F09 | Product owner |
| CF-38 | Referrals need the employer to allow them; no setting or screen holds that rule | JOB-F11; `jobs.referral.manage` | Product owner |
| CF-39 | A reporter can be asked a question, but has no screen to answer on | TRS-P12; TRS-S03 | Product owner |
| CF-40 | Verification evidence is kept 90 days after the decision in one place and 30 in another | ORG-S07 and ORG data; PLT-F06 | Owner with counsel |
| CF-41 | A guardian can pay for a minor or "Ask your guardian", but no operation sends or pays such a request | PAY-B16, PAY-F02 | Product owner with counsel |
| CF-42 | An order waiting for organization approval expires after 30 minutes like a checkout | PAY-B05; PAY data | Product owner |
| CF-43 | The employee can be offered a confirmed contribution (E2), but no operation makes or answers the offer | ORG-F09 | Product owner |
| CF-44 | A venture adviser "reads and comments", but there is no comment operation or record | VEN-F04; VEN-S roles | Product owner |
| CF-45 | An alumnus may agree to stay linked, but no operation records that agreement | ORG-B17; ORG-P52 | Product owner with counsel |
| CF-46 | What an unpublished organization page still shows publicly | ORG-P35 | Product owner |
| CF-47 | Organization two-person approvals (waivers, large issues) have no approve operation or screen; only staff approvals do | LRN-P37; CRD-P16; ASM-P22; TRS-P41 | Product owner with security lead |
| CF-48 | Who may grant an extra quiz attempt and how many; whether empty peer reviews are discarded automatically | LRN-F07; LRN-P24 | Product owner |
| CF-49 | Whether a booked exam can be cancelled or moved, the deadline, the refund and the attempt count | ASM-F08; ASM-P42 | Product owner |
| CF-50 | Staff action for a platform-exam incident; effect of deleting a mock interview on the partner's copy | ASM-F06; ASM data | Product owner |
| CF-51 | Whether a community owner may lift a long or permanent bar early | COM-B17; COM-P09 | Product owner |
| CF-52 | Whether people who have not registered may ask an organizer a question, and how the question opens a thread | EVT-S02; MSG-B09 | Product owner |
| CF-53 | Whether a draft event can be deleted | EVT-F01 | Product owner |
| CF-54 | Whether posts, threads and events can be saved, and whether messages take reactions | Design system "bookmark = save"; MSG-F01 | Product owner |
| CF-55 | "Save a mentor" and "saved mentors" appear with no operation, record or control | MNT-F02; MNT-S03 | Product owner |
| CF-56 | Following a thread, invitation links and hand-over acceptance have data attributes now; their retention and privacy codes are not reviewed | COM-F02; community data | Data owner |
| CF-57 | Who may credit lost time or void an attempt: the assignment creator operation or only a named reviewer | ASM-B20; ASM-P26 | Product owner |
| CF-58 | Whether a team grade counts for every confirmed team member | LRN-F05; LRN-E08 | Product owner |
| CF-59 | Whether feedback a person wrote for a mock interview partner stays after that person deletes the session | ASM-P54; ASM data | Product owner with counsel |
| CF-60 | A recruiter in charge is filtered on but never set, and candidate notes and internal tags have no write operation | REC-E04, REC-E11; REC-P08, REC-P42 | Product owner |
| CF-61 | How long a declined request to join an organization is kept, and whether the person may ask again | ORG-P12; ORG-E01 | Product owner |
| CF-84 | Whether a named helper may ever act for an adult who needs help. Until decided, no other adult may consent or act (IDN-F07.R8) | IDN-F07, IDN-F08; access control §3.1 | Product owner with accessibility and privacy leads |
| CF-85 | A candidate whose account is restricted for conduct can still answer and attend an open interview, and no safety exception is written | Access control §3.1; JOB-F06.R11 | Product owner with trust lead |
| CF-86 | The partner scope `applications.stage.write` is defined, but no operation requires it | Access control §16; PLT-F10 | Product owner with architecture lead |
| CF-87 | R1 is said to earn nothing, but OD-A03 requires a real payment test in R1, and no R1 payment integration exists. Proposal, not approved: name the revenue stream tested and how it is collected | BRD; business model; integration specification; OD-A03 | Owner |
| CF-88 | The BRD offers help in person and chasing answers, while OD-A02 excludes a concierge bundle. Proposal, not approved: record it as pilot-only operations | BRD; OD-A02 | Owner |
| CF-89 | The free practice set has no size and no rule on showing solutions. Proposal, not approved: set both | Business model; ASM-F04 | Product owner |
| CF-90 | No rule says when a test credit is taken or what happens at zero. Proposal, not approved: take it at start and return it if the attempt is voided | Business model | Product owner |
| CF-91 | No rule says who gets seats when there are too few. Proposal, not approved: the lead chooses | ORG feature specification | Product owner |
| CF-92 | The billing manager is asked to secure money but holds no freelance permission. Proposal, not approved: grant securing only | FRL feature specification; CAM screens; access control | Product owner with security lead |
| CF-93 | Automatic acceptance does not cover every case of the notice before it, for example when only early reminders arrived. Proposal, not approved: extend once, then staff decide | CAM and FRL feature specification | Owner with counsel |
| CF-94 | No result is defined when both parties stay silent until the payment partner's holding limit. Proposal, not approved: staff decide | FRL feature specification | Owner with finance |
| CF-95 | A booking by request made under 24 hours ahead expires at once. Proposal, not approved: refuse such requests | MNT feature specification | Product owner |
| CF-96 | Mentoring money is released after 3 days, the same as the 72-hour window to report a problem. Proposal, not approved: release after the window closes | MNT feature specification | Product owner with finance |
| CF-97 | The 72-hour limit on an automatic hold could expose child-safety or intimate-image content again. Proposal, not approved: add an exception | TRS-B01 | Owner with child-safety lead |
| CF-98 | Two access-grant life cycles differ, including emergency approval, ticket confirmation and co-browsing. Proposal, not approved: access control governs | Trust feature specification; access control; trust data model | Security lead |
| CF-99 | A rollback may be approved after the fact, while TRS-B20 requires approval for every change. Proposal, not approved: state the exception in TRS-B20 | TRS-B20 | Product owner |
| CF-100 | Two contact codes may give immediate account recovery without the waiting time. Proposal, not approved: require one proof that is not a contact | IDN-F04 | Security lead |
| CF-101 | The audiences for people under 18 differ between documents, and "connections" cannot be used. Proposal, not approved: use the access control set | PRO-B04; SOC-B29; access control; data dictionary | Owner with child-safety lead |
| CF-102 | "Open to work" shown to all signed-in people lets the person's employer see it, and recruiter consent does not cover that audience. Proposal, not approved: remove that audience | PRO feature specification | Product owner with counsel |
| CF-103 | Pay expectation is shown to recruiters in one place and never returned in another. Proposal, not approved: state that the second rule covers search only | IDN-F and JOB feature specifications | Product owner |
| CF-104 | A deletion blocked by an open payout, dispute or hold can exceed the 30-day erasure limit. Proposal, not approved: erase the rest by day 30 | IDN-F08; TRS-F07; NFR-PRIV-03 | Counsel |
| CF-105 | Deletion is carried out at day 30 in one rule and only scheduled then, with 14 days of grace, in another. Proposal, not approved: erase at day 30 | Identity feature specification | Product owner with counsel |
| CF-106 | A regional default switches analytics on, while consent is otherwise unticked. Proposal, not approved: keep a default only where no consent is needed | Identity feature specification | Product owner with counsel |
| CF-107 | Using accepted-offer pay for pay insights needs a consent purpose that does not exist. Proposal, not approved: add the purpose | JOB feature specification; IDN-E10 | Product owner with counsel |
| CF-108 | An application lapses after 30 days even with a live offer or a booked interview. Proposal, not approved: exclude those | JOB feature specification | Product owner |
| CF-109 | Search orders results by the number of required skills, against the rule of no merit order. Proposal, not approved: remove that order | JOB feature specification; REC-B03 | Product owner |
| CF-110 | No rule covers a minor who joins a session that is already being recorded. Proposal, not approved: stop recording | LRN feature specification | Owner with child-safety lead |
| CF-111 | No retention or owner duties are set for the archive of a community without an owner. Proposal, not approved: set both | COM-B04 | Product owner with counsel |
| CF-112 | Booking needs an adult mentee, while MNT-B19 allows minors in programmes. Proposal, not approved: add the programme exception once the under-18 gates pass | MNT-B19; MNT feature specification | Owner with child-safety lead |
| CF-113 | No grading deadline applies when two reviews disagree. Proposal, not approved: reuse the two 7-day limits | LRN feature specification | Product owner |
| CF-114 | The number of offer tries, the drive waiting list and the venture confirmation deadline have no rule. Proposal, not approved: define each | CAM and VEN feature specification | Product owner |
| CF-115 | The automatic deadline extension after an outage has no trigger and no decider. Proposal, not approved: a declared incident, decided by the incident lead | FRD | Product owner |
| CF-116 | No rule says whether the second group of home blocks can be hidden. Proposal, not approved: it cannot | PRD; FRD | Product owner |
| CF-117 | Readiness outcomes "unknown" and "needs work" can both apply. Proposal, not approved: "Unknown" wins | CAR feature specification | Product owner |
| CF-118 | The database recovery point is 5 minutes and the file recovery point 24 hours, so references can break. Proposal, not approved: accept and reconcile until R4 | NFR | Architect |
| CF-119 | Release gates require whole journeys that finish in later releases. Proposal, not approved: gate on the steps of that release | PRD | Product owner |
| CF-120 | The launch pivot is triggered by a test that runs before the build. Proposal, not approved: use the measure taken after launch | Risk register | Owner |
| CF-121 | Evidence levels are not agreed for controlled tests, contests, hackathons, published projects, endorsements and former-manager confirmations. Proposal, not approved: one derivation table in the skills specification | SKL feature specification; integration specification | Product owner |
| CF-122 | The feed ranking weights and the integrity review threshold have no value. Proposal, not approved: set configuration values | SOC and ASM feature specification | Product owner |
| CF-123 | The default time of 48 hours for an event is not stated in EVT-B08. Proposal, not approved: require an explicit choice | EVT-B08; ORG feature specification | Product owner |
| CF-124 | Trust staff cannot restrict closed or archived items. Proposal, not approved: allow it, with reversal to the earlier state | FRD | Product owner with security lead |
| CF-125 | Row security gives staff rows only with an access grant, so moderators, finance and privacy staff see none. Proposal, not approved: add staff access limited to their permissions | Data architecture; access control | Security lead with architect |
| CF-126 | The rule that nobody grants what they do not hold stops owners from assigning recruiter roles. Proposal, not approved: exempt role administration by owners | Access control | Security lead |
| CF-127 | Recruiters may manage assessment adjustments and decide integrity cases, while an employer must never learn of an adjustment. Proposal, not approved: platform staff only | Access control; SKL feature specification | Security lead |
| CF-128 | Minors, mentor applicants, hiring managers and community owners lack permissions that their features need. Proposal, not approved: grant narrowly; minors follow organizations only | Access control; feature specifications | Security lead |
| CF-129 | Audience values differ between access control, the data model, the API and INT-03. Proposal, not approved: use the access control set | Access control; data dictionary; INT-03 | Architect |
| CF-130 | A report may carry at most 20 messages in one place and 50 in another. Proposal, not approved: 20 | TRS-P01; MSG-B13; MSG-S07 | Product owner |
| CF-131 | The path /v1/me/connections is used by two domains. Proposal, not approved: rename the platform one | API specification | Architect |
| CF-132 | Signed links last 5 minutes by rule, 15 minutes for resumes and 4 hours for course media (beyond CF-07). Proposal, not approved: name the exceptions | Security specification; identity and learning API | Security lead |
| CF-133 | Export links are valid for 7 days in one place and 24 hours in others. Proposal, not approved: 7 days is the maximum | Security specification; API specifications | Security lead |
| CF-134 | A room token lasts 2 minutes or 10 minutes. Proposal, not approved: allow a shorter time for each domain | Learning API; PLT-F11.R6; system architecture | Architect |
| CF-135 | A cached public profile may show older content for 60 seconds, while narrowing takes effect at once. Proposal, not approved: no edge cache for profiles | System architecture; PRO-B09 | Security lead with architect |
| CF-136 | The block on retrying the age check has no mechanism. Proposal, not approved: a signed marker in the browser | Security specification; IDN-P02 | Security lead |
| CF-137 | Some staff actions are served on the public host. Proposal, not approved: staff host only | Security specification | Security lead |
| CF-138 | A self-arranged supervisor has no way to confirm with a placement link. Proposal, not approved: a single-use confirmation operation | Campus API | Architect |
| CF-139 | The operation that excuses an absence names no round. Proposal, not approved: add the round | Campus API | Architect |
| CF-140 | Equality answers can be linked to a person through the consent record. Proposal, not approved: store them without a link | Jobs data dictionary; accessibility | Counsel with data protection lead |
| CF-141 | Staff action values are described in prose only. Proposal, not approved: publish the lists | Trust API | Architect |
| CF-142 | Community moderation records, course appeals and licence claims have nowhere to be stored. Proposal, not approved: extend the entities | Trust and skills data dictionaries | Architect |
| CF-143 | The search freshness alert is 5 minutes against a target of 60 seconds. Proposal, not approved: keep it and label it as the alert threshold | Observability; NFR-PERF-08 | Architect |
| CF-144 | Switches meant to be permanent meet a 180-day flag expiry. Proposal, not approved: renew each time | Deployment and operations; TRS-B21 | Product owner |
| CF-145 | Emergency accounts are reviewed the next day, while CF-66 set two people, 30 minutes and 2 days. Proposal, not approved: CF-66 covers them | Deployment and operations; CF-66 | Security lead |
| CF-146 | AI use cases have no risk tier, and the AI governance file is not in the Document Registry. Proposal, not approved: assign tiers and register the file | AI governance; Document Registry | Owner |
| CF-147 | An R0 task depends on TRS-F08, which is an R1 feature. Proposal, not approved: move account joining to R1 | Identity backlog; TRS-F08 | Product owner |
| CF-148 | The roadmap starts from an empty start although a codebase exists. Proposal, not approved: say that the plan is greenfield by intent | Implementation roadmap; system architecture | Owner |
| CF-149 | The code review specification words agent merging differently from the agent policy. Proposal, not approved: the agent policy governs | Code review specification; AGENTS.md | Owner |
| CF-150 | The test strategy says no test exists but sets a rule for existing test files, and a dated code audit sits among the specifications. Proposal, not approved: reword and move the audit out | Test strategy; security audit file | Architect |
| CF-151 | Governance cites an owner decision of 2026-12-24 that the Decision Register does not record. Proposal, not approved: record it if it was made, otherwise remove the citation | GOVERNANCE §9; Decision Register | Owner |
| CF-152 | It is not stated whether self-reported values count toward the floor of 10 people. Proposal, not approved: they do not | Business rules test fixture; pay insight rules | Product owner |
| CF-153 | A deep link for a restricted account returns to the status page, while restricted means read-only. Proposal, not approved: read-only for the person's own data only | Screen transition catalogue; screen specifications | UX lead with security lead |
| CF-154 | No behaviour is set when a test adjustment is undecided as the window closes. Proposal, not approved: the window moves, with a written reason and an appeal | Screen transition catalogue; ASM-F06 | Product owner |
| CF-155 | A missed grievance answer date has no escalation. Proposal, not approved: escalate to a named privacy lead | Screen transition catalogue | Data protection lead |
| CF-156 | Leaving course checkout unpaid is not specified. Proposal, not approved: the order expires and the seat is released | Screen transition catalogue | Product owner |
| CF-157 | Disability is never an analytics field, while equality data with consent includes it. Proposal, not approved: drop the topic until counsel confirms | Accessibility; jobs data dictionary | Counsel |
| CF-158 | Adjustment needs are removed after the appeal period in one rule and kept 24 months in another. Proposal, not approved: 24 months only when the person chooses reuse | Accessibility; skills data dictionary | Data protection lead |
| CF-159 | A late adjustment answer moves the deadline, but assessment delivery has no such rule. Proposal, not approved: add it to assessment delivery | Accessibility; ASM-F06 | Product owner |
| CF-160 | The private list of adjustment needs has no data entity. Proposal, not approved: drop it for now | Accessibility; data dictionary | Product owner |
| CF-161 | A restricted employer's drives "continue as agreed", while running applications are paused. Proposal, not approved: say that applications are paused | Campus screens; TRS-B26 | Product owner |
| CF-162 | The promised staff check, when nobody else can decide, has no action or trigger. Proposal, not approved: refer automatically | CAM-S18; CAM-B30 | Product owner |
| CF-163 | A staff role may end after 12 months on the screen and 6 months in access control. Proposal, not approved: 6 months | Trust screens; access control | Security lead |
| CF-164 | People Admin can approve an offer above the band without permission to see pay. Proposal, not approved: require that permission to approve | Jobs screens; access control | Security lead |
| CF-165 | The mentor search needs age 18 but is listed as a public page. Proposal, not approved: remove it from public pages until a safeguarding decision | Information architecture; MNT screens | Owner with child-safety lead |
| CF-166 | The time zone is edited on two screens. Proposal, not approved: platform settings owns it | IDN-S09; PLT-S22 | UX lead |
| CF-167 | Learning paths and academic programmes use one address. Proposal, not approved: one list with a type filter | LRN-S12; screen specifications | UX lead |
| CF-168 | No rule says where other participants go after a meeting. Proposal, not approved: back to the page they came from | PLT-S21 | UX lead |
| CF-169 | No screen is named after a request to join two accounts. Proposal, not approved: the staff ticket screen | IDN-S08; TRS-S20; IDN-F03.R9 | UX lead |
| CF-170 | "Set as my goal" is named for the job page but missing from that screen. Proposal, not approved: add the action | CAR-F01; JOB-S02 | Product owner |

# Implementation roadmap

This file owns the order of work from an empty start to production and later growth: releases, initiatives, dependencies, gates and exit conditions. Epics and engineering tasks are in the `BACKLOG.md` of each [feature module](../features/README.md). Dates and staffing are not set here: they depend on funding and team size, which only the owner can decide ([open decisions](RISKS_AND_OPEN_DECISIONS.md)).

## 1. How the plan is built

- **Greenfield by intent.** The plan does not assume the code that is in this repository.
- **Loops, not layers.** Each release gives a real group of people a complete result. Infrastructure is built when the first feature needs it, except the safety base in R0.
- **Work breakdown.** Initiative → epic (`-K`) → feature (`-F`) → user story (`.U`) → engineering task (`-W`).
- **A release may start before the previous one is fully out,** but it may not open to users before the previous release has met its exit conditions.
- **Complexity** is a judgement: Low (known pattern, one domain), Medium (several domains or a provider), High (new risk, many domains or legal weight).

```mermaid
flowchart LR
  R0[R0 Foundation] --> R1[R1 Verified career loop]
  R1 --> R2[R2 Learn and prove]
  R2 --> R3[R3 Network and campus]
  R3 --> R4[R4 Enterprise]
  R3 --> R5[R5 Open marketplace]
  R4 --> R5
```

## 2. Initiatives

| ID | Initiative | Release | Objectives | Priority | Complexity |
| --- | --- | --- | --- | --- | --- |
| INI-01 | Discovery and validation | before R0 | BO-1, BO-2, BO-3 | Must | Medium |
| INI-02 | Delivery and operations base | R0 | BO-10 | Must | Medium |
| INI-03 | Identity, access and consent | R0 | BO-9 | Must | High |
| INI-04 | Shared platform services | R0 to R1 | BO-10 | Must | High |
| INI-05 | Professional identity and evidence | R1 | BO-1 | Must | High |
| INI-06 | Hiring loop | R1 | BO-2, BO-3 | Must | High |
| INI-07 | Trust and support | R1 | BO-9 | Must | High |
| INI-08 | Learning | R2 | BO-4 | Must | High |
| INI-09 | Assessment and credentials | R2 | BO-1, BO-4 | Must | High |
| INI-10 | Commerce | R2 | BO-7, BO-8 | Must | High |
| INI-11 | Career guidance | R2 to R3 | BO-2, BO-4 | Must | Medium |
| INI-12 | Network and communities | R3 | BO-6 | Must | High |
| INI-13 | Campus and institutions | R3 | BO-5 | Must | High |
| INI-14 | Mentorship | R3 | BO-7 | Must | Medium |
| INI-15 | Participation of minors | R3 | BO-5, BO-9 | Must | High |
| INI-16 | Events and competitions | R3 to R4 | BO-6 | Must | Medium |
| INI-17 | Enterprise hiring | R4 | BO-3, BO-8 | Should | High |
| INI-18 | Enterprise learning and workforce | R4 | BO-5, BO-8 | Must | High |
| INI-19 | Developer platform and mobile | R4 | BO-10 | Should | High |
| INI-20 | Freelance marketplace | R5 | BO-7, BO-8 | Must | High |
| INI-21 | Ventures | R5 | BO-2, BO-6 | Should | Medium |
| INI-22 | Further countries and languages | R5 | BO-8 | Should | High |

## 3. Initiative details

### INI-01 Discovery and validation

| Aspect | Specification |
| --- | --- |
| Business objective | Test the riskiest assumptions before paying to build on them |
| Scope | Interviews and prototype tests with students, graduates, small employers and placement officers; legal review of open decisions that block R0 and R1; check of the market facts in the competitive strategy against official pages; provider selection |
| Features | None. It tests the reasons behind PRO, SKL, CRD-F04, JOB and REC |
| Dependencies and prerequisites | The owner's agreement on entry segment and budget |
| Deliverables | Findings for each assumption; clickable prototype of UJ-03 and UJ-14; signed-off content for notices and consent; provider shortlist with terms |
| Risks | People are polite; ask for behaviour, such as sharing a job post or an evidence link, not opinions |
| Acceptance | Each AS-B assumption marked for R1 has a result and a decision |
| Exit | The owner confirms, changes or stops the entry plan in writing |

Tasks:

| Task | Objective and description | Domain | Depends on | Expected outcome | Acceptance | Verification |
| --- | --- | --- | --- | --- | --- | --- |
| GEN-W01 | Interview at least 15 people of each entry group about their last real application or hire | Product | — | Ranked problems with quotes kept under consent | Each claim about a problem in the BRD is supported, changed or removed | Review by the owner |
| GEN-W02 | Test whether employers open and use evidence: a manual trial with real openings | SKL, REC | GEN-W01 | Observed use of evidence in shortlisting | Result against the threshold set before the trial | Trial record |
| GEN-W03 | Test whether organizations answer verification requests, by email and by phone | CRD | GEN-W01 | Response rate and time by type of organization | Default waiting periods set from data | Trial record |
| GEN-W04 | Prototype and test UJ-03 on small phones, by keyboard and with a screen reader | PRO, JOB | GEN-W01 | Problems and fixes | At least 8 of 10 people finish without help | Usability sessions |
| GEN-W05 | Legal review of privacy notice, consent, terms, hiring rules, grievance process and age rule | TRS, IDN | — | Written advice | Every open decision marked "before R1" has an answer | Counsel's sign-off |
| GEN-W06 | Select hosting region, email, SMS, identity and storage providers against the criteria in the system architecture | PLT | — | Decision records | Each has a fallback and an exit plan | Architecture review |
| GEN-W07 | Recheck every market fact marked "reported" that a decision relies on | Product | — | Corrected competitive strategy | Each fact used has an official source and date | Second reader |

### INI-02 Delivery and operations base

| Aspect | Specification |
| --- | --- |
| Business objective | Change the system safely and often |
| Scope | Repository structure, module boundaries, environments, pipeline, infrastructure as code, secrets, observability, backup, design tokens and base components, test data |
| Features | Supports all; no user feature |
| Dependencies and prerequisites | INI-01 provider decisions |
| Deliverables | A trivial module that runs through every layer to production with a flag, tests, traces, an alert and a rollback |
| Risks | Building a platform for imagined scale. Limit: only what R1 needs |
| Acceptance | A change reaches staging without manual steps; a restore to a point in time is done; a rollback takes less than 10 minutes |
| Exit | Two engineers who did not build it can release and restore from the written procedure |

| Task | Objective and description | Domain | Depends on | Expected outcome | Acceptance | Verification |
| --- | --- | --- | --- | --- | --- | --- |
| GEN-W10 | Create the application skeleton with one example module, enforced boundaries and database schema per domain | All | GEN-W06 | Walking skeleton | A forbidden import fails the build | Pipeline test |
| GEN-W11 | Build the pipeline with the gates of the test strategy and signed artefacts | All | GEN-W10 | Same artefact in every environment | Merge gate blocks a planted fault of each type | Fault planting |
| GEN-W12 | Define environments, network, database, storage and secrets as code | PLT | GEN-W06 | Staging can be recreated | Staging rebuilt from nothing | Rebuild |
| GEN-W13 | Add structured logs with redaction, traces, metrics, error reports and the first alerts | PLT | GEN-W10 | One request can be followed across parts | A planted secret does not reach the logs | Test and search |
| GEN-W14 | Set up backup, point-in-time recovery and the restore procedure | PLT | GEN-W12 | Recovery point and time within NFR | Timed restore | Drill |
| GEN-W15 | Implement the outbox, relay, consumer base with deduplication, dead letters and replay | PLT | GEN-W10 | Reliable events | TSC-09 and TSC-10 pass | Integration tests |
| GEN-W16 | Implement API base: errors, request IDs, idempotency, paging, limits, versions, OpenAPI | PLT | GEN-W10 | Every operation inherits it | Contract suite passes on the example module | Contract tests |
| GEN-W17 | Implement tenant context with row-level policies and the generated access suite | IDN | GEN-W10 | Two lines of isolation | Suite finds a planted leak | Security tests |
| GEN-W18 | Implement tokens, typography for Latin and Devanagari, layout templates and base components with accessibility tests | Design | GEN-W10 | Component library | Each base component passes keyboard and screen-reader checks | Component tests, manual check |
| GEN-W19 | Create the synthetic data generator and test accounts | All | GEN-W10 | Realistic safe data | Covers the list in the test strategy | Review |

### INI-03 to INI-22

Tasks for these initiatives are in the backlog files; the table states what the initiative adds.

| ID | Scope and features | Dependencies and prerequisites | Deliverables | Main risks | Acceptance | Exit |
| --- | --- | --- | --- | --- | --- | --- |
| INI-03 | IDN-F01 to IDN-F08, ORG-F01, ORG-F02, TRS-F06, TRS-F07 ([backlog](../features/identity-profile/BACKLOG.md)) | INI-02; age, notice and consent text approved | Accounts, sessions, contexts, permissions, consent, export, deletion, staff access, audit | Account takeover; incomplete erasure | E2E-01 passes | Security test finds no open severity 1 or 2 |
| INI-04 | PLT-F01, PLT-F06 in R0; PLT-F02, PLT-F03, PLT-F09, PLT-F11, PLT-F12, PLT-F13 in R1; PLT-F05 in R2 ([backlog](../features/trust-platform/BACKLOG.md)) | INI-02 | Notifications, files, search, home, analytics, scheduling, languages, help | Every domain waits for it: build the interface first, then depth | Two domains use each service without special cases | Freshness and delivery within NFR |
| INI-05 | PRO-F01 to PRO-F07, SKL-F01 to SKL-F03, ORG-F05, CRD-F01, CRD-F04, PRJ-F01, PRJ-F04, CAR-F01 ([profile](../features/identity-profile/BACKLOG.md), [skills](../features/skills-assessment-credentials/BACKLOG.md), [portfolio](../features/portfolio-career-mentorship/BACKLOG.md)) | INI-03, INI-04, and TRS-F02 from INI-07 for organization verification; taxonomy source and licence decided | Profile, résumé, skills, evidence, verification, projects, goal | Too much typing before value; organizations do not answer | A new person has a useful profile and one supported skill in their first session | Median time to a first useful profile meets the target set in INI-01 |
| INI-06 | JOB-F01 to JOB-F06, REC-F02, REC-F03, REC-F05 to REC-F08, ORG-F04, ORG-F06, SKL-F06, MSG-F01 to MSG-F03, MSG-F05, the block and mute part of SOC-F01 (SOC-W01, SOC-W02) ([jobs](../features/jobs-recruitment/BACKLOG.md), [organizations](../features/organizations-commerce/BACKLOG.md), [messaging](../features/social-community-events/BACKLOG.md)) | INI-05, INI-07 | Posting, search, application, pipeline, interviews, offers, messages | Fake employers; empty marketplace; applicants without an answer | E2E-02 and E2E-03 pass | A closed pilot completes real hires, and every applicant had an outcome |
| INI-07 | TRS-F01 to TRS-F05, TRS-F08 to TRS-F10 ([backlog](../features/trust-platform/BACKLOG.md)) | INI-03; trained staff; grievance process approved | Reports, cases, appeals, fraud signals, support, privacy operations | Launching before the team can respond | E2E-04 passes; response targets are met in a rehearsal | Cover for every day of operation is in place |
| INI-08 | LRN-F01 to LRN-F07, LRN-F10 to LRN-F16 ([backlog](../features/learning/BACKLOG.md)) | INI-04, INI-09 for graded work, INI-10 for paid courses | Catalogue, player, assignments, projects, paths, studio, review, certificates | Weak content; media cost | E2E-05 and E2E-07 pass | First reviewed courses close real gaps from live postings |
| INI-09 | ASM-F01 to ASM-F09, ASM-F13, CRD-F02, CRD-F03, CRD-F05, CRD-F06, REC-F04 ([backlog](../features/skills-assessment-credentials/BACKLOG.md)) | INI-05; outside sandbox test | Question bank, workspace, execution, delivery, evaluation, appeals, credentials | Sandbox escape; leaked items; unfair items | E2E-06 and E2E-08 pass; escape suite passes | Item quality reviewed on real attempts |
| INI-10 | PAY-F01 to PAY-F04, PAY-F06, PAY-F08 to PAY-F10, JOB-F10, REC-F09, REC-F10, REC-F12 ([backlog](../features/organizations-commerce/BACKLOG.md)) | Licensed partner contract; tax advice; prices approved by the owner | Catalogue, checkout, subscriptions, payouts, refunds, invoices, ledger | Wrong tax or books; subscription complaints | Money property tests pass; books reconcile to zero for a rehearsal month | Finance closes a month from the product alone |
| INI-11 | CAR-F02 to CAR-F09, PLT-F04, PLT-F07, PLT-F08, JOB-F07, CAM-F01, PRJ-F02, PRJ-F03 ([backlog](../features/portfolio-career-mentorship/BACKLOG.md)) | INI-08, INI-09 | Gap view, plan, readiness, paths, recommendations, assistant, portfolio, internships | Advice that is wrong or discouraging | Every suggestion shows a reason that testers can explain back | Plan items lead to completed proof in the pilot |
| INI-12 | SOC-F01 to SOC-F06, SOC-F08, SOC-F09, MSG-F04, COM-F01 to COM-F05, PRO-F08, PRO-F09, SKL-F04, SKL-F05, PRJ-F05, PRJ-F06 ([backlog](../features/social-community-events/BACKLOG.md)) | INI-07 proven at volume | Connections, feed, posts, articles, pages, communities | Spam; low-value content | UJ-20 passes; report rate and response stay within target | Three pilot communities run for 8 weeks with their own moderators |
| INI-13 | ORG-F07, CAM-F02, CAM-F03, CAM-F05, CAM-F06, CAM-F08 ([campus](../features/campus-freelance-ventures/BACKLOG.md), [organizations](../features/organizations-commerce/BACKLOG.md)) | INI-06; institution agreement and data roles approved | Student records, drives, internships, reports | One season a year: a late release loses a year | E2E-09 passes | One institution completes a real drive and signs its report |
| INI-14 | MNT-F01 to MNT-F04, MNT-F07, ASM-F10, ASM-F11 ([backlog](../features/portfolio-career-mentorship/BACKLOG.md)) | INI-10, CRD-F05 | Mentors, booking, sessions, safeguarding, mock interviews | Misconduct; no-shows | E2E-10 passes | Safeguarding process rehearsed |
| INI-15 | IDN-F09 and the limits in every domain ([backlog](../features/identity-profile/BACKLOG.md)) | INI-07, INI-13; counsel's and a child-safety reviewer's approval | Guardian consent, limited accounts, change at 18 | Harm to a child | E2E-11 passes; independent review has no open finding | Written approval from counsel and the reviewer |
| INI-16 | EVT-F01 to EVT-F06, EVT-F08, LRN-F08, LRN-F09, LRN-F19, LRN-F20 ([backlog](../features/social-community-events/BACKLOG.md)) | INI-12; live rooms | Events, tickets, hackathons, contests, cohorts, live classes | Load at fixed times | UJ-21 passes; contest rehearsed at twice the expected load | Results of a pilot contest stand after review |
| INI-17 | REC-F01, REC-F11, REC-F13, REC-F14, ASM-F12, JOB-F08, JOB-F09, JOB-F11, JOB-F12, CAM-F04, CAM-F07, CAM-F09, EVT-F07 ([backlog](../features/jobs-recruitment/BACKLOG.md)) | INI-06, INI-18 for units | Requisitions, custom workflow, agencies, handover, insight, referrals | Complexity reaches small employers | UJ-15 and UJ-16 pass; a small employer sees no new required step | A pilot enterprise runs one full role |
| INI-18 | ORG-F03, ORG-F08 to ORG-F11, IDN-F10, PAY-F05, LRN-F17, LRN-F18, SKL-F07, MNT-F05, MNT-F06, COM-F06 ([backlog](../features/organizations-commerce/BACKLOG.md)) | Contract and data terms approved | Units, sign-in, directory, assigned learning, workforce skills, mobility | Employee surveillance; misuse of private learning | E2E-12 passes; employees see exactly what the employer sees | Outside isolation test passed |
| INI-19 | PLT-F10, PLT-F14, CRD-F07, SOC-F07, SOC-F10, SOC-F11, CAM-F10, PRJ-F07 ([backlog](../features/trust-platform/BACKLOG.md)) | Stable interfaces from R3 | Public API, webhooks, mobile apps, portable credentials, creator tools, school explorer | Partners misuse data | A partner integrates from public documents alone | Two partners live in a pilot |
| INI-20 | FRL-F01 to FRL-F08, PAY-F07 ([backlog](../features/campus-freelance-ventures/BACKLOG.md)) | INI-10; licensed held-funds arrangement; labour and tax advice | Services, briefs, contracts, protected payment, disputes | Payment law; off-platform deals | E2E-13 passes; held funds reconcile daily | Pilot contracts complete, with at least one resolved dispute |
| INI-21 | VEN-F01 to VEN-F04, COM-F07 ([backlog](../features/campus-freelance-ventures/BACKLOG.md)) | INI-14, INI-12 | Venture workspace, matching, programmes, paid membership | Mistaken for investment service | UJ-13 passes; counsel approves the wording | One incubator completes an intake |
| INI-22 | PRO-F10 and country packs under PLT-F12 ([backlog](../features/trust-platform/BACKLOG.md)) | Legal, tax, payment and moderation cover for each country | A country pack: law, language, currency, tax, providers, safety | Opening without local cover | The country checklist is complete | The owner approves each country |

## 4. Gates between releases

| Gate | Conditions |
| --- | --- |
| R0 → R1 build | E2E-01; isolation suite; timed restore; rollback; staff access with audit; OD-A05 and OD-A10 decided |
| R1 opens to a closed group | INI-05, INI-06 and INI-07 accepted; outside security test with no open severity 1 or 2; legal texts approved; support and moderation cover; OD-A04 and OD-A06 decided; legal entity and tax advice in place before the first payment-test invoice |
| R1 opens publicly | Pilot exit conditions; service objectives met for 4 weeks; every applicant in the pilot had an outcome |
| R2 opens | Sandbox test by an outside specialist; money rehearsal month; content review team ready |
| R3 opens | Moderation capacity proven; child-safety review; institution agreement; no country opens to people under 18 before CAM-F10 (R4) is released there (IDN-F09.R13) |
| R4 opens | Outside isolation test; enterprise contract and data terms; support hours agreed |
| R5 opens | Held-funds approval; dispute team; country and labour advice |

An unmet condition stops the opening. Only the owner may accept an exception, in writing, with an end date. Conditions about safety of minors, isolation and money have no exceptions.

## 5. Critical path and parallel work

```mermaid
flowchart TD
  I1[INI-01 Discovery] --> I2[INI-02 Base]
  I2 --> I3[INI-03 Identity]
  I2 --> I4[INI-04 Platform services]
  I3 --> I5[INI-05 Profile and evidence]
  I4 --> I5
  I3 --> I7[INI-07 Trust]
  I7 --> I5
  I5 --> I6[INI-06 Hiring loop]
  I7 --> I6
  I5 --> I9[INI-09 Assessment]
  I4 --> I10[INI-10 Commerce]
  I9 --> I8[INI-08 Learning]
  I10 --> I8
  I8 --> I11[INI-11 Guidance]
  I6 --> I13[INI-13 Campus]
  I7 --> I12[INI-12 Network]
  I10 --> I14[INI-14 Mentorship]
  I13 --> I15[INI-15 Minors]
  I12 --> I16[INI-16 Events]
  I13 --> I18[INI-18 Enterprise learning]
  I6 --> I17[INI-17 Enterprise hiring]
  I18 --> I17
  I12 --> I19[INI-19 Developer platform]
  I10 --> I20[INI-20 Freelance]
  I14 --> I21[INI-21 Ventures]
  I17 --> I22[INI-22 Countries]
  I20 --> I22
```

The critical path to the first real use is INI-01, INI-02, INI-03, INI-05, INI-06. INI-07 must finish with it. Teams that can work in parallel after INI-02: identity and trust; platform services; profile and evidence; hiring.

## 6. Production operations and growth

From the first pilot, a fixed part of capacity goes to reliability, security, support findings and accessibility; the size is set each quarter from error budgets and open defects. Each release is followed by a review of its measures after 6 to 8 weeks. The result is one of: continue, change, or remove the feature. A removed feature keeps its catalogue row, marked Dropped.

| Continuing work | Rhythm |
| --- | --- |
| Restore drill, access review, risk review | Quarterly |
| Fairness review of fit and screening | Twice a year |
| Outside security test | Yearly and before R2, R4 and R5 |
| Taxonomy release | Quarterly |
| Check of market and legal facts | Twice a year, and before any decision that uses one |

## 7. Coverage

Every feature in the [catalogue](../01-product/FEATURE_CATALOG.md) belongs to one initiative. The [traceability matrix](REQUIREMENTS_TRACEABILITY.md) connects each feature to its tasks.

## 8. Proposed capability waves and evidence gates

Merged from `PRODUCT_ROADMAP_AND_GATES.md` on 2026-12-29; the status lines below apply to this section only.

**Document ID:** DOC-ROADMAP-002  
**Status:** PROPOSED — dependency-led roadmap, not release authorization  
**Owner:** Product + Business + Finance  
**Companion:** [Master Blueprint](../../specs/002-greenfield-ecosystem-blueprint/spec.md)

### 8.1 Roadmap principle

A capability enters a funded release only when the user need, buyer, operating owner, safety controls, dependencies, economics and acceptance evidence are ready. A release label is not permission to launch. The roadmap is deliberately expressed as capability waves; formal mapping to existing release labels requires an owner decision and must not silently rewrite approved release scope.

### 8.2 Proposed capability waves

| Wave | Objective | Capability focus | Defer until proven |
|---|---|---|---|
| W0 — Validate | Prove the problem, target segment and willingness to pay before broad build | Interviews, workflow prototype, evidence comprehension test, employer/job inventory, pricing tests, legal/operating feasibility | Large marketplace, course library, enterprise integrations and AI agent autonomy |
| W1 — Trusted foundation | Make one narrow evidence-to-opportunity loop work safely | Identity/recovery, person-owned profile, skill taxonomy v1, evidence ledger, privacy controls, employer verification, job integrity, candidate applications/status, support and audit | Full LMS, institution data lake, open social graph and freelance escrow |
| W2 — Demonstrate and improve | Improve evidence quality and career outcomes | Guided projects, selected practical assessments, portfolio, credential lifecycle, curated learning pathways, interview workflows and outcome measurement | Global course marketplace and autonomous assessment/hiring |
| W3 — Institutional and workforce expansion | Serve repeatable education and employer programmes | Institution cohorts/placements, L&D programmes, internal mobility, reporting, partner integrations, delegated administration | Full SIS/HCM/ATS replacement |
| W4 — Enterprise and ecosystem | Integrate with established enterprise systems | SSO, HRIS/ATS/LMS/SIS connectors, API developer platform, multi-entity policy, analytics governance, enterprise support | Platform-owned commodity infrastructure |
| W5 — Expert and services economy | Add carefully governed services revenue | Instructor marketplace, mentoring, curated project services and seller operations | General-purpose gig marketplace, held funds, investment/lending |

### 8.3 Gate model

| Gate | Required evidence | Decision authority | Fail action |
|---|---|---|---|
| G0 Problem evidence | Segment-specific problem, current workaround, user comprehension, buyer and urgency | Owner + Product | Stop/reframe segment |
| G1 Value evidence | Prototype task success, evidence interpretation, candidate/employer value, willingness-to-pay signal | Owner + Product + Finance | Narrow or reject proposition |
| G2 Trust readiness | Legal review, privacy map, threat review, abuse model, support coverage, incident and appeal readiness | Owner with qualified Legal, Security and Trust leads | Do not launch affected capability |
| G3 Operational readiness | Workload, support staffing, vendor contracts, reliability, recovery, cost ceiling, runbooks | Owner + CTO/Operations + Finance | Reduce scope or defer |
| G4 Pilot readiness | Real customer/participant commitments, test scenarios, accessibility checks, data governance, rollback and measurement | Owner + accountable domain leads | No public pilot |
| G5 Scale readiness | Repeatable retention/outcomes, contribution margin, support cost, fraud/abuse rates and integration reliability | Owner + Finance + Operations | Limit growth or pivot |
| G6 Expansion readiness | Proven core loop, partner reliability, regional legal review, staffing and funding | Owner | Defer new domain |

### 8.4 Initial wedge discipline

The current approved direction for a broad Indian final-year-student plus startup entry is not evidence that this is a viable or sufficiently narrow go-to-market wedge. Preserve the approved decision until the owner changes it, but require evidence to choose the first role family, geography, institution type, employer size, language, hiring frequency and candidate acquisition channel.

The initial wedge should be evaluated against:
- Repeated hiring demand, not one-off pilot enthusiasm.
- Candidate supply and realistic acquisition cost.
- Hiring cycle length and the employer's ability to evaluate evidence.
- Role-specific practical evidence that can be produced fairly.
- Local job legitimacy and abuse response capacity.
- Buyer authority and budget.
- Support and moderation cost.
- Whether the product changes a real decision versus adding another profile.

### 8.5 Sequencing constraints

1. Build identity, consent, context, audit and support before exposing sensitive proof or hiring workflows.
2. Build evidence provenance and correction before using evidence in search or ranking.
3. Build employer verification and job quality before scaling job supply.
4. Build candidate communication and appeal before using AI-assisted triage.
5. Build payment/refund/reconciliation before charging for a transaction.
6. Build content rights and quality before allowing creator monetization.
7. Build accessibility and localization into the platform foundation before expanding regions.
8. Build partner governance and export/exit before deep enterprise dependency.
9. Validate learning or assessment efficacy before marketing credentials as proof of competence.
10. Do not open under-18 access or held-funds services without required independent and legal approval.

### 8.6 Measures and stop conditions

Measure both positive outcomes and harm:

- Time to first meaningful evidence.
- Proportion of shared evidence with provenance understood by recipient.
- Skill-gap plan completion and demonstrated improvement.
- Application completion and status accuracy.
- Employer time to review and decision quality.
- Candidate-reported fairness and explanation comprehension.
- Legitimate job rate, scam report rate and time to containment.
- Assessment accessibility, subgroup performance and appeal outcomes.
- Refund, payout and reconciliation exception rates.
- Support contact rate, resolution time and reopen rate.
- Retention, repeat value and contribution margin by segment.
- Integration failure, data deletion lag and vendor concentration.
- AI correction, escalation, factuality and harmful-output rates.

Do not set numeric targets without baseline, method, workload, owner and cost. Define stop/pivot triggers for low employer repeat use, poor evidence comprehension, high false-positive rates, unsafe support backlog, negative contribution or fairness regression.

### 8.7 Mapping to existing release structure

The current R1–R5 release catalogue is an existing owner-approved scope direction. The waves above are a proposal for dependency order and may span multiple releases. A separate decision is required before changing release boundaries, dates, budgets or public commitments.

### 8.8 Owner's strategic priority order

Set by the owner on 2026-12-30 ([OD-A21](../00-governance/DECISION_REGISTER.md)); the direction itself is in the [PRD](../01-product/PRD.md#one-identity-and-the-connection-that-matters). This table is the agent's reading of where each step sits in the existing releases.

| Order | Priority | Existing releases that carry it |
| --- | --- | --- |
| 1 | Unified identity, skill graph and professional profile | R0, R1 |
| 2 | Learning, projects and assessments connected | R2 |
| 3 | Verified capabilities connected to internships and jobs | R1 for source-checked evidence, R2 for assessed skills |
| 4 | Employer recruitment and institutional workspaces | R1 (small employers), R3 (campus), R4 (large employers) |
| 5 | Networking, communities, transparency and advanced services | R3 to R5 |

The order does not match the releases one to one: R1 already connects evidence to jobs before R2 adds learning and assessment. The release boundaries in the [PRD](../01-product/PRD.md#8-releases) stay as approved (section 8.7, CF-172).

## 9. Reported complaints and the current build

**Observed:** 30 December 2026, by reading the code. This section records what exists; it sets no requirement and authorizes no work. The complaints are the self-reported ones in the [competitive strategy, section 14](../01-product/COMPETITIVE_STRATEGY.md#14-platform-profiles), with the limits stated there. What each feature must do stays in its specification.

| Complaint | What the build does today | What it does not do |
| --- | --- | --- |
| Silence after applying | The candidate sees the status and, after a week without change, the number of days | No date by which the employer must answer. A rejection feedback API exists but is a parked route with no screen |
| Stale listings | Shows when a job was created and, separately, when it was edited | A job has no closing date |
| Pay not shown | A new job needs a pay range before it is published; an older one without it says "Pay not stated" | No listed reason replaces pay (OD-A22) |
| Fake listings and scams | A signed-in person can report a job or a conversation, and a moderator decides | No employer verification step was found before publishing |
| No way to contest a decision | The affected person sees the decision and can appeal it until the date shown | No time limit for deciding an appeal was found |
| Skills and certificates that prove little | A submitted challenge solution is labelled unverified | Submitted code is not run or scored |
| Fake or suppressed employer reviews | No screen shows employer reviews | Neither reviews nor their safeguards are offered |

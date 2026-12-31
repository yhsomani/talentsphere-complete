# Product requirements

This is the authoritative definition of the TalentSphere product: what it is, whom it serves, how it behaves as one product and what each release must achieve. The business case is in the [BRD](BRD.md). Each feature's full specification is in its domain file, listed in the [feature catalogue](FEATURE_CATALOG.md). Everything here is proposed; nothing is built.

## 1. Vision

**TalentSphere lets people carry proof of what they can do, from their first course through a whole working life, and lets organizations find, hire and develop people on that proof.**

Today a person repeats the same claims in a learning site, a coding site, a portfolio, a professional network and every job form. Each keeps a part, and none of it is easy to check. Employers respond by filtering on proxies such as the name of a college. TalentSphere connects the parts through one asset: **evidence that the person owns, that others can check, and that is used only with consent**.

### The loop

```mermaid
flowchart LR
  G[Goal] --> P[Gap]
  P --> L[Learn]
  L --> R[Practise]
  R --> V[Prove and verify]
  V --> S[Show and connect]
  S --> O[Find opportunity]
  O --> A[Apply and interview]
  A --> W[Work]
  W --> E[New evidence]
  E --> G
```

Every domain must feed this loop or keep it safe. A feature that does neither is not built.

### One identity and the connection that matters

Owner direction of 2026-12-30 ([OD-A21](../00-governance/DECISION_REGISTER.md)). A person has one account, one professional profile and one verified history, shared by learning, skills and assessments, jobs and internships, networking, certificates and portfolio, recruitment, community and career growth. In the owner's words the path is: Learn, Practice, Prove, Discover, Apply, Get hired, Grow.

The main differentiator is the connection between learning and employment, not a course marketplace and a job portal side by side. Finishing a course must be able to lead on to each of these:

1. A practical assessment.
2. A verified skill, which comes from the assessment and never from completion alone.
3. A portfolio achievement.
4. Relevant job recommendations, with the reason shown.

The order of work that follows from this is in the [roadmap, section 8.8](../05-project-management/IMPLEMENTATION_ROADMAP.md#88-owners-strategic-priority-order). It changes no release scope and is not permission to build.

## 2. Objectives

The business objectives BO-1 to BO-10 and their measures are in the [BRD](BRD.md). For the product they mean:

| Product objective | Business objectives | What must be true for people |
| --- | --- | --- |
| Make proof portable and trusted | BO-1 | Any claim shows its source, date and strength in one step |
| Turn learning into work | BO-2, BO-4, BO-5 | Every gap leads to a real way to close it, and closing it changes what opportunities are visible |
| Make hiring faster and fairer | BO-3 | Employers see relevant evidence early; candidates always know where they stand |
| Make expertise pay | BO-6, BO-7 | People who teach, guide, build communities or work independently earn on clear terms |
| Stay trustworthy | BO-8, BO-9, BO-10 | Money, safety and privacy never depend on hidden behaviour |

## 3. Principles

1. **Proof over claims.** Both are welcome, and the difference is always visible.
2. **The person owns the record.** Sharing is chosen, specific and can be withdrawn.
3. **People decide about people.** Software may sort, explain and draft. A named person rejects, offers, grades what counts, sanctions and verifies.
4. **Every suggestion has a reason.** If the reason cannot be shown, the suggestion is not made.
5. **No single score for a human being.**
6. **Respect at every end.** Closing an account, rejecting a candidate or cancelling a plan is as well designed as starting.
7. **One product.** The same skill, the same person, the same evidence and the same words everywhere.
8. **Useful on a weak phone and a weak connection.** The primary actions work on a small screen, by keyboard and with a screen reader.
9. **Earn from value.** Verification results, credibility, fit and rejection reasons are never for sale.
10. **Start narrow, connect fully.** Each release finishes a complete loop for a real group of people before adding another domain.

## 4. People and organizations

Personas are in the [BRD](BRD.md), and their journeys in [user journeys](USER_JOURNEYS.md).

| Audience | Needs from the product | Main domains |
| --- | --- | --- |
| School students aged 13 to 17 (from R3, and in no country before CAM-F10 in R4; disabled until legal, guardian-consent, staffed safeguarding, and independent-review gates pass) | Explore safely, without being recruited, profiled, or exposed to adult networking | CAR, LRN, CAM |
| College and university students | Practical proof, internships, placement | LRN, ASM, PRJ, CAM |
| Fresh graduates and job seekers | Be seen on ability, know their status | PRO, SKL, JOB |
| Working professionals | Stay current, move up, keep proof when leaving an employer | PRO, LRN, CAR, SOC |
| Career switchers | Translate existing skills, close the real gap | SKL, CAR, LRN, MNT |
| Freelancers and consultants | Win suitable work and be paid | FRL, PRJ, PAY |
| Developers, designers and non-technical professionals | Show work in the form that suits their field | PRJ, ASM, SOC |
| Entrepreneurs | Find people, test ideas, get guidance | VEN, REC, MNT |
| Creators, instructors, mentors | Reach the right people and earn | SOC, LRN, MNT, PAY |
| Lifelong learners | Learn with purpose and without pressure | LRN, COM |
| Startups and small businesses | Hire well with little time | JOB, REC |
| Medium businesses and enterprises | Structured hiring, workforce skills, control | REC, ORG, ASM |
| Recruitment agencies | Serve several clients cleanly | REC, ORG |
| Universities, colleges, schools, training providers | Run programmes, prove outcomes | ORG, LRN, CAM |
| Corporate learning departments | Assign learning and see effect without surveillance | ORG, LRN |
| Professional communities | Run a healthy, sustainable community | COM, EVT |

**One person, many capabilities.** A designer may take a course, mentor a student, freelance for a client and recruit for an employer in one week. There is one account. Capabilities are added when needed. The person acts in one context at a time, always sees which, and what they do in one context is not shown in another unless they publish it.

## 5. Domains and scope

The product has 22 domains and 214 features. The [catalogue](FEATURE_CATALOG.md) lists each with its release and priority. The [domain architecture](../02-architecture/DOMAIN_ARCHITECTURE.md) says which domain decides what.

| Group | Domains | Specification |
| --- | --- | --- |
| Identity and profile | IDN, PRO | [features](../features/identity-profile/SPEC.md) |
| Skills, assessment, credentials | SKL, ASM, CRD | [features](../features/skills-assessment-credentials/SPEC.md) |
| Learning | LRN | [features](../features/learning/SPEC.md) |
| Network, messaging, communities, events | SOC, MSG, COM, EVT | [features](../features/social-community-events/SPEC.md) |
| Jobs and recruitment | JOB, REC | [features](../features/jobs-recruitment/SPEC.md) |
| Campus, freelance, ventures | CAM, FRL, VEN | [features](../features/campus-freelance-ventures/SPEC.md) |
| Portfolio, career, mentorship | PRJ, CAR, MNT | [features](../features/portfolio-career-mentorship/SPEC.md) |
| Organizations and commerce | ORG, PAY | [features](../features/organizations-commerce/SPEC.md) |
| Trust and platform | TRS, PLT | [features](../features/trust-platform/SPEC.md) |

**How a feature is specified.** Each entry holds the requirement ID, objective, users, user story, preconditions, trigger, main and alternative flows, result, rules, input, output, permissions, validation, errors, edge cases, dependencies, integrations, screens, data, operations, acceptance criteria and tests. Behaviour that holds everywhere is written once in the [functional requirements](FRD.md); quality targets are in the [non-functional requirements](NFR.md).

**Out of scope** is listed with reasons in the [catalogue](FEATURE_CATALOG.md#deliberately-excluded).

## 6. Product behaviour

### 6.1 Navigation

Personal context has five destinations: **Home, Learn, Work, Network, Me**. Messages, notifications, search and the context switcher are always present. A destination appears only when the release and the person's capabilities give it content. Organization contexts have their own destinations. The full map is in the [information architecture](../03-experience/INFORMATION_ARCHITECTURE.md).

### 6.2 Homes

Each context has one home that answers "what should I do next?" before "how am I doing?". Order of content:

1. Something with a deadline or a person waiting: an interview, an offer, an unanswered candidate, a submission.
2. The next step of the person's own plan.
3. Continue where they stopped.
4. New and relevant items, each with its reason.
5. Progress.

A block with nothing to say is not shown. The person can hide or reorder blocks from group 3 down; groups 1 and 2 cannot be hidden. Metrics never appear without the action that they inform.

### 6.3 Personalization

- It uses what the person told us (goals, preferences, skills), what they did in the relevant domain, and evidence.
- It never uses private messages, protected characteristics, inferred health, politics, religion or finances, activity in an employer's context for a personal suggestion, or any behaviour of people under 18.
- Each suggestion offers "Why this?", "Not interested" and a link to controls. Personalization can be switched off as a whole; the product then uses recency, location and explicit choices.

### 6.4 Search

One search box covers people, skills, jobs, courses, organizations, events, communities and content. It applies the searcher's access rights when results are fetched. Ranking factors are published in plain words. Promoted results are labelled, limited and never mixed into a fit explanation. Requirements are in PLT-F03 and in each domain's search feature.

### 6.5 Recommendations and fit

A fit explanation has four parts: what matches (with evidence level), what is missing, what is unknown, and what the person or recruiter can do. It has no total. Order in a discovery list for seekers is explained by named factors; applicant/candidate lists for recruiters are never sorted by computed fit (`FR-15`). Fit is advice in both directions, and its rules are open to challenge under JOB-B and REC-B rules and [TRS-F03](../features/trust-platform/SPEC.md).

### 6.6 Notifications

Messages are sorted into: **must know** (security, money, legal, a decision about you), **waiting for you**, **people**, **opportunities** and **product news**. Must-know messages cannot be switched off, and the others can, by channel. Quiet hours, digests and combining of similar items are on by default. The product never sends a message only to bring someone back.

### 6.7 Privacy

A new profile is private. Each section has an audience. Applying to a job shares a snapshot with that employer only. Consent is asked at the moment of use, for one purpose, in one sentence, with equal buttons. Withdrawal is as easy as giving. Data rights are self-service (IDN-F07, IDN-F08).

### 6.8 AI

AI drafts, summarizes, explains and helps practise. It is always labelled, always editable and never needed: each task has a way without it. It does not decide about hiring, counted grades, sanctions or verification. It is unavailable where a test forbids it, across the whole product, for as long as the attempt runs. Rules are in PLT-F07.

### 6.9 Accessibility and language

WCAG 2.2 level AA is a release condition for every feature. English and Hindi come first; every text is translatable from the start; scripts, number formats and calendars follow the language and region.

### 6.10 Analytics

Product measurement needs consent where law or our principles require it, never contains free text, and is not collected about the behaviour of people under 18 beyond what running the service needs. Group figures for organizations need at least 10 people.

## 7. How the domains work as one

The [integration specification](../02-architecture/INTEGRATION_SPECIFICATION.md) holds 62 contracts. Four loops carry the product:

| Loop | Path | What the person notices |
| --- | --- | --- |
| Learning to work | CAR → LRN → ASM → SKL → CRD → PRJ → JOB → REC → ORG and PRO → CAR | Finishing a graded project changes the gap view and the jobs shown, with the reason |
| Campus | ORG → CAM → JOB → REC → CAM → CRD → SKL → COM | A student enters details once, takes part in drives and leaves with verified records |
| Expertise | PRO → SKL → LRN, MNT, FRL or SOC → PAY → SKL | Teaching or client work earns money and adds evidence |
| Trust | Any surface → TRS → every surface | One report leads to one decision that is applied everywhere and can be appealed |

## 8. Releases

Work order, tasks and exit conditions are in the [roadmap](../05-project-management/IMPLEMENTATION_ROADMAP.md). A release is accepted on outcomes, not on the number of features.

| Release | Promise | Acceptance |
| --- | --- | --- |
| R0 Foundation | Staff can operate a safe, multi-tenant platform | Registration to deletion works end to end; tenant isolation, audit, restore and rollback are demonstrated |
| R1 Verified career loop | A graduate shares source-checked evidence available from R1 producers, applies, and receives an accountable outcome from a verified small employer | UJ-03 and UJ-14 pass end to end on a phone, by keyboard and with a screen reader; every evidence item shows its own source, date, level, and status; a source confirmation proves only the specific claim or contribution it confirms and is not presented as a controlled skill assessment; E3/E4 assessment-backed skill evidence is claimed only when its producing feature is in the release; every applicant gets an answer or a reminder is sent; reports are handled within the approved operating target |
| R2 Learn and prove | A person closes a gap by learning, proves it and uses that proof in an application | UJ-04, UJ-06 and UJ-08 pass; a revoked result disappears from every view; money reconciles to zero difference |
| R3 Network and campus | A college runs a placement season; students, mentors and communities take part safely | UJ-02, UJ-09, UJ-10, UJ-17, UJ-20, UJ-21 and UJ-22 pass; protection of minors is independently reviewed |
| R4 Enterprise | A large employer runs hiring and learning with its own identity system and policies | UJ-15, UJ-16 and UJ-19 pass; an external party has tested tenant isolation |
| R5 Open marketplace | Independent professionals, founders and partners work on the platform | UJ-11, UJ-12 and UJ-13 pass; held funds reconcile; a partner completes an integration from the public documentation alone |

The entry audience is final-year students, graduates and early-career professionals in India, and the startups and small businesses that hire them. The reasons and the alternatives considered are in the [competitive strategy](COMPETITIVE_STRATEGY.md).

## 9. Success measures

Definitions, sources and owners are in the [BRD](BRD.md). The leading measure is the number of people who reach a **verified career outcome** in a period. It is read together with guardrails: complaints upheld, applicants left without an answer, consent withdrawn after a surprise, accessibility defects, and unresolved money differences. A rise in the leading measure with a worse guardrail is not success.

Every feature entry names its analytics events. A feature that is released without a way to see whether it helped is not finished.

## 10. Product acceptance

A feature is accepted when:

1. every acceptance criterion passes on the released build, and each result names the build;
2. the steps of those journeys that belong to the release pass, including the failure path;
3. permission, consent, retention and deletion behave as specified;
4. accessibility checks pass, automated and by hand;
5. text exists in the launch languages;
6. support, moderation and monitoring know how to handle it;
7. its measures arrive.

## 11. Dependencies and constraints

| Dependency | Affects | How the product handles it |
| --- | --- | --- |
| Licensed payment partner with split settlement | PAY, LRN, MNT, FRL | No paid feature opens in a country without one; free flows do not depend on it |
| Email, SMS and push delivery | IDN, PLT | Two providers behind one interface for sign-in codes |
| Identity-check provider | CRD-F05 | Only the result is stored; manual path for those who cannot use it |
| Institutions and employers answering verification requests | CRD-F04 | Documents or a second contact as another route; a claim without an answer stays "claimed", never "false" |
| Skill taxonomy sources and their licences | SKL-F01 | Own vocabulary with mappings; a source can be dropped |
| Legal review | IDN-F09, REC, PAY, TRS | Listed as release conditions in [open decisions](../05-project-management/RISKS_AND_OPEN_DECISIONS.md) |

## 12. Later expansion

These directions are possible because of the design, and are not promised: national skills and credit networks; returning-to-work programmes; public employment services; professional bodies that manage continuing education on the platform; verified volunteering; relocation support with licensed partners; regional languages beyond Hindi; research access to anonymous, consented labour-market data under an ethics process. Each needs its own case, a domain owner and a place in the catalogue before work starts.


## User journey and screen-flow documentation

The PRD remains authoritative for product outcomes, target audiences, scope, feature commitments and release sequencing. Screen inventories and flow diagrams are UX documentation companions; they do not narrow or re-approve product scope.

- [Full-product user-flow index](../03-experience/flows/README.md)
- [Platform overview](../03-experience/flows/platform-overview.md)
- [Complete screen inventory](../03-experience/SCREEN_INVENTORY.md)
- [Accounts, capabilities and roles](../02-architecture/ACCESS_CONTROL.md) · [people and organizations](USER_TYPE_AND_ROLE_CATALOG.md)
- [Feature / journey / screen / flow traceability](../03-experience/FLOW_TRACEABILITY_MATRIX.md)
- [Coverage and open UX-flow gaps](../03-experience/FLOW_COVERAGE_REGISTER.md) · [open items](../03-experience/FLOW_COVERAGE_REGISTER.md#7-flow-open-items)

Release availability remains controlled by the PRD and approved owner decisions. A screen or flow labelled for a later release is target-product documentation, not a statement that the capability is available in the public launch slice.

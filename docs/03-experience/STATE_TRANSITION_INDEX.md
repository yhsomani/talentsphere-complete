# State-Transition Architecture Index

**Status:** Source-discovery index · documentation-only · 26 December 2026.  
**Authority:** The nine files under [01-product/features/](../01-product/features/) own business-entity lifecycle diagrams and the state names/transitions. This index deliberately does not copy those diagrams, preventing a second competing source of truth.

## Discovered lifecycle diagrams

| Feature specification group | Lifecycle section | State-diagram blocks found | Authoritative source |
|---|---|---:|---|
| Identity and professional profile | IDN / PRO | 9 | [identity-profile.md](../01-product/features/identity-profile.md#idn-identity-and-access) |
| Jobs and recruitment | JOB / REC | 13 | [jobs-recruitment.md](../01-product/features/jobs-recruitment.md#job-job-marketplace) |
| Learning | LRN | 6 | [learning.md](../01-product/features/learning.md#lrn--learning) |
| Skills, assessment and credentials | SKL / ASM / CRD | 17 | [skills-assessment-credentials.md](../01-product/features/skills-assessment-credentials.md#skl--skills-and-evidence) |
| Campus, freelance and ventures | CAM / FRL / VEN | 17 | [campus-freelance-ventures.md](../01-product/features/campus-freelance-ventures.md#cam-early-careers-and-campus) |
| Organizations and commerce | ORG / PAY | 21 | [organizations-commerce.md](../01-product/features/organizations-commerce.md) |
| Projects, career and mentorship | PRJ / CAR / MNT | 9 | [portfolio-career-mentorship.md](../01-product/features/portfolio-career-mentorship.md#prj--projects-and-portfolio) |
| Social, messaging, communities and events | SOC / MSG / COM / EVT | 10 | [social-community-events.md](../01-product/features/social-community-events.md#soc--professional-network) |
| Trust and platform | TRS / PLT | 30 | [trust-platform.md](../01-product/features/trust-platform.md#trs-trust-safety-and-administration) |
| Functional requirements shared lifecycles | FRD §24.1–§24.4 | 4 | [FRD §24](../01-product/FRD.md#24-shared-state-machines) |
| **Total feature-specific** | **22 product domains** | **132** | Nine canonical feature specifications |
| **Total including shared FRD lifecycles** | **22 product domains + shared behaviours** | **136** | Nine feature specifications + FRD |

Arithmetic: 9 + 13 + 6 + 17 + 17 + 21 + 9 + 10 + 30 = **132** feature-specific state-diagram blocks; 132 + 4 shared FRD diagrams = **136** in total.

## Shared functional lifecycle models

The [FRD §24](../01-product/FRD.md#24-shared-state-machines) defines four cross-domain lifecycle models: publishable content, bookable things, requests between two parties, and payable things. They apply alongside domain-specific lifecycles, with domain exceptions explicitly overriding or extending shared rules. These four diagrams are counted in the 136 total above.

## State lifecycle themes represented

- Identity: account, recovery request, role grant, delegation, data request, guardian link, enterprise sign-in, capability and account lifecycle.
- Profile: public page, import, résumé version, open-to-work, recommendation, and profile-section lifecycle.
- Jobs and recruitment: job posting, application, employer review, referrals, promotions, external postings, requisitions, candidate records, interviews, scorecards, hiring decisions, offers, client engagement, candidate submission, interview adjustment.
- Learning: course, course version, enrolment, submission, peer review, cohort, live session, quality review, learning path, academic programme and aid award.
- Skills/assessment/credentials: skill, taxonomy release, evidence, endorsement, question and assessment version, assignment, attempt, evaluation, execution job, integrity review, interview room, accommodation, credential, verification request, identity check and credential dispute.
- Campus/freelance/ventures: internship terms, placement, log/evaluation, issue, apprenticeship contract, drive, participation, campus relationship/policy, student appeal, placement report, trainee programme, explorer entry, service listing, brief, proposal, contract, milestone, deliverable, change, work review, dispute, venture, member, assumption, founder interest/preferences, incubator application and showcase.
- Organizations/commerce: organization, verification, invitation, membership, unit/batch/student record, import, training recipient, internal opportunity/interest, order, payment attempt, subscription, entitlement, price, seller/payout, refund/dispute, held funds, invoice and accounting period.
- Projects/career/mentorship: project, contribution, source link, portfolio, milestone, feedback, opportunity, goal, plan, interview experience, outcome check-in, mentor, offering, booking, session, programme, participant, match and review.
- Social/events: connection request, post/article, introduction/newsletter, message request, conversation, community, membership, event, registration, competition entry/result.
- Trust/platform: report, moderation case/action, appeal, risk signal, support ticket, access grant, approval request, configuration version, feature flag, policy document, account merge, legal hold, grievance, notification/delivery attempt, recommendation, file/rendition, AI request/policy, connected account/client/webhook, API key, calendar event/meeting room, offline pack, translation, help article and metric definition.

## Audit status

| Audit | Result |
|---|---|
| Source discovery | **PASS — 132 blocks located across nine canonical feature-specification groups** |
| State names/transition extraction | **NOT YET AUDITED** — 132 domain-specific and 4 shared diagrams remain in their owning feature/FRD files |
| Invalid-transition inventory | **OPEN** — must be checked against each domain's business rules and entity invariants |
| Actor/permission preconditions | **OPEN** — validate every transition against Access Control and domain permissions |
| Trigger and event attribution | **OPEN** — validate UI, scheduler, external callback and staff triggers |
| Postconditions and side effects | **OPEN** — validate audit, notification, ledger, entitlement, access and derived-evidence side effects |
| Terminal states and recovery | **OPEN** — verify terminal/reopen, expiry, retry, dispute, appeal and deletion behaviours |
| Diagram rendering | Drawn without error; see the [coverage register](FLOW_COVERAGE_REGISTER.md#4-evidence-status) |
| Owner approval | **NOT GRANTED** |

## Required transition audit record

For each lifecycle diagram, the audit must record: entity/lifecycle ID; initial state; each transition; trigger; initiating and approving actor; permission/scope/consent preconditions; guard/business-rule ID; state update; postconditions/side effects; notification; invalid transition; timeout/expiry; retry/recovery; terminal states; and source link. A Mermaid state diagram that omits any of these is not automatically complete.

## Related documentation

[User-flow coverage register](FLOW_COVERAGE_REGISTER.md) · [Flow standards](FLOW_STANDARDS.md) · [Access Control](../02-architecture/ACCESS_CONTROL.md) · [Business Rules](../01-product/BUSINESS_RULES.md) · [BRD process flows](flows/cross-role-business-processes.md)

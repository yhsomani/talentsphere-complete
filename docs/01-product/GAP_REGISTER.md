# Greenfield Product Gap Register

**Document ID:** DOC-GAP-001  
**Status:** OPEN — first-pass discovery, not closure evidence  
**Owner:** Product architecture with each named domain owner  
**Resolution rule:** A gap is RESOLVED only after all affected canonical requirements, journeys, rules, permissions, data, integration, screen, acceptance and test documents are synchronized and reviewed.

## 1. Severity

- **Critical:** can invalidate trust, legality, core product viability or safe operation.
- **High:** material product, commercial, privacy, security, fairness or delivery failure.
- **Medium:** meaningful scope or experience gap with a controlled deferral path.
- **Low:** optimization or documentation improvement.

Statuses: **OPEN**, **PROPOSED**, **BLOCKED**, **RESOLVED**. A proposed solution is not a resolved gap or owner-approved decision.

## 2. Gap inventory

| GAP-ID | Severity | Gap / impact | Proposed resolution | Affected users / areas | Owner | Status / evidence required |
|---|---|---|---|---|---|---|
| GAP-001 | Critical | No primary customer/user research proves the central evidence proposition | Conduct structured learner, candidate, employer and institution discovery; test evidence comprehension and decision impact | Individuals, employers, institutions | Product research | BLOCKED — participant research and synthesis |
| GAP-002 | Critical | Broad launch audience risks a cold-start marketplace with diffuse demand | Select one role × region × buyer segment; define anti-personas and supply/demand thresholds | Candidates, employers | Product + owner | BLOCKED — ICP and budget decision |
| GAP-003 | High | Existing product categories overlap mature learning, ATS, HRIS and social systems | Adopt explicit build/integrate/defer/reject boundary and partner-first interoperability | All B2B/B2C | Product strategy | PROPOSED — owner accepts capability boundary |
| GAP-004 | Critical | Evidence types may be misread as equivalent | Define evidence taxonomy, provenance fields, recency, confidence, issuer authority and visible limitations | People, recruiters, assessors | Evidence domain | OPEN — canonical business/data/screen/test sync |
| GAP-005 | High | Skill taxonomy lacks explicit external stewardship and change governance | Define versioned ontology governance, regional aliases, expert council, deprecation and mappings | Learners, employers, institutions | Data governance | OPEN — owner, workflow and quality measures |
| GAP-006 | Critical | Hiring/education recommendations can become discriminatory automated decisions | Prohibit silent adverse decisions; require human accountability, reason codes, audits, contest and bias evaluation | Candidates, learners, employers | Trust + Product | PROPOSED — policy and legal review |
| GAP-007 | Critical | Regional privacy, lawful bases, data rights and controller/processor roles are not fully resolved | Build jurisdiction matrix with counsel; map purpose, retention, transfer, rights and processor duties | All people and organizations | Privacy / counsel | BLOCKED — qualified counsel |
| GAP-008 | High | Integrations are broad but vendor-neutral ownership, partner lifecycle and exit need end-to-end proof | Define integration product, scopes, contract versioning, sandbox, support, key rotation and exit | Enterprise, institutions, partners | Integration architecture | OPEN — contract sync and partner evidence |
| GAP-009 | Critical | Trust and safety workload may be underfunded relative to abuse surfaces | Model cases, operating hours, coverage, escalation, appeals, staffing and incident thresholds before pilot | All users | Trust & Safety + owner | BLOCKED — funded operating plan |
| GAP-010 | High | Content and assessment licensing/IP rights are not complete across creator and imported content | Define ownership, license, derivative use, takedown, expiry, AI training restriction and revenue accounting | Creators, learners, institutions | Legal + Content | OPEN — legal policy and supplier terms |
| GAP-011 | High | Expert/freelance marketplace may lack liquidity and creates contract/payment disputes | Defer general marketplace; test curated non-custodial service workflow and demand density | Experts, clients | Product + Finance | PROPOSED — paid pilot and unit economics |
| GAP-012 | Critical | Revenue streams and support costs lack validated contribution economics | Choose one initial revenue stream and test willingness to pay, CAC, support, payment, tax and refund costs | Buyer, owner, finance | Finance + owner | BLOCKED — customer/cost evidence |
| GAP-013 | High | Institution data exchange and student authority may conflict with learner control | Define institutional record authority, student notice, consent/legal basis, revocation and exit | Students, institutions | Institution product + Privacy | OPEN — data contract and counsel |
| GAP-014 | High | Assessment validity, accessibility and integrity trade-offs are underspecified | Use job-relevant rubrics, accommodations, alternative pathways, human appeals and validation studies | Learners, candidates, assessors | Assessment | OPEN — domain specification and study |
| GAP-015 | Critical | Fake jobs, identity fraud, employer impersonation and scams can harm candidates | Risk-tiered employer/job verification, report intake, moderation, rapid removal and restitution policy | Candidates, employers | Trust & Safety | OPEN — policy, operating SLA and tests |
| GAP-016 | High | Portable credential format can be implemented without issuer, holder or verifier lifecycle | Evaluate VC Data Model 2.0 and Open Badges 3.0 conformance profiles, revocation and status | Issuers, holders, verifiers | Credential domain | PROPOSED — standards profile decision |
| GAP-017 | Critical | Enterprise delegated administration creates privilege escalation and personal-data exposure risk | Define context separation, field-level minimization, dual control, audit and customer-admin guardrails | Employees, org admins | Identity/security | OPEN — full access-control traceability |
| GAP-018 | High | Data export/deletion may not propagate through processors, indexes, backups and evidence references | Define canonical rights workflow, legal holds, downstream propagation and verifiable completion | Every individual | Privacy + Data | OPEN — data lifecycle/test sync |
| GAP-019 | Critical | Abuse lifecycle is not end-to-end complete across messaging, jobs, projects, communities and payments | One case model with domain-specific containment, evidence handling, appeal, remedy and recurrence prevention | All users | Trust & Safety | OPEN — full journey and operating design |
| GAP-020 | High | Global accessibility and localization are treated too late in the delivery process | Define WCAG 2.2 target, language/locale ownership, RTL, dates, currency, time zones and low-bandwidth behavior | Global users | UX + Accessibility | PROPOSED — target and expert validation |
| GAP-021 | High | Outcome analytics can encourage surveillance, proxy discrimination or unsupported causal claims | Metric governance, purpose, aggregation, retention, small-cell protection and experiment review | People, institutions, employers | Data governance | OPEN — metric catalogue and privacy review |
| GAP-022 | High | AI features lack a single lifecycle from data permission to evaluation, monitoring and appeal | Create AI registry, risk tier, eval dataset controls, model/vendor review, output provenance and fallback | All affected personas | AI governance | PROPOSED — policy review and domain sync |
| GAP-023 | High | Marketplace money flows could imply custody, escrow or payment services beyond intended role | Use regulated provider-led collection/settlement where approved; do not promise custody or split payments until counsel clears it | Sellers, clients, platform | Finance + counsel | BLOCKED — legal and payment assessment |
| GAP-024 | High | Product-level SLA, incident support and disaster recovery targets are not workload-validated | Approve workload, cost, SLO/DR targets and support cover per release | All users | Operations + owner | BLOCKED — workload and budget decision |
| GAP-025 | Medium | Public-sector, workforce and non-profit programmes require procurement/reporting controls | Model as contracted programmes with audit, restricted data purposes and outcome definitions | Public/non-profit partners | Partnerships + Legal | OPEN — segment validation |
| GAP-026 | High | Vendor concentration, subprocessors and exit/data portability are not integrated into product governance | Vendor register, subprocessor notices, exit plans, data export and alternate provider paths | All customers | Procurement + Security | OPEN — vendor due diligence |
| GAP-027 | Medium | Notification volume and cross-channel consent can undermine trust | Preference centre, safety exceptions, delivery receipts, digesting, quiet hours and channel retry policy | All users | Messaging | OPEN — interaction and NFR sync |
| GAP-028 | Medium | Post-hire and post-learning outcomes may be measured without reliable attribution | Use consented, time-bound follow-up, cohort-level outcomes and confidence labels; do not imply causality | Learners, institutions, employers | Analytics + Product | OPEN — measurement contract |
| GAP-029 | High | Content moderation must preserve evidence integrity while handling harmful/illegal material | Separate content visibility, source record, legal hold, redaction and appeal state; audit every mutation | Creators, learners, moderators | Trust + Evidence | OPEN — domain invariants |
| GAP-030 | High | International credential recognition and skill equivalence may be overstated | State issuer scope and jurisdiction; do not represent a platform credential as regulated qualification | Learners, employers, issuers | Credential + Legal | OPEN — country-by-country review |

## 3. Immediate priority order

1. GAP-001, GAP-002 and GAP-012 determine whether the product should be funded and where it starts.
2. GAP-004, GAP-006, GAP-007, GAP-015, GAP-017 and GAP-019 determine whether the trust model is acceptable.
3. GAP-003, GAP-008 and GAP-026 determine whether platform scope and partner strategy are sustainable.
4. GAP-009, GAP-023 and GAP-024 determine whether the product can operate safely and legally.
5. Remaining gaps are sequenced through dependencies and release gates, not by document count.

## 4. Closure evidence template

Every update to a gap must include: root cause; affected requirement IDs; affected journey/screen IDs; alternatives considered; selected proposal; accountable decision-maker; affected documents synchronized; acceptance criteria; test IDs; reviewer; evidence link; and verification date. A row cannot move to RESOLVED with a recommendation alone.

## 5. Proposed product behaviour

GAP-401 to GAP-440 were approved by the owner on 28 December 2026 ([OD-A16](../00-governance/DECISION_REGISTER.md)) and are now written into the owning specifications. Their original wording is in Git history. Items that need counsel, a tax adviser or finance are written but stay unconfirmed. None is implemented in software by that approval.

GAP-441 to GAP-446 below are **PROPOSED**: none is owner-approved, written into a requirement, legally reviewed or implemented, and every number in them is a suggested setting. GAP-447 to GAP-530 were approved under OD-A17 (section 5.1). All come from a documents-only review on 29 December 2026.

| GAP-ID | Severity | Gap / impact | Proposed behaviour | Owning specification | Needed to close |
|---|---|---|---|---|---|
| GAP-441 | Critical | A recycled or swapped phone number can open the previous owner's account by text code | A text code alone does not open an account when the number has not signed in for 90 days, or the provider reports a number or SIM change. A second proved method is asked, otherwise recovery (IDN-F04) starts. The answer is the same for known and unknown numbers (IDN-F02.R2). A holder who cannot give the second proof may register afresh; the number then leaves the old account and its other contacts are told (IDN-B15) | [Identity and profile](../features/identity-profile/SPEC.md), IDN-F02 | Owner approval; provider capability check |
| GAP-442 | Critical | A teenager cannot confirm, cancel or replace a named guardian, and a person contacted by mistake cannot say so | Before activation the teen sees the guardian's relationship and masked contact and confirms, and can cancel or change the invitation. The recipient can choose "This isn't me" without an account: the invitation ends, the contact is erased, the teen is asked for another and the account is not removed. The teen's name is not shown before the recipient signs in. After activation, trust staff can end a link for safety | [Identity and profile](../features/identity-profile/SPEC.md), IDN-F09 | Owner and counsel approval |
| GAP-443 | Critical | No child-safety reporting or emergency disclosure; TRS-B29 allows disclosure only on a written demand | As an exception to TRS-B29, named staff may report to a competent authority when law requires it, or when a child or a life is at risk. The narrowest data is given. A second person approves first, or within 24 hours if waiting would add danger. Evidence is preserved, the action is recorded and counted in the transparency report | [Trust and platform](../features/trust-platform/SPEC.md), TRS-F02 | Counsel on each launch country's duties; owner approval; trained cover |
| GAP-444 | Critical | No process when an account is suspected to be under age | A report reason, staff or a data signal opens an age review. The account is restricted with reason `age_review`, the person is told and has 14 days to pass an age check. A pass restores it. Under 13, or under 18 while teen accounts are off, closes it and erases its data, apart from what an open safety case needs. TRS-F03 appeal applies | [Identity and profile](../features/identity-profile/SPEC.md), IDN-F01 | Owner and counsel approval; accepted age evidence (OD-12) |
| GAP-445 | Critical | A restricted account inside a live paid contract, booking or event has no defined rights, so timers can release money against it | For each running paid obligation the restricted party can still deliver, accept or reject, ask for changes, open or answer a dispute, cancel, and write in that context thread. Where safety or a ban stops them, automatic acceptance and other timers pause and a named person decides | [Trust and platform](../features/trust-platform/SPEC.md), TRS-F02; [Campus, freelance and ventures](../features/campus-freelance-ventures/SPEC.md), FRL-F04; access control §3.1 | Owner approval; then the same change in Access Control |
| GAP-446 | Critical | A possibly taken-over organization stays verified while its new check fails or goes unanswered | When the check is caused by replaced owners or a changed legal fact, new job posts, credential issue, candidate contact and export, and payouts wait until it is decided. A rejection, or no answer in 14 days, revokes the old approval. TRS-F03 appeal applies. Renewal at normal expiry is unchanged | [Organizations and commerce](../features/organizations-commerce/SPEC.md), ORG-F05 | Owner approval |

Acceptance checks to write on approval: one refused and one allowed case for each row, including another person's account or organization.

### 5.1 Major and minor review findings

The owner approved every row below on 29 December 2026 ([OD-A17](../00-governance/DECISION_REGISTER.md)). The changes are written into the owning specifications, marked with the GAP ID where they are requirements. Nobody has given legal, tax or finance advice on them, and none is implemented in software by that approval. Operations, data fields and screens that the new requirements need are still to be specified. The "proposed behaviour" column keeps the original wording; the specifications govern.

| GAP-ID | Severity | Feature | Gap / impact | Proposed behaviour |
|---|---|---|---|---|
| GAP-447 | High | PLT-F01 | No notification type for breach notices, outages or service messages, and no status page | Add locked types data_breach_notice and service_notice, and give the status page an owning feature |
| GAP-448 | High | IDN-F03 | An account that is deletion_scheduled or restricted cannot be locked | Allow locking from both states and return to the earlier state after recovery |
| GAP-449 | High | TRS-F02 | A ban says the person may not return but nothing enforces it | Keep a disclosed block record with a retention period, match it at registration and offer appeal |
| GAP-450 | High | TRS-F02 | Content hidden until changed has no way to submit the fix | Add submit-fix, reviewer outcome and restore; pause the clock during review |
| GAP-451 | High | TRS-F03 | No way to contest an automatic hold | Offer add proof or ask for review on every hold, with a target time and outcome notice |
| GAP-452 | High | IDN-F07 | No path for declining new terms | Define accept and decline states and keep export, deletion, appeal and running obligations open; include the teen and guardian case |
| GAP-453 | High | IDN-F03 | Remembered devices cannot be seen or revoked | List and revoke them; clear them on password change, lock, recovery and factor removal |
| GAP-454 | High | IDN-F10 | Nothing happens when enterprise sign-in is disabled or the plan ends | Give notice, a fallback sign-in and a claim path for provisioned people |
| GAP-455 | High | IDN-F05 | A requested capability cannot be refused or withdrawn | Add refused and withdraw transitions with a reason and a rule for asking again |
| GAP-456 | High | PRO-F08 | A shared reference cannot be unshared and a request cannot be cancelled | Add revoke share and cancel request |
| GAP-457 | High | PLT-F02 | The product requirements promise hiding and reordering home blocks but no feature offers it | Add the requirement, an acceptance case and a preference operation to PLT-F02 |
| GAP-458 | High | Cross-cutting | Feature specifications have no alternatives or risks sections that the review template asks for | Either add short blocks per domain or record that the template does not apply to domain specifications |
| GAP-459 | Low | PRO-F02 | Profile photo has no rules in PRO-F02 | Add add and remove, audience default, under-18 rule and public page behaviour |
| GAP-460 | Low | TRS-F02 | A missed moderation target has no state or notice | Add an overdue flag with escalation and an update to the reporter |
| GAP-461 | High | PAY-F04 | A fully refunded or lost-dispute plan can be charged again | End the subscription, revoke the debit approval and stop further charges |
| GAP-462 | High | REC-F06 | A rejection or filled job leaves interviews and test invitations open | Cancel them when the rejection is sent, free the slots and tell interviewers |
| GAP-463 | High | REC-F01 | Holding or cancelling a requisition has no stated effect | Preview the affected post, candidates and offers and require a choice for each open offer |
| GAP-464 | High | REC-F07 | A candidate who never starts cannot be recorded before R4 | Let either side record did not start for a set period after the start date |
| GAP-465 | High | REC-F07 | Failed or overdue offer conditions have no handling | Add not met and overdue states, a candidate response window and a named decider |
| GAP-466 | High | JOB-F05 | A submitted application with a wrong file cannot be corrected | Allow one replacement before the employer first opens it |
| GAP-467 | High | REC-F04 | An expired test has no next step | Notify both; let the recruiter extend once or cancel with a reason |
| GAP-468 | High | ORG-F08 | Closing a training assignment or removing a recipient is undefined | Define close, cancel and remove with seat release, unfinished enrolments, reminders and notice |
| GAP-469 | High | JOB-F12 | A reappearing feed item or a locked-field change is undefined | Create a new linked draft for a reappearing reference; refuse and report a locked-field change |
| GAP-470 | High | ORG-F11 | Scheduled reports cannot be listed, stopped or reassigned | Show schedules with owners, let permitted people stop them, and end or reassign on role loss |
| GAP-471 | High | TRS-F03 | A refused job post or employer review has no stated appeal | Name the rule in the notice and allow appeal to a different reviewer |
| GAP-472 | High | REC-F08 | A promised update date on a hold can pass unnoticed | Remind the recruiter, require a new date and tell the candidate if missed |
| GAP-473 | Low | REC-F07 | An offer approval can wait for ever | Apply the requisition delegate and reminder rule |
| GAP-474 | Low | ORG-F07 | A student record created for the wrong person cannot be voided | Void a never-claimed record with a reason and remove its personal data |
| GAP-475 | Low | JOB-F08 | A published review cannot be safely edited and a refused reply blocks another | Keep the old version public during re-review; allow edit and resubmit of a reply |
| GAP-476 | Low | ORG-F10 | An accepted internal move that falls through, and unfilled applicants, are not handled | Allow withdrawal before the start date; tell open applicants when filled or closed |
| GAP-477 | Low | JOB-F10 | A promotion paid for a future date has no scheduled state | Add scheduled with start, cancel and refund rules |
| GAP-478 | Low | PAY-F09 | An unmatched or excess bank transfer has no resolution | Allow allocate, return or hold as credit, with a deadline and customer notice |
| GAP-479 | High | ASM-F08 | The supervised-place exam form is named but not specified | Define places, booking, supervisor, check-in and failure states, or remove the option |
| GAP-480 | High | ASM-F06 | Controlled-mode recording has no device check or failure path | Gate the start on a recording check and define stopped-recording and withdrawn-consent handling |
| GAP-481 | High | ASM-F07 | Open-answer grading has no due time or escalation | Set a grading time per purpose with escalation, notice and a refund or retake outcome |
| GAP-482 | High | CRD-F02 | A credential sent to a wrong address cannot be cancelled | Add cancel and re-address while awaiting claim, and a this is not me answer |
| GAP-483 | High | ASM-F06 | A test taker cannot report a faulty question | Add report this question without stopping the clock, visible to grader and author |
| GAP-484 | High | ASM-F06 | Managing assigned tests is absent from the specification | Add extend, reopen, cancel, credit and void flows with notices and a request for more time |
| GAP-485 | High | PLT-F01 | Several events that features rely on have no notification type | Add a type, recipient and opt-out rule for version offers, cohort moves, live sessions, aid decisions, regrades, peer review and endorsements |
| GAP-486 | High | LRN-F12 | Pausing or withdrawing a sold course has no behaviour | Require a reason, a preview of affected learners, notice and resume rules |
| GAP-487 | High | LRN-F13 | Course announcements have no product rule | Specify opt-out, report, edit, retraction and the rule for minors |
| GAP-488 | Low | LRN-F11 | A draft course cannot be discarded | Add discard for unpublished courses with a co-author rule |
| GAP-489 | Low | LRN-F03 | A learner cannot report a problem with a lesson | Add a lesson fault report that reaches course staff |
| GAP-490 | Low | SKL-F01 | A skill proposer is never told the result | Tell the proposer and offer the mapped skill |
| GAP-491 | Low | LRN-F05 | A person listed on a team submission cannot say they did not take part | Add decline or remove, with notice to submitter and grader |
| GAP-492 | High | CAM-F05 | Cancelling a drive has no defined effect on participants, rooms or eligibility | Define the end state per participation status, release slots, restore eligibility and send one notice |
| GAP-493 | High | EVT-F01 | A restricted event leaves registrants with no outcome | Stop sales, tell registrants, give paid ones a refund right and cancel with refunds if not reversed before the start |
| GAP-494 | High | EVT-F02 | Organizer removal of a paid registration has no refund or appeal | Refund in full, give the reason and offer a contest route |
| GAP-495 | High | CAR-F04 | No feature writes, reviews, publishes or retires editorial career paths | Add an editor flow with a second reviewer, review date and retirement |
| GAP-496 | High | CAM-F06 | A student has no defined way to withdraw from a drive | Warn of consequences, state the penalty rule and allow re-registration until the deadline |
| GAP-497 | High | CAM-F05 | A student cannot submit the explanation the no-show rule allows | Add a 48-hour explanation with files, decided by a named officer before any penalty |
| GAP-498 | High | EVT-F02 | Organizers cannot message registrants | Add announcements by state with a rate limit, no marketing and a report link |
| GAP-499 | Low | VEN-F01 | A closed venture is kept for return but cannot be reopened | Let a former owner reopen within 90 days or remove the promise |
| GAP-500 | Low | COM-F01 | An owner cannot delete an archived community though the life cycle says so | Add delete with step-up, member notice, export window and paid refunds |
| GAP-501 | Low | MNT-F01 | Retiring an offering with future bookings is undefined | Keep confirmed bookings and decline pending requests with notice |
| GAP-502 | High | IDN-F09 | A school-initiated permission request is not supported | Add a school request with separate school and platform purposes |
| GAP-503 | High | ORG-F01 | The incubator organization type is missing from the specification and data model | Add the type with its modules and evidence, or remove it elsewhere |
| GAP-504 | High | EVT-F05 | Event sponsors have no record or consented contact sharing | Add sponsor listing and opt-in sharing per sponsor, off by default |
| GAP-505 | High | IDN-F08 | The promised pause option does not exist | Add a paused account state that hides the profile and stops messages |
| GAP-506 | High | MNT-F03 | A mentee cannot share a resume or mock result with a mentor | Add a revocable per-booking share of chosen items |
| GAP-507 | High | REC-F13 | A client reviewer on another system has no access | Add an expiring consent-bound reviewer link or delete the journey alternative |
| GAP-508 | High | PAY-F01 | Selling course seats to a company has no owning requirement | Define organization-purchasable courses, seat price and assignment |
| GAP-509 | High | CAM-F05 | R3 employer invitations depend on an R4 feature | Add invite and basic contact to CAM-F05 or move the journey step to R4 |
| GAP-510 | High | CAM-F10 | The printable summary in the school journey does not exist | Add a locally generated printable summary with no public link |
| GAP-511 | High | MSG-F02 | A message request cannot name a project | Add an optional project reference shown to the recipient |
| GAP-512 | Low | IDN-F09 | Guardian reminder timing differs between journey and requirements | State one rule in IDN-F09 and use it in both |
| GAP-513 | Low | MNT-F03 | The journey offers other mentors after a cancellation but the rule offers only other times | Also offer up to three other mentors |
| GAP-514 | Low | Cross-cutting | The release line of journey UJ-05 contradicts its own steps | Correct the release line or mark the partial steps |
| GAP-515 | Low | ORG-F08 | Mandatory training has no equal alternative beyond a waiver | Allow an assigned equivalent activity to count as completion |
| GAP-516 | Low | Cross-cutting | Lifecycle journeys cite no features so support cannot be checked | Add a feature column with none where nothing supports the step |
| GAP-517 | High | Cross-cutting | The catalogue dependency column disagrees with many specifications (both reviewers) | Reconcile each cell with its specification and add an automated check |
| GAP-518 | High | TRS-F10 | R0 account deletion depends on an R1 work queue | Make the queue an R1 extension and say how R0 handles exceptions |
| GAP-519 | High | TRS-F01 | R1 blocking is owned by an R3 feature | Move block and mute into TRS-F01 |
| GAP-520 | High | CAR-F01 | The R1 career goal needs trials from later releases | Limit R1 to storing a target role, or move CAR-F01 to R2 |
| GAP-521 | High | ORG-F08 | A must-have depends on a should-have learning path | Depend on LRN-F02 and make path assignment optional, or raise LRN-F07 |
| GAP-522 | High | CAR-F06 | Interview experiences are published twice, first before their gate | Keep publishing in JOB-F08 only |
| GAP-523 | High | SOC-F02 | The feed is an R3 must-have that no R3 acceptance journey needs | Make it a should-have or move it to R4 |
| GAP-524 | High | IDN-F09 | Under-18 accounts arrive a release before the school product | Consider moving under-18 access to R4 with CAM-F10 |
| GAP-525 | High | SKL-F04 | Endorsements and references collect the same peer statement | Merge into one request with an optional skill tag |
| GAP-526 | High | LRN-F09 | Live sessions are specified twice | Define one live-session capability with course and event adapters |
| GAP-527 | High | PLT-F03 | R1 search is much wider than the R1 loop | Limit R1 to jobs, organizations and skills and add object types with their releases |
| GAP-528 | Low | PLT-F05 | The command menu duplicates search in R1 | Fold actions into search and move the menu out of R1 |
| GAP-529 | Low | PRO-F03 | Resume import is wide for an R1 must-have | Take text PDF and DOCX in R1 and defer archives and text recognition |
| GAP-530 | Low | SOC-F09 | Two features are named organization page | Rename SOC-F09 to organization updates and followers |

Numbering continues at 531.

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

Numbering continues at 441.

# Logical Product Architecture

**Document ID:** DOC-ARCH-LOG-001  
**Status:** PROPOSED — technology-neutral greenfield architecture  
**Owner:** Principal Product / Domain Architect  
**Companion:** [Master Blueprint](../../specs/002-greenfield-ecosystem-blueprint/spec.md)

## 1. Architecture intent

Define product responsibilities and authoritative data ownership without selecting programming languages, frameworks, cloud services, database products or deployment topology. A later engineering architecture may choose technology only after workload, cost, skills, legal, security and reliability requirements are known.

The principal product invariant is that a person-controlled evidence record can be used across learning, practice, portfolio, career and organization workflows without allowing any consumer domain to silently rewrite source evidence.

## 2. Logical planes

1. **Experience plane:** public, personal, expert, organization, support and operations surfaces.
2. **Identity and authority plane:** person/account, authentication, consent, organization membership, context, roles, permissions and entitlement evaluation.
3. **Domain capability plane:** evidence, learning, assessment, projects, career, opportunities, organizations, commerce and trust.
4. **Evidence and intelligence plane:** taxonomy, provenance, search, matching, recommendations, analytics and governed AI.
5. **Integration plane:** standards exchange, customer systems, vendors, partner contracts and developer ecosystem.
6. **Control and operations plane:** audit, policy, support, moderation, observability, incident, continuity, privacy and compliance operations.

## 3. Proposed bounded domains and authoritative responsibilities

| Domain ID | Domain | Authoritative records / decisions | Explicitly does not own |
|---|---|---|---|
| DOM-IDN | Identity and access | Person/account identity, sessions, capabilities, grants, contexts | Organization business data, evidence content |
| DOM-ORG | Organization registry | Organization identity, membership, unit, mandate, verification state | Personal profile or employment outcome |
| DOM-PRF | Personal profile and consent | Profile, visibility, preferences, consent/authorization records | Evidence quality decision |
| DOM-SKL | Skill ontology and evidence | Skill taxonomy, claims, evidence items, provenance, verification links, disputes and revocation | Hiring fit decision, learning completion rules |
| DOM-CRD | Credential lifecycle | Issued credential, issuer authority, status, correction and revocation | Source assessment result |
| DOM-LRN | Learning | Learning offering, content metadata, course, module, lesson, enrollment and progress | Global evidence classification |
| DOM-AST | Assessment and practice | Assessment, rubric, attempt, submission, evaluation and integrity case | Hiring decision |
| DOM-PRJ | Projects and work samples | Project, task, artifact reference, contribution and reviewer workflow | Personal profile ownership |
| DOM-CAR | Career planning | Goal, role target, gap plan, development plan and opted-in recommendations | Employment decision or evidence mutation |
| DOM-OPP | Opportunity marketplace | Job/internship/project listing, legitimacy and publication lifecycle | Candidate hiring decision |
| DOM-REC | Recruitment workflow | Application, requisition snapshot, interview, scorecard, offer and candidate status | Candidate identity authority |
| DOM-INS | Institution programmes | Institution programme, cohort, roster mapping, placement plan and outcome agreement | Student personal account or complete institutional SIS |
| DOM-WFD | Workforce development | Organization skill needs, learning programmes and internal mobility | Employee personal evidence source |
| DOM-EXP | Expert services | Instructor/mentor listing, qualifications, availability and service delivery | Issuer trust policy |
| DOM-COM | Community and events | Community, membership, event and event participation | General personal messaging permissions |
| DOM-MSG | Communication | Conversation, message, delivery state, notification preference and receipt | Authorization decision for referenced resource |
| DOM-PAY | Commerce and finance | Plan, entitlement, quote, order, invoice, refund, payout instruction and ledger references | Payment rail custody unless separately approved |
| DOM-TRS | Trust and case management | Report, risk case, moderation decision, appeal and remedy | Silent mutation of source evidence |
| DOM-SUP | Customer support | Case, SLA clock, contact history and escalation | Unrestricted access to underlying personal data |
| DOM-INT | Integration management | Partner, connector, API contract, grant, webhook registration and delivery status | Source-of-truth records of integrated customer systems |
| DOM-ANA | Analytics and experimentation | Metric definition, experiment, governed aggregate and insight | Source record mutation or individual worth score |
| DOM-AI | AI governance and execution | AI feature registry, model/prompt version, evaluation, invocation and human review artifact | Final high-impact decision or original source fact |

This is a logical grouping. Physical ownership is set by the [domain architecture](DOMAIN_ARCHITECTURE.md), where IDN owns consent records and PLT owns notification preferences.
| DOM-PLT | Platform policy and operations | Platform configuration, audit policy, incident and release record | Customer business decision |
| DOM-LOC | Localization and accessibility operations | Locale content, language quality, accessibility pattern and accommodation workflow | User's sensitive disability/health record except minimum approved data |

Domains may be combined or split during technical design, but ownership invariants must remain stable.

## 4. Ownership and interaction rules

- A domain has one authoritative writer for its own records. Another domain requests a command or consumes a published fact; it does not bypass ownership.
- Every cross-domain interaction has a named purpose, contract, data minimization rule, version, timeout, retry/replay rule, idempotency key and failure outcome.
- Events describe facts that already happened. Commands request an action and return accepted/rejected/pending status.
- Long-running operations expose a user-visible pending state and a resolvable outcome.
- Snapshots used in recruitment, audit or assessment preserve source/version/time and cannot silently change when a source is edited later.
- A downstream view can be deleted or corrected without falsifying the source event history.
- Search and analytics are derived views, not authority for permissions or source truth.
- Any integration can be disabled and exited without silently losing a user's personal records.

## 5. Cross-domain backbone

```mermaid
flowchart LR
  P[Person and account] --> C[Consent and context]
  C --> E[Evidence and skills]
  E --> D[Development plan]
  D --> L[Learning and practice]
  L --> A[Assessment and work samples]
  A --> E
  E --> O[Opportunities]
  O --> H[Human hiring workflow]
  H --> W[Work and workforce development]
  W --> E
  E --> X[Portable exchange]
  T[Trust and support] -. governs .-> E
  T -. governs .-> O
  T -. governs .-> H
  I[Integrations] <--> L
  I <--> H
  I <--> W
  F[Finance and commerce] --> L
  F --> X
  G[Governance and audit] -. governs .-> P
  G -. governs .-> I
  G -. governs .-> F
```

## 6. Decision boundaries and high-risk commands

| Operation | Authoritative domain | Required controls |
|---|---|---|
| Verify identity / recover account | Identity | Risk-based step-up, recovery safeguards, audit, human escalation |
| Share or revoke evidence | Profile/consent + evidence | Audience, purpose, expiry, field minimization, revocation propagation |
| Issue/revoke credential | Issuer/credential | Issuer scope, criteria, signer authority, status and holder notice |
| Publish job | Opportunity | Employer legitimacy, job quality, discrimination/safety review |
| Reject candidate | Employer/recruitment | Human decision-maker, documented criteria, candidate notice and audit |
| Suspend user | Trust | Defined policy, proportional action, notice, appeal and reviewer independence |
| Refund/payout | Commerce/finance | Idempotency, accounting, dual control where material, provider reconciliation |
| Run AI recommendation | AI + domain owner | Approved use, permission checks, evidence/inference label, explanation and override |
| Delete personal data | Privacy workflow + data owners | Identity check, legal hold, downstream processor/index propagation, proof of completion |
| Change permission/owner | Identity + organization | Scope, separation of duties, owner continuity and immutable audit |

## 7. Integration families

The integration architecture should support, at minimum: identity providers; LMS/LXP and content standards; credential issuers and verifiers; ATS/HRIS/HCM/SIS; calendar/video/communication; code assessment sandboxes; payment rails and accounting; identity/business verification; CRM/support; analytics destinations; AI model providers; data export and portability endpoints.

For each integration define provider, owning domain, purpose, data categories, permissions, consent/lawful basis, authentication, versioning, availability expectation, rate limits, retry, webhook authenticity, reconciliation, incident route, subprocessor terms, data location, portability and exit.

## 8. Evolution and extraction principles

Prefer a well-bounded modular product before splitting components into independently operated services. A separate operational/security boundary is justified by risk, workload isolation, data sensitivity, independent scaling, deployment cadence or vendor control—not by the number of boxes in a diagram. Every proposed split must name its data contract, failure semantics, on-call ownership and cost.

## 9. Open architecture questions

- Which domains are in the validated initial product slice?
- Which records require immutable audit evidence versus editable current state?
- Which integrations are actually demanded by selected customers?
- What workload, latency, retention, residency, recovery and cost envelopes are required?
- What business and legal role does TalentSphere take in each payment flow?
- What jurisdictional boundaries affect identity, hiring, education, data transfer and credentials?

These questions are not settled by this logical architecture.

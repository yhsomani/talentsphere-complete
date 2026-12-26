# Operating Model and Service Blueprint

**Document ID:** DOC-OPS-001  
**Status:** PROPOSED — operating requirements, not staffing approval  
**Owner:** COO / Platform Operations with Product, Trust, Finance and Security  
**Companion:** [Master Blueprint](../../specs/002-greenfield-ecosystem-blueprint/spec.md)

## 1. Operating principle

Every user-facing promise creates an operating obligation. TalentSphere must not open a capability unless someone is accountable for its policy, monitoring, support, exceptions, security, customer communication and continuity. Automation can assist; it does not remove accountability.

No staffing plan, service level, cost ceiling, on-call rota, vendor contract or operational readiness is approved by this document.

## 2. Operating functions

| Function ID | Function | Accountable outputs | Key controls |
|---|---|---|---|
| OPS-001 | Product governance | Scope, outcomes, prioritization, decision control and release acceptance | Formal owner decisions and documented dissent |
| OPS-002 | Customer experience and support | Contact intake, triage, accessible assistance, resolution and feedback | Case ownership, identity verification and privacy-minimized access |
| OPS-003 | Trust and safety | User protection, fraud prevention, moderation, incident handling and appeals | Risk taxonomy, service coverage, independent review and audit |
| OPS-004 | Employer/organization success | Verification, onboarding, adoption, job quality and renewal | Customer qualification and job legitimacy |
| OPS-005 | Learner success | Onboarding, progress support, accessibility and outcome follow-up | Avoid coercive engagement and unsupported outcome promises |
| OPS-006 | Learning/content operations | Content rights, quality, accessibility, versioning and catalog governance | Author/issuer authority and takedown/revocation processes |
| OPS-007 | Evidence and credential operations | Issuer onboarding, source validation, disputes and credential status | Provenance, separation of duties and correction/appeal |
| OPS-008 | Finance operations | Billing, tax records, refund, payout, reconciliation and reporting | Dual control, ledger integrity and provider reconciliation |
| OPS-009 | Privacy and compliance | Data rights, purpose records, processor terms, regulatory response and policy | Counsel-approved jurisdiction matrix and audit |
| OPS-010 | Security operations | Prevention, detection, incident response and access review | Least privilege, key rotation, evidence preservation |
| OPS-011 | Reliability/platform operations | Availability, incident, backup/restore, release and vendor dependency | Tested runbooks, observability and change control |
| OPS-012 | Partner/integration operations | Partner due diligence, connector lifecycle, support and exit | Scopes, versioning, credentials and subprocessor oversight |
| OPS-013 | Data and AI governance | Taxonomy, metrics, experimentation, model inventory and quality | Purpose limitation, evaluation and decision accountability |
| OPS-014 | Localization/accessibility operations | Language content, locale policy, assistive testing and accommodation | Native review, WCAG criteria and issue remediation |

## 3. Support and case model

All support channels create a case or an auditable interaction reference. Case classes include:

- Account access and recovery.
- Personal data, consent and privacy requests.
- Learning, course, assessment and credential disputes.
- Job legitimacy, candidate status and recruitment process complaints.
- Organization verification and member access.
- Payment, billing, refund, payout and chargeback.
- Harassment, discrimination, impersonation, fraud and safety reports.
- Content rights, takedown and credential issuer complaints.
- Integration, availability and enterprise service incidents.
- Accessibility barriers and accommodation requests.

Each class defines: severity, intake channel, identity/authentication level, response owner, support hours, initial acknowledgment target, resolution target, escalation, evidence requirements, privacy constraints, appeal and closure criteria. The actual targets must be funded and approved before launch; no SLA is set here.

## 4. Trust and safety operating requirements

- Maintain a common case framework with domain-specific policy.
- Triage immediate safety threats separately from ordinary content disputes.
- Provide user reporting, blocking, evidence capture and case status.
- Preserve evidence securely while limiting access to assigned personnel.
- Separate investigator, decision-maker and appeal reviewer where risk warrants.
- Notify affected people appropriately without exposing reporter information or undermining an investigation.
- Provide proportionate actions: remove content, pause a listing, limit contact, freeze a capability, restrict account or refer to authorities where lawfully required.
- Provide a reason, duration, affected functions and appeal route for adverse action.
- Measure false positives, reversals, recurrence, time to contain and harm severity—not only case closure speed.
- Establish staffed coverage, escalation contacts, trauma-informed support and moderator well-being provisions.

## 5. Financial operations

Every commercial flow must specify who is merchant of record, who receives money, who holds funds, who issues invoices, who calculates tax, who refunds, who bears chargebacks and who handles payout failures. The answers require counsel and qualified payment advice for each jurisdiction.

Minimum control design:
- Versioned price/terms snapshot and customer notice.
- Idempotent order and payment commands.
- Provider webhook authenticity and replay protection.
- Double-entry or otherwise reconcilable accounting design reviewed by finance.
- Segregation between payment initiation, approval and reconciliation.
- Refund/partial refund, credit, cancellation and chargeback workflow.
- Payout eligibility, identity/tax checks, holds, reversals and failed payout recovery.
- Daily provider-to-ledger reconciliation and exception queue.
- Month-end close, revenue recognition and tax record retention.
- Clear customer communication for failed, pending and disputed transactions.

Do not describe TalentSphere as escrow, wallet custodian, payment aggregator or money transmitter unless counsel approves the legal model and necessary licenses/partners.

## 6. Content, evidence and issuer operations

- Maintain criteria and scope for recognized issuers and reviewers.
- Version content, question banks and rubrics; retain lineage for prior learner attempts.
- Verify licenses and usage rights before publication or import.
- Record authorship and contributions; obtain permissions for derivative use.
- Provide reporting and takedown, counter-notice or appeal workflows as legally appropriate.
- Correct or revoke a credential through its issuer process, not through silent platform edits.
- Notify dependent users of material status changes where lawful and proportionate.
- Monitor content quality, accessibility and outdated claims.
- Keep moderation actions distinct from the original source record and its audit trail.

## 7. Reliability and incident operations

A capability requires:
- Named technical/business owner and escalation path.
- Dependency map, provider status and failure-mode analysis.
- Monitoring for user-visible outcomes, not only server health.
- Runbook for common and severe incidents.
- Tested backup, restore and continuity plan appropriate to data sensitivity.
- Recovery objectives and workload profile approved by the owner.
- Customer impact assessment and communication template.
- Incident timeline, evidence retention, root-cause analysis and corrective actions.
- Controlled release/rollback and vendor exit path.
- Post-incident verification that data, permissions and money reconcile correctly.

No numeric availability, response or recovery target becomes a customer promise without workload evidence, operational capacity, budget and written approval.

## 8. Metrics and service health

Measure at least:
- Case volume, backlog age, first response, resolution time, reopen and escalation.
- Trust reports by severity, exposure duration, containment, false positive and appeal reversal.
- Job verification, suspicious listing, removal and candidate harm indicators.
- Data-rights request age and processor deletion propagation.
- Assessment appeals, accommodation success and integrity false positives.
- Payment failure, refund, payout delay, chargeback and reconciliation variance.
- Availability and latency of critical journeys and external dependencies.
- Integration sync lag, webhook failure, retry and data divergence.
- Content quality/takedown and credential correction/revocation.
- Cost-to-serve by segment and feature, including human review and support.

Do not optimize one metric in isolation. Faster case closure is not success if the wrong user is sanctioned; higher engagement is not success if it increases harm or surveillance.

## 9. Organizational readiness gates

Before a public or paid pilot, evidence must exist for:
- Named on-call and incident owner.
- Support coverage and accessible contact route.
- Trust/safety staffing and escalation.
- Finance reconciliation and refund procedures.
- Privacy and legal response ownership.
- Security incident handling and vendor contacts.
- Backup/restore evidence and business continuity.
- Customer communication and status page policy.
- Partner/vendor exit and data-return plans.
- Budget for the expected support volume.

## 10. Open decisions

Staffing levels, hours of coverage, service targets, insurance, vendor contracts, legal responsibilities, financial custody, operating geography and launch stop-loss limits are owner decisions informed by qualified specialists. This document creates no authority to make those commitments.

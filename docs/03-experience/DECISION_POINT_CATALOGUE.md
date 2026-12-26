# Decision Point Catalogue

**Document ID:** DOC-DECISION-CATALOGUE-001  
**Status:** DRAFT — explicit product decision contracts; source-rule and owner approval links remain open  
**Parent:** [Master Ecosystem Flow](MASTER_ECOSYSTEM_FLOW.md)  
**Canonical rules:** [Business Rules](../01-product/BUSINESS_RULES.md), [Access Control](../02-architecture/ACCESS_CONTROL.md), [Decision Register](../00-governance/DECISION_REGISTER.md)

## 1. Decision-node standard

A decision node is valid only when its guard is testable, the authority is named, outcomes are exhaustive for the decision's scope, each outcome has a destination/state, and denial/failure/recovery are described. "Check eligibility" is not a decision specification.

This catalogue proposes decision contracts for the critical ecosystem paths. IDs use the `DEC-GF` namespace and do not replace canonical `GEN-B`, domain business-rule or formal owner-decision IDs. Until an exact source rule and acceptance test are linked, the row remains OPEN. These are product-definition proposals, not policy approvals.

## 2. Decision register

| Decision ID | Decision | Question | Conditions checked | Outcomes | Decision authority | Failure / recovery | Parent flow | Traceability |
|---|---|---|---|---|---|---|---|---|
| DEC-GF-0001 | Public resource access | Is the requested resource public and current? | Visibility state is public, published and within allowed region/policy; no protected field required. | Public render / require identity / neutral unavailable result | Platform access policy | Direct URL denial, withdrawn content and non-disclosure | FLOW-GF-001 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0002 | Identity gate | Does the requested action require an account or verified identity? | Action is a protected mutation, personal record, private interaction or regulated/risk-tiered action. | Continue as guest / sign in / register / step-up / deny with reason | Identity and Access Control | Expired session and safe return; never auto-submit after re-auth | FLOW-GF-002 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0003 | Age and safeguarding eligibility | Is the person eligible for this product capability in this jurisdiction? | Age assurance and policy decision for the requested capability, not merely a profile declaration. | Allow approved age range / restricted mode / block pending guardian/legal controls | Owner + qualified legal/safeguarding review; OD-A14 | No access until required legal and safety evidence exists | FLOW-GF-002,003,014 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0004 | Identity/claim verification | Is the claim verified by the correct authority at the required risk level? | Evidence authenticity, issuer/representative authority, match, freshness, jurisdiction and review independence. | Verified / pending / more evidence / limited / rejected / appealed | Verification analyst or authorized issuer | Preserve draft; expiry, mismatch, provider outage and appeal handling | FLOW-GF-003,006,008 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0005 | Capability activation | May this person activate this capability? | Eligibility, terms, qualification/rights evidence, identity and safeguarding gates as applicable. | Activate / pending / reject / resubmit / suspend / withdraw | Authorized reviewer / policy owner | Reasoned decision, resubmission or independent appeal | FLOW-GF-003,005,010 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0006 | Organization context and role grant | Does the actor have a current scoped grant in the target organization? | Membership active, correct tenant/resource, exact action permission, delegation and separation-of-duties constraints. | Allow / request grant / switch context / deny / expire grant | Organization administrator or platform staff under policy | Revoked/stale grant immediately rechecked; no cross-tenant fallback | FLOW-GF-003,008,009,015 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0007 | Consent and purpose | Does the proposed data use match an active, informed and revocable purpose? | Recipient, purpose, categories, fields, duration, legal basis, consent state and scope. | Proceed / request narrower consent / use alternative / block | Data controller/purpose owner and user where consent is the basis | Withdraw/revoke and downstream propagation; lawful non-consent basis is separately documented | FLOW-GF-006,007,008,014 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0008 | Learning enrollment eligibility | May the learner enroll in this offering? | Offering published, enrollment window open, region/age eligible, prerequisites, seat/cohort, license, duplicate and organization assignment rules. | Enroll / waitlist / save / request accommodation / reject with exact reason | Enrollment policy/system; human override only where authorized | No partial enrollment; waitlist/appeal/support route where available | FLOW-GF-004,009 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0009 | Paid action vs entitlement | Is the action already covered by free access, sponsorship, plan entitlement or payment? | Buyer/context, item price/version, currency/tax, active entitlement/limits, sponsor assignment and purchase eligibility. | Free grant / sponsor grant / checkout / quote/contact / block | Commerce policy/system and buyer | Entitlement uncertainty remains pending; no duplicate order | FLOW-GF-004,011 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0010 | Payment status resolution | Is the provider outcome authoritative and definitive? | Signed callback/status or trusted provider query matches order, amount, currency and idempotency reference. | Succeeded / failed / pending / unknown / manual reconciliation | Payment provider for provider status; platform ledger for internal fulfillment | Unknown is not success or failure; reconcile before retry/capture/refund | FLOW-GF-011 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0011 | Course completion | Has the learner satisfied the specified completion criterion? | Required lessons, assignments, attendance, assessment score/rubric, valid attempt state, due date and course version. | Complete / incomplete / pending grading / expired / withdrawn / appeal | Course rule and assigned assessor where human review is required | Incomplete evidence, outage, late-work and grading appeal paths | FLOW-GF-004,006 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0012 | Evidence validity and skill mapping | Can this event become evidence for a named skill? | Source allowlist, identity match, provenance, rubric/version, recency, scope, issuer authority, challenge/revocation state and explicit mapping. | Attach evidence / retain as unverified claim / pending / dispute / reject | Evidence policy/issuer; human review for contested or consequential cases | No silent score equivalence; correction/revocation and downstream cache propagation | FLOW-GF-006,007 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0013 | Credential issuance | May this issuer issue this credential to this holder? | Issuer authority active, holder match, criteria met, evidence current, consent and credential schema valid. | Issue / pending / reject / request correction / defer | Authorized credential issuer | Never infer regulated accreditation; correct/renew/revoke independently | FLOW-GF-006 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0014 | Evidence disclosure | May this viewer access the selected portfolio/evidence? | Holder share choice, recipient identity, purpose, field visibility, expiry, revocation, legal authority and organization scope. | Share minimum / ask for consent / redact / deny | Evidence holder and platform access policy | Revoked, expired, cached, exported and previously received copies handled by policy | FLOW-GF-007,008 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0015 | Employer verification | Is this organization representative and entity sufficiently verified for the requested actions? | Entity identity, representative authority, domain/registry checks, sanctions/risk as lawful, jurisdiction and evidence freshness. | Verified / limited / needs evidence / rejected / appeal | Independent verification analyst | Verification does not guarantee each job or member; re-review on risk change | FLOW-GF-003,008 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0016 | Job publication | May this particular job be published? | Verified/limited employer state, authorized poster, job terms, pay/location/process disclosure, prohibited content, expiry and scam risk. | Publish / return for correction / reject / pause / remove | Job policy/moderator and authorized employer | Escalation, appeal, report, expiry and candidate notices | FLOW-GF-008,013 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0017 | Application eligibility | Can this candidate submit this application now? | Job active, deadline, candidate eligibility, duplicates, required fields, accommodations, consent and region conditions. | Submit / save draft / request accommodation / reject with reason | Candidate initiates; platform enforces stated job rules | Idempotent submission and status reconciliation; withdrawal path remains | FLOW-GF-008 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0018 | Recruitment stage decision | May the application advance or be rejected? | Published criteria, human review, scorecard completeness, conflict, assigned decision authority and reason code. | Advance / request evidence / hold / reject / withdraw / no decision | Named recruiter/hiring manager per permission | No hidden or automated adverse decision; candidate notice and challenge where allowed | FLOW-GF-008,013 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0019 | Offer authorization | May an offer be sent with these terms? | Positive human selection decision, approved terms/range, jurisdiction, signer authority, required approval and separation of duties. | Draft / request approval / send / revise / cancel | Authorized employer approver | Candidate sees secure version, expiry, negotiate/decline/accept; stale approval invalid | FLOW-GF-008 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0020 | Refund eligibility | Is this order eligible for full or partial refund? | Order owner, product/usage status, policy window, amount remaining, duplicate/dispute state and provider settlement evidence. | Approve full/partial / reject with reason / hold / escalate | Finance operator with dual control where required | Request is not refund completion; provider/ledger status reconciled | FLOW-GF-011,013 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0021 | Payout eligibility | May funds be released to seller now? | Available reconciled balance, refund/chargeback hold, identity/tax/contract checks, provider state and dual approval. | Release / hold / partial / reverse / manual review | Finance operations with separation of duties | No payout on unconfirmed settlement or unresolved risk | FLOW-GF-011 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0022 | Subscription and entitlement access | Does current plan/grant permit this action at this time? | Plan status, billing/renewal/grace period, feature limit, seat, sponsor term, cancellation effective time and user access policy. | Allow / warn / grace / limit / upgrade / expire | Commerce policy/system | No abrupt loss beyond declared terms; renewal/cancellation dispute and restore path | FLOW-GF-011 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0023 | Moderation / account restriction | Is a safety action justified and proportionate? | Credible evidence, policy, severity, urgency, imminent-risk rule, investigator conflict and least-restrictive measure. | No action / notice / remove / temporary limit / suspend / escalate | Authorized investigator/moderator; pre-authorized containment is narrow | Explain permitted reason, preserve appeal/data rights and auto-expiry review | FLOW-GF-013,014 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0024 | Appeal independence | Is the appeal reviewer independent and is the appeal in scope? | Original actor/case relationship, deadline, new evidence, procedural issue and reviewer conflict. | Accept / reject out-of-scope / uphold / vary / reverse / remit | Independent appeal reviewer | Reassignment on conflict; reasoned outcome and notification | FLOW-GF-013,014 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0025 | Data-rights deletion vs retention | Can the requested data category be deleted now? | Verified subject/request, controller responsibility, statutory/legal hold, financial record duty, safety evidence and processor propagation. | Delete / anonymize / export / correct / retain with basis and review date / partially fulfill | Privacy operations with legal review as required | No blanket denial; show category-level progress and processor exceptions | FLOW-GF-014,015 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0026 | Integration event acceptance | May an external event change product state? | Partner active, scope/tenant, signature, timestamp, replay key, schema version, source authority and state precondition. | Accept once / deduplicate / quarantine / reject / manual reconciliation | Integration service; domain owner controls resulting business state | Invalid/replayed/stale event cannot mutate records; retry and partner escalation | FLOW-GF-015 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0027 | Notification delivery permission | May this event be delivered to this recipient on this channel now? | Event purpose, recipient relationship/permission, consent or lawful basis, preference, quiet hours, sensitivity and deduplication. | Send / defer / alternative channel / suppress | Notification policy/system | Delivery failure, stale recipient, unsubscribe and suppression audit | FLOW-GF-013,015 | OPEN — exact FR/BR/TC link pending |
| DEC-GF-0028 | Retry, rollback or manual recovery | Can the operation be safely retried after an unknown outcome? | Idempotency support, known transaction status, side effects, provider reconciliation, compensating action and human risk threshold. | Retry / query status / rollback/compensate / hold for operator | Owning domain/system plus operator for exceptions | Never duplicate payment, submission, application, offer or destructive mutation | All flows | OPEN — exact FR/BR/TC link pending |

## 3. Decision flow: onboarding, capability and context

```mermaid
flowchart TD
 A["Entry request"] --> B{"Public read only?"}
 B -- "Yes" --> C["Public access under visibility policy"]
 B -- "No" --> D{"Identity verified and account eligible?"}
 D -- "No" --> E["Join / sign-in / verify / recover"]
 E --> D
 D -- "Restricted" --> F["Allowed own-data, appeal, support and exit"]
 D -- "Yes" --> G{"Age / jurisdiction gate passes?"}
 G -- "No / blocked" --> H["Deny or wait for approved safeguarded mode"]
 G -- "Yes" --> I{"Requested capability approved?"}
 I -- "No" --> J["Apply / pending / revise / appeal"]
 I -- "Yes" --> K{"Active context and exact permission?"}
 K -- "No" --> L["Switch context / request grant / deny"]
 K -- "Yes" --> M{"Consent, purpose and entitlement valid?"}
 M -- "No" --> N["Ask narrower consent / alternative / no access"]
 M -- "Yes" --> O["Execute action after final state check"]
```

## 4. Decision flow: learning and evidence

```mermaid
flowchart TD
 A["Select course or path"] --> B{"Published, available and eligible?"}
 B -- "No" --> C["Explain exact reason; alternative / waitlist / exit"]
 B -- "Yes" --> D{"Existing grant or paid item?"}
 D -- "Paid" --> E["Create order and reconcile provider outcome"]
 D -- "Free / sponsor / included" --> F["Validate entitlement"]
 E --> G{"Provider status definitive?"}
 G -- "Unknown" --> H["Query and reconcile; no duplicate charge"]
 G -- "Failed" --> I["Retry or alternate method"]
 G -- "Succeeded" --> F
 F --> J{"Enrollment valid?"}
 J -- "No" --> C
 J -- "Yes" --> K["Deliver learning and record progress"]
 K --> L{"Assessment / review criteria met?"}
 L -- "No" --> M["Feedback, permitted retake, correction or appeal"]
 L -- "Yes" --> N["Create source-backed evidence"]
 N --> O{"Authorized issuer and credential criteria?"}
 O -- "Yes" --> P["Issue credential"]
 O -- "No" --> Q["Keep non-credential evidence"]
 P --> R["Holder-controlled portfolio/share"]
 Q --> R
```

## 5. Decision flow: recruitment and human accountability

```mermaid
flowchart TD
 A["Job candidate applies"] --> B{"Job active and candidate eligible?"}
 B -- "No" --> C["Explain reason; save/exit; no application mutation"]
 B -- "Yes" --> D{"Consent and required fields valid?"}
 D -- "No" --> E["Correct, narrow disclosure or withdraw"]
 D -- "Yes" --> F["Create idempotent application receipt"]
 F --> G["Recruiter reviews against published criteria"]
 G --> H{"Human stage decision?"}
 H -- "Hold / request" --> I["Request permitted evidence or action"]
 H -- "Reject" --> J["Record named actor and reason; notify"]
 H -- "Advance" --> K["Assessment/interview with accommodation and conflict checks"]
 K --> L{"Required scorecards and approvals complete?"}
 L -- "No" --> M["Reschedule / reassign / request missing input"]
 L -- "Yes" --> N["Hiring manager records human decision"]
 N --> O{"Offer authority and terms approved?"}
 O -- "No" --> P["Revise / reject offer draft"]
 O -- "Yes" --> Q["Send secure versioned offer"]
 Q --> R["Candidate accept / negotiate / decline / expiry"]
```

## 6. Decision flow: commerce, refund and payout

```mermaid
flowchart TD
 A["Buyer starts paid action"] --> B{"Price, buyer and order valid?"}
 B -- "No" --> C["Do not create payable order; explain"]
 B -- "Yes" --> D["Create pending order and idempotency reference"]
 D --> E["Provider result"]
 E --> F{"Definitive?"}
 F -- "Unknown" --> G["Reconcile by provider reference"]
 G --> E
 F -- "Failed" --> H["Fail order; retry after safe status check"]
 F -- "Succeeded" --> I["Record ledger and fulfillment separately"]
 I --> J{"Refund/dispute?"}
 J -- "Yes" --> K["Finance investigation and dual control"]
 K --> L["Provider/ledger reconcile; adjust entitlement and order"]
 J -- "No" --> M{"Payout eligible?"}
 L --> M
 M -- "No" --> N["Hold and disclose reason/status"]
 M -- "Yes" --> O["Provider payout and reconciliation"]
```

## 7. Decision flow: trust, appeal and data rights

```mermaid
flowchart TD
 A["Report / signal / data request"] --> B["Verify scope, purpose, urgency and evidence"]
 B --> C{"Safety action required now?"}
 C -- "No" --> D["Investigate under normal case SLA"]
 C -- "Yes" --> E["Narrow pre-authorized containment with expiry"]
 D --> F{"Evidence supports policy action?"}
 E --> F
 F -- "No" --> G["No action / close with reason"]
 F -- "Yes" --> H["Proportionate action by authorized actor"]
 H --> I["Notify safely and offer appeal where applicable"]
 I --> J{"Appeal?"}
 J -- "Yes" --> K["Independent review; uphold / vary / reverse / remit"]
 J -- "No" --> L["Close and retain audit"]
 A --> M["For privacy request: check controller scope and legal hold"]
 M --> N{"Retention exception applies?"}
 N -- "Yes / unclear" --> O["Legal review and category-specific explanation"]
 N -- "No" --> P["Execute data rights across processors and verify completion"]
```

## 8. Acceptance and status

A decision is VALIDATED only after:

1. Each condition has an authoritative data source and deterministic rule, including missing/stale/conflicting data.
2. Responsible decision actor/system and decision permission are explicit.
3. All allowed and denied outcomes have destination screen or system operation.
4. The transition and object-state preconditions are checked atomically at the point of action.
5. User-visible reason, notification and appeal/recovery behavior are defined.
6. Each branch maps to canonical FR/NFR, BR, permission, DATA, INT/EVT and test scenario.
7. Negative authorization, stale state, conflict and retry cases have acceptance evidence.
8. The flow is rendered and reviewed by an authorized product/domain owner.

**Current result:** 28 proposed critical decision contracts and four decision flow diagrams are drafted. Exact canonical BR/FR/test linkage, owner approval, negative tests and rendered validation remain open. None is counted as validated.


## 9. Research-source guardrail — 2026-12-27

The Deep Research response used a 14-day / less-than-20%-course-completion refund threshold and automatic subscription renewal as generic examples. Neither example is an approved TalentSphere business rule, default, promise, acceptance criterion or authorization to implement a charge/refund. Do not copy either threshold or renewal behavior into requirements, screens, notifications or tests.

- `DEC-GF-0020` (refund eligibility) remains **OPEN** until it is joined to an owner-approved commercial/refund policy, applicable product and usage rules, canonical FR/BR requirements, finance/legal review where applicable, and positive/negative tests.
- `DEC-GF-0022` (subscription and entitlement access) remains **OPEN** until plan terms, renewal/cancellation timing, grace behavior, notices, access impact, applicable law and approved business rules are specified and tested.
- A candidate becoming hired does not create an implied notification to an instructor, mentor or other prior contact. Any such disclosure requires an explicit product purpose, authorized recipient relationship, data-minimization rule, applicable consent/legal basis, notice and test.
- Unknown or unapproved policy values must remain unresolved decisions; teams must not invent a numeric threshold to make a diagram appear complete.

This guardrail records the status of illustrative research examples. It does not replace the [formal Decision Register](../00-governance/DECISION_REGISTER.md), [Business Rules](../01-product/BUSINESS_RULES.md), or the relevant domain requirements.

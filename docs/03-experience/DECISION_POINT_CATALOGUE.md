# Decision Point Catalogue

**Document ID:** DOC-DECISION-CATALOGUE-001  
**Status:** DRAFT — decision contracts joined to their source rules; owner approval and validation remain open  
**Parent:** [Master Ecosystem Flow](MASTER_ECOSYSTEM_FLOW.md)  
**Canonical rules:** [Business Rules](../01-product/BUSINESS_RULES.md), [Access Control](../02-architecture/ACCESS_CONTROL.md), [Decision Register](../00-governance/DECISION_REGISTER.md)

## 1. Decision-node standard

A decision node is valid only when its guard is testable, the authority is named, outcomes are exhaustive for the decision's scope, each outcome has a destination/state, and denial/failure/recovery are described. "Check eligibility" is not a decision specification.

This catalogue proposes decision contracts for the critical ecosystem paths. IDs use the `DEC-GF` namespace and do not replace canonical `GEN-B`, domain business-rule or formal owner-decision IDs. Section 2.1 joins each decision to its governing rules, requirements and tests. These are product-definition proposals, not policy approvals.

## 2. Decision register

| Decision ID | Decision | Question | Conditions checked | Outcomes | Decision authority | Failure / recovery | Parent flow | Traceability |
|---|---|---|---|---|---|---|---|---|
| DEC-GF-0001 | Public resource access | Is the requested resource public and current? | Visibility state is public, published and within allowed region/policy; no protected field required. | Public render / require identity / neutral unavailable result | Platform access policy | Direct URL denial, withdrawn content and non-disclosure | FLOW-GF-001 | JOINED — see §2.1 |
| DEC-GF-0002 | Identity gate | Does the requested action require an account or verified identity? | Action is a protected mutation, personal record, private interaction or regulated/risk-tiered action. | Continue as guest / sign in / register / step-up / deny with reason | Identity and Access Control | Expired session: safe return with the input kept. After step-up the requested action resumes without loss of input. Nothing is sent in the person's name without their own action (GEN-B51) | FLOW-GF-002 | JOINED — see §2.1 |
| DEC-GF-0003 | Age and safeguarding eligibility | Is the person eligible for this product capability in this jurisdiction? | Stated birth date and country against the country switch; a check of the adult for guardians and for a teen-to-adult correction (IDN-B39). | Active (18 and over) / waiting for guardian (13 to 17, only where open) / refused (under 13 or below the country minimum) | System by country switch; staff for exceptions. Whether access under 18 opens at all is OD-A14 | No access until required legal and safety evidence exists | FLOW-GF-002,003,014 | JOINED — see §2.1 |
| DEC-GF-0004 | Identity/claim verification | Is the claim verified by the correct authority at the required risk level? | Evidence authenticity, issuer/representative authority, match, freshness, jurisdiction and review independence. | Verified / verified with changes / pending / not confirmed / unable to answer / no reply / document reviewed (E1) / disputed | The verifier of the named organization; platform staff for exceptions | Preserve draft; expiry, mismatch, provider outage and appeal handling | FLOW-GF-003,006,008 | JOINED — see §2.1 |
| DEC-GF-0005 | Capability activation | May this person activate this capability? | Eligibility, terms, qualification/rights evidence, identity and safeguarding gates as applicable. | Automatic grant (learner; candidate for adults) / activate / pending / reject / resubmit / suspend / withdraw | Authorized reviewer / policy owner | Reasoned decision, resubmission or independent appeal | FLOW-GF-003,005,010 | JOINED — see §2.1 |
| DEC-GF-0006 | Organization context and role grant | Does the actor have a current scoped grant in the target organization? | Membership active, correct tenant/resource, exact action permission, delegation and separation-of-duties constraints. | Allow / request grant / switch context / deny / expire grant | Organization administrator or platform staff under policy | Revoked/stale grant immediately rechecked; no cross-tenant fallback | FLOW-GF-003,008,009,015 | JOINED — see §2.1 |
| DEC-GF-0007 | Consent and purpose | Does the proposed data use match an active, informed and revocable purpose? | Recipient, purpose, categories, fields, duration, legal basis, consent state and scope. | Proceed / block / use alternative; no second question within 90 days unless the person starts the function | Data controller/purpose owner and user where consent is the basis | Withdraw/revoke and downstream propagation; lawful non-consent basis is separately documented | FLOW-GF-006,007,008,014 | JOINED — see §2.1 |
| DEC-GF-0008 | Learning enrollment eligibility | May the learner enroll in this offering? | Offering published, enrolment window open, region and age eligible, seat or cohort, licence, duplicate and assignment rules. A prerequisite is advice; only a path with a stated reason enforces it. | Enrol / checkout / included in plan / show the next dates / refuse with exact reason | Enrollment policy/system; human override only where authorized | No partial enrollment; waitlist/appeal/support route where available | FLOW-GF-004,009 | JOINED — see §2.1 |
| DEC-GF-0009 | Paid action vs entitlement | Is the action already covered by free access, sponsorship, plan entitlement or payment? | Buyer/context, item price/version, currency/tax, active entitlement/limits, sponsor assignment and purchase eligibility. | Free grant / sponsor grant / checkout / on account (approved organization credit) / block | Commerce policy/system and buyer | Entitlement uncertainty remains pending; no duplicate order | FLOW-GF-004,011 | JOINED — see §2.1 |
| DEC-GF-0010 | Payment status resolution | Is the provider outcome authoritative and definitive? | Valid signature, and a read from the partner that matches order, amount and currency. A read alone resolves a lost message. | Succeeded / failed / pending / unknown / manual reconciliation | Payment provider for provider status; platform ledger for internal fulfillment | Unknown is not success or failure; reconcile before retry/capture/refund | FLOW-GF-011 | JOINED — see §2.1 |
| DEC-GF-0011 | Course completion | Has the learner satisfied the specified completion criterion? | Required lessons, assignments, attendance, assessment score/rubric, valid attempt state, due date and course version. | Complete / incomplete / pending grading / item waived (reason and second person) / expired / withdrawn / completion revoked / appeal | Course rule and assigned assessor where human review is required | Incomplete evidence, outage, late-work and grading appeal paths | FLOW-GF-004,006 | JOINED — see §2.1 |
| DEC-GF-0012 | Evidence validity and skill mapping | Can this event become evidence for a named skill? | Source allowlist, identity match, provenance, rubric/version, recency, scope, issuer authority, challenge/revocation state and explicit mapping. | Attach evidence / retain as unverified claim / pending / dispute / reject / unknown source to the failure queue | Evidence policy/issuer; human review for contested or consequential cases | No silent score equivalence; correction/revocation and downstream cache propagation | FLOW-GF-006,007 | JOINED — see §2.1 |
| DEC-GF-0013 | Credential issuance | May this issuer issue this credential to this holder? | Issuer authority active, holder match, criteria met, evidence current, consent and credential schema valid. | Issue / already issued, no new one / waiting for signature or claim / refuse / replace an earlier one | Authorized issuer, or a registered source event | Never infer regulated accreditation; correct/renew/revoke independently | FLOW-GF-006 | JOINED — see §2.1 |
| DEC-GF-0014 | Evidence disclosure | May this viewer access the selected portfolio/evidence? | Holder share choice, recipient identity, purpose, field visibility, expiry, revocation, legal authority and organization scope. | Share minimum / ask for consent / redact / deny | Evidence holder and platform access policy | Revoked, expired, cached, exported and previously received copies handled by policy | FLOW-GF-007,008 | JOINED — see §2.1 |
| DEC-GF-0015 | Employer verification | Is this organization representative and entity sufficiently verified for the requested actions? | One item of official evidence and one independent link, the representative's authority, risk signals and freshness. A second reviewer when the risk is high. | Verified (24 months) / unverified with limits / more information (14 days) / rejected with appeal / lapsed / revoked | Independent verification analyst | Verification does not guarantee each job or member; re-review on risk change | FLOW-GF-003,008 | JOINED — see §2.1 |
| DEC-GF-0016 | Job publication | May this particular job be published? | Current employer verification, no restriction, open-post limit, authorized poster, job terms, pay, place and process shown, prohibited content, expiry and scam risk. | Publish / fix before publishing / hold for staff review / needs changes / pause / close / remove | Job policy/moderator and authorized employer | Escalation, appeal, report, expiry and candidate notices | FLOW-GF-008,013 | JOINED — see §2.1 |
| DEC-GF-0017 | Application eligibility | Can this candidate submit this application now? | Post open, closing date, age 18 or over, one active application, waiting period, required fields and confirmed sharing notice. Screening answers only flag. An adjustment request is never a condition. | Submit / save draft / refuse with reason | Candidate initiates; platform enforces stated job rules | Idempotent submission and status reconciliation; withdrawal path remains | FLOW-GF-008 | JOINED — see §2.1 |
| DEC-GF-0018 | Recruitment stage decision | May the application advance or be rejected? | Published criteria, human review, all requested scorecards or a written reason, no declared tie, assigned authority and reason code. | Advance / request evidence / hold / reject. Withdrawal belongs to the candidate | Named recruiter/hiring manager per permission | No hidden or automated adverse decision. The candidate always gets the outcome, the reason and the way to contest it (GEN-B23) | FLOW-GF-008,013 | JOINED — see §2.1 |
| DEC-GF-0019 | Offer authorization | May an offer be sent with these terms? | Positive human selection decision, approved terms/range, jurisdiction, signer authority, required approval and separation of duties. | Draft / wait for approval / send / new version / withdraw with reason / accepted / declined / expired | Authorized employer approver | Candidate sees secure version, expiry, negotiate/decline/accept; stale approval invalid | FLOW-GF-008 | JOINED — see §2.1 |
| DEC-GF-0020 | Refund eligibility | Is this order eligible for full or partial refund? | Order owner, product/usage status, policy window, amount remaining, duplicate/dispute state and provider settlement evidence. | Approve by rule / approve full or partial by staff / decline with reason and complaint route / wait for second approval / refused while a chargeback is open / succeeded / failed | System when the published rule is met; otherwise finance staff, with a second person above the limit in PAY-F08.R6 | Request is not refund completion; provider/ledger status reconciled | FLOW-GF-011,013 | JOINED — see §2.1 |
| DEC-GF-0021 | Payout eligibility | May funds be released to seller now? | Seller account active, hold period over, balance above the minimum, nothing refunded, disputed or held, and no recent change of bank account. | Scheduled / held / sent / settled / failed or returned to balance | Weekly run by the system; finance staff hold or release, with a second person above the limit | No payout on unconfirmed settlement or unresolved risk | FLOW-GF-011 | JOINED — see §2.1 |
| DEC-GF-0022 | Subscription and entitlement access | Does current plan/grant permit this action at this time? | Plan status, billing/renewal/grace period, feature limit, seat, sponsor term, cancellation effective time and user access policy. | Allow / warn / grace / limit / upgrade / expire / revoke / pause items over the limit | Commerce policy/system | Own data, export, applications, credentials and safety tools stay open in every state (PAY-F04.R10) | FLOW-GF-011 | JOINED — see §2.1 |
| DEC-GF-0023 | Moderation / account restriction | Is a safety action justified and proportionate? | Credible evidence, policy, severity, urgency, imminent-risk rule, investigator conflict and least-restrictive measure. | No action / notice / label / limit reach / remove / suspend a feature / restrict / suspend / escalate | Named moderator or analyst; two staff for permanent removal. An automatic hold lasts at most 72 hours, except a job post held before publication and the block on sessions with minors, which wait for a named person (TRS-B01, MNT-B20) | Explain permitted reason, preserve appeal/data rights and auto-expiry review | FLOW-GF-013,014 | JOINED — see §2.1 |
| DEC-GF-0024 | Appeal independence | Is the appeal reviewer independent and is the appeal in scope? | Within 30 days, first appeal of this decision, and the reviewer had no part in the case. No ground is required. | Accept / refuse (late or second appeal) / uphold / change / reverse | Independent appeal reviewer | Reassignment on conflict; reasoned outcome and notification | FLOW-GF-013,014 | JOINED — see §2.1 |
| DEC-GF-0025 | Data-rights deletion vs retention | Can the requested data category be deleted now? | Verified subject/request, controller responsibility, statutory/legal hold, financial record duty, safety evidence and processor propagation. | Delete / anonymize / export / correct / action needed first / scheduled with grace period / cancelled by the person / retain with basis and review date / partially fulfil | Self-service system; privacy staff for exceptions and holds | No blanket denial; show category-level progress and processor exceptions | FLOW-GF-014,015 | JOINED — see §2.1 |
| DEC-GF-0026 | Integration event acceptance | May an external event change product state? | Partner active, scope/tenant, signature, timestamp, replay key, schema version, source authority and state precondition. | Accept once / ignore a duplicate or older version / skip (subject gone) / dead-letter / reject / manual reconciliation | Integration service; domain owner controls resulting business state | Invalid/replayed/stale event cannot mutate records; retry and partner escalation | FLOW-GF-015 | JOINED — see §2.1 |
| DEC-GF-0027 | Notification delivery permission | May this event be delivered to this recipient on this channel now? | Event purpose, recipient relationship and permission, consent or lawful basis, sensitivity and deduplication. Preference and quiet hours apply except where PLT-B02 and PLT-B03 say otherwise. | Send / defer / alternative channel / suppress | Notification policy/system | Delivery failure, stale recipient, unsubscribe and suppression audit | FLOW-GF-013,015 | JOINED — see §2.1 |
| DEC-GF-0028 | Retry, rollback or manual recovery | Can the operation be safely retried after an unknown outcome? | Idempotency support, known transaction status, side effects, provider reconciliation, compensating action and human risk threshold. | Retry / query status / rollback/compensate / hold for operator | Owning domain/system plus operator for exceptions | Never duplicate payment, submission, application, offer or destructive mutation | All flows | JOINED — see §2.1 |

### 2.1 Governing rules, requirements and tests

Each decision above is a summary. The rules and requirements named here decide; when a summary differs, the named source wins and the summary is corrected. A pair such as A1/T1 is a criterion and its test. The join shows where the behaviour is specified. It does not approve the values and does not validate the decision.

| Decision ID | Governing rules | Requirements, criteria and tests | Permission and decider | Integrations and events | Still open |
|---|---|---|---|---|---|
| DEC-GF-0001 | GEN-B33, PRO-B23, PLT-B12 | PRO-F06.R1, R3; PRO-F06.A1/T1; FR-70.A1/T1 | No permission to read a public page (PRO-F06); access check per access control §12 | INT-03; PRO-V02 | No rule for the "allowed region" condition on public reads |
| DEC-GF-0002 | IDN-B07, IDN-B08, IDN-B09, IDN-B20 | IDN-F02.R5; IDN-F02.A4/T4; IDN-F03.R2; IDN-F03.A1/T1 | `identity.security.manage`; system per access control §5 | INT-40; IDN-V07 (risky sign-in) | OD-A09 |
| DEC-GF-0003 | GEN-B06, GEN-B07, IDN-B02, IDN-B03, IDN-B04 | IDN-F01.R2; IDN-F01.A2/T2; IDN-F09.R2; IDN-F09.A1/T1 | System by country switch; `identity.guardian_link.manage`; staff `identity.guardian_link.review` | INT-55; IDN-V01, IDN-V05 | OD-12, OD-26, OD-A14 |
| DEC-GF-0004 | CRD-B09, CRD-B11, CRD-B13, CRD-B18 | CRD-F04.R2, R4; CRD-F04.A2/T2, A3/T3; CRD-F05.R6 | `credentials.verification.respond` (named organization); staff `credentials.verification.review`, `credentials.identity_check.review` | INT-02, INT-55; CRD-V03 | OD-29, OD-10 |
| DEC-GF-0005 | IDN-B01, IDN-B10 | IDN-F05.R6, R7; IDN-F05.A5/T5 | `identity.capability.activate`; owning domain decides conditions | INT-38; IDN-V06 | Reject, resubmit, appeal and suspend per capability have no single canonical test |
| DEC-GF-0006 | GEN-B32, GEN-B33, IDN-B19, IDN-B21, ORG-B06 | IDN-F05.R3; IDN-F05.A1/T1; IDN-F06.R1, R3; IDN-F06.A1/T1 | `identity.grant.manage`; permission service decides (access control §5) | INT-38; IDN-V06, ORG-V03 | — |
| DEC-GF-0007 | GEN-B03, GEN-B04, GEN-B05, IDN-B28, IDN-B29, IDN-B30 | IDN-F07.R3; IDN-F07.A1/T1; FR-41, FR-42 | `identity.consent.manage`; owning domain checks at use (access control §5 step 7) | INT-37; IDN-V05 | OD-A12, OD-34 |
| DEC-GF-0008 | LRN-B06, LRN-B28, LRN-B30 | LRN-F02.R3, R4; LRN-F02.A4/T4, A5/T5 | `learning.enrolment.create`; `learning.enrolment.manage`; `organizations.training.assign` | INT-27, INT-28; LRN-V02, PAY-V01 | No rule for an enrolment waitlist or enrolment accommodation |
| DEC-GF-0009 | PAY-B02, PAY-B04, PAY-B05, PAY-B16 | PAY-F02.R9; PAY-F03.R1; PAY-F04.R1; PAY-F04.A2/T2 | `payments.order.create`; buyer, then PAY | INT-28, INT-39; PAY-V01, PAY-V03 | OD-13, OD-15; no rule for "quote/contact" |
| DEC-GF-0010 | PAY-B04, PAY-B33, GEN-B42 | PAY-F02.R3, R5; PAY-F02.A2/T2, A3/T3; INT-49.T2 | Partner for payment state, PAY for fulfilment; finance takes unresolved attempts | INT-49; PAY-V01 | OD-A13 |
| DEC-GF-0011 | LRN-B12, LRN-B15, LRN-B20, LRN-B25 | LRN-F15.R2; LRN-F15.A1/T1, A4/T4 | System evaluates; `learning.submission.grade`; `learning.completion.override` (2 persons) | INT-04, INT-05; LRN-V03, LRN-V08 | Appeal of a revoked completion (LRN-F15) is not among TRS-F03 preconditions |
| DEC-GF-0012 | GEN-B11, GEN-B12, SKL-B08, SKL-B13, SKL-B16 | SKL-F03.R1, R8; SKL-F03.A1/T1, A5/T5 | SKL derives from a registered producer; `skills.evidence.revoke` (RS, 2P) | INT-05, INT-07, INT-13; SKL-V01, SKL-V02 | — |
| DEC-GF-0013 | GEN-B30, CRD-B02, CRD-B03, CRD-B04 | CRD-F02.R1, R4, R5; CRD-F02.A1/T1, A2/T2 | `credentials.credential.issue` (step-up for manual or bulk), or a source event | INT-04, INT-08; CRD-V01 | — |
| DEC-GF-0014 | GEN-B16, CRD-B01, PRO-B04, PRO-B08, SKL-B16 | PRO-F05.R2, R7; PRO-F05.A1/T1; CRD-F01.R2; CRD-F01.A2/T2 | `profile.visibility.manage`, `credentials.credential.share`; holder sets, system checks (access control §12) | INT-03, INT-12; PRO-V02 | OD-A12 (lawful basis for disclosure without holder choice) |
| DEC-GF-0015 | ORG-B10, ORG-B11, ORG-B13, ORG-B14 | ORG-F05.R2, R8, R9; ORG-F05.A1/T1, A2/T2 | `organizations.verification.submit`; `organizations.verification.decide` (`staff_verification`) | INT-35; ORG-V01, ORG-V02 | No ORG-F05 rule for the sanctions check |
| DEC-GF-0016 | JOB-B01, JOB-B03, JOB-B04, JOB-B05, JOB-B07 | JOB-F01.R2, R4; JOB-F01.A2/T2, A5/T5 | `jobs.posting.publish` (RC, AG); staff `jobs.posting.review` | INT-35, INT-39; JOB-V01, JOB-V02 | OD-11, OD-16, OD-32 |
| DEC-GF-0017 | JOB-B13, JOB-B14, JOB-B16, JOB-B27, REC-B11 | JOB-F05.R2, R4, R5; JOB-F05.A2/T2, A5/T5; REC-F03.R1 | `jobs.application.submit`; candidate initiates, system checks | INT-19; JOB-V03 | No rule for a candidate "region condition" beyond JOB-B06 |
| DEC-GF-0018 | GEN-B20, GEN-B23, REC-B03, REC-B04, REC-B05, REC-B15 | REC-F06.R3, R4, R7; REC-F06.A2/T2, A4/T4 | `recruitment.candidate.move`, `recruitment.candidate.reject`, `recruitment.decision.record` (HM; RC limited) | INT-20; REC-V01, REC-V05 | — |
| DEC-GF-0019 | REC-B17, REC-B18, REC-B19, REC-B20, REC-B21 | REC-F07.R1, R2, R4; REC-F07.A2/T2, A3/T3 | `recruitment.offer.prepare`, `.approve`, `.send`, `.withdraw`; candidate `recruitment.offer.accept` | INT-20, INT-22; REC-V03, REC-V04, REC-V06 | OD-31; no rule for the "jurisdiction" check |
| DEC-GF-0020 | PAY-B23, PAY-B24, PAY-B25 (table), PAY-B26, PAY-B27, PAY-B34 | PAY-F08.R2, R3, R6; PAY-F08.A1/T1, A4/T4, A7/T7 | `payments.refund.request`; system if rule met; staff `payments.refund.approve` (RS, 2P*) | INT-28, INT-29, INT-30, INT-49; PAY-V02 | OD-15, OD-13, OD-A13 (approval of values and model) |
| DEC-GF-0021 | PAY-B17, PAY-B18, PAY-B19, PAY-B20, PAY-B21 | PAY-F06.R3, R7, R8; PAY-F06.A4/T4, A5/T5 | Weekly run by system; `payments.payout.hold`; `payments.payout.release` (RS, 2P*) | INT-49; PAY-V04 | OD-14, OD-43, OD-36, OD-A13 |
| DEC-GF-0022 | PAY-B10, PAY-B12, PAY-B13, PAY-B14, PAY-B15 | PAY-F04.R1, R7, R8, R10; PAY-F04.A3/T3, A7/T7 | `payments.subscription.manage`, `payments.billing.read`; PAY decides | INT-39; PAY-V03 | OD-15 |
| DEC-GF-0023 | GEN-B25, GEN-B26, TRS-B01, TRS-B06, TRS-B07, TRS-B08 | TRS-F02.R3, R9; TRS-F02.A2/T2, A4/T4; TRS-F04.R3 | `trust.case.decide` (SM, ST; 2P for permanent removal) | INT-35; TRS-V01 | OD-33 |
| DEC-GF-0024 | GEN-B24, TRS-B09, TRS-B12 | TRS-F03.R2, R3; TRS-F03.A2/T2, A4/T4 | `trust.appeal.create`; `trust.appeal.decide` | INT-35; TRS-V02 | "remit" has no canonical definition |
| DEC-GF-0025 | GEN-B61, GEN-B62, IDN-B31, IDN-B32, IDN-B33, TRS-B24 | IDN-F08.R3, R7; IDN-F08.A3/T3, A4/T4; TRS-F10.A1/T1 | `identity.data_request.create`; `identity.data_request.manage` (SP); `trust.legal_hold.manage` | INT-36, INT-60; IDN-V03, IDN-V04 | OD-05, OD-06, OD-07, OD-A12 |
| DEC-GF-0026 | GEN-B64, PAY-B33; Integration spec §1.2, §1.4, §1.5 | PLT-F10.R3, R4; PLT-F10.A5/T5; INT-49.T1 | Adapter-owning domain; `platform.partner.approve`; `platform.event.replay` | INT-48, INT-49, INT-55 | — |
| DEC-GF-0027 | GEN-B54, PLT-B01, PLT-B02, PLT-B03, PLT-B04, PLT-B08 | PLT-F01.R2, R3, R4, R5; PLT-F01.A3/T3, A5/T5 | Own preferences; PLT decides; staff `platform.broadcast.send` | INT-40, INT-37; PLT-V02 | — |
| DEC-GF-0028 | GEN-B64; Integration spec §1.4 (RY-C, RY-E, RY-X, RC-1, RC-2) | PAY-F02.R5; PAY-F02.A3/T3; INT-49.T4; FR-69.A1/T1 | Owning domain; `platform.event.replay`, `platform.job.manage` | INT-49, INT-51; no single event | — |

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
 B -- "No" --> C["Explain exact reason; alternative / next dates / exit"]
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
 J -- "Yes" --> K{"Published refund rule met?"}
 K -- "Yes" --> L
 K -- "No" --> Q["Staff review, second person above the limit"]
 Q -- "Approved" --> L["Provider/ledger reconcile; adjust entitlement and order"]
 Q -- "Declined" --> R["Give the reason and the way to complain"]
 R --> M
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
 J -- "Yes" --> K["Independent review; uphold / change / reverse"]
 J -- "No" --> L["Close and retain audit"]
 A --> M["For privacy request: check controller scope and legal hold"]
 M --> N{"Retention exception applies?"}
 N -- "Yes / unclear" --> O["Legal review and category-specific explanation"]
 O -- "Data not held or excepted" --> P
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

**Current result:** 28 decision contracts and four diagrams are drafted and joined to canonical rules, requirements and tests. Owner approval, executed negative tests and a readability review of the diagrams remain open. None is counted as validated.

## 9. Values that must not be taken from research examples

A research response once used a refund within 14 days below 20% course completion, automatic renewal, and a notice to an instructor when a candidate is hired. None of these is a source for TalentSphere.

- **Refunds (`DEC-GF-0020`).** The proposed defaults are in PAY-B25 and its table; for a course, 14 days and at most 30% of required items opened. They wait for the owner under OD-15 and OD-A13 and must not be presented as approved.
- **Renewal and access (`DEC-GF-0022`).** The proposed behaviour is in PAY-B10 to PAY-B15 and PAY-F04. The values wait for the owner under OD-15.
- **Hiring news.** A hire creates no notice to an instructor, a mentor or another earlier contact. Such a disclosure needs its own purpose, permitted recipient, data minimisation, legal basis, notice and test.
- Nobody invents a number to make a diagram look complete. An unknown value stays an open decision.

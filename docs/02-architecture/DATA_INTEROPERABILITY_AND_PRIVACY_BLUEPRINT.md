# Data, Interoperability and Privacy Blueprint

**Document ID:** DOC-DATA-BLUEPRINT-001  
**Status:** PROPOSED — conceptual and policy-level design  
**Owner:** Data Architecture + Privacy  
**Related:** [Logical Product Architecture](./LOGICAL_PRODUCT_ARCHITECTURE.md), [Conceptual Data Model](../../specs/001-talent-sphere-platform/data-model.md)

## 1. Data design principles

1. A personal record belongs to the person; organizations receive scoped access for a stated purpose.
2. Data is collected only when a defined product outcome or legal duty requires it.
3. Source facts, user declarations, model inferences, derived scores and human decisions are stored and displayed as different classes.
4. Every material claim carries provenance and lifecycle state.
5. A data consumer receives the minimum fields required for the stated task.
6. Cross-domain copies are either references or labelled immutable snapshots with source and timestamp.
7. Consent, lawful basis, purpose, retention and restrictions are explicit metadata, not free-text notes.
8. Data export, correction, deletion, restriction and portability are designed end to end.
9. Aggregated analytics must not make a person identifiable through small cohorts or join attacks.
10. Retention and deletion policies account for legal holds, financial records, credential verification, abuse evidence and backup lifecycle.

## 2. Canonical conceptual data groups

| Group ID | Key concepts | Proposed owning domain | Main relationships |
|---|---|---|---|
| DATA-001 Person and account | Person, account, credentialed identity, session, recovery method | Identity | Person has account(s) under policy; account has sessions and grants |
| DATA-002 Organization | Organization, legal identity, unit, membership, mandate, verification | Organization | Organization has members, units, plans and programmes |
| DATA-003 Consent and purpose | Notice version, consent receipt, purpose, lawful basis, data-use restriction | Profile / Privacy | Subject, data category, purpose, recipient and expiry |
| DATA-004 Profile and visibility | Profile, section, audience, sharing grant, visibility rule | Profile | Person controls sections and share grants |
| DATA-005 Skill ontology | Skill, alias, role, proficiency definition, mapping, taxonomy version | Skills | Skills connect to roles, evidence and programmes |
| DATA-006 Evidence ledger | Evidence item, source event, artifact reference, method, reviewer, status, recency | Skills | Evidence supports/refutes a skill claim; source and subject are distinct |
| DATA-007 Credential | Issuer, credential, achievement, status, verification request, revocation | Credential | Issuer makes claim; holder controls presentation; verifier checks status |
| DATA-008 Learning | Offering, provider, course, module, lesson, enrollment, progress, assignment | Learning | Enrollment links learner to immutable offering version |
| DATA-009 Assessment | Assessment, question, rubric, attempt, response, submission, evaluation, appeal | Assessment | Evaluation may create evidence but cannot directly edit evidence status |
| DATA-010 Project/work sample | Project, task, artifact, contribution, reviewer, acceptance | Projects | Contributor attribution is explicit and contestable |
| DATA-011 Career | Goal, target role, plan, gap, recommendation, development action | Career | Recommendation cites evidence, role version and uncertainty |
| DATA-012 Opportunity | Employer, requisition, listing, job revision, terms, quality signal | Opportunity | Listing points to a verified organization and published revision |
| DATA-013 Recruitment | Application, candidate snapshot, interview, scorecard, offer, outcome | Recruitment | Candidate snapshot has source and consent context |
| DATA-014 Institution | Institution, programme, cohort, roster mapping, placement and outcomes | Institution | Institutional data is separate from personal account data |
| DATA-015 Workforce | Workforce plan, capability gap, learning programme, internal opportunity | Workforce | Employee personal evidence is linked by controlled reference |
| DATA-016 Commerce | Customer, plan, price version, quote, order, invoice, refund, payout, ledger reference | Commerce | Order snapshots price/terms at purchase time |
| DATA-017 Communication | Conversation, message, template, notification, preference, delivery receipt | Messaging | Message visibility is checked against referenced resource and current permissions |
| DATA-018 Trust and support | Report, risk signal, case, evidence hold, moderation action, appeal, support case | Trust / Support | Case references affected records without becoming their owner |
| DATA-019 Integration | Partner, connection, scope, key, webhook, mapping, sync cursor, error record | Integration | External identifiers are namespaced by provider and tenant |
| DATA-020 Analytics and AI | Event, metric, experiment, model version, inference, explanation, review | Analytics / AI | Derived output traces back to source data and version |
| DATA-021 Audit and operations | Audit event, incident, release, policy change, access reason, legal hold | Platform | Immutable event reference with actor, time and context |

## 3. Evidence and skill provenance contract

At minimum, an evidence item must answer:

- **Subject:** whose capability or work is represented?
- **Claim:** what precise skill, achievement, task or outcome is asserted?
- **Source:** who or what produced the underlying evidence?
- **Issuer authority:** what authority does the source have for this claim and scope?
- **Method:** self-declaration, imported record, observed contribution, automated assessment, human assessment or independent verification?
- **Artifact:** what reviewable proof exists, and what rights govern access?
- **Time:** when created, assessed, issued, last checked and when it becomes stale/expired?
- **Context:** what role, level, rubric, version, environment or constraints apply?
- **Confidence and limitations:** what is known, unknown and not inferable?
- **Status:** asserted, pending, verified, challenged, corrected, expired, revoked or withdrawn?
- **Review:** who reviewed, with what conflict-of-interest controls and appeal route?
- **Sharing:** which audience can see the claim and evidence, for what purpose and until when?

A course completion record is evidence of completion; it is not automatically proof of skill mastery. An AI-inferred skill is an inference and must never be displayed as a verified credential.

## 4. Data lifecycle state families

Each entity needs its own state machine. Do not reuse a generic active/inactive flag for different lifecycles. The lists below are illustrative; the [data dictionary](DATA_DICTIONARY.md) and its domain parts own the stored state values.

| Entity family | Required lifecycle states |
|---|---|
| Account | Invited, pending verification, active, restricted, recovery pending, deletion requested, closed |
| Organization | Draft, verification pending, verified, limited, suspended, rejected, closed |
| Membership | Invited, active, suspended, revoked, expired, left |
| Consent/share grant | Proposed, active, withdrawn, expired, superseded |
| Evidence | Draft, asserted, pending, verified, challenged, corrected, expired, revoked, withdrawn |
| Credential | Draft, issued, active, suspended, expired, revoked, superseded |
| Learning enrollment | Requested, enrolled, active, paused, completed, failed, withdrawn |
| Assessment attempt | Scheduled, started, autosaving, submitted, expired, under review, voided, appealed, closed |
| Application | Draft, submitted, in review, assessment, interview, offer, hired, rejected, withdrawn, closed |
| Payment/order | Created, authorized, captured, fulfilled, partially refunded, refunded, disputed, failed, canceled |
| Payout | Not eligible, pending checks, scheduled, paid, held, reversed, failed, disputed |
| Trust case | Reported, triaged, contained, investigating, decided, appealed, remedied, closed |
| Integration | Requested, approved, sandbox, enabled, degraded, suspended, revoked, exited |

## 5. Interoperability strategy

Prefer open formats and documented contracts when they materially improve portability or reduce lock-in.

- Evaluate **W3C Verifiable Credentials Data Model 2.0** for issuer/holder/verifier exchange, security, privacy and extensibility. A W3C Recommendation is a technical standard, not a guarantee of legal recognition.
- Evaluate **Open Badges 3.0** for achievement definitions, issuer/recipient metadata and verifiable badge exchange. Decide the conformance profile, issuer registry, status mechanism and evidence policy before claiming conformance.
- Support provider-neutral exchange for learning history, assessment evidence, skills, roles and opportunities. Map source concepts explicitly; never imply two taxonomies are equivalent without a versioned mapping.
- Provide export in human-readable and machine-readable forms with stable identifiers, timestamps, provenance and relationship context.
- Define import provenance and consent; imported claims remain imported claims until separately verified.
- Provide APIs and webhooks with scopes, versioning, audit, idempotency, pagination, deletion propagation and revocation semantics.
- Integrations should be replaceable; external provider IDs must not become TalentSphere's global identity.

## 6. Privacy and data rights

For every processing purpose, document: controller/processor roles; data subject; data categories; lawful basis; notice; consent where applicable; recipients; geography; transfers; subprocessors; retention; security controls; automated processing; human review; rights route; complaint route; and deletion/hold rule.

Data rights workflows must cover identity verification, request scope, record discovery, correction, export, restriction, deletion, objection where applicable, processor propagation, backup lifecycle, legal hold, exemptions and completion notice. The product must not claim deletion is complete while known processors or derived indices remain unaddressed.

## 7. Analytics data contract

- Events are purpose-specific and versioned.
- Do not collect message content, sensitive profile fields or raw assessment responses for generic analytics by default.
- Metrics have an owner, numerator/denominator definition, population, time window, exclusions, confidence, retention and permitted use.
- Distinguish correlation, prediction and causal evidence.
- Limit small cells and prohibit re-identification of individual learners/candidates in aggregate reports.
- Do not publish institution or employer rankings from incomplete or non-comparable cohorts.
- Experiments that affect access, ranking, assessment or opportunity require ethics/fairness/privacy review and a stop condition.

## 8. Open decisions and required reviews

- Qualified counsel must define jurisdiction-specific lawful bases, statutory rights and retention exceptions.
- Data protection and security teams must decide data classifications, transfer safeguards, encryption, key management, access logs and breach response.
- The credential domain must choose standards profiles and revocation/status design.
- Each customer integration must define which system is authoritative for each field.
- The owner must approve the data retention and deletion policy before live personal data is accepted.


# Conceptual Data Model: TalentSphere

**Status:** Product-level conceptual model.  
**Authority:** [Domain Architecture](../../docs/02-architecture/DOMAIN_ARCHITECTURE.md) and [Data Dictionary](../../docs/02-architecture/DATA_DICTIONARY.md).  
**Boundary:** This is not a physical schema, migration plan, or statement about an existing database.

## 1. Core conceptual groups

| Group                | Conceptual entities                                                                                                                   | Product meaning                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Identity             | Person, Account, CredentialedIdentity, Session, Capability, RoleAssignment, ActiveContext                                             | One person-controlled account with separately granted capabilities and explicit context |
| Organization         | Organization, Unit, Membership, Invitation, Delegation, Verification                                                                  | A legal or operational organization and its scoped members                              |
| Profile              | Profile, ProfileSection, VisibilityRule, Preference, ConsentRecord                                                                    | Person-owned information and chosen audiences                                           |
| Skills and proof     | Skill, SkillAlias, SkillClaim, EvidenceItem, EvidenceSource, Issuer, Verification, Endorsement                                        | Skills and their sourced, dated, qualified evidence                                     |
| Learning             | LearningOffering, Course, Module, Lesson, Enrollment, LessonProgress, Note, Bookmark                                                  | A structured path for acquiring and practising knowledge                                |
| Assessment           | Assessment, Question, Rubric, Attempt, Submission, Evaluation, Feedback, Appeal                                                       | Evidence-producing assessment and review                                                |
| Credentials          | Credential, CredentialIssuer, CredentialStatus, VerificationRequest                                                                   | Issued credentials with current validity and revocation                                 |
| Portfolio and career | Project, WorkSample, PortfolioItem, CareerGoal, CareerPlan, RoleRequirement                                                           | Demonstrable work and the person's chosen next steps                                    |
| Recruitment          | Job, JobRevision, Application, ApplicationSnapshot, Interview, Scorecard, Offer, CandidateOutcome                                     | A human-accountable hiring process with candidate-visible status                        |
| Social and community | Connection, Conversation, Message, Community, CommunityMembership, Event, Report, ModerationCase, Appeal                              | Professional interaction, community governance, and safety                              |
| Marketplace          | Offer, Product, Booking, Order, Payment, Refund, LedgerEntry, Commission, Payout, TaxRecord                                           | Commercial commitment and provider-confirmed settlement                                 |
| Platform operations  | Notification, SearchDocument, RecommendationExplanation, SupportTicket, AuditEvent, PlatformSetting, Incident, DataRequest, LegalHold | Shared service operations and accountability                                            |

## 2. Ownership principles

1. Every persistent entity has one owning domain and one authoritative writer.
2. Other domains refer to entity IDs; immutable snapshots are permitted only where a contract, sale, application, or issued record must preserve the version relied upon.
3. Each organization-owned record has an explicit tenant owner and, where relevant, a unit scope.
4. Personal records are owned by the person, not the employer or institution.
5. Identity/contact secrets are isolated from profile and evidence domains.
6. Evidence is written only by authorized domain events or verified source workflows; computed recommendations do not rewrite evidence.
7. Consent and purpose are checked at the data-release boundary, not only by the caller.
8. Deletion and retention are end-to-end workflows that require confirmation from every relevant domain and processor.

## 3. Key relationships

- A Person owns one Account; an Account may hold multiple capabilities and memberships.
- An Organization contains Units and Memberships; each Membership grants a bounded set of capabilities in one context.
- A Person owns a Profile and may publish selected ProfileSections under VisibilityRules.
- A SkillClaim refers to a Skill and may have zero or more EvidenceItems.
- An EvidenceItem identifies its Source, Issuer, evidence level, date, validity, and current status.
- A LearningOffering contains Courses or learning units; Enrollments connect a Person to an Offering.
- An Assessment may be associated with a learning unit, role, project, or independent challenge.
- An Attempt or Submission produces an Evaluation and may produce Evidence or a Credential only under the relevant rules.
- A Job belongs to a verified Organization; an Application belongs to a Person and preserves an ApplicationSnapshot of the evidence the person chose to share.
- An Application progresses through recruiter actions; candidate-visible outcomes are separate from internal notes.
- An Order references the sold Offer and fixes sale terms; Payment, Refund, LedgerEntry, Commission, and Payout record financial state.
- Reports create ModerationCases; consequential actions create AuditEvents; appeals are reviewed by someone other than the original decision-maker.

## 4. Cross-domain invariants

- One active context per action/session; permissions are never merged across contexts.
- Cross-tenant reads and writes are denied unless an explicit, recorded relationship grants access.
- A person may withdraw sharing; copies already lawfully relied upon are handled under the documented retention and contract rule.
- Payment state comes from verified provider evidence, not browser claims.
- Repeated events and requests have one business effect.
- Revocation and visibility changes propagate to every surface within the owning requirement's approved service target.
- Analytics suppress small groups and prevent differencing or reconstruction.
- An AI or recommendation output is never treated as source evidence or a final decision.

## 5. Lifecycle coverage

Each entity with state must define:

- State names and meanings.
- Valid and invalid transitions.
- Actor and permission for each transition.
- Required reason, evidence, and two-person approval where applicable.
- Events and external notifications.
- Expiry, retry, reversal, appeal, and terminal state behaviour.
- Retention, erasure, legal hold, and audit rules.

The owning domain specifications define the authoritative state machines. This conceptual map must not be used to rename or invent domain states.

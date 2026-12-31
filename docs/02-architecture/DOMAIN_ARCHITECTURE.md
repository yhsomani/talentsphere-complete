# Domain architecture

This file owns the boundaries between domains: what each domain decides, which data it alone may write, which events it publishes and how domains relate. Entity details are in the [data dictionary](DATA_DICTIONARY.md); event and API contracts are in the [API specification](API_SPECIFICATION.md); flows between domains are in the [integration specification](INTEGRATION_SPECIFICATION.md). Everything here is target design.

## 1. Rules of ownership

1. **One writer.** Each entity has one owning domain. No other domain writes it, by any route.
2. **Ask or listen.** A domain gets another domain's data by calling its application interface in the same process, or by keeping a small read copy built from events. It never joins to another domain's tables.
3. **References, not copies.** Another domain's record is held as an ID. A copy is allowed only when the record must not change with its source: an application snapshot, an order line, an issued credential.
4. **Snapshots are labelled.** Every snapshot stores its source ID and the time it was taken.
5. **Facts and opinions stay apart.** Evidence (SKL) records facts with a source. Recommendations, fit and readiness are computed views and never write to evidence.
6. **Consent travels with the request.** A domain that releases personal data checks purpose and consent itself. It does not trust the caller to have checked.
7. **People before accounts.** All domains refer to a person by `account_id`. Only IDN knows contact details and sign-in secrets.
8. **Tenant on every organization record.** A record that belongs to an organization carries `org_id`, and `unit_id` where units apply.

## 2. Context map

```mermaid
flowchart LR
  subgraph Core[Core: what makes TalentSphere different]
    SKL[SKL Skills and evidence]
    CRD[CRD Credentials]
    ASM[ASM Assessment]
    CAR[CAR Career]
  end
  subgraph Person[Person]
    IDN[IDN Identity]
    PRO[PRO Profile]
    PRJ[PRJ Projects]
  end
  subgraph Grow[Grow]
    LRN[LRN Learning]
    MNT[MNT Mentorship]
    COM[COM Communities]
    EVT[EVT Events]
    SOC[SOC Network]
  end
  subgraph Work[Work]
    JOB[JOB Jobs]
    REC[REC Recruitment]
    CAM[CAM Campus]
    FRL[FRL Freelance]
    VEN[VEN Ventures]
  end
  subgraph Shared[Shared]
    ORG[ORG Organizations]
    PAY[PAY Commerce]
    MSG[MSG Messaging]
    TRS[TRS Trust]
    PLT[PLT Platform]
  end
  IDN --> PRO
  LRN --> SKL
  ASM --> SKL
  PRJ --> SKL
  EVT --> SKL
  CAM --> SKL
  REC --> SKL
  FRL --> SKL
  CRD <--> SKL
  SKL --> CAR
  CAR --> LRN
  CAR --> JOB
  JOB --> REC
  CAM --> REC
  REC --> ORG
  ORG --> JOB
  LRN --> PAY
  MNT --> PAY
  FRL --> PAY
  SOC --> MSG
  TRS -.governs.-> SOC
  TRS -.governs.-> JOB
  TRS -.governs.-> LRN
  PLT -.serves all.-> Core
```

**Relationship styles.** SKL publishes one stable evidence contract, and every producer conforms to it. JOB and REC are partners with one shared contract, the application. PAY is a supplier: domains place orders and react to results, and never handle payment state. TRS can order any domain to restrict content; the domain carries it out and reports back. External systems always sit behind an adapter owned by one domain.

## 3. Domain responsibilities

| Domain | Decides | Does not decide |
| --- | --- | --- |
| IDN | Who someone is, sign-in, permission grants, consent state | What a profile says; whether an organization is real |
| PRO | Profile content, résumés, visibility, work preferences | Whether a claim is true (CRD, SKL) |
| SKL | Taxonomy, skill records, evidence strength, freshness | How a test is scored (ASM) |
| ASM | Items, tests, attempts, scores, integrity findings | Whether a candidate moves forward (REC) |
| CRD | Issuing, status, verification answers, disputes | Award criteria of a course (LRN) or test (ASM) |
| LRN | Courses, enrolment, progress, completion | Price and refund execution (PAY) |
| SOC | Connections, posts, feed order | Removal for policy reasons (TRS) |
| MSG | Conversations, delivery, contact rules | Who a recruiter may find (REC, PRO) |
| COM | Communities, membership, discussions | Platform-level sanctions (TRS) |
| EVT | Events, registration, attendance, results | Score of a contest attempt (ASM) |
| JOB | Postings, search eligibility, application submission | Pipeline stage (REC) |
| REC | Pipeline, interviews, scorecards, offers, pools | Employment record (ORG, CRD) |
| CAM | Internships, apprenticeships, placement drives | Student enrolment records (ORG) |
| FRL | Briefs, proposals, contracts, acceptance | Movement of money (PAY) |
| VEN | Venture workspace, matching, programmes | Investment (excluded) |
| PRJ | Projects, contributions, portfolio | Skill proof status (SKL) |
| CAR | Goals, plans, gaps, readiness view | Hiring decisions |
| MNT | Mentor status, bookings, sessions | Payment capture (PAY) |
| ORG | Organizations, units, members, institution records, workforce | Permission evaluation (IDN) |
| PAY | Prices, orders, subscriptions, entitlements, ledger, payouts | What a feature does with an entitlement |
| TRS | Reports, cases, sanctions, appeals, audit, configuration | Content ranking |
| PLT | Delivery of notifications, search index, files, AI calls, analytics | Meaning of the data it carries |

## 4. Entity ownership register

This is the complete list of entity names and IDs. Attributes are in the [data dictionary](DATA_DICTIONARY.md) parts. Value lists and join tables that have no life of their own are described inside their parent.

| Domain | Entities |
| --- | --- |
| IDN | IDN-E01 Account · IDN-E02 LoginIdentity · IDN-E03 AuthFactor · IDN-E04 Session · IDN-E05 RecoveryRequest · IDN-E06 Capability · IDN-E07 Role · IDN-E08 RoleGrant · IDN-E09 Delegation · IDN-E10 ConsentRecord · IDN-E11 DataRequest · IDN-E12 GuardianLink · IDN-E13 SsoConnection · IDN-E14 SecurityEvent · IDN-E15 RememberedDevice · IDN-E16 PasswordResetToken |
| PRO | PRO-E01 Profile · PRO-E02 EducationEntry · PRO-E03 ExperienceEntry · PRO-E04 ProfileItem · PRO-E05 Resume · PRO-E06 ResumeVersion · PRO-E07 VisibilityRule · PRO-E08 WorkPreference · PRO-E09 Recommendation · PRO-E10 ProfileView · PRO-E11 ImportJob · PRO-E12 NamedShare |
| SKL | SKL-E01 Skill · SKL-E02 SkillRelation · SKL-E03 RoleProfile · SKL-E04 PersonSkill · SKL-E05 Evidence · SKL-E06 Endorsement · SKL-E07 TaxonomyRelease · SKL-E08 DemandSnapshot |
| ASM | ASM-E01 Question · ASM-E02 QuestionVersion · ASM-E03 AssessmentDefinition · ASM-E04 AssessmentVersion · ASM-E05 AssessmentAssignment · ASM-E06 Attempt · ASM-E07 Response · ASM-E08 ExecutionJob · ASM-E09 Evaluation · ASM-E10 IntegritySignal · ASM-E11 IntegrityReview · ASM-E12 InterviewRoom · ASM-E13 PracticeProgress · ASM-E14 AccommodationRequest · ASM-E15 QuestionReport |
| CRD | CRD-E01 CredentialTemplate · CRD-E02 Credential · CRD-E03 CredentialStatusEvent · CRD-E04 VerificationRequest · CRD-E05 VerificationResult · CRD-E06 IdentityCheck · CRD-E07 CredentialShare · CRD-E08 CredentialDispute · CRD-E09 IssuerKey · CRD-E10 BulkCredentialAction |
| LRN | LRN-E01 Course · LRN-E02 CourseVersion · LRN-E03 Module · LRN-E04 Lesson · LRN-E05 Enrolment · LRN-E06 LessonProgress · LRN-E07 Assignment · LRN-E08 Submission · LRN-E09 PeerReview · LRN-E10 LearningPath · LRN-E11 Cohort · LRN-E12 LiveSession · LRN-E13 CourseQuestion · LRN-E14 LearnerNote · LRN-E15 CourseReview · LRN-E16 QualityReview · LRN-E17 AcademicProgramme · LRN-E18 CreditRecord · LRN-E19 AidAward · LRN-E20 ReviewCard · LRN-E21 PathEnrolment · LRN-E22 AidProgramme · LRN-E23 ToolRegistration · LRN-E24 InstructorProfile · LRN-E25 LessonReport · LRN-E26 Announcement · LRN-E27 AcademicRecordReport |
| SOC | SOC-E01 Connection · SOC-E02 Follow · SOC-E03 Block · SOC-E04 Post · SOC-E05 PostRevision · SOC-E06 Comment · SOC-E07 Reaction · SOC-E08 Poll · SOC-E09 Article · SOC-E10 Newsletter · SOC-E11 NewsletterSubscription · SOC-E12 Topic · SOC-E13 IntroductionRequest · SOC-E14 NetworkSetting |
| MSG | MSG-E01 Conversation · MSG-E02 Participant · MSG-E03 Message · MSG-E04 MessageRequest · MSG-E05 ContactRule |
| COM | COM-E01 Community · COM-E02 CommunityMembership · COM-E03 Space · COM-E04 Thread · COM-E05 Reply · COM-E06 Vote · COM-E07 LibraryItem · COM-E08 CommunityAction |
| EVT | EVT-E01 Event · EVT-E02 EventSession · EVT-E03 TicketType · EVT-E04 Registration · EVT-E05 Attendance · EVT-E06 Team · EVT-E07 CompetitionEntry · EVT-E08 Judgement · EVT-E09 Leaderboard · EVT-E10 FairBooth · EVT-E11 FairQueueEntry · EVT-E12 EventAnnouncement · EVT-E13 EventSponsor · EVT-E14 SponsorContactConsent |
| JOB | JOB-E01 JobPosting · JOB-E02 JobPostingVersion · JOB-E03 SavedJob · JOB-E04 JobAlert · JOB-E05 Application · JOB-E06 ApplicationSnapshot · JOB-E07 EmployerReview · JOB-E08 PayReport · JOB-E09 Referral · JOB-E10 PromotionCampaign · JOB-E11 ExternalPosting · JOB-E12 ReferralSetting |
| REC | REC-E01 Requisition · REC-E02 HiringTeamMember · REC-E03 PipelineTemplate · REC-E04 CandidateRecord · REC-E05 StageTransition · REC-E06 Interview · REC-E07 Scorecard · REC-E08 HiringDecision · REC-E09 Offer · REC-E10 TalentPool · REC-E11 PoolMember · REC-E12 OutreachMessage · REC-E13 ClientEngagement · REC-E14 CandidateSubmission · REC-E15 AdjustmentRequest · REC-E16 EqualityResponse · REC-E17 ClientReviewLink |
| CAM | CAM-E01 InternshipTerms · CAM-E02 Placement · CAM-E03 PlacementLog · CAM-E04 PlacementEvaluation · CAM-E05 ApprenticeshipContract · CAM-E06 PlacementDrive · CAM-E07 DriveRound · CAM-E08 DriveParticipation · CAM-E09 CampusRelationship · CAM-E10 PlacementPolicy · CAM-E11 PlacementIssue · CAM-E12 StudentAppeal · CAM-E13 PlacementOutcome · CAM-E14 PlacementReport · CAM-E15 TraineeProgramme · CAM-E16 ExplorerActivity · CAM-E17 ExplorerEntry |
| FRL | FRL-E01 ServiceListing · FRL-E02 ProjectBrief · FRL-E03 Proposal · FRL-E04 Contract · FRL-E05 Milestone · FRL-E06 Deliverable · FRL-E07 ContractChange · FRL-E08 WorkDispute · FRL-E09 WorkReview |
| VEN | VEN-E01 Venture · VEN-E02 VentureMember · VEN-E03 Assumption · VEN-E04 FounderPreference · VEN-E05 IncubatorProgramme · VEN-E06 ProgrammeApplication · VEN-E07 FounderInterest · VEN-E08 VentureShowcase |
| PRJ | PRJ-E01 Project · PRJ-E02 Contribution · PRJ-E03 ProjectAsset · PRJ-E04 SourceLink · PRJ-E05 Portfolio · PRJ-E06 ProjectMilestone · PRJ-E07 ProjectFeedback · PRJ-E08 ProjectOpportunity · PRJ-E09 PortfolioLink · PRJ-E10 OpportunityInterest |
| CAR | CAR-E01 CareerGoal · CAR-E02 CareerPlan · CAR-E03 PlanItem · CAR-E04 GapSnapshot · CAR-E05 CareerPath · CAR-E06 OutcomeCheckIn · CAR-E07 OfferComparison · CAR-E08 InterviewExperience · CAR-E09 InterviewPreparation · CAR-E10 AssistantConversation |
| MNT | MNT-E01 MentorProfile · MNT-E02 MentorOffering · MNT-E03 Booking · MNT-E04 MentoringSession · MNT-E05 SessionNote · MNT-E06 MentorshipProgramme · MNT-E07 ProgrammeMatch · MNT-E08 MentorReview · MNT-E09 ProgrammeParticipant · MNT-E10 BookingShare |
| ORG | ORG-E01 Organization · ORG-E02 OrgUnit · ORG-E03 Membership · ORG-E04 Invitation · ORG-E05 OrgPolicy · ORG-E06 OrgVerification · ORG-E07 OrgPage · ORG-E08 AcademicProgram · ORG-E09 Batch · ORG-E10 StudentRecord · ORG-E11 TrainingAssignment · ORG-E12 WorkforceRecord · ORG-E13 InternalOpportunity · ORG-E14 ImportBatch · ORG-E15 InternalInterest · ORG-E16 SuccessionPlan |
| PAY | PAY-E01 Product · PAY-E02 Price · PAY-E03 Discount · PAY-E04 Order · PAY-E05 OrderLine · PAY-E06 PaymentAttempt · PAY-E07 Subscription · PAY-E08 Entitlement · PAY-E09 SellerAccount · PAY-E10 CommissionRule · PAY-E11 LedgerEntry · PAY-E12 Payout · PAY-E13 Refund · PAY-E14 PaymentDispute · PAY-E15 Invoice · PAY-E16 HeldFund · PAY-E17 ReconciliationRun · PAY-E18 TaxProfile · PAY-E19 BillingAccount · PAY-E20 AccountingPeriod · PAY-E21 ProviderMessage · PAY-E22 BankTransfer |
| TRS | TRS-E01 Report · TRS-E02 ModerationCase · TRS-E03 ModerationAction · TRS-E04 Appeal · TRS-E05 RiskSignal · TRS-E06 SupportTicket · TRS-E07 AccessGrant · TRS-E08 AuditEntry · TRS-E09 ConfigEntry · TRS-E10 FeatureFlag · TRS-E11 PolicyDocument · TRS-E12 LegalHold · TRS-E13 Grievance · TRS-E14 ApprovalRequest · TRS-E15 AccountMerge · TRS-E16 BanBlock · TRS-E17 BreachRecord |
| PLT | PLT-E01 Notification · PLT-E02 DeliveryAttempt · PLT-E03 NotificationPreference · PLT-E04 SearchDocument · PLT-E05 SavedSearch · PLT-E06 Recommendation · PLT-E07 FileObject · PLT-E08 MediaRendition · PLT-E09 AiRequest · PLT-E10 AiPolicy · PLT-E11 AnalyticsEvent · PLT-E12 MetricDefinition · PLT-E13 ConnectedAccount · PLT-E14 ApiClient · PLT-E15 WebhookSubscription · PLT-E16 WebhookDelivery · PLT-E17 CalendarEvent · PLT-E18 AvailabilityRule · PLT-E19 MeetingRoom · PLT-E20 Translation · PLT-E21 HelpArticle · PLT-E22 OutboxEvent · PLT-E23 OfflinePack · PLT-E24 DeviceRegistration · PLT-E25 Operation · PLT-E26 HomeItem |

ORG-E08 AcademicProgram is the institution's administrative programme (degree, year, intake). LRN-E17 AcademicProgramme is the learning content and credit structure delivered through it. The second references the first.

Two names look alike and are different: SKL-E05 **Evidence** is a proof about a person, and PLT-E11 **AnalyticsEvent** is a measurement. PRO-E09 **Recommendation** is a written reference by a person; PLT-E06 **Recommendation** is a system suggestion. The dictionary uses the full names `ProfileRecommendation` and `SystemRecommendation` in schemas.

## 5. Event register

Domains publish facts in the past tense through the outbox. The name format is `domain.entity.fact`; the payload rules are in the [API specification](API_SPECIFICATION.md). These are the events that cross a domain boundary.

| ID | Event | Consumers |
| --- | --- | --- |
| IDN-V01 | `identity.account.created` | PRO, PLT, TRS |
| IDN-V02 | `identity.account.restricted` | all |
| IDN-V03 | `identity.account.deletion_requested` | all |
| IDN-V04 | `identity.account.erased` | all |
| IDN-V05 | `identity.consent.changed` | all consumers of that purpose |
| IDN-V06 | `identity.grant.changed` | PLT, ORG |
| IDN-V07 | `identity.security.alerted` | PLT, TRS |
| PRO-V01 | `profile.profile.updated` | PLT, CAR, REC |
| PRO-V02 | `profile.visibility.changed` | PLT, REC, SOC |
| PRO-V03 | `profile.claim.added` | CRD, SKL |
| PRO-V04 | `profile.preferences.changed` | JOB, REC, PLT |
| SKL-V01 | `skills.evidence.recorded` | CAR, PRO, REC, PLT |
| SKL-V02 | `skills.evidence.revoked` | CAR, PRO, REC, JOB, PLT |
| SKL-V03 | `skills.person_skill.changed` | CAR, PLT |
| SKL-V04 | `skills.taxonomy.released` | all users of the taxonomy |
| SKL-V05 | `skills.evidence.status_changed` | CAR, PRO, REC, JOB, PLT |
| ASM-V01 | `assessment.attempt.submitted` | REC, LRN, EVT |
| ASM-V02 | `assessment.attempt.evaluated` | SKL, CRD, REC, LRN, EVT, CAR |
| ASM-V03 | `assessment.attempt.voided` | SKL, CRD, REC, LRN, EVT |
| ASM-V04 | `assessment.integrity.review_opened` | TRS, REC |
| CRD-V01 | `credentials.credential.issued` | SKL, PRO, SOC, PLT |
| CRD-V02 | `credentials.credential.revoked` | SKL, PRO, SOC, PLT |
| CRD-V03 | `credentials.verification.completed` | PRO, SKL, REC, ORG, PAY, MNT |
| CRD-V04 | `credentials.credential.status_changed` | SKL, PRO, SOC |
| LRN-V01 | `learning.course.published` | PLT, SOC, PAY |
| LRN-V02 | `learning.enrolment.started` | PLT, ORG, CAR |
| LRN-V03 | `learning.course.completed` | CRD, SKL, CAR, ORG, PLT |
| LRN-V04 | `learning.project.completed` | PRJ, SKL |
| LRN-V05 | `learning.learner.at_risk` | PLT, ORG |
| LRN-V06 | `learning.cohort.cancelled` | PLT, PAY |
| LRN-V07 | `learning.course.withdrawn` | PLT, PAY, CAR, ORG |
| LRN-V08 | `learning.completion.revoked` | CRD, CAR, ORG |
| SOC-V01 | `social.connection.accepted` | MSG, PLT |
| SOC-V02 | `social.post.published` | PLT, TRS |
| SOC-V03 | `social.block.created` | MSG, PLT, MNT, REC |
| SOC-V04 | `social.post.changed` | PLT, TRS |
| MSG-V01 | `messaging.message.sent` | PLT, TRS |
| COM-V01 | `community.membership.changed` | MSG, PLT |
| COM-V02 | `community.answer.accepted` | SKL, PLT |
| COM-V03 | `community.content.changed` | PLT, TRS |
| EVT-V01 | `events.event.published` | PLT, SOC, COM |
| EVT-V02 | `events.registration.confirmed` | PLT, PAY |
| EVT-V03 | `events.attendance.recorded` | SKL, CRD |
| EVT-V04 | `events.result.published` | SKL, CRD, SOC, PRJ |
| EVT-V05 | `events.event.cancelled` | PAY, PLT |
| EVT-V06 | `events.event.changed` | PLT, COM |
| JOB-V01 | `jobs.posting.published` | PLT, SKL, CAR, CAM |
| JOB-V02 | `jobs.posting.closed` | PLT, REC, CAM |
| JOB-V03 | `jobs.application.submitted` | REC, CAM, PLT, CAR |
| JOB-V04 | `jobs.application.withdrawn` | REC, CAM, PLT |
| JOB-V05 | `jobs.posting.updated` | PLT, REC, CAM |
| REC-V01 | `recruitment.candidate.stage_changed` | JOB, CAM, PLT |
| REC-V02 | `recruitment.interview.scheduled` | PLT, MSG |
| REC-V03 | `recruitment.offer.sent` | JOB, CAM, PLT |
| REC-V04 | `recruitment.offer.accepted` | JOB, CAM, ORG, CAR, CRD |
| REC-V05 | `recruitment.candidate.rejected` | JOB, CAM, CAR, PLT |
| REC-V06 | `recruitment.offer.closed` | JOB, CAM, PLT, CAR, CRD, ORG |
| CAM-V01 | `campus.placement.started` | ORG, PLT |
| CAM-V02 | `campus.placement.completed` | CRD, SKL, PRO, ORG |
| CAM-V03 | `campus.drive.published` | PLT, ORG |
| CAM-V04 | `campus.outcome.recorded` | ORG, CAR |
| CAM-V05 | `campus.placement.ended_early` | ORG, PLT |
| FRL-V01 | `freelance.contract.activated` | PAY, MSG, PLT |
| FRL-V02 | `freelance.milestone.accepted` | PAY, PLT |
| FRL-V03 | `freelance.contract.completed` | SKL, PRJ, CRD |
| FRL-V04 | `freelance.dispute.opened` | PAY, TRS |
| VEN-V01 | `ventures.member.joined` | PRO, MSG |
| VEN-V02 | `ventures.member.left` | MSG, PRO |
| PRJ-V01 | `projects.project.published` | SOC, PLT, SKL |
| PRJ-V02 | `projects.contribution.confirmed` | SKL, PRO |
| PRJ-V03 | `projects.contribution.withdrawn` | SKL, PRO |
| PRJ-V04 | `projects.project.unpublished` | PLT, SKL, SOC |
| CAR-V01 | `career.goal.set` | LRN, JOB, MNT, PLT |
| CAR-V02 | `career.plan.item_completed` | PLT |
| CAR-V03 | `career.outcome.reported` | PLT, SKL |
| MNT-V01 | `mentorship.booking.confirmed` | PAY, PLT, MSG |
| MNT-V02 | `mentorship.session.completed` | PAY, CAR, PLT |
| MNT-V03 | `mentorship.booking.cancelled` | PAY, PLT |
| MNT-V04 | `mentorship.mentor.status_changed` | IDN, PLT, PAY |
| ORG-V01 | `organizations.organization.verified` | JOB, CRD, PLT |
| ORG-V02 | `organizations.organization.restricted` | JOB, REC, CRD, LRN, PAY |
| ORG-V03 | `organizations.membership.changed` | IDN, PLT, MSG, REC |
| ORG-V04 | `organizations.training.assigned` | LRN, PLT |
| ORG-V05 | `organizations.student.status_changed` | CAM, COM, LRN |
| PAY-V01 | `payments.order.paid` | LRN, EVT, MNT, COM, JOB, PLT |
| PAY-V02 | `payments.order.refunded` | LRN, EVT, MNT, COM, JOB |
| PAY-V03 | `payments.entitlement.changed` | all gated domains |
| PAY-V04 | `payments.payout.settled` | PLT |
| PAY-V05 | `payments.held_fund.secured` | FRL |
| PAY-V06 | `payments.held_fund.released` | FRL, PLT |
| TRS-V01 | `trust.action.applied` | domain that owns the subject, PLT |
| TRS-V02 | `trust.action.reversed` | domain that owns the subject, PLT |
| TRS-V03 | `trust.config.changed` | all |
| TRS-V04 | `trust.account.merged` | all |
| TRS-V05 | `trust.hold.changed` | all |
| PLT-V01 | `platform.file.scanned` | domain that owns the file |
| PLT-V02 | `platform.notification.failed` | IDN, TRS |
| PLT-V03 | `platform.meeting.ended` | MNT, LRN, REC, EVT |

Every domain also consumes IDN-V03 and IDN-V04 to restrict and then erase or anonymize its own data, and TRS-V01 to restrict its own content.

## 6. Integration register

Full contracts are in the [integration specification](INTEGRATION_SPECIFICATION.md).

| ID | From → to | What it achieves |
| --- | --- | --- |
| INT-01 | IDN → PRO | A new account gets an empty, private profile |
| INT-02 | PRO → CRD → SKL | A claimed job or degree can be verified and becomes evidence |
| INT-03 | PRO → PLT | Visibility changes reach search within the freshness target |
| INT-04 | LRN → CRD | Meeting completion rules issues a certificate |
| INT-05 | LRN → SKL | Completed, assessed learning becomes evidence of the right strength |
| INT-06 | LRN → PRJ | A finished guided project becomes a draft portfolio item |
| INT-07 | ASM → SKL | An evaluated attempt becomes evidence |
| INT-08 | ASM → CRD | A passed validation exam issues a badge |
| INT-09 | ASM → REC | A candidate's test result reaches the hiring pipeline |
| INT-10 | ASM → LRN | A quiz or exam result counts towards the course |
| INT-11 | ASM → EVT | Contest attempts feed the ranking |
| INT-12 | CRD → PRO and SOC | A credential can be shown and shared by choice |
| INT-13 | CRD → SKL (revocation) | Revoked proof stops counting everywhere |
| INT-14 | PRJ → SKL | A confirmed contribution becomes evidence |
| INT-15 | SKL and JOB → CAR | Gaps are computed from proof and real requirements |
| INT-16 | CAR → LRN | A gap leads to a specific learning option in the plan |
| INT-17 | CAR → JOB | A goal shapes alerts and recommendations |
| INT-18 | CAR → MNT | A goal shapes mentor suggestions |
| INT-19 | JOB → REC | An application enters the pipeline once, with its snapshot |
| INT-20 | REC → JOB | The candidate sees a true, plain status |
| INT-21 | REC → MSG and PLT | Interviews create a thread, calendar entries and reminders |
| INT-22 | REC → ORG and PRO | An accepted offer starts onboarding and offers a verified experience entry |
| INT-23 | REC → CAR | Outcomes and shared feedback improve the plan |
| INT-24 | CAM ↔ REC | Placement drives use the employer's pipeline and return outcomes |
| INT-25 | ORG → CAM | Student eligibility comes from institution records |
| INT-26 | CAM → CRD and SKL | A completed internship becomes a verified record and evidence |
| INT-27 | ORG → LRN | Assigned training creates funded enrolments and reports progress |
| INT-28 | LRN → PAY → LRN | A paid order grants access; a refund removes it |
| INT-29 | MNT → PAY → MNT | Booking is paid, released after the session, refunded by rule |
| INT-30 | EVT → PAY → EVT | Tickets are paid and refunded on cancellation |
| INT-31 | FRL ↔ PAY | Milestone money is secured, released or returned |
| INT-32 | FRL → SKL, PRJ and CRD | Completed work becomes evidence, with the client's consent |
| INT-33 | EVT → SKL and CRD | Attendance and results become evidence of the right strength |
| INT-34 | SOC → MSG | A connection changes who may write to whom |
| INT-35 | All content → TRS → all content | Reports lead to one decision that every surface obeys |
| INT-36 | IDN → all (deletion) | One erasure request reaches every domain and is proven complete |
| INT-37 | IDN → all (consent) | Withdrawn consent stops processing |
| INT-38 | ORG → IDN | Membership changes update permissions at once |
| INT-39 | PAY → all (entitlements) | A plan change alters limits everywhere |
| INT-40 | All → PLT (notifications) | One service decides channel, timing and consent |
| INT-41 | All → PLT (search) | One index with access rules applied |
| INT-42 | All → PLT (AI) | One gateway applies policy, cost and assessment restrictions |
| INT-43 | SKL → all (taxonomy) | A taxonomy release remaps skills without losing meaning |
| INT-44 | COM → SKL | Accepted expert answers become low-strength evidence |
| INT-45 | VEN → JOB, PRO and MNT | A venture can recruit, show roles and get mentors |
| INT-46 | ORG ↔ JOB (internal mobility) | Internal roles are offered to employees before or with the public |
| INT-47 | External repositories → PRJ | A connected repository proves authorship signals |
| INT-48 | External identity providers → IDN and ORG | Enterprise users are created, updated and removed |
| INT-49 | External payment providers ↔ PAY | Payment truth comes from signed provider messages |
| INT-50 | External calendars ↔ PLT | Availability and events stay in step |
| INT-51 | REC → external HR systems | A hire is handed over once |
| INT-52 | External learning tools ↔ LRN | Standard packages and launches work in both directions |
| INT-53 | External job sources and channels ↔ JOB | Posts are distributed and imported without duplicates |
| INT-54 | External credential networks ↔ CRD | Open-standard credentials move in and out |
| INT-55 | External identity-check providers → CRD → PAY, MNT and ORG | One check of a real person opens the high-trust roles |
| INT-56 | JOB → PAY → JOB | A paid promotion starts, and unused days are returned |
| INT-57 | COM → PAY → COM | A paid community membership opens and closes access |
| INT-58 | REC → JOB → REC (agencies) | An agency proposes a person only after the person agrees |
| INT-59 | ORG → JOB, REC, CRD, LRN and PAY | Verification opens an organization's rights, and a restriction limits them everywhere |
| INT-60 | TRS → all (legal hold) | Records under a hold are not deleted |
| INT-61 | TRS → all (account merge) | Two accounts of one person become one |
| INT-62 | Consumer identity providers → IDN | A person signs in with an outside personal account (PROPOSED, no provider chosen) |

## 7. Evidence strength

Every producer uses this one scale. SKL owns it, and no other domain may invent another.

| Level | Name | Meaning | Examples |
| --- | --- | --- | --- |
| E0 | Claimed | The person says so | Self-declared skill |
| E1 | Supported | There is something to look at, not checked | Linked project, course attended, accepted community answer |
| E2 | Confirmed | A named, relevant person or organization confirms it | Confirmed contribution, peer endorsement with context, client confirmation |
| E3 | Assessed | A scored test or graded work with known conditions | Unproctored skill test, graded capstone, contest result |
| E4 | Verified | An accountable issuer or an identity-checked, controlled assessment | Verified employment, institution degree, controlled skill exam |

A level never rises because more weak evidence arrives. It falls to "expired" or "revoked" but the history stays. Freshness is shown beside the level, not mixed into it.

## 8. Extraction order

The system starts as one deployable application with separate modules, for the reasons in the [system architecture](SYSTEM_ARCHITECTURE.md). Four parts run separately from the first day because their risk or load differs: isolated code execution, media processing, background workers, and live rooms. If a module must be split later, the likely order is PLT search, PLT notifications, MSG, then ASM delivery. The trigger is a measured limit, not a team preference.

## 9. Logical product architecture (proposed)

Merged from `LOGICAL_PRODUCT_ARCHITECTURE.md` on 2026-12-29; the status lines below apply to this section only.

**Document ID:** DOC-ARCH-LOG-001  
**Status:** PROPOSED — technology-neutral greenfield architecture  
**Owner:** Principal Product / Domain Architect  
**Companion:** [Master Blueprint](../../specs/002-greenfield-ecosystem-blueprint/spec.md)

### 9.1 Architecture intent

Define product responsibilities and authoritative data ownership without selecting programming languages, frameworks, cloud services, database products or deployment topology. A later engineering architecture may choose technology only after workload, cost, skills, legal, security and reliability requirements are known.

The principal product invariant is that a person-controlled evidence record can be used across learning, practice, portfolio, career and organization workflows without allowing any consumer domain to silently rewrite source evidence.

### 9.2 Logical planes

1. **Experience plane:** public, personal, expert, organization, support and operations surfaces.
2. **Identity and authority plane:** person/account, authentication, consent, organization membership, context, roles, permissions and entitlement evaluation.
3. **Domain capability plane:** evidence, learning, assessment, projects, career, opportunities, organizations, commerce and trust.
4. **Evidence and intelligence plane:** taxonomy, provenance, search, matching, recommendations, analytics and governed AI.
5. **Integration plane:** standards exchange, customer systems, vendors, partner contracts and developer ecosystem.
6. **Control and operations plane:** audit, policy, support, moderation, observability, incident, continuity, privacy and compliance operations.

### 9.3 Proposed bounded domains and authoritative responsibilities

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

This is a logical grouping. Physical ownership is set by the [entity ownership register](#4-entity-ownership-register), where IDN owns consent records and PLT owns notification preferences.
| DOM-PLT | Platform policy and operations | Platform configuration, audit policy, incident and release record | Customer business decision |
| DOM-LOC | Localization and accessibility operations | Locale content, language quality, accessibility pattern and accommodation workflow | User's sensitive disability/health record except minimum approved data |

Domains may be combined or split during technical design, but ownership invariants must remain stable.

### 9.4 Ownership and interaction rules

- A domain has one authoritative writer for its own records. Another domain requests a command or consumes a published fact; it does not bypass ownership.
- Every cross-domain interaction has a named purpose, contract, data minimization rule, version, timeout, retry/replay rule, idempotency key and failure outcome.
- Events describe facts that already happened. Commands request an action and return accepted/rejected/pending status.
- Long-running operations expose a user-visible pending state and a resolvable outcome.
- Snapshots used in recruitment, audit or assessment preserve source/version/time and cannot silently change when a source is edited later.
- A downstream view can be deleted or corrected without falsifying the source event history.
- Search and analytics are derived views, not authority for permissions or source truth.
- Any integration can be disabled and exited without silently losing a user's personal records.

### 9.5 Cross-domain backbone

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

### 9.6 Decision boundaries and high-risk commands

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

### 9.7 Integration families

The integration architecture should support, at minimum: identity providers; LMS/LXP and content standards; credential issuers and verifiers; ATS/HRIS/HCM/SIS; calendar/video/communication; code assessment sandboxes; payment rails and accounting; identity/business verification; CRM/support; analytics destinations; AI model providers; data export and portability endpoints.

For each integration define provider, owning domain, purpose, data categories, permissions, consent/lawful basis, authentication, versioning, availability expectation, rate limits, retry, webhook authenticity, reconciliation, incident route, subprocessor terms, data location, portability and exit.

### 9.8 Evolution and extraction principles

Prefer a well-bounded modular product before splitting components into independently operated services. A separate operational/security boundary is justified by risk, workload isolation, data sensitivity, independent scaling, deployment cadence or vendor control—not by the number of boxes in a diagram. Every proposed split must name its data contract, failure semantics, on-call ownership and cost.

### 9.9 Open architecture questions

- Which domains are in the validated initial product slice?
- Which records require immutable audit evidence versus editable current state?
- Which integrations are actually demanded by selected customers?
- What workload, latency, retention, residency, recovery and cost envelopes are required?
- What business and legal role does TalentSphere take in each payment flow?
- What jurisdictional boundaries affect identity, hiring, education, data transfer and credentials?

These questions are not settled by this logical architecture.

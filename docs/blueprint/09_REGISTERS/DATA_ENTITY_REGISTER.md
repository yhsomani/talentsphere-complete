# Data Entity Register

> **Status.** Index, part of the proposed blueprint (not ratified, `DEC-001`). Data entities owned by each module. The full rows live in the module specifications, which own them; this file lists every ID under its module and links to the table that holds it. Until 2026-12-16 this file was a generated verbatim copy of those rows (every row was identical to its source); the copy is in git history at commit `5e57510`.

**Total: 707.**

## ADM

Full rows: [ADM_Admin_Console_Support_Operations.md § 8. Data entities owned](../02_MODULES/ADM_Admin_Console_Support_Operations.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-ADM-01 | StaffIdentity |
| ENT-ADM-02 | AdminRole and RoleAssignment |
| ENT-ADM-03 | PrivilegedGrant |
| ENT-ADM-04 | ApprovalRequest |
| ENT-ADM-05 | AuditEvent |
| ENT-ADM-06 | FeatureFlag |
| ENT-ADM-07 | KillSwitch |
| ENT-ADM-08 | ConfigEntry and ConfigVersion |
| ENT-ADM-09 | Announcement |
| ENT-ADM-10 | Ticket |
| ENT-ADM-11 | TicketMessage |
| ENT-ADM-12 | Macro |
| ENT-ADM-13 | SlaPolicy |
| ENT-ADM-14 | ImpersonationSession |
| ENT-ADM-15 | KbArticle |
| ENT-ADM-16 | CmsPage and ContentVersion |
| ENT-ADM-17 | Incident |
| ENT-ADM-18 | IncidentUpdate |
| ENT-ADM-19 | DataRequestCase |
| ENT-ADM-20 | AdminSavedView |
| ENT-ADM-21 | CsatResponse |
| ENT-ADM-22 | AccessReview |
| ENT-ADM-23 | ProblemRecord |
| ENT-ADM-24 | BulkOperationRun |
| ENT-ADM-25 | AdminExport |

## AIC

Full rows: [AIC_AI_Career_Assistant_Matching_Recommendations.md § 8. Data entities owned](../02_MODULES/AIC_AI_Career_Assistant_Matching_Recommendations.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-AIC-01 | AssistantSession |
| ENT-AIC-02 | AssistantMessage |
| ENT-AIC-03 | AIRequest (provenance) |
| ENT-AIC-04 | Suggestion |
| ENT-AIC-05 | Recommendation |
| ENT-AIC-06 | MatchResult |
| ENT-AIC-07 | MatchExplanation |
| ENT-AIC-08 | CareerPlan |
| ENT-AIC-09 | SkillGapAnalysis |
| ENT-AIC-10 | PracticeSession |
| ENT-AIC-11 | ModelVersion and ModelCard |
| ENT-AIC-12 | QuotaLedger |
| ENT-AIC-13 | AIPolicy |
| ENT-AIC-14 | UserAIPreference and Memory |
| ENT-AIC-15 | MatchPreference |
| ENT-AIC-16 | ExtractedSkill |
| ENT-AIC-17 | FairnessReport and ReviewRequest |
| ENT-AIC-18 | EvaluationRun and AIIncident |
| ENT-AIC-19 | ProviderConfig and GuardrailRegistry |
| ENT-AIC-20 | PromptTemplate |
| ENT-AIC-21 | OpenSourceIssue |

## ANL

Full rows: [ANL_Analytics_Reporting_Insights.md § 8. Data entities owned](../02_MODULES/ANL_Analytics_Reporting_Insights.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-ANL-01 | MetricDefinition |
| ENT-ANL-02 | DimensionDefinition |
| ENT-ANL-03 | EventSchema |
| ENT-ANL-04 | DataCatalogueField |
| ENT-ANL-05 | PipelineRun |
| ENT-ANL-06 | Rollup |
| ENT-ANL-07 | DashboardDefinition |
| ENT-ANL-08 | SavedReport |
| ENT-ANL-09 | ReportSchedule |
| ENT-ANL-10 | ExportJob |
| ENT-ANL-11 | AlertRule |
| ENT-ANL-12 | AlertInstance |
| ENT-ANL-13 | Experiment |
| ENT-ANL-14 | ExperimentExposure |
| ENT-ANL-15 | ExperimentResult |
| ENT-ANL-16 | DataAccessGrant |
| ENT-ANL-17 | AnalystQueryLog |
| ENT-ANL-18 | FairnessRecord |
| ENT-ANL-19 | ReconciliationRun |
| ENT-ANL-20 | SuppressionPolicy |
| ENT-ANL-21 | ApiGrant |
| ENT-ANL-22 | Annotation |
| ENT-ANL-23 | ErasureRecord |
| ENT-ANL-24 | CostFact |
| ENT-ANL-25 | WorkbenchLayout |
| ENT-ANL-26 | WorkbenchItem |

## ASM

Full rows: [ASM_Assessments_Challenges_Integrity.md § 8. Data entities owned](../02_MODULES/ASM_Assessments_Challenges_Integrity.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-ASM-01 | Challenge |
| ENT-ASM-02 | Assessment |
| ENT-ASM-03 | AssessmentVersion |
| ENT-ASM-04 | QuestionItem and ItemVersion |
| ENT-ASM-05 | QuestionBank |
| ENT-ASM-06 | TestSuite |
| ENT-ASM-07 | Rubric and RubricVersion |
| ENT-ASM-08 | Attempt |
| ENT-ASM-09 | AttemptAnswer |
| ENT-ASM-10 | SubmissionSnapshot |
| ENT-ASM-11 | RunnerJob |
| ENT-ASM-12 | AttemptSignal |
| ENT-ASM-13 | IntegrityCase |
| ENT-ASM-14 | Appeal |
| ENT-ASM-15 | PrincipalRestriction |
| ENT-ASM-16 | AccommodationGrant |
| ENT-ASM-17 | CertificationDefinition |
| ENT-ASM-18 | CertificationRecord |
| ENT-ASM-19 | ExamRegistration |
| ENT-ASM-20 | EmployerAssignment |
| ENT-ASM-21 | ResultShare |
| ENT-ASM-22 | LeaderboardEntry |
| ENT-ASM-23 | Contest |
| ENT-ASM-24 | ItemStatistic |
| ENT-ASM-25 | FairnessReport |
| ENT-ASM-26 | LanguageRuntime |
| ENT-ASM-27 | ProctoringSession |
| ENT-ASM-28 | IdentityCheckRef |
| ENT-ASM-29 | HintUnlock |
| ENT-ASM-30 | ChallengeSet |
| ENT-ASM-31 | ScoreReport |
| ENT-ASM-32 | ItemIssueReport |
| ENT-ASM-33 | CodeReviewSpec |

## ATS

Full rows: [ATS_Recruiter_Workspace_Hiring_Pipeline.md § 8. Data entities owned](../02_MODULES/ATS_Recruiter_Workspace_Hiring_Pipeline.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-ATS-01 | Requisition |
| ENT-ATS-02 | Job posting and revision |
| ENT-ATS-03 | Screening form definition |
| ENT-ATS-04 | Distribution record |
| ENT-ATS-05 | Pipeline template and job snapshot |
| ENT-ATS-06 | Stage assignment and candidate review view |
| ENT-ATS-07 | Disposition |
| ENT-ATS-08 | Note |
| ENT-ATS-09 | Scorecard (template, version, submission, addendum) |
| ENT-ATS-10 | Hiring team membership |
| ENT-ATS-11 | Talent pool and membership |
| ENT-ATS-12 | Candidate merge record |
| ENT-ATS-13 | Offer and version |
| ENT-ATS-14 | Self-identification record |
| ENT-ATS-15 | Audit entry |
| ENT-ATS-16 | Approval request |
| ENT-ATS-17 | Automation rule and run |
| ENT-ATS-18 | Rights request |
| ENT-ATS-19 | Recruiter task |
| ENT-ATS-20 | AI output record |
| ENT-ATS-21 | Communication message |
| ENT-ATS-22 | Saved view and search |

## BGV

Full rows: [BGV_Verification_Background_Checks.md § 8. Data entities owned](../02_MODULES/BGV_Verification_Background_Checks.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-BGV-01 | CheckType |
| ENT-BGV-02 | CheckPackage |
| ENT-BGV-03 | RulePack |
| ENT-BGV-04 | CheckRequest |
| ENT-BGV-05 | CheckItem |
| ENT-BGV-06 | ConsentRecord |
| ENT-BGV-07 | DisclosureVersion |
| ENT-BGV-08 | VendorAccount |
| ENT-BGV-09 | VendorOrder |
| ENT-BGV-10 | CheckResult |
| ENT-BGV-11 | AdjudicationCase |
| ENT-BGV-12 | AdverseActionNotice |
| ENT-BGV-13 | CandidateDispute |
| ENT-BGV-14 | IdentityVerificationSession |
| ENT-BGV-15 | IdentityAssurance |
| ENT-BGV-16 | ReferenceCheck |
| ENT-BGV-17 | ReferenceResponse |
| ENT-BGV-18 | RightToWorkRecord |
| ENT-BGV-19 | BgvAuditEntry |
| ENT-BGV-20 | BgvCostLedgerEntry |
| ENT-BGV-21 | RetentionSchedule |
| ENT-BGV-22 | PortableVerification |
| ENT-BGV-23 | FairHiringMetric |

## BIL

Full rows: [BIL_Billing_Plans_Entitlements.md § 8. Data entities owned](../02_MODULES/BIL_Billing_Plans_Entitlements.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-BIL-01 | Plan |
| ENT-BIL-02 | PlanVersion |
| ENT-BIL-03 | EntitlementKey |
| ENT-BIL-04 | PlanEntitlement |
| ENT-BIL-05 | BillingAccount |
| ENT-BIL-06 | Subscription |
| ENT-BIL-07 | SubscriptionItem |
| ENT-BIL-08 | Invoice |
| ENT-BIL-09 | InvoiceLine |
| ENT-BIL-10 | PaymentAttempt |
| ENT-BIL-11 | PaymentMethodRef |
| ENT-BIL-12 | Coupon |
| ENT-BIL-13 | CouponRedemption |
| ENT-BIL-14 | Refund |
| ENT-BIL-15 | CreditEntry |
| ENT-BIL-16 | UsageCounter |
| ENT-BIL-17 | EntitlementGrant |
| ENT-BIL-18 | SeatPool |
| ENT-BIL-19 | PurchaseRequest |
| ENT-BIL-20 | Contract |
| ENT-BIL-21 | WebhookEvent |
| ENT-BIL-22 | LedgerEntry |
| ENT-BIL-23 | TaxProfile and Registration |
| ENT-BIL-24 | EarnerBalanceEntry and Payout |
| ENT-BIL-25 | PayoutAccount |
| ENT-BIL-26 | Dispute |
| ENT-BIL-27 | AdjustmentRequest |
| ENT-BIL-28 | ReconciliationRun |
| ENT-BIL-29 | Order |

## EMP

Full rows: [EMP_Employer_Organisation_Teams_Brand.md § 8. Data entities owned](../02_MODULES/EMP_Employer_Organisation_Teams_Brand.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-EMP-01 | Organisation |
| ENT-EMP-02 | Verification case |
| ENT-EMP-03 | Company profile and version |
| ENT-EMP-04 | Claim and dispute |
| ENT-EMP-05 | Membership and invitation |
| ENT-EMP-06 | Seat assignment |
| ENT-EMP-07 | Role |
| ENT-EMP-08 | Structure item |
| ENT-EMP-09 | Approval policy version |
| ENT-EMP-10 | Organisation relationship |
| ENT-EMP-11 | Agency relationship |
| ENT-EMP-12 | Review (and interview experience) |
| ENT-EMP-13 | Candidate experience rating |
| ENT-EMP-14 | Entitlement snapshot and usage |
| ENT-EMP-15 | DPA acceptance |
| ENT-EMP-16 | Webhook endpoint and delivery |
| ENT-EMP-17 | Connector and API key |
| ENT-EMP-18 | SSO and SCIM configuration |
| ENT-EMP-19 | Employer audit entry |
| ENT-EMP-20 | Sanction and appeal |
| ENT-EMP-21 | Brand content item |
| ENT-EMP-22 | Careers page configuration |
| ENT-EMP-23 | Notification preference |
| ENT-EMP-24 | Culture survey response |

## ENT

Full rows: [ENT_Enterprise_Talent_Internal_Mobility.md § 8. Data entities owned](../02_MODULES/ENT_Enterprise_Talent_Internal_Mobility.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-ENT-01 | EnterpriseWorkspace |
| ENT-ENT-02 | EnterpriseMember |
| ENT-ENT-03 | SSOConnection |
| ENT-ENT-04 | ScimConnection and ProvisioningLog |
| ENT-ENT-05 | HrisConnection and SyncRun |
| ENT-ENT-06 | OrgUnit |
| ENT-ENT-07 | JobProfile |
| ENT-ENT-08 | SkillInventoryEntry |
| ENT-ENT-09 | InternalPosting |
| ENT-ENT-10 | InternalApplication |
| ENT-ENT-11 | MobilityPreference |
| ENT-ENT-12 | InternalGig and Assignment |
| ENT-ENT-13 | LearningAssignment |
| ENT-ENT-14 | ComplianceRequirement |
| ENT-ENT-15 | LearningRequest |
| ENT-ENT-16 | TalentReviewCycle |
| ENT-ENT-17 | SuccessionPlan |
| ENT-ENT-18 | ReviewNote |
| ENT-ENT-19 | DevelopmentPlan |
| ENT-ENT-20 | AccessLog |
| ENT-ENT-21 | EnterprisePolicy |
| ENT-ENT-22 | ExternalLearningRecord |
| ENT-ENT-23 | LinkConsent |
| ENT-ENT-24 | ReportExportJob |

## EVD

Full rows: [EVD_Evidence_Work_History_Credentials.md § 8. Data entities owned](../02_MODULES/EVD_Evidence_Work_History_Credentials.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-EVD-01 | EvidenceRecord |
| ENT-EVD-02 | SkillClaim |
| ENT-EVD-03 | EvidenceArtifact |
| ENT-EVD-04 | EvidenceEvent |
| ENT-EVD-05 | EvidenceReview |
| ENT-EVD-06 | WorkHistoryVerification |
| ENT-EVD-07 | VerifierResponse |
| ENT-EVD-08 | Reference |
| ENT-EVD-09 | Endorsement |
| ENT-EVD-10 | Credential |
| ENT-EVD-11 | CredentialStatusRecord |
| ENT-EVD-12 | Issuer |
| ENT-EVD-13 | EvidenceShareLink |
| ENT-EVD-14 | Dispute |
| ENT-EVD-15 | ImpactReport |
| ENT-EVD-16 | ErasureSweepReport |
| ENT-EVD-17 | CredentialTemplate |
| ENT-EVD-18 | ShareAccessLog |
| ENT-EVD-19 | ExternalConnection |
| ENT-EVD-20 | QualityScore |
| ENT-EVD-21 | VerifierDoNotContact |

## EVT

Full rows: [EVT_Events_Hackathons_Community_Programmes.md § 8. Data entities owned](../02_MODULES/EVT_Events_Hackathons_Community_Programmes.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-EVT-01 | Event |
| ENT-EVT-02 | Session |
| ENT-EVT-03 | Registration |
| ENT-EVT-04 | RegistrationQuestion |
| ENT-EVT-05 | EventRole |
| ENT-EVT-06 | TicketType |
| ENT-EVT-07 | QnaItem and Poll |
| ENT-EVT-08 | Sponsorship |
| ENT-EVT-09 | Booth |
| ENT-EVT-10 | BoothShare |
| ENT-EVT-11 | Hackathon |
| ENT-EVT-12 | Submission |
| ENT-EVT-13 | ConsentLedger |
| ENT-EVT-14 | Series |
| ENT-EVT-15 | RegistrationAnswer |
| ENT-EVT-16 | Team |
| ENT-EVT-17 | Score |
| ENT-EVT-18 | CheckIn |
| ENT-EVT-19 | EventReport |
| ENT-EVT-20 | CertificateRequest |

## GIG

Full rows: [GIG_Freelance_Contract_Project_Work.md § 8. Data entities owned](../02_MODULES/GIG_Freelance_Contract_Project_Work.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-GIG-01 | FreelancerProfile |
| ENT-GIG-02 | FreelancerEligibility |
| ENT-GIG-03 | ProjectListing |
| ENT-GIG-04 | Invitation |
| ENT-GIG-05 | Proposal |
| ENT-GIG-06 | Contract |
| ENT-GIG-07 | ContractTerms |
| ENT-GIG-08 | Milestone |
| ENT-GIG-09 | Deliverable |
| ENT-GIG-10 | ChangeRequest |
| ENT-GIG-11 | PaymentRecord |
| ENT-GIG-12 | TimeEntry (gated) |
| ENT-GIG-13 | Dispute |
| ENT-GIG-14 | GigReview |
| ENT-GIG-15 | TaxDocumentRef |
| ENT-GIG-16 | ComplianceFlag |
| ENT-GIG-17 | ReputationMetric |
| ENT-GIG-18 | SavedSearch |
| ENT-GIG-19 | NdaAcceptance and PortfolioPermission |
| ENT-GIG-20 | HireConversion |
| ENT-GIG-21 | LearningProject |

## IDN

Full rows: [IDN_Identity_Authentication_Account.md § 8. Data entities owned](../02_MODULES/IDN_Identity_Authentication_Account.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-IDN-01 | Account |
| ENT-IDN-02 | PasswordCredential |
| ENT-IDN-03 | OneTimeCode |
| ENT-IDN-04 | ContactChannel |
| ENT-IDN-05 | PasskeyCredential |
| ENT-IDN-06 | MfaFactor |
| ENT-IDN-07 | LoginAttempt |
| ENT-IDN-08 | SessionFamily |
| ENT-IDN-09 | RefreshToken |
| ENT-IDN-10 | RecoveryCode |
| ENT-IDN-11 | DeviceRecord |
| ENT-IDN-12 | SsoConnection |
| ENT-IDN-13 | LinkedIdentity |
| ENT-IDN-14 | RoleGrant |
| ENT-IDN-15 | Invitation |
| ENT-IDN-16 | ImpersonationGrant |
| ENT-IDN-17 | SecurityEvent |
| ENT-IDN-18 | AgeAttestation |
| ENT-IDN-19 | RecoveryRequest |

## INS

Full rows: [INS_Institutions_Managed_Learning.md § 8. Data entities owned](../02_MODULES/INS_Institutions_Managed_Learning.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-INS-01 | Institution |
| ENT-INS-02 | VerificationCase |
| ENT-INS-03 | StaffGrant |
| ENT-INS-04 | Department |
| ENT-INS-05 | Program |
| ENT-INS-06 | AcademicTerm |
| ENT-INS-07 | Batch |
| ENT-INS-08 | StudentInvitation |
| ENT-INS-09 | StudentMembership |
| ENT-INS-10 | ImportBatch |
| ENT-INS-11 | ImportRow |
| ENT-INS-12 | SeatAssignment |
| ENT-INS-13 | CourseAssignment |
| ENT-INS-14 | SeatPolicy |
| ENT-INS-15 | TeachingAssignment |
| ENT-INS-16 | CertificateTemplate |
| ENT-INS-17 | ProgressSnapshot |
| ENT-INS-18 | AtRiskFlag |
| ENT-INS-19 | InterventionCase |
| ENT-INS-20 | ShowcaseConsent |
| ENT-INS-21 | EmployerPartnership |
| ENT-INS-22 | PlacementDrive |
| ENT-INS-23 | PlacementOutcome |
| ENT-INS-24 | ReportRun |
| ENT-INS-25 | GraduationTransition |
| ENT-INS-26 | AlumniSurvey |
| ENT-INS-27 | DriveApplication |
| ENT-INS-28 | GuardianConsent |
| ENT-INS-29 | DisclosureLogEntry |
| ENT-INS-30 | IntegrationConnection |
| ENT-INS-31 | OffboardingRequest |
| ENT-INS-32 | FundingListing |
| ENT-INS-33 | FundingTracker |

## INT

Full rows: [INT_Interviews_Scheduling.md § 8. Data entities owned](../02_MODULES/INT_Interviews_Scheduling.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-INT-01 | Interview plan |
| ENT-INT-02 | Plan round |
| ENT-INT-03 | Interview kit |
| ENT-INT-04 | Question |
| ENT-INT-05 | Interviewer profile |
| ENT-INT-06 | Calendar connection |
| ENT-INT-07 | Availability rule |
| ENT-INT-08 | Interview |
| ENT-INT-09 | Interview participant |
| ENT-INT-10 | Scheduling invitation |
| ENT-INT-11 | Reminder |
| ENT-INT-12 | Room session |
| ENT-INT-13 | Consent record |
| ENT-INT-14 | Recording |
| ENT-INT-15 | Transcript and AI summary |
| ENT-INT-16 | Live note and marker |
| ENT-INT-17 | Async template |
| ENT-INT-18 | Async response and review |
| ENT-INT-19 | Feedback request |
| ENT-INT-20 | No-show record |
| ENT-INT-21 | Accommodation request |
| ENT-INT-22 | Collaboration artifact |

## JOB

Full rows: [JOB_Job_Marketplace_Candidate_Applications.md § 8. Data entities owned](../02_MODULES/JOB_Job_Marketplace_Candidate_Applications.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-JOB-01 | Listing projection |
| ENT-JOB-02 | Saved job |
| ENT-JOB-03 | Hidden item |
| ENT-JOB-04 | Job report |
| ENT-JOB-05 | Saved search |
| ENT-JOB-06 | Alert delivery |
| ENT-JOB-07 | Application |
| ENT-JOB-08 | Application draft |
| ENT-JOB-09 | Application answer |
| ENT-JOB-10 | Application document version |
| ENT-JOB-11 | Application status event |
| ENT-JOB-12 | Application feedback |
| ENT-JOB-13 | Imported listing |
| ENT-JOB-14 | External application |
| ENT-JOB-15 | Company follow |
| ENT-JOB-16 | Job preference |
| ENT-JOB-17 | Blocked employer |
| ENT-JOB-18 | Listing fraud signal |
| ENT-JOB-19 | Offer comparison |
| ENT-JOB-20 | Negotiation worksheet |
| ENT-JOB-21 | Pre-start pack |

## LRN

Full rows: [LRN_Learning_Course_Experience.md § 8. Data entities owned](../02_MODULES/LRN_Learning_Course_Experience.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-LRN-01 | CatalogEntry |
| ENT-LRN-02 | TaxonomyNode |
| ENT-LRN-03 | Enrollment |
| ENT-LRN-04 | EnrollmentEvent |
| ENT-LRN-05 | LessonProgress |
| ENT-LRN-06 | PlaybackPosition |
| ENT-LRN-07 | OfflineLicense |
| ENT-LRN-08 | AccessCode |
| ENT-LRN-09 | Certificate |
| ENT-LRN-10 | LearningPath |
| ENT-LRN-11 | PathEnrollment |
| ENT-LRN-12 | LearningPlan |
| ENT-LRN-13 | LearningGoal |
| ENT-LRN-14 | StreakRecord |
| ENT-LRN-15 | Note |
| ENT-LRN-16 | Bookmark |
| ENT-LRN-17 | DiscussionThread and Post |
| ENT-LRN-18 | SavedItem |
| ENT-LRN-19 | Review |
| ENT-LRN-20 | Submission |
| ENT-LRN-21 | PeerReview |
| ENT-LRN-22 | LiveAttendance |
| ENT-LRN-23 | CohortRun |
| ENT-LRN-24 | Achievement |
| ENT-LRN-25 | RecommendationImpression |
| ENT-LRN-26 | StudyGroup |
| ENT-LRN-27 | ContentReport |
| ENT-LRN-28 | GradeRecord |
| ENT-LRN-29 | RefundRequest |
| ENT-LRN-30 | PlaybackSession |
| ENT-LRN-31 | NudgeSchedule |
| ENT-LRN-32 | IndustryHub |
| ENT-LRN-33 | HubContribution |

## MEN

Full rows: [MEN_Mentorship_Coaching_Career_Services.md § 8. Data entities owned](../02_MODULES/MEN_Mentorship_Coaching_Career_Services.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-MEN-01 | MentorProfile |
| ENT-MEN-02 | MentorVerification |
| ENT-MEN-03 | AvailabilityRule |
| ENT-MEN-04 | MenteeIntake |
| ENT-MEN-05 | MentorshipRequest |
| ENT-MEN-06 | Mentorship |
| ENT-MEN-07 | Session |
| ENT-MEN-08 | SessionNote |
| ENT-MEN-09 | SessionFeedback |
| ENT-MEN-10 | Program |
| ENT-MEN-11 | ProgramEnrollment |
| ENT-MEN-12 | ProgramPairing |
| ENT-MEN-13 | GoalPlan |
| ENT-MEN-14 | ServiceOffer |
| ENT-MEN-15 | ServiceOrder |
| ENT-MEN-16 | SafeguardingReport |
| ENT-MEN-17 | MentorQualityMetric |
| ENT-MEN-18 | ConflictDisclosure |
| ENT-MEN-19 | GroupSession |
| ENT-MEN-20 | ExpertCallRequest |
| ENT-MEN-21 | PolicyAcceptance |

## MKT

Full rows: [MKT_Market_Intelligence_Career_Pathing.md § 8. Data entities owned](../02_MODULES/MKT_Market_Intelligence_Career_Pathing.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-MKT-01 | Skill |
| ENT-MKT-02 | SkillAlias |
| ENT-MKT-03 | SkillRelationship |
| ENT-MKT-04 | TaxonomyVersion |
| ENT-MKT-05 | EmergingSkillCandidate |
| ENT-MKT-06 | ExternalFrameworkMapping |
| ENT-MKT-07 | Role |
| ENT-MKT-08 | RoleSkillRequirement |
| ENT-MKT-09 | DataSource |
| ENT-MKT-10 | MarketSignal |
| ENT-MKT-11 | DatasetSnapshot |
| ENT-MKT-12 | SalaryReport |
| ENT-MKT-13 | SalaryAggregate |
| ENT-MKT-14 | EquityReport and Aggregate |
| ENT-MKT-15 | CareerTransition |
| ENT-MKT-16 | ProgressionBenchmark |
| ENT-MKT-17 | GapAnalysis |
| ENT-MKT-18 | ActionPlanLink |
| ENT-MKT-19 | Forecast |
| ENT-MKT-20 | SavedMarketView |
| ENT-MKT-21 | ExportJob |
| ENT-MKT-22 | ApiGrant |
| ENT-MKT-23 | ContributionConsent |
| ENT-MKT-24 | Dispute |
| ENT-MKT-25 | SuppressionPolicy |
| ENT-MKT-26 | CompanySkillProfile |

## MSG

Full rows: [MSG_Messaging_Realtime_Communication.md § 8. Data entities owned](../02_MODULES/MSG_Messaging_Realtime_Communication.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-MSG-01 | Conversation |
| ENT-MSG-02 | Participant |
| ENT-MSG-03 | Message |
| ENT-MSG-04 | MessageRevision |
| ENT-MSG-05 | Attachment |
| ENT-MSG-06 | MessageRequest |
| ENT-MSG-07 | OutreachMessage |
| ENT-MSG-08 | OutreachCreditLedger |
| ENT-MSG-09 | MessagingPreference |
| ENT-MSG-10 | ReadState |
| ENT-MSG-11 | MessageReaction |
| ENT-MSG-12 | SavedReply |
| ENT-MSG-13 | Broadcast |
| ENT-MSG-14 | DeliveryReceipt |
| ENT-MSG-15 | MessagingNotificationPref |
| ENT-MSG-16 | SearchIndexEntry |
| ENT-MSG-17 | ExportJob |
| ENT-MSG-18 | RetentionPolicy |
| ENT-MSG-19 | AccessAuditEntry |
| ENT-MSG-20 | PresenceSignal |

## NET

Full rows: [NET_Networking_Community_Referrals.md § 8. Data entities owned](../02_MODULES/NET_Networking_Community_Referrals.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-NET-01 | Connection |
| ENT-NET-02 | ConnectionRequest |
| ENT-NET-03 | Follow |
| ENT-NET-04 | Block |
| ENT-NET-05 | Mute |
| ENT-NET-06 | Post |
| ENT-NET-07 | PostVersion |
| ENT-NET-08 | Comment |
| ENT-NET-09 | Reaction |
| ENT-NET-10 | Repost and Bookmark |
| ENT-NET-11 | Topic |
| ENT-NET-12 | Article and NewsletterIssue |
| ENT-NET-13 | FeedImpression |
| ENT-NET-14 | FeedPreference |
| ENT-NET-15 | Group |
| ENT-NET-16 | GroupMembership |
| ENT-NET-17 | Endorsement |
| ENT-NET-18 | Recommendation |
| ENT-NET-19 | IntroductionRequest |
| ENT-NET-20 | ReferralRequest |
| ENT-NET-21 | ReferralOutcome |
| ENT-NET-22 | ReferralReward |
| ENT-NET-23 | ReferralProgramme |
| ENT-NET-24 | ContactHash |
| ENT-NET-25 | ProfileView |
| ENT-NET-26 | NetworkPrivacySetting |
| ENT-NET-27 | RankingConfig |

## NTF

Full rows: [NTF_Notifications_Communication.md § 8. Data entities owned](../02_MODULES/NTF_Notifications_Communication.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-NTF-01 | NotificationRequest |
| ENT-NTF-02 | Notification (in-app item) |
| ENT-NTF-03 | Delivery |
| ENT-NTF-04 | ChannelEndpoint |
| ENT-NTF-05 | NotificationPreference |
| ENT-NTF-06 | SuppressionEntry |
| ENT-NTF-07 | Template and TemplateVersion |
| ENT-NTF-08 | DigestBatch |
| ENT-NTF-09 | Broadcast |
| ENT-NTF-10 | AlertSubscription |
| ENT-NTF-11 | Reminder |
| ENT-NTF-12 | ProviderEvent |
| ENT-NTF-13 | CatalogEntry |
| ENT-NTF-14 | OrgRoutingRule |
| ENT-NTF-15 | AutomationRule |
| ENT-NTF-16 | AutomationRun |

## PLT

Full rows: [PLT_Platform_API_Integrations_Media_Files.md § 8. Data entities owned](../02_MODULES/PLT_Platform_API_Integrations_Media_Files.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-PLT-01 | ApiClient |
| ENT-PLT-02 | ApiCredential |
| ENT-PLT-03 | OAuthGrant |
| ENT-PLT-04 | RateLimitPolicy |
| ENT-PLT-05 | RequestLog and UsageRecord |
| ENT-PLT-06 | IdempotencyRecord |
| ENT-PLT-07 | WebhookEndpoint |
| ENT-PLT-08 | WebhookDelivery |
| ENT-PLT-09 | IntegrationDefinition |
| ENT-PLT-10 | IntegrationConnection |
| ENT-PLT-11 | VaultSecret |
| ENT-PLT-12 | SyncRun |
| ENT-PLT-13 | StoredFile |
| ENT-PLT-14 | MediaAsset and Rendition |
| ENT-PLT-15 | UploadSession |
| ENT-PLT-16 | ImportRun |
| ENT-PLT-17 | ExportJob |
| ENT-PLT-18 | BackgroundJob |
| ENT-PLT-19 | JobSchedule |
| ENT-PLT-20 | OutboxEvent |
| ENT-PLT-21 | DeveloperAccount |
| ENT-PLT-22 | SandboxTenant |
| ENT-PLT-23 | ApiVersion |
| ENT-PLT-24 | StorageQuota |
| ENT-PLT-25 | RetentionPolicy |
| ENT-PLT-26 | ExternalMediaProvider |
| ENT-PLT-27 | ScanResult |

## PRF

Full rows: [PRF_Profile_Resume_Portfolio.md § 8. Data entities owned](../02_MODULES/PRF_Profile_Resume_Portfolio.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-PRF-01 | Profile |
| ENT-PRF-02 | ProfileExperience |
| ENT-PRF-03 | ProfileEducation |
| ENT-PRF-04 | ProfileSkill |
| ENT-PRF-05 | ProfileLanguage |
| ENT-PRF-06 | ProfileLink |
| ENT-PRF-07 | ProfileExtraEntry |
| ENT-PRF-08 | SectionVisibility |
| ENT-PRF-09 | ProfileSlug |
| ENT-PRF-10 | ProfileVersion |
| ENT-PRF-11 | Resume |
| ENT-PRF-12 | ResumeVersion |
| ENT-PRF-13 | ResumeTemplate |
| ENT-PRF-14 | ResumeExport |
| ENT-PRF-15 | ResumeShareLink |
| ENT-PRF-16 | PortfolioProject |
| ENT-PRF-17 | PortfolioMedia |
| ENT-PRF-18 | Recommendation |
| ENT-PRF-19 | OpenToWorkSetting |
| ENT-PRF-20 | CareerPreference |
| ENT-PRF-21 | ProfileViewEvent |
| ENT-PRF-22 | ProfileBlockRule |
| ENT-PRF-23 | ResumeParseJob |
| ENT-PRF-24 | ProfileImportJob |

## PWA

Full rows: [PWA_PWA_Offline_Mobile_Extension.md § 8. Data entities owned](../02_MODULES/PWA_PWA_Offline_Mobile_Extension.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-PWA-01 | PushSubscription |
| ENT-PWA-02 | DeviceRegistration |
| ENT-PWA-03 | ClientOutboxItem (device) |
| ENT-PWA-04 | ClientDraft (device) |
| ENT-PWA-05 | OfflinePolicyEntry |
| ENT-PWA-06 | ExtensionPairing |
| ENT-PWA-07 | ExtensionConfigVersion |
| ENT-PWA-08 | ExtensionSiteAdapter |
| ENT-PWA-09 | WrapperDecisionRecord |
| ENT-PWA-10 | PwaTelemetryAggregate |
| ENT-PWA-11 | AppVersionManifest |
| ENT-PWA-12 | DraftCountHint |

## REP

Full rows: [REP_Gamification_Reputation.md § 8. Data entities owned](../02_MODULES/REP_Gamification_Reputation.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-REP-01 | XpRule and RuleVersion |
| ENT-REP-02 | XpLedgerEntry |
| ENT-REP-03 | XpBalance (projection) |
| ENT-REP-04 | LevelDefinition |
| ENT-REP-05 | BadgeDefinition |
| ENT-REP-06 | BadgeAward |
| ENT-REP-07 | Streak |
| ENT-REP-08 | StreakProtectionAndVacation |
| ENT-REP-09 | Goal |
| ENT-REP-10 | LeaderboardSnapshot |
| ENT-REP-11 | LeaderboardPreference |
| ENT-REP-12 | ReputationSignal |
| ENT-REP-13 | ReputationScore |
| ENT-REP-14 | ReputationConfig |
| ENT-REP-15 | Recognition |
| ENT-REP-16 | IntegrityFlagAndCase |
| ENT-REP-17 | Season |
| ENT-REP-18 | GamificationPreference |
| ENT-REP-19 | ShareCard |
| ENT-REP-20 | FairnessReport and Action |

## SET

Full rows: [SET_Settings_Privacy_Consent.md § 8. Data entities owned](../02_MODULES/SET_Settings_Privacy_Consent.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-SET-01 | VisibilitySetting |
| ENT-SET-02 | ConsentLedgerEntry |
| ENT-SET-03 | ConsentCurrent |
| ENT-SET-04 | ConsentText |
| ENT-SET-05 | PolicyDocument and PolicyAcceptance |
| ENT-SET-06 | BlockedOrg |
| ENT-SET-07 | DataRequest and Checkpoint |
| ENT-SET-08 | ExportArchive |
| ENT-SET-09 | LegalHold |
| ENT-SET-10 | AppGrant and ExternalConnection |
| ENT-SET-11 | PersonalApiToken |
| ENT-SET-12 | AccessLogEntry |
| ENT-SET-13 | ComplianceRuleSet |
| ENT-SET-14 | RetentionPolicy |
| ENT-SET-15 | SettingChange |
| ENT-SET-16 | ManagedLock |
| ENT-SET-17 | UserPreference |
| ENT-SET-18 | ErasureTombstone and RetainedRecordRef |

## SRC

Full rows: [SRC_Search_Discovery.md § 8. Data entities owned](../02_MODULES/SRC_Search_Discovery.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-SRC-01 | SearchDocument |
| ENT-SRC-02 | SearchQueryLogEntry |
| ENT-SRC-03 | RecentSearch |
| ENT-SRC-04 | SavedSearch |
| ENT-SRC-05 | SearchAlertSubscription |
| ENT-SRC-06 | AlertDelivery |
| ENT-SRC-07 | SynonymSet |
| ENT-SRC-08 | TaxonomySkill |
| ENT-SRC-09 | SkillRelationship |
| ENT-SRC-10 | RankingProfile |
| ENT-SRC-11 | RelevanceJudgmentSet |
| ENT-SRC-12 | IndexJob |
| ENT-SRC-13 | IndexVersion |
| ENT-SRC-14 | TalentSearchAuditEntry |
| ENT-SRC-15 | FairnessAuditReport |
| ENT-SRC-16 | SearchAppearanceAggregate |
| ENT-SRC-17 | PersonalizationProfile |
| ENT-SRC-18 | BlockedTerm |
| ENT-SRC-19 | EmergingSkillCandidate |
| ENT-SRC-20 | SearchAbuseSignal |
| ENT-SRC-21 | PlaceRecord |
| ENT-SRC-22 | SearchAnalyticsAggregate |
| ENT-SRC-23 | CandidateActivitySignal |

## STU

Full rows: [STU_Instructor_Studio_Content_Production.md § 8. Data entities owned](../02_MODULES/STU_Instructor_Studio_Content_Production.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-STU-01 | InstructorApplication |
| ENT-STU-02 | InstructorProfile |
| ENT-STU-03 | AgreementAcceptance |
| ENT-STU-04 | PayoutProfileRef |
| ENT-STU-05 | Course |
| ENT-STU-06 | CourseVersion |
| ENT-STU-07 | Section |
| ENT-STU-08 | Lesson |
| ENT-STU-09 | MediaAsset |
| ENT-STU-10 | MediaRendition |
| ENT-STU-11 | CaptionTrack |
| ENT-STU-12 | Resource |
| ENT-STU-13 | QuizPlacement |
| ENT-STU-14 | AssignmentConfig |
| ENT-STU-15 | CourseMember |
| ENT-STU-16 | PriceSetting |
| ENT-STU-17 | Coupon |
| ENT-STU-18 | EarningsStatement |
| ENT-STU-19 | PayoutRecord |
| ENT-STU-20 | PublishReviewCase |
| ENT-STU-21 | QualityCheckResult |
| ENT-STU-22 | ModerationAction |
| ENT-STU-23 | CopyrightCase |
| ENT-STU-24 | LocalizationTrack |
| ENT-STU-25 | LiveSessionPlan |
| ENT-STU-26 | AnnouncementPost |
| ENT-STU-27 | QualityScore |
| ENT-STU-28 | DraftRevision |
| ENT-STU-29 | RightsAttestation |
| ENT-STU-30 | ImportJob |
| ENT-STU-31 | GradingTask |

## TSF

Full rows: [TSF_Trust_Safety_Moderation.md § 8. Data entities owned](../02_MODULES/TSF_Trust_Safety_Moderation.md#8-data-entities-owned)

| ID | Entity |
| --- | --- |
| ENT-TSF-01 | Report |
| ENT-TSF-02 | EvidenceSnapshot |
| ENT-TSF-03 | ModerationCase |
| ENT-TSF-04 | Decision |
| ENT-TSF-05 | ContentTypeRegistration |
| ENT-TSF-06 | Policy |
| ENT-TSF-07 | PolicyVersion |
| ENT-TSF-08 | EnforcementAction |
| ENT-TSF-09 | Sanction |
| ENT-TSF-10 | StatementOfReasons |
| ENT-TSF-11 | Appeal |
| ENT-TSF-12 | LegalRequest |
| ENT-TSF-13 | DetectionSignal |
| ENT-TSF-14 | RiskCase (fraud) |
| ENT-TSF-15 | TrustedFlagger |
| ENT-TSF-16 | EvidenceHold |
| ENT-TSF-17 | QAReview |
| ENT-TSF-18 | WellbeingRecord |
| ENT-TSF-19 | TransparencyReport and ComplianceItem |
| ENT-TSF-20 | ModerationAuditEntry |
| ENT-TSF-21 | ReporterStanding |
| ENT-TSF-22 | MacroTemplate |
| ENT-TSF-23 | QueueConfig |
| ENT-TSF-24 | EnforcementMatrix |
| ENT-TSF-25 | Restriction |

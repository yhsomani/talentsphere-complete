<!-- Generated from PRODUCT_BLUEPRINT sources by grep-based extraction. Do not edit by hand; edit the source specs and regenerate. -->

# Data Entity Register

Data entities owned by each module.

**Total: 707.**

## ADM

Source: [02_MODULES/ADM_Admin_Console_Support_Operations.md](../02_MODULES/ADM_Admin_Console_Support_Operations.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-ADM-01 | StaffIdentity | id, workEmail, status, createdBy, lastSignInAt, networkPolicyId | has many RoleAssignment; has many Session | Staff record: life of employment plus 7 years |
| ENT-ADM-02 | AdminRole and RoleAssignment | roleCode, permissionSetVersion, delegable flags; assignment: staffId, roleCode, expiresAt, grantedBy | StaffIdentity | 7 years after removal |
| ENT-ADM-03 | PrivilegedGrant | id, requesterId, approverId, subjectType, subjectId, dataClass, purpose, ticketRef, startsAt, expiresAt, state, breakGlass | Ticket, Incident, AuditEvent | 7 years (metadata only) |
| ENT-ADM-04 | ApprovalRequest | id, actionClass, payloadHash, payloadBody (redacted), requesterId, approverIds, state, expiresAt, expectedVersion | AuditEvent | 7 years |
| ENT-ADM-05 | AuditEvent | id, ts, actorId, actorRole, action, targetType, targetId, outcome, reasonCode, requestId, sessionId, summaryBefore, summaryAfter, prevHash, hash | all admin entities | 7 years security class; 24 months view-metadata class |
| ENT-ADM-06 | FeatureFlag | key, type, owner, expiresAt, state, rulesVersion, clientVisible, securityClass | FlagVersion | Life of flag plus 2 years |
| ENT-ADM-07 | KillSwitch | key, scope, degradedBehavior, messageRef, owner, p0Class, state, activatedBy, autoExpireAt | FeatureFlag (precedence), Incident | Life plus 2 years |
| ENT-ADM-08 | ConfigEntry and ConfigVersion | key, class, schemaRef, value, version, appliedAt, applyMode | AuditEvent | 2 years of versions |
| ENT-ADM-09 | Announcement | id, type, title, body, audience, surfaces, locales, startsAt, endsAt, state, metrics | CmsPage (messages) | 2 years |
| ENT-ADM-10 | Ticket | id, requesterId or guestEmail, orgId, category, priority, state, assigneeId, queueId, slaPolicyId, tags, problemId, resolutionCode | TicketMessage, SlaPolicy, Problem | 24 months after close; pseudonymized on erasure |
| ENT-ADM-11 | TicketMessage | id, ticketId, authorKind, authorId, channel, bodyRef, attachmentIds, isInternal, createdAt | Ticket, File (PLT) | Same as ticket |
| ENT-ADM-12 | Macro | id, title, body, placeholders, actions, locales, version, status | Ticket usage stats | Life plus 1 year |
| ENT-ADM-13 | SlaPolicy | id, conditions, firstResponseTarget, resolutionTarget, calendarId, escalationSteps | Ticket | Life plus 2 years |
| ENT-ADM-14 | ImpersonationSession | id, agentId, subjectId, ticketId, state, consentAt, startsAt, endsAt, pageTrail | Ticket, AuditEvent | 24 months |
| ENT-ADM-15 | KbArticle | id, slug, title, body blocks, audience, locale, ownerId, reviewDueAt, state, rating counts | CmsPage, Macro references | Life plus 1 year |
| ENT-ADM-16 | CmsPage and ContentVersion | pageKey, templateId, fields, seo, version, state, publishedAt; legal: effectiveAt, changeClass, counselRef | Locale variants | Legal versions permanent; other 2 years |
| ENT-ADM-17 | Incident | id, title, severity, state, components, commanderId, declaredAt, resolvedAt, rootCauseCategory, impactSummary | IncidentUpdate, Ticket, PrivilegedGrant | 7 years |
| ENT-ADM-18 | IncidentUpdate | id, incidentId, kind (timeline, public), body, publishedAt, authorId | Incident | 7 years |
| ENT-ADM-19 | DataRequestCase | id, subjectRef, type, jurisdiction, receivedAt, dueAt, state, holdFlag, moduleChecklist, decisionBy | SET request (planned), Ticket | 7 years metadata |
| ENT-ADM-20 | AdminSavedView | id, ownerId, table, filter, columns, sharedWithRole | StaffIdentity | Life of owner |
| ENT-ADM-21 | CsatResponse | id, ticketId, score, comment, agentId, macroIds | Ticket | 24 months |
| ENT-ADM-22 | AccessReview | id, campaignId, reviewerId, staffId, decision, decidedAt, comment | StaffIdentity | 7 years |
| ENT-ADM-23 | ProblemRecord | id, title, workaround, state, linkedIncidentId, ticketCount | Ticket, Incident | 2 years |
| ENT-ADM-24 | BulkOperationRun | id, type, targetSetRef, dryRunId, params, state, counts, startedBy | AuditEvent | 2 years |
| ENT-ADM-25 | AdminExport | id, requesterId, table, columns, rowCount, fileRef, expiresAt, downloadedAt | File (PLT) | File 24 hours; metadata 2 years |

## AIC

Source: [02_MODULES/AIC_AI_Career_Assistant_Matching_Recommendations.md](../02_MODULES/AIC_AI_Career_Assistant_Matching_Recommendations.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-AIC-01 | AssistantSession | id, member, mode, state, title, created_at | AssistantMessage | Member retention (default 90 days) |
| ENT-AIC-02 | AssistantMessage | session_id, role, content, sources, confidence, request_id | AssistantSession, AIRequest | Same as session |
| ENT-AIC-03 | AIRequest (provenance) | id, member, capability, model_version, mode, data_class, context_refs, policy_decision, redactions, prompt_hash, tokens, cost, latency, outcome | ModelVersion | Metadata 24 months |
| ENT-AIC-04 | Suggestion | id, member, target_ref, field, proposed, rationale, sources, confidence, state | AIRequest | 90 days after terminal |
| ENT-AIC-05 | Recommendation | id, member, kind, target_ref, reasons, evidence_refs, benefit, confidence, alternatives, expires_at, engine_version, sponsored | Member | 90 days after expiry |
| ENT-AIC-06 | MatchResult | id, subject (member), object (job), dimensions, band, uncertainty, engine_version, computed_at | Member, Job | 90 days; fairness samples per policy |
| ENT-AIC-07 | MatchExplanation | match_id, reasons, evidence_refs, counterfactuals, template_version | MatchResult | With match |
| ENT-AIC-08 | CareerPlan | id, member, goal, phases, items, assumptions, sources, state | Member | Life of account |
| ENT-AIC-09 | SkillGapAnalysis | id, member, target_ref, matrix, computed_at | Member | 90 days |
| ENT-AIC-10 | PracticeSession | id, member, setup, transcripts, feedback, summary | Member | 30 days default |
| ENT-AIC-11 | ModelVersion and ModelCard | id, capability, provider_model, prompt_version, status, card, evaluations, approvals | Capability | Permanent |
| ENT-AIC-12 | QuotaLedger | member or org, capability_family, period, units, cost, source | Member, Plan | 24 months |
| ENT-AIC-13 | AIPolicy | capability, regions, plans, min_age, route_order, limits, version | Capability | Permanent |
| ENT-AIC-14 | UserAIPreference and Memory | member, sources, provider_mode, memory_items, retention | Member | Life of account |
| ENT-AIC-15 | MatchPreference | member, musts, nice_to_haves, pause_until | Member | Life of account |
| ENT-AIC-16 | ExtractedSkill | id, member or job, taxonomy_id, snippet_ref, confidence, state | Skill taxonomy | With owner |
| ENT-AIC-17 | FairnessReport and ReviewRequest | id, scope, metrics, period, model_version; review: application, status | Model, Org | 5 years (reports) |
| ENT-AIC-18 | EvaluationRun and AIIncident | id, model_version, dataset, metrics, gates; incident: severity, status, owner | ModelVersion | 5 years |
| ENT-AIC-19 | ProviderConfig and GuardrailRegistry | provider, region, credentials_ref, health; capability, sinks, impact_class, last_review | Capability | Permanent |
| ENT-AIC-20 | PromptTemplate | id, capability, version, hash, text, state | ModelVersion | Permanent |
| ENT-AIC-21 | OpenSourceIssue | id, provider, repo ref, issue ref, title, language, labels[], license, effort band, repository health, state (open, closed, excluded), last seen at | Provider adapter; feeds Recommendation (kind oss_issue) | 90 days after closed |

## ANL

Source: [02_MODULES/ANL_Analytics_Reporting_Insights.md](../02_MODULES/ANL_Analytics_Reporting_Insights.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-ANL-01 | MetricDefinition | metricId, version, state, owner, formula, privacyClass, dimensions, consentBasis, dedupKey, decisionSupported | 1:N versions; used by dashboards | Permanent |
| ENT-ANL-02 | DimensionDefinition | dimensionId, name, allowedFor classes, hierarchy | N:M metrics | Permanent |
| ENT-ANL-03 | EventSchema | eventName, version, properties, source, owner, feedsMetrics | N:M metrics | Permanent |
| ENT-ANL-04 | DataCatalogueField | fieldId, eventName, class, purpose, retention, owner | N:1 schema | Permanent |
| ENT-ANL-05 | PipelineRun | sourceModule, window, rowsIn, rowsOut, rejected, lag | N:1 source | 12 months |
| ENT-ANL-06 | Rollup | metricId, metricVersion, grain, dimensions, windowStart, value, sampleSize, computedAt | N:1 MetricDefinition | Per metric (default 36 months) |
| ENT-ANL-07 | DashboardDefinition | dashboardId, state, widgets (metricId, version), filters, ownerId or tenantId | N:M metrics | Permanent while active |
| ENT-ANL-08 | SavedReport | reportId, ownerId, tenantId, metrics, dimensions, filters, visualization | N:1 owner | While owner active |
| ENT-ANL-09 | ReportSchedule | scheduleId, targetRef, cadence, timezone, format, recipients, state | N:1 report or dashboard | While active |
| ENT-ANL-10 | ExportJob | jobId, requesterId, scope, state, fileRef, expiresAt | N:1 user | File 7 days; audit 24 months |
| ENT-ANL-11 | AlertRule | ruleId, metricId, scope, condition, window, dedupWindow, recipients | N:1 metric | While active |
| ENT-ANL-12 | AlertInstance | alertId, ruleId, value, state, ackBy | N:1 rule | 12 months |
| ENT-ANL-13 | Experiment | experimentId, hypothesis, variants, primaryMetric, guardrails, riskClass, state, approvals | 1:N exposures | Permanent (learnings) |
| ENT-ANL-14 | ExperimentExposure | experimentId, pseudonymId, variant, exposedAt | N:1 Experiment | 25 months; de-identified on erasure |
| ENT-ANL-15 | ExperimentResult | experimentId, effects, intervals, srmCheck, decision, signOffs | N:1 Experiment | Permanent |
| ENT-ANL-16 | DataAccessGrant | requestId, analystId, datasets, purpose, validFrom, validTo, state, joinApproved | N:1 analyst | 24 months |
| ENT-ANL-17 | AnalystQueryLog | queryId, analystId, datasets, rowsReturned, at | N:1 grant | 24 months |
| ENT-ANL-18 | FairnessRecord | pseudonymId, groupCode (voluntary), consentVersion, stageOutcomes | Separate P3 store | Until withdrawal or retention policy |
| ENT-ANL-19 | ReconciliationRun | metricId, sourceCount, analyticsCount, difference, result | N:1 metric | 24 months |
| ENT-ANL-20 | SuppressionPolicy | parameter, value, scope, decisionRecordId, version | Versioned | Permanent |
| ENT-ANL-21 | ApiGrant | grantId, tenantId, scopes, origins, rateTier, keyHash, state | N:1 tenant | While active |
| ENT-ANL-22 | Annotation | scope, date, text, releaseOrExperimentRef | N:1 dashboard | Permanent |
| ENT-ANL-23 | ErasureRecord | requestRef, completedAt, scopeSummary | Link to `SET` request | 24 months |
| ENT-ANL-24 | CostFact | period, category, amountMinor, currency, allocation, source | Aggregate only | 7 years [PROP] |
| ENT-ANL-25 | WorkbenchLayout | id, ownerId, roleContext, name, widgets[{widgetKey, position, size, visible}], density, isDefault, version | N:1 user | Life of account |
| ENT-ANL-26 | WorkbenchItem | id, ownerId, kind (task, saved, history, collection), sourceModule, objectType, objectId, title (personal tasks and collections only), status, dueAt, snoozedUntil, collectionId, tags[], pinned, createdAt | N:1 user; references objects owned by other modules | Done tasks 12 months; saved until removed; history 90 days |

## ASM

Source: [02_MODULES/ASM_Assessments_Challenges_Integrity.md](../02_MODULES/ASM_Assessments_Challenges_Integrity.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-ASM-01 | Challenge | id, type, title, statement, difficulty, skills[], languages[], state, suiteId, visibility (public, employer, institution), solveRate | n Attempts; TestSuite | SECURE for tests; public for statement |
| ENT-ASM-02 | Assessment | id, context, mode, title, ownerRef, skills[], integrityLevel, aiPolicy, state | n AssessmentVersion | LEGAL while versions referenced |
| ENT-ASM-03 | AssessmentVersion | id, assessmentId, number, config, composition, thresholds, releasePolicy, state (SM-ASM-02), publishedAt | n Attempt | SECURE |
| ENT-ASM-04 | QuestionItem and ItemVersion | id, bankId, type, stem, options, keyRef, explanation, skills, difficulty, securityLevel, state (SM-ASM-03) | Bank; used in versions | SECURE |
| ENT-ASM-05 | QuestionBank | id, ownerRef, scope, sharing | n Items | ACCT of owner or org |
| ENT-ASM-06 | TestSuite | id, challengeId, tests[] (public, hidden), checkers, weights, version | Challenge | SECURE |
| ENT-ASM-07 | Rubric and RubricVersion | id, criteria[], levels[], points, version | Used by items, assignments | LEGAL |
| ENT-ASM-08 | Attempt | id, accountId, assessmentVersionId, context, state (SM-ASM-01), startedAt, deadlineAt, multiplier, seed, score, result, autoSubmitted, evidenceId, policyHash | n Answers; Case | EVID; answers {24 months} |
| ENT-ASM-09 | AttemptAnswer | attemptId, questionId, value, clientSeq, savedAt | Attempt | {24 months} |
| ENT-ASM-10 | SubmissionSnapshot | attemptId, hash, filesRef, createdAt | Attempt | {24 months} |
| ENT-ASM-11 | RunnerJob | id, attemptId, snapshotHash, generation, state (SM-ASM-04), runnerVersion, resultSignature | Attempt | LOG90 |
| ENT-ASM-12 | AttemptSignal | attemptId, kind, count, detailMin, at | Attempt | LOG90 unless case open |
| ENT-ASM-13 | IntegrityCase | id, attemptId, state (SM-ASM-05), priority, signalsConsidered, reviewerIds, decision, reasonCode, notes | Attempt; Appeal | LEGAL |
| ENT-ASM-14 | Appeal | id, caseOrAttemptRef, type, state (SM-ASM-06), reviewerId, outcome | Case | LEGAL |
| ENT-ASM-15 | PrincipalRestriction | principal, kind, attemptId, until | Attempt | LOG90 |
| ENT-ASM-16 | AccommodationGrant | accountId, kind, multiplier, state (SM-ASM-12), grantedBy, reasonCode, validFrom, expiresAt, docRef | Account | LEGAL; restricted |
| ENT-ASM-17 | CertificationDefinition | id, title, skills, blueprint, threshold, retakePolicy, integrityLevel, validity, price | n Records | LEGAL |
| ENT-ASM-18 | CertificationRecord | id, accountId, definitionId, attemptId, state (SM-ASM-07), issuedAt, expiresAt, revokedReason | Account | EVID |
| ENT-ASM-19 | ExamRegistration | id, accountId, definitionId, slot, state (SM-ASM-08), paymentRef | Account | LEGAL |
| ENT-ASM-20 | EmployerAssignment | id, employerRef, candidateId, assessmentVersionId, state (SM-ASM-10), consentScope, deadline | Attempt | LEGAL while employer relation |
| ENT-ASM-21 | ResultShare | id, attemptId, scope, recipientRef, expiresAt, revokedAt, accessLog | Attempt | LEGAL |
| ENT-ASM-22 | LeaderboardEntry | accountId, board, points, solved, updatedAt | Account | ACCT |
| ENT-ASM-23 | Contest | id, title, window, scoring, rated, freeze, problems[], state (SM-ASM-09) | n Entries | LEGAL |
| ENT-ASM-24 | ItemStatistic | itemVersionId, n, difficulty, discrimination, distractors, timeStats, flags | Item | AGG |
| ENT-ASM-25 | FairnessReport | id, scope, period, metrics, suppressed, actions | Assessment | AGG |
| ENT-ASM-26 | LanguageRuntime | id, language, version, imageDigest, limits, libs, state | Used by challenges | LEGAL |
| ENT-ASM-27 | ProctoringSession | attemptId, vendorRef, mode, consentRef, flags[], reviewState | Attempt | REC30 for media; flags LOG90 unless case |
| ENT-ASM-28 | IdentityCheckRef | accountId, method, result, at, providerRef | Account | EVID or {24 months} |
| ENT-ASM-29 | HintUnlock | attemptId or practiceId, hintIndex, solutionViewed, at | Attempt | ACCT |
| ENT-ASM-30 | ChallengeSet | id, title, items[], ordered | Challenges | PUBLIC |
| ENT-ASM-31 | ScoreReport | id, attemptId, hash, verificationId, createdAt | Attempt | EVID |
| ENT-ASM-32 | ItemIssueReport | id, reporterId, itemRef, category, note, state, outcome | Item | ACCT; outcome AGG |
| ENT-ASM-33 | CodeReviewSpec | challengeId, version, changeSetRef (files, hunks), seededIssues[{file, range, category, severity, keywords, explanation, weight}], distractors[], rubricId | One per code review Challenge | SECURE for the issue key; statement public |

## ATS

Source: [02_MODULES/ATS_Recruiter_Workspace_Hiring_Pipeline.md](../02_MODULES/ATS_Recruiter_Workspace_Hiring_Pipeline.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-ATS-01 | Requisition | id, org, title, department, headcount, filled, budget band, owner, hiring manager, state, confidentiality | Has postings, approvals | 7 years metadata, personal data minimized |
| ENT-ATS-02 | Job posting and revision | posting id, requisition id, content, revision no., state, pay, eligibility, expiry, published at | Requisition, applications (JOB) | Revisions 24 months after close |
| ENT-ATS-03 | Screening form definition | posting id, version, questions, criteria | Posting | With posting |
| ENT-ATS-04 | Distribution record | posting id, board, external id, status | Posting | With posting |
| ENT-ATS-05 | Pipeline template and job snapshot | stages, categories, SLA, templates | Org, posting | With posting |
| ENT-ATS-06 | Stage assignment and candidate review view | application id, stage id, owner, tags, flags, manager recommendation, SLA state | JOB application | Per BR-ATS-035 |
| ENT-ATS-07 | Disposition | application id, category, template, message, timing | Application | Per BR-ATS-035 |
| ENT-ATS-08 | Note | application id, author, body, mentions, pinned, revisions | Application | Per BR-ATS-035 |
| ENT-ATS-09 | Scorecard (template, version, submission, addendum) | template id, version, competencies, anchors; submission ratings, notes, recommendation | Interview, application | Per BR-ATS-035 |
| ENT-ATS-10 | Hiring team membership | posting id, member, role, stage visibility | Posting, EMP member | With posting |
| ENT-ATS-11 | Talent pool and membership | pool, candidate, basis, state, expiry | Candidate | 12 months |
| ENT-ATS-12 | Candidate merge record | primary, secondary, confidence, merged by, undo until | Candidates | 30 days then permanent log |
| ENT-ATS-13 | Offer and version | offer id, application id, terms, version, state, expiry, letter ref, signature ref | Application, approvals | 7 years if hired; else per BR-ATS-035 |
| ENT-ATS-14 | Self-identification record | candidate, org, categories (encrypted), consent | Candidate | Shortest of policy, 24 months |
| ENT-ATS-15 | Audit entry | actor, object, action, before, after, reason, request id, hash | All | 7 years (OD-ATS-08) |
| ENT-ATS-16 | Approval request | subject type/id, step, approver, state, decision reason | Requisition, offer, posting | 7 years |
| ENT-ATS-17 | Automation rule and run | trigger, conditions, actions, executions | Pipeline | 12 months runs |
| ENT-ATS-18 | Rights request | type, candidate, state, due date, outcome | Candidate | 6 years |
| ENT-ATS-19 | Recruiter task | owner, title, due, linked object, state | Application | 12 months |
| ENT-ATS-20 | AI output record | application, feature, model version, confidence, reviewer action | Application | 24 months |
| ENT-ATS-21 | Communication message | application, direction, channel, template version, rendered body, delivery status | Application | Per BR-ATS-035 |
| ENT-ATS-22 | Saved view and search | owner, scope, config | User | Until deleted |

## BGV

Source: [02_MODULES/BGV_Verification_Background_Checks.md](../02_MODULES/BGV_Verification_Background_Checks.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-BGV-01 | CheckType | key, description, requiredData, returnedData, countries, vendors, status | 1:n packages | Permanent |
| ENT-BGV-02 | CheckPackage | id, orgId, name, version, typeKeys, roleFamilies | n:1 org (EMP) | Permanent while referenced |
| ENT-BGV-03 | RulePack | id, jurisdiction, version, rules, effectiveFrom, approvers | n:1 jurisdiction | Permanent (history) |
| ENT-BGV-04 | CheckRequest | id, applicationRef, orgId, candidateRef, packageVersion, rulePackVersion, state, expiresAt | 1:n CheckItem | Restricted; per schedule |
| ENT-BGV-05 | CheckItem | id, requestId, typeKey, state, subjectData ref, resultCategory | n:1 CheckRequest; 1:1 VendorOrder | Restricted; per schedule |
| ENT-BGV-06 | ConsentRecord | id, requestId, candidateRef, disclosureVersionHash, types, vendors, signature, ip, device, at, withdrawnAt | n:1 CheckRequest | 5 years or legal minimum |
| ENT-BGV-07 | DisclosureVersion | id, language, text, hash, rulePack, effectiveFrom | referenced by consents | Permanent |
| ENT-BGV-08 | VendorAccount | id, vendor, capabilities, countries, secretsRef, status, priority | 1:n VendorOrder | Permanent |
| ENT-BGV-09 | VendorOrder | id, itemId, vendorId, vendorRef, idempotencyKey, status, costs | n:1 CheckItem | Per schedule |
| ENT-BGV-10 | CheckResult | id, itemId, version, normalized, rawEncryptedRef, receivedAt | n:1 CheckItem | Restricted; 12 months after decision |
| ENT-BGV-11 | AdjudicationCase | id, requestId, state, factors, rationale, decision, adjudicators | 1:1 CheckRequest | 5 years or legal minimum |
| ENT-BGV-12 | AdverseActionNotice | id, caseId, type (pre, final), content hash, sentAt, deliveredAt | n:1 AdjudicationCase | 5 years or legal minimum |
| ENT-BGV-13 | CandidateDispute | id, itemId, description, state, vendorRef, outcome | n:1 CheckItem | Per schedule |
| ENT-BGV-14 | IdentityVerificationSession | id, candidateRef, vendor, state, startedAt | 1:1 IdentityAssurance | 30 days |
| ENT-BGV-15 | IdentityAssurance | id, candidateRef, level, documentType, country, verifiedAt, validUntil, nameHash, shown | n:1 candidate | Validity period |
| ENT-BGV-16 | ReferenceCheck | id, requestId, refereeName, refereeEmailHash, relationship, state | n:1 CheckRequest | Per schedule |
| ENT-BGV-17 | ReferenceResponse | id, referenceId, answers, signedAt | 1:1 ReferenceCheck | Restricted; per schedule |
| ENT-BGV-18 | RightToWorkRecord | id, requestId, method, outcome, expiry, reviewer | n:1 CheckRequest | Per rule pack |
| ENT-BGV-19 | BgvAuditEntry | id, actorRef, action, targetRef, reason, at, prevHash, hash | append-only | Permanent (no PII) |
| ENT-BGV-20 | BgvCostLedgerEntry | id, orgId, requestId, itemId, amount, currency, kind | n:1 CheckRequest | 7 years `[PROP]` (finance) |
| ENT-BGV-21 | RetentionSchedule | id, jurisdiction, dataClass, retentionDays, holdFlag, version | referenced by jobs | Permanent |
| ENT-BGV-22 | PortableVerification | id, candidateRef, type, result, validUntil, shares | n:1 candidate | Validity period |
| ENT-BGV-23 | FairHiringMetric | id, orgId, period, cell, counts | aggregate only | 24 months |

## BIL

Source: [02_MODULES/BIL_Billing_Plans_Entitlements.md](../02_MODULES/BIL_Billing_Plans_Entitlements.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-BIL-01 | Plan | id, key, name, audience, status | has many PlanVersion | R-config |
| ENT-BIL-02 | PlanVersion | id, plan_id, currency, region_id, interval, amount_minor, trial_days, effective_from, provider_price_id, status | Plan, region | R-fin |
| ENT-BIL-03 | EntitlementKey | key, module, type, unit, class tag, customer_visible, enforced_by | used by PlanEntitlement | R-config |
| ENT-BIL-04 | PlanEntitlement | plan_version_id, key, value | PlanVersion, EntitlementKey | R-fin |
| ENT-BIL-05 | BillingAccount | id, owner_type (user or organization), owner_id, provider_customer_id, country, billing details, tax profile ref | owner | R-fin |
| ENT-BIL-06 | Subscription | id, billing_account_id, plan_version_id, state (SM-BIL-01), period start and end, cancel_at_period_end, trial_end, scheduled_change | BillingAccount | R-fin |
| ENT-BIL-07 | SubscriptionItem | subscription_id, kind (seat, add-on), quantity | Subscription | R-fin |
| ENT-BIL-08 | Invoice | id, number, account_id, state (SM-BIL-02), currency, totals, tax, due_date, po_number, pdf_ref | BillingAccount | R-fin |
| ENT-BIL-09 | InvoiceLine | invoice_id, description, quantity, unit_amount_minor, tax_code, source_ref | Invoice | R-fin |
| ENT-BIL-10 | PaymentAttempt | id, invoice_id, provider_ref, status, failure_code, dunning_step | Invoice | R-fin |
| ENT-BIL-11 | PaymentMethodRef | id, account_id, provider_ref, brand, last4, expiry, fingerprint_hash, is_default | BillingAccount | R-fin |
| ENT-BIL-12 | Coupon | id, code, type, value, applies_to, limits, validity, state (SM-BIL-05) | has many redemptions | R-fin |
| ENT-BIL-13 | CouponRedemption | coupon_id, account_id, invoice_id, amount_minor | Coupon | R-fin |
| ENT-BIL-14 | Refund | id, invoice_id, amount_minor, reason, state (SM-BIL-04), approvers[], provider_ref | Invoice | R-fin |
| ENT-BIL-15 | CreditEntry | account_id, amount_minor, currency, reason, expires_at | BillingAccount | R-fin |
| ENT-BIL-16 | UsageCounter | subject, key, window_start, used, reserved | EntitlementKey | R-short for detail, aggregates R-fin |
| ENT-BIL-17 | EntitlementGrant | id, subject (user or organization), key, value, source (contract, seat, manual, org), starts_at, ends_at, reason | resolver | R-fin |
| ENT-BIL-18 | SeatPool | id, institution_id, package_ref, total, valid_from, valid_until, state (SM-BIL-06) | Institution (INS) | R-fin |
| ENT-BIL-19 | PurchaseRequest | id, buyer, items, po_number, state (SM-BIL-07), approver | BillingAccount | R-fin |
| ENT-BIL-20 | Contract | id, buyer, version, terms, entitlement overrides, state (SM-BIL-08), documents[] | BillingAccount | R-fin |
| ENT-BIL-21 | WebhookEvent | provider_event_id, type, payload_ref, state (SM-BIL-09), attempts | n/a | R-short for payload, id R-fin |
| ENT-BIL-22 | LedgerEntry | id, journal_id, account_code, debit_minor, credit_minor, currency, fx_rate, source_ref, period | source objects | R-fin |
| ENT-BIL-23 | TaxProfile and Registration | account tax ids, validation status; platform registrations by jurisdiction | BillingAccount | R-fin |
| ENT-BIL-24 | EarnerBalanceEntry and Payout | user_id, source, amount_minor, state (SM-BIL-10), hold_until, provider_transfer_ref | PayoutAccount | R-fin |
| ENT-BIL-25 | PayoutAccount | user_id, provider_account_ref, onboarding_status, country | user | R-fin |
| ENT-BIL-26 | Dispute | id, payment_ref, state (SM-BIL-11), evidence_refs, deadline | PaymentAttempt | R-fin |
| ENT-BIL-27 | AdjustmentRequest | id, account_id, type, amount_minor, reason_code, proposer, approver, state | BillingAccount | R-fin |
| ENT-BIL-28 | ReconciliationRun | id, window, state (SM-BIL-12), item counts, items[] | n/a | R-fin |
| ENT-BIL-29 | Order | id, buyer, items (module, product_ref, price), state, invoice_id, fulfillment_state | BillingAccount | R-fin |

## EMP

Source: [02_MODULES/EMP_Employer_Organisation_Teams_Brand.md](../02_MODULES/EMP_Employer_Organisation_Teams_Brand.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-EMP-01 | Organisation | org id, legal name, display name, type (employer, agency, institution), state, parent id, domain list, country | Members, jobs | Life + 7 years minimal record |
| ENT-EMP-02 | Verification case | org, evidence refs (encrypted), checks, decision, reviewer, dates | Organisation | 12 months after decision |
| ENT-EMP-03 | Company profile and version | slug, fields, media refs, version no., moderation state | Organisation | Life of org |
| ENT-EMP-04 | Claim and dispute | company profile, claimant, evidence, state | Profile | 24 months |
| ENT-EMP-05 | Membership and invitation | org, user, email, role ids, state, verification state, exception expiry | Organisation, user | Life + 7 years audit |
| ENT-EMP-06 | Seat assignment | org, member, seat type, assigned at | Membership | Life of membership |
| ENT-EMP-07 | Role | org, name, permissions, scope, built-in flag | Members | Life of org |
| ENT-EMP-08 | Structure item | type (department, location, cost centre), hierarchy, codes, address, zone | Organisation | Life of org |
| ENT-EMP-09 | Approval policy version | object type, rules, steps, version | Organisation | 7 years |
| ENT-EMP-10 | Organisation relationship | parent, child, inheritance, sharing mode | Organisations | Life of relationship + 7 years |
| ENT-EMP-11 | Agency relationship | agency org, client org, scope, permissions, window, state | Organisations | 7 years |
| ENT-EMP-12 | Review (and interview experience) | company, relationship type, ratings, texts, anonymity, state, identity ref (encrypted, separate store) | Company | Public life + 24 months after removal |
| ENT-EMP-13 | Candidate experience rating | application ref (pseudonymous), ratings, comment, visibility | Application | 24 months, aggregates indefinitely |
| ENT-EMP-14 | Entitlement snapshot and usage | org, capability, limit, used, source version | BIL | 24 months |
| ENT-EMP-15 | DPA acceptance | org, version, signer, time, hash, IP | Organisation | 7 years after termination |
| ENT-EMP-16 | Webhook endpoint and delivery | url, events, secret ref, state, attempts | Organisation | Deliveries 30 days |
| ENT-EMP-17 | Connector and API key | provider, scopes, secret ref (vault), key hash, expiry, last used | Organisation | Until revoked + 12 months log |
| ENT-EMP-18 | SSO and SCIM configuration | protocol, metadata, group mapping, enforcement, token hash | Organisation | Life of org |
| ENT-EMP-19 | Employer audit entry | actor, action, object, before, after, hash | Organisation | 7 years |
| ENT-EMP-20 | Sanction and appeal | org, level, reason categories, dates, appeal, decision | Organisation | 7 years |
| ENT-EMP-21 | Brand content item | type, media refs, consent refs, state, schedule | Organisation | Life of org |
| ENT-EMP-22 | Careers page configuration | theme, sections, custom domain, verification state | Organisation | Life of org |
| ENT-EMP-23 | Notification preference | member, event class, channels, frequency, delegate | Member | Life of membership |
| ENT-EMP-24 | Culture survey response | company, relationship type (employee current, employee former, interviewee), survey version, answers by item (1 to 5), submitted at, identity ref (encrypted, separate store) | Company | Detail 24 months; aggregates indefinitely |

## ENT

Source: [02_MODULES/ENT_Enterprise_Talent_Internal_Mobility.md](../02_MODULES/ENT_Enterprise_Talent_Internal_Mobility.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-ENT-01 | EnterpriseWorkspace | tenantId, orgId, state, residency, terms version, policies | 1:N members, postings | Business; per contract |
| ENT-ENT-02 | EnterpriseMember | memberId, tenantId, personId?, externalId, state, orgUnitId, managerMemberId, jobProfileId, country | N:1 Workspace; optional link to person | Enterprise record; purge per `BR-ENT-022` |
| ENT-ENT-03 | SSOConnection | protocol, domains, certificate/secret ref, mappings, enforcement | N:1 Workspace | While active |
| ENT-ENT-04 | ScimConnection and ProvisioningLog | tokenHash, group mappings; log rows | N:1 Workspace | Log 24 months |
| ENT-ENT-05 | HrisConnection and SyncRun | connector, allow-listed fields, schedule; run counts | N:1 Workspace | Runs 12 months |
| ENT-ENT-06 | OrgUnit | unitId, parentId, name, country | N:1 Workspace | Synced; current + 24 months history |
| ENT-ENT-07 | JobProfile | profileId, family, level, roleId (`MKT`), requiredSkills, version | N:1 Workspace | Business; versioned |
| ENT-ENT-08 | SkillInventoryEntry | memberId, skillId, proficiency, state, evidenceRef?, visibility, endorsedBy? | N:1 Member | Personal; purge per `BR-ENT-022` |
| ENT-ENT-09 | InternalPosting | postingId, profileId, state, visibility, eligibility rules, closing date | 1:N applications | Business 24 months |
| ENT-ENT-10 | InternalApplication | applicationId, postingId, memberId, state, feedback, releaseDate | N:1 Posting | Business 24 months; applicant content deleted at purge |
| ENT-ENT-11 | MobilityPreference | memberId, openness, interests, audiences | 1:1 Member | Personal; purge |
| ENT-ENT-12 | InternalGig and Assignment | gigId, skills, duration, allocation, state, approvals | N:M members | Business 24 months |
| ENT-ENT-13 | LearningAssignment | assignmentId, memberId, contentRef, dueDate, state, evidence | N:1 Member | Per `BR-ENT-014` for mandatory; 24 months otherwise |
| ENT-ENT-14 | ComplianceRequirement | requirementId, content, audience rule, interval, grace, escalation, evidence type | 1:N assignments | Permanent with versions |
| ENT-ENT-15 | LearningRequest | requestId, memberId, offering, justification, state, approver | N:1 Member | 24 months |
| ENT-ENT-16 | TalentReviewCycle | cycleId, scope, reviewers, state | 1:N review notes | 7 years or policy |
| ENT-ENT-17 | SuccessionPlan | criticalRoleId, slate (member, readiness, rationale), reviewDate | N:1 Cycle | Policy; purged for departed members per `BR-ENT-022` |
| ENT-ENT-18 | ReviewNote | cycleId, memberId, readiness, interests, note, reviewerId | N:1 Cycle | As cycle |
| ENT-ENT-19 | DevelopmentPlan | planId, memberId, goal, actions, sharedWithManager | N:1 Member | Personal; purge |
| ENT-ENT-20 | AccessLog | logId, actorRole, actorId, memberId, dataClass, purposeCode, at | N:1 Member | 24 months, append-only |
| ENT-ENT-21 | EnterprisePolicy | key, value, scope (org, country), version | N:1 Workspace | Permanent with versions |
| ENT-ENT-22 | ExternalLearningRecord | memberId, source, course, completedAt, hours, score, label | N:1 Member | Per `BR-ENT-014` |
| ENT-ENT-23 | LinkConsent | memberId, personId, consentVersion, optional shares, state, at | N:1 Member | Append-only |
| ENT-ENT-24 | ReportExportJob | jobId, requesterId, dataset, level, purpose, state, expiresAt | N:1 Workspace | File 7 days; audit 24 months |

## EVD

Source: [02_MODULES/EVD_Evidence_Work_History_Credentials.md](../02_MODULES/EVD_Evidence_Work_History_Credentials.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-EVD-01 | EvidenceRecord | id, subjectRef, targetType (skill, experience, education, certification, project), targetId, rung, issuerClass, strengthLabel, freshness, weightSetVersion | 1:n artifacts, reviews, endorsements, verifications | Until erasure |
| ENT-EVD-02 | SkillClaim | id, subjectRef, canonicalSkillId, proficiencyClaimed, proficiencySupported, status | 1:1 EvidenceRecord | Until erasure |
| ENT-EVD-03 | EvidenceArtifact | id, evidenceId, type, assetId or url, description, hash, visibility, supersedes | n:1 EvidenceRecord | Until erasure; files per policy |
| ENT-EVD-04 | EvidenceEvent | id, evidenceId, type, sourceEventId, actorRef, at, details | n:1 EvidenceRecord (append-only) | Permanent, subject by opaque ref |
| ENT-EVD-05 | EvidenceReview | id, projectRef, reviewerRef, rubric, ratings, justification, conflictDeclaration | n:1 EvidenceRecord | Until erasure of either party |
| ENT-EVD-06 | WorkHistoryVerification | id, entryId, method, facts, state, verifierRef, expiresAt | n:1 EvidenceRecord; 1:n VerifierResponse | 7 years after resolution `[PROP]` or erasure |
| ENT-EVD-07 | VerifierResponse | id, verificationId, verifierName, verifierEmailHash, organizationId, role, answers, signedAt | n:1 WorkHistoryVerification | With verification |
| ENT-EVD-08 | Reference | id, subjectRef, refereeName, refereeEmailHash, relationship, answers, sharedScope, state | n:1 EvidenceRecord | Until erasure |
| ENT-EVD-09 | Endorsement | id, holderRef, endorserRef, skillClaimId, context, strength, weight, weightVersion, state | n:1 SkillClaim | Until erasure of either party |
| ENT-EVD-10 | Credential | id, subjectRef, issuerId, templateId, payload, hash, signature, validFrom, validUntil, status, renews | n:1 Issuer; 1:n StatusRecord | Permanent (verification); holder identity until erasure |
| ENT-EVD-11 | CredentialStatusRecord | id, credentialId, status, reasonCode, note, actorRef, at | n:1 Credential (append-only) | Permanent |
| ENT-EVD-12 | Issuer | id, legalName, domain, class, status, keys (id, publicKey, status), verifiedAt | 1:n Credential, CredentialTemplate | Permanent while credentials exist |
| ENT-EVD-13 | EvidenceShareLink | id, subjectRef, tokenHash, recipientScope, purpose, items, expiresAt, options, state | 1:n ShareAccessLog | 90 days after terminal state |
| ENT-EVD-14 | Dispute | id, targetType, targetId, openerRef, reason, description, state, decision, deadlines | n:1 target; 1:n parties | 7 years `[PROP]` or legal hold |
| ENT-EVD-15 | ImpactReport | id, trigger, dependents, status, createdAt | n:1 status change | 24 months |
| ENT-EVD-16 | ErasureSweepReport | id, subjectRefHash, stores, residuals, completedAt | none | Permanent, non-identifying |
| ENT-EVD-17 | CredentialTemplate | id, issuerId, name, criteria, skills, validity, status | n:1 Issuer | Permanent while credentials exist |
| ENT-EVD-18 | ShareAccessLog | id, linkId, viewerClass, viewerRef?, orgId?, items, at | n:1 ShareLink | 24 months then aggregate |
| ENT-EVD-19 | ExternalConnection | id, subjectRef, provider, scopes, tokenRef (encrypted), repos, lastSyncAt | n:1 holder | Until disconnect |
| ENT-EVD-20 | QualityScore | evidenceId, components, composite, label, weightSetVersion, at | 1:1 EvidenceRecord | Latest plus 12 months history |
| ENT-EVD-21 | VerifierDoNotContact | emailHash, createdAt | none | Until verifier removes |

## EVT

Source: [02_MODULES/EVT_Events_Hackathons_Community_Programmes.md](../02_MODULES/EVT_Events_Hackathons_Community_Programmes.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-EVT-01 | Event | id, type, title, summary, description, state, visibility, mode, startUtc, endUtc, timezone, venue, capacity, hostOrgId/hostUserId, materialVersion, seriesId?, refundPolicy, slug | 1:N sessions, registrations, tickets | Business record, 24 months then archived |
| ENT-EVT-02 | Session | id, eventId, track, title, startUtc, endUtc, room, speakerIds | N:1 Event; N:M speakers | With event |
| ENT-EVT-03 | Registration | id, eventId, userId, ticketTypeId, state, position?, offerExpiresAt?, refundSnapshot, createdAt | N:1 Event, User; 1:N answers, check-ins | Personal: 24 months after event then anonymized |
| ENT-EVT-04 | RegistrationQuestion | id, eventId, type, text, required, options, version, hidden | N:1 Event | With event |
| ENT-EVT-05 | EventRole | eventId, userId, role (owner, co-host, speaker, moderator, judge, staff), status | N:1 Event | With event |
| ENT-EVT-06 | TicketType | id, eventId, name, priceMinor, currency, quantity, saleStart, saleEnd, audience; PromoCode child | N:1 Event | Financial record, per `BIL` policy |
| ENT-EVT-07 | QnaItem and Poll | id, eventId, authorId, text, anonymous, state, votes | N:1 Event | 12 months |
| ENT-EVT-08 | Sponsorship | id, eventId, orgId, tierName, status, content | N:1 Event, Org | With event |
| ENT-EVT-09 | Booth | id, eventId, employerOrgId, hall, state, staffIds, jobIds | N:1 Event | With event |
| ENT-EVT-10 | BoothShare | id, boothId, candidateId, scopeFields, expiresAt, withdrawnAt | N:1 Booth | Personal; expires 90 days after fair by default |
| ENT-EVT-11 | Hackathon | id, eventId, phases, tracks, criteria(weights), prizes, rulesVersion, teamMin, teamMax | 1:1 Event | With event |
| ENT-EVT-12 | Submission | id, teamId, title, links, state, snapshotAtDeadline | N:1 Team | With event |
| ENT-EVT-13 | ConsentLedger | id, userId, eventId, orgId, purpose, state, version, at | N:1 Event | Anonymized after retention |
| ENT-EVT-14 | Series | id, hostId, recurrence, programmeRules, instanceEventIds | 1:N Event | Business record |
| ENT-EVT-15 | RegistrationAnswer | registrationId, questionId, value | N:1 Registration | Personal; erased with registration |
| ENT-EVT-16 | Team | id, hackathonId, name, leaderId, memberIds, state, trackId | N:1 Hackathon | With event |
| ENT-EVT-17 | Score | id, submissionId, judgeId, criterionScores, finalized, normalized | N:1 Submission | With event; judge identity internal |
| ENT-EVT-18 | CheckIn | registrationId, sessionId?, method, at | N:1 Registration | Same as registration |
| ENT-EVT-19 | EventReport | id, targetType, targetId, reporterId, reason, status | N:1 Event; links `TSF` case | Per `TSF` |
| ENT-EVT-20 | CertificateRequest | id, registrationId or teamId, credentialId?, state | Links `EVD` credential | Per `EVD` |

## GIG

Source: [02_MODULES/GIG_Freelance_Contract_Project_Work.md](../02_MODULES/GIG_Freelance_Contract_Project_Work.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-GIG-01 | FreelancerProfile | user_id, state (SM-GIG-01), categories[], services[], availability, rate display | user | R-profile |
| ENT-GIG-02 | FreelancerEligibility | user_id, identity, payout, tax, country status, expiries | FreelancerProfile | R-contract |
| ENT-GIG-03 | ProjectListing | id, client_org_id, category, brief, deliverables[], budget, visibility, state (SM-GIG-02), nda flag | client | R-contract |
| ENT-GIG-04 | Invitation | id, listing_id, freelancer_id, message, state | Listing | R-short |
| ENT-GIG-05 | Proposal | id, listing_id, freelancer_id, cover, milestones[], total, state (SM-GIG-03) | Listing | R-contract |
| ENT-GIG-06 | Contract | id, listing_id, client_org_id, freelancer_id, currency, payment_mode, state (SM-GIG-04) | Proposal | R-contract |
| ENT-GIG-07 | ContractTerms | contract_id, version, sections, hash, accepted_by[] | Contract | R-contract |
| ENT-GIG-08 | Milestone | id, contract_id, title, amount_minor, due, criteria[], state (SM-GIG-05), revisions_used | Contract | R-contract |
| ENT-GIG-09 | Deliverable | milestone_id, files[], links[], notes, submitted_at, hash | Milestone | R-contract |
| ENT-GIG-10 | ChangeRequest | id, contract_id, diff, state (SM-GIG-06) | Contract | R-contract |
| ENT-GIG-11 | PaymentRecord | milestone_id, mode, order_ref, earning_ref, state | Milestone, BIL | R-contract |
| ENT-GIG-12 | TimeEntry (gated) | contract_id, date, minutes, description, state (SM-GIG-08) | Contract | R-contract |
| ENT-GIG-13 | Dispute | id, contract_id, milestone_id, issue, state (SM-GIG-07), decision, reviewers | Contract | R-contract |
| ENT-GIG-14 | GigReview | contract_id, rater, ratee, scores, text, published | Contract | R-profile |
| ENT-GIG-15 | TaxDocumentRef | user_id, form type, status, provider_ref, expires | FreelancerProfile | R-contract |
| ENT-GIG-16 | ComplianceFlag | subject, type (classification, sanctions, fraud, conduct), detail ref, state | user, contract | R-risk |
| ENT-GIG-17 | ReputationMetric | subject, window, metrics, badges | user | R-profile |
| ENT-GIG-18 | SavedSearch | user_id, query, frequency | user | R-profile |
| ENT-GIG-19 | NdaAcceptance and PortfolioPermission | contract_id, party, nda version, permission scope | Contract | R-contract |
| ENT-GIG-20 | HireConversion | contract_id, job_ref, application_ref, state | Contract | R-contract |
| ENT-GIG-21 | LearningProject | id, supervisor, partner, outcomes[], learners[], stipend, sign-off | INS, EMP | R-contract |

## IDN

Source: [02_MODULES/IDN_Identity_Authentication_Account.md](../02_MODULES/IDN_Identity_Authentication_Account.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-IDN-01 | Account | id, normalized email, email_verified_at, state, display name, locale, timezone, created_at, version | has many credentials, sessions, role grants | Until erasure; opaque subject ref survives in audit |
| ENT-IDN-02 | PasswordCredential | account_id, hash and parameters, changed_at, breach_recheck_at | belongs to Account | Until erasure or replacement |
| ENT-IDN-03 | OneTimeCode | id, account_id or email_hash, purpose, code_hash, expires_at, attempts, consumed_at | Account | 30 days after expiry |
| ENT-IDN-04 | ContactChannel | account_id, type (email_secondary, phone), value (encrypted), verified_at, status | Account | Until removal or erasure |
| ENT-IDN-05 | PasskeyCredential | credential_id, account_id, public_key, sign_count, transports, name, status, created_at, last_used_at | Account | Until removal |
| ENT-IDN-06 | MfaFactor | id, account_id, type (totp), secret (encrypted), status, last_used_step | Account | Until removal |
| ENT-IDN-07 | LoginAttempt | account_key_hash, ip_bucket, outcome, method, at | none | 30 days |
| ENT-IDN-08 | SessionFamily | id, account_id, state, reason, idle_expires_at, abs_expires_at, assurance, active_context, device_id, ua_label, ip_prefix, created_at, last_seen_at | Account, DeviceRecord | 90 days after end |
| ENT-IDN-09 | RefreshToken | id, family_id, generation, token_hash, issued_at, used_at | SessionFamily | With the family |
| ENT-IDN-10 | RecoveryCode | account_id, code_hash, consumed_at, set_id | Account | Until regeneration or erasure |
| ENT-IDN-11 | DeviceRecord | id, account_id, cookie_hash, ua_label, first_seen, last_seen, trusted_until | Account | 13 months since last seen |
| ENT-IDN-12 | SsoConnection | id, org_id, protocol, issuer, config (encrypted), domains, mode, status | Organization (EMP planned) | While org exists |
| ENT-IDN-13 | LinkedIdentity | id, account_id, provider, subject_id, email_at_link, linked_at, last_used_at | Account | Until unlink or erasure |
| ENT-IDN-14 | RoleGrant | id, account_id, role_code, scope_type, scope_id, granted_by, granted_at, expires_at, last_used_at, status | Account, Organization | Grant history permanent (opaque ref after erasure) |
| ENT-IDN-15 | Invitation | id, org_id, email_hash, role, token_hash, state, invited_by, expires_at | Organization | 90 days after terminal |
| ENT-IDN-16 | ImpersonationGrant | id, agent_id, subject_ref, scope, reason_code, ticket_id, approver_id, state, starts_at, ends_at | Account | Permanent audit |
| ENT-IDN-17 | SecurityEvent | id, subject_ref, actor_ref, event_type, outcome, device_label, region, at, hash_chain_ref | Account | Permanent, tamper-evident; subject mapping deleted on erasure |
| ENT-IDN-18 | AgeAttestation | account_id, region_rule, minimum_age, is_of_age, checked_at, policy_version | Account | Until erasure |
| ENT-IDN-19 | RecoveryRequest | id, account_id, state, release_at, token_hash, approved_by, completed_at | Account | 90 days after terminal |

## INS

Source: [02_MODULES/INS_Institutions_Managed_Learning.md](../02_MODULES/INS_Institutions_Managed_Learning.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-INS-01 | Institution | id, slug, legal name, display name, type, country, domains[], status (SM-INS-01), includes_minors, settings | has many staff, programs, batches | R-tenant |
| ENT-INS-02 | VerificationCase | id, institution_id, status, domain_proof, legal_proofs[], reviewer_id, decision, reason_code | belongs to Institution | R-audit |
| ENT-INS-03 | StaffGrant | id, institution_id, user_id, role, scope_type, scope_id, expires_at, status | Institution, user | R-audit |
| ENT-INS-04 | Department | id, institution_id, name, code, status | has many Program | R-tenant |
| ENT-INS-05 | Program | id, department_id, name, code, level, duration_terms, status | has many Batch | R-tenant |
| ENT-INS-06 | AcademicTerm | id, institution_id, name, start, end | referenced by Batch | R-tenant |
| ENT-INS-07 | Batch | id, program_id, term_id, name, code, owner_id, capacity, hard_cap, join_code_hash, status | has many Membership | R-tenant |
| ENT-INS-08 | StudentInvitation | id, institution_id, email, token_hash, expires_at, status, source (manual, import, sync) | Membership | R-short after resolution |
| ENT-INS-09 | StudentMembership | id, institution_id, user_id, identifier, program_id, batch_ids[], status (SM-INS-03), affiliation_verified, placement_tags[] | Institution, user | R-tenant |
| ENT-INS-10 | ImportBatch | id, institution_id, file_hash, state (SM-INS-02), counts, uploader_id | has many ImportRow | R-short (file), R-audit (report) |
| ENT-INS-11 | ImportRow | id, import_batch_id, row_number, row_hash, result, error_code, membership_id | ImportBatch | R-short |
| ENT-INS-12 | SeatAssignment | id, pool_ref, membership_id, state (SM-INS-04), assigned_at, grace_ends_at, valid_until | BIL seat pool (planned), Membership | R-tenant |
| ENT-INS-13 | CourseAssignment | id, batch_id, course_ref, path_ref, pool_ref, start, due, access_end, mandatory, auto_assign | Batch, LRN course | R-tenant |
| ENT-INS-14 | SeatPolicy | institution_id, low_threshold, expiry_warnings[], auto_assign_default, grace_days | Institution | R-tenant |
| ENT-INS-15 | TeachingAssignment | id, staff_grant_id, batch_id, course_ref, role, can_issue_certificates | StaffGrant, Batch | R-tenant |
| ENT-INS-16 | CertificateTemplate | id, institution_id, branding snapshot, signatory, validity_months, version | Institution; LRN certificate (planned) | R-tenant |
| ENT-INS-17 | ProgressSnapshot | membership_id, course_ref, completion_pct, last_active, assessment_summary, as_of | Membership | R-tenant |
| ENT-INS-18 | AtRiskFlag | id, membership_id, rule, signals (json), state, dismissed_until, raised_at | Membership | R-tenant |
| ENT-INS-19 | InterventionCase | id, membership_id, owner_id, state (SM-INS-07), reason, actions[], notes[] (visibility) | Membership | R-tenant (Restricted) |
| ENT-INS-20 | ShowcaseConsent | id, user_id, institution_id, scope, fields[], notice_version, granted_at, revoked_at | Membership | R-audit |
| ENT-INS-21 | EmployerPartnership | id, institution_id, employer_org_ref, contact, status, notes | Institution, EMP org | R-tenant |
| ENT-INS-22 | PlacementDrive | id, institution_id, partnership_id, roles[], eligibility (allowlist json), rounds[], dates, state (SM-INS-05) | Institution, EmployerPartnership | R-tenant |
| ENT-INS-23 | PlacementOutcome | id, membership_id, drive_id?, employer, role, type, date, comp_minor, currency, state (SM-INS-10) | Membership, Drive | R-tenant |
| ENT-INS-24 | ReportRun | id, institution_id, template, params, query_version, as_of, artifact_ref, schedule | Institution | R-audit |
| ENT-INS-25 | GraduationTransition | id, membership_id, batch_id, state (SM-INS-09), choices, retained_summary | Membership | R-audit |
| ENT-INS-26 | AlumniSurvey | id, institution_id, wave, questions[], responses[] (anonymous flag) | Institution | R-tenant |
| ENT-INS-27 | DriveApplication | id, drive_id, membership_id, state (SM-INS-06), consent_id, round_results[] | Drive, Membership, ShowcaseConsent | R-tenant |
| ENT-INS-28 | GuardianConsent | id, membership_id, guardian_email_hash, purposes[], state (SM-INS-08), method, granted_at | Membership | R-audit |
| ENT-INS-29 | DisclosureLogEntry | id, institution_id, subject_user_id, category, recipient, basis, actor, at | Institution | R-audit (append-only) |
| ENT-INS-30 | IntegrationConnection | id, institution_id, kind (sso, lti, sync), config (secrets by reference), status, last_run | Institution | R-tenant |
| ENT-INS-31 | OffboardingRequest | id, institution_id, state, export_refs[], purge_certificate_ref, hold_flags | Institution | R-audit |
| ENT-INS-32 | FundingListing | id, providerRef, providerKind (institution, employer, external), type, title, description, amount min and max, currency, eligibility (structured), deadline, applyUrl, visibility (public, institution), state (draft, in_review, published, archived, withdrawn) | Optional Institution; provider organization | 24 months after deadline |
| ENT-INS-33 | FundingTracker | id, user_id, listing_id, status (interested, applied, awarded, declined), remind_at, notes | Belongs to user and listing | ACCT |

## INT

Source: [02_MODULES/INT_Interviews_Scheduling.md](../02_MODULES/INT_Interviews_Scheduling.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-INT-01 | Interview plan | plan id, job or family, version | Rounds | Life of job + 24 months |
| ENT-INT-02 | Plan round | order, type, duration, roles, kit, scorecard template, buffers | Plan | With plan |
| ENT-INT-03 | Interview kit | kit id, questions order, version | Questions | With org |
| ENT-INT-04 | Question | text, competency, signals, tags, status | Kit | With org |
| ENT-INT-05 | Interviewer profile | member id, qualifications, load caps, conflicts | EMP member | While member |
| ENT-INT-06 | Calendar connection | provider, calendars, encrypted token ref, state | Member | Until disconnected |
| ENT-INT-07 | Availability rule | hours, overrides, buffers, caps, zone | Member | While member |
| ENT-INT-08 | Interview | id, application id, round, state, start, end, version, mode | Application, plan | Per ATS retention |
| ENT-INT-09 | Interview participant | interview, member or candidate, role, attendance | Interview | With interview |
| ENT-INT-10 | Scheduling invitation | token hash, slots, expiry, state, negotiation rounds | Interview | 90 days after expiry |
| ENT-INT-11 | Reminder | interview, recipient, offset, status | Interview | 90 days |
| ENT-INT-12 | Room session | room id, window, join log | Interview | 12 months metadata |
| ENT-INT-13 | Consent record | subject, type (recording, transcript, artifact), text version, decision, time | Interview | Life of artifacts + 24 months |
| ENT-INT-14 | Recording | storage ref (encrypted), duration, state, retention date | Interview | 30 to 90 days |
| ENT-INT-15 | Transcript and AI summary | segments, confidence, model version, summary | Recording | Same as recording |
| ENT-INT-16 | Live note and marker | author, question id, text, timestamp | Interview | Per ATS retention |
| ENT-INT-17 | Async template | questions, limits, version | Plan round | With plan |
| ENT-INT-18 | Async response and review | media refs, state, reviewer ratings | Async invitation | Same as recording |
| ENT-INT-19 | Feedback request | interview, assignee, due, state | Scorecard (ATS) | 12 months |
| ENT-INT-20 | No-show record | interview, party, reason, decision | Interview | Per ATS retention |
| ENT-INT-21 | Accommodation request | needs, operational adjustments, state | Interview | Interview + 30 days |
| ENT-INT-22 | Collaboration artifact | code and whiteboard snapshots, consent ref | Interview | With recording |

## JOB

Source: [02_MODULES/JOB_Job_Marketplace_Candidate_Applications.md](../02_MODULES/JOB_Job_Marketplace_Candidate_Applications.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-JOB-01 | Listing projection | listing id, posting id (ATS), org id, title, location structured, work mode, pay min/max/currency/period, skills, publish date, original publish date, deadline, status, freshness state, source (native/imported) | From ATS posting; has many applications | Life of posting + 24 months |
| ENT-JOB-02 | Saved job | candidate id, listing id, note, folder, saved at | Candidate, listing | Until deleted |
| ENT-JOB-03 | Hidden item | candidate id, target type (job/company), target id, reason | Candidate | Until deleted |
| ENT-JOB-04 | Job report | report id, listing id, reporter id, reason, details, status, outcome | Listing, TSF case (planned) | 12 months after resolution |
| ENT-JOB-05 | Saved search | candidate id, query object, name, frequency, channels, state, last evaluated at | Candidate; has many alert deliveries | Until deleted |
| ENT-JOB-06 | Alert delivery | search id, window, listing ids, channel, status, idempotency key | Saved search | 90 days |
| ENT-JOB-07 | Application | application id, candidate id, listing id, ATS stage id, status, submitted at, referral id, current snapshot version, idempotency key | Candidate, listing, versions, events | Per org retention (FR-ATS-044), candidate copy until deleted |
| ENT-JOB-08 | Application draft | draft id, candidate id, listing id, form definition version, answers, versions (10), state | Candidate, listing | 90 days idle |
| ENT-JOB-09 | Application answer | application id, version, question id, value, sensitive flag | Application | With application |
| ENT-JOB-10 | Application document version | application id, version, file id, type, scan status, extracted text ref (encrypted) | Application | With application |
| ENT-JOB-11 | Application status event | application id, from, to, actor type, reason category, occurred at, sequence | Application | With application, append-only |
| ENT-JOB-12 | Application feedback | application id, category, text, requested at, due at, rating | Application | With application |
| ENT-JOB-13 | Imported listing | source id, external id, raw payload hash, state, listing id | Listing | 12 months after removal |
| ENT-JOB-14 | External application | candidate id, url, company, title, status, notes, applied date, follow-up date | Candidate | Until deleted |
| ENT-JOB-15 | Company follow | candidate id, org id, preferences | Candidate, EMP org | Until deleted |
| ENT-JOB-16 | Job preference | candidate id, titles, pay floor, modes, locations, authorizations, open-to-work level | Candidate | Until deleted |
| ENT-JOB-17 | Blocked employer | candidate id, org id or domain | Candidate | Until deleted |
| ENT-JOB-18 | Listing fraud signal | listing id, signal type, weight, score, decision, decided by | Listing | 24 months |
| ENT-JOB-19 | Offer comparison | id, candidate id, platform offer refs[], self-entered offers[{employer, role, location, work mode, pay components, equity, benefits, start date, expiry}], priorities[], settings, updated at | Candidate; references ATS offers | Until deleted |
| ENT-JOB-20 | Negotiation worksheet | id, candidate id, offer ref, priorities[], asks[{term, ask, reason}], notes, outcome, updated at | Candidate; offer | Deleted with the offer record or on request |
| ENT-JOB-21 | Pre-start pack | id, application id, offer id, template ref, sections[] (welcome, agenda, team, checklist, learning link), state (draft, published, closed, withdrawn), published at, closes at; item responses[{item id, state, answer, file id, completed at}] | Application, offer | Closed pack: 12 months; files 30 days after withdrawal |

## LRN

Source: [02_MODULES/LRN_Learning_Course_Experience.md](../02_MODULES/LRN_Learning_Course_Experience.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-LRN-01 | CatalogEntry | courseId, versionId, slug, title, summary, categoryIds, tags, level, language, subtitleLanguages, durationMinutes, skills[], priceRef, entitlementKinds, ratingAvg, ratingCount, accessibilityFlags, state, updatedAt | Projection of STU course version; 1..n TaxonomyNode | PUBLIC |
| ENT-LRN-02 | TaxonomyNode | id, kind (category, tag), name, slug, parentId, state, aliases[], redirectFrom[] | Parent-child; used by CatalogEntry | PUBLIC |
| ENT-LRN-03 | Enrollment | id, accountId, courseId, versionId, route (self, invite, plan, institution, paid), state, activatedAt, accessEndsAt, completedAt, completionPendingSignoff, certificateId, evidenceRef, assignmentId, cohortRunId, orderRef, restoredFrom | n LessonProgress, 1 Certificate, 0..1 CohortRun | ACCT; order refs TXN |
| ENT-LRN-04 | EnrollmentEvent | enrollmentId, from, to, trigger, actor, reason, at | Append-only history of Enrollment | CRED (history without personal data after erasure) |
| ENT-LRN-05 | LessonProgress | enrollmentId, lessonKey, status, watchedSegments, maxClientSeq, completedAt, ruleVersion | Belongs to Enrollment | ACCT |
| ENT-LRN-06 | PlaybackPosition | enrollmentId, lessonKey, positionSeconds, serverTime, clientSeq, deviceId | Belongs to Enrollment | ACCT |
| ENT-LRN-07 | OfflineLicense | id, enrollmentId, lessonKey, deviceId, state, issuedAt, expiresAt, revokedReason | Belongs to Enrollment | LOG90 after end |
| ENT-LRN-08 | AccessCode | id, courseId, type, codeHash, usesAllowed, usesCount, expiresAt, domainRestriction, createdBy | Redemptions per account | ACCT of creator; redemption log LOG90 |
| ENT-LRN-09 | Certificate | id, enrollmentId or pathEnrollmentId, type (course, program), version, state, payloadHash, nameUsed, issuedAt, expiresAt, revokedReason, supersededBy | 1 Enrollment | CRED |
| ENT-LRN-10 | LearningPath | id, version, slug, courseRefs[], sequenced, capstone, programRule, state | Many courses | PUBLIC |
| ENT-LRN-11 | PathEnrollment | id, accountId, pathId, pathVersion, state, progressCache | n Enrollment | ACCT |
| ENT-LRN-12 | LearningPlan | id, accountId, items[{targetType, targetId, order, targetDate, status}], sharedWith | Items to catalog | ACCT |
| ENT-LRN-13 | LearningGoal | id, accountId, goalRef, weeklyCommitmentMinutes, days, state | Optional link to plan | ACCT |
| ENT-LRN-14 | StreakRecord | accountId, current, longest, lastActiveDate, freezeUsedWeek, timezone | One per account | ACCT |
| ENT-LRN-15 | Note | id, accountId, enrollmentId, lessonKey, type (note, highlight, flashcard), position, body, versionHistory | Belongs to Enrollment | ACCT |
| ENT-LRN-16 | Bookmark | id, accountId, enrollmentId, lessonKey, position, label | Belongs to Enrollment | ACCT |
| ENT-LRN-17 | DiscussionThread and Post | id, courseId, cohortRunId, lessonKey, kind (qa, forum), title, state, authorId, anonymousToPeers, acceptedPostId, posts[] | Course | ACCT content becomes "Former learner" on erasure |
| ENT-LRN-18 | SavedItem | accountId, targetType, targetId, savedAt, priceAtSave | Catalog | ACCT |
| ENT-LRN-19 | Review | id, accountId, courseId, versionRange, rating, subRatings, title, body, displayMode, state, instructorReply, history | Enrollment | ACCT content; aggregate AGG |
| ENT-LRN-20 | Submission | id, enrollmentId, assignmentId, revision, content, files[], state, submittedAt, late, grade, rubricScores, feedback | Enrollment | ACCT; grade record CRED if evidence minted |
| ENT-LRN-21 | PeerReview | id, submissionId, reviewerEnrollmentId, scores, comments, state, helpful | Submission | ACCT |
| ENT-LRN-22 | LiveAttendance | sessionId, enrollmentId, state, joinedAt, leftAt, presenceSeconds | Session (STU) | LOG90 after grading period |
| ENT-LRN-23 | CohortRun | id, courseId, start, end, enrollOpen, enrollClose, capacity, waitlist[], timezone, graceDays | Enrollments | ACCT-free (course data) |
| ENT-LRN-24 | Achievement | accountId, type, awardedAt, sourceEvent, revokedAt | REP (planned) | ACCT |
| ENT-LRN-25 | RecommendationImpression | accountId, itemId, reason, shownAt, action | Feedback loop | LOG90 |
| ENT-LRN-26 | StudyGroup | id, name, courseId or pathId, ownerId, members[{accountId, shares[]}], state | Course | ACCT |
| ENT-LRN-27 | ContentReport | id, reporterId, targetType, targetId, lessonKey, time, category, note, diagnostics, state, outcome | Course, TSF case | ACCT; outcome kept AGG |
| ENT-LRN-28 | GradeRecord | enrollmentId, itemRef, weight, rawScore, penalties, finalScore, override{by, reason}, at | Enrollment | ACCT |
| ENT-LRN-29 | RefundRequest | id, enrollmentId, orderRef, reason, eligibility, state, decidedBy, decidedAt | Enrollment, BIL order | TXN |
| ENT-LRN-30 | PlaybackSession | id, accountId, enrollmentId, lessonKey, deviceSessionId, state, startedAt, lastSeenAt | Enrollment | LOG90 |
| ENT-LRN-31 | NudgeSchedule | accountId, type, lastSentAt, weekCount, quietHours, calendarFeedSecretHash | Account | ACCT |
| ENT-LRN-32 | IndustryHub | id, slug, industryRef, name, description, state (hidden, public), stewardIds[], skillSetRef, activeContributorCount, evaluatedAt | Links TaxonomyNode (industry tag) and a NET group | PUBLIC |
| ENT-LRN-33 | HubContribution | id, hubId, contributorId, kind (resource, pinned item), payload, affiliationDeclared, state (pending, approved, rejected, removed), decidedBy, decidedAt | Belongs to IndustryHub | ACCT while contributor exists; approved items kept as anonymous content on erasure |

## MEN

Source: [02_MODULES/MEN_Mentorship_Coaching_Career_Services.md](../02_MODULES/MEN_Mentorship_Coaching_Career_Services.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-MEN-01 | MentorProfile | user_id, type, expertise[], bio, categories[], languages[], rate cards, status (SM-MEN-01), level | user | R-rel |
| ENT-MEN-02 | MentorVerification | mentor_id, level, evidence refs, reviewer, expires_at | MentorProfile | R-safe |
| ENT-MEN-03 | AvailabilityRule | mentor_id, rrule, timezone, overrides, buffers, capacity | MentorProfile | R-rel |
| ENT-MEN-04 | MenteeIntake | user_id, goals[], situation, preferences, sharing fields | user | R-rel |
| ENT-MEN-05 | MentorshipRequest | id, mentee_id, mentor_id, snapshot, state (SM-MEN-02), expires_at | Intake | R-rel |
| ENT-MEN-06 | Mentorship | id, pair, mode (paid, free, program), agreement, state (SM-MEN-04) | Request or Pairing | R-rel |
| ENT-MEN-07 | Session | id, mentorship_id?, type, start_utc, tz, state (SM-MEN-03), order_ref, attendance[] | Mentorship, BIL order | R-rel |
| ENT-MEN-08 | SessionNote | session_id, author_id, visibility (private, shared), body | Session | R-rel |
| ENT-MEN-09 | SessionFeedback | session_id, rater_id, scores, text, published, reply | Session | R-rel |
| ENT-MEN-10 | Program | id, organizer (institution or employer), rules, dates, state (SM-MEN-05) | INS, EMP | R-rel |
| ENT-MEN-11 | ProgramEnrollment | program_id, user_id, role, application | Program | R-rel |
| ENT-MEN-12 | ProgramPairing | program_id, mentor_id, mentee_id, state (SM-MEN-06), reasons | Program | R-rel |
| ENT-MEN-13 | GoalPlan | mentorship_id, goals[], milestones[], actions[] | Mentorship | R-rel |
| ENT-MEN-14 | ServiceOffer | mentor_id, kind (resume review, mock, package), price, turnaround, credits | MentorProfile | R-rel |
| ENT-MEN-15 | ServiceOrder | offer_id, buyer_id, state (SM-MEN-07), artifacts, order_ref | ServiceOffer | R-rel |
| ENT-MEN-16 | SafeguardingReport | id, reporter, subject, category, state (SM-MEN-08), evidence_refs | Session, Mentor | R-safe |
| ENT-MEN-17 | MentorQualityMetric | mentor_id, window, rating, response time, reliability, flags | MentorProfile | R-rel |
| ENT-MEN-18 | ConflictDisclosure | mentor_id, employer, hiring_role, interests | MentorProfile | R-rel |
| ENT-MEN-19 | GroupSession | id, host_id, capacity, attendees[], waitlist[] | MentorProfile | R-rel |
| ENT-MEN-20 | ExpertCallRequest | id, requester_id, expert_id, question, state | MentorProfile | R-rel |
| ENT-MEN-21 | PolicyAcceptance | user_id, policy, version, at | user | R-safe |

## MKT

Source: [02_MODULES/MKT_Market_Intelligence_Career_Pathing.md](../02_MODULES/MKT_Market_Intelligence_Career_Pathing.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-MKT-01 | Skill | skillId (`SK-`), name, category, status, scaleId, successorId, version | N:M aliases, relationships | Permanent reference data |
| ENT-MKT-02 | SkillAlias | alias, skillId, contextRule | N:1 Skill | Permanent |
| ENT-MKT-03 | SkillRelationship | fromSkillId, toSkillId, type, strength, source (curated or computed) | Skill to Skill | Permanent; versioned |
| ENT-MKT-04 | TaxonomyVersion | versionId, state, changeList, approvers, publishedAt | 1:N changes | Permanent |
| ENT-MKT-05 | EmergingSkillCandidate | term, signals (by distinct source), state, firstSeen | N:1 resulting Skill | 2 years |
| ENT-MKT-06 | ExternalFrameworkMapping | skillId or roleId, framework, code, relation, releaseVersion | N:1 Skill/Role | With framework license |
| ENT-MKT-07 | Role | roleId (`RL-`), title, family, levels, status, successorId | 1:N requirements | Permanent reference |
| ENT-MKT-08 | RoleSkillRequirement | roleId, level, skillId, importance, proficiency | N:1 Role, Skill | Versioned with taxonomy |
| ENT-MKT-09 | DataSource | sourceId, type, license terms, allowed outputs, expiry, status | 1:N signals | Business record |
| ENT-MKT-10 | MarketSignal | signalId, type, skillIds, roleId, region, industry, sizeBand, period, sourcePseudonym | N:1 DataSource | 25 months |
| ENT-MKT-11 | DatasetSnapshot | snapshotId, kind, window, methodVersion, taxonomyVersion, sampleSize, computedAt, state, provenance | 1:N published cells | Permanent (immutable) |
| ENT-MKT-12 | SalaryReport | reportId, role, level, region, industry, sizeBand, amountMinor, currency, period, weight, state, contributorLink | Link to consent | Personal; deleted on withdrawal; reversible link kept only for withdrawal |
| ENT-MKT-13 | SalaryAggregate | snapshotId, cell key, percentiles, contributorCount, flags | N:1 Snapshot | Permanent (immutable) |
| ENT-MKT-14 | EquityReport and Aggregate | instrument, grantValue, vesting, stage; aggregate cells | As salary | As salary |
| ENT-MKT-15 | CareerTransition | fromRoleId, toRoleId, dates, timeInRole, salaryDeltaBand?, state, contributorLink | Link to consent | Personal; deleted on opt-out |
| ENT-MKT-16 | ProgressionBenchmark | fromRoleId, toRoleId, region, frequency, medianTime, interval, sample, snapshotId | N:1 Snapshot | Permanent (immutable) |
| ENT-MKT-17 | GapAnalysis | analysisId, userId, targetRole, level, taxonomyVersion, results | N:1 User | Personal; user-owned, deleted with account |
| ENT-MKT-18 | ActionPlanLink | planId, userId, itemType, itemRef, status | N:1 GapAnalysis | Personal |
| ENT-MKT-19 | Forecast | snapshotId, series, interval, modelVersion, backtest | N:1 Snapshot | Permanent |
| ENT-MKT-20 | SavedMarketView | viewId, ownerId or orgId, filters | N:1 Owner | Business |
| ENT-MKT-21 | ExportJob | jobId, requesterId, scope, state, expiresAt | N:1 User | 7 days file, audit 24 months |
| ENT-MKT-22 | ApiGrant | grantId, orgId, scopes, rateTier, keyHash, state | N:1 Org | Business |
| ENT-MKT-23 | ContributionConsent | userId, purpose, consentVersion, state, at | N:1 User | Append-only, anonymized after deletion |
| ENT-MKT-24 | Dispute | disputeId, filerId, targetRef, type, state | N:1 target | 24 months |
| ENT-MKT-25 | SuppressionPolicy | parameter, value, scope, decisionRecordId, version | Permanent audit | Permanent |
| ENT-MKT-26 | CompanySkillProfile | orgId, snapshotId, skillId, postingShare, postingCount, importance, trend, sampleSize, computedAt | N:1 DatasetSnapshot, org | Aggregate: permanent; detail 24 months |

## MSG

Source: [02_MODULES/MSG_Messaging_Realtime_Communication.md](../02_MODULES/MSG_Messaging_Realtime_Communication.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-MSG-01 | Conversation | id, type (direct, group, context), context_type, context_id, state, head_sequence | Participant, Message | Per `BR-MSG-016`, `BR-MSG-017` |
| ENT-MSG-02 | Participant | conversation_id, member, role, joined_at, left_at, state, labels | Conversation, Member | With conversation |
| ENT-MSG-03 | Message | id, conversation_id, sequence, sender, client_message_id, body, type (user, system, internal_note), state, reply_to | Conversation, Attachment | Per `BR-MSG-016` |
| ENT-MSG-04 | MessageRevision | message_id, revision, body, edited_at | Message | 90 days or hold |
| ENT-MSG-05 | Attachment | id, message_id, type, size, scan_state, storage_ref | Message | With message |
| ENT-MSG-06 | MessageRequest | id, sender, recipient, text, state, expires_at | Member x2 | 30 days after terminal |
| ENT-MSG-07 | OutreachMessage | id, sender, org, candidate, purpose, job_ref, state, credit_ref | Org, Member | 24 months after terminal [PROP] |
| ENT-MSG-08 | OutreachCreditLedger | id, org, user, type, amount, ref, at | Org | 7 years [PROP] |
| ENT-MSG-09 | MessagingPreference | member, who_can_message, outreach_mode, roles, locations, exclusions, quiet_hours | Member | Life of account |
| ENT-MSG-10 | ReadState | participant, last_read_sequence, draft | Participant | With conversation |
| ENT-MSG-11 | MessageReaction | message_id, member, emoji | Message | With message |
| ENT-MSG-12 | SavedReply | id, owner (member or org), title, text, variables, version | Member, Org | Life of owner |
| ENT-MSG-13 | Broadcast | id, sender, audience_ref, title, body, sent_at, recipient_count | Group, Course | 12 months |
| ENT-MSG-14 | DeliveryReceipt | message_id, participant, delivered_at, read_at | Message | With message |
| ENT-MSG-15 | MessagingNotificationPref | member, class, channels, previews | Member | Life of account |
| ENT-MSG-16 | SearchIndexEntry | message_id, member_scope, tokens | Message | Derived; purged within 5 minutes of delete |
| ENT-MSG-17 | ExportJob | id, member, scope, state, expires_at | Member | 7 days after ready |
| ENT-MSG-18 | RetentionPolicy | scope (member, org), months, effective_from | Org, Member | Permanent |
| ENT-MSG-19 | AccessAuditEntry | id, actor, basis, conversation_ref, at, approvers | Conversation | 3 years [PROP] |
| ENT-MSG-20 | PresenceSignal | member, state, at | Member | Ephemeral, 5 minutes |

## NET

Source: [02_MODULES/NET_Networking_Community_Referrals.md](../02_MODULES/NET_Networking_Community_Referrals.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-NET-01 | Connection | id, member_a, member_b (ordered), created_at, private_note_a/b, tags | Member x2 | Life of account; purged on deletion |
| ENT-NET-02 | ConnectionRequest | id, sender, recipient, note, state, expires_at, nudge_count | Member x2 | 12 months after terminal |
| ENT-NET-03 | Follow | follower, target_type, target_id, notify | Member, Org, Topic | Life of account |
| ENT-NET-04 | Block | blocker, blocked, created_at | Member x2 | Life of account plus retention window |
| ENT-NET-05 | Mute | member, target_type, target_id, expires_at | Member | Life of account |
| ENT-NET-06 | Post | id, author, text, audience, state, topics, client_post_id | Member, Group, PostVersion | 30 days after delete |
| ENT-NET-07 | PostVersion | post_id, version, text, edited_at | Post | 90 days or hold |
| ENT-NET-08 | Comment | id, post_id, parent_id, author, text, state | Post | With post |
| ENT-NET-09 | Reaction | target_type, target_id, member, kind | Post, Comment | With target |
| ENT-NET-10 | Repost and Bookmark | member, post_id, folder, created_at | Post | Life of account |
| ENT-NET-11 | Topic | id, slug, name, state, taxonomy_ref | Post, Follow | Permanent |
| ENT-NET-12 | Article and NewsletterIssue | id, author, title, body, versions, subscribers_count | Member | Life of account plus 30 days |
| ENT-NET-13 | FeedImpression | member, post_id, reason_codes, ranking_version, shown_at | Post, Member | 30 days |
| ENT-NET-14 | FeedPreference | member, muted_topics, snoozes, derived_interest_ref | Member | Life of account |
| ENT-NET-15 | Group | id, name, slug, type, rules, state, posting_permission | Member, Topic | Life of group plus 30 days |
| ENT-NET-16 | GroupMembership | group_id, member, role, state, answers | Group, Member | Life of group |
| ENT-NET-17 | Endorsement | giver, receiver, skill_ref, relationship | Member, Skill | Life of account |
| ENT-NET-18 | Recommendation | id, writer, recipient, text, state, version | Member | Life of account |
| ENT-NET-19 | IntroductionRequest | id, requester, introducer, target, purpose, state | Member x3 | 12 months after terminal |
| ENT-NET-20 | ReferralRequest | id, origin, candidate, referrer, job_ref, pitch, ask, state, attestation | Member, Job | 12 months after terminal; minimal after |
| ENT-NET-21 | ReferralOutcome | referral_id, application_ref, hired_at, attributed_referrer | ReferralRequest | Attribution window plus 12 months |
| ENT-NET-22 | ReferralReward | referral_id, policy_version, type, state, reference | ReferralRequest | 7 years if monetary record [PROP] |
| ENT-NET-23 | ReferralProgramme | org_id, enabled, categories, window, policy_version, terms | Organisation | Life of org |
| ENT-NET-24 | ContactHash | member, hash, expires_at, consent_ref | Member | 30 days |
| ENT-NET-25 | ProfileView | viewer_ref, owner, viewed_at, mode | Member | 90 days |
| ENT-NET-26 | NetworkPrivacySetting | member, settings_json, version | Member | Life of account |
| ENT-NET-27 | RankingConfig | id, version, signals, weights, author, approver, active_from | Admin | Permanent |

## NTF

Source: [02_MODULES/NTF_Notifications_Communication.md](../02_MODULES/NTF_Notifications_Communication.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-NTF-01 | NotificationRequest | id, template_key, recipient_ref, variables (redacted), idempotency_key, priority, created_at | Notification | 90 days |
| ENT-NTF-02 | Notification (in-app item) | id, recipient_ref, context, category, title, body, target_link, created_at, read_at, archived_at, snoozed_until, group_key, group_count, priority | Request, Recipient | read 180 days, unread 365 days, archived 30 days |
| ENT-NTF-03 | Delivery | id, notification_id, channel, state, decision_reason, attempts, release_at, ttl_at, provider_message_id, error_class, updated_at | Notification | 90 days detail, 24 months aggregated |
| ENT-NTF-04 | ChannelEndpoint | id, recipient_ref, type (push_web, push_mobile, sms), endpoint (encrypted), device_label, state, opt_in_at, wording_version | Recipient | Until removal or erasure |
| ENT-NTF-05 | NotificationPreference | recipient_ref, category, channel, enabled, digest_frequency, source, updated_at; quiet-hours fields | Recipient, Catalog | Until erasure |
| ENT-NTF-06 | SuppressionEntry | address_hash, channel, reason, since, expires_at, source_event | none | By reason; hash only |
| ENT-NTF-07 | Template and TemplateVersion | key, locale, channel, version, content, status, author, approver, checks | Catalog | Permanent |
| ENT-NTF-08 | DigestBatch | id, recipient_ref, window_start, status, item_count | Delivery | 90 days |
| ENT-NTF-09 | Broadcast | id, type, severity, audience_def, channels, start_at, end_at, state, approvals | Notification | 24 months |
| ENT-NTF-10 | AlertSubscription | id, subscriber_ref, kind, query_ref, frequency, channels, status, last_match_at | Recipient | Until delete or erasure |
| ENT-NTF-11 | Reminder | id, recipient_ref, template_key, fire_at_utc, local_time, zone, target_ref, state | Recipient | 30 days after fire |
| ENT-NTF-12 | ProviderEvent | provider, event_id, type, delivery_id, at, signature_ok | Delivery | 30 days |
| ENT-NTF-13 | CatalogEntry | key, class, channels, defaults, lane, ttl_hours, digest_eligible, groupable, throttle_group, sensitive_content, owner_module, status | Template | Permanent |
| ENT-NTF-14 | OrgRoutingRule | org_id, event, condition, recipients, channels, detail_mode | Organization | While the org exists |
| ENT-NTF-15 | AutomationRule | id, ownerId, name, trigger{key, params}, conditions[], actions[], state (active, paused, error), runLimitPerDay, createdAt, lastRunAt | N:1 user | Until deleted |
| ENT-NTF-16 | AutomationRun | id, ruleId, eventId, outcome (done, partial, failed, skipped), actionResults[], at | N:1 AutomationRule | 90 days |

## PLT

Source: [02_MODULES/PLT_Platform_API_Integrations_Media_Files.md](../02_MODULES/PLT_Platform_API_Integrations_Media_Files.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-PLT-01 | ApiClient | id, ownerType and id, name, type, redirectUris, scopes, status, publisherVerified, environment, reviewState | has ApiCredential, OAuthGrant, WebhookEndpoint | Life of app plus 2 years |
| ENT-PLT-02 | ApiCredential | id, clientId or ownerId, prefix, secretHash, scopes, ipAllowlist, expiresAt, lastUsedAt, status | ApiClient | 13 months after revoke or expiry |
| ENT-PLT-03 | OAuthGrant | id, userId, clientId, scopes, catalogVersion, authorizedAt, refreshFamilyId, status | ApiClient, user | Life of grant plus 13 months |
| ENT-PLT-04 | RateLimitPolicy | class, window, limit, burst, scope, failMode, planOverrides | tenant | Versioned config, 2 years |
| ENT-PLT-05 | RequestLog and UsageRecord | requestId, tenantId, principalId, route template, status, latencyMs, ts, rateLimitState, idempotencyKey | ApiClient | Metadata 30 days; aggregates 13 months |
| ENT-PLT-06 | IdempotencyRecord | principalId, route, key, fingerprint, status, responseRef, createdAt | principal | 14 days |
| ENT-PLT-07 | WebhookEndpoint | id, tenantId, url, apiVersion, eventTypes, secretRef, state, environment, createdBy | has WebhookDelivery | Life plus 13 months |
| ENT-PLT-08 | WebhookDelivery | id, endpointId, eventId, attempts[], state, responseSnippet, replayOf | WebhookEndpoint, OutboxEvent | 30 days |
| ENT-PLT-09 | IntegrationDefinition | id, category, adapterId, authType, scopes, dataRead, dataWritten, directions, planGates, status | has IntegrationConnection | Versioned, permanent in release history |
| ENT-PLT-10 | IntegrationConnection | id, tenantId or userId, definitionId, state, config, secretRefs, lastSuccessAt, health, consentSummaryVersion | IntegrationDefinition, SyncRun | Life plus 13 months |
| ENT-PLT-11 | VaultSecret | id, ownerRef, kind, ciphertext, keyVersion, rotatedAt, lastUsedAt | connections, endpoints | Deleted at disconnect; versions kept for overlap only |
| ENT-PLT-12 | SyncRun | id, connectionId, mode, startedAt, counts, errors, cursor, state | IntegrationConnection | 12 months |
| ENT-PLT-13 | StoredFile | id, ownerRef, tenantId, purpose, state, size, sniffedType, checksum, storageKey, retentionClass, legalHold, version | has ScanResult, MediaAsset | By retention class |
| ENT-PLT-14 | MediaAsset and Rendition | id, fileId, kind, state, profileVersion, renditions[], posterRef, captionsRef, durationMs | StoredFile | Life of content |
| ENT-PLT-15 | UploadSession | id, userId, purpose, declaredSize, parts, expiresAt, checksum | StoredFile | 24 hours |
| ENT-PLT-16 | ImportRun | id, tenantId, entityType, fileId, mapping, options, state, counts, reportRef, rollbackUntil | StoredFile | Report 12 months; source file 30 days |
| ENT-PLT-17 | ExportJob | id, requesterId, dataset, filters, format, state, fileId, expiresAt, manifestRef | StoredFile | Metadata 13 months; file 24 hours to 7 days |
| ENT-PLT-18 | BackgroundJob | id, kind, payload, status, attempts, maxAttempts, runAfter, leaseOwner, leaseExpiresAt, fencingToken, idempotencyKey, tenantId, lastError | JobSchedule | Succeeded 14 days; dead 30 days then archived metadata 13 months |
| ENT-PLT-19 | JobSchedule | id, kind, cron, timeZone, missedPolicy, overlapPolicy, paused, dryRunDefault, lastSlot | BackgroundJob | Versioned config |
| ENT-PLT-20 | OutboxEvent | id, type, version, tenantId, aggregateId, sequence, payload, createdAt, publishedAt | WebhookDelivery, consumers | 30 days; audit class to the audit store |
| ENT-PLT-21 | DeveloperAccount | userId, termsAcceptedAt, verifiedPublisher, status | ApiClient | Life plus 2 years |
| ENT-PLT-22 | SandboxTenant | id, developerId, seedProfile, createdAt, lastActiveAt | ApiClient | Deleted after 90 days inactivity |
| ENT-PLT-23 | ApiVersion | version, state, announcedAt, sunsetAt, migrationGuideRef | changelog | Permanent |
| ENT-PLT-24 | StorageQuota | ownerRef, limitBytes, usedBytes, reservedBytes, updatedAt | StoredFile, BIL entitlement | Life of owner |
| ENT-PLT-25 | RetentionPolicy | class, duration, trigger, legalBasisNote, version | StoredFile | Versioned config |
| ENT-PLT-26 | ExternalMediaProvider | id, domains, parserVersion, capabilities, status, allowlistScope | media references | Versioned config |
| ENT-PLT-27 | ScanResult | fileId, engine, signatureVersion, verdict, scannedAt, details | StoredFile | 13 months |

## PRF

Source: [02_MODULES/PRF_Profile_Resume_Portfolio.md](../02_MODULES/PRF_Profile_Resume_Portfolio.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-PRF-01 | Profile | id, accountId, state, fullName, preferredName, pronouns, headline, summary, locationId, timezone, avatarAssetId, bannerAssetId, completenessScore, searchEngineVisible, version | 1:1 account; 1:n sections | Account lifetime; erased with account |
| ENT-PRF-02 | ProfileExperience | id, profileId, title, companyText, organizationId?, employmentType, workMode, start, end?, description, skillIds, order, verificationRef? | n:1 Profile; 0..1 EVD work-history record | Account lifetime |
| ENT-PRF-03 | ProfileEducation | id, profileId, institutionText, institutionId?, degree, field, startYear, endYear, expected, grade, gradeHidden, verificationRef? | n:1 Profile | Account lifetime |
| ENT-PRF-04 | ProfileSkill | id, profileId, skillId, proficiency, years, pinned, order, claimRef | n:1 Profile; 1:1 EVD skill claim | Account lifetime |
| ENT-PRF-05 | ProfileLanguage | id, profileId, languageCode, level, modalities | n:1 Profile | Account lifetime |
| ENT-PRF-06 | ProfileLink | id, profileId, type, url, label, ownershipVerified, contactAudience | n:1 Profile | Account lifetime |
| ENT-PRF-07 | ProfileExtraEntry | id, profileId, type, typedFields (json), order, verificationRef? | n:1 Profile | Account lifetime |
| ENT-PRF-08 | SectionVisibility | profileId, sectionKey, visibility | n:1 Profile | Account lifetime |
| ENT-PRF-09 | ProfileSlug | slug, profileId, status (current, redirecting, quarantined), changedAt, releasedAt | n:1 Profile | Current for account lifetime; history 120 days |
| ENT-PRF-10 | ProfileVersion | id, profileId, version, snapshot, changedSections, createdAt | n:1 Profile | 12 months minimum, max 30 |
| ENT-PRF-11 | Resume | id, ownerId, name, templateVersionId, settings, isDefault, status (active, archived, deleted) | n:1 Profile; 1:n ResumeVersion | Account lifetime; soft delete 30 days |
| ENT-PRF-12 | ResumeVersion | id, resumeId, number, structure, overrides, createdBy (manual, export, application), createdAt | n:1 Resume | Until resume purge; versions used by applications kept as JOB copies |
| ENT-PRF-13 | ResumeTemplate | id, version, name, tags, atsSafe, definition, status (active, deprecated) | 1:n ResumeVersion | Permanent while referenced |
| ENT-PRF-14 | ResumeExport | id, resumeVersionId, format, options, assetId?, status, createdAt, deletedAt? | n:1 ResumeVersion | Row permanent (append-only); file 30 days |
| ENT-PRF-15 | ResumeShareLink | id, resumeId, tokenHash, expiresAt, options, passcodeHash?, status, viewCount, lastViewedAt | n:1 Resume | 90 days after terminal state |
| ENT-PRF-16 | PortfolioProject | id, profileId, title, summary, description, role, dates, urls, skillIds, collaborators, visibility, featured, state | n:1 Profile; 1:n PortfolioMedia | Account lifetime |
| ENT-PRF-17 | PortfolioMedia | id, projectId or profileId, kind, assetId or embedUrl, caption, alt, order | n:1 Project | With project |
| ENT-PRF-18 | Recommendation | id, recipientProfileId, authorAccountId, relationship, experienceRef?, text, state, requestedAt, submittedAt | n:1 Profile (recipient) | Until withdrawn, removed or either account erased |
| ENT-PRF-19 | OpenToWorkSetting | profileId, status, audience, titles, timing, expiresAt, discoverability, stealth | 1:1 Profile | Account lifetime |
| ENT-PRF-20 | CareerPreference | profileId, titles, industries, workModes, locations, relocation, salary, notice, workAuthorization, audiences | 1:1 Profile | Account lifetime; encrypted fields |
| ENT-PRF-21 | ProfileViewEvent | id, profileId, viewerAccountId?, viewerClass, source, viewedAt | n:1 Profile | 12 months then aggregates |
| ENT-PRF-22 | ProfileBlockRule | id, profileId, type (person, organization, domain), target, scope | n:1 Profile | Account lifetime |
| ENT-PRF-23 | ResumeParseJob | id, ownerId, fileHash, status, result, confidence, createdAt | n:1 account | 30 days |
| ENT-PRF-24 | ProfileImportJob | id, ownerId, source, status, diff, createdAt | n:1 account | 24 h raw file; 30 days metadata |

## PWA

Source: [02_MODULES/PWA_PWA_Offline_Mobile_Extension.md](../02_MODULES/PWA_PWA_Offline_Mobile_Extension.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-PWA-01 | PushSubscription | id, accountId, deviceId, endpoint, p256dh, auth, expiresAt, createdAt, lastUsedAt, status | DeviceRegistration | Credentials class; deleted on unsubscribe, logout, account deletion |
| ENT-PWA-02 | DeviceRegistration | deviceId, accountId, platform, browser, installState, swVersion, appVersion, lastSeenAt, name | PushSubscription, ExtensionPairing | 13 months after last seen |
| ENT-PWA-03 | ClientOutboxItem (device) | clientSeq, opType, schemaVersion, payload, idempotencyKey, baseEtag, state, attempts, createdAt, expiresAt | ClientDraft | Device only; 14 days; purged at logout |
| ENT-PWA-04 | ClientDraft (device) | draftId, kind, accountAlias, payload, baseEtag, idempotencyKey, createdAt, updatedAt | ClientOutboxItem | Device only; 14 days |
| ENT-PWA-05 | OfflinePolicyEntry | actionId, class (FO, RO, LD, QW, ON), seven contract fields, conflictPolicy, ttl | module actions | Versioned with the code (kept permanently in release history) |
| ENT-PWA-06 | ExtensionPairing | id, accountId, installId, browser, extensionVersion, scopes, createdAt, lastUsedAt, status, refreshTokenHash | DeviceRegistration | While active; metadata 13 months after revoke |
| ENT-PWA-07 | ExtensionConfigVersion | counter, signedPayload, minVersion, disabledAdapters, disabledFeatures, publishedBy, publishedAt | ADM config | 2 years |
| ENT-PWA-08 | ExtensionSiteAdapter | adapterId, domainPatterns, ruleVersion, status, lastVerifiedAt | ExtensionConfigVersion | Life of adapter plus 1 year |
| ENT-PWA-09 | WrapperDecisionRecord | id, quarter, triggerSnapshot, optionChosen, rationale, approvers, reviewDate | ADM approvals | 7 years |
| ENT-PWA-10 | PwaTelemetryAggregate | metric, dimensions (platform, version, routeClass), period, value | ANL | 13 months |
| ENT-PWA-11 | AppVersionManifest | version, minSupported, requiredFrom, releasedAt | release pipeline | 2 years |
| ENT-PWA-12 | DraftCountHint | deviceId, accountId, count, updatedAt | DeviceRegistration | Deleted when count is 0 or after 30 days |

## REP

Source: [02_MODULES/REP_Gamification_Reputation.md](../02_MODULES/REP_Gamification_Reputation.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-REP-01 | XpRule and RuleVersion | id, version, event_type, amount_fn, cap_group, effective_from, effective_to, description, status | Config version | Permanent |
| ENT-REP-02 | XpLedgerEntry | id, subject_ref, amount, rule_id, rule_version, reference_type, reference_id, kind, reason, occurred_at, posted_at, source_event_id | Subject, XpRule | Permanent with opaque ref; mapping deleted on erasure |
| ENT-REP-03 | XpBalance (projection) | subject_ref, xp_total, xp_week, xp_by_skill, level, as_of | Ledger | Rebuildable |
| ENT-REP-04 | LevelDefinition | version, level, threshold, name | Config version | Permanent |
| ENT-REP-05 | BadgeDefinition | id, version, name, issuer_class, criteria, expiry_policy, category, status, image_ref, alt_text | Issuer | Permanent |
| ENT-REP-06 | BadgeAward | subject_ref, definition_id, version, awarded_at, evidence_refs, expires_at, state, visibility, featured | Subject, Definition | Until erasure; revocation history kept |
| ENT-REP-07 | Streak | subject_ref, cadence, current, longest, state, last_credit_period, protection_tokens | Subject | Until erasure |
| ENT-REP-08 | StreakProtectionAndVacation | subject_ref, kind, used_at, vacation_start, vacation_end | Streak | 12 months |
| ENT-REP-09 | Goal | id, subject_ref, type, target, period, progress, status | Subject | 12 months after end |
| ENT-REP-10 | LeaderboardSnapshot | board_id, scope, period, taken_at, rows (rank, subject_ref or alias, score) | Season, Cohort | 24 months; identity rows removed on erasure |
| ENT-REP-11 | LeaderboardPreference | subject_ref, mode (name, alias, excluded), alias, show_level | Subject | Until erasure |
| ENT-REP-12 | ReputationSignal | id, subject_ref, context, domain, type_id, source_ref, source_class, value, occurred_at, evidence_ref, weight_components, status | Subject | 36 months or until source erasure |
| ENT-REP-13 | ReputationScore | subject_ref, context, domain, score, label, confidence, as_of, config_version, input_hash | Subject | History 24 months |
| ENT-REP-14 | ReputationConfig | version, weights, half_life, thresholds, min_sources, status | Config | Permanent |
| ENT-REP-15 | Recognition | id, giver_ref, recipient_ref, type, target_ref, note, created_at, hidden | Subjects | 24 months |
| ENT-REP-16 | IntegrityFlagAndCase | flag id, rule_family, subject_ref, evidence_codes, decision, reviewers, appeal, closed_at | Subject | 12 months after closure |
| ENT-REP-17 | Season | id, name, start, end, boards, scoring, bands, state | Config | Permanent |
| ENT-REP-18 | GamificationPreference | subject_ref, intensity, data_choice, sub-toggles, reputation_opt_out | Subject | Until erasure |
| ENT-REP-19 | ShareCard | id, subject_ref, kind, fields, token_hash, created_at, revoked_at, views | Subject | Until revoke or erasure |
| ENT-REP-20 | FairnessReport and Action | id, period, findings, actions, owners, status | Config | 5 years aggregate |

## SET

Source: [02_MODULES/SET_Settings_Privacy_Consent.md](../02_MODULES/SET_Settings_Privacy_Consent.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-SET-01 | VisibilitySetting | subject_ref, field_key, audience, preset, updated_at, version | Subject | Until erasure |
| ENT-SET-02 | ConsentLedgerEntry | id, subject_ref, scope, text_version, grantee_type, grantee_id, target_type, target_id, field_set, action, expires_at, source, at | Subject, ConsentText | Permanent (opaque ref; mapping deleted on erasure) |
| ENT-SET-03 | ConsentCurrent | subject_ref, scope, grantee, target, state, expires_at, epoch | derived from ledger | Rebuildable |
| ENT-SET-04 | ConsentText | scope, version, locale, text, material, effective_at | catalog | Permanent |
| ENT-SET-05 | PolicyDocument and PolicyAcceptance | policy_id, version, locale, effective_at, material; acceptance (subject_ref, version, at, method) | Subject | Permanent (acceptance with opaque ref) |
| ENT-SET-06 | BlockedOrg | subject_ref, org_id or domain, at | Subject | Until erasure |
| ENT-SET-07 | DataRequest and Checkpoint | id, subject_ref, type, state, requested_at, deadline_at, verified_at, completed_at, outcome, receipt_ref; checkpoint (module, step, status, at) | Subject | 3 years after completion (metadata only) [PROP] |
| ENT-SET-08 | ExportArchive | request_id, object_key, size, sha256, expires_at, downloads | DataRequest | 7 days |
| ENT-SET-09 | LegalHold | id, subject_ref, reason_code, case_ref, placed_by, placed_at, lifted_at | Subject | Permanent (restricted) |
| ENT-SET-10 | AppGrant and ExternalConnection | id, subject_ref, app_or_provider, scopes, granted_at, last_used_at, status, token (encrypted) | Subject | Until revoke or erasure |
| ENT-SET-11 | PersonalApiToken | id, subject_ref, name, prefix, token_hash, scopes, created_at, expires_at, last_used_at, status | Subject | Until erasure |
| ENT-SET-12 | AccessLogEntry | subject_ref, accessor_org, accessor_class, purpose, resource_class, at | Subject | 24 months |
| ENT-SET-13 | ComplianceRuleSet | region, version, parameters, legal_reviewed, effective_at, approved_by | catalog | Permanent |
| ENT-SET-14 | RetentionPolicy | data_class, module, period, trigger, action, version, approved_by | catalog | Permanent |
| ENT-SET-15 | SettingChange | subject_ref, key, summary_old, summary_new, source, device_label, at | Subject | 12 months |
| ENT-SET-16 | ManagedLock | org_id, setting_key, value, reason, created_by, at | Organization | While org exists |
| ENT-SET-17 | UserPreference | subject_ref, key, value, scope (account/device), updated_at | Subject | Until erasure |
| ENT-SET-18 | ErasureTombstone and RetainedRecordRef | email_hash_salted, request_id, expires_at; store, category, legal_basis_note | DataRequest | 30 days; retained refs permanent |

## SRC

Source: [02_MODULES/SRC_Search_Discovery.md](../02_MODULES/SRC_Search_Discovery.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-SRC-01 | SearchDocument | entityType, entityId, version, fieldGroups (public, connections, recruiter, owner), audiencePolicy, state, indexedAt | derived from source entities | Derived; follows source |
| ENT-SRC-02 | SearchQueryLogEntry | id, userHash, entity, redactedQuery, filterKeys, resultCount, latency, clickedPosition, at | n:1 user hash | 90 days |
| ENT-SRC-03 | RecentSearch | id, userId, entity, query, filters, at | n:1 user | 90 days or until deleted |
| ENT-SRC-04 | SavedSearch | id, ownerId, kind (general, talent), entity, structuredQuery, name, frequency, state, lastSeenAt | n:1 user; 1:n alert deliveries | Until deleted or erased |
| ENT-SRC-05 | SearchAlertSubscription | id, savedSearchId, channels, quietHours, lastEvaluatedAt | 1:1 SavedSearch | With saved search |
| ENT-SRC-06 | AlertDelivery | id, subscriptionId, itemIds, sentAt, idempotencyKey | n:1 Subscription | 90 days |
| ENT-SRC-07 | SynonymSet | id, terms, type (equivalent, directional), scope, version, status | referenced by analyzers | Versioned permanent |
| ENT-SRC-08 | TaxonomySkill | id, canonicalName, slug, category, description, aliases, decayClass, status, version | 1:n relationships; referenced by PRF, EVD, JOB, LRN, ASM | Permanent |
| ENT-SRC-09 | SkillRelationship | id, fromSkillId, toSkillId, type, weight, source (manual, computed) | n:1 skills | Permanent |
| ENT-SRC-10 | RankingProfile | id, entity, version, weights, features, status, changelog | referenced by queries | Permanent history |
| ENT-SRC-11 | RelevanceJudgmentSet | id, entity, queries, labels, raters, version | used in evaluations | Permanent, no personal data |
| ENT-SRC-12 | IndexJob | id, entityType, kind (incremental, reindex, repair), state, counts, startedAt | n:1 IndexVersion | 90 days |
| ENT-SRC-13 | IndexVersion | id, entityType, schemaHash, state, validationReport, approvers | 1:n IndexJob | 7 days after retired; report permanent |
| ENT-SRC-14 | TalentSearchAuditEntry | id, recruiterId, orgId, parsedQuery, resultCount, viewedIds, exportedIds, at | n:1 org | 24 months |
| ENT-SRC-15 | FairnessAuditReport | id, scope, period, metrics, alerts, k | aggregate only | 36 months |
| ENT-SRC-16 | SearchAppearanceAggregate | profileId, week, count, openCount, topSkills | n:1 profile | 12 months |
| ENT-SRC-17 | PersonalizationProfile | userId, features, enabledSignals, updatedAt | 1:1 user | Until off or erased |
| ENT-SRC-18 | BlockedTerm | id, term, scope (suggest, index), reason | read by suggest pipeline | Permanent |
| ENT-SRC-19 | EmergingSkillCandidate | id, term, signalCount, firstSeen, sources, status | may become TaxonomySkill | 12 months |
| ENT-SRC-20 | SearchAbuseSignal | id, actorKey, type, severity, action, at | n:1 actor | 90 days |
| ENT-SRC-21 | PlaceRecord | id, name, hierarchy, coordinates, aliases | referenced by documents | Permanent |
| ENT-SRC-22 | SearchAnalyticsAggregate | metric, dimensions, period, value, k | aggregate | 24 months |
| ENT-SRC-23 | CandidateActivitySignal | candidateId, signalKind (contribution, learning_momentum, emerging_skill, community_standing, attestation), windowDays, value, evidenceRefs[], consentVersion, computedAt | n:1 candidate; derived from EVD, LRN, ASM and REP records | Derived; removed with consent withdrawal or evidence revocation |

## STU

Source: [02_MODULES/STU_Instructor_Studio_Content_Production.md](../02_MODULES/STU_Instructor_Studio_Content_Production.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-STU-01 | InstructorApplication | id, accountId, state, topics[], links[], sampleRef, declarations, decisionReasonCodes, submittedAt, decidedAt | 1 account | LEGAL for decision; materials {24 months} if rejected |
| ENT-STU-02 | InstructorProfile | accountId, handle, displayName, headline, bio, visibility map, verificationLevels, badgeScopes, state | 1 account; n CourseMember | ACCT |
| ENT-STU-03 | AgreementAcceptance | accountId, documentId, version, hash, acceptedAt, reauthResult, declarations[] | Account | LEGAL |
| ENT-STU-04 | PayoutProfileRef | accountId, bilProfileRef, state, lastChangedAt | BIL profile | TXN |
| ENT-STU-05 | Course | id, ownerType, ownerId, slug, state, currentLiveVersionId, workingVersionId, createdAt | n Version, n CourseMember | PUBLIC |
| ENT-STU-06 | CourseVersion | id, courseId, number, kind (structural, patch), state, ruleJson, skills[], changeNote, attestationId, checksSnapshot, publishedAt | Course; n Section | PUBLIC; AUDIT of transitions |
| ENT-STU-07 | Section | id, versionId, key, title, position, releaseRule | n Lesson | PUBLIC |
| ENT-STU-08 | Lesson | id, versionId, sectionId, lessonKey, type, title, position, flags (preview, optional, downloadable), body or mediaRef, completionRule, estimatedMinutes | Section; MediaAsset | PUBLIC |
| ENT-STU-09 | MediaAsset | id, ownerId, kind, sourceRef, checksum, state, durationMs, probe, providerRef, protectionLevel, deletedAt | n Rendition, n CaptionTrack | ACCT while referenced; renditions regenerable |
| ENT-STU-10 | MediaRendition | assetId, profile, codec, bitrate, resolution, manifestRef, validatedAt | Asset | Regenerable |
| ENT-STU-11 | CaptionTrack | assetId, language, kind (caption, transcript, description), autoGenerated, reviewed, vttRef, confidence | Asset | PUBLIC with asset |
| ENT-STU-12 | Resource | id, lessonId, name, fileRef, scanState, downloadable | Lesson | PUBLIC with version |
| ENT-STU-13 | QuizPlacement | lessonId, assessmentRef (ASM), weight, policyOverrides, snapshotVersion | Lesson; ASM assessment | PUBLIC |
| ENT-STU-14 | AssignmentConfig | lessonId, brief, submissionTypes, dueRule, latePolicy, revisions, rubricRef, gradingMode, aiPolicyText | Lesson; ASM rubric | PUBLIC |
| ENT-STU-15 | CourseMember | courseId, accountId, role, sharePercent, displayPublic, invitationState | Course; Account | ACCT; AUDIT |
| ENT-STU-16 | PriceSetting | courseId, mode, tier, regionBands, scheduledChange, effectiveFrom | Course | TXN |
| ENT-STU-17 | Coupon | id, courseId, type, codeOrHash, limits, window, state, redemptionCount | Course | TXN |
| ENT-STU-18 | EarningsStatement | memberId, period, lines[], closedAt | BIL ledger | TXN |
| ENT-STU-19 | PayoutRecord | id, memberId, amount, currency, state, runKey, providerRef | Statement | TXN |
| ENT-STU-20 | PublishReviewCase | id, versionId, state, reviewerIds, checklistResults, decision, reasons, sla, appeal | Version | LEGAL |
| ENT-STU-21 | QualityCheckResult | versionId, ruleVersion, findings[], runAt, dismissals[] | Version | LOG90 (latest per version kept) |
| ENT-STU-22 | ModerationAction | id, targetType, targetId, severity, action, policyRef, reason, actorId, appealState | Course or account | LEGAL |
| ENT-STU-23 | CopyrightCase | id, claimant, workDescription, targetRefs, state, notices, counterNotice, decisions | Course content | LEGAL |
| ENT-STU-24 | LocalizationTrack | versionId, language, scope, state (draft, machine, reviewed, outdated), sourceHash | Version | PUBLIC |
| ENT-STU-25 | LiveSessionPlan | id, courseId, runId, schedule, capacity, recordingFlag, providerRoomRef, state | Course | LOG90 after end; recording per policy |
| ENT-STU-26 | AnnouncementPost | id, courseId, audience, body, sentAt, stats | Course | ACCT |
| ENT-STU-27 | QualityScore | scopeId, components[], computedAt, inputs | Course or instructor | AGG private |
| ENT-STU-28 | DraftRevision | entityId, token, authorId, snapshotRef, at | Lesson or course | {90 days}, last 20 |
| ENT-STU-29 | RightsAttestation | id, versionId, ownerId, thirdPartyItems[], aiDisclosure, signedAt | Version | LEGAL |
| ENT-STU-30 | ImportJob | id, courseId, sourceHash, mapping, state, report | Course | LOG90 |
| ENT-STU-31 | GradingTask | id, submissionRef, graderId, leaseUntil, scores, state, releaseAt, disputes[] | LRN submission | ACCT of learner; AUDIT |

## TSF

Source: [02_MODULES/TSF_Trust_Safety_Moderation.md](../02_MODULES/TSF_Trust_Safety_Moderation.md)

| ID | Entity | Key attributes | Relationships | Retention |
| --- | --- | --- | --- | --- |
| ENT-TSF-01 | Report | id, object_ref, reason, sub_reason, reporter (nullable), source, priority, state, details | Case, EvidenceSnapshot | 24 months after closure |
| ENT-TSF-02 | EvidenceSnapshot | id, report_id, object_payload, context, hash, prev_hash, created_at | Report, EvidenceHold | Per `BR-TSF-032` |
| ENT-TSF-03 | ModerationCase | id, object_ref, state, priority, queue, assignee, policy_area, opened_at, sla_due | Report, Decision | 24 months after closure |
| ENT-TSF-04 | Decision | id, case_id, policy_id, policy_version, severity, matrix_version, outcome, rationale, reviewer, superseded_by | Case, EnforcementAction | 36 months |
| ENT-TSF-05 | ContentTypeRegistration | type, reasons, snapshot_adapter, default_queue, premod_flag | Policy | Permanent |
| ENT-TSF-06 | Policy | policy_id, title, area, owner | PolicyVersion | Permanent |
| ENT-TSF-07 | PolicyVersion | policy_id, version, text, examples, severity_map, effective_at, regions | Policy | Permanent |
| ENT-TSF-08 | EnforcementAction | id, decision_id, object_ref, action, executed_at, module_ack | Decision | 36 months |
| ENT-TSF-09 | Sanction | id, account_ref, rung, scope, start, end, strikes, state | Decision | 36 months |
| ENT-TSF-10 | StatementOfReasons | id, decision_id, recipient, fields, automated_flag, issued_at, appeal_deadline | Decision | 36 months |
| ENT-TSF-11 | Appeal | id, decision_id, appellant, text, evidence_refs, state, reviewer, outcome | Decision | 36 months |
| ENT-TSF-12 | LegalRequest | id, type, authority, jurisdiction, basis, deadline, state, disclosure_log | SAD | 7 years [PROP] |
| ENT-TSF-13 | DetectionSignal | id, source_module, object_ref, type, reason_code, score, detector_id, detector_version | Case | 12 months |
| ENT-TSF-14 | RiskCase (fraud) | id, subject_type (employer, job, credential, network), subject_ref, state, risk_features, notes | Case | 36 months |
| ENT-TSF-15 | TrustedFlagger | id, org, status, contacts, accuracy_by_quarter, api_key_ref | Report | Life of status plus 36 months |
| ENT-TSF-16 | EvidenceHold | id, case_id or legal_request_id, reason_code, placed_by, state, review_due | EvidenceSnapshot | Per `BR-TSF-032` |
| ENT-TSF-17 | QAReview | id, decision_id, qa_reviewer, verdict, error_type, feedback | Decision | 24 months |
| ENT-TSF-18 | WellbeingRecord | moderator, period, exposure_minutes, graphic_cases, breaks | Moderator | 12 months, confidential |
| ENT-TSF-19 | TransparencyReport and ComplianceItem | period, metrics, methodology, status; obligation, owner, evidence | Report | Permanent |
| ENT-TSF-20 | ModerationAuditEntry | id, actor, action, object, at, ip_hash | All | 7 years, append-only |
| ENT-TSF-21 | ReporterStanding | reporter, unfounded_count, state, window | Report | 12 months |
| ENT-TSF-22 | MacroTemplate | id, name, text, variables, version, approved_by | Decision | Permanent |
| ENT-TSF-23 | QueueConfig | queue, skills, languages, sla_by_priority | Case | Permanent |
| ENT-TSF-24 | EnforcementMatrix | version, rows (policy, severity, allowed_actions, reviewer_tier, quorum) | PolicyVersion | Permanent |
| ENT-TSF-25 | Restriction | id, sanction_id, account, capability_code, starts_at, ends_at | Sanction | With sanction |

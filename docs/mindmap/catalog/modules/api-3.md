# apps/api modules, part 3 of 6

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

Produced from `master/MASTER_PROJECT_GRAPH.json` at commit `e5c598a` by the former `catalog.py` generator (removed 2026-12-21); maintained by hand since. Back to the [feature catalog](../FEATURE_CATALOG.md). Other parts: [part 1](api-1.md), [part 2](api-2.md), [part 4](api-4.md), [part 5](api-5.md), [part 6](api-6.md).

| Module | ID |
| --- | --- |
| [api/evidence](#apievidence-mod-057) | MOD-057 |
| [api/feature-flags](#apifeature-flags-mod-054) | MOD-054 |
| [api/feedback](#apifeedback-mod-064) | MOD-064 |
| [api/files](#apifiles-mod-257) | MOD-257 |
| [api/gamification](#apigamification-mod-088) | MOD-088 |
| [api/goals](#apigoals-mod-259) | MOD-259 |
| [api/health](#apihealth-mod-052) | MOD-052 |
| [api/imports](#apiimports-mod-258) | MOD-258 |
| [api/internal](#apiinternal-mod-096) | MOD-096 |
| [api/interviews](#apiinterviews-mod-066) | MOD-066 |
| [api/job-templates](#apijob-templates-mod-061) | MOD-061 |

## api/evidence (MOD-057)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/evidence in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 7, MINOR 8, SUB 38, SMALL 40, TINY 11, NANO 44. **Status:** IMPLEMENTED 146, PARTIALLY_IMPLEMENTED 3. **Verification:** PATH_LEVEL 120, UNKNOWN 3, VERIFIED 18.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-053 no first-party web caller found; MIN-206 no first-party web caller found; MIN-207 no first-party web caller found; MIN-208 no first-party web caller found; MIN-056 no first-party web caller found; MIN-209 no first-party web caller found.

**Called from (web screens and components):** FEAT-162 Screen /dashboard, FEAT-167 Screen /jobs/:id, FEAT-187 Component CredentialsSection

### Module map (to minor features)

```mermaid
mindmap
  root((api/evidence))
    FEAT_012[FEAT-012 api/evidence]
      MIN_053[MIN-053 Read evidence/:id]
      MIN_206[MIN-206 Submit evidence]
    FEAT_016[FEAT-016 api/evidence/dispute]
      MIN_207[MIN-207 Submit evidence/:id/dispute]
    FEAT_013[FEAT-013 api/evidence/mine]
      MIN_055[MIN-055 Read evidence/mine]
    FEAT_017[FEAT-017 api/evidence/revoke]
      MIN_208[MIN-208 Submit evidence/:id/revoke]
    FEAT_014[FEAT-014 api/evidence/subject]
      MIN_056[MIN-056 Read evidence/subject/:subjectId]
    FEAT_015[FEAT-015 api/evidence/verify]
      MIN_209[MIN-209 Submit evidence/:id/verify]
    FEAT_018[FEAT-018 api/evidence/verify-public]
      MIN_054[MIN-054 Read evidence/:id/verify-public]
```

### FEAT-012 api/evidence

api/evidence

```mermaid
mindmap
  root((api/evidence))
    MIN_053[MIN-053 Read evidence/:id]
      SUB_192[SUB-192 Access control]
        NANO_210[NANO-210 Requires a signed-in session]
        NANO_211[NANO-211 Guard: canSeeEvidenceInternals]
        NANO_212[NANO-212 Guard: canViewProfile]
      SUB_193[SUB-193 Business rules]
        SML_122[SML-122 Rule evidenceSummaryForReviewers]
        SML_123[SML-123 Rule canSeeEvidenceInternals]
        SML_124[SML-124 Rule canViewProfile]
      SUB_194[SUB-194 Persistence]
      SUB_195[SUB-195 Responses]
        SML_125[SML-125 Success responses]
          NANO_213[NANO-213 HTTP 200]
        SML_126[SML-126 Failure branches]
          NANO_214[NANO-214 NOT_FOUND 404: Evidence with ID id not found.]
          NANO_215[NANO-215 FORBIDDEN 403: Access to this evidence is restricted...]
    MIN_206[MIN-206 Submit evidence]
      SUB_818[SUB-818 Access control]
        NANO_1215[NANO-1215 Requires a signed-in session]
      SUB_819[SUB-819 Request validation]
        SML_629[SML-629 CreateEvidenceInputSchema]
          TNY_249[TNY-249 Field type]
            NANO_1216[NANO-1216 type: one of: self_declaration, course_completion,...]
          TNY_250[TNY-250 Field title]
            NANO_1217[NANO-1217 title: minimum 3 characters]
            NANO_1218[NANO-1218 title: maximum 200 characters]
          TNY_251[TNY-251 Field description]
            NANO_1219[NANO-1219 description: maximum 5000 characters]
          TNY_252[TNY-252 Field source]
            NANO_1220[NANO-1220 source: maximum 500 characters]
          TNY_253[TNY-253 Field provenance]
            NANO_1221[NANO-1221 provenance: maximum 500 characters]
          TNY_254[TNY-254 Field recencyDate]
          TNY_255[TNY-255 Field skillIds]
            NANO_1222[NANO-1222 skillIds: optional]
      SUB_820[SUB-820 Business rules]
        SML_630[SML-630 Rule createEvidence]
      SUB_821[SUB-821 Persistence]
        SML_631[SML-631 Writes evidence]
        SML_632[SML-632 Writes evidence_skills]
      SUB_822[SUB-822 Responses]
        SML_633[SML-633 Success responses]
          NANO_1223[NANO-1223 HTTP 201]
        SML_634[SML-634 Failure branches]
          NANO_1224[NANO-1224 NOT_FOUND 404: Profile required before creating evi...]
          NANO_1225[NANO-1225 NOT_FOUND 404: Canonical skill skillId does not exi...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-012 | MAJOR | MOD-057 | api/evidence |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-053 | MINOR | FEAT-012 | Read evidence/:id | GET /api/v1/evidence/:id for any signed-in session; calls evidenceSummaryForReviewers, canSeeEvidenceInternals, canViewProfile; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/evidence/:id) | API-015, TEST-025, TEST-095, TEST-103, TEST-104, TEST-111 ... |
| SUB-192 | SUB | MIN-053 | Access control | Who may call GET /api/v1/evidence/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id) |  |
| NANO-210 | NANO | SUB-192 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id) | ROLE-001 |
| NANO-211 | NANO | SUB-192 | Guard: canSeeEvidenceInternals | Guard canSeeEvidenceInternals must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id) |  |
| NANO-212 | NANO | SUB-192 | Guard: canViewProfile | Guard canViewProfile must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id) |  |
| SUB-193 | SUB | MIN-053 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id) |  |
| SML-122 | SMALL | SUB-193 | Rule evidenceSummaryForReviewers | Calls evidenceSummaryForReviewers (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (evidenceSummaryForReviewers) | RULE-101 |
| SML-123 | SMALL | SUB-193 | Rule canSeeEvidenceInternals | Calls canSeeEvidenceInternals (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (canSeeEvidenceInternals) | RULE-102 |
| SML-124 | SMALL | SUB-193 | Rule canViewProfile | Calls canViewProfile (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/profile.ts (canViewProfile) | RULE-178 |
| SUB-194 | SUB | MIN-053 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id) |  |
| SUB-195 | SUB | MIN-053 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id) |  |
| SML-125 | SMALL | SUB-195 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id) |  |
| NANO-213 | NANO | SML-125 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id) |  |
| SML-126 | SMALL | SUB-195 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id) |  |
| NANO-214 | NANO | SML-126 | NOT_FOUND 404: Evidence with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Evidence with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-020 |
| NANO-215 | NANO | SML-126 | FORBIDDEN 403: Access to this evidence is restricted by profile privacy. | Throws DomainError(FORBIDDEN) "Access to this evidence is restricted by profile privacy." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-021 |
| MIN-206 | MINOR | FEAT-012 | Submit evidence | Evidence Endpoints (F-96, BR-149..155) POST /api/v1/evidence for any signed-in session; validates CreateEvidenceInputSchema; calls createEvidence; durable (PostgreSQL); writes evidence, evidence_skills; responds 201; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/evidence) | API-014, TEST-096, TEST-103, TEST-104, TEST-109, TEST-119 ... |
| SUB-818 | SUB | MIN-206 | Access control | Who may call POST /api/v1/evidence: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence) |  |
| NANO-1215 | NANO | SUB-818 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence) | ROLE-001 |
| SUB-819 | SUB | MIN-206 | Request validation | The request is parsed with CreateEvidenceInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence) |  |
| SML-629 | SMALL | SUB-819 | CreateEvidenceInputSchema | CreateEvidenceInputSchema: 7 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema) | SCH-008 |
| TNY-249 | TINY | SML-629 | Field type | type (enum, required): one of: self_declaration, course_completion, assessment, project, work_experience, contribution, employer_verification, institution_credential, external_verification | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.type) |  |
| NANO-1216 | NANO | TNY-249 | type: one of: self_declaration, course_completion, assessment, project, work_experience, contribution, employer_verification, institution_credential, external_verification | type one of: self_declaration, course_completion, assessment, project, work_experience, contribution, employer_verification, institution_credential, external_verification. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.type) |  |
| TNY-250 | TINY | SML-629 | Field title | title (string, required): minimum 3 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.title) |  |
| NANO-1217 | NANO | TNY-250 | title: minimum 3 characters | title minimum 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.title) |  |
| NANO-1218 | NANO | TNY-250 | title: maximum 200 characters | title maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.title) |  |
| TNY-251 | TINY | SML-629 | Field description | description (string, required): maximum 5000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.description) |  |
| NANO-1219 | NANO | TNY-251 | description: maximum 5000 characters | description maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.description) |  |
| TNY-252 | TINY | SML-629 | Field source | source (string, required): maximum 500 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.source) |  |
| NANO-1220 | NANO | TNY-252 | source: maximum 500 characters | source maximum 500 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.source) |  |
| TNY-253 | TINY | SML-629 | Field provenance | provenance (string, required): maximum 500 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.provenance) |  |
| NANO-1221 | NANO | TNY-253 | provenance: maximum 500 characters | provenance maximum 500 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.provenance) |  |
| TNY-254 | TINY | SML-629 | Field recencyDate | recencyDate (calendarDate(), required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.recencyDate) |  |
| TNY-255 | TINY | SML-629 | Field skillIds | skillIds (uniqueIdList(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.skillIds) |  |
| NANO-1222 | NANO | TNY-255 | skillIds: optional | skillIds optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateEvidenceInputSchema.skillIds) |  |
| SUB-820 | SUB | MIN-206 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence) |  |
| SML-630 | SMALL | SUB-820 | Rule createEvidence | Calls createEvidence (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (createEvidence) | RULE-095 |
| SUB-821 | SUB | MIN-206 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence) |  |
| SML-631 | SMALL | SUB-821 | Writes evidence | Writes table evidence (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (evidence) | DB-003 |
| SML-632 | SMALL | SUB-821 | Writes evidence_skills | Writes table evidence_skills (00002_evidence_skills_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00002_evidence_skills_schema.sql (evidence_skills) | DB-012 |
| SUB-822 | SUB | MIN-206 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence) |  |
| SML-633 | SMALL | SUB-822 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence) |  |
| NANO-1223 | NANO | SML-633 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence) |  |
| SML-634 | SMALL | SUB-822 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence) |  |
| NANO-1224 | NANO | SML-634 | NOT_FOUND 404: Profile required before creating evidence. | Throws DomainError(NOT_FOUND) "Profile required before creating evidence." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-018 |
| NANO-1225 | NANO | SML-634 | NOT_FOUND 404: Canonical skill ${skillId} does not exist (BR-144). | Throws DomainError(NOT_FOUND) "Canonical skill ${skillId} does not exist (BR-144)." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-019 |

### FEAT-016 api/evidence/dispute

api/evidence/dispute

```mermaid
mindmap
  root((api/evidence/dispute))
    MIN_207[MIN-207 Submit evidence/:id/dispute]
      SUB_823[SUB-823 Access control]
        NANO_1226[NANO-1226 Requires a signed-in session]
      SUB_824[SUB-824 Request validation]
        SML_635[SML-635 DisputeEvidenceInputSchema]
          TNY_256[TNY-256 Field reason]
            NANO_1227[NANO-1227 reason: minimum 5 characters]
            NANO_1228[NANO-1228 reason: maximum 1000 characters]
      SUB_825[SUB-825 Business rules]
        SML_636[SML-636 Rule disputeEvidence]
      SUB_826[SUB-826 Persistence]
        SML_637[SML-637 Writes evidence]
        SML_638[SML-638 Writes evidence_skills]
      SUB_827[SUB-827 Background work]
        SML_639[SML-639 Enqueue evidence.propagate - PARTIAL]
      SUB_828[SUB-828 Responses]
        SML_640[SML-640 Success responses]
          NANO_1229[NANO-1229 HTTP 200]
        SML_641[SML-641 Failure branches]
          NANO_1230[NANO-1230 NOT_FOUND 404: Evidence with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-016 | MAJOR | MOD-057 | api/evidence/dispute |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-207 | MINOR | FEAT-016 | Submit evidence/:id/dispute | POST /api/v1/evidence/:id/dispute for any signed-in session; validates DisputeEvidenceInputSchema; calls disputeEvidence; durable (PostgreSQL); writes evidence, evidence_skills; responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/evidence/:id/dispute) | API-019, TEST-103, TEST-104, TEST-181 |
| SUB-823 | SUB | MIN-207 | Access control | Who may call POST /api/v1/evidence/:id/dispute: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/dispute) |  |
| NANO-1226 | NANO | SUB-823 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/dispute) | ROLE-001 |
| SUB-824 | SUB | MIN-207 | Request validation | The request is parsed with DisputeEvidenceInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/dispute) |  |
| SML-635 | SMALL | SUB-824 | DisputeEvidenceInputSchema | DisputeEvidenceInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DisputeEvidenceInputSchema) | SCH-010 |
| TNY-256 | TINY | SML-635 | Field reason | reason (string, required): minimum 5 characters; maximum 1000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DisputeEvidenceInputSchema.reason) |  |
| NANO-1227 | NANO | TNY-256 | reason: minimum 5 characters | reason minimum 5 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DisputeEvidenceInputSchema.reason) |  |
| NANO-1228 | NANO | TNY-256 | reason: maximum 1000 characters | reason maximum 1000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DisputeEvidenceInputSchema.reason) |  |
| SUB-825 | SUB | MIN-207 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/dispute) |  |
| SML-636 | SMALL | SUB-825 | Rule disputeEvidence | Calls disputeEvidence (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (disputeEvidence) | RULE-098 |
| SUB-826 | SUB | MIN-207 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/dispute) |  |
| SML-637 | SMALL | SUB-826 | Writes evidence | Writes table evidence (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (evidence) | DB-003 |
| SML-638 | SMALL | SUB-826 | Writes evidence_skills | Writes table evidence_skills (00002_evidence_skills_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00002_evidence_skills_schema.sql (evidence_skills) | DB-012 |
| SUB-827 | SUB | MIN-207 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/dispute) |  |
| SML-639 | SMALL | SUB-827 | Enqueue evidence.propagate | Dispatches job:evidence.propagate; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-020 |
| SUB-828 | SUB | MIN-207 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/dispute) |  |
| SML-640 | SMALL | SUB-828 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/dispute) |  |
| NANO-1229 | NANO | SML-640 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/dispute) |  |
| SML-641 | SMALL | SUB-828 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/dispute) |  |
| NANO-1230 | NANO | SML-641 | NOT_FOUND 404: Evidence with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Evidence with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-020 |

### FEAT-013 api/evidence/mine

api/evidence/mine

```mermaid
mindmap
  root((api/evidence/mine))
    MIN_055[MIN-055 Read evidence/mine]
      SUB_200[SUB-200 Access control]
        NANO_219[NANO-219 Requires a signed-in session]
      SUB_201[SUB-201 Persistence]
      SUB_202[SUB-202 Responses]
        SML_130[SML-130 Success responses]
          NANO_220[NANO-220 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-013 | MAJOR | MOD-057 | api/evidence/mine |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-055 | MINOR | FEAT-013 | Read evidence/mine | The signed-in candidate's own evidence, newest first. GET /api/v1/evidence/mine for any signed-in session; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/evidence/mine) | API-016, TEST-103, TEST-104, TEST-111, TEST-142, TEST-176 ... |
| SUB-200 | SUB | MIN-055 | Access control | Who may call GET /api/v1/evidence/mine: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/mine) |  |
| NANO-219 | NANO | SUB-200 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/mine) | ROLE-001 |
| SUB-201 | SUB | MIN-055 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/mine) |  |
| SUB-202 | SUB | MIN-055 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/mine) |  |
| SML-130 | SMALL | SUB-202 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/mine) |  |
| NANO-220 | NANO | SML-130 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/mine) |  |

### FEAT-017 api/evidence/revoke

api/evidence/revoke

```mermaid
mindmap
  root((api/evidence/revoke))
    MIN_208[MIN-208 Submit evidence/:id/revoke]
      SUB_829[SUB-829 Access control]
        NANO_1231[NANO-1231 Requires a signed-in session]
      SUB_830[SUB-830 Request validation]
        SML_642[SML-642 RevokeEvidenceInputSchema]
          TNY_257[TNY-257 Field reason]
            NANO_1232[NANO-1232 reason: minimum 5 characters]
            NANO_1233[NANO-1233 reason: maximum 1000 characters]
      SUB_831[SUB-831 Business rules]
        SML_643[SML-643 Rule revokeEvidence]
      SUB_832[SUB-832 Persistence]
        SML_644[SML-644 Writes evidence]
        SML_645[SML-645 Writes evidence_skills]
      SUB_833[SUB-833 Background work]
        SML_646[SML-646 Enqueue evidence.propagate - PARTIAL]
      SUB_834[SUB-834 Responses]
        SML_647[SML-647 Success responses]
          NANO_1234[NANO-1234 HTTP 200]
        SML_648[SML-648 Failure branches]
          NANO_1235[NANO-1235 NOT_FOUND 404: Evidence with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-017 | MAJOR | MOD-057 | api/evidence/revoke |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-208 | MINOR | FEAT-017 | Submit evidence/:id/revoke | POST /api/v1/evidence/:id/revoke for any signed-in session; validates RevokeEvidenceInputSchema; calls revokeEvidence; durable (PostgreSQL); writes evidence, evidence_skills; responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/evidence/:id/revoke) | API-020, TEST-103, TEST-109, TEST-181, TEST-234, TEST-238 ... |
| SUB-829 | SUB | MIN-208 | Access control | Who may call POST /api/v1/evidence/:id/revoke: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/revoke) |  |
| NANO-1231 | NANO | SUB-829 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/revoke) | ROLE-001 |
| SUB-830 | SUB | MIN-208 | Request validation | The request is parsed with RevokeEvidenceInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/revoke) |  |
| SML-642 | SMALL | SUB-830 | RevokeEvidenceInputSchema | RevokeEvidenceInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RevokeEvidenceInputSchema) | SCH-011 |
| TNY-257 | TINY | SML-642 | Field reason | reason (string, required): minimum 5 characters; maximum 1000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RevokeEvidenceInputSchema.reason) |  |
| NANO-1232 | NANO | TNY-257 | reason: minimum 5 characters | reason minimum 5 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RevokeEvidenceInputSchema.reason) |  |
| NANO-1233 | NANO | TNY-257 | reason: maximum 1000 characters | reason maximum 1000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RevokeEvidenceInputSchema.reason) |  |
| SUB-831 | SUB | MIN-208 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/revoke) |  |
| SML-643 | SMALL | SUB-831 | Rule revokeEvidence | Calls revokeEvidence (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (revokeEvidence) | RULE-099 |
| SUB-832 | SUB | MIN-208 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/revoke) |  |
| SML-644 | SMALL | SUB-832 | Writes evidence | Writes table evidence (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (evidence) | DB-003 |
| SML-645 | SMALL | SUB-832 | Writes evidence_skills | Writes table evidence_skills (00002_evidence_skills_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00002_evidence_skills_schema.sql (evidence_skills) | DB-012 |
| SUB-833 | SUB | MIN-208 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/revoke) |  |
| SML-646 | SMALL | SUB-833 | Enqueue evidence.propagate | Dispatches job:evidence.propagate; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-020 |
| SUB-834 | SUB | MIN-208 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/revoke) |  |
| SML-647 | SMALL | SUB-834 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/revoke) |  |
| NANO-1234 | NANO | SML-647 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/revoke) |  |
| SML-648 | SMALL | SUB-834 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/revoke) |  |
| NANO-1235 | NANO | SML-648 | NOT_FOUND 404: Evidence with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Evidence with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-020 |

### FEAT-014 api/evidence/subject

api/evidence/subject

```mermaid
mindmap
  root((api/evidence/subject))
    MIN_056[MIN-056 Read evidence/subject/:subjectId]
      SUB_203[SUB-203 Access control]
        NANO_221[NANO-221 Requires a signed-in session]
        NANO_222[NANO-222 Guard: canSeeEvidenceInternals]
        NANO_223[NANO-223 Guard: canViewProfile]
      SUB_204[SUB-204 Business rules]
        SML_131[SML-131 Rule canSeeEvidenceInternals]
        SML_132[SML-132 Rule canViewProfile]
      SUB_205[SUB-205 Persistence]
      SUB_206[SUB-206 Responses]
        SML_133[SML-133 Success responses]
          NANO_224[NANO-224 HTTP 200]
        SML_134[SML-134 Failure branches]
          NANO_225[NANO-225 NOT_FOUND 404: Profile with ID subjectId not found.]
          NANO_226[NANO-226 FORBIDDEN 403: Access to evidence is restricted by s...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-014 | MAJOR | MOD-057 | api/evidence/subject |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-056 | MINOR | FEAT-014 | Read evidence/subject/:subjectId | GET /api/v1/evidence/subject/:subjectId for any signed-in session; calls canSeeEvidenceInternals, canViewProfile; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/evidence/subject/:subjectId) | API-017, TEST-094, TEST-096, TEST-104, TEST-145, TEST-279 |
| SUB-203 | SUB | MIN-056 | Access control | Who may call GET /api/v1/evidence/subject/:subjectId: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/subject/:subjectId) |  |
| NANO-221 | NANO | SUB-203 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/subject/:subjectId) | ROLE-001 |
| NANO-222 | NANO | SUB-203 | Guard: canSeeEvidenceInternals | Guard canSeeEvidenceInternals must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/subject/:subjectId) |  |
| NANO-223 | NANO | SUB-203 | Guard: canViewProfile | Guard canViewProfile must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/subject/:subjectId) |  |
| SUB-204 | SUB | MIN-056 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/subject/:subjectId) |  |
| SML-131 | SMALL | SUB-204 | Rule canSeeEvidenceInternals | Calls canSeeEvidenceInternals (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (canSeeEvidenceInternals) | RULE-102 |
| SML-132 | SMALL | SUB-204 | Rule canViewProfile | Calls canViewProfile (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/profile.ts (canViewProfile) | RULE-178 |
| SUB-205 | SUB | MIN-056 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/subject/:subjectId) |  |
| SUB-206 | SUB | MIN-056 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/subject/:subjectId) |  |
| SML-133 | SMALL | SUB-206 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/subject/:subjectId) |  |
| NANO-224 | NANO | SML-133 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/subject/:subjectId) |  |
| SML-134 | SMALL | SUB-206 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/subject/:subjectId) |  |
| NANO-225 | NANO | SML-134 | NOT_FOUND 404: Profile with ID ${subjectId} not found. | Throws DomainError(NOT_FOUND) "Profile with ID ${subjectId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-022 |
| NANO-226 | NANO | SML-134 | FORBIDDEN 403: Access to evidence is restricted by subject privacy settings. | Throws DomainError(FORBIDDEN) "Access to evidence is restricted by subject privacy settings." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-023 |

### FEAT-015 api/evidence/verify

api/evidence/verify

```mermaid
mindmap
  root((api/evidence/verify))
    MIN_209[MIN-209 Submit evidence/:id/verify]
      SUB_835[SUB-835 Access control]
        NANO_1236[NANO-1236 Requires a signed-in session]
      SUB_836[SUB-836 Request validation]
        SML_649[SML-649 VerifyEvidenceInputSchema]
          TNY_258[TNY-258 Field verificationLevel]
            NANO_1237[NANO-1237 verificationLevel: one of: peer_reviewed, instituti...]
          TNY_259[TNY-259 Field notes]
            NANO_1238[NANO-1238 notes: maximum 1000 characters]
            NANO_1239[NANO-1239 notes: optional]
      SUB_837[SUB-837 Business rules]
        SML_650[SML-650 Rule verifyEvidence]
      SUB_838[SUB-838 Persistence]
        SML_651[SML-651 Writes evidence]
        SML_652[SML-652 Writes evidence_skills]
      SUB_839[SUB-839 Background work]
        SML_653[SML-653 Enqueue evidence.propagate - PARTIAL]
      SUB_840[SUB-840 Responses]
        SML_654[SML-654 Success responses]
          NANO_1240[NANO-1240 HTTP 200]
        SML_655[SML-655 Failure branches]
          NANO_1241[NANO-1241 NOT_FOUND 404: Evidence with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-015 | MAJOR | MOD-057 | api/evidence/verify |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-209 | MINOR | FEAT-015 | Submit evidence/:id/verify | POST /api/v1/evidence/:id/verify for any signed-in session; validates VerifyEvidenceInputSchema; calls verifyEvidence; durable (PostgreSQL); writes evidence, evidence_skills; responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/evidence/:id/verify) | API-018, TEST-103, TEST-179, TEST-181, TEST-234, TEST-238 ... |
| SUB-835 | SUB | MIN-209 | Access control | Who may call POST /api/v1/evidence/:id/verify: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/verify) |  |
| NANO-1236 | NANO | SUB-835 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/verify) | ROLE-001 |
| SUB-836 | SUB | MIN-209 | Request validation | The request is parsed with VerifyEvidenceInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/verify) |  |
| SML-649 | SMALL | SUB-836 | VerifyEvidenceInputSchema | VerifyEvidenceInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyEvidenceInputSchema) | SCH-009 |
| TNY-258 | TINY | SML-649 | Field verificationLevel | verificationLevel (enum, required): one of: peer_reviewed, institution_verified, authority_verified | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyEvidenceInputSchema.verificationLevel) |  |
| NANO-1237 | NANO | TNY-258 | verificationLevel: one of: peer_reviewed, institution_verified, authority_verified | verificationLevel one of: peer_reviewed, institution_verified, authority_verified. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyEvidenceInputSchema.verificationLevel) |  |
| TNY-259 | TINY | SML-649 | Field notes | notes (string, optional): maximum 1000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyEvidenceInputSchema.notes) |  |
| NANO-1238 | NANO | TNY-259 | notes: maximum 1000 characters | notes maximum 1000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyEvidenceInputSchema.notes) |  |
| NANO-1239 | NANO | TNY-259 | notes: optional | notes optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyEvidenceInputSchema.notes) |  |
| SUB-837 | SUB | MIN-209 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/verify) |  |
| SML-650 | SMALL | SUB-837 | Rule verifyEvidence | Calls verifyEvidence (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (verifyEvidence) | RULE-097 |
| SUB-838 | SUB | MIN-209 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/verify) |  |
| SML-651 | SMALL | SUB-838 | Writes evidence | Writes table evidence (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (evidence) | DB-003 |
| SML-652 | SMALL | SUB-838 | Writes evidence_skills | Writes table evidence_skills (00002_evidence_skills_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00002_evidence_skills_schema.sql (evidence_skills) | DB-012 |
| SUB-839 | SUB | MIN-209 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/verify) |  |
| SML-653 | SMALL | SUB-839 | Enqueue evidence.propagate | Dispatches job:evidence.propagate; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-020 |
| SUB-840 | SUB | MIN-209 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/verify) |  |
| SML-654 | SMALL | SUB-840 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/verify) |  |
| NANO-1240 | NANO | SML-654 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/verify) |  |
| SML-655 | SMALL | SUB-840 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/evidence/:id/verify) |  |
| NANO-1241 | NANO | SML-655 | NOT_FOUND 404: Evidence with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Evidence with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-020 |

### FEAT-018 api/evidence/verify-public

api/evidence/verify-public

```mermaid
mindmap
  root((api/evidence/verify-public))
    MIN_054[MIN-054 Read evidence/:id/verify-public]
      SUB_196[SUB-196 Access control]
        NANO_216[NANO-216 Open to anonymous callers]
      SUB_197[SUB-197 Business rules]
        SML_127[SML-127 Rule generatePublicProof]
      SUB_198[SUB-198 Persistence]
      SUB_199[SUB-199 Responses]
        SML_128[SML-128 Success responses]
          NANO_217[NANO-217 HTTP 200]
        SML_129[SML-129 Failure branches]
          NANO_218[NANO-218 NOT_FOUND 404: Evidence with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-018 | MAJOR | MOD-057 | api/evidence/verify-public |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-054 | MINOR | FEAT-018 | Read evidence/:id/verify-public | GET /api/v1/evidence/:id/verify-public for anyone (public); calls generatePublicProof; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/evidence/:id/verify-public) | API-021, TEST-103, TEST-145, TEST-181 |
| SUB-196 | SUB | MIN-054 | Access control | Who may call GET /api/v1/evidence/:id/verify-public: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id/verify-public) |  |
| NANO-216 | NANO | SUB-196 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id/verify-public) | ROLE-001 |
| SUB-197 | SUB | MIN-054 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id/verify-public) |  |
| SML-127 | SMALL | SUB-197 | Rule generatePublicProof | Calls generatePublicProof (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (generatePublicProof) | RULE-103 |
| SUB-198 | SUB | MIN-054 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id/verify-public) |  |
| SUB-199 | SUB | MIN-054 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id/verify-public) |  |
| SML-128 | SMALL | SUB-199 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id/verify-public) |  |
| NANO-217 | NANO | SML-128 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id/verify-public) |  |
| SML-129 | SMALL | SUB-199 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/evidence/:id/verify-public) |  |
| NANO-218 | NANO | SML-129 | NOT_FOUND 404: Evidence with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Evidence with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-020 |


## api/feature-flags (MOD-054)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/feature-flags in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 1, SUB 4, SMALL 11, NANO 9. **Status:** IMPLEMENTED 27. **Verification:** PATH_LEVEL 12, UNKNOWN 1, VERIFIED 12.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-057 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/feature-flags))
    FEAT_003[FEAT-003 api/feature-flags]
      MIN_057[MIN-057 Read feature-flags]
```

### FEAT-003 api/feature-flags

api/feature-flags

```mermaid
mindmap
  root((api/feature-flags))
    MIN_057[MIN-057 Read feature-flags]
      SUB_207[SUB-207 Access control]
        NANO_227[NANO-227 Requires a signed-in session]
      SUB_208[SUB-208 Business rules]
        SML_135[SML-135 Rule hashPassword]
        SML_136[SML-136 Rule recentLoginFailures]
        SML_1092[SML-1092 Rule loginFailureDecision]
        SML_137[SML-137 Rule verifySessionToken]
        SML_1012[SML-1012 Rule isParkedFeatureEnabled]
        SML_1013[SML-1013 Rule orgRoleAllows]
        SML_1093[SML-1093 Rule isPlatformAdmin]
        SML_1094[SML-1094 Rule loginAttemptsPerAddressMax]
        SML_1095[SML-1095 Rule loginAddressKey]
      SUB_209[SUB-209 Persistence]
      SUB_210[SUB-210 Responses]
        SML_138[SML-138 Success responses]
          NANO_229[NANO-229 HTTP 200]
        SML_139[SML-139 Failure branches]
          NANO_230[NANO-230 UNAUTHENTICATED 401: You signed out of this session....]
          NANO_231[NANO-231 UNAUTHENTICATED 401: This account no longer exists.]
          NANO_232[NANO-232 UNAUTHENTICATED 401: This account has been closed.]
          NANO_233[NANO-233 UNAUTHENTICATED 401: This session was ended from ano...]
          NANO_234[NANO-234 FORBIDDEN 403: This account is restricted. You can s...]
          NANO_235[NANO-235 UNAUTHENTICATED 401: Missing or malformed Authorizat...]
          NANO_236[NANO-236 UNAUTHENTICATED 401: Your session has expired or is...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-003 | MAJOR | MOD-054 | api/feature-flags |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-057 | MINOR | FEAT-003 | Read feature-flags | Public Feature Flags Route GET /api/v1/feature-flags for any signed-in session; calls hashPassword, recentLoginFailures, loginFailureDecision, verifySessionToken ...; durable (PostgreSQL); responds 200; 7 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/feature-flags) | API-004, TEST-083, TEST-087, TEST-141, TEST-145, TEST-240 |
| SUB-207 | SUB | MIN-057 | Access control | Who may call GET /api/v1/feature-flags: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/feature-flags) |  |
| NANO-227 | NANO | SUB-207 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/feature-flags) | ROLE-001 |
| SUB-208 | SUB | MIN-057 | Business rules | Domain functions from packages/domain called by the handler (9). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/feature-flags) |  |
| SML-135 | SMALL | SUB-208 | Rule hashPassword | Calls hashPassword (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (hashPassword) | RULE-049 |
| SML-136 | SMALL | SUB-208 | Rule recentLoginFailures | Calls recentLoginFailures (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (recentLoginFailures) | RULE-052 |
| SML-1092 | SMALL | SUB-208 | Rule loginFailureDecision | Calls loginFailureDecision (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (loginFailureDecision) | RULE-053 |
| SML-137 | SMALL | SUB-208 | Rule verifySessionToken | Calls verifySessionToken (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (verifySessionToken) | RULE-055 |
| SML-1012 | SMALL | SUB-208 | Rule isParkedFeatureEnabled | Calls isParkedFeatureEnabled (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isParkedFeatureEnabled) | RULE-280 |
| SML-1013 | SMALL | SUB-208 | Rule orgRoleAllows | Calls orgRoleAllows (packages/domain/src/org-roles.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/org-roles.ts (orgRoleAllows) | RULE-311 |
| SML-1093 | SMALL | SUB-208 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SML-1094 | SMALL | SUB-208 | Rule loginAttemptsPerAddressMax | Calls loginAttemptsPerAddressMax (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/auth.ts (loginAttemptsPerAddressMax) | RULE-321 |
| SML-1095 | SMALL | SUB-208 | Rule loginAddressKey | Calls loginAddressKey (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (loginAddressKey) | RULE-322 |
| SUB-209 | SUB | MIN-057 | Persistence | Durable: writes go through the PostgreSQL store; store calls featureFlags.list. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/feature-flags) |  |
| SUB-210 | SUB | MIN-057 | Responses | Success 200; 7 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/feature-flags) |  |
| SML-138 | SMALL | SUB-210 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/feature-flags) |  |
| NANO-229 | NANO | SML-138 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/feature-flags) |  |
| SML-139 | SMALL | SUB-210 | Failure branches | 7 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/feature-flags) |  |
| NANO-230 | NANO | SML-139 | UNAUTHENTICATED 401: You signed out of this session. Sign in again. | Throws DomainError(UNAUTHENTICATED) "You signed out of this session. Sign in again." -> HTTP 401. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts | ERR-001, TEST-146 |
| NANO-231 | NANO | SML-139 | UNAUTHENTICATED 401: This account no longer exists. | Throws DomainError(UNAUTHENTICATED) "This account no longer exists." -> HTTP 401. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts | ERR-002, TEST-150 |
| NANO-232 | NANO | SML-139 | UNAUTHENTICATED 401: This account has been closed. | Throws DomainError(UNAUTHENTICATED) "This account has been closed." -> HTTP 401. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-003 |
| NANO-233 | NANO | SML-139 | UNAUTHENTICATED 401: This session was ended from another device. Sign in again. | Throws DomainError(UNAUTHENTICATED) "This session was ended from another device. Sign in again." -> HTTP 401. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts | ERR-004, TEST-164, TEST-142, TEST-146, TEST-056 |
| NANO-234 | NANO | SML-139 | FORBIDDEN 403: This account is restricted. You can still export or delete your data. | Throws DomainError(FORBIDDEN) "This account is restricted. You can still export or delete your data." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-005 |
| NANO-235 | NANO | SML-139 | UNAUTHENTICATED 401: Missing or malformed Authorization header. | Throws DomainError(UNAUTHENTICATED) "Missing or malformed Authorization header." -> HTTP 401. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-006 |
| NANO-236 | NANO | SML-139 | UNAUTHENTICATED 401: Your session has expired or is no longer valid. Sign in again. | Throws DomainError(UNAUTHENTICATED) "Your session has expired or is no longer valid. Sign in again." -> HTTP 401. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-007 |


## api/feedback (MOD-064)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/feedback in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 1, SUB 4, SMALL 2, NANO 2. **Status:** IMPLEMENTED 10, PARTIALLY_IMPLEMENTED 1. **Verification:** PATH_LEVEL 7, VERIFIED 2.

**User roles that reach it:** anonymous.

**Known gaps:** MIN-058 ephemeral: state held in process memory, lost on restart; MIN-058 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/feedback))
    FEAT_041[FEAT-041 api/feedback/aggregate-insights]
      MIN_058[MIN-058 Read feedback/aggregate-insights]
```

### FEAT-041 api/feedback/aggregate-insights

api/feedback/aggregate-insights

```mermaid
mindmap
  root((api/feedback/aggregate-insights))
    MIN_058[MIN-058 Read feedback/aggregate-insights]
      SUB_211[SUB-211 Access control]
        NANO_237[NANO-237 Open to anonymous callers]
      SUB_212[SUB-212 Business rules]
        SML_140[SML-140 Rule computeFeedbackAggregateInsights]
      SUB_213[SUB-213 Persistence - PARTIAL]
      SUB_214[SUB-214 Responses]
        SML_141[SML-141 Success responses]
          NANO_238[NANO-238 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-041 | MAJOR | MOD-064 | api/feedback/aggregate-insights |  | IMPLEMENTED |  | apps/api/src/application-feedback-routes.ts |  |
| MIN-058 | MINOR | FEAT-041 | Read feedback/aggregate-insights | GET /api/v1/feedback/aggregate-insights for anyone (public); calls computeFeedbackAggregateInsights; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/application-feedback-routes.ts (GET /api/v1/feedback/aggregate-insights) | API-057, TEST-089, TEST-145 |
| SUB-211 | SUB | MIN-058 | Access control | Who may call GET /api/v1/feedback/aggregate-insights: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/feedback/aggregate-insights) |  |
| NANO-237 | NANO | SUB-211 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/feedback/aggregate-insights) | ROLE-001 |
| SUB-212 | SUB | MIN-058 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/feedback/aggregate-insights) |  |
| SML-140 | SMALL | SUB-212 | Rule computeFeedbackAggregateInsights | Calls computeFeedbackAggregateInsights (packages/domain/src/application-feedback.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/application-feedback.ts (computeFeedbackAggregateInsights) | RULE-039 |
| SUB-213 | SUB | MIN-058 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/feedback/aggregate-insights) |  |
| SUB-214 | SUB | MIN-058 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/feedback/aggregate-insights) |  |
| SML-141 | SMALL | SUB-214 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/feedback/aggregate-insights) |  |
| NANO-238 | NANO | SML-141 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/feedback/aggregate-insights) |  |


## api/files (MOD-257)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/files in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 3, MINOR 5, SUB 18, SMALL 11, TINY 4, NANO 23. **Status:** IMPLEMENTED 62, PARTIALLY_IMPLEMENTED 2, UNKNOWN 1. **Verification:** PATH_LEVEL 54, VERIFIED 7.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-436 no first-party web caller found.

**Called from (web screens and components):** FEAT-259 Component ResumeFiles

### Module map (to minor features)

```mermaid
mindmap
  root((api/files))
    FEAT_243[FEAT-243 api/files - PARTIAL]
      MIN_432[MIN-432 Delete files/:id]
      MIN_435[MIN-435 Read files - UNKNOWN]
      MIN_446[MIN-446 Submit files]
    FEAT_245[FEAT-245 api/files/content]
      MIN_436[MIN-436 Read files/:id/content]
    FEAT_244[FEAT-244 api/files/url]
      MIN_437[MIN-437 Read files/:id/url]
```

### FEAT-243 api/files

api/files

```mermaid
mindmap
  root((api/files))
    MIN_432[MIN-432 Delete files/:id]
      SUB_1209[SUB-1209 Access control]
        NANO_2583[NANO-2583 Open to anonymous callers]
      SUB_1210[SUB-1210 Persistence]
      SUB_1211[SUB-1211 Responses]
        SML_1007[SML-1007 Success responses]
          NANO_2584[NANO-2584 HTTP 204]
        SML_1168[SML-1168 Failure branches]
          NANO_2785[NANO-2785 SERVICE_UNAVAILABLE 503: failed stored file s could...]
    MIN_435[MIN-435 Read files - UNKNOWN]
      SUB_1218[SUB-1218 Access control]
        NANO_2590[NANO-2590 Requires a signed-in session]
      SUB_1219[SUB-1219 Persistence]
      SUB_1220[SUB-1220 Responses]
        SML_1014[SML-1014 Success responses]
          NANO_2591[NANO-2591 HTTP 200]
    MIN_446[MIN-446 Submit files]
      SUB_1263[SUB-1263 Access control]
        NANO_2625[NANO-2625 Requires a signed-in session]
      SUB_1264[SUB-1264 Request validation]
        SML_1046[SML-1046 FileUploadQuerySchema]
          TNY_831[TNY-831 Field purpose]
            NANO_2626[NANO-2626 purpose: one of: resume, profile_photo, import]
          TNY_832[TNY-832 Field name]
            NANO_2627[NANO-2627 name: whitespace trimmed]
            NANO_2628[NANO-2628 name: minimum 1 characters]
            NANO_2629[NANO-2629 name: maximum 255 characters]
      SUB_1265[SUB-1265 Business rules]
        SML_1047[SML-1047 Rule planFileUpload]
      SUB_1266[SUB-1266 Persistence]
      SUB_1267[SUB-1267 Responses]
        SML_1048[SML-1048 Success responses]
          NANO_2630[NANO-2630 HTTP 201]
        SML_1049[SML-1049 Failure branches]
          NANO_2631[NANO-2631 SERVICE_UNAVAILABLE 503: File uploads are not avail...]
          NANO_2632[NANO-2632 SERVICE_UNAVAILABLE 503: The file could not be scan...]
          NANO_2633[NANO-2633 VALIDATION_FAILED 422: This file was refused by the...]
          NANO_2634[NANO-2634 SERVICE_UNAVAILABLE 503: The file could not be stor...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-243 | MAJOR | MOD-257 | api/files |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/file-routes.ts |  |
| MIN-432 | MINOR | FEAT-243 | Delete files/:id | DELETE /api/v1/files/:id for anyone (public); durable (PostgreSQL); responds 204; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/file-routes.ts (DELETE /api/v1/files/:id) | API-289, TEST-235, TEST-246 |
| SUB-1209 | SUB | MIN-432 | Access control | Who may call DELETE /api/v1/files/:id: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (DELETE /api/v1/files/:id) |  |
| NANO-2583 | NANO | SUB-1209 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (DELETE /api/v1/files/:id) | ROLE-001 |
| SUB-1210 | SUB | MIN-432 | Persistence | Durable: writes go through the PostgreSQL store; store calls files.delete, files.listByOwner. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (DELETE /api/v1/files/:id) |  |
| SUB-1211 | SUB | MIN-432 | Responses | Success 204; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (DELETE /api/v1/files/:id) |  |
| SML-1007 | SMALL | SUB-1211 | Success responses | HTTP 204. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (DELETE /api/v1/files/:id) |  |
| NANO-2584 | NANO | SML-1007 | HTTP 204 | Replies 204 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (DELETE /api/v1/files/:id) |  |
| SML-1168 | SMALL | SUB-1211 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (DELETE /api/v1/files/:id) |  |
| NANO-2785 | NANO | SML-1168 | SERVICE_UNAVAILABLE 503: ${failed} stored file(s) could not be deleted yet. Try the erasure aga | Throws DomainError(SERVICE_UNAVAILABLE) "${failed} stored file(s) could not be deleted yet. Try the erasure again." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts | ERR-270 |
| MIN-435 | MINOR | FEAT-243 | Read files | GET /api/v1/files for any signed-in session; durable (PostgreSQL); responds 200. | UNKNOWN | VERIFIED | apps/api/src/file-routes.ts (GET /api/v1/files) | API-286, TEST-235, TEST-246 |
| SUB-1218 | SUB | MIN-435 | Access control | Who may call GET /api/v1/files: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files) |  |
| NANO-2590 | NANO | SUB-1218 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files) | ROLE-001 |
| SUB-1219 | SUB | MIN-435 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files) |  |
| SUB-1220 | SUB | MIN-435 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files) |  |
| SML-1014 | SMALL | SUB-1220 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files) |  |
| NANO-2591 | NANO | SML-1014 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files) |  |
| MIN-446 | MINOR | FEAT-243 | Submit files | POST /api/v1/files for any signed-in session; validates FileUploadQuerySchema; calls planFileUpload; durable (PostgreSQL); responds 201; 4 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/file-routes.ts (POST /api/v1/files) | API-285, TEST-235, TEST-246, TEST-288 |
| SUB-1263 | SUB | MIN-446 | Access control | Who may call POST /api/v1/files: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (POST /api/v1/files) |  |
| NANO-2625 | NANO | SUB-1263 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (POST /api/v1/files) | ROLE-001 |
| SUB-1264 | SUB | MIN-446 | Request validation | The request is parsed with FileUploadQuerySchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (POST /api/v1/files) |  |
| SML-1046 | SMALL | SUB-1264 | FileUploadQuerySchema | FileUploadQuerySchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileUploadQuerySchema) | SCH-142 |
| TNY-831 | TINY | SML-1046 | Field purpose | purpose (enum, required): one of: resume, profile_photo, import | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileUploadQuerySchema.purpose) |  |
| NANO-2626 | NANO | TNY-831 | purpose: one of: resume, profile_photo, import | purpose one of: resume, profile_photo, import. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileUploadQuerySchema.purpose) |  |
| TNY-832 | TINY | SML-1046 | Field name | name (string, required): whitespace trimmed; minimum 1 characters; maximum 255 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileUploadQuerySchema.name) |  |
| NANO-2627 | NANO | TNY-832 | name: whitespace trimmed | name whitespace trimmed. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileUploadQuerySchema.name) |  |
| NANO-2628 | NANO | TNY-832 | name: minimum 1 characters | name minimum 1 characters; message "File name is required". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileUploadQuerySchema.name) |  |
| NANO-2629 | NANO | TNY-832 | name: maximum 255 characters | name maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileUploadQuerySchema.name) |  |
| SUB-1265 | SUB | MIN-446 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (POST /api/v1/files) |  |
| SML-1047 | SMALL | SUB-1265 | Rule planFileUpload | Calls planFileUpload (packages/domain/src/files.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/files.ts (planFileUpload) | RULE-290 |
| SUB-1266 | SUB | MIN-446 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (POST /api/v1/files) |  |
| SUB-1267 | SUB | MIN-446 | Responses | Success 201; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (POST /api/v1/files) |  |
| SML-1048 | SMALL | SUB-1267 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (POST /api/v1/files) |  |
| NANO-2630 | NANO | SML-1048 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (POST /api/v1/files) |  |
| SML-1049 | SMALL | SUB-1267 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (POST /api/v1/files) |  |
| NANO-2631 | NANO | SML-1049 | SERVICE_UNAVAILABLE 503: File uploads are not available: no malware scanner is configured. | Throws DomainError(SERVICE_UNAVAILABLE) "File uploads are not available: no malware scanner is configured." -> HTTP 503. | IMPLEMENTED | VERIFIED | apps/api/src/file-routes.ts | ERR-259, TEST-235 |
| NANO-2632 | NANO | SML-1049 | SERVICE_UNAVAILABLE 503: The file could not be scanned. Try again. | Throws DomainError(SERVICE_UNAVAILABLE) "The file could not be scanned. Try again." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts | ERR-260 |
| NANO-2633 | NANO | SML-1049 | VALIDATION_FAILED 422: This file was refused by the malware scan. | Throws DomainError(VALIDATION_FAILED) "This file was refused by the malware scan." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts | ERR-261 |
| NANO-2634 | NANO | SML-1049 | SERVICE_UNAVAILABLE 503: The file could not be stored. Try again. | Throws DomainError(SERVICE_UNAVAILABLE) "The file could not be stored. Try again." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts | ERR-262 |

### FEAT-245 api/files/content

api/files/content

```mermaid
mindmap
  root((api/files/content))
    MIN_436[MIN-436 Read files/:id/content]
      SUB_1221[SUB-1221 Access control]
        NANO_2592[NANO-2592 Open to anonymous callers]
      SUB_1222[SUB-1222 Request validation]
        SML_1015[SML-1015 FileContentQuerySchema]
          TNY_825[TNY-825 Field expires]
            NANO_2593[NANO-2593 expires: must be an integer]
            NANO_2594[NANO-2594 expires: must be positive]
          TNY_826[TNY-826 Field signature]
            NANO_2595[NANO-2595 signature: must match pattern / 0-9a-f 64 /]
      SUB_1223[SUB-1223 Persistence]
      SUB_1224[SUB-1224 Responses]
        SML_1016[SML-1016 Success responses]
          NANO_2596[NANO-2596 HTTP 200]
        SML_1017[SML-1017 Failure branches]
          NANO_2597[NANO-2597 FORBIDDEN 403: This download link is not valid or h...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-245 | MAJOR | MOD-257 | api/files/content |  | IMPLEMENTED |  | apps/api/src/file-routes.ts |  |
| MIN-436 | MINOR | FEAT-245 | Read files/:id/content | Local storage only: serves the bytes for a signed, unexpired link. The signature is the credential, so the link works in a plain <a href>. GET /api/v1/files/:id/content for anyone (public); validates FileContentQuerySchema; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/file-routes.ts (GET /api/v1/files/:id/content) | API-288, TEST-145 |
| SUB-1221 | SUB | MIN-436 | Access control | Who may call GET /api/v1/files/:id/content: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/content) |  |
| NANO-2592 | NANO | SUB-1221 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/content) | ROLE-001 |
| SUB-1222 | SUB | MIN-436 | Request validation | The request is parsed with FileContentQuerySchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/content) |  |
| SML-1015 | SMALL | SUB-1222 | FileContentQuerySchema | FileContentQuerySchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileContentQuerySchema) | SCH-143 |
| TNY-825 | TINY | SML-1015 | Field expires | expires (number, required): must be an integer; must be positive | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileContentQuerySchema.expires) |  |
| NANO-2593 | NANO | TNY-825 | expires: must be an integer | expires must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileContentQuerySchema.expires) |  |
| NANO-2594 | NANO | TNY-825 | expires: must be positive | expires must be positive. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileContentQuerySchema.expires) |  |
| TNY-826 | TINY | SML-1015 | Field signature | signature (string, required): must match pattern /^[0-9a-f]{64}$/ | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileContentQuerySchema.signature) |  |
| NANO-2595 | NANO | TNY-826 | signature: must match pattern /^[0-9a-f]{64}$/ | signature must match pattern /^[0-9a-f]{64}$/. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FileContentQuerySchema.signature) |  |
| SUB-1223 | SUB | MIN-436 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/content) |  |
| SUB-1224 | SUB | MIN-436 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/content) |  |
| SML-1016 | SMALL | SUB-1224 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/content) |  |
| NANO-2596 | NANO | SML-1016 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/content) |  |
| SML-1017 | SMALL | SUB-1224 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/content) |  |
| NANO-2597 | NANO | SML-1017 | FORBIDDEN 403: This download link is not valid or has expired. | Throws DomainError(FORBIDDEN) "This download link is not valid or has expired." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts | ERR-263 |

### FEAT-244 api/files/url

api/files/url

```mermaid
mindmap
  root((api/files/url))
    MIN_437[MIN-437 Read files/:id/url]
      SUB_1225[SUB-1225 Access control]
        NANO_2598[NANO-2598 Open to anonymous callers]
      SUB_1226[SUB-1226 Persistence]
      SUB_1227[SUB-1227 Responses]
        SML_1018[SML-1018 Success responses]
          NANO_2599[NANO-2599 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-244 | MAJOR | MOD-257 | api/files/url |  | IMPLEMENTED |  | apps/api/src/file-routes.ts |  |
| MIN-437 | MINOR | FEAT-244 | Read files/:id/url | A download link that works for FILE_SIGNED_URL_TTL_SECONDS. GET /api/v1/files/:id/url for anyone (public); durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/file-routes.ts (GET /api/v1/files/:id/url) | API-287, TEST-235, TEST-246 |
| SUB-1225 | SUB | MIN-437 | Access control | Who may call GET /api/v1/files/:id/url: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/url) |  |
| NANO-2598 | NANO | SUB-1225 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/url) | ROLE-001 |
| SUB-1226 | SUB | MIN-437 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/url) |  |
| SUB-1227 | SUB | MIN-437 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/url) |  |
| SML-1018 | SMALL | SUB-1227 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/url) |  |
| NANO-2599 | NANO | SML-1018 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/file-routes.ts (GET /api/v1/files/:id/url) |  |


## api/gamification (MOD-088)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/gamification in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 4, MINOR 4, SUB 16, SMALL 11, TINY 2, NANO 14. **Status:** IMPLEMENTED 43, PARTIALLY_IMPLEMENTED 8, UNKNOWN 1. **Verification:** PATH_LEVEL 37, UNKNOWN 2, VERIFIED 8.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-059 ephemeral: state held in process memory, lost on restart; MIN-059 no first-party web caller found; MIN-060 ephemeral: state held in process memory, lost on restart; MIN-060 no first-party web caller found; MIN-061 ephemeral: state held in process memory, lost on restart; MIN-061 no first-party web caller found; MIN-062 ephemeral: state held in process memory, lost on restart; MIN-062 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/gamification))
    FEAT_116[FEAT-116 api/gamification/badges]
      MIN_059[MIN-059 Read gamification/badges]
    FEAT_117[FEAT-117 api/gamification/leaderboard]
      MIN_060[MIN-060 Read gamification/leaderboard]
    FEAT_114[FEAT-114 api/gamification/summary]
      MIN_061[MIN-061 Read gamification/summary]
    FEAT_115[FEAT-115 api/gamification/transactions - PARTIAL]
      MIN_062[MIN-062 Read gamification/transactions - UNKNOWN]
```

### FEAT-116 api/gamification/badges

api/gamification/badges

```mermaid
mindmap
  root((api/gamification/badges))
    MIN_059[MIN-059 Read gamification/badges]
      SUB_215[SUB-215 Access control]
        NANO_239[NANO-239 Requires a signed-in session]
      SUB_216[SUB-216 Persistence - PARTIAL]
      SUB_217[SUB-217 Responses]
        SML_142[SML-142 Success responses]
          NANO_240[NANO-240 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-116 | MAJOR | MOD-088 | api/gamification/badges |  | IMPLEMENTED |  | apps/api/src/gamification-routes.ts |  |
| MIN-059 | MINOR | FEAT-116 | Read gamification/badges | GET /api/v1/gamification/badges for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/badges) | API-209, TEST-105 |
| SUB-215 | SUB | MIN-059 | Access control | Who may call GET /api/v1/gamification/badges: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/badges) |  |
| NANO-239 | NANO | SUB-215 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/badges) | ROLE-001 |
| SUB-216 | SUB | MIN-059 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/badges) |  |
| SUB-217 | SUB | MIN-059 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/badges) |  |
| SML-142 | SMALL | SUB-217 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/badges) |  |
| NANO-240 | NANO | SML-142 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/badges) |  |

### FEAT-117 api/gamification/leaderboard

api/gamification/leaderboard

```mermaid
mindmap
  root((api/gamification/leaderboard))
    MIN_060[MIN-060 Read gamification/leaderboard]
      SUB_218[SUB-218 Access control]
        NANO_241[NANO-241 Requires a signed-in session]
      SUB_219[SUB-219 Request validation]
        SML_143[SML-143 GetLeaderboardQuerySchema]
          TNY_024[TNY-024 Field period]
            NANO_242[NANO-242 period: one of: weekly, all_time]
            NANO_243[NANO-243 period: default all_time]
          TNY_025[TNY-025 Field limit]
            NANO_244[NANO-244 limit: must be an integer]
            NANO_245[NANO-245 limit: minimum 1]
            NANO_246[NANO-246 limit: maximum 100]
            NANO_247[NANO-247 limit: default 50]
      SUB_220[SUB-220 Business rules]
        SML_1169[SML-1169 Rule processXpAward]
        SML_1170[SML-1170 Rule evaluateEligibleBadges]
        SML_144[SML-144 Rule computeLeaderboard]
      SUB_221[SUB-221 Persistence - PARTIAL]
      SUB_1303[SUB-1303 Background work]
        SML_1171[SML-1171 Enqueue gamification.badge.unlocked - PARTIAL]
        SML_1172[SML-1172 Enqueue gamification.xp.awarded - PARTIAL]
      SUB_222[SUB-222 Responses]
        SML_145[SML-145 Success responses]
          NANO_248[NANO-248 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-117 | MAJOR | MOD-088 | api/gamification/leaderboard |  | IMPLEMENTED |  | apps/api/src/gamification-routes.ts |  |
| MIN-060 | MINOR | FEAT-117 | Read gamification/leaderboard | GET /api/v1/gamification/leaderboard for any signed-in session; validates GetLeaderboardQuerySchema; calls processXpAward, evaluateEligibleBadges, computeLeaderboard; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/leaderboard) | API-210, TEST-105, TEST-183, TEST-240 |
| SUB-218 | SUB | MIN-060 | Access control | Who may call GET /api/v1/gamification/leaderboard: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/leaderboard) |  |
| NANO-241 | NANO | SUB-218 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/leaderboard) | ROLE-001 |
| SUB-219 | SUB | MIN-060 | Request validation | The request is parsed with GetLeaderboardQuerySchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/leaderboard) |  |
| SML-143 | SMALL | SUB-219 | GetLeaderboardQuerySchema | GetLeaderboardQuerySchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GetLeaderboardQuerySchema) | SCH-045 |
| TNY-024 | TINY | SML-143 | Field period | period (enum, optional): one of: weekly, all_time; default 'all_time' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GetLeaderboardQuerySchema.period) |  |
| NANO-242 | NANO | TNY-024 | period: one of: weekly, all_time | period one of: weekly, all_time. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GetLeaderboardQuerySchema.period) |  |
| NANO-243 | NANO | TNY-024 | period: default 'all_time' | period default 'all_time'; message "all_time". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GetLeaderboardQuerySchema.period) |  |
| TNY-025 | TINY | SML-143 | Field limit | limit (number, optional): must be an integer; minimum 1; maximum 100; default 50 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GetLeaderboardQuerySchema.limit) |  |
| NANO-244 | NANO | TNY-025 | limit: must be an integer | limit must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GetLeaderboardQuerySchema.limit) |  |
| NANO-245 | NANO | TNY-025 | limit: minimum 1 | limit minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GetLeaderboardQuerySchema.limit) |  |
| NANO-246 | NANO | TNY-025 | limit: maximum 100 | limit maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GetLeaderboardQuerySchema.limit) |  |
| NANO-247 | NANO | TNY-025 | limit: default 50 | limit default 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GetLeaderboardQuerySchema.limit) |  |
| SUB-220 | SUB | MIN-060 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/leaderboard) |  |
| SML-1169 | SMALL | SUB-220 | Rule processXpAward | Calls processXpAward (packages/domain/src/gamification.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/gamification.ts (processXpAward) | RULE-106 |
| SML-1170 | SMALL | SUB-220 | Rule evaluateEligibleBadges | Calls evaluateEligibleBadges (packages/domain/src/gamification.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/gamification.ts (evaluateEligibleBadges) | RULE-107 |
| SML-144 | SMALL | SUB-220 | Rule computeLeaderboard | Calls computeLeaderboard (packages/domain/src/gamification.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/gamification.ts (computeLeaderboard) | RULE-108 |
| SUB-221 | SUB | MIN-060 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/leaderboard) |  |
| SUB-1303 | SUB | MIN-060 | Background work | Enqueues 2 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/leaderboard) |  |
| SML-1171 | SMALL | SUB-1303 | Enqueue gamification.badge.unlocked | Dispatches job:gamification.badge.unlocked; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-021 |
| SML-1172 | SMALL | SUB-1303 | Enqueue gamification.xp.awarded | Dispatches job:gamification.xp.awarded; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-022 |
| SUB-222 | SUB | MIN-060 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/leaderboard) |  |
| SML-145 | SMALL | SUB-222 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/leaderboard) |  |
| NANO-248 | NANO | SML-145 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/leaderboard) |  |

### FEAT-114 api/gamification/summary

api/gamification/summary

```mermaid
mindmap
  root((api/gamification/summary))
    MIN_061[MIN-061 Read gamification/summary]
      SUB_223[SUB-223 Access control]
        NANO_249[NANO-249 Requires a signed-in session]
      SUB_224[SUB-224 Business rules]
        SML_146[SML-146 Rule calculateLevel]
      SUB_225[SUB-225 Persistence - PARTIAL]
      SUB_226[SUB-226 Responses]
        SML_147[SML-147 Success responses]
          NANO_250[NANO-250 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-114 | MAJOR | MOD-088 | api/gamification/summary |  | IMPLEMENTED |  | apps/api/src/gamification-routes.ts |  |
| MIN-061 | MINOR | FEAT-114 | Read gamification/summary | GET /api/v1/gamification/summary for any signed-in session; calls calculateLevel; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/summary) | API-207, TEST-105, TEST-150, TEST-183, TEST-240 |
| SUB-223 | SUB | MIN-061 | Access control | Who may call GET /api/v1/gamification/summary: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/summary) |  |
| NANO-249 | NANO | SUB-223 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/summary) | ROLE-001 |
| SUB-224 | SUB | MIN-061 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/summary) |  |
| SML-146 | SMALL | SUB-224 | Rule calculateLevel | Calls calculateLevel (packages/domain/src/gamification.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/gamification.ts (calculateLevel) | RULE-104 |
| SUB-225 | SUB | MIN-061 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/summary) |  |
| SUB-226 | SUB | MIN-061 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/summary) |  |
| SML-147 | SMALL | SUB-226 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/summary) |  |
| NANO-250 | NANO | SML-147 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/summary) |  |

### FEAT-115 api/gamification/transactions

api/gamification/transactions

```mermaid
mindmap
  root((api/gamification/transactions))
    MIN_062[MIN-062 Read gamification/transactions - UNKNOWN]
      SUB_227[SUB-227 Access control]
        NANO_251[NANO-251 Requires a signed-in session]
      SUB_228[SUB-228 Persistence - PARTIAL]
      SUB_229[SUB-229 Responses]
        SML_148[SML-148 Success responses]
          NANO_252[NANO-252 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-115 | MAJOR | MOD-088 | api/gamification/transactions |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/gamification-routes.ts |  |
| MIN-062 | MINOR | FEAT-115 | Read gamification/transactions | GET /api/v1/gamification/transactions for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | UNKNOWN | VERIFIED | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/transactions) | API-208, TEST-105 |
| SUB-227 | SUB | MIN-062 | Access control | Who may call GET /api/v1/gamification/transactions: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/transactions) |  |
| NANO-251 | NANO | SUB-227 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/transactions) | ROLE-001 |
| SUB-228 | SUB | MIN-062 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/transactions) |  |
| SUB-229 | SUB | MIN-062 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/transactions) |  |
| SML-148 | SMALL | SUB-229 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/transactions) |  |
| NANO-252 | NANO | SML-148 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/gamification-routes.ts (GET /api/v1/gamification/transactions) |  |


## api/goals (MOD-259)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/goals in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 3, SUB 11, SMALL 5, TINY 1, NANO 9. **Status:** IMPLEMENTED 28, PARTIALLY_IMPLEMENTED 2, UNKNOWN 1. **Verification:** PATH_LEVEL 25, VERIFIED 4.

**User roles that reach it:** authenticated.

**Called from (web screens and components):** FEAT-162 Screen /dashboard, FEAT-254 Screen /goal

### Module map (to minor features)

```mermaid
mindmap
  root((api/goals))
    FEAT_251[FEAT-251 api/goals/mine - PARTIAL]
      MIN_433[MIN-433 Delete goals/mine]
      MIN_438[MIN-438 Read goals/mine - UNKNOWN]
      MIN_450[MIN-450 Replace goals/mine]
```

### FEAT-251 api/goals/mine

api/goals/mine

```mermaid
mindmap
  root((api/goals/mine))
    MIN_433[MIN-433 Delete goals/mine]
      SUB_1212[SUB-1212 Access control]
        NANO_2585[NANO-2585 Requires a signed-in session]
      SUB_1213[SUB-1213 Persistence]
      SUB_1214[SUB-1214 Responses]
        SML_1008[SML-1008 Success responses]
          NANO_2586[NANO-2586 HTTP 204]
    MIN_438[MIN-438 Read goals/mine - UNKNOWN]
      SUB_1228[SUB-1228 Access control]
        NANO_2600[NANO-2600 Requires a signed-in session]
      SUB_1229[SUB-1229 Persistence]
      SUB_1230[SUB-1230 Responses]
        SML_1019[SML-1019 Success responses]
          NANO_2601[NANO-2601 HTTP 200]
    MIN_450[MIN-450 Replace goals/mine]
      SUB_1282[SUB-1282 Access control]
        NANO_2656[NANO-2656 Requires a signed-in session]
      SUB_1283[SUB-1283 Request validation]
        SML_1083[SML-1083 SetCareerGoalInputSchema]
          TNY_837[TNY-837 Field title]
            NANO_2657[NANO-2657 title: whitespace trimmed]
            NANO_2658[NANO-2658 title: minimum 2 characters]
            NANO_2659[NANO-2659 title: maximum 80 characters]
      SUB_1284[SUB-1284 Business rules]
        SML_1084[SML-1084 Rule normalizeGoalTitle]
      SUB_1285[SUB-1285 Persistence]
      SUB_1286[SUB-1286 Responses]
        SML_1085[SML-1085 Success responses]
          NANO_2660[NANO-2660 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-251 | MAJOR | MOD-259 | api/goals/mine |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/skill-routes.ts |  |
| MIN-433 | MINOR | FEAT-251 | Delete goals/mine | DELETE /api/v1/goals/mine for any signed-in session; durable (PostgreSQL); responds 204. | IMPLEMENTED | VERIFIED | apps/api/src/skill-routes.ts (DELETE /api/v1/goals/mine) | API-300, TEST-234, TEST-244 |
| SUB-1212 | SUB | MIN-433 | Access control | Who may call DELETE /api/v1/goals/mine: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (DELETE /api/v1/goals/mine) |  |
| NANO-2585 | NANO | SUB-1212 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (DELETE /api/v1/goals/mine) | ROLE-001 |
| SUB-1213 | SUB | MIN-433 | Persistence | Durable: writes go through the PostgreSQL store; store calls careerGoals.clear. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (DELETE /api/v1/goals/mine) |  |
| SUB-1214 | SUB | MIN-433 | Responses | Success 204; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (DELETE /api/v1/goals/mine) |  |
| SML-1008 | SMALL | SUB-1214 | Success responses | HTTP 204. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (DELETE /api/v1/goals/mine) |  |
| NANO-2586 | NANO | SML-1008 | HTTP 204 | Replies 204 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (DELETE /api/v1/goals/mine) |  |
| MIN-438 | MINOR | FEAT-251 | Read goals/mine | GET /api/v1/goals/mine for any signed-in session; durable (PostgreSQL); responds 200. | UNKNOWN | VERIFIED | apps/api/src/skill-routes.ts (GET /api/v1/goals/mine) | API-298, TEST-234, TEST-244 |
| SUB-1228 | SUB | MIN-438 | Access control | Who may call GET /api/v1/goals/mine: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/goals/mine) |  |
| NANO-2600 | NANO | SUB-1228 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/goals/mine) | ROLE-001 |
| SUB-1229 | SUB | MIN-438 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/goals/mine) |  |
| SUB-1230 | SUB | MIN-438 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/goals/mine) |  |
| SML-1019 | SMALL | SUB-1230 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/goals/mine) |  |
| NANO-2601 | NANO | SML-1019 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/goals/mine) |  |
| MIN-450 | MINOR | FEAT-251 | Replace goals/mine | PUT /api/v1/goals/mine for any signed-in session; validates SetCareerGoalInputSchema; calls normalizeGoalTitle; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/skill-routes.ts (PUT /api/v1/goals/mine) | API-299, TEST-234, TEST-244, TEST-278 |
| SUB-1282 | SUB | MIN-450 | Access control | Who may call PUT /api/v1/goals/mine: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (PUT /api/v1/goals/mine) |  |
| NANO-2656 | NANO | SUB-1282 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (PUT /api/v1/goals/mine) | ROLE-001 |
| SUB-1283 | SUB | MIN-450 | Request validation | The request is parsed with SetCareerGoalInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (PUT /api/v1/goals/mine) |  |
| SML-1083 | SMALL | SUB-1283 | SetCareerGoalInputSchema | SetCareerGoalInputSchema: 1 field(s), unknown keys rejected | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SetCareerGoalInputSchema) | SCH-146 |
| TNY-837 | TINY | SML-1083 | Field title | title (string, required): whitespace trimmed; minimum 2 characters; maximum 80 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SetCareerGoalInputSchema.title) |  |
| NANO-2657 | NANO | TNY-837 | title: whitespace trimmed | title whitespace trimmed. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SetCareerGoalInputSchema.title) |  |
| NANO-2658 | NANO | TNY-837 | title: minimum 2 characters | title minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SetCareerGoalInputSchema.title) |  |
| NANO-2659 | NANO | TNY-837 | title: maximum 80 characters | title maximum 80 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SetCareerGoalInputSchema.title) |  |
| SUB-1284 | SUB | MIN-450 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (PUT /api/v1/goals/mine) |  |
| SML-1084 | SMALL | SUB-1284 | Rule normalizeGoalTitle | Calls normalizeGoalTitle (packages/domain/src/career-goals.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/career-goals.ts (normalizeGoalTitle) | RULE-285 |
| SUB-1285 | SUB | MIN-450 | Persistence | Durable: writes go through the PostgreSQL store; store calls careerGoals.set. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (PUT /api/v1/goals/mine) |  |
| SUB-1286 | SUB | MIN-450 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (PUT /api/v1/goals/mine) |  |
| SML-1085 | SMALL | SUB-1286 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (PUT /api/v1/goals/mine) |  |
| NANO-2660 | NANO | SML-1085 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (PUT /api/v1/goals/mine) |  |


## api/health (MOD-052)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/health in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 2, SUB 6, SMALL 3, NANO 7. **Status:** IMPLEMENTED 20. **Verification:** PATH_LEVEL 16, VERIFIED 2.

**User roles that reach it:** anonymous.

**Known gaps:** MIN-063 no first-party web caller found; MIN-143 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/health))
    FEAT_001[FEAT-001 api/health]
      MIN_063[MIN-063 Read health]
      MIN_143[MIN-143 Read health]
```

### FEAT-001 api/health

api/health

```mermaid
mindmap
  root((api/health))
    MIN_063[MIN-063 Read health]
      SUB_230[SUB-230 Access control]
        NANO_253[NANO-253 Open to anonymous callers]
        NANO_254[NANO-254 Route-specific rate limit]
      SUB_231[SUB-231 Persistence]
      SUB_232[SUB-232 Responses]
        SML_149[SML-149 Success responses]
          NANO_255[NANO-255 HTTP 200]
        SML_1173[SML-1173 Failure branches]
          NANO_2789[NANO-2789 SERVICE_UNAVAILABLE 503: TalentSphere is in mainten...]
    MIN_143[MIN-143 Read health]
      SUB_514[SUB-514 Access control]
        NANO_613[NANO-613 Open to anonymous callers]
        NANO_614[NANO-614 Route-specific rate limit]
      SUB_515[SUB-515 Persistence]
      SUB_516[SUB-516 Responses]
        SML_335[SML-335 Success responses]
          NANO_615[NANO-615 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-001 | MAJOR | MOD-052 | api/health |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-063 | MINOR | FEAT-001 | Read health | GET /api/v1/health for anyone (public); stateless (keeps no state); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/health) | API-003, TEST-087, TEST-141, TEST-143, TEST-145, TEST-151 ... |
| SUB-230 | SUB | MIN-063 | Access control | Who may call GET /api/v1/health: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/health) |  |
| NANO-253 | NANO | SUB-230 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/health) | ROLE-001 |
| NANO-254 | NANO | SUB-230 | Route-specific rate limit | This route sets its own rate-limit configuration (429 when exceeded). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/health) |  |
| SUB-231 | SUB | MIN-063 | Persistence | Stateless: the route keeps no state; store calls featureFlags.get. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/health) |  |
| SUB-232 | SUB | MIN-063 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/health) |  |
| SML-149 | SMALL | SUB-232 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/health) |  |
| NANO-255 | NANO | SML-149 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/health) |  |
| SML-1173 | SMALL | SUB-232 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/health) |  |
| NANO-2789 | NANO | SML-1173 | SERVICE_UNAVAILABLE 503: TalentSphere is in maintenance. Reading still works; try again shortly | Throws DomainError(SERVICE_UNAVAILABLE) "TalentSphere is in maintenance. Reading still works; try again shortly." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-269 |
| MIN-143 | MINOR | FEAT-001 | Read health | Base Health Checks Health checks are exempt from the limiter: a load balancer polling them must never be able to throttle the API into looking dead. GET /health for anyone (public); stateless (keeps no state); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /health) | API-001, TEST-087, TEST-141, TEST-143, TEST-145, TEST-151 ... |
| SUB-514 | SUB | MIN-143 | Access control | Who may call GET /health: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /health) |  |
| NANO-613 | NANO | SUB-514 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /health) | ROLE-001 |
| NANO-614 | NANO | SUB-514 | Route-specific rate limit | This route sets its own rate-limit configuration (429 when exceeded). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /health) |  |
| SUB-515 | SUB | MIN-143 | Persistence | Stateless: the route keeps no state. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /health) |  |
| SUB-516 | SUB | MIN-143 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /health) |  |
| SML-335 | SMALL | SUB-516 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /health) |  |
| NANO-615 | NANO | SML-335 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /health) |  |


## api/imports (MOD-258)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/imports in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 4, MINOR 7, SUB 29, SMALL 34, TINY 4, NANO 22. **Status:** IMPLEMENTED 98, PARTIALLY_IMPLEMENTED 2, UNKNOWN 1. **Verification:** PATH_LEVEL 77, UNKNOWN 2, VERIFIED 17.

**User roles that reach it:** authenticated.

**Called from (web screens and components):** FEAT-255 Screen /import

### Module map (to minor features)

```mermaid
mindmap
  root((api/imports))
    FEAT_246[FEAT-246 api/imports - PARTIAL]
      MIN_434[MIN-434 Delete imports/:id]
      MIN_439[MIN-439 Read imports]
      MIN_440[MIN-440 Read imports/:id - UNKNOWN]
      MIN_447[MIN-447 Submit imports]
    FEAT_248[FEAT-248 api/imports/commit]
      MIN_448[MIN-448 Submit imports/:id/commit]
    FEAT_247[FEAT-247 api/imports/templates]
      MIN_441[MIN-441 Read imports/templates/:source]
    FEAT_249[FEAT-249 api/imports/undo]
      MIN_449[MIN-449 Submit imports/:id/undo]
```

### FEAT-246 api/imports

api/imports

```mermaid
mindmap
  root((api/imports))
    MIN_434[MIN-434 Delete imports/:id]
      SUB_1215[SUB-1215 Access control]
        NANO_2587[NANO-2587 Requires a signed-in session]
      SUB_1216[SUB-1216 Persistence]
        SML_1009[SML-1009 Writes import_batches]
      SUB_1217[SUB-1217 Responses]
        SML_1010[SML-1010 Success responses]
          NANO_2588[NANO-2588 HTTP 200]
        SML_1011[SML-1011 Failure branches]
          NANO_2589[NANO-2589 CONFLICT 409: A confirmed import is undone, not dis...]
    MIN_439[MIN-439 Read imports]
      SUB_1231[SUB-1231 Access control]
        NANO_2602[NANO-2602 Requires a signed-in session]
      SUB_1232[SUB-1232 Business rules]
        SML_1020[SML-1020 Rule isImportReviewExpired]
      SUB_1233[SUB-1233 Persistence]
      SUB_1234[SUB-1234 Responses]
        SML_1021[SML-1021 Success responses]
          NANO_2603[NANO-2603 HTTP 200]
    MIN_440[MIN-440 Read imports/:id - UNKNOWN]
      SUB_1235[SUB-1235 Access control]
        NANO_2604[NANO-2604 Requires a signed-in session]
      SUB_1236[SUB-1236 Persistence]
      SUB_1237[SUB-1237 Responses]
        SML_1022[SML-1022 Success responses]
          NANO_2605[NANO-2605 HTTP 200]
    MIN_447[MIN-447 Submit imports]
      SUB_1268[SUB-1268 Access control]
        NANO_2635[NANO-2635 Requires a signed-in session]
      SUB_1269[SUB-1269 Request validation]
        SML_1050[SML-1050 CreateImportInputSchema]
          TNY_833[TNY-833 Field source]
            NANO_2636[NANO-2636 source: one of: json_resume, csv_positions, csv_edu...]
          TNY_834[TNY-834 Field content]
            NANO_2637[NANO-2637 content: minimum 1 characters]
            NANO_2638[NANO-2638 content: maximum 600 1024 characters]
      SUB_1270[SUB-1270 Business rules]
        SML_1051[SML-1051 Rule parseImport]
        SML_1052[SML-1052 Rule createImportBatch]
      SUB_1271[SUB-1271 Persistence]
        SML_1053[SML-1053 Writes import_batches]
      SUB_1272[SUB-1272 Responses]
        SML_1054[SML-1054 Success responses]
          NANO_2639[NANO-2639 HTTP 201]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-246 | MAJOR | MOD-258 | api/imports |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/import-routes.ts |  |
| MIN-434 | MINOR | FEAT-246 | Delete imports/:id | Cancel at review: the parsed entries are deleted; nothing was added. DELETE /api/v1/imports/:id for any signed-in session; durable (PostgreSQL); writes import_batches; responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/import-routes.ts (DELETE /api/v1/imports/:id) | API-296, TEST-236 |
| SUB-1215 | SUB | MIN-434 | Access control | Who may call DELETE /api/v1/imports/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (DELETE /api/v1/imports/:id) |  |
| NANO-2587 | NANO | SUB-1215 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (DELETE /api/v1/imports/:id) | ROLE-001 |
| SUB-1216 | SUB | MIN-434 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (DELETE /api/v1/imports/:id) |  |
| SML-1009 | SMALL | SUB-1216 | Writes import_batches | Writes table import_batches (00065_import_batches.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00065_import_batches.sql (import_batches) | DB-117 |
| SUB-1217 | SUB | MIN-434 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (DELETE /api/v1/imports/:id) |  |
| SML-1010 | SMALL | SUB-1217 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (DELETE /api/v1/imports/:id) |  |
| NANO-2588 | NANO | SML-1010 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (DELETE /api/v1/imports/:id) |  |
| SML-1011 | SMALL | SUB-1217 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (DELETE /api/v1/imports/:id) |  |
| NANO-2589 | NANO | SML-1011 | CONFLICT 409: A confirmed import is undone, not discarded. | Throws DomainError(CONFLICT) "A confirmed import is undone, not discarded." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts | ERR-265 |
| MIN-439 | MINOR | FEAT-246 | Read imports | GET /api/v1/imports for any signed-in session; calls isImportReviewExpired; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/import-routes.ts (GET /api/v1/imports) | API-291, TEST-236, TEST-247, TEST-295 |
| SUB-1231 | SUB | MIN-439 | Access control | Who may call GET /api/v1/imports: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports) |  |
| NANO-2602 | NANO | SUB-1231 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports) | ROLE-001 |
| SUB-1232 | SUB | MIN-439 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports) |  |
| SML-1020 | SMALL | SUB-1232 | Rule isImportReviewExpired | Calls isImportReviewExpired (packages/domain/src/imports.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/imports.ts (isImportReviewExpired) | RULE-301 |
| SUB-1233 | SUB | MIN-439 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports) |  |
| SUB-1234 | SUB | MIN-439 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports) |  |
| SML-1021 | SMALL | SUB-1234 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports) |  |
| NANO-2603 | NANO | SML-1021 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports) |  |
| MIN-440 | MINOR | FEAT-246 | Read imports/:id | GET /api/v1/imports/:id for any signed-in session; durable (PostgreSQL); responds 200. | UNKNOWN | VERIFIED | apps/api/src/import-routes.ts (GET /api/v1/imports/:id) | API-293, TEST-236, TEST-247 |
| SUB-1235 | SUB | MIN-440 | Access control | Who may call GET /api/v1/imports/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/:id) |  |
| NANO-2604 | NANO | SUB-1235 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/:id) | ROLE-001 |
| SUB-1236 | SUB | MIN-440 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/:id) |  |
| SUB-1237 | SUB | MIN-440 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/:id) |  |
| SML-1022 | SMALL | SUB-1237 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/:id) |  |
| NANO-2605 | NANO | SML-1022 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/:id) |  |
| MIN-447 | MINOR | FEAT-246 | Submit imports | POST /api/v1/imports for any signed-in session; validates CreateImportInputSchema; calls parseImport, createImportBatch; durable (PostgreSQL); writes import_batches; responds 201. | IMPLEMENTED | VERIFIED | apps/api/src/import-routes.ts (POST /api/v1/imports) | API-290, TEST-236, TEST-247, TEST-295 |
| SUB-1268 | SUB | MIN-447 | Access control | Who may call POST /api/v1/imports: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports) |  |
| NANO-2635 | NANO | SUB-1268 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports) | ROLE-001 |
| SUB-1269 | SUB | MIN-447 | Request validation | The request is parsed with CreateImportInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports) |  |
| SML-1050 | SMALL | SUB-1269 | CreateImportInputSchema | CreateImportInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateImportInputSchema) | SCH-144 |
| TNY-833 | TINY | SML-1050 | Field source | source (enum, required): one of: json_resume, csv_positions, csv_education, csv_skills, csv_certifications | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateImportInputSchema.source) |  |
| NANO-2636 | NANO | TNY-833 | source: one of: json_resume, csv_positions, csv_education, csv_skills, csv_certifications | source one of: json_resume, csv_positions, csv_education, csv_skills, csv_certifications. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateImportInputSchema.source) |  |
| TNY-834 | TINY | SML-1050 | Field content | content (string, required): minimum 1 characters; maximum 600 * 1024 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateImportInputSchema.content) |  |
| NANO-2637 | NANO | TNY-834 | content: minimum 1 characters | content minimum 1 characters; message "The file is empty". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateImportInputSchema.content) |  |
| NANO-2638 | NANO | TNY-834 | content: maximum 600 * 1024 characters | content maximum 600 * 1024 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateImportInputSchema.content) |  |
| SUB-1270 | SUB | MIN-447 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports) |  |
| SML-1051 | SMALL | SUB-1270 | Rule parseImport | Calls parseImport (packages/domain/src/imports.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/imports.ts (parseImport) | RULE-295 |
| SML-1052 | SMALL | SUB-1270 | Rule createImportBatch | Calls createImportBatch (packages/domain/src/imports.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/imports.ts (createImportBatch) | RULE-300 |
| SUB-1271 | SUB | MIN-447 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports) |  |
| SML-1053 | SMALL | SUB-1271 | Writes import_batches | Writes table import_batches (00065_import_batches.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00065_import_batches.sql (import_batches) | DB-117 |
| SUB-1272 | SUB | MIN-447 | Responses | Success 201; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports) |  |
| SML-1054 | SMALL | SUB-1272 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports) |  |
| NANO-2639 | NANO | SML-1054 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports) |  |

### FEAT-248 api/imports/commit

api/imports/commit

```mermaid
mindmap
  root((api/imports/commit))
    MIN_448[MIN-448 Submit imports/:id/commit]
      SUB_1273[SUB-1273 Access control]
        NANO_2640[NANO-2640 Requires a signed-in session]
      SUB_1274[SUB-1274 Request validation]
        SML_1055[SML-1055 CommitImportInputSchema]
          TNY_835[TNY-835 Field accept]
            NANO_2641[NANO-2641 accept: list of object]
            NANO_2642[NANO-2642 accept: maximum 300 items]
      SUB_1275[SUB-1275 Business rules]
        SML_1056[SML-1056 Rule createEvidence]
        SML_1057[SML-1057 Rule createWorkHistory]
        SML_1058[SML-1058 Rule planImportCommit]
        SML_1059[SML-1059 Rule applyImportBatch]
        SML_1060[SML-1060 Rule importedWorkHistoryFields]
        SML_1061[SML-1061 Rule importedEvidenceFields]
      SUB_1276[SUB-1276 Persistence]
        SML_1062[SML-1062 Writes evidence]
        SML_1063[SML-1063 Writes evidence_skills]
        SML_1064[SML-1064 Writes verified_work_histories]
        SML_1065[SML-1065 Writes import_batches]
      SUB_1277[SUB-1277 Responses]
        SML_1066[SML-1066 Success responses]
          NANO_2643[NANO-2643 HTTP 200]
        SML_1067[SML-1067 Failure branches]
          NANO_2644[NANO-2644 NOT_FOUND 404: Profile required before importing ev...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-248 | MAJOR | MOD-258 | api/imports/commit |  | IMPLEMENTED |  | apps/api/src/import-routes.ts |  |
| MIN-448 | MINOR | FEAT-248 | Submit imports/:id/commit | POST /api/v1/imports/:id/commit for any signed-in session; validates CommitImportInputSchema; calls createEvidence, createWorkHistory, planImportCommit, applyImportBatch ...; durable (PostgreSQL); writes evidence, evidence_skills, verified_work_histories, import_batches; responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/commit) | API-294, TEST-236, TEST-247 |
| SUB-1273 | SUB | MIN-448 | Access control | Who may call POST /api/v1/imports/:id/commit: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/commit) |  |
| NANO-2640 | NANO | SUB-1273 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/commit) | ROLE-001 |
| SUB-1274 | SUB | MIN-448 | Request validation | The request is parsed with CommitImportInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/commit) |  |
| SML-1055 | SMALL | SUB-1274 | CommitImportInputSchema | CommitImportInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CommitImportInputSchema) | SCH-145 |
| TNY-835 | TINY | SML-1055 | Field accept | accept (array, required): list of object; maximum 300 items | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CommitImportInputSchema.accept) |  |
| NANO-2641 | NANO | TNY-835 | accept: list of object | accept list of object. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CommitImportInputSchema.accept) |  |
| NANO-2642 | NANO | TNY-835 | accept: maximum 300 items | accept maximum 300 items. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CommitImportInputSchema.accept) |  |
| SUB-1275 | SUB | MIN-448 | Business rules | Domain functions from packages/domain called by the handler (6). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/commit) |  |
| SML-1056 | SMALL | SUB-1275 | Rule createEvidence | Calls createEvidence (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (createEvidence) | RULE-095 |
| SML-1057 | SMALL | SUB-1275 | Rule createWorkHistory | Calls createWorkHistory (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/work-history-graph.ts (createWorkHistory) | RULE-271 |
| SML-1058 | SMALL | SUB-1275 | Rule planImportCommit | Calls planImportCommit (packages/domain/src/imports.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/imports.ts (planImportCommit) | RULE-303 |
| SML-1059 | SMALL | SUB-1275 | Rule applyImportBatch | Calls applyImportBatch (packages/domain/src/imports.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/imports.ts (applyImportBatch) | RULE-304 |
| SML-1060 | SMALL | SUB-1275 | Rule importedWorkHistoryFields | Calls importedWorkHistoryFields (packages/domain/src/imports.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/imports.ts (importedWorkHistoryFields) | RULE-307 |
| SML-1061 | SMALL | SUB-1275 | Rule importedEvidenceFields | Calls importedEvidenceFields (packages/domain/src/imports.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/imports.ts (importedEvidenceFields) | RULE-308 |
| SUB-1276 | SUB | MIN-448 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/commit) |  |
| SML-1062 | SMALL | SUB-1276 | Writes evidence | Writes table evidence (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (evidence) | DB-003 |
| SML-1063 | SMALL | SUB-1276 | Writes evidence_skills | Writes table evidence_skills (00002_evidence_skills_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00002_evidence_skills_schema.sql (evidence_skills) | DB-012 |
| SML-1064 | SMALL | SUB-1276 | Writes verified_work_histories | Writes table verified_work_histories (00041_verified_work_history_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00041_verified_work_history_schema.sql (verified_work_histories) | DB-105 |
| SML-1065 | SMALL | SUB-1276 | Writes import_batches | Writes table import_batches (00065_import_batches.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00065_import_batches.sql (import_batches) | DB-117 |
| SUB-1277 | SUB | MIN-448 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/commit) |  |
| SML-1066 | SMALL | SUB-1277 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/commit) |  |
| NANO-2643 | NANO | SML-1066 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/commit) |  |
| SML-1067 | SMALL | SUB-1277 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/commit) |  |
| NANO-2644 | NANO | SML-1067 | NOT_FOUND 404: Profile required before importing evidence. | Throws DomainError(NOT_FOUND) "Profile required before importing evidence." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts | ERR-264 |

### FEAT-247 api/imports/templates

api/imports/templates

```mermaid
mindmap
  root((api/imports/templates))
    MIN_441[MIN-441 Read imports/templates/:source]
      SUB_1238[SUB-1238 Access control]
        NANO_2606[NANO-2606 Requires a signed-in session]
      SUB_1239[SUB-1239 Request validation]
        SML_1023[SML-1023 ImportTemplateParamsSchema]
          TNY_827[TNY-827 Field source]
            NANO_2607[NANO-2607 source: one of: csv_positions, csv_education, csv_s...]
      SUB_1240[SUB-1240 Business rules]
        SML_1024[SML-1024 Rule importCsvTemplate]
      SUB_1241[SUB-1241 Persistence]
      SUB_1242[SUB-1242 Responses]
        SML_1025[SML-1025 Success responses]
          NANO_2608[NANO-2608 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-247 | MAJOR | MOD-258 | api/imports/templates |  | IMPLEMENTED |  | apps/api/src/import-routes.ts |  |
| MIN-441 | MINOR | FEAT-247 | Read imports/templates/:source | Registered before /imports/:id so "templates" is never read as an id. GET /api/v1/imports/templates/:source for any signed-in session; validates ImportTemplateParamsSchema; calls importCsvTemplate; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/import-routes.ts (GET /api/v1/imports/templates/:source) | API-292, TEST-236 |
| SUB-1238 | SUB | MIN-441 | Access control | Who may call GET /api/v1/imports/templates/:source: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/templates/:source) |  |
| NANO-2606 | NANO | SUB-1238 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/templates/:source) | ROLE-001 |
| SUB-1239 | SUB | MIN-441 | Request validation | The request is parsed with ImportTemplateParamsSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/templates/:source) |  |
| SML-1023 | SMALL | SUB-1239 | ImportTemplateParamsSchema | ImportTemplateParamsSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ImportTemplateParamsSchema) | SCH-147 |
| TNY-827 | TINY | SML-1023 | Field source | source (enum, required): one of: csv_positions, csv_education, csv_skills, csv_certifications | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ImportTemplateParamsSchema.source) |  |
| NANO-2607 | NANO | TNY-827 | source: one of: csv_positions, csv_education, csv_skills, csv_certifications | source one of: csv_positions, csv_education, csv_skills, csv_certifications. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ImportTemplateParamsSchema.source) |  |
| SUB-1240 | SUB | MIN-441 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/templates/:source) |  |
| SML-1024 | SMALL | SUB-1240 | Rule importCsvTemplate | Calls importCsvTemplate (packages/domain/src/imports.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/imports.ts (importCsvTemplate) | RULE-294 |
| SUB-1241 | SUB | MIN-441 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/templates/:source) |  |
| SUB-1242 | SUB | MIN-441 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/templates/:source) |  |
| SML-1025 | SMALL | SUB-1242 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/templates/:source) |  |
| NANO-2608 | NANO | SML-1025 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (GET /api/v1/imports/templates/:source) |  |

### FEAT-249 api/imports/undo

api/imports/undo

```mermaid
mindmap
  root((api/imports/undo))
    MIN_449[MIN-449 Submit imports/:id/undo]
      SUB_1278[SUB-1278 Access control]
        NANO_2645[NANO-2645 Requires a signed-in session]
      SUB_1279[SUB-1279 Business rules]
        SML_1068[SML-1068 Rule undoImportBatch]
        SML_1069[SML-1069 Rule importedRecordInUse]
      SUB_1280[SUB-1280 Persistence]
        SML_1070[SML-1070 Writes evidence]
        SML_1071[SML-1071 Writes evidence_skills]
        SML_1072[SML-1072 Writes verified_work_histories]
        SML_1073[SML-1073 Writes import_batches]
      SUB_1281[SUB-1281 Responses]
        SML_1074[SML-1074 Success responses]
          NANO_2646[NANO-2646 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-249 | MAJOR | MOD-258 | api/imports/undo |  | IMPLEMENTED |  | apps/api/src/import-routes.ts |  |
| MIN-449 | MINOR | FEAT-249 | Submit imports/:id/undo | POST /api/v1/imports/:id/undo for any signed-in session; calls undoImportBatch, importedRecordInUse; durable (PostgreSQL); writes evidence, evidence_skills, verified_work_histories, import_batches; responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/undo) | API-295, TEST-236, TEST-247 |
| SUB-1278 | SUB | MIN-449 | Access control | Who may call POST /api/v1/imports/:id/undo: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/undo) |  |
| NANO-2645 | NANO | SUB-1278 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/undo) | ROLE-001 |
| SUB-1279 | SUB | MIN-449 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/undo) |  |
| SML-1068 | SMALL | SUB-1279 | Rule undoImportBatch | Calls undoImportBatch (packages/domain/src/imports.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/imports.ts (undoImportBatch) | RULE-305 |
| SML-1069 | SMALL | SUB-1279 | Rule importedRecordInUse | Calls importedRecordInUse (packages/domain/src/imports.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/imports.ts (importedRecordInUse) | RULE-310 |
| SUB-1280 | SUB | MIN-449 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/undo) |  |
| SML-1070 | SMALL | SUB-1280 | Writes evidence | Writes table evidence (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (evidence) | DB-003 |
| SML-1071 | SMALL | SUB-1280 | Writes evidence_skills | Writes table evidence_skills (00002_evidence_skills_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00002_evidence_skills_schema.sql (evidence_skills) | DB-012 |
| SML-1072 | SMALL | SUB-1280 | Writes verified_work_histories | Writes table verified_work_histories (00041_verified_work_history_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00041_verified_work_history_schema.sql (verified_work_histories) | DB-105 |
| SML-1073 | SMALL | SUB-1280 | Writes import_batches | Writes table import_batches (00065_import_batches.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00065_import_batches.sql (import_batches) | DB-117 |
| SUB-1281 | SUB | MIN-449 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/undo) |  |
| SML-1074 | SMALL | SUB-1281 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/undo) |  |
| NANO-2646 | NANO | SML-1074 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/import-routes.ts (POST /api/v1/imports/:id/undo) |  |


## api/internal (MOD-096)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/internal in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 1, SUB 3, SMALL 1, NANO 2. **Status:** IMPLEMENTED 9. **Verification:** PATH_LEVEL 6, VERIFIED 1.

**User roles that reach it:** anonymous.

**Known gaps:** MIN-064 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/internal))
    FEAT_154[FEAT-154 api/internal/worker-jobs]
      MIN_064[MIN-064 Read internal/worker-jobs]
```

### FEAT-154 api/internal/worker-jobs

api/internal/worker-jobs

```mermaid
mindmap
  root((api/internal/worker-jobs))
    MIN_064[MIN-064 Read internal/worker-jobs]
      SUB_233[SUB-233 Access control]
        NANO_256[NANO-256 Open to anonymous callers]
      SUB_234[SUB-234 Persistence]
      SUB_235[SUB-235 Responses]
        SML_150[SML-150 Success responses]
          NANO_257[NANO-257 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-154 | MAJOR | MOD-096 | api/internal/worker-jobs |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-064 | MINOR | FEAT-154 | Read internal/worker-jobs | Internal helper for inspecting async job dispatch (tests + local dev). Unauthenticated, so it exists ONLY in development and test: payloads carry user ids and, for email jobs, one-time codes and reference links. Staging and production observe the queue through the admin diagnostics. GET /api/v1/internal/worker-jobs for anyone (public); stateless (keeps no state); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/internal/worker-jobs) | API-279, TEST-083, TEST-092, TEST-097, TEST-102, TEST-103 ... |
| SUB-233 | SUB | MIN-064 | Access control | Who may call GET /api/v1/internal/worker-jobs: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/internal/worker-jobs) |  |
| NANO-256 | NANO | SUB-233 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/internal/worker-jobs) | ROLE-001 |
| SUB-234 | SUB | MIN-064 | Persistence | Stateless: the route keeps no state; store calls jobs.list. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/internal/worker-jobs) |  |
| SUB-235 | SUB | MIN-064 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/internal/worker-jobs) |  |
| SML-150 | SMALL | SUB-235 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/internal/worker-jobs) |  |
| NANO-257 | NANO | SML-150 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/internal/worker-jobs) |  |


## api/interviews (MOD-066)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/interviews in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 2, MINOR 13, SUB 56, SMALL 49, TINY 39, NANO 137. **Status:** IMPLEMENTED 297. **Verification:** PATH_LEVEL 266, VERIFIED 28.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-065 no first-party web caller found; MIN-066 no first-party web caller found; MIN-211 no first-party web caller found; MIN-212 no first-party web caller found; MIN-213 no first-party web caller found; MIN-214 no first-party web caller found; MIN-215 no first-party web caller found; MIN-216 no first-party web caller found; MIN-217 no first-party web caller found; MIN-218 no first-party web caller found; MIN-219 no first-party web caller found; MIN-067 no first-party web caller found; MIN-220 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/interviews))
    FEAT_046[FEAT-046 api/interviews/assessments]
      MIN_065[MIN-065 Read interviews/assessments/:id]
      MIN_066[MIN-066 Read interviews/assessments/:id/scorecards]
      MIN_211[MIN-211 Submit interviews/assessments]
      MIN_212[MIN-212 Submit interviews/assessments/:id/ai-feedback]
      MIN_213[MIN-213 Submit interviews/assessments/:id/code]
      MIN_214[MIN-214 Submit interviews/assessments/:id/consent]
      MIN_215[MIN-215 Submit interviews/assessments/:id/end]
      MIN_216[MIN-216 Submit interviews/assessments/:id/join]
      MIN_217[MIN-217 Submit interviews/assessments/:id/review]
      MIN_218[MIN-218 Submit interviews/assessments/:id/scorecard]
      MIN_219[MIN-219 Submit interviews/assessments/:id/scorecard/compensate]
    FEAT_045[FEAT-045 api/interviews/questions]
      MIN_067[MIN-067 Read interviews/questions]
      MIN_220[MIN-220 Submit interviews/questions]
```

### FEAT-046 api/interviews/assessments

api/interviews/assessments

```mermaid
mindmap
  root((api/interviews/assessments))
    MIN_065[MIN-065 Read interviews/assessments/:id]
      SUB_236[SUB-236 Access control]
        NANO_258[NANO-258 Requires a signed-in session]
        NANO_259[NANO-259 Guard: requireInterviewParticipant]
      SUB_237[SUB-237 Persistence]
      SUB_238[SUB-238 Responses]
        SML_151[SML-151 Success responses]
          NANO_260[NANO-260 HTTP 200]
        SML_152[SML-152 Failure branches]
          NANO_261[NANO-261 NOT_FOUND 404: Interview assessment id not found.]
    MIN_066[MIN-066 Read interviews/assessments/:id/scorecards]
      SUB_239[SUB-239 Access control]
        NANO_262[NANO-262 Requires a signed-in session]
        NANO_263[NANO-263 Guard: requireInterviewParticipant]
      SUB_240[SUB-240 Persistence]
      SUB_241[SUB-241 Responses]
        SML_153[SML-153 Success responses]
          NANO_264[NANO-264 HTTP 200]
        SML_154[SML-154 Failure branches]
          NANO_265[NANO-265 NOT_FOUND 404: Interview assessment id not found.]
    MIN_211[MIN-211 Submit interviews/assessments]
      SUB_847[SUB-847 Access control]
        NANO_1253[NANO-1253 Requires a signed-in session]
      SUB_848[SUB-848 Request validation]
        SML_664[SML-664 ScheduleInterviewAssessmentInputSchema]
          TNY_264[TNY-264 Field orgId]
          TNY_265[TNY-265 Field applicationId]
            NANO_2799[NANO-2799 applicationId: optional]
          TNY_266[TNY-266 Field candidateProfileId]
          TNY_267[TNY-267 Field interviewerUserId]
          TNY_268[TNY-268 Field title]
            NANO_1260[NANO-1260 title: minimum 1 characters]
            NANO_1261[NANO-1261 title: maximum 200 characters]
          TNY_269[TNY-269 Field scheduledAt]
            NANO_1262[NANO-1262 scheduledAt: must be an ISO date-time]
          TNY_270[TNY-270 Field durationMinutes]
            NANO_1263[NANO-1263 durationMinutes: must be an integer]
            NANO_1264[NANO-1264 durationMinutes: minimum 15]
            NANO_1265[NANO-1265 durationMinutes: maximum 240]
            NANO_1266[NANO-1266 durationMinutes: default 60]
          TNY_271[TNY-271 Field meetingUrl]
            NANO_1267[NANO-1267 meetingUrl: optional]
          TNY_272[TNY-272 Field questionIds]
            NANO_1268[NANO-1268 questionIds: list of guid]
            NANO_1269[NANO-1269 questionIds: default]
      SUB_849[SUB-849 Business rules]
        SML_665[SML-665 Rule scheduleInterviewAssessment]
        SML_1119[SML-1119 Rule isPlatformAdmin]
      SUB_850[SUB-850 Persistence]
      SUB_851[SUB-851 Responses]
        SML_666[SML-666 Success responses]
          NANO_1270[NANO-1270 HTTP 201]
        SML_667[SML-667 Failure branches]
          NANO_1271[NANO-1271 FORBIDDEN 403: User is not authorized to schedule i...]
          NANO_1272[NANO-1272 NOT_FOUND 404: Candidate profile input.candidatePro...]
          NANO_1273[NANO-1273 VALIDATION_FAILED 422: The interviewer must be a me...]
          NANO_1274[NANO-1274 VALIDATION_FAILED 422: applicationId must be an app...]
          NANO_1275[NANO-1275 VALIDATION_FAILED 422: questionIds must be question...]
    MIN_212[MIN-212 Submit interviews/assessments/:id/ai-feedback]
      SUB_852[SUB-852 Access control]
        NANO_1276[NANO-1276 Requires a signed-in session]
        NANO_1277[NANO-1277 Guard: requireInterviewPanel]
      SUB_853[SUB-853 Business rules]
        SML_668[SML-668 Rule generateAdvisoryAiFeedback]
      SUB_854[SUB-854 Persistence]
      SUB_855[SUB-855 Responses]
        SML_669[SML-669 Success responses]
          NANO_1278[NANO-1278 HTTP 200]
        SML_670[SML-670 Failure branches]
          NANO_1279[NANO-1279 NOT_FOUND 404: Interview assessment id not found.]
    MIN_213[MIN-213 Submit interviews/assessments/:id/code]
      SUB_856[SUB-856 Access control]
        NANO_1280[NANO-1280 Requires a signed-in session]
        NANO_1281[NANO-1281 Guard: requireInterviewParticipant]
      SUB_857[SUB-857 Request validation]
        SML_671[SML-671 ExecuteInterviewCodeInputSchema]
          TNY_273[TNY-273 Field code]
            NANO_1282[NANO-1282 code: minimum 1 characters]
            NANO_1283[NANO-1283 code: maximum 50000 characters]
          TNY_274[TNY-274 Field language]
            NANO_1284[NANO-1284 language: one of: javascript, typescript, python]
            NANO_1285[NANO-1285 language: default javascript]
          TNY_275[TNY-275 Field questionId]
            NANO_2800[NANO-2800 questionId: optional]
          TNY_276[TNY-276 Field customTestCases]
            NANO_1288[NANO-1288 customTestCases: list of object]
            NANO_1289[NANO-1289 customTestCases: optional]
      SUB_858[SUB-858 Business rules]
        SML_672[SML-672 Rule executeInterviewCode]
      SUB_859[SUB-859 Persistence]
      SUB_860[SUB-860 Responses]
        SML_673[SML-673 Success responses]
          NANO_1290[NANO-1290 HTTP 200]
        SML_674[SML-674 Failure branches]
          NANO_1291[NANO-1291 NOT_FOUND 404: Interview assessment id not found.]
          NANO_1292[NANO-1292 SERVICE_UNAVAILABLE 503: Automated code execution i...]
          NANO_1293[NANO-1293 NOT_FOUND 404: That question is not part of this in...]
    MIN_214[MIN-214 Submit interviews/assessments/:id/consent]
      SUB_861[SUB-861 Access control]
        NANO_1294[NANO-1294 Requires a signed-in session]
        NANO_1295[NANO-1295 Guard: requireInterviewParticipant]
      SUB_862[SUB-862 Request validation]
        SML_675[SML-675 SetRecordingConsentInputSchema]
          TNY_277[TNY-277 Field consent]
      SUB_863[SUB-863 Business rules]
        SML_676[SML-676 Rule updateRecordingConsent]
      SUB_864[SUB-864 Persistence]
      SUB_865[SUB-865 Responses]
        SML_677[SML-677 Success responses]
          NANO_1296[NANO-1296 HTTP 200]
        SML_678[SML-678 Failure branches]
          NANO_1297[NANO-1297 NOT_FOUND 404: Interview assessment id not found.]
    MIN_215[MIN-215 Submit interviews/assessments/:id/end]
      SUB_866[SUB-866 Access control]
        NANO_1298[NANO-1298 Requires a signed-in session]
        NANO_1299[NANO-1299 Guard: requireInterviewPanel]
      SUB_867[SUB-867 Business rules]
        SML_679[SML-679 Rule endInterviewAssessment]
      SUB_868[SUB-868 Persistence]
      SUB_869[SUB-869 Responses]
        SML_680[SML-680 Success responses]
          NANO_1300[NANO-1300 HTTP 200]
        SML_681[SML-681 Failure branches]
          NANO_1301[NANO-1301 NOT_FOUND 404: Interview assessment id not found.]
          NANO_1302[NANO-1302 VALIDATION_FAILED 422: Invalid resolution resolutio...]
    MIN_216[MIN-216 Submit interviews/assessments/:id/join]
      SUB_870[SUB-870 Access control]
        NANO_1303[NANO-1303 Requires a signed-in session]
        NANO_1304[NANO-1304 Guard: requireInterviewParticipant]
      SUB_871[SUB-871 Business rules]
        SML_682[SML-682 Rule joinInterviewAssessment]
      SUB_872[SUB-872 Persistence]
      SUB_873[SUB-873 Responses]
        SML_683[SML-683 Success responses]
          NANO_1305[NANO-1305 HTTP 200]
        SML_684[SML-684 Failure branches]
          NANO_1306[NANO-1306 NOT_FOUND 404: Interview assessment id not found.]
    MIN_217[MIN-217 Submit interviews/assessments/:id/review]
      SUB_874[SUB-874 Access control]
        NANO_1307[NANO-1307 Requires a signed-in session]
        NANO_1308[NANO-1308 Guard: requireInterviewPanel]
      SUB_875[SUB-875 Business rules]
        SML_685[SML-685 Rule reviewInterviewAssessment]
      SUB_876[SUB-876 Persistence]
      SUB_877[SUB-877 Responses]
        SML_686[SML-686 Success responses]
          NANO_1309[NANO-1309 HTTP 200]
        SML_687[SML-687 Failure branches]
          NANO_1310[NANO-1310 NOT_FOUND 404: Interview assessment id not found.]
    MIN_218[MIN-218 Submit interviews/assessments/:id/scorecard]
      SUB_878[SUB-878 Access control]
        NANO_1311[NANO-1311 Requires a signed-in session]
        NANO_1312[NANO-1312 Guard: canTransitionApplication]
        NANO_1313[NANO-1313 Guard: requireInterviewPanel]
      SUB_879[SUB-879 Request validation]
        SML_688[SML-688 SubmitInterviewScorecardInputSchema]
          TNY_278[TNY-278 Field technicalCorrectness]
            NANO_1314[NANO-1314 technicalCorrectness: must be an integer]
            NANO_1315[NANO-1315 technicalCorrectness: minimum 1]
            NANO_1316[NANO-1316 technicalCorrectness: maximum 5]
          TNY_279[TNY-279 Field communication]
            NANO_1317[NANO-1317 communication: must be an integer]
            NANO_1318[NANO-1318 communication: minimum 1]
            NANO_1319[NANO-1319 communication: maximum 5]
          TNY_280[TNY-280 Field problemSolving]
            NANO_1320[NANO-1320 problemSolving: must be an integer]
            NANO_1321[NANO-1321 problemSolving: minimum 1]
            NANO_1322[NANO-1322 problemSolving: maximum 5]
          TNY_281[TNY-281 Field codeQuality]
            NANO_1323[NANO-1323 codeQuality: must be an integer]
            NANO_1324[NANO-1324 codeQuality: minimum 1]
            NANO_1325[NANO-1325 codeQuality: maximum 5]
          TNY_282[TNY-282 Field recommendation]
            NANO_1326[NANO-1326 recommendation: one of: strong_yes, yes, neutral, n...]
          TNY_283[TNY-283 Field strengths]
            NANO_1327[NANO-1327 strengths: minimum 1 characters]
            NANO_1328[NANO-1328 strengths: maximum 5000 characters]
          TNY_284[TNY-284 Field areasForImprovement]
            NANO_1329[NANO-1329 areasForImprovement: minimum 1 characters]
            NANO_1330[NANO-1330 areasForImprovement: maximum 5000 characters]
          TNY_285[TNY-285 Field privateNotes]
            NANO_1331[NANO-1331 privateNotes: maximum 5000 characters]
            NANO_1332[NANO-1332 privateNotes: optional]
      SUB_880[SUB-880 Business rules]
        SML_689[SML-689 Rule canTransitionApplication]
        SML_690[SML-690 Rule submitInterviewScorecard]
      SUB_881[SUB-881 Persistence]
        SML_691[SML-691 Writes job_applications]
        SML_692[SML-692 Writes application_evidence]
      SUB_882[SUB-882 Responses]
        SML_693[SML-693 Success responses]
          NANO_1333[NANO-1333 HTTP 201]
        SML_694[SML-694 Failure branches]
          NANO_1334[NANO-1334 NOT_FOUND 404: Interview assessment id not found.]
          NANO_1335[NANO-1335 FORBIDDEN 403: Candidates are not authorized to sub...]
    MIN_219[MIN-219 Submit interviews/assessments/:id/scorecard/compensate]
      SUB_883[SUB-883 Access control]
        NANO_1336[NANO-1336 Requires a signed-in session]
        NANO_1337[NANO-1337 Guard: requireInterviewPanel]
      SUB_884[SUB-884 Request validation]
        SML_695[SML-695 CompensateInterviewScorecardInputSchema]
          TNY_286[TNY-286 Field technicalCorrectness]
            NANO_1338[NANO-1338 technicalCorrectness: must be an integer]
            NANO_1339[NANO-1339 technicalCorrectness: minimum 1]
            NANO_1340[NANO-1340 technicalCorrectness: maximum 5]
          TNY_287[TNY-287 Field communication]
            NANO_1341[NANO-1341 communication: must be an integer]
            NANO_1342[NANO-1342 communication: minimum 1]
            NANO_1343[NANO-1343 communication: maximum 5]
          TNY_288[TNY-288 Field problemSolving]
            NANO_1344[NANO-1344 problemSolving: must be an integer]
            NANO_1345[NANO-1345 problemSolving: minimum 1]
            NANO_1346[NANO-1346 problemSolving: maximum 5]
          TNY_289[TNY-289 Field codeQuality]
            NANO_1347[NANO-1347 codeQuality: must be an integer]
            NANO_1348[NANO-1348 codeQuality: minimum 1]
            NANO_1349[NANO-1349 codeQuality: maximum 5]
          TNY_290[TNY-290 Field recommendation]
            NANO_1350[NANO-1350 recommendation: one of: strong_yes, yes, neutral, n...]
          TNY_291[TNY-291 Field strengths]
            NANO_1351[NANO-1351 strengths: minimum 1 characters]
            NANO_1352[NANO-1352 strengths: maximum 5000 characters]
          TNY_292[TNY-292 Field areasForImprovement]
            NANO_1353[NANO-1353 areasForImprovement: minimum 1 characters]
            NANO_1354[NANO-1354 areasForImprovement: maximum 5000 characters]
          TNY_293[TNY-293 Field compensationReason]
            NANO_1355[NANO-1355 compensationReason: minimum 1 characters]
            NANO_1356[NANO-1356 compensationReason: maximum 1000 characters]
          TNY_294[TNY-294 Field privateNotes]
            NANO_1357[NANO-1357 privateNotes: maximum 5000 characters]
            NANO_1358[NANO-1358 privateNotes: optional]
      SUB_885[SUB-885 Business rules]
        SML_696[SML-696 Rule compensateInterviewScorecard]
      SUB_886[SUB-886 Persistence]
      SUB_887[SUB-887 Responses]
        SML_697[SML-697 Success responses]
          NANO_1359[NANO-1359 HTTP 201]
        SML_698[SML-698 Failure branches]
          NANO_1360[NANO-1360 NOT_FOUND 404: Interview assessment id not found.]
          NANO_1361[NANO-1361 FORBIDDEN 403: Candidates are not authorized to sub...]
          NANO_1362[NANO-1362 NOT_FOUND 404: No existing scorecard found to compe...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-046 | MAJOR | MOD-066 | api/interviews/assessments |  | IMPLEMENTED |  | apps/api/src/interview-routes.ts |  |
| MIN-065 | MINOR | FEAT-046 | Read interviews/assessments/:id | GET /api/v1/interviews/assessments/:id for any signed-in session; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id) | API-066, TEST-137, TEST-142, TEST-216, TEST-296 |
| SUB-236 | SUB | MIN-065 | Access control | Who may call GET /api/v1/interviews/assessments/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id) |  |
| NANO-258 | NANO | SUB-236 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id) | ROLE-001 |
| NANO-259 | NANO | SUB-236 | Guard: requireInterviewParticipant | Guard requireInterviewParticipant must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id) |  |
| SUB-237 | SUB | MIN-065 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id) |  |
| SUB-238 | SUB | MIN-065 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id) |  |
| SML-151 | SMALL | SUB-238 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id) |  |
| NANO-260 | NANO | SML-151 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id) |  |
| SML-152 | SMALL | SUB-238 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id) |  |
| NANO-261 | NANO | SML-152 | NOT_FOUND 404: Interview assessment ${id} not found. | Throws DomainError(NOT_FOUND) "Interview assessment ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-079 |
| MIN-066 | MINOR | FEAT-046 | Read interviews/assessments/:id/scorecards | GET /api/v1/interviews/assessments/:id/scorecards for any signed-in session; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id/scorecards) | API-073, TEST-137, TEST-216 |
| SUB-239 | SUB | MIN-066 | Access control | Who may call GET /api/v1/interviews/assessments/:id/scorecards: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id/scorecards) |  |
| NANO-262 | NANO | SUB-239 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id/scorecards) | ROLE-001 |
| NANO-263 | NANO | SUB-239 | Guard: requireInterviewParticipant | Guard requireInterviewParticipant must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id/scorecards) |  |
| SUB-240 | SUB | MIN-066 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id/scorecards) |  |
| SUB-241 | SUB | MIN-066 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id/scorecards) |  |
| SML-153 | SMALL | SUB-241 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id/scorecards) |  |
| NANO-264 | NANO | SML-153 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id/scorecards) |  |
| SML-154 | SMALL | SUB-241 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/assessments/:id/scorecards) |  |
| NANO-265 | NANO | SML-154 | NOT_FOUND 404: Interview assessment ${id} not found. | Throws DomainError(NOT_FOUND) "Interview assessment ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-079 |
| MIN-211 | MINOR | FEAT-046 | Submit interviews/assessments | POST /api/v1/interviews/assessments for any signed-in session; validates ScheduleInterviewAssessmentInputSchema; calls scheduleInterviewAssessment, isPlatformAdmin; durable (PostgreSQL); responds 201; 5 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments) | API-065, TEST-137, TEST-142, TEST-216, TEST-296 |
| SUB-847 | SUB | MIN-211 | Access control | Who may call POST /api/v1/interviews/assessments: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments) |  |
| NANO-1253 | NANO | SUB-847 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments) | ROLE-001 |
| SUB-848 | SUB | MIN-211 | Request validation | The request is parsed with ScheduleInterviewAssessmentInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments) |  |
| SML-664 | SMALL | SUB-848 | ScheduleInterviewAssessmentInputSchema | ScheduleInterviewAssessmentInputSchema: 9 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema) | SCH-089 |
| TNY-264 | TINY | SML-664 | Field orgId | orgId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.orgId) |  |
| TNY-265 | TINY | SML-664 | Field applicationId | applicationId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.applicationId) |  |
| NANO-2799 | NANO | TNY-265 | applicationId: optional | applicationId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.applicationId) |  |
| TNY-266 | TINY | SML-664 | Field candidateProfileId | candidateProfileId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.candidateProfileId) |  |
| TNY-267 | TINY | SML-664 | Field interviewerUserId | interviewerUserId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.interviewerUserId) |  |
| TNY-268 | TINY | SML-664 | Field title | title (string, required): minimum 1 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.title) |  |
| NANO-1260 | NANO | TNY-268 | title: minimum 1 characters | title minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.title) |  |
| NANO-1261 | NANO | TNY-268 | title: maximum 200 characters | title maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.title) |  |
| TNY-269 | TINY | SML-664 | Field scheduledAt | scheduledAt (string, required): must be an ISO date-time | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.scheduledAt) |  |
| NANO-1262 | NANO | TNY-269 | scheduledAt: must be an ISO date-time | scheduledAt must be an ISO date-time. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.scheduledAt) |  |
| TNY-270 | TINY | SML-664 | Field durationMinutes | durationMinutes (number, optional): must be an integer; minimum 15; maximum 240; default 60 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.durationMinutes) |  |
| NANO-1263 | NANO | TNY-270 | durationMinutes: must be an integer | durationMinutes must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.durationMinutes) |  |
| NANO-1264 | NANO | TNY-270 | durationMinutes: minimum 15 | durationMinutes minimum 15. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.durationMinutes) |  |
| NANO-1265 | NANO | TNY-270 | durationMinutes: maximum 240 | durationMinutes maximum 240. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.durationMinutes) |  |
| NANO-1266 | NANO | TNY-270 | durationMinutes: default 60 | durationMinutes default 60. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.durationMinutes) |  |
| TNY-271 | TINY | SML-664 | Field meetingUrl | meetingUrl (httpUrl(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.meetingUrl) |  |
| NANO-1267 | NANO | TNY-271 | meetingUrl: optional | meetingUrl optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.meetingUrl) |  |
| TNY-272 | TINY | SML-664 | Field questionIds | questionIds (array, optional): list of guid; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.questionIds) |  |
| NANO-1268 | NANO | TNY-272 | questionIds: list of guid | questionIds list of guid. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.questionIds) |  |
| NANO-1269 | NANO | TNY-272 | questionIds: default [] | questionIds default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScheduleInterviewAssessmentInputSchema.questionIds) |  |
| SUB-849 | SUB | MIN-211 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments) |  |
| SML-665 | SMALL | SUB-849 | Rule scheduleInterviewAssessment | Calls scheduleInterviewAssessment (packages/domain/src/technical-interview.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/technical-interview.ts (scheduleInterviewAssessment) | RULE-253 |
| SML-1119 | SMALL | SUB-849 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-850 | SUB | MIN-211 | Persistence | Durable: writes go through the PostgreSQL store; store calls interviews.saveAssessment. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments) |  |
| SUB-851 | SUB | MIN-211 | Responses | Success 201; 5 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments) |  |
| SML-666 | SMALL | SUB-851 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments) |  |
| NANO-1270 | NANO | SML-666 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments) |  |
| SML-667 | SMALL | SUB-851 | Failure branches | 5 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments) |  |
| NANO-1271 | NANO | SML-667 | FORBIDDEN 403: User is not authorized to schedule interviews for this organization. | Throws DomainError(FORBIDDEN) "User is not authorized to schedule interviews for this organization." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-074 |
| NANO-1272 | NANO | SML-667 | NOT_FOUND 404: Candidate profile ${input.candidateProfileId} not found. | Throws DomainError(NOT_FOUND) "Candidate profile ${input.candidateProfileId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-075 |
| NANO-1273 | NANO | SML-667 | VALIDATION_FAILED 422: The interviewer must be a member of the hiring organization. | Throws DomainError(VALIDATION_FAILED) "The interviewer must be a member of the hiring organization." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-076 |
| NANO-1274 | NANO | SML-667 | VALIDATION_FAILED 422: applicationId must be an application to one of this organization's job | Throws DomainError(VALIDATION_FAILED) "applicationId must be an application to one of this organization's jobs from this candidate." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-077 |
| NANO-1275 | NANO | SML-667 | VALIDATION_FAILED 422: questionIds must be questions from this organization's own question ba | Throws DomainError(VALIDATION_FAILED) "questionIds must be questions from this organization's own question bank." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-078 |
| MIN-212 | MINOR | FEAT-046 | Submit interviews/assessments/:id/ai-feedback | POST /api/v1/interviews/assessments/:id/ai-feedback for any signed-in session; calls generateAdvisoryAiFeedback; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/ai-feedback) | API-074, TEST-137, TEST-216 |
| SUB-852 | SUB | MIN-212 | Access control | Who may call POST /api/v1/interviews/assessments/:id/ai-feedback: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/ai-feedback) |  |
| NANO-1276 | NANO | SUB-852 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/ai-feedback) | ROLE-001 |
| NANO-1277 | NANO | SUB-852 | Guard: requireInterviewPanel | Guard requireInterviewPanel must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/ai-feedback) |  |
| SUB-853 | SUB | MIN-212 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/ai-feedback) |  |
| SML-668 | SMALL | SUB-853 | Rule generateAdvisoryAiFeedback | Calls generateAdvisoryAiFeedback (packages/domain/src/technical-interview.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/technical-interview.ts (generateAdvisoryAiFeedback) | RULE-260 |
| SUB-854 | SUB | MIN-212 | Persistence | Durable: writes go through the PostgreSQL store; store calls interviews.saveAiFeedback. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/ai-feedback) |  |
| SUB-855 | SUB | MIN-212 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/ai-feedback) |  |
| SML-669 | SMALL | SUB-855 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/ai-feedback) |  |
| NANO-1278 | NANO | SML-669 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/ai-feedback) |  |
| SML-670 | SMALL | SUB-855 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/ai-feedback) |  |
| NANO-1279 | NANO | SML-670 | NOT_FOUND 404: Interview assessment ${id} not found. | Throws DomainError(NOT_FOUND) "Interview assessment ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-079 |
| MIN-213 | MINOR | FEAT-046 | Submit interviews/assessments/:id/code | POST /api/v1/interviews/assessments/:id/code for any signed-in session; validates ExecuteInterviewCodeInputSchema; calls executeInterviewCode; stateless (keeps no state); responds 200; 3 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/code) | API-070, TEST-137, TEST-142, TEST-216 |
| SUB-856 | SUB | MIN-213 | Access control | Who may call POST /api/v1/interviews/assessments/:id/code: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/code) |  |
| NANO-1280 | NANO | SUB-856 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/code) | ROLE-001 |
| NANO-1281 | NANO | SUB-856 | Guard: requireInterviewParticipant | Guard requireInterviewParticipant must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/code) |  |
| SUB-857 | SUB | MIN-213 | Request validation | The request is parsed with ExecuteInterviewCodeInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/code) |  |
| SML-671 | SMALL | SUB-857 | ExecuteInterviewCodeInputSchema | ExecuteInterviewCodeInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema) | SCH-093 |
| TNY-273 | TINY | SML-671 | Field code | code (string, required): minimum 1 characters; maximum 50000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema.code) |  |
| NANO-1282 | NANO | TNY-273 | code: minimum 1 characters | code minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema.code) |  |
| NANO-1283 | NANO | TNY-273 | code: maximum 50000 characters | code maximum 50000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema.code) |  |
| TNY-274 | TINY | SML-671 | Field language | language (enum, optional): one of: javascript, typescript, python; default 'javascript' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema.language) |  |
| NANO-1284 | NANO | TNY-274 | language: one of: javascript, typescript, python | language one of: javascript, typescript, python. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema.language) |  |
| NANO-1285 | NANO | TNY-274 | language: default 'javascript' | language default 'javascript'; message "javascript". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema.language) |  |
| TNY-275 | TINY | SML-671 | Field questionId | questionId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema.questionId) |  |
| NANO-2800 | NANO | TNY-275 | questionId: optional | questionId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema.questionId) |  |
| TNY-276 | TINY | SML-671 | Field customTestCases | customTestCases (array, optional): list of object; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema.customTestCases) |  |
| NANO-1288 | NANO | TNY-276 | customTestCases: list of object | customTestCases list of object. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema.customTestCases) |  |
| NANO-1289 | NANO | TNY-276 | customTestCases: optional | customTestCases optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteInterviewCodeInputSchema.customTestCases) |  |
| SUB-858 | SUB | MIN-213 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/code) |  |
| SML-672 | SMALL | SUB-858 | Rule executeInterviewCode | Calls executeInterviewCode (packages/domain/src/technical-interview.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/technical-interview.ts (executeInterviewCode) | RULE-261 |
| SUB-859 | SUB | MIN-213 | Persistence | Stateless: the route keeps no state. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/code) |  |
| SUB-860 | SUB | MIN-213 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/code) |  |
| SML-673 | SMALL | SUB-860 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/code) |  |
| NANO-1290 | NANO | SML-673 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/code) |  |
| SML-674 | SMALL | SUB-860 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/code) |  |
| NANO-1291 | NANO | SML-674 | NOT_FOUND 404: Interview assessment ${id} not found. | Throws DomainError(NOT_FOUND) "Interview assessment ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-079 |
| NANO-1292 | NANO | SML-674 | SERVICE_UNAVAILABLE 503: Automated code execution is unavailable until a real isolated sandbox  | Throws DomainError(SERVICE_UNAVAILABLE) "Automated code execution is unavailable until a real isolated sandbox is configured." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-081 |
| NANO-1293 | NANO | SML-674 | NOT_FOUND 404: That question is not part of this interview. | Throws DomainError(NOT_FOUND) "That question is not part of this interview." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-082 |
| MIN-214 | MINOR | FEAT-046 | Submit interviews/assessments/:id/consent | POST /api/v1/interviews/assessments/:id/consent for any signed-in session; validates SetRecordingConsentInputSchema; calls updateRecordingConsent; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/consent) | API-068, TEST-137, TEST-216 |
| SUB-861 | SUB | MIN-214 | Access control | Who may call POST /api/v1/interviews/assessments/:id/consent: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/consent) |  |
| NANO-1294 | NANO | SUB-861 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/consent) | ROLE-001 |
| NANO-1295 | NANO | SUB-861 | Guard: requireInterviewParticipant | Guard requireInterviewParticipant must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/consent) |  |
| SUB-862 | SUB | MIN-214 | Request validation | The request is parsed with SetRecordingConsentInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/consent) |  |
| SML-675 | SMALL | SUB-862 | SetRecordingConsentInputSchema | SetRecordingConsentInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SetRecordingConsentInputSchema) | SCH-090 |
| TNY-277 | TINY | SML-675 | Field consent | consent (boolean, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SetRecordingConsentInputSchema.consent) |  |
| SUB-863 | SUB | MIN-214 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/consent) |  |
| SML-676 | SMALL | SUB-863 | Rule updateRecordingConsent | Calls updateRecordingConsent (packages/domain/src/technical-interview.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/technical-interview.ts (updateRecordingConsent) | RULE-255 |
| SUB-864 | SUB | MIN-214 | Persistence | Durable: writes go through the PostgreSQL store; store calls interviews.saveAssessment. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/consent) |  |
| SUB-865 | SUB | MIN-214 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/consent) |  |
| SML-677 | SMALL | SUB-865 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/consent) |  |
| NANO-1296 | NANO | SML-677 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/consent) |  |
| SML-678 | SMALL | SUB-865 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/consent) |  |
| NANO-1297 | NANO | SML-678 | NOT_FOUND 404: Interview assessment ${id} not found. | Throws DomainError(NOT_FOUND) "Interview assessment ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-079 |
| MIN-215 | MINOR | FEAT-046 | Submit interviews/assessments/:id/end | POST /api/v1/interviews/assessments/:id/end for any signed-in session; calls endInterviewAssessment; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/end) | API-069, TEST-137, TEST-216 |
| SUB-866 | SUB | MIN-215 | Access control | Who may call POST /api/v1/interviews/assessments/:id/end: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/end) |  |
| NANO-1298 | NANO | SUB-866 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/end) | ROLE-001 |
| NANO-1299 | NANO | SUB-866 | Guard: requireInterviewPanel | Guard requireInterviewPanel must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/end) |  |
| SUB-867 | SUB | MIN-215 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/end) |  |
| SML-679 | SMALL | SUB-867 | Rule endInterviewAssessment | Calls endInterviewAssessment (packages/domain/src/technical-interview.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/technical-interview.ts (endInterviewAssessment) | RULE-256 |
| SUB-868 | SUB | MIN-215 | Persistence | Durable: writes go through the PostgreSQL store; store calls interviews.saveAssessment. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/end) |  |
| SUB-869 | SUB | MIN-215 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/end) |  |
| SML-680 | SMALL | SUB-869 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/end) |  |
| NANO-1300 | NANO | SML-680 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/end) |  |
| SML-681 | SMALL | SUB-869 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/end) |  |
| NANO-1301 | NANO | SML-681 | NOT_FOUND 404: Interview assessment ${id} not found. | Throws DomainError(NOT_FOUND) "Interview assessment ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-079 |
| NANO-1302 | NANO | SML-681 | VALIDATION_FAILED 422: Invalid resolution '${resolution}'. Must be completed, cancelled, or n | Throws DomainError(VALIDATION_FAILED) "Invalid resolution '${resolution}'. Must be completed, cancelled, or no_show." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-080 |
| MIN-216 | MINOR | FEAT-046 | Submit interviews/assessments/:id/join | POST /api/v1/interviews/assessments/:id/join for any signed-in session; calls joinInterviewAssessment; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/join) | API-067, TEST-137, TEST-216 |
| SUB-870 | SUB | MIN-216 | Access control | Who may call POST /api/v1/interviews/assessments/:id/join: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/join) |  |
| NANO-1303 | NANO | SUB-870 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/join) | ROLE-001 |
| NANO-1304 | NANO | SUB-870 | Guard: requireInterviewParticipant | Guard requireInterviewParticipant must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/join) |  |
| SUB-871 | SUB | MIN-216 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/join) |  |
| SML-682 | SMALL | SUB-871 | Rule joinInterviewAssessment | Calls joinInterviewAssessment (packages/domain/src/technical-interview.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/technical-interview.ts (joinInterviewAssessment) | RULE-254 |
| SUB-872 | SUB | MIN-216 | Persistence | Durable: writes go through the PostgreSQL store; store calls interviews.saveAssessment. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/join) |  |
| SUB-873 | SUB | MIN-216 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/join) |  |
| SML-683 | SMALL | SUB-873 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/join) |  |
| NANO-1305 | NANO | SML-683 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/join) |  |
| SML-684 | SMALL | SUB-873 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/join) |  |
| NANO-1306 | NANO | SML-684 | NOT_FOUND 404: Interview assessment ${id} not found. | Throws DomainError(NOT_FOUND) "Interview assessment ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-079 |
| MIN-217 | MINOR | FEAT-046 | Submit interviews/assessments/:id/review | POST /api/v1/interviews/assessments/:id/review for any signed-in session; calls reviewInterviewAssessment; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/review) | API-075, TEST-137, TEST-216 |
| SUB-874 | SUB | MIN-217 | Access control | Who may call POST /api/v1/interviews/assessments/:id/review: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/review) |  |
| NANO-1307 | NANO | SUB-874 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/review) | ROLE-001 |
| NANO-1308 | NANO | SUB-874 | Guard: requireInterviewPanel | Guard requireInterviewPanel must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/review) |  |
| SUB-875 | SUB | MIN-217 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/review) |  |
| SML-685 | SMALL | SUB-875 | Rule reviewInterviewAssessment | Calls reviewInterviewAssessment (packages/domain/src/technical-interview.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/technical-interview.ts (reviewInterviewAssessment) | RULE-259 |
| SUB-876 | SUB | MIN-217 | Persistence | Durable: writes go through the PostgreSQL store; store calls interviews.saveAssessment. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/review) |  |
| SUB-877 | SUB | MIN-217 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/review) |  |
| SML-686 | SMALL | SUB-877 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/review) |  |
| NANO-1309 | NANO | SML-686 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/review) |  |
| SML-687 | SMALL | SUB-877 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/review) |  |
| NANO-1310 | NANO | SML-687 | NOT_FOUND 404: Interview assessment ${id} not found. | Throws DomainError(NOT_FOUND) "Interview assessment ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-079 |
| MIN-218 | MINOR | FEAT-046 | Submit interviews/assessments/:id/scorecard | POST /api/v1/interviews/assessments/:id/scorecard for any signed-in session; validates SubmitInterviewScorecardInputSchema; calls canTransitionApplication, submitInterviewScorecard; durable (PostgreSQL); writes job_applications, application_evidence; responds 201; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) | API-071, TEST-137, TEST-142, TEST-216 |
| SUB-878 | SUB | MIN-218 | Access control | Who may call POST /api/v1/interviews/assessments/:id/scorecard: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) |  |
| NANO-1311 | NANO | SUB-878 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) | ROLE-001 |
| NANO-1312 | NANO | SUB-878 | Guard: canTransitionApplication | Guard canTransitionApplication must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) |  |
| NANO-1313 | NANO | SUB-878 | Guard: requireInterviewPanel | Guard requireInterviewPanel must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) |  |
| SUB-879 | SUB | MIN-218 | Request validation | The request is parsed with SubmitInterviewScorecardInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) |  |
| SML-688 | SMALL | SUB-879 | SubmitInterviewScorecardInputSchema | SubmitInterviewScorecardInputSchema: 8 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema) | SCH-091 |
| TNY-278 | TINY | SML-688 | Field technicalCorrectness | technicalCorrectness (number, required): must be an integer; minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.technicalCorrectness) |  |
| NANO-1314 | NANO | TNY-278 | technicalCorrectness: must be an integer | technicalCorrectness must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.technicalCorrectness) |  |
| NANO-1315 | NANO | TNY-278 | technicalCorrectness: minimum 1 | technicalCorrectness minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.technicalCorrectness) |  |
| NANO-1316 | NANO | TNY-278 | technicalCorrectness: maximum 5 | technicalCorrectness maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.technicalCorrectness) |  |
| TNY-279 | TINY | SML-688 | Field communication | communication (number, required): must be an integer; minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.communication) |  |
| NANO-1317 | NANO | TNY-279 | communication: must be an integer | communication must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.communication) |  |
| NANO-1318 | NANO | TNY-279 | communication: minimum 1 | communication minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.communication) |  |
| NANO-1319 | NANO | TNY-279 | communication: maximum 5 | communication maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.communication) |  |
| TNY-280 | TINY | SML-688 | Field problemSolving | problemSolving (number, required): must be an integer; minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.problemSolving) |  |
| NANO-1320 | NANO | TNY-280 | problemSolving: must be an integer | problemSolving must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.problemSolving) |  |
| NANO-1321 | NANO | TNY-280 | problemSolving: minimum 1 | problemSolving minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.problemSolving) |  |
| NANO-1322 | NANO | TNY-280 | problemSolving: maximum 5 | problemSolving maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.problemSolving) |  |
| TNY-281 | TINY | SML-688 | Field codeQuality | codeQuality (number, required): must be an integer; minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.codeQuality) |  |
| NANO-1323 | NANO | TNY-281 | codeQuality: must be an integer | codeQuality must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.codeQuality) |  |
| NANO-1324 | NANO | TNY-281 | codeQuality: minimum 1 | codeQuality minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.codeQuality) |  |
| NANO-1325 | NANO | TNY-281 | codeQuality: maximum 5 | codeQuality maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.codeQuality) |  |
| TNY-282 | TINY | SML-688 | Field recommendation | recommendation (enum, required): one of: strong_yes, yes, neutral, no, strong_no | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.recommendation) |  |
| NANO-1326 | NANO | TNY-282 | recommendation: one of: strong_yes, yes, neutral, no, strong_no | recommendation one of: strong_yes, yes, neutral, no, strong_no. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.recommendation) |  |
| TNY-283 | TINY | SML-688 | Field strengths | strengths (string, required): minimum 1 characters; maximum 5000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.strengths) |  |
| NANO-1327 | NANO | TNY-283 | strengths: minimum 1 characters | strengths minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.strengths) |  |
| NANO-1328 | NANO | TNY-283 | strengths: maximum 5000 characters | strengths maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.strengths) |  |
| TNY-284 | TINY | SML-688 | Field areasForImprovement | areasForImprovement (string, required): minimum 1 characters; maximum 5000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.areasForImprovement) |  |
| NANO-1329 | NANO | TNY-284 | areasForImprovement: minimum 1 characters | areasForImprovement minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.areasForImprovement) |  |
| NANO-1330 | NANO | TNY-284 | areasForImprovement: maximum 5000 characters | areasForImprovement maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.areasForImprovement) |  |
| TNY-285 | TINY | SML-688 | Field privateNotes | privateNotes (string, optional): maximum 5000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.privateNotes) |  |
| NANO-1331 | NANO | TNY-285 | privateNotes: maximum 5000 characters | privateNotes maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.privateNotes) |  |
| NANO-1332 | NANO | TNY-285 | privateNotes: optional | privateNotes optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInterviewScorecardInputSchema.privateNotes) |  |
| SUB-880 | SUB | MIN-218 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) |  |
| SML-689 | SMALL | SUB-880 | Rule canTransitionApplication | Calls canTransitionApplication (packages/domain/src/core.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/core.ts (canTransitionApplication) | RULE-086 |
| SML-690 | SMALL | SUB-880 | Rule submitInterviewScorecard | Calls submitInterviewScorecard (packages/domain/src/technical-interview.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/technical-interview.ts (submitInterviewScorecard) | RULE-257 |
| SUB-881 | SUB | MIN-218 | Persistence | Durable: writes go through the PostgreSQL store; store calls interviews.saveScorecard. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) |  |
| SML-691 | SMALL | SUB-881 | Writes job_applications | Writes table job_applications (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (job_applications) | DB-007 |
| SML-692 | SMALL | SUB-881 | Writes application_evidence | Writes table application_evidence (00003_jobs_applications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00003_jobs_applications_schema.sql (application_evidence) | DB-014 |
| SUB-882 | SUB | MIN-218 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) |  |
| SML-693 | SMALL | SUB-882 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) |  |
| NANO-1333 | NANO | SML-693 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) |  |
| SML-694 | SMALL | SUB-882 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard) |  |
| NANO-1334 | NANO | SML-694 | NOT_FOUND 404: Interview assessment ${id} not found. | Throws DomainError(NOT_FOUND) "Interview assessment ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-079 |
| NANO-1335 | NANO | SML-694 | FORBIDDEN 403: Candidates are not authorized to submit interview scorecards. | Throws DomainError(FORBIDDEN) "Candidates are not authorized to submit interview scorecards." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-083 |
| MIN-219 | MINOR | FEAT-046 | Submit interviews/assessments/:id/scorecard/compensate | POST /api/v1/interviews/assessments/:id/scorecard/compensate for any signed-in session; validates CompensateInterviewScorecardInputSchema; calls compensateInterviewScorecard; durable (PostgreSQL); responds 201; 3 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard/compensate) | API-072, TEST-137, TEST-216 |
| SUB-883 | SUB | MIN-219 | Access control | Who may call POST /api/v1/interviews/assessments/:id/scorecard/compensate: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard/compensate) |  |
| NANO-1336 | NANO | SUB-883 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard/compensate) | ROLE-001 |
| NANO-1337 | NANO | SUB-883 | Guard: requireInterviewPanel | Guard requireInterviewPanel must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard/compensate) |  |
| SUB-884 | SUB | MIN-219 | Request validation | The request is parsed with CompensateInterviewScorecardInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard/compensate) |  |
| SML-695 | SMALL | SUB-884 | CompensateInterviewScorecardInputSchema | CompensateInterviewScorecardInputSchema: 9 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema) | SCH-092 |
| TNY-286 | TINY | SML-695 | Field technicalCorrectness | technicalCorrectness (number, required): must be an integer; minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.technicalCorrectness) |  |
| NANO-1338 | NANO | TNY-286 | technicalCorrectness: must be an integer | technicalCorrectness must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.technicalCorrectness) |  |
| NANO-1339 | NANO | TNY-286 | technicalCorrectness: minimum 1 | technicalCorrectness minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.technicalCorrectness) |  |
| NANO-1340 | NANO | TNY-286 | technicalCorrectness: maximum 5 | technicalCorrectness maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.technicalCorrectness) |  |
| TNY-287 | TINY | SML-695 | Field communication | communication (number, required): must be an integer; minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.communication) |  |
| NANO-1341 | NANO | TNY-287 | communication: must be an integer | communication must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.communication) |  |
| NANO-1342 | NANO | TNY-287 | communication: minimum 1 | communication minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.communication) |  |
| NANO-1343 | NANO | TNY-287 | communication: maximum 5 | communication maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.communication) |  |
| TNY-288 | TINY | SML-695 | Field problemSolving | problemSolving (number, required): must be an integer; minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.problemSolving) |  |
| NANO-1344 | NANO | TNY-288 | problemSolving: must be an integer | problemSolving must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.problemSolving) |  |
| NANO-1345 | NANO | TNY-288 | problemSolving: minimum 1 | problemSolving minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.problemSolving) |  |
| NANO-1346 | NANO | TNY-288 | problemSolving: maximum 5 | problemSolving maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.problemSolving) |  |
| TNY-289 | TINY | SML-695 | Field codeQuality | codeQuality (number, required): must be an integer; minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.codeQuality) |  |
| NANO-1347 | NANO | TNY-289 | codeQuality: must be an integer | codeQuality must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.codeQuality) |  |
| NANO-1348 | NANO | TNY-289 | codeQuality: minimum 1 | codeQuality minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.codeQuality) |  |
| NANO-1349 | NANO | TNY-289 | codeQuality: maximum 5 | codeQuality maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.codeQuality) |  |
| TNY-290 | TINY | SML-695 | Field recommendation | recommendation (enum, required): one of: strong_yes, yes, neutral, no, strong_no | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.recommendation) |  |
| NANO-1350 | NANO | TNY-290 | recommendation: one of: strong_yes, yes, neutral, no, strong_no | recommendation one of: strong_yes, yes, neutral, no, strong_no. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.recommendation) |  |
| TNY-291 | TINY | SML-695 | Field strengths | strengths (string, required): minimum 1 characters; maximum 5000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.strengths) |  |
| NANO-1351 | NANO | TNY-291 | strengths: minimum 1 characters | strengths minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.strengths) |  |
| NANO-1352 | NANO | TNY-291 | strengths: maximum 5000 characters | strengths maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.strengths) |  |
| TNY-292 | TINY | SML-695 | Field areasForImprovement | areasForImprovement (string, required): minimum 1 characters; maximum 5000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.areasForImprovement) |  |
| NANO-1353 | NANO | TNY-292 | areasForImprovement: minimum 1 characters | areasForImprovement minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.areasForImprovement) |  |
| NANO-1354 | NANO | TNY-292 | areasForImprovement: maximum 5000 characters | areasForImprovement maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.areasForImprovement) |  |
| TNY-293 | TINY | SML-695 | Field compensationReason | compensationReason (string, required): minimum 1 characters; maximum 1000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.compensationReason) |  |
| NANO-1355 | NANO | TNY-293 | compensationReason: minimum 1 characters | compensationReason minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.compensationReason) |  |
| NANO-1356 | NANO | TNY-293 | compensationReason: maximum 1000 characters | compensationReason maximum 1000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.compensationReason) |  |
| TNY-294 | TINY | SML-695 | Field privateNotes | privateNotes (string, optional): maximum 5000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.privateNotes) |  |
| NANO-1357 | NANO | TNY-294 | privateNotes: maximum 5000 characters | privateNotes maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.privateNotes) |  |
| NANO-1358 | NANO | TNY-294 | privateNotes: optional | privateNotes optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CompensateInterviewScorecardInputSchema.privateNotes) |  |
| SUB-885 | SUB | MIN-219 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard/compensate) |  |
| SML-696 | SMALL | SUB-885 | Rule compensateInterviewScorecard | Calls compensateInterviewScorecard (packages/domain/src/technical-interview.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/technical-interview.ts (compensateInterviewScorecard) | RULE-258 |
| SUB-886 | SUB | MIN-219 | Persistence | Durable: writes go through the PostgreSQL store; store calls interviews.saveScorecard. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard/compensate) |  |
| SUB-887 | SUB | MIN-219 | Responses | Success 201; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard/compensate) |  |
| SML-697 | SMALL | SUB-887 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard/compensate) |  |
| NANO-1359 | NANO | SML-697 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard/compensate) |  |
| SML-698 | SMALL | SUB-887 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/assessments/:id/scorecard/compensate) |  |
| NANO-1360 | NANO | SML-698 | NOT_FOUND 404: Interview assessment ${id} not found. | Throws DomainError(NOT_FOUND) "Interview assessment ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-079 |
| NANO-1361 | NANO | SML-698 | FORBIDDEN 403: Candidates are not authorized to submit scorecard compensations. | Throws DomainError(FORBIDDEN) "Candidates are not authorized to submit scorecard compensations." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-084 |
| NANO-1362 | NANO | SML-698 | NOT_FOUND 404: No existing scorecard found to compensate. | Throws DomainError(NOT_FOUND) "No existing scorecard found to compensate." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-085 |

### FEAT-045 api/interviews/questions

api/interviews/questions

```mermaid
mindmap
  root((api/interviews/questions))
    MIN_067[MIN-067 Read interviews/questions]
      SUB_242[SUB-242 Access control]
        NANO_266[NANO-266 Requires a signed-in session]
        NANO_270[NANO-270 Guard: requireInterviewPanel]
        NANO_271[NANO-271 Guard: requireInterviewParticipant]
      SUB_1289[SUB-1289 Business rules]
        SML_1096[SML-1096 Rule isPlatformAdmin]
        SML_1097[SML-1097 Rule assertMayViewQuestionBank]
      SUB_243[SUB-243 Persistence]
      SUB_244[SUB-244 Responses]
        SML_155[SML-155 Success responses]
          NANO_272[NANO-272 HTTP 200]
        SML_156[SML-156 Failure branches]
          NANO_273[NANO-273 VALIDATION_FAILED 422: orgId query parameter is requ...]
          NANO_275[NANO-275 FORBIDDEN 403: User is not a member of the requested...]
          NANO_276[NANO-276 FORBIDDEN 403: Only the hiring team can do this for...]
          NANO_277[NANO-277 FORBIDDEN 403: Access to this interview assessment i...]
    MIN_220[MIN-220 Submit interviews/questions]
      SUB_888[SUB-888 Access control]
        NANO_1363[NANO-1363 Requires a signed-in session]
      SUB_889[SUB-889 Request validation]
        SML_699[SML-699 CreateInterviewQuestionInputSchema]
          TNY_295[TNY-295 Field orgId]
          TNY_296[TNY-296 Field title]
            NANO_1366[NANO-1366 title: minimum 1 characters]
            NANO_1367[NANO-1367 title: maximum 200 characters]
          TNY_297[TNY-297 Field statement]
            NANO_1368[NANO-1368 statement: minimum 1 characters]
            NANO_1369[NANO-1369 statement: maximum 10000 characters]
          TNY_298[TNY-298 Field category]
            NANO_1370[NANO-1370 category: one of: code, design, behavioral, text]
          TNY_299[TNY-299 Field difficulty]
            NANO_1371[NANO-1371 difficulty: one of: easy, medium, hard]
          TNY_300[TNY-300 Field durationMinutes]
            NANO_1372[NANO-1372 durationMinutes: must be an integer]
            NANO_1373[NANO-1373 durationMinutes: minimum 5]
            NANO_1374[NANO-1374 durationMinutes: maximum 180]
            NANO_1375[NANO-1375 durationMinutes: default 30]
          TNY_301[TNY-301 Field expectedCompetencies]
            NANO_1376[NANO-1376 expectedCompetencies: list of string]
            NANO_1377[NANO-1377 expectedCompetencies: default]
          TNY_302[TNY-302 Field testCases]
            NANO_1378[NANO-1378 testCases: list of object]
            NANO_1379[NANO-1379 testCases: default]
      SUB_890[SUB-890 Business rules]
        SML_700[SML-700 Rule createInterviewQuestion]
        SML_1120[SML-1120 Rule isPlatformAdmin]
      SUB_891[SUB-891 Persistence]
      SUB_892[SUB-892 Responses]
        SML_701[SML-701 Success responses]
          NANO_1380[NANO-1380 HTTP 201]
        SML_702[SML-702 Failure branches]
          NANO_1381[NANO-1381 FORBIDDEN 403: User is not authorized to create que...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-045 | MAJOR | MOD-066 | api/interviews/questions |  | IMPLEMENTED |  | apps/api/src/interview-routes.ts |  |
| MIN-067 | MINOR | FEAT-045 | Read interviews/questions | GET /api/v1/interviews/questions for any signed-in session; calls isPlatformAdmin, assertMayViewQuestionBank; durable (PostgreSQL); responds 200; 4 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (GET /api/v1/interviews/questions) | API-064, TEST-137, TEST-142, TEST-216, TEST-296 |
| SUB-242 | SUB | MIN-067 | Access control | Who may call GET /api/v1/interviews/questions: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/questions) |  |
| NANO-266 | NANO | SUB-242 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/questions) | ROLE-001 |
| NANO-270 | NANO | SUB-242 | Guard: requireInterviewPanel | Guard requireInterviewPanel must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/questions) |  |
| NANO-271 | NANO | SUB-242 | Guard: requireInterviewParticipant | Guard requireInterviewParticipant must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/questions) |  |
| SUB-1289 | SUB | MIN-067 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/questions) |  |
| SML-1096 | SMALL | SUB-1289 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SML-1097 | SMALL | SUB-1289 | Rule assertMayViewQuestionBank | Calls assertMayViewQuestionBank (packages/domain/src/technical-interview.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/technical-interview.ts (assertMayViewQuestionBank) | RULE-326 |
| SUB-243 | SUB | MIN-067 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/questions) |  |
| SUB-244 | SUB | MIN-067 | Responses | Success 200; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/questions) |  |
| SML-155 | SMALL | SUB-244 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/questions) |  |
| NANO-272 | NANO | SML-155 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/questions) |  |
| SML-156 | SMALL | SUB-244 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (GET /api/v1/interviews/questions) |  |
| NANO-273 | NANO | SML-156 | VALIDATION_FAILED 422: orgId query parameter is required. | Throws DomainError(VALIDATION_FAILED) "orgId query parameter is required." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-069 |
| NANO-275 | NANO | SML-156 | FORBIDDEN 403: User is not a member of the requested organization. | Throws DomainError(FORBIDDEN) "User is not a member of the requested organization." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-071 |
| NANO-276 | NANO | SML-156 | FORBIDDEN 403: Only the hiring team can do this for this interview. | Throws DomainError(FORBIDDEN) "Only the hiring team can do this for this interview." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-072 |
| NANO-277 | NANO | SML-156 | FORBIDDEN 403: Access to this interview assessment is restricted. | Throws DomainError(FORBIDDEN) "Access to this interview assessment is restricted." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-073 |
| MIN-220 | MINOR | FEAT-045 | Submit interviews/questions | POST /api/v1/interviews/questions for any signed-in session; validates CreateInterviewQuestionInputSchema; calls createInterviewQuestion, isPlatformAdmin; durable (PostgreSQL); responds 201; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/interview-routes.ts (POST /api/v1/interviews/questions) | API-063, TEST-137, TEST-142, TEST-216, TEST-296 |
| SUB-888 | SUB | MIN-220 | Access control | Who may call POST /api/v1/interviews/questions: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/questions) |  |
| NANO-1363 | NANO | SUB-888 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/questions) | ROLE-001 |
| SUB-889 | SUB | MIN-220 | Request validation | The request is parsed with CreateInterviewQuestionInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/questions) |  |
| SML-699 | SMALL | SUB-889 | CreateInterviewQuestionInputSchema | CreateInterviewQuestionInputSchema: 8 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema) | SCH-088 |
| TNY-295 | TINY | SML-699 | Field orgId | orgId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.orgId) |  |
| TNY-296 | TINY | SML-699 | Field title | title (string, required): minimum 1 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.title) |  |
| NANO-1366 | NANO | TNY-296 | title: minimum 1 characters | title minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.title) |  |
| NANO-1367 | NANO | TNY-296 | title: maximum 200 characters | title maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.title) |  |
| TNY-297 | TINY | SML-699 | Field statement | statement (string, required): minimum 1 characters; maximum 10000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.statement) |  |
| NANO-1368 | NANO | TNY-297 | statement: minimum 1 characters | statement minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.statement) |  |
| NANO-1369 | NANO | TNY-297 | statement: maximum 10000 characters | statement maximum 10000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.statement) |  |
| TNY-298 | TINY | SML-699 | Field category | category (enum, required): one of: code, design, behavioral, text | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.category) |  |
| NANO-1370 | NANO | TNY-298 | category: one of: code, design, behavioral, text | category one of: code, design, behavioral, text. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.category) |  |
| TNY-299 | TINY | SML-699 | Field difficulty | difficulty (enum, required): one of: easy, medium, hard | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.difficulty) |  |
| NANO-1371 | NANO | TNY-299 | difficulty: one of: easy, medium, hard | difficulty one of: easy, medium, hard. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.difficulty) |  |
| TNY-300 | TINY | SML-699 | Field durationMinutes | durationMinutes (number, optional): must be an integer; minimum 5; maximum 180; default 30 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.durationMinutes) |  |
| NANO-1372 | NANO | TNY-300 | durationMinutes: must be an integer | durationMinutes must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.durationMinutes) |  |
| NANO-1373 | NANO | TNY-300 | durationMinutes: minimum 5 | durationMinutes minimum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.durationMinutes) |  |
| NANO-1374 | NANO | TNY-300 | durationMinutes: maximum 180 | durationMinutes maximum 180. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.durationMinutes) |  |
| NANO-1375 | NANO | TNY-300 | durationMinutes: default 30 | durationMinutes default 30. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.durationMinutes) |  |
| TNY-301 | TINY | SML-699 | Field expectedCompetencies | expectedCompetencies (array, optional): list of string; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.expectedCompetencies) |  |
| NANO-1376 | NANO | TNY-301 | expectedCompetencies: list of string | expectedCompetencies list of string. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.expectedCompetencies) |  |
| NANO-1377 | NANO | TNY-301 | expectedCompetencies: default [] | expectedCompetencies default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.expectedCompetencies) |  |
| TNY-302 | TINY | SML-699 | Field testCases | testCases (array, optional): list of object; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.testCases) |  |
| NANO-1378 | NANO | TNY-302 | testCases: list of object | testCases list of object. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.testCases) |  |
| NANO-1379 | NANO | TNY-302 | testCases: default [] | testCases default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInterviewQuestionInputSchema.testCases) |  |
| SUB-890 | SUB | MIN-220 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/questions) |  |
| SML-700 | SMALL | SUB-890 | Rule createInterviewQuestion | Calls createInterviewQuestion (packages/domain/src/technical-interview.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/technical-interview.ts (createInterviewQuestion) | RULE-252 |
| SML-1120 | SMALL | SUB-890 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-891 | SUB | MIN-220 | Persistence | Durable: writes go through the PostgreSQL store; store calls interviews.saveQuestion. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/questions) |  |
| SUB-892 | SUB | MIN-220 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/questions) |  |
| SML-701 | SMALL | SUB-892 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/questions) |  |
| NANO-1380 | NANO | SML-701 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/questions) |  |
| SML-702 | SMALL | SUB-892 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts (POST /api/v1/interviews/questions) |  |
| NANO-1381 | NANO | SML-702 | FORBIDDEN 403: User is not authorized to create questions for this organization. | Throws DomainError(FORBIDDEN) "User is not authorized to create questions for this organization." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/interview-routes.ts | ERR-068 |


## api/job-templates (MOD-061)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/job-templates in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 2, MINOR 6, SUB 27, SMALL 27, TINY 35, NANO 92. **Status:** IMPLEMENTED 184, PARTIALLY_IMPLEMENTED 6. **Verification:** PATH_LEVEL 171, VERIFIED 16.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-003 ephemeral: state held in process memory, lost on restart; MIN-003 no first-party web caller found; MIN-068 ephemeral: state held in process memory, lost on restart; MIN-068 no first-party web caller found; MIN-069 ephemeral: state held in process memory, lost on restart; MIN-069 no first-party web caller found; MIN-147 ephemeral: state held in process memory, lost on restart; MIN-147 no first-party web caller found; MIN-221 ephemeral: state held in process memory, lost on restart; MIN-221 no first-party web caller found; MIN-222 ephemeral: state held in process memory, lost on restart; MIN-222 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/job-templates))
    FEAT_028[FEAT-028 api/job-templates]
      MIN_003[MIN-003 Delete job-templates/:id]
      MIN_068[MIN-068 Read job-templates]
      MIN_069[MIN-069 Read job-templates/:id]
      MIN_147[MIN-147 Update job-templates/:id]
      MIN_221[MIN-221 Submit job-templates]
    FEAT_029[FEAT-029 api/job-templates/instantiate]
      MIN_222[MIN-222 Submit job-templates/:id/instantiate]
```

### FEAT-028 api/job-templates

api/job-templates

```mermaid
mindmap
  root((api/job-templates))
    MIN_003[MIN-003 Delete job-templates/:id]
      SUB_008[SUB-008 Access control]
        NANO_009[NANO-009 Requires a signed-in session]
      SUB_009[SUB-009 Business rules]
        SML_007[SML-007 Rule archiveJobTemplate]
        SML_1086[SML-1086 Rule isPlatformAdmin]
      SUB_010[SUB-010 Persistence - PARTIAL]
      SUB_011[SUB-011 Responses]
        SML_008[SML-008 Success responses]
          NANO_011[NANO-011 HTTP 200]
        SML_009[SML-009 Failure branches]
          NANO_012[NANO-012 NOT_FOUND 404: Job template with ID id not found.]
          NANO_013[NANO-013 FORBIDDEN 403: Access to template is restricted to o...]
    MIN_068[MIN-068 Read job-templates]
      SUB_245[SUB-245 Access control]
        NANO_278[NANO-278 Requires a signed-in session]
      SUB_1290[SUB-1290 Business rules]
        SML_1098[SML-1098 Rule isPlatformAdmin]
      SUB_246[SUB-246 Persistence - PARTIAL]
      SUB_247[SUB-247 Responses]
        SML_157[SML-157 Success responses]
          NANO_280[NANO-280 HTTP 200]
        SML_158[SML-158 Failure branches]
          NANO_281[NANO-281 FORBIDDEN 403: Access to templates is restricted to...]
    MIN_069[MIN-069 Read job-templates/:id]
      SUB_248[SUB-248 Access control]
        NANO_282[NANO-282 Requires a signed-in session]
      SUB_1291[SUB-1291 Business rules]
        SML_1099[SML-1099 Rule isPlatformAdmin]
      SUB_249[SUB-249 Persistence - PARTIAL]
      SUB_250[SUB-250 Responses]
        SML_159[SML-159 Success responses]
          NANO_284[NANO-284 HTTP 200]
        SML_160[SML-160 Failure branches]
          NANO_285[NANO-285 NOT_FOUND 404: Job template with ID id not found.]
          NANO_286[NANO-286 FORBIDDEN 403: Access to template is restricted to o...]
    MIN_147[MIN-147 Update job-templates/:id]
      SUB_531[SUB-531 Access control]
        NANO_633[NANO-633 Requires a signed-in session]
      SUB_532[SUB-532 Request validation]
        SML_351[SML-351 UpdateJobTemplateInputSchema]
          TNY_065[TNY-065 Field templateName]
            NANO_635[NANO-635 templateName: minimum 2 characters]
            NANO_636[NANO-636 templateName: maximum 150 characters]
            NANO_637[NANO-637 templateName: optional]
          TNY_066[TNY-066 Field title]
            NANO_638[NANO-638 title: minimum 3 characters]
            NANO_639[NANO-639 title: maximum 255 characters]
            NANO_640[NANO-640 title: optional]
          TNY_067[TNY-067 Field description]
            NANO_641[NANO-641 description: minimum 10 characters]
            NANO_642[NANO-642 description: maximum 20000 characters]
            NANO_643[NANO-643 description: optional]
          TNY_068[TNY-068 Field location]
            NANO_644[NANO-644 location: minimum 1 characters]
            NANO_645[NANO-645 location: maximum 255 characters]
            NANO_646[NANO-646 location: optional]
          TNY_069[TNY-069 Field workMode]
            NANO_647[NANO-647 workMode: one of: remote, hybrid, onsite]
            NANO_648[NANO-648 workMode: optional]
          TNY_070[TNY-070 Field jobType]
            NANO_649[NANO-649 jobType: one of: full_time, part_time, contract, int...]
            NANO_650[NANO-650 jobType: optional]
          TNY_071[TNY-071 Field requiredSkillIds]
            NANO_651[NANO-651 requiredSkillIds: optional]
          TNY_072[TNY-072 Field salaryMinMinor]
            NANO_652[NANO-652 salaryMinMinor: may be null]
            NANO_653[NANO-653 salaryMinMinor: optional]
          TNY_073[TNY-073 Field salaryMaxMinor]
            NANO_654[NANO-654 salaryMaxMinor: may be null]
            NANO_655[NANO-655 salaryMaxMinor: optional]
          TNY_074[TNY-074 Field currency]
            NANO_656[NANO-656 currency: exact length 3 characters]
            NANO_657[NANO-657 currency: optional]
          TNY_075[TNY-075 Field department]
            NANO_658[NANO-658 department: maximum 100 characters]
            NANO_659[NANO-659 department: optional]
          TNY_076[TNY-076 Field screeningQuestions]
            NANO_660[NANO-660 screeningQuestions: list of ScreeningQuestionSchema]
            NANO_661[NANO-661 screeningQuestions: optional]
          TNY_077[TNY-077 Field isArchived]
            NANO_662[NANO-662 isArchived: optional]
      SUB_533[SUB-533 Business rules]
        SML_352[SML-352 Rule updateJobTemplate]
        SML_1112[SML-1112 Rule isPlatformAdmin]
      SUB_534[SUB-534 Persistence - PARTIAL]
      SUB_535[SUB-535 Responses]
        SML_353[SML-353 Success responses]
          NANO_663[NANO-663 HTTP 200]
        SML_354[SML-354 Failure branches]
          NANO_664[NANO-664 NOT_FOUND 404: Job template with ID id not found.]
          NANO_665[NANO-665 FORBIDDEN 403: Access to template is restricted to o...]
          NANO_666[NANO-666 VALIDATION_FAILED 422: Skill ID skillId is not a val...]
    MIN_221[MIN-221 Submit job-templates]
      SUB_893[SUB-893 Access control]
        NANO_1382[NANO-1382 Requires a signed-in session]
      SUB_894[SUB-894 Request validation]
        SML_703[SML-703 CreateJobTemplateInputSchema]
          TNY_303[TNY-303 Field orgId]
          TNY_304[TNY-304 Field templateName]
            NANO_1385[NANO-1385 templateName: minimum 2 characters]
            NANO_1386[NANO-1386 templateName: maximum 150 characters]
          TNY_305[TNY-305 Field title]
            NANO_1387[NANO-1387 title: minimum 3 characters]
            NANO_1388[NANO-1388 title: maximum 255 characters]
          TNY_306[TNY-306 Field description]
            NANO_1389[NANO-1389 description: minimum 10 characters]
            NANO_1390[NANO-1390 description: maximum 20000 characters]
          TNY_307[TNY-307 Field location]
            NANO_1391[NANO-1391 location: minimum 1 characters]
            NANO_1392[NANO-1392 location: maximum 255 characters]
          TNY_308[TNY-308 Field workMode]
            NANO_1393[NANO-1393 workMode: one of: remote, hybrid, onsite]
            NANO_1394[NANO-1394 workMode: optional]
          TNY_309[TNY-309 Field jobType]
            NANO_1395[NANO-1395 jobType: one of: full_time, part_time, contract, in...]
            NANO_1396[NANO-1396 jobType: optional]
          TNY_310[TNY-310 Field requiredSkillIds]
            NANO_1397[NANO-1397 requiredSkillIds: default]
          TNY_311[TNY-311 Field salaryMinMinor]
            NANO_1398[NANO-1398 salaryMinMinor: optional]
          TNY_312[TNY-312 Field salaryMaxMinor]
            NANO_1399[NANO-1399 salaryMaxMinor: optional]
          TNY_313[TNY-313 Field currency]
            NANO_1400[NANO-1400 currency: exact length 3 characters]
            NANO_1401[NANO-1401 currency: default USD]
          TNY_314[TNY-314 Field department]
            NANO_1402[NANO-1402 department: maximum 100 characters]
            NANO_1403[NANO-1403 department: optional]
          TNY_315[TNY-315 Field screeningQuestions]
            NANO_1404[NANO-1404 screeningQuestions: list of ScreeningQuestionSchema]
            NANO_1405[NANO-1405 screeningQuestions: default]
      SUB_895[SUB-895 Business rules]
        SML_704[SML-704 Rule createJobTemplate]
        SML_1121[SML-1121 Rule isPlatformAdmin]
      SUB_896[SUB-896 Persistence - PARTIAL]
      SUB_897[SUB-897 Responses]
        SML_705[SML-705 Success responses]
          NANO_1406[NANO-1406 HTTP 201]
        SML_706[SML-706 Failure branches]
          NANO_1407[NANO-1407 FORBIDDEN 403: Recruiters may only create templates...]
          NANO_1408[NANO-1408 VALIDATION_FAILED 422: Skill ID skillId is not a va...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-028 | MAJOR | MOD-061 | api/job-templates |  | IMPLEMENTED |  | apps/api/src/job-template-routes.ts |  |
| MIN-003 | MINOR | FEAT-028 | Delete job-templates/:id | DELETE /api/v1/job-templates/:id for any signed-in session; calls archiveJobTemplate, isPlatformAdmin; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/job-template-routes.ts (DELETE /api/v1/job-templates/:id) | API-039, TEST-108, TEST-186 |
| SUB-008 | SUB | MIN-003 | Access control | Who may call DELETE /api/v1/job-templates/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (DELETE /api/v1/job-templates/:id) |  |
| NANO-009 | NANO | SUB-008 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (DELETE /api/v1/job-templates/:id) | ROLE-001 |
| SUB-009 | SUB | MIN-003 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (DELETE /api/v1/job-templates/:id) |  |
| SML-007 | SMALL | SUB-009 | Rule archiveJobTemplate | Calls archiveJobTemplate (packages/domain/src/job-templates.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/job-templates.ts (archiveJobTemplate) | RULE-125 |
| SML-1086 | SMALL | SUB-009 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-010 | SUB | MIN-003 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (DELETE /api/v1/job-templates/:id) |  |
| SUB-011 | SUB | MIN-003 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (DELETE /api/v1/job-templates/:id) |  |
| SML-008 | SMALL | SUB-011 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (DELETE /api/v1/job-templates/:id) |  |
| NANO-011 | NANO | SML-008 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (DELETE /api/v1/job-templates/:id) |  |
| SML-009 | SMALL | SUB-011 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (DELETE /api/v1/job-templates/:id) |  |
| NANO-012 | NANO | SML-009 | NOT_FOUND 404: Job template with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Job template with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-041 |
| NANO-013 | NANO | SML-009 | FORBIDDEN 403: Access to template is restricted to organization members (BR-12). | Throws DomainError(FORBIDDEN) "Access to template is restricted to organization members (BR-12)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-042 |
| MIN-068 | MINOR | FEAT-028 | Read job-templates | GET /api/v1/job-templates for any signed-in session; calls isPlatformAdmin; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates) | API-036, TEST-108 |
| SUB-245 | SUB | MIN-068 | Access control | Who may call GET /api/v1/job-templates: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates) |  |
| NANO-278 | NANO | SUB-245 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates) | ROLE-001 |
| SUB-1290 | SUB | MIN-068 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates) |  |
| SML-1098 | SMALL | SUB-1290 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-246 | SUB | MIN-068 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates) |  |
| SUB-247 | SUB | MIN-068 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates) |  |
| SML-157 | SMALL | SUB-247 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates) |  |
| NANO-280 | NANO | SML-157 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates) |  |
| SML-158 | SMALL | SUB-247 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates) |  |
| NANO-281 | NANO | SML-158 | FORBIDDEN 403: Access to templates is restricted to organization members (BR-12). | Throws DomainError(FORBIDDEN) "Access to templates is restricted to organization members (BR-12)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-040 |
| MIN-069 | MINOR | FEAT-028 | Read job-templates/:id | GET /api/v1/job-templates/:id for any signed-in session; calls isPlatformAdmin; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates/:id) | API-037, TEST-108, TEST-186 |
| SUB-248 | SUB | MIN-069 | Access control | Who may call GET /api/v1/job-templates/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates/:id) |  |
| NANO-282 | NANO | SUB-248 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates/:id) | ROLE-001 |
| SUB-1291 | SUB | MIN-069 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates/:id) |  |
| SML-1099 | SMALL | SUB-1291 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-249 | SUB | MIN-069 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates/:id) |  |
| SUB-250 | SUB | MIN-069 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates/:id) |  |
| SML-159 | SMALL | SUB-250 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates/:id) |  |
| NANO-284 | NANO | SML-159 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates/:id) |  |
| SML-160 | SMALL | SUB-250 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (GET /api/v1/job-templates/:id) |  |
| NANO-285 | NANO | SML-160 | NOT_FOUND 404: Job template with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Job template with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-041 |
| NANO-286 | NANO | SML-160 | FORBIDDEN 403: Access to template is restricted to organization members (BR-12). | Throws DomainError(FORBIDDEN) "Access to template is restricted to organization members (BR-12)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-042 |
| MIN-147 | MINOR | FEAT-028 | Update job-templates/:id | PATCH /api/v1/job-templates/:id for any signed-in session; validates UpdateJobTemplateInputSchema; calls updateJobTemplate, isPlatformAdmin; ephemeral (process memory); responds 200; 3 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/job-template-routes.ts (PATCH /api/v1/job-templates/:id) | API-038, TEST-108, TEST-186 |
| SUB-531 | SUB | MIN-147 | Access control | Who may call PATCH /api/v1/job-templates/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (PATCH /api/v1/job-templates/:id) |  |
| NANO-633 | NANO | SUB-531 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (PATCH /api/v1/job-templates/:id) | ROLE-001 |
| SUB-532 | SUB | MIN-147 | Request validation | The request is parsed with UpdateJobTemplateInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (PATCH /api/v1/job-templates/:id) |  |
| SML-351 | SMALL | SUB-532 | UpdateJobTemplateInputSchema | UpdateJobTemplateInputSchema: 13 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema) | SCH-079 |
| TNY-065 | TINY | SML-351 | Field templateName | templateName (string, optional): minimum 2 characters; maximum 150 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.templateName) |  |
| NANO-635 | NANO | TNY-065 | templateName: minimum 2 characters | templateName minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.templateName) |  |
| NANO-636 | NANO | TNY-065 | templateName: maximum 150 characters | templateName maximum 150 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.templateName) |  |
| NANO-637 | NANO | TNY-065 | templateName: optional | templateName optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.templateName) |  |
| TNY-066 | TINY | SML-351 | Field title | title (string, optional): minimum 3 characters; maximum 255 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.title) |  |
| NANO-638 | NANO | TNY-066 | title: minimum 3 characters | title minimum 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.title) |  |
| NANO-639 | NANO | TNY-066 | title: maximum 255 characters | title maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.title) |  |
| NANO-640 | NANO | TNY-066 | title: optional | title optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.title) |  |
| TNY-067 | TINY | SML-351 | Field description | description (string, optional): minimum 10 characters; maximum 20000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.description) |  |
| NANO-641 | NANO | TNY-067 | description: minimum 10 characters | description minimum 10 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.description) |  |
| NANO-642 | NANO | TNY-067 | description: maximum 20000 characters | description maximum 20000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.description) |  |
| NANO-643 | NANO | TNY-067 | description: optional | description optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.description) |  |
| TNY-068 | TINY | SML-351 | Field location | location (string, optional): minimum 1 characters; maximum 255 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.location) |  |
| NANO-644 | NANO | TNY-068 | location: minimum 1 characters | location minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.location) |  |
| NANO-645 | NANO | TNY-068 | location: maximum 255 characters | location maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.location) |  |
| NANO-646 | NANO | TNY-068 | location: optional | location optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.location) |  |
| TNY-069 | TINY | SML-351 | Field workMode | workMode (enum, optional): one of: remote, hybrid, onsite; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.workMode) |  |
| NANO-647 | NANO | TNY-069 | workMode: one of: remote, hybrid, onsite | workMode one of: remote, hybrid, onsite. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.workMode) |  |
| NANO-648 | NANO | TNY-069 | workMode: optional | workMode optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.workMode) |  |
| TNY-070 | TINY | SML-351 | Field jobType | jobType (enum, optional): one of: full_time, part_time, contract, internship; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.jobType) |  |
| NANO-649 | NANO | TNY-070 | jobType: one of: full_time, part_time, contract, internship | jobType one of: full_time, part_time, contract, internship. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.jobType) |  |
| NANO-650 | NANO | TNY-070 | jobType: optional | jobType optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.jobType) |  |
| TNY-071 | TINY | SML-351 | Field requiredSkillIds | requiredSkillIds (uniqueIdList(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.requiredSkillIds) |  |
| NANO-651 | NANO | TNY-071 | requiredSkillIds: optional | requiredSkillIds optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.requiredSkillIds) |  |
| TNY-072 | TINY | SML-351 | Field salaryMinMinor | salaryMinMinor (salaryMinor(), optional): may be null; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.salaryMinMinor) |  |
| NANO-652 | NANO | TNY-072 | salaryMinMinor: may be null | salaryMinMinor may be null. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.salaryMinMinor) |  |
| NANO-653 | NANO | TNY-072 | salaryMinMinor: optional | salaryMinMinor optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.salaryMinMinor) |  |
| TNY-073 | TINY | SML-351 | Field salaryMaxMinor | salaryMaxMinor (salaryMinor(), optional): may be null; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.salaryMaxMinor) |  |
| NANO-654 | NANO | TNY-073 | salaryMaxMinor: may be null | salaryMaxMinor may be null. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.salaryMaxMinor) |  |
| NANO-655 | NANO | TNY-073 | salaryMaxMinor: optional | salaryMaxMinor optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.salaryMaxMinor) |  |
| TNY-074 | TINY | SML-351 | Field currency | currency (string, optional): exact length 3 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.currency) |  |
| NANO-656 | NANO | TNY-074 | currency: exact length 3 characters | currency exact length 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.currency) |  |
| NANO-657 | NANO | TNY-074 | currency: optional | currency optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.currency) |  |
| TNY-075 | TINY | SML-351 | Field department | department (string, optional): maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.department) |  |
| NANO-658 | NANO | TNY-075 | department: maximum 100 characters | department maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.department) |  |
| NANO-659 | NANO | TNY-075 | department: optional | department optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.department) |  |
| TNY-076 | TINY | SML-351 | Field screeningQuestions | screeningQuestions (array, optional): list of ScreeningQuestionSchema; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.screeningQuestions) |  |
| NANO-660 | NANO | TNY-076 | screeningQuestions: list of ScreeningQuestionSchema | screeningQuestions list of ScreeningQuestionSchema. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.screeningQuestions) |  |
| NANO-661 | NANO | TNY-076 | screeningQuestions: optional | screeningQuestions optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.screeningQuestions) |  |
| TNY-077 | TINY | SML-351 | Field isArchived | isArchived (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.isArchived) |  |
| NANO-662 | NANO | TNY-077 | isArchived: optional | isArchived optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobTemplateInputSchema.isArchived) |  |
| SUB-533 | SUB | MIN-147 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (PATCH /api/v1/job-templates/:id) |  |
| SML-352 | SMALL | SUB-533 | Rule updateJobTemplate | Calls updateJobTemplate (packages/domain/src/job-templates.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/job-templates.ts (updateJobTemplate) | RULE-124 |
| SML-1112 | SMALL | SUB-533 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-534 | SUB | MIN-147 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (PATCH /api/v1/job-templates/:id) |  |
| SUB-535 | SUB | MIN-147 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (PATCH /api/v1/job-templates/:id) |  |
| SML-353 | SMALL | SUB-535 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (PATCH /api/v1/job-templates/:id) |  |
| NANO-663 | NANO | SML-353 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (PATCH /api/v1/job-templates/:id) |  |
| SML-354 | SMALL | SUB-535 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (PATCH /api/v1/job-templates/:id) |  |
| NANO-664 | NANO | SML-354 | NOT_FOUND 404: Job template with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Job template with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-041 |
| NANO-665 | NANO | SML-354 | FORBIDDEN 403: Access to template is restricted to organization members (BR-12). | Throws DomainError(FORBIDDEN) "Access to template is restricted to organization members (BR-12)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-042 |
| NANO-666 | NANO | SML-354 | VALIDATION_FAILED 422: Skill ID ${skillId} is not a valid canonical skill (BR-144). | Throws DomainError(VALIDATION_FAILED) "Skill ID ${skillId} is not a valid canonical skill (BR-144)." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-039 |
| MIN-221 | MINOR | FEAT-028 | Submit job-templates | POST /api/v1/job-templates for any signed-in session; validates CreateJobTemplateInputSchema; calls createJobTemplate, isPlatformAdmin; ephemeral (process memory); responds 201; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates) | API-035, TEST-108, TEST-186 |
| SUB-893 | SUB | MIN-221 | Access control | Who may call POST /api/v1/job-templates: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates) |  |
| NANO-1382 | NANO | SUB-893 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates) | ROLE-001 |
| SUB-894 | SUB | MIN-221 | Request validation | The request is parsed with CreateJobTemplateInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates) |  |
| SML-703 | SMALL | SUB-894 | CreateJobTemplateInputSchema | CreateJobTemplateInputSchema: 13 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema) | SCH-078 |
| TNY-303 | TINY | SML-703 | Field orgId | orgId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.orgId) |  |
| TNY-304 | TINY | SML-703 | Field templateName | templateName (string, required): minimum 2 characters; maximum 150 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.templateName) |  |
| NANO-1385 | NANO | TNY-304 | templateName: minimum 2 characters | templateName minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.templateName) |  |
| NANO-1386 | NANO | TNY-304 | templateName: maximum 150 characters | templateName maximum 150 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.templateName) |  |
| TNY-305 | TINY | SML-703 | Field title | title (string, required): minimum 3 characters; maximum 255 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.title) |  |
| NANO-1387 | NANO | TNY-305 | title: minimum 3 characters | title minimum 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.title) |  |
| NANO-1388 | NANO | TNY-305 | title: maximum 255 characters | title maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.title) |  |
| TNY-306 | TINY | SML-703 | Field description | description (string, required): minimum 10 characters; maximum 20000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.description) |  |
| NANO-1389 | NANO | TNY-306 | description: minimum 10 characters | description minimum 10 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.description) |  |
| NANO-1390 | NANO | TNY-306 | description: maximum 20000 characters | description maximum 20000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.description) |  |
| TNY-307 | TINY | SML-703 | Field location | location (string, required): minimum 1 characters; maximum 255 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.location) |  |
| NANO-1391 | NANO | TNY-307 | location: minimum 1 characters | location minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.location) |  |
| NANO-1392 | NANO | TNY-307 | location: maximum 255 characters | location maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.location) |  |
| TNY-308 | TINY | SML-703 | Field workMode | workMode (enum, optional): one of: remote, hybrid, onsite; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.workMode) |  |
| NANO-1393 | NANO | TNY-308 | workMode: one of: remote, hybrid, onsite | workMode one of: remote, hybrid, onsite. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.workMode) |  |
| NANO-1394 | NANO | TNY-308 | workMode: optional | workMode optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.workMode) |  |
| TNY-309 | TINY | SML-703 | Field jobType | jobType (enum, optional): one of: full_time, part_time, contract, internship; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.jobType) |  |
| NANO-1395 | NANO | TNY-309 | jobType: one of: full_time, part_time, contract, internship | jobType one of: full_time, part_time, contract, internship. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.jobType) |  |
| NANO-1396 | NANO | TNY-309 | jobType: optional | jobType optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.jobType) |  |
| TNY-310 | TINY | SML-703 | Field requiredSkillIds | requiredSkillIds (uniqueIdList(), optional): default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.requiredSkillIds) |  |
| NANO-1397 | NANO | TNY-310 | requiredSkillIds: default [] | requiredSkillIds default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.requiredSkillIds) |  |
| TNY-311 | TINY | SML-703 | Field salaryMinMinor | salaryMinMinor (salaryMinor(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.salaryMinMinor) |  |
| NANO-1398 | NANO | TNY-311 | salaryMinMinor: optional | salaryMinMinor optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.salaryMinMinor) |  |
| TNY-312 | TINY | SML-703 | Field salaryMaxMinor | salaryMaxMinor (salaryMinor(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.salaryMaxMinor) |  |
| NANO-1399 | NANO | TNY-312 | salaryMaxMinor: optional | salaryMaxMinor optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.salaryMaxMinor) |  |
| TNY-313 | TINY | SML-703 | Field currency | currency (string, optional): exact length 3 characters; default 'USD' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.currency) |  |
| NANO-1400 | NANO | TNY-313 | currency: exact length 3 characters | currency exact length 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.currency) |  |
| NANO-1401 | NANO | TNY-313 | currency: default 'USD' | currency default 'USD'; message "USD". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.currency) |  |
| TNY-314 | TINY | SML-703 | Field department | department (string, optional): maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.department) |  |
| NANO-1402 | NANO | TNY-314 | department: maximum 100 characters | department maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.department) |  |
| NANO-1403 | NANO | TNY-314 | department: optional | department optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.department) |  |
| TNY-315 | TINY | SML-703 | Field screeningQuestions | screeningQuestions (array, optional): list of ScreeningQuestionSchema; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.screeningQuestions) |  |
| NANO-1404 | NANO | TNY-315 | screeningQuestions: list of ScreeningQuestionSchema | screeningQuestions list of ScreeningQuestionSchema. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.screeningQuestions) |  |
| NANO-1405 | NANO | TNY-315 | screeningQuestions: default [] | screeningQuestions default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobTemplateInputSchema.screeningQuestions) |  |
| SUB-895 | SUB | MIN-221 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates) |  |
| SML-704 | SMALL | SUB-895 | Rule createJobTemplate | Calls createJobTemplate (packages/domain/src/job-templates.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/job-templates.ts (createJobTemplate) | RULE-123 |
| SML-1121 | SMALL | SUB-895 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-896 | SUB | MIN-221 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates) |  |
| SUB-897 | SUB | MIN-221 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates) |  |
| SML-705 | SMALL | SUB-897 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates) |  |
| NANO-1406 | NANO | SML-705 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates) |  |
| SML-706 | SMALL | SUB-897 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates) |  |
| NANO-1407 | NANO | SML-706 | FORBIDDEN 403: Recruiters may only create templates for their assigned organization ( | Throws DomainError(FORBIDDEN) "Recruiters may only create templates for their assigned organization (BR-12)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-038 |
| NANO-1408 | NANO | SML-706 | VALIDATION_FAILED 422: Skill ID ${skillId} is not a valid canonical skill (BR-144). | Throws DomainError(VALIDATION_FAILED) "Skill ID ${skillId} is not a valid canonical skill (BR-144)." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-039 |

### FEAT-029 api/job-templates/instantiate

api/job-templates/instantiate

```mermaid
mindmap
  root((api/job-templates/instantiate))
    MIN_222[MIN-222 Submit job-templates/:id/instantiate]
      SUB_898[SUB-898 Access control]
        NANO_1409[NANO-1409 Requires a signed-in session]
      SUB_899[SUB-899 Request validation]
        SML_707[SML-707 InstantiateJobFromTemplateInputSchema]
          TNY_316[TNY-316 Field title]
            NANO_1411[NANO-1411 title: minimum 3 characters]
            NANO_1412[NANO-1412 title: maximum 255 characters]
            NANO_1413[NANO-1413 title: optional]
          TNY_317[TNY-317 Field description]
            NANO_1414[NANO-1414 description: minimum 10 characters]
            NANO_1415[NANO-1415 description: maximum 20000 characters]
            NANO_1416[NANO-1416 description: optional]
          TNY_318[TNY-318 Field location]
            NANO_1417[NANO-1417 location: minimum 1 characters]
            NANO_1418[NANO-1418 location: maximum 255 characters]
            NANO_1419[NANO-1419 location: optional]
          TNY_319[TNY-319 Field workMode]
            NANO_1420[NANO-1420 workMode: one of: remote, hybrid, onsite]
            NANO_1421[NANO-1421 workMode: optional]
          TNY_320[TNY-320 Field jobType]
            NANO_1422[NANO-1422 jobType: one of: full_time, part_time, contract, in...]
            NANO_1423[NANO-1423 jobType: optional]
          TNY_321[TNY-321 Field requiredSkillIds]
            NANO_1424[NANO-1424 requiredSkillIds: optional]
          TNY_322[TNY-322 Field salaryMinMinor]
            NANO_1425[NANO-1425 salaryMinMinor: optional]
          TNY_323[TNY-323 Field salaryMaxMinor]
            NANO_1426[NANO-1426 salaryMaxMinor: optional]
          TNY_324[TNY-324 Field currency]
            NANO_1427[NANO-1427 currency: exact length 3 characters]
            NANO_1428[NANO-1428 currency: optional]
      SUB_900[SUB-900 Business rules]
        SML_708[SML-708 Rule instantiateJobFromTemplate]
        SML_1122[SML-1122 Rule isPlatformAdmin]
      SUB_901[SUB-901 Persistence - PARTIAL]
        SML_709[SML-709 Writes jobs]
        SML_710[SML-710 Writes job_skills]
      SUB_902[SUB-902 Responses]
        SML_711[SML-711 Success responses]
          NANO_1429[NANO-1429 HTTP 201]
        SML_712[SML-712 Failure branches]
          NANO_1430[NANO-1430 NOT_FOUND 404: Job template with ID id not found.]
          NANO_1431[NANO-1431 FORBIDDEN 403: Only recruiters of this organization...]
          NANO_1432[NANO-1432 VALIDATION_FAILED 422: Skill ID skillId is not a va...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-029 | MAJOR | MOD-061 | api/job-templates/instantiate |  | IMPLEMENTED |  | apps/api/src/job-template-routes.ts |  |
| MIN-222 | MINOR | FEAT-029 | Submit job-templates/:id/instantiate | POST /api/v1/job-templates/:id/instantiate for any signed-in session; validates InstantiateJobFromTemplateInputSchema; calls instantiateJobFromTemplate, isPlatformAdmin; ephemeral (process memory); writes jobs, job_skills; responds 201; 3 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates/:id/instantiate) | API-040, TEST-108, TEST-186 |
| SUB-898 | SUB | MIN-222 | Access control | Who may call POST /api/v1/job-templates/:id/instantiate: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates/:id/instantiate) |  |
| NANO-1409 | NANO | SUB-898 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates/:id/instantiate) | ROLE-001 |
| SUB-899 | SUB | MIN-222 | Request validation | The request is parsed with InstantiateJobFromTemplateInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates/:id/instantiate) |  |
| SML-707 | SMALL | SUB-899 | InstantiateJobFromTemplateInputSchema | InstantiateJobFromTemplateInputSchema: 9 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema) | SCH-080 |
| TNY-316 | TINY | SML-707 | Field title | title (string, optional): minimum 3 characters; maximum 255 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.title) |  |
| NANO-1411 | NANO | TNY-316 | title: minimum 3 characters | title minimum 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.title) |  |
| NANO-1412 | NANO | TNY-316 | title: maximum 255 characters | title maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.title) |  |
| NANO-1413 | NANO | TNY-316 | title: optional | title optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.title) |  |
| TNY-317 | TINY | SML-707 | Field description | description (string, optional): minimum 10 characters; maximum 20000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.description) |  |
| NANO-1414 | NANO | TNY-317 | description: minimum 10 characters | description minimum 10 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.description) |  |
| NANO-1415 | NANO | TNY-317 | description: maximum 20000 characters | description maximum 20000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.description) |  |
| NANO-1416 | NANO | TNY-317 | description: optional | description optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.description) |  |
| TNY-318 | TINY | SML-707 | Field location | location (string, optional): minimum 1 characters; maximum 255 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.location) |  |
| NANO-1417 | NANO | TNY-318 | location: minimum 1 characters | location minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.location) |  |
| NANO-1418 | NANO | TNY-318 | location: maximum 255 characters | location maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.location) |  |
| NANO-1419 | NANO | TNY-318 | location: optional | location optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.location) |  |
| TNY-319 | TINY | SML-707 | Field workMode | workMode (enum, optional): one of: remote, hybrid, onsite; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.workMode) |  |
| NANO-1420 | NANO | TNY-319 | workMode: one of: remote, hybrid, onsite | workMode one of: remote, hybrid, onsite. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.workMode) |  |
| NANO-1421 | NANO | TNY-319 | workMode: optional | workMode optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.workMode) |  |
| TNY-320 | TINY | SML-707 | Field jobType | jobType (enum, optional): one of: full_time, part_time, contract, internship; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.jobType) |  |
| NANO-1422 | NANO | TNY-320 | jobType: one of: full_time, part_time, contract, internship | jobType one of: full_time, part_time, contract, internship. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.jobType) |  |
| NANO-1423 | NANO | TNY-320 | jobType: optional | jobType optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.jobType) |  |
| TNY-321 | TINY | SML-707 | Field requiredSkillIds | requiredSkillIds (uniqueIdList(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.requiredSkillIds) |  |
| NANO-1424 | NANO | TNY-321 | requiredSkillIds: optional | requiredSkillIds optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.requiredSkillIds) |  |
| TNY-322 | TINY | SML-707 | Field salaryMinMinor | salaryMinMinor (salaryMinor(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.salaryMinMinor) |  |
| NANO-1425 | NANO | TNY-322 | salaryMinMinor: optional | salaryMinMinor optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.salaryMinMinor) |  |
| TNY-323 | TINY | SML-707 | Field salaryMaxMinor | salaryMaxMinor (salaryMinor(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.salaryMaxMinor) |  |
| NANO-1426 | NANO | TNY-323 | salaryMaxMinor: optional | salaryMaxMinor optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.salaryMaxMinor) |  |
| TNY-324 | TINY | SML-707 | Field currency | currency (string, optional): exact length 3 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.currency) |  |
| NANO-1427 | NANO | TNY-324 | currency: exact length 3 characters | currency exact length 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.currency) |  |
| NANO-1428 | NANO | TNY-324 | currency: optional | currency optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (InstantiateJobFromTemplateInputSchema.currency) |  |
| SUB-900 | SUB | MIN-222 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates/:id/instantiate) |  |
| SML-708 | SMALL | SUB-900 | Rule instantiateJobFromTemplate | Calls instantiateJobFromTemplate (packages/domain/src/job-templates.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/job-templates.ts (instantiateJobFromTemplate) | RULE-126 |
| SML-1122 | SMALL | SUB-900 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-901 | SUB | MIN-222 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates/:id/instantiate) |  |
| SML-709 | SMALL | SUB-901 | Writes jobs | Writes table jobs (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (jobs) | DB-006 |
| SML-710 | SMALL | SUB-901 | Writes job_skills | Writes table job_skills (00003_jobs_applications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00003_jobs_applications_schema.sql (job_skills) | DB-013 |
| SUB-902 | SUB | MIN-222 | Responses | Success 201; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates/:id/instantiate) |  |
| SML-711 | SMALL | SUB-902 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates/:id/instantiate) |  |
| NANO-1429 | NANO | SML-711 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates/:id/instantiate) |  |
| SML-712 | SMALL | SUB-902 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/job-templates/:id/instantiate) |  |
| NANO-1430 | NANO | SML-712 | NOT_FOUND 404: Job template with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Job template with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-041 |
| NANO-1431 | NANO | SML-712 | FORBIDDEN 403: Only recruiters of this organization can instantiate jobs from its tem | Throws DomainError(FORBIDDEN) "Only recruiters of this organization can instantiate jobs from its templates (BR-12)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-043 |
| NANO-1432 | NANO | SML-712 | VALIDATION_FAILED 422: Skill ID ${skillId} is not a valid canonical skill (BR-144). | Throws DomainError(VALIDATION_FAILED) "Skill ID ${skillId} is not a valid canonical skill (BR-144)." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-039 |

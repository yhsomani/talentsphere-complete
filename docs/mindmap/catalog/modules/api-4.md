# apps/api modules, part 4 of 6

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

Produced from `master/MASTER_PROJECT_GRAPH.json` at commit `e5c598a` by the former `catalog.py` generator (removed 2026-12-21); maintained by hand since. Back to the [feature catalog](../FEATURE_CATALOG.md). Other parts: [part 1](api-1.md), [part 2](api-2.md), [part 3](api-3.md), [part 5](api-5.md), [part 6](api-6.md).

| Module | ID |
| --- | --- |
| [api/jobs](#apijobs-mod-060) | MOD-060 |
| [api/learning](#apilearning-mod-083) | MOD-083 |
| [api/lessons](#apilessons-mod-073) | MOD-073 |
| [api/moderation](#apimoderation-mod-093) | MOD-093 |
| [api/modules](#apimodules-mod-072) | MOD-072 |
| [api/networking](#apinetworking-mod-080) | MOD-080 |
| [api/notifications](#apinotifications-mod-077) | MOD-077 |
| [api/organizations](#apiorganizations-mod-059) | MOD-059 |

## api/jobs (MOD-060)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/jobs in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 11, MINOR 23, SUB 89, SMALL 71, TINY 30, NANO 128. **Status:** IMPLEMENTED 351, PARTIALLY_IMPLEMENTED 2. **Verification:** PATH_LEVEL 301, UNKNOWN 1, VERIFIED 39.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-074 no first-party web caller found; MIN-149 no first-party web caller found; MIN-005 no first-party web caller found; MIN-227 no first-party web caller found; MIN-004 no first-party web caller found; MIN-225 no first-party web caller found; MIN-226 ephemeral: state held in process memory, lost on restart; MIN-226 no first-party web caller found; MIN-075 no first-party web caller found; MIN-006 no first-party web caller found; MIN-076 no first-party web caller found; MIN-077 no first-party web caller found; MIN-150 no first-party web caller found; MIN-228 no first-party web caller found; MIN-229 no first-party web caller found.

**Called from (web screens and components):** FEAT-162 Screen /dashboard, FEAT-164 Screen /hiring, FEAT-165 Screen /hiring/jobs/:id, FEAT-166 Screen /jobs, FEAT-167 Screen /jobs/:id

### Module map (to minor features)

```mermaid
mindmap
  root((api/jobs))
    FEAT_026[FEAT-026 api/jobs]
      MIN_070[MIN-070 Read jobs]
      MIN_071[MIN-071 Read jobs/:id]
      MIN_223[MIN-223 Submit jobs]
    FEAT_144[FEAT-144 api/jobs/alerts]
      MIN_074[MIN-074 Read jobs/alerts]
      MIN_149[MIN-149 Update jobs/alerts/:id/read]
    FEAT_037[FEAT-037 api/jobs/applications]
      MIN_072[MIN-072 Read jobs/:id/applications]
    FEAT_034[FEAT-034 api/jobs/apply]
      MIN_224[MIN-224 Submit jobs/:id/apply]
    FEAT_147[FEAT-147 api/jobs/draft]
      MIN_005[MIN-005 Delete jobs/:jobId/draft]
      MIN_073[MIN-073 Read jobs/:jobId/draft]
      MIN_227[MIN-227 Submit jobs/:jobId/draft/restore]
      MIN_282[MIN-282 Replace jobs/:jobId/draft]
    FEAT_252[FEAT-252 api/jobs/match]
      MIN_442[MIN-442 Read jobs/:id/match]
    FEAT_145[FEAT-145 api/jobs/save]
      MIN_004[MIN-004 Delete jobs/:id/save]
      MIN_225[MIN-225 Submit jobs/:id/save]
    FEAT_030[FEAT-030 api/jobs/save-as-template]
      MIN_226[MIN-226 Submit jobs/:id/save-as-template]
    FEAT_146[FEAT-146 api/jobs/saved]
      MIN_075[MIN-075 Read jobs/saved]
    FEAT_143[FEAT-143 api/jobs/saved-searches]
      MIN_006[MIN-006 Delete jobs/saved-searches/:id]
      MIN_076[MIN-076 Read jobs/saved-searches]
      MIN_077[MIN-077 Read jobs/saved-searches/:id]
      MIN_150[MIN-150 Update jobs/saved-searches/:id]
      MIN_228[MIN-228 Submit jobs/saved-searches]
      MIN_229[MIN-229 Submit jobs/saved-searches/:id/run]
    FEAT_027[FEAT-027 api/jobs/status]
      MIN_148[MIN-148 Update jobs/:id/status]
```

### FEAT-026 api/jobs

api/jobs

```mermaid
mindmap
  root((api/jobs))
    MIN_070[MIN-070 Read jobs]
      SUB_251[SUB-251 Access control]
        NANO_287[NANO-287 Open to anonymous callers]
      SUB_252[SUB-252 Persistence]
      SUB_253[SUB-253 Responses]
        SML_161[SML-161 Success responses]
          NANO_288[NANO-288 HTTP 200]
    MIN_071[MIN-071 Read jobs/:id]
      SUB_254[SUB-254 Access control]
        NANO_289[NANO-289 Requires a signed-in session]
      SUB_255[SUB-255 Persistence]
      SUB_256[SUB-256 Responses]
        SML_162[SML-162 Success responses]
          NANO_291[NANO-291 HTTP 200]
        SML_163[SML-163 Failure branches]
          NANO_292[NANO-292 NOT_FOUND 404: Job with ID id not found.]
    MIN_223[MIN-223 Submit jobs]
      SUB_903[SUB-903 Access control]
        NANO_1433[NANO-1433 Requires a signed-in session]
      SUB_904[SUB-904 Request validation]
        SML_713[SML-713 CreateJobInputSchema]
          TNY_325[TNY-325 Field orgId]
          TNY_326[TNY-326 Field title]
            NANO_1436[NANO-1436 title: minimum 3 characters]
            NANO_1437[NANO-1437 title: maximum 150 characters]
          TNY_327[TNY-327 Field description]
            NANO_1438[NANO-1438 description: minimum 10 characters]
            NANO_1439[NANO-1439 description: maximum 10000 characters]
          TNY_328[TNY-328 Field location]
            NANO_1440[NANO-1440 location: minimum 2 characters]
            NANO_1441[NANO-1441 location: maximum 100 characters]
          TNY_329[TNY-329 Field workMode]
            NANO_1442[NANO-1442 workMode: one of: remote, hybrid, onsite]
            NANO_1443[NANO-1443 workMode: optional]
          TNY_330[TNY-330 Field jobType]
            NANO_1444[NANO-1444 jobType: one of: full_time, part_time, contract, in...]
            NANO_1445[NANO-1445 jobType: optional]
          TNY_836[TNY-836 Field experienceLevel]
            NANO_2647[NANO-2647 experienceLevel: one of: fresher, junior, mid, senior]
            NANO_2648[NANO-2648 experienceLevel: optional]
          TNY_331[TNY-331 Field requiredSkillIds]
            NANO_1446[NANO-1446 requiredSkillIds: optional]
          TNY_332[TNY-332 Field salaryMinMinor]
            NANO_1447[NANO-1447 salaryMinMinor: optional]
          TNY_333[TNY-333 Field salaryMaxMinor]
            NANO_1448[NANO-1448 salaryMaxMinor: optional]
          TNY_334[TNY-334 Field currency]
            NANO_1449[NANO-1449 currency: exact length 3 characters]
            NANO_1450[NANO-1450 currency: default USD]
      SUB_905[SUB-905 Business rules]
        SML_714[SML-714 Rule createJobPosting]
        SML_715[SML-715 Rule evaluateJobAlertsForPublishedJob]
        SML_1123[SML-1123 Rule isPlatformAdmin]
      SUB_906[SUB-906 Persistence]
        SML_716[SML-716 Writes jobs]
        SML_717[SML-717 Writes job_skills]
      SUB_907[SUB-907 Responses]
        SML_718[SML-718 Success responses]
          NANO_1451[NANO-1451 HTTP 201]
        SML_719[SML-719 Failure branches]
          NANO_2649[NANO-2649 FORBIDDEN 403: Only owners, admins and recruiters o...]
          NANO_1453[NANO-1453 NOT_FOUND 404: Canonical skill skillId does not exi...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-026 | MAJOR | MOD-060 | api/jobs |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-070 | MINOR | FEAT-026 | Read jobs | GET /api/v1/jobs for anyone (public); durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/jobs) | API-032, TEST-056, TEST-097, TEST-101, TEST-109, TEST-112 ... |
| SUB-251 | SUB | MIN-070 | Access control | Who may call GET /api/v1/jobs: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs) |  |
| NANO-287 | NANO | SUB-251 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs) | ROLE-001 |
| SUB-252 | SUB | MIN-070 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs) |  |
| SUB-253 | SUB | MIN-070 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs) |  |
| SML-161 | SMALL | SUB-253 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs) |  |
| NANO-288 | NANO | SML-161 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs) |  |
| MIN-071 | MINOR | FEAT-026 | Read jobs/:id | GET /api/v1/jobs/:id for any signed-in session; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/jobs/:id) | API-033, TEST-055, TEST-108, TEST-128, TEST-142, TEST-145 ... |
| SUB-254 | SUB | MIN-071 | Access control | Who may call GET /api/v1/jobs/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id) |  |
| NANO-289 | NANO | SUB-254 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id) | ROLE-001 |
| SUB-255 | SUB | MIN-071 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id) |  |
| SUB-256 | SUB | MIN-071 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id) |  |
| SML-162 | SMALL | SUB-256 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id) |  |
| NANO-291 | NANO | SML-162 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id) |  |
| SML-163 | SMALL | SUB-256 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id) |  |
| NANO-292 | NANO | SML-163 | NOT_FOUND 404: Job with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Job with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-037 |
| MIN-223 | MINOR | FEAT-026 | Submit jobs | POST /api/v1/jobs for any signed-in session; validates CreateJobInputSchema; calls createJobPosting, evaluateJobAlertsForPublishedJob, isPlatformAdmin; durable (PostgreSQL); writes jobs, job_skills; responds 201; 2 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/jobs) | API-031, TEST-088, TEST-089, TEST-097, TEST-101, TEST-109 ... |
| SUB-903 | SUB | MIN-223 | Access control | Who may call POST /api/v1/jobs: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs) |  |
| NANO-1433 | NANO | SUB-903 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs) | ROLE-001 |
| SUB-904 | SUB | MIN-223 | Request validation | The request is parsed with CreateJobInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs) |  |
| SML-713 | SMALL | SUB-904 | CreateJobInputSchema | CreateJobInputSchema: 11 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema) | SCH-016 |
| TNY-325 | TINY | SML-713 | Field orgId | orgId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.orgId) |  |
| TNY-326 | TINY | SML-713 | Field title | title (string, required): minimum 3 characters; maximum 150 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.title) |  |
| NANO-1436 | NANO | TNY-326 | title: minimum 3 characters | title minimum 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.title) |  |
| NANO-1437 | NANO | TNY-326 | title: maximum 150 characters | title maximum 150 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.title) |  |
| TNY-327 | TINY | SML-713 | Field description | description (string, required): minimum 10 characters; maximum 10000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.description) |  |
| NANO-1438 | NANO | TNY-327 | description: minimum 10 characters | description minimum 10 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.description) |  |
| NANO-1439 | NANO | TNY-327 | description: maximum 10000 characters | description maximum 10000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.description) |  |
| TNY-328 | TINY | SML-713 | Field location | location (string, required): minimum 2 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.location) |  |
| NANO-1440 | NANO | TNY-328 | location: minimum 2 characters | location minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.location) |  |
| NANO-1441 | NANO | TNY-328 | location: maximum 100 characters | location maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.location) |  |
| TNY-329 | TINY | SML-713 | Field workMode | workMode (enum, optional): one of: remote, hybrid, onsite; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.workMode) |  |
| NANO-1442 | NANO | TNY-329 | workMode: one of: remote, hybrid, onsite | workMode one of: remote, hybrid, onsite. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.workMode) |  |
| NANO-1443 | NANO | TNY-329 | workMode: optional | workMode optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.workMode) |  |
| TNY-330 | TINY | SML-713 | Field jobType | jobType (enum, optional): one of: full_time, part_time, contract, internship; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.jobType) |  |
| NANO-1444 | NANO | TNY-330 | jobType: one of: full_time, part_time, contract, internship | jobType one of: full_time, part_time, contract, internship. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.jobType) |  |
| NANO-1445 | NANO | TNY-330 | jobType: optional | jobType optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.jobType) |  |
| TNY-836 | TINY | SML-713 | Field experienceLevel | experienceLevel (enum, optional): one of: fresher, junior, mid, senior; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.experienceLevel) |  |
| NANO-2647 | NANO | TNY-836 | experienceLevel: one of: fresher, junior, mid, senior | experienceLevel one of: fresher, junior, mid, senior. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.experienceLevel) |  |
| NANO-2648 | NANO | TNY-836 | experienceLevel: optional | experienceLevel optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.experienceLevel) |  |
| TNY-331 | TINY | SML-713 | Field requiredSkillIds | requiredSkillIds (uniqueIdList(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.requiredSkillIds) |  |
| NANO-1446 | NANO | TNY-331 | requiredSkillIds: optional | requiredSkillIds optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.requiredSkillIds) |  |
| TNY-332 | TINY | SML-713 | Field salaryMinMinor | salaryMinMinor (salaryMinor(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.salaryMinMinor) |  |
| NANO-1447 | NANO | TNY-332 | salaryMinMinor: optional | salaryMinMinor optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.salaryMinMinor) |  |
| TNY-333 | TINY | SML-713 | Field salaryMaxMinor | salaryMaxMinor (salaryMinor(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.salaryMaxMinor) |  |
| NANO-1448 | NANO | TNY-333 | salaryMaxMinor: optional | salaryMaxMinor optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.salaryMaxMinor) |  |
| TNY-334 | TINY | SML-713 | Field currency | currency (string, optional): exact length 3 characters; default 'USD' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.currency) |  |
| NANO-1449 | NANO | TNY-334 | currency: exact length 3 characters | currency exact length 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.currency) |  |
| NANO-1450 | NANO | TNY-334 | currency: default 'USD' | currency default 'USD'; message "USD". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateJobInputSchema.currency) |  |
| SUB-905 | SUB | MIN-223 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs) |  |
| SML-714 | SMALL | SUB-905 | Rule createJobPosting | Calls createJobPosting (packages/domain/src/jobs.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/jobs.ts (createJobPosting) | RULE-128 |
| SML-715 | SMALL | SUB-905 | Rule evaluateJobAlertsForPublishedJob | Calls evaluateJobAlertsForPublishedJob (packages/domain/src/saved-searches.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/saved-searches.ts (evaluateJobAlertsForPublishedJob) | RULE-202 |
| SML-1123 | SMALL | SUB-905 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-906 | SUB | MIN-223 | Persistence | Durable: writes go through the PostgreSQL store; store calls jobAlerts.createMany, savedSearches.listAll. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs) |  |
| SML-716 | SMALL | SUB-906 | Writes jobs | Writes table jobs (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (jobs) | DB-006 |
| SML-717 | SMALL | SUB-906 | Writes job_skills | Writes table job_skills (00003_jobs_applications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00003_jobs_applications_schema.sql (job_skills) | DB-013 |
| SUB-907 | SUB | MIN-223 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs) |  |
| SML-718 | SMALL | SUB-907 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs) |  |
| NANO-1451 | NANO | SML-718 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs) |  |
| SML-719 | SMALL | SUB-907 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs) |  |
| NANO-2649 | NANO | SML-719 | FORBIDDEN 403: Only owners, admins and recruiters of this organization can post its j | Throws DomainError(FORBIDDEN) "Only owners, admins and recruiters of this organization can post its jobs (BR-12)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-258 |
| NANO-1453 | NANO | SML-719 | NOT_FOUND 404: Canonical skill ${skillId} does not exist (BR-144). | Throws DomainError(NOT_FOUND) "Canonical skill ${skillId} does not exist (BR-144)." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-019 |

### FEAT-144 api/jobs/alerts

api/jobs/alerts

```mermaid
mindmap
  root((api/jobs/alerts))
    MIN_074[MIN-074 Read jobs/alerts]
      SUB_263[SUB-263 Access control]
        NANO_302[NANO-302 Requires a signed-in session]
      SUB_264[SUB-264 Persistence]
      SUB_265[SUB-265 Responses]
        SML_168[SML-168 Success responses]
          NANO_303[NANO-303 HTTP 200]
    MIN_149[MIN-149 Update jobs/alerts/:id/read]
      SUB_541[SUB-541 Access control]
        NANO_672[NANO-672 Requires a signed-in session]
      SUB_542[SUB-542 Persistence]
      SUB_543[SUB-543 Responses]
        SML_362[SML-362 Success responses]
          NANO_673[NANO-673 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-144 | MAJOR | MOD-060 | api/jobs/alerts |  | IMPLEMENTED |  | apps/api/src/saved-job-routes.ts |  |
| MIN-074 | MINOR | FEAT-144 | Read jobs/alerts | 7. List job alerts for candidate GET /api/v1/jobs/alerts for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/alerts) | API-258, TEST-128, TEST-208, TEST-226 |
| SUB-263 | SUB | MIN-074 | Access control | Who may call GET /api/v1/jobs/alerts: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/alerts) |  |
| NANO-302 | NANO | SUB-263 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/alerts) | ROLE-001 |
| SUB-264 | SUB | MIN-074 | Persistence | Durable: writes go through the PostgreSQL store; store calls jobAlerts.listByUser. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/alerts) |  |
| SUB-265 | SUB | MIN-074 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/alerts) |  |
| SML-168 | SMALL | SUB-265 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/alerts) |  |
| NANO-303 | NANO | SML-168 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/alerts) |  |
| MIN-149 | MINOR | FEAT-144 | Update jobs/alerts/:id/read | 8. Mark job alert as read PATCH /api/v1/jobs/alerts/:id/read for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/alerts/:id/read) | API-259, TEST-128, TEST-208, TEST-226 |
| SUB-541 | SUB | MIN-149 | Access control | Who may call PATCH /api/v1/jobs/alerts/:id/read: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/alerts/:id/read) |  |
| NANO-672 | NANO | SUB-541 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/alerts/:id/read) | ROLE-001 |
| SUB-542 | SUB | MIN-149 | Persistence | Durable: writes go through the PostgreSQL store; store calls jobAlerts.markRead. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/alerts/:id/read) |  |
| SUB-543 | SUB | MIN-149 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/alerts/:id/read) |  |
| SML-362 | SMALL | SUB-543 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/alerts/:id/read) |  |
| NANO-673 | NANO | SML-362 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/alerts/:id/read) |  |

### FEAT-037 api/jobs/applications

api/jobs/applications

```mermaid
mindmap
  root((api/jobs/applications))
    MIN_072[MIN-072 Read jobs/:id/applications]
      SUB_257[SUB-257 Access control]
        NANO_293[NANO-293 Requires a signed-in session]
      SUB_1292[SUB-1292 Business rules]
        SML_1100[SML-1100 Rule isPlatformAdmin]
      SUB_258[SUB-258 Persistence]
      SUB_259[SUB-259 Responses]
        SML_164[SML-164 Success responses]
          NANO_295[NANO-295 HTTP 200]
        SML_165[SML-165 Failure branches]
          NANO_296[NANO-296 NOT_FOUND 404: Job with ID jobId not found.]
          NANO_2744[NANO-2744 FORBIDDEN 403: Access to candidate applications is...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-037 | MAJOR | MOD-060 | api/jobs/applications |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-072 | MINOR | FEAT-037 | Read jobs/:id/applications | GET /api/v1/jobs/:id/applications for any signed-in session; calls isPlatformAdmin; durable (PostgreSQL); responds 200; 2 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/jobs/:id/applications) | API-050, TEST-097, TEST-109, TEST-151, TEST-187, TEST-239 |
| SUB-257 | SUB | MIN-072 | Access control | Who may call GET /api/v1/jobs/:id/applications: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id/applications) |  |
| NANO-293 | NANO | SUB-257 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id/applications) | ROLE-001 |
| SUB-1292 | SUB | MIN-072 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id/applications) |  |
| SML-1100 | SMALL | SUB-1292 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-258 | SUB | MIN-072 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id/applications) |  |
| SUB-259 | SUB | MIN-072 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id/applications) |  |
| SML-164 | SMALL | SUB-259 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id/applications) |  |
| NANO-295 | NANO | SML-164 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id/applications) |  |
| SML-165 | SMALL | SUB-259 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/jobs/:id/applications) |  |
| NANO-296 | NANO | SML-165 | NOT_FOUND 404: Job with ID ${jobId} not found. | Throws DomainError(NOT_FOUND) "Job with ID ${jobId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-048 |
| NANO-2744 | NANO | SML-165 | FORBIDDEN 403: Access to candidate applications is restricted to authorized recruiter | Throws DomainError(FORBIDDEN) "Access to candidate applications is restricted to authorized recruiters for this organization (BR-040)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-053 |

### FEAT-034 api/jobs/apply

api/jobs/apply

```mermaid
mindmap
  root((api/jobs/apply))
    MIN_224[MIN-224 Submit jobs/:id/apply]
      SUB_908[SUB-908 Access control]
        NANO_1454[NANO-1454 Requires a signed-in session]
      SUB_909[SUB-909 Request validation]
        SML_720[SML-720 SubmitApplicationInputSchema]
          TNY_335[TNY-335 Field coverLetter]
            NANO_1455[NANO-1455 coverLetter: maximum 3000 characters]
            NANO_1456[NANO-1456 coverLetter: optional]
          TNY_336[TNY-336 Field attachedEvidenceIds]
            NANO_1457[NANO-1457 attachedEvidenceIds: optional]
      SUB_910[SUB-910 Business rules]
        SML_722[SML-722 Rule submitJobApplication]
        SML_723[SML-723 Rule assertAttachableEvidence]
      SUB_911[SUB-911 Persistence]
        SML_724[SML-724 Writes job_applications]
        SML_725[SML-725 Writes application_evidence]
        SML_726[SML-726 Writes notifications]
      SUB_912[SUB-912 Background work]
        SML_727[SML-727 Enqueue application.submitted - PARTIAL]
      SUB_913[SUB-913 Responses]
        SML_728[SML-728 Success responses]
          NANO_1458[NANO-1458 HTTP 201]
        SML_729[SML-729 Failure branches]
          NANO_1459[NANO-1459 NOT_FOUND 404: Profile required before submitting j...]
          NANO_1460[NANO-1460 NOT_FOUND 404: Job with ID jobId not found.]
          NANO_1461[NANO-1461 NOT_FOUND 404: Evidence item evId not found.]
          NANO_1462[NANO-1462 FORBIDDEN 403: Evidence item evId does not belong t...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-034 | MAJOR | MOD-060 | api/jobs/apply |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-224 | MINOR | FEAT-034 | Submit jobs/:id/apply | Application Endpoints (F-06, BR-02, BR-15..BR-041) POST /api/v1/jobs/:id/apply for any signed-in session; validates SubmitApplicationInputSchema; calls submitJobApplication, assertAttachableEvidence; durable (PostgreSQL); writes job_applications, application_evidence, notifications; responds 201; 4 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/jobs/:id/apply) | API-047, TEST-088, TEST-089, TEST-097, TEST-101, TEST-109 ... |
| SUB-908 | SUB | MIN-224 | Access control | Who may call POST /api/v1/jobs/:id/apply: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs/:id/apply) |  |
| NANO-1454 | NANO | SUB-908 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs/:id/apply) | ROLE-001 |
| SUB-909 | SUB | MIN-224 | Request validation | The request is parsed with SubmitApplicationInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs/:id/apply) |  |
| SML-720 | SMALL | SUB-909 | SubmitApplicationInputSchema | SubmitApplicationInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitApplicationInputSchema) | SCH-018 |
| TNY-335 | TINY | SML-720 | Field coverLetter | coverLetter (string, optional): maximum 3000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitApplicationInputSchema.coverLetter) |  |
| NANO-1455 | NANO | TNY-335 | coverLetter: maximum 3000 characters | coverLetter maximum 3000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitApplicationInputSchema.coverLetter) |  |
| NANO-1456 | NANO | TNY-335 | coverLetter: optional | coverLetter optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitApplicationInputSchema.coverLetter) |  |
| TNY-336 | TINY | SML-720 | Field attachedEvidenceIds | attachedEvidenceIds (uniqueIdList(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitApplicationInputSchema.attachedEvidenceIds) |  |
| NANO-1457 | NANO | TNY-336 | attachedEvidenceIds: optional | attachedEvidenceIds optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitApplicationInputSchema.attachedEvidenceIds) |  |
| SUB-910 | SUB | MIN-224 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs/:id/apply) |  |
| SML-722 | SMALL | SUB-910 | Rule submitJobApplication | Calls submitJobApplication (packages/domain/src/applications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/applications.ts (submitJobApplication) | RULE-041 |
| SML-723 | SMALL | SUB-910 | Rule assertAttachableEvidence | Calls assertAttachableEvidence (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (assertAttachableEvidence) | RULE-100 |
| SUB-911 | SUB | MIN-224 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs/:id/apply) |  |
| SML-724 | SMALL | SUB-911 | Writes job_applications | Writes table job_applications (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (job_applications) | DB-007 |
| SML-725 | SMALL | SUB-911 | Writes application_evidence | Writes table application_evidence (00003_jobs_applications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00003_jobs_applications_schema.sql (application_evidence) | DB-014 |
| SML-726 | SMALL | SUB-911 | Writes notifications | Writes table notifications (00007_notifications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00007_notifications_schema.sql (notifications) | DB-029 |
| SUB-912 | SUB | MIN-224 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs/:id/apply) |  |
| SML-727 | SMALL | SUB-912 | Enqueue application.submitted | Dispatches job:application.submitted; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-008 |
| SUB-913 | SUB | MIN-224 | Responses | Success 201; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs/:id/apply) |  |
| SML-728 | SMALL | SUB-913 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs/:id/apply) |  |
| NANO-1458 | NANO | SML-728 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs/:id/apply) |  |
| SML-729 | SMALL | SUB-913 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/jobs/:id/apply) |  |
| NANO-1459 | NANO | SML-729 | NOT_FOUND 404: Profile required before submitting job applications. | Throws DomainError(NOT_FOUND) "Profile required before submitting job applications." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-047 |
| NANO-1460 | NANO | SML-729 | NOT_FOUND 404: Job with ID ${jobId} not found. | Throws DomainError(NOT_FOUND) "Job with ID ${jobId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-048 |
| NANO-1461 | NANO | SML-729 | NOT_FOUND 404: Evidence item ${evId} not found. | Throws DomainError(NOT_FOUND) "Evidence item ${evId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-049 |
| NANO-1462 | NANO | SML-729 | FORBIDDEN 403: Evidence item ${evId} does not belong to your profile. | Throws DomainError(FORBIDDEN) "Evidence item ${evId} does not belong to your profile." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-050 |

### FEAT-147 api/jobs/draft

api/jobs/draft

```mermaid
mindmap
  root((api/jobs/draft))
    MIN_005[MIN-005 Delete jobs/:jobId/draft]
      SUB_015[SUB-015 Access control]
        NANO_016[NANO-016 Requires a signed-in session]
      SUB_016[SUB-016 Persistence]
      SUB_017[SUB-017 Responses]
        SML_011[SML-011 Success responses]
          NANO_017[NANO-017 HTTP 200]
        SML_012[SML-012 Failure branches]
          NANO_018[NANO-018 NOT_FOUND 404: Candidate profile not found.]
          NANO_019[NANO-019 NOT_FOUND 404: No active application draft found for...]
    MIN_073[MIN-073 Read jobs/:jobId/draft]
      SUB_260[SUB-260 Access control]
        NANO_298[NANO-298 Requires a signed-in session]
      SUB_261[SUB-261 Persistence]
      SUB_262[SUB-262 Responses]
        SML_166[SML-166 Success responses]
          NANO_299[NANO-299 HTTP 200]
        SML_167[SML-167 Failure branches]
          NANO_300[NANO-300 NOT_FOUND 404: Candidate profile not found.]
          NANO_301[NANO-301 NOT_FOUND 404: No active application draft found for...]
    MIN_227[MIN-227 Submit jobs/:jobId/draft/restore]
      SUB_922[SUB-922 Access control]
        NANO_1478[NANO-1478 Requires a signed-in session]
      SUB_923[SUB-923 Request validation]
        SML_736[SML-736 RestoreApplicationDraftVersionInputSchema]
          TNY_340[TNY-340 Field targetVersion]
            NANO_1479[NANO-1479 targetVersion: must be an integer]
            NANO_1480[NANO-1480 targetVersion: must be positive]
      SUB_924[SUB-924 Business rules]
        SML_737[SML-737 Rule restoreApplicationDraftVersion]
      SUB_925[SUB-925 Persistence]
      SUB_926[SUB-926 Responses]
        SML_738[SML-738 Success responses]
          NANO_1481[NANO-1481 HTTP 200]
        SML_739[SML-739 Failure branches]
          NANO_1482[NANO-1482 NOT_FOUND 404: Candidate profile not found.]
          NANO_1483[NANO-1483 NOT_FOUND 404: No active application draft found fo...]
    MIN_282[MIN-282 Replace jobs/:jobId/draft]
      SUB_1204[SUB-1204 Access control]
        NANO_2082[NANO-2082 Requires a signed-in session]
      SUB_1205[SUB-1205 Request validation]
        SML_1003[SML-1003 SaveApplicationDraftInputSchema]
          TNY_537[TNY-537 Field resumeId]
            NANO_2815[NANO-2815 resumeId: optional]
          TNY_538[TNY-538 Field coverLetter]
            NANO_2085[NANO-2085 coverLetter: maximum 5000 characters]
            NANO_2086[NANO-2086 coverLetter: optional]
          TNY_539[TNY-539 Field answers]
            NANO_2087[NANO-2087 answers: default]
          TNY_540[TNY-540 Field attachedEvidenceIds]
            NANO_2088[NANO-2088 attachedEvidenceIds: list of guid]
            NANO_2089[NANO-2089 attachedEvidenceIds: default]
          TNY_541[TNY-541 Field stepIndex]
            NANO_2090[NANO-2090 stepIndex: must be an integer]
            NANO_2091[NANO-2091 stepIndex: minimum 0]
            NANO_2092[NANO-2092 stepIndex: maximum 50]
            NANO_2093[NANO-2093 stepIndex: default 0]
      SUB_1206[SUB-1206 Business rules]
        SML_1004[SML-1004 Rule saveApplicationDraft]
      SUB_1207[SUB-1207 Persistence]
      SUB_1208[SUB-1208 Responses]
        SML_1005[SML-1005 Success responses]
          NANO_2094[NANO-2094 HTTP 200]
        SML_1006[SML-1006 Failure branches]
          NANO_2095[NANO-2095 NOT_FOUND 404: Candidate profile not found.]
          NANO_2096[NANO-2096 NOT_FOUND 404: Job with ID jobId not found.]
          NANO_2097[NANO-2097 CONFLICT 409: Draft has changed version existingDra...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-147 | MAJOR | MOD-060 | api/jobs/draft |  | IMPLEMENTED |  | apps/api/src/application-draft-routes.ts |  |
| MIN-005 | MINOR | FEAT-147 | Delete jobs/:jobId/draft | DELETE /api/v1/jobs/:jobId/draft for any signed-in session; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/application-draft-routes.ts (DELETE /api/v1/jobs/:jobId/draft) | API-265, TEST-088, TEST-168, TEST-224 |
| SUB-015 | SUB | MIN-005 | Access control | Who may call DELETE /api/v1/jobs/:jobId/draft: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (DELETE /api/v1/jobs/:jobId/draft) |  |
| NANO-016 | NANO | SUB-015 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (DELETE /api/v1/jobs/:jobId/draft) | ROLE-001 |
| SUB-016 | SUB | MIN-005 | Persistence | Durable: writes go through the PostgreSQL store; store calls applicationDrafts.remove. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (DELETE /api/v1/jobs/:jobId/draft) |  |
| SUB-017 | SUB | MIN-005 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (DELETE /api/v1/jobs/:jobId/draft) |  |
| SML-011 | SMALL | SUB-017 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (DELETE /api/v1/jobs/:jobId/draft) |  |
| NANO-017 | NANO | SML-011 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (DELETE /api/v1/jobs/:jobId/draft) |  |
| SML-012 | SMALL | SUB-017 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (DELETE /api/v1/jobs/:jobId/draft) |  |
| NANO-018 | NANO | SML-012 | NOT_FOUND 404: Candidate profile not found. | Throws DomainError(NOT_FOUND) "Candidate profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts | ERR-158 |
| NANO-019 | NANO | SML-012 | NOT_FOUND 404: No active application draft found for this job. | Throws DomainError(NOT_FOUND) "No active application draft found for this job." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts | ERR-233 |
| MIN-073 | MINOR | FEAT-147 | Read jobs/:jobId/draft | GET /api/v1/jobs/:jobId/draft for any signed-in session; durable (PostgreSQL); responds 200; 2 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/application-draft-routes.ts (GET /api/v1/jobs/:jobId/draft) | API-264, TEST-088, TEST-168, TEST-224, TEST-267 |
| SUB-260 | SUB | MIN-073 | Access control | Who may call GET /api/v1/jobs/:jobId/draft: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/jobs/:jobId/draft) |  |
| NANO-298 | NANO | SUB-260 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/jobs/:jobId/draft) | ROLE-001 |
| SUB-261 | SUB | MIN-073 | Persistence | Durable: writes go through the PostgreSQL store; store calls applicationDrafts.get, applicationDrafts.listVersions. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/jobs/:jobId/draft) |  |
| SUB-262 | SUB | MIN-073 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/jobs/:jobId/draft) |  |
| SML-166 | SMALL | SUB-262 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/jobs/:jobId/draft) |  |
| NANO-299 | NANO | SML-166 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/jobs/:jobId/draft) |  |
| SML-167 | SMALL | SUB-262 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/jobs/:jobId/draft) |  |
| NANO-300 | NANO | SML-167 | NOT_FOUND 404: Candidate profile not found. | Throws DomainError(NOT_FOUND) "Candidate profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts | ERR-158 |
| NANO-301 | NANO | SML-167 | NOT_FOUND 404: No active application draft found for this job. | Throws DomainError(NOT_FOUND) "No active application draft found for this job." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts | ERR-233 |
| MIN-227 | MINOR | FEAT-147 | Submit jobs/:jobId/draft/restore | POST /api/v1/jobs/:jobId/draft/restore for any signed-in session; validates RestoreApplicationDraftVersionInputSchema; calls restoreApplicationDraftVersion; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/application-draft-routes.ts (POST /api/v1/jobs/:jobId/draft/restore) | API-266, TEST-088, TEST-168, TEST-224, TEST-303 |
| SUB-922 | SUB | MIN-227 | Access control | Who may call POST /api/v1/jobs/:jobId/draft/restore: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (POST /api/v1/jobs/:jobId/draft/restore) |  |
| NANO-1478 | NANO | SUB-922 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (POST /api/v1/jobs/:jobId/draft/restore) | ROLE-001 |
| SUB-923 | SUB | MIN-227 | Request validation | The request is parsed with RestoreApplicationDraftVersionInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (POST /api/v1/jobs/:jobId/draft/restore) |  |
| SML-736 | SMALL | SUB-923 | RestoreApplicationDraftVersionInputSchema | RestoreApplicationDraftVersionInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RestoreApplicationDraftVersionInputSchema) | SCH-073 |
| TNY-340 | TINY | SML-736 | Field targetVersion | targetVersion (number, required): must be an integer; must be positive | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RestoreApplicationDraftVersionInputSchema.targetVersion) |  |
| NANO-1479 | NANO | TNY-340 | targetVersion: must be an integer | targetVersion must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RestoreApplicationDraftVersionInputSchema.targetVersion) |  |
| NANO-1480 | NANO | TNY-340 | targetVersion: must be positive | targetVersion must be positive. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RestoreApplicationDraftVersionInputSchema.targetVersion) |  |
| SUB-924 | SUB | MIN-227 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (POST /api/v1/jobs/:jobId/draft/restore) |  |
| SML-737 | SMALL | SUB-924 | Rule restoreApplicationDraftVersion | Calls restoreApplicationDraftVersion (packages/domain/src/application-drafts.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/application-drafts.ts (restoreApplicationDraftVersion) | RULE-034 |
| SUB-925 | SUB | MIN-227 | Persistence | Durable: writes go through the PostgreSQL store; store calls applicationDrafts.get, applicationDrafts.listVersions, applicationDrafts.save. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (POST /api/v1/jobs/:jobId/draft/restore) |  |
| SUB-926 | SUB | MIN-227 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (POST /api/v1/jobs/:jobId/draft/restore) |  |
| SML-738 | SMALL | SUB-926 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (POST /api/v1/jobs/:jobId/draft/restore) |  |
| NANO-1481 | NANO | SML-738 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (POST /api/v1/jobs/:jobId/draft/restore) |  |
| SML-739 | SMALL | SUB-926 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (POST /api/v1/jobs/:jobId/draft/restore) |  |
| NANO-1482 | NANO | SML-739 | NOT_FOUND 404: Candidate profile not found. | Throws DomainError(NOT_FOUND) "Candidate profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts | ERR-158 |
| NANO-1483 | NANO | SML-739 | NOT_FOUND 404: No active application draft found for this job. | Throws DomainError(NOT_FOUND) "No active application draft found for this job." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts | ERR-233 |
| MIN-282 | MINOR | FEAT-147 | Replace jobs/:jobId/draft | PUT /api/v1/jobs/:jobId/draft for any signed-in session; validates SaveApplicationDraftInputSchema; calls saveApplicationDraft; durable (PostgreSQL); responds 200; 3 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/application-draft-routes.ts (PUT /api/v1/jobs/:jobId/draft) | API-263, TEST-088, TEST-126, TEST-168, TEST-224 |
| SUB-1204 | SUB | MIN-282 | Access control | Who may call PUT /api/v1/jobs/:jobId/draft: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (PUT /api/v1/jobs/:jobId/draft) |  |
| NANO-2082 | NANO | SUB-1204 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (PUT /api/v1/jobs/:jobId/draft) | ROLE-001 |
| SUB-1205 | SUB | MIN-282 | Request validation | The request is parsed with SaveApplicationDraftInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (PUT /api/v1/jobs/:jobId/draft) |  |
| SML-1003 | SMALL | SUB-1205 | SaveApplicationDraftInputSchema | SaveApplicationDraftInputSchema: 5 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema) | SCH-072 |
| TNY-537 | TINY | SML-1003 | Field resumeId | resumeId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.resumeId) |  |
| NANO-2815 | NANO | TNY-537 | resumeId: optional | resumeId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.resumeId) |  |
| TNY-538 | TINY | SML-1003 | Field coverLetter | coverLetter (string, optional): maximum 5000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.coverLetter) |  |
| NANO-2085 | NANO | TNY-538 | coverLetter: maximum 5000 characters | coverLetter maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.coverLetter) |  |
| NANO-2086 | NANO | TNY-538 | coverLetter: optional | coverLetter optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.coverLetter) |  |
| TNY-539 | TINY | SML-1003 | Field answers | answers (record, optional): default {} | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.answers) |  |
| NANO-2087 | NANO | TNY-539 | answers: default {} | answers default {}. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.answers) |  |
| TNY-540 | TINY | SML-1003 | Field attachedEvidenceIds | attachedEvidenceIds (array, optional): list of guid; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.attachedEvidenceIds) |  |
| NANO-2088 | NANO | TNY-540 | attachedEvidenceIds: list of guid | attachedEvidenceIds list of guid. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.attachedEvidenceIds) |  |
| NANO-2089 | NANO | TNY-540 | attachedEvidenceIds: default [] | attachedEvidenceIds default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.attachedEvidenceIds) |  |
| TNY-541 | TINY | SML-1003 | Field stepIndex | stepIndex (number, optional): must be an integer; minimum 0; maximum 50; default 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.stepIndex) |  |
| NANO-2090 | NANO | TNY-541 | stepIndex: must be an integer | stepIndex must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.stepIndex) |  |
| NANO-2091 | NANO | TNY-541 | stepIndex: minimum 0 | stepIndex minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.stepIndex) |  |
| NANO-2092 | NANO | TNY-541 | stepIndex: maximum 50 | stepIndex maximum 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.stepIndex) |  |
| NANO-2093 | NANO | TNY-541 | stepIndex: default 0 | stepIndex default 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveApplicationDraftInputSchema.stepIndex) |  |
| SUB-1206 | SUB | MIN-282 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (PUT /api/v1/jobs/:jobId/draft) |  |
| SML-1004 | SMALL | SUB-1206 | Rule saveApplicationDraft | Calls saveApplicationDraft (packages/domain/src/application-drafts.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/application-drafts.ts (saveApplicationDraft) | RULE-033 |
| SUB-1207 | SUB | MIN-282 | Persistence | Durable: writes go through the PostgreSQL store; store calls applicationDrafts.get, applicationDrafts.save. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (PUT /api/v1/jobs/:jobId/draft) |  |
| SUB-1208 | SUB | MIN-282 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (PUT /api/v1/jobs/:jobId/draft) |  |
| SML-1005 | SMALL | SUB-1208 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (PUT /api/v1/jobs/:jobId/draft) |  |
| NANO-2094 | NANO | SML-1005 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (PUT /api/v1/jobs/:jobId/draft) |  |
| SML-1006 | SMALL | SUB-1208 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (PUT /api/v1/jobs/:jobId/draft) |  |
| NANO-2095 | NANO | SML-1006 | NOT_FOUND 404: Candidate profile not found. | Throws DomainError(NOT_FOUND) "Candidate profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts | ERR-158 |
| NANO-2096 | NANO | SML-1006 | NOT_FOUND 404: Job with ID "${jobId}" not found. | Throws DomainError(NOT_FOUND) "Job with ID "${jobId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts | ERR-231 |
| NANO-2097 | NANO | SML-1006 | CONFLICT 409: Draft has changed (version ${existingDraft.version}, expected ${input. | Throws DomainError(CONFLICT) "Draft has changed (version ${existingDraft.version}, expected ${input.expectedVersion}). Reload before saving." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts | ERR-232 |

### FEAT-252 api/jobs/match

api/jobs/match

```mermaid
mindmap
  root((api/jobs/match))
    MIN_442[MIN-442 Read jobs/:id/match]
      SUB_1243[SUB-1243 Access control]
        NANO_2609[NANO-2609 Requires a signed-in session]
      SUB_1244[SUB-1244 Business rules]
        SML_1026[SML-1026 Rule explainSkillMatch]
      SUB_1245[SUB-1245 Persistence]
      SUB_1246[SUB-1246 Responses]
        SML_1027[SML-1027 Success responses]
          NANO_2610[NANO-2610 HTTP 200]
        SML_1028[SML-1028 Failure branches]
          NANO_2611[NANO-2611 NOT_FOUND 404: Job with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-252 | MAJOR | MOD-060 | api/jobs/match |  | IMPLEMENTED |  | apps/api/src/skill-routes.ts |  |
| MIN-442 | MINOR | FEAT-252 | Read jobs/:id/match | TS-13 explained match: how the signed-in person's skill profile meets this posting's required skills, skill by skill, naming the records each rests on. No score. Visible on the same terms as the posting itself. GET /api/v1/jobs/:id/match for any signed-in session; calls explainSkillMatch; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/skill-routes.ts (GET /api/v1/jobs/:id/match) | API-301, TEST-238, TEST-256 |
| SUB-1243 | SUB | MIN-442 | Access control | Who may call GET /api/v1/jobs/:id/match: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/jobs/:id/match) |  |
| NANO-2609 | NANO | SUB-1243 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/jobs/:id/match) | ROLE-001 |
| SUB-1244 | SUB | MIN-442 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/jobs/:id/match) |  |
| SML-1026 | SMALL | SUB-1244 | Rule explainSkillMatch | Calls explainSkillMatch (packages/domain/src/skill-signals.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skill-signals.ts (explainSkillMatch) | RULE-318 |
| SUB-1245 | SUB | MIN-442 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/jobs/:id/match) |  |
| SUB-1246 | SUB | MIN-442 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/jobs/:id/match) |  |
| SML-1027 | SMALL | SUB-1246 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/jobs/:id/match) |  |
| NANO-2610 | NANO | SML-1027 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/jobs/:id/match) |  |
| SML-1028 | SMALL | SUB-1246 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/jobs/:id/match) |  |
| NANO-2611 | NANO | SML-1028 | NOT_FOUND 404: Job with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Job with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts | ERR-037 |

### FEAT-145 api/jobs/save

api/jobs/save

```mermaid
mindmap
  root((api/jobs/save))
    MIN_004[MIN-004 Delete jobs/:id/save]
      SUB_012[SUB-012 Access control]
        NANO_014[NANO-014 Requires a signed-in session]
      SUB_013[SUB-013 Persistence]
      SUB_014[SUB-014 Responses]
        SML_010[SML-010 Success responses]
          NANO_015[NANO-015 HTTP 200]
    MIN_225[MIN-225 Submit jobs/:id/save]
      SUB_914[SUB-914 Access control]
        NANO_1463[NANO-1463 Requires a signed-in session]
      SUB_915[SUB-915 Persistence]
      SUB_916[SUB-916 Responses]
        SML_730[SML-730 Success responses]
          NANO_1465[NANO-1465 HTTP 201]
        SML_731[SML-731 Failure branches]
          NANO_1466[NANO-1466 NOT_FOUND 404: Job with ID jobId not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-145 | MAJOR | MOD-060 | api/jobs/save |  | IMPLEMENTED |  | apps/api/src/saved-job-routes.ts |  |
| MIN-004 | MINOR | FEAT-145 | Delete jobs/:id/save | 10. Remove saved job bookmark DELETE /api/v1/jobs/:id/save for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/:id/save) | API-261, TEST-128, TEST-208 |
| SUB-012 | SUB | MIN-004 | Access control | Who may call DELETE /api/v1/jobs/:id/save: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/:id/save) |  |
| NANO-014 | NANO | SUB-012 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/:id/save) | ROLE-001 |
| SUB-013 | SUB | MIN-004 | Persistence | Durable: writes go through the PostgreSQL store; store calls savedJobs.remove. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/:id/save) |  |
| SUB-014 | SUB | MIN-004 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/:id/save) |  |
| SML-010 | SMALL | SUB-014 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/:id/save) |  |
| NANO-015 | NANO | SML-010 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/:id/save) |  |
| MIN-225 | MINOR | FEAT-145 | Submit jobs/:id/save | 9. Bookmark / save job POST /api/v1/jobs/:id/save for any signed-in session; durable (PostgreSQL); responds 201; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/:id/save) | API-260, TEST-128, TEST-208 |
| SUB-914 | SUB | MIN-225 | Access control | Who may call POST /api/v1/jobs/:id/save: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/:id/save) |  |
| NANO-1463 | NANO | SUB-914 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/:id/save) | ROLE-001 |
| SUB-915 | SUB | MIN-225 | Persistence | Durable: writes go through the PostgreSQL store; store calls savedJobs.add. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/:id/save) |  |
| SUB-916 | SUB | MIN-225 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/:id/save) |  |
| SML-730 | SMALL | SUB-916 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/:id/save) |  |
| NANO-1465 | NANO | SML-730 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/:id/save) |  |
| SML-731 | SMALL | SUB-916 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/:id/save) |  |
| NANO-1466 | NANO | SML-731 | NOT_FOUND 404: Job with ID "${jobId}" not found. | Throws DomainError(NOT_FOUND) "Job with ID "${jobId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts | ERR-231 |

### FEAT-030 api/jobs/save-as-template

api/jobs/save-as-template

```mermaid
mindmap
  root((api/jobs/save-as-template))
    MIN_226[MIN-226 Submit jobs/:id/save-as-template]
      SUB_917[SUB-917 Access control]
        NANO_1467[NANO-1467 Requires a signed-in session]
      SUB_918[SUB-918 Request validation]
        SML_732[SML-732 SaveJobAsTemplateInputSchema]
          TNY_337[TNY-337 Field templateName]
            NANO_1469[NANO-1469 templateName: minimum 2 characters]
            NANO_1470[NANO-1470 templateName: maximum 150 characters]
          TNY_338[TNY-338 Field department]
            NANO_1471[NANO-1471 department: maximum 100 characters]
            NANO_1472[NANO-1472 department: optional]
          TNY_339[TNY-339 Field screeningQuestions]
            NANO_1473[NANO-1473 screeningQuestions: list of ScreeningQuestionSchema]
            NANO_1474[NANO-1474 screeningQuestions: default]
      SUB_919[SUB-919 Business rules]
        SML_733[SML-733 Rule createJobTemplate]
        SML_1124[SML-1124 Rule isPlatformAdmin]
      SUB_920[SUB-920 Persistence - PARTIAL]
      SUB_921[SUB-921 Responses]
        SML_734[SML-734 Success responses]
          NANO_1475[NANO-1475 HTTP 201]
        SML_735[SML-735 Failure branches]
          NANO_1476[NANO-1476 NOT_FOUND 404: Job with ID id not found.]
          NANO_1477[NANO-1477 FORBIDDEN 403: Only recruiters of this organization...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-030 | MAJOR | MOD-060 | api/jobs/save-as-template |  | IMPLEMENTED |  | apps/api/src/job-template-routes.ts |  |
| MIN-226 | MINOR | FEAT-030 | Submit jobs/:id/save-as-template | POST /api/v1/jobs/:id/save-as-template for any signed-in session; validates SaveJobAsTemplateInputSchema; calls createJobTemplate, isPlatformAdmin; ephemeral (process memory); responds 201; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/job-template-routes.ts (POST /api/v1/jobs/:id/save-as-template) | API-041, TEST-108, TEST-186 |
| SUB-917 | SUB | MIN-226 | Access control | Who may call POST /api/v1/jobs/:id/save-as-template: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/jobs/:id/save-as-template) |  |
| NANO-1467 | NANO | SUB-917 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/jobs/:id/save-as-template) | ROLE-001 |
| SUB-918 | SUB | MIN-226 | Request validation | The request is parsed with SaveJobAsTemplateInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/jobs/:id/save-as-template) |  |
| SML-732 | SMALL | SUB-918 | SaveJobAsTemplateInputSchema | SaveJobAsTemplateInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveJobAsTemplateInputSchema) | SCH-081 |
| TNY-337 | TINY | SML-732 | Field templateName | templateName (string, required): minimum 2 characters; maximum 150 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveJobAsTemplateInputSchema.templateName) |  |
| NANO-1469 | NANO | TNY-337 | templateName: minimum 2 characters | templateName minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveJobAsTemplateInputSchema.templateName) |  |
| NANO-1470 | NANO | TNY-337 | templateName: maximum 150 characters | templateName maximum 150 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveJobAsTemplateInputSchema.templateName) |  |
| TNY-338 | TINY | SML-732 | Field department | department (string, optional): maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveJobAsTemplateInputSchema.department) |  |
| NANO-1471 | NANO | TNY-338 | department: maximum 100 characters | department maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveJobAsTemplateInputSchema.department) |  |
| NANO-1472 | NANO | TNY-338 | department: optional | department optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveJobAsTemplateInputSchema.department) |  |
| TNY-339 | TINY | SML-732 | Field screeningQuestions | screeningQuestions (array, optional): list of ScreeningQuestionSchema; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveJobAsTemplateInputSchema.screeningQuestions) |  |
| NANO-1473 | NANO | TNY-339 | screeningQuestions: list of ScreeningQuestionSchema | screeningQuestions list of ScreeningQuestionSchema. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveJobAsTemplateInputSchema.screeningQuestions) |  |
| NANO-1474 | NANO | TNY-339 | screeningQuestions: default [] | screeningQuestions default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SaveJobAsTemplateInputSchema.screeningQuestions) |  |
| SUB-919 | SUB | MIN-226 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/jobs/:id/save-as-template) |  |
| SML-733 | SMALL | SUB-919 | Rule createJobTemplate | Calls createJobTemplate (packages/domain/src/job-templates.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/job-templates.ts (createJobTemplate) | RULE-123 |
| SML-1124 | SMALL | SUB-919 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-920 | SUB | MIN-226 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/jobs/:id/save-as-template) |  |
| SUB-921 | SUB | MIN-226 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/jobs/:id/save-as-template) |  |
| SML-734 | SMALL | SUB-921 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/jobs/:id/save-as-template) |  |
| NANO-1475 | NANO | SML-734 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/jobs/:id/save-as-template) |  |
| SML-735 | SMALL | SUB-921 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts (POST /api/v1/jobs/:id/save-as-template) |  |
| NANO-1476 | NANO | SML-735 | NOT_FOUND 404: Job with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Job with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-037 |
| NANO-1477 | NANO | SML-735 | FORBIDDEN 403: Only recruiters of this organization can save its jobs as templates (B | Throws DomainError(FORBIDDEN) "Only recruiters of this organization can save its jobs as templates (BR-12)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/job-template-routes.ts | ERR-044 |

### FEAT-146 api/jobs/saved

api/jobs/saved

```mermaid
mindmap
  root((api/jobs/saved))
    MIN_075[MIN-075 Read jobs/saved]
      SUB_266[SUB-266 Access control]
        NANO_304[NANO-304 Requires a signed-in session]
      SUB_267[SUB-267 Persistence]
      SUB_268[SUB-268 Responses]
        SML_169[SML-169 Success responses]
          NANO_306[NANO-306 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-146 | MAJOR | MOD-060 | api/jobs/saved |  | IMPLEMENTED |  | apps/api/src/saved-job-routes.ts |  |
| MIN-075 | MINOR | FEAT-146 | Read jobs/saved | 11. List candidate's saved jobs GET /api/v1/jobs/saved for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved) | API-262, TEST-128, TEST-158, TEST-208 |
| SUB-266 | SUB | MIN-075 | Access control | Who may call GET /api/v1/jobs/saved: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved) |  |
| NANO-304 | NANO | SUB-266 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved) | ROLE-001 |
| SUB-267 | SUB | MIN-075 | Persistence | Durable: writes go through the PostgreSQL store; store calls savedJobs.list. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved) |  |
| SUB-268 | SUB | MIN-075 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved) |  |
| SML-169 | SMALL | SUB-268 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved) |  |
| NANO-306 | NANO | SML-169 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved) |  |

### FEAT-143 api/jobs/saved-searches

api/jobs/saved-searches

```mermaid
mindmap
  root((api/jobs/saved-searches))
    MIN_006[MIN-006 Delete jobs/saved-searches/:id]
      SUB_018[SUB-018 Access control]
        NANO_020[NANO-020 Requires a signed-in session]
      SUB_019[SUB-019 Persistence]
      SUB_020[SUB-020 Responses]
        SML_013[SML-013 Success responses]
          NANO_021[NANO-021 HTTP 200]
        SML_014[SML-014 Failure branches]
          NANO_022[NANO-022 NOT_FOUND 404: Saved search with ID id not found.]
          NANO_023[NANO-023 FORBIDDEN 403: Access denied to this saved search.]
    MIN_076[MIN-076 Read jobs/saved-searches]
      SUB_269[SUB-269 Access control]
        NANO_307[NANO-307 Requires a signed-in session]
      SUB_270[SUB-270 Persistence]
      SUB_271[SUB-271 Responses]
        SML_170[SML-170 Success responses]
          NANO_308[NANO-308 HTTP 200]
    MIN_077[MIN-077 Read jobs/saved-searches/:id]
      SUB_272[SUB-272 Access control]
        NANO_309[NANO-309 Requires a signed-in session]
      SUB_273[SUB-273 Persistence]
      SUB_274[SUB-274 Responses]
        SML_171[SML-171 Success responses]
          NANO_310[NANO-310 HTTP 200]
        SML_172[SML-172 Failure branches]
          NANO_311[NANO-311 NOT_FOUND 404: Saved search with ID id not found.]
          NANO_312[NANO-312 FORBIDDEN 403: Access denied to this saved search.]
    MIN_150[MIN-150 Update jobs/saved-searches/:id]
      SUB_544[SUB-544 Access control]
        NANO_674[NANO-674 Requires a signed-in session]
      SUB_545[SUB-545 Request validation]
        SML_363[SML-363 UpdateSavedSearchInputSchema]
          TNY_079[TNY-079 Field title]
            NANO_675[NANO-675 title: minimum 2 characters]
            NANO_676[NANO-676 title: maximum 100 characters]
            NANO_677[NANO-677 title: optional]
          TNY_080[TNY-080 Field criteria]
            NANO_678[NANO-678 criteria: optional]
          TNY_081[TNY-081 Field alertFrequency]
            NANO_679[NANO-679 alertFrequency: one of: instant, daily, weekly, never]
            NANO_680[NANO-680 alertFrequency: optional]
          TNY_082[TNY-082 Field isActive]
            NANO_681[NANO-681 isActive: optional]
      SUB_546[SUB-546 Business rules]
        SML_364[SML-364 Rule updateSavedSearch]
      SUB_547[SUB-547 Persistence]
      SUB_548[SUB-548 Responses]
        SML_365[SML-365 Success responses]
          NANO_682[NANO-682 HTTP 200]
        SML_366[SML-366 Failure branches]
          NANO_683[NANO-683 NOT_FOUND 404: Saved search with ID id not found.]
          NANO_684[NANO-684 FORBIDDEN 403: Access denied to this saved search.]
    MIN_228[MIN-228 Submit jobs/saved-searches]
      SUB_927[SUB-927 Access control]
        NANO_1484[NANO-1484 Requires a signed-in session]
      SUB_928[SUB-928 Request validation]
        SML_740[SML-740 CreateSavedSearchInputSchema]
          TNY_341[TNY-341 Field title]
            NANO_1485[NANO-1485 title: minimum 2 characters]
            NANO_1486[NANO-1486 title: maximum 100 characters]
          TNY_342[TNY-342 Field criteria]
            NANO_1487[NANO-1487 criteria: default]
          TNY_343[TNY-343 Field alertFrequency]
            NANO_1488[NANO-1488 alertFrequency: one of: instant, daily, weekly, never]
            NANO_1489[NANO-1489 alertFrequency: default daily]
      SUB_929[SUB-929 Business rules]
        SML_741[SML-741 Rule createSavedSearch]
      SUB_930[SUB-930 Persistence]
      SUB_931[SUB-931 Responses]
        SML_742[SML-742 Success responses]
          NANO_1490[NANO-1490 HTTP 201]
    MIN_229[MIN-229 Submit jobs/saved-searches/:id/run]
      SUB_932[SUB-932 Access control]
        NANO_1491[NANO-1491 Requires a signed-in session]
      SUB_933[SUB-933 Business rules]
        SML_743[SML-743 Rule matchJobAgainstCriteria]
      SUB_934[SUB-934 Persistence]
      SUB_935[SUB-935 Responses]
        SML_744[SML-744 Success responses]
          NANO_1492[NANO-1492 HTTP 200]
        SML_745[SML-745 Failure branches]
          NANO_1493[NANO-1493 NOT_FOUND 404: Saved search with ID id not found.]
          NANO_1494[NANO-1494 FORBIDDEN 403: Access denied to this saved search.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-143 | MAJOR | MOD-060 | api/jobs/saved-searches |  | IMPLEMENTED |  | apps/api/src/saved-job-routes.ts |  |
| MIN-006 | MINOR | FEAT-143 | Delete jobs/saved-searches/:id | 5. Delete saved search DELETE /api/v1/jobs/saved-searches/:id for any signed-in session; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/saved-searches/:id) | API-256, TEST-128, TEST-159, TEST-208 |
| SUB-018 | SUB | MIN-006 | Access control | Who may call DELETE /api/v1/jobs/saved-searches/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/saved-searches/:id) |  |
| NANO-020 | NANO | SUB-018 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/saved-searches/:id) | ROLE-001 |
| SUB-019 | SUB | MIN-006 | Persistence | Durable: writes go through the PostgreSQL store; store calls savedSearches.get, savedSearches.remove. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/saved-searches/:id) |  |
| SUB-020 | SUB | MIN-006 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/saved-searches/:id) |  |
| SML-013 | SMALL | SUB-020 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/saved-searches/:id) |  |
| NANO-021 | NANO | SML-013 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/saved-searches/:id) |  |
| SML-014 | SMALL | SUB-020 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (DELETE /api/v1/jobs/saved-searches/:id) |  |
| NANO-022 | NANO | SML-014 | NOT_FOUND 404: Saved search with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Saved search with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts | ERR-227 |
| NANO-023 | NANO | SML-014 | FORBIDDEN 403: Access denied to this saved search. | Throws DomainError(FORBIDDEN) "Access denied to this saved search." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts | ERR-228 |
| MIN-076 | MINOR | FEAT-143 | Read jobs/saved-searches | 2. List candidate's saved searches GET /api/v1/jobs/saved-searches for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches) | API-253, TEST-128, TEST-159, TEST-208, TEST-226 |
| SUB-269 | SUB | MIN-076 | Access control | Who may call GET /api/v1/jobs/saved-searches: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches) |  |
| NANO-307 | NANO | SUB-269 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches) | ROLE-001 |
| SUB-270 | SUB | MIN-076 | Persistence | Durable: writes go through the PostgreSQL store; store calls savedSearches.listByUser. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches) |  |
| SUB-271 | SUB | MIN-076 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches) |  |
| SML-170 | SMALL | SUB-271 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches) |  |
| NANO-308 | NANO | SML-170 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches) |  |
| MIN-077 | MINOR | FEAT-143 | Read jobs/saved-searches/:id | 3. Get single saved search by ID GET /api/v1/jobs/saved-searches/:id for any signed-in session; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches/:id) | API-254, TEST-128, TEST-159 |
| SUB-272 | SUB | MIN-077 | Access control | Who may call GET /api/v1/jobs/saved-searches/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches/:id) |  |
| NANO-309 | NANO | SUB-272 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches/:id) | ROLE-001 |
| SUB-273 | SUB | MIN-077 | Persistence | Durable: writes go through the PostgreSQL store; store calls savedSearches.get. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches/:id) |  |
| SUB-274 | SUB | MIN-077 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches/:id) |  |
| SML-171 | SMALL | SUB-274 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches/:id) |  |
| NANO-310 | NANO | SML-171 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches/:id) |  |
| SML-172 | SMALL | SUB-274 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (GET /api/v1/jobs/saved-searches/:id) |  |
| NANO-311 | NANO | SML-172 | NOT_FOUND 404: Saved search with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Saved search with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts | ERR-227 |
| NANO-312 | NANO | SML-172 | FORBIDDEN 403: Access denied to this saved search. | Throws DomainError(FORBIDDEN) "Access denied to this saved search." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts | ERR-228 |
| MIN-150 | MINOR | FEAT-143 | Update jobs/saved-searches/:id | 4. Update saved search PATCH /api/v1/jobs/saved-searches/:id for any signed-in session; validates UpdateSavedSearchInputSchema; calls updateSavedSearch; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/saved-searches/:id) | API-255, TEST-128, TEST-159, TEST-208 |
| SUB-544 | SUB | MIN-150 | Access control | Who may call PATCH /api/v1/jobs/saved-searches/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/saved-searches/:id) |  |
| NANO-674 | NANO | SUB-544 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/saved-searches/:id) | ROLE-001 |
| SUB-545 | SUB | MIN-150 | Request validation | The request is parsed with UpdateSavedSearchInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/saved-searches/:id) |  |
| SML-363 | SMALL | SUB-545 | UpdateSavedSearchInputSchema | UpdateSavedSearchInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema) | SCH-071 |
| TNY-079 | TINY | SML-363 | Field title | title (string, optional): minimum 2 characters; maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema.title) |  |
| NANO-675 | NANO | TNY-079 | title: minimum 2 characters | title minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema.title) |  |
| NANO-676 | NANO | TNY-079 | title: maximum 100 characters | title maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema.title) |  |
| NANO-677 | NANO | TNY-079 | title: optional | title optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema.title) |  |
| TNY-080 | TINY | SML-363 | Field criteria | criteria (SearchCriteriaSchema, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema.criteria) |  |
| NANO-678 | NANO | TNY-080 | criteria: optional | criteria optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema.criteria) |  |
| TNY-081 | TINY | SML-363 | Field alertFrequency | alertFrequency (enum, optional): one of: instant, daily, weekly, never; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema.alertFrequency) |  |
| NANO-679 | NANO | TNY-081 | alertFrequency: one of: instant, daily, weekly, never | alertFrequency one of: instant, daily, weekly, never. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema.alertFrequency) |  |
| NANO-680 | NANO | TNY-081 | alertFrequency: optional | alertFrequency optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema.alertFrequency) |  |
| TNY-082 | TINY | SML-363 | Field isActive | isActive (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema.isActive) |  |
| NANO-681 | NANO | TNY-082 | isActive: optional | isActive optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateSavedSearchInputSchema.isActive) |  |
| SUB-546 | SUB | MIN-150 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/saved-searches/:id) |  |
| SML-364 | SMALL | SUB-546 | Rule updateSavedSearch | Calls updateSavedSearch (packages/domain/src/saved-searches.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/saved-searches.ts (updateSavedSearch) | RULE-200 |
| SUB-547 | SUB | MIN-150 | Persistence | Durable: writes go through the PostgreSQL store; store calls savedSearches.get, savedSearches.update. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/saved-searches/:id) |  |
| SUB-548 | SUB | MIN-150 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/saved-searches/:id) |  |
| SML-365 | SMALL | SUB-548 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/saved-searches/:id) |  |
| NANO-682 | NANO | SML-365 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/saved-searches/:id) |  |
| SML-366 | SMALL | SUB-548 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (PATCH /api/v1/jobs/saved-searches/:id) |  |
| NANO-683 | NANO | SML-366 | NOT_FOUND 404: Saved search with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Saved search with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts | ERR-227 |
| NANO-684 | NANO | SML-366 | FORBIDDEN 403: Access denied to this saved search. | Throws DomainError(FORBIDDEN) "Access denied to this saved search." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts | ERR-228 |
| MIN-228 | MINOR | FEAT-143 | Submit jobs/saved-searches | 1. Create a new saved search POST /api/v1/jobs/saved-searches for any signed-in session; validates CreateSavedSearchInputSchema; calls createSavedSearch; durable (PostgreSQL); responds 201. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches) | API-252, TEST-128, TEST-159, TEST-208, TEST-226, TEST-278 |
| SUB-927 | SUB | MIN-228 | Access control | Who may call POST /api/v1/jobs/saved-searches: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches) |  |
| NANO-1484 | NANO | SUB-927 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches) | ROLE-001 |
| SUB-928 | SUB | MIN-228 | Request validation | The request is parsed with CreateSavedSearchInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches) |  |
| SML-740 | SMALL | SUB-928 | CreateSavedSearchInputSchema | CreateSavedSearchInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSavedSearchInputSchema) | SCH-070 |
| TNY-341 | TINY | SML-740 | Field title | title (string, required): minimum 2 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSavedSearchInputSchema.title) |  |
| NANO-1485 | NANO | TNY-341 | title: minimum 2 characters | title minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSavedSearchInputSchema.title) |  |
| NANO-1486 | NANO | TNY-341 | title: maximum 100 characters | title maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSavedSearchInputSchema.title) |  |
| TNY-342 | TINY | SML-740 | Field criteria | criteria (SearchCriteriaSchema, optional): default {} | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSavedSearchInputSchema.criteria) |  |
| NANO-1487 | NANO | TNY-342 | criteria: default {} | criteria default {}. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSavedSearchInputSchema.criteria) |  |
| TNY-343 | TINY | SML-740 | Field alertFrequency | alertFrequency (enum, optional): one of: instant, daily, weekly, never; default 'daily' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSavedSearchInputSchema.alertFrequency) |  |
| NANO-1488 | NANO | TNY-343 | alertFrequency: one of: instant, daily, weekly, never | alertFrequency one of: instant, daily, weekly, never. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSavedSearchInputSchema.alertFrequency) |  |
| NANO-1489 | NANO | TNY-343 | alertFrequency: default 'daily' | alertFrequency default 'daily'; message "daily". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSavedSearchInputSchema.alertFrequency) |  |
| SUB-929 | SUB | MIN-228 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches) |  |
| SML-741 | SMALL | SUB-929 | Rule createSavedSearch | Calls createSavedSearch (packages/domain/src/saved-searches.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/saved-searches.ts (createSavedSearch) | RULE-199 |
| SUB-930 | SUB | MIN-228 | Persistence | Durable: writes go through the PostgreSQL store; store calls savedSearches.create, savedSearches.listByUser. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches) |  |
| SUB-931 | SUB | MIN-228 | Responses | Success 201; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches) |  |
| SML-742 | SMALL | SUB-931 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches) |  |
| NANO-1490 | NANO | SML-742 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches) |  |
| MIN-229 | MINOR | FEAT-143 | Submit jobs/saved-searches/:id/run | 6. Run saved search on live published inventory POST /api/v1/jobs/saved-searches/:id/run for any signed-in session; calls matchJobAgainstCriteria; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches/:id/run) | API-257, TEST-128, TEST-208 |
| SUB-932 | SUB | MIN-229 | Access control | Who may call POST /api/v1/jobs/saved-searches/:id/run: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches/:id/run) |  |
| NANO-1491 | NANO | SUB-932 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches/:id/run) | ROLE-001 |
| SUB-933 | SUB | MIN-229 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches/:id/run) |  |
| SML-743 | SMALL | SUB-933 | Rule matchJobAgainstCriteria | Calls matchJobAgainstCriteria (packages/domain/src/saved-searches.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/saved-searches.ts (matchJobAgainstCriteria) | RULE-201 |
| SUB-934 | SUB | MIN-229 | Persistence | Durable: writes go through the PostgreSQL store; store calls savedSearches.get. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches/:id/run) |  |
| SUB-935 | SUB | MIN-229 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches/:id/run) |  |
| SML-744 | SMALL | SUB-935 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches/:id/run) |  |
| NANO-1492 | NANO | SML-744 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches/:id/run) |  |
| SML-745 | SMALL | SUB-935 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts (POST /api/v1/jobs/saved-searches/:id/run) |  |
| NANO-1493 | NANO | SML-745 | NOT_FOUND 404: Saved search with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Saved search with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts | ERR-227 |
| NANO-1494 | NANO | SML-745 | FORBIDDEN 403: Access denied to this saved search. | Throws DomainError(FORBIDDEN) "Access denied to this saved search." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/saved-job-routes.ts | ERR-228 |

### FEAT-027 api/jobs/status

api/jobs/status

```mermaid
mindmap
  root((api/jobs/status))
    MIN_148[MIN-148 Update jobs/:id/status]
      SUB_536[SUB-536 Access control]
        NANO_667[NANO-667 Requires a signed-in session]
      SUB_537[SUB-537 Request validation]
        SML_355[SML-355 UpdateJobStatusInputSchema]
          TNY_078[TNY-078 Field status]
            NANO_669[NANO-669 status: one of: draft, pending_approval, approved, p...]
      SUB_538[SUB-538 Business rules]
        SML_356[SML-356 Rule transitionJobStatus]
        SML_357[SML-357 Rule evaluateJobAlertsForPublishedJob]
      SUB_539[SUB-539 Persistence]
        SML_358[SML-358 Writes jobs]
        SML_359[SML-359 Writes job_skills]
      SUB_540[SUB-540 Responses]
        SML_360[SML-360 Success responses]
          NANO_670[NANO-670 HTTP 200]
        SML_361[SML-361 Failure branches]
          NANO_671[NANO-671 NOT_FOUND 404: Job with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-027 | MAJOR | MOD-060 | api/jobs/status |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-148 | MINOR | FEAT-027 | Update jobs/:id/status | PATCH /api/v1/jobs/:id/status for any signed-in session; validates UpdateJobStatusInputSchema; calls transitionJobStatus, evaluateJobAlertsForPublishedJob; durable (PostgreSQL); writes jobs, job_skills; responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (PATCH /api/v1/jobs/:id/status) | API-034, TEST-088, TEST-089, TEST-097, TEST-101, TEST-109 ... |
| SUB-536 | SUB | MIN-148 | Access control | Who may call PATCH /api/v1/jobs/:id/status: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/jobs/:id/status) |  |
| NANO-667 | NANO | SUB-536 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/jobs/:id/status) | ROLE-001 |
| SUB-537 | SUB | MIN-148 | Request validation | The request is parsed with UpdateJobStatusInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/jobs/:id/status) |  |
| SML-355 | SMALL | SUB-537 | UpdateJobStatusInputSchema | UpdateJobStatusInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobStatusInputSchema) | SCH-017 |
| TNY-078 | TINY | SML-355 | Field status | status (enum, required): one of: draft, pending_approval, approved, published, paused, closed, archived | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobStatusInputSchema.status) |  |
| NANO-669 | NANO | TNY-078 | status: one of: draft, pending_approval, approved, published, paused, closed, archived | status one of: draft, pending_approval, approved, published, paused, closed, archived. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateJobStatusInputSchema.status) |  |
| SUB-538 | SUB | MIN-148 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/jobs/:id/status) |  |
| SML-356 | SMALL | SUB-538 | Rule transitionJobStatus | Calls transitionJobStatus (packages/domain/src/jobs.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/jobs.ts (transitionJobStatus) | RULE-129 |
| SML-357 | SMALL | SUB-538 | Rule evaluateJobAlertsForPublishedJob | Calls evaluateJobAlertsForPublishedJob (packages/domain/src/saved-searches.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/saved-searches.ts (evaluateJobAlertsForPublishedJob) | RULE-202 |
| SUB-539 | SUB | MIN-148 | Persistence | Durable: writes go through the PostgreSQL store; store calls jobAlerts.createMany, savedSearches.listAll. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/jobs/:id/status) |  |
| SML-358 | SMALL | SUB-539 | Writes jobs | Writes table jobs (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (jobs) | DB-006 |
| SML-359 | SMALL | SUB-539 | Writes job_skills | Writes table job_skills (00003_jobs_applications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00003_jobs_applications_schema.sql (job_skills) | DB-013 |
| SUB-540 | SUB | MIN-148 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/jobs/:id/status) |  |
| SML-360 | SMALL | SUB-540 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/jobs/:id/status) |  |
| NANO-670 | NANO | SML-360 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/jobs/:id/status) |  |
| SML-361 | SMALL | SUB-540 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/jobs/:id/status) |  |
| NANO-671 | NANO | SML-361 | NOT_FOUND 404: Job with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Job with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-037 |


## api/learning (MOD-083)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/learning in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 4, SUB 21, SMALL 18, TINY 11, NANO 36. **Status:** IMPLEMENTED 87, PARTIALLY_IMPLEMENTED 5. **Verification:** PATH_LEVEL 78, UNKNOWN 1, VERIFIED 11.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-078 ephemeral: state held in process memory, lost on restart; MIN-078 no first-party web caller found; MIN-079 ephemeral: state held in process memory, lost on restart; MIN-079 no first-party web caller found; MIN-230 ephemeral: state held in process memory, lost on restart; MIN-230 no first-party web caller found; MIN-231 ephemeral: state held in process memory, lost on restart; MIN-231 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/learning))
    FEAT_100[FEAT-100 api/learning/impact]
      MIN_078[MIN-078 Read learning/impact/courses/:courseId]
      MIN_079[MIN-079 Read learning/impact/dashboard]
      MIN_230[MIN-230 Submit learning/impact/courses/:courseId/compute]
      MIN_231[MIN-231 Submit learning/impact/outcomes]
```

### FEAT-100 api/learning/impact

api/learning/impact

```mermaid
mindmap
  root((api/learning/impact))
    MIN_078[MIN-078 Read learning/impact/courses/:courseId]
      SUB_275[SUB-275 Access control]
        NANO_313[NANO-313 Open to anonymous callers]
      SUB_276[SUB-276 Request validation]
        SML_173[SML-173 QueryLearningImpactInputSchema]
          TNY_026[TNY-026 Field minCohortSize]
            NANO_314[NANO-314 minCohortSize: must be an integer]
            NANO_315[NANO-315 minCohortSize: minimum 0]
            NANO_316[NANO-316 minCohortSize: maximum 1000]
            NANO_317[NANO-317 minCohortSize: default 30]
      SUB_277[SUB-277 Business rules]
        SML_174[SML-174 Rule computeLearningImpactMetrics]
        SML_1101[SML-1101 Rule learningImpactCohortFloor]
      SUB_278[SUB-278 Persistence - PARTIAL]
      SUB_279[SUB-279 Responses]
        SML_175[SML-175 Success responses]
          NANO_318[NANO-318 HTTP 200]
    MIN_079[MIN-079 Read learning/impact/dashboard]
      SUB_280[SUB-280 Access control]
        NANO_319[NANO-319 Open to anonymous callers]
      SUB_281[SUB-281 Request validation]
        SML_176[SML-176 LearningImpactDashboardQuerySchema]
          TNY_027[TNY-027 Field limit]
            NANO_320[NANO-320 limit: must be an integer]
            NANO_321[NANO-321 limit: minimum 1]
            NANO_322[NANO-322 limit: maximum 50]
            NANO_323[NANO-323 limit: default 10]
      SUB_282[SUB-282 Business rules]
        SML_177[SML-177 Rule computeLearningImpactMetrics]
        SML_178[SML-178 Rule aggregateLearningImpactDashboard]
      SUB_283[SUB-283 Persistence - PARTIAL]
      SUB_284[SUB-284 Responses]
        SML_179[SML-179 Success responses]
          NANO_324[NANO-324 HTTP 200]
    MIN_230[MIN-230 Submit learning/impact/courses/:courseId/compute]
      SUB_936[SUB-936 Access control]
        NANO_1495[NANO-1495 Requires a signed-in session]
      SUB_937[SUB-937 Request validation]
        SML_746[SML-746 ComputeLearningImpactInputSchema]
          TNY_344[TNY-344 Field enrolledCount]
            NANO_1497[NANO-1497 enrolledCount: must be an integer]
            NANO_1498[NANO-1498 enrolledCount: minimum 0]
            NANO_1499[NANO-1499 enrolledCount: optional]
      SUB_938[SUB-938 Business rules]
        SML_747[SML-747 Rule computeLearningImpactMetrics]
        SML_1125[SML-1125 Rule isPlatformAdmin]
      SUB_939[SUB-939 Persistence - PARTIAL]
      SUB_940[SUB-940 Responses]
        SML_748[SML-748 Success responses]
          NANO_1500[NANO-1500 HTTP 201]
        SML_749[SML-749 Failure branches]
          NANO_1501[NANO-1501 NOT_FOUND 404: Course with ID courseId not found.]
          NANO_1502[NANO-1502 FORBIDDEN 403: Only the course s instructor or a pl...]
    MIN_231[MIN-231 Submit learning/impact/outcomes]
      SUB_941[SUB-941 Access control]
        NANO_1503[NANO-1503 Requires a signed-in session]
      SUB_942[SUB-942 Request validation]
        SML_750[SML-750 RecordLearningOutcomeInputSchema]
          TNY_345[TNY-345 Field courseId]
          TNY_346[TNY-346 Field hiredWithin12m]
            NANO_1505[NANO-1505 hiredWithin12m: default false]
          TNY_347[TNY-347 Field salaryGrowthPct]
            NANO_1506[NANO-1506 salaryGrowthPct: optional]
          TNY_348[TNY-348 Field jobSatisfactionScore]
            NANO_1507[NANO-1507 jobSatisfactionScore: minimum 1.0]
            NANO_1508[NANO-1508 jobSatisfactionScore: maximum 5.0]
            NANO_1509[NANO-1509 jobSatisfactionScore: optional]
          TNY_349[TNY-349 Field retentionMonths]
            NANO_1510[NANO-1510 retentionMonths: must be an integer]
            NANO_1511[NANO-1511 retentionMonths: minimum 0]
            NANO_1512[NANO-1512 retentionMonths: maximum 120]
            NANO_1513[NANO-1513 retentionMonths: optional]
          TNY_350[TNY-350 Field promotedWithin18m]
            NANO_1514[NANO-1514 promotedWithin18m: default false]
          TNY_351[TNY-351 Field skillsUsedOnJob]
            NANO_1515[NANO-1515 skillsUsedOnJob: list of string]
            NANO_1516[NANO-1516 skillsUsedOnJob: default]
          TNY_352[TNY-352 Field consentFlag]
      SUB_943[SUB-943 Business rules]
        SML_751[SML-751 Rule recordLearningOutcome]
      SUB_944[SUB-944 Persistence - PARTIAL]
      SUB_945[SUB-945 Background work]
        SML_752[SML-752 Enqueue learning.outcome_recorded - PARTIAL]
      SUB_946[SUB-946 Responses]
        SML_753[SML-753 Success responses]
          NANO_1517[NANO-1517 HTTP 201]
        SML_754[SML-754 Failure branches]
          NANO_1518[NANO-1518 NOT_FOUND 404: Candidate profile required to record...]
          NANO_1519[NANO-1519 FORBIDDEN 403: Only learners enrolled in this cours...]
          NANO_1520[NANO-1520 CONFLICT 409: You have already recorded an outcome...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-100 | MAJOR | MOD-083 | api/learning/impact |  | IMPLEMENTED |  | apps/api/src/learning-impact-routes.ts |  |
| MIN-078 | MINOR | FEAT-100 | Read learning/impact/courses/:courseId | 2. Get Course Learning Impact Metrics (F-153, F-114, BR-189, BR-193, OD-51) GET /api/v1/learning/impact/courses/:courseId for anyone (public); validates QueryLearningImpactInputSchema; calls computeLearningImpactMetrics, learningImpactCohortFloor; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/courses/:courseId) | API-169, TEST-110, TEST-145, TEST-188 |
| SUB-275 | SUB | MIN-078 | Access control | Who may call GET /api/v1/learning/impact/courses/:courseId: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/courses/:courseId) |  |
| NANO-313 | NANO | SUB-275 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/courses/:courseId) | ROLE-001 |
| SUB-276 | SUB | MIN-078 | Request validation | The request is parsed with QueryLearningImpactInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/courses/:courseId) |  |
| SML-173 | SMALL | SUB-276 | QueryLearningImpactInputSchema | QueryLearningImpactInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryLearningImpactInputSchema) | SCH-125 |
| TNY-026 | TINY | SML-173 | Field minCohortSize | minCohortSize (number, optional): must be an integer; minimum 0; maximum 1000; default 30 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryLearningImpactInputSchema.minCohortSize) |  |
| NANO-314 | NANO | TNY-026 | minCohortSize: must be an integer | minCohortSize must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryLearningImpactInputSchema.minCohortSize) |  |
| NANO-315 | NANO | TNY-026 | minCohortSize: minimum 0 | minCohortSize minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryLearningImpactInputSchema.minCohortSize) |  |
| NANO-316 | NANO | TNY-026 | minCohortSize: maximum 1000 | minCohortSize maximum 1000. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryLearningImpactInputSchema.minCohortSize) |  |
| NANO-317 | NANO | TNY-026 | minCohortSize: default 30 | minCohortSize default 30. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryLearningImpactInputSchema.minCohortSize) |  |
| SUB-277 | SUB | MIN-078 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/courses/:courseId) |  |
| SML-174 | SMALL | SUB-277 | Rule computeLearningImpactMetrics | Calls computeLearningImpactMetrics (packages/domain/src/learning-impact.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/learning-impact.ts (computeLearningImpactMetrics) | RULE-131 |
| SML-1101 | SMALL | SUB-277 | Rule learningImpactCohortFloor | Calls learningImpactCohortFloor (packages/domain/src/learning-impact.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/learning-impact.ts (learningImpactCohortFloor) | RULE-324 |
| SUB-278 | SUB | MIN-078 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/courses/:courseId) |  |
| SUB-279 | SUB | MIN-078 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/courses/:courseId) |  |
| SML-175 | SMALL | SUB-279 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/courses/:courseId) |  |
| NANO-318 | NANO | SML-175 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/courses/:courseId) |  |
| MIN-079 | MINOR | FEAT-100 | Read learning/impact/dashboard | 4. Learning Impact Platform Dashboard (F-153) GET /api/v1/learning/impact/dashboard for anyone (public); validates LearningImpactDashboardQuerySchema; calls computeLearningImpactMetrics, aggregateLearningImpactDashboard; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/dashboard) | API-171, TEST-110, TEST-145, TEST-188 |
| SUB-280 | SUB | MIN-079 | Access control | Who may call GET /api/v1/learning/impact/dashboard: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/dashboard) |  |
| NANO-319 | NANO | SUB-280 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/dashboard) | ROLE-001 |
| SUB-281 | SUB | MIN-079 | Request validation | The request is parsed with LearningImpactDashboardQuerySchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/dashboard) |  |
| SML-176 | SMALL | SUB-281 | LearningImpactDashboardQuerySchema | LearningImpactDashboardQuerySchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (LearningImpactDashboardQuerySchema) | SCH-127 |
| TNY-027 | TINY | SML-176 | Field limit | limit (number, optional): must be an integer; minimum 1; maximum 50; default 10 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (LearningImpactDashboardQuerySchema.limit) |  |
| NANO-320 | NANO | TNY-027 | limit: must be an integer | limit must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (LearningImpactDashboardQuerySchema.limit) |  |
| NANO-321 | NANO | TNY-027 | limit: minimum 1 | limit minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (LearningImpactDashboardQuerySchema.limit) |  |
| NANO-322 | NANO | TNY-027 | limit: maximum 50 | limit maximum 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (LearningImpactDashboardQuerySchema.limit) |  |
| NANO-323 | NANO | TNY-027 | limit: default 10 | limit default 10. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (LearningImpactDashboardQuerySchema.limit) |  |
| SUB-282 | SUB | MIN-079 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/dashboard) |  |
| SML-177 | SMALL | SUB-282 | Rule computeLearningImpactMetrics | Calls computeLearningImpactMetrics (packages/domain/src/learning-impact.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/learning-impact.ts (computeLearningImpactMetrics) | RULE-131 |
| SML-178 | SMALL | SUB-282 | Rule aggregateLearningImpactDashboard | Calls aggregateLearningImpactDashboard (packages/domain/src/learning-impact.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/learning-impact.ts (aggregateLearningImpactDashboard) | RULE-132 |
| SUB-283 | SUB | MIN-079 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/dashboard) |  |
| SUB-284 | SUB | MIN-079 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/dashboard) |  |
| SML-179 | SMALL | SUB-284 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/dashboard) |  |
| NANO-324 | NANO | SML-179 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (GET /api/v1/learning/impact/dashboard) |  |
| MIN-230 | MINOR | FEAT-100 | Submit learning/impact/courses/:courseId/compute | 3. Compute/Recompute Course Impact Metrics (Instructor / Admin authority, BR-191) POST /api/v1/learning/impact/courses/:courseId/compute for any signed-in session; validates ComputeLearningImpactInputSchema; calls computeLearningImpactMetrics, isPlatformAdmin; ephemeral (process memory); responds 201; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/courses/:courseId/compute) | API-170, TEST-110, TEST-188 |
| SUB-936 | SUB | MIN-230 | Access control | Who may call POST /api/v1/learning/impact/courses/:courseId/compute: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/courses/:courseId/compute) |  |
| NANO-1495 | NANO | SUB-936 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/courses/:courseId/compute) | ROLE-001 |
| SUB-937 | SUB | MIN-230 | Request validation | The request is parsed with ComputeLearningImpactInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/courses/:courseId/compute) |  |
| SML-746 | SMALL | SUB-937 | ComputeLearningImpactInputSchema | ComputeLearningImpactInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeLearningImpactInputSchema) | SCH-126 |
| TNY-344 | TINY | SML-746 | Field enrolledCount | enrolledCount (number, optional): must be an integer; minimum 0; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeLearningImpactInputSchema.enrolledCount) |  |
| NANO-1497 | NANO | TNY-344 | enrolledCount: must be an integer | enrolledCount must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeLearningImpactInputSchema.enrolledCount) |  |
| NANO-1498 | NANO | TNY-344 | enrolledCount: minimum 0 | enrolledCount minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeLearningImpactInputSchema.enrolledCount) |  |
| NANO-1499 | NANO | TNY-344 | enrolledCount: optional | enrolledCount optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeLearningImpactInputSchema.enrolledCount) |  |
| SUB-938 | SUB | MIN-230 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/courses/:courseId/compute) |  |
| SML-747 | SMALL | SUB-938 | Rule computeLearningImpactMetrics | Calls computeLearningImpactMetrics (packages/domain/src/learning-impact.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/learning-impact.ts (computeLearningImpactMetrics) | RULE-131 |
| SML-1125 | SMALL | SUB-938 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-939 | SUB | MIN-230 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/courses/:courseId/compute) |  |
| SUB-940 | SUB | MIN-230 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/courses/:courseId/compute) |  |
| SML-748 | SMALL | SUB-940 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/courses/:courseId/compute) |  |
| NANO-1500 | NANO | SML-748 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/courses/:courseId/compute) |  |
| SML-749 | SMALL | SUB-940 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/courses/:courseId/compute) |  |
| NANO-1501 | NANO | SML-749 | NOT_FOUND 404: Course with ID "${courseId}" not found. | Throws DomainError(NOT_FOUND) "Course with ID "${courseId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts | ERR-163 |
| NANO-1502 | NANO | SML-749 | FORBIDDEN 403: Only the course's instructor or a platform admin can recompute its imp | Throws DomainError(FORBIDDEN) "Only the course's instructor or a platform admin can recompute its impact metrics." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts | ERR-164 |
| MIN-231 | MINOR | FEAT-100 | Submit learning/impact/outcomes | 1. Record Learner Career Outcome (F-114, BR-190) POST /api/v1/learning/impact/outcomes for any signed-in session; validates RecordLearningOutcomeInputSchema; calls recordLearningOutcome; ephemeral (process memory); responds 201; 3 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/outcomes) | API-168, TEST-110, TEST-188 |
| SUB-941 | SUB | MIN-231 | Access control | Who may call POST /api/v1/learning/impact/outcomes: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/outcomes) |  |
| NANO-1503 | NANO | SUB-941 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/outcomes) | ROLE-001 |
| SUB-942 | SUB | MIN-231 | Request validation | The request is parsed with RecordLearningOutcomeInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/outcomes) |  |
| SML-750 | SMALL | SUB-942 | RecordLearningOutcomeInputSchema | RecordLearningOutcomeInputSchema: 8 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema) | SCH-124 |
| TNY-345 | TINY | SML-750 | Field courseId | courseId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.courseId) |  |
| TNY-346 | TINY | SML-750 | Field hiredWithin12m | hiredWithin12m (boolean, optional): default false | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.hiredWithin12m) |  |
| NANO-1505 | NANO | TNY-346 | hiredWithin12m: default false | hiredWithin12m default false. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.hiredWithin12m) |  |
| TNY-347 | TINY | SML-750 | Field salaryGrowthPct | salaryGrowthPct (number, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.salaryGrowthPct) |  |
| NANO-1506 | NANO | TNY-347 | salaryGrowthPct: optional | salaryGrowthPct optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.salaryGrowthPct) |  |
| TNY-348 | TINY | SML-750 | Field jobSatisfactionScore | jobSatisfactionScore (number, optional): minimum 1.0; maximum 5.0; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.jobSatisfactionScore) |  |
| NANO-1507 | NANO | TNY-348 | jobSatisfactionScore: minimum 1.0 | jobSatisfactionScore minimum 1.0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.jobSatisfactionScore) |  |
| NANO-1508 | NANO | TNY-348 | jobSatisfactionScore: maximum 5.0 | jobSatisfactionScore maximum 5.0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.jobSatisfactionScore) |  |
| NANO-1509 | NANO | TNY-348 | jobSatisfactionScore: optional | jobSatisfactionScore optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.jobSatisfactionScore) |  |
| TNY-349 | TINY | SML-750 | Field retentionMonths | retentionMonths (number, optional): must be an integer; minimum 0; maximum 120; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.retentionMonths) |  |
| NANO-1510 | NANO | TNY-349 | retentionMonths: must be an integer | retentionMonths must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.retentionMonths) |  |
| NANO-1511 | NANO | TNY-349 | retentionMonths: minimum 0 | retentionMonths minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.retentionMonths) |  |
| NANO-1512 | NANO | TNY-349 | retentionMonths: maximum 120 | retentionMonths maximum 120. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.retentionMonths) |  |
| NANO-1513 | NANO | TNY-349 | retentionMonths: optional | retentionMonths optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.retentionMonths) |  |
| TNY-350 | TINY | SML-750 | Field promotedWithin18m | promotedWithin18m (boolean, optional): default false | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.promotedWithin18m) |  |
| NANO-1514 | NANO | TNY-350 | promotedWithin18m: default false | promotedWithin18m default false. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.promotedWithin18m) |  |
| TNY-351 | TINY | SML-750 | Field skillsUsedOnJob | skillsUsedOnJob (array, optional): list of string; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.skillsUsedOnJob) |  |
| NANO-1515 | NANO | TNY-351 | skillsUsedOnJob: list of string | skillsUsedOnJob list of string. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.skillsUsedOnJob) |  |
| NANO-1516 | NANO | TNY-351 | skillsUsedOnJob: default [] | skillsUsedOnJob default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.skillsUsedOnJob) |  |
| TNY-352 | TINY | SML-750 | Field consentFlag | consentFlag (boolean, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordLearningOutcomeInputSchema.consentFlag) |  |
| SUB-943 | SUB | MIN-231 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/outcomes) |  |
| SML-751 | SMALL | SUB-943 | Rule recordLearningOutcome | Calls recordLearningOutcome (packages/domain/src/learning-impact.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/learning-impact.ts (recordLearningOutcome) | RULE-130 |
| SUB-944 | SUB | MIN-231 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/outcomes) |  |
| SUB-945 | SUB | MIN-231 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/outcomes) |  |
| SML-752 | SMALL | SUB-945 | Enqueue learning.outcome_recorded | Dispatches job:learning.outcome_recorded; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-028 |
| SUB-946 | SUB | MIN-231 | Responses | Success 201; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/outcomes) |  |
| SML-753 | SMALL | SUB-946 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/outcomes) |  |
| NANO-1517 | NANO | SML-753 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/outcomes) |  |
| SML-754 | SMALL | SUB-946 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts (POST /api/v1/learning/impact/outcomes) |  |
| NANO-1518 | NANO | SML-754 | NOT_FOUND 404: Candidate profile required to record learning outcome. | Throws DomainError(NOT_FOUND) "Candidate profile required to record learning outcome." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts | ERR-160 |
| NANO-1519 | NANO | SML-754 | FORBIDDEN 403: Only learners enrolled in this course can record an outcome for it. | Throws DomainError(FORBIDDEN) "Only learners enrolled in this course can record an outcome for it." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts | ERR-161 |
| NANO-1520 | NANO | SML-754 | CONFLICT 409: You have already recorded an outcome for this course. | Throws DomainError(CONFLICT) "You have already recorded an outcome for this course." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/learning-impact-routes.ts | ERR-162 |


## api/lessons (MOD-073)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/lessons in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 1, SUB 5, SMALL 11, NANO 7. **Status:** IMPLEMENTED 24, PARTIALLY_IMPLEMENTED 2. **Verification:** PATH_LEVEL 16, UNKNOWN 2, VERIFIED 6.

**User roles that reach it:** authenticated.

**Called from (web screens and components):** FEAT-169 Screen /learning/:id

### Module map (to minor features)

```mermaid
mindmap
  root((api/lessons))
    FEAT_065[FEAT-065 api/lessons/complete]
      MIN_232[MIN-232 Submit lessons/:id/complete]
```

### FEAT-065 api/lessons/complete

api/lessons/complete

```mermaid
mindmap
  root((api/lessons/complete))
    MIN_232[MIN-232 Submit lessons/:id/complete]
      SUB_947[SUB-947 Access control]
        NANO_1521[NANO-1521 Requires a signed-in session]
      SUB_948[SUB-948 Business rules]
        SML_756[SML-756 Rule courseCompletionEvidence]
        SML_757[SML-757 Rule verifySequentialModuleProgress]
        SML_758[SML-758 Rule verifyLessonPrerequisites]
        SML_759[SML-759 Rule calculateCourseProgress]
        SML_760[SML-760 Rule mintCourseCertificate]
      SUB_949[SUB-949 Persistence]
        SML_761[SML-761 Writes evidence]
        SML_762[SML-762 Writes evidence_skills]
      SUB_950[SUB-950 Background work]
        SML_763[SML-763 Enqueue evidence.propagate - PARTIAL]
        SML_764[SML-764 Enqueue lms.course.completed - PARTIAL]
      SUB_951[SUB-951 Responses]
        SML_765[SML-765 Success responses]
          NANO_1522[NANO-1522 HTTP 200]
        SML_766[SML-766 Failure branches]
          NANO_1523[NANO-1523 NOT_FOUND 404: Lesson with ID id not found.]
          NANO_1524[NANO-1524 NOT_FOUND 404: Module for lesson not found.]
          NANO_1525[NANO-1525 NOT_FOUND 404: Course for lesson not found.]
          NANO_1526[NANO-1526 NOT_FOUND 404: Profile not found.]
          NANO_1527[NANO-1527 FORBIDDEN 403: You must be actively enrolled in the...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-065 | MAJOR | MOD-073 | api/lessons/complete |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-232 | MINOR | FEAT-065 | Submit lessons/:id/complete | POST /api/v1/lessons/:id/complete for any signed-in session; calls courseCompletionEvidence, verifySequentialModuleProgress, verifyLessonPrerequisites, calculateCourseProgress ...; durable (PostgreSQL); writes evidence, evidence_skills; responds 200; 5 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/lessons/:id/complete) | API-106, TEST-094, TEST-105, TEST-111, TEST-170, TEST-175 ... |
| SUB-947 | SUB | MIN-232 | Access control | Who may call POST /api/v1/lessons/:id/complete: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/lessons/:id/complete) |  |
| NANO-1521 | NANO | SUB-947 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/lessons/:id/complete) | ROLE-001 |
| SUB-948 | SUB | MIN-232 | Business rules | Domain functions from packages/domain called by the handler (5). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/lessons/:id/complete) |  |
| SML-756 | SMALL | SUB-948 | Rule courseCompletionEvidence | Calls courseCompletionEvidence (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (courseCompletionEvidence) | RULE-096 |
| SML-757 | SMALL | SUB-948 | Rule verifySequentialModuleProgress | Calls verifySequentialModuleProgress (packages/domain/src/lms.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/lms.ts (verifySequentialModuleProgress) | RULE-135 |
| SML-758 | SMALL | SUB-948 | Rule verifyLessonPrerequisites | Calls verifyLessonPrerequisites (packages/domain/src/lms.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/lms.ts (verifyLessonPrerequisites) | RULE-136 |
| SML-759 | SMALL | SUB-948 | Rule calculateCourseProgress | Calls calculateCourseProgress (packages/domain/src/lms.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/lms.ts (calculateCourseProgress) | RULE-138 |
| SML-760 | SMALL | SUB-948 | Rule mintCourseCertificate | Calls mintCourseCertificate (packages/domain/src/lms.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/lms.ts (mintCourseCertificate) | RULE-140 |
| SUB-949 | SUB | MIN-232 | Persistence | Durable: writes go through the PostgreSQL store; store calls lms.recordLessonCompletion. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/lessons/:id/complete) |  |
| SML-761 | SMALL | SUB-949 | Writes evidence | Writes table evidence (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (evidence) | DB-003 |
| SML-762 | SMALL | SUB-949 | Writes evidence_skills | Writes table evidence_skills (00002_evidence_skills_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00002_evidence_skills_schema.sql (evidence_skills) | DB-012 |
| SUB-950 | SUB | MIN-232 | Background work | Enqueues 2 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/lessons/:id/complete) |  |
| SML-763 | SMALL | SUB-950 | Enqueue evidence.propagate | Dispatches job:evidence.propagate; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-020 |
| SML-764 | SMALL | SUB-950 | Enqueue lms.course.completed | Dispatches job:lms.course.completed; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-029 |
| SUB-951 | SUB | MIN-232 | Responses | Success 200; 5 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/lessons/:id/complete) |  |
| SML-765 | SMALL | SUB-951 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/lessons/:id/complete) |  |
| NANO-1522 | NANO | SML-765 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/lessons/:id/complete) |  |
| SML-766 | SMALL | SUB-951 | Failure branches | 5 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/lessons/:id/complete) |  |
| NANO-1523 | NANO | SML-766 | NOT_FOUND 404: Lesson with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Lesson with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-120 |
| NANO-1524 | NANO | SML-766 | NOT_FOUND 404: Module for lesson not found. | Throws DomainError(NOT_FOUND) "Module for lesson not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-121 |
| NANO-1525 | NANO | SML-766 | NOT_FOUND 404: Course for lesson not found. | Throws DomainError(NOT_FOUND) "Course for lesson not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-122 |
| NANO-1526 | NANO | SML-766 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-015 |
| NANO-1527 | NANO | SML-766 | FORBIDDEN 403: You must be actively enrolled in the course to complete lessons. | Throws DomainError(FORBIDDEN) "You must be actively enrolled in the course to complete lessons." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-123 |


## api/moderation (MOD-093)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/moderation in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 3, MINOR 10, SUB 49, SMALL 40, TINY 12, NANO 53. **Status:** IMPLEMENTED 164, PARTIALLY_IMPLEMENTED 4. **Verification:** PATH_LEVEL 138, UNKNOWN 4, VERIFIED 22.

**User roles that reach it:** authenticated, moderator.

**Known gaps:** MIN-080 no first-party web caller found; MIN-233 no first-party web caller found; MIN-081 no first-party web caller found; MIN-082 no first-party web caller found; MIN-083 no first-party web caller found; MIN-151 no first-party web caller found; MIN-234 no first-party web caller found; MIN-235 no first-party web caller found; MIN-236 no first-party web caller found; MIN-237 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/moderation))
    FEAT_142[FEAT-142 api/moderation/appeals]
      MIN_080[MIN-080 Read moderation/appeals]
      MIN_233[MIN-233 Submit moderation/appeals/:id/review]
    FEAT_141[FEAT-141 api/moderation/reports]
      MIN_081[MIN-081 Read moderation/reports]
      MIN_082[MIN-082 Read moderation/reports/:id]
      MIN_083[MIN-083 Read moderation/reports/my]
      MIN_151[MIN-151 Update moderation/reports/:id/status]
      MIN_234[MIN-234 Submit moderation/reports]
      MIN_235[MIN-235 Submit moderation/reports/:id/appeal]
      MIN_236[MIN-236 Submit moderation/reports/:id/resolve]
    FEAT_140[FEAT-140 api/moderation/scan]
      MIN_237[MIN-237 Submit moderation/scan]
```

### FEAT-142 api/moderation/appeals

api/moderation/appeals

```mermaid
mindmap
  root((api/moderation/appeals))
    MIN_080[MIN-080 Read moderation/appeals]
      SUB_285[SUB-285 Access control]
        NANO_325[NANO-325 Requires a signed-in session]
      SUB_286[SUB-286 Business rules]
        SML_180[SML-180 Rule assertModeratorAuthority]
      SUB_287[SUB-287 Persistence]
      SUB_288[SUB-288 Responses]
        SML_181[SML-181 Success responses]
          NANO_326[NANO-326 HTTP 200]
    MIN_233[MIN-233 Submit moderation/appeals/:id/review]
      SUB_952[SUB-952 Access control]
        NANO_1528[NANO-1528 Requires a signed-in session]
      SUB_953[SUB-953 Request validation]
        SML_767[SML-767 ReviewModerationAppealInputSchema]
          TNY_353[TNY-353 Field decision]
            NANO_1529[NANO-1529 decision: one of: upheld, denied]
          TNY_354[TNY-354 Field decisionNotes]
            NANO_1530[NANO-1530 decisionNotes: minimum 3 characters]
            NANO_1531[NANO-1531 decisionNotes: maximum 2000 characters]
      SUB_954[SUB-954 Business rules]
        SML_768[SML-768 Rule reviewModerationAppeal]
        SML_1182[SML-1182 Rule hasActiveApplicationFor]
      SUB_955[SUB-955 Persistence]
        SML_769[SML-769 Writes users]
      SUB_956[SUB-956 Background work]
        SML_770[SML-770 Enqueue moderation.appeal_reviewed - PARTIAL]
      SUB_957[SUB-957 Responses]
        SML_771[SML-771 Success responses]
          NANO_1532[NANO-1532 HTTP 200]
        SML_772[SML-772 Failure branches]
          NANO_1533[NANO-1533 NOT_FOUND 404: Appeal with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-142 | MAJOR | MOD-093 | api/moderation/appeals |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-080 | MINOR | FEAT-142 | Read moderation/appeals | 9. List appeals (Moderator Queue) GET /api/v1/moderation/appeals for any signed-in session; calls assertModeratorAuthority; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/moderation/appeals) | API-250, TEST-114, TEST-145, TEST-193, TEST-249 |
| SUB-285 | SUB | MIN-080 | Access control | Who may call GET /api/v1/moderation/appeals: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/appeals) |  |
| NANO-325 | NANO | SUB-285 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/appeals) | ROLE-001 |
| SUB-286 | SUB | MIN-080 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/appeals) |  |
| SML-180 | SMALL | SUB-286 | Rule assertModeratorAuthority | Calls assertModeratorAuthority (packages/domain/src/moderation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/moderation.ts (assertModeratorAuthority) | RULE-149 |
| SUB-287 | SUB | MIN-080 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/appeals) |  |
| SUB-288 | SUB | MIN-080 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/appeals) |  |
| SML-181 | SMALL | SUB-288 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/appeals) |  |
| NANO-326 | NANO | SML-181 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/appeals) |  |
| MIN-233 | MINOR | FEAT-142 | Submit moderation/appeals/:id/review | 10. Review and decide on an appeal POST /api/v1/moderation/appeals/:id/review for any signed-in session; validates ReviewModerationAppealInputSchema; calls reviewModerationAppeal, hasActiveApplicationFor; durable (PostgreSQL); writes users; responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/moderation/appeals/:id/review) | API-251, TEST-114, TEST-145, TEST-193, TEST-249 |
| SUB-952 | SUB | MIN-233 | Access control | Who may call POST /api/v1/moderation/appeals/:id/review: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/appeals/:id/review) |  |
| NANO-1528 | NANO | SUB-952 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/appeals/:id/review) | ROLE-001 |
| SUB-953 | SUB | MIN-233 | Request validation | The request is parsed with ReviewModerationAppealInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/appeals/:id/review) |  |
| SML-767 | SMALL | SUB-953 | ReviewModerationAppealInputSchema | ReviewModerationAppealInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ReviewModerationAppealInputSchema) | SCH-068 |
| TNY-353 | TINY | SML-767 | Field decision | decision (enum, required): one of: upheld, denied | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ReviewModerationAppealInputSchema.decision) |  |
| NANO-1529 | NANO | TNY-353 | decision: one of: upheld, denied | decision one of: upheld, denied. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ReviewModerationAppealInputSchema.decision) |  |
| TNY-354 | TINY | SML-767 | Field decisionNotes | decisionNotes (string, required): minimum 3 characters; maximum 2000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ReviewModerationAppealInputSchema.decisionNotes) |  |
| NANO-1530 | NANO | TNY-354 | decisionNotes: minimum 3 characters | decisionNotes minimum 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ReviewModerationAppealInputSchema.decisionNotes) |  |
| NANO-1531 | NANO | TNY-354 | decisionNotes: maximum 2000 characters | decisionNotes maximum 2000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ReviewModerationAppealInputSchema.decisionNotes) |  |
| SUB-954 | SUB | MIN-233 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/appeals/:id/review) |  |
| SML-768 | SMALL | SUB-954 | Rule reviewModerationAppeal | Calls reviewModerationAppeal (packages/domain/src/moderation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/moderation.ts (reviewModerationAppeal) | RULE-153 |
| SML-1182 | SMALL | SUB-954 | Rule hasActiveApplicationFor | Calls hasActiveApplicationFor (packages/domain/src/applications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/applications.ts (hasActiveApplicationFor) | RULE-336 |
| SUB-955 | SUB | MIN-233 | Persistence | Durable: writes go through the PostgreSQL store; store calls moderation.saveAppealReview. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/appeals/:id/review) |  |
| SML-769 | SMALL | SUB-955 | Writes users | Writes table users (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (users) | DB-001 |
| SUB-956 | SUB | MIN-233 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/appeals/:id/review) |  |
| SML-770 | SMALL | SUB-956 | Enqueue moderation.appeal_reviewed | Dispatches job:moderation.appeal_reviewed; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-031 |
| SUB-957 | SUB | MIN-233 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/appeals/:id/review) |  |
| SML-771 | SMALL | SUB-957 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/appeals/:id/review) |  |
| NANO-1532 | NANO | SML-771 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/appeals/:id/review) |  |
| SML-772 | SMALL | SUB-957 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/appeals/:id/review) |  |
| NANO-1533 | NANO | SML-772 | NOT_FOUND 404: Appeal with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Appeal with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-226 |

### FEAT-141 api/moderation/reports

api/moderation/reports

```mermaid
mindmap
  root((api/moderation/reports))
    MIN_081[MIN-081 Read moderation/reports]
      SUB_289[SUB-289 Access control]
        NANO_327[NANO-327 Requires a signed-in session]
      SUB_290[SUB-290 Business rules]
        SML_182[SML-182 Rule assertModeratorAuthority]
      SUB_291[SUB-291 Persistence]
      SUB_292[SUB-292 Responses]
        SML_183[SML-183 Success responses]
          NANO_328[NANO-328 HTTP 200]
    MIN_082[MIN-082 Read moderation/reports/:id]
      SUB_293[SUB-293 Access control]
        NANO_329[NANO-329 Requires a signed-in session]
        NANO_330[NANO-330 Allowed role: moderator]
      SUB_1293[SUB-1293 Business rules]
        SML_1102[SML-1102 Rule isPlatformAdmin]
      SUB_294[SUB-294 Persistence]
      SUB_295[SUB-295 Responses]
        SML_184[SML-184 Success responses]
          NANO_332[NANO-332 HTTP 200]
        SML_185[SML-185 Failure branches]
          NANO_333[NANO-333 NOT_FOUND 404: Moderation report with ID id not found.]
          NANO_334[NANO-334 FORBIDDEN 403: Access denied to this moderation report.]
    MIN_083[MIN-083 Read moderation/reports/my]
      SUB_296[SUB-296 Access control]
        NANO_335[NANO-335 Requires a signed-in session]
      SUB_297[SUB-297 Persistence]
      SUB_298[SUB-298 Responses]
        SML_186[SML-186 Success responses]
          NANO_336[NANO-336 HTTP 200]
    MIN_151[MIN-151 Update moderation/reports/:id/status]
      SUB_549[SUB-549 Access control]
        NANO_685[NANO-685 Requires a signed-in session]
      SUB_550[SUB-550 Request validation]
        SML_367[SML-367 UpdateModerationReportStatusInputSchema]
          TNY_083[TNY-083 Field status]
            NANO_686[NANO-686 status: one of: pending, under_review, resolved, dis...]
      SUB_551[SUB-551 Business rules]
        SML_368[SML-368 Rule transitionReportStatus]
      SUB_552[SUB-552 Persistence]
      SUB_553[SUB-553 Responses]
        SML_369[SML-369 Success responses]
          NANO_687[NANO-687 HTTP 200]
        SML_370[SML-370 Failure branches]
          NANO_688[NANO-688 NOT_FOUND 404: Moderation report with ID id not found.]
    MIN_234[MIN-234 Submit moderation/reports]
      SUB_958[SUB-958 Access control]
        NANO_1534[NANO-1534 Requires a signed-in session]
        NANO_2801[NANO-2801 Route-specific rate limit]
      SUB_959[SUB-959 Request validation]
        SML_773[SML-773 CreateModerationReportInputSchema]
          TNY_355[TNY-355 Field targetType]
            NANO_1536[NANO-1536 targetType: one of: user, job, message, evidence, r...]
          TNY_356[TNY-356 Field targetId]
            NANO_1537[NANO-1537 targetId: minimum 1 characters]
            NANO_1538[NANO-1538 targetId: maximum 128 characters]
          TNY_357[TNY-357 Field reason]
            NANO_1539[NANO-1539 reason: one of: spam, harassment, fraud, inappropri...]
          TNY_358[TNY-358 Field details]
            NANO_1540[NANO-1540 details: maximum 2000 characters]
            NANO_1541[NANO-1541 details: optional]
      SUB_960[SUB-960 Business rules]
        SML_774[SML-774 Rule createModerationReport]
      SUB_961[SUB-961 Persistence]
      SUB_962[SUB-962 Background work]
        SML_775[SML-775 Enqueue moderation.report_created - PARTIAL]
      SUB_963[SUB-963 Responses]
        SML_776[SML-776 Success responses]
          NANO_1542[NANO-1542 HTTP 201]
    MIN_235[MIN-235 Submit moderation/reports/:id/appeal]
      SUB_964[SUB-964 Access control]
        NANO_1543[NANO-1543 Requires a signed-in session]
      SUB_965[SUB-965 Request validation]
        SML_777[SML-777 CreateModerationAppealInputSchema]
          TNY_359[TNY-359 Field reason]
            NANO_1544[NANO-1544 reason: minimum 10 characters]
            NANO_1545[NANO-1545 reason: maximum 2000 characters]
      SUB_966[SUB-966 Business rules]
        SML_778[SML-778 Rule createModerationAppeal]
      SUB_967[SUB-967 Persistence]
      SUB_968[SUB-968 Background work]
        SML_779[SML-779 Enqueue moderation.appeal_submitted - PARTIAL]
      SUB_969[SUB-969 Responses]
        SML_780[SML-780 Success responses]
          NANO_1546[NANO-1546 HTTP 201]
        SML_781[SML-781 Failure branches]
          NANO_1547[NANO-1547 NOT_FOUND 404: Moderation report with ID id not found.]
          NANO_1548[NANO-1548 FORBIDDEN 403: Only the person or team this decisio...]
    MIN_236[MIN-236 Submit moderation/reports/:id/resolve]
      SUB_970[SUB-970 Access control]
        NANO_1549[NANO-1549 Requires a signed-in session]
      SUB_971[SUB-971 Request validation]
        SML_782[SML-782 ResolveModerationReportInputSchema]
          TNY_360[TNY-360 Field action]
            NANO_1551[NANO-1551 action: one of: none, warning, content_removed, use...]
          TNY_361[TNY-361 Field resolutionNotes]
            NANO_1552[NANO-1552 resolutionNotes: minimum 3 characters]
            NANO_1553[NANO-1553 resolutionNotes: maximum 2000 characters]
          TNY_362[TNY-362 Field secondApproverId]
            NANO_2802[NANO-2802 secondApproverId: optional]
      SUB_972[SUB-972 Business rules]
        SML_783[SML-783 Rule resolveModerationReport]
        SML_1126[SML-1126 Rule isPlatformAdmin]
      SUB_973[SUB-973 Persistence]
        SML_784[SML-784 Writes users]
        SML_785[SML-785 Writes jobs]
        SML_786[SML-786 Writes job_skills]
      SUB_974[SUB-974 Background work]
        SML_787[SML-787 Enqueue moderation.report_resolved - PARTIAL]
      SUB_975[SUB-975 Responses]
        SML_788[SML-788 Success responses]
          NANO_1556[NANO-1556 HTTP 200]
          NANO_1557[NANO-1557 HTTP 202]
        SML_789[SML-789 Failure branches]
          NANO_1558[NANO-1558 NOT_FOUND 404: Moderation report with ID id not found.]
          NANO_1559[NANO-1559 FORBIDDEN 403: You cannot resolve a report you filed.]
          NANO_1560[NANO-1560 FORBIDDEN 403: Only a platform admin can suspend or...]
          NANO_1561[NANO-1561 INVALID_STATE_TRANSITION 422: Report with ID report...]
          NANO_1562[NANO-1562 FORBIDDEN 403: Permanent account termination requir...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-141 | MAJOR | MOD-093 | api/moderation/reports |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-081 | MINOR | FEAT-141 | Read moderation/reports | 4. Moderator Queue: List reports with optional filters GET /api/v1/moderation/reports for any signed-in session; calls assertModeratorAuthority; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/moderation/reports) | API-245, TEST-114, TEST-145, TEST-193, TEST-249, TEST-295 |
| SUB-289 | SUB | MIN-081 | Access control | Who may call GET /api/v1/moderation/reports: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports) |  |
| NANO-327 | NANO | SUB-289 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports) | ROLE-001 |
| SUB-290 | SUB | MIN-081 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports) |  |
| SML-182 | SMALL | SUB-290 | Rule assertModeratorAuthority | Calls assertModeratorAuthority (packages/domain/src/moderation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/moderation.ts (assertModeratorAuthority) | RULE-149 |
| SUB-291 | SUB | MIN-081 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports) |  |
| SUB-292 | SUB | MIN-081 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports) |  |
| SML-183 | SMALL | SUB-292 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports) |  |
| NANO-328 | NANO | SML-183 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports) |  |
| MIN-082 | MINOR | FEAT-141 | Read moderation/reports/:id | 5. Get report details GET /api/v1/moderation/reports/:id for roles moderator; calls isPlatformAdmin; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/moderation/reports/:id) | API-246, TEST-114, TEST-124, TEST-142, TEST-193, TEST-249 |
| SUB-293 | SUB | MIN-082 | Access control | Who may call GET /api/v1/moderation/reports/:id: roles moderator. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/:id) |  |
| NANO-329 | NANO | SUB-293 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/:id) | ROLE-001 |
| NANO-330 | NANO | SUB-293 | Allowed role: moderator | moderator is one of the roles allowed here (moderator); a caller holding none of them is rejected with 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/:id) | ROLE-009 |
| SUB-1293 | SUB | MIN-082 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/:id) |  |
| SML-1102 | SMALL | SUB-1293 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-294 | SUB | MIN-082 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/:id) |  |
| SUB-295 | SUB | MIN-082 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/:id) |  |
| SML-184 | SMALL | SUB-295 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/:id) |  |
| NANO-332 | NANO | SML-184 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/:id) |  |
| SML-185 | SMALL | SUB-295 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/:id) |  |
| NANO-333 | NANO | SML-185 | NOT_FOUND 404: Moderation report with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Moderation report with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-219 |
| NANO-334 | NANO | SML-185 | FORBIDDEN 403: Access denied to this moderation report. | Throws DomainError(FORBIDDEN) "Access denied to this moderation report." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-220 |
| MIN-083 | MINOR | FEAT-141 | Read moderation/reports/my | GET /api/v1/moderation/reports/my for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/moderation/reports/my) | API-244, TEST-114, TEST-124, TEST-142, TEST-193, TEST-249 |
| SUB-296 | SUB | MIN-083 | Access control | Who may call GET /api/v1/moderation/reports/my: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/my) |  |
| NANO-335 | NANO | SUB-296 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/my) | ROLE-001 |
| SUB-297 | SUB | MIN-083 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/my) |  |
| SUB-298 | SUB | MIN-083 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/my) |  |
| SML-186 | SMALL | SUB-298 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/my) |  |
| NANO-336 | NANO | SML-186 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/moderation/reports/my) |  |
| MIN-151 | MINOR | FEAT-141 | Update moderation/reports/:id/status | 6. Transition report status (BR-34) PATCH /api/v1/moderation/reports/:id/status for any signed-in session; validates UpdateModerationReportStatusInputSchema; calls transitionReportStatus; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (PATCH /api/v1/moderation/reports/:id/status) | API-247, TEST-114, TEST-124, TEST-145, TEST-193, TEST-249 |
| SUB-549 | SUB | MIN-151 | Access control | Who may call PATCH /api/v1/moderation/reports/:id/status: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/moderation/reports/:id/status) |  |
| NANO-685 | NANO | SUB-549 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/moderation/reports/:id/status) | ROLE-001 |
| SUB-550 | SUB | MIN-151 | Request validation | The request is parsed with UpdateModerationReportStatusInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/moderation/reports/:id/status) |  |
| SML-367 | SMALL | SUB-550 | UpdateModerationReportStatusInputSchema | UpdateModerationReportStatusInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateModerationReportStatusInputSchema) | SCH-065 |
| TNY-083 | TINY | SML-367 | Field status | status (enum, required): one of: pending, under_review, resolved, dismissed | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateModerationReportStatusInputSchema.status) |  |
| NANO-686 | NANO | TNY-083 | status: one of: pending, under_review, resolved, dismissed | status one of: pending, under_review, resolved, dismissed. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateModerationReportStatusInputSchema.status) |  |
| SUB-551 | SUB | MIN-151 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/moderation/reports/:id/status) |  |
| SML-368 | SMALL | SUB-551 | Rule transitionReportStatus | Calls transitionReportStatus (packages/domain/src/moderation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/moderation.ts (transitionReportStatus) | RULE-150 |
| SUB-552 | SUB | MIN-151 | Persistence | Durable: writes go through the PostgreSQL store; store calls moderation.saveReport. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/moderation/reports/:id/status) |  |
| SUB-553 | SUB | MIN-151 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/moderation/reports/:id/status) |  |
| SML-369 | SMALL | SUB-553 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/moderation/reports/:id/status) |  |
| NANO-687 | NANO | SML-369 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/moderation/reports/:id/status) |  |
| SML-370 | SMALL | SUB-553 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/moderation/reports/:id/status) |  |
| NANO-688 | NANO | SML-370 | NOT_FOUND 404: Moderation report with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Moderation report with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-219 |
| MIN-234 | MINOR | FEAT-141 | Submit moderation/reports | 2. Submit a moderation report POST /api/v1/moderation/reports for any signed-in session; validates CreateModerationReportInputSchema; calls createModerationReport; durable (PostgreSQL); responds 201. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/moderation/reports) | API-243, TEST-114, TEST-124, TEST-145, TEST-193, TEST-249 ... |
| SUB-958 | SUB | MIN-234 | Access control | Who may call POST /api/v1/moderation/reports: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports) |  |
| NANO-1534 | NANO | SUB-958 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports) | ROLE-001 |
| NANO-2801 | NANO | SUB-958 | Route-specific rate limit | This route sets its own rate-limit configuration (429 when exceeded). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports) |  |
| SUB-959 | SUB | MIN-234 | Request validation | The request is parsed with CreateModerationReportInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports) |  |
| SML-773 | SMALL | SUB-959 | CreateModerationReportInputSchema | CreateModerationReportInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationReportInputSchema) | SCH-064 |
| TNY-355 | TINY | SML-773 | Field targetType | targetType (enum, required): one of: user, job, message, evidence, review, portfolio_project | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationReportInputSchema.targetType) |  |
| NANO-1536 | NANO | TNY-355 | targetType: one of: user, job, message, evidence, review, portfolio_project | targetType one of: user, job, message, evidence, review, portfolio_project. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationReportInputSchema.targetType) |  |
| TNY-356 | TINY | SML-773 | Field targetId | targetId (string, required): minimum 1 characters; maximum 128 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationReportInputSchema.targetId) |  |
| NANO-1537 | NANO | TNY-356 | targetId: minimum 1 characters | targetId minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationReportInputSchema.targetId) |  |
| NANO-1538 | NANO | TNY-356 | targetId: maximum 128 characters | targetId maximum 128 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationReportInputSchema.targetId) |  |
| TNY-357 | TINY | SML-773 | Field reason | reason (enum, required): one of: spam, harassment, fraud, inappropriate, intellectual_property, security_violation, other | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationReportInputSchema.reason) |  |
| NANO-1539 | NANO | TNY-357 | reason: one of: spam, harassment, fraud, inappropriate, intellectual_property, security_violation, other | reason one of: spam, harassment, fraud, inappropriate, intellectual_property, security_violation, other. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationReportInputSchema.reason) |  |
| TNY-358 | TINY | SML-773 | Field details | details (string, optional): maximum 2000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationReportInputSchema.details) |  |
| NANO-1540 | NANO | TNY-358 | details: maximum 2000 characters | details maximum 2000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationReportInputSchema.details) |  |
| NANO-1541 | NANO | TNY-358 | details: optional | details optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationReportInputSchema.details) |  |
| SUB-960 | SUB | MIN-234 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports) |  |
| SML-774 | SMALL | SUB-960 | Rule createModerationReport | Calls createModerationReport (packages/domain/src/moderation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/moderation.ts (createModerationReport) | RULE-148 |
| SUB-961 | SUB | MIN-234 | Persistence | Durable: writes go through the PostgreSQL store; store calls moderation.saveReport. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports) |  |
| SUB-962 | SUB | MIN-234 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports) |  |
| SML-775 | SMALL | SUB-962 | Enqueue moderation.report_created | Dispatches job:moderation.report_created; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-033 |
| SUB-963 | SUB | MIN-234 | Responses | Success 201; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports) |  |
| SML-776 | SMALL | SUB-963 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports) |  |
| NANO-1542 | NANO | SML-776 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports) |  |
| MIN-235 | MINOR | FEAT-141 | Submit moderation/reports/:id/appeal | 8. Submit an appeal against an adverse moderation action (WIT-013, BR-154) POST /api/v1/moderation/reports/:id/appeal for any signed-in session; validates CreateModerationAppealInputSchema; calls createModerationAppeal; durable (PostgreSQL); responds 201; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/appeal) | API-249, TEST-114, TEST-145, TEST-193, TEST-249 |
| SUB-964 | SUB | MIN-235 | Access control | Who may call POST /api/v1/moderation/reports/:id/appeal: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/appeal) |  |
| NANO-1543 | NANO | SUB-964 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/appeal) | ROLE-001 |
| SUB-965 | SUB | MIN-235 | Request validation | The request is parsed with CreateModerationAppealInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/appeal) |  |
| SML-777 | SMALL | SUB-965 | CreateModerationAppealInputSchema | CreateModerationAppealInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationAppealInputSchema) | SCH-067 |
| TNY-359 | TINY | SML-777 | Field reason | reason (string, required): minimum 10 characters; maximum 2000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationAppealInputSchema.reason) |  |
| NANO-1544 | NANO | TNY-359 | reason: minimum 10 characters | reason minimum 10 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationAppealInputSchema.reason) |  |
| NANO-1545 | NANO | TNY-359 | reason: maximum 2000 characters | reason maximum 2000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateModerationAppealInputSchema.reason) |  |
| SUB-966 | SUB | MIN-235 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/appeal) |  |
| SML-778 | SMALL | SUB-966 | Rule createModerationAppeal | Calls createModerationAppeal (packages/domain/src/moderation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/moderation.ts (createModerationAppeal) | RULE-152 |
| SUB-967 | SUB | MIN-235 | Persistence | Durable: writes go through the PostgreSQL store; store calls moderation.saveAppeal. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/appeal) |  |
| SUB-968 | SUB | MIN-235 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/appeal) |  |
| SML-779 | SMALL | SUB-968 | Enqueue moderation.appeal_submitted | Dispatches job:moderation.appeal_submitted; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-032 |
| SUB-969 | SUB | MIN-235 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/appeal) |  |
| SML-780 | SMALL | SUB-969 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/appeal) |  |
| NANO-1546 | NANO | SML-780 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/appeal) |  |
| SML-781 | SMALL | SUB-969 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/appeal) |  |
| NANO-1547 | NANO | SML-781 | NOT_FOUND 404: Moderation report with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Moderation report with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-219 |
| NANO-1548 | NANO | SML-781 | FORBIDDEN 403: Only the person or team this decision was about can appeal it. | Throws DomainError(FORBIDDEN) "Only the person or team this decision was about can appeal it." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-225 |
| MIN-236 | MINOR | FEAT-141 | Submit moderation/reports/:id/resolve | 7. Resolve moderation report with enforcement action (BR-068, WIT-008, WIT-013) POST /api/v1/moderation/reports/:id/resolve for any signed-in session; validates ResolveModerationReportInputSchema; calls resolveModerationReport, isPlatformAdmin; durable (PostgreSQL); writes users, jobs, job_skills; responds 200, 202; 5 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) | API-248, TEST-114, TEST-124, TEST-145, TEST-193, TEST-249 |
| SUB-970 | SUB | MIN-236 | Access control | Who may call POST /api/v1/moderation/reports/:id/resolve: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) |  |
| NANO-1549 | NANO | SUB-970 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) | ROLE-001 |
| SUB-971 | SUB | MIN-236 | Request validation | The request is parsed with ResolveModerationReportInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) |  |
| SML-782 | SMALL | SUB-971 | ResolveModerationReportInputSchema | ResolveModerationReportInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ResolveModerationReportInputSchema) | SCH-066 |
| TNY-360 | TINY | SML-782 | Field action | action (enum, required): one of: none, warning, content_removed, user_suspended, user_banned, dismissed | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ResolveModerationReportInputSchema.action) |  |
| NANO-1551 | NANO | TNY-360 | action: one of: none, warning, content_removed, user_suspended, user_banned, dismissed | action one of: none, warning, content_removed, user_suspended, user_banned, dismissed. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ResolveModerationReportInputSchema.action) |  |
| TNY-361 | TINY | SML-782 | Field resolutionNotes | resolutionNotes (string, required): minimum 3 characters; maximum 2000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ResolveModerationReportInputSchema.resolutionNotes) |  |
| NANO-1552 | NANO | TNY-361 | resolutionNotes: minimum 3 characters | resolutionNotes minimum 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ResolveModerationReportInputSchema.resolutionNotes) |  |
| NANO-1553 | NANO | TNY-361 | resolutionNotes: maximum 2000 characters | resolutionNotes maximum 2000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ResolveModerationReportInputSchema.resolutionNotes) |  |
| TNY-362 | TINY | SML-782 | Field secondApproverId | secondApproverId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ResolveModerationReportInputSchema.secondApproverId) |  |
| NANO-2802 | NANO | TNY-362 | secondApproverId: optional | secondApproverId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ResolveModerationReportInputSchema.secondApproverId) |  |
| SUB-972 | SUB | MIN-236 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) |  |
| SML-783 | SMALL | SUB-972 | Rule resolveModerationReport | Calls resolveModerationReport (packages/domain/src/moderation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/moderation.ts (resolveModerationReport) | RULE-151 |
| SML-1126 | SMALL | SUB-972 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-973 | SUB | MIN-236 | Persistence | Durable: writes go through the PostgreSQL store; store calls moderation.saveReport. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) |  |
| SML-784 | SMALL | SUB-973 | Writes users | Writes table users (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (users) | DB-001 |
| SML-785 | SMALL | SUB-973 | Writes jobs | Writes table jobs (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (jobs) | DB-006 |
| SML-786 | SMALL | SUB-973 | Writes job_skills | Writes table job_skills (00003_jobs_applications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00003_jobs_applications_schema.sql (job_skills) | DB-013 |
| SUB-974 | SUB | MIN-236 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) |  |
| SML-787 | SMALL | SUB-974 | Enqueue moderation.report_resolved | Dispatches job:moderation.report_resolved; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-034 |
| SUB-975 | SUB | MIN-236 | Responses | Success 200, 202; 5 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) |  |
| SML-788 | SMALL | SUB-975 | Success responses | HTTP 200, 202. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) |  |
| NANO-1556 | NANO | SML-788 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) |  |
| NANO-1557 | NANO | SML-788 | HTTP 202 | Replies 202 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) |  |
| SML-789 | SMALL | SUB-975 | Failure branches | 5 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/reports/:id/resolve) |  |
| NANO-1558 | NANO | SML-789 | NOT_FOUND 404: Moderation report with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Moderation report with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-219 |
| NANO-1559 | NANO | SML-789 | FORBIDDEN 403: You cannot resolve a report you filed. | Throws DomainError(FORBIDDEN) "You cannot resolve a report you filed." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-221 |
| NANO-1560 | NANO | SML-789 | FORBIDDEN 403: Only a platform admin can suspend or ban a platform admin. | Throws DomainError(FORBIDDEN) "Only a platform admin can suspend or ban a platform admin." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-222 |
| NANO-1561 | NANO | SML-789 | INVALID_STATE_TRANSITION 422: Report with ID "${report.id}" has already reached terminal status "${r | Throws DomainError(INVALID_STATE_TRANSITION) "Report with ID "${report.id}" has already reached terminal status "${report.status}"." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-223 |
| NANO-1562 | NANO | SML-789 | FORBIDDEN 403: Permanent account termination requires Platform Admin authority (BR-06 | Throws DomainError(FORBIDDEN) "Permanent account termination requires Platform Admin authority (BR-068)." -> HTTP 403. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts | ERR-224, TEST-037 |

### FEAT-140 api/moderation/scan

api/moderation/scan

```mermaid
mindmap
  root((api/moderation/scan))
    MIN_237[MIN-237 Submit moderation/scan]
      SUB_976[SUB-976 Access control]
        NANO_1563[NANO-1563 Requires a signed-in session]
        NANO_2803[NANO-2803 Route-specific rate limit]
      SUB_977[SUB-977 Request validation]
        SML_790[SML-790 ScanContentInputSchema]
          TNY_363[TNY-363 Field text]
            NANO_1564[NANO-1564 text: minimum 1 characters]
            NANO_1565[NANO-1565 text: maximum 10000 characters]
      SUB_978[SUB-978 Business rules]
        SML_791[SML-791 Rule scanContentForAbuse]
      SUB_979[SUB-979 Persistence]
      SUB_980[SUB-980 Responses]
        SML_792[SML-792 Success responses]
          NANO_1566[NANO-1566 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-140 | MAJOR | MOD-093 | api/moderation/scan |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-237 | MINOR | FEAT-140 | Submit moderation/scan | 1. Scan content for abuse prior to publication (BR-125). Signed-in only (GAP-011): an anonymous scan is free compute and lets anyone tune spam against the filter without an account. POST /api/v1/moderation/scan for any signed-in session; validates ScanContentInputSchema; calls scanContentForAbuse; stateless (keeps no state); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/moderation/scan) | API-242, TEST-114, TEST-193, TEST-289 |
| SUB-976 | SUB | MIN-237 | Access control | Who may call POST /api/v1/moderation/scan: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/scan) |  |
| NANO-1563 | NANO | SUB-976 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/scan) | ROLE-001 |
| NANO-2803 | NANO | SUB-976 | Route-specific rate limit | This route sets its own rate-limit configuration (429 when exceeded). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/scan) |  |
| SUB-977 | SUB | MIN-237 | Request validation | The request is parsed with ScanContentInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/scan) |  |
| SML-790 | SMALL | SUB-977 | ScanContentInputSchema | ScanContentInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScanContentInputSchema) | SCH-063 |
| TNY-363 | TINY | SML-790 | Field text | text (string, required): minimum 1 characters; maximum 10000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScanContentInputSchema.text) |  |
| NANO-1564 | NANO | TNY-363 | text: minimum 1 characters | text minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScanContentInputSchema.text) |  |
| NANO-1565 | NANO | TNY-363 | text: maximum 10000 characters | text maximum 10000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ScanContentInputSchema.text) |  |
| SUB-978 | SUB | MIN-237 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/scan) |  |
| SML-791 | SMALL | SUB-978 | Rule scanContentForAbuse | Calls scanContentForAbuse (packages/domain/src/moderation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/moderation.ts (scanContentForAbuse) | RULE-147 |
| SUB-979 | SUB | MIN-237 | Persistence | Stateless: the route keeps no state. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/scan) |  |
| SUB-980 | SUB | MIN-237 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/scan) |  |
| SML-792 | SMALL | SUB-980 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/scan) |  |
| NANO-1566 | NANO | SML-792 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/moderation/scan) |  |


## api/modules (MOD-072)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/modules in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 1, SUB 4, SMALL 3, TINY 7, NANO 20. **Status:** IMPLEMENTED 37. **Verification:** PATH_LEVEL 34, VERIFIED 1.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-238 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/modules))
    FEAT_061[FEAT-061 api/modules/lessons]
      MIN_238[MIN-238 Submit modules/:id/lessons]
```

### FEAT-061 api/modules/lessons

api/modules/lessons

```mermaid
mindmap
  root((api/modules/lessons))
    MIN_238[MIN-238 Submit modules/:id/lessons]
      SUB_981[SUB-981 Access control]
        NANO_1567[NANO-1567 Requires a signed-in session]
      SUB_982[SUB-982 Request validation]
        SML_793[SML-793 CreateLessonInputSchema]
          TNY_364[TNY-364 Field title]
            NANO_1568[NANO-1568 title: minimum 2 characters]
            NANO_1569[NANO-1569 title: maximum 200 characters]
          TNY_365[TNY-365 Field contentType]
            NANO_1570[NANO-1570 contentType: one of: text, video, interactive, quiz]
            NANO_1571[NANO-1571 contentType: default text]
          TNY_366[TNY-366 Field contentBody]
            NANO_1572[NANO-1572 contentBody: minimum 5 characters]
            NANO_1573[NANO-1573 contentBody: maximum 100000 characters]
          TNY_367[TNY-367 Field durationMinutes]
            NANO_1574[NANO-1574 durationMinutes: must be an integer]
            NANO_1575[NANO-1575 durationMinutes: minimum 1]
            NANO_1576[NANO-1576 durationMinutes: maximum 300]
            NANO_1577[NANO-1577 durationMinutes: default 10]
          TNY_368[TNY-368 Field orderIndex]
            NANO_1578[NANO-1578 orderIndex: must be an integer]
            NANO_1579[NANO-1579 orderIndex: minimum 0]
          TNY_369[TNY-369 Field prerequisiteLessonId]
            NANO_2804[NANO-2804 prerequisiteLessonId: optional]
          TNY_370[TNY-370 Field isFreePreview]
            NANO_1582[NANO-1582 isFreePreview: default false]
      SUB_983[SUB-983 Persistence]
      SUB_984[SUB-984 Responses]
        SML_794[SML-794 Success responses]
          NANO_1583[NANO-1583 HTTP 201]
        SML_795[SML-795 Failure branches]
          NANO_1584[NANO-1584 NOT_FOUND 404: Module with ID id not found.]
          NANO_1585[NANO-1585 FORBIDDEN 403: Only the course instructor or platfo...]
          NANO_1586[NANO-1586 NOT_FOUND 404: Prerequisite lesson with ID input.pr...]
          NANO_1587[NANO-1587 CONFLICT 409: Lesson with orderIndex input.orderInd...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-061 | MAJOR | MOD-072 | api/modules/lessons |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-238 | MINOR | FEAT-061 | Submit modules/:id/lessons | POST /api/v1/modules/:id/lessons for any signed-in session; validates CreateLessonInputSchema; durable (PostgreSQL); responds 201; 4 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/modules/:id/lessons) | API-102, TEST-111 |
| SUB-981 | SUB | MIN-238 | Access control | Who may call POST /api/v1/modules/:id/lessons: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/modules/:id/lessons) |  |
| NANO-1567 | NANO | SUB-981 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/modules/:id/lessons) | ROLE-001 |
| SUB-982 | SUB | MIN-238 | Request validation | The request is parsed with CreateLessonInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/modules/:id/lessons) |  |
| SML-793 | SMALL | SUB-982 | CreateLessonInputSchema | CreateLessonInputSchema: 7 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema) | SCH-025 |
| TNY-364 | TINY | SML-793 | Field title | title (string, required): minimum 2 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.title) |  |
| NANO-1568 | NANO | TNY-364 | title: minimum 2 characters | title minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.title) |  |
| NANO-1569 | NANO | TNY-364 | title: maximum 200 characters | title maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.title) |  |
| TNY-365 | TINY | SML-793 | Field contentType | contentType (enum, optional): one of: text, video, interactive, quiz; default 'text' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.contentType) |  |
| NANO-1570 | NANO | TNY-365 | contentType: one of: text, video, interactive, quiz | contentType one of: text, video, interactive, quiz. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.contentType) |  |
| NANO-1571 | NANO | TNY-365 | contentType: default 'text' | contentType default 'text'; message "text". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.contentType) |  |
| TNY-366 | TINY | SML-793 | Field contentBody | contentBody (string, required): minimum 5 characters; maximum 100000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.contentBody) |  |
| NANO-1572 | NANO | TNY-366 | contentBody: minimum 5 characters | contentBody minimum 5 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.contentBody) |  |
| NANO-1573 | NANO | TNY-366 | contentBody: maximum 100000 characters | contentBody maximum 100000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.contentBody) |  |
| TNY-367 | TINY | SML-793 | Field durationMinutes | durationMinutes (number, optional): must be an integer; minimum 1; maximum 300; default 10 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.durationMinutes) |  |
| NANO-1574 | NANO | TNY-367 | durationMinutes: must be an integer | durationMinutes must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.durationMinutes) |  |
| NANO-1575 | NANO | TNY-367 | durationMinutes: minimum 1 | durationMinutes minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.durationMinutes) |  |
| NANO-1576 | NANO | TNY-367 | durationMinutes: maximum 300 | durationMinutes maximum 300. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.durationMinutes) |  |
| NANO-1577 | NANO | TNY-367 | durationMinutes: default 10 | durationMinutes default 10. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.durationMinutes) |  |
| TNY-368 | TINY | SML-793 | Field orderIndex | orderIndex (number, required): must be an integer; minimum 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.orderIndex) |  |
| NANO-1578 | NANO | TNY-368 | orderIndex: must be an integer | orderIndex must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.orderIndex) |  |
| NANO-1579 | NANO | TNY-368 | orderIndex: minimum 0 | orderIndex minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.orderIndex) |  |
| TNY-369 | TINY | SML-793 | Field prerequisiteLessonId | prerequisiteLessonId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.prerequisiteLessonId) |  |
| NANO-2804 | NANO | TNY-369 | prerequisiteLessonId: optional | prerequisiteLessonId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.prerequisiteLessonId) |  |
| TNY-370 | TINY | SML-793 | Field isFreePreview | isFreePreview (boolean, optional): default false | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.isFreePreview) |  |
| NANO-1582 | NANO | TNY-370 | isFreePreview: default false | isFreePreview default false. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateLessonInputSchema.isFreePreview) |  |
| SUB-983 | SUB | MIN-238 | Persistence | Durable: writes go through the PostgreSQL store; store calls lms.saveLesson. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/modules/:id/lessons) |  |
| SUB-984 | SUB | MIN-238 | Responses | Success 201; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/modules/:id/lessons) |  |
| SML-794 | SMALL | SUB-984 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/modules/:id/lessons) |  |
| NANO-1583 | NANO | SML-794 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/modules/:id/lessons) |  |
| SML-795 | SMALL | SUB-984 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/modules/:id/lessons) |  |
| NANO-1584 | NANO | SML-795 | NOT_FOUND 404: Module with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Module with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-113 |
| NANO-1585 | NANO | SML-795 | FORBIDDEN 403: Only the course instructor or platform admin can add lessons. | Throws DomainError(FORBIDDEN) "Only the course instructor or platform admin can add lessons." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-114 |
| NANO-1586 | NANO | SML-795 | NOT_FOUND 404: Prerequisite lesson with ID "${input.prerequisiteLessonId}" not found. | Throws DomainError(NOT_FOUND) "Prerequisite lesson with ID "${input.prerequisiteLessonId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-115 |
| NANO-1587 | NANO | SML-795 | CONFLICT 409: Lesson with orderIndex ${input.orderIndex} already exists in this modu | Throws DomainError(CONFLICT) "Lesson with orderIndex ${input.orderIndex} already exists in this module." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-116 |


## api/networking (MOD-080)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/networking in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 8, SUB 31, SMALL 18, TINY 9, NANO 31. **Status:** IMPLEMENTED 91, PARTIALLY_IMPLEMENTED 8. **Verification:** PATH_LEVEL 85, VERIFIED 12.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-084 ephemeral: state held in process memory, lost on restart; MIN-084 no first-party web caller found; MIN-085 ephemeral: state held in process memory, lost on restart; MIN-085 no first-party web caller found; MIN-086 ephemeral: state held in process memory, lost on restart; MIN-086 no first-party web caller found; MIN-087 ephemeral: state held in process memory, lost on restart; MIN-087 no first-party web caller found; MIN-088 ephemeral: state held in process memory, lost on restart; MIN-088 no first-party web caller found; MIN-239 ephemeral: state held in process memory, lost on restart; MIN-239 no first-party web caller found; MIN-240 ephemeral: state held in process memory, lost on restart; MIN-240 no first-party web caller found; MIN-241 ephemeral: state held in process memory, lost on restart; MIN-241 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/networking))
    FEAT_089[FEAT-089 api/networking/warm-intros]
      MIN_084[MIN-084 Read networking/warm-intros/paths]
      MIN_085[MIN-085 Read networking/warm-intros/preferences]
      MIN_086[MIN-086 Read networking/warm-intros/requests/:id]
      MIN_087[MIN-087 Read networking/warm-intros/requests/incoming]
      MIN_088[MIN-088 Read networking/warm-intros/requests/outgoing]
      MIN_239[MIN-239 Submit networking/warm-intros/preferences]
      MIN_240[MIN-240 Submit networking/warm-intros/requests]
      MIN_241[MIN-241 Submit networking/warm-intros/requests/:id/respond]
```

### FEAT-089 api/networking/warm-intros

api/networking/warm-intros

```mermaid
mindmap
  root((api/networking/warm-intros))
    MIN_084[MIN-084 Read networking/warm-intros/paths]
      SUB_299[SUB-299 Access control]
        NANO_337[NANO-337 Requires a signed-in session]
      SUB_300[SUB-300 Business rules]
        SML_187[SML-187 Rule discoverWarmIntroPaths]
      SUB_301[SUB-301 Persistence - PARTIAL]
      SUB_302[SUB-302 Responses]
        SML_188[SML-188 Success responses]
          NANO_338[NANO-338 HTTP 200]
        SML_189[SML-189 Failure branches]
          NANO_339[NANO-339 VALIDATION_FAILED 422: targetUserId query parameter...]
    MIN_085[MIN-085 Read networking/warm-intros/preferences]
      SUB_303[SUB-303 Access control]
        NANO_340[NANO-340 Requires a signed-in session]
      SUB_304[SUB-304 Persistence - PARTIAL]
      SUB_305[SUB-305 Responses]
        SML_190[SML-190 Success responses]
          NANO_341[NANO-341 HTTP 200]
    MIN_086[MIN-086 Read networking/warm-intros/requests/:id]
      SUB_306[SUB-306 Access control]
        NANO_342[NANO-342 Requires a signed-in session]
      SUB_1294[SUB-1294 Business rules]
        SML_1103[SML-1103 Rule isPlatformAdmin]
      SUB_307[SUB-307 Persistence - PARTIAL]
      SUB_308[SUB-308 Responses]
        SML_191[SML-191 Success responses]
          NANO_344[NANO-344 HTTP 200]
        SML_192[SML-192 Failure branches]
          NANO_345[NANO-345 NOT_FOUND 404: Warm intro request with ID id not found.]
          NANO_346[NANO-346 FORBIDDEN 403: Access denied to this introduction re...]
    MIN_087[MIN-087 Read networking/warm-intros/requests/incoming]
      SUB_309[SUB-309 Access control]
        NANO_347[NANO-347 Requires a signed-in session]
      SUB_310[SUB-310 Persistence - PARTIAL]
      SUB_311[SUB-311 Responses]
        SML_193[SML-193 Success responses]
          NANO_348[NANO-348 HTTP 200]
    MIN_088[MIN-088 Read networking/warm-intros/requests/outgoing]
      SUB_312[SUB-312 Access control]
        NANO_349[NANO-349 Requires a signed-in session]
      SUB_313[SUB-313 Persistence - PARTIAL]
      SUB_314[SUB-314 Responses]
        SML_194[SML-194 Success responses]
          NANO_350[NANO-350 HTTP 200]
    MIN_239[MIN-239 Submit networking/warm-intros/preferences]
      SUB_985[SUB-985 Access control]
        NANO_1588[NANO-1588 Requires a signed-in session]
      SUB_986[SUB-986 Request validation]
        SML_796[SML-796 UpdateWarmIntroPreferencesInputSchema]
          TNY_371[TNY-371 Field optOutIntroducer]
            NANO_1589[NANO-1589 optOutIntroducer: optional]
          TNY_372[TNY-372 Field blockAllIncomingIntros]
            NANO_1590[NANO-1590 blockAllIncomingIntros: optional]
          TNY_373[TNY-373 Field blockedUserIds]
            NANO_1591[NANO-1591 blockedUserIds: list of guid]
            NANO_1592[NANO-1592 blockedUserIds: optional]
      SUB_987[SUB-987 Persistence - PARTIAL]
      SUB_988[SUB-988 Responses]
        SML_797[SML-797 Success responses]
          NANO_1593[NANO-1593 HTTP 200]
    MIN_240[MIN-240 Submit networking/warm-intros/requests]
      SUB_989[SUB-989 Access control]
        NANO_1594[NANO-1594 Requires a signed-in session]
      SUB_990[SUB-990 Request validation]
        SML_798[SML-798 CreateWarmIntroRequestInputSchema]
          TNY_374[TNY-374 Field targetUserId]
          TNY_375[TNY-375 Field introducerUserId]
          TNY_376[TNY-376 Field purpose]
            NANO_1597[NANO-1597 purpose: minimum 1 characters]
            NANO_1598[NANO-1598 purpose: maximum 200 characters]
          TNY_377[TNY-377 Field note]
            NANO_1599[NANO-1599 note: minimum 1 characters]
            NANO_1600[NANO-1600 note: maximum 500 characters]
      SUB_991[SUB-991 Business rules]
        SML_799[SML-799 Rule createWarmIntroRequest]
      SUB_992[SUB-992 Persistence - PARTIAL]
      SUB_993[SUB-993 Responses]
        SML_800[SML-800 Success responses]
          NANO_1601[NANO-1601 HTTP 201]
    MIN_241[MIN-241 Submit networking/warm-intros/requests/:id/respond]
      SUB_994[SUB-994 Access control]
        NANO_1602[NANO-1602 Requires a signed-in session]
      SUB_995[SUB-995 Request validation]
        SML_801[SML-801 RespondWarmIntroRequestInputSchema]
          TNY_378[TNY-378 Field decision]
            NANO_1603[NANO-1603 decision: one of: approve, decline]
          TNY_379[TNY-379 Field reason]
            NANO_1604[NANO-1604 reason: maximum 500 characters]
            NANO_1605[NANO-1605 reason: optional]
      SUB_996[SUB-996 Business rules]
        SML_802[SML-802 Rule respondToIntroRequest]
      SUB_997[SUB-997 Persistence - PARTIAL]
      SUB_998[SUB-998 Responses]
        SML_803[SML-803 Success responses]
          NANO_1606[NANO-1606 HTTP 200]
        SML_804[SML-804 Failure branches]
          NANO_1607[NANO-1607 NOT_FOUND 404: Warm intro request with ID id not fo...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-089 | MAJOR | MOD-080 | api/networking/warm-intros |  | IMPLEMENTED |  | apps/api/src/warm-intro-routes.ts |  |
| MIN-084 | MINOR | FEAT-089 | Read networking/warm-intros/paths | GET /api/v1/networking/warm-intros/paths for any signed-in session; calls discoverWarmIntroPaths; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/paths) | API-142, TEST-138, TEST-219, TEST-290 |
| SUB-299 | SUB | MIN-084 | Access control | Who may call GET /api/v1/networking/warm-intros/paths: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/paths) |  |
| NANO-337 | NANO | SUB-299 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/paths) | ROLE-001 |
| SUB-300 | SUB | MIN-084 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/paths) |  |
| SML-187 | SMALL | SUB-300 | Rule discoverWarmIntroPaths | Calls discoverWarmIntroPaths (packages/domain/src/warm-introductions.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/warm-introductions.ts (discoverWarmIntroPaths) | RULE-262 |
| SUB-301 | SUB | MIN-084 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/paths) |  |
| SUB-302 | SUB | MIN-084 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/paths) |  |
| SML-188 | SMALL | SUB-302 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/paths) |  |
| NANO-338 | NANO | SML-188 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/paths) |  |
| SML-189 | SMALL | SUB-302 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/paths) |  |
| NANO-339 | NANO | SML-189 | VALIDATION_FAILED 422: targetUserId query parameter is required. | Throws DomainError(VALIDATION_FAILED) "targetUserId query parameter is required." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts | ERR-143 |
| MIN-085 | MINOR | FEAT-089 | Read networking/warm-intros/preferences | GET /api/v1/networking/warm-intros/preferences for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/preferences) | API-141, TEST-125 |
| SUB-303 | SUB | MIN-085 | Access control | Who may call GET /api/v1/networking/warm-intros/preferences: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/preferences) |  |
| NANO-340 | NANO | SUB-303 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/preferences) | ROLE-001 |
| SUB-304 | SUB | MIN-085 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/preferences) |  |
| SUB-305 | SUB | MIN-085 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/preferences) |  |
| SML-190 | SMALL | SUB-305 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/preferences) |  |
| NANO-341 | NANO | SML-190 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/preferences) |  |
| MIN-086 | MINOR | FEAT-089 | Read networking/warm-intros/requests/:id | GET /api/v1/networking/warm-intros/requests/:id for any signed-in session; calls isPlatformAdmin; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/:id) | API-146, TEST-138, TEST-219 |
| SUB-306 | SUB | MIN-086 | Access control | Who may call GET /api/v1/networking/warm-intros/requests/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/:id) |  |
| NANO-342 | NANO | SUB-306 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/:id) | ROLE-001 |
| SUB-1294 | SUB | MIN-086 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/:id) |  |
| SML-1103 | SMALL | SUB-1294 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-307 | SUB | MIN-086 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/:id) |  |
| SUB-308 | SUB | MIN-086 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/:id) |  |
| SML-191 | SMALL | SUB-308 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/:id) |  |
| NANO-344 | NANO | SML-191 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/:id) |  |
| SML-192 | SMALL | SUB-308 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/:id) |  |
| NANO-345 | NANO | SML-192 | NOT_FOUND 404: Warm intro request with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Warm intro request with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts | ERR-144 |
| NANO-346 | NANO | SML-192 | FORBIDDEN 403: Access denied to this introduction request. | Throws DomainError(FORBIDDEN) "Access denied to this introduction request." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts | ERR-145 |
| MIN-087 | MINOR | FEAT-089 | Read networking/warm-intros/requests/incoming | GET /api/v1/networking/warm-intros/requests/incoming for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/incoming) | API-144, TEST-138 |
| SUB-309 | SUB | MIN-087 | Access control | Who may call GET /api/v1/networking/warm-intros/requests/incoming: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/incoming) |  |
| NANO-347 | NANO | SUB-309 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/incoming) | ROLE-001 |
| SUB-310 | SUB | MIN-087 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/incoming) |  |
| SUB-311 | SUB | MIN-087 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/incoming) |  |
| SML-193 | SMALL | SUB-311 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/incoming) |  |
| NANO-348 | NANO | SML-193 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/incoming) |  |
| MIN-088 | MINOR | FEAT-089 | Read networking/warm-intros/requests/outgoing | GET /api/v1/networking/warm-intros/requests/outgoing for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/outgoing) | API-145, TEST-138 |
| SUB-312 | SUB | MIN-088 | Access control | Who may call GET /api/v1/networking/warm-intros/requests/outgoing: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/outgoing) |  |
| NANO-349 | NANO | SUB-312 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/outgoing) | ROLE-001 |
| SUB-313 | SUB | MIN-088 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/outgoing) |  |
| SUB-314 | SUB | MIN-088 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/outgoing) |  |
| SML-194 | SMALL | SUB-314 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/outgoing) |  |
| NANO-350 | NANO | SML-194 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (GET /api/v1/networking/warm-intros/requests/outgoing) |  |
| MIN-239 | MINOR | FEAT-089 | Submit networking/warm-intros/preferences | POST /api/v1/networking/warm-intros/preferences for any signed-in session; validates UpdateWarmIntroPreferencesInputSchema; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/preferences) | API-140, TEST-125, TEST-138, TEST-219, TEST-287 |
| SUB-985 | SUB | MIN-239 | Access control | Who may call POST /api/v1/networking/warm-intros/preferences: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/preferences) |  |
| NANO-1588 | NANO | SUB-985 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/preferences) | ROLE-001 |
| SUB-986 | SUB | MIN-239 | Request validation | The request is parsed with UpdateWarmIntroPreferencesInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/preferences) |  |
| SML-796 | SMALL | SUB-986 | UpdateWarmIntroPreferencesInputSchema | UpdateWarmIntroPreferencesInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateWarmIntroPreferencesInputSchema) | SCH-096 |
| TNY-371 | TINY | SML-796 | Field optOutIntroducer | optOutIntroducer (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateWarmIntroPreferencesInputSchema.optOutIntroducer) |  |
| NANO-1589 | NANO | TNY-371 | optOutIntroducer: optional | optOutIntroducer optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateWarmIntroPreferencesInputSchema.optOutIntroducer) |  |
| TNY-372 | TINY | SML-796 | Field blockAllIncomingIntros | blockAllIncomingIntros (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateWarmIntroPreferencesInputSchema.blockAllIncomingIntros) |  |
| NANO-1590 | NANO | TNY-372 | blockAllIncomingIntros: optional | blockAllIncomingIntros optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateWarmIntroPreferencesInputSchema.blockAllIncomingIntros) |  |
| TNY-373 | TINY | SML-796 | Field blockedUserIds | blockedUserIds (array, optional): list of guid; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateWarmIntroPreferencesInputSchema.blockedUserIds) |  |
| NANO-1591 | NANO | TNY-373 | blockedUserIds: list of guid | blockedUserIds list of guid. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateWarmIntroPreferencesInputSchema.blockedUserIds) |  |
| NANO-1592 | NANO | TNY-373 | blockedUserIds: optional | blockedUserIds optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateWarmIntroPreferencesInputSchema.blockedUserIds) |  |
| SUB-987 | SUB | MIN-239 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/preferences) |  |
| SUB-988 | SUB | MIN-239 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/preferences) |  |
| SML-797 | SMALL | SUB-988 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/preferences) |  |
| NANO-1593 | NANO | SML-797 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/preferences) |  |
| MIN-240 | MINOR | FEAT-089 | Submit networking/warm-intros/requests | POST /api/v1/networking/warm-intros/requests for any signed-in session; validates CreateWarmIntroRequestInputSchema; calls createWarmIntroRequest; ephemeral (process memory); responds 201. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests) | API-143, TEST-138, TEST-219 |
| SUB-989 | SUB | MIN-240 | Access control | Who may call POST /api/v1/networking/warm-intros/requests: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests) |  |
| NANO-1594 | NANO | SUB-989 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests) | ROLE-001 |
| SUB-990 | SUB | MIN-240 | Request validation | The request is parsed with CreateWarmIntroRequestInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests) |  |
| SML-798 | SMALL | SUB-990 | CreateWarmIntroRequestInputSchema | CreateWarmIntroRequestInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWarmIntroRequestInputSchema) | SCH-097 |
| TNY-374 | TINY | SML-798 | Field targetUserId | targetUserId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWarmIntroRequestInputSchema.targetUserId) |  |
| TNY-375 | TINY | SML-798 | Field introducerUserId | introducerUserId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWarmIntroRequestInputSchema.introducerUserId) |  |
| TNY-376 | TINY | SML-798 | Field purpose | purpose (string, required): minimum 1 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWarmIntroRequestInputSchema.purpose) |  |
| NANO-1597 | NANO | TNY-376 | purpose: minimum 1 characters | purpose minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWarmIntroRequestInputSchema.purpose) |  |
| NANO-1598 | NANO | TNY-376 | purpose: maximum 200 characters | purpose maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWarmIntroRequestInputSchema.purpose) |  |
| TNY-377 | TINY | SML-798 | Field note | note (string, required): minimum 1 characters; maximum 500 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWarmIntroRequestInputSchema.note) |  |
| NANO-1599 | NANO | TNY-377 | note: minimum 1 characters | note minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWarmIntroRequestInputSchema.note) |  |
| NANO-1600 | NANO | TNY-377 | note: maximum 500 characters | note maximum 500 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateWarmIntroRequestInputSchema.note) |  |
| SUB-991 | SUB | MIN-240 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests) |  |
| SML-799 | SMALL | SUB-991 | Rule createWarmIntroRequest | Calls createWarmIntroRequest (packages/domain/src/warm-introductions.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/warm-introductions.ts (createWarmIntroRequest) | RULE-263 |
| SUB-992 | SUB | MIN-240 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests) |  |
| SUB-993 | SUB | MIN-240 | Responses | Success 201; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests) |  |
| SML-800 | SMALL | SUB-993 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests) |  |
| NANO-1601 | NANO | SML-800 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests) |  |
| MIN-241 | MINOR | FEAT-089 | Submit networking/warm-intros/requests/:id/respond | POST /api/v1/networking/warm-intros/requests/:id/respond for any signed-in session; validates RespondWarmIntroRequestInputSchema; calls respondToIntroRequest; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests/:id/respond) | API-147, TEST-138, TEST-219 |
| SUB-994 | SUB | MIN-241 | Access control | Who may call POST /api/v1/networking/warm-intros/requests/:id/respond: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests/:id/respond) |  |
| NANO-1602 | NANO | SUB-994 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests/:id/respond) | ROLE-001 |
| SUB-995 | SUB | MIN-241 | Request validation | The request is parsed with RespondWarmIntroRequestInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests/:id/respond) |  |
| SML-801 | SMALL | SUB-995 | RespondWarmIntroRequestInputSchema | RespondWarmIntroRequestInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondWarmIntroRequestInputSchema) | SCH-098 |
| TNY-378 | TINY | SML-801 | Field decision | decision (enum, required): one of: approve, decline | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondWarmIntroRequestInputSchema.decision) |  |
| NANO-1603 | NANO | TNY-378 | decision: one of: approve, decline | decision one of: approve, decline. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondWarmIntroRequestInputSchema.decision) |  |
| TNY-379 | TINY | SML-801 | Field reason | reason (string, optional): maximum 500 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondWarmIntroRequestInputSchema.reason) |  |
| NANO-1604 | NANO | TNY-379 | reason: maximum 500 characters | reason maximum 500 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondWarmIntroRequestInputSchema.reason) |  |
| NANO-1605 | NANO | TNY-379 | reason: optional | reason optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondWarmIntroRequestInputSchema.reason) |  |
| SUB-996 | SUB | MIN-241 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests/:id/respond) |  |
| SML-802 | SMALL | SUB-996 | Rule respondToIntroRequest | Calls respondToIntroRequest (packages/domain/src/warm-introductions.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/warm-introductions.ts (respondToIntroRequest) | RULE-264 |
| SUB-997 | SUB | MIN-241 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests/:id/respond) |  |
| SUB-998 | SUB | MIN-241 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests/:id/respond) |  |
| SML-803 | SMALL | SUB-998 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests/:id/respond) |  |
| NANO-1606 | NANO | SML-803 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests/:id/respond) |  |
| SML-804 | SMALL | SUB-998 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts (POST /api/v1/networking/warm-intros/requests/:id/respond) |  |
| NANO-1607 | NANO | SML-804 | NOT_FOUND 404: Warm intro request with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Warm intro request with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/warm-intro-routes.ts | ERR-144 |


## api/notifications (MOD-077)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/notifications in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 4, MINOR 5, SUB 20, SMALL 17, TINY 7, NANO 24. **Status:** IMPLEMENTED 78. **Verification:** PATH_LEVEL 64, VERIFIED 9.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-090 no first-party web caller found; MIN-152 no first-party web caller found.

**Called from (web screens and components):** FEAT-174 Screen /notifications

### Module map (to minor features)

```mermaid
mindmap
  root((api/notifications))
    FEAT_074[FEAT-074 api/notifications]
      MIN_089[MIN-089 Read notifications]
    FEAT_076[FEAT-076 api/notifications/mark-read]
      MIN_242[MIN-242 Submit notifications/mark-read]
    FEAT_077[FEAT-077 api/notifications/preferences]
      MIN_090[MIN-090 Read notifications/preferences]
      MIN_152[MIN-152 Update notifications/preferences]
    FEAT_075[FEAT-075 api/notifications/summary]
      MIN_091[MIN-091 Read notifications/summary]
```

### FEAT-074 api/notifications

api/notifications

```mermaid
mindmap
  root((api/notifications))
    MIN_089[MIN-089 Read notifications]
      SUB_315[SUB-315 Access control]
        NANO_351[NANO-351 Requires a signed-in session]
      SUB_316[SUB-316 Persistence]
      SUB_317[SUB-317 Responses]
        SML_195[SML-195 Success responses]
          NANO_352[NANO-352 HTTP 200]
        SML_196[SML-196 Failure branches]
          NANO_353[NANO-353 NOT_FOUND 404: Profile not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-074 | MAJOR | MOD-077 | api/notifications |  | IMPLEMENTED |  | apps/api/src/notification-routes.ts |  |
| MIN-089 | MINOR | FEAT-074 | Read notifications | GET /api/v1/notifications for any signed-in session; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/notification-routes.ts (GET /api/v1/notifications) | API-117, TEST-097, TEST-112, TEST-115, TEST-116, TEST-150 ... |
| SUB-315 | SUB | MIN-089 | Access control | Who may call GET /api/v1/notifications: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications) |  |
| NANO-351 | NANO | SUB-315 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications) | ROLE-001 |
| SUB-316 | SUB | MIN-089 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications) |  |
| SUB-317 | SUB | MIN-089 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications) |  |
| SML-195 | SMALL | SUB-317 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications) |  |
| NANO-352 | NANO | SML-195 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications) |  |
| SML-196 | SMALL | SUB-317 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications) |  |
| NANO-353 | NANO | SML-196 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts | ERR-015 |

### FEAT-076 api/notifications/mark-read

api/notifications/mark-read

```mermaid
mindmap
  root((api/notifications/mark-read))
    MIN_242[MIN-242 Submit notifications/mark-read]
      SUB_999[SUB-999 Access control]
        NANO_1608[NANO-1608 Requires a signed-in session]
      SUB_1000[SUB-1000 Request validation]
        SML_805[SML-805 MarkNotificationsReadInputSchema]
          TNY_380[TNY-380 Field notificationIds]
            NANO_1609[NANO-1609 notificationIds: list of guid]
            NANO_1610[NANO-1610 notificationIds: maximum 200 items]
            NANO_1611[NANO-1611 notificationIds: optional]
          TNY_381[TNY-381 Field all]
            NANO_1612[NANO-1612 all: optional]
      SUB_1001[SUB-1001 Business rules]
        SML_806[SML-806 Rule resolveMarkReadTargets]
        SML_807[SML-807 Rule markNotificationsAsRead]
      SUB_1002[SUB-1002 Persistence]
        SML_808[SML-808 Writes notifications]
      SUB_1003[SUB-1003 Responses]
        SML_809[SML-809 Success responses]
          NANO_1613[NANO-1613 HTTP 200]
        SML_810[SML-810 Failure branches]
          NANO_1614[NANO-1614 NOT_FOUND 404: Profile not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-076 | MAJOR | MOD-077 | api/notifications/mark-read |  | IMPLEMENTED |  | apps/api/src/notification-routes.ts |  |
| MIN-242 | MINOR | FEAT-076 | Submit notifications/mark-read | POST /api/v1/notifications/mark-read for any signed-in session; validates MarkNotificationsReadInputSchema; calls resolveMarkReadTargets, markNotificationsAsRead; durable (PostgreSQL); writes notifications; responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/notification-routes.ts (POST /api/v1/notifications/mark-read) | API-119, TEST-097, TEST-116, TEST-156, TEST-191 |
| SUB-999 | SUB | MIN-242 | Access control | Who may call POST /api/v1/notifications/mark-read: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (POST /api/v1/notifications/mark-read) |  |
| NANO-1608 | NANO | SUB-999 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (POST /api/v1/notifications/mark-read) | ROLE-001 |
| SUB-1000 | SUB | MIN-242 | Request validation | The request is parsed with MarkNotificationsReadInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (POST /api/v1/notifications/mark-read) |  |
| SML-805 | SMALL | SUB-1000 | MarkNotificationsReadInputSchema | MarkNotificationsReadInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (MarkNotificationsReadInputSchema) | SCH-029 |
| TNY-380 | TINY | SML-805 | Field notificationIds | notificationIds (array, optional): list of guid; maximum 200 items; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (MarkNotificationsReadInputSchema.notificationIds) |  |
| NANO-1609 | NANO | TNY-380 | notificationIds: list of guid | notificationIds list of guid. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (MarkNotificationsReadInputSchema.notificationIds) |  |
| NANO-1610 | NANO | TNY-380 | notificationIds: maximum 200 items | notificationIds maximum 200 items. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (MarkNotificationsReadInputSchema.notificationIds) |  |
| NANO-1611 | NANO | TNY-380 | notificationIds: optional | notificationIds optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (MarkNotificationsReadInputSchema.notificationIds) |  |
| TNY-381 | TINY | SML-805 | Field all | all (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (MarkNotificationsReadInputSchema.all) |  |
| NANO-1612 | NANO | TNY-381 | all: optional | all optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (MarkNotificationsReadInputSchema.all) |  |
| SUB-1001 | SUB | MIN-242 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (POST /api/v1/notifications/mark-read) |  |
| SML-806 | SMALL | SUB-1001 | Rule resolveMarkReadTargets | Calls resolveMarkReadTargets (packages/domain/src/notifications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/notifications.ts (resolveMarkReadTargets) | RULE-163 |
| SML-807 | SMALL | SUB-1001 | Rule markNotificationsAsRead | Calls markNotificationsAsRead (packages/domain/src/notifications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/notifications.ts (markNotificationsAsRead) | RULE-164 |
| SUB-1002 | SUB | MIN-242 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (POST /api/v1/notifications/mark-read) |  |
| SML-808 | SMALL | SUB-1002 | Writes notifications | Writes table notifications (00007_notifications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00007_notifications_schema.sql (notifications) | DB-029 |
| SUB-1003 | SUB | MIN-242 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (POST /api/v1/notifications/mark-read) |  |
| SML-809 | SMALL | SUB-1003 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (POST /api/v1/notifications/mark-read) |  |
| NANO-1613 | NANO | SML-809 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (POST /api/v1/notifications/mark-read) |  |
| SML-810 | SMALL | SUB-1003 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (POST /api/v1/notifications/mark-read) |  |
| NANO-1614 | NANO | SML-810 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts | ERR-015 |

### FEAT-077 api/notifications/preferences

api/notifications/preferences

```mermaid
mindmap
  root((api/notifications/preferences))
    MIN_090[MIN-090 Read notifications/preferences]
      SUB_318[SUB-318 Access control]
        NANO_354[NANO-354 Requires a signed-in session]
      SUB_319[SUB-319 Business rules]
        SML_197[SML-197 Rule createDefaultNotificationPreferences]
      SUB_320[SUB-320 Persistence]
      SUB_321[SUB-321 Responses]
        SML_198[SML-198 Success responses]
          NANO_355[NANO-355 HTTP 200]
        SML_199[SML-199 Failure branches]
          NANO_356[NANO-356 NOT_FOUND 404: Profile not found.]
    MIN_152[MIN-152 Update notifications/preferences]
      SUB_554[SUB-554 Access control]
        NANO_689[NANO-689 Requires a signed-in session]
      SUB_555[SUB-555 Request validation]
        SML_371[SML-371 UpdateNotificationPreferencesInputSchema]
          TNY_084[TNY-084 Field allowMessages]
            NANO_690[NANO-690 allowMessages: optional]
          TNY_085[TNY-085 Field allowMentions]
            NANO_691[NANO-691 allowMentions: optional]
          TNY_086[TNY-086 Field allowApplications]
            NANO_692[NANO-692 allowApplications: optional]
          TNY_087[TNY-087 Field allowCourseUpdates]
            NANO_693[NANO-693 allowCourseUpdates: optional]
          TNY_088[TNY-088 Field emailDigestFrequency]
            NANO_694[NANO-694 emailDigestFrequency: one of: realtime, daily, weekl...]
            NANO_695[NANO-695 emailDigestFrequency: optional]
      SUB_556[SUB-556 Business rules]
        SML_372[SML-372 Rule createDefaultNotificationPreferences]
      SUB_557[SUB-557 Persistence]
        SML_373[SML-373 Writes notification_preferences]
      SUB_558[SUB-558 Responses]
        SML_374[SML-374 Success responses]
          NANO_696[NANO-696 HTTP 200]
        SML_375[SML-375 Failure branches]
          NANO_697[NANO-697 NOT_FOUND 404: Profile not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-077 | MAJOR | MOD-077 | api/notifications/preferences |  | IMPLEMENTED |  | apps/api/src/notification-routes.ts |  |
| MIN-090 | MINOR | FEAT-077 | Read notifications/preferences | GET /api/v1/notifications/preferences for any signed-in session; calls createDefaultNotificationPreferences; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/notification-routes.ts (GET /api/v1/notifications/preferences) | API-120, TEST-097, TEST-116, TEST-156 |
| SUB-318 | SUB | MIN-090 | Access control | Who may call GET /api/v1/notifications/preferences: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/preferences) |  |
| NANO-354 | NANO | SUB-318 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/preferences) | ROLE-001 |
| SUB-319 | SUB | MIN-090 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/preferences) |  |
| SML-197 | SMALL | SUB-319 | Rule createDefaultNotificationPreferences | Calls createDefaultNotificationPreferences (packages/domain/src/notifications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/notifications.ts (createDefaultNotificationPreferences) | RULE-160 |
| SUB-320 | SUB | MIN-090 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/preferences) |  |
| SUB-321 | SUB | MIN-090 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/preferences) |  |
| SML-198 | SMALL | SUB-321 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/preferences) |  |
| NANO-355 | NANO | SML-198 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/preferences) |  |
| SML-199 | SMALL | SUB-321 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/preferences) |  |
| NANO-356 | NANO | SML-199 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts | ERR-015 |
| MIN-152 | MINOR | FEAT-077 | Update notifications/preferences | PATCH /api/v1/notifications/preferences for any signed-in session; validates UpdateNotificationPreferencesInputSchema; calls createDefaultNotificationPreferences; durable (PostgreSQL); writes notification_preferences; responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/notification-routes.ts (PATCH /api/v1/notifications/preferences) | API-121, TEST-097, TEST-116, TEST-156, TEST-191 |
| SUB-554 | SUB | MIN-152 | Access control | Who may call PATCH /api/v1/notifications/preferences: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (PATCH /api/v1/notifications/preferences) |  |
| NANO-689 | NANO | SUB-554 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (PATCH /api/v1/notifications/preferences) | ROLE-001 |
| SUB-555 | SUB | MIN-152 | Request validation | The request is parsed with UpdateNotificationPreferencesInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (PATCH /api/v1/notifications/preferences) |  |
| SML-371 | SMALL | SUB-555 | UpdateNotificationPreferencesInputSchema | UpdateNotificationPreferencesInputSchema: 5 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema) | SCH-030 |
| TNY-084 | TINY | SML-371 | Field allowMessages | allowMessages (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema.allowMessages) |  |
| NANO-690 | NANO | TNY-084 | allowMessages: optional | allowMessages optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema.allowMessages) |  |
| TNY-085 | TINY | SML-371 | Field allowMentions | allowMentions (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema.allowMentions) |  |
| NANO-691 | NANO | TNY-085 | allowMentions: optional | allowMentions optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema.allowMentions) |  |
| TNY-086 | TINY | SML-371 | Field allowApplications | allowApplications (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema.allowApplications) |  |
| NANO-692 | NANO | TNY-086 | allowApplications: optional | allowApplications optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema.allowApplications) |  |
| TNY-087 | TINY | SML-371 | Field allowCourseUpdates | allowCourseUpdates (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema.allowCourseUpdates) |  |
| NANO-693 | NANO | TNY-087 | allowCourseUpdates: optional | allowCourseUpdates optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema.allowCourseUpdates) |  |
| TNY-088 | TINY | SML-371 | Field emailDigestFrequency | emailDigestFrequency (enum, optional): one of: realtime, daily, weekly, never; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema.emailDigestFrequency) |  |
| NANO-694 | NANO | TNY-088 | emailDigestFrequency: one of: realtime, daily, weekly, never | emailDigestFrequency one of: realtime, daily, weekly, never. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema.emailDigestFrequency) |  |
| NANO-695 | NANO | TNY-088 | emailDigestFrequency: optional | emailDigestFrequency optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateNotificationPreferencesInputSchema.emailDigestFrequency) |  |
| SUB-556 | SUB | MIN-152 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (PATCH /api/v1/notifications/preferences) |  |
| SML-372 | SMALL | SUB-556 | Rule createDefaultNotificationPreferences | Calls createDefaultNotificationPreferences (packages/domain/src/notifications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/notifications.ts (createDefaultNotificationPreferences) | RULE-160 |
| SUB-557 | SUB | MIN-152 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (PATCH /api/v1/notifications/preferences) |  |
| SML-373 | SMALL | SUB-557 | Writes notification_preferences | Writes table notification_preferences (00007_notifications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00007_notifications_schema.sql (notification_preferences) | DB-030 |
| SUB-558 | SUB | MIN-152 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (PATCH /api/v1/notifications/preferences) |  |
| SML-374 | SMALL | SUB-558 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (PATCH /api/v1/notifications/preferences) |  |
| NANO-696 | NANO | SML-374 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (PATCH /api/v1/notifications/preferences) |  |
| SML-375 | SMALL | SUB-558 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (PATCH /api/v1/notifications/preferences) |  |
| NANO-697 | NANO | SML-375 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts | ERR-015 |

### FEAT-075 api/notifications/summary

api/notifications/summary

```mermaid
mindmap
  root((api/notifications/summary))
    MIN_091[MIN-091 Read notifications/summary]
      SUB_322[SUB-322 Access control]
        NANO_357[NANO-357 Requires a signed-in session]
      SUB_323[SUB-323 Persistence]
      SUB_324[SUB-324 Responses]
        SML_200[SML-200 Success responses]
          NANO_358[NANO-358 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-075 | MAJOR | MOD-077 | api/notifications/summary |  | IMPLEMENTED |  | apps/api/src/notification-routes.ts |  |
| MIN-091 | MINOR | FEAT-075 | Read notifications/summary | The header badge: one small read on every page, instead of the list. GET /api/v1/notifications/summary for any signed-in session; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/notification-routes.ts (GET /api/v1/notifications/summary) | API-118, TEST-056, TEST-097, TEST-112, TEST-156 |
| SUB-322 | SUB | MIN-091 | Access control | Who may call GET /api/v1/notifications/summary: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/summary) |  |
| NANO-357 | NANO | SUB-322 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/summary) | ROLE-001 |
| SUB-323 | SUB | MIN-091 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/summary) |  |
| SUB-324 | SUB | MIN-091 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/summary) |  |
| SML-200 | SMALL | SUB-324 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/summary) |  |
| NANO-358 | NANO | SML-200 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/notification-routes.ts (GET /api/v1/notifications/summary) |  |


## api/organizations (MOD-059)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/organizations in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 5, MINOR 7, SUB 29, SMALL 25, TINY 12, NANO 46. **Status:** IMPLEMENTED 123, PARTIALLY_IMPLEMENTED 2. **Verification:** PATH_LEVEL 106, UNKNOWN 1, VERIFIED 12.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-092 no first-party web caller found; MIN-094 ephemeral: state held in process memory, lost on restart; MIN-094 no first-party web caller found; MIN-245 ephemeral: state held in process memory, lost on restart; MIN-245 no first-party web caller found; MIN-244 no first-party web caller found.

**Called from (web screens and components):** FEAT-162 Screen /dashboard, FEAT-164 Screen /hiring

### Module map (to minor features)

```mermaid
mindmap
  root((api/organizations))
    FEAT_022[FEAT-022 api/organizations]
      MIN_092[MIN-092 Read organizations/:id]
      MIN_243[MIN-243 Submit organizations]
    FEAT_040[FEAT-040 api/organizations/feedback-templates]
      MIN_094[MIN-094 Read organizations/:orgId/feedback-templates]
      MIN_245[MIN-245 Submit organizations/:orgId/feedback-templates]
    FEAT_024[FEAT-024 api/organizations/jobs]
      MIN_093[MIN-093 Read organizations/:id/jobs]
    FEAT_025[FEAT-025 api/organizations/members]
      MIN_244[MIN-244 Submit organizations/:id/members]
    FEAT_023[FEAT-023 api/organizations/mine]
      MIN_095[MIN-095 Read organizations/mine]
```

### FEAT-022 api/organizations

api/organizations

```mermaid
mindmap
  root((api/organizations))
    MIN_092[MIN-092 Read organizations/:id]
      SUB_325[SUB-325 Access control]
        NANO_359[NANO-359 Open to anonymous callers]
      SUB_326[SUB-326 Persistence]
      SUB_327[SUB-327 Responses]
        SML_201[SML-201 Success responses]
          NANO_360[NANO-360 HTTP 200]
        SML_202[SML-202 Failure branches]
          NANO_361[NANO-361 NOT_FOUND 404: Organization with ID id not found.]
    MIN_243[MIN-243 Submit organizations]
      SUB_1004[SUB-1004 Access control]
        NANO_1615[NANO-1615 Requires a signed-in session]
      SUB_1005[SUB-1005 Request validation]
        SML_811[SML-811 CreateOrganizationInputSchema]
          TNY_382[TNY-382 Field name]
            NANO_1616[NANO-1616 name: minimum 2 characters]
            NANO_1617[NANO-1617 name: maximum 100 characters]
          TNY_383[TNY-383 Field slug]
            NANO_1618[NANO-1618 slug: minimum 2 characters]
            NANO_1619[NANO-1619 slug: maximum 50 characters]
            NANO_1620[NANO-1620 slug: must match pattern / a-z0-9- + /]
          TNY_384[TNY-384 Field website]
            NANO_1621[NANO-1621 website: optional]
          TNY_385[TNY-385 Field description]
            NANO_1622[NANO-1622 description: maximum 1000 characters]
            NANO_1623[NANO-1623 description: optional]
      SUB_1301[SUB-1301 Business rules]
        SML_1152[SML-1152 Rule canCreateOrganization]
      SUB_1006[SUB-1006 Persistence]
        SML_812[SML-812 Writes organizations]
        SML_813[SML-813 Writes org_memberships]
      SUB_1007[SUB-1007 Responses]
        SML_814[SML-814 Success responses]
          NANO_1624[NANO-1624 HTTP 201]
        SML_815[SML-815 Failure branches]
          NANO_2758[NANO-2758 FORBIDDEN 403: During the closed beta, companies ar...]
          NANO_1625[NANO-1625 CONFLICT 409: Organization with slug input.slug alr...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-022 | MAJOR | MOD-059 | api/organizations |  | IMPLEMENTED |  | apps/api/src/organization-routes.ts |  |
| MIN-092 | MINOR | FEAT-022 | Read organizations/:id | GET /api/v1/organizations/:id for anyone (public); durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id) | API-029, TEST-100, TEST-125, TEST-145, TEST-180, TEST-239 ... |
| SUB-325 | SUB | MIN-092 | Access control | Who may call GET /api/v1/organizations/:id: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id) |  |
| NANO-359 | NANO | SUB-325 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id) | ROLE-001 |
| SUB-326 | SUB | MIN-092 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id) |  |
| SUB-327 | SUB | MIN-092 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id) |  |
| SML-201 | SMALL | SUB-327 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id) |  |
| NANO-360 | NANO | SML-201 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id) |  |
| SML-202 | SMALL | SUB-327 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id) |  |
| NANO-361 | NANO | SML-202 | NOT_FOUND 404: Organization with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Organization with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts | ERR-031 |
| MIN-243 | MINOR | FEAT-022 | Submit organizations | POST /api/v1/organizations for any signed-in session; validates CreateOrganizationInputSchema; calls canCreateOrganization; durable (PostgreSQL); writes organizations, org_memberships; responds 201; 2 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/organization-routes.ts (POST /api/v1/organizations) | API-026, TEST-082, TEST-085, TEST-088, TEST-089, TEST-090 ... |
| SUB-1004 | SUB | MIN-243 | Access control | Who may call POST /api/v1/organizations: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations) |  |
| NANO-1615 | NANO | SUB-1004 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations) | ROLE-001 |
| SUB-1005 | SUB | MIN-243 | Request validation | The request is parsed with CreateOrganizationInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations) |  |
| SML-811 | SMALL | SUB-1005 | CreateOrganizationInputSchema | CreateOrganizationInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema) | SCH-014 |
| TNY-382 | TINY | SML-811 | Field name | name (string, required): minimum 2 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.name) |  |
| NANO-1616 | NANO | TNY-382 | name: minimum 2 characters | name minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.name) |  |
| NANO-1617 | NANO | TNY-382 | name: maximum 100 characters | name maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.name) |  |
| TNY-383 | TINY | SML-811 | Field slug | slug (string, required): minimum 2 characters; maximum 50 characters; must match pattern /^[a-z0-9-]+$/ | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.slug) |  |
| NANO-1618 | NANO | TNY-383 | slug: minimum 2 characters | slug minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.slug) |  |
| NANO-1619 | NANO | TNY-383 | slug: maximum 50 characters | slug maximum 50 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.slug) |  |
| NANO-1620 | NANO | TNY-383 | slug: must match pattern /^[a-z0-9-]+$/ | slug must match pattern /^[a-z0-9-]+$/; message "Slug must be lowercase alphanumeric with hyphens". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.slug) |  |
| TNY-384 | TINY | SML-811 | Field website | website (httpUrl(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.website) |  |
| NANO-1621 | NANO | TNY-384 | website: optional | website optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.website) |  |
| TNY-385 | TINY | SML-811 | Field description | description (string, optional): maximum 1000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.description) |  |
| NANO-1622 | NANO | TNY-385 | description: maximum 1000 characters | description maximum 1000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.description) |  |
| NANO-1623 | NANO | TNY-385 | description: optional | description optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateOrganizationInputSchema.description) |  |
| SUB-1301 | SUB | MIN-243 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations) |  |
| SML-1152 | SMALL | SUB-1301 | Rule canCreateOrganization | Calls canCreateOrganization (packages/domain/src/org-roles.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/org-roles.ts (canCreateOrganization) | RULE-332 |
| SUB-1006 | SUB | MIN-243 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations) |  |
| SML-812 | SMALL | SUB-1006 | Writes organizations | Writes table organizations (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (organizations) | DB-004 |
| SML-813 | SMALL | SUB-1006 | Writes org_memberships | Writes table org_memberships (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (org_memberships) | DB-005 |
| SUB-1007 | SUB | MIN-243 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations) |  |
| SML-814 | SMALL | SUB-1007 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations) |  |
| NANO-1624 | NANO | SML-814 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations) |  |
| SML-815 | SMALL | SUB-1007 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations) |  |
| NANO-2758 | NANO | SML-815 | FORBIDDEN 403: During the closed beta, companies are set up by the TalentSphere team. | Throws DomainError(FORBIDDEN) "During the closed beta, companies are set up by the TalentSphere team. Contact support to have your company added." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts | ERR-267 |
| NANO-1625 | NANO | SML-815 | CONFLICT 409: Organization with slug "${input.slug}" already exists. | Throws DomainError(CONFLICT) "Organization with slug "${input.slug}" already exists." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts | ERR-030 |

### FEAT-040 api/organizations/feedback-templates

api/organizations/feedback-templates

```mermaid
mindmap
  root((api/organizations/feedback-templates))
    MIN_094[MIN-094 Read organizations/:orgId/feedback-templates]
      SUB_331[SUB-331 Access control]
        NANO_367[NANO-367 Requires a signed-in session]
      SUB_1295[SUB-1295 Business rules]
        SML_1104[SML-1104 Rule isPlatformAdmin]
      SUB_332[SUB-332 Persistence - PARTIAL]
      SUB_333[SUB-333 Responses]
        SML_205[SML-205 Success responses]
          NANO_369[NANO-369 HTTP 200]
        SML_206[SML-206 Failure branches]
          NANO_370[NANO-370 FORBIDDEN 403: Access to feedback templates is restr...]
    MIN_245[MIN-245 Submit organizations/:orgId/feedback-templates]
      SUB_1013[SUB-1013 Access control]
        NANO_1636[NANO-1636 Requires a signed-in session]
      SUB_1014[SUB-1014 Request validation]
        SML_822[SML-822 CreateFeedbackTemplateInputSchema]
          TNY_388[TNY-388 Field templateName]
            NANO_1638[NANO-1638 templateName: minimum 2 characters]
            NANO_1639[NANO-1639 templateName: maximum 150 characters]
          TNY_389[TNY-389 Field stage]
            NANO_1640[NANO-1640 stage: minimum 2 characters]
            NANO_1641[NANO-1641 stage: maximum 50 characters]
          TNY_390[TNY-390 Field reasonCategory]
            NANO_1642[NANO-1642 reasonCategory: one of: skills_gap, experience_gap,...]
          TNY_391[TNY-391 Field defaultStrengths]
            NANO_1643[NANO-1643 defaultStrengths: maximum 3000 characters]
            NANO_1644[NANO-1644 defaultStrengths: optional]
          TNY_392[TNY-392 Field defaultAreasForImprovement]
            NANO_1645[NANO-1645 defaultAreasForImprovement: maximum 3000 characters]
            NANO_1646[NANO-1646 defaultAreasForImprovement: optional]
          TNY_393[TNY-393 Field defaultActionableAdvice]
            NANO_1647[NANO-1647 defaultActionableAdvice: maximum 3000 characters]
            NANO_1648[NANO-1648 defaultActionableAdvice: optional]
      SUB_1015[SUB-1015 Business rules]
        SML_823[SML-823 Rule createFeedbackTemplate]
        SML_1128[SML-1128 Rule isPlatformAdmin]
      SUB_1016[SUB-1016 Persistence - PARTIAL]
      SUB_1017[SUB-1017 Responses]
        SML_824[SML-824 Success responses]
          NANO_1649[NANO-1649 HTTP 201]
        SML_825[SML-825 Failure branches]
          NANO_1650[NANO-1650 FORBIDDEN 403: Only organization members can config...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-040 | MAJOR | MOD-059 | api/organizations/feedback-templates |  | IMPLEMENTED |  | apps/api/src/application-feedback-routes.ts |  |
| MIN-094 | MINOR | FEAT-040 | Read organizations/:orgId/feedback-templates | GET /api/v1/organizations/:orgId/feedback-templates for any signed-in session; calls isPlatformAdmin; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/application-feedback-routes.ts (GET /api/v1/organizations/:orgId/feedback-templates) | API-056, TEST-089, TEST-169 |
| SUB-331 | SUB | MIN-094 | Access control | Who may call GET /api/v1/organizations/:orgId/feedback-templates: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/organizations/:orgId/feedback-templates) |  |
| NANO-367 | NANO | SUB-331 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/organizations/:orgId/feedback-templates) | ROLE-001 |
| SUB-1295 | SUB | MIN-094 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/organizations/:orgId/feedback-templates) |  |
| SML-1104 | SMALL | SUB-1295 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-332 | SUB | MIN-094 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/organizations/:orgId/feedback-templates) |  |
| SUB-333 | SUB | MIN-094 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/organizations/:orgId/feedback-templates) |  |
| SML-205 | SMALL | SUB-333 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/organizations/:orgId/feedback-templates) |  |
| NANO-369 | NANO | SML-205 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/organizations/:orgId/feedback-templates) |  |
| SML-206 | SMALL | SUB-333 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/organizations/:orgId/feedback-templates) |  |
| NANO-370 | NANO | SML-206 | FORBIDDEN 403: Access to feedback templates is restricted to organization members. | Throws DomainError(FORBIDDEN) "Access to feedback templates is restricted to organization members." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts | ERR-061 |
| MIN-245 | MINOR | FEAT-040 | Submit organizations/:orgId/feedback-templates | POST /api/v1/organizations/:orgId/feedback-templates for any signed-in session; validates CreateFeedbackTemplateInputSchema; calls createFeedbackTemplate, isPlatformAdmin; ephemeral (process memory); responds 201; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/application-feedback-routes.ts (POST /api/v1/organizations/:orgId/feedback-templates) | API-055, TEST-089, TEST-169 |
| SUB-1013 | SUB | MIN-245 | Access control | Who may call POST /api/v1/organizations/:orgId/feedback-templates: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/organizations/:orgId/feedback-templates) |  |
| NANO-1636 | NANO | SUB-1013 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/organizations/:orgId/feedback-templates) | ROLE-001 |
| SUB-1014 | SUB | MIN-245 | Request validation | The request is parsed with CreateFeedbackTemplateInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/organizations/:orgId/feedback-templates) |  |
| SML-822 | SMALL | SUB-1014 | CreateFeedbackTemplateInputSchema | CreateFeedbackTemplateInputSchema: 6 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema) | SCH-085 |
| TNY-388 | TINY | SML-822 | Field templateName | templateName (string, required): minimum 2 characters; maximum 150 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.templateName) |  |
| NANO-1638 | NANO | TNY-388 | templateName: minimum 2 characters | templateName minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.templateName) |  |
| NANO-1639 | NANO | TNY-388 | templateName: maximum 150 characters | templateName maximum 150 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.templateName) |  |
| TNY-389 | TINY | SML-822 | Field stage | stage (string, required): minimum 2 characters; maximum 50 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.stage) |  |
| NANO-1640 | NANO | TNY-389 | stage: minimum 2 characters | stage minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.stage) |  |
| NANO-1641 | NANO | TNY-389 | stage: maximum 50 characters | stage maximum 50 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.stage) |  |
| TNY-390 | TINY | SML-822 | Field reasonCategory | reasonCategory (enum, required): one of: skills_gap, experience_gap, culture_fit, overqualified, position_filled, compensation_mismatch, other | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.reasonCategory) |  |
| NANO-1642 | NANO | TNY-390 | reasonCategory: one of: skills_gap, experience_gap, culture_fit, overqualified, position_filled, compensation_mismatch, other | reasonCategory one of: skills_gap, experience_gap, culture_fit, overqualified, position_filled, compensation_mismatch, other. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.reasonCategory) |  |
| TNY-391 | TINY | SML-822 | Field defaultStrengths | defaultStrengths (string, optional): maximum 3000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.defaultStrengths) |  |
| NANO-1643 | NANO | TNY-391 | defaultStrengths: maximum 3000 characters | defaultStrengths maximum 3000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.defaultStrengths) |  |
| NANO-1644 | NANO | TNY-391 | defaultStrengths: optional | defaultStrengths optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.defaultStrengths) |  |
| TNY-392 | TINY | SML-822 | Field defaultAreasForImprovement | defaultAreasForImprovement (string, optional): maximum 3000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.defaultAreasForImprovement) |  |
| NANO-1645 | NANO | TNY-392 | defaultAreasForImprovement: maximum 3000 characters | defaultAreasForImprovement maximum 3000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.defaultAreasForImprovement) |  |
| NANO-1646 | NANO | TNY-392 | defaultAreasForImprovement: optional | defaultAreasForImprovement optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.defaultAreasForImprovement) |  |
| TNY-393 | TINY | SML-822 | Field defaultActionableAdvice | defaultActionableAdvice (string, optional): maximum 3000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.defaultActionableAdvice) |  |
| NANO-1647 | NANO | TNY-393 | defaultActionableAdvice: maximum 3000 characters | defaultActionableAdvice maximum 3000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.defaultActionableAdvice) |  |
| NANO-1648 | NANO | TNY-393 | defaultActionableAdvice: optional | defaultActionableAdvice optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateFeedbackTemplateInputSchema.defaultActionableAdvice) |  |
| SUB-1015 | SUB | MIN-245 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/organizations/:orgId/feedback-templates) |  |
| SML-823 | SMALL | SUB-1015 | Rule createFeedbackTemplate | Calls createFeedbackTemplate (packages/domain/src/application-feedback.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/application-feedback.ts (createFeedbackTemplate) | RULE-040 |
| SML-1128 | SMALL | SUB-1015 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1016 | SUB | MIN-245 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/organizations/:orgId/feedback-templates) |  |
| SUB-1017 | SUB | MIN-245 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/organizations/:orgId/feedback-templates) |  |
| SML-824 | SMALL | SUB-1017 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/organizations/:orgId/feedback-templates) |  |
| NANO-1649 | NANO | SML-824 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/organizations/:orgId/feedback-templates) |  |
| SML-825 | SMALL | SUB-1017 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/organizations/:orgId/feedback-templates) |  |
| NANO-1650 | NANO | SML-825 | FORBIDDEN 403: Only organization members can configure feedback templates (BR-224). | Throws DomainError(FORBIDDEN) "Only organization members can configure feedback templates (BR-224)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts | ERR-060 |

### FEAT-024 api/organizations/jobs

api/organizations/jobs

```mermaid
mindmap
  root((api/organizations/jobs))
    MIN_093[MIN-093 Read organizations/:id/jobs]
      SUB_328[SUB-328 Access control]
        NANO_362[NANO-362 Requires a signed-in session]
      SUB_329[SUB-329 Persistence]
      SUB_330[SUB-330 Responses]
        SML_203[SML-203 Success responses]
          NANO_364[NANO-364 HTTP 200]
        SML_204[SML-204 Failure branches]
          NANO_365[NANO-365 NOT_FOUND 404: Organization with ID id not found.]
          NANO_366[NANO-366 FORBIDDEN 403: Only members of this organization can...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-024 | MAJOR | MOD-059 | api/organizations/jobs |  | IMPLEMENTED |  | apps/api/src/organization-routes.ts |  |
| MIN-093 | MINOR | FEAT-024 | Read organizations/:id/jobs | Every posting of an organization, in any status — the hiring team's view. Includes per-job application counts by status for the pipeline overview. GET /api/v1/organizations/:id/jobs for any signed-in session; durable (PostgreSQL); responds 200; 2 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id/jobs) | API-028, TEST-142, TEST-239, TEST-250 |
| SUB-328 | SUB | MIN-093 | Access control | Who may call GET /api/v1/organizations/:id/jobs: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id/jobs) |  |
| NANO-362 | NANO | SUB-328 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id/jobs) | ROLE-001 |
| SUB-329 | SUB | MIN-093 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id/jobs) |  |
| SUB-330 | SUB | MIN-093 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id/jobs) |  |
| SML-203 | SMALL | SUB-330 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id/jobs) |  |
| NANO-364 | NANO | SML-203 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id/jobs) |  |
| SML-204 | SMALL | SUB-330 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/:id/jobs) |  |
| NANO-365 | NANO | SML-204 | NOT_FOUND 404: Organization with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Organization with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts | ERR-031 |
| NANO-366 | NANO | SML-204 | FORBIDDEN 403: Only members of this organization can see its jobs. | Throws DomainError(FORBIDDEN) "Only members of this organization can see its jobs." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts | ERR-032 |

### FEAT-025 api/organizations/members

api/organizations/members

```mermaid
mindmap
  root((api/organizations/members))
    MIN_244[MIN-244 Submit organizations/:id/members]
      SUB_1008[SUB-1008 Access control]
        NANO_1626[NANO-1626 Requires a signed-in session]
      SUB_1009[SUB-1009 Request validation]
        SML_816[SML-816 AddOrganizationMemberInputSchema]
          TNY_386[TNY-386 Field userId]
          TNY_387[TNY-387 Field role]
            NANO_1629[NANO-1629 role: one of: admin, recruiter, hiring_manager, member]
            NANO_1630[NANO-1630 role: default recruiter]
      SUB_1010[SUB-1010 Business rules]
        SML_1127[SML-1127 Rule isPlatformAdmin]
      SUB_1011[SUB-1011 Persistence]
        SML_819[SML-819 Writes org_memberships]
      SUB_1012[SUB-1012 Responses]
        SML_820[SML-820 Success responses]
          NANO_1631[NANO-1631 HTTP 201]
        SML_821[SML-821 Failure branches]
          NANO_1632[NANO-1632 NOT_FOUND 404: Organization with ID id not found.]
          NANO_1633[NANO-1633 FORBIDDEN 403: Only organization owner or admin can...]
          NANO_1634[NANO-1634 NOT_FOUND 404: No account exists for that user id.]
          NANO_1635[NANO-1635 CONFLICT 409: That user is already a member of this...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-025 | MAJOR | MOD-059 | api/organizations/members |  | IMPLEMENTED |  | apps/api/src/organization-routes.ts |  |
| MIN-244 | MINOR | FEAT-025 | Submit organizations/:id/members | POST /api/v1/organizations/:id/members for any signed-in session; validates AddOrganizationMemberInputSchema; calls isPlatformAdmin; durable (PostgreSQL); writes org_memberships; responds 201; 4 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/organization-routes.ts (POST /api/v1/organizations/:id/members) | API-030, TEST-097, TEST-101, TEST-112, TEST-120, TEST-126 ... |
| SUB-1008 | SUB | MIN-244 | Access control | Who may call POST /api/v1/organizations/:id/members: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations/:id/members) |  |
| NANO-1626 | NANO | SUB-1008 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations/:id/members) | ROLE-001 |
| SUB-1009 | SUB | MIN-244 | Request validation | The request is parsed with AddOrganizationMemberInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations/:id/members) |  |
| SML-816 | SMALL | SUB-1009 | AddOrganizationMemberInputSchema | AddOrganizationMemberInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddOrganizationMemberInputSchema) | SCH-015 |
| TNY-386 | TINY | SML-816 | Field userId | userId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddOrganizationMemberInputSchema.userId) |  |
| TNY-387 | TINY | SML-816 | Field role | role (enum, optional): one of: admin, recruiter, hiring_manager, member; default 'recruiter' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddOrganizationMemberInputSchema.role) |  |
| NANO-1629 | NANO | TNY-387 | role: one of: admin, recruiter, hiring_manager, member | role one of: admin, recruiter, hiring_manager, member. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddOrganizationMemberInputSchema.role) |  |
| NANO-1630 | NANO | TNY-387 | role: default 'recruiter' | role default 'recruiter'; message "recruiter". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddOrganizationMemberInputSchema.role) |  |
| SUB-1010 | SUB | MIN-244 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations/:id/members) |  |
| SML-1127 | SMALL | SUB-1010 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1011 | SUB | MIN-244 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations/:id/members) |  |
| SML-819 | SMALL | SUB-1011 | Writes org_memberships | Writes table org_memberships (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (org_memberships) | DB-005 |
| SUB-1012 | SUB | MIN-244 | Responses | Success 201; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations/:id/members) |  |
| SML-820 | SMALL | SUB-1012 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations/:id/members) |  |
| NANO-1631 | NANO | SML-820 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations/:id/members) |  |
| SML-821 | SMALL | SUB-1012 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (POST /api/v1/organizations/:id/members) |  |
| NANO-1632 | NANO | SML-821 | NOT_FOUND 404: Organization with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Organization with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts | ERR-031 |
| NANO-1633 | NANO | SML-821 | FORBIDDEN 403: Only organization owner or admin can add members. | Throws DomainError(FORBIDDEN) "Only organization owner or admin can add members." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts | ERR-033 |
| NANO-1634 | NANO | SML-821 | NOT_FOUND 404: No account exists for that user id. | Throws DomainError(NOT_FOUND) "No account exists for that user id." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts | ERR-034 |
| NANO-1635 | NANO | SML-821 | CONFLICT 409: That user is already a member of this organization. | Throws DomainError(CONFLICT) "That user is already a member of this organization." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts | ERR-035 |

### FEAT-023 api/organizations/mine

api/organizations/mine

```mermaid
mindmap
  root((api/organizations/mine))
    MIN_095[MIN-095 Read organizations/mine]
      SUB_334[SUB-334 Access control]
        NANO_371[NANO-371 Requires a signed-in session]
      SUB_1247[SUB-1247 Business rules]
        SML_1029[SML-1029 Rule orgRoleAllows]
      SUB_335[SUB-335 Persistence]
      SUB_336[SUB-336 Responses]
        SML_207[SML-207 Success responses]
          NANO_372[NANO-372 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-023 | MAJOR | MOD-059 | api/organizations/mine |  | IMPLEMENTED |  | apps/api/src/organization-routes.ts |  |
| MIN-095 | MINOR | FEAT-023 | Read organizations/mine | Organizations the signed-in user belongs to, with their role in each. GET /api/v1/organizations/mine for any signed-in session; calls orgRoleAllows; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/organization-routes.ts (GET /api/v1/organizations/mine) | API-027, TEST-239, TEST-250 |
| SUB-334 | SUB | MIN-095 | Access control | Who may call GET /api/v1/organizations/mine: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/mine) |  |
| NANO-371 | NANO | SUB-334 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/mine) | ROLE-001 |
| SUB-1247 | SUB | MIN-095 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/mine) |  |
| SML-1029 | SMALL | SUB-1247 | Rule orgRoleAllows | Calls orgRoleAllows (packages/domain/src/org-roles.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/org-roles.ts (orgRoleAllows) | RULE-311 |
| SUB-335 | SUB | MIN-095 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/mine) |  |
| SUB-336 | SUB | MIN-095 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/mine) |  |
| SML-207 | SMALL | SUB-336 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/mine) |  |
| NANO-372 | NANO | SML-207 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/organization-routes.ts (GET /api/v1/organizations/mine) |  |

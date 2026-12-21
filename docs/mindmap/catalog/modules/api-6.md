# apps/api modules, part 6 of 6

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

Produced from `master/MASTER_PROJECT_GRAPH.json` at commit `e5c598a` by the former `catalog.py` generator (removed 2026-12-21); maintained by hand since. Back to the [feature catalog](../FEATURE_CATALOG.md). Other parts: [part 1](api-1.md), [part 2](api-2.md), [part 3](api-3.md), [part 4](api-4.md), [part 5](api-5.md).

| Module | ID |
| --- | --- |
| [api/resumes](#apiresumes-mod-078) | MOD-078 |
| [api/salaries](#apisalaries-mod-062) | MOD-062 |
| [api/search](#apisearch-mod-092) | MOD-092 |
| [api/settings](#apisettings-mod-089) | MOD-089 |
| [api/skills](#apiskills-mod-058) | MOD-058 |
| [api/threads](#apithreads-mod-076) | MOD-076 |
| [api/verify](#apiverify-mod-075) | MOD-075 |
| [api/xp](#apixp-mod-070) | MOD-070 |

## api/resumes (MOD-078)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/resumes in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 3, MINOR 7, SUB 29, SMALL 20, TINY 14, NANO 54. **Status:** IMPLEMENTED 124, PARTIALLY_IMPLEMENTED 3, UNKNOWN 1. **Verification:** PATH_LEVEL 112, UNKNOWN 1, VERIFIED 11.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-120 no first-party web caller found; MIN-156 no first-party web caller found; MIN-264 no first-party web caller found; MIN-008 no first-party web caller found; MIN-121 no first-party web caller found.

**Called from (web screens and components):** FEAT-179 Screen /resumes

### Module map (to minor features)

```mermaid
mindmap
  root((api/resumes))
    FEAT_081[FEAT-081 api/resumes - PARTIAL]
      MIN_119[MIN-119 Read resumes - UNKNOWN]
      MIN_120[MIN-120 Read resumes/:id]
      MIN_156[MIN-156 Update resumes/:id]
      MIN_263[MIN-263 Submit resumes]
    FEAT_082[FEAT-082 api/resumes/export]
      MIN_264[MIN-264 Submit resumes/:id/export]
    FEAT_083[FEAT-083 api/resumes/exports]
      MIN_008[MIN-008 Delete resumes/exports/:exportId]
      MIN_121[MIN-121 Read resumes/:id/exports]
```

### FEAT-081 api/resumes

api/resumes

```mermaid
mindmap
  root((api/resumes))
    MIN_119[MIN-119 Read resumes - UNKNOWN]
      SUB_424[SUB-424 Access control]
        NANO_512[NANO-512 Requires a signed-in session]
      SUB_425[SUB-425 Persistence]
      SUB_426[SUB-426 Responses]
        SML_274[SML-274 Success responses]
          NANO_513[NANO-513 HTTP 200]
    MIN_120[MIN-120 Read resumes/:id]
      SUB_427[SUB-427 Access control]
        NANO_514[NANO-514 Requires a signed-in session]
      SUB_428[SUB-428 Persistence]
      SUB_429[SUB-429 Responses]
        SML_275[SML-275 Success responses]
          NANO_515[NANO-515 HTTP 200]
        SML_276[SML-276 Failure branches]
          NANO_516[NANO-516 NOT_FOUND 404: Resume with ID id not found.]
          NANO_2790[NANO-2790 NOT_FOUND 404: Resume with ID id not found.]
    MIN_156[MIN-156 Update resumes/:id]
      SUB_575[SUB-575 Access control]
        NANO_722[NANO-722 Requires a signed-in session]
      SUB_576[SUB-576 Request validation]
        SML_390[SML-390 UpdateResumeInputSchema]
      SUB_577[SUB-577 Business rules]
        SML_391[SML-391 Rule updateResumeEntity]
      SUB_578[SUB-578 Persistence]
      SUB_579[SUB-579 Responses]
        SML_392[SML-392 Success responses]
          NANO_723[NANO-723 HTTP 200]
        SML_393[SML-393 Failure branches]
          NANO_724[NANO-724 NOT_FOUND 404: Resume with ID id not found.]
          NANO_2757[NANO-2757 NOT_FOUND 404: Resume with ID id not found.]
          NANO_2792[NANO-2792 NOT_FOUND 404: Resume with ID id not found.]
    MIN_263[MIN-263 Submit resumes]
      SUB_1103[SUB-1103 Access control]
        NANO_1875[NANO-1875 Requires a signed-in session]
      SUB_1104[SUB-1104 Request validation]
        SML_900[SML-900 CreateResumeInputSchema]
          TNY_471[TNY-471 Field title]
            NANO_1876[NANO-1876 title: minimum 1 characters]
            NANO_1877[NANO-1877 title: maximum 255 characters]
            NANO_1878[NANO-1878 title: optional]
          TNY_472[TNY-472 Field template]
            NANO_1879[NANO-1879 template: one of: modern, minimal, executive, techn...]
            NANO_1880[NANO-1880 template: default modern]
          TNY_473[TNY-473 Field headline]
            NANO_1881[NANO-1881 headline: maximum 255 characters]
            NANO_1882[NANO-1882 headline: optional]
          TNY_474[TNY-474 Field summary]
            NANO_1883[NANO-1883 summary: maximum 5000 characters]
            NANO_1884[NANO-1884 summary: optional]
          TNY_475[TNY-475 Field contactEmail]
            NANO_1885[NANO-1885 contactEmail: must be an email address]
            NANO_2761[NANO-2761 contactEmail: maximum 255 characters]
            NANO_2762[NANO-2762 contactEmail: optional]
          TNY_476[TNY-476 Field contactPhone]
            NANO_1887[NANO-1887 contactPhone: maximum 64 characters]
            NANO_1888[NANO-1888 contactPhone: optional]
          TNY_477[TNY-477 Field location]
            NANO_1889[NANO-1889 location: maximum 255 characters]
            NANO_1890[NANO-1890 location: optional]
          TNY_478[TNY-478 Field websiteUrl]
            NANO_1891[NANO-1891 websiteUrl: optional]
          TNY_479[TNY-479 Field experience]
            NANO_1892[NANO-1892 experience: list of ResumeExperienceSchema]
            NANO_1893[NANO-1893 experience: default]
          TNY_480[TNY-480 Field education]
            NANO_1894[NANO-1894 education: list of ResumeEducationSchema]
            NANO_1895[NANO-1895 education: default]
          TNY_481[TNY-481 Field skills]
            NANO_1896[NANO-1896 skills: list of ResumeSkillItemSchema]
            NANO_1897[NANO-1897 skills: default]
          TNY_482[TNY-482 Field evidenceIds]
            NANO_1898[NANO-1898 evidenceIds: list of guid]
            NANO_1899[NANO-1899 evidenceIds: default]
          TNY_483[TNY-483 Field isPrimary]
            NANO_1900[NANO-1900 isPrimary: default false]
      SUB_1105[SUB-1105 Business rules]
        SML_901[SML-901 Rule createResumeEntity]
      SUB_1106[SUB-1106 Persistence]
      SUB_1107[SUB-1107 Responses]
        SML_902[SML-902 Success responses]
          NANO_1901[NANO-1901 HTTP 201]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-081 | MAJOR | MOD-078 | api/resumes |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/resume-routes.ts |  |
| MIN-119 | MINOR | FEAT-081 | Read resumes | GET /api/v1/resumes for any signed-in session; durable (PostgreSQL); responds 200. | UNKNOWN | VERIFIED | apps/api/src/resume-routes.ts (GET /api/v1/resumes) | API-128, TEST-123, TEST-141, TEST-162, TEST-199, TEST-200 ... |
| SUB-424 | SUB | MIN-119 | Access control | Who may call GET /api/v1/resumes: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes) |  |
| NANO-512 | NANO | SUB-424 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes) | ROLE-001 |
| SUB-425 | SUB | MIN-119 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes) |  |
| SUB-426 | SUB | MIN-119 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes) |  |
| SML-274 | SMALL | SUB-426 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes) |  |
| NANO-513 | NANO | SML-274 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes) |  |
| MIN-120 | MINOR | FEAT-081 | Read resumes/:id | GET /api/v1/resumes/:id for any signed-in session; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id) | API-129, TEST-123, TEST-141, TEST-272, TEST-291 |
| SUB-427 | SUB | MIN-120 | Access control | Who may call GET /api/v1/resumes/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id) |  |
| NANO-514 | NANO | SUB-427 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id) | ROLE-001 |
| SUB-428 | SUB | MIN-120 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id) |  |
| SUB-429 | SUB | MIN-120 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id) |  |
| SML-275 | SMALL | SUB-429 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id) |  |
| NANO-515 | NANO | SML-275 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id) |  |
| SML-276 | SMALL | SUB-429 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id) |  |
| NANO-516 | NANO | SML-276 | NOT_FOUND 404: Resume with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Resume with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-136 |
| NANO-2790 | NANO | SML-276 | NOT_FOUND 404: Resume with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Resume with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-136 |
| MIN-156 | MINOR | FEAT-081 | Update resumes/:id | PATCH /api/v1/resumes/:id for any signed-in session; validates UpdateResumeInputSchema; calls updateResumeEntity; durable (PostgreSQL); responds 200; 3 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/resume-routes.ts (PATCH /api/v1/resumes/:id) | API-130, TEST-123, TEST-141, TEST-272, TEST-291 |
| SUB-575 | SUB | MIN-156 | Access control | Who may call PATCH /api/v1/resumes/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (PATCH /api/v1/resumes/:id) |  |
| NANO-722 | NANO | SUB-575 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (PATCH /api/v1/resumes/:id) | ROLE-001 |
| SUB-576 | SUB | MIN-156 | Request validation | The request is parsed with UpdateResumeInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (PATCH /api/v1/resumes/:id) |  |
| SML-390 | SMALL | SUB-576 | UpdateResumeInputSchema | UpdateResumeInputSchema = partialWithoutDefaults(CreateResumeInputSchema) (not a plain object; fields not decomposed) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateResumeInputSchema) | SCH-037 |
| SUB-577 | SUB | MIN-156 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (PATCH /api/v1/resumes/:id) |  |
| SML-391 | SMALL | SUB-577 | Rule updateResumeEntity | Calls updateResumeEntity (packages/domain/src/resumes.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/resumes.ts (updateResumeEntity) | RULE-188 |
| SUB-578 | SUB | MIN-156 | Persistence | Durable: writes go through the PostgreSQL store; store calls resumes.save. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (PATCH /api/v1/resumes/:id) |  |
| SUB-579 | SUB | MIN-156 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (PATCH /api/v1/resumes/:id) |  |
| SML-392 | SMALL | SUB-579 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (PATCH /api/v1/resumes/:id) |  |
| NANO-723 | NANO | SML-392 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (PATCH /api/v1/resumes/:id) |  |
| SML-393 | SMALL | SUB-579 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (PATCH /api/v1/resumes/:id) |  |
| NANO-724 | NANO | SML-393 | NOT_FOUND 404: Resume with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Resume with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-136 |
| NANO-2757 | NANO | SML-393 | NOT_FOUND 404: Resume with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Resume with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-136 |
| NANO-2792 | NANO | SML-393 | NOT_FOUND 404: Resume with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Resume with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-136 |
| MIN-263 | MINOR | FEAT-081 | Submit resumes | POST /api/v1/resumes for any signed-in session; validates CreateResumeInputSchema; calls createResumeEntity; durable (PostgreSQL); responds 201. | IMPLEMENTED | VERIFIED | apps/api/src/resume-routes.ts (POST /api/v1/resumes) | API-127, TEST-123, TEST-126, TEST-141, TEST-206, TEST-224 ... |
| SUB-1103 | SUB | MIN-263 | Access control | Who may call POST /api/v1/resumes: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes) |  |
| NANO-1875 | NANO | SUB-1103 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes) | ROLE-001 |
| SUB-1104 | SUB | MIN-263 | Request validation | The request is parsed with CreateResumeInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes) |  |
| SML-900 | SMALL | SUB-1104 | CreateResumeInputSchema | CreateResumeInputSchema: 13 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema) | SCH-036 |
| TNY-471 | TINY | SML-900 | Field title | title (string, optional): minimum 1 characters; maximum 255 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.title) |  |
| NANO-1876 | NANO | TNY-471 | title: minimum 1 characters | title minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.title) |  |
| NANO-1877 | NANO | TNY-471 | title: maximum 255 characters | title maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.title) |  |
| NANO-1878 | NANO | TNY-471 | title: optional | title optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.title) |  |
| TNY-472 | TINY | SML-900 | Field template | template (enum, optional): one of: modern, minimal, executive, technical; default 'modern' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.template) |  |
| NANO-1879 | NANO | TNY-472 | template: one of: modern, minimal, executive, technical | template one of: modern, minimal, executive, technical. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.template) |  |
| NANO-1880 | NANO | TNY-472 | template: default 'modern' | template default 'modern'; message "modern". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.template) |  |
| TNY-473 | TINY | SML-900 | Field headline | headline (string, optional): maximum 255 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.headline) |  |
| NANO-1881 | NANO | TNY-473 | headline: maximum 255 characters | headline maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.headline) |  |
| NANO-1882 | NANO | TNY-473 | headline: optional | headline optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.headline) |  |
| TNY-474 | TINY | SML-900 | Field summary | summary (string, optional): maximum 5000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.summary) |  |
| NANO-1883 | NANO | TNY-474 | summary: maximum 5000 characters | summary maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.summary) |  |
| NANO-1884 | NANO | TNY-474 | summary: optional | summary optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.summary) |  |
| TNY-475 | TINY | SML-900 | Field contactEmail | contactEmail (string, optional): must be an email address; maximum 255 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.contactEmail) |  |
| NANO-1885 | NANO | TNY-475 | contactEmail: must be an email address | contactEmail must be an email address. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.contactEmail) |  |
| NANO-2761 | NANO | TNY-475 | contactEmail: maximum 255 characters | contactEmail maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.contactEmail) |  |
| NANO-2762 | NANO | TNY-475 | contactEmail: optional | contactEmail optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.contactEmail) |  |
| TNY-476 | TINY | SML-900 | Field contactPhone | contactPhone (string, optional): maximum 64 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.contactPhone) |  |
| NANO-1887 | NANO | TNY-476 | contactPhone: maximum 64 characters | contactPhone maximum 64 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.contactPhone) |  |
| NANO-1888 | NANO | TNY-476 | contactPhone: optional | contactPhone optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.contactPhone) |  |
| TNY-477 | TINY | SML-900 | Field location | location (string, optional): maximum 255 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.location) |  |
| NANO-1889 | NANO | TNY-477 | location: maximum 255 characters | location maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.location) |  |
| NANO-1890 | NANO | TNY-477 | location: optional | location optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.location) |  |
| TNY-478 | TINY | SML-900 | Field websiteUrl | websiteUrl (httpUrl(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.websiteUrl) |  |
| NANO-1891 | NANO | TNY-478 | websiteUrl: optional | websiteUrl optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.websiteUrl) |  |
| TNY-479 | TINY | SML-900 | Field experience | experience (array, optional): list of ResumeExperienceSchema; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.experience) |  |
| NANO-1892 | NANO | TNY-479 | experience: list of ResumeExperienceSchema | experience list of ResumeExperienceSchema. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.experience) |  |
| NANO-1893 | NANO | TNY-479 | experience: default [] | experience default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.experience) |  |
| TNY-480 | TINY | SML-900 | Field education | education (array, optional): list of ResumeEducationSchema; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.education) |  |
| NANO-1894 | NANO | TNY-480 | education: list of ResumeEducationSchema | education list of ResumeEducationSchema. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.education) |  |
| NANO-1895 | NANO | TNY-480 | education: default [] | education default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.education) |  |
| TNY-481 | TINY | SML-900 | Field skills | skills (array, optional): list of ResumeSkillItemSchema; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.skills) |  |
| NANO-1896 | NANO | TNY-481 | skills: list of ResumeSkillItemSchema | skills list of ResumeSkillItemSchema. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.skills) |  |
| NANO-1897 | NANO | TNY-481 | skills: default [] | skills default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.skills) |  |
| TNY-482 | TINY | SML-900 | Field evidenceIds | evidenceIds (array, optional): list of guid; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.evidenceIds) |  |
| NANO-1898 | NANO | TNY-482 | evidenceIds: list of guid | evidenceIds list of guid. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.evidenceIds) |  |
| NANO-1899 | NANO | TNY-482 | evidenceIds: default [] | evidenceIds default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.evidenceIds) |  |
| TNY-483 | TINY | SML-900 | Field isPrimary | isPrimary (boolean, optional): default false | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.isPrimary) |  |
| NANO-1900 | NANO | TNY-483 | isPrimary: default false | isPrimary default false. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateResumeInputSchema.isPrimary) |  |
| SUB-1105 | SUB | MIN-263 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes) |  |
| SML-901 | SMALL | SUB-1105 | Rule createResumeEntity | Calls createResumeEntity (packages/domain/src/resumes.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/resumes.ts (createResumeEntity) | RULE-187 |
| SUB-1106 | SUB | MIN-263 | Persistence | Durable: writes go through the PostgreSQL store; store calls resumes.save. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes) |  |
| SUB-1107 | SUB | MIN-263 | Responses | Success 201; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes) |  |
| SML-902 | SMALL | SUB-1107 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes) |  |
| NANO-1901 | NANO | SML-902 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes) |  |

### FEAT-082 api/resumes/export

api/resumes/export

```mermaid
mindmap
  root((api/resumes/export))
    MIN_264[MIN-264 Submit resumes/:id/export]
      SUB_1108[SUB-1108 Access control]
        NANO_1902[NANO-1902 Requires a signed-in session]
      SUB_1109[SUB-1109 Request validation]
        SML_903[SML-903 ExportResumeInputSchema]
          TNY_484[TNY-484 Field format]
            NANO_1903[NANO-1903 format: one of: json, markdown, html, pdf]
            NANO_1904[NANO-1904 format: default markdown]
      SUB_1110[SUB-1110 Business rules]
        SML_904[SML-904 Rule createResumeExport]
      SUB_1111[SUB-1111 Persistence]
      SUB_1112[SUB-1112 Background work]
        SML_905[SML-905 Enqueue resume.exported - PARTIAL]
      SUB_1113[SUB-1113 Responses]
        SML_906[SML-906 Success responses]
          NANO_1905[NANO-1905 HTTP 201]
        SML_907[SML-907 Failure branches]
          NANO_1906[NANO-1906 NOT_FOUND 404: Resume with ID id not found.]
          NANO_2812[NANO-2812 NOT_FOUND 404: Resume with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-082 | MAJOR | MOD-078 | api/resumes/export |  | IMPLEMENTED |  | apps/api/src/resume-routes.ts |  |
| MIN-264 | MINOR | FEAT-082 | Submit resumes/:id/export | POST /api/v1/resumes/:id/export for any signed-in session; validates ExportResumeInputSchema; calls createResumeExport; durable (PostgreSQL); responds 201; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/resume-routes.ts (POST /api/v1/resumes/:id/export) | API-131, TEST-123, TEST-206, TEST-272, TEST-278, TEST-295 |
| SUB-1108 | SUB | MIN-264 | Access control | Who may call POST /api/v1/resumes/:id/export: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes/:id/export) |  |
| NANO-1902 | NANO | SUB-1108 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes/:id/export) | ROLE-001 |
| SUB-1109 | SUB | MIN-264 | Request validation | The request is parsed with ExportResumeInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes/:id/export) |  |
| SML-903 | SMALL | SUB-1109 | ExportResumeInputSchema | ExportResumeInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExportResumeInputSchema) | SCH-038 |
| TNY-484 | TINY | SML-903 | Field format | format (enum, optional): one of: json, markdown, html, pdf; default 'markdown' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExportResumeInputSchema.format) |  |
| NANO-1903 | NANO | TNY-484 | format: one of: json, markdown, html, pdf | format one of: json, markdown, html, pdf. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExportResumeInputSchema.format) |  |
| NANO-1904 | NANO | TNY-484 | format: default 'markdown' | format default 'markdown'; message "markdown". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExportResumeInputSchema.format) |  |
| SUB-1110 | SUB | MIN-264 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes/:id/export) |  |
| SML-904 | SMALL | SUB-1110 | Rule createResumeExport | Calls createResumeExport (packages/domain/src/resumes.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/resumes.ts (createResumeExport) | RULE-190 |
| SUB-1111 | SUB | MIN-264 | Persistence | Durable: writes go through the PostgreSQL store; store calls resumes.saveExport. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes/:id/export) |  |
| SUB-1112 | SUB | MIN-264 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes/:id/export) |  |
| SML-905 | SMALL | SUB-1112 | Enqueue resume.exported | Dispatches job:resume.exported; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-039 |
| SUB-1113 | SUB | MIN-264 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes/:id/export) |  |
| SML-906 | SMALL | SUB-1113 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes/:id/export) |  |
| NANO-1905 | NANO | SML-906 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes/:id/export) |  |
| SML-907 | SMALL | SUB-1113 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (POST /api/v1/resumes/:id/export) |  |
| NANO-1906 | NANO | SML-907 | NOT_FOUND 404: Resume with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Resume with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-136 |
| NANO-2812 | NANO | SML-907 | NOT_FOUND 404: Resume with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Resume with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-136 |

### FEAT-083 api/resumes/exports

api/resumes/exports

```mermaid
mindmap
  root((api/resumes/exports))
    MIN_008[MIN-008 Delete resumes/exports/:exportId]
      SUB_025[SUB-025 Access control]
        NANO_028[NANO-028 Requires a signed-in session]
      SUB_026[SUB-026 Business rules]
        SML_019[SML-019 Rule softDeleteResumeExport]
      SUB_027[SUB-027 Persistence]
      SUB_028[SUB-028 Responses]
        SML_020[SML-020 Success responses]
          NANO_029[NANO-029 HTTP 200]
        SML_021[SML-021 Failure branches]
          NANO_030[NANO-030 NOT_FOUND 404: Resume export with ID exportId not fo...]
          NANO_2751[NANO-2751 NOT_FOUND 404: Resume export with ID exportId not f...]
          NANO_2786[NANO-2786 NOT_FOUND 404: Resume export with ID exportId not f...]
    MIN_121[MIN-121 Read resumes/:id/exports]
      SUB_430[SUB-430 Access control]
        NANO_518[NANO-518 Requires a signed-in session]
      SUB_431[SUB-431 Persistence]
      SUB_432[SUB-432 Responses]
        SML_277[SML-277 Success responses]
          NANO_519[NANO-519 HTTP 200]
        SML_278[SML-278 Failure branches]
          NANO_520[NANO-520 NOT_FOUND 404: Resume with ID id not found.]
          NANO_2791[NANO-2791 NOT_FOUND 404: Resume with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-083 | MAJOR | MOD-078 | api/resumes/exports |  | IMPLEMENTED |  | apps/api/src/resume-routes.ts |  |
| MIN-008 | MINOR | FEAT-083 | Delete resumes/exports/:exportId | DELETE /api/v1/resumes/exports/:exportId for any signed-in session; calls softDeleteResumeExport; durable (PostgreSQL); responds 200; 3 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/resume-routes.ts (DELETE /api/v1/resumes/exports/:exportId) | API-133, TEST-123, TEST-206, TEST-272 |
| SUB-025 | SUB | MIN-008 | Access control | Who may call DELETE /api/v1/resumes/exports/:exportId: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (DELETE /api/v1/resumes/exports/:exportId) |  |
| NANO-028 | NANO | SUB-025 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (DELETE /api/v1/resumes/exports/:exportId) | ROLE-001 |
| SUB-026 | SUB | MIN-008 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (DELETE /api/v1/resumes/exports/:exportId) |  |
| SML-019 | SMALL | SUB-026 | Rule softDeleteResumeExport | Calls softDeleteResumeExport (packages/domain/src/resumes.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/resumes.ts (softDeleteResumeExport) | RULE-191 |
| SUB-027 | SUB | MIN-008 | Persistence | Durable: writes go through the PostgreSQL store; store calls resumes.saveExport. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (DELETE /api/v1/resumes/exports/:exportId) |  |
| SUB-028 | SUB | MIN-008 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (DELETE /api/v1/resumes/exports/:exportId) |  |
| SML-020 | SMALL | SUB-028 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (DELETE /api/v1/resumes/exports/:exportId) |  |
| NANO-029 | NANO | SML-020 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (DELETE /api/v1/resumes/exports/:exportId) |  |
| SML-021 | SMALL | SUB-028 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (DELETE /api/v1/resumes/exports/:exportId) |  |
| NANO-030 | NANO | SML-021 | NOT_FOUND 404: Resume export with ID "${exportId}" not found. | Throws DomainError(NOT_FOUND) "Resume export with ID "${exportId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-137 |
| NANO-2751 | NANO | SML-021 | NOT_FOUND 404: Resume export with ID "${exportId}" not found. | Throws DomainError(NOT_FOUND) "Resume export with ID "${exportId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-137 |
| NANO-2786 | NANO | SML-021 | NOT_FOUND 404: Resume export with ID "${exportId}" not found. | Throws DomainError(NOT_FOUND) "Resume export with ID "${exportId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-137 |
| MIN-121 | MINOR | FEAT-083 | Read resumes/:id/exports | GET /api/v1/resumes/:id/exports for any signed-in session; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id/exports) | API-132, TEST-123, TEST-206, TEST-272 |
| SUB-430 | SUB | MIN-121 | Access control | Who may call GET /api/v1/resumes/:id/exports: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id/exports) |  |
| NANO-518 | NANO | SUB-430 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id/exports) | ROLE-001 |
| SUB-431 | SUB | MIN-121 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id/exports) |  |
| SUB-432 | SUB | MIN-121 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id/exports) |  |
| SML-277 | SMALL | SUB-432 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id/exports) |  |
| NANO-519 | NANO | SML-277 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id/exports) |  |
| SML-278 | SMALL | SUB-432 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts (GET /api/v1/resumes/:id/exports) |  |
| NANO-520 | NANO | SML-278 | NOT_FOUND 404: Resume with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Resume with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-136 |
| NANO-2791 | NANO | SML-278 | NOT_FOUND 404: Resume with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Resume with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/resume-routes.ts | ERR-136 |


## api/salaries (MOD-062)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/salaries in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 3, MINOR 5, SUB 21, SMALL 13, TINY 20, NANO 54. **Status:** IMPLEMENTED 114, PARTIALLY_IMPLEMENTED 2, UNKNOWN 1. **Verification:** PATH_LEVEL 103, VERIFIED 10.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-122 no first-party web caller found; MIN-123 no first-party web caller found; MIN-009 no first-party web caller found; MIN-124 no first-party web caller found; MIN-265 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/salaries))
    FEAT_032[FEAT-032 api/salaries/benchmarks]
      MIN_122[MIN-122 Read salaries/benchmarks]
    FEAT_033[FEAT-033 api/salaries/company]
      MIN_123[MIN-123 Read salaries/company/:companyName]
    FEAT_031[FEAT-031 api/salaries/reports - PARTIAL]
      MIN_009[MIN-009 Delete salaries/reports/:id]
      MIN_124[MIN-124 Read salaries/reports/my - UNKNOWN]
      MIN_265[MIN-265 Submit salaries/reports]
```

### FEAT-032 api/salaries/benchmarks

api/salaries/benchmarks

```mermaid
mindmap
  root((api/salaries/benchmarks))
    MIN_122[MIN-122 Read salaries/benchmarks]
      SUB_433[SUB-433 Access control]
        NANO_522[NANO-522 Open to anonymous callers]
      SUB_434[SUB-434 Request validation]
        SML_279[SML-279 SalaryBenchmarkQuerySchema]
          TNY_047[TNY-047 Field role]
            NANO_523[NANO-523 role: optional]
          TNY_048[TNY-048 Field level]
            NANO_524[NANO-524 level: one of: entry, mid, senior, lead, principal,...]
            NANO_525[NANO-525 level: optional]
          TNY_049[TNY-049 Field location]
            NANO_526[NANO-526 location: optional]
          TNY_050[TNY-050 Field currency]
            NANO_527[NANO-527 currency: exact length 3 characters]
            NANO_528[NANO-528 currency: default USD]
          TNY_051[TNY-051 Field minCohortSize]
            NANO_529[NANO-529 minCohortSize: must be an integer]
            NANO_530[NANO-530 minCohortSize: minimum 1]
            NANO_531[NANO-531 minCohortSize: maximum 20]
            NANO_532[NANO-532 minCohortSize: default 5]
      SUB_435[SUB-435 Business rules]
        SML_280[SML-280 Rule querySalaryBenchmark]
      SUB_436[SUB-436 Persistence]
      SUB_437[SUB-437 Responses]
        SML_281[SML-281 Success responses]
          NANO_533[NANO-533 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-032 | MAJOR | MOD-062 | api/salaries/benchmarks |  | IMPLEMENTED |  | apps/api/src/salary-routes.ts |  |
| MIN-122 | MINOR | FEAT-032 | Read salaries/benchmarks | GET /api/v1/salaries/benchmarks for anyone (public); validates SalaryBenchmarkQuerySchema; calls querySalaryBenchmark; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/salary-routes.ts (GET /api/v1/salaries/benchmarks) | API-045, TEST-101, TEST-127, TEST-145, TEST-207, TEST-297 |
| SUB-433 | SUB | MIN-122 | Access control | Who may call GET /api/v1/salaries/benchmarks: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/benchmarks) |  |
| NANO-522 | NANO | SUB-433 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/benchmarks) | ROLE-001 |
| SUB-434 | SUB | MIN-122 | Request validation | The request is parsed with SalaryBenchmarkQuerySchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/benchmarks) |  |
| SML-279 | SMALL | SUB-434 | SalaryBenchmarkQuerySchema | SalaryBenchmarkQuerySchema: 5 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema) | SCH-083 |
| TNY-047 | TINY | SML-279 | Field role | role (string, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.role) |  |
| NANO-523 | NANO | TNY-047 | role: optional | role optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.role) |  |
| TNY-048 | TINY | SML-279 | Field level | level (enum, optional): one of: entry, mid, senior, lead, principal, director, executive; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.level) |  |
| NANO-524 | NANO | TNY-048 | level: one of: entry, mid, senior, lead, principal, director, executive | level one of: entry, mid, senior, lead, principal, director, executive. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.level) |  |
| NANO-525 | NANO | TNY-048 | level: optional | level optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.level) |  |
| TNY-049 | TINY | SML-279 | Field location | location (string, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.location) |  |
| NANO-526 | NANO | TNY-049 | location: optional | location optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.location) |  |
| TNY-050 | TINY | SML-279 | Field currency | currency (string, optional): exact length 3 characters; default 'USD' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.currency) |  |
| NANO-527 | NANO | TNY-050 | currency: exact length 3 characters | currency exact length 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.currency) |  |
| NANO-528 | NANO | TNY-050 | currency: default 'USD' | currency default 'USD'; message "USD". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.currency) |  |
| TNY-051 | TINY | SML-279 | Field minCohortSize | minCohortSize (number, optional): must be an integer; minimum 1; maximum 20; default 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.minCohortSize) |  |
| NANO-529 | NANO | TNY-051 | minCohortSize: must be an integer | minCohortSize must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.minCohortSize) |  |
| NANO-530 | NANO | TNY-051 | minCohortSize: minimum 1 | minCohortSize minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.minCohortSize) |  |
| NANO-531 | NANO | TNY-051 | minCohortSize: maximum 20 | minCohortSize maximum 20. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.minCohortSize) |  |
| NANO-532 | NANO | TNY-051 | minCohortSize: default 5 | minCohortSize default 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SalaryBenchmarkQuerySchema.minCohortSize) |  |
| SUB-435 | SUB | MIN-122 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/benchmarks) |  |
| SML-280 | SMALL | SUB-435 | Rule querySalaryBenchmark | Calls querySalaryBenchmark (packages/domain/src/salary-intelligence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/salary-intelligence.ts (querySalaryBenchmark) | RULE-197 |
| SUB-436 | SUB | MIN-122 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/benchmarks) |  |
| SUB-437 | SUB | MIN-122 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/benchmarks) |  |
| SML-281 | SMALL | SUB-437 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/benchmarks) |  |
| NANO-533 | NANO | SML-281 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/benchmarks) |  |

### FEAT-033 api/salaries/company

api/salaries/company

```mermaid
mindmap
  root((api/salaries/company))
    MIN_123[MIN-123 Read salaries/company/:companyName]
      SUB_438[SUB-438 Access control]
        NANO_534[NANO-534 Open to anonymous callers]
      SUB_439[SUB-439 Business rules]
        SML_282[SML-282 Rule queryCompanySalarySummary]
      SUB_440[SUB-440 Persistence]
      SUB_441[SUB-441 Responses]
        SML_283[SML-283 Success responses]
          NANO_535[NANO-535 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-033 | MAJOR | MOD-062 | api/salaries/company |  | IMPLEMENTED |  | apps/api/src/salary-routes.ts |  |
| MIN-123 | MINOR | FEAT-033 | Read salaries/company/:companyName | GET /api/v1/salaries/company/:companyName for anyone (public); calls queryCompanySalarySummary; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/salary-routes.ts (GET /api/v1/salaries/company/:companyName) | API-046, TEST-127, TEST-145, TEST-207 |
| SUB-438 | SUB | MIN-123 | Access control | Who may call GET /api/v1/salaries/company/:companyName: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/company/:companyName) |  |
| NANO-534 | NANO | SUB-438 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/company/:companyName) | ROLE-001 |
| SUB-439 | SUB | MIN-123 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/company/:companyName) |  |
| SML-282 | SMALL | SUB-439 | Rule queryCompanySalarySummary | Calls queryCompanySalarySummary (packages/domain/src/salary-intelligence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/salary-intelligence.ts (queryCompanySalarySummary) | RULE-198 |
| SUB-440 | SUB | MIN-123 | Persistence | Durable: writes go through the PostgreSQL store; store calls salaries.eraseUser. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/company/:companyName) |  |
| SUB-441 | SUB | MIN-123 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/company/:companyName) |  |
| SML-283 | SMALL | SUB-441 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/company/:companyName) |  |
| NANO-535 | NANO | SML-283 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/company/:companyName) |  |

### FEAT-031 api/salaries/reports

api/salaries/reports

```mermaid
mindmap
  root((api/salaries/reports))
    MIN_009[MIN-009 Delete salaries/reports/:id]
      SUB_029[SUB-029 Access control]
        NANO_032[NANO-032 Requires a signed-in session]
      SUB_030[SUB-030 Business rules]
        SML_022[SML-022 Rule withdrawSalaryReport]
      SUB_031[SUB-031 Persistence]
      SUB_032[SUB-032 Responses]
        SML_023[SML-023 Success responses]
          NANO_033[NANO-033 HTTP 200]
        SML_024[SML-024 Failure branches]
          NANO_034[NANO-034 NOT_FOUND 404: Salary report with ID id not found.]
          NANO_2787[NANO-2787 NOT_FOUND 404: Salary report with ID id not found.]
    MIN_124[MIN-124 Read salaries/reports/my - UNKNOWN]
      SUB_442[SUB-442 Access control]
        NANO_536[NANO-536 Requires a signed-in session]
      SUB_443[SUB-443 Persistence]
      SUB_444[SUB-444 Responses]
        SML_284[SML-284 Success responses]
          NANO_537[NANO-537 HTTP 200]
    MIN_265[MIN-265 Submit salaries/reports]
      SUB_1114[SUB-1114 Access control]
        NANO_1908[NANO-1908 Requires a signed-in session]
      SUB_1115[SUB-1115 Request validation]
        SML_908[SML-908 SubmitSalaryReportInputSchema]
          TNY_485[TNY-485 Field jobTitle]
            NANO_1909[NANO-1909 jobTitle: minimum 2 characters]
            NANO_1910[NANO-1910 jobTitle: maximum 255 characters]
          TNY_486[TNY-486 Field standardizedRole]
            NANO_1911[NANO-1911 standardizedRole: minimum 2 characters]
            NANO_1912[NANO-1912 standardizedRole: maximum 100 characters]
          TNY_487[TNY-487 Field seniorityLevel]
            NANO_1913[NANO-1913 seniorityLevel: one of: entry, mid, senior, lead, p...]
          TNY_488[TNY-488 Field location]
            NANO_1914[NANO-1914 location: minimum 2 characters]
            NANO_1915[NANO-1915 location: maximum 255 characters]
          TNY_489[TNY-489 Field countryCode]
            NANO_1916[NANO-1916 countryCode: exact length 2 characters]
            NANO_1917[NANO-1917 countryCode: default US]
          TNY_490[TNY-490 Field workMode]
            NANO_1918[NANO-1918 workMode: one of: remote, hybrid, onsite]
            NANO_1919[NANO-1919 workMode: optional]
          TNY_491[TNY-491 Field currency]
            NANO_1920[NANO-1920 currency: exact length 3 characters]
            NANO_1921[NANO-1921 currency: default USD]
          TNY_492[TNY-492 Field baseSalaryMinor]
            NANO_1922[NANO-1922 baseSalaryMinor: must be an integer]
            NANO_1923[NANO-1923 baseSalaryMinor: must be positive]
          TNY_493[TNY-493 Field bonusMinor]
            NANO_1924[NANO-1924 bonusMinor: must be an integer]
            NANO_1925[NANO-1925 bonusMinor: must be zero or more]
            NANO_1926[NANO-1926 bonusMinor: optional]
          TNY_494[TNY-494 Field equityAnnualMinor]
            NANO_1927[NANO-1927 equityAnnualMinor: must be an integer]
            NANO_1928[NANO-1928 equityAnnualMinor: must be zero or more]
            NANO_1929[NANO-1929 equityAnnualMinor: optional]
          TNY_495[TNY-495 Field yearsOfExperience]
            NANO_1930[NANO-1930 yearsOfExperience: must be zero or more]
          TNY_496[TNY-496 Field companyName]
            NANO_1931[NANO-1931 companyName: maximum 255 characters]
            NANO_1932[NANO-1932 companyName: optional]
          TNY_497[TNY-497 Field companySize]
            NANO_1933[NANO-1933 companySize: one of: seed, early, midsize, enterprise]
            NANO_1934[NANO-1934 companySize: optional]
          TNY_498[TNY-498 Field industry]
            NANO_1935[NANO-1935 industry: maximum 100 characters]
            NANO_1936[NANO-1936 industry: optional]
          TNY_499[TNY-499 Field verificationType]
            NANO_1937[NANO-1937 verificationType: one of: self_reported, employment...]
            NANO_1938[NANO-1938 verificationType: default self_reported]
      SUB_1116[SUB-1116 Business rules]
        SML_909[SML-909 Rule createSalaryReport]
      SUB_1117[SUB-1117 Persistence]
      SUB_1118[SUB-1118 Responses]
        SML_910[SML-910 Success responses]
          NANO_1939[NANO-1939 HTTP 201]
        SML_911[SML-911 Failure branches]
          NANO_2813[NANO-2813 FORBIDDEN 403: This account has been erased.]
          NANO_1940[NANO-1940 RATE_LIMIT_EXCEEDED 429: Daily salary submission li...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-031 | MAJOR | MOD-062 | api/salaries/reports |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/salary-routes.ts |  |
| MIN-009 | MINOR | FEAT-031 | Delete salaries/reports/:id | DELETE /api/v1/salaries/reports/:id for any signed-in session; calls withdrawSalaryReport; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/salary-routes.ts (DELETE /api/v1/salaries/reports/:id) | API-044, TEST-127, TEST-207, TEST-297 |
| SUB-029 | SUB | MIN-009 | Access control | Who may call DELETE /api/v1/salaries/reports/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (DELETE /api/v1/salaries/reports/:id) |  |
| NANO-032 | NANO | SUB-029 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (DELETE /api/v1/salaries/reports/:id) | ROLE-001 |
| SUB-030 | SUB | MIN-009 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (DELETE /api/v1/salaries/reports/:id) |  |
| SML-022 | SMALL | SUB-030 | Rule withdrawSalaryReport | Calls withdrawSalaryReport (packages/domain/src/salary-intelligence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/salary-intelligence.ts (withdrawSalaryReport) | RULE-195 |
| SUB-031 | SUB | MIN-009 | Persistence | Durable: writes go through the PostgreSQL store; store calls salaries.saveReport. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (DELETE /api/v1/salaries/reports/:id) |  |
| SUB-032 | SUB | MIN-009 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (DELETE /api/v1/salaries/reports/:id) |  |
| SML-023 | SMALL | SUB-032 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (DELETE /api/v1/salaries/reports/:id) |  |
| NANO-033 | NANO | SML-023 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (DELETE /api/v1/salaries/reports/:id) |  |
| SML-024 | SMALL | SUB-032 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (DELETE /api/v1/salaries/reports/:id) |  |
| NANO-034 | NANO | SML-024 | NOT_FOUND 404: Salary report with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Salary report with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts | ERR-046 |
| NANO-2787 | NANO | SML-024 | NOT_FOUND 404: Salary report with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Salary report with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts | ERR-046 |
| MIN-124 | MINOR | FEAT-031 | Read salaries/reports/my | GET /api/v1/salaries/reports/my for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | UNKNOWN | VERIFIED | apps/api/src/salary-routes.ts (GET /api/v1/salaries/reports/my) | API-043, TEST-127, TEST-292, TEST-297 |
| SUB-442 | SUB | MIN-124 | Access control | Who may call GET /api/v1/salaries/reports/my: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/reports/my) |  |
| NANO-536 | NANO | SUB-442 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/reports/my) | ROLE-001 |
| SUB-443 | SUB | MIN-124 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/reports/my) |  |
| SUB-444 | SUB | MIN-124 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/reports/my) |  |
| SML-284 | SMALL | SUB-444 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/reports/my) |  |
| NANO-537 | NANO | SML-284 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (GET /api/v1/salaries/reports/my) |  |
| MIN-265 | MINOR | FEAT-031 | Submit salaries/reports | POST /api/v1/salaries/reports for any signed-in session; validates SubmitSalaryReportInputSchema; calls createSalaryReport; durable (PostgreSQL); responds 201; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/salary-routes.ts (POST /api/v1/salaries/reports) | API-042, TEST-101, TEST-127, TEST-207, TEST-292, TEST-297 |
| SUB-1114 | SUB | MIN-265 | Access control | Who may call POST /api/v1/salaries/reports: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (POST /api/v1/salaries/reports) |  |
| NANO-1908 | NANO | SUB-1114 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (POST /api/v1/salaries/reports) | ROLE-001 |
| SUB-1115 | SUB | MIN-265 | Request validation | The request is parsed with SubmitSalaryReportInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (POST /api/v1/salaries/reports) |  |
| SML-908 | SMALL | SUB-1115 | SubmitSalaryReportInputSchema | SubmitSalaryReportInputSchema: 15 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema) | SCH-082 |
| TNY-485 | TINY | SML-908 | Field jobTitle | jobTitle (string, required): minimum 2 characters; maximum 255 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.jobTitle) |  |
| NANO-1909 | NANO | TNY-485 | jobTitle: minimum 2 characters | jobTitle minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.jobTitle) |  |
| NANO-1910 | NANO | TNY-485 | jobTitle: maximum 255 characters | jobTitle maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.jobTitle) |  |
| TNY-486 | TINY | SML-908 | Field standardizedRole | standardizedRole (string, required): minimum 2 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.standardizedRole) |  |
| NANO-1911 | NANO | TNY-486 | standardizedRole: minimum 2 characters | standardizedRole minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.standardizedRole) |  |
| NANO-1912 | NANO | TNY-486 | standardizedRole: maximum 100 characters | standardizedRole maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.standardizedRole) |  |
| TNY-487 | TINY | SML-908 | Field seniorityLevel | seniorityLevel (enum, required): one of: entry, mid, senior, lead, principal, director, executive | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.seniorityLevel) |  |
| NANO-1913 | NANO | TNY-487 | seniorityLevel: one of: entry, mid, senior, lead, principal, director, executive | seniorityLevel one of: entry, mid, senior, lead, principal, director, executive. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.seniorityLevel) |  |
| TNY-488 | TINY | SML-908 | Field location | location (string, required): minimum 2 characters; maximum 255 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.location) |  |
| NANO-1914 | NANO | TNY-488 | location: minimum 2 characters | location minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.location) |  |
| NANO-1915 | NANO | TNY-488 | location: maximum 255 characters | location maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.location) |  |
| TNY-489 | TINY | SML-908 | Field countryCode | countryCode (string, optional): exact length 2 characters; default 'US' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.countryCode) |  |
| NANO-1916 | NANO | TNY-489 | countryCode: exact length 2 characters | countryCode exact length 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.countryCode) |  |
| NANO-1917 | NANO | TNY-489 | countryCode: default 'US' | countryCode default 'US'. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.countryCode) |  |
| TNY-490 | TINY | SML-908 | Field workMode | workMode (enum, optional): one of: remote, hybrid, onsite; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.workMode) |  |
| NANO-1918 | NANO | TNY-490 | workMode: one of: remote, hybrid, onsite | workMode one of: remote, hybrid, onsite. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.workMode) |  |
| NANO-1919 | NANO | TNY-490 | workMode: optional | workMode optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.workMode) |  |
| TNY-491 | TINY | SML-908 | Field currency | currency (string, optional): exact length 3 characters; default 'USD' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.currency) |  |
| NANO-1920 | NANO | TNY-491 | currency: exact length 3 characters | currency exact length 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.currency) |  |
| NANO-1921 | NANO | TNY-491 | currency: default 'USD' | currency default 'USD'; message "USD". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.currency) |  |
| TNY-492 | TINY | SML-908 | Field baseSalaryMinor | baseSalaryMinor (number, required): must be an integer; must be positive | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.baseSalaryMinor) |  |
| NANO-1922 | NANO | TNY-492 | baseSalaryMinor: must be an integer | baseSalaryMinor must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.baseSalaryMinor) |  |
| NANO-1923 | NANO | TNY-492 | baseSalaryMinor: must be positive | baseSalaryMinor must be positive. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.baseSalaryMinor) |  |
| TNY-493 | TINY | SML-908 | Field bonusMinor | bonusMinor (number, optional): must be an integer; must be zero or more; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.bonusMinor) |  |
| NANO-1924 | NANO | TNY-493 | bonusMinor: must be an integer | bonusMinor must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.bonusMinor) |  |
| NANO-1925 | NANO | TNY-493 | bonusMinor: must be zero or more | bonusMinor must be zero or more. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.bonusMinor) |  |
| NANO-1926 | NANO | TNY-493 | bonusMinor: optional | bonusMinor optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.bonusMinor) |  |
| TNY-494 | TINY | SML-908 | Field equityAnnualMinor | equityAnnualMinor (number, optional): must be an integer; must be zero or more; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.equityAnnualMinor) |  |
| NANO-1927 | NANO | TNY-494 | equityAnnualMinor: must be an integer | equityAnnualMinor must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.equityAnnualMinor) |  |
| NANO-1928 | NANO | TNY-494 | equityAnnualMinor: must be zero or more | equityAnnualMinor must be zero or more. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.equityAnnualMinor) |  |
| NANO-1929 | NANO | TNY-494 | equityAnnualMinor: optional | equityAnnualMinor optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.equityAnnualMinor) |  |
| TNY-495 | TINY | SML-908 | Field yearsOfExperience | yearsOfExperience (number, required): must be zero or more | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.yearsOfExperience) |  |
| NANO-1930 | NANO | TNY-495 | yearsOfExperience: must be zero or more | yearsOfExperience must be zero or more. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.yearsOfExperience) |  |
| TNY-496 | TINY | SML-908 | Field companyName | companyName (string, optional): maximum 255 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.companyName) |  |
| NANO-1931 | NANO | TNY-496 | companyName: maximum 255 characters | companyName maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.companyName) |  |
| NANO-1932 | NANO | TNY-496 | companyName: optional | companyName optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.companyName) |  |
| TNY-497 | TINY | SML-908 | Field companySize | companySize (enum, optional): one of: seed, early, midsize, enterprise; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.companySize) |  |
| NANO-1933 | NANO | TNY-497 | companySize: one of: seed, early, midsize, enterprise | companySize one of: seed, early, midsize, enterprise. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.companySize) |  |
| NANO-1934 | NANO | TNY-497 | companySize: optional | companySize optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.companySize) |  |
| TNY-498 | TINY | SML-908 | Field industry | industry (string, optional): maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.industry) |  |
| NANO-1935 | NANO | TNY-498 | industry: maximum 100 characters | industry maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.industry) |  |
| NANO-1936 | NANO | TNY-498 | industry: optional | industry optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.industry) |  |
| TNY-499 | TINY | SML-908 | Field verificationType | verificationType (enum, optional): one of: self_reported, employment_verified; default 'self_reported' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.verificationType) |  |
| NANO-1937 | NANO | TNY-499 | verificationType: one of: self_reported, employment_verified | verificationType one of: self_reported, employment_verified. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.verificationType) |  |
| NANO-1938 | NANO | TNY-499 | verificationType: default 'self_reported' | verificationType default 'self_reported'; message "self_reported". | IMPLEMENTED | VERIFIED | packages/contracts/src/index.ts (SubmitSalaryReportInputSchema.verificationType) | TEST-207, TEST-101, TEST-103, TEST-127, TEST-297, TEST-053 |
| SUB-1116 | SUB | MIN-265 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (POST /api/v1/salaries/reports) |  |
| SML-909 | SMALL | SUB-1116 | Rule createSalaryReport | Calls createSalaryReport (packages/domain/src/salary-intelligence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/salary-intelligence.ts (createSalaryReport) | RULE-194 |
| SUB-1117 | SUB | MIN-265 | Persistence | Durable: writes go through the PostgreSQL store; store calls salaries.saveReport. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (POST /api/v1/salaries/reports) |  |
| SUB-1118 | SUB | MIN-265 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (POST /api/v1/salaries/reports) |  |
| SML-910 | SMALL | SUB-1118 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (POST /api/v1/salaries/reports) |  |
| NANO-1939 | NANO | SML-910 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (POST /api/v1/salaries/reports) |  |
| SML-911 | SMALL | SUB-1118 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts (POST /api/v1/salaries/reports) |  |
| NANO-2813 | NANO | SML-911 | FORBIDDEN 403: This account has been erased. | Throws DomainError(FORBIDDEN) "This account has been erased." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts | ERR-271 |
| NANO-1940 | NANO | SML-911 | RATE_LIMIT_EXCEEDED 429: Daily salary submission limit reached (5 submissions/day). | Throws DomainError(RATE_LIMIT_EXCEEDED) "Daily salary submission limit reached (5 submissions/day)." -> HTTP 429. | IMPLEMENTED | PATH_LEVEL | apps/api/src/salary-routes.ts | ERR-045 |


## api/search (MOD-092)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/search in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 4, MINOR 5, SUB 22, SMALL 19, TINY 9, NANO 37. **Status:** IMPLEMENTED 94, PARTIALLY_IMPLEMENTED 3. **Verification:** PATH_LEVEL 76, UNKNOWN 1, VERIFIED 15.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-126 no first-party web caller found; MIN-127 no first-party web caller found; MIN-010 ephemeral: state held in process memory, lost on restart; MIN-010 no first-party web caller found; MIN-128 ephemeral: state held in process memory, lost on restart; MIN-128 no first-party web caller found.

**Called from (web screens and components):** FEAT-173 Screen /network

### Module map (to minor features)

```mermaid
mindmap
  root((api/search))
    FEAT_136[FEAT-136 api/search]
      MIN_125[MIN-125 Read search]
    FEAT_137[FEAT-137 api/search/autocomplete]
      MIN_126[MIN-126 Read search/autocomplete]
    FEAT_138[FEAT-138 api/search/commands]
      MIN_127[MIN-127 Read search/commands]
    FEAT_139[FEAT-139 api/search/history]
      MIN_010[MIN-010 Delete search/history]
      MIN_128[MIN-128 Read search/history]
```

### FEAT-136 api/search

api/search

```mermaid
mindmap
  root((api/search))
    MIN_125[MIN-125 Read search]
      SUB_445[SUB-445 Access control]
        NANO_538[NANO-538 Requires a signed-in session]
        NANO_2752[NANO-2752 Guard: canViewPortfolioProject]
        NANO_539[NANO-539 Guard: canViewProfile]
      SUB_446[SUB-446 Request validation]
        SML_285[SML-285 SearchQueryInputSchema]
          TNY_052[TNY-052 Field query]
            NANO_540[NANO-540 query: minimum 1 characters]
            NANO_541[NANO-541 query: maximum 200 characters]
          TNY_053[TNY-053 Field type]
            NANO_542[NANO-542 type: one of: all, jobs, skills, courses, challenges...]
            NANO_543[NANO-543 type: default all]
          TNY_054[TNY-054 Field limit]
            NANO_544[NANO-544 limit: must be an integer]
            NANO_545[NANO-545 limit: minimum 1]
            NANO_546[NANO-546 limit: maximum 100]
            NANO_547[NANO-547 limit: default 20]
          TNY_055[TNY-055 Field location]
            NANO_548[NANO-548 location: maximum 100 characters]
            NANO_549[NANO-549 location: optional]
          TNY_056[TNY-056 Field level]
            NANO_550[NANO-550 level: maximum 50 characters]
            NANO_551[NANO-551 level: optional]
          TNY_057[TNY-057 Field minScore]
            NANO_552[NANO-552 minScore: minimum 0]
            NANO_553[NANO-553 minScore: maximum 100]
            NANO_554[NANO-554 minScore: optional]
      SUB_447[SUB-447 Business rules]
        SML_1141[SML-1141 Rule canViewPortfolioProject]
        SML_286[SML-286 Rule canViewProfile]
        SML_287[SML-287 Rule scoreSearchMatch]
        SML_288[SML-288 Rule rankSearchResults]
        SML_289[SML-289 Rule getAvailableCommands]
        SML_290[SML-290 Rule filterCommandsByQuery]
        SML_291[SML-291 Rule createSearchHistoryRecord]
      SUB_448[SUB-448 Persistence]
      SUB_449[SUB-449 Background work]
        SML_292[SML-292 Enqueue search.queried - PARTIAL]
      SUB_450[SUB-450 Responses]
        SML_293[SML-293 Success responses]
          NANO_555[NANO-555 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-136 | MAJOR | MOD-092 | api/search |  | IMPLEMENTED |  | apps/api/src/search-routes.ts |  |
| MIN-125 | MINOR | FEAT-136 | Read search | 1. Unified Multi-Entity Search GET /api/v1/search for any signed-in session; validates SearchQueryInputSchema; calls canViewPortfolioProject, canViewProfile, scoreSearchMatch, rankSearchResults ...; stateless (keeps no state); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/search-routes.ts (GET /api/v1/search) | API-237, TEST-107, TEST-129, TEST-145, TEST-183, TEST-218 ... |
| SUB-445 | SUB | MIN-125 | Access control | Who may call GET /api/v1/search: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search) |  |
| NANO-538 | NANO | SUB-445 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search) | ROLE-001 |
| NANO-2752 | NANO | SUB-445 | Guard: canViewPortfolioProject | Guard canViewPortfolioProject must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search) |  |
| NANO-539 | NANO | SUB-445 | Guard: canViewProfile | Guard canViewProfile must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search) |  |
| SUB-446 | SUB | MIN-125 | Request validation | The request is parsed with SearchQueryInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search) |  |
| SML-285 | SMALL | SUB-446 | SearchQueryInputSchema | SearchQueryInputSchema: 6 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema) | SCH-060 |
| TNY-052 | TINY | SML-285 | Field query | query (string, required): minimum 1 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.query) |  |
| NANO-540 | NANO | TNY-052 | query: minimum 1 characters | query minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.query) |  |
| NANO-541 | NANO | TNY-052 | query: maximum 200 characters | query maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.query) |  |
| TNY-053 | TINY | SML-285 | Field type | type (enum, optional): one of: all, jobs, skills, courses, challenges, profiles, commands, companies, projects; default 'all' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.type) |  |
| NANO-542 | NANO | TNY-053 | type: one of: all, jobs, skills, courses, challenges, profiles, commands, companies, projects | type one of: all, jobs, skills, courses, challenges, profiles, commands, companies, projects. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.type) |  |
| NANO-543 | NANO | TNY-053 | type: default 'all' | type default 'all'; message "all". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.type) |  |
| TNY-054 | TINY | SML-285 | Field limit | limit (number, optional): must be an integer; minimum 1; maximum 100; default 20 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.limit) |  |
| NANO-544 | NANO | TNY-054 | limit: must be an integer | limit must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.limit) |  |
| NANO-545 | NANO | TNY-054 | limit: minimum 1 | limit minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.limit) |  |
| NANO-546 | NANO | TNY-054 | limit: maximum 100 | limit maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.limit) |  |
| NANO-547 | NANO | TNY-054 | limit: default 20 | limit default 20. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.limit) |  |
| TNY-055 | TINY | SML-285 | Field location | location (string, optional): maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.location) |  |
| NANO-548 | NANO | TNY-055 | location: maximum 100 characters | location maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.location) |  |
| NANO-549 | NANO | TNY-055 | location: optional | location optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.location) |  |
| TNY-056 | TINY | SML-285 | Field level | level (string, optional): maximum 50 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.level) |  |
| NANO-550 | NANO | TNY-056 | level: maximum 50 characters | level maximum 50 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.level) |  |
| NANO-551 | NANO | TNY-056 | level: optional | level optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.level) |  |
| TNY-057 | TINY | SML-285 | Field minScore | minScore (number, optional): minimum 0; maximum 100; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.minScore) |  |
| NANO-552 | NANO | TNY-057 | minScore: minimum 0 | minScore minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.minScore) |  |
| NANO-553 | NANO | TNY-057 | minScore: maximum 100 | minScore maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.minScore) |  |
| NANO-554 | NANO | TNY-057 | minScore: optional | minScore optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SearchQueryInputSchema.minScore) |  |
| SUB-447 | SUB | MIN-125 | Business rules | Domain functions from packages/domain called by the handler (7). | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search) |  |
| SML-1141 | SMALL | SUB-447 | Rule canViewPortfolioProject | Calls canViewPortfolioProject (packages/domain/src/portfolio.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/portfolio.ts (canViewPortfolioProject) | RULE-175 |
| SML-286 | SMALL | SUB-447 | Rule canViewProfile | Calls canViewProfile (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/profile.ts (canViewProfile) | RULE-178 |
| SML-287 | SMALL | SUB-447 | Rule scoreSearchMatch | Calls scoreSearchMatch (packages/domain/src/search.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/search.ts (scoreSearchMatch) | RULE-206 |
| SML-288 | SMALL | SUB-447 | Rule rankSearchResults | Calls rankSearchResults (packages/domain/src/search.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/search.ts (rankSearchResults) | RULE-208 |
| SML-289 | SMALL | SUB-447 | Rule getAvailableCommands | Calls getAvailableCommands (packages/domain/src/search.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/search.ts (getAvailableCommands) | RULE-209 |
| SML-290 | SMALL | SUB-447 | Rule filterCommandsByQuery | Calls filterCommandsByQuery (packages/domain/src/search.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/search.ts (filterCommandsByQuery) | RULE-210 |
| SML-291 | SMALL | SUB-447 | Rule createSearchHistoryRecord | Calls createSearchHistoryRecord (packages/domain/src/search.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/search.ts (createSearchHistoryRecord) | RULE-211 |
| SUB-448 | SUB | MIN-125 | Persistence | Stateless: the route keeps no state. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search) |  |
| SUB-449 | SUB | MIN-125 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search) |  |
| SML-292 | SMALL | SUB-449 | Enqueue search.queried | Dispatches job:search.queried; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-040 |
| SUB-450 | SUB | MIN-125 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search) |  |
| SML-293 | SMALL | SUB-450 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search) |  |
| NANO-555 | NANO | SML-293 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search) |  |

### FEAT-137 api/search/autocomplete

api/search/autocomplete

```mermaid
mindmap
  root((api/search/autocomplete))
    MIN_126[MIN-126 Read search/autocomplete]
      SUB_451[SUB-451 Access control]
        NANO_556[NANO-556 Requires a signed-in session]
        NANO_557[NANO-557 Guard: canViewProfile]
      SUB_452[SUB-452 Request validation]
        SML_294[SML-294 AutocompleteQueryInputSchema]
          TNY_058[TNY-058 Field query]
            NANO_558[NANO-558 query: minimum 1 characters]
            NANO_559[NANO-559 query: maximum 100 characters]
          TNY_059[TNY-059 Field limit]
            NANO_560[NANO-560 limit: must be an integer]
            NANO_561[NANO-561 limit: minimum 1]
            NANO_562[NANO-562 limit: maximum 20]
            NANO_563[NANO-563 limit: default 5]
      SUB_453[SUB-453 Business rules]
        SML_295[SML-295 Rule canViewProfile]
        SML_296[SML-296 Rule generateAutocompleteSuggestions]
      SUB_454[SUB-454 Persistence]
      SUB_455[SUB-455 Responses]
        SML_297[SML-297 Success responses]
          NANO_564[NANO-564 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-137 | MAJOR | MOD-092 | api/search/autocomplete |  | IMPLEMENTED |  | apps/api/src/search-routes.ts |  |
| MIN-126 | MINOR | FEAT-137 | Read search/autocomplete | 1b. Search Autocomplete (F-147) GET /api/v1/search/autocomplete for any signed-in session; validates AutocompleteQueryInputSchema; calls canViewProfile, generateAutocompleteSuggestions; stateless (keeps no state); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/search-routes.ts (GET /api/v1/search/autocomplete) | API-238, TEST-129, TEST-145, TEST-218 |
| SUB-451 | SUB | MIN-126 | Access control | Who may call GET /api/v1/search/autocomplete: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/autocomplete) |  |
| NANO-556 | NANO | SUB-451 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/autocomplete) | ROLE-001 |
| NANO-557 | NANO | SUB-451 | Guard: canViewProfile | Guard canViewProfile must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/autocomplete) |  |
| SUB-452 | SUB | MIN-126 | Request validation | The request is parsed with AutocompleteQueryInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/autocomplete) |  |
| SML-294 | SMALL | SUB-452 | AutocompleteQueryInputSchema | AutocompleteQueryInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AutocompleteQueryInputSchema) | SCH-061 |
| TNY-058 | TINY | SML-294 | Field query | query (string, required): minimum 1 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AutocompleteQueryInputSchema.query) |  |
| NANO-558 | NANO | TNY-058 | query: minimum 1 characters | query minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AutocompleteQueryInputSchema.query) |  |
| NANO-559 | NANO | TNY-058 | query: maximum 100 characters | query maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AutocompleteQueryInputSchema.query) |  |
| TNY-059 | TINY | SML-294 | Field limit | limit (number, optional): must be an integer; minimum 1; maximum 20; default 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AutocompleteQueryInputSchema.limit) |  |
| NANO-560 | NANO | TNY-059 | limit: must be an integer | limit must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AutocompleteQueryInputSchema.limit) |  |
| NANO-561 | NANO | TNY-059 | limit: minimum 1 | limit minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AutocompleteQueryInputSchema.limit) |  |
| NANO-562 | NANO | TNY-059 | limit: maximum 20 | limit maximum 20. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AutocompleteQueryInputSchema.limit) |  |
| NANO-563 | NANO | TNY-059 | limit: default 5 | limit default 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AutocompleteQueryInputSchema.limit) |  |
| SUB-453 | SUB | MIN-126 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/autocomplete) |  |
| SML-295 | SMALL | SUB-453 | Rule canViewProfile | Calls canViewProfile (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/profile.ts (canViewProfile) | RULE-178 |
| SML-296 | SMALL | SUB-453 | Rule generateAutocompleteSuggestions | Calls generateAutocompleteSuggestions (packages/domain/src/search.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/search.ts (generateAutocompleteSuggestions) | RULE-207 |
| SUB-454 | SUB | MIN-126 | Persistence | Stateless: the route keeps no state. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/autocomplete) |  |
| SUB-455 | SUB | MIN-126 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/autocomplete) |  |
| SML-297 | SMALL | SUB-455 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/autocomplete) |  |
| NANO-564 | NANO | SML-297 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/autocomplete) |  |

### FEAT-138 api/search/commands

api/search/commands

```mermaid
mindmap
  root((api/search/commands))
    MIN_127[MIN-127 Read search/commands]
      SUB_456[SUB-456 Access control]
        NANO_565[NANO-565 Requires a signed-in session]
      SUB_457[SUB-457 Business rules]
        SML_298[SML-298 Rule getAvailableCommands]
      SUB_458[SUB-458 Persistence]
      SUB_459[SUB-459 Responses]
        SML_299[SML-299 Success responses]
          NANO_566[NANO-566 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-138 | MAJOR | MOD-092 | api/search/commands |  | IMPLEMENTED |  | apps/api/src/search-routes.ts |  |
| MIN-127 | MINOR | FEAT-138 | Read search/commands | 2. Get Available Commands (Command Palette ⌘K) GET /api/v1/search/commands for any signed-in session; calls getAvailableCommands; stateless (keeps no state); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/search-routes.ts (GET /api/v1/search/commands) | API-239, TEST-129, TEST-145, TEST-183 |
| SUB-456 | SUB | MIN-127 | Access control | Who may call GET /api/v1/search/commands: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/commands) |  |
| NANO-565 | NANO | SUB-456 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/commands) | ROLE-001 |
| SUB-457 | SUB | MIN-127 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/commands) |  |
| SML-298 | SMALL | SUB-457 | Rule getAvailableCommands | Calls getAvailableCommands (packages/domain/src/search.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/search.ts (getAvailableCommands) | RULE-209 |
| SUB-458 | SUB | MIN-127 | Persistence | Stateless: the route keeps no state. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/commands) |  |
| SUB-459 | SUB | MIN-127 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/commands) |  |
| SML-299 | SMALL | SUB-459 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/commands) |  |
| NANO-566 | NANO | SML-299 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/commands) |  |

### FEAT-139 api/search/history

api/search/history

```mermaid
mindmap
  root((api/search/history))
    MIN_010[MIN-010 Delete search/history]
      SUB_033[SUB-033 Access control]
        NANO_035[NANO-035 Requires a signed-in session]
      SUB_034[SUB-034 Request validation]
        SML_025[SML-025 ClearSearchHistoryInputSchema]
          TNY_001[TNY-001 Field olderThanDays]
            NANO_036[NANO-036 olderThanDays: must be an integer]
            NANO_037[NANO-037 olderThanDays: minimum 0]
            NANO_038[NANO-038 olderThanDays: optional]
      SUB_035[SUB-035 Persistence - PARTIAL]
      SUB_036[SUB-036 Responses]
        SML_026[SML-026 Success responses]
          NANO_039[NANO-039 HTTP 200]
    MIN_128[MIN-128 Read search/history]
      SUB_460[SUB-460 Access control]
        NANO_567[NANO-567 Requires a signed-in session]
      SUB_461[SUB-461 Persistence - PARTIAL]
      SUB_462[SUB-462 Responses]
        SML_300[SML-300 Success responses]
          NANO_568[NANO-568 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-139 | MAJOR | MOD-092 | api/search/history |  | IMPLEMENTED |  | apps/api/src/search-routes.ts |  |
| MIN-010 | MINOR | FEAT-139 | Delete search/history | 4. Clear User Search History DELETE /api/v1/search/history for any signed-in session; validates ClearSearchHistoryInputSchema; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/search-routes.ts (DELETE /api/v1/search/history) | API-241, TEST-129 |
| SUB-033 | SUB | MIN-010 | Access control | Who may call DELETE /api/v1/search/history: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (DELETE /api/v1/search/history) |  |
| NANO-035 | NANO | SUB-033 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (DELETE /api/v1/search/history) | ROLE-001 |
| SUB-034 | SUB | MIN-010 | Request validation | The request is parsed with ClearSearchHistoryInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (DELETE /api/v1/search/history) |  |
| SML-025 | SMALL | SUB-034 | ClearSearchHistoryInputSchema | ClearSearchHistoryInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClearSearchHistoryInputSchema) | SCH-062 |
| TNY-001 | TINY | SML-025 | Field olderThanDays | olderThanDays (number, optional): must be an integer; minimum 0; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClearSearchHistoryInputSchema.olderThanDays) |  |
| NANO-036 | NANO | TNY-001 | olderThanDays: must be an integer | olderThanDays must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClearSearchHistoryInputSchema.olderThanDays) |  |
| NANO-037 | NANO | TNY-001 | olderThanDays: minimum 0 | olderThanDays minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClearSearchHistoryInputSchema.olderThanDays) |  |
| NANO-038 | NANO | TNY-001 | olderThanDays: optional | olderThanDays optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClearSearchHistoryInputSchema.olderThanDays) |  |
| SUB-035 | SUB | MIN-010 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (DELETE /api/v1/search/history) |  |
| SUB-036 | SUB | MIN-010 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (DELETE /api/v1/search/history) |  |
| SML-026 | SMALL | SUB-036 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (DELETE /api/v1/search/history) |  |
| NANO-039 | NANO | SML-026 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (DELETE /api/v1/search/history) |  |
| MIN-128 | MINOR | FEAT-139 | Read search/history | 3. Get User Search History GET /api/v1/search/history for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/search-routes.ts (GET /api/v1/search/history) | API-240, TEST-129 |
| SUB-460 | SUB | MIN-128 | Access control | Who may call GET /api/v1/search/history: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/history) |  |
| NANO-567 | NANO | SUB-460 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/history) | ROLE-001 |
| SUB-461 | SUB | MIN-128 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/history) |  |
| SUB-462 | SUB | MIN-128 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/history) |  |
| SML-300 | SMALL | SUB-462 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/history) |  |
| NANO-568 | NANO | SML-300 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/search-routes.ts (GET /api/v1/search/history) |  |


## api/settings (MOD-089)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/settings in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 3, MINOR 8, SUB 38, SMALL 44, TINY 20, NANO 58. **Status:** IMPLEMENTED 166, PARTIALLY_IMPLEMENTED 6. **Verification:** PATH_LEVEL 143, UNKNOWN 5, VERIFIED 20.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-130 no first-party web caller found; MIN-266 no first-party web caller found; MIN-268 no first-party web caller found; MIN-131 no first-party web caller found; MIN-269 ephemeral: state held in process memory, lost on restart.

**Called from (web screens and components):** FEAT-177 Screen /profile, FEAT-180 Screen /settings

### Module map (to minor features)

```mermaid
mindmap
  root((api/settings))
    FEAT_119[FEAT-119 api/settings]
      MIN_129[MIN-129 Read settings]
      MIN_157[MIN-157 Update settings]
    FEAT_121[FEAT-121 api/settings/erasure]
      MIN_130[MIN-130 Read settings/erasure/status]
      MIN_266[MIN-266 Submit settings/erasure/cancel]
      MIN_267[MIN-267 Submit settings/erasure/execute]
      MIN_268[MIN-268 Submit settings/erasure/request]
    FEAT_120[FEAT-120 api/settings/export]
      MIN_131[MIN-131 Read settings/export/latest]
      MIN_269[MIN-269 Submit settings/export]
```

### FEAT-119 api/settings

api/settings

```mermaid
mindmap
  root((api/settings))
    MIN_129[MIN-129 Read settings]
      SUB_463[SUB-463 Access control]
        NANO_569[NANO-569 Requires a signed-in session]
      SUB_464[SUB-464 Persistence]
      SUB_465[SUB-465 Responses]
        SML_301[SML-301 Success responses]
          NANO_570[NANO-570 HTTP 200]
    MIN_157[MIN-157 Update settings]
      SUB_580[SUB-580 Access control]
        NANO_726[NANO-726 Requires a signed-in session]
      SUB_581[SUB-581 Request validation]
        SML_394[SML-394 UpdateUserSettingsInputSchema]
          TNY_095[TNY-095 Field theme]
            NANO_727[NANO-727 theme: one of: light, dark, system]
            NANO_728[NANO-728 theme: optional]
          TNY_096[TNY-096 Field language]
            NANO_729[NANO-729 language: minimum 2 characters]
            NANO_730[NANO-730 language: maximum 10 characters]
            NANO_731[NANO-731 language: custom check]
            NANO_732[NANO-732 language: optional]
          TNY_097[TNY-097 Field timezone]
            NANO_733[NANO-733 timezone: minimum 1 characters]
            NANO_734[NANO-734 timezone: maximum 64 characters]
            NANO_735[NANO-735 timezone: custom check]
            NANO_736[NANO-736 timezone: optional]
          TNY_098[TNY-098 Field profileVisibility]
            NANO_737[NANO-737 profileVisibility: one of: public, connections_only,...]
            NANO_738[NANO-738 profileVisibility: optional]
          TNY_099[TNY-099 Field showEmail]
            NANO_739[NANO-739 showEmail: optional]
          TNY_100[TNY-100 Field showActivity]
            NANO_740[NANO-740 showActivity: optional]
          TNY_101[TNY-101 Field allowConnectionRequests]
            NANO_741[NANO-741 allowConnectionRequests: optional]
          TNY_102[TNY-102 Field allowDirectMessages]
            NANO_742[NANO-742 allowDirectMessages: one of: everyone, connections_o...]
            NANO_743[NANO-743 allowDirectMessages: optional]
          TNY_103[TNY-103 Field searchEngineIndexing]
            NANO_744[NANO-744 searchEngineIndexing: optional]
          TNY_104[TNY-104 Field emailNotifications]
            NANO_745[NANO-745 emailNotifications: optional]
          TNY_105[TNY-105 Field pushNotifications]
            NANO_746[NANO-746 pushNotifications: optional]
          TNY_106[TNY-106 Field marketingEmails]
            NANO_747[NANO-747 marketingEmails: optional]
          TNY_107[TNY-107 Field digestFrequency]
            NANO_748[NANO-748 digestFrequency: one of: realtime, daily, weekly, none]
            NANO_749[NANO-749 digestFrequency: optional]
          TNY_109[TNY-109 Field byoAiKey]
            NANO_751[NANO-751 byoAiKey: maximum 256 characters]
            NANO_752[NANO-752 byoAiKey: may be null]
            NANO_753[NANO-753 byoAiKey: optional]
          TNY_110[TNY-110 Field aiDataUsageConsent]
            NANO_754[NANO-754 aiDataUsageConsent: optional]
      SUB_582[SUB-582 Business rules]
        SML_395[SML-395 Rule updateUserSettings]
      SUB_583[SUB-583 Persistence]
        SML_396[SML-396 Writes profiles]
      SUB_584[SUB-584 Background work]
        SML_397[SML-397 Enqueue user.settings.updated - PARTIAL]
      SUB_585[SUB-585 Responses]
        SML_398[SML-398 Success responses]
          NANO_755[NANO-755 HTTP 200]
        SML_399[SML-399 Failure branches]
          NANO_756[NANO-756 SERVICE_UNAVAILABLE 503: Saving a BYO AI key require...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-119 | MAJOR | MOD-089 | api/settings |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-129 | MINOR | FEAT-119 | Read settings | 1. Get current user settings (creates defaults if not yet initialized) GET /api/v1/settings for any signed-in session; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/settings) | API-212, TEST-082, TEST-096, TEST-130, TEST-143, TEST-150 ... |
| SUB-463 | SUB | MIN-129 | Access control | Who may call GET /api/v1/settings: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings) |  |
| NANO-569 | NANO | SUB-463 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings) | ROLE-001 |
| SUB-464 | SUB | MIN-129 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings) |  |
| SUB-465 | SUB | MIN-129 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings) |  |
| SML-301 | SMALL | SUB-465 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings) |  |
| NANO-570 | NANO | SML-301 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings) |  |
| MIN-157 | MINOR | FEAT-119 | Update settings | 2. Update user settings PATCH /api/v1/settings for any signed-in session; validates UpdateUserSettingsInputSchema; calls updateUserSettings; durable (PostgreSQL); writes profiles; responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (PATCH /api/v1/settings) | API-213, TEST-082, TEST-084, TEST-086, TEST-096, TEST-130 ... |
| SUB-580 | SUB | MIN-157 | Access control | Who may call PATCH /api/v1/settings: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/settings) |  |
| NANO-726 | NANO | SUB-580 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/settings) | ROLE-001 |
| SUB-581 | SUB | MIN-157 | Request validation | The request is parsed with UpdateUserSettingsInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/settings) |  |
| SML-394 | SMALL | SUB-581 | UpdateUserSettingsInputSchema | UpdateUserSettingsInputSchema: 15 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema) | SCH-046 |
| TNY-095 | TINY | SML-394 | Field theme | theme (enum, optional): one of: light, dark, system; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.theme) |  |
| NANO-727 | NANO | TNY-095 | theme: one of: light, dark, system | theme one of: light, dark, system. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.theme) |  |
| NANO-728 | NANO | TNY-095 | theme: optional | theme optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.theme) |  |
| TNY-096 | TINY | SML-394 | Field language | language (string, optional): minimum 2 characters; maximum 10 characters; custom check; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.language) |  |
| NANO-729 | NANO | TNY-096 | language: minimum 2 characters | language minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.language) |  |
| NANO-730 | NANO | TNY-096 | language: maximum 10 characters | language maximum 10 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.language) |  |
| NANO-731 | NANO | TNY-096 | language: custom check | language custom check; message "Use a language tag such as en or en-GB.". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.language) |  |
| NANO-732 | NANO | TNY-096 | language: optional | language optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.language) |  |
| TNY-097 | TINY | SML-394 | Field timezone | timezone (string, optional): minimum 1 characters; maximum 64 characters; custom check; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.timezone) |  |
| NANO-733 | NANO | TNY-097 | timezone: minimum 1 characters | timezone minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.timezone) |  |
| NANO-734 | NANO | TNY-097 | timezone: maximum 64 characters | timezone maximum 64 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.timezone) |  |
| NANO-735 | NANO | TNY-097 | timezone: custom check | timezone custom check; message "Use a time zone such as UTC or Europe/London.". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.timezone) |  |
| NANO-736 | NANO | TNY-097 | timezone: optional | timezone optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.timezone) |  |
| TNY-098 | TINY | SML-394 | Field profileVisibility | profileVisibility (enum, optional): one of: public, connections_only, recruiters_only, private; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.profileVisibility) |  |
| NANO-737 | NANO | TNY-098 | profileVisibility: one of: public, connections_only, recruiters_only, private | profileVisibility one of: public, connections_only, recruiters_only, private. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.profileVisibility) |  |
| NANO-738 | NANO | TNY-098 | profileVisibility: optional | profileVisibility optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.profileVisibility) |  |
| TNY-099 | TINY | SML-394 | Field showEmail | showEmail (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.showEmail) |  |
| NANO-739 | NANO | TNY-099 | showEmail: optional | showEmail optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.showEmail) |  |
| TNY-100 | TINY | SML-394 | Field showActivity | showActivity (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.showActivity) |  |
| NANO-740 | NANO | TNY-100 | showActivity: optional | showActivity optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.showActivity) |  |
| TNY-101 | TINY | SML-394 | Field allowConnectionRequests | allowConnectionRequests (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.allowConnectionRequests) |  |
| NANO-741 | NANO | TNY-101 | allowConnectionRequests: optional | allowConnectionRequests optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.allowConnectionRequests) |  |
| TNY-102 | TINY | SML-394 | Field allowDirectMessages | allowDirectMessages (enum, optional): one of: everyone, connections_only, none; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.allowDirectMessages) |  |
| NANO-742 | NANO | TNY-102 | allowDirectMessages: one of: everyone, connections_only, none | allowDirectMessages one of: everyone, connections_only, none. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.allowDirectMessages) |  |
| NANO-743 | NANO | TNY-102 | allowDirectMessages: optional | allowDirectMessages optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.allowDirectMessages) |  |
| TNY-103 | TINY | SML-394 | Field searchEngineIndexing | searchEngineIndexing (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.searchEngineIndexing) |  |
| NANO-744 | NANO | TNY-103 | searchEngineIndexing: optional | searchEngineIndexing optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.searchEngineIndexing) |  |
| TNY-104 | TINY | SML-394 | Field emailNotifications | emailNotifications (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.emailNotifications) |  |
| NANO-745 | NANO | TNY-104 | emailNotifications: optional | emailNotifications optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.emailNotifications) |  |
| TNY-105 | TINY | SML-394 | Field pushNotifications | pushNotifications (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.pushNotifications) |  |
| NANO-746 | NANO | TNY-105 | pushNotifications: optional | pushNotifications optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.pushNotifications) |  |
| TNY-106 | TINY | SML-394 | Field marketingEmails | marketingEmails (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.marketingEmails) |  |
| NANO-747 | NANO | TNY-106 | marketingEmails: optional | marketingEmails optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.marketingEmails) |  |
| TNY-107 | TINY | SML-394 | Field digestFrequency | digestFrequency (enum, optional): one of: realtime, daily, weekly, none; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.digestFrequency) |  |
| NANO-748 | NANO | TNY-107 | digestFrequency: one of: realtime, daily, weekly, none | digestFrequency one of: realtime, daily, weekly, none. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.digestFrequency) |  |
| NANO-749 | NANO | TNY-107 | digestFrequency: optional | digestFrequency optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.digestFrequency) |  |
| TNY-109 | TINY | SML-394 | Field byoAiKey | byoAiKey (string, optional): maximum 256 characters; may be null; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.byoAiKey) |  |
| NANO-751 | NANO | TNY-109 | byoAiKey: maximum 256 characters | byoAiKey maximum 256 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.byoAiKey) |  |
| NANO-752 | NANO | TNY-109 | byoAiKey: may be null | byoAiKey may be null. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.byoAiKey) |  |
| NANO-753 | NANO | TNY-109 | byoAiKey: optional | byoAiKey optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.byoAiKey) |  |
| TNY-110 | TINY | SML-394 | Field aiDataUsageConsent | aiDataUsageConsent (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.aiDataUsageConsent) |  |
| NANO-754 | NANO | TNY-110 | aiDataUsageConsent: optional | aiDataUsageConsent optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateUserSettingsInputSchema.aiDataUsageConsent) |  |
| SUB-582 | SUB | MIN-157 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/settings) |  |
| SML-395 | SMALL | SUB-582 | Rule updateUserSettings | Calls updateUserSettings (packages/domain/src/settings.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/settings.ts (updateUserSettings) | RULE-214 |
| SUB-583 | SUB | MIN-157 | Persistence | Durable: writes go through the PostgreSQL store; store calls accountMetadata.saveSettings. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/settings) |  |
| SML-396 | SMALL | SUB-583 | Writes profiles | Writes table profiles (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (profiles) | DB-002 |
| SUB-584 | SUB | MIN-157 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/settings) |  |
| SML-397 | SMALL | SUB-584 | Enqueue user.settings.updated | Dispatches job:user.settings.updated; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-044 |
| SUB-585 | SUB | MIN-157 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/settings) |  |
| SML-398 | SMALL | SUB-585 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/settings) |  |
| NANO-755 | NANO | SML-398 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/settings) |  |
| SML-399 | SMALL | SUB-585 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/settings) |  |
| NANO-756 | NANO | SML-399 | SERVICE_UNAVAILABLE 503: Saving a BYO AI key requires encrypted secret storage configuration. | Throws DomainError(SERVICE_UNAVAILABLE) "Saving a BYO AI key requires encrypted secret storage configuration." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-202 |

### FEAT-121 api/settings/erasure

api/settings/erasure

```mermaid
mindmap
  root((api/settings/erasure))
    MIN_130[MIN-130 Read settings/erasure/status]
      SUB_466[SUB-466 Access control]
        NANO_571[NANO-571 Requires a signed-in session]
      SUB_467[SUB-467 Persistence]
      SUB_468[SUB-468 Responses]
        SML_302[SML-302 Success responses]
          NANO_572[NANO-572 HTTP 200]
    MIN_266[MIN-266 Submit settings/erasure/cancel]
      SUB_1119[SUB-1119 Access control]
        NANO_1941[NANO-1941 Requires a signed-in session]
      SUB_1120[SUB-1120 Request validation]
        SML_912[SML-912 CancelErasureInputSchema]
          TNY_500[TNY-500 Field requestId]
      SUB_1302[SUB-1302 Business rules]
        SML_1154[SML-1154 Rule executeLogicalAnonymization]
      SUB_1121[SUB-1121 Persistence]
        SML_1155[SML-1155 Writes users]
        SML_1156[SML-1156 Writes profiles]
        SML_1157[SML-1157 Writes evidence]
        SML_1158[SML-1158 Writes job_applications]
        SML_1159[SML-1159 Writes application_evidence]
        SML_1160[SML-1160 Writes thread_participants]
        SML_1161[SML-1161 Writes messages]
        SML_1162[SML-1162 Writes notifications]
        SML_1163[SML-1163 Writes verified_work_histories]
        SML_1164[SML-1164 Writes import_batches]
      SUB_1122[SUB-1122 Background work]
        SML_913[SML-913 Enqueue gdpr.erasure.cancelled - PARTIAL]
        SML_1165[SML-1165 Enqueue gdpr.erasure.completed - PARTIAL]
      SUB_1123[SUB-1123 Responses]
        SML_914[SML-914 Success responses]
          NANO_1943[NANO-1943 HTTP 200]
    MIN_267[MIN-267 Submit settings/erasure/execute]
      SUB_1124[SUB-1124 Access control]
        NANO_1944[NANO-1944 Requires a signed-in session]
        NANO_1945[NANO-1945 Route-specific rate limit]
      SUB_1125[SUB-1125 Request validation]
        SML_915[SML-915 ExecuteErasureInputSchema]
          TNY_501[TNY-501 Field currentPassword]
            NANO_1946[NANO-1946 currentPassword: minimum 1 characters]
            NANO_1947[NANO-1947 currentPassword: maximum 1024 characters]
      SUB_1126[SUB-1126 Business rules]
        SML_916[SML-916 Rule verifyPassword]
        SML_917[SML-917 Rule verifySessionToken]
        SML_919[SML-919 Rule buildPriceCatalog]
        SML_1166[SML-1166 Rule isImportReviewExpired]
        SML_1167[SML-1167 Rule passwordResetPurgeBefore]
      SUB_1127[SUB-1127 Persistence]
        SML_1076[SML-1076 Writes import_batches]
      SUB_1129[SUB-1129 Responses]
        SML_930[SML-930 Success responses]
          NANO_1948[NANO-1948 HTTP 200]
        SML_931[SML-931 Failure branches]
          NANO_1949[NANO-1949 NOT_FOUND 404: User or profile not found for erasur...]
          NANO_1950[NANO-1950 VALIDATION_FAILED 422: Your current password is not...]
          NANO_1951[NANO-1951 CONFLICT 409: Account erasure is already in progress.]
          NANO_1952[NANO-1952 SERVICE_UNAVAILABLE 503: Stripe billing is not enab...]
    MIN_268[MIN-268 Submit settings/erasure/request]
      SUB_1130[SUB-1130 Access control]
        NANO_1953[NANO-1953 Requires a signed-in session]
      SUB_1131[SUB-1131 Request validation]
        SML_932[SML-932 RequestErasureInputSchema]
          TNY_502[TNY-502 Field reason]
            NANO_1954[NANO-1954 reason: maximum 1000 characters]
            NANO_1955[NANO-1955 reason: optional]
          TNY_503[TNY-503 Field confirm]
            NANO_1956[NANO-1956 confirm: must equal true, error: You must explicitl...]
      SUB_1132[SUB-1132 Business rules]
        SML_933[SML-933 Rule requestAccountErasure]
        SML_1077[SML-1077 Rule erasureCompleteBy]
      SUB_1133[SUB-1133 Persistence]
      SUB_1134[SUB-1134 Background work]
        SML_934[SML-934 Enqueue gdpr.erasure.requested - PARTIAL]
      SUB_1135[SUB-1135 Responses]
        SML_935[SML-935 Success responses]
          NANO_1957[NANO-1957 HTTP 201]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-121 | MAJOR | MOD-089 | api/settings/erasure |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-130 | MINOR | FEAT-121 | Read settings/erasure/status | 6. Get Account Erasure Request Status GET /api/v1/settings/erasure/status for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/settings/erasure/status) | API-217, TEST-130, TEST-151 |
| SUB-466 | SUB | MIN-130 | Access control | Who may call GET /api/v1/settings/erasure/status: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/erasure/status) |  |
| NANO-571 | NANO | SUB-466 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/erasure/status) | ROLE-001 |
| SUB-467 | SUB | MIN-130 | Persistence | Durable: writes go through the PostgreSQL store; store calls erasureRequests.list. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/erasure/status) |  |
| SUB-468 | SUB | MIN-130 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/erasure/status) |  |
| SML-302 | SMALL | SUB-468 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/erasure/status) |  |
| NANO-572 | NANO | SML-302 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/erasure/status) |  |
| MIN-266 | MINOR | FEAT-121 | Submit settings/erasure/cancel | 7. Cancel Account Erasure within 30-Day Grace Period POST /api/v1/settings/erasure/cancel for any signed-in session; validates CancelErasureInputSchema; calls executeLogicalAnonymization; durable (PostgreSQL); writes users, profiles, evidence, job_applications, application_evidence, thread_participants, messages, notifications, verified_work_histories, import_batches; responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/settings/erasure/cancel) | API-218, TEST-130, TEST-151, TEST-171, TEST-280 |
| SUB-1119 | SUB | MIN-266 | Access control | Who may call POST /api/v1/settings/erasure/cancel: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/cancel) |  |
| NANO-1941 | NANO | SUB-1119 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/cancel) | ROLE-001 |
| SUB-1120 | SUB | MIN-266 | Request validation | The request is parsed with CancelErasureInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/cancel) |  |
| SML-912 | SMALL | SUB-1120 | CancelErasureInputSchema | CancelErasureInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CancelErasureInputSchema) | SCH-048 |
| TNY-500 | TINY | SML-912 | Field requestId | requestId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CancelErasureInputSchema.requestId) |  |
| SUB-1302 | SUB | MIN-266 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/cancel) |  |
| SML-1154 | SMALL | SUB-1302 | Rule executeLogicalAnonymization | Calls executeLogicalAnonymization (packages/domain/src/settings.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/settings.ts (executeLogicalAnonymization) | RULE-217 |
| SUB-1121 | SUB | MIN-266 | Persistence | Durable: writes go through the PostgreSQL store; store calls accountMetadata.erase, applicationDrafts.eraseCandidate, careerGoals.eraseUser, challenges.eraseCandidate, connections.eraseUser, erasureRequests.beginExecution. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/cancel) |  |
| SML-1155 | SMALL | SUB-1121 | Writes users | Writes table users (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (users) | DB-001 |
| SML-1156 | SMALL | SUB-1121 | Writes profiles | Writes table profiles (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (profiles) | DB-002 |
| SML-1157 | SMALL | SUB-1121 | Writes evidence | Writes table evidence (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (evidence) | DB-003 |
| SML-1158 | SMALL | SUB-1121 | Writes job_applications | Writes table job_applications (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (job_applications) | DB-007 |
| SML-1159 | SMALL | SUB-1121 | Writes application_evidence | Writes table application_evidence (00003_jobs_applications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00003_jobs_applications_schema.sql (application_evidence) | DB-014 |
| SML-1160 | SMALL | SUB-1121 | Writes thread_participants | Writes table thread_participants (00006_messaging_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00006_messaging_schema.sql (thread_participants) | DB-027 |
| SML-1161 | SMALL | SUB-1121 | Writes messages | Writes table messages (00006_messaging_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00006_messaging_schema.sql (messages) | DB-028 |
| SML-1162 | SMALL | SUB-1121 | Writes notifications | Writes table notifications (00007_notifications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00007_notifications_schema.sql (notifications) | DB-029 |
| SML-1163 | SMALL | SUB-1121 | Writes verified_work_histories | Writes table verified_work_histories (00041_verified_work_history_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00041_verified_work_history_schema.sql (verified_work_histories) | DB-105 |
| SML-1164 | SMALL | SUB-1121 | Writes import_batches | Writes table import_batches (00065_import_batches.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00065_import_batches.sql (import_batches) | DB-117 |
| SUB-1122 | SUB | MIN-266 | Background work | Enqueues 2 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/cancel) |  |
| SML-913 | SMALL | SUB-1122 | Enqueue gdpr.erasure.cancelled | Dispatches job:gdpr.erasure.cancelled; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-024 |
| SML-1165 | SMALL | SUB-1122 | Enqueue gdpr.erasure.completed | Dispatches job:gdpr.erasure.completed; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-025 |
| SUB-1123 | SUB | MIN-266 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/cancel) |  |
| SML-914 | SMALL | SUB-1123 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/cancel) |  |
| NANO-1943 | NANO | SML-914 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/cancel) |  |
| MIN-267 | MINOR | FEAT-121 | Submit settings/erasure/execute | 8. Execute Immediate Account Erasure / Logical Anonymization (§31.4) POST /api/v1/settings/erasure/execute for any signed-in session; validates ExecuteErasureInputSchema; calls verifyPassword, verifySessionToken, buildPriceCatalog, isImportReviewExpired ...; durable (PostgreSQL); writes import_batches; responds 200; 4 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/settings/erasure/execute) | API-219, TEST-097, TEST-101, TEST-102, TEST-112, TEST-130 ... |
| SUB-1124 | SUB | MIN-267 | Access control | Who may call POST /api/v1/settings/erasure/execute: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/execute) |  |
| NANO-1944 | NANO | SUB-1124 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/execute) | ROLE-001 |
| NANO-1945 | NANO | SUB-1124 | Route-specific rate limit | This route sets its own rate-limit configuration (429 when exceeded). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/execute) |  |
| SUB-1125 | SUB | MIN-267 | Request validation | The request is parsed with ExecuteErasureInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/execute) |  |
| SML-915 | SMALL | SUB-1125 | ExecuteErasureInputSchema | ExecuteErasureInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteErasureInputSchema) | SCH-049 |
| TNY-501 | TINY | SML-915 | Field currentPassword | currentPassword (string, required): minimum 1 characters; maximum 1024 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteErasureInputSchema.currentPassword) |  |
| NANO-1946 | NANO | TNY-501 | currentPassword: minimum 1 characters | currentPassword minimum 1 characters; message "Enter your current password to delete your account.". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteErasureInputSchema.currentPassword) |  |
| NANO-1947 | NANO | TNY-501 | currentPassword: maximum 1024 characters | currentPassword maximum 1024 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ExecuteErasureInputSchema.currentPassword) |  |
| SUB-1126 | SUB | MIN-267 | Business rules | Domain functions from packages/domain called by the handler (5). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/execute) |  |
| SML-916 | SMALL | SUB-1126 | Rule verifyPassword | Calls verifyPassword (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (verifyPassword) | RULE-050 |
| SML-917 | SMALL | SUB-1126 | Rule verifySessionToken | Calls verifySessionToken (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (verifySessionToken) | RULE-055 |
| SML-919 | SMALL | SUB-1126 | Rule buildPriceCatalog | Calls buildPriceCatalog (packages/domain/src/stripe-billing.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/stripe-billing.ts (buildPriceCatalog) | RULE-229 |
| SML-1166 | SMALL | SUB-1126 | Rule isImportReviewExpired | Calls isImportReviewExpired (packages/domain/src/imports.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/imports.ts (isImportReviewExpired) | RULE-301 |
| SML-1167 | SMALL | SUB-1126 | Rule passwordResetPurgeBefore | Calls passwordResetPurgeBefore (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (passwordResetPurgeBefore) | RULE-330 |
| SUB-1127 | SUB | MIN-267 | Persistence | Durable: writes go through the PostgreSQL store; store calls erasureRequests.list, erasureRequests.listDue, passwordResets.purgeExpired. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/execute) |  |
| SML-1076 | SMALL | SUB-1127 | Writes import_batches | Writes table import_batches (00065_import_batches.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00065_import_batches.sql (import_batches) | DB-117 |
| SUB-1129 | SUB | MIN-267 | Responses | Success 200; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/execute) |  |
| SML-930 | SMALL | SUB-1129 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/execute) |  |
| NANO-1948 | NANO | SML-930 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/execute) |  |
| SML-931 | SMALL | SUB-1129 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/execute) |  |
| NANO-1949 | NANO | SML-931 | NOT_FOUND 404: User or profile not found for erasure execution. | Throws DomainError(NOT_FOUND) "User or profile not found for erasure execution." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-205 |
| NANO-1950 | NANO | SML-931 | VALIDATION_FAILED 422: Your current password is not correct. | Throws DomainError(VALIDATION_FAILED) "Your current password is not correct." -> HTTP 422. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts | ERR-012, TEST-163, TEST-164 |
| NANO-1951 | NANO | SML-931 | CONFLICT 409: Account erasure is already in progress. | Throws DomainError(CONFLICT) "Account erasure is already in progress." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-206 |
| NANO-1952 | NANO | SML-931 | SERVICE_UNAVAILABLE 503: Stripe billing is not enabled on this server. | Throws DomainError(SERVICE_UNAVAILABLE) "Stripe billing is not enabled on this server." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-207 |
| MIN-268 | MINOR | FEAT-121 | Submit settings/erasure/request | 5. Request Account Erasure (GDPR Art 17: 14 days to cancel, complete by day 30, ADR-024) POST /api/v1/settings/erasure/request for any signed-in session; validates RequestErasureInputSchema; calls requestAccountErasure, erasureCompleteBy; durable (PostgreSQL); responds 201. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/settings/erasure/request) | API-216, TEST-130, TEST-151, TEST-171, TEST-280, TEST-282 |
| SUB-1130 | SUB | MIN-268 | Access control | Who may call POST /api/v1/settings/erasure/request: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/request) |  |
| NANO-1953 | NANO | SUB-1130 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/request) | ROLE-001 |
| SUB-1131 | SUB | MIN-268 | Request validation | The request is parsed with RequestErasureInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/request) |  |
| SML-932 | SMALL | SUB-1131 | RequestErasureInputSchema | RequestErasureInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestErasureInputSchema) | SCH-047 |
| TNY-502 | TINY | SML-932 | Field reason | reason (string, optional): maximum 1000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestErasureInputSchema.reason) |  |
| NANO-1954 | NANO | TNY-502 | reason: maximum 1000 characters | reason maximum 1000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestErasureInputSchema.reason) |  |
| NANO-1955 | NANO | TNY-502 | reason: optional | reason optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestErasureInputSchema.reason) |  |
| TNY-503 | TINY | SML-932 | Field confirm | confirm (literal, required): must equal true, {     error: 'You must explicitly confirm account deletion to initiate the 30-day grace period.',   } | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestErasureInputSchema.confirm) |  |
| NANO-1956 | NANO | TNY-503 | confirm: must equal true, {     error: 'You must explicitly confirm account deletion to initiate the 30-day grace period.',   } | confirm must equal true, {     error: 'You must explicitly confirm account deletion to initiate the 30-day grace period.',   }. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestErasureInputSchema.confirm) |  |
| SUB-1132 | SUB | MIN-268 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/request) |  |
| SML-933 | SMALL | SUB-1132 | Rule requestAccountErasure | Calls requestAccountErasure (packages/domain/src/settings.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/settings.ts (requestAccountErasure) | RULE-215 |
| SML-1077 | SMALL | SUB-1132 | Rule erasureCompleteBy | Calls erasureCompleteBy (packages/domain/src/settings.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/settings.ts (erasureCompleteBy) | RULE-314 |
| SUB-1133 | SUB | MIN-268 | Persistence | Durable: writes go through the PostgreSQL store; store calls erasureRequests.create. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/request) |  |
| SUB-1134 | SUB | MIN-268 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/request) |  |
| SML-934 | SMALL | SUB-1134 | Enqueue gdpr.erasure.requested | Dispatches job:gdpr.erasure.requested; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-026 |
| SUB-1135 | SUB | MIN-268 | Responses | Success 201; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/request) |  |
| SML-935 | SMALL | SUB-1135 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/request) |  |
| NANO-1957 | NANO | SML-935 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/erasure/request) |  |

### FEAT-120 api/settings/export

api/settings/export

```mermaid
mindmap
  root((api/settings/export))
    MIN_131[MIN-131 Read settings/export/latest]
      SUB_469[SUB-469 Access control]
        NANO_573[NANO-573 Requires a signed-in session]
      SUB_470[SUB-470 Persistence]
      SUB_471[SUB-471 Responses]
        SML_303[SML-303 Success responses]
          NANO_574[NANO-574 HTTP 200]
    MIN_269[MIN-269 Submit settings/export]
      SUB_1136[SUB-1136 Access control]
        NANO_1958[NANO-1958 Requires a signed-in session]
      SUB_1137[SUB-1137 Request validation]
        SML_936[SML-936 RequestDataExportInputSchema]
          TNY_504[TNY-504 Field format]
            NANO_1959[NANO-1959 format: one of: json, csv]
            NANO_1960[NANO-1960 format: default json]
      SUB_1138[SUB-1138 Business rules]
        SML_937[SML-937 Rule withProfileVisibility]
        SML_938[SML-938 Rule compileDataExportArchive]
      SUB_1139[SUB-1139 Persistence - PARTIAL]
      SUB_1140[SUB-1140 Background work]
        SML_939[SML-939 Enqueue gdpr.data.exported - PARTIAL]
      SUB_1141[SUB-1141 Responses]
        SML_940[SML-940 Success responses]
          NANO_1961[NANO-1961 HTTP 200]
        SML_941[SML-941 Failure branches]
          NANO_1962[NANO-1962 SERVICE_UNAVAILABLE 503: CSV exports are not availa...]
          NANO_1963[NANO-1963 NOT_FOUND 404: Account profile is unavailable for e...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-120 | MAJOR | MOD-089 | api/settings/export |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-131 | MINOR | FEAT-120 | Read settings/export/latest | 4. Get Latest Data Export Request Status GET /api/v1/settings/export/latest for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/settings/export/latest) | API-215, TEST-130, TEST-151 |
| SUB-469 | SUB | MIN-131 | Access control | Who may call GET /api/v1/settings/export/latest: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/export/latest) |  |
| NANO-573 | NANO | SUB-469 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/export/latest) | ROLE-001 |
| SUB-470 | SUB | MIN-131 | Persistence | Durable: writes go through the PostgreSQL store; store calls accountMetadata.latestExport. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/export/latest) |  |
| SUB-471 | SUB | MIN-131 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/export/latest) |  |
| SML-303 | SMALL | SUB-471 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/export/latest) |  |
| NANO-574 | NANO | SML-303 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/settings/export/latest) |  |
| MIN-269 | MINOR | FEAT-120 | Submit settings/export | 3. Initiate Data Portability / Export (GDPR Art 15 & 20) POST /api/v1/settings/export for any signed-in session; validates RequestDataExportInputSchema; calls withProfileVisibility, compileDataExportArchive; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/settings/export) | API-214, TEST-130, TEST-150, TEST-151, TEST-171, TEST-275 ... |
| SUB-1136 | SUB | MIN-269 | Access control | Who may call POST /api/v1/settings/export: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/export) |  |
| NANO-1958 | NANO | SUB-1136 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/export) | ROLE-001 |
| SUB-1137 | SUB | MIN-269 | Request validation | The request is parsed with RequestDataExportInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/export) |  |
| SML-936 | SMALL | SUB-1137 | RequestDataExportInputSchema | RequestDataExportInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestDataExportInputSchema) | SCH-050 |
| TNY-504 | TINY | SML-936 | Field format | format (enum, optional): one of: json, csv; default 'json' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestDataExportInputSchema.format) |  |
| NANO-1959 | NANO | TNY-504 | format: one of: json, csv | format one of: json, csv. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestDataExportInputSchema.format) |  |
| NANO-1960 | NANO | TNY-504 | format: default 'json' | format default 'json'; message "json". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestDataExportInputSchema.format) |  |
| SUB-1138 | SUB | MIN-269 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/export) |  |
| SML-937 | SMALL | SUB-1138 | Rule withProfileVisibility | Calls withProfileVisibility (packages/domain/src/settings.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/settings.ts (withProfileVisibility) | RULE-213 |
| SML-938 | SMALL | SUB-1138 | Rule compileDataExportArchive | Calls compileDataExportArchive (packages/domain/src/settings.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/settings.ts (compileDataExportArchive) | RULE-218 |
| SUB-1139 | SUB | MIN-269 | Persistence | Ephemeral: state lives in API process memory and is lost on restart; store calls accountMetadata.recordExport, applicationDrafts.listActive, billing.getSubscription, billing.listInvoices, careerGoals.get, erasureRequests.list. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/export) |  |
| SUB-1140 | SUB | MIN-269 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/export) |  |
| SML-939 | SMALL | SUB-1140 | Enqueue gdpr.data.exported | Dispatches job:gdpr.data.exported; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-023 |
| SUB-1141 | SUB | MIN-269 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/export) |  |
| SML-940 | SMALL | SUB-1141 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/export) |  |
| NANO-1961 | NANO | SML-940 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/export) |  |
| SML-941 | SMALL | SUB-1141 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/settings/export) |  |
| NANO-1962 | NANO | SML-941 | SERVICE_UNAVAILABLE 503: CSV exports are not available. Request the supported JSON snapshot ins | Throws DomainError(SERVICE_UNAVAILABLE) "CSV exports are not available. Request the supported JSON snapshot instead." -> HTTP 503. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-203 |
| NANO-1963 | NANO | SML-941 | NOT_FOUND 404: Account profile is unavailable for export. | Throws DomainError(NOT_FOUND) "Account profile is unavailable for export." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-204 |


## api/skills (MOD-058)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/skills in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 9, MINOR 17, SUB 77, SMALL 67, TINY 26, NANO 116. **Status:** IMPLEMENTED 299, PARTIALLY_IMPLEMENTED 13, UNKNOWN 1. **Verification:** PATH_LEVEL 258, UNKNOWN 4, VERIFIED 41.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-270 no first-party web caller found; MIN-011 ephemeral: state held in process memory, lost on restart; MIN-011 no first-party web caller found; MIN-135 ephemeral: state held in process memory, lost on restart; MIN-135 no first-party web caller found; MIN-136 ephemeral: state held in process memory, lost on restart; MIN-136 no first-party web caller found; MIN-274 ephemeral: state held in process memory, lost on restart; MIN-274 no first-party web caller found; MIN-134 ephemeral: state held in process memory, lost on restart; MIN-134 no first-party web caller found; MIN-137 ephemeral: state held in process memory, lost on restart; MIN-137 no first-party web caller found; MIN-271 ephemeral: state held in process memory, lost on restart; MIN-271 no first-party web caller found; MIN-276 no first-party web caller found; MIN-272 ephemeral: state held in process memory, lost on restart; MIN-272 no first-party web caller found; MIN-443 no first-party web caller found; MIN-277 no first-party web caller found; MIN-273 no first-party web caller found.

**Called from (web screens and components):** FEAT-160 Screen /career, FEAT-164 Screen /hiring, FEAT-195 Component SkillsSection

### Module map (to minor features)

```mermaid
mindmap
  root((api/skills))
    FEAT_019[FEAT-019 api/skills - PARTIAL]
      MIN_132[MIN-132 Read skills - UNKNOWN]
      MIN_270[MIN-270 Submit skills]
    FEAT_092[FEAT-092 api/skills/endorsements]
      MIN_011[MIN-011 Delete skills/endorsements/:id]
      MIN_135[MIN-135 Read skills/endorsements/my/given]
      MIN_136[MIN-136 Read skills/endorsements/recipients/:recipientId]
      MIN_274[MIN-274 Submit skills/endorsements]
    FEAT_093[FEAT-093 api/skills/forecast]
      MIN_134[MIN-134 Read skills/:skillId/forecast]
      MIN_137[MIN-137 Read skills/forecast/top-growth]
      MIN_271[MIN-271 Submit skills/:skillId/forecast/generate]
    FEAT_042[FEAT-042 api/skills/freshness]
      MIN_138[MIN-138 Read skills/freshness/my]
      MIN_275[MIN-275 Submit skills/freshness]
      MIN_276[MIN-276 Submit skills/freshness/refresh-all]
    FEAT_021[FEAT-021 api/skills/graph]
      MIN_133[MIN-133 Read skills/:id/graph]
    FEAT_094[FEAT-094 api/skills/market-signals]
      MIN_272[MIN-272 Submit skills/:skillId/market-signals]
    FEAT_250[FEAT-250 api/skills/profile]
      MIN_443[MIN-443 Read skills/profile/me]
    FEAT_020[FEAT-020 api/skills/relationships]
      MIN_277[MIN-277 Submit skills/relationships]
    FEAT_044[FEAT-044 api/skills/reverify]
      MIN_273[MIN-273 Submit skills/:skillId/reverify]
```

### FEAT-019 api/skills

api/skills

```mermaid
mindmap
  root((api/skills))
    MIN_132[MIN-132 Read skills - UNKNOWN]
      SUB_472[SUB-472 Access control]
        NANO_575[NANO-575 Open to anonymous callers]
      SUB_473[SUB-473 Persistence]
      SUB_474[SUB-474 Responses]
        SML_304[SML-304 Success responses]
          NANO_576[NANO-576 HTTP 200]
    MIN_270[MIN-270 Submit skills]
      SUB_1142[SUB-1142 Access control]
        NANO_1964[NANO-1964 Requires a signed-in session]
      SUB_1143[SUB-1143 Request validation]
        SML_942[SML-942 CreateSkillInputSchema]
          TNY_505[TNY-505 Field slug]
            NANO_1966[NANO-1966 slug: minimum 2 characters]
            NANO_1967[NANO-1967 slug: maximum 50 characters]
            NANO_1968[NANO-1968 slug: must match pattern / a-z0-9- + /]
          TNY_506[TNY-506 Field name]
            NANO_1969[NANO-1969 name: minimum 2 characters]
            NANO_1970[NANO-1970 name: maximum 100 characters]
          TNY_507[TNY-507 Field category]
            NANO_1971[NANO-1971 category: minimum 2 characters]
            NANO_1972[NANO-1972 category: maximum 100 characters]
          TNY_508[TNY-508 Field description]
            NANO_1973[NANO-1973 description: maximum 1000 characters]
            NANO_1974[NANO-1974 description: optional]
      SUB_1300[SUB-1300 Business rules]
        SML_1137[SML-1137 Rule isPlatformAdmin]
      SUB_1144[SUB-1144 Persistence]
        SML_943[SML-943 Writes skills]
      SUB_1145[SUB-1145 Responses]
        SML_944[SML-944 Success responses]
          NANO_1975[NANO-1975 HTTP 201]
        SML_945[SML-945 Failure branches]
          NANO_1976[NANO-1976 UNAUTHORIZED 403: Skills taxonomy is curated by Pla...]
          NANO_1977[NANO-1977 CONFLICT 409: Skill with slug input.slug already ex...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-019 | MAJOR | MOD-058 | api/skills |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-132 | MINOR | FEAT-019 | Read skills | Skills Taxonomy Endpoints (F-84, BR-141..147) GET /api/v1/skills for anyone (public); durable (PostgreSQL); responds 200. | UNKNOWN | VERIFIED | apps/api/src/server.ts (GET /api/v1/skills) | API-022, TEST-084, TEST-089, TEST-101, TEST-108, TEST-117 ... |
| SUB-472 | SUB | MIN-132 | Access control | Who may call GET /api/v1/skills: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills) |  |
| NANO-575 | NANO | SUB-472 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills) | ROLE-001 |
| SUB-473 | SUB | MIN-132 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills) |  |
| SUB-474 | SUB | MIN-132 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills) |  |
| SML-304 | SMALL | SUB-474 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills) |  |
| NANO-576 | NANO | SML-304 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills) |  |
| MIN-270 | MINOR | FEAT-019 | Submit skills | POST /api/v1/skills for any signed-in session; validates CreateSkillInputSchema; calls isPlatformAdmin; durable (PostgreSQL); writes skills; responds 201; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/skills) | API-023, TEST-103, TEST-145, TEST-213 |
| SUB-1142 | SUB | MIN-270 | Access control | Who may call POST /api/v1/skills: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills) |  |
| NANO-1964 | NANO | SUB-1142 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills) | ROLE-001 |
| SUB-1143 | SUB | MIN-270 | Request validation | The request is parsed with CreateSkillInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills) |  |
| SML-942 | SMALL | SUB-1143 | CreateSkillInputSchema | CreateSkillInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema) | SCH-012 |
| TNY-505 | TINY | SML-942 | Field slug | slug (string, required): minimum 2 characters; maximum 50 characters; must match pattern /^[a-z0-9-]+$/ | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.slug) |  |
| NANO-1966 | NANO | TNY-505 | slug: minimum 2 characters | slug minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.slug) |  |
| NANO-1967 | NANO | TNY-505 | slug: maximum 50 characters | slug maximum 50 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.slug) |  |
| NANO-1968 | NANO | TNY-505 | slug: must match pattern /^[a-z0-9-]+$/ | slug must match pattern /^[a-z0-9-]+$/; message "Slug must be lowercase alphanumeric with hyphens". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.slug) |  |
| TNY-506 | TINY | SML-942 | Field name | name (string, required): minimum 2 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.name) |  |
| NANO-1969 | NANO | TNY-506 | name: minimum 2 characters | name minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.name) |  |
| NANO-1970 | NANO | TNY-506 | name: maximum 100 characters | name maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.name) |  |
| TNY-507 | TINY | SML-942 | Field category | category (string, required): minimum 2 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.category) |  |
| NANO-1971 | NANO | TNY-507 | category: minimum 2 characters | category minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.category) |  |
| NANO-1972 | NANO | TNY-507 | category: maximum 100 characters | category maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.category) |  |
| TNY-508 | TINY | SML-942 | Field description | description (string, optional): maximum 1000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.description) |  |
| NANO-1973 | NANO | TNY-508 | description: maximum 1000 characters | description maximum 1000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.description) |  |
| NANO-1974 | NANO | TNY-508 | description: optional | description optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillInputSchema.description) |  |
| SUB-1300 | SUB | MIN-270 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills) |  |
| SML-1137 | SMALL | SUB-1300 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1144 | SUB | MIN-270 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills) |  |
| SML-943 | SMALL | SUB-1144 | Writes skills | Writes table skills (00002_evidence_skills_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00002_evidence_skills_schema.sql (skills) | DB-010 |
| SUB-1145 | SUB | MIN-270 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills) |  |
| SML-944 | SMALL | SUB-1145 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills) |  |
| NANO-1975 | NANO | SML-944 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills) |  |
| SML-945 | SMALL | SUB-1145 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills) |  |
| NANO-1976 | NANO | SML-945 | UNAUTHORIZED 403: Skills taxonomy is curated by Platform Admin only (BR-141). | Throws DomainError(UNAUTHORIZED) "Skills taxonomy is curated by Platform Admin only (BR-141)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-024 |
| NANO-1977 | NANO | SML-945 | CONFLICT 409: Skill with slug "${input.slug}" already exists. | Throws DomainError(CONFLICT) "Skill with slug "${input.slug}" already exists." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-025 |

### FEAT-092 api/skills/endorsements

api/skills/endorsements

```mermaid
mindmap
  root((api/skills/endorsements))
    MIN_011[MIN-011 Delete skills/endorsements/:id]
      SUB_037[SUB-037 Access control]
        NANO_040[NANO-040 Requires a signed-in session]
      SUB_038[SUB-038 Business rules]
        SML_027[SML-027 Rule revokeSkillEndorsement]
      SUB_039[SUB-039 Persistence - PARTIAL]
      SUB_040[SUB-040 Responses]
        SML_028[SML-028 Success responses]
          NANO_041[NANO-041 HTTP 200]
        SML_029[SML-029 Failure branches]
          NANO_042[NANO-042 NOT_FOUND 404: Endorsement with ID id not found.]
    MIN_135[MIN-135 Read skills/endorsements/my/given]
      SUB_484[SUB-484 Access control]
        NANO_588[NANO-588 Requires a signed-in session]
      SUB_485[SUB-485 Persistence - PARTIAL]
      SUB_486[SUB-486 Responses]
        SML_312[SML-312 Success responses]
          NANO_589[NANO-589 HTTP 200]
    MIN_136[MIN-136 Read skills/endorsements/recipients/:recipientId]
      SUB_487[SUB-487 Access control]
        NANO_590[NANO-590 Requires a signed-in session]
        NANO_2753[NANO-2753 Guard: canViewProfile]
      SUB_488[SUB-488 Business rules]
        SML_313[SML-313 Rule aggregateSkillEndorsements]
        SML_1142[SML-1142 Rule canViewProfile]
        SML_1143[SML-1143 Rule isPlatformAdmin]
      SUB_489[SUB-489 Persistence - PARTIAL]
      SUB_490[SUB-490 Responses]
        SML_314[SML-314 Success responses]
          NANO_591[NANO-591 HTTP 200]
        SML_1144[SML-1144 Failure branches]
          NANO_2754[NANO-2754 NOT_FOUND 404: The person was not found.]
          NANO_2755[NANO-2755 FORBIDDEN 403: This profile is private or restricte...]
    MIN_274[MIN-274 Submit skills/endorsements]
      SUB_1163[SUB-1163 Access control]
        NANO_2014[NANO-2014 Requires a signed-in session]
      SUB_1164[SUB-1164 Request validation]
        SML_962[SML-962 CreateSkillEndorsementInputSchema]
          TNY_518[TNY-518 Field recipientId]
          TNY_519[TNY-519 Field skillId]
            NANO_2016[NANO-2016 skillId: minimum 1 characters]
            NANO_2017[NANO-2017 skillId: maximum 128 characters]
          TNY_520[TNY-520 Field notes]
            NANO_2018[NANO-2018 notes: maximum 1000 characters]
            NANO_2019[NANO-2019 notes: optional]
      SUB_1165[SUB-1165 Business rules]
        SML_963[SML-963 Rule createSkillEndorsement]
      SUB_1166[SUB-1166 Persistence - PARTIAL]
      SUB_1167[SUB-1167 Background work]
        SML_964[SML-964 Enqueue skill.endorsed - PARTIAL]
      SUB_1168[SUB-1168 Responses]
        SML_965[SML-965 Success responses]
          NANO_2020[NANO-2020 HTTP 201]
        SML_966[SML-966 Failure branches]
          NANO_2021[NANO-2021 NOT_FOUND 404: Skill with ID input.skillId not found.]
          NANO_2022[NANO-2022 NOT_FOUND 404: The person you are endorsing was not...]
          NANO_2023[NANO-2023 CONFLICT 409: You have already endorsed this skill...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-092 | MAJOR | MOD-058 | api/skills/endorsements |  | IMPLEMENTED |  | apps/api/src/endorsement-routes.ts |  |
| MIN-011 | MINOR | FEAT-092 | Delete skills/endorsements/:id | 3. Revoke Endorsement within 30-day window DELETE /api/v1/skills/endorsements/:id for any signed-in session; calls revokeSkillEndorsement; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/endorsement-routes.ts (DELETE /api/v1/skills/endorsements/:id) | API-156, TEST-117, TEST-198 |
| SUB-037 | SUB | MIN-011 | Access control | Who may call DELETE /api/v1/skills/endorsements/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (DELETE /api/v1/skills/endorsements/:id) |  |
| NANO-040 | NANO | SUB-037 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (DELETE /api/v1/skills/endorsements/:id) | ROLE-001 |
| SUB-038 | SUB | MIN-011 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (DELETE /api/v1/skills/endorsements/:id) |  |
| SML-027 | SMALL | SUB-038 | Rule revokeSkillEndorsement | Calls revokeSkillEndorsement (packages/domain/src/peer-credibility.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/peer-credibility.ts (revokeSkillEndorsement) | RULE-171 |
| SUB-039 | SUB | MIN-011 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (DELETE /api/v1/skills/endorsements/:id) |  |
| SUB-040 | SUB | MIN-011 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (DELETE /api/v1/skills/endorsements/:id) |  |
| SML-028 | SMALL | SUB-040 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (DELETE /api/v1/skills/endorsements/:id) |  |
| NANO-041 | NANO | SML-028 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (DELETE /api/v1/skills/endorsements/:id) |  |
| SML-029 | SMALL | SUB-040 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (DELETE /api/v1/skills/endorsements/:id) |  |
| NANO-042 | NANO | SML-029 | NOT_FOUND 404: Endorsement with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Endorsement with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts | ERR-153 |
| MIN-135 | MINOR | FEAT-092 | Read skills/endorsements/my/given | 4. Query Endorsements Given by Authenticated User GET /api/v1/skills/endorsements/my/given for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/my/given) | API-157, TEST-101, TEST-117 |
| SUB-484 | SUB | MIN-135 | Access control | Who may call GET /api/v1/skills/endorsements/my/given: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/my/given) |  |
| NANO-588 | NANO | SUB-484 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/my/given) | ROLE-001 |
| SUB-485 | SUB | MIN-135 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/my/given) |  |
| SUB-486 | SUB | MIN-135 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/my/given) |  |
| SML-312 | SMALL | SUB-486 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/my/given) |  |
| NANO-589 | NANO | SML-312 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/my/given) |  |
| MIN-136 | MINOR | FEAT-092 | Read skills/endorsements/recipients/:recipientId | 2. Query Skill Endorsements for a Candidate (with aggregated strength) GET /api/v1/skills/endorsements/recipients/:recipientId for any signed-in session; calls aggregateSkillEndorsements, canViewProfile, isPlatformAdmin; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/recipients/:recipientId) | API-155, TEST-101, TEST-117, TEST-145, TEST-198, TEST-279 |
| SUB-487 | SUB | MIN-136 | Access control | Who may call GET /api/v1/skills/endorsements/recipients/:recipientId: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/recipients/:recipientId) |  |
| NANO-590 | NANO | SUB-487 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/recipients/:recipientId) | ROLE-001 |
| NANO-2753 | NANO | SUB-487 | Guard: canViewProfile | Guard canViewProfile must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/recipients/:recipientId) |  |
| SUB-488 | SUB | MIN-136 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/recipients/:recipientId) |  |
| SML-313 | SMALL | SUB-488 | Rule aggregateSkillEndorsements | Calls aggregateSkillEndorsements (packages/domain/src/peer-credibility.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/peer-credibility.ts (aggregateSkillEndorsements) | RULE-172 |
| SML-1142 | SMALL | SUB-488 | Rule canViewProfile | Calls canViewProfile (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/profile.ts (canViewProfile) | RULE-178 |
| SML-1143 | SMALL | SUB-488 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-489 | SUB | MIN-136 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/recipients/:recipientId) |  |
| SUB-490 | SUB | MIN-136 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/recipients/:recipientId) |  |
| SML-314 | SMALL | SUB-490 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/recipients/:recipientId) |  |
| NANO-591 | NANO | SML-314 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/recipients/:recipientId) |  |
| SML-1144 | SMALL | SUB-490 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (GET /api/v1/skills/endorsements/recipients/:recipientId) |  |
| NANO-2754 | NANO | SML-1144 | NOT_FOUND 404: The person was not found. | Throws DomainError(NOT_FOUND) "The person was not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts | ERR-268 |
| NANO-2755 | NANO | SML-1144 | FORBIDDEN 403: This profile is private or restricted to authorized roles. | Throws DomainError(FORBIDDEN) "This profile is private or restricted to authorized roles." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts | ERR-017 |
| MIN-274 | MINOR | FEAT-092 | Submit skills/endorsements | 1. Create a Skill Endorsement POST /api/v1/skills/endorsements for any signed-in session; validates CreateSkillEndorsementInputSchema; calls createSkillEndorsement; ephemeral (process memory); responds 201; 3 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/endorsement-routes.ts (POST /api/v1/skills/endorsements) | API-154, TEST-101, TEST-117, TEST-198, TEST-279 |
| SUB-1163 | SUB | MIN-274 | Access control | Who may call POST /api/v1/skills/endorsements: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (POST /api/v1/skills/endorsements) |  |
| NANO-2014 | NANO | SUB-1163 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (POST /api/v1/skills/endorsements) | ROLE-001 |
| SUB-1164 | SUB | MIN-274 | Request validation | The request is parsed with CreateSkillEndorsementInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (POST /api/v1/skills/endorsements) |  |
| SML-962 | SMALL | SUB-1164 | CreateSkillEndorsementInputSchema | CreateSkillEndorsementInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillEndorsementInputSchema) | SCH-105 |
| TNY-518 | TINY | SML-962 | Field recipientId | recipientId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillEndorsementInputSchema.recipientId) |  |
| TNY-519 | TINY | SML-962 | Field skillId | skillId (string, required): minimum 1 characters; maximum 128 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillEndorsementInputSchema.skillId) |  |
| NANO-2016 | NANO | TNY-519 | skillId: minimum 1 characters | skillId minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillEndorsementInputSchema.skillId) |  |
| NANO-2017 | NANO | TNY-519 | skillId: maximum 128 characters | skillId maximum 128 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillEndorsementInputSchema.skillId) |  |
| TNY-520 | TINY | SML-962 | Field notes | notes (string, optional): maximum 1000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillEndorsementInputSchema.notes) |  |
| NANO-2018 | NANO | TNY-520 | notes: maximum 1000 characters | notes maximum 1000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillEndorsementInputSchema.notes) |  |
| NANO-2019 | NANO | TNY-520 | notes: optional | notes optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillEndorsementInputSchema.notes) |  |
| SUB-1165 | SUB | MIN-274 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (POST /api/v1/skills/endorsements) |  |
| SML-963 | SMALL | SUB-1165 | Rule createSkillEndorsement | Calls createSkillEndorsement (packages/domain/src/peer-credibility.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/peer-credibility.ts (createSkillEndorsement) | RULE-170 |
| SUB-1166 | SUB | MIN-274 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (POST /api/v1/skills/endorsements) |  |
| SUB-1167 | SUB | MIN-274 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (POST /api/v1/skills/endorsements) |  |
| SML-964 | SMALL | SUB-1167 | Enqueue skill.endorsed | Dispatches job:skill.endorsed; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-041 |
| SUB-1168 | SUB | MIN-274 | Responses | Success 201; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (POST /api/v1/skills/endorsements) |  |
| SML-965 | SMALL | SUB-1168 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (POST /api/v1/skills/endorsements) |  |
| NANO-2020 | NANO | SML-965 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (POST /api/v1/skills/endorsements) |  |
| SML-966 | SMALL | SUB-1168 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts (POST /api/v1/skills/endorsements) |  |
| NANO-2021 | NANO | SML-966 | NOT_FOUND 404: Skill with ID ${input.skillId} not found. | Throws DomainError(NOT_FOUND) "Skill with ID ${input.skillId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts | ERR-150 |
| NANO-2022 | NANO | SML-966 | NOT_FOUND 404: The person you are endorsing was not found. | Throws DomainError(NOT_FOUND) "The person you are endorsing was not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts | ERR-151 |
| NANO-2023 | NANO | SML-966 | CONFLICT 409: You have already endorsed this skill for this user. | Throws DomainError(CONFLICT) "You have already endorsed this skill for this user." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/endorsement-routes.ts | ERR-152 |

### FEAT-093 api/skills/forecast

api/skills/forecast

```mermaid
mindmap
  root((api/skills/forecast))
    MIN_134[MIN-134 Read skills/:skillId/forecast]
      SUB_479[SUB-479 Access control]
        NANO_580[NANO-580 Open to anonymous callers]
      SUB_480[SUB-480 Request validation]
        SML_308[SML-308 QuerySkillForecastInputSchema]
          TNY_060[TNY-060 Field forecastHorizonMonths]
            NANO_581[NANO-581 forecastHorizonMonths: must be an integer]
            NANO_582[NANO-582 forecastHorizonMonths: minimum 1]
            NANO_583[NANO-583 forecastHorizonMonths: maximum 36]
            NANO_584[NANO-584 forecastHorizonMonths: default 12]
      SUB_481[SUB-481 Business rules]
        SML_309[SML-309 Rule computeSkillForecast]
      SUB_482[SUB-482 Persistence - PARTIAL]
      SUB_483[SUB-483 Responses]
        SML_310[SML-310 Success responses]
          NANO_585[NANO-585 HTTP 200]
        SML_311[SML-311 Failure branches]
          NANO_586[NANO-586 NOT_FOUND 404: Skill with ID skillId not found.]
          NANO_587[NANO-587 NOT_FOUND 404: No market data has been recorded for...]
    MIN_137[MIN-137 Read skills/forecast/top-growth]
      SUB_491[SUB-491 Access control]
        NANO_592[NANO-592 Open to anonymous callers]
      SUB_492[SUB-492 Request validation]
        SML_315[SML-315 TopEmergingSkillsQuerySchema]
          TNY_061[TNY-061 Field limit]
            NANO_593[NANO-593 limit: must be an integer]
            NANO_594[NANO-594 limit: minimum 1]
            NANO_595[NANO-595 limit: maximum 50]
            NANO_596[NANO-596 limit: default 10]
      SUB_493[SUB-493 Business rules]
        SML_316[SML-316 Rule computeSkillForecast]
        SML_317[SML-317 Rule rankTopEmergingSkills]
      SUB_494[SUB-494 Persistence - PARTIAL]
      SUB_495[SUB-495 Responses]
        SML_318[SML-318 Success responses]
          NANO_597[NANO-597 HTTP 200]
    MIN_271[MIN-271 Submit skills/:skillId/forecast/generate]
      SUB_1146[SUB-1146 Access control]
        NANO_1978[NANO-1978 Requires a signed-in session]
      SUB_1147[SUB-1147 Request validation]
        SML_946[SML-946 GenerateSkillForecastInputSchema]
          TNY_509[TNY-509 Field forecastHorizonMonths]
            NANO_1979[NANO-1979 forecastHorizonMonths: must be an integer]
            NANO_1980[NANO-1980 forecastHorizonMonths: minimum 1]
            NANO_1981[NANO-1981 forecastHorizonMonths: maximum 36]
            NANO_1982[NANO-1982 forecastHorizonMonths: default 12]
          TNY_510[TNY-510 Field skillCategory]
            NANO_1983[NANO-1983 skillCategory: maximum 100 characters]
            NANO_1984[NANO-1984 skillCategory: optional]
          TNY_511[TNY-511 Field prerequisiteDepth]
            NANO_1985[NANO-1985 prerequisiteDepth: must be an integer]
            NANO_1986[NANO-1986 prerequisiteDepth: minimum 0]
            NANO_1987[NANO-1987 prerequisiteDepth: maximum 10]
            NANO_1988[NANO-1988 prerequisiteDepth: default 0]
      SUB_1148[SUB-1148 Business rules]
        SML_947[SML-947 Rule computeSkillForecast]
      SUB_1149[SUB-1149 Persistence - PARTIAL]
      SUB_1150[SUB-1150 Background work]
        SML_948[SML-948 Enqueue skill.forecast_generated - PARTIAL]
      SUB_1151[SUB-1151 Responses]
        SML_949[SML-949 Success responses]
          NANO_1989[NANO-1989 HTTP 201]
        SML_950[SML-950 Failure branches]
          NANO_1990[NANO-1990 FORBIDDEN 403: Only recruiters and platform admins...]
          NANO_1991[NANO-1991 NOT_FOUND 404: Skill with ID skillId not found.]
          NANO_1992[NANO-1992 NOT_FOUND 404: No market data has been recorded for...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-093 | MAJOR | MOD-058 | api/skills/forecast |  | IMPLEMENTED |  | apps/api/src/skill-forecast-routes.ts |  |
| MIN-134 | MINOR | FEAT-093 | Read skills/:skillId/forecast | 3. Query 12-Month (or custom) Skill Supply/Demand Forecast GET /api/v1/skills/:skillId/forecast for anyone (public); validates QuerySkillForecastInputSchema; calls computeSkillForecast; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/:skillId/forecast) | API-160, TEST-132, TEST-145, TEST-212 |
| SUB-479 | SUB | MIN-134 | Access control | Who may call GET /api/v1/skills/:skillId/forecast: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/:skillId/forecast) |  |
| NANO-580 | NANO | SUB-479 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/:skillId/forecast) | ROLE-001 |
| SUB-480 | SUB | MIN-134 | Request validation | The request is parsed with QuerySkillForecastInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/:skillId/forecast) |  |
| SML-308 | SMALL | SUB-480 | QuerySkillForecastInputSchema | QuerySkillForecastInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySkillForecastInputSchema) | SCH-117 |
| TNY-060 | TINY | SML-308 | Field forecastHorizonMonths | forecastHorizonMonths (number, optional): must be an integer; minimum 1; maximum 36; default 12 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySkillForecastInputSchema.forecastHorizonMonths) |  |
| NANO-581 | NANO | TNY-060 | forecastHorizonMonths: must be an integer | forecastHorizonMonths must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySkillForecastInputSchema.forecastHorizonMonths) |  |
| NANO-582 | NANO | TNY-060 | forecastHorizonMonths: minimum 1 | forecastHorizonMonths minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySkillForecastInputSchema.forecastHorizonMonths) |  |
| NANO-583 | NANO | TNY-060 | forecastHorizonMonths: maximum 36 | forecastHorizonMonths maximum 36. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySkillForecastInputSchema.forecastHorizonMonths) |  |
| NANO-584 | NANO | TNY-060 | forecastHorizonMonths: default 12 | forecastHorizonMonths default 12. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySkillForecastInputSchema.forecastHorizonMonths) |  |
| SUB-481 | SUB | MIN-134 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/:skillId/forecast) |  |
| SML-309 | SMALL | SUB-481 | Rule computeSkillForecast | Calls computeSkillForecast (packages/domain/src/skill-forecasting.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skill-forecasting.ts (computeSkillForecast) | RULE-224 |
| SUB-482 | SUB | MIN-134 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/:skillId/forecast) |  |
| SUB-483 | SUB | MIN-134 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/:skillId/forecast) |  |
| SML-310 | SMALL | SUB-483 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/:skillId/forecast) |  |
| NANO-585 | NANO | SML-310 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/:skillId/forecast) |  |
| SML-311 | SMALL | SUB-483 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/:skillId/forecast) |  |
| NANO-586 | NANO | SML-311 | NOT_FOUND 404: Skill with ID "${skillId}" not found. | Throws DomainError(NOT_FOUND) "Skill with ID "${skillId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts | ERR-154 |
| NANO-587 | NANO | SML-311 | NOT_FOUND 404: No market data has been recorded for this skill yet. | Throws DomainError(NOT_FOUND) "No market data has been recorded for this skill yet." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts | ERR-155 |
| MIN-137 | MINOR | FEAT-093 | Read skills/forecast/top-growth | 1. Get Top Emerging Skills (trajectory & scarcity ranking) GET /api/v1/skills/forecast/top-growth for anyone (public); validates TopEmergingSkillsQuerySchema; calls computeSkillForecast, rankTopEmergingSkills; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/forecast/top-growth) | API-158, TEST-132, TEST-145, TEST-212 |
| SUB-491 | SUB | MIN-137 | Access control | Who may call GET /api/v1/skills/forecast/top-growth: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/forecast/top-growth) |  |
| NANO-592 | NANO | SUB-491 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/forecast/top-growth) | ROLE-001 |
| SUB-492 | SUB | MIN-137 | Request validation | The request is parsed with TopEmergingSkillsQuerySchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/forecast/top-growth) |  |
| SML-315 | SMALL | SUB-492 | TopEmergingSkillsQuerySchema | TopEmergingSkillsQuerySchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TopEmergingSkillsQuerySchema) | SCH-118 |
| TNY-061 | TINY | SML-315 | Field limit | limit (number, optional): must be an integer; minimum 1; maximum 50; default 10 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TopEmergingSkillsQuerySchema.limit) |  |
| NANO-593 | NANO | TNY-061 | limit: must be an integer | limit must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TopEmergingSkillsQuerySchema.limit) |  |
| NANO-594 | NANO | TNY-061 | limit: minimum 1 | limit minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TopEmergingSkillsQuerySchema.limit) |  |
| NANO-595 | NANO | TNY-061 | limit: maximum 50 | limit maximum 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TopEmergingSkillsQuerySchema.limit) |  |
| NANO-596 | NANO | TNY-061 | limit: default 10 | limit default 10. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TopEmergingSkillsQuerySchema.limit) |  |
| SUB-493 | SUB | MIN-137 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/forecast/top-growth) |  |
| SML-316 | SMALL | SUB-493 | Rule computeSkillForecast | Calls computeSkillForecast (packages/domain/src/skill-forecasting.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skill-forecasting.ts (computeSkillForecast) | RULE-224 |
| SML-317 | SMALL | SUB-493 | Rule rankTopEmergingSkills | Calls rankTopEmergingSkills (packages/domain/src/skill-forecasting.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skill-forecasting.ts (rankTopEmergingSkills) | RULE-225 |
| SUB-494 | SUB | MIN-137 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/forecast/top-growth) |  |
| SUB-495 | SUB | MIN-137 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/forecast/top-growth) |  |
| SML-318 | SMALL | SUB-495 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/forecast/top-growth) |  |
| NANO-597 | NANO | SML-318 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (GET /api/v1/skills/forecast/top-growth) |  |
| MIN-271 | MINOR | FEAT-093 | Submit skills/:skillId/forecast/generate | 4. Generate/Recompute Skill Forecast (Admin / Recruiter / On-demand) POST /api/v1/skills/:skillId/forecast/generate for any signed-in session; validates GenerateSkillForecastInputSchema; calls computeSkillForecast; ephemeral (process memory); responds 201; 3 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/forecast/generate) | API-161, TEST-132, TEST-212 |
| SUB-1146 | SUB | MIN-271 | Access control | Who may call POST /api/v1/skills/:skillId/forecast/generate: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/forecast/generate) |  |
| NANO-1978 | NANO | SUB-1146 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/forecast/generate) | ROLE-001 |
| SUB-1147 | SUB | MIN-271 | Request validation | The request is parsed with GenerateSkillForecastInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/forecast/generate) |  |
| SML-946 | SMALL | SUB-1147 | GenerateSkillForecastInputSchema | GenerateSkillForecastInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema) | SCH-116 |
| TNY-509 | TINY | SML-946 | Field forecastHorizonMonths | forecastHorizonMonths (number, optional): must be an integer; minimum 1; maximum 36; default 12 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.forecastHorizonMonths) |  |
| NANO-1979 | NANO | TNY-509 | forecastHorizonMonths: must be an integer | forecastHorizonMonths must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.forecastHorizonMonths) |  |
| NANO-1980 | NANO | TNY-509 | forecastHorizonMonths: minimum 1 | forecastHorizonMonths minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.forecastHorizonMonths) |  |
| NANO-1981 | NANO | TNY-509 | forecastHorizonMonths: maximum 36 | forecastHorizonMonths maximum 36. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.forecastHorizonMonths) |  |
| NANO-1982 | NANO | TNY-509 | forecastHorizonMonths: default 12 | forecastHorizonMonths default 12. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.forecastHorizonMonths) |  |
| TNY-510 | TINY | SML-946 | Field skillCategory | skillCategory (string, optional): maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.skillCategory) |  |
| NANO-1983 | NANO | TNY-510 | skillCategory: maximum 100 characters | skillCategory maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.skillCategory) |  |
| NANO-1984 | NANO | TNY-510 | skillCategory: optional | skillCategory optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.skillCategory) |  |
| TNY-511 | TINY | SML-946 | Field prerequisiteDepth | prerequisiteDepth (number, optional): must be an integer; minimum 0; maximum 10; default 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.prerequisiteDepth) |  |
| NANO-1985 | NANO | TNY-511 | prerequisiteDepth: must be an integer | prerequisiteDepth must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.prerequisiteDepth) |  |
| NANO-1986 | NANO | TNY-511 | prerequisiteDepth: minimum 0 | prerequisiteDepth minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.prerequisiteDepth) |  |
| NANO-1987 | NANO | TNY-511 | prerequisiteDepth: maximum 10 | prerequisiteDepth maximum 10. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.prerequisiteDepth) |  |
| NANO-1988 | NANO | TNY-511 | prerequisiteDepth: default 0 | prerequisiteDepth default 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (GenerateSkillForecastInputSchema.prerequisiteDepth) |  |
| SUB-1148 | SUB | MIN-271 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/forecast/generate) |  |
| SML-947 | SMALL | SUB-1148 | Rule computeSkillForecast | Calls computeSkillForecast (packages/domain/src/skill-forecasting.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skill-forecasting.ts (computeSkillForecast) | RULE-224 |
| SUB-1149 | SUB | MIN-271 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/forecast/generate) |  |
| SUB-1150 | SUB | MIN-271 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/forecast/generate) |  |
| SML-948 | SMALL | SUB-1150 | Enqueue skill.forecast_generated | Dispatches job:skill.forecast_generated; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-042 |
| SUB-1151 | SUB | MIN-271 | Responses | Success 201; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/forecast/generate) |  |
| SML-949 | SMALL | SUB-1151 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/forecast/generate) |  |
| NANO-1989 | NANO | SML-949 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/forecast/generate) |  |
| SML-950 | SMALL | SUB-1151 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/forecast/generate) |  |
| NANO-1990 | NANO | SML-950 | FORBIDDEN 403: Only recruiters and platform admins can regenerate forecasts. | Throws DomainError(FORBIDDEN) "Only recruiters and platform admins can regenerate forecasts." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts | ERR-156 |
| NANO-1991 | NANO | SML-950 | NOT_FOUND 404: Skill with ID "${skillId}" not found. | Throws DomainError(NOT_FOUND) "Skill with ID "${skillId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts | ERR-154 |
| NANO-1992 | NANO | SML-950 | NOT_FOUND 404: No market data has been recorded for this skill yet. | Throws DomainError(NOT_FOUND) "No market data has been recorded for this skill yet." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts | ERR-155 |

### FEAT-042 api/skills/freshness

api/skills/freshness

```mermaid
mindmap
  root((api/skills/freshness))
    MIN_138[MIN-138 Read skills/freshness/my]
      SUB_496[SUB-496 Access control]
        NANO_598[NANO-598 Requires a signed-in session]
      SUB_497[SUB-497 Persistence]
      SUB_498[SUB-498 Responses]
        SML_319[SML-319 Success responses]
          NANO_599[NANO-599 HTTP 200]
        SML_320[SML-320 Failure branches]
          NANO_600[NANO-600 NOT_FOUND 404: Profile not found.]
    MIN_275[MIN-275 Submit skills/freshness]
      SUB_1169[SUB-1169 Access control]
        NANO_2024[NANO-2024 Requires a signed-in session]
      SUB_1170[SUB-1170 Request validation]
        SML_967[SML-967 RegisterSkillFreshnessInputSchema]
          TNY_521[TNY-521 Field skillId]
            NANO_2025[NANO-2025 skillId: minimum 1 characters]
            NANO_2026[NANO-2026 skillId: maximum 100 characters]
          TNY_522[TNY-522 Field category]
            NANO_2027[NANO-2027 category: one of: fast_changing, moderate, stable,...]
            NANO_2028[NANO-2028 category: default moderate]
          TNY_523[TNY-523 Field lastVerifiedAt]
            NANO_2029[NANO-2029 lastVerifiedAt: must be an ISO date-time]
            NANO_2030[NANO-2030 lastVerifiedAt: optional]
          TNY_524[TNY-524 Field verificationSource]
            NANO_2031[NANO-2031 verificationSource: one of: challenge, course, cert...]
            NANO_2032[NANO-2032 verificationSource: default evidence]
      SUB_1171[SUB-1171 Business rules]
        SML_968[SML-968 Rule createSkillFreshnessRecord]
      SUB_1172[SUB-1172 Persistence]
      SUB_1173[SUB-1173 Responses]
        SML_969[SML-969 Success responses]
          NANO_2033[NANO-2033 HTTP 201]
        SML_970[SML-970 Failure branches]
          NANO_2034[NANO-2034 NOT_FOUND 404: Candidate profile required to track...]
          NANO_2035[NANO-2035 VALIDATION_FAILED 422: Skill ID input.skillId is no...]
    MIN_276[MIN-276 Submit skills/freshness/refresh-all]
      SUB_1174[SUB-1174 Access control]
        NANO_2036[NANO-2036 Requires a signed-in session]
      SUB_1175[SUB-1175 Business rules]
        SML_971[SML-971 Rule calculateFreshnessScore]
        SML_1138[SML-1138 Rule isPlatformAdmin]
      SUB_1176[SUB-1176 Persistence]
      SUB_1177[SUB-1177 Responses]
        SML_972[SML-972 Success responses]
          NANO_2038[NANO-2038 HTTP 200]
        SML_973[SML-973 Failure branches]
          NANO_2039[NANO-2039 FORBIDDEN 403: Only a platform admin can recompute...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-042 | MAJOR | MOD-058 | api/skills/freshness |  | IMPLEMENTED |  | apps/api/src/skill-freshness-routes.ts |  |
| MIN-138 | MINOR | FEAT-042 | Read skills/freshness/my | GET /api/v1/skills/freshness/my for any signed-in session; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/skill-freshness-routes.ts (GET /api/v1/skills/freshness/my) | API-059, TEST-131, TEST-211, TEST-273 |
| SUB-496 | SUB | MIN-138 | Access control | Who may call GET /api/v1/skills/freshness/my: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/skills/freshness/my) |  |
| NANO-598 | NANO | SUB-496 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/skills/freshness/my) | ROLE-001 |
| SUB-497 | SUB | MIN-138 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/skills/freshness/my) |  |
| SUB-498 | SUB | MIN-138 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/skills/freshness/my) |  |
| SML-319 | SMALL | SUB-498 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/skills/freshness/my) |  |
| NANO-599 | NANO | SML-319 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/skills/freshness/my) |  |
| SML-320 | SMALL | SUB-498 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (GET /api/v1/skills/freshness/my) |  |
| NANO-600 | NANO | SML-320 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts | ERR-015 |
| MIN-275 | MINOR | FEAT-042 | Submit skills/freshness | POST /api/v1/skills/freshness for any signed-in session; validates RegisterSkillFreshnessInputSchema; calls createSkillFreshnessRecord; durable (PostgreSQL); responds 201; 2 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness) | API-058, TEST-084, TEST-131, TEST-173, TEST-211, TEST-273 ... |
| SUB-1169 | SUB | MIN-275 | Access control | Who may call POST /api/v1/skills/freshness: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness) |  |
| NANO-2024 | NANO | SUB-1169 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness) | ROLE-001 |
| SUB-1170 | SUB | MIN-275 | Request validation | The request is parsed with RegisterSkillFreshnessInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness) |  |
| SML-967 | SMALL | SUB-1170 | RegisterSkillFreshnessInputSchema | RegisterSkillFreshnessInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema) | SCH-086 |
| TNY-521 | TINY | SML-967 | Field skillId | skillId (string, required): minimum 1 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.skillId) |  |
| NANO-2025 | NANO | TNY-521 | skillId: minimum 1 characters | skillId minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.skillId) |  |
| NANO-2026 | NANO | TNY-521 | skillId: maximum 100 characters | skillId maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.skillId) |  |
| TNY-522 | TINY | SML-967 | Field category | category (enum, optional): one of: fast_changing, moderate, stable, foundational; default 'moderate' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.category) |  |
| NANO-2027 | NANO | TNY-522 | category: one of: fast_changing, moderate, stable, foundational | category one of: fast_changing, moderate, stable, foundational. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.category) |  |
| NANO-2028 | NANO | TNY-522 | category: default 'moderate' | category default 'moderate'; message "moderate". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.category) |  |
| TNY-523 | TINY | SML-967 | Field lastVerifiedAt | lastVerifiedAt (string, optional): must be an ISO date-time; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.lastVerifiedAt) |  |
| NANO-2029 | NANO | TNY-523 | lastVerifiedAt: must be an ISO date-time | lastVerifiedAt must be an ISO date-time. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.lastVerifiedAt) |  |
| NANO-2030 | NANO | TNY-523 | lastVerifiedAt: optional | lastVerifiedAt optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.lastVerifiedAt) |  |
| TNY-524 | TINY | SML-967 | Field verificationSource | verificationSource (enum, optional): one of: challenge, course, certification, evidence, self_attestation; default 'evidence' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.verificationSource) |  |
| NANO-2031 | NANO | TNY-524 | verificationSource: one of: challenge, course, certification, evidence, self_attestation | verificationSource one of: challenge, course, certification, evidence, self_attestation. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.verificationSource) |  |
| NANO-2032 | NANO | TNY-524 | verificationSource: default 'evidence' | verificationSource default 'evidence'; message "evidence". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterSkillFreshnessInputSchema.verificationSource) |  |
| SUB-1171 | SUB | MIN-275 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness) |  |
| SML-968 | SMALL | SUB-1171 | Rule createSkillFreshnessRecord | Calls createSkillFreshnessRecord (packages/domain/src/skill-decay.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skill-decay.ts (createSkillFreshnessRecord) | RULE-221 |
| SUB-1172 | SUB | MIN-275 | Persistence | Durable: writes go through the PostgreSQL store; store calls skillFreshness.save. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness) |  |
| SUB-1173 | SUB | MIN-275 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness) |  |
| SML-969 | SMALL | SUB-1173 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness) |  |
| NANO-2033 | NANO | SML-969 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness) |  |
| SML-970 | SMALL | SUB-1173 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness) |  |
| NANO-2034 | NANO | SML-970 | NOT_FOUND 404: Candidate profile required to track skill freshness. | Throws DomainError(NOT_FOUND) "Candidate profile required to track skill freshness." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts | ERR-062 |
| NANO-2035 | NANO | SML-970 | VALIDATION_FAILED 422: Skill ID ${input.skillId} is not a valid canonical skill (BR-144). | Throws DomainError(VALIDATION_FAILED) "Skill ID ${input.skillId} is not a valid canonical skill (BR-144)." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts | ERR-063 |
| MIN-276 | MINOR | FEAT-042 | Submit skills/freshness/refresh-all | POST /api/v1/skills/freshness/refresh-all for any signed-in session; calls calculateFreshnessScore, isPlatformAdmin; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness/refresh-all) | API-062, TEST-131, TEST-211, TEST-281 |
| SUB-1174 | SUB | MIN-276 | Access control | Who may call POST /api/v1/skills/freshness/refresh-all: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness/refresh-all) |  |
| NANO-2036 | NANO | SUB-1174 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness/refresh-all) | ROLE-001 |
| SUB-1175 | SUB | MIN-276 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness/refresh-all) |  |
| SML-971 | SMALL | SUB-1175 | Rule calculateFreshnessScore | Calls calculateFreshnessScore (packages/domain/src/skill-decay.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skill-decay.ts (calculateFreshnessScore) | RULE-220 |
| SML-1138 | SMALL | SUB-1175 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1176 | SUB | MIN-276 | Persistence | Durable: writes go through the PostgreSQL store; store calls skillFreshness.eraseCandidate, skillFreshness.save. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness/refresh-all) |  |
| SUB-1177 | SUB | MIN-276 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness/refresh-all) |  |
| SML-972 | SMALL | SUB-1177 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness/refresh-all) |  |
| NANO-2038 | NANO | SML-972 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness/refresh-all) |  |
| SML-973 | SMALL | SUB-1177 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/freshness/refresh-all) |  |
| NANO-2039 | NANO | SML-973 | FORBIDDEN 403: Only a platform admin can recompute every freshness score. | Throws DomainError(FORBIDDEN) "Only a platform admin can recompute every freshness score." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts | ERR-067 |

### FEAT-021 api/skills/graph

api/skills/graph

```mermaid
mindmap
  root((api/skills/graph))
    MIN_133[MIN-133 Read skills/:id/graph]
      SUB_475[SUB-475 Access control]
        NANO_577[NANO-577 Open to anonymous callers]
      SUB_476[SUB-476 Business rules]
        SML_1174[SML-1174 Rule assertCanPublishAnotherJob]
        SML_305[SML-305 Rule traverseSkillGraph]
        SML_1175[SML-1175 Rule effectiveEntitlements]
        SML_1176[SML-1176 Rule canCreateOrganization]
      SUB_477[SUB-477 Persistence]
      SUB_478[SUB-478 Responses]
        SML_306[SML-306 Success responses]
          NANO_578[NANO-578 HTTP 200]
        SML_307[SML-307 Failure branches]
          NANO_579[NANO-579 NOT_FOUND 404: Skill with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-021 | MAJOR | MOD-058 | api/skills/graph |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-133 | MINOR | FEAT-021 | Read skills/:id/graph | GET /api/v1/skills/:id/graph for anyone (public); calls assertCanPublishAnotherJob, traverseSkillGraph, effectiveEntitlements, canCreateOrganization; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/skills/:id/graph) | API-025, TEST-103, TEST-145, TEST-181, TEST-273 |
| SUB-475 | SUB | MIN-133 | Access control | Who may call GET /api/v1/skills/:id/graph: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills/:id/graph) |  |
| NANO-577 | NANO | SUB-475 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills/:id/graph) | ROLE-001 |
| SUB-476 | SUB | MIN-133 | Business rules | Domain functions from packages/domain called by the handler (4). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills/:id/graph) |  |
| SML-1174 | SMALL | SUB-476 | Rule assertCanPublishAnotherJob | Calls assertCanPublishAnotherJob (packages/domain/src/billing.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/billing.ts (assertCanPublishAnotherJob) | RULE-072 |
| SML-305 | SMALL | SUB-476 | Rule traverseSkillGraph | Calls traverseSkillGraph (packages/domain/src/skills.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skills.ts (traverseSkillGraph) | RULE-228 |
| SML-1175 | SMALL | SUB-476 | Rule effectiveEntitlements | Calls effectiveEntitlements (packages/domain/src/stripe-billing.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/stripe-billing.ts (effectiveEntitlements) | RULE-232 |
| SML-1176 | SMALL | SUB-476 | Rule canCreateOrganization | Calls canCreateOrganization (packages/domain/src/org-roles.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/org-roles.ts (canCreateOrganization) | RULE-332 |
| SUB-477 | SUB | MIN-133 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills/:id/graph) |  |
| SUB-478 | SUB | MIN-133 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills/:id/graph) |  |
| SML-306 | SMALL | SUB-478 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills/:id/graph) |  |
| NANO-578 | NANO | SML-306 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills/:id/graph) |  |
| SML-307 | SMALL | SUB-478 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/skills/:id/graph) |  |
| NANO-579 | NANO | SML-307 | NOT_FOUND 404: Skill with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Skill with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-029 |

### FEAT-094 api/skills/market-signals

api/skills/market-signals

```mermaid
mindmap
  root((api/skills/market-signals))
    MIN_272[MIN-272 Submit skills/:skillId/market-signals]
      SUB_1152[SUB-1152 Access control]
        NANO_1993[NANO-1993 Requires a signed-in session]
      SUB_1153[SUB-1153 Request validation]
        SML_951[SML-951 RecordSkillMarketSignalInputSchema]
          TNY_512[TNY-512 Field demandPostingsCount]
            NANO_1994[NANO-1994 demandPostingsCount: must be an integer]
            NANO_1995[NANO-1995 demandPostingsCount: minimum 0]
          TNY_513[TNY-513 Field activeCandidatesCount]
            NANO_1996[NANO-1996 activeCandidatesCount: must be an integer]
            NANO_1997[NANO-1997 activeCandidatesCount: minimum 0]
          TNY_514[TNY-514 Field avgSalaryOffered]
            NANO_1998[NANO-1998 avgSalaryOffered: must be positive]
            NANO_1999[NANO-1999 avgSalaryOffered: optional]
          TNY_515[TNY-515 Field geographicRegion]
            NANO_2000[NANO-2000 geographicRegion: minimum 1 characters]
            NANO_2001[NANO-2001 geographicRegion: maximum 100 characters]
            NANO_2002[NANO-2002 geographicRegion: default Global]
          TNY_516[TNY-516 Field industry]
            NANO_2003[NANO-2003 industry: minimum 1 characters]
            NANO_2004[NANO-2004 industry: maximum 100 characters]
            NANO_2005[NANO-2005 industry: default Technology]
      SUB_1154[SUB-1154 Business rules]
        SML_952[SML-952 Rule assertPlatformAdmin]
        SML_953[SML-953 Rule recordSkillMarketSignal]
      SUB_1155[SUB-1155 Persistence - PARTIAL]
      SUB_1156[SUB-1156 Background work]
        SML_954[SML-954 Enqueue skill.market_signal_recorded - PARTIAL]
      SUB_1157[SUB-1157 Responses]
        SML_955[SML-955 Success responses]
          NANO_2006[NANO-2006 HTTP 201]
        SML_956[SML-956 Failure branches]
          NANO_2007[NANO-2007 NOT_FOUND 404: Skill with ID skillId not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-094 | MAJOR | MOD-058 | api/skills/market-signals |  | IMPLEMENTED |  | apps/api/src/skill-forecast-routes.ts |  |
| MIN-272 | MINOR | FEAT-094 | Submit skills/:skillId/market-signals | 2. Record Real-time Labor Market Signal for a Skill POST /api/v1/skills/:skillId/market-signals for any signed-in session; validates RecordSkillMarketSignalInputSchema; calls assertPlatformAdmin, recordSkillMarketSignal; ephemeral (process memory); responds 201; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/market-signals) | API-159, TEST-132, TEST-212 |
| SUB-1152 | SUB | MIN-272 | Access control | Who may call POST /api/v1/skills/:skillId/market-signals: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/market-signals) |  |
| NANO-1993 | NANO | SUB-1152 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/market-signals) | ROLE-001 |
| SUB-1153 | SUB | MIN-272 | Request validation | The request is parsed with RecordSkillMarketSignalInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/market-signals) |  |
| SML-951 | SMALL | SUB-1153 | RecordSkillMarketSignalInputSchema | RecordSkillMarketSignalInputSchema: 5 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema) | SCH-115 |
| TNY-512 | TINY | SML-951 | Field demandPostingsCount | demandPostingsCount (number, required): must be an integer; minimum 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.demandPostingsCount) |  |
| NANO-1994 | NANO | TNY-512 | demandPostingsCount: must be an integer | demandPostingsCount must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.demandPostingsCount) |  |
| NANO-1995 | NANO | TNY-512 | demandPostingsCount: minimum 0 | demandPostingsCount minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.demandPostingsCount) |  |
| TNY-513 | TINY | SML-951 | Field activeCandidatesCount | activeCandidatesCount (number, required): must be an integer; minimum 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.activeCandidatesCount) |  |
| NANO-1996 | NANO | TNY-513 | activeCandidatesCount: must be an integer | activeCandidatesCount must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.activeCandidatesCount) |  |
| NANO-1997 | NANO | TNY-513 | activeCandidatesCount: minimum 0 | activeCandidatesCount minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.activeCandidatesCount) |  |
| TNY-514 | TINY | SML-951 | Field avgSalaryOffered | avgSalaryOffered (number, optional): must be positive; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.avgSalaryOffered) |  |
| NANO-1998 | NANO | TNY-514 | avgSalaryOffered: must be positive | avgSalaryOffered must be positive. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.avgSalaryOffered) |  |
| NANO-1999 | NANO | TNY-514 | avgSalaryOffered: optional | avgSalaryOffered optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.avgSalaryOffered) |  |
| TNY-515 | TINY | SML-951 | Field geographicRegion | geographicRegion (string, optional): minimum 1 characters; maximum 100 characters; default 'Global' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.geographicRegion) |  |
| NANO-2000 | NANO | TNY-515 | geographicRegion: minimum 1 characters | geographicRegion minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.geographicRegion) |  |
| NANO-2001 | NANO | TNY-515 | geographicRegion: maximum 100 characters | geographicRegion maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.geographicRegion) |  |
| NANO-2002 | NANO | TNY-515 | geographicRegion: default 'Global' | geographicRegion default 'Global'; message "Global". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.geographicRegion) |  |
| TNY-516 | TINY | SML-951 | Field industry | industry (string, optional): minimum 1 characters; maximum 100 characters; default 'Technology' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.industry) |  |
| NANO-2003 | NANO | TNY-516 | industry: minimum 1 characters | industry minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.industry) |  |
| NANO-2004 | NANO | TNY-516 | industry: maximum 100 characters | industry maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.industry) |  |
| NANO-2005 | NANO | TNY-516 | industry: default 'Technology' | industry default 'Technology'; message "Technology". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordSkillMarketSignalInputSchema.industry) |  |
| SUB-1154 | SUB | MIN-272 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/market-signals) |  |
| SML-952 | SMALL | SUB-1154 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SML-953 | SMALL | SUB-1154 | Rule recordSkillMarketSignal | Calls recordSkillMarketSignal (packages/domain/src/skill-forecasting.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skill-forecasting.ts (recordSkillMarketSignal) | RULE-223 |
| SUB-1155 | SUB | MIN-272 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/market-signals) |  |
| SUB-1156 | SUB | MIN-272 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/market-signals) |  |
| SML-954 | SMALL | SUB-1156 | Enqueue skill.market_signal_recorded | Dispatches job:skill.market_signal_recorded; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-043 |
| SUB-1157 | SUB | MIN-272 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/market-signals) |  |
| SML-955 | SMALL | SUB-1157 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/market-signals) |  |
| NANO-2006 | NANO | SML-955 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/market-signals) |  |
| SML-956 | SMALL | SUB-1157 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts (POST /api/v1/skills/:skillId/market-signals) |  |
| NANO-2007 | NANO | SML-956 | NOT_FOUND 404: Skill with ID "${skillId}" not found. | Throws DomainError(NOT_FOUND) "Skill with ID "${skillId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-forecast-routes.ts | ERR-154 |

### FEAT-250 api/skills/profile

api/skills/profile

```mermaid
mindmap
  root((api/skills/profile))
    MIN_443[MIN-443 Read skills/profile/me]
      SUB_1248[SUB-1248 Access control]
        NANO_2612[NANO-2612 Requires a signed-in session]
      SUB_1249[SUB-1249 Business rules]
        SML_1031[SML-1031 Rule planCareerGoal]
      SUB_1250[SUB-1250 Persistence]
      SUB_1251[SUB-1251 Responses]
        SML_1032[SML-1032 Success responses]
          NANO_2613[NANO-2613 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-250 | MAJOR | MOD-058 | api/skills/profile |  | IMPLEMENTED |  | apps/api/src/skill-routes.ts |  |
| MIN-443 | MINOR | FEAT-250 | Read skills/profile/me | Skill profile (TS-07): derived from the skill-signal ledger, strongest skills first. Each entry names the evidence it rests on, so the rung is explained rather than asserted. GET /api/v1/skills/profile/me for any signed-in session; calls planCareerGoal; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/skill-routes.ts (GET /api/v1/skills/profile/me) | API-297, TEST-236, TEST-243, TEST-253 |
| SUB-1248 | SUB | MIN-443 | Access control | Who may call GET /api/v1/skills/profile/me: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/skills/profile/me) |  |
| NANO-2612 | NANO | SUB-1248 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/skills/profile/me) | ROLE-001 |
| SUB-1249 | SUB | MIN-443 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/skills/profile/me) |  |
| SML-1031 | SMALL | SUB-1249 | Rule planCareerGoal | Calls planCareerGoal (packages/domain/src/career-goals.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/career-goals.ts (planCareerGoal) | RULE-287 |
| SUB-1250 | SUB | MIN-443 | Persistence | Durable: writes go through the PostgreSQL store; store calls careerGoals.get. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/skills/profile/me) |  |
| SUB-1251 | SUB | MIN-443 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/skills/profile/me) |  |
| SML-1032 | SMALL | SUB-1251 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/skills/profile/me) |  |
| NANO-2613 | NANO | SML-1032 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-routes.ts (GET /api/v1/skills/profile/me) |  |

### FEAT-020 api/skills/relationships

api/skills/relationships

```mermaid
mindmap
  root((api/skills/relationships))
    MIN_277[MIN-277 Submit skills/relationships]
      SUB_1178[SUB-1178 Access control]
        NANO_2040[NANO-2040 Requires a signed-in session]
      SUB_1179[SUB-1179 Request validation]
        SML_974[SML-974 CreateSkillRelationshipInputSchema]
          TNY_525[TNY-525 Field sourceSkillId]
          TNY_526[TNY-526 Field targetSkillId]
          TNY_527[TNY-527 Field relationshipType]
            NANO_2044[NANO-2044 relationshipType: one of: prerequisite_of, subskill...]
          TNY_528[TNY-528 Field weight]
            NANO_2045[NANO-2045 weight: minimum 0]
            NANO_2046[NANO-2046 weight: maximum 1]
            NANO_2047[NANO-2047 weight: default 1.0]
      SUB_1180[SUB-1180 Business rules]
        SML_975[SML-975 Rule createSkillRelationship]
        SML_1139[SML-1139 Rule isPlatformAdmin]
      SUB_1181[SUB-1181 Persistence]
      SUB_1182[SUB-1182 Responses]
        SML_976[SML-976 Success responses]
          NANO_2048[NANO-2048 HTTP 201]
        SML_977[SML-977 Failure branches]
          NANO_2049[NANO-2049 UNAUTHORIZED 403: Only Platform Admins may define s...]
          NANO_2050[NANO-2050 NOT_FOUND 404: Source skill input.sourceSkillId not...]
          NANO_2051[NANO-2051 NOT_FOUND 404: Target skill input.targetSkillId not...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-020 | MAJOR | MOD-058 | api/skills/relationships |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-277 | MINOR | FEAT-020 | Submit skills/relationships | POST /api/v1/skills/relationships for any signed-in session; validates CreateSkillRelationshipInputSchema; calls createSkillRelationship, isPlatformAdmin; durable (PostgreSQL); responds 201; 3 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/skills/relationships) | API-024, TEST-103, TEST-213, TEST-273 |
| SUB-1178 | SUB | MIN-277 | Access control | Who may call POST /api/v1/skills/relationships: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills/relationships) |  |
| NANO-2040 | NANO | SUB-1178 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills/relationships) | ROLE-001 |
| SUB-1179 | SUB | MIN-277 | Request validation | The request is parsed with CreateSkillRelationshipInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills/relationships) |  |
| SML-974 | SMALL | SUB-1179 | CreateSkillRelationshipInputSchema | CreateSkillRelationshipInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillRelationshipInputSchema) | SCH-013 |
| TNY-525 | TINY | SML-974 | Field sourceSkillId | sourceSkillId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillRelationshipInputSchema.sourceSkillId) |  |
| TNY-526 | TINY | SML-974 | Field targetSkillId | targetSkillId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillRelationshipInputSchema.targetSkillId) |  |
| TNY-527 | TINY | SML-974 | Field relationshipType | relationshipType (enum, required): one of: prerequisite_of, subskill_of, supersedes, correlates_with | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillRelationshipInputSchema.relationshipType) |  |
| NANO-2044 | NANO | TNY-527 | relationshipType: one of: prerequisite_of, subskill_of, supersedes, correlates_with | relationshipType one of: prerequisite_of, subskill_of, supersedes, correlates_with. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillRelationshipInputSchema.relationshipType) |  |
| TNY-528 | TINY | SML-974 | Field weight | weight (number, optional): minimum 0; maximum 1; default 1.0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillRelationshipInputSchema.weight) |  |
| NANO-2045 | NANO | TNY-528 | weight: minimum 0 | weight minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillRelationshipInputSchema.weight) |  |
| NANO-2046 | NANO | TNY-528 | weight: maximum 1 | weight maximum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillRelationshipInputSchema.weight) |  |
| NANO-2047 | NANO | TNY-528 | weight: default 1.0 | weight default 1.0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateSkillRelationshipInputSchema.weight) |  |
| SUB-1180 | SUB | MIN-277 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills/relationships) |  |
| SML-975 | SMALL | SUB-1180 | Rule createSkillRelationship | Calls createSkillRelationship (packages/domain/src/skills.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skills.ts (createSkillRelationship) | RULE-227 |
| SML-1139 | SMALL | SUB-1180 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1181 | SUB | MIN-277 | Persistence | Durable: writes go through the PostgreSQL store; store calls skillRelationships.insert. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills/relationships) |  |
| SUB-1182 | SUB | MIN-277 | Responses | Success 201; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills/relationships) |  |
| SML-976 | SMALL | SUB-1182 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills/relationships) |  |
| NANO-2048 | NANO | SML-976 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills/relationships) |  |
| SML-977 | SMALL | SUB-1182 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/skills/relationships) |  |
| NANO-2049 | NANO | SML-977 | UNAUTHORIZED 403: Only Platform Admins may define skill relationships (BR-141). | Throws DomainError(UNAUTHORIZED) "Only Platform Admins may define skill relationships (BR-141)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-026 |
| NANO-2050 | NANO | SML-977 | NOT_FOUND 404: Source skill ${input.sourceSkillId} not found. | Throws DomainError(NOT_FOUND) "Source skill ${input.sourceSkillId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-027 |
| NANO-2051 | NANO | SML-977 | NOT_FOUND 404: Target skill ${input.targetSkillId} not found. | Throws DomainError(NOT_FOUND) "Target skill ${input.targetSkillId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-028 |

### FEAT-044 api/skills/reverify

api/skills/reverify

```mermaid
mindmap
  root((api/skills/reverify))
    MIN_273[MIN-273 Submit skills/:skillId/reverify]
      SUB_1158[SUB-1158 Access control]
        NANO_2008[NANO-2008 Requires a signed-in session]
      SUB_1159[SUB-1159 Request validation]
        SML_957[SML-957 ReverifySkillInputSchema]
          TNY_517[TNY-517 Field source]
            NANO_2009[NANO-2009 source: one of: challenge, course, certification, e...]
            NANO_2010[NANO-2010 source: default self_attestation]
      SUB_1160[SUB-1160 Business rules]
        SML_958[SML-958 Rule createSkillFreshnessRecord]
        SML_959[SML-959 Rule reverifySkill]
      SUB_1161[SUB-1161 Persistence]
      SUB_1162[SUB-1162 Responses]
        SML_960[SML-960 Success responses]
          NANO_2011[NANO-2011 HTTP 200]
        SML_961[SML-961 Failure branches]
          NANO_2012[NANO-2012 NOT_FOUND 404: Candidate profile required for skill...]
          NANO_2013[NANO-2013 VALIDATION_FAILED 422: Skill ID skillId is not a va...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-044 | MAJOR | MOD-058 | api/skills/reverify |  | IMPLEMENTED |  | apps/api/src/skill-freshness-routes.ts |  |
| MIN-273 | MINOR | FEAT-044 | Submit skills/:skillId/reverify | POST /api/v1/skills/:skillId/reverify for any signed-in session; validates ReverifySkillInputSchema; calls createSkillFreshnessRecord, reverifySkill; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/:skillId/reverify) | API-061, TEST-131, TEST-211, TEST-273, TEST-281 |
| SUB-1158 | SUB | MIN-273 | Access control | Who may call POST /api/v1/skills/:skillId/reverify: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/:skillId/reverify) |  |
| NANO-2008 | NANO | SUB-1158 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/:skillId/reverify) | ROLE-001 |
| SUB-1159 | SUB | MIN-273 | Request validation | The request is parsed with ReverifySkillInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/:skillId/reverify) |  |
| SML-957 | SMALL | SUB-1159 | ReverifySkillInputSchema | ReverifySkillInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ReverifySkillInputSchema) | SCH-087 |
| TNY-517 | TINY | SML-957 | Field source | source (enum, optional): one of: challenge, course, certification, evidence, self_attestation; default 'self_attestation' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ReverifySkillInputSchema.source) |  |
| NANO-2009 | NANO | TNY-517 | source: one of: challenge, course, certification, evidence, self_attestation | source one of: challenge, course, certification, evidence, self_attestation. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ReverifySkillInputSchema.source) |  |
| NANO-2010 | NANO | TNY-517 | source: default 'self_attestation' | source default 'self_attestation'; message "self_attestation". | IMPLEMENTED | VERIFIED | packages/contracts/src/index.ts (ReverifySkillInputSchema.source) | TEST-173, TEST-211, TEST-131, TEST-273, TEST-059 |
| SUB-1160 | SUB | MIN-273 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/:skillId/reverify) |  |
| SML-958 | SMALL | SUB-1160 | Rule createSkillFreshnessRecord | Calls createSkillFreshnessRecord (packages/domain/src/skill-decay.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skill-decay.ts (createSkillFreshnessRecord) | RULE-221 |
| SML-959 | SMALL | SUB-1160 | Rule reverifySkill | Calls reverifySkill (packages/domain/src/skill-decay.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/skill-decay.ts (reverifySkill) | RULE-222 |
| SUB-1161 | SUB | MIN-273 | Persistence | Durable: writes go through the PostgreSQL store; store calls skillFreshness.save. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/:skillId/reverify) |  |
| SUB-1162 | SUB | MIN-273 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/:skillId/reverify) |  |
| SML-960 | SMALL | SUB-1162 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/:skillId/reverify) |  |
| NANO-2011 | NANO | SML-960 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/:skillId/reverify) |  |
| SML-961 | SMALL | SUB-1162 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts (POST /api/v1/skills/:skillId/reverify) |  |
| NANO-2012 | NANO | SML-961 | NOT_FOUND 404: Candidate profile required for skill re-verification. | Throws DomainError(NOT_FOUND) "Candidate profile required for skill re-verification." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts | ERR-066 |
| NANO-2013 | NANO | SML-961 | VALIDATION_FAILED 422: Skill ID ${skillId} is not a valid canonical skill (BR-144). | Throws DomainError(VALIDATION_FAILED) "Skill ID ${skillId} is not a valid canonical skill (BR-144)." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/skill-freshness-routes.ts | ERR-039 |


## api/threads (MOD-076)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/threads in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 3, MINOR 5, SUB 24, SMALL 35, TINY 6, NANO 37. **Status:** IMPLEMENTED 109, PARTIALLY_IMPLEMENTED 2. **Verification:** PATH_LEVEL 86, UNKNOWN 2, VERIFIED 19.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-280 no first-party web caller found.

**Called from (web screens and components):** FEAT-165 Screen /hiring/jobs/:id, FEAT-171 Screen /messages, FEAT-172 Screen /messages/:id

### Module map (to minor features)

```mermaid
mindmap
  root((api/threads))
    FEAT_071[FEAT-071 api/threads]
      MIN_139[MIN-139 Read threads]
      MIN_140[MIN-140 Read threads/:id]
      MIN_278[MIN-278 Submit threads]
    FEAT_072[FEAT-072 api/threads/messages]
      MIN_279[MIN-279 Submit threads/:id/messages]
    FEAT_073[FEAT-073 api/threads/read]
      MIN_280[MIN-280 Submit threads/:id/read]
```

### FEAT-071 api/threads

api/threads

```mermaid
mindmap
  root((api/threads))
    MIN_139[MIN-139 Read threads]
      SUB_499[SUB-499 Access control]
        NANO_601[NANO-601 Requires a signed-in session]
      SUB_500[SUB-500 Business rules]
        SML_321[SML-321 Rule calculateUnreadCount]
      SUB_501[SUB-501 Persistence]
      SUB_502[SUB-502 Responses]
        SML_322[SML-322 Success responses]
          NANO_602[NANO-602 HTTP 200]
        SML_323[SML-323 Failure branches]
          NANO_603[NANO-603 NOT_FOUND 404: Profile not found.]
    MIN_140[MIN-140 Read threads/:id]
      SUB_503[SUB-503 Access control]
        NANO_604[NANO-604 Requires a signed-in session]
      SUB_504[SUB-504 Business rules]
        SML_324[SML-324 Rule assertThreadParticipant]
        SML_325[SML-325 Rule calculateUnreadCount]
      SUB_505[SUB-505 Persistence]
        SML_326[SML-326 Writes thread_participants]
        SML_327[SML-327 Writes notifications]
      SUB_506[SUB-506 Responses]
        SML_328[SML-328 Success responses]
          NANO_605[NANO-605 HTTP 200]
        SML_329[SML-329 Failure branches]
          NANO_606[NANO-606 NOT_FOUND 404: Profile not found.]
          NANO_607[NANO-607 NOT_FOUND 404: Thread with ID id not found.]
    MIN_278[MIN-278 Submit threads]
      SUB_1183[SUB-1183 Access control]
        NANO_2052[NANO-2052 Requires a signed-in session]
      SUB_1184[SUB-1184 Request validation]
        SML_978[SML-978 CreateThreadInputSchema]
          TNY_529[TNY-529 Field recipientId]
          TNY_530[TNY-530 Field initialMessage]
            NANO_2054[NANO-2054 initialMessage: minimum 1 characters]
            NANO_2055[NANO-2055 initialMessage: maximum 5000 characters]
          TNY_531[TNY-531 Field subject]
            NANO_2056[NANO-2056 subject: maximum 200 characters]
            NANO_2057[NANO-2057 subject: optional]
          TNY_532[TNY-532 Field clientMessageId]
            NANO_2058[NANO-2058 clientMessageId: maximum 100 characters]
            NANO_2059[NANO-2059 clientMessageId: optional]
      SUB_1185[SUB-1185 Business rules]
        SML_979[SML-979 Rule createThreadEntities]
        SML_980[SML-980 Rule createMessageEntity]
      SUB_1186[SUB-1186 Persistence]
        SML_981[SML-981 Writes message_threads]
        SML_982[SML-982 Writes thread_participants]
      SUB_1187[SUB-1187 Background work]
        SML_983[SML-983 Enqueue messaging.message.sent - PARTIAL]
      SUB_1188[SUB-1188 Responses]
        SML_984[SML-984 Success responses]
          NANO_2060[NANO-2060 HTTP 200]
        SML_985[SML-985 Failure branches]
          NANO_2061[NANO-2061 NOT_FOUND 404: Profile not found. Please create a p...]
          NANO_2062[NANO-2062 NOT_FOUND 404: Recipient profile not found.]
          NANO_2063[NANO-2063 VALIDATION_FAILED 422: Cannot start a direct messag...]
          NANO_2064[NANO-2064 FORBIDDEN 403: You can message people you are conne...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-071 | MAJOR | MOD-076 | api/threads |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-139 | MINOR | FEAT-071 | Read threads | Messaging Endpoints (F-10) GET /api/v1/threads for any signed-in session; calls calculateUnreadCount; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/threads) | API-112, TEST-112, TEST-113, TEST-116, TEST-155 |
| SUB-499 | SUB | MIN-139 | Access control | Who may call GET /api/v1/threads: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads) |  |
| NANO-601 | NANO | SUB-499 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads) | ROLE-001 |
| SUB-500 | SUB | MIN-139 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads) |  |
| SML-321 | SMALL | SUB-500 | Rule calculateUnreadCount | Calls calculateUnreadCount (packages/domain/src/messaging.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/messaging.ts (calculateUnreadCount) | RULE-146 |
| SUB-501 | SUB | MIN-139 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads) |  |
| SUB-502 | SUB | MIN-139 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads) |  |
| SML-322 | SMALL | SUB-502 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads) |  |
| NANO-602 | NANO | SML-322 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads) |  |
| SML-323 | SMALL | SUB-502 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads) |  |
| NANO-603 | NANO | SML-323 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-015 |
| MIN-140 | MINOR | FEAT-071 | Read threads/:id | GET /api/v1/threads/:id for any signed-in session; calls assertThreadParticipant, calculateUnreadCount; durable (PostgreSQL); writes thread_participants, notifications; responds 200; 2 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/threads/:id) | API-114, TEST-112, TEST-113, TEST-155, TEST-192 |
| SUB-503 | SUB | MIN-140 | Access control | Who may call GET /api/v1/threads/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads/:id) |  |
| NANO-604 | NANO | SUB-503 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads/:id) | ROLE-001 |
| SUB-504 | SUB | MIN-140 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads/:id) |  |
| SML-324 | SMALL | SUB-504 | Rule assertThreadParticipant | Calls assertThreadParticipant (packages/domain/src/messaging.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/messaging.ts (assertThreadParticipant) | RULE-144 |
| SML-325 | SMALL | SUB-504 | Rule calculateUnreadCount | Calls calculateUnreadCount (packages/domain/src/messaging.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/messaging.ts (calculateUnreadCount) | RULE-146 |
| SUB-505 | SUB | MIN-140 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads/:id) |  |
| SML-326 | SMALL | SUB-505 | Writes thread_participants | Writes table thread_participants (00006_messaging_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00006_messaging_schema.sql (thread_participants) | DB-027 |
| SML-327 | SMALL | SUB-505 | Writes notifications | Writes table notifications (00007_notifications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00007_notifications_schema.sql (notifications) | DB-029 |
| SUB-506 | SUB | MIN-140 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads/:id) |  |
| SML-328 | SMALL | SUB-506 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads/:id) |  |
| NANO-605 | NANO | SML-328 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads/:id) |  |
| SML-329 | SMALL | SUB-506 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/threads/:id) |  |
| NANO-606 | NANO | SML-329 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-015 |
| NANO-607 | NANO | SML-329 | NOT_FOUND 404: Thread with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Thread with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-130 |
| MIN-278 | MINOR | FEAT-071 | Submit threads | POST /api/v1/threads for any signed-in session; validates CreateThreadInputSchema; calls createThreadEntities, createMessageEntity; durable (PostgreSQL); writes message_threads, thread_participants; responds 200; 4 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/threads) | API-113, TEST-112, TEST-113, TEST-116, TEST-155, TEST-191 ... |
| SUB-1183 | SUB | MIN-278 | Access control | Who may call POST /api/v1/threads: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads) |  |
| NANO-2052 | NANO | SUB-1183 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads) | ROLE-001 |
| SUB-1184 | SUB | MIN-278 | Request validation | The request is parsed with CreateThreadInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads) |  |
| SML-978 | SMALL | SUB-1184 | CreateThreadInputSchema | CreateThreadInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateThreadInputSchema) | SCH-027 |
| TNY-529 | TINY | SML-978 | Field recipientId | recipientId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateThreadInputSchema.recipientId) |  |
| TNY-530 | TINY | SML-978 | Field initialMessage | initialMessage (string, required): minimum 1 characters; maximum 5000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateThreadInputSchema.initialMessage) |  |
| NANO-2054 | NANO | TNY-530 | initialMessage: minimum 1 characters | initialMessage minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateThreadInputSchema.initialMessage) |  |
| NANO-2055 | NANO | TNY-530 | initialMessage: maximum 5000 characters | initialMessage maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateThreadInputSchema.initialMessage) |  |
| TNY-531 | TINY | SML-978 | Field subject | subject (string, optional): maximum 200 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateThreadInputSchema.subject) |  |
| NANO-2056 | NANO | TNY-531 | subject: maximum 200 characters | subject maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateThreadInputSchema.subject) |  |
| NANO-2057 | NANO | TNY-531 | subject: optional | subject optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateThreadInputSchema.subject) |  |
| TNY-532 | TINY | SML-978 | Field clientMessageId | clientMessageId (string, optional): maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateThreadInputSchema.clientMessageId) |  |
| NANO-2058 | NANO | TNY-532 | clientMessageId: maximum 100 characters | clientMessageId maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateThreadInputSchema.clientMessageId) |  |
| NANO-2059 | NANO | TNY-532 | clientMessageId: optional | clientMessageId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateThreadInputSchema.clientMessageId) |  |
| SUB-1185 | SUB | MIN-278 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads) |  |
| SML-979 | SMALL | SUB-1185 | Rule createThreadEntities | Calls createThreadEntities (packages/domain/src/messaging.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/messaging.ts (createThreadEntities) | RULE-143 |
| SML-980 | SMALL | SUB-1185 | Rule createMessageEntity | Calls createMessageEntity (packages/domain/src/messaging.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/messaging.ts (createMessageEntity) | RULE-145 |
| SUB-1186 | SUB | MIN-278 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads) |  |
| SML-981 | SMALL | SUB-1186 | Writes message_threads | Writes table message_threads (00006_messaging_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00006_messaging_schema.sql (message_threads) | DB-026 |
| SML-982 | SMALL | SUB-1186 | Writes thread_participants | Writes table thread_participants (00006_messaging_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00006_messaging_schema.sql (thread_participants) | DB-027 |
| SUB-1187 | SUB | MIN-278 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads) |  |
| SML-983 | SMALL | SUB-1187 | Enqueue messaging.message.sent | Dispatches job:messaging.message.sent; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-030 |
| SUB-1188 | SUB | MIN-278 | Responses | Success 200; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads) |  |
| SML-984 | SMALL | SUB-1188 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads) |  |
| NANO-2060 | NANO | SML-984 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads) |  |
| SML-985 | SMALL | SUB-1188 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads) |  |
| NANO-2061 | NANO | SML-985 | NOT_FOUND 404: Profile not found. Please create a profile first. | Throws DomainError(NOT_FOUND) "Profile not found. Please create a profile first." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-107 |
| NANO-2062 | NANO | SML-985 | NOT_FOUND 404: Recipient profile not found. | Throws DomainError(NOT_FOUND) "Recipient profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-127 |
| NANO-2063 | NANO | SML-985 | VALIDATION_FAILED 422: Cannot start a direct message thread solely with yourself. | Throws DomainError(VALIDATION_FAILED) "Cannot start a direct message thread solely with yourself." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-128 |
| NANO-2064 | NANO | SML-985 | FORBIDDEN 403: You can message people you are connected with. A hiring team and a can | Throws DomainError(FORBIDDEN) "You can message people you are connected with. A hiring team and a candidate who applied to one of its jobs can message each other." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-129 |

### FEAT-072 api/threads/messages

api/threads/messages

```mermaid
mindmap
  root((api/threads/messages))
    MIN_279[MIN-279 Submit threads/:id/messages]
      SUB_1189[SUB-1189 Access control]
        NANO_2065[NANO-2065 Requires a signed-in session]
      SUB_1190[SUB-1190 Request validation]
        SML_986[SML-986 SendMessageInputSchema]
          TNY_533[TNY-533 Field content]
            NANO_2066[NANO-2066 content: minimum 1 characters]
            NANO_2067[NANO-2067 content: maximum 5000 characters]
          TNY_534[TNY-534 Field clientMessageId]
            NANO_2068[NANO-2068 clientMessageId: maximum 100 characters]
            NANO_2069[NANO-2069 clientMessageId: optional]
      SUB_1191[SUB-1191 Business rules]
        SML_987[SML-987 Rule assertThreadParticipant]
        SML_988[SML-988 Rule createMessageEntity]
      SUB_1192[SUB-1192 Persistence]
        SML_989[SML-989 Writes message_threads]
        SML_990[SML-990 Writes thread_participants]
      SUB_1193[SUB-1193 Background work]
        SML_991[SML-991 Enqueue messaging.message.sent - PARTIAL]
      SUB_1194[SUB-1194 Responses]
        SML_992[SML-992 Success responses]
          NANO_2070[NANO-2070 HTTP 200]
          NANO_2071[NANO-2071 HTTP 201]
        SML_993[SML-993 Failure branches]
          NANO_2072[NANO-2072 NOT_FOUND 404: Profile not found.]
          NANO_2073[NANO-2073 NOT_FOUND 404: Thread with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-072 | MAJOR | MOD-076 | api/threads/messages |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-279 | MINOR | FEAT-072 | Submit threads/:id/messages | POST /api/v1/threads/:id/messages for any signed-in session; validates SendMessageInputSchema; calls assertThreadParticipant, createMessageEntity; durable (PostgreSQL); writes message_threads, thread_participants; responds 200, 201; 2 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) | API-115, TEST-112, TEST-113, TEST-116, TEST-155, TEST-191 ... |
| SUB-1189 | SUB | MIN-279 | Access control | Who may call POST /api/v1/threads/:id/messages: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) |  |
| NANO-2065 | NANO | SUB-1189 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) | ROLE-001 |
| SUB-1190 | SUB | MIN-279 | Request validation | The request is parsed with SendMessageInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) |  |
| SML-986 | SMALL | SUB-1190 | SendMessageInputSchema | SendMessageInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SendMessageInputSchema) | SCH-028 |
| TNY-533 | TINY | SML-986 | Field content | content (string, required): minimum 1 characters; maximum 5000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SendMessageInputSchema.content) |  |
| NANO-2066 | NANO | TNY-533 | content: minimum 1 characters | content minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SendMessageInputSchema.content) |  |
| NANO-2067 | NANO | TNY-533 | content: maximum 5000 characters | content maximum 5000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SendMessageInputSchema.content) |  |
| TNY-534 | TINY | SML-986 | Field clientMessageId | clientMessageId (string, optional): maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SendMessageInputSchema.clientMessageId) |  |
| NANO-2068 | NANO | TNY-534 | clientMessageId: maximum 100 characters | clientMessageId maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SendMessageInputSchema.clientMessageId) |  |
| NANO-2069 | NANO | TNY-534 | clientMessageId: optional | clientMessageId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SendMessageInputSchema.clientMessageId) |  |
| SUB-1191 | SUB | MIN-279 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) |  |
| SML-987 | SMALL | SUB-1191 | Rule assertThreadParticipant | Calls assertThreadParticipant (packages/domain/src/messaging.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/messaging.ts (assertThreadParticipant) | RULE-144 |
| SML-988 | SMALL | SUB-1191 | Rule createMessageEntity | Calls createMessageEntity (packages/domain/src/messaging.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/messaging.ts (createMessageEntity) | RULE-145 |
| SUB-1192 | SUB | MIN-279 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) |  |
| SML-989 | SMALL | SUB-1192 | Writes message_threads | Writes table message_threads (00006_messaging_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00006_messaging_schema.sql (message_threads) | DB-026 |
| SML-990 | SMALL | SUB-1192 | Writes thread_participants | Writes table thread_participants (00006_messaging_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00006_messaging_schema.sql (thread_participants) | DB-027 |
| SUB-1193 | SUB | MIN-279 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) |  |
| SML-991 | SMALL | SUB-1193 | Enqueue messaging.message.sent | Dispatches job:messaging.message.sent; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-030 |
| SUB-1194 | SUB | MIN-279 | Responses | Success 200, 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) |  |
| SML-992 | SMALL | SUB-1194 | Success responses | HTTP 200, 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) |  |
| NANO-2070 | NANO | SML-992 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) |  |
| NANO-2071 | NANO | SML-992 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) |  |
| SML-993 | SMALL | SUB-1194 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/messages) |  |
| NANO-2072 | NANO | SML-993 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-015 |
| NANO-2073 | NANO | SML-993 | NOT_FOUND 404: Thread with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Thread with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-130 |

### FEAT-073 api/threads/read

api/threads/read

```mermaid
mindmap
  root((api/threads/read))
    MIN_280[MIN-280 Submit threads/:id/read]
      SUB_1195[SUB-1195 Access control]
        NANO_2074[NANO-2074 Requires a signed-in session]
        NANO_2651[NANO-2651 Guard: canViewProfile]
      SUB_1196[SUB-1196 Business rules]
        SML_1078[SML-1078 Rule calculateLevel]
        SML_994[SML-994 Rule assertThreadParticipant]
        SML_1079[SML-1079 Rule areConnected]
        SML_1080[SML-1080 Rule canViewProfile]
        SML_1081[SML-1081 Rule createDefaultUserSettings]
        SML_1082[SML-1082 Rule withProfileVisibility]
        SML_1140[SML-1140 Rule isPlatformAdmin]
      SUB_1197[SUB-1197 Persistence]
        SML_995[SML-995 Writes thread_participants]
      SUB_1198[SUB-1198 Responses]
        SML_996[SML-996 Success responses]
          NANO_2075[NANO-2075 HTTP 200]
        SML_997[SML-997 Failure branches]
          NANO_2076[NANO-2076 NOT_FOUND 404: Profile not found.]
          NANO_2077[NANO-2077 NOT_FOUND 404: Thread with ID id not found.]
          NANO_2652[NANO-2652 NOT_FOUND 404: Resume with ID resumeId not found.]
          NANO_2814[NANO-2814 NOT_FOUND 404: Resume with ID resumeId not found.]
          NANO_2654[NANO-2654 NOT_FOUND 404: Candidate candidateId not found.]
          NANO_2655[NANO-2655 FORBIDDEN 403: This candidate has not applied to yo...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-073 | MAJOR | MOD-076 | api/threads/read |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-280 | MINOR | FEAT-073 | Submit threads/:id/read | POST /api/v1/threads/:id/read for any signed-in session; calls calculateLevel, assertThreadParticipant, areConnected, canViewProfile ...; durable (PostgreSQL); writes thread_participants; responds 200; 6 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/threads/:id/read) | API-116, TEST-113, TEST-155 |
| SUB-1195 | SUB | MIN-280 | Access control | Who may call POST /api/v1/threads/:id/read: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/read) |  |
| NANO-2074 | NANO | SUB-1195 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/read) | ROLE-001 |
| NANO-2651 | NANO | SUB-1195 | Guard: canViewProfile | Guard canViewProfile must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/read) |  |
| SUB-1196 | SUB | MIN-280 | Business rules | Domain functions from packages/domain called by the handler (7). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/read) |  |
| SML-1078 | SMALL | SUB-1196 | Rule calculateLevel | Calls calculateLevel (packages/domain/src/gamification.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/gamification.ts (calculateLevel) | RULE-104 |
| SML-994 | SMALL | SUB-1196 | Rule assertThreadParticipant | Calls assertThreadParticipant (packages/domain/src/messaging.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/messaging.ts (assertThreadParticipant) | RULE-144 |
| SML-1079 | SMALL | SUB-1196 | Rule areConnected | Calls areConnected (packages/domain/src/networking.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/networking.ts (areConnected) | RULE-158 |
| SML-1080 | SMALL | SUB-1196 | Rule canViewProfile | Calls canViewProfile (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/profile.ts (canViewProfile) | RULE-178 |
| SML-1081 | SMALL | SUB-1196 | Rule createDefaultUserSettings | Calls createDefaultUserSettings (packages/domain/src/settings.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/settings.ts (createDefaultUserSettings) | RULE-212 |
| SML-1082 | SMALL | SUB-1196 | Rule withProfileVisibility | Calls withProfileVisibility (packages/domain/src/settings.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/settings.ts (withProfileVisibility) | RULE-213 |
| SML-1140 | SMALL | SUB-1196 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1197 | SUB | MIN-280 | Persistence | Durable: writes go through the PostgreSQL store; store calls accountMetadata.getSettings, accountMetadata.saveSettings. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/read) |  |
| SML-995 | SMALL | SUB-1197 | Writes thread_participants | Writes table thread_participants (00006_messaging_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00006_messaging_schema.sql (thread_participants) | DB-027 |
| SUB-1198 | SUB | MIN-280 | Responses | Success 200; 6 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/read) |  |
| SML-996 | SMALL | SUB-1198 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/read) |  |
| NANO-2075 | NANO | SML-996 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/read) |  |
| SML-997 | SMALL | SUB-1198 | Failure branches | 6 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/threads/:id/read) |  |
| NANO-2076 | NANO | SML-997 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-015 |
| NANO-2077 | NANO | SML-997 | NOT_FOUND 404: Thread with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Thread with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-130 |
| NANO-2652 | NANO | SML-997 | NOT_FOUND 404: Resume with ID "${resumeId}" not found. | Throws DomainError(NOT_FOUND) "Resume with ID "${resumeId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-134 |
| NANO-2814 | NANO | SML-997 | NOT_FOUND 404: Resume with ID "${resumeId}" not found. | Throws DomainError(NOT_FOUND) "Resume with ID "${resumeId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-134 |
| NANO-2654 | NANO | SML-997 | NOT_FOUND 404: Candidate "${candidateId}" not found. | Throws DomainError(NOT_FOUND) "Candidate "${candidateId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-171 |
| NANO-2655 | NANO | SML-997 | FORBIDDEN 403: This candidate has not applied to your company and is not visible to r | Throws DomainError(FORBIDDEN) "This candidate has not applied to your company and is not visible to recruiters." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-172 |


## api/verify (MOD-075)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/verify in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 1, SUB 4, SMALL 4, NANO 3. **Status:** IMPLEMENTED 14. **Verification:** PATH_LEVEL 9, VERIFIED 3.

**User roles that reach it:** anonymous.

**Called from (web screens and components):** FEAT-183 Screen /verify/:hash

### Module map (to minor features)

```mermaid
mindmap
  root((api/verify))
    FEAT_067[FEAT-067 api/verify]
      MIN_141[MIN-141 Read verify/:hash]
```

### FEAT-067 api/verify

api/verify

```mermaid
mindmap
  root((api/verify))
    MIN_141[MIN-141 Read verify/:hash]
      SUB_507[SUB-507 Access control]
        NANO_608[NANO-608 Open to anonymous callers]
      SUB_508[SUB-508 Business rules]
        SML_330[SML-330 Rule generatePublicProof]
        SML_331[SML-331 Rule verifyPublicCertificateProof]
      SUB_509[SUB-509 Persistence]
      SUB_510[SUB-510 Responses]
        SML_332[SML-332 Success responses]
          NANO_609[NANO-609 HTTP 200]
        SML_333[SML-333 Failure branches]
          NANO_610[NANO-610 NOT_FOUND 404: No credential or verification proof f...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-067 | MAJOR | MOD-075 | api/verify |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-141 | MINOR | FEAT-067 | Read verify/:hash | Unified Public Zero-PII Verification Endpoint (SSOT 1132, S-02, BR-150, F-52, F-96) GET /api/v1/verify/:hash for anyone (public); calls generatePublicProof, verifyPublicCertificateProof; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/verify/:hash) | API-108, TEST-094, TEST-145, TEST-175, TEST-179, TEST-217 ... |
| SUB-507 | SUB | MIN-141 | Access control | Who may call GET /api/v1/verify/:hash: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/verify/:hash) |  |
| NANO-608 | NANO | SUB-507 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/verify/:hash) | ROLE-001 |
| SUB-508 | SUB | MIN-141 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/verify/:hash) |  |
| SML-330 | SMALL | SUB-508 | Rule generatePublicProof | Calls generatePublicProof (packages/domain/src/evidence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/evidence.ts (generatePublicProof) | RULE-103 |
| SML-331 | SMALL | SUB-508 | Rule verifyPublicCertificateProof | Calls verifyPublicCertificateProof (packages/domain/src/lms.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/lms.ts (verifyPublicCertificateProof) | RULE-142 |
| SUB-509 | SUB | MIN-141 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/verify/:hash) |  |
| SUB-510 | SUB | MIN-141 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/verify/:hash) |  |
| SML-332 | SMALL | SUB-510 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/verify/:hash) |  |
| NANO-609 | NANO | SML-332 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/verify/:hash) |  |
| SML-333 | SMALL | SUB-510 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/verify/:hash) |  |
| NANO-610 | NANO | SML-333 | NOT_FOUND 404: No credential or verification proof found matching hash "${hash}". | Throws DomainError(NOT_FOUND) "No credential or verification proof found matching hash "${hash}"." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-125 |


## api/xp (MOD-070)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/xp in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 1, SUB 3, SMALL 1, NANO 2. **Status:** IMPLEMENTED 8, PARTIALLY_IMPLEMENTED 1. **Verification:** PATH_LEVEL 6, VERIFIED 1.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-142 ephemeral: state held in process memory, lost on restart; MIN-142 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/xp))
    FEAT_058[FEAT-058 api/xp/ledger]
      MIN_142[MIN-142 Read xp/ledger]
```

### FEAT-058 api/xp/ledger

api/xp/ledger

```mermaid
mindmap
  root((api/xp/ledger))
    MIN_142[MIN-142 Read xp/ledger]
      SUB_511[SUB-511 Access control]
        NANO_611[NANO-611 Requires a signed-in session]
      SUB_512[SUB-512 Persistence - PARTIAL]
      SUB_513[SUB-513 Responses]
        SML_334[SML-334 Success responses]
          NANO_612[NANO-612 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-058 | MAJOR | MOD-070 | api/xp/ledger |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-142 | MINOR | FEAT-058 | Read xp/ledger | XP Ledger Endpoint GET /api/v1/xp/ledger for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/xp/ledger) | API-097, TEST-095 |
| SUB-511 | SUB | MIN-142 | Access control | Who may call GET /api/v1/xp/ledger: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/xp/ledger) |  |
| NANO-611 | NANO | SUB-511 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/xp/ledger) | ROLE-001 |
| SUB-512 | SUB | MIN-142 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/xp/ledger) |  |
| SUB-513 | SUB | MIN-142 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/xp/ledger) |  |
| SML-334 | SMALL | SUB-513 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/xp/ledger) |  |
| NANO-612 | NANO | SML-334 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/xp/ledger) |  |

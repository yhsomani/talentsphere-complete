# apps/api modules, part 5 of 6

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

Produced from `master/MASTER_PROJECT_GRAPH.json` at commit `e5c598a` by the former `catalog.py` generator (removed 2026-12-21); maintained by hand since. Back to the [feature catalog](../FEATURE_CATALOG.md). Other parts: [part 1](api-1.md), [part 2](api-2.md), [part 3](api-3.md), [part 4](api-4.md), [part 6](api-6.md).

| Module | ID |
| --- | --- |
| [api/portfolio](#apiportfolio-mod-087) | MOD-087 |
| [api/profile](#apiprofile-mod-056) | MOD-056 |
| [api/ready](#apiready-mod-053) | MOD-053 |
| [api/recruiter](#apirecruiter-mod-084) | MOD-084 |
| [api/references](#apireferences-mod-095) | MOD-095 |
| [api/referrals](#apireferrals-mod-081) | MOD-081 |
| [api/reputation](#apireputation-mod-067) | MOD-067 |

## api/portfolio (MOD-087)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/portfolio in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 2, MINOR 6, SUB 27, SMALL 22, TINY 10, NANO 39. **Status:** IMPLEMENTED 101, PARTIALLY_IMPLEMENTED 5, UNKNOWN 1. **Verification:** PATH_LEVEL 87, UNKNOWN 5, VERIFIED 12.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-007 no first-party web caller found; MIN-097 no first-party web caller found; MIN-153 no first-party web caller found; MIN-098 no first-party web caller found.

**Called from (web screens and components):** FEAT-175 Screen /portfolio

### Module map (to minor features)

```mermaid
mindmap
  root((api/portfolio))
    FEAT_112[FEAT-112 api/portfolio/projects - PARTIAL]
      MIN_007[MIN-007 Delete portfolio/projects/:id]
      MIN_096[MIN-096 Read portfolio/projects - UNKNOWN]
      MIN_097[MIN-097 Read portfolio/projects/:id]
      MIN_153[MIN-153 Update portfolio/projects/:id]
      MIN_246[MIN-246 Submit portfolio/projects]
    FEAT_113[FEAT-113 api/portfolio/showcase]
      MIN_098[MIN-098 Read portfolio/showcase/:targetUserId]
```

### FEAT-112 api/portfolio/projects

api/portfolio/projects

```mermaid
mindmap
  root((api/portfolio/projects))
    MIN_007[MIN-007 Delete portfolio/projects/:id]
      SUB_021[SUB-021 Access control]
        NANO_024[NANO-024 Requires a signed-in session]
      SUB_022[SUB-022 Persistence]
      SUB_023[SUB-023 Background work]
        SML_015[SML-015 Enqueue portfolio.project.removed - PARTIAL]
      SUB_024[SUB-024 Responses]
        SML_016[SML-016 Success responses]
          NANO_025[NANO-025 HTTP 200]
        SML_017[SML-017 Failure branches]
          NANO_026[NANO-026 NOT_FOUND 404: Portfolio project with ID id not found.]
          NANO_027[NANO-027 FORBIDDEN 403: Access denied to portfolio project.]
    MIN_096[MIN-096 Read portfolio/projects - UNKNOWN]
      SUB_337[SUB-337 Access control]
        NANO_373[NANO-373 Requires a signed-in session]
      SUB_338[SUB-338 Persistence]
      SUB_339[SUB-339 Responses]
        SML_208[SML-208 Success responses]
          NANO_374[NANO-374 HTTP 200]
    MIN_097[MIN-097 Read portfolio/projects/:id]
      SUB_340[SUB-340 Access control]
        NANO_375[NANO-375 Requires a signed-in session]
        NANO_376[NANO-376 Guard: canViewPortfolioProject]
      SUB_341[SUB-341 Business rules]
        SML_209[SML-209 Rule areConnected]
        SML_210[SML-210 Rule canViewPortfolioProject]
      SUB_342[SUB-342 Persistence]
      SUB_343[SUB-343 Responses]
        SML_211[SML-211 Success responses]
          NANO_377[NANO-377 HTTP 200]
        SML_212[SML-212 Failure branches]
          NANO_378[NANO-378 NOT_FOUND 404: Portfolio project with ID id not found.]
          NANO_379[NANO-379 FORBIDDEN 403: Access denied to portfolio project.]
    MIN_153[MIN-153 Update portfolio/projects/:id]
      SUB_559[SUB-559 Access control]
        NANO_698[NANO-698 Requires a signed-in session]
      SUB_560[SUB-560 Request validation]
        SML_376[SML-376 UpdatePortfolioProjectInputSchema]
      SUB_561[SUB-561 Business rules]
        SML_377[SML-377 Rule updatePortfolioProject]
        SML_1033[SML-1033 Rule assertPortfolioLinks]
      SUB_562[SUB-562 Persistence]
      SUB_563[SUB-563 Background work]
        SML_378[SML-378 Enqueue portfolio.project.updated - PARTIAL]
      SUB_564[SUB-564 Responses]
        SML_379[SML-379 Success responses]
          NANO_699[NANO-699 HTTP 200]
        SML_380[SML-380 Failure branches]
          NANO_700[NANO-700 NOT_FOUND 404: Portfolio project with ID id not found.]
          NANO_701[NANO-701 FORBIDDEN 403: Access denied to portfolio project.]
          NANO_2756[NANO-2756 NOT_FOUND 404: Portfolio project with ID id not found.]
    MIN_246[MIN-246 Submit portfolio/projects]
      SUB_1018[SUB-1018 Access control]
        NANO_1651[NANO-1651 Requires a signed-in session]
      SUB_1019[SUB-1019 Request validation]
        SML_826[SML-826 CreatePortfolioProjectInputSchema]
          TNY_394[TNY-394 Field title]
            NANO_1652[NANO-1652 title: minimum 2 characters]
            NANO_1653[NANO-1653 title: maximum 200 characters]
          TNY_395[TNY-395 Field description]
            NANO_1654[NANO-1654 description: minimum 10 characters]
            NANO_1655[NANO-1655 description: maximum 10000 characters]
          TNY_396[TNY-396 Field projectUrl]
            NANO_1656[NANO-1656 projectUrl: optional]
          TNY_397[TNY-397 Field repoUrl]
            NANO_1657[NANO-1657 repoUrl: optional]
          TNY_398[TNY-398 Field visibility]
            NANO_1658[NANO-1658 visibility: one of: public, connections_only, recru...]
            NANO_1659[NANO-1659 visibility: default public]
          TNY_399[TNY-399 Field featured]
            NANO_1660[NANO-1660 featured: default false]
          TNY_400[TNY-400 Field orderIndex]
            NANO_1661[NANO-1661 orderIndex: must be an integer]
            NANO_1662[NANO-1662 orderIndex: minimum 0]
            NANO_1663[NANO-1663 orderIndex: default 0]
          TNY_401[TNY-401 Field skillIds]
            NANO_1664[NANO-1664 skillIds: list of guid]
            NANO_1665[NANO-1665 skillIds: default]
          TNY_402[TNY-402 Field evidenceIds]
            NANO_1666[NANO-1666 evidenceIds: list of guid]
            NANO_1667[NANO-1667 evidenceIds: default]
          TNY_403[TNY-403 Field media]
            NANO_1668[NANO-1668 media: list of PortfolioProjectMediaSchema]
            NANO_1669[NANO-1669 media: default]
      SUB_1020[SUB-1020 Business rules]
        SML_827[SML-827 Rule createPortfolioProject]
        SML_1075[SML-1075 Rule assertPortfolioLinks]
      SUB_1021[SUB-1021 Persistence]
      SUB_1022[SUB-1022 Background work]
        SML_828[SML-828 Enqueue portfolio.project.created - PARTIAL]
      SUB_1023[SUB-1023 Responses]
        SML_829[SML-829 Success responses]
          NANO_1670[NANO-1670 HTTP 201]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-112 | MAJOR | MOD-087 | api/portfolio/projects |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/portfolio-routes.ts |  |
| MIN-007 | MINOR | FEAT-112 | Delete portfolio/projects/:id | DELETE /api/v1/portfolio/projects/:id for any signed-in session; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/portfolio-routes.ts (DELETE /api/v1/portfolio/projects/:id) | API-205, TEST-119, TEST-252 |
| SUB-021 | SUB | MIN-007 | Access control | Who may call DELETE /api/v1/portfolio/projects/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (DELETE /api/v1/portfolio/projects/:id) |  |
| NANO-024 | NANO | SUB-021 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (DELETE /api/v1/portfolio/projects/:id) | ROLE-001 |
| SUB-022 | SUB | MIN-007 | Persistence | Durable: writes go through the PostgreSQL store; store calls portfolio.remove. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (DELETE /api/v1/portfolio/projects/:id) |  |
| SUB-023 | SUB | MIN-007 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (DELETE /api/v1/portfolio/projects/:id) |  |
| SML-015 | SMALL | SUB-023 | Enqueue portfolio.project.removed | Dispatches job:portfolio.project.removed; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-036 |
| SUB-024 | SUB | MIN-007 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (DELETE /api/v1/portfolio/projects/:id) |  |
| SML-016 | SMALL | SUB-024 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (DELETE /api/v1/portfolio/projects/:id) |  |
| NANO-025 | NANO | SML-016 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (DELETE /api/v1/portfolio/projects/:id) |  |
| SML-017 | SMALL | SUB-024 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (DELETE /api/v1/portfolio/projects/:id) |  |
| NANO-026 | NANO | SML-017 | NOT_FOUND 404: Portfolio project with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Portfolio project with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts | ERR-200 |
| NANO-027 | NANO | SML-017 | FORBIDDEN 403: Access denied to portfolio project. | Throws DomainError(FORBIDDEN) "Access denied to portfolio project." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts | ERR-201 |
| MIN-096 | MINOR | FEAT-112 | Read portfolio/projects | GET /api/v1/portfolio/projects for any signed-in session; durable (PostgreSQL); responds 200. | UNKNOWN | VERIFIED | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects) | API-202, TEST-119, TEST-252, TEST-279, TEST-291 |
| SUB-337 | SUB | MIN-096 | Access control | Who may call GET /api/v1/portfolio/projects: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects) |  |
| NANO-373 | NANO | SUB-337 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects) | ROLE-001 |
| SUB-338 | SUB | MIN-096 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects) |  |
| SUB-339 | SUB | MIN-096 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects) |  |
| SML-208 | SMALL | SUB-339 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects) |  |
| NANO-374 | NANO | SML-208 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects) |  |
| MIN-097 | MINOR | FEAT-112 | Read portfolio/projects/:id | GET /api/v1/portfolio/projects/:id for any signed-in session; calls areConnected, canViewPortfolioProject; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects/:id) | API-203, TEST-119, TEST-145, TEST-206, TEST-252, TEST-279 ... |
| SUB-340 | SUB | MIN-097 | Access control | Who may call GET /api/v1/portfolio/projects/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects/:id) |  |
| NANO-375 | NANO | SUB-340 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects/:id) | ROLE-001 |
| NANO-376 | NANO | SUB-340 | Guard: canViewPortfolioProject | Guard canViewPortfolioProject must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects/:id) |  |
| SUB-341 | SUB | MIN-097 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects/:id) |  |
| SML-209 | SMALL | SUB-341 | Rule areConnected | Calls areConnected (packages/domain/src/networking.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/networking.ts (areConnected) | RULE-158 |
| SML-210 | SMALL | SUB-341 | Rule canViewPortfolioProject | Calls canViewPortfolioProject (packages/domain/src/portfolio.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/portfolio.ts (canViewPortfolioProject) | RULE-175 |
| SUB-342 | SUB | MIN-097 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects/:id) |  |
| SUB-343 | SUB | MIN-097 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects/:id) |  |
| SML-211 | SMALL | SUB-343 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects/:id) |  |
| NANO-377 | NANO | SML-211 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects/:id) |  |
| SML-212 | SMALL | SUB-343 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/projects/:id) |  |
| NANO-378 | NANO | SML-212 | NOT_FOUND 404: Portfolio project with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Portfolio project with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts | ERR-200 |
| NANO-379 | NANO | SML-212 | FORBIDDEN 403: Access denied to portfolio project. | Throws DomainError(FORBIDDEN) "Access denied to portfolio project." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts | ERR-201 |
| MIN-153 | MINOR | FEAT-112 | Update portfolio/projects/:id | PATCH /api/v1/portfolio/projects/:id for any signed-in session; validates UpdatePortfolioProjectInputSchema; calls updatePortfolioProject, assertPortfolioLinks; durable (PostgreSQL); responds 200; 3 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/portfolio-routes.ts (PATCH /api/v1/portfolio/projects/:id) | API-204, TEST-119, TEST-252, TEST-291 |
| SUB-559 | SUB | MIN-153 | Access control | Who may call PATCH /api/v1/portfolio/projects/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (PATCH /api/v1/portfolio/projects/:id) |  |
| NANO-698 | NANO | SUB-559 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (PATCH /api/v1/portfolio/projects/:id) | ROLE-001 |
| SUB-560 | SUB | MIN-153 | Request validation | The request is parsed with UpdatePortfolioProjectInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (PATCH /api/v1/portfolio/projects/:id) |  |
| SML-376 | SMALL | SUB-560 | UpdatePortfolioProjectInputSchema | UpdatePortfolioProjectInputSchema = partialWithoutDefaults(   CreatePortfolioProjectInputSchema ) (not a plain object; fields not decomposed) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdatePortfolioProjectInputSchema) | SCH-043 |
| SUB-561 | SUB | MIN-153 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (PATCH /api/v1/portfolio/projects/:id) |  |
| SML-377 | SMALL | SUB-561 | Rule updatePortfolioProject | Calls updatePortfolioProject (packages/domain/src/portfolio.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/portfolio.ts (updatePortfolioProject) | RULE-174 |
| SML-1033 | SMALL | SUB-561 | Rule assertPortfolioLinks | Calls assertPortfolioLinks (packages/domain/src/portfolio.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/portfolio.ts (assertPortfolioLinks) | RULE-312 |
| SUB-562 | SUB | MIN-153 | Persistence | Durable: writes go through the PostgreSQL store; store calls portfolio.save. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (PATCH /api/v1/portfolio/projects/:id) |  |
| SUB-563 | SUB | MIN-153 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (PATCH /api/v1/portfolio/projects/:id) |  |
| SML-378 | SMALL | SUB-563 | Enqueue portfolio.project.updated | Dispatches job:portfolio.project.updated; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-037 |
| SUB-564 | SUB | MIN-153 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (PATCH /api/v1/portfolio/projects/:id) |  |
| SML-379 | SMALL | SUB-564 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (PATCH /api/v1/portfolio/projects/:id) |  |
| NANO-699 | NANO | SML-379 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (PATCH /api/v1/portfolio/projects/:id) |  |
| SML-380 | SMALL | SUB-564 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (PATCH /api/v1/portfolio/projects/:id) |  |
| NANO-700 | NANO | SML-380 | NOT_FOUND 404: Portfolio project with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Portfolio project with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts | ERR-200 |
| NANO-701 | NANO | SML-380 | FORBIDDEN 403: Access denied to portfolio project. | Throws DomainError(FORBIDDEN) "Access denied to portfolio project." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts | ERR-201 |
| NANO-2756 | NANO | SML-380 | NOT_FOUND 404: Portfolio project with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Portfolio project with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts | ERR-200 |
| MIN-246 | MINOR | FEAT-112 | Submit portfolio/projects | POST /api/v1/portfolio/projects for any signed-in session; validates CreatePortfolioProjectInputSchema; calls createPortfolioProject, assertPortfolioLinks; durable (PostgreSQL); responds 201. | IMPLEMENTED | VERIFIED | apps/api/src/portfolio-routes.ts (POST /api/v1/portfolio/projects) | API-201, TEST-119, TEST-129, TEST-206, TEST-218, TEST-252 ... |
| SUB-1018 | SUB | MIN-246 | Access control | Who may call POST /api/v1/portfolio/projects: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (POST /api/v1/portfolio/projects) |  |
| NANO-1651 | NANO | SUB-1018 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (POST /api/v1/portfolio/projects) | ROLE-001 |
| SUB-1019 | SUB | MIN-246 | Request validation | The request is parsed with CreatePortfolioProjectInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (POST /api/v1/portfolio/projects) |  |
| SML-826 | SMALL | SUB-1019 | CreatePortfolioProjectInputSchema | CreatePortfolioProjectInputSchema: 10 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema) | SCH-042 |
| TNY-394 | TINY | SML-826 | Field title | title (string, required): minimum 2 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.title) |  |
| NANO-1652 | NANO | TNY-394 | title: minimum 2 characters | title minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.title) |  |
| NANO-1653 | NANO | TNY-394 | title: maximum 200 characters | title maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.title) |  |
| TNY-395 | TINY | SML-826 | Field description | description (string, required): minimum 10 characters; maximum 10000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.description) |  |
| NANO-1654 | NANO | TNY-395 | description: minimum 10 characters | description minimum 10 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.description) |  |
| NANO-1655 | NANO | TNY-395 | description: maximum 10000 characters | description maximum 10000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.description) |  |
| TNY-396 | TINY | SML-826 | Field projectUrl | projectUrl (httpUrl(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.projectUrl) |  |
| NANO-1656 | NANO | TNY-396 | projectUrl: optional | projectUrl optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.projectUrl) |  |
| TNY-397 | TINY | SML-826 | Field repoUrl | repoUrl (httpUrl(), optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.repoUrl) |  |
| NANO-1657 | NANO | TNY-397 | repoUrl: optional | repoUrl optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.repoUrl) |  |
| TNY-398 | TINY | SML-826 | Field visibility | visibility (enum, optional): one of: public, connections_only, recruiters_only, private; default 'public' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.visibility) |  |
| NANO-1658 | NANO | TNY-398 | visibility: one of: public, connections_only, recruiters_only, private | visibility one of: public, connections_only, recruiters_only, private. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.visibility) |  |
| NANO-1659 | NANO | TNY-398 | visibility: default 'public' | visibility default 'public'; message "public". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.visibility) |  |
| TNY-399 | TINY | SML-826 | Field featured | featured (boolean, optional): default false | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.featured) |  |
| NANO-1660 | NANO | TNY-399 | featured: default false | featured default false. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.featured) |  |
| TNY-400 | TINY | SML-826 | Field orderIndex | orderIndex (number, optional): must be an integer; minimum 0; default 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.orderIndex) |  |
| NANO-1661 | NANO | TNY-400 | orderIndex: must be an integer | orderIndex must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.orderIndex) |  |
| NANO-1662 | NANO | TNY-400 | orderIndex: minimum 0 | orderIndex minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.orderIndex) |  |
| NANO-1663 | NANO | TNY-400 | orderIndex: default 0 | orderIndex default 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.orderIndex) |  |
| TNY-401 | TINY | SML-826 | Field skillIds | skillIds (array, optional): list of guid; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.skillIds) |  |
| NANO-1664 | NANO | TNY-401 | skillIds: list of guid | skillIds list of guid. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.skillIds) |  |
| NANO-1665 | NANO | TNY-401 | skillIds: default [] | skillIds default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.skillIds) |  |
| TNY-402 | TINY | SML-826 | Field evidenceIds | evidenceIds (array, optional): list of guid; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.evidenceIds) |  |
| NANO-1666 | NANO | TNY-402 | evidenceIds: list of guid | evidenceIds list of guid. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.evidenceIds) |  |
| NANO-1667 | NANO | TNY-402 | evidenceIds: default [] | evidenceIds default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.evidenceIds) |  |
| TNY-403 | TINY | SML-826 | Field media | media (array, optional): list of PortfolioProjectMediaSchema; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.media) |  |
| NANO-1668 | NANO | TNY-403 | media: list of PortfolioProjectMediaSchema | media list of PortfolioProjectMediaSchema. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.media) |  |
| NANO-1669 | NANO | TNY-403 | media: default [] | media default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreatePortfolioProjectInputSchema.media) |  |
| SUB-1020 | SUB | MIN-246 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (POST /api/v1/portfolio/projects) |  |
| SML-827 | SMALL | SUB-1020 | Rule createPortfolioProject | Calls createPortfolioProject (packages/domain/src/portfolio.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/portfolio.ts (createPortfolioProject) | RULE-173 |
| SML-1075 | SMALL | SUB-1020 | Rule assertPortfolioLinks | Calls assertPortfolioLinks (packages/domain/src/portfolio.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/portfolio.ts (assertPortfolioLinks) | RULE-312 |
| SUB-1021 | SUB | MIN-246 | Persistence | Durable: writes go through the PostgreSQL store; store calls portfolio.save. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (POST /api/v1/portfolio/projects) |  |
| SUB-1022 | SUB | MIN-246 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (POST /api/v1/portfolio/projects) |  |
| SML-828 | SMALL | SUB-1022 | Enqueue portfolio.project.created | Dispatches job:portfolio.project.created; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-035 |
| SUB-1023 | SUB | MIN-246 | Responses | Success 201; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (POST /api/v1/portfolio/projects) |  |
| SML-829 | SMALL | SUB-1023 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (POST /api/v1/portfolio/projects) |  |
| NANO-1670 | NANO | SML-829 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (POST /api/v1/portfolio/projects) |  |

### FEAT-113 api/portfolio/showcase

api/portfolio/showcase

```mermaid
mindmap
  root((api/portfolio/showcase))
    MIN_098[MIN-098 Read portfolio/showcase/:targetUserId]
      SUB_344[SUB-344 Access control]
        NANO_380[NANO-380 Requires a signed-in session]
        NANO_381[NANO-381 Guard: canViewPortfolioProject]
      SUB_345[SUB-345 Business rules]
        SML_214[SML-214 Rule areConnected]
        SML_215[SML-215 Rule canViewPortfolioProject]
      SUB_346[SUB-346 Persistence]
      SUB_347[SUB-347 Responses]
        SML_216[SML-216 Success responses]
          NANO_382[NANO-382 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-113 | MAJOR | MOD-087 | api/portfolio/showcase |  | IMPLEMENTED |  | apps/api/src/portfolio-routes.ts |  |
| MIN-098 | MINOR | FEAT-113 | Read portfolio/showcase/:targetUserId | GET /api/v1/portfolio/showcase/:targetUserId for any signed-in session; calls areConnected, canViewPortfolioProject; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/showcase/:targetUserId) | API-206, TEST-119, TEST-145, TEST-252 |
| SUB-344 | SUB | MIN-098 | Access control | Who may call GET /api/v1/portfolio/showcase/:targetUserId: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/showcase/:targetUserId) |  |
| NANO-380 | NANO | SUB-344 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/showcase/:targetUserId) | ROLE-001 |
| NANO-381 | NANO | SUB-344 | Guard: canViewPortfolioProject | Guard canViewPortfolioProject must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/showcase/:targetUserId) |  |
| SUB-345 | SUB | MIN-098 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/showcase/:targetUserId) |  |
| SML-214 | SMALL | SUB-345 | Rule areConnected | Calls areConnected (packages/domain/src/networking.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/networking.ts (areConnected) | RULE-158 |
| SML-215 | SMALL | SUB-345 | Rule canViewPortfolioProject | Calls canViewPortfolioProject (packages/domain/src/portfolio.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/portfolio.ts (canViewPortfolioProject) | RULE-175 |
| SUB-346 | SUB | MIN-098 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/showcase/:targetUserId) |  |
| SUB-347 | SUB | MIN-098 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/showcase/:targetUserId) |  |
| SML-216 | SMALL | SUB-347 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/showcase/:targetUserId) |  |
| NANO-382 | NANO | SML-216 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/portfolio-routes.ts (GET /api/v1/portfolio/showcase/:targetUserId) |  |


## api/profile (MOD-056)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/profile in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 2, MINOR 3, SUB 12, SMALL 15, TINY 5, NANO 21. **Status:** IMPLEMENTED 59. **Verification:** PATH_LEVEL 47, UNKNOWN 1, VERIFIED 8.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-099 no first-party web caller found; MIN-100 no first-party web caller found.

**Called from (web screens and components):** FEAT-177 Screen /profile

### Module map (to minor features)

```mermaid
mindmap
  root((api/profile))
    FEAT_011[FEAT-011 api/profile]
      MIN_099[MIN-099 Read profile/:id]
    FEAT_010[FEAT-010 api/profile/me]
      MIN_100[MIN-100 Read profile/me]
      MIN_154[MIN-154 Update profile/me]
```

### FEAT-011 api/profile

api/profile

```mermaid
mindmap
  root((api/profile))
    MIN_099[MIN-099 Read profile/:id]
      SUB_348[SUB-348 Access control]
        NANO_383[NANO-383 Requires a signed-in session]
        NANO_384[NANO-384 Guard: canViewProfile]
      SUB_349[SUB-349 Business rules]
        SML_217[SML-217 Rule appendBounded]
        SML_218[SML-218 Rule shouldDeliverNotification]
        SML_219[SML-219 Rule createNotificationEntity]
        SML_220[SML-220 Rule canViewProfile]
        SML_1030[SML-1030 Rule orgRoleAllows]
      SUB_350[SUB-350 Persistence]
        SML_221[SML-221 Writes notifications]
      SUB_351[SUB-351 Responses]
        SML_222[SML-222 Success responses]
          NANO_385[NANO-385 HTTP 200]
        SML_223[SML-223 Failure branches]
          NANO_386[NANO-386 NOT_FOUND 404: Profile with ID id not found.]
          NANO_387[NANO-387 FORBIDDEN 403: This profile is private or restricted...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-011 | MAJOR | MOD-056 | api/profile |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-099 | MINOR | FEAT-011 | Read profile/:id | GET /api/v1/profile/:id for any signed-in session; calls appendBounded, shouldDeliverNotification, createNotificationEntity, canViewProfile ...; durable (PostgreSQL); writes notifications; responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/profile/:id) | API-013, TEST-082, TEST-090, TEST-096, TEST-102, TEST-104 ... |
| SUB-348 | SUB | MIN-099 | Access control | Who may call GET /api/v1/profile/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/:id) |  |
| NANO-383 | NANO | SUB-348 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/:id) | ROLE-001 |
| NANO-384 | NANO | SUB-348 | Guard: canViewProfile | Guard canViewProfile must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/:id) |  |
| SUB-349 | SUB | MIN-099 | Business rules | Domain functions from packages/domain called by the handler (5). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/:id) |  |
| SML-217 | SMALL | SUB-349 | Rule appendBounded | Calls appendBounded (packages/domain/src/analytics.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/analytics.ts (appendBounded) | RULE-029 |
| SML-218 | SMALL | SUB-349 | Rule shouldDeliverNotification | Calls shouldDeliverNotification (packages/domain/src/notifications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/notifications.ts (shouldDeliverNotification) | RULE-161 |
| SML-219 | SMALL | SUB-349 | Rule createNotificationEntity | Calls createNotificationEntity (packages/domain/src/notifications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/notifications.ts (createNotificationEntity) | RULE-162 |
| SML-220 | SMALL | SUB-349 | Rule canViewProfile | Calls canViewProfile (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/profile.ts (canViewProfile) | RULE-178 |
| SML-1030 | SMALL | SUB-349 | Rule orgRoleAllows | Calls orgRoleAllows (packages/domain/src/org-roles.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/org-roles.ts (orgRoleAllows) | RULE-311 |
| SUB-350 | SUB | MIN-099 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/:id) |  |
| SML-221 | SMALL | SUB-350 | Writes notifications | Writes table notifications (00007_notifications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00007_notifications_schema.sql (notifications) | DB-029 |
| SUB-351 | SUB | MIN-099 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/:id) |  |
| SML-222 | SMALL | SUB-351 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/:id) |  |
| NANO-385 | NANO | SML-222 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/:id) |  |
| SML-223 | SMALL | SUB-351 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/:id) |  |
| NANO-386 | NANO | SML-223 | NOT_FOUND 404: Profile with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Profile with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-016 |
| NANO-387 | NANO | SML-223 | FORBIDDEN 403: This profile is private or restricted to authorized roles. | Throws DomainError(FORBIDDEN) "This profile is private or restricted to authorized roles." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-017 |

### FEAT-010 api/profile/me

api/profile/me

```mermaid
mindmap
  root((api/profile/me))
    MIN_100[MIN-100 Read profile/me]
      SUB_352[SUB-352 Access control]
        NANO_388[NANO-388 Requires a signed-in session]
      SUB_353[SUB-353 Persistence]
      SUB_354[SUB-354 Responses]
        SML_224[SML-224 Success responses]
          NANO_389[NANO-389 HTTP 200]
        SML_225[SML-225 Failure branches]
          NANO_390[NANO-390 NOT_FOUND 404: Profile not found.]
    MIN_154[MIN-154 Update profile/me]
      SUB_565[SUB-565 Access control]
        NANO_702[NANO-702 Requires a signed-in session]
      SUB_566[SUB-566 Request validation]
        SML_381[SML-381 UpdateProfileInputSchema]
          TNY_089[TNY-089 Field fullName]
            NANO_703[NANO-703 fullName: minimum 2 characters]
            NANO_704[NANO-704 fullName: optional]
          TNY_090[TNY-090 Field headline]
            NANO_705[NANO-705 headline: maximum 160 characters]
            NANO_706[NANO-706 headline: optional]
          TNY_091[TNY-091 Field bio]
            NANO_707[NANO-707 bio: maximum 2000 characters]
            NANO_708[NANO-708 bio: optional]
          TNY_092[TNY-092 Field location]
            NANO_709[NANO-709 location: maximum 100 characters]
            NANO_710[NANO-710 location: optional]
          TNY_093[TNY-093 Field privacy]
            NANO_711[NANO-711 privacy: one of: public, connections_only, recruiter...]
            NANO_712[NANO-712 privacy: optional]
      SUB_567[SUB-567 Business rules]
        SML_382[SML-382 Rule updateProfileEntity]
      SUB_568[SUB-568 Persistence]
        SML_383[SML-383 Writes profiles]
      SUB_569[SUB-569 Responses]
        SML_384[SML-384 Success responses]
          NANO_713[NANO-713 HTTP 200]
        SML_385[SML-385 Failure branches]
          NANO_714[NANO-714 NOT_FOUND 404: Profile not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-010 | MAJOR | MOD-056 | api/profile/me |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-100 | MINOR | FEAT-010 | Read profile/me | Profile Routes GET /api/v1/profile/me for any signed-in session; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/profile/me) | API-011, TEST-082, TEST-090, TEST-096, TEST-102, TEST-104 ... |
| SUB-352 | SUB | MIN-100 | Access control | Who may call GET /api/v1/profile/me: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/me) |  |
| NANO-388 | NANO | SUB-352 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/me) | ROLE-001 |
| SUB-353 | SUB | MIN-100 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/me) |  |
| SUB-354 | SUB | MIN-100 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/me) |  |
| SML-224 | SMALL | SUB-354 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/me) |  |
| NANO-389 | NANO | SML-224 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/me) |  |
| SML-225 | SMALL | SUB-354 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/profile/me) |  |
| NANO-390 | NANO | SML-225 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-015 |
| MIN-154 | MINOR | FEAT-010 | Update profile/me | PATCH /api/v1/profile/me for any signed-in session; validates UpdateProfileInputSchema; calls updateProfileEntity; durable (PostgreSQL); writes profiles; responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (PATCH /api/v1/profile/me) | API-012, TEST-082, TEST-090, TEST-091, TEST-096, TEST-104 ... |
| SUB-565 | SUB | MIN-154 | Access control | Who may call PATCH /api/v1/profile/me: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/profile/me) |  |
| NANO-702 | NANO | SUB-565 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/profile/me) | ROLE-001 |
| SUB-566 | SUB | MIN-154 | Request validation | The request is parsed with UpdateProfileInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/profile/me) |  |
| SML-381 | SMALL | SUB-566 | UpdateProfileInputSchema | UpdateProfileInputSchema: 5 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema) | SCH-007 |
| TNY-089 | TINY | SML-381 | Field fullName | fullName (string, optional): minimum 2 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.fullName) |  |
| NANO-703 | NANO | TNY-089 | fullName: minimum 2 characters | fullName minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.fullName) |  |
| NANO-704 | NANO | TNY-089 | fullName: optional | fullName optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.fullName) |  |
| TNY-090 | TINY | SML-381 | Field headline | headline (string, optional): maximum 160 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.headline) |  |
| NANO-705 | NANO | TNY-090 | headline: maximum 160 characters | headline maximum 160 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.headline) |  |
| NANO-706 | NANO | TNY-090 | headline: optional | headline optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.headline) |  |
| TNY-091 | TINY | SML-381 | Field bio | bio (string, optional): maximum 2000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.bio) |  |
| NANO-707 | NANO | TNY-091 | bio: maximum 2000 characters | bio maximum 2000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.bio) |  |
| NANO-708 | NANO | TNY-091 | bio: optional | bio optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.bio) |  |
| TNY-092 | TINY | SML-381 | Field location | location (string, optional): maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.location) |  |
| NANO-709 | NANO | TNY-092 | location: maximum 100 characters | location maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.location) |  |
| NANO-710 | NANO | TNY-092 | location: optional | location optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.location) |  |
| TNY-093 | TINY | SML-381 | Field privacy | privacy (enum, optional): one of: public, connections_only, recruiters_only, private; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.privacy) |  |
| NANO-711 | NANO | TNY-093 | privacy: one of: public, connections_only, recruiters_only, private | privacy one of: public, connections_only, recruiters_only, private. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.privacy) |  |
| NANO-712 | NANO | TNY-093 | privacy: optional | privacy optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdateProfileInputSchema.privacy) |  |
| SUB-567 | SUB | MIN-154 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/profile/me) |  |
| SML-382 | SMALL | SUB-567 | Rule updateProfileEntity | Calls updateProfileEntity (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/profile.ts (updateProfileEntity) | RULE-177 |
| SUB-568 | SUB | MIN-154 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/profile/me) |  |
| SML-383 | SMALL | SUB-568 | Writes profiles | Writes table profiles (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (profiles) | DB-002 |
| SUB-569 | SUB | MIN-154 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/profile/me) |  |
| SML-384 | SMALL | SUB-569 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/profile/me) |  |
| NANO-713 | NANO | SML-384 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/profile/me) |  |
| SML-385 | SMALL | SUB-569 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/profile/me) |  |
| NANO-714 | NANO | SML-385 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-015 |


## api/ready (MOD-053)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/ready in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 1, SUB 3, SMALL 1, NANO 3. **Status:** IMPLEMENTED 10. **Verification:** PATH_LEVEL 7, VERIFIED 1.

**User roles that reach it:** anonymous.

**Known gaps:** MIN-144 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/ready))
    FEAT_002[FEAT-002 api/ready]
      MIN_144[MIN-144 Read ready]
```

### FEAT-002 api/ready

api/ready

```mermaid
mindmap
  root((api/ready))
    MIN_144[MIN-144 Read ready]
      SUB_517[SUB-517 Access control]
        NANO_616[NANO-616 Open to anonymous callers]
        NANO_617[NANO-617 Route-specific rate limit]
      SUB_518[SUB-518 Persistence]
      SUB_519[SUB-519 Responses]
        SML_336[SML-336 Success responses]
          NANO_618[NANO-618 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-002 | MAJOR | MOD-053 | api/ready |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-144 | MINOR | FEAT-002 | Read ready | GET /ready for anyone (public); stateless (keeps no state); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /ready) | API-002, TEST-087, TEST-161, TEST-308 |
| SUB-517 | SUB | MIN-144 | Access control | Who may call GET /ready: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /ready) |  |
| NANO-616 | NANO | SUB-517 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /ready) | ROLE-001 |
| NANO-617 | NANO | SUB-517 | Route-specific rate limit | This route sets its own rate-limit configuration (429 when exceeded). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /ready) |  |
| SUB-518 | SUB | MIN-144 | Persistence | Stateless: the route keeps no state. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /ready) |  |
| SUB-519 | SUB | MIN-144 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /ready) |  |
| SML-336 | SMALL | SUB-519 | Success responses | HTTP 200 (implicit). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /ready) |  |
| NANO-618 | NANO | SML-336 | HTTP 200 | Replies 200 when the operation succeeds (implicit default). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /ready) |  |


## api/recruiter (MOD-084)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/recruiter in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 3, MINOR 13, SUB 60, SMALL 51, TINY 42, NANO 151. **Status:** IMPLEMENTED 308, PARTIALLY_IMPLEMENTED 13. **Verification:** PATH_LEVEL 286, VERIFIED 31.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-101 ephemeral: state held in process memory, lost on restart; MIN-101 no first-party web caller found; MIN-102 ephemeral: state held in process memory, lost on restart; MIN-102 no first-party web caller found; MIN-247 ephemeral: state held in process memory, lost on restart; MIN-247 no first-party web caller found; MIN-103 ephemeral: state held in process memory, lost on restart; MIN-103 no first-party web caller found; MIN-104 ephemeral: state held in process memory, lost on restart; MIN-104 no first-party web caller found; MIN-105 ephemeral: state held in process memory, lost on restart; MIN-105 no first-party web caller found; MIN-155 ephemeral: state held in process memory, lost on restart; MIN-155 no first-party web caller found; MIN-248 ephemeral: state held in process memory, lost on restart; MIN-248 no first-party web caller found; MIN-249 ephemeral: state held in process memory, lost on restart; MIN-249 no first-party web caller found; MIN-106 ephemeral: state held in process memory, lost on restart; MIN-106 no first-party web caller found; MIN-107 ephemeral: state held in process memory, lost on restart; MIN-107 no first-party web caller found; MIN-108 ephemeral: state held in process memory, lost on restart; MIN-108 no first-party web caller found; MIN-250 ephemeral: state held in process memory, lost on restart; MIN-250 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/recruiter))
    FEAT_102[FEAT-102 api/recruiter/discovery]
      MIN_101[MIN-101 Read recruiter/discovery/behavioral]
      MIN_102[MIN-102 Read recruiter/discovery/behavioral/:candidateId]
      MIN_247[MIN-247 Submit recruiter/discovery/behavioral/compute]
    FEAT_101[FEAT-101 api/recruiter/talent-pools]
      MIN_103[MIN-103 Read recruiter/talent-pools]
      MIN_104[MIN-104 Read recruiter/talent-pools/:poolId]
      MIN_105[MIN-105 Read recruiter/talent-pools/:poolId/intelligence]
      MIN_155[MIN-155 Update recruiter/talent-pools/:poolId/members/:memberId]
      MIN_248[MIN-248 Submit recruiter/talent-pools]
      MIN_249[MIN-249 Submit recruiter/talent-pools/:poolId/members]
    FEAT_103[FEAT-103 api/recruiter/talent-segmentation]
      MIN_106[MIN-106 Read recruiter/talent-segmentation/candidates]
      MIN_107[MIN-107 Read recruiter/talent-segmentation/candidates/:candid...]
      MIN_108[MIN-108 Read recruiter/talent-segmentation/segments]
      MIN_250[MIN-250 Submit recruiter/talent-segmentation/classify]
```

### FEAT-102 api/recruiter/discovery

api/recruiter/discovery

```mermaid
mindmap
  root((api/recruiter/discovery))
    MIN_101[MIN-101 Read recruiter/discovery/behavioral]
      SUB_355[SUB-355 Access control]
        NANO_391[NANO-391 Requires a signed-in session]
      SUB_356[SUB-356 Request validation]
        SML_226[SML-226 DiscoverBehavioralTalentQuerySchema]
          TNY_028[TNY-028 Field skills]
            NANO_392[NANO-392 skills: optional]
          TNY_029[TNY-029 Field minCompositeScore]
            NANO_393[NANO-393 minCompositeScore: minimum 0]
            NANO_394[NANO-394 minCompositeScore: maximum 100]
            NANO_395[NANO-395 minCompositeScore: optional]
          TNY_030[TNY-030 Field minActivityScore]
            NANO_396[NANO-396 minActivityScore: minimum 0]
            NANO_397[NANO-397 minActivityScore: maximum 100]
            NANO_398[NANO-398 minActivityScore: optional]
          TNY_031[TNY-031 Field minReputationScore]
            NANO_399[NANO-399 minReputationScore: minimum 0]
            NANO_400[NANO-400 minReputationScore: maximum 100]
            NANO_401[NANO-401 minReputationScore: optional]
          TNY_032[TNY-032 Field maxDaysSinceActive]
            NANO_402[NANO-402 maxDaysSinceActive: must be an integer]
            NANO_403[NANO-403 maxDaysSinceActive: minimum 1]
            NANO_404[NANO-404 maxDaysSinceActive: maximum 365]
            NANO_405[NANO-405 maxDaysSinceActive: optional]
          TNY_033[TNY-033 Field minEndorsements]
            NANO_406[NANO-406 minEndorsements: must be an integer]
            NANO_407[NANO-407 minEndorsements: minimum 0]
            NANO_408[NANO-408 minEndorsements: maximum 100]
            NANO_409[NANO-409 minEndorsements: optional]
          TNY_034[TNY-034 Field limit]
            NANO_410[NANO-410 limit: must be an integer]
            NANO_411[NANO-411 limit: minimum 1]
            NANO_412[NANO-412 limit: maximum 100]
            NANO_413[NANO-413 limit: default 20]
          TNY_035[TNY-035 Field offset]
            NANO_414[NANO-414 offset: must be an integer]
            NANO_415[NANO-415 offset: minimum 0]
            NANO_416[NANO-416 offset: default 0]
      SUB_357[SUB-357 Business rules]
        SML_227[SML-227 Rule filterAndRankBehavioralTalent]
      SUB_358[SUB-358 Persistence - PARTIAL]
      SUB_359[SUB-359 Responses]
        SML_228[SML-228 Success responses]
          NANO_417[NANO-417 HTTP 200]
        SML_229[SML-229 Failure branches]
          NANO_418[NANO-418 FORBIDDEN 403: Access denied to recruiter talent dis...]
    MIN_102[MIN-102 Read recruiter/discovery/behavioral/:candidateId]
      SUB_360[SUB-360 Access control]
        NANO_419[NANO-419 Requires a signed-in session]
      SUB_361[SUB-361 Business rules]
        SML_230[SML-230 Rule evaluateBehavioralTalentProfile]
      SUB_362[SUB-362 Persistence - PARTIAL]
      SUB_363[SUB-363 Responses]
        SML_231[SML-231 Success responses]
          NANO_420[NANO-420 HTTP 200]
        SML_232[SML-232 Failure branches]
          NANO_421[NANO-421 FORBIDDEN 403: Access denied to candidate behavioral...]
          NANO_422[NANO-422 NOT_FOUND 404: Behavioral profile for candidate cand...]
    MIN_247[MIN-247 Submit recruiter/discovery/behavioral/compute]
      SUB_1024[SUB-1024 Access control]
        NANO_1671[NANO-1671 Requires a signed-in session]
      SUB_1025[SUB-1025 Request validation]
        SML_830[SML-830 ComputeBehavioralProfileInputSchema]
          TNY_404[TNY-404 Field candidateId]
            NANO_2805[NANO-2805 candidateId: optional]
          TNY_405[TNY-405 Field weights]
            NANO_1675[NANO-1675 weights: nested object]
            NANO_1676[NANO-1676 weights: optional]
          TNY_406[TNY-406 Field rawSignals]
            NANO_1677[NANO-1677 rawSignals: nested object]
            NANO_1678[NANO-1678 rawSignals: optional]
      SUB_1026[SUB-1026 Business rules]
        SML_831[SML-831 Rule evaluateBehavioralTalentProfile]
        SML_1129[SML-1129 Rule isPlatformAdmin]
      SUB_1027[SUB-1027 Persistence - PARTIAL]
      SUB_1028[SUB-1028 Responses]
        SML_832[SML-832 Success responses]
          NANO_1679[NANO-1679 HTTP 200]
        SML_833[SML-833 Failure branches]
          NANO_1680[NANO-1680 FORBIDDEN 403: Insufficient permissions to compute...]
          NANO_1681[NANO-1681 FORBIDDEN 403: Behavioral profiles are computed fro...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-102 | MAJOR | MOD-084 | api/recruiter/discovery |  | IMPLEMENTED |  | apps/api/src/behavioral-discovery-routes.ts |  |
| MIN-101 | MINOR | FEAT-102 | Read recruiter/discovery/behavioral | 2. Discover & Rank Candidates by Behavioral Signals (F-159, F-146) GET /api/v1/recruiter/discovery/behavioral for any signed-in session; validates DiscoverBehavioralTalentQuerySchema; calls filterAndRankBehavioralTalent; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral) | API-179, TEST-091, TEST-172 |
| SUB-355 | SUB | MIN-101 | Access control | Who may call GET /api/v1/recruiter/discovery/behavioral: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral) |  |
| NANO-391 | NANO | SUB-355 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral) | ROLE-001 |
| SUB-356 | SUB | MIN-101 | Request validation | The request is parsed with DiscoverBehavioralTalentQuerySchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral) |  |
| SML-226 | SMALL | SUB-356 | DiscoverBehavioralTalentQuerySchema | DiscoverBehavioralTalentQuerySchema: 8 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema) | SCH-132 |
| TNY-028 | TINY | SML-226 | Field skills | skills (string, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.skills) |  |
| NANO-392 | NANO | TNY-028 | skills: optional | skills optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.skills) |  |
| TNY-029 | TINY | SML-226 | Field minCompositeScore | minCompositeScore (number, optional): minimum 0; maximum 100; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minCompositeScore) |  |
| NANO-393 | NANO | TNY-029 | minCompositeScore: minimum 0 | minCompositeScore minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minCompositeScore) |  |
| NANO-394 | NANO | TNY-029 | minCompositeScore: maximum 100 | minCompositeScore maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minCompositeScore) |  |
| NANO-395 | NANO | TNY-029 | minCompositeScore: optional | minCompositeScore optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minCompositeScore) |  |
| TNY-030 | TINY | SML-226 | Field minActivityScore | minActivityScore (number, optional): minimum 0; maximum 100; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minActivityScore) |  |
| NANO-396 | NANO | TNY-030 | minActivityScore: minimum 0 | minActivityScore minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minActivityScore) |  |
| NANO-397 | NANO | TNY-030 | minActivityScore: maximum 100 | minActivityScore maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minActivityScore) |  |
| NANO-398 | NANO | TNY-030 | minActivityScore: optional | minActivityScore optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minActivityScore) |  |
| TNY-031 | TINY | SML-226 | Field minReputationScore | minReputationScore (number, optional): minimum 0; maximum 100; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minReputationScore) |  |
| NANO-399 | NANO | TNY-031 | minReputationScore: minimum 0 | minReputationScore minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minReputationScore) |  |
| NANO-400 | NANO | TNY-031 | minReputationScore: maximum 100 | minReputationScore maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minReputationScore) |  |
| NANO-401 | NANO | TNY-031 | minReputationScore: optional | minReputationScore optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minReputationScore) |  |
| TNY-032 | TINY | SML-226 | Field maxDaysSinceActive | maxDaysSinceActive (number, optional): must be an integer; minimum 1; maximum 365; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.maxDaysSinceActive) |  |
| NANO-402 | NANO | TNY-032 | maxDaysSinceActive: must be an integer | maxDaysSinceActive must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.maxDaysSinceActive) |  |
| NANO-403 | NANO | TNY-032 | maxDaysSinceActive: minimum 1 | maxDaysSinceActive minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.maxDaysSinceActive) |  |
| NANO-404 | NANO | TNY-032 | maxDaysSinceActive: maximum 365 | maxDaysSinceActive maximum 365. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.maxDaysSinceActive) |  |
| NANO-405 | NANO | TNY-032 | maxDaysSinceActive: optional | maxDaysSinceActive optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.maxDaysSinceActive) |  |
| TNY-033 | TINY | SML-226 | Field minEndorsements | minEndorsements (number, optional): must be an integer; minimum 0; maximum 100; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minEndorsements) |  |
| NANO-406 | NANO | TNY-033 | minEndorsements: must be an integer | minEndorsements must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minEndorsements) |  |
| NANO-407 | NANO | TNY-033 | minEndorsements: minimum 0 | minEndorsements minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minEndorsements) |  |
| NANO-408 | NANO | TNY-033 | minEndorsements: maximum 100 | minEndorsements maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minEndorsements) |  |
| NANO-409 | NANO | TNY-033 | minEndorsements: optional | minEndorsements optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.minEndorsements) |  |
| TNY-034 | TINY | SML-226 | Field limit | limit (number, optional): must be an integer; minimum 1; maximum 100; default 20 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.limit) |  |
| NANO-410 | NANO | TNY-034 | limit: must be an integer | limit must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.limit) |  |
| NANO-411 | NANO | TNY-034 | limit: minimum 1 | limit minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.limit) |  |
| NANO-412 | NANO | TNY-034 | limit: maximum 100 | limit maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.limit) |  |
| NANO-413 | NANO | TNY-034 | limit: default 20 | limit default 20. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.limit) |  |
| TNY-035 | TINY | SML-226 | Field offset | offset (number, optional): must be an integer; minimum 0; default 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.offset) |  |
| NANO-414 | NANO | TNY-035 | offset: must be an integer | offset must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.offset) |  |
| NANO-415 | NANO | TNY-035 | offset: minimum 0 | offset minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.offset) |  |
| NANO-416 | NANO | TNY-035 | offset: default 0 | offset default 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (DiscoverBehavioralTalentQuerySchema.offset) |  |
| SUB-357 | SUB | MIN-101 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral) |  |
| SML-227 | SMALL | SUB-357 | Rule filterAndRankBehavioralTalent | Calls filterAndRankBehavioralTalent (packages/domain/src/behavioral-talent-discovery.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/behavioral-talent-discovery.ts (filterAndRankBehavioralTalent) | RULE-069 |
| SUB-358 | SUB | MIN-101 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral) |  |
| SUB-359 | SUB | MIN-101 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral) |  |
| SML-228 | SMALL | SUB-359 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral) |  |
| NANO-417 | NANO | SML-228 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral) |  |
| SML-229 | SMALL | SUB-359 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral) |  |
| NANO-418 | NANO | SML-229 | FORBIDDEN 403: Access denied to recruiter talent discovery. | Throws DomainError(FORBIDDEN) "Access denied to recruiter talent discovery." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts | ERR-175 |
| MIN-102 | MINOR | FEAT-102 | Read recruiter/discovery/behavioral/:candidateId | 3. Get Behavioral Profile Breakdown for Candidate (F-159) GET /api/v1/recruiter/discovery/behavioral/:candidateId for any signed-in session; calls evaluateBehavioralTalentProfile; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral/:candidateId) | API-180, TEST-091, TEST-172 |
| SUB-360 | SUB | MIN-102 | Access control | Who may call GET /api/v1/recruiter/discovery/behavioral/:candidateId: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral/:candidateId) |  |
| NANO-419 | NANO | SUB-360 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral/:candidateId) | ROLE-001 |
| SUB-361 | SUB | MIN-102 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral/:candidateId) |  |
| SML-230 | SMALL | SUB-361 | Rule evaluateBehavioralTalentProfile | Calls evaluateBehavioralTalentProfile (packages/domain/src/behavioral-talent-discovery.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/behavioral-talent-discovery.ts (evaluateBehavioralTalentProfile) | RULE-068 |
| SUB-362 | SUB | MIN-102 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral/:candidateId) |  |
| SUB-363 | SUB | MIN-102 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral/:candidateId) |  |
| SML-231 | SMALL | SUB-363 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral/:candidateId) |  |
| NANO-420 | NANO | SML-231 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral/:candidateId) |  |
| SML-232 | SMALL | SUB-363 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (GET /api/v1/recruiter/discovery/behavioral/:candidateId) |  |
| NANO-421 | NANO | SML-232 | FORBIDDEN 403: Access denied to candidate behavioral profile. | Throws DomainError(FORBIDDEN) "Access denied to candidate behavioral profile." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts | ERR-176 |
| NANO-422 | NANO | SML-232 | NOT_FOUND 404: Behavioral profile for candidate "${candidateId}" not found. | Throws DomainError(NOT_FOUND) "Behavioral profile for candidate "${candidateId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts | ERR-177 |
| MIN-247 | MINOR | FEAT-102 | Submit recruiter/discovery/behavioral/compute | 1. Compute or Update Behavioral Talent Profile (F-159) POST /api/v1/recruiter/discovery/behavioral/compute for any signed-in session; validates ComputeBehavioralProfileInputSchema; calls evaluateBehavioralTalentProfile, isPlatformAdmin; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/behavioral-discovery-routes.ts (POST /api/v1/recruiter/discovery/behavioral/compute) | API-178, TEST-091, TEST-172 |
| SUB-1024 | SUB | MIN-247 | Access control | Who may call POST /api/v1/recruiter/discovery/behavioral/compute: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (POST /api/v1/recruiter/discovery/behavioral/compute) |  |
| NANO-1671 | NANO | SUB-1024 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (POST /api/v1/recruiter/discovery/behavioral/compute) | ROLE-001 |
| SUB-1025 | SUB | MIN-247 | Request validation | The request is parsed with ComputeBehavioralProfileInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (POST /api/v1/recruiter/discovery/behavioral/compute) |  |
| SML-830 | SMALL | SUB-1025 | ComputeBehavioralProfileInputSchema | ComputeBehavioralProfileInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeBehavioralProfileInputSchema) | SCH-133 |
| TNY-404 | TINY | SML-830 | Field candidateId | candidateId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeBehavioralProfileInputSchema.candidateId) |  |
| NANO-2805 | NANO | TNY-404 | candidateId: optional | candidateId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeBehavioralProfileInputSchema.candidateId) |  |
| TNY-405 | TINY | SML-830 | Field weights | weights (object, optional): nested object; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeBehavioralProfileInputSchema.weights) |  |
| NANO-1675 | NANO | TNY-405 | weights: nested object | weights nested object. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeBehavioralProfileInputSchema.weights) |  |
| NANO-1676 | NANO | TNY-405 | weights: optional | weights optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeBehavioralProfileInputSchema.weights) |  |
| TNY-406 | TINY | SML-830 | Field rawSignals | rawSignals (object, optional): nested object; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeBehavioralProfileInputSchema.rawSignals) |  |
| NANO-1677 | NANO | TNY-406 | rawSignals: nested object | rawSignals nested object. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeBehavioralProfileInputSchema.rawSignals) |  |
| NANO-1678 | NANO | TNY-406 | rawSignals: optional | rawSignals optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ComputeBehavioralProfileInputSchema.rawSignals) |  |
| SUB-1026 | SUB | MIN-247 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (POST /api/v1/recruiter/discovery/behavioral/compute) |  |
| SML-831 | SMALL | SUB-1026 | Rule evaluateBehavioralTalentProfile | Calls evaluateBehavioralTalentProfile (packages/domain/src/behavioral-talent-discovery.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/behavioral-talent-discovery.ts (evaluateBehavioralTalentProfile) | RULE-068 |
| SML-1129 | SMALL | SUB-1026 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1027 | SUB | MIN-247 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (POST /api/v1/recruiter/discovery/behavioral/compute) |  |
| SUB-1028 | SUB | MIN-247 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (POST /api/v1/recruiter/discovery/behavioral/compute) |  |
| SML-832 | SMALL | SUB-1028 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (POST /api/v1/recruiter/discovery/behavioral/compute) |  |
| NANO-1679 | NANO | SML-832 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (POST /api/v1/recruiter/discovery/behavioral/compute) |  |
| SML-833 | SMALL | SUB-1028 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts (POST /api/v1/recruiter/discovery/behavioral/compute) |  |
| NANO-1680 | NANO | SML-833 | FORBIDDEN 403: Insufficient permissions to compute behavioral profile for other candi | Throws DomainError(FORBIDDEN) "Insufficient permissions to compute behavioral profile for other candidates." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts | ERR-173 |
| NANO-1681 | NANO | SML-833 | FORBIDDEN 403: Behavioral profiles are computed from recorded activity; supplied sign | Throws DomainError(FORBIDDEN) "Behavioral profiles are computed from recorded activity; supplied signals are accepted from platform admins only." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/behavioral-discovery-routes.ts | ERR-174 |

### FEAT-101 api/recruiter/talent-pools

api/recruiter/talent-pools

```mermaid
mindmap
  root((api/recruiter/talent-pools))
    MIN_103[MIN-103 Read recruiter/talent-pools]
      SUB_364[SUB-364 Access control]
        NANO_423[NANO-423 Requires a signed-in session]
      SUB_365[SUB-365 Persistence - PARTIAL]
      SUB_366[SUB-366 Responses]
        SML_233[SML-233 Success responses]
          NANO_425[NANO-425 HTTP 200]
    MIN_104[MIN-104 Read recruiter/talent-pools/:poolId]
      SUB_367[SUB-367 Access control]
        NANO_428[NANO-428 Requires a signed-in session]
      SUB_1297[SUB-1297 Business rules]
        SML_1106[SML-1106 Rule isPlatformAdmin]
      SUB_368[SUB-368 Persistence - PARTIAL]
      SUB_369[SUB-369 Responses]
        SML_235[SML-235 Success responses]
          NANO_430[NANO-430 HTTP 200]
        SML_236[SML-236 Failure branches]
          NANO_431[NANO-431 NOT_FOUND 404: Talent pool with ID poolId not found.]
          NANO_432[NANO-432 FORBIDDEN 403: Access denied to this talent pool.]
    MIN_105[MIN-105 Read recruiter/talent-pools/:poolId/intelligence]
      SUB_370[SUB-370 Access control]
        NANO_433[NANO-433 Requires a signed-in session]
      SUB_371[SUB-371 Request validation]
        SML_237[SML-237 QueryPoolIntelligenceInputSchema]
          TNY_036[TNY-036 Field kThreshold]
            NANO_436[NANO-436 kThreshold: must be an integer]
            NANO_437[NANO-437 kThreshold: minimum 5]
            NANO_438[NANO-438 kThreshold: maximum 50]
            NANO_439[NANO-439 kThreshold: default 10]
      SUB_372[SUB-372 Business rules]
        SML_239[SML-239 Rule generateTalentPoolIntelligence]
        SML_1107[SML-1107 Rule isPlatformAdmin]
      SUB_373[SUB-373 Persistence - PARTIAL]
      SUB_374[SUB-374 Responses]
        SML_240[SML-240 Success responses]
          NANO_440[NANO-440 HTTP 200]
        SML_241[SML-241 Failure branches]
          NANO_441[NANO-441 NOT_FOUND 404: Talent pool with ID poolId not found.]
          NANO_442[NANO-442 FORBIDDEN 403: Access denied to this talent pool.]
    MIN_155[MIN-155 Update recruiter/talent-pools/:poolId/members/:memberId]
      SUB_570[SUB-570 Access control]
        NANO_715[NANO-715 Requires a signed-in session]
      SUB_571[SUB-571 Request validation]
        SML_386[SML-386 UpdatePoolMemberStatusInputSchema]
          TNY_094[TNY-094 Field status]
            NANO_717[NANO-717 status: one of: sourced, contacted, screening, inter...]
      SUB_572[SUB-572 Business rules]
        SML_387[SML-387 Rule updatePoolMemberStatus]
        SML_1113[SML-1113 Rule isPlatformAdmin]
      SUB_573[SUB-573 Persistence - PARTIAL]
      SUB_574[SUB-574 Responses]
        SML_388[SML-388 Success responses]
          NANO_718[NANO-718 HTTP 200]
        SML_389[SML-389 Failure branches]
          NANO_719[NANO-719 NOT_FOUND 404: Talent pool with ID poolId not found.]
          NANO_720[NANO-720 FORBIDDEN 403: Access denied to this talent pool.]
          NANO_721[NANO-721 NOT_FOUND 404: Talent pool member with ID memberId n...]
    MIN_248[MIN-248 Submit recruiter/talent-pools]
      SUB_1029[SUB-1029 Access control]
        NANO_1682[NANO-1682 Requires a signed-in session]
      SUB_1030[SUB-1030 Request validation]
        SML_834[SML-834 CreateTalentPoolInputSchema]
          TNY_407[TNY-407 Field orgId]
            NANO_2806[NANO-2806 orgId: optional]
          TNY_408[TNY-408 Field name]
            NANO_1686[NANO-1686 name: minimum 1 characters]
            NANO_1687[NANO-1687 name: maximum 120 characters]
          TNY_409[TNY-409 Field description]
            NANO_1688[NANO-1688 description: maximum 500 characters]
            NANO_1689[NANO-1689 description: optional]
          TNY_410[TNY-410 Field targetRole]
            NANO_1690[NANO-1690 targetRole: maximum 120 characters]
            NANO_1691[NANO-1691 targetRole: optional]
          TNY_411[TNY-411 Field targetSkills]
            NANO_1692[NANO-1692 targetSkills: list of string]
            NANO_1693[NANO-1693 targetSkills: default]
      SUB_1031[SUB-1031 Business rules]
        SML_835[SML-835 Rule createTalentPool]
      SUB_1032[SUB-1032 Persistence - PARTIAL]
      SUB_1033[SUB-1033 Responses]
        SML_836[SML-836 Success responses]
          NANO_1694[NANO-1694 HTTP 201]
    MIN_249[MIN-249 Submit recruiter/talent-pools/:poolId/members]
      SUB_1034[SUB-1034 Access control]
        NANO_1697[NANO-1697 Requires a signed-in session]
        NANO_2759[NANO-2759 Guard: canViewProfile]
      SUB_1035[SUB-1035 Request validation]
        SML_838[SML-838 AddPoolMemberInputSchema]
          TNY_412[TNY-412 Field candidateId]
          TNY_413[TNY-413 Field source]
            NANO_1700[NANO-1700 source: one of: search, referral, inbound_applicati...]
            NANO_1701[NANO-1701 source: default search]
          TNY_414[TNY-414 Field costMinorUnits]
            NANO_1702[NANO-1702 costMinorUnits: must be an integer]
            NANO_1703[NANO-1703 costMinorUnits: minimum 0]
            NANO_1704[NANO-1704 costMinorUnits: default 0]
          TNY_415[TNY-415 Field notes]
            NANO_1705[NANO-1705 notes: maximum 500 characters]
            NANO_1706[NANO-1706 notes: optional]
      SUB_1036[SUB-1036 Business rules]
        SML_1153[SML-1153 Rule canViewProfile]
        SML_839[SML-839 Rule addCandidateToPool]
        SML_1131[SML-1131 Rule isPlatformAdmin]
      SUB_1037[SUB-1037 Persistence - PARTIAL]
      SUB_1038[SUB-1038 Responses]
        SML_840[SML-840 Success responses]
          NANO_1707[NANO-1707 HTTP 201]
        SML_841[SML-841 Failure branches]
          NANO_1708[NANO-1708 NOT_FOUND 404: Talent pool with ID poolId not found.]
          NANO_1709[NANO-1709 FORBIDDEN 403: Access denied to this talent pool.]
          NANO_1710[NANO-1710 CONFLICT 409: Candidate is already a member of this...]
          NANO_2760[NANO-2760 NOT_FOUND 404: Candidate not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-101 | MAJOR | MOD-084 | api/recruiter/talent-pools |  | IMPLEMENTED |  | apps/api/src/talent-pool-routes.ts |  |
| MIN-103 | MINOR | FEAT-101 | Read recruiter/talent-pools | 2. List Organization Talent Pools GET /api/v1/recruiter/talent-pools for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools) | API-173, TEST-135, TEST-214, TEST-279, TEST-293 |
| SUB-364 | SUB | MIN-103 | Access control | Who may call GET /api/v1/recruiter/talent-pools: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools) |  |
| NANO-423 | NANO | SUB-364 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools) | ROLE-001 |
| SUB-365 | SUB | MIN-103 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools) |  |
| SUB-366 | SUB | MIN-103 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools) |  |
| SML-233 | SMALL | SUB-366 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools) |  |
| NANO-425 | NANO | SML-233 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools) |  |
| MIN-104 | MINOR | FEAT-101 | Read recruiter/talent-pools/:poolId | 3. Get Talent Pool Details GET /api/v1/recruiter/talent-pools/:poolId for any signed-in session; calls isPlatformAdmin; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId) | API-174, TEST-135 |
| SUB-367 | SUB | MIN-104 | Access control | Who may call GET /api/v1/recruiter/talent-pools/:poolId: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId) |  |
| NANO-428 | NANO | SUB-367 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId) | ROLE-001 |
| SUB-1297 | SUB | MIN-104 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId) |  |
| SML-1106 | SMALL | SUB-1297 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-368 | SUB | MIN-104 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId) |  |
| SUB-369 | SUB | MIN-104 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId) |  |
| SML-235 | SMALL | SUB-369 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId) |  |
| NANO-430 | NANO | SML-235 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId) |  |
| SML-236 | SMALL | SUB-369 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId) |  |
| NANO-431 | NANO | SML-236 | NOT_FOUND 404: Talent pool with ID "${poolId}" not found. | Throws DomainError(NOT_FOUND) "Talent pool with ID "${poolId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts | ERR-167 |
| NANO-432 | NANO | SML-236 | FORBIDDEN 403: Access denied to this talent pool. | Throws DomainError(FORBIDDEN) "Access denied to this talent pool." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts | ERR-168 |
| MIN-105 | MINOR | FEAT-101 | Read recruiter/talent-pools/:poolId/intelligence | 6. Compute Talent Pool Intelligence (F-158) GET /api/v1/recruiter/talent-pools/:poolId/intelligence for any signed-in session; validates QueryPoolIntelligenceInputSchema; calls generateTalentPoolIntelligence, isPlatformAdmin; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId/intelligence) | API-177, TEST-135, TEST-214 |
| SUB-370 | SUB | MIN-105 | Access control | Who may call GET /api/v1/recruiter/talent-pools/:poolId/intelligence: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId/intelligence) |  |
| NANO-433 | NANO | SUB-370 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId/intelligence) | ROLE-001 |
| SUB-371 | SUB | MIN-105 | Request validation | The request is parsed with QueryPoolIntelligenceInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId/intelligence) |  |
| SML-237 | SMALL | SUB-371 | QueryPoolIntelligenceInputSchema | QueryPoolIntelligenceInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryPoolIntelligenceInputSchema) | SCH-131 |
| TNY-036 | TINY | SML-237 | Field kThreshold | kThreshold (number, optional): must be an integer; minimum 5; maximum 50; default 10 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryPoolIntelligenceInputSchema.kThreshold) |  |
| NANO-436 | NANO | TNY-036 | kThreshold: must be an integer | kThreshold must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryPoolIntelligenceInputSchema.kThreshold) |  |
| NANO-437 | NANO | TNY-036 | kThreshold: minimum 5 | kThreshold minimum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryPoolIntelligenceInputSchema.kThreshold) |  |
| NANO-438 | NANO | TNY-036 | kThreshold: maximum 50 | kThreshold maximum 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryPoolIntelligenceInputSchema.kThreshold) |  |
| NANO-439 | NANO | TNY-036 | kThreshold: default 10 | kThreshold default 10. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryPoolIntelligenceInputSchema.kThreshold) |  |
| SUB-372 | SUB | MIN-105 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId/intelligence) |  |
| SML-239 | SMALL | SUB-372 | Rule generateTalentPoolIntelligence | Calls generateTalentPoolIntelligence (packages/domain/src/talent-pool-intelligence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/talent-pool-intelligence.ts (generateTalentPoolIntelligence) | RULE-244 |
| SML-1107 | SMALL | SUB-372 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-373 | SUB | MIN-105 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId/intelligence) |  |
| SUB-374 | SUB | MIN-105 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId/intelligence) |  |
| SML-240 | SMALL | SUB-374 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId/intelligence) |  |
| NANO-440 | NANO | SML-240 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId/intelligence) |  |
| SML-241 | SMALL | SUB-374 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (GET /api/v1/recruiter/talent-pools/:poolId/intelligence) |  |
| NANO-441 | NANO | SML-241 | NOT_FOUND 404: Talent pool with ID "${poolId}" not found. | Throws DomainError(NOT_FOUND) "Talent pool with ID "${poolId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts | ERR-167 |
| NANO-442 | NANO | SML-241 | FORBIDDEN 403: Access denied to this talent pool. | Throws DomainError(FORBIDDEN) "Access denied to this talent pool." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts | ERR-168 |
| MIN-155 | MINOR | FEAT-101 | Update recruiter/talent-pools/:poolId/members/:memberId | 5. Update Talent Pool Member Status PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId for any signed-in session; validates UpdatePoolMemberStatusInputSchema; calls updatePoolMemberStatus, isPlatformAdmin; ephemeral (process memory); responds 200; 3 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/talent-pool-routes.ts (PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId) | API-176, TEST-135, TEST-214 |
| SUB-570 | SUB | MIN-155 | Access control | Who may call PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId) |  |
| NANO-715 | NANO | SUB-570 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId) | ROLE-001 |
| SUB-571 | SUB | MIN-155 | Request validation | The request is parsed with UpdatePoolMemberStatusInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId) |  |
| SML-386 | SMALL | SUB-571 | UpdatePoolMemberStatusInputSchema | UpdatePoolMemberStatusInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdatePoolMemberStatusInputSchema) | SCH-130 |
| TNY-094 | TINY | SML-386 | Field status | status (enum, required): one of: sourced, contacted, screening, interviewing, offered, hired, archived | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdatePoolMemberStatusInputSchema.status) |  |
| NANO-717 | NANO | TNY-094 | status: one of: sourced, contacted, screening, interviewing, offered, hired, archived | status one of: sourced, contacted, screening, interviewing, offered, hired, archived. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (UpdatePoolMemberStatusInputSchema.status) |  |
| SUB-572 | SUB | MIN-155 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId) |  |
| SML-387 | SMALL | SUB-572 | Rule updatePoolMemberStatus | Calls updatePoolMemberStatus (packages/domain/src/talent-pool-intelligence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/talent-pool-intelligence.ts (updatePoolMemberStatus) | RULE-238 |
| SML-1113 | SMALL | SUB-572 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-573 | SUB | MIN-155 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId) |  |
| SUB-574 | SUB | MIN-155 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId) |  |
| SML-388 | SMALL | SUB-574 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId) |  |
| NANO-718 | NANO | SML-388 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId) |  |
| SML-389 | SMALL | SUB-574 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId) |  |
| NANO-719 | NANO | SML-389 | NOT_FOUND 404: Talent pool with ID "${poolId}" not found. | Throws DomainError(NOT_FOUND) "Talent pool with ID "${poolId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts | ERR-167 |
| NANO-720 | NANO | SML-389 | FORBIDDEN 403: Access denied to this talent pool. | Throws DomainError(FORBIDDEN) "Access denied to this talent pool." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts | ERR-168 |
| NANO-721 | NANO | SML-389 | NOT_FOUND 404: Talent pool member with ID "${memberId}" not found in this pool. | Throws DomainError(NOT_FOUND) "Talent pool member with ID "${memberId}" not found in this pool." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts | ERR-170 |
| MIN-248 | MINOR | FEAT-101 | Submit recruiter/talent-pools | 1. Create Talent Pool (F-158, F-92) POST /api/v1/recruiter/talent-pools for any signed-in session; validates CreateTalentPoolInputSchema; calls createTalentPool; ephemeral (process memory); responds 201. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools) | API-172, TEST-135, TEST-214, TEST-279, TEST-293 |
| SUB-1029 | SUB | MIN-248 | Access control | Who may call POST /api/v1/recruiter/talent-pools: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools) |  |
| NANO-1682 | NANO | SUB-1029 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools) | ROLE-001 |
| SUB-1030 | SUB | MIN-248 | Request validation | The request is parsed with CreateTalentPoolInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools) |  |
| SML-834 | SMALL | SUB-1030 | CreateTalentPoolInputSchema | CreateTalentPoolInputSchema: 5 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema) | SCH-128 |
| TNY-407 | TINY | SML-834 | Field orgId | orgId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.orgId) |  |
| NANO-2806 | NANO | TNY-407 | orgId: optional | orgId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.orgId) |  |
| TNY-408 | TINY | SML-834 | Field name | name (string, required): minimum 1 characters; maximum 120 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.name) |  |
| NANO-1686 | NANO | TNY-408 | name: minimum 1 characters | name minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.name) |  |
| NANO-1687 | NANO | TNY-408 | name: maximum 120 characters | name maximum 120 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.name) |  |
| TNY-409 | TINY | SML-834 | Field description | description (string, optional): maximum 500 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.description) |  |
| NANO-1688 | NANO | TNY-409 | description: maximum 500 characters | description maximum 500 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.description) |  |
| NANO-1689 | NANO | TNY-409 | description: optional | description optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.description) |  |
| TNY-410 | TINY | SML-834 | Field targetRole | targetRole (string, optional): maximum 120 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.targetRole) |  |
| NANO-1690 | NANO | TNY-410 | targetRole: maximum 120 characters | targetRole maximum 120 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.targetRole) |  |
| NANO-1691 | NANO | TNY-410 | targetRole: optional | targetRole optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.targetRole) |  |
| TNY-411 | TINY | SML-834 | Field targetSkills | targetSkills (array, optional): list of string; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.targetSkills) |  |
| NANO-1692 | NANO | TNY-411 | targetSkills: list of string | targetSkills list of string. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.targetSkills) |  |
| NANO-1693 | NANO | TNY-411 | targetSkills: default [] | targetSkills default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateTalentPoolInputSchema.targetSkills) |  |
| SUB-1031 | SUB | MIN-248 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools) |  |
| SML-835 | SMALL | SUB-1031 | Rule createTalentPool | Calls createTalentPool (packages/domain/src/talent-pool-intelligence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/talent-pool-intelligence.ts (createTalentPool) | RULE-236 |
| SUB-1032 | SUB | MIN-248 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools) |  |
| SUB-1033 | SUB | MIN-248 | Responses | Success 201; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools) |  |
| SML-836 | SMALL | SUB-1033 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools) |  |
| NANO-1694 | NANO | SML-836 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools) |  |
| MIN-249 | MINOR | FEAT-101 | Submit recruiter/talent-pools/:poolId/members | 4. Add Candidate to Talent Pool (F-158, F-92, BR-064) POST /api/v1/recruiter/talent-pools/:poolId/members for any signed-in session; validates AddPoolMemberInputSchema; calls canViewProfile, addCandidateToPool, isPlatformAdmin; ephemeral (process memory); responds 201; 4 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools/:poolId/members) | API-175, TEST-135, TEST-214 |
| SUB-1034 | SUB | MIN-249 | Access control | Who may call POST /api/v1/recruiter/talent-pools/:poolId/members: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools/:poolId/members) |  |
| NANO-1697 | NANO | SUB-1034 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools/:poolId/members) | ROLE-001 |
| NANO-2759 | NANO | SUB-1034 | Guard: canViewProfile | Guard canViewProfile must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools/:poolId/members) |  |
| SUB-1035 | SUB | MIN-249 | Request validation | The request is parsed with AddPoolMemberInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools/:poolId/members) |  |
| SML-838 | SMALL | SUB-1035 | AddPoolMemberInputSchema | AddPoolMemberInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema) | SCH-129 |
| TNY-412 | TINY | SML-838 | Field candidateId | candidateId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema.candidateId) |  |
| TNY-413 | TINY | SML-838 | Field source | source (enum, optional): one of: search, referral, inbound_application, alumni, outreach; default 'search' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema.source) |  |
| NANO-1700 | NANO | TNY-413 | source: one of: search, referral, inbound_application, alumni, outreach | source one of: search, referral, inbound_application, alumni, outreach. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema.source) |  |
| NANO-1701 | NANO | TNY-413 | source: default 'search' | source default 'search'; message "search". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema.source) |  |
| TNY-414 | TINY | SML-838 | Field costMinorUnits | costMinorUnits (number, optional): must be an integer; minimum 0; default 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema.costMinorUnits) |  |
| NANO-1702 | NANO | TNY-414 | costMinorUnits: must be an integer | costMinorUnits must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema.costMinorUnits) |  |
| NANO-1703 | NANO | TNY-414 | costMinorUnits: minimum 0 | costMinorUnits minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema.costMinorUnits) |  |
| NANO-1704 | NANO | TNY-414 | costMinorUnits: default 0 | costMinorUnits default 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema.costMinorUnits) |  |
| TNY-415 | TINY | SML-838 | Field notes | notes (string, optional): maximum 500 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema.notes) |  |
| NANO-1705 | NANO | TNY-415 | notes: maximum 500 characters | notes maximum 500 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema.notes) |  |
| NANO-1706 | NANO | TNY-415 | notes: optional | notes optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddPoolMemberInputSchema.notes) |  |
| SUB-1036 | SUB | MIN-249 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools/:poolId/members) |  |
| SML-1153 | SMALL | SUB-1036 | Rule canViewProfile | Calls canViewProfile (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/profile.ts (canViewProfile) | RULE-178 |
| SML-839 | SMALL | SUB-1036 | Rule addCandidateToPool | Calls addCandidateToPool (packages/domain/src/talent-pool-intelligence.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/talent-pool-intelligence.ts (addCandidateToPool) | RULE-237 |
| SML-1131 | SMALL | SUB-1036 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1037 | SUB | MIN-249 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools/:poolId/members) |  |
| SUB-1038 | SUB | MIN-249 | Responses | Success 201; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools/:poolId/members) |  |
| SML-840 | SMALL | SUB-1038 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools/:poolId/members) |  |
| NANO-1707 | NANO | SML-840 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools/:poolId/members) |  |
| SML-841 | SMALL | SUB-1038 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts (POST /api/v1/recruiter/talent-pools/:poolId/members) |  |
| NANO-1708 | NANO | SML-841 | NOT_FOUND 404: Talent pool with ID "${poolId}" not found. | Throws DomainError(NOT_FOUND) "Talent pool with ID "${poolId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts | ERR-167 |
| NANO-1709 | NANO | SML-841 | FORBIDDEN 403: Access denied to this talent pool. | Throws DomainError(FORBIDDEN) "Access denied to this talent pool." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts | ERR-168 |
| NANO-1710 | NANO | SML-841 | CONFLICT 409: Candidate is already a member of this talent pool. | Throws DomainError(CONFLICT) "Candidate is already a member of this talent pool." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts | ERR-169 |
| NANO-2760 | NANO | SML-841 | NOT_FOUND 404: Candidate not found. | Throws DomainError(NOT_FOUND) "Candidate not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-pool-routes.ts | ERR-250 |

### FEAT-103 api/recruiter/talent-segmentation

api/recruiter/talent-segmentation

```mermaid
mindmap
  root((api/recruiter/talent-segmentation))
    MIN_106[MIN-106 Read recruiter/talent-segmentation/candidates]
      SUB_375[SUB-375 Access control]
        NANO_445[NANO-445 Requires a signed-in session]
      SUB_376[SUB-376 Request validation]
        SML_242[SML-242 FilterSegmentedTalentQuerySchema]
          TNY_037[TNY-037 Field specialization]
            NANO_446[NANO-446 specialization: optional]
          TNY_038[TNY-038 Field seniorityTier]
            NANO_447[NANO-447 seniorityTier: optional]
          TNY_039[TNY-039 Field engagementSegment]
            NANO_448[NANO-448 engagementSegment: optional]
          TNY_040[TNY-040 Field readinessBand]
            NANO_449[NANO-449 readinessBand: optional]
          TNY_041[TNY-041 Field minConfidenceScore]
            NANO_450[NANO-450 minConfidenceScore: minimum 0]
            NANO_451[NANO-451 minConfidenceScore: maximum 100]
            NANO_452[NANO-452 minConfidenceScore: optional]
          TNY_042[TNY-042 Field minYearsOfExperience]
            NANO_453[NANO-453 minYearsOfExperience: minimum 0]
            NANO_454[NANO-454 minYearsOfExperience: maximum 50]
            NANO_455[NANO-455 minYearsOfExperience: optional]
          TNY_043[TNY-043 Field maxYearsOfExperience]
            NANO_456[NANO-456 maxYearsOfExperience: minimum 0]
            NANO_457[NANO-457 maxYearsOfExperience: maximum 50]
            NANO_458[NANO-458 maxYearsOfExperience: optional]
          TNY_044[TNY-044 Field limit]
            NANO_459[NANO-459 limit: must be an integer]
            NANO_460[NANO-460 limit: minimum 1]
            NANO_461[NANO-461 limit: maximum 100]
            NANO_462[NANO-462 limit: default 20]
          TNY_045[TNY-045 Field offset]
            NANO_463[NANO-463 offset: must be an integer]
            NANO_464[NANO-464 offset: minimum 0]
            NANO_465[NANO-465 offset: default 0]
      SUB_377[SUB-377 Business rules]
        SML_243[SML-243 Rule filterSegmentedTalent]
      SUB_378[SUB-378 Persistence - PARTIAL]
      SUB_379[SUB-379 Responses]
        SML_244[SML-244 Success responses]
          NANO_466[NANO-466 HTTP 200]
        SML_245[SML-245 Failure branches]
          NANO_467[NANO-467 FORBIDDEN 403: Access denied to recruiter talent seg...]
    MIN_107[MIN-107 Read recruiter/talent-segmentation/candidates/:candid...]
      SUB_380[SUB-380 Access control]
        NANO_468[NANO-468 Requires a signed-in session]
      SUB_381[SUB-381 Business rules]
        SML_246[SML-246 Rule classifyCandidate]
      SUB_382[SUB-382 Persistence - PARTIAL]
      SUB_383[SUB-383 Responses]
        SML_247[SML-247 Success responses]
          NANO_471[NANO-471 HTTP 200]
        SML_248[SML-248 Failure branches]
          NANO_472[NANO-472 FORBIDDEN 403: Access denied to candidate segmentati...]
          NANO_473[NANO-473 NOT_FOUND 404: Candidate with ID candidateId not found.]
    MIN_108[MIN-108 Read recruiter/talent-segmentation/segments]
      SUB_384[SUB-384 Access control]
        NANO_474[NANO-474 Requires a signed-in session]
      SUB_385[SUB-385 Request validation]
        SML_249[SML-249 QuerySegmentDistributionInputSchema]
          TNY_046[TNY-046 Field kThreshold]
            NANO_475[NANO-475 kThreshold: must be an integer]
            NANO_476[NANO-476 kThreshold: minimum 5]
            NANO_477[NANO-477 kThreshold: maximum 50]
            NANO_478[NANO-478 kThreshold: default 10]
      SUB_386[SUB-386 Business rules]
        SML_250[SML-250 Rule aggregateSegmentDistribution]
      SUB_387[SUB-387 Persistence - PARTIAL]
      SUB_388[SUB-388 Responses]
        SML_251[SML-251 Success responses]
          NANO_479[NANO-479 HTTP 200]
        SML_252[SML-252 Failure branches]
          NANO_480[NANO-480 FORBIDDEN 403: Access denied to recruiter talent seg...]
    MIN_250[MIN-250 Submit recruiter/talent-segmentation/classify]
      SUB_1039[SUB-1039 Access control]
        NANO_1711[NANO-1711 Requires a signed-in session]
      SUB_1040[SUB-1040 Request validation]
        SML_842[SML-842 ClassifyCandidateInputSchema]
          TNY_416[TNY-416 Field candidateId]
            NANO_2807[NANO-2807 candidateId: optional]
          TNY_417[TNY-417 Field skills]
            NANO_1715[NANO-1715 skills: list of string]
            NANO_1716[NANO-1716 skills: optional]
          TNY_418[TNY-418 Field yearsOfExperience]
            NANO_1717[NANO-1717 yearsOfExperience: minimum 0]
            NANO_1718[NANO-1718 yearsOfExperience: maximum 60]
            NANO_1719[NANO-1719 yearsOfExperience: optional]
          TNY_419[TNY-419 Field lastActiveDays]
            NANO_1720[NANO-1720 lastActiveDays: must be an integer]
            NANO_1721[NANO-1721 lastActiveDays: minimum 0]
            NANO_1722[NANO-1722 lastActiveDays: maximum 1000]
            NANO_1723[NANO-1723 lastActiveDays: optional]
          TNY_420[TNY-420 Field isStealthMode]
            NANO_1724[NANO-1724 isStealthMode: optional]
          TNY_421[TNY-421 Field recentApplicationCount]
            NANO_1725[NANO-1725 recentApplicationCount: must be an integer]
            NANO_1726[NANO-1726 recentApplicationCount: minimum 0]
            NANO_1727[NANO-1727 recentApplicationCount: optional]
          TNY_422[TNY-422 Field verifiedEvidenceCount]
            NANO_1728[NANO-1728 verifiedEvidenceCount: must be an integer]
            NANO_1729[NANO-1729 verifiedEvidenceCount: minimum 0]
            NANO_1730[NANO-1730 verifiedEvidenceCount: optional]
          TNY_423[TNY-423 Field assessmentsPassedCount]
            NANO_1731[NANO-1731 assessmentsPassedCount: must be an integer]
            NANO_1732[NANO-1732 assessmentsPassedCount: minimum 0]
            NANO_1733[NANO-1733 assessmentsPassedCount: optional]
          TNY_424[TNY-424 Field skillDecayRiskCount]
            NANO_1734[NANO-1734 skillDecayRiskCount: must be an integer]
            NANO_1735[NANO-1735 skillDecayRiskCount: minimum 0]
            NANO_1736[NANO-1736 skillDecayRiskCount: optional]
          TNY_425[TNY-425 Field milestoneReadinessScore]
            NANO_1737[NANO-1737 milestoneReadinessScore: minimum 0]
            NANO_1738[NANO-1738 milestoneReadinessScore: maximum 100]
            NANO_1739[NANO-1739 milestoneReadinessScore: optional]
      SUB_1041[SUB-1041 Business rules]
        SML_843[SML-843 Rule classifyCandidate]
        SML_1132[SML-1132 Rule isPlatformAdmin]
      SUB_1042[SUB-1042 Persistence - PARTIAL]
      SUB_1043[SUB-1043 Responses]
        SML_844[SML-844 Success responses]
          NANO_1740[NANO-1740 HTTP 200]
        SML_845[SML-845 Failure branches]
          NANO_1741[NANO-1741 FORBIDDEN 403: Insufficient permissions to classify...]
          NANO_1742[NANO-1742 FORBIDDEN 403: measured.join , are measured from th...]
          NANO_1743[NANO-1743 FORBIDDEN 403: Only the candidate or a platform adm...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-103 | MAJOR | MOD-084 | api/recruiter/talent-segmentation |  | IMPLEMENTED |  | apps/api/src/talent-segmentation-routes.ts |  |
| MIN-106 | MINOR | FEAT-103 | Read recruiter/talent-segmentation/candidates | 3. Filter and List Segmented Talent Candidates (F-160) GET /api/v1/recruiter/talent-segmentation/candidates for any signed-in session; validates FilterSegmentedTalentQuerySchema; calls filterSegmentedTalent; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates) | API-183, TEST-124, TEST-136, TEST-215 |
| SUB-375 | SUB | MIN-106 | Access control | Who may call GET /api/v1/recruiter/talent-segmentation/candidates: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates) |  |
| NANO-445 | NANO | SUB-375 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates) | ROLE-001 |
| SUB-376 | SUB | MIN-106 | Request validation | The request is parsed with FilterSegmentedTalentQuerySchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates) |  |
| SML-242 | SMALL | SUB-376 | FilterSegmentedTalentQuerySchema | FilterSegmentedTalentQuerySchema: 9 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema) | SCH-136 |
| TNY-037 | TINY | SML-242 | Field specialization | specialization (string, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.specialization) |  |
| NANO-446 | NANO | TNY-037 | specialization: optional | specialization optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.specialization) |  |
| TNY-038 | TINY | SML-242 | Field seniorityTier | seniorityTier (string, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.seniorityTier) |  |
| NANO-447 | NANO | TNY-038 | seniorityTier: optional | seniorityTier optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.seniorityTier) |  |
| TNY-039 | TINY | SML-242 | Field engagementSegment | engagementSegment (string, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.engagementSegment) |  |
| NANO-448 | NANO | TNY-039 | engagementSegment: optional | engagementSegment optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.engagementSegment) |  |
| TNY-040 | TINY | SML-242 | Field readinessBand | readinessBand (string, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.readinessBand) |  |
| NANO-449 | NANO | TNY-040 | readinessBand: optional | readinessBand optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.readinessBand) |  |
| TNY-041 | TINY | SML-242 | Field minConfidenceScore | minConfidenceScore (number, optional): minimum 0; maximum 100; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.minConfidenceScore) |  |
| NANO-450 | NANO | TNY-041 | minConfidenceScore: minimum 0 | minConfidenceScore minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.minConfidenceScore) |  |
| NANO-451 | NANO | TNY-041 | minConfidenceScore: maximum 100 | minConfidenceScore maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.minConfidenceScore) |  |
| NANO-452 | NANO | TNY-041 | minConfidenceScore: optional | minConfidenceScore optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.minConfidenceScore) |  |
| TNY-042 | TINY | SML-242 | Field minYearsOfExperience | minYearsOfExperience (number, optional): minimum 0; maximum 50; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.minYearsOfExperience) |  |
| NANO-453 | NANO | TNY-042 | minYearsOfExperience: minimum 0 | minYearsOfExperience minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.minYearsOfExperience) |  |
| NANO-454 | NANO | TNY-042 | minYearsOfExperience: maximum 50 | minYearsOfExperience maximum 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.minYearsOfExperience) |  |
| NANO-455 | NANO | TNY-042 | minYearsOfExperience: optional | minYearsOfExperience optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.minYearsOfExperience) |  |
| TNY-043 | TINY | SML-242 | Field maxYearsOfExperience | maxYearsOfExperience (number, optional): minimum 0; maximum 50; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.maxYearsOfExperience) |  |
| NANO-456 | NANO | TNY-043 | maxYearsOfExperience: minimum 0 | maxYearsOfExperience minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.maxYearsOfExperience) |  |
| NANO-457 | NANO | TNY-043 | maxYearsOfExperience: maximum 50 | maxYearsOfExperience maximum 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.maxYearsOfExperience) |  |
| NANO-458 | NANO | TNY-043 | maxYearsOfExperience: optional | maxYearsOfExperience optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.maxYearsOfExperience) |  |
| TNY-044 | TINY | SML-242 | Field limit | limit (number, optional): must be an integer; minimum 1; maximum 100; default 20 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.limit) |  |
| NANO-459 | NANO | TNY-044 | limit: must be an integer | limit must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.limit) |  |
| NANO-460 | NANO | TNY-044 | limit: minimum 1 | limit minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.limit) |  |
| NANO-461 | NANO | TNY-044 | limit: maximum 100 | limit maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.limit) |  |
| NANO-462 | NANO | TNY-044 | limit: default 20 | limit default 20. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.limit) |  |
| TNY-045 | TINY | SML-242 | Field offset | offset (number, optional): must be an integer; minimum 0; default 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.offset) |  |
| NANO-463 | NANO | TNY-045 | offset: must be an integer | offset must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.offset) |  |
| NANO-464 | NANO | TNY-045 | offset: minimum 0 | offset minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.offset) |  |
| NANO-465 | NANO | TNY-045 | offset: default 0 | offset default 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (FilterSegmentedTalentQuerySchema.offset) |  |
| SUB-377 | SUB | MIN-106 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates) |  |
| SML-243 | SMALL | SUB-377 | Rule filterSegmentedTalent | Calls filterSegmentedTalent (packages/domain/src/talent-segmentation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/talent-segmentation.ts (filterSegmentedTalent) | RULE-251 |
| SUB-378 | SUB | MIN-106 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates) |  |
| SUB-379 | SUB | MIN-106 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates) |  |
| SML-244 | SMALL | SUB-379 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates) |  |
| NANO-466 | NANO | SML-244 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates) |  |
| SML-245 | SMALL | SUB-379 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates) |  |
| NANO-467 | NANO | SML-245 | FORBIDDEN 403: Access denied to recruiter talent segmentation. | Throws DomainError(FORBIDDEN) "Access denied to recruiter talent segmentation." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts | ERR-181 |
| MIN-107 | MINOR | FEAT-103 | Read recruiter/talent-segmentation/candidates/:candidateId | 4. Get Candidate Segmentation Profile Breakdown (F-160) GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId for any signed-in session; calls classifyCandidate; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId) | API-184, TEST-136, TEST-215 |
| SUB-380 | SUB | MIN-107 | Access control | Who may call GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId) |  |
| NANO-468 | NANO | SUB-380 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId) | ROLE-001 |
| SUB-381 | SUB | MIN-107 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId) |  |
| SML-246 | SMALL | SUB-381 | Rule classifyCandidate | Calls classifyCandidate (packages/domain/src/talent-segmentation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/talent-segmentation.ts (classifyCandidate) | RULE-249 |
| SUB-382 | SUB | MIN-107 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId) |  |
| SUB-383 | SUB | MIN-107 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId) |  |
| SML-247 | SMALL | SUB-383 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId) |  |
| NANO-471 | NANO | SML-247 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId) |  |
| SML-248 | SMALL | SUB-383 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId) |  |
| NANO-472 | NANO | SML-248 | FORBIDDEN 403: Access denied to candidate segmentation profile. | Throws DomainError(FORBIDDEN) "Access denied to candidate segmentation profile." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts | ERR-182 |
| NANO-473 | NANO | SML-248 | NOT_FOUND 404: Candidate with ID "${candidateId}" not found. | Throws DomainError(NOT_FOUND) "Candidate with ID "${candidateId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts | ERR-183 |
| MIN-108 | MINOR | FEAT-103 | Read recruiter/talent-segmentation/segments | 2. Query Aggregate Talent Segment Distribution with K-Anonymity (F-160, BR-200) GET /api/v1/recruiter/talent-segmentation/segments for any signed-in session; validates QuerySegmentDistributionInputSchema; calls aggregateSegmentDistribution; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/segments) | API-182, TEST-136, TEST-215, TEST-240 |
| SUB-384 | SUB | MIN-108 | Access control | Who may call GET /api/v1/recruiter/talent-segmentation/segments: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/segments) |  |
| NANO-474 | NANO | SUB-384 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/segments) | ROLE-001 |
| SUB-385 | SUB | MIN-108 | Request validation | The request is parsed with QuerySegmentDistributionInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/segments) |  |
| SML-249 | SMALL | SUB-385 | QuerySegmentDistributionInputSchema | QuerySegmentDistributionInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySegmentDistributionInputSchema) | SCH-135 |
| TNY-046 | TINY | SML-249 | Field kThreshold | kThreshold (number, optional): must be an integer; minimum 5; maximum 50; default 10 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySegmentDistributionInputSchema.kThreshold) |  |
| NANO-475 | NANO | TNY-046 | kThreshold: must be an integer | kThreshold must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySegmentDistributionInputSchema.kThreshold) |  |
| NANO-476 | NANO | TNY-046 | kThreshold: minimum 5 | kThreshold minimum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySegmentDistributionInputSchema.kThreshold) |  |
| NANO-477 | NANO | TNY-046 | kThreshold: maximum 50 | kThreshold maximum 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySegmentDistributionInputSchema.kThreshold) |  |
| NANO-478 | NANO | TNY-046 | kThreshold: default 10 | kThreshold default 10. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QuerySegmentDistributionInputSchema.kThreshold) |  |
| SUB-386 | SUB | MIN-108 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/segments) |  |
| SML-250 | SMALL | SUB-386 | Rule aggregateSegmentDistribution | Calls aggregateSegmentDistribution (packages/domain/src/talent-segmentation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/talent-segmentation.ts (aggregateSegmentDistribution) | RULE-250 |
| SUB-387 | SUB | MIN-108 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/segments) |  |
| SUB-388 | SUB | MIN-108 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/segments) |  |
| SML-251 | SMALL | SUB-388 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/segments) |  |
| NANO-479 | NANO | SML-251 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/segments) |  |
| SML-252 | SMALL | SUB-388 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (GET /api/v1/recruiter/talent-segmentation/segments) |  |
| NANO-480 | NANO | SML-252 | FORBIDDEN 403: Access denied to recruiter talent segmentation. | Throws DomainError(FORBIDDEN) "Access denied to recruiter talent segmentation." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts | ERR-181 |
| MIN-250 | MINOR | FEAT-103 | Submit recruiter/talent-segmentation/classify | 1. Classify Candidate into Multidimensional Talent Segments (F-160) POST /api/v1/recruiter/talent-segmentation/classify for any signed-in session; validates ClassifyCandidateInputSchema; calls classifyCandidate, isPlatformAdmin; ephemeral (process memory); responds 200; 3 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/talent-segmentation-routes.ts (POST /api/v1/recruiter/talent-segmentation/classify) | API-181, TEST-124, TEST-135, TEST-136, TEST-215 |
| SUB-1039 | SUB | MIN-250 | Access control | Who may call POST /api/v1/recruiter/talent-segmentation/classify: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (POST /api/v1/recruiter/talent-segmentation/classify) |  |
| NANO-1711 | NANO | SUB-1039 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (POST /api/v1/recruiter/talent-segmentation/classify) | ROLE-001 |
| SUB-1040 | SUB | MIN-250 | Request validation | The request is parsed with ClassifyCandidateInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (POST /api/v1/recruiter/talent-segmentation/classify) |  |
| SML-842 | SMALL | SUB-1040 | ClassifyCandidateInputSchema | ClassifyCandidateInputSchema: 10 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema) | SCH-134 |
| TNY-416 | TINY | SML-842 | Field candidateId | candidateId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.candidateId) |  |
| NANO-2807 | NANO | TNY-416 | candidateId: optional | candidateId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.candidateId) |  |
| TNY-417 | TINY | SML-842 | Field skills | skills (array, optional): list of string; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.skills) |  |
| NANO-1715 | NANO | TNY-417 | skills: list of string | skills list of string. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.skills) |  |
| NANO-1716 | NANO | TNY-417 | skills: optional | skills optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.skills) |  |
| TNY-418 | TINY | SML-842 | Field yearsOfExperience | yearsOfExperience (number, optional): minimum 0; maximum 60; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.yearsOfExperience) |  |
| NANO-1717 | NANO | TNY-418 | yearsOfExperience: minimum 0 | yearsOfExperience minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.yearsOfExperience) |  |
| NANO-1718 | NANO | TNY-418 | yearsOfExperience: maximum 60 | yearsOfExperience maximum 60. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.yearsOfExperience) |  |
| NANO-1719 | NANO | TNY-418 | yearsOfExperience: optional | yearsOfExperience optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.yearsOfExperience) |  |
| TNY-419 | TINY | SML-842 | Field lastActiveDays | lastActiveDays (number, optional): must be an integer; minimum 0; maximum 1000; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.lastActiveDays) |  |
| NANO-1720 | NANO | TNY-419 | lastActiveDays: must be an integer | lastActiveDays must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.lastActiveDays) |  |
| NANO-1721 | NANO | TNY-419 | lastActiveDays: minimum 0 | lastActiveDays minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.lastActiveDays) |  |
| NANO-1722 | NANO | TNY-419 | lastActiveDays: maximum 1000 | lastActiveDays maximum 1000. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.lastActiveDays) |  |
| NANO-1723 | NANO | TNY-419 | lastActiveDays: optional | lastActiveDays optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.lastActiveDays) |  |
| TNY-420 | TINY | SML-842 | Field isStealthMode | isStealthMode (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.isStealthMode) |  |
| NANO-1724 | NANO | TNY-420 | isStealthMode: optional | isStealthMode optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.isStealthMode) |  |
| TNY-421 | TINY | SML-842 | Field recentApplicationCount | recentApplicationCount (number, optional): must be an integer; minimum 0; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.recentApplicationCount) |  |
| NANO-1725 | NANO | TNY-421 | recentApplicationCount: must be an integer | recentApplicationCount must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.recentApplicationCount) |  |
| NANO-1726 | NANO | TNY-421 | recentApplicationCount: minimum 0 | recentApplicationCount minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.recentApplicationCount) |  |
| NANO-1727 | NANO | TNY-421 | recentApplicationCount: optional | recentApplicationCount optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.recentApplicationCount) |  |
| TNY-422 | TINY | SML-842 | Field verifiedEvidenceCount | verifiedEvidenceCount (number, optional): must be an integer; minimum 0; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.verifiedEvidenceCount) |  |
| NANO-1728 | NANO | TNY-422 | verifiedEvidenceCount: must be an integer | verifiedEvidenceCount must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.verifiedEvidenceCount) |  |
| NANO-1729 | NANO | TNY-422 | verifiedEvidenceCount: minimum 0 | verifiedEvidenceCount minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.verifiedEvidenceCount) |  |
| NANO-1730 | NANO | TNY-422 | verifiedEvidenceCount: optional | verifiedEvidenceCount optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.verifiedEvidenceCount) |  |
| TNY-423 | TINY | SML-842 | Field assessmentsPassedCount | assessmentsPassedCount (number, optional): must be an integer; minimum 0; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.assessmentsPassedCount) |  |
| NANO-1731 | NANO | TNY-423 | assessmentsPassedCount: must be an integer | assessmentsPassedCount must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.assessmentsPassedCount) |  |
| NANO-1732 | NANO | TNY-423 | assessmentsPassedCount: minimum 0 | assessmentsPassedCount minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.assessmentsPassedCount) |  |
| NANO-1733 | NANO | TNY-423 | assessmentsPassedCount: optional | assessmentsPassedCount optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.assessmentsPassedCount) |  |
| TNY-424 | TINY | SML-842 | Field skillDecayRiskCount | skillDecayRiskCount (number, optional): must be an integer; minimum 0; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.skillDecayRiskCount) |  |
| NANO-1734 | NANO | TNY-424 | skillDecayRiskCount: must be an integer | skillDecayRiskCount must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.skillDecayRiskCount) |  |
| NANO-1735 | NANO | TNY-424 | skillDecayRiskCount: minimum 0 | skillDecayRiskCount minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.skillDecayRiskCount) |  |
| NANO-1736 | NANO | TNY-424 | skillDecayRiskCount: optional | skillDecayRiskCount optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.skillDecayRiskCount) |  |
| TNY-425 | TINY | SML-842 | Field milestoneReadinessScore | milestoneReadinessScore (number, optional): minimum 0; maximum 100; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.milestoneReadinessScore) |  |
| NANO-1737 | NANO | TNY-425 | milestoneReadinessScore: minimum 0 | milestoneReadinessScore minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.milestoneReadinessScore) |  |
| NANO-1738 | NANO | TNY-425 | milestoneReadinessScore: maximum 100 | milestoneReadinessScore maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.milestoneReadinessScore) |  |
| NANO-1739 | NANO | TNY-425 | milestoneReadinessScore: optional | milestoneReadinessScore optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ClassifyCandidateInputSchema.milestoneReadinessScore) |  |
| SUB-1041 | SUB | MIN-250 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (POST /api/v1/recruiter/talent-segmentation/classify) |  |
| SML-843 | SMALL | SUB-1041 | Rule classifyCandidate | Calls classifyCandidate (packages/domain/src/talent-segmentation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/talent-segmentation.ts (classifyCandidate) | RULE-249 |
| SML-1132 | SMALL | SUB-1041 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1042 | SUB | MIN-250 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (POST /api/v1/recruiter/talent-segmentation/classify) |  |
| SUB-1043 | SUB | MIN-250 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (POST /api/v1/recruiter/talent-segmentation/classify) |  |
| SML-844 | SMALL | SUB-1043 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (POST /api/v1/recruiter/talent-segmentation/classify) |  |
| NANO-1740 | NANO | SML-844 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (POST /api/v1/recruiter/talent-segmentation/classify) |  |
| SML-845 | SMALL | SUB-1043 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts (POST /api/v1/recruiter/talent-segmentation/classify) |  |
| NANO-1741 | NANO | SML-845 | FORBIDDEN 403: Insufficient permissions to classify other candidates. | Throws DomainError(FORBIDDEN) "Insufficient permissions to classify other candidates." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts | ERR-178 |
| NANO-1742 | NANO | SML-845 | FORBIDDEN 403: ${measured.join(', ')} are measured from the candidate's records; only | Throws DomainError(FORBIDDEN) "${measured.join(', ')} are measured from the candidate's records; only a platform admin can supply them." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts | ERR-179 |
| NANO-1743 | NANO | SML-845 | FORBIDDEN 403: Only the candidate or a platform admin can supply ${declared.join(', ' | Throws DomainError(FORBIDDEN) "Only the candidate or a platform admin can supply ${declared.join(', ')}; recruiters classify from recorded data." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/talent-segmentation-routes.ts | ERR-180 |


## api/references (MOD-095)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/references in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 1, MINOR 1, SUB 4, SMALL 3, NANO 3. **Status:** IMPLEMENTED 13. **Verification:** PATH_LEVEL 9, UNKNOWN 1, VERIFIED 1.

**User roles that reach it:** anonymous.

**Called from (web screens and components):** FEAT-178 Screen /reference/:id

### Module map (to minor features)

```mermaid
mindmap
  root((api/references))
    FEAT_152[FEAT-152 api/references]
      MIN_109[MIN-109 Read references/:refId]
```

### FEAT-152 api/references

api/references

```mermaid
mindmap
  root((api/references))
    MIN_109[MIN-109 Read references/:refId]
      SUB_389[SUB-389 Access control]
        NANO_481[NANO-481 Open to anonymous callers]
      SUB_390[SUB-390 Business rules]
        SML_253[SML-253 Rule referenceLinkExpired]
      SUB_391[SUB-391 Persistence]
      SUB_392[SUB-392 Responses]
        SML_254[SML-254 Success responses]
          NANO_482[NANO-482 HTTP 200]
        SML_255[SML-255 Failure branches]
          NANO_483[NANO-483 NOT_FOUND 404: This reference link is invalid or has...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-152 | MAJOR | MOD-095 | api/references |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-109 | MINOR | FEAT-152 | Read references/:refId | Referee-facing: what am I being asked to vouch for? Requires the emailed token (sent as a header so it stays out of URLs and access logs). GET /api/v1/references/:refId for anyone (public); calls referenceLinkExpired; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/references/:refId) | API-274, TEST-097, TEST-139, TEST-140, TEST-145, TEST-151 ... |
| SUB-389 | SUB | MIN-109 | Access control | Who may call GET /api/v1/references/:refId: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/references/:refId) |  |
| NANO-481 | NANO | SUB-389 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/references/:refId) | ROLE-001 |
| SUB-390 | SUB | MIN-109 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/references/:refId) |  |
| SML-253 | SMALL | SUB-390 | Rule referenceLinkExpired | Calls referenceLinkExpired (packages/domain/src/work-history-graph.ts). Rule status IMPLEMENTED; its own tests: UNKNOWN. | IMPLEMENTED | UNKNOWN | packages/domain/src/work-history-graph.ts (referenceLinkExpired) | RULE-276 |
| SUB-391 | SUB | MIN-109 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/references/:refId) |  |
| SUB-392 | SUB | MIN-109 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/references/:refId) |  |
| SML-254 | SMALL | SUB-392 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/references/:refId) |  |
| NANO-482 | NANO | SML-254 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/references/:refId) |  |
| SML-255 | SMALL | SUB-392 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/references/:refId) |  |
| NANO-483 | NANO | SML-255 | NOT_FOUND 404: This reference link is invalid or has been used. | Throws DomainError(NOT_FOUND) "This reference link is invalid or has been used." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-246 |


## api/referrals (MOD-081)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/referrals in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 2, MINOR 6, SUB 24, SMALL 19, TINY 7, NANO 24. **Status:** IMPLEMENTED 77, PARTIALLY_IMPLEMENTED 6. **Verification:** PATH_LEVEL 69, VERIFIED 11.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-110 ephemeral: state held in process memory, lost on restart; MIN-110 no first-party web caller found; MIN-111 ephemeral: state held in process memory, lost on restart; MIN-111 no first-party web caller found; MIN-112 ephemeral: state held in process memory, lost on restart; MIN-112 no first-party web caller found; MIN-113 ephemeral: state held in process memory, lost on restart; MIN-113 no first-party web caller found; MIN-251 ephemeral: state held in process memory, lost on restart; MIN-251 no first-party web caller found; MIN-252 ephemeral: state held in process memory, lost on restart; MIN-252 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/referrals))
    FEAT_091[FEAT-091 api/referrals/outcomes]
      MIN_110[MIN-110 Read referrals/outcomes]
    FEAT_090[FEAT-090 api/referrals/requests]
      MIN_111[MIN-111 Read referrals/requests/:id]
      MIN_112[MIN-112 Read referrals/requests/incoming]
      MIN_113[MIN-113 Read referrals/requests/outgoing]
      MIN_251[MIN-251 Submit referrals/requests]
      MIN_252[MIN-252 Submit referrals/requests/:id/respond]
```

### FEAT-091 api/referrals/outcomes

api/referrals/outcomes

```mermaid
mindmap
  root((api/referrals/outcomes))
    MIN_110[MIN-110 Read referrals/outcomes]
      SUB_393[SUB-393 Access control]
        NANO_484[NANO-484 Requires a signed-in session]
      SUB_1298[SUB-1298 Business rules]
        SML_1108[SML-1108 Rule isPlatformAdmin]
      SUB_394[SUB-394 Persistence - PARTIAL]
      SUB_395[SUB-395 Responses]
        SML_256[SML-256 Success responses]
          NANO_486[NANO-486 HTTP 200]
        SML_257[SML-257 Failure branches]
          NANO_487[NANO-487 FORBIDDEN 403: Access denied to organization referra...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-091 | MAJOR | MOD-081 | api/referrals/outcomes |  | IMPLEMENTED |  | apps/api/src/referral-routes.ts |  |
| MIN-110 | MINOR | FEAT-091 | Read referrals/outcomes | GET /api/v1/referrals/outcomes for any signed-in session; calls isPlatformAdmin; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/referral-routes.ts (GET /api/v1/referrals/outcomes) | API-153, TEST-120, TEST-202 |
| SUB-393 | SUB | MIN-110 | Access control | Who may call GET /api/v1/referrals/outcomes: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/outcomes) |  |
| NANO-484 | NANO | SUB-393 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/outcomes) | ROLE-001 |
| SUB-1298 | SUB | MIN-110 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/outcomes) |  |
| SML-1108 | SMALL | SUB-1298 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-394 | SUB | MIN-110 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/outcomes) |  |
| SUB-395 | SUB | MIN-110 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/outcomes) |  |
| SML-256 | SMALL | SUB-395 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/outcomes) |  |
| NANO-486 | NANO | SML-256 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/outcomes) |  |
| SML-257 | SMALL | SUB-395 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/outcomes) |  |
| NANO-487 | NANO | SML-257 | FORBIDDEN 403: Access denied to organization referral outcomes. | Throws DomainError(FORBIDDEN) "Access denied to organization referral outcomes." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts | ERR-149 |

### FEAT-090 api/referrals/requests

api/referrals/requests

```mermaid
mindmap
  root((api/referrals/requests))
    MIN_111[MIN-111 Read referrals/requests/:id]
      SUB_396[SUB-396 Access control]
        NANO_488[NANO-488 Requires a signed-in session]
      SUB_1299[SUB-1299 Business rules]
        SML_1109[SML-1109 Rule isPlatformAdmin]
      SUB_397[SUB-397 Persistence - PARTIAL]
      SUB_398[SUB-398 Responses]
        SML_258[SML-258 Success responses]
          NANO_490[NANO-490 HTTP 200]
        SML_259[SML-259 Failure branches]
          NANO_491[NANO-491 NOT_FOUND 404: Referral request with ID id not found.]
          NANO_492[NANO-492 FORBIDDEN 403: Access denied to this referral request.]
    MIN_112[MIN-112 Read referrals/requests/incoming]
      SUB_399[SUB-399 Access control]
        NANO_493[NANO-493 Requires a signed-in session]
      SUB_400[SUB-400 Persistence - PARTIAL]
      SUB_401[SUB-401 Responses]
        SML_260[SML-260 Success responses]
          NANO_494[NANO-494 HTTP 200]
    MIN_113[MIN-113 Read referrals/requests/outgoing]
      SUB_402[SUB-402 Access control]
        NANO_495[NANO-495 Requires a signed-in session]
      SUB_403[SUB-403 Persistence - PARTIAL]
      SUB_404[SUB-404 Responses]
        SML_261[SML-261 Success responses]
          NANO_496[NANO-496 HTTP 200]
    MIN_251[MIN-251 Submit referrals/requests]
      SUB_1044[SUB-1044 Access control]
        NANO_1744[NANO-1744 Requires a signed-in session]
      SUB_1045[SUB-1045 Request validation]
        SML_846[SML-846 CreateReferralRequestInputSchema]
          TNY_426[TNY-426 Field referrerId]
          TNY_427[TNY-427 Field jobId]
          TNY_428[TNY-428 Field pitch]
            NANO_1747[NANO-1747 pitch: minimum 1 characters]
            NANO_1748[NANO-1748 pitch: maximum 300 characters]
          TNY_429[TNY-429 Field resumeId]
            NANO_2808[NANO-2808 resumeId: optional]
      SUB_1046[SUB-1046 Business rules]
        SML_847[SML-847 Rule createReferralRequest]
        SML_1133[SML-1133 Rule countRecentReferralRequests]
      SUB_1047[SUB-1047 Persistence - PARTIAL]
      SUB_1048[SUB-1048 Responses]
        SML_848[SML-848 Success responses]
          NANO_1751[NANO-1751 HTTP 201]
        SML_849[SML-849 Failure branches]
          NANO_1752[NANO-1752 NOT_FOUND 404: Job with ID input.jobId not found.]
    MIN_252[MIN-252 Submit referrals/requests/:id/respond]
      SUB_1049[SUB-1049 Access control]
        NANO_1753[NANO-1753 Requires a signed-in session]
      SUB_1050[SUB-1050 Request validation]
        SML_850[SML-850 RespondReferralRequestInputSchema]
          TNY_430[TNY-430 Field action]
            NANO_1754[NANO-1754 action: one of: refer, forward, decline]
          TNY_431[TNY-431 Field declineReason]
            NANO_1755[NANO-1755 declineReason: maximum 500 characters]
            NANO_1756[NANO-1756 declineReason: optional]
          TNY_432[TNY-432 Field forwardedToUserId]
            NANO_2809[NANO-2809 forwardedToUserId: optional]
      SUB_1051[SUB-1051 Business rules]
        SML_851[SML-851 Rule respondToReferralRequest]
      SUB_1052[SUB-1052 Persistence - PARTIAL]
        SML_852[SML-852 Writes job_applications]
        SML_853[SML-853 Writes application_evidence]
      SUB_1053[SUB-1053 Responses]
        SML_854[SML-854 Success responses]
          NANO_1759[NANO-1759 HTTP 200]
        SML_855[SML-855 Failure branches]
          NANO_1760[NANO-1760 NOT_FOUND 404: Referral request with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-090 | MAJOR | MOD-081 | api/referrals/requests |  | IMPLEMENTED |  | apps/api/src/referral-routes.ts |  |
| MIN-111 | MINOR | FEAT-090 | Read referrals/requests/:id | GET /api/v1/referrals/requests/:id for any signed-in session; calls isPlatformAdmin; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/:id) | API-151, TEST-101, TEST-120, TEST-202 |
| SUB-396 | SUB | MIN-111 | Access control | Who may call GET /api/v1/referrals/requests/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/:id) |  |
| NANO-488 | NANO | SUB-396 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/:id) | ROLE-001 |
| SUB-1299 | SUB | MIN-111 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/:id) |  |
| SML-1109 | SMALL | SUB-1299 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-397 | SUB | MIN-111 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/:id) |  |
| SUB-398 | SUB | MIN-111 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/:id) |  |
| SML-258 | SMALL | SUB-398 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/:id) |  |
| NANO-490 | NANO | SML-258 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/:id) |  |
| SML-259 | SMALL | SUB-398 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/:id) |  |
| NANO-491 | NANO | SML-259 | NOT_FOUND 404: Referral request with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Referral request with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts | ERR-147 |
| NANO-492 | NANO | SML-259 | FORBIDDEN 403: Access denied to this referral request. | Throws DomainError(FORBIDDEN) "Access denied to this referral request." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts | ERR-148 |
| MIN-112 | MINOR | FEAT-090 | Read referrals/requests/incoming | GET /api/v1/referrals/requests/incoming for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/incoming) | API-149, TEST-101, TEST-120, TEST-202 |
| SUB-399 | SUB | MIN-112 | Access control | Who may call GET /api/v1/referrals/requests/incoming: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/incoming) |  |
| NANO-493 | NANO | SUB-399 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/incoming) | ROLE-001 |
| SUB-400 | SUB | MIN-112 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/incoming) |  |
| SUB-401 | SUB | MIN-112 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/incoming) |  |
| SML-260 | SMALL | SUB-401 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/incoming) |  |
| NANO-494 | NANO | SML-260 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/incoming) |  |
| MIN-113 | MINOR | FEAT-090 | Read referrals/requests/outgoing | GET /api/v1/referrals/requests/outgoing for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/outgoing) | API-150, TEST-120, TEST-202 |
| SUB-402 | SUB | MIN-113 | Access control | Who may call GET /api/v1/referrals/requests/outgoing: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/outgoing) |  |
| NANO-495 | NANO | SUB-402 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/outgoing) | ROLE-001 |
| SUB-403 | SUB | MIN-113 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/outgoing) |  |
| SUB-404 | SUB | MIN-113 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/outgoing) |  |
| SML-261 | SMALL | SUB-404 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/outgoing) |  |
| NANO-496 | NANO | SML-261 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (GET /api/v1/referrals/requests/outgoing) |  |
| MIN-251 | MINOR | FEAT-090 | Submit referrals/requests | POST /api/v1/referrals/requests for any signed-in session; validates CreateReferralRequestInputSchema; calls createReferralRequest, countRecentReferralRequests; ephemeral (process memory); responds 201; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests) | API-148, TEST-101, TEST-120, TEST-126, TEST-202 |
| SUB-1044 | SUB | MIN-251 | Access control | Who may call POST /api/v1/referrals/requests: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests) |  |
| NANO-1744 | NANO | SUB-1044 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests) | ROLE-001 |
| SUB-1045 | SUB | MIN-251 | Request validation | The request is parsed with CreateReferralRequestInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests) |  |
| SML-846 | SMALL | SUB-1045 | CreateReferralRequestInputSchema | CreateReferralRequestInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateReferralRequestInputSchema) | SCH-099 |
| TNY-426 | TINY | SML-846 | Field referrerId | referrerId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateReferralRequestInputSchema.referrerId) |  |
| TNY-427 | TINY | SML-846 | Field jobId | jobId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateReferralRequestInputSchema.jobId) |  |
| TNY-428 | TINY | SML-846 | Field pitch | pitch (string, required): minimum 1 characters; maximum 300 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateReferralRequestInputSchema.pitch) |  |
| NANO-1747 | NANO | TNY-428 | pitch: minimum 1 characters | pitch minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateReferralRequestInputSchema.pitch) |  |
| NANO-1748 | NANO | TNY-428 | pitch: maximum 300 characters | pitch maximum 300 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateReferralRequestInputSchema.pitch) |  |
| TNY-429 | TINY | SML-846 | Field resumeId | resumeId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateReferralRequestInputSchema.resumeId) |  |
| NANO-2808 | NANO | TNY-429 | resumeId: optional | resumeId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateReferralRequestInputSchema.resumeId) |  |
| SUB-1046 | SUB | MIN-251 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests) |  |
| SML-847 | SMALL | SUB-1046 | Rule createReferralRequest | Calls createReferralRequest (packages/domain/src/referral-requests.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/referral-requests.ts (createReferralRequest) | RULE-180 |
| SML-1133 | SMALL | SUB-1046 | Rule countRecentReferralRequests | Calls countRecentReferralRequests (packages/domain/src/referral-requests.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/referral-requests.ts (countRecentReferralRequests) | RULE-325 |
| SUB-1047 | SUB | MIN-251 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests) |  |
| SUB-1048 | SUB | MIN-251 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests) |  |
| SML-848 | SMALL | SUB-1048 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests) |  |
| NANO-1751 | NANO | SML-848 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests) |  |
| SML-849 | SMALL | SUB-1048 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests) |  |
| NANO-1752 | NANO | SML-849 | NOT_FOUND 404: Job with ID ${input.jobId} not found. | Throws DomainError(NOT_FOUND) "Job with ID ${input.jobId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts | ERR-146 |
| MIN-252 | MINOR | FEAT-090 | Submit referrals/requests/:id/respond | POST /api/v1/referrals/requests/:id/respond for any signed-in session; validates RespondReferralRequestInputSchema; calls respondToReferralRequest; ephemeral (process memory); writes job_applications, application_evidence; responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests/:id/respond) | API-152, TEST-120, TEST-202 |
| SUB-1049 | SUB | MIN-252 | Access control | Who may call POST /api/v1/referrals/requests/:id/respond: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests/:id/respond) |  |
| NANO-1753 | NANO | SUB-1049 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests/:id/respond) | ROLE-001 |
| SUB-1050 | SUB | MIN-252 | Request validation | The request is parsed with RespondReferralRequestInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests/:id/respond) |  |
| SML-850 | SMALL | SUB-1050 | RespondReferralRequestInputSchema | RespondReferralRequestInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondReferralRequestInputSchema) | SCH-100 |
| TNY-430 | TINY | SML-850 | Field action | action (enum, required): one of: refer, forward, decline | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondReferralRequestInputSchema.action) |  |
| NANO-1754 | NANO | TNY-430 | action: one of: refer, forward, decline | action one of: refer, forward, decline. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondReferralRequestInputSchema.action) |  |
| TNY-431 | TINY | SML-850 | Field declineReason | declineReason (string, optional): maximum 500 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondReferralRequestInputSchema.declineReason) |  |
| NANO-1755 | NANO | TNY-431 | declineReason: maximum 500 characters | declineReason maximum 500 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondReferralRequestInputSchema.declineReason) |  |
| NANO-1756 | NANO | TNY-431 | declineReason: optional | declineReason optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondReferralRequestInputSchema.declineReason) |  |
| TNY-432 | TINY | SML-850 | Field forwardedToUserId | forwardedToUserId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondReferralRequestInputSchema.forwardedToUserId) |  |
| NANO-2809 | NANO | TNY-432 | forwardedToUserId: optional | forwardedToUserId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondReferralRequestInputSchema.forwardedToUserId) |  |
| SUB-1051 | SUB | MIN-252 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests/:id/respond) |  |
| SML-851 | SMALL | SUB-1051 | Rule respondToReferralRequest | Calls respondToReferralRequest (packages/domain/src/referral-requests.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/referral-requests.ts (respondToReferralRequest) | RULE-181 |
| SUB-1052 | SUB | MIN-252 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests/:id/respond) |  |
| SML-852 | SMALL | SUB-1052 | Writes job_applications | Writes table job_applications (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (job_applications) | DB-007 |
| SML-853 | SMALL | SUB-1052 | Writes application_evidence | Writes table application_evidence (00003_jobs_applications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00003_jobs_applications_schema.sql (application_evidence) | DB-014 |
| SUB-1053 | SUB | MIN-252 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests/:id/respond) |  |
| SML-854 | SMALL | SUB-1053 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests/:id/respond) |  |
| NANO-1759 | NANO | SML-854 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests/:id/respond) |  |
| SML-855 | SMALL | SUB-1053 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts (POST /api/v1/referrals/requests/:id/respond) |  |
| NANO-1760 | NANO | SML-855 | NOT_FOUND 404: Referral request with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Referral request with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/referral-routes.ts | ERR-147 |


## api/reputation (MOD-067)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/reputation in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 7, MINOR 15, SUB 68, SMALL 60, TINY 38, NANO 122. **Status:** IMPLEMENTED 291, PARTIALLY_IMPLEMENTED 19, UNKNOWN 1. **Verification:** PATH_LEVEL 262, UNKNOWN 2, VERIFIED 39.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-114 ephemeral: state held in process memory, lost on restart; MIN-114 no first-party web caller found; MIN-253 ephemeral: state held in process memory, lost on restart; MIN-253 no first-party web caller found; MIN-254 ephemeral: state held in process memory, lost on restart; MIN-254 no first-party web caller found; MIN-255 ephemeral: state held in process memory, lost on restart; MIN-255 no first-party web caller found; MIN-256 ephemeral: state held in process memory, lost on restart; MIN-256 no first-party web caller found; MIN-115 ephemeral: state held in process memory, lost on restart; MIN-115 no first-party web caller found; MIN-116 ephemeral: state held in process memory, lost on restart; MIN-116 no first-party web caller found; MIN-117 ephemeral: state held in process memory, lost on restart; MIN-117 no first-party web caller found; MIN-257 ephemeral: state held in process memory, lost on restart; MIN-257 no first-party web caller found; MIN-258 ephemeral: state held in process memory, lost on restart; MIN-258 no first-party web caller found; MIN-259 ephemeral: state held in process memory, lost on restart; MIN-259 no first-party web caller found; MIN-260 ephemeral: state held in process memory, lost on restart; MIN-260 no first-party web caller found; MIN-261 ephemeral: state held in process memory, lost on restart; MIN-261 no first-party web caller found; MIN-262 ephemeral: state held in process memory, lost on restart; MIN-262 no first-party web caller found; MIN-118 ephemeral: state held in process memory, lost on restart; MIN-118 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/reputation))
    FEAT_052[FEAT-052 api/reputation/instructors]
      MIN_114[MIN-114 Read reputation/instructors/:instructorId]
      MIN_253[MIN-253 Submit reputation/instructors/:instructorId/endorse]
      MIN_254[MIN-254 Submit reputation/instructors/:instructorId/metrics]
      MIN_255[MIN-255 Submit reputation/instructors/:instructorId/reviews]
      MIN_256[MIN-256 Submit reputation/instructors/recompute]
    FEAT_049[FEAT-049 api/reputation/my - PARTIAL]
      MIN_115[MIN-115 Read reputation/my/signals - UNKNOWN]
    FEAT_053[FEAT-053 api/reputation/organizations]
      MIN_116[MIN-116 Read reputation/organizations/:organizationId]
      MIN_117[MIN-117 Read reputation/organizations/:organizationId/reviews]
      MIN_257[MIN-257 Submit reputation/organizations/:organizationId/metrics]
      MIN_258[MIN-258 Submit reputation/organizations/:organizationId/reviews]
    FEAT_051[FEAT-051 api/reputation/recalculate-all]
      MIN_259[MIN-259 Submit reputation/recalculate-all]
    FEAT_050[FEAT-050 api/reputation/recovery]
      MIN_260[MIN-260 Submit reputation/recovery]
      MIN_261[MIN-261 Submit reputation/recovery/:planId/tasks/:taskId/comp...]
    FEAT_047[FEAT-047 api/reputation/signals]
      MIN_262[MIN-262 Submit reputation/signals]
    FEAT_048[FEAT-048 api/reputation/users]
      MIN_118[MIN-118 Read reputation/users/:userId]
```

### FEAT-052 api/reputation/instructors

api/reputation/instructors

```mermaid
mindmap
  root((api/reputation/instructors))
    MIN_114[MIN-114 Read reputation/instructors/:instructorId]
      SUB_405[SUB-405 Access control]
        NANO_497[NANO-497 Open to anonymous callers]
      SUB_406[SUB-406 Business rules]
        SML_262[SML-262 Rule calculateInstructorReputation]
      SUB_407[SUB-407 Persistence - PARTIAL]
      SUB_408[SUB-408 Responses]
        SML_263[SML-263 Success responses]
          NANO_498[NANO-498 HTTP 200]
    MIN_253[MIN-253 Submit reputation/instructors/:instructorId/endorse]
      SUB_1054[SUB-1054 Access control]
        NANO_1761[NANO-1761 Requires a signed-in session]
      SUB_1055[SUB-1055 Request validation]
        SML_856[SML-856 CreateInstructorEndorsementInputSchema]
          TNY_433[TNY-433 Field skillDomain]
            NANO_1762[NANO-1762 skillDomain: minimum 1 characters]
            NANO_1763[NANO-1763 skillDomain: maximum 50 characters]
            NANO_1764[NANO-1764 skillDomain: default general]
          TNY_434[TNY-434 Field notes]
            NANO_1765[NANO-1765 notes: maximum 1000 characters]
            NANO_1766[NANO-1766 notes: optional]
      SUB_1056[SUB-1056 Business rules]
        SML_857[SML-857 Rule calculateInstructorReputation]
        SML_858[SML-858 Rule createInstructorEndorsement]
      SUB_1057[SUB-1057 Persistence - PARTIAL]
      SUB_1058[SUB-1058 Responses]
        SML_859[SML-859 Success responses]
          NANO_1767[NANO-1767 HTTP 201]
        SML_860[SML-860 Failure branches]
          NANO_1768[NANO-1768 CONFLICT 409: You have already endorsed this instru...]
    MIN_254[MIN-254 Submit reputation/instructors/:instructorId/metrics]
      SUB_1059[SUB-1059 Access control]
        NANO_1769[NANO-1769 Requires a signed-in session]
      SUB_1060[SUB-1060 Request validation]
        SML_861[SML-861 SubmitInstructorMetricsInputSchema]
          TNY_435[TNY-435 Field completionRate]
            NANO_1771[NANO-1771 completionRate: minimum 0]
            NANO_1772[NANO-1772 completionRate: maximum 100]
          TNY_436[TNY-436 Field daysSinceLastCourseUpdate]
            NANO_1773[NANO-1773 daysSinceLastCourseUpdate: must be an integer]
            NANO_1774[NANO-1774 daysSinceLastCourseUpdate: minimum 0]
          TNY_437[TNY-437 Field avgQaResponseHours]
            NANO_1775[NANO-1775 avgQaResponseHours: minimum 0]
            NANO_1776[NANO-1776 avgQaResponseHours: maximum 720]
          TNY_438[TNY-438 Field qaAnsweredRate]
            NANO_1777[NANO-1777 qaAnsweredRate: minimum 0]
            NANO_1778[NANO-1778 qaAnsweredRate: maximum 100]
          TNY_439[TNY-439 Field activeCoursesCount]
            NANO_1779[NANO-1779 activeCoursesCount: must be an integer]
            NANO_1780[NANO-1780 activeCoursesCount: minimum 0]
          TNY_440[TNY-440 Field reviews]
            NANO_1781[NANO-1781 reviews: list of object]
            NANO_1782[NANO-1782 reviews: optional]
      SUB_1061[SUB-1061 Business rules]
        SML_862[SML-862 Rule calculateInstructorReputation]
        SML_1134[SML-1134 Rule isPlatformAdmin]
      SUB_1062[SUB-1062 Persistence - PARTIAL]
      SUB_1063[SUB-1063 Background work]
        SML_863[SML-863 Enqueue instructor.reputation.updated - PARTIAL]
      SUB_1064[SUB-1064 Responses]
        SML_864[SML-864 Success responses]
          NANO_1783[NANO-1783 HTTP 200]
        SML_865[SML-865 Failure branches]
          NANO_1784[NANO-1784 FORBIDDEN 403: Only the instructor or platform admi...]
    MIN_255[MIN-255 Submit reputation/instructors/:instructorId/reviews]
      SUB_1065[SUB-1065 Access control]
        NANO_1785[NANO-1785 Requires a signed-in session]
      SUB_1066[SUB-1066 Request validation]
        SML_866[SML-866 SubmitInstructorReviewInputSchema]
          TNY_441[TNY-441 Field rating]
            NANO_1786[NANO-1786 rating: minimum 1]
            NANO_1787[NANO-1787 rating: maximum 5]
          TNY_442[TNY-442 Field isVerifiedEnrollment]
            NANO_1788[NANO-1788 isVerifiedEnrollment: optional]
          TNY_443[TNY-443 Field feedback]
            NANO_1789[NANO-1789 feedback: maximum 2000 characters]
            NANO_1790[NANO-1790 feedback: optional]
      SUB_1067[SUB-1067 Business rules]
        SML_867[SML-867 Rule calculateInstructorReputation]
      SUB_1068[SUB-1068 Persistence - PARTIAL]
      SUB_1069[SUB-1069 Responses]
        SML_868[SML-868 Success responses]
          NANO_1791[NANO-1791 HTTP 201]
        SML_869[SML-869 Failure branches]
          NANO_1792[NANO-1792 FORBIDDEN 403: Instructors cannot review themselves.]
    MIN_256[MIN-256 Submit reputation/instructors/recompute]
      SUB_1070[SUB-1070 Access control]
        NANO_1793[NANO-1793 Requires a signed-in session]
      SUB_1071[SUB-1071 Business rules]
        SML_870[SML-870 Rule assertPlatformAdmin]
        SML_871[SML-871 Rule calculateInstructorReputation]
      SUB_1072[SUB-1072 Persistence - PARTIAL]
      SUB_1073[SUB-1073 Responses]
        SML_872[SML-872 Success responses]
          NANO_1794[NANO-1794 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-052 | MAJOR | MOD-067 | api/reputation/instructors |  | IMPLEMENTED |  | apps/api/src/instructor-reputation-routes.ts |  |
| MIN-114 | MINOR | FEAT-052 | Read reputation/instructors/:instructorId | 1. Get Transparent Instructor Reputation Breakdown (F-148) GET /api/v1/reputation/instructors/:instructorId for anyone (public); calls calculateInstructorReputation; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/instructor-reputation-routes.ts (GET /api/v1/reputation/instructors/:instructorId) | API-082, TEST-106, TEST-126, TEST-145, TEST-185 |
| SUB-405 | SUB | MIN-114 | Access control | Who may call GET /api/v1/reputation/instructors/:instructorId: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (GET /api/v1/reputation/instructors/:instructorId) |  |
| NANO-497 | NANO | SUB-405 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (GET /api/v1/reputation/instructors/:instructorId) | ROLE-001 |
| SUB-406 | SUB | MIN-114 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (GET /api/v1/reputation/instructors/:instructorId) |  |
| SML-262 | SMALL | SUB-406 | Rule calculateInstructorReputation | Calls calculateInstructorReputation (packages/domain/src/instructor-reputation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/instructor-reputation.ts (calculateInstructorReputation) | RULE-121 |
| SUB-407 | SUB | MIN-114 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (GET /api/v1/reputation/instructors/:instructorId) |  |
| SUB-408 | SUB | MIN-114 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (GET /api/v1/reputation/instructors/:instructorId) |  |
| SML-263 | SMALL | SUB-408 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (GET /api/v1/reputation/instructors/:instructorId) |  |
| NANO-498 | NANO | SML-263 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (GET /api/v1/reputation/instructors/:instructorId) |  |
| MIN-253 | MINOR | FEAT-052 | Submit reputation/instructors/:instructorId/endorse | 3. Endorse an Instructor (Peer Instructor or Admin) POST /api/v1/reputation/instructors/:instructorId/endorse for any signed-in session; validates CreateInstructorEndorsementInputSchema; calls calculateInstructorReputation, createInstructorEndorsement; ephemeral (process memory); responds 201; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/endorse) | API-084, TEST-106 |
| SUB-1054 | SUB | MIN-253 | Access control | Who may call POST /api/v1/reputation/instructors/:instructorId/endorse: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/endorse) |  |
| NANO-1761 | NANO | SUB-1054 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/endorse) | ROLE-001 |
| SUB-1055 | SUB | MIN-253 | Request validation | The request is parsed with CreateInstructorEndorsementInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/endorse) |  |
| SML-856 | SMALL | SUB-1055 | CreateInstructorEndorsementInputSchema | CreateInstructorEndorsementInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInstructorEndorsementInputSchema) | SCH-103 |
| TNY-433 | TINY | SML-856 | Field skillDomain | skillDomain (string, optional): minimum 1 characters; maximum 50 characters; default 'general' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInstructorEndorsementInputSchema.skillDomain) |  |
| NANO-1762 | NANO | TNY-433 | skillDomain: minimum 1 characters | skillDomain minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInstructorEndorsementInputSchema.skillDomain) |  |
| NANO-1763 | NANO | TNY-433 | skillDomain: maximum 50 characters | skillDomain maximum 50 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInstructorEndorsementInputSchema.skillDomain) |  |
| NANO-1764 | NANO | TNY-433 | skillDomain: default 'general' | skillDomain default 'general'; message "general". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInstructorEndorsementInputSchema.skillDomain) |  |
| TNY-434 | TINY | SML-856 | Field notes | notes (string, optional): maximum 1000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInstructorEndorsementInputSchema.notes) |  |
| NANO-1765 | NANO | TNY-434 | notes: maximum 1000 characters | notes maximum 1000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInstructorEndorsementInputSchema.notes) |  |
| NANO-1766 | NANO | TNY-434 | notes: optional | notes optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateInstructorEndorsementInputSchema.notes) |  |
| SUB-1056 | SUB | MIN-253 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/endorse) |  |
| SML-857 | SMALL | SUB-1056 | Rule calculateInstructorReputation | Calls calculateInstructorReputation (packages/domain/src/instructor-reputation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/instructor-reputation.ts (calculateInstructorReputation) | RULE-121 |
| SML-858 | SMALL | SUB-1056 | Rule createInstructorEndorsement | Calls createInstructorEndorsement (packages/domain/src/instructor-reputation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/instructor-reputation.ts (createInstructorEndorsement) | RULE-122 |
| SUB-1057 | SUB | MIN-253 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/endorse) |  |
| SUB-1058 | SUB | MIN-253 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/endorse) |  |
| SML-859 | SMALL | SUB-1058 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/endorse) |  |
| NANO-1767 | NANO | SML-859 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/endorse) |  |
| SML-860 | SMALL | SUB-1058 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/endorse) |  |
| NANO-1768 | NANO | SML-860 | CONFLICT 409: You have already endorsed this instructor for this skill domain. | Throws DomainError(CONFLICT) "You have already endorsed this instructor for this skill domain." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts | ERR-095 |
| MIN-254 | MINOR | FEAT-052 | Submit reputation/instructors/:instructorId/metrics | 2. Submit Operational Telemetry / Metrics (Instructor or Admin) POST /api/v1/reputation/instructors/:instructorId/metrics for any signed-in session; validates SubmitInstructorMetricsInputSchema; calls calculateInstructorReputation, isPlatformAdmin; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/metrics) | API-083, TEST-106, TEST-185 |
| SUB-1059 | SUB | MIN-254 | Access control | Who may call POST /api/v1/reputation/instructors/:instructorId/metrics: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/metrics) |  |
| NANO-1769 | NANO | SUB-1059 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/metrics) | ROLE-001 |
| SUB-1060 | SUB | MIN-254 | Request validation | The request is parsed with SubmitInstructorMetricsInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/metrics) |  |
| SML-861 | SMALL | SUB-1060 | SubmitInstructorMetricsInputSchema | SubmitInstructorMetricsInputSchema: 6 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema) | SCH-102 |
| TNY-435 | TINY | SML-861 | Field completionRate | completionRate (number, required): minimum 0; maximum 100 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.completionRate) |  |
| NANO-1771 | NANO | TNY-435 | completionRate: minimum 0 | completionRate minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.completionRate) |  |
| NANO-1772 | NANO | TNY-435 | completionRate: maximum 100 | completionRate maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.completionRate) |  |
| TNY-436 | TINY | SML-861 | Field daysSinceLastCourseUpdate | daysSinceLastCourseUpdate (number, required): must be an integer; minimum 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.daysSinceLastCourseUpdate) |  |
| NANO-1773 | NANO | TNY-436 | daysSinceLastCourseUpdate: must be an integer | daysSinceLastCourseUpdate must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.daysSinceLastCourseUpdate) |  |
| NANO-1774 | NANO | TNY-436 | daysSinceLastCourseUpdate: minimum 0 | daysSinceLastCourseUpdate minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.daysSinceLastCourseUpdate) |  |
| TNY-437 | TINY | SML-861 | Field avgQaResponseHours | avgQaResponseHours (number, required): minimum 0; maximum 720 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.avgQaResponseHours) |  |
| NANO-1775 | NANO | TNY-437 | avgQaResponseHours: minimum 0 | avgQaResponseHours minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.avgQaResponseHours) |  |
| NANO-1776 | NANO | TNY-437 | avgQaResponseHours: maximum 720 | avgQaResponseHours maximum 720. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.avgQaResponseHours) |  |
| TNY-438 | TINY | SML-861 | Field qaAnsweredRate | qaAnsweredRate (number, required): minimum 0; maximum 100 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.qaAnsweredRate) |  |
| NANO-1777 | NANO | TNY-438 | qaAnsweredRate: minimum 0 | qaAnsweredRate minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.qaAnsweredRate) |  |
| NANO-1778 | NANO | TNY-438 | qaAnsweredRate: maximum 100 | qaAnsweredRate maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.qaAnsweredRate) |  |
| TNY-439 | TINY | SML-861 | Field activeCoursesCount | activeCoursesCount (number, required): must be an integer; minimum 0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.activeCoursesCount) |  |
| NANO-1779 | NANO | TNY-439 | activeCoursesCount: must be an integer | activeCoursesCount must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.activeCoursesCount) |  |
| NANO-1780 | NANO | TNY-439 | activeCoursesCount: minimum 0 | activeCoursesCount minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.activeCoursesCount) |  |
| TNY-440 | TINY | SML-861 | Field reviews | reviews (array, optional): list of object; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.reviews) |  |
| NANO-1781 | NANO | TNY-440 | reviews: list of object | reviews list of object. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.reviews) |  |
| NANO-1782 | NANO | TNY-440 | reviews: optional | reviews optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorMetricsInputSchema.reviews) |  |
| SUB-1061 | SUB | MIN-254 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/metrics) |  |
| SML-862 | SMALL | SUB-1061 | Rule calculateInstructorReputation | Calls calculateInstructorReputation (packages/domain/src/instructor-reputation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/instructor-reputation.ts (calculateInstructorReputation) | RULE-121 |
| SML-1134 | SMALL | SUB-1061 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1062 | SUB | MIN-254 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/metrics) |  |
| SUB-1063 | SUB | MIN-254 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/metrics) |  |
| SML-863 | SMALL | SUB-1063 | Enqueue instructor.reputation.updated | Dispatches job:instructor.reputation.updated; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-027 |
| SUB-1064 | SUB | MIN-254 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/metrics) |  |
| SML-864 | SMALL | SUB-1064 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/metrics) |  |
| NANO-1783 | NANO | SML-864 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/metrics) |  |
| SML-865 | SMALL | SUB-1064 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/metrics) |  |
| NANO-1784 | NANO | SML-865 | FORBIDDEN 403: Only the instructor or platform administrator can update operational m | Throws DomainError(FORBIDDEN) "Only the instructor or platform administrator can update operational metrics." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts | ERR-094 |
| MIN-255 | MINOR | FEAT-052 | Submit reputation/instructors/:instructorId/reviews | 4. Submit Student Review with Anti-Manipulation Outlier Trimming POST /api/v1/reputation/instructors/:instructorId/reviews for any signed-in session; validates SubmitInstructorReviewInputSchema; calls calculateInstructorReputation; ephemeral (process memory); responds 201; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/reviews) | API-085, TEST-106, TEST-126, TEST-185 |
| SUB-1065 | SUB | MIN-255 | Access control | Who may call POST /api/v1/reputation/instructors/:instructorId/reviews: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/reviews) |  |
| NANO-1785 | NANO | SUB-1065 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/reviews) | ROLE-001 |
| SUB-1066 | SUB | MIN-255 | Request validation | The request is parsed with SubmitInstructorReviewInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/reviews) |  |
| SML-866 | SMALL | SUB-1066 | SubmitInstructorReviewInputSchema | SubmitInstructorReviewInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorReviewInputSchema) | SCH-104 |
| TNY-441 | TINY | SML-866 | Field rating | rating (number, required): minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorReviewInputSchema.rating) |  |
| NANO-1786 | NANO | TNY-441 | rating: minimum 1 | rating minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorReviewInputSchema.rating) |  |
| NANO-1787 | NANO | TNY-441 | rating: maximum 5 | rating maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorReviewInputSchema.rating) |  |
| TNY-442 | TINY | SML-866 | Field isVerifiedEnrollment | isVerifiedEnrollment (boolean, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorReviewInputSchema.isVerifiedEnrollment) |  |
| NANO-1788 | NANO | TNY-442 | isVerifiedEnrollment: optional | isVerifiedEnrollment optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorReviewInputSchema.isVerifiedEnrollment) |  |
| TNY-443 | TINY | SML-866 | Field feedback | feedback (string, optional): maximum 2000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorReviewInputSchema.feedback) |  |
| NANO-1789 | NANO | TNY-443 | feedback: maximum 2000 characters | feedback maximum 2000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorReviewInputSchema.feedback) |  |
| NANO-1790 | NANO | TNY-443 | feedback: optional | feedback optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitInstructorReviewInputSchema.feedback) |  |
| SUB-1067 | SUB | MIN-255 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/reviews) |  |
| SML-867 | SMALL | SUB-1067 | Rule calculateInstructorReputation | Calls calculateInstructorReputation (packages/domain/src/instructor-reputation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/instructor-reputation.ts (calculateInstructorReputation) | RULE-121 |
| SUB-1068 | SUB | MIN-255 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/reviews) |  |
| SUB-1069 | SUB | MIN-255 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/reviews) |  |
| SML-868 | SMALL | SUB-1069 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/reviews) |  |
| NANO-1791 | NANO | SML-868 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/reviews) |  |
| SML-869 | SMALL | SUB-1069 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/:instructorId/reviews) |  |
| NANO-1792 | NANO | SML-869 | FORBIDDEN 403: Instructors cannot review themselves. | Throws DomainError(FORBIDDEN) "Instructors cannot review themselves." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts | ERR-096 |
| MIN-256 | MINOR | FEAT-052 | Submit reputation/instructors/recompute | 5. Nightly Batch Recalculation (SSOT F-148 Acceptance) POST /api/v1/reputation/instructors/recompute for any signed-in session; calls assertPlatformAdmin, calculateInstructorReputation; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/recompute) | API-086, TEST-106 |
| SUB-1070 | SUB | MIN-256 | Access control | Who may call POST /api/v1/reputation/instructors/recompute: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/recompute) |  |
| NANO-1793 | NANO | SUB-1070 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/recompute) | ROLE-001 |
| SUB-1071 | SUB | MIN-256 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/recompute) |  |
| SML-870 | SMALL | SUB-1071 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SML-871 | SMALL | SUB-1071 | Rule calculateInstructorReputation | Calls calculateInstructorReputation (packages/domain/src/instructor-reputation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/instructor-reputation.ts (calculateInstructorReputation) | RULE-121 |
| SUB-1072 | SUB | MIN-256 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/recompute) |  |
| SUB-1073 | SUB | MIN-256 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/recompute) |  |
| SML-872 | SMALL | SUB-1073 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/recompute) |  |
| NANO-1794 | NANO | SML-872 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/instructor-reputation-routes.ts (POST /api/v1/reputation/instructors/recompute) |  |

### FEAT-049 api/reputation/my

api/reputation/my

```mermaid
mindmap
  root((api/reputation/my))
    MIN_115[MIN-115 Read reputation/my/signals - UNKNOWN]
      SUB_409[SUB-409 Access control]
        NANO_499[NANO-499 Requires a signed-in session]
      SUB_410[SUB-410 Persistence - PARTIAL]
      SUB_411[SUB-411 Responses]
        SML_264[SML-264 Success responses]
          NANO_500[NANO-500 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-049 | MAJOR | MOD-067 | api/reputation/my |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/reputation-routes.ts |  |
| MIN-115 | MINOR | FEAT-049 | Read reputation/my/signals | GET /api/v1/reputation/my/signals for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | UNKNOWN | VERIFIED | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/my/signals) | API-078, TEST-121, TEST-203, TEST-240 |
| SUB-409 | SUB | MIN-115 | Access control | Who may call GET /api/v1/reputation/my/signals: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/my/signals) |  |
| NANO-499 | NANO | SUB-409 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/my/signals) | ROLE-001 |
| SUB-410 | SUB | MIN-115 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/my/signals) |  |
| SUB-411 | SUB | MIN-115 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/my/signals) |  |
| SML-264 | SMALL | SUB-411 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/my/signals) |  |
| NANO-500 | NANO | SML-264 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/my/signals) |  |

### FEAT-053 api/reputation/organizations

api/reputation/organizations

```mermaid
mindmap
  root((api/reputation/organizations))
    MIN_116[MIN-116 Read reputation/organizations/:organizationId]
      SUB_412[SUB-412 Access control]
        NANO_501[NANO-501 Open to anonymous callers]
      SUB_413[SUB-413 Business rules]
        SML_265[SML-265 Rule calculateEmployerReputation]
      SUB_414[SUB-414 Persistence - PARTIAL]
      SUB_415[SUB-415 Responses]
        SML_266[SML-266 Success responses]
          NANO_502[NANO-502 HTTP 200]
        SML_267[SML-267 Failure branches]
          NANO_503[NANO-503 NOT_FOUND 404: Organization with ID organizationId n...]
    MIN_117[MIN-117 Read reputation/organizations/:organizationId/reviews]
      SUB_416[SUB-416 Access control]
        NANO_504[NANO-504 Requires a signed-in session]
      SUB_417[SUB-417 Business rules]
        SML_268[SML-268 Rule publicEmployerReview]
      SUB_418[SUB-418 Persistence - PARTIAL]
      SUB_419[SUB-419 Responses]
        SML_269[SML-269 Success responses]
          NANO_505[NANO-505 HTTP 200]
        SML_270[SML-270 Failure branches]
          NANO_506[NANO-506 NOT_FOUND 404: Organization with ID organizationId n...]
    MIN_257[MIN-257 Submit reputation/organizations/:organizationId/metrics]
      SUB_1074[SUB-1074 Access control]
        NANO_1795[NANO-1795 Requires a signed-in session]
      SUB_1075[SUB-1075 Request validation]
        SML_873[SML-873 SubmitEmployerMetricsInputSchema]
          TNY_444[TNY-444 Field avgTimeToHireDays]
            NANO_1797[NANO-1797 avgTimeToHireDays: minimum 1]
            NANO_1798[NANO-1798 avgTimeToHireDays: maximum 365]
            NANO_1799[NANO-1799 avgTimeToHireDays: optional]
          TNY_445[TNY-445 Field offerAcceptanceRate]
            NANO_1800[NANO-1800 offerAcceptanceRate: minimum 0]
            NANO_1801[NANO-1801 offerAcceptanceRate: maximum 100]
            NANO_1802[NANO-1802 offerAcceptanceRate: optional]
          TNY_446[TNY-446 Field offerRescindedRate]
            NANO_1803[NANO-1803 offerRescindedRate: minimum 0]
            NANO_1804[NANO-1804 offerRescindedRate: maximum 100]
            NANO_1805[NANO-1805 offerRescindedRate: optional]
          TNY_447[TNY-447 Field salaryTransparencyIndex]
            NANO_1806[NANO-1806 salaryTransparencyIndex: minimum 0]
            NANO_1807[NANO-1807 salaryTransparencyIndex: maximum 100]
            NANO_1808[NANO-1808 salaryTransparencyIndex: optional]
          TNY_448[TNY-448 Field internalPromotionRate]
            NANO_1809[NANO-1809 internalPromotionRate: minimum 0]
            NANO_1810[NANO-1810 internalPromotionRate: maximum 100]
            NANO_1811[NANO-1811 internalPromotionRate: optional]
      SUB_1076[SUB-1076 Business rules]
        SML_874[SML-874 Rule calculateEmployerReputation]
        SML_1135[SML-1135 Rule isPlatformAdmin]
      SUB_1077[SUB-1077 Persistence - PARTIAL]
      SUB_1078[SUB-1078 Responses]
        SML_875[SML-875 Success responses]
          NANO_1812[NANO-1812 HTTP 200]
        SML_876[SML-876 Failure branches]
          NANO_1813[NANO-1813 NOT_FOUND 404: Organization with ID organizationId...]
          NANO_1814[NANO-1814 FORBIDDEN 403: Access denied to submit operational...]
    MIN_258[MIN-258 Submit reputation/organizations/:organizationId/reviews]
      SUB_1079[SUB-1079 Access control]
        NANO_1815[NANO-1815 Requires a signed-in session]
      SUB_1080[SUB-1080 Request validation]
        SML_877[SML-877 SubmitEmployerReviewInputSchema]
          TNY_449[TNY-449 Field employmentStatus]
            NANO_1816[NANO-1816 employmentStatus: one of: current, former, candidate]
          TNY_450[TNY-450 Field hiringRating]
            NANO_1817[NANO-1817 hiringRating: minimum 1]
            NANO_1818[NANO-1818 hiringRating: maximum 5]
          TNY_451[TNY-451 Field cultureRating]
            NANO_1819[NANO-1819 cultureRating: minimum 1]
            NANO_1820[NANO-1820 cultureRating: maximum 5]
          TNY_452[TNY-452 Field growthRating]
            NANO_1821[NANO-1821 growthRating: minimum 1]
            NANO_1822[NANO-1822 growthRating: maximum 5]
          TNY_453[TNY-453 Field compensationRating]
            NANO_1823[NANO-1823 compensationRating: minimum 1]
            NANO_1824[NANO-1824 compensationRating: maximum 5]
          TNY_454[TNY-454 Field leadershipRating]
            NANO_1825[NANO-1825 leadershipRating: minimum 1]
            NANO_1826[NANO-1826 leadershipRating: maximum 5]
          TNY_455[TNY-455 Field title]
            NANO_1827[NANO-1827 title: minimum 1 characters]
            NANO_1828[NANO-1828 title: maximum 200 characters]
          TNY_456[TNY-456 Field feedback]
            NANO_1829[NANO-1829 feedback: maximum 3000 characters]
            NANO_1830[NANO-1830 feedback: optional]
          TNY_457[TNY-457 Field isVerifiedEmployee]
            NANO_1831[NANO-1831 isVerifiedEmployee: default false]
      SUB_1081[SUB-1081 Business rules]
        SML_878[SML-878 Rule calculateEmployerReputation]
        SML_879[SML-879 Rule createEmployerReview]
        SML_880[SML-880 Rule determineReputationBand]
      SUB_1082[SUB-1082 Persistence - PARTIAL]
      SUB_1083[SUB-1083 Background work]
        SML_881[SML-881 Enqueue employer.reputation.updated - PARTIAL]
      SUB_1084[SUB-1084 Responses]
        SML_882[SML-882 Success responses]
          NANO_1832[NANO-1832 HTTP 201]
        SML_883[SML-883 Failure branches]
          NANO_1833[NANO-1833 NOT_FOUND 404: Organization with ID organizationId...]
          NANO_1834[NANO-1834 CONFLICT 409: You have already submitted a review f...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-053 | MAJOR | MOD-067 | api/reputation/organizations |  | IMPLEMENTED |  | apps/api/src/employer-reputation-routes.ts |  |
| MIN-116 | MINOR | FEAT-053 | Read reputation/organizations/:organizationId | 1. Get Employer Reputation Profile & Factor Breakdown GET /api/v1/reputation/organizations/:organizationId for anyone (public); calls calculateEmployerReputation; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId) | API-087, TEST-100, TEST-145, TEST-180 |
| SUB-412 | SUB | MIN-116 | Access control | Who may call GET /api/v1/reputation/organizations/:organizationId: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId) |  |
| NANO-501 | NANO | SUB-412 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId) | ROLE-001 |
| SUB-413 | SUB | MIN-116 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId) |  |
| SML-265 | SMALL | SUB-413 | Rule calculateEmployerReputation | Calls calculateEmployerReputation (packages/domain/src/employer-reputation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/employer-reputation.ts (calculateEmployerReputation) | RULE-093 |
| SUB-414 | SUB | MIN-116 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId) |  |
| SUB-415 | SUB | MIN-116 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId) |  |
| SML-266 | SMALL | SUB-415 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId) |  |
| NANO-502 | NANO | SML-266 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId) |  |
| SML-267 | SMALL | SUB-415 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId) |  |
| NANO-503 | NANO | SML-267 | NOT_FOUND 404: Organization with ID "${organizationId}" not found. | Throws DomainError(NOT_FOUND) "Organization with ID "${organizationId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts | ERR-097 |
| MIN-117 | MINOR | FEAT-053 | Read reputation/organizations/:organizationId/reviews | 4. List Reviews for Employer GET /api/v1/reputation/organizations/:organizationId/reviews for any signed-in session; calls publicEmployerReview; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId/reviews) | API-090, TEST-100, TEST-145, TEST-180 |
| SUB-416 | SUB | MIN-117 | Access control | Who may call GET /api/v1/reputation/organizations/:organizationId/reviews: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId/reviews) |  |
| NANO-504 | NANO | SUB-416 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId/reviews) | ROLE-001 |
| SUB-417 | SUB | MIN-117 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId/reviews) |  |
| SML-268 | SMALL | SUB-417 | Rule publicEmployerReview | Calls publicEmployerReview (packages/domain/src/employer-reputation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/employer-reputation.ts (publicEmployerReview) | RULE-089 |
| SUB-418 | SUB | MIN-117 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId/reviews) |  |
| SUB-419 | SUB | MIN-117 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId/reviews) |  |
| SML-269 | SMALL | SUB-419 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId/reviews) |  |
| NANO-505 | NANO | SML-269 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId/reviews) |  |
| SML-270 | SMALL | SUB-419 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (GET /api/v1/reputation/organizations/:organizationId/reviews) |  |
| NANO-506 | NANO | SML-270 | NOT_FOUND 404: Organization with ID "${organizationId}" not found. | Throws DomainError(NOT_FOUND) "Organization with ID "${organizationId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts | ERR-097 |
| MIN-257 | MINOR | FEAT-053 | Submit reputation/organizations/:organizationId/metrics | 3. Submit Operational Metrics for Employer POST /api/v1/reputation/organizations/:organizationId/metrics for any signed-in session; validates SubmitEmployerMetricsInputSchema; calls calculateEmployerReputation, isPlatformAdmin; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/metrics) | API-089, TEST-100, TEST-180 |
| SUB-1074 | SUB | MIN-257 | Access control | Who may call POST /api/v1/reputation/organizations/:organizationId/metrics: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/metrics) |  |
| NANO-1795 | NANO | SUB-1074 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/metrics) | ROLE-001 |
| SUB-1075 | SUB | MIN-257 | Request validation | The request is parsed with SubmitEmployerMetricsInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/metrics) |  |
| SML-873 | SMALL | SUB-1075 | SubmitEmployerMetricsInputSchema | SubmitEmployerMetricsInputSchema: 5 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema) | SCH-114 |
| TNY-444 | TINY | SML-873 | Field avgTimeToHireDays | avgTimeToHireDays (number, optional): minimum 1; maximum 365; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.avgTimeToHireDays) |  |
| NANO-1797 | NANO | TNY-444 | avgTimeToHireDays: minimum 1 | avgTimeToHireDays minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.avgTimeToHireDays) |  |
| NANO-1798 | NANO | TNY-444 | avgTimeToHireDays: maximum 365 | avgTimeToHireDays maximum 365. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.avgTimeToHireDays) |  |
| NANO-1799 | NANO | TNY-444 | avgTimeToHireDays: optional | avgTimeToHireDays optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.avgTimeToHireDays) |  |
| TNY-445 | TINY | SML-873 | Field offerAcceptanceRate | offerAcceptanceRate (number, optional): minimum 0; maximum 100; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.offerAcceptanceRate) |  |
| NANO-1800 | NANO | TNY-445 | offerAcceptanceRate: minimum 0 | offerAcceptanceRate minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.offerAcceptanceRate) |  |
| NANO-1801 | NANO | TNY-445 | offerAcceptanceRate: maximum 100 | offerAcceptanceRate maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.offerAcceptanceRate) |  |
| NANO-1802 | NANO | TNY-445 | offerAcceptanceRate: optional | offerAcceptanceRate optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.offerAcceptanceRate) |  |
| TNY-446 | TINY | SML-873 | Field offerRescindedRate | offerRescindedRate (number, optional): minimum 0; maximum 100; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.offerRescindedRate) |  |
| NANO-1803 | NANO | TNY-446 | offerRescindedRate: minimum 0 | offerRescindedRate minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.offerRescindedRate) |  |
| NANO-1804 | NANO | TNY-446 | offerRescindedRate: maximum 100 | offerRescindedRate maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.offerRescindedRate) |  |
| NANO-1805 | NANO | TNY-446 | offerRescindedRate: optional | offerRescindedRate optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.offerRescindedRate) |  |
| TNY-447 | TINY | SML-873 | Field salaryTransparencyIndex | salaryTransparencyIndex (number, optional): minimum 0; maximum 100; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.salaryTransparencyIndex) |  |
| NANO-1806 | NANO | TNY-447 | salaryTransparencyIndex: minimum 0 | salaryTransparencyIndex minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.salaryTransparencyIndex) |  |
| NANO-1807 | NANO | TNY-447 | salaryTransparencyIndex: maximum 100 | salaryTransparencyIndex maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.salaryTransparencyIndex) |  |
| NANO-1808 | NANO | TNY-447 | salaryTransparencyIndex: optional | salaryTransparencyIndex optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.salaryTransparencyIndex) |  |
| TNY-448 | TINY | SML-873 | Field internalPromotionRate | internalPromotionRate (number, optional): minimum 0; maximum 100; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.internalPromotionRate) |  |
| NANO-1809 | NANO | TNY-448 | internalPromotionRate: minimum 0 | internalPromotionRate minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.internalPromotionRate) |  |
| NANO-1810 | NANO | TNY-448 | internalPromotionRate: maximum 100 | internalPromotionRate maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.internalPromotionRate) |  |
| NANO-1811 | NANO | TNY-448 | internalPromotionRate: optional | internalPromotionRate optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerMetricsInputSchema.internalPromotionRate) |  |
| SUB-1076 | SUB | MIN-257 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/metrics) |  |
| SML-874 | SMALL | SUB-1076 | Rule calculateEmployerReputation | Calls calculateEmployerReputation (packages/domain/src/employer-reputation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/employer-reputation.ts (calculateEmployerReputation) | RULE-093 |
| SML-1135 | SMALL | SUB-1076 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1077 | SUB | MIN-257 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/metrics) |  |
| SUB-1078 | SUB | MIN-257 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/metrics) |  |
| SML-875 | SMALL | SUB-1078 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/metrics) |  |
| NANO-1812 | NANO | SML-875 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/metrics) |  |
| SML-876 | SMALL | SUB-1078 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/metrics) |  |
| NANO-1813 | NANO | SML-876 | NOT_FOUND 404: Organization with ID "${organizationId}" not found. | Throws DomainError(NOT_FOUND) "Organization with ID "${organizationId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts | ERR-097 |
| NANO-1814 | NANO | SML-876 | FORBIDDEN 403: Access denied to submit operational metrics for this employer. | Throws DomainError(FORBIDDEN) "Access denied to submit operational metrics for this employer." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts | ERR-099 |
| MIN-258 | MINOR | FEAT-053 | Submit reputation/organizations/:organizationId/reviews | 2. Submit Employer Review POST /api/v1/reputation/organizations/:organizationId/reviews for any signed-in session; validates SubmitEmployerReviewInputSchema; calls calculateEmployerReputation, createEmployerReview, determineReputationBand; ephemeral (process memory); responds 201; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/reviews) | API-088, TEST-100, TEST-180 |
| SUB-1079 | SUB | MIN-258 | Access control | Who may call POST /api/v1/reputation/organizations/:organizationId/reviews: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/reviews) |  |
| NANO-1815 | NANO | SUB-1079 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/reviews) | ROLE-001 |
| SUB-1080 | SUB | MIN-258 | Request validation | The request is parsed with SubmitEmployerReviewInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/reviews) |  |
| SML-877 | SMALL | SUB-1080 | SubmitEmployerReviewInputSchema | SubmitEmployerReviewInputSchema: 9 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema) | SCH-113 |
| TNY-449 | TINY | SML-877 | Field employmentStatus | employmentStatus (enum, required): one of: current, former, candidate | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.employmentStatus) |  |
| NANO-1816 | NANO | TNY-449 | employmentStatus: one of: current, former, candidate | employmentStatus one of: current, former, candidate. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.employmentStatus) |  |
| TNY-450 | TINY | SML-877 | Field hiringRating | hiringRating (number, required): minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.hiringRating) |  |
| NANO-1817 | NANO | TNY-450 | hiringRating: minimum 1 | hiringRating minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.hiringRating) |  |
| NANO-1818 | NANO | TNY-450 | hiringRating: maximum 5 | hiringRating maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.hiringRating) |  |
| TNY-451 | TINY | SML-877 | Field cultureRating | cultureRating (number, required): minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.cultureRating) |  |
| NANO-1819 | NANO | TNY-451 | cultureRating: minimum 1 | cultureRating minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.cultureRating) |  |
| NANO-1820 | NANO | TNY-451 | cultureRating: maximum 5 | cultureRating maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.cultureRating) |  |
| TNY-452 | TINY | SML-877 | Field growthRating | growthRating (number, required): minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.growthRating) |  |
| NANO-1821 | NANO | TNY-452 | growthRating: minimum 1 | growthRating minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.growthRating) |  |
| NANO-1822 | NANO | TNY-452 | growthRating: maximum 5 | growthRating maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.growthRating) |  |
| TNY-453 | TINY | SML-877 | Field compensationRating | compensationRating (number, required): minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.compensationRating) |  |
| NANO-1823 | NANO | TNY-453 | compensationRating: minimum 1 | compensationRating minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.compensationRating) |  |
| NANO-1824 | NANO | TNY-453 | compensationRating: maximum 5 | compensationRating maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.compensationRating) |  |
| TNY-454 | TINY | SML-877 | Field leadershipRating | leadershipRating (number, required): minimum 1; maximum 5 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.leadershipRating) |  |
| NANO-1825 | NANO | TNY-454 | leadershipRating: minimum 1 | leadershipRating minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.leadershipRating) |  |
| NANO-1826 | NANO | TNY-454 | leadershipRating: maximum 5 | leadershipRating maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.leadershipRating) |  |
| TNY-455 | TINY | SML-877 | Field title | title (string, required): minimum 1 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.title) |  |
| NANO-1827 | NANO | TNY-455 | title: minimum 1 characters | title minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.title) |  |
| NANO-1828 | NANO | TNY-455 | title: maximum 200 characters | title maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.title) |  |
| TNY-456 | TINY | SML-877 | Field feedback | feedback (string, optional): maximum 3000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.feedback) |  |
| NANO-1829 | NANO | TNY-456 | feedback: maximum 3000 characters | feedback maximum 3000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.feedback) |  |
| NANO-1830 | NANO | TNY-456 | feedback: optional | feedback optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.feedback) |  |
| TNY-457 | TINY | SML-877 | Field isVerifiedEmployee | isVerifiedEmployee (boolean, optional): default false | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.isVerifiedEmployee) |  |
| NANO-1831 | NANO | TNY-457 | isVerifiedEmployee: default false | isVerifiedEmployee default false. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (SubmitEmployerReviewInputSchema.isVerifiedEmployee) |  |
| SUB-1081 | SUB | MIN-258 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/reviews) |  |
| SML-878 | SMALL | SUB-1081 | Rule calculateEmployerReputation | Calls calculateEmployerReputation (packages/domain/src/employer-reputation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/employer-reputation.ts (calculateEmployerReputation) | RULE-093 |
| SML-879 | SMALL | SUB-1081 | Rule createEmployerReview | Calls createEmployerReview (packages/domain/src/employer-reputation.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/employer-reputation.ts (createEmployerReview) | RULE-094 |
| SML-880 | SMALL | SUB-1081 | Rule determineReputationBand | Calls determineReputationBand (packages/domain/src/reputation-engine.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/reputation-engine.ts (determineReputationBand) | RULE-182 |
| SUB-1082 | SUB | MIN-258 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/reviews) |  |
| SUB-1083 | SUB | MIN-258 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/reviews) |  |
| SML-881 | SMALL | SUB-1083 | Enqueue employer.reputation.updated | Dispatches job:employer.reputation.updated; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-019 |
| SUB-1084 | SUB | MIN-258 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/reviews) |  |
| SML-882 | SMALL | SUB-1084 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/reviews) |  |
| NANO-1832 | NANO | SML-882 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/reviews) |  |
| SML-883 | SMALL | SUB-1084 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts (POST /api/v1/reputation/organizations/:organizationId/reviews) |  |
| NANO-1833 | NANO | SML-883 | NOT_FOUND 404: Organization with ID "${organizationId}" not found. | Throws DomainError(NOT_FOUND) "Organization with ID "${organizationId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts | ERR-097 |
| NANO-1834 | NANO | SML-883 | CONFLICT 409: You have already submitted a review for this employer. | Throws DomainError(CONFLICT) "You have already submitted a review for this employer." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/employer-reputation-routes.ts | ERR-098 |

### FEAT-051 api/reputation/recalculate-all

api/reputation/recalculate-all

```mermaid
mindmap
  root((api/reputation/recalculate-all))
    MIN_259[MIN-259 Submit reputation/recalculate-all]
      SUB_1085[SUB-1085 Access control]
        NANO_1835[NANO-1835 Requires a signed-in session]
      SUB_1086[SUB-1086 Business rules]
        SML_884[SML-884 Rule calculateReputationScore]
        SML_1136[SML-1136 Rule isPlatformAdmin]
      SUB_1087[SUB-1087 Persistence - PARTIAL]
      SUB_1088[SUB-1088 Responses]
        SML_885[SML-885 Success responses]
          NANO_1837[NANO-1837 HTTP 200]
        SML_886[SML-886 Failure branches]
          NANO_1838[NANO-1838 FORBIDDEN 403: Only a platform admin can recompute...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-051 | MAJOR | MOD-067 | api/reputation/recalculate-all |  | IMPLEMENTED |  | apps/api/src/reputation-routes.ts |  |
| MIN-259 | MINOR | FEAT-051 | Submit reputation/recalculate-all | POST /api/v1/reputation/recalculate-all for any signed-in session; calls calculateReputationScore, isPlatformAdmin; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recalculate-all) | API-081, TEST-121, TEST-203 |
| SUB-1085 | SUB | MIN-259 | Access control | Who may call POST /api/v1/reputation/recalculate-all: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recalculate-all) |  |
| NANO-1835 | NANO | SUB-1085 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recalculate-all) | ROLE-001 |
| SUB-1086 | SUB | MIN-259 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recalculate-all) |  |
| SML-884 | SMALL | SUB-1086 | Rule calculateReputationScore | Calls calculateReputationScore (packages/domain/src/reputation-engine.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/reputation-engine.ts (calculateReputationScore) | RULE-184 |
| SML-1136 | SMALL | SUB-1086 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-1087 | SUB | MIN-259 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recalculate-all) |  |
| SUB-1088 | SUB | MIN-259 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recalculate-all) |  |
| SML-885 | SMALL | SUB-1088 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recalculate-all) |  |
| NANO-1837 | NANO | SML-885 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recalculate-all) |  |
| SML-886 | SMALL | SUB-1088 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recalculate-all) |  |
| NANO-1838 | NANO | SML-886 | FORBIDDEN 403: Only a platform admin can recompute every reputation score. | Throws DomainError(FORBIDDEN) "Only a platform admin can recompute every reputation score." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts | ERR-093 |

### FEAT-050 api/reputation/recovery

api/reputation/recovery

```mermaid
mindmap
  root((api/reputation/recovery))
    MIN_260[MIN-260 Submit reputation/recovery]
      SUB_1089[SUB-1089 Access control]
        NANO_1839[NANO-1839 Requires a signed-in session]
      SUB_1090[SUB-1090 Request validation]
        SML_887[SML-887 StartRecoveryPlanInputSchema]
          TNY_458[TNY-458 Field context]
            NANO_1840[NANO-1840 context: one of: candidate, instructor, employer, p...]
          TNY_459[TNY-459 Field penaltySignalId]
          TNY_460[TNY-460 Field targetReboundPoints]
            NANO_1842[NANO-1842 targetReboundPoints: must be positive]
          TNY_461[TNY-461 Field tasks]
            NANO_1843[NANO-1843 tasks: list of object]
            NANO_1844[NANO-1844 tasks: minimum 1 items]
      SUB_1091[SUB-1091 Business rules]
        SML_888[SML-888 Rule startReputationRecoveryPlan]
      SUB_1092[SUB-1092 Persistence - PARTIAL]
      SUB_1093[SUB-1093 Responses]
        SML_889[SML-889 Success responses]
          NANO_1845[NANO-1845 HTTP 201]
        SML_890[SML-890 Failure branches]
          NANO_1846[NANO-1846 NOT_FOUND 404: Penalty signal input.penaltySignalId...]
    MIN_261[MIN-261 Submit reputation/recovery/:planId/tasks/:taskId/comp...]
      SUB_1094[SUB-1094 Access control]
        NANO_1847[NANO-1847 Requires a signed-in session]
      SUB_1095[SUB-1095 Business rules]
        SML_891[SML-891 Rule calculateReputationScore]
        SML_892[SML-892 Rule completeRecoveryTask]
      SUB_1096[SUB-1096 Persistence - PARTIAL]
      SUB_1097[SUB-1097 Responses]
        SML_893[SML-893 Success responses]
          NANO_1848[NANO-1848 HTTP 200]
        SML_894[SML-894 Failure branches]
          NANO_1849[NANO-1849 NOT_FOUND 404: Recovery plan planId not found.]
          NANO_1850[NANO-1850 FORBIDDEN 403: A recovery task is confirmed by a mo...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-050 | MAJOR | MOD-067 | api/reputation/recovery |  | IMPLEMENTED |  | apps/api/src/reputation-routes.ts |  |
| MIN-260 | MINOR | FEAT-050 | Submit reputation/recovery | POST /api/v1/reputation/recovery for any signed-in session; validates StartRecoveryPlanInputSchema; calls startReputationRecoveryPlan; ephemeral (process memory); responds 201; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery) | API-079, TEST-121, TEST-203 |
| SUB-1089 | SUB | MIN-260 | Access control | Who may call POST /api/v1/reputation/recovery: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery) |  |
| NANO-1839 | NANO | SUB-1089 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery) | ROLE-001 |
| SUB-1090 | SUB | MIN-260 | Request validation | The request is parsed with StartRecoveryPlanInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery) |  |
| SML-887 | SMALL | SUB-1090 | StartRecoveryPlanInputSchema | StartRecoveryPlanInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (StartRecoveryPlanInputSchema) | SCH-095 |
| TNY-458 | TINY | SML-887 | Field context | context (enum, required): one of: candidate, instructor, employer, peer, community, mentor | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (StartRecoveryPlanInputSchema.context) |  |
| NANO-1840 | NANO | TNY-458 | context: one of: candidate, instructor, employer, peer, community, mentor | context one of: candidate, instructor, employer, peer, community, mentor. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (StartRecoveryPlanInputSchema.context) |  |
| TNY-459 | TINY | SML-887 | Field penaltySignalId | penaltySignalId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (StartRecoveryPlanInputSchema.penaltySignalId) |  |
| TNY-460 | TINY | SML-887 | Field targetReboundPoints | targetReboundPoints (number, required): must be positive | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (StartRecoveryPlanInputSchema.targetReboundPoints) |  |
| NANO-1842 | NANO | TNY-460 | targetReboundPoints: must be positive | targetReboundPoints must be positive. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (StartRecoveryPlanInputSchema.targetReboundPoints) |  |
| TNY-461 | TINY | SML-887 | Field tasks | tasks (array, required): list of object; minimum 1 items | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (StartRecoveryPlanInputSchema.tasks) |  |
| NANO-1843 | NANO | TNY-461 | tasks: list of object | tasks list of object. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (StartRecoveryPlanInputSchema.tasks) |  |
| NANO-1844 | NANO | TNY-461 | tasks: minimum 1 items | tasks minimum 1 items. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (StartRecoveryPlanInputSchema.tasks) |  |
| SUB-1091 | SUB | MIN-260 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery) |  |
| SML-888 | SMALL | SUB-1091 | Rule startReputationRecoveryPlan | Calls startReputationRecoveryPlan (packages/domain/src/reputation-engine.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/reputation-engine.ts (startReputationRecoveryPlan) | RULE-185 |
| SUB-1092 | SUB | MIN-260 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery) |  |
| SUB-1093 | SUB | MIN-260 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery) |  |
| SML-889 | SMALL | SUB-1093 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery) |  |
| NANO-1845 | NANO | SML-889 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery) |  |
| SML-890 | SMALL | SUB-1093 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery) |  |
| NANO-1846 | NANO | SML-890 | NOT_FOUND 404: Penalty signal ${input.penaltySignalId} not found. | Throws DomainError(NOT_FOUND) "Penalty signal ${input.penaltySignalId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts | ERR-090 |
| MIN-261 | MINOR | FEAT-050 | Submit reputation/recovery/:planId/tasks/:taskId/complete | POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete for any signed-in session; calls calculateReputationScore, completeRecoveryTask; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete) | API-080, TEST-121, TEST-203 |
| SUB-1094 | SUB | MIN-261 | Access control | Who may call POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete) |  |
| NANO-1847 | NANO | SUB-1094 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete) | ROLE-001 |
| SUB-1095 | SUB | MIN-261 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete) |  |
| SML-891 | SMALL | SUB-1095 | Rule calculateReputationScore | Calls calculateReputationScore (packages/domain/src/reputation-engine.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/reputation-engine.ts (calculateReputationScore) | RULE-184 |
| SML-892 | SMALL | SUB-1095 | Rule completeRecoveryTask | Calls completeRecoveryTask (packages/domain/src/reputation-engine.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/reputation-engine.ts (completeRecoveryTask) | RULE-186 |
| SUB-1096 | SUB | MIN-261 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete) |  |
| SUB-1097 | SUB | MIN-261 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete) |  |
| SML-893 | SMALL | SUB-1097 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete) |  |
| NANO-1848 | NANO | SML-893 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete) |  |
| SML-894 | SMALL | SUB-1097 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete) |  |
| NANO-1849 | NANO | SML-894 | NOT_FOUND 404: Recovery plan ${planId} not found. | Throws DomainError(NOT_FOUND) "Recovery plan ${planId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts | ERR-091 |
| NANO-1850 | NANO | SML-894 | FORBIDDEN 403: A recovery task is confirmed by a moderator or platform admin. | Throws DomainError(FORBIDDEN) "A recovery task is confirmed by a moderator or platform admin." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts | ERR-092 |

### FEAT-047 api/reputation/signals

api/reputation/signals

```mermaid
mindmap
  root((api/reputation/signals))
    MIN_262[MIN-262 Submit reputation/signals]
      SUB_1098[SUB-1098 Access control]
        NANO_1851[NANO-1851 Requires a signed-in session]
      SUB_1099[SUB-1099 Request validation]
        SML_895[SML-895 AddReputationSignalInputSchema]
          TNY_462[TNY-462 Field targetUserId]
            NANO_2810[NANO-2810 targetUserId: optional]
          TNY_463[TNY-463 Field context]
            NANO_1854[NANO-1854 context: one of: candidate, instructor, employer, p...]
          TNY_464[TNY-464 Field domain]
            NANO_1855[NANO-1855 domain: minimum 1 characters]
            NANO_1856[NANO-1856 domain: maximum 100 characters]
            NANO_1857[NANO-1857 domain: default general]
          TNY_465[TNY-465 Field signalType]
            NANO_1858[NANO-1858 signalType: one of: credential, endorsement, review...]
          TNY_466[TNY-466 Field rawValue]
            NANO_1859[NANO-1859 rawValue: minimum -100]
            NANO_1860[NANO-1860 rawValue: maximum 100]
          TNY_467[TNY-467 Field weight]
            NANO_1861[NANO-1861 weight: minimum 0]
            NANO_1862[NANO-1862 weight: maximum 5]
            NANO_1863[NANO-1863 weight: default 1.0]
          TNY_468[TNY-468 Field decayHalfLifeDays]
            NANO_1864[NANO-1864 decayHalfLifeDays: must be an integer]
            NANO_1865[NANO-1865 decayHalfLifeDays: minimum 30]
            NANO_1866[NANO-1866 decayHalfLifeDays: maximum 3650]
            NANO_1867[NANO-1867 decayHalfLifeDays: default 365]
          TNY_469[TNY-469 Field evidenceReferenceId]
            NANO_2811[NANO-2811 evidenceReferenceId: optional]
          TNY_470[TNY-470 Field notes]
            NANO_1870[NANO-1870 notes: maximum 2000 characters]
            NANO_1871[NANO-1871 notes: optional]
      SUB_1100[SUB-1100 Business rules]
        SML_896[SML-896 Rule createReputationSignal]
        SML_897[SML-897 Rule calculateReputationScore]
      SUB_1101[SUB-1101 Persistence - PARTIAL]
      SUB_1102[SUB-1102 Responses]
        SML_898[SML-898 Success responses]
          NANO_1872[NANO-1872 HTTP 201]
        SML_899[SML-899 Failure branches]
          NANO_1873[NANO-1873 FORBIDDEN 403: Reputation signals are recorded by m...]
          NANO_1874[NANO-1874 NOT_FOUND 404: User targetUserId not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-047 | MAJOR | MOD-067 | api/reputation/signals |  | IMPLEMENTED |  | apps/api/src/reputation-routes.ts |  |
| MIN-262 | MINOR | FEAT-047 | Submit reputation/signals | POST /api/v1/reputation/signals for any signed-in session; validates AddReputationSignalInputSchema; calls createReputationSignal, calculateReputationScore; ephemeral (process memory); responds 201; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/signals) | API-076, TEST-121, TEST-203 |
| SUB-1098 | SUB | MIN-262 | Access control | Who may call POST /api/v1/reputation/signals: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/signals) |  |
| NANO-1851 | NANO | SUB-1098 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/signals) | ROLE-001 |
| SUB-1099 | SUB | MIN-262 | Request validation | The request is parsed with AddReputationSignalInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/signals) |  |
| SML-895 | SMALL | SUB-1099 | AddReputationSignalInputSchema | AddReputationSignalInputSchema: 9 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema) | SCH-094 |
| TNY-462 | TINY | SML-895 | Field targetUserId | targetUserId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.targetUserId) |  |
| NANO-2810 | NANO | TNY-462 | targetUserId: optional | targetUserId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.targetUserId) |  |
| TNY-463 | TINY | SML-895 | Field context | context (enum, required): one of: candidate, instructor, employer, peer, community, mentor | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.context) |  |
| NANO-1854 | NANO | TNY-463 | context: one of: candidate, instructor, employer, peer, community, mentor | context one of: candidate, instructor, employer, peer, community, mentor. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.context) |  |
| TNY-464 | TINY | SML-895 | Field domain | domain (string, optional): minimum 1 characters; maximum 100 characters; default 'general' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.domain) |  |
| NANO-1855 | NANO | TNY-464 | domain: minimum 1 characters | domain minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.domain) |  |
| NANO-1856 | NANO | TNY-464 | domain: maximum 100 characters | domain maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.domain) |  |
| NANO-1857 | NANO | TNY-464 | domain: default 'general' | domain default 'general'; message "general". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.domain) |  |
| TNY-465 | TINY | SML-895 | Field signalType | signalType (enum, required): one of: credential, endorsement, review, contribution, peer_feedback, assessment, penalty | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.signalType) |  |
| NANO-1858 | NANO | TNY-465 | signalType: one of: credential, endorsement, review, contribution, peer_feedback, assessment, penalty | signalType one of: credential, endorsement, review, contribution, peer_feedback, assessment, penalty. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.signalType) |  |
| TNY-466 | TINY | SML-895 | Field rawValue | rawValue (number, required): minimum -100; maximum 100 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.rawValue) |  |
| NANO-1859 | NANO | TNY-466 | rawValue: minimum -100 | rawValue minimum -100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.rawValue) |  |
| NANO-1860 | NANO | TNY-466 | rawValue: maximum 100 | rawValue maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.rawValue) |  |
| TNY-467 | TINY | SML-895 | Field weight | weight (number, optional): minimum 0; maximum 5; default 1.0 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.weight) |  |
| NANO-1861 | NANO | TNY-467 | weight: minimum 0 | weight minimum 0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.weight) |  |
| NANO-1862 | NANO | TNY-467 | weight: maximum 5 | weight maximum 5. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.weight) |  |
| NANO-1863 | NANO | TNY-467 | weight: default 1.0 | weight default 1.0. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.weight) |  |
| TNY-468 | TINY | SML-895 | Field decayHalfLifeDays | decayHalfLifeDays (number, optional): must be an integer; minimum 30; maximum 3650; default 365 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.decayHalfLifeDays) |  |
| NANO-1864 | NANO | TNY-468 | decayHalfLifeDays: must be an integer | decayHalfLifeDays must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.decayHalfLifeDays) |  |
| NANO-1865 | NANO | TNY-468 | decayHalfLifeDays: minimum 30 | decayHalfLifeDays minimum 30. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.decayHalfLifeDays) |  |
| NANO-1866 | NANO | TNY-468 | decayHalfLifeDays: maximum 3650 | decayHalfLifeDays maximum 3650. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.decayHalfLifeDays) |  |
| NANO-1867 | NANO | TNY-468 | decayHalfLifeDays: default 365 | decayHalfLifeDays default 365. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.decayHalfLifeDays) |  |
| TNY-469 | TINY | SML-895 | Field evidenceReferenceId | evidenceReferenceId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.evidenceReferenceId) |  |
| NANO-2811 | NANO | TNY-469 | evidenceReferenceId: optional | evidenceReferenceId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.evidenceReferenceId) |  |
| TNY-470 | TINY | SML-895 | Field notes | notes (string, optional): maximum 2000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.notes) |  |
| NANO-1870 | NANO | TNY-470 | notes: maximum 2000 characters | notes maximum 2000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.notes) |  |
| NANO-1871 | NANO | TNY-470 | notes: optional | notes optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AddReputationSignalInputSchema.notes) |  |
| SUB-1100 | SUB | MIN-262 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/signals) |  |
| SML-896 | SMALL | SUB-1100 | Rule createReputationSignal | Calls createReputationSignal (packages/domain/src/reputation-engine.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/reputation-engine.ts (createReputationSignal) | RULE-183 |
| SML-897 | SMALL | SUB-1100 | Rule calculateReputationScore | Calls calculateReputationScore (packages/domain/src/reputation-engine.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/reputation-engine.ts (calculateReputationScore) | RULE-184 |
| SUB-1101 | SUB | MIN-262 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/signals) |  |
| SUB-1102 | SUB | MIN-262 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/signals) |  |
| SML-898 | SMALL | SUB-1102 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/signals) |  |
| NANO-1872 | NANO | SML-898 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/signals) |  |
| SML-899 | SMALL | SUB-1102 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (POST /api/v1/reputation/signals) |  |
| NANO-1873 | NANO | SML-899 | FORBIDDEN 403: Reputation signals are recorded by moderators and platform admins. | Throws DomainError(FORBIDDEN) "Reputation signals are recorded by moderators and platform admins." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts | ERR-086 |
| NANO-1874 | NANO | SML-899 | NOT_FOUND 404: User ${targetUserId} not found. | Throws DomainError(NOT_FOUND) "User ${targetUserId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts | ERR-087 |

### FEAT-048 api/reputation/users

api/reputation/users

```mermaid
mindmap
  root((api/reputation/users))
    MIN_118[MIN-118 Read reputation/users/:userId]
      SUB_420[SUB-420 Access control]
        NANO_507[NANO-507 Requires a signed-in session]
      SUB_421[SUB-421 Business rules]
        SML_271[SML-271 Rule calculateReputationScore]
        SML_1110[SML-1110 Rule isPlatformAdmin]
      SUB_422[SUB-422 Persistence - PARTIAL]
      SUB_423[SUB-423 Responses]
        SML_272[SML-272 Success responses]
          NANO_509[NANO-509 HTTP 200]
        SML_273[SML-273 Failure branches]
          NANO_510[NANO-510 NOT_FOUND 404: User userId not found.]
          NANO_511[NANO-511 FORBIDDEN 403: Reputation is visible to the candidat...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-048 | MAJOR | MOD-067 | api/reputation/users |  | IMPLEMENTED |  | apps/api/src/reputation-routes.ts |  |
| MIN-118 | MINOR | FEAT-048 | Read reputation/users/:userId | GET /api/v1/reputation/users/:userId for any signed-in session; calls calculateReputationScore, isPlatformAdmin; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/users/:userId) | API-077, TEST-121, TEST-122, TEST-203 |
| SUB-420 | SUB | MIN-118 | Access control | Who may call GET /api/v1/reputation/users/:userId: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/users/:userId) |  |
| NANO-507 | NANO | SUB-420 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/users/:userId) | ROLE-001 |
| SUB-421 | SUB | MIN-118 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/users/:userId) |  |
| SML-271 | SMALL | SUB-421 | Rule calculateReputationScore | Calls calculateReputationScore (packages/domain/src/reputation-engine.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/reputation-engine.ts (calculateReputationScore) | RULE-184 |
| SML-1110 | SMALL | SUB-421 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-422 | SUB | MIN-118 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/users/:userId) |  |
| SUB-423 | SUB | MIN-118 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/users/:userId) |  |
| SML-272 | SMALL | SUB-423 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/users/:userId) |  |
| NANO-509 | NANO | SML-272 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/users/:userId) |  |
| SML-273 | SMALL | SUB-423 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts (GET /api/v1/reputation/users/:userId) |  |
| NANO-510 | NANO | SML-273 | NOT_FOUND 404: User ${userId} not found. | Throws DomainError(NOT_FOUND) "User ${userId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts | ERR-088 |
| NANO-511 | NANO | SML-273 | FORBIDDEN 403: Reputation is visible to the candidate and to hiring teams they applie | Throws DomainError(FORBIDDEN) "Reputation is visible to the candidate and to hiring teams they applied to (BR-167)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/reputation-routes.ts | ERR-089 |

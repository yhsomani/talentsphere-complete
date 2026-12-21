# apps/api modules, part 1 of 6

> **Frozen snapshot of 2026-12-21 (code at `e5c598a`, test results from `dd1a8cb`; no application code changed between them), maintained by hand.** Produced by a documentation generator that was removed on 2026-12-21; it is not regenerated. Verify against the source before relying on it, and correct a passage by hand ([GOVERNANCE.md §2](../../../governance/GOVERNANCE.md#documentation-is-authored-by-hand-no-generators)).

Produced from `master/MASTER_PROJECT_GRAPH.json` at commit `e5c598a` by the former `catalog.py` generator (removed 2026-12-21); maintained by hand since. Back to the [feature catalog](../FEATURE_CATALOG.md). Other parts: [part 2](api-2.md), [part 3](api-3.md), [part 4](api-4.md), [part 5](api-5.md), [part 6](api-6.md).

| Module | ID |
| --- | --- |
| [api/activity](#apiactivity-mod-086) | MOD-086 |
| [api/admin](#apiadmin-mod-091) | MOD-091 |
| [api/ai](#apiai-mod-069) | MOD-069 |
| [api/alumni](#apialumni-mod-085) | MOD-085 |
| [api/analytics](#apianalytics-mod-094) | MOD-094 |
| [api/applications](#apiapplications-mod-063) | MOD-063 |
| [api/auth](#apiauth-mod-055) | MOD-055 |

## api/activity (MOD-086)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/activity in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 4, MINOR 5, SUB 20, SMALL 14, TINY 5, NANO 23. **Status:** IMPLEMENTED 67, PARTIALLY_IMPLEMENTED 5. **Verification:** PATH_LEVEL 55, VERIFIED 12.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-012 ephemeral: state held in process memory, lost on restart; MIN-012 no first-party web caller found; MIN-158 ephemeral: state held in process memory, lost on restart; MIN-158 no first-party web caller found; MIN-159 ephemeral: state held in process memory, lost on restart; MIN-159 no first-party web caller found; MIN-013 ephemeral: state held in process memory, lost on restart; MIN-013 no first-party web caller found; MIN-014 ephemeral: state held in process memory, lost on restart; MIN-014 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/activity))
    FEAT_108[FEAT-108 api/activity/events]
      MIN_012[MIN-012 Read activity/events]
      MIN_158[MIN-158 Submit activity/events]
    FEAT_111[FEAT-111 api/activity/recalculate]
      MIN_159[MIN-159 Submit activity/recalculate]
    FEAT_109[FEAT-109 api/activity/scores]
      MIN_013[MIN-013 Read activity/scores/me]
    FEAT_110[FEAT-110 api/activity/users]
      MIN_014[MIN-014 Read activity/users/:userId/score]
```

### FEAT-108 api/activity/events

api/activity/events

```mermaid
mindmap
  root((api/activity/events))
    MIN_012[MIN-012 Read activity/events]
      SUB_041[SUB-041 Access control]
        NANO_043[NANO-043 Requires a signed-in session]
      SUB_042[SUB-042 Persistence - PARTIAL]
      SUB_043[SUB-043 Responses]
        SML_030[SML-030 Success responses]
          NANO_044[NANO-044 HTTP 200]
    MIN_158[MIN-158 Submit activity/events]
      SUB_586[SUB-586 Access control]
        NANO_757[NANO-757 Requires a signed-in session]
      SUB_587[SUB-587 Request validation]
        SML_400[SML-400 RecordActivityEventInputSchema]
          TNY_111[TNY-111 Field category]
            NANO_758[NANO-758 category: one of: learning, creation, collaboration,...]
          TNY_112[TNY-112 Field activityType]
            NANO_759[NANO-759 activityType: minimum 1 characters]
            NANO_760[NANO-760 activityType: maximum 100 characters]
          TNY_113[TNY-113 Field weight]
            NANO_761[NANO-761 weight: must be positive]
            NANO_762[NANO-762 weight: maximum 10]
            NANO_763[NANO-763 weight: optional]
          TNY_114[TNY-114 Field metadata]
            NANO_764[NANO-764 metadata: optional]
          TNY_115[TNY-115 Field occurredAt]
            NANO_765[NANO-765 occurredAt: must be an ISO date-time]
            NANO_766[NANO-766 occurredAt: optional]
      SUB_588[SUB-588 Business rules]
        SML_401[SML-401 Rule prependActivityEvent]
        SML_402[SML-402 Rule recordActivityEvent]
        SML_403[SML-403 Rule calculateContributionScores]
      SUB_589[SUB-589 Persistence - PARTIAL]
      SUB_590[SUB-590 Responses]
        SML_404[SML-404 Success responses]
          NANO_767[NANO-767 HTTP 201]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-108 | MAJOR | MOD-086 | api/activity/events |  | IMPLEMENTED |  | apps/api/src/activity-routes.ts |  |
| MIN-012 | MINOR | FEAT-108 | Read activity/events | GET /api/v1/activity/events for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/activity-routes.ts (GET /api/v1/activity/events) | API-197, TEST-082, TEST-165 |
| SUB-041 | SUB | MIN-012 | Access control | Who may call GET /api/v1/activity/events: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/events) |  |
| NANO-043 | NANO | SUB-041 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/events) | ROLE-001 |
| SUB-042 | SUB | MIN-012 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/events) |  |
| SUB-043 | SUB | MIN-012 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/events) |  |
| SML-030 | SMALL | SUB-043 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/events) |  |
| NANO-044 | NANO | SML-030 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/events) |  |
| MIN-158 | MINOR | FEAT-108 | Submit activity/events | POST /api/v1/activity/events for any signed-in session; validates RecordActivityEventInputSchema; calls prependActivityEvent, recordActivityEvent, calculateContributionScores; ephemeral (process memory); responds 201. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/activity-routes.ts (POST /api/v1/activity/events) | API-196, TEST-082, TEST-165 |
| SUB-586 | SUB | MIN-158 | Access control | Who may call POST /api/v1/activity/events: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/events) |  |
| NANO-757 | NANO | SUB-586 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/events) | ROLE-001 |
| SUB-587 | SUB | MIN-158 | Request validation | The request is parsed with RecordActivityEventInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/events) |  |
| SML-400 | SMALL | SUB-587 | RecordActivityEventInputSchema | RecordActivityEventInputSchema: 5 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema) | SCH-101 |
| TNY-111 | TINY | SML-400 | Field category | category (enum, required): one of: learning, creation, collaboration, social | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.category) |  |
| NANO-758 | NANO | TNY-111 | category: one of: learning, creation, collaboration, social | category one of: learning, creation, collaboration, social. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.category) |  |
| TNY-112 | TINY | SML-400 | Field activityType | activityType (string, required): minimum 1 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.activityType) |  |
| NANO-759 | NANO | TNY-112 | activityType: minimum 1 characters | activityType minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.activityType) |  |
| NANO-760 | NANO | TNY-112 | activityType: maximum 100 characters | activityType maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.activityType) |  |
| TNY-113 | TINY | SML-400 | Field weight | weight (number, optional): must be positive; maximum 10; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.weight) |  |
| NANO-761 | NANO | TNY-113 | weight: must be positive | weight must be positive. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.weight) |  |
| NANO-762 | NANO | TNY-113 | weight: maximum 10 | weight maximum 10. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.weight) |  |
| NANO-763 | NANO | TNY-113 | weight: optional | weight optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.weight) |  |
| TNY-114 | TINY | SML-400 | Field metadata | metadata (record, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.metadata) |  |
| NANO-764 | NANO | TNY-114 | metadata: optional | metadata optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.metadata) |  |
| TNY-115 | TINY | SML-400 | Field occurredAt | occurredAt (string, optional): must be an ISO date-time; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.occurredAt) |  |
| NANO-765 | NANO | TNY-115 | occurredAt: must be an ISO date-time | occurredAt must be an ISO date-time. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.occurredAt) |  |
| NANO-766 | NANO | TNY-115 | occurredAt: optional | occurredAt optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordActivityEventInputSchema.occurredAt) |  |
| SUB-588 | SUB | MIN-158 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/events) |  |
| SML-401 | SMALL | SUB-588 | Rule prependActivityEvent | Calls prependActivityEvent (packages/domain/src/activity-contributions.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/activity-contributions.ts (prependActivityEvent) | RULE-001 |
| SML-402 | SMALL | SUB-588 | Rule recordActivityEvent | Calls recordActivityEvent (packages/domain/src/activity-contributions.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/activity-contributions.ts (recordActivityEvent) | RULE-003 |
| SML-403 | SMALL | SUB-588 | Rule calculateContributionScores | Calls calculateContributionScores (packages/domain/src/activity-contributions.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/activity-contributions.ts (calculateContributionScores) | RULE-004 |
| SUB-589 | SUB | MIN-158 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/events) |  |
| SUB-590 | SUB | MIN-158 | Responses | Success 201; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/events) |  |
| SML-404 | SMALL | SUB-590 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/events) |  |
| NANO-767 | NANO | SML-404 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/events) |  |

### FEAT-111 api/activity/recalculate

api/activity/recalculate

```mermaid
mindmap
  root((api/activity/recalculate))
    MIN_159[MIN-159 Submit activity/recalculate]
      SUB_591[SUB-591 Access control]
        NANO_768[NANO-768 Requires a signed-in session]
      SUB_592[SUB-592 Business rules]
        SML_405[SML-405 Rule calculateContributionScores]
      SUB_593[SUB-593 Persistence - PARTIAL]
      SUB_594[SUB-594 Responses]
        SML_406[SML-406 Success responses]
          NANO_769[NANO-769 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-111 | MAJOR | MOD-086 | api/activity/recalculate |  | IMPLEMENTED |  | apps/api/src/activity-routes.ts |  |
| MIN-159 | MINOR | FEAT-111 | Submit activity/recalculate | POST /api/v1/activity/recalculate for any signed-in session; calls calculateContributionScores; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/activity-routes.ts (POST /api/v1/activity/recalculate) | API-200, TEST-082 |
| SUB-591 | SUB | MIN-159 | Access control | Who may call POST /api/v1/activity/recalculate: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/recalculate) |  |
| NANO-768 | NANO | SUB-591 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/recalculate) | ROLE-001 |
| SUB-592 | SUB | MIN-159 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/recalculate) |  |
| SML-405 | SMALL | SUB-592 | Rule calculateContributionScores | Calls calculateContributionScores (packages/domain/src/activity-contributions.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/activity-contributions.ts (calculateContributionScores) | RULE-004 |
| SUB-593 | SUB | MIN-159 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/recalculate) |  |
| SUB-594 | SUB | MIN-159 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/recalculate) |  |
| SML-406 | SMALL | SUB-594 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/recalculate) |  |
| NANO-769 | NANO | SML-406 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (POST /api/v1/activity/recalculate) |  |

### FEAT-109 api/activity/scores

api/activity/scores

```mermaid
mindmap
  root((api/activity/scores))
    MIN_013[MIN-013 Read activity/scores/me]
      SUB_044[SUB-044 Access control]
        NANO_045[NANO-045 Requires a signed-in session]
      SUB_045[SUB-045 Business rules]
        SML_031[SML-031 Rule calculateContributionScores]
      SUB_046[SUB-046 Persistence - PARTIAL]
      SUB_047[SUB-047 Responses]
        SML_032[SML-032 Success responses]
          NANO_046[NANO-046 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-109 | MAJOR | MOD-086 | api/activity/scores |  | IMPLEMENTED |  | apps/api/src/activity-routes.ts |  |
| MIN-013 | MINOR | FEAT-109 | Read activity/scores/me | GET /api/v1/activity/scores/me for any signed-in session; calls calculateContributionScores; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/activity-routes.ts (GET /api/v1/activity/scores/me) | API-198, TEST-082, TEST-165 |
| SUB-044 | SUB | MIN-013 | Access control | Who may call GET /api/v1/activity/scores/me: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/scores/me) |  |
| NANO-045 | NANO | SUB-044 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/scores/me) | ROLE-001 |
| SUB-045 | SUB | MIN-013 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/scores/me) |  |
| SML-031 | SMALL | SUB-045 | Rule calculateContributionScores | Calls calculateContributionScores (packages/domain/src/activity-contributions.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/activity-contributions.ts (calculateContributionScores) | RULE-004 |
| SUB-046 | SUB | MIN-013 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/scores/me) |  |
| SUB-047 | SUB | MIN-013 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/scores/me) |  |
| SML-032 | SMALL | SUB-047 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/scores/me) |  |
| NANO-046 | NANO | SML-032 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/scores/me) |  |

### FEAT-110 api/activity/users

api/activity/users

```mermaid
mindmap
  root((api/activity/users))
    MIN_014[MIN-014 Read activity/users/:userId/score]
      SUB_048[SUB-048 Access control]
        NANO_047[NANO-047 Requires a signed-in session]
        NANO_048[NANO-048 Guard: canViewActivity]
      SUB_049[SUB-049 Business rules]
        SML_033[SML-033 Rule calculateContributionScores]
        SML_034[SML-034 Rule canViewActivity]
      SUB_050[SUB-050 Persistence - PARTIAL]
      SUB_051[SUB-051 Responses]
        SML_035[SML-035 Success responses]
          NANO_049[NANO-049 HTTP 200]
        SML_036[SML-036 Failure branches]
          NANO_050[NANO-050 NOT_FOUND 404: User userId not found.]
          NANO_051[NANO-051 FORBIDDEN 403: This profile is private or restricted...]
          NANO_052[NANO-052 FORBIDDEN 403: This person does not share their acti...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-110 | MAJOR | MOD-086 | api/activity/users |  | IMPLEMENTED |  | apps/api/src/activity-routes.ts |  |
| MIN-014 | MINOR | FEAT-110 | Read activity/users/:userId/score | GET /api/v1/activity/users/:userId/score for any signed-in session; calls calculateContributionScores, canViewActivity; ephemeral (process memory); responds 200; 3 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/activity-routes.ts (GET /api/v1/activity/users/:userId/score) | API-199, TEST-082, TEST-096, TEST-165 |
| SUB-048 | SUB | MIN-014 | Access control | Who may call GET /api/v1/activity/users/:userId/score: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/users/:userId/score) |  |
| NANO-047 | NANO | SUB-048 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/users/:userId/score) | ROLE-001 |
| NANO-048 | NANO | SUB-048 | Guard: canViewActivity | Guard canViewActivity must pass before the handler runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/users/:userId/score) |  |
| SUB-049 | SUB | MIN-014 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/users/:userId/score) |  |
| SML-033 | SMALL | SUB-049 | Rule calculateContributionScores | Calls calculateContributionScores (packages/domain/src/activity-contributions.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/activity-contributions.ts (calculateContributionScores) | RULE-004 |
| SML-034 | SMALL | SUB-049 | Rule canViewActivity | Calls canViewActivity (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/profile.ts (canViewActivity) | RULE-179 |
| SUB-050 | SUB | MIN-014 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/users/:userId/score) |  |
| SUB-051 | SUB | MIN-014 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/users/:userId/score) |  |
| SML-035 | SMALL | SUB-051 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/users/:userId/score) |  |
| NANO-049 | NANO | SML-035 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/users/:userId/score) |  |
| SML-036 | SMALL | SUB-051 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts (GET /api/v1/activity/users/:userId/score) |  |
| NANO-050 | NANO | SML-036 | NOT_FOUND 404: User ${userId} not found. | Throws DomainError(NOT_FOUND) "User ${userId} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts | ERR-088 |
| NANO-051 | NANO | SML-036 | FORBIDDEN 403: This profile is private or restricted to authorized roles. | Throws DomainError(FORBIDDEN) "This profile is private or restricted to authorized roles." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts | ERR-017 |
| NANO-052 | NANO | SML-036 | FORBIDDEN 403: This person does not share their activity. | Throws DomainError(FORBIDDEN) "This person does not share their activity." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/activity-routes.ts | ERR-199 |


## api/admin (MOD-091)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/admin in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 5, MINOR 8, SUB 38, SMALL 35, TINY 10, NANO 34. **Status:** IMPLEMENTED 130, PARTIALLY_IMPLEMENTED 1. **Verification:** PATH_LEVEL 99, UNKNOWN 1, VERIFIED 25.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-016 no first-party web caller found; MIN-281 no first-party web caller found; MIN-145 no first-party web caller found.

**Called from (web screens and components):** FEAT-157 Screen /admin

### Module map (to minor features)

```mermaid
mindmap
  root((api/admin))
    FEAT_133[FEAT-133 api/admin/audit-logs]
      MIN_015[MIN-015 Read admin/audit-logs]
    FEAT_132[FEAT-132 api/admin/feature-flags]
      MIN_016[MIN-016 Read admin/feature-flags]
      MIN_281[MIN-281 Replace admin/feature-flags/:key]
    FEAT_134[FEAT-134 api/admin/health-diagnostics]
      MIN_017[MIN-017 Read admin/health-diagnostics]
    FEAT_135[FEAT-135 api/admin/maintenance]
      MIN_160[MIN-160 Submit admin/maintenance]
    FEAT_131[FEAT-131 api/admin/users]
      MIN_018[MIN-018 Read admin/users]
      MIN_145[MIN-145 Update admin/users/:id/roles]
      MIN_146[MIN-146 Update admin/users/:id/status]
```

### FEAT-133 api/admin/audit-logs

api/admin/audit-logs

```mermaid
mindmap
  root((api/admin/audit-logs))
    MIN_015[MIN-015 Read admin/audit-logs]
      SUB_052[SUB-052 Access control]
        NANO_053[NANO-053 Requires a signed-in session]
      SUB_053[SUB-053 Request validation]
        SML_037[SML-037 AdminQueryAuditLogsSchema]
          TNY_002[TNY-002 Field actorId]
            NANO_2788[NANO-2788 actorId: optional]
          TNY_003[TNY-003 Field eventName]
            NANO_056[NANO-056 eventName: optional]
          TNY_004[TNY-004 Field limit]
            NANO_057[NANO-057 limit: must be an integer]
            NANO_058[NANO-058 limit: minimum 1]
            NANO_059[NANO-059 limit: maximum 100]
            NANO_060[NANO-060 limit: default 50]
      SUB_054[SUB-054 Business rules]
        SML_038[SML-038 Rule assertPlatformAdmin]
      SUB_055[SUB-055 Persistence]
      SUB_056[SUB-056 Responses]
        SML_039[SML-039 Success responses]
          NANO_061[NANO-061 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-133 | MAJOR | MOD-091 | api/admin/audit-logs |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-015 | MINOR | FEAT-133 | Read admin/audit-logs | 6. Query admin audit logs (BR-067) GET /api/v1/admin/audit-logs for any signed-in session; validates AdminQueryAuditLogsSchema; calls assertPlatformAdmin; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/admin/audit-logs) | API-234, TEST-083, TEST-270 |
| SUB-052 | SUB | MIN-015 | Access control | Who may call GET /api/v1/admin/audit-logs: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/audit-logs) |  |
| NANO-053 | NANO | SUB-052 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/audit-logs) | ROLE-001 |
| SUB-053 | SUB | MIN-015 | Request validation | The request is parsed with AdminQueryAuditLogsSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/audit-logs) |  |
| SML-037 | SMALL | SUB-053 | AdminQueryAuditLogsSchema | AdminQueryAuditLogsSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminQueryAuditLogsSchema) | SCH-059 |
| TNY-002 | TINY | SML-037 | Field actorId | actorId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminQueryAuditLogsSchema.actorId) |  |
| NANO-2788 | NANO | TNY-002 | actorId: optional | actorId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminQueryAuditLogsSchema.actorId) |  |
| TNY-003 | TINY | SML-037 | Field eventName | eventName (string, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminQueryAuditLogsSchema.eventName) |  |
| NANO-056 | NANO | TNY-003 | eventName: optional | eventName optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminQueryAuditLogsSchema.eventName) |  |
| TNY-004 | TINY | SML-037 | Field limit | limit (number, optional): must be an integer; minimum 1; maximum 100; default 50 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminQueryAuditLogsSchema.limit) |  |
| NANO-057 | NANO | TNY-004 | limit: must be an integer | limit must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminQueryAuditLogsSchema.limit) |  |
| NANO-058 | NANO | TNY-004 | limit: minimum 1 | limit minimum 1. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminQueryAuditLogsSchema.limit) |  |
| NANO-059 | NANO | TNY-004 | limit: maximum 100 | limit maximum 100. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminQueryAuditLogsSchema.limit) |  |
| NANO-060 | NANO | TNY-004 | limit: default 50 | limit default 50. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminQueryAuditLogsSchema.limit) |  |
| SUB-054 | SUB | MIN-015 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/audit-logs) |  |
| SML-038 | SMALL | SUB-054 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SUB-055 | SUB | MIN-015 | Persistence | Durable: writes go through the PostgreSQL store; store calls adminAudit.list. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/audit-logs) |  |
| SUB-056 | SUB | MIN-015 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/audit-logs) |  |
| SML-039 | SMALL | SUB-056 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/audit-logs) |  |
| NANO-061 | NANO | SML-039 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/audit-logs) |  |

### FEAT-132 api/admin/feature-flags

api/admin/feature-flags

```mermaid
mindmap
  root((api/admin/feature-flags))
    MIN_016[MIN-016 Read admin/feature-flags]
      SUB_057[SUB-057 Access control]
        NANO_062[NANO-062 Requires a signed-in session]
      SUB_058[SUB-058 Business rules]
        SML_040[SML-040 Rule assertPlatformAdmin]
      SUB_059[SUB-059 Persistence]
      SUB_060[SUB-060 Responses]
        SML_041[SML-041 Success responses]
          NANO_063[NANO-063 HTTP 200]
    MIN_281[MIN-281 Replace admin/feature-flags/:key]
      SUB_1199[SUB-1199 Access control]
        NANO_2078[NANO-2078 Requires a signed-in session]
      SUB_1200[SUB-1200 Request validation]
        SML_998[SML-998 AdminToggleFeatureFlagInputSchema]
          TNY_535[TNY-535 Field enabled]
          TNY_536[TNY-536 Field description]
            NANO_2079[NANO-2079 description: maximum 255 characters]
            NANO_2080[NANO-2080 description: optional]
      SUB_1201[SUB-1201 Business rules]
        SML_999[SML-999 Rule assertPlatformAdmin]
        SML_1000[SML-1000 Rule updateFeatureFlagState]
        SML_1001[SML-1001 Rule createAdminAuditLog]
      SUB_1202[SUB-1202 Persistence]
      SUB_1203[SUB-1203 Responses]
        SML_1002[SML-1002 Success responses]
          NANO_2081[NANO-2081 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-132 | MAJOR | MOD-091 | api/admin/feature-flags |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-016 | MINOR | FEAT-132 | Read admin/feature-flags | 4. List feature flags (Admin) GET /api/v1/admin/feature-flags for any signed-in session; calls assertPlatformAdmin; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/admin/feature-flags) | API-232, TEST-083, TEST-141 |
| SUB-057 | SUB | MIN-016 | Access control | Who may call GET /api/v1/admin/feature-flags: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/feature-flags) |  |
| NANO-062 | NANO | SUB-057 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/feature-flags) | ROLE-001 |
| SUB-058 | SUB | MIN-016 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/feature-flags) |  |
| SML-040 | SMALL | SUB-058 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SUB-059 | SUB | MIN-016 | Persistence | Durable: writes go through the PostgreSQL store; store calls featureFlags.list. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/feature-flags) |  |
| SUB-060 | SUB | MIN-016 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/feature-flags) |  |
| SML-041 | SMALL | SUB-060 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/feature-flags) |  |
| NANO-063 | NANO | SML-041 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/feature-flags) |  |
| MIN-281 | MINOR | FEAT-132 | Replace admin/feature-flags/:key | 5. Update/toggle feature flag (Admin) PUT /api/v1/admin/feature-flags/:key for any signed-in session; validates AdminToggleFeatureFlagInputSchema; calls assertPlatformAdmin, updateFeatureFlagState, createAdminAuditLog; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (PUT /api/v1/admin/feature-flags/:key) | API-233, TEST-083, TEST-183, TEST-240, TEST-312 |
| SUB-1199 | SUB | MIN-281 | Access control | Who may call PUT /api/v1/admin/feature-flags/:key: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PUT /api/v1/admin/feature-flags/:key) |  |
| NANO-2078 | NANO | SUB-1199 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PUT /api/v1/admin/feature-flags/:key) | ROLE-001 |
| SUB-1200 | SUB | MIN-281 | Request validation | The request is parsed with AdminToggleFeatureFlagInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PUT /api/v1/admin/feature-flags/:key) |  |
| SML-998 | SMALL | SUB-1200 | AdminToggleFeatureFlagInputSchema | AdminToggleFeatureFlagInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminToggleFeatureFlagInputSchema) | SCH-057 |
| TNY-535 | TINY | SML-998 | Field enabled | enabled (boolean, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminToggleFeatureFlagInputSchema.enabled) |  |
| TNY-536 | TINY | SML-998 | Field description | description (string, optional): maximum 255 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminToggleFeatureFlagInputSchema.description) |  |
| NANO-2079 | NANO | TNY-536 | description: maximum 255 characters | description maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminToggleFeatureFlagInputSchema.description) |  |
| NANO-2080 | NANO | TNY-536 | description: optional | description optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminToggleFeatureFlagInputSchema.description) |  |
| SUB-1201 | SUB | MIN-281 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PUT /api/v1/admin/feature-flags/:key) |  |
| SML-999 | SMALL | SUB-1201 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SML-1000 | SMALL | SUB-1201 | Rule updateFeatureFlagState | Calls updateFeatureFlagState (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (updateFeatureFlagState) | RULE-008 |
| SML-1001 | SMALL | SUB-1201 | Rule createAdminAuditLog | Calls createAdminAuditLog (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (createAdminAuditLog) | RULE-009 |
| SUB-1202 | SUB | MIN-281 | Persistence | Durable: writes go through the PostgreSQL store; store calls featureFlags.get. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PUT /api/v1/admin/feature-flags/:key) |  |
| SUB-1203 | SUB | MIN-281 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PUT /api/v1/admin/feature-flags/:key) |  |
| SML-1002 | SMALL | SUB-1203 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PUT /api/v1/admin/feature-flags/:key) |  |
| NANO-2081 | NANO | SML-1002 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PUT /api/v1/admin/feature-flags/:key) |  |

### FEAT-134 api/admin/health-diagnostics

api/admin/health-diagnostics

```mermaid
mindmap
  root((api/admin/health-diagnostics))
    MIN_017[MIN-017 Read admin/health-diagnostics]
      SUB_061[SUB-061 Access control]
        NANO_064[NANO-064 Requires a signed-in session]
      SUB_062[SUB-062 Business rules]
        SML_042[SML-042 Rule assertPlatformAdmin]
        SML_043[SML-043 Rule computeSystemHealth]
      SUB_063[SUB-063 Persistence]
      SUB_064[SUB-064 Responses]
        SML_044[SML-044 Success responses]
          NANO_065[NANO-065 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-134 | MAJOR | MOD-091 | api/admin/health-diagnostics |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-017 | MINOR | FEAT-134 | Read admin/health-diagnostics | 7. System health & diagnostics (BR-28) GET /api/v1/admin/health-diagnostics for any signed-in session; calls assertPlatformAdmin, computeSystemHealth; stateless (keeps no state); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/admin/health-diagnostics) | API-235, TEST-042, TEST-083, TEST-107, TEST-133, TEST-141 ... |
| SUB-061 | SUB | MIN-017 | Access control | Who may call GET /api/v1/admin/health-diagnostics: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/health-diagnostics) |  |
| NANO-064 | NANO | SUB-061 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/health-diagnostics) | ROLE-001 |
| SUB-062 | SUB | MIN-017 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/health-diagnostics) |  |
| SML-042 | SMALL | SUB-062 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SML-043 | SMALL | SUB-062 | Rule computeSystemHealth | Calls computeSystemHealth (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (computeSystemHealth) | RULE-006 |
| SUB-063 | SUB | MIN-017 | Persistence | Stateless: the route keeps no state; store calls jobs.countActive. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/health-diagnostics) |  |
| SUB-064 | SUB | MIN-017 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/health-diagnostics) |  |
| SML-044 | SMALL | SUB-064 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/health-diagnostics) |  |
| NANO-065 | NANO | SML-044 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/health-diagnostics) |  |

### FEAT-135 api/admin/maintenance

api/admin/maintenance

```mermaid
mindmap
  root((api/admin/maintenance))
    MIN_160[MIN-160 Submit admin/maintenance]
      SUB_595[SUB-595 Access control]
        NANO_770[NANO-770 Requires a signed-in session]
      SUB_596[SUB-596 Request validation]
        SML_407[SML-407 AdminSetMaintenanceModeInputSchema]
          TNY_116[TNY-116 Field inMaintenance]
          TNY_117[TNY-117 Field reason]
            NANO_771[NANO-771 reason: maximum 255 characters]
            NANO_772[NANO-772 reason: optional]
      SUB_597[SUB-597 Business rules]
        SML_408[SML-408 Rule assertPlatformAdmin]
        SML_409[SML-409 Rule createAdminAuditLog]
        SML_1145[SML-1145 Rule isParkedFeatureEnabled]
      SUB_598[SUB-598 Persistence]
      SUB_599[SUB-599 Responses]
        SML_410[SML-410 Success responses]
          NANO_773[NANO-773 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-135 | MAJOR | MOD-091 | api/admin/maintenance |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-160 | MINOR | FEAT-135 | Submit admin/maintenance | 8. Toggle maintenance mode POST /api/v1/admin/maintenance for any signed-in session; validates AdminSetMaintenanceModeInputSchema; calls assertPlatformAdmin, createAdminAuditLog, isParkedFeatureEnabled; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/admin/maintenance) | API-236, TEST-083, TEST-145, TEST-289 |
| SUB-595 | SUB | MIN-160 | Access control | Who may call POST /api/v1/admin/maintenance: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/admin/maintenance) |  |
| NANO-770 | NANO | SUB-595 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/admin/maintenance) | ROLE-001 |
| SUB-596 | SUB | MIN-160 | Request validation | The request is parsed with AdminSetMaintenanceModeInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/admin/maintenance) |  |
| SML-407 | SMALL | SUB-596 | AdminSetMaintenanceModeInputSchema | AdminSetMaintenanceModeInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminSetMaintenanceModeInputSchema) | SCH-058 |
| TNY-116 | TINY | SML-407 | Field inMaintenance | inMaintenance (boolean, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminSetMaintenanceModeInputSchema.inMaintenance) |  |
| TNY-117 | TINY | SML-407 | Field reason | reason (string, optional): maximum 255 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminSetMaintenanceModeInputSchema.reason) |  |
| NANO-771 | NANO | TNY-117 | reason: maximum 255 characters | reason maximum 255 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminSetMaintenanceModeInputSchema.reason) |  |
| NANO-772 | NANO | TNY-117 | reason: optional | reason optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminSetMaintenanceModeInputSchema.reason) |  |
| SUB-597 | SUB | MIN-160 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/admin/maintenance) |  |
| SML-408 | SMALL | SUB-597 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SML-409 | SMALL | SUB-597 | Rule createAdminAuditLog | Calls createAdminAuditLog (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (createAdminAuditLog) | RULE-009 |
| SML-1145 | SMALL | SUB-597 | Rule isParkedFeatureEnabled | Calls isParkedFeatureEnabled (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isParkedFeatureEnabled) | RULE-280 |
| SUB-598 | SUB | MIN-160 | Persistence | Durable: writes go through the PostgreSQL store; store calls featureFlags.get. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/admin/maintenance) |  |
| SUB-599 | SUB | MIN-160 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/admin/maintenance) |  |
| SML-410 | SMALL | SUB-599 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/admin/maintenance) |  |
| NANO-773 | NANO | SML-410 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/admin/maintenance) |  |

### FEAT-131 api/admin/users

api/admin/users

```mermaid
mindmap
  root((api/admin/users))
    MIN_018[MIN-018 Read admin/users]
      SUB_065[SUB-065 Access control]
        NANO_066[NANO-066 Requires a signed-in session]
      SUB_066[SUB-066 Business rules]
        SML_045[SML-045 Rule assertPlatformAdmin]
      SUB_067[SUB-067 Persistence]
      SUB_068[SUB-068 Responses]
        SML_046[SML-046 Success responses]
          NANO_067[NANO-067 HTTP 200]
    MIN_145[MIN-145 Update admin/users/:id/roles]
      SUB_520[SUB-520 Access control]
        NANO_619[NANO-619 Requires a signed-in session]
      SUB_521[SUB-521 Request validation]
        SML_337[SML-337 AdminUpdateUserRolesInputSchema]
          TNY_062[TNY-062 Field roles]
            NANO_621[NANO-621 roles: list of enum]
            NANO_622[NANO-622 roles: minimum 1 items]
            NANO_623[NANO-623 roles: value transformed]
      SUB_522[SUB-522 Business rules]
        SML_338[SML-338 Rule assertPlatformAdmin]
        SML_339[SML-339 Rule createAdminAuditLog]
        SML_1111[SML-1111 Rule validateAdminRoleChange]
      SUB_523[SUB-523 Persistence]
        SML_340[SML-340 Writes users]
      SUB_524[SUB-524 Responses]
        SML_341[SML-341 Success responses]
          NANO_624[NANO-624 HTTP 200]
        SML_342[SML-342 Failure branches]
          NANO_625[NANO-625 NOT_FOUND 404: User with ID id not found.]
    MIN_146[MIN-146 Update admin/users/:id/status]
      SUB_525[SUB-525 Access control]
        NANO_627[NANO-627 Requires a signed-in session]
      SUB_526[SUB-526 Request validation]
        SML_343[SML-343 AdminUpdateUserStatusInputSchema]
          TNY_063[TNY-063 Field status]
            NANO_628[NANO-628 status: one of: active, suspended, deactivated]
          TNY_064[TNY-064 Field reason]
            NANO_629[NANO-629 reason: minimum 3 characters]
            NANO_630[NANO-630 reason: maximum 500 characters]
      SUB_527[SUB-527 Business rules]
        SML_344[SML-344 Rule assertPlatformAdmin]
        SML_345[SML-345 Rule validateUserStatusTransition]
        SML_346[SML-346 Rule createAdminAuditLog]
      SUB_528[SUB-528 Persistence]
        SML_347[SML-347 Writes users]
      SUB_529[SUB-529 Background work]
        SML_348[SML-348 Enqueue admin.user.status_updated - PARTIAL]
      SUB_530[SUB-530 Responses]
        SML_349[SML-349 Success responses]
          NANO_631[NANO-631 HTTP 200]
        SML_350[SML-350 Failure branches]
          NANO_632[NANO-632 NOT_FOUND 404: User with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-131 | MAJOR | MOD-091 | api/admin/users |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-018 | MINOR | FEAT-131 | Read admin/users | 1. List users (Admin) GET /api/v1/admin/users for any signed-in session; calls assertPlatformAdmin; durable (PostgreSQL); responds 200. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/admin/users) | API-229, TEST-083, TEST-141, TEST-150, TEST-183, TEST-184 |
| SUB-065 | SUB | MIN-018 | Access control | Who may call GET /api/v1/admin/users: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/users) |  |
| NANO-066 | NANO | SUB-065 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/users) | ROLE-001 |
| SUB-066 | SUB | MIN-018 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/users) |  |
| SML-045 | SMALL | SUB-066 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SUB-067 | SUB | MIN-018 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/users) |  |
| SUB-068 | SUB | MIN-018 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/users) |  |
| SML-046 | SMALL | SUB-068 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/users) |  |
| NANO-067 | NANO | SML-046 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/admin/users) |  |
| MIN-145 | MINOR | FEAT-131 | Update admin/users/:id/roles | 3. Update user roles (Admin) PATCH /api/v1/admin/users/:id/roles for any signed-in session; validates AdminUpdateUserRolesInputSchema; calls assertPlatformAdmin, createAdminAuditLog, validateAdminRoleChange; durable (PostgreSQL); writes users; responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/roles) | API-231, TEST-083, TEST-111, TEST-114, TEST-126, TEST-142 ... |
| SUB-520 | SUB | MIN-145 | Access control | Who may call PATCH /api/v1/admin/users/:id/roles: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/roles) |  |
| NANO-619 | NANO | SUB-520 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/roles) | ROLE-001 |
| SUB-521 | SUB | MIN-145 | Request validation | The request is parsed with AdminUpdateUserRolesInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/roles) |  |
| SML-337 | SMALL | SUB-521 | AdminUpdateUserRolesInputSchema | AdminUpdateUserRolesInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminUpdateUserRolesInputSchema) | SCH-056 |
| TNY-062 | TINY | SML-337 | Field roles | roles (array, required): list of enum; minimum 1 items; value transformed | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminUpdateUserRolesInputSchema.roles) |  |
| NANO-621 | NANO | TNY-062 | roles: list of enum | roles list of enum. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminUpdateUserRolesInputSchema.roles) |  |
| NANO-622 | NANO | TNY-062 | roles: minimum 1 items | roles minimum 1 items. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminUpdateUserRolesInputSchema.roles) |  |
| NANO-623 | NANO | TNY-062 | roles: value transformed | roles value transformed. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminUpdateUserRolesInputSchema.roles) |  |
| SUB-522 | SUB | MIN-145 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/roles) |  |
| SML-338 | SMALL | SUB-522 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SML-339 | SMALL | SUB-522 | Rule createAdminAuditLog | Calls createAdminAuditLog (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (createAdminAuditLog) | RULE-009 |
| SML-1111 | SMALL | SUB-522 | Rule validateAdminRoleChange | Calls validateAdminRoleChange (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (validateAdminRoleChange) | RULE-320 |
| SUB-523 | SUB | MIN-145 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/roles) |  |
| SML-340 | SMALL | SUB-523 | Writes users | Writes table users (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (users) | DB-001 |
| SUB-524 | SUB | MIN-145 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/roles) |  |
| SML-341 | SMALL | SUB-524 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/roles) |  |
| NANO-624 | NANO | SML-341 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/roles) |  |
| SML-342 | SMALL | SUB-524 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/roles) |  |
| NANO-625 | NANO | SML-342 | NOT_FOUND 404: User with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "User with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-217 |
| MIN-146 | MINOR | FEAT-131 | Update admin/users/:id/status | 2. Update user status (Admin - with anti-lockout BR-29, BR-068) PATCH /api/v1/admin/users/:id/status for any signed-in session; validates AdminUpdateUserStatusInputSchema; calls assertPlatformAdmin, validateUserStatusTransition, createAdminAuditLog; durable (PostgreSQL); writes users; responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/status) | API-230, TEST-083, TEST-142, TEST-146, TEST-150, TEST-183 ... |
| SUB-525 | SUB | MIN-146 | Access control | Who may call PATCH /api/v1/admin/users/:id/status: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/status) |  |
| NANO-627 | NANO | SUB-525 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/status) | ROLE-001 |
| SUB-526 | SUB | MIN-146 | Request validation | The request is parsed with AdminUpdateUserStatusInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/status) |  |
| SML-343 | SMALL | SUB-526 | AdminUpdateUserStatusInputSchema | AdminUpdateUserStatusInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminUpdateUserStatusInputSchema) | SCH-055 |
| TNY-063 | TINY | SML-343 | Field status | status (enum, required): one of: active, suspended, deactivated | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminUpdateUserStatusInputSchema.status) |  |
| NANO-628 | NANO | TNY-063 | status: one of: active, suspended, deactivated | status one of: active, suspended, deactivated. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminUpdateUserStatusInputSchema.status) |  |
| TNY-064 | TINY | SML-343 | Field reason | reason (string, required): minimum 3 characters; maximum 500 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminUpdateUserStatusInputSchema.reason) |  |
| NANO-629 | NANO | TNY-064 | reason: minimum 3 characters | reason minimum 3 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminUpdateUserStatusInputSchema.reason) |  |
| NANO-630 | NANO | TNY-064 | reason: maximum 500 characters | reason maximum 500 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AdminUpdateUserStatusInputSchema.reason) |  |
| SUB-527 | SUB | MIN-146 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/status) |  |
| SML-344 | SMALL | SUB-527 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SML-345 | SMALL | SUB-527 | Rule validateUserStatusTransition | Calls validateUserStatusTransition (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (validateUserStatusTransition) | RULE-007 |
| SML-346 | SMALL | SUB-527 | Rule createAdminAuditLog | Calls createAdminAuditLog (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (createAdminAuditLog) | RULE-009 |
| SUB-528 | SUB | MIN-146 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/status) |  |
| SML-347 | SMALL | SUB-528 | Writes users | Writes table users (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (users) | DB-001 |
| SUB-529 | SUB | MIN-146 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/status) |  |
| SML-348 | SMALL | SUB-529 | Enqueue admin.user.status_updated | Dispatches job:admin.user.status_updated; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-001 |
| SUB-530 | SUB | MIN-146 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/status) |  |
| SML-349 | SMALL | SUB-530 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/status) |  |
| NANO-631 | NANO | SML-349 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/status) |  |
| SML-350 | SMALL | SUB-530 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (PATCH /api/v1/admin/users/:id/status) |  |
| NANO-632 | NANO | SML-350 | NOT_FOUND 404: User with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "User with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-217 |


## api/ai (MOD-069)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/ai in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 4, MINOR 6, SUB 26, SMALL 24, TINY 5, NANO 27. **Status:** IMPLEMENTED 83, PARTIALLY_IMPLEMENTED 9, UNKNOWN 1. **Verification:** PATH_LEVEL 68, UNKNOWN 1, VERIFIED 19.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-161 ephemeral: state held in process memory, lost on restart; MIN-161 no first-party web caller found; MIN-162 ephemeral: state held in process memory, lost on restart; MIN-162 no first-party web caller found; MIN-019 ephemeral: state held in process memory, lost on restart; MIN-019 no first-party web caller found; MIN-020 ephemeral: state held in process memory, lost on restart; MIN-020 no first-party web caller found; MIN-163 ephemeral: state held in process memory, lost on restart; MIN-163 no first-party web caller found; MIN-021 ephemeral: state held in process memory, lost on restart.

### Module map (to minor features)

```mermaid
mindmap
  root((api/ai))
    FEAT_057[FEAT-057 api/ai/assistant]
      MIN_161[MIN-161 Submit ai/assistant/query]
    FEAT_079[FEAT-079 api/ai/career-assistant]
      MIN_162[MIN-162 Submit ai/career-assistant/chat]
    FEAT_078[FEAT-078 api/ai/conversations - PARTIAL]
      MIN_019[MIN-019 Read ai/conversations - UNKNOWN]
      MIN_020[MIN-020 Read ai/conversations/:id]
      MIN_163[MIN-163 Submit ai/conversations]
    FEAT_080[FEAT-080 api/ai/usage]
      MIN_021[MIN-021 Read ai/usage]
```

### FEAT-057 api/ai/assistant

api/ai/assistant

```mermaid
mindmap
  root((api/ai/assistant))
    MIN_161[MIN-161 Submit ai/assistant/query]
      SUB_600[SUB-600 Access control]
        NANO_774[NANO-774 Requires a signed-in session]
      SUB_601[SUB-601 Request validation]
        SML_411[SML-411 AIAssistantQueryInputSchema]
          TNY_118[TNY-118 Field prompt]
            NANO_775[NANO-775 prompt: minimum 1 characters]
            NANO_776[NANO-776 prompt: maximum 2000 characters]
      SUB_602[SUB-602 Business rules]
        SML_412[SML-412 Rule assertAIAssistanceAllowed]
      SUB_603[SUB-603 Persistence - PARTIAL]
      SUB_604[SUB-604 Responses]
        SML_413[SML-413 Success responses]
          NANO_777[NANO-777 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-057 | MAJOR | MOD-069 | api/ai/assistant |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-161 | MINOR | FEAT-057 | Submit ai/assistant/query | AI Assistant & Gateway Entry Point (SSOT Section D: Strict AI_PROHIBITED Enforcement) POST /api/v1/ai/assistant/query for any signed-in session; validates AIAssistantQueryInputSchema; calls assertAIAssistanceAllowed; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/ai/assistant/query) | API-096, TEST-095, TEST-170, TEST-176, TEST-245 |
| SUB-600 | SUB | MIN-161 | Access control | Who may call POST /api/v1/ai/assistant/query: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/ai/assistant/query) |  |
| NANO-774 | NANO | SUB-600 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/ai/assistant/query) | ROLE-001 |
| SUB-601 | SUB | MIN-161 | Request validation | The request is parsed with AIAssistantQueryInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/ai/assistant/query) |  |
| SML-411 | SMALL | SUB-601 | AIAssistantQueryInputSchema | AIAssistantQueryInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AIAssistantQueryInputSchema) | SCH-022 |
| TNY-118 | TINY | SML-411 | Field prompt | prompt (string, required): minimum 1 characters; maximum 2000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AIAssistantQueryInputSchema.prompt) |  |
| NANO-775 | NANO | TNY-118 | prompt: minimum 1 characters | prompt minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AIAssistantQueryInputSchema.prompt) |  |
| NANO-776 | NANO | TNY-118 | prompt: maximum 2000 characters | prompt maximum 2000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AIAssistantQueryInputSchema.prompt) |  |
| SUB-602 | SUB | MIN-161 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/ai/assistant/query) |  |
| SML-412 | SMALL | SUB-602 | Rule assertAIAssistanceAllowed | Calls assertAIAssistanceAllowed (packages/domain/src/assessment.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/assessment.ts (assertAIAssistanceAllowed) | RULE-044 |
| SUB-603 | SUB | MIN-161 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/ai/assistant/query) |  |
| SUB-604 | SUB | MIN-161 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/ai/assistant/query) |  |
| SML-413 | SMALL | SUB-604 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/ai/assistant/query) |  |
| NANO-777 | NANO | SML-413 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/ai/assistant/query) |  |

### FEAT-079 api/ai/career-assistant

api/ai/career-assistant

```mermaid
mindmap
  root((api/ai/career-assistant))
    MIN_162[MIN-162 Submit ai/career-assistant/chat]
      SUB_605[SUB-605 Access control]
        NANO_778[NANO-778 Requires a signed-in session]
      SUB_606[SUB-606 Request validation]
        SML_414[SML-414 AIChatInputSchema]
          TNY_119[TNY-119 Field conversationId]
            NANO_2793[NANO-2793 conversationId: optional]
          TNY_120[TNY-120 Field prompt]
            NANO_781[NANO-781 prompt: minimum 1 characters]
            NANO_782[NANO-782 prompt: maximum 2000 characters]
      SUB_607[SUB-607 Business rules]
        SML_415[SML-415 Rule aiQuotaForEntitlements]
        SML_416[SML-416 Rule aiTierForPlan]
        SML_417[SML-417 Rule estimateTokens]
        SML_418[SML-418 Rule sanitizePromptInput]
        SML_419[SML-419 Rule assertWithinAIQuota]
        SML_420[SML-420 Rule createAIConversationEntity]
        SML_421[SML-421 Rule generateCareerAssistantResponse]
        SML_422[SML-422 Rule assertAIAssistanceAllowed]
      SUB_608[SUB-608 Persistence - PARTIAL]
      SUB_609[SUB-609 Background work]
        SML_423[SML-423 Enqueue ai.interaction.logged - PARTIAL]
      SUB_610[SUB-610 Responses]
        SML_424[SML-424 Success responses]
          NANO_783[NANO-783 HTTP 200]
        SML_425[SML-425 Failure branches]
          NANO_784[NANO-784 NOT_FOUND 404: Conversation with ID input.conversati...]
          NANO_785[NANO-785 FORBIDDEN 403: Access denied to conversation.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-079 | MAJOR | MOD-069 | api/ai/career-assistant |  | IMPLEMENTED |  | apps/api/src/ai-routes.ts |  |
| MIN-162 | MINOR | FEAT-079 | Submit ai/career-assistant/chat | POST /api/v1/ai/career-assistant/chat for any signed-in session; validates AIChatInputSchema; calls aiQuotaForEntitlements, aiTierForPlan, estimateTokens, sanitizePromptInput ...; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/ai-routes.ts (POST /api/v1/ai/career-assistant/chat) | API-125, TEST-084, TEST-118, TEST-143, TEST-191 |
| SUB-605 | SUB | MIN-162 | Access control | Who may call POST /api/v1/ai/career-assistant/chat: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/career-assistant/chat) |  |
| NANO-778 | NANO | SUB-605 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/career-assistant/chat) | ROLE-001 |
| SUB-606 | SUB | MIN-162 | Request validation | The request is parsed with AIChatInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/career-assistant/chat) |  |
| SML-414 | SMALL | SUB-606 | AIChatInputSchema | AIChatInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AIChatInputSchema) | SCH-032 |
| TNY-119 | TINY | SML-414 | Field conversationId | conversationId (guid, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AIChatInputSchema.conversationId) |  |
| NANO-2793 | NANO | TNY-119 | conversationId: optional | conversationId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AIChatInputSchema.conversationId) |  |
| TNY-120 | TINY | SML-414 | Field prompt | prompt (string, required): minimum 1 characters; maximum 2000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AIChatInputSchema.prompt) |  |
| NANO-781 | NANO | TNY-120 | prompt: minimum 1 characters | prompt minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AIChatInputSchema.prompt) |  |
| NANO-782 | NANO | TNY-120 | prompt: maximum 2000 characters | prompt maximum 2000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (AIChatInputSchema.prompt) |  |
| SUB-607 | SUB | MIN-162 | Business rules | Domain functions from packages/domain called by the handler (8). | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/career-assistant/chat) |  |
| SML-415 | SMALL | SUB-607 | Rule aiQuotaForEntitlements | Calls aiQuotaForEntitlements (packages/domain/src/ai-gateway.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/ai-gateway.ts (aiQuotaForEntitlements) | RULE-010 |
| SML-416 | SMALL | SUB-607 | Rule aiTierForPlan | Calls aiTierForPlan (packages/domain/src/ai-gateway.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/ai-gateway.ts (aiTierForPlan) | RULE-011 |
| SML-417 | SMALL | SUB-607 | Rule estimateTokens | Calls estimateTokens (packages/domain/src/ai-gateway.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/ai-gateway.ts (estimateTokens) | RULE-012 |
| SML-418 | SMALL | SUB-607 | Rule sanitizePromptInput | Calls sanitizePromptInput (packages/domain/src/ai-gateway.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/ai-gateway.ts (sanitizePromptInput) | RULE-013 |
| SML-419 | SMALL | SUB-607 | Rule assertWithinAIQuota | Calls assertWithinAIQuota (packages/domain/src/ai-gateway.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/ai-gateway.ts (assertWithinAIQuota) | RULE-014 |
| SML-420 | SMALL | SUB-607 | Rule createAIConversationEntity | Calls createAIConversationEntity (packages/domain/src/ai-gateway.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/ai-gateway.ts (createAIConversationEntity) | RULE-015 |
| SML-421 | SMALL | SUB-607 | Rule generateCareerAssistantResponse | Calls generateCareerAssistantResponse (packages/domain/src/ai-gateway.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/ai-gateway.ts (generateCareerAssistantResponse) | RULE-016 |
| SML-422 | SMALL | SUB-607 | Rule assertAIAssistanceAllowed | Calls assertAIAssistanceAllowed (packages/domain/src/assessment.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/assessment.ts (assertAIAssistanceAllowed) | RULE-044 |
| SUB-608 | SUB | MIN-162 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/career-assistant/chat) |  |
| SUB-609 | SUB | MIN-162 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/career-assistant/chat) |  |
| SML-423 | SMALL | SUB-609 | Enqueue ai.interaction.logged | Dispatches job:ai.interaction.logged; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-002 |
| SUB-610 | SUB | MIN-162 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/career-assistant/chat) |  |
| SML-424 | SMALL | SUB-610 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/career-assistant/chat) |  |
| NANO-783 | NANO | SML-424 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/career-assistant/chat) |  |
| SML-425 | SMALL | SUB-610 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/career-assistant/chat) |  |
| NANO-784 | NANO | SML-425 | NOT_FOUND 404: Conversation with ID "${input.conversationId}" not found. | Throws DomainError(NOT_FOUND) "Conversation with ID "${input.conversationId}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts | ERR-133 |
| NANO-785 | NANO | SML-425 | FORBIDDEN 403: Access denied to conversation. | Throws DomainError(FORBIDDEN) "Access denied to conversation." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts | ERR-132 |

### FEAT-078 api/ai/conversations

api/ai/conversations

```mermaid
mindmap
  root((api/ai/conversations))
    MIN_019[MIN-019 Read ai/conversations - UNKNOWN]
      SUB_069[SUB-069 Access control]
        NANO_068[NANO-068 Requires a signed-in session]
      SUB_070[SUB-070 Persistence - PARTIAL]
      SUB_071[SUB-071 Responses]
        SML_047[SML-047 Success responses]
          NANO_069[NANO-069 HTTP 200]
    MIN_020[MIN-020 Read ai/conversations/:id]
      SUB_072[SUB-072 Access control]
        NANO_070[NANO-070 Requires a signed-in session]
      SUB_073[SUB-073 Persistence - PARTIAL]
      SUB_074[SUB-074 Responses]
        SML_048[SML-048 Success responses]
          NANO_071[NANO-071 HTTP 200]
        SML_049[SML-049 Failure branches]
          NANO_072[NANO-072 NOT_FOUND 404: Conversation with ID id not found.]
          NANO_073[NANO-073 FORBIDDEN 403: Access denied to conversation.]
    MIN_163[MIN-163 Submit ai/conversations]
      SUB_611[SUB-611 Access control]
        NANO_786[NANO-786 Requires a signed-in session]
      SUB_612[SUB-612 Request validation]
        SML_426[SML-426 CreateAIConversationInputSchema]
          TNY_121[TNY-121 Field title]
            NANO_787[NANO-787 title: minimum 1 characters]
            NANO_788[NANO-788 title: maximum 150 characters]
            NANO_789[NANO-789 title: optional]
          TNY_122[TNY-122 Field purpose]
            NANO_790[NANO-790 purpose: minimum 1 characters]
            NANO_791[NANO-791 purpose: maximum 64 characters]
            NANO_792[NANO-792 purpose: default career_guidance]
      SUB_613[SUB-613 Business rules]
        SML_427[SML-427 Rule createAIConversationEntity]
      SUB_614[SUB-614 Persistence - PARTIAL]
      SUB_615[SUB-615 Responses]
        SML_428[SML-428 Success responses]
          NANO_793[NANO-793 HTTP 201]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-078 | MAJOR | MOD-069 | api/ai/conversations |  | PARTIALLY_IMPLEMENTED |  | apps/api/src/ai-routes.ts |  |
| MIN-019 | MINOR | FEAT-078 | Read ai/conversations | GET /api/v1/ai/conversations for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | UNKNOWN | VERIFIED | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations) | API-123, TEST-125 |
| SUB-069 | SUB | MIN-019 | Access control | Who may call GET /api/v1/ai/conversations: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations) |  |
| NANO-068 | NANO | SUB-069 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations) | ROLE-001 |
| SUB-070 | SUB | MIN-019 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations) |  |
| SUB-071 | SUB | MIN-019 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations) |  |
| SML-047 | SMALL | SUB-071 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations) |  |
| NANO-069 | NANO | SML-047 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations) |  |
| MIN-020 | MINOR | FEAT-078 | Read ai/conversations/:id | GET /api/v1/ai/conversations/:id for any signed-in session; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations/:id) | API-124, TEST-084 |
| SUB-072 | SUB | MIN-020 | Access control | Who may call GET /api/v1/ai/conversations/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations/:id) |  |
| NANO-070 | NANO | SUB-072 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations/:id) | ROLE-001 |
| SUB-073 | SUB | MIN-020 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations/:id) |  |
| SUB-074 | SUB | MIN-020 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations/:id) |  |
| SML-048 | SMALL | SUB-074 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations/:id) |  |
| NANO-071 | NANO | SML-048 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations/:id) |  |
| SML-049 | SMALL | SUB-074 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/conversations/:id) |  |
| NANO-072 | NANO | SML-049 | NOT_FOUND 404: Conversation with ID "${id}" not found. | Throws DomainError(NOT_FOUND) "Conversation with ID "${id}" not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts | ERR-131 |
| NANO-073 | NANO | SML-049 | FORBIDDEN 403: Access denied to conversation. | Throws DomainError(FORBIDDEN) "Access denied to conversation." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts | ERR-132 |
| MIN-163 | MINOR | FEAT-078 | Submit ai/conversations | POST /api/v1/ai/conversations for any signed-in session; validates CreateAIConversationInputSchema; calls createAIConversationEntity; ephemeral (process memory); responds 201. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/ai-routes.ts (POST /api/v1/ai/conversations) | API-122, TEST-084, TEST-125 |
| SUB-611 | SUB | MIN-163 | Access control | Who may call POST /api/v1/ai/conversations: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/conversations) |  |
| NANO-786 | NANO | SUB-611 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/conversations) | ROLE-001 |
| SUB-612 | SUB | MIN-163 | Request validation | The request is parsed with CreateAIConversationInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/conversations) |  |
| SML-426 | SMALL | SUB-612 | CreateAIConversationInputSchema | CreateAIConversationInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAIConversationInputSchema) | SCH-031 |
| TNY-121 | TINY | SML-426 | Field title | title (string, optional): minimum 1 characters; maximum 150 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAIConversationInputSchema.title) |  |
| NANO-787 | NANO | TNY-121 | title: minimum 1 characters | title minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAIConversationInputSchema.title) |  |
| NANO-788 | NANO | TNY-121 | title: maximum 150 characters | title maximum 150 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAIConversationInputSchema.title) |  |
| NANO-789 | NANO | TNY-121 | title: optional | title optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAIConversationInputSchema.title) |  |
| TNY-122 | TINY | SML-426 | Field purpose | purpose (string, optional): minimum 1 characters; maximum 64 characters; default 'career_guidance' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAIConversationInputSchema.purpose) |  |
| NANO-790 | NANO | TNY-122 | purpose: minimum 1 characters | purpose minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAIConversationInputSchema.purpose) |  |
| NANO-791 | NANO | TNY-122 | purpose: maximum 64 characters | purpose maximum 64 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAIConversationInputSchema.purpose) |  |
| NANO-792 | NANO | TNY-122 | purpose: default 'career_guidance' | purpose default 'career_guidance'; message "career_guidance". | IMPLEMENTED | VERIFIED | packages/contracts/src/index.ts (CreateAIConversationInputSchema.purpose) | TEST-004 |
| SUB-613 | SUB | MIN-163 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/conversations) |  |
| SML-427 | SMALL | SUB-613 | Rule createAIConversationEntity | Calls createAIConversationEntity (packages/domain/src/ai-gateway.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/ai-gateway.ts (createAIConversationEntity) | RULE-015 |
| SUB-614 | SUB | MIN-163 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/conversations) |  |
| SUB-615 | SUB | MIN-163 | Responses | Success 201; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/conversations) |  |
| SML-428 | SMALL | SUB-615 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/conversations) |  |
| NANO-793 | NANO | SML-428 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (POST /api/v1/ai/conversations) |  |

### FEAT-080 api/ai/usage

api/ai/usage

```mermaid
mindmap
  root((api/ai/usage))
    MIN_021[MIN-021 Read ai/usage]
      SUB_075[SUB-075 Access control]
        NANO_074[NANO-074 Requires a signed-in session]
      SUB_076[SUB-076 Business rules]
        SML_050[SML-050 Rule aiQuotaForEntitlements]
        SML_051[SML-051 Rule aiTierForPlan]
      SUB_077[SUB-077 Persistence - PARTIAL]
      SUB_078[SUB-078 Responses]
        SML_052[SML-052 Success responses]
          NANO_075[NANO-075 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-080 | MAJOR | MOD-069 | api/ai/usage |  | IMPLEMENTED |  | apps/api/src/ai-routes.ts |  |
| MIN-021 | MINOR | FEAT-080 | Read ai/usage | GET /api/v1/ai/usage for any signed-in session; calls aiQuotaForEntitlements, aiTierForPlan; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart | IMPLEMENTED | VERIFIED | apps/api/src/ai-routes.ts (GET /api/v1/ai/usage) | API-126, TEST-084, TEST-118, TEST-191, TEST-309 |
| SUB-075 | SUB | MIN-021 | Access control | Who may call GET /api/v1/ai/usage: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/usage) |  |
| NANO-074 | NANO | SUB-075 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/usage) | ROLE-001 |
| SUB-076 | SUB | MIN-021 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/usage) |  |
| SML-050 | SMALL | SUB-076 | Rule aiQuotaForEntitlements | Calls aiQuotaForEntitlements (packages/domain/src/ai-gateway.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/ai-gateway.ts (aiQuotaForEntitlements) | RULE-010 |
| SML-051 | SMALL | SUB-076 | Rule aiTierForPlan | Calls aiTierForPlan (packages/domain/src/ai-gateway.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/ai-gateway.ts (aiTierForPlan) | RULE-011 |
| SUB-077 | SUB | MIN-021 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/usage) |  |
| SUB-078 | SUB | MIN-021 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/usage) |  |
| SML-052 | SMALL | SUB-078 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/usage) |  |
| NANO-075 | NANO | SML-052 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/ai-routes.ts (GET /api/v1/ai/usage) |  |


## api/alumni (MOD-085)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/alumni in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 4, MINOR 11, SUB 50, SMALL 39, TINY 21, NANO 79. **Status:** IMPLEMENTED 191, PARTIALLY_IMPLEMENTED 14. **Verification:** PATH_LEVEL 177, UNKNOWN 3, VERIFIED 20.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-022 ephemeral: state held in process memory, lost on restart; MIN-022 no first-party web caller found; MIN-164 ephemeral: state held in process memory, lost on restart; MIN-164 no first-party web caller found; MIN-165 ephemeral: state held in process memory, lost on restart; MIN-165 no first-party web caller found; MIN-023 ephemeral: state held in process memory, lost on restart; MIN-023 no first-party web caller found; MIN-166 ephemeral: state held in process memory, lost on restart; MIN-166 no first-party web caller found; MIN-024 ephemeral: state held in process memory, lost on restart; MIN-024 no first-party web caller found; MIN-025 ephemeral: state held in process memory, lost on restart; MIN-025 no first-party web caller found; MIN-167 ephemeral: state held in process memory, lost on restart; MIN-167 no first-party web caller found; MIN-026 ephemeral: state held in process memory, lost on restart; MIN-026 no first-party web caller found; MIN-168 ephemeral: state held in process memory, lost on restart; MIN-168 no first-party web caller found; MIN-169 ephemeral: state held in process memory, lost on restart; MIN-169 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/alumni))
    FEAT_104[FEAT-104 api/alumni/affiliations]
      MIN_022[MIN-022 Read alumni/affiliations/my]
      MIN_164[MIN-164 Submit alumni/affiliations]
      MIN_165[MIN-165 Submit alumni/affiliations/:id/verify]
    FEAT_106[FEAT-106 api/alumni/groups]
      MIN_023[MIN-023 Read alumni/groups/:id/members]
      MIN_166[MIN-166 Submit alumni/groups/:id/join]
    FEAT_105[FEAT-105 api/alumni/institutions]
      MIN_024[MIN-024 Read alumni/institutions/:institutionId/directory]
      MIN_025[MIN-025 Read alumni/institutions/:institutionId/groups]
      MIN_167[MIN-167 Submit alumni/institutions/:institutionId/groups]
    FEAT_107[FEAT-107 api/alumni/mentorship]
      MIN_026[MIN-026 Read alumni/mentorship/my]
      MIN_168[MIN-168 Submit alumni/mentorship/:id/respond]
      MIN_169[MIN-169 Submit alumni/mentorship/request]
```

### FEAT-104 api/alumni/affiliations

api/alumni/affiliations

```mermaid
mindmap
  root((api/alumni/affiliations))
    MIN_022[MIN-022 Read alumni/affiliations/my]
      SUB_079[SUB-079 Access control]
        NANO_078[NANO-078 Requires a signed-in session]
      SUB_080[SUB-080 Persistence - PARTIAL]
      SUB_081[SUB-081 Responses]
        SML_054[SML-054 Success responses]
          NANO_079[NANO-079 HTTP 200]
    MIN_164[MIN-164 Submit alumni/affiliations]
      SUB_616[SUB-616 Access control]
        NANO_794[NANO-794 Requires a signed-in session]
      SUB_617[SUB-617 Request validation]
        SML_429[SML-429 CreateAlumniAffiliationInputSchema]
          TNY_123[TNY-123 Field institutionId]
          TNY_124[TNY-124 Field degreeType]
            NANO_796[NANO-796 degreeType: one of: bachelors, masters, phd, bootcam...]
          TNY_125[TNY-125 Field fieldOfStudy]
            NANO_797[NANO-797 fieldOfStudy: minimum 1 characters]
            NANO_798[NANO-798 fieldOfStudy: maximum 200 characters]
          TNY_126[TNY-126 Field graduationYear]
            NANO_799[NANO-799 graduationYear: must be an integer]
            NANO_800[NANO-800 graduationYear: minimum 1950]
            NANO_801[NANO-801 graduationYear: maximum 2050]
          TNY_127[TNY-127 Field verificationMethod]
            NANO_802[NANO-802 verificationMethod: one of: email_domain, institutio...]
            NANO_803[NANO-803 verificationMethod: default unverified]
      SUB_618[SUB-618 Business rules]
        SML_430[SML-430 Rule createAlumniAffiliation]
      SUB_619[SUB-619 Persistence - PARTIAL]
      SUB_620[SUB-620 Background work]
        SML_431[SML-431 Enqueue alumni.affiliation.created - PARTIAL]
      SUB_621[SUB-621 Responses]
        SML_432[SML-432 Success responses]
          NANO_804[NANO-804 HTTP 201]
        SML_433[SML-433 Failure branches]
          NANO_805[NANO-805 NOT_FOUND 404: Institution not found.]
          NANO_806[NANO-806 CONFLICT 409: An affiliation with this degree and gr...]
    MIN_165[MIN-165 Submit alumni/affiliations/:id/verify]
      SUB_622[SUB-622 Access control]
        NANO_807[NANO-807 Requires a signed-in session]
      SUB_623[SUB-623 Request validation]
        SML_434[SML-434 VerifyAlumniAffiliationInputSchema]
          TNY_128[TNY-128 Field verificationMethod]
            NANO_808[NANO-808 verificationMethod: one of: email_domain, institutio...]
          TNY_129[TNY-129 Field seatCode]
            NANO_809[NANO-809 seatCode: optional]
      SUB_624[SUB-624 Business rules]
        SML_435[SML-435 Rule matchesInstitutionDomain]
        SML_436[SML-436 Rule assertEmailDomainVerificationAvailable]
      SUB_625[SUB-625 Persistence - PARTIAL]
      SUB_626[SUB-626 Background work]
        SML_437[SML-437 Enqueue alumni.affiliation.verified - PARTIAL]
      SUB_627[SUB-627 Responses]
        SML_438[SML-438 Success responses]
          NANO_810[NANO-810 HTTP 200]
        SML_439[SML-439 Failure branches]
          NANO_811[NANO-811 NOT_FOUND 404: Alumni affiliation not found.]
          NANO_812[NANO-812 FORBIDDEN 403: Access denied to verify this affiliat...]
          NANO_813[NANO-813 VALIDATION_FAILED 422: User email domain does not ma...]
          NANO_814[NANO-814 FORBIDDEN 403: An institutional seat is confirmed by...]
          NANO_815[NANO-815 VALIDATION_FAILED 422: Institutional verification se...]
          NANO_816[NANO-816 VALIDATION_FAILED 422: Institutional verification se...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-104 | MAJOR | MOD-085 | api/alumni/affiliations |  | IMPLEMENTED |  | apps/api/src/alumni-routes.ts |  |
| MIN-022 | MINOR | FEAT-104 | Read alumni/affiliations/my | 3. Get Authenticated User's Alumni Affiliations GET /api/v1/alumni/affiliations/my for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/affiliations/my) | API-187, TEST-085, TEST-125 |
| SUB-079 | SUB | MIN-022 | Access control | Who may call GET /api/v1/alumni/affiliations/my: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/affiliations/my) |  |
| NANO-078 | NANO | SUB-079 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/affiliations/my) | ROLE-001 |
| SUB-080 | SUB | MIN-022 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/affiliations/my) |  |
| SUB-081 | SUB | MIN-022 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/affiliations/my) |  |
| SML-054 | SMALL | SUB-081 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/affiliations/my) |  |
| NANO-079 | NANO | SML-054 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/affiliations/my) |  |
| MIN-164 | MINOR | FEAT-104 | Submit alumni/affiliations | POST /api/v1/alumni/affiliations for any signed-in session; validates CreateAlumniAffiliationInputSchema; calls createAlumniAffiliation; ephemeral (process memory); responds 201; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations) | API-185, TEST-085, TEST-101, TEST-125, TEST-166 |
| SUB-616 | SUB | MIN-164 | Access control | Who may call POST /api/v1/alumni/affiliations: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations) |  |
| NANO-794 | NANO | SUB-616 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations) | ROLE-001 |
| SUB-617 | SUB | MIN-164 | Request validation | The request is parsed with CreateAlumniAffiliationInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations) |  |
| SML-429 | SMALL | SUB-617 | CreateAlumniAffiliationInputSchema | CreateAlumniAffiliationInputSchema: 5 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema) | SCH-106 |
| TNY-123 | TINY | SML-429 | Field institutionId | institutionId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.institutionId) |  |
| TNY-124 | TINY | SML-429 | Field degreeType | degreeType (enum, required): one of: bachelors, masters, phd, bootcamp, certification, other | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.degreeType) |  |
| NANO-796 | NANO | TNY-124 | degreeType: one of: bachelors, masters, phd, bootcamp, certification, other | degreeType one of: bachelors, masters, phd, bootcamp, certification, other. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.degreeType) |  |
| TNY-125 | TINY | SML-429 | Field fieldOfStudy | fieldOfStudy (string, required): minimum 1 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.fieldOfStudy) |  |
| NANO-797 | NANO | TNY-125 | fieldOfStudy: minimum 1 characters | fieldOfStudy minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.fieldOfStudy) |  |
| NANO-798 | NANO | TNY-125 | fieldOfStudy: maximum 200 characters | fieldOfStudy maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.fieldOfStudy) |  |
| TNY-126 | TINY | SML-429 | Field graduationYear | graduationYear (number, required): must be an integer; minimum 1950; maximum 2050 | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.graduationYear) |  |
| NANO-799 | NANO | TNY-126 | graduationYear: must be an integer | graduationYear must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.graduationYear) |  |
| NANO-800 | NANO | TNY-126 | graduationYear: minimum 1950 | graduationYear minimum 1950. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.graduationYear) |  |
| NANO-801 | NANO | TNY-126 | graduationYear: maximum 2050 | graduationYear maximum 2050. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.graduationYear) |  |
| TNY-127 | TINY | SML-429 | Field verificationMethod | verificationMethod (enum, optional): one of: email_domain, institutional_seat, manual_review, unverified; default 'unverified' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.verificationMethod) |  |
| NANO-802 | NANO | TNY-127 | verificationMethod: one of: email_domain, institutional_seat, manual_review, unverified | verificationMethod one of: email_domain, institutional_seat, manual_review, unverified. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.verificationMethod) |  |
| NANO-803 | NANO | TNY-127 | verificationMethod: default 'unverified' | verificationMethod default 'unverified'; message "unverified". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniAffiliationInputSchema.verificationMethod) |  |
| SUB-618 | SUB | MIN-164 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations) |  |
| SML-430 | SMALL | SUB-618 | Rule createAlumniAffiliation | Calls createAlumniAffiliation (packages/domain/src/alumni-networks.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/alumni-networks.ts (createAlumniAffiliation) | RULE-020 |
| SUB-619 | SUB | MIN-164 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations) |  |
| SUB-620 | SUB | MIN-164 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations) |  |
| SML-431 | SMALL | SUB-620 | Enqueue alumni.affiliation.created | Dispatches job:alumni.affiliation.created; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-003 |
| SUB-621 | SUB | MIN-164 | Responses | Success 201; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations) |  |
| SML-432 | SMALL | SUB-621 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations) |  |
| NANO-804 | NANO | SML-432 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations) |  |
| SML-433 | SMALL | SUB-621 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations) |  |
| NANO-805 | NANO | SML-433 | NOT_FOUND 404: Institution not found. | Throws DomainError(NOT_FOUND) "Institution not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-184 |
| NANO-806 | NANO | SML-433 | CONFLICT 409: An affiliation with this degree and graduation year already exists for | Throws DomainError(CONFLICT) "An affiliation with this degree and graduation year already exists for this institution." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-185 |
| MIN-165 | MINOR | FEAT-104 | Submit alumni/affiliations/:id/verify | 2. Verify Alumni Affiliation (by email domain match or seat code) POST /api/v1/alumni/affiliations/:id/verify for any signed-in session; validates VerifyAlumniAffiliationInputSchema; calls matchesInstitutionDomain, assertEmailDomainVerificationAvailable; ephemeral (process memory); responds 200; 6 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations/:id/verify) | API-186, TEST-085, TEST-101, TEST-125, TEST-166 |
| SUB-622 | SUB | MIN-165 | Access control | Who may call POST /api/v1/alumni/affiliations/:id/verify: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations/:id/verify) |  |
| NANO-807 | NANO | SUB-622 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations/:id/verify) | ROLE-001 |
| SUB-623 | SUB | MIN-165 | Request validation | The request is parsed with VerifyAlumniAffiliationInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations/:id/verify) |  |
| SML-434 | SMALL | SUB-623 | VerifyAlumniAffiliationInputSchema | VerifyAlumniAffiliationInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyAlumniAffiliationInputSchema) | SCH-107 |
| TNY-128 | TINY | SML-434 | Field verificationMethod | verificationMethod (enum, required): one of: email_domain, institutional_seat | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyAlumniAffiliationInputSchema.verificationMethod) |  |
| NANO-808 | NANO | TNY-128 | verificationMethod: one of: email_domain, institutional_seat | verificationMethod one of: email_domain, institutional_seat. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyAlumniAffiliationInputSchema.verificationMethod) |  |
| TNY-129 | TINY | SML-434 | Field seatCode | seatCode (string, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyAlumniAffiliationInputSchema.seatCode) |  |
| NANO-809 | NANO | TNY-129 | seatCode: optional | seatCode optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (VerifyAlumniAffiliationInputSchema.seatCode) |  |
| SUB-624 | SUB | MIN-165 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations/:id/verify) |  |
| SML-435 | SMALL | SUB-624 | Rule matchesInstitutionDomain | Calls matchesInstitutionDomain (packages/domain/src/alumni-networks.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/alumni-networks.ts (matchesInstitutionDomain) | RULE-018 |
| SML-436 | SMALL | SUB-624 | Rule assertEmailDomainVerificationAvailable | Calls assertEmailDomainVerificationAvailable (packages/domain/src/alumni-networks.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/alumni-networks.ts (assertEmailDomainVerificationAvailable) | RULE-019 |
| SUB-625 | SUB | MIN-165 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations/:id/verify) |  |
| SUB-626 | SUB | MIN-165 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations/:id/verify) |  |
| SML-437 | SMALL | SUB-626 | Enqueue alumni.affiliation.verified | Dispatches job:alumni.affiliation.verified; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-004 |
| SUB-627 | SUB | MIN-165 | Responses | Success 200; 6 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations/:id/verify) |  |
| SML-438 | SMALL | SUB-627 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations/:id/verify) |  |
| NANO-810 | NANO | SML-438 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations/:id/verify) |  |
| SML-439 | SMALL | SUB-627 | Failure branches | 6 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/affiliations/:id/verify) |  |
| NANO-811 | NANO | SML-439 | NOT_FOUND 404: Alumni affiliation not found. | Throws DomainError(NOT_FOUND) "Alumni affiliation not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-186 |
| NANO-812 | NANO | SML-439 | FORBIDDEN 403: Access denied to verify this affiliation. | Throws DomainError(FORBIDDEN) "Access denied to verify this affiliation." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-187 |
| NANO-813 | NANO | SML-439 | VALIDATION_FAILED 422: User email domain does not match institution domain. | Throws DomainError(VALIDATION_FAILED) "User email domain does not match institution domain." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-188 |
| NANO-814 | NANO | SML-439 | FORBIDDEN 403: An institutional seat is confirmed by an administrator of that institu | Throws DomainError(FORBIDDEN) "An institutional seat is confirmed by an administrator of that institution." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-189 |
| NANO-815 | NANO | SML-439 | VALIDATION_FAILED 422: Institutional verification seat code is required. | Throws DomainError(VALIDATION_FAILED) "Institutional verification seat code is required." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-190 |
| NANO-816 | NANO | SML-439 | VALIDATION_FAILED 422: Institutional verification seat code is invalid. | Throws DomainError(VALIDATION_FAILED) "Institutional verification seat code is invalid." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-191 |

### FEAT-106 api/alumni/groups

api/alumni/groups

```mermaid
mindmap
  root((api/alumni/groups))
    MIN_023[MIN-023 Read alumni/groups/:id/members]
      SUB_082[SUB-082 Access control]
        NANO_080[NANO-080 Requires a signed-in session]
      SUB_083[SUB-083 Persistence - PARTIAL]
      SUB_084[SUB-084 Responses]
        SML_055[SML-055 Success responses]
          NANO_081[NANO-081 HTTP 200]
        SML_056[SML-056 Failure branches]
          NANO_082[NANO-082 NOT_FOUND 404: Alumni group not found.]
          NANO_083[NANO-083 TENANT_ISOLATION_VIOLATION 403: Access denied to gro...]
    MIN_166[MIN-166 Submit alumni/groups/:id/join]
      SUB_628[SUB-628 Access control]
        NANO_817[NANO-817 Requires a signed-in session]
      SUB_629[SUB-629 Request validation]
        SML_440[SML-440 JoinAlumniGroupInputSchema]
          TNY_130[TNY-130 Field role]
            NANO_818[NANO-818 role: one of: member, moderator]
            NANO_819[NANO-819 role: default member]
      SUB_630[SUB-630 Business rules]
        SML_441[SML-441 Rule joinAlumniGroup]
      SUB_631[SUB-631 Persistence - PARTIAL]
      SUB_632[SUB-632 Responses]
        SML_442[SML-442 Success responses]
          NANO_820[NANO-820 HTTP 200]
        SML_443[SML-443 Failure branches]
          NANO_821[NANO-821 NOT_FOUND 404: Alumni group not found.]
          NANO_822[NANO-822 FORBIDDEN 403: Only an institution administrator can...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-106 | MAJOR | MOD-085 | api/alumni/groups |  | IMPLEMENTED |  | apps/api/src/alumni-routes.ts |  |
| MIN-023 | MINOR | FEAT-106 | Read alumni/groups/:id/members | 8. List Members of Alumni Group GET /api/v1/alumni/groups/:id/members for any signed-in session; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/groups/:id/members) | API-192, TEST-085, TEST-101, TEST-166 |
| SUB-082 | SUB | MIN-023 | Access control | Who may call GET /api/v1/alumni/groups/:id/members: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/groups/:id/members) |  |
| NANO-080 | NANO | SUB-082 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/groups/:id/members) | ROLE-001 |
| SUB-083 | SUB | MIN-023 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/groups/:id/members) |  |
| SUB-084 | SUB | MIN-023 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/groups/:id/members) |  |
| SML-055 | SMALL | SUB-084 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/groups/:id/members) |  |
| NANO-081 | NANO | SML-055 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/groups/:id/members) |  |
| SML-056 | SMALL | SUB-084 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/groups/:id/members) |  |
| NANO-082 | NANO | SML-056 | NOT_FOUND 404: Alumni group not found. | Throws DomainError(NOT_FOUND) "Alumni group not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-194 |
| NANO-083 | NANO | SML-056 | TENANT_ISOLATION_VIOLATION 403: Access denied to group members. | Throws DomainError(TENANT_ISOLATION_VIOLATION) "Access denied to group members." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-196 |
| MIN-166 | MINOR | FEAT-106 | Submit alumni/groups/:id/join | 7. Join Alumni Group POST /api/v1/alumni/groups/:id/join for any signed-in session; validates JoinAlumniGroupInputSchema; calls joinAlumniGroup; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/groups/:id/join) | API-191, TEST-085, TEST-101, TEST-166 |
| SUB-628 | SUB | MIN-166 | Access control | Who may call POST /api/v1/alumni/groups/:id/join: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/groups/:id/join) |  |
| NANO-817 | NANO | SUB-628 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/groups/:id/join) | ROLE-001 |
| SUB-629 | SUB | MIN-166 | Request validation | The request is parsed with JoinAlumniGroupInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/groups/:id/join) |  |
| SML-440 | SMALL | SUB-629 | JoinAlumniGroupInputSchema | JoinAlumniGroupInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (JoinAlumniGroupInputSchema) | SCH-110 |
| TNY-130 | TINY | SML-440 | Field role | role (enum, optional): one of: member, moderator; default 'member' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (JoinAlumniGroupInputSchema.role) |  |
| NANO-818 | NANO | TNY-130 | role: one of: member, moderator | role one of: member, moderator. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (JoinAlumniGroupInputSchema.role) |  |
| NANO-819 | NANO | TNY-130 | role: default 'member' | role default 'member'; message "member". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (JoinAlumniGroupInputSchema.role) |  |
| SUB-630 | SUB | MIN-166 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/groups/:id/join) |  |
| SML-441 | SMALL | SUB-630 | Rule joinAlumniGroup | Calls joinAlumniGroup (packages/domain/src/alumni-networks.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/alumni-networks.ts (joinAlumniGroup) | RULE-024 |
| SUB-631 | SUB | MIN-166 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/groups/:id/join) |  |
| SUB-632 | SUB | MIN-166 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/groups/:id/join) |  |
| SML-442 | SMALL | SUB-632 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/groups/:id/join) |  |
| NANO-820 | NANO | SML-442 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/groups/:id/join) |  |
| SML-443 | SMALL | SUB-632 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/groups/:id/join) |  |
| NANO-821 | NANO | SML-443 | NOT_FOUND 404: Alumni group not found. | Throws DomainError(NOT_FOUND) "Alumni group not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-194 |
| NANO-822 | NANO | SML-443 | FORBIDDEN 403: Only an institution administrator can join a group as a moderator. | Throws DomainError(FORBIDDEN) "Only an institution administrator can join a group as a moderator." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-195 |

### FEAT-105 api/alumni/institutions

api/alumni/institutions

```mermaid
mindmap
  root((api/alumni/institutions))
    MIN_024[MIN-024 Read alumni/institutions/:institutionId/directory]
      SUB_085[SUB-085 Access control]
        NANO_084[NANO-084 Requires a signed-in session]
      SUB_086[SUB-086 Request validation]
        SML_057[SML-057 QueryAlumniDirectoryInputSchema]
          TNY_005[TNY-005 Field graduationYear]
            NANO_085[NANO-085 graduationYear: must be an integer]
            NANO_086[NANO-086 graduationYear: minimum 1950]
            NANO_087[NANO-087 graduationYear: maximum 2050]
            NANO_088[NANO-088 graduationYear: optional]
          TNY_006[TNY-006 Field minGraduationYear]
            NANO_089[NANO-089 minGraduationYear: must be an integer]
            NANO_090[NANO-090 minGraduationYear: minimum 1950]
            NANO_091[NANO-091 minGraduationYear: maximum 2050]
            NANO_092[NANO-092 minGraduationYear: optional]
          TNY_007[TNY-007 Field maxGraduationYear]
            NANO_093[NANO-093 maxGraduationYear: must be an integer]
            NANO_094[NANO-094 maxGraduationYear: minimum 1950]
            NANO_095[NANO-095 maxGraduationYear: maximum 2050]
            NANO_096[NANO-096 maxGraduationYear: optional]
          TNY_008[TNY-008 Field fieldOfStudy]
            NANO_097[NANO-097 fieldOfStudy: optional]
          TNY_009[TNY-009 Field degreeType]
            NANO_098[NANO-098 degreeType: one of: bachelors, masters, phd, bootcam...]
            NANO_099[NANO-099 degreeType: optional]
          TNY_010[TNY-010 Field search]
            NANO_100[NANO-100 search: optional]
      SUB_087[SUB-087 Business rules]
        SML_058[SML-058 Rule filterAlumniDirectory]
      SUB_088[SUB-088 Persistence - PARTIAL]
      SUB_089[SUB-089 Responses]
        SML_059[SML-059 Success responses]
          NANO_101[NANO-101 HTTP 200]
        SML_060[SML-060 Failure branches]
          NANO_102[NANO-102 NOT_FOUND 404: Institution not found.]
          NANO_103[NANO-103 TENANT_ISOLATION_VIOLATION 403: Access denied: You m...]
    MIN_025[MIN-025 Read alumni/institutions/:institutionId/groups]
      SUB_090[SUB-090 Access control]
        NANO_104[NANO-104 Requires a signed-in session]
      SUB_091[SUB-091 Persistence - PARTIAL]
      SUB_092[SUB-092 Responses]
        SML_061[SML-061 Success responses]
          NANO_105[NANO-105 HTTP 200]
        SML_062[SML-062 Failure branches]
          NANO_106[NANO-106 NOT_FOUND 404: Institution not found.]
          NANO_107[NANO-107 TENANT_ISOLATION_VIOLATION 403: Access denied: You m...]
    MIN_167[MIN-167 Submit alumni/institutions/:institutionId/groups]
      SUB_633[SUB-633 Access control]
        NANO_823[NANO-823 Requires a signed-in session]
      SUB_634[SUB-634 Request validation]
        SML_444[SML-444 CreateAlumniGroupInputSchema]
          TNY_131[TNY-131 Field name]
            NANO_824[NANO-824 name: minimum 1 characters]
            NANO_825[NANO-825 name: maximum 200 characters]
          TNY_132[TNY-132 Field description]
            NANO_826[NANO-826 description: maximum 2000 characters]
            NANO_827[NANO-827 description: optional]
          TNY_133[TNY-133 Field chapterLocation]
            NANO_828[NANO-828 chapterLocation: maximum 200 characters]
            NANO_829[NANO-829 chapterLocation: default Global]
      SUB_635[SUB-635 Business rules]
        SML_445[SML-445 Rule createAlumniGroup]
      SUB_636[SUB-636 Persistence - PARTIAL]
      SUB_637[SUB-637 Responses]
        SML_446[SML-446 Success responses]
          NANO_830[NANO-830 HTTP 201]
        SML_447[SML-447 Failure branches]
          NANO_831[NANO-831 NOT_FOUND 404: Institution not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-105 | MAJOR | MOD-085 | api/alumni/institutions |  | IMPLEMENTED |  | apps/api/src/alumni-routes.ts |  |
| MIN-024 | MINOR | FEAT-105 | Read alumni/institutions/:institutionId/directory | 4. Institutional Alumni Directory Discovery (Strict Cross-Institution Isolation BR-F125-03) GET /api/v1/alumni/institutions/:institutionId/directory for any signed-in session; validates QueryAlumniDirectoryInputSchema; calls filterAlumniDirectory; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/directory) | API-188, TEST-085, TEST-101, TEST-166 |
| SUB-085 | SUB | MIN-024 | Access control | Who may call GET /api/v1/alumni/institutions/:institutionId/directory: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/directory) |  |
| NANO-084 | NANO | SUB-085 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/directory) | ROLE-001 |
| SUB-086 | SUB | MIN-024 | Request validation | The request is parsed with QueryAlumniDirectoryInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/directory) |  |
| SML-057 | SMALL | SUB-086 | QueryAlumniDirectoryInputSchema | QueryAlumniDirectoryInputSchema: 6 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema) | SCH-108 |
| TNY-005 | TINY | SML-057 | Field graduationYear | graduationYear (number, optional): must be an integer; minimum 1950; maximum 2050; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.graduationYear) |  |
| NANO-085 | NANO | TNY-005 | graduationYear: must be an integer | graduationYear must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.graduationYear) |  |
| NANO-086 | NANO | TNY-005 | graduationYear: minimum 1950 | graduationYear minimum 1950. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.graduationYear) |  |
| NANO-087 | NANO | TNY-005 | graduationYear: maximum 2050 | graduationYear maximum 2050. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.graduationYear) |  |
| NANO-088 | NANO | TNY-005 | graduationYear: optional | graduationYear optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.graduationYear) |  |
| TNY-006 | TINY | SML-057 | Field minGraduationYear | minGraduationYear (number, optional): must be an integer; minimum 1950; maximum 2050; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.minGraduationYear) |  |
| NANO-089 | NANO | TNY-006 | minGraduationYear: must be an integer | minGraduationYear must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.minGraduationYear) |  |
| NANO-090 | NANO | TNY-006 | minGraduationYear: minimum 1950 | minGraduationYear minimum 1950. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.minGraduationYear) |  |
| NANO-091 | NANO | TNY-006 | minGraduationYear: maximum 2050 | minGraduationYear maximum 2050. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.minGraduationYear) |  |
| NANO-092 | NANO | TNY-006 | minGraduationYear: optional | minGraduationYear optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.minGraduationYear) |  |
| TNY-007 | TINY | SML-057 | Field maxGraduationYear | maxGraduationYear (number, optional): must be an integer; minimum 1950; maximum 2050; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.maxGraduationYear) |  |
| NANO-093 | NANO | TNY-007 | maxGraduationYear: must be an integer | maxGraduationYear must be an integer. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.maxGraduationYear) |  |
| NANO-094 | NANO | TNY-007 | maxGraduationYear: minimum 1950 | maxGraduationYear minimum 1950. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.maxGraduationYear) |  |
| NANO-095 | NANO | TNY-007 | maxGraduationYear: maximum 2050 | maxGraduationYear maximum 2050. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.maxGraduationYear) |  |
| NANO-096 | NANO | TNY-007 | maxGraduationYear: optional | maxGraduationYear optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.maxGraduationYear) |  |
| TNY-008 | TINY | SML-057 | Field fieldOfStudy | fieldOfStudy (string, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.fieldOfStudy) |  |
| NANO-097 | NANO | TNY-008 | fieldOfStudy: optional | fieldOfStudy optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.fieldOfStudy) |  |
| TNY-009 | TINY | SML-057 | Field degreeType | degreeType (enum, optional): one of: bachelors, masters, phd, bootcamp, certification, other; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.degreeType) |  |
| NANO-098 | NANO | TNY-009 | degreeType: one of: bachelors, masters, phd, bootcamp, certification, other | degreeType one of: bachelors, masters, phd, bootcamp, certification, other. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.degreeType) |  |
| NANO-099 | NANO | TNY-009 | degreeType: optional | degreeType optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.degreeType) |  |
| TNY-010 | TINY | SML-057 | Field search | search (string, optional): optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.search) |  |
| NANO-100 | NANO | TNY-010 | search: optional | search optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (QueryAlumniDirectoryInputSchema.search) |  |
| SUB-087 | SUB | MIN-024 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/directory) |  |
| SML-058 | SMALL | SUB-087 | Rule filterAlumniDirectory | Calls filterAlumniDirectory (packages/domain/src/alumni-networks.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/alumni-networks.ts (filterAlumniDirectory) | RULE-022 |
| SUB-088 | SUB | MIN-024 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/directory) |  |
| SUB-089 | SUB | MIN-024 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/directory) |  |
| SML-059 | SMALL | SUB-089 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/directory) |  |
| NANO-101 | NANO | SML-059 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/directory) |  |
| SML-060 | SMALL | SUB-089 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/directory) |  |
| NANO-102 | NANO | SML-060 | NOT_FOUND 404: Institution not found. | Throws DomainError(NOT_FOUND) "Institution not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-184 |
| NANO-103 | NANO | SML-060 | TENANT_ISOLATION_VIOLATION 403: Access denied: You must be a verified alumni or member of this institu | Throws DomainError(TENANT_ISOLATION_VIOLATION) "Access denied: You must be a verified alumni or member of this institution to browse its directory." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-192 |
| MIN-025 | MINOR | FEAT-105 | Read alumni/institutions/:institutionId/groups | 6. List Alumni Groups for Institution GET /api/v1/alumni/institutions/:institutionId/groups for any signed-in session; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/groups) | API-190, TEST-101, TEST-125 |
| SUB-090 | SUB | MIN-025 | Access control | Who may call GET /api/v1/alumni/institutions/:institutionId/groups: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/groups) |  |
| NANO-104 | NANO | SUB-090 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/groups) | ROLE-001 |
| SUB-091 | SUB | MIN-025 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/groups) |  |
| SUB-092 | SUB | MIN-025 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/groups) |  |
| SML-061 | SMALL | SUB-092 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/groups) |  |
| NANO-105 | NANO | SML-061 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/groups) |  |
| SML-062 | SMALL | SUB-092 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/institutions/:institutionId/groups) |  |
| NANO-106 | NANO | SML-062 | NOT_FOUND 404: Institution not found. | Throws DomainError(NOT_FOUND) "Institution not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-184 |
| NANO-107 | NANO | SML-062 | TENANT_ISOLATION_VIOLATION 403: Access denied: You must be a verified alumni or member of this institu | Throws DomainError(TENANT_ISOLATION_VIOLATION) "Access denied: You must be a verified alumni or member of this institution to view groups." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-193 |
| MIN-167 | MINOR | FEAT-105 | Submit alumni/institutions/:institutionId/groups | 5. Create Alumni Group POST /api/v1/alumni/institutions/:institutionId/groups for any signed-in session; validates CreateAlumniGroupInputSchema; calls createAlumniGroup; ephemeral (process memory); responds 201; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/institutions/:institutionId/groups) | API-189, TEST-085, TEST-101, TEST-125, TEST-166 |
| SUB-633 | SUB | MIN-167 | Access control | Who may call POST /api/v1/alumni/institutions/:institutionId/groups: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/institutions/:institutionId/groups) |  |
| NANO-823 | NANO | SUB-633 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/institutions/:institutionId/groups) | ROLE-001 |
| SUB-634 | SUB | MIN-167 | Request validation | The request is parsed with CreateAlumniGroupInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/institutions/:institutionId/groups) |  |
| SML-444 | SMALL | SUB-634 | CreateAlumniGroupInputSchema | CreateAlumniGroupInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniGroupInputSchema) | SCH-109 |
| TNY-131 | TINY | SML-444 | Field name | name (string, required): minimum 1 characters; maximum 200 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniGroupInputSchema.name) |  |
| NANO-824 | NANO | TNY-131 | name: minimum 1 characters | name minimum 1 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniGroupInputSchema.name) |  |
| NANO-825 | NANO | TNY-131 | name: maximum 200 characters | name maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniGroupInputSchema.name) |  |
| TNY-132 | TINY | SML-444 | Field description | description (string, optional): maximum 2000 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniGroupInputSchema.description) |  |
| NANO-826 | NANO | TNY-132 | description: maximum 2000 characters | description maximum 2000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniGroupInputSchema.description) |  |
| NANO-827 | NANO | TNY-132 | description: optional | description optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniGroupInputSchema.description) |  |
| TNY-133 | TINY | SML-444 | Field chapterLocation | chapterLocation (string, optional): maximum 200 characters; default 'Global' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniGroupInputSchema.chapterLocation) |  |
| NANO-828 | NANO | TNY-133 | chapterLocation: maximum 200 characters | chapterLocation maximum 200 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniGroupInputSchema.chapterLocation) |  |
| NANO-829 | NANO | TNY-133 | chapterLocation: default 'Global' | chapterLocation default 'Global'; message "Global". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateAlumniGroupInputSchema.chapterLocation) |  |
| SUB-635 | SUB | MIN-167 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/institutions/:institutionId/groups) |  |
| SML-445 | SMALL | SUB-635 | Rule createAlumniGroup | Calls createAlumniGroup (packages/domain/src/alumni-networks.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/alumni-networks.ts (createAlumniGroup) | RULE-023 |
| SUB-636 | SUB | MIN-167 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/institutions/:institutionId/groups) |  |
| SUB-637 | SUB | MIN-167 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/institutions/:institutionId/groups) |  |
| SML-446 | SMALL | SUB-637 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/institutions/:institutionId/groups) |  |
| NANO-830 | NANO | SML-446 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/institutions/:institutionId/groups) |  |
| SML-447 | SMALL | SUB-637 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/institutions/:institutionId/groups) |  |
| NANO-831 | NANO | SML-447 | NOT_FOUND 404: Institution not found. | Throws DomainError(NOT_FOUND) "Institution not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-184 |

### FEAT-107 api/alumni/mentorship

api/alumni/mentorship

```mermaid
mindmap
  root((api/alumni/mentorship))
    MIN_026[MIN-026 Read alumni/mentorship/my]
      SUB_093[SUB-093 Access control]
        NANO_108[NANO-108 Requires a signed-in session]
      SUB_094[SUB-094 Persistence - PARTIAL]
      SUB_095[SUB-095 Responses]
        SML_063[SML-063 Success responses]
          NANO_109[NANO-109 HTTP 200]
    MIN_168[MIN-168 Submit alumni/mentorship/:id/respond]
      SUB_638[SUB-638 Access control]
        NANO_832[NANO-832 Requires a signed-in session]
      SUB_639[SUB-639 Request validation]
        SML_448[SML-448 RespondAlumniMentorshipInputSchema]
          TNY_134[TNY-134 Field action]
            NANO_833[NANO-833 action: one of: accept, decline, complete]
      SUB_640[SUB-640 Business rules]
        SML_449[SML-449 Rule respondToAlumniMentorship]
      SUB_641[SUB-641 Persistence - PARTIAL]
      SUB_642[SUB-642 Responses]
        SML_450[SML-450 Success responses]
          NANO_834[NANO-834 HTTP 200]
        SML_451[SML-451 Failure branches]
          NANO_835[NANO-835 NOT_FOUND 404: Mentorship request not found.]
    MIN_169[MIN-169 Submit alumni/mentorship/request]
      SUB_643[SUB-643 Access control]
        NANO_836[NANO-836 Requires a signed-in session]
      SUB_644[SUB-644 Request validation]
        SML_452[SML-452 RequestAlumniMentorshipInputSchema]
          TNY_135[TNY-135 Field mentorId]
          TNY_136[TNY-136 Field institutionId]
          TNY_137[TNY-137 Field focusAreas]
            NANO_840[NANO-840 focusAreas: list of string]
            NANO_841[NANO-841 focusAreas: maximum 10 items]
            NANO_842[NANO-842 focusAreas: optional]
      SUB_645[SUB-645 Business rules]
        SML_453[SML-453 Rule createAlumniMentorshipRequest]
        SML_1114[SML-1114 Rule isPlatformAdmin]
      SUB_646[SUB-646 Persistence - PARTIAL]
      SUB_647[SUB-647 Background work]
        SML_454[SML-454 Enqueue alumni.mentorship.requested - PARTIAL]
      SUB_648[SUB-648 Responses]
        SML_455[SML-455 Success responses]
          NANO_843[NANO-843 HTTP 201]
        SML_456[SML-456 Failure branches]
          NANO_844[NANO-844 FORBIDDEN 403: Cannot request mentorship from oneself]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-107 | MAJOR | MOD-085 | api/alumni/mentorship |  | IMPLEMENTED |  | apps/api/src/alumni-routes.ts |  |
| MIN-026 | MINOR | FEAT-107 | Read alumni/mentorship/my | 11. List Authenticated User's Mentorship Requests GET /api/v1/alumni/mentorship/my for any signed-in session; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/mentorship/my) | API-195, TEST-085 |
| SUB-093 | SUB | MIN-026 | Access control | Who may call GET /api/v1/alumni/mentorship/my: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/mentorship/my) |  |
| NANO-108 | NANO | SUB-093 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/mentorship/my) | ROLE-001 |
| SUB-094 | SUB | MIN-026 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/mentorship/my) |  |
| SUB-095 | SUB | MIN-026 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/mentorship/my) |  |
| SML-063 | SMALL | SUB-095 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/mentorship/my) |  |
| NANO-109 | NANO | SML-063 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (GET /api/v1/alumni/mentorship/my) |  |
| MIN-168 | MINOR | FEAT-107 | Submit alumni/mentorship/:id/respond | 10. Respond to Alumni Mentorship (Accept, Decline, Complete) POST /api/v1/alumni/mentorship/:id/respond for any signed-in session; validates RespondAlumniMentorshipInputSchema; calls respondToAlumniMentorship; ephemeral (process memory); responds 200; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/:id/respond) | API-194, TEST-085, TEST-166 |
| SUB-638 | SUB | MIN-168 | Access control | Who may call POST /api/v1/alumni/mentorship/:id/respond: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/:id/respond) |  |
| NANO-832 | NANO | SUB-638 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/:id/respond) | ROLE-001 |
| SUB-639 | SUB | MIN-168 | Request validation | The request is parsed with RespondAlumniMentorshipInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/:id/respond) |  |
| SML-448 | SMALL | SUB-639 | RespondAlumniMentorshipInputSchema | RespondAlumniMentorshipInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondAlumniMentorshipInputSchema) | SCH-112 |
| TNY-134 | TINY | SML-448 | Field action | action (enum, required): one of: accept, decline, complete | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondAlumniMentorshipInputSchema.action) |  |
| NANO-833 | NANO | TNY-134 | action: one of: accept, decline, complete | action one of: accept, decline, complete. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RespondAlumniMentorshipInputSchema.action) |  |
| SUB-640 | SUB | MIN-168 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/:id/respond) |  |
| SML-449 | SMALL | SUB-640 | Rule respondToAlumniMentorship | Calls respondToAlumniMentorship (packages/domain/src/alumni-networks.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/alumni-networks.ts (respondToAlumniMentorship) | RULE-026 |
| SUB-641 | SUB | MIN-168 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/:id/respond) |  |
| SUB-642 | SUB | MIN-168 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/:id/respond) |  |
| SML-450 | SMALL | SUB-642 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/:id/respond) |  |
| NANO-834 | NANO | SML-450 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/:id/respond) |  |
| SML-451 | SMALL | SUB-642 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/:id/respond) |  |
| NANO-835 | NANO | SML-451 | NOT_FOUND 404: Mentorship request not found. | Throws DomainError(NOT_FOUND) "Mentorship request not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-198 |
| MIN-169 | MINOR | FEAT-107 | Submit alumni/mentorship/request | 9. Request Alumni Mentorship POST /api/v1/alumni/mentorship/request for any signed-in session; validates RequestAlumniMentorshipInputSchema; calls createAlumniMentorshipRequest, isPlatformAdmin; ephemeral (process memory); responds 201; 1 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/request) | API-193, TEST-085, TEST-166 |
| SUB-643 | SUB | MIN-169 | Access control | Who may call POST /api/v1/alumni/mentorship/request: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/request) |  |
| NANO-836 | NANO | SUB-643 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/request) | ROLE-001 |
| SUB-644 | SUB | MIN-169 | Request validation | The request is parsed with RequestAlumniMentorshipInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/request) |  |
| SML-452 | SMALL | SUB-644 | RequestAlumniMentorshipInputSchema | RequestAlumniMentorshipInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestAlumniMentorshipInputSchema) | SCH-111 |
| TNY-135 | TINY | SML-452 | Field mentorId | mentorId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestAlumniMentorshipInputSchema.mentorId) |  |
| TNY-136 | TINY | SML-452 | Field institutionId | institutionId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestAlumniMentorshipInputSchema.institutionId) |  |
| TNY-137 | TINY | SML-452 | Field focusAreas | focusAreas (array, optional): list of string; maximum 10 items; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestAlumniMentorshipInputSchema.focusAreas) |  |
| NANO-840 | NANO | TNY-137 | focusAreas: list of string | focusAreas list of string. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestAlumniMentorshipInputSchema.focusAreas) |  |
| NANO-841 | NANO | TNY-137 | focusAreas: maximum 10 items | focusAreas maximum 10 items. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestAlumniMentorshipInputSchema.focusAreas) |  |
| NANO-842 | NANO | TNY-137 | focusAreas: optional | focusAreas optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RequestAlumniMentorshipInputSchema.focusAreas) |  |
| SUB-645 | SUB | MIN-169 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/request) |  |
| SML-453 | SMALL | SUB-645 | Rule createAlumniMentorshipRequest | Calls createAlumniMentorshipRequest (packages/domain/src/alumni-networks.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/alumni-networks.ts (createAlumniMentorshipRequest) | RULE-025 |
| SML-1114 | SMALL | SUB-645 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-646 | SUB | MIN-169 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/request) |  |
| SUB-647 | SUB | MIN-169 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/request) |  |
| SML-454 | SMALL | SUB-647 | Enqueue alumni.mentorship.requested | Dispatches job:alumni.mentorship.requested; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-005 |
| SUB-648 | SUB | MIN-169 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/request) |  |
| SML-455 | SMALL | SUB-648 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/request) |  |
| NANO-843 | NANO | SML-455 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/request) |  |
| SML-456 | SMALL | SUB-648 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts (POST /api/v1/alumni/mentorship/request) |  |
| NANO-844 | NANO | SML-456 | FORBIDDEN 403: Cannot request mentorship from oneself | Throws DomainError(FORBIDDEN) "Cannot request mentorship from oneself" -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/alumni-routes.ts | ERR-197 |


## api/analytics (MOD-094)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/analytics in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 2, MINOR 3, SUB 13, SMALL 11, TINY 4, NANO 14. **Status:** IMPLEMENTED 45, PARTIALLY_IMPLEMENTED 3. **Verification:** PATH_LEVEL 36, VERIFIED 9.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-027 ephemeral: state held in process memory, lost on restart; MIN-027 no first-party web caller found; MIN-170 ephemeral: state held in process memory, lost on restart; MIN-170 no first-party web caller found; MIN-028 ephemeral: state held in process memory, lost on restart; MIN-028 no first-party web caller found.

### Module map (to minor features)

```mermaid
mindmap
  root((api/analytics))
    FEAT_149[FEAT-149 api/analytics/events]
      MIN_027[MIN-027 Read analytics/events]
      MIN_170[MIN-170 Submit analytics/events]
    FEAT_150[FEAT-150 api/analytics/kpis]
      MIN_028[MIN-028 Read analytics/kpis]
```

### FEAT-149 api/analytics/events

api/analytics/events

```mermaid
mindmap
  root((api/analytics/events))
    MIN_027[MIN-027 Read analytics/events]
      SUB_096[SUB-096 Access control]
        NANO_110[NANO-110 Requires a signed-in session]
      SUB_097[SUB-097 Business rules]
        SML_064[SML-064 Rule assertPlatformAdmin]
      SUB_098[SUB-098 Persistence - PARTIAL]
      SUB_099[SUB-099 Responses]
        SML_065[SML-065 Success responses]
          NANO_111[NANO-111 HTTP 200]
    MIN_170[MIN-170 Submit analytics/events]
      SUB_649[SUB-649 Access control]
        NANO_845[NANO-845 Requires a signed-in session]
      SUB_650[SUB-650 Request validation]
        SML_457[SML-457 RecordAnalyticsEventBatchInputSchema]
          TNY_138[TNY-138 Field events]
            NANO_846[NANO-846 events: list of RecordAnalyticsEventInputSchema]
            NANO_847[NANO-847 events: minimum 1 items]
            NANO_848[NANO-848 events: maximum 100 items]
        SML_458[SML-458 RecordAnalyticsEventInputSchema]
          TNY_139[TNY-139 Field eventType]
            NANO_849[NANO-849 eventType: minimum 2 characters]
            NANO_850[NANO-850 eventType: maximum 100 characters]
          TNY_140[TNY-140 Field anonymousId]
            NANO_851[NANO-851 anonymousId: maximum 100 characters]
            NANO_852[NANO-852 anonymousId: optional]
          TNY_141[TNY-141 Field metadata]
            NANO_853[NANO-853 metadata: default]
      SUB_651[SUB-651 Business rules]
        SML_459[SML-459 Rule appendBounded]
        SML_460[SML-460 Rule telemetryConsentFrom]
        SML_461[SML-461 Rule recordAnalyticsEvent]
      SUB_652[SUB-652 Persistence - PARTIAL]
      SUB_653[SUB-653 Responses]
        SML_462[SML-462 Success responses]
          NANO_854[NANO-854 HTTP 201]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-149 | MAJOR | MOD-094 | api/analytics/events |  | IMPLEMENTED |  | apps/api/src/analytics-routes.ts |  |
| MIN-027 | MINOR | FEAT-149 | Read analytics/events | GET /api/v1/analytics/events for any signed-in session; calls assertPlatformAdmin; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/events) | API-269, TEST-086, TEST-101, TEST-145, TEST-167 |
| SUB-096 | SUB | MIN-027 | Access control | Who may call GET /api/v1/analytics/events: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/events) |  |
| NANO-110 | NANO | SUB-096 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/events) | ROLE-001 |
| SUB-097 | SUB | MIN-027 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/events) |  |
| SML-064 | SMALL | SUB-097 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SUB-098 | SUB | MIN-027 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/events) |  |
| SUB-099 | SUB | MIN-027 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/events) |  |
| SML-065 | SMALL | SUB-099 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/events) |  |
| NANO-111 | NANO | SML-065 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/events) |  |
| MIN-170 | MINOR | FEAT-149 | Submit analytics/events | POST /api/v1/analytics/events for any signed-in session; validates RecordAnalyticsEventBatchInputSchema, RecordAnalyticsEventInputSchema; calls appendBounded, telemetryConsentFrom, recordAnalyticsEvent; ephemeral (process memory); responds 201. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/analytics-routes.ts (POST /api/v1/analytics/events) | API-268, TEST-086, TEST-101, TEST-145, TEST-148, TEST-167 |
| SUB-649 | SUB | MIN-170 | Access control | Who may call POST /api/v1/analytics/events: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (POST /api/v1/analytics/events) |  |
| NANO-845 | NANO | SUB-649 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (POST /api/v1/analytics/events) | ROLE-001 |
| SUB-650 | SUB | MIN-170 | Request validation | The request is parsed with RecordAnalyticsEventBatchInputSchema, RecordAnalyticsEventInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (POST /api/v1/analytics/events) |  |
| SML-457 | SMALL | SUB-650 | RecordAnalyticsEventBatchInputSchema | RecordAnalyticsEventBatchInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventBatchInputSchema) | SCH-075 |
| TNY-138 | TINY | SML-457 | Field events | events (array, required): list of RecordAnalyticsEventInputSchema; minimum 1 items; maximum 100 items | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventBatchInputSchema.events) |  |
| NANO-846 | NANO | TNY-138 | events: list of RecordAnalyticsEventInputSchema | events list of RecordAnalyticsEventInputSchema. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventBatchInputSchema.events) |  |
| NANO-847 | NANO | TNY-138 | events: minimum 1 items | events minimum 1 items. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventBatchInputSchema.events) |  |
| NANO-848 | NANO | TNY-138 | events: maximum 100 items | events maximum 100 items. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventBatchInputSchema.events) |  |
| SML-458 | SMALL | SUB-650 | RecordAnalyticsEventInputSchema | RecordAnalyticsEventInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventInputSchema) | SCH-074 |
| TNY-139 | TINY | SML-458 | Field eventType | eventType (string, required): minimum 2 characters; maximum 100 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventInputSchema.eventType) |  |
| NANO-849 | NANO | TNY-139 | eventType: minimum 2 characters | eventType minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventInputSchema.eventType) |  |
| NANO-850 | NANO | TNY-139 | eventType: maximum 100 characters | eventType maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventInputSchema.eventType) |  |
| TNY-140 | TINY | SML-458 | Field anonymousId | anonymousId (string, optional): maximum 100 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventInputSchema.anonymousId) |  |
| NANO-851 | NANO | TNY-140 | anonymousId: maximum 100 characters | anonymousId maximum 100 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventInputSchema.anonymousId) |  |
| NANO-852 | NANO | TNY-140 | anonymousId: optional | anonymousId optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventInputSchema.anonymousId) |  |
| TNY-141 | TINY | SML-458 | Field metadata | metadata (record, optional): default {} | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventInputSchema.metadata) |  |
| NANO-853 | NANO | TNY-141 | metadata: default {} | metadata default {}. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RecordAnalyticsEventInputSchema.metadata) |  |
| SUB-651 | SUB | MIN-170 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (POST /api/v1/analytics/events) |  |
| SML-459 | SMALL | SUB-651 | Rule appendBounded | Calls appendBounded (packages/domain/src/analytics.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/analytics.ts (appendBounded) | RULE-029 |
| SML-460 | SMALL | SUB-651 | Rule telemetryConsentFrom | Calls telemetryConsentFrom (packages/domain/src/analytics.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/analytics.ts (telemetryConsentFrom) | RULE-030 |
| SML-461 | SMALL | SUB-651 | Rule recordAnalyticsEvent | Calls recordAnalyticsEvent (packages/domain/src/analytics.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/analytics.ts (recordAnalyticsEvent) | RULE-031 |
| SUB-652 | SUB | MIN-170 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (POST /api/v1/analytics/events) |  |
| SUB-653 | SUB | MIN-170 | Responses | Success 201; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (POST /api/v1/analytics/events) |  |
| SML-462 | SMALL | SUB-653 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (POST /api/v1/analytics/events) |  |
| NANO-854 | NANO | SML-462 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (POST /api/v1/analytics/events) |  |

### FEAT-150 api/analytics/kpis

api/analytics/kpis

```mermaid
mindmap
  root((api/analytics/kpis))
    MIN_028[MIN-028 Read analytics/kpis]
      SUB_100[SUB-100 Access control]
        NANO_112[NANO-112 Requires a signed-in session]
      SUB_101[SUB-101 Business rules]
        SML_066[SML-066 Rule assertPlatformAdmin]
        SML_067[SML-067 Rule computeKPIs]
      SUB_102[SUB-102 Persistence - PARTIAL]
      SUB_103[SUB-103 Responses]
        SML_068[SML-068 Success responses]
          NANO_113[NANO-113 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-150 | MAJOR | MOD-094 | api/analytics/kpis |  | IMPLEMENTED |  | apps/api/src/analytics-routes.ts |  |
| MIN-028 | MINOR | FEAT-150 | Read analytics/kpis | GET /api/v1/analytics/kpis for any signed-in session; calls assertPlatformAdmin, computeKPIs; ephemeral (process memory); responds 200. Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/kpis) | API-270, TEST-086, TEST-167 |
| SUB-100 | SUB | MIN-028 | Access control | Who may call GET /api/v1/analytics/kpis: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/kpis) |  |
| NANO-112 | NANO | SUB-100 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/kpis) | ROLE-001 |
| SUB-101 | SUB | MIN-028 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/kpis) |  |
| SML-066 | SMALL | SUB-101 | Rule assertPlatformAdmin | Calls assertPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (assertPlatformAdmin) | RULE-005 |
| SML-067 | SMALL | SUB-101 | Rule computeKPIs | Calls computeKPIs (packages/domain/src/analytics.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/analytics.ts (computeKPIs) | RULE-032 |
| SUB-102 | SUB | MIN-028 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/kpis) |  |
| SUB-103 | SUB | MIN-028 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/kpis) |  |
| SML-068 | SMALL | SUB-103 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/kpis) |  |
| NANO-113 | NANO | SML-068 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/analytics-routes.ts (GET /api/v1/analytics/kpis) |  |


## api/applications (MOD-063)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/applications in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 5, MINOR 7, SUB 32, SMALL 34, TINY 11, NANO 45. **Status:** IMPLEMENTED 130, PARTIALLY_IMPLEMENTED 5. **Verification:** PATH_LEVEL 107, UNKNOWN 2, VERIFIED 20.

**User roles that reach it:** authenticated.

**Known gaps:** MIN-029 no first-party web caller found; MIN-031 no first-party web caller found; MIN-030 ephemeral: state held in process memory, lost on restart; MIN-030 no first-party web caller found; MIN-171 ephemeral: state held in process memory, lost on restart; MIN-171 no first-party web caller found; MIN-172 ephemeral: state held in process memory, lost on restart; MIN-172 no first-party web caller found.

**Called from (web screens and components):** FEAT-158 Screen /applications, FEAT-162 Screen /dashboard, FEAT-165 Screen /hiring/jobs/:id, FEAT-166 Screen /jobs, FEAT-167 Screen /jobs/:id

### Module map (to minor features)

```mermaid
mindmap
  root((api/applications))
    FEAT_036[FEAT-036 api/applications]
      MIN_029[MIN-029 Read applications/:id]
    FEAT_148[FEAT-148 api/applications/drafts]
      MIN_031[MIN-031 Read applications/drafts]
    FEAT_039[FEAT-039 api/applications/feedback]
      MIN_030[MIN-030 Read applications/:id/feedback]
      MIN_171[MIN-171 Submit applications/:id/feedback]
      MIN_172[MIN-172 Submit applications/:id/feedback/request]
    FEAT_035[FEAT-035 api/applications/my]
      MIN_032[MIN-032 Read applications/my]
    FEAT_038[FEAT-038 api/applications/transition]
      MIN_173[MIN-173 Submit applications/:id/transition]
```

### FEAT-036 api/applications

api/applications

```mermaid
mindmap
  root((api/applications))
    MIN_029[MIN-029 Read applications/:id]
      SUB_104[SUB-104 Access control]
        NANO_114[NANO-114 Requires a signed-in session]
      SUB_105[SUB-105 Business rules]
        SML_069[SML-069 Rule applicationForCandidate]
        SML_1087[SML-1087 Rule isPlatformAdmin]
      SUB_106[SUB-106 Persistence]
      SUB_107[SUB-107 Responses]
        SML_070[SML-070 Success responses]
          NANO_116[NANO-116 HTTP 200]
        SML_071[SML-071 Failure branches]
          NANO_117[NANO-117 NOT_FOUND 404: Application id not found.]
          NANO_118[NANO-118 FORBIDDEN 403: Access to application is restricted.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-036 | MAJOR | MOD-063 | api/applications |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-029 | MINOR | FEAT-036 | Read applications/:id | GET /api/v1/applications/:id for any signed-in session; calls applicationForCandidate, isPlatformAdmin; durable (PostgreSQL); responds 200; 2 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/applications/:id) | API-049, TEST-088, TEST-097, TEST-120, TEST-137, TEST-142 ... |
| SUB-104 | SUB | MIN-029 | Access control | Who may call GET /api/v1/applications/:id: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/:id) |  |
| NANO-114 | NANO | SUB-104 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/:id) | ROLE-001 |
| SUB-105 | SUB | MIN-029 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/:id) |  |
| SML-069 | SMALL | SUB-105 | Rule applicationForCandidate | Calls applicationForCandidate (packages/domain/src/applications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/applications.ts (applicationForCandidate) | RULE-043 |
| SML-1087 | SMALL | SUB-105 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-106 | SUB | MIN-029 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/:id) |  |
| SUB-107 | SUB | MIN-029 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/:id) |  |
| SML-070 | SMALL | SUB-107 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/:id) |  |
| NANO-116 | NANO | SML-070 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/:id) |  |
| SML-071 | SMALL | SUB-107 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/:id) |  |
| NANO-117 | NANO | SML-071 | NOT_FOUND 404: Application ${id} not found. | Throws DomainError(NOT_FOUND) "Application ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-051 |
| NANO-118 | NANO | SML-071 | FORBIDDEN 403: Access to application is restricted. | Throws DomainError(FORBIDDEN) "Access to application is restricted." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-052 |

### FEAT-148 api/applications/drafts

api/applications/drafts

```mermaid
mindmap
  root((api/applications/drafts))
    MIN_031[MIN-031 Read applications/drafts]
      SUB_112[SUB-112 Access control]
        NANO_125[NANO-125 Requires a signed-in session]
      SUB_1305[SUB-1305 Business rules]
        SML_1181[SML-1181 Rule markDraftSubmitted]
      SUB_113[SUB-113 Persistence]
      SUB_114[SUB-114 Responses]
        SML_075[SML-075 Success responses]
          NANO_126[NANO-126 HTTP 200]
        SML_076[SML-076 Failure branches]
          NANO_127[NANO-127 NOT_FOUND 404: Candidate profile not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-148 | MAJOR | MOD-063 | api/applications/drafts |  | IMPLEMENTED |  | apps/api/src/application-draft-routes.ts |  |
| MIN-031 | MINOR | FEAT-148 | Read applications/drafts | GET /api/v1/applications/drafts for any signed-in session; calls markDraftSubmitted; durable (PostgreSQL); responds 200; 1 failure branch(es). Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/application-draft-routes.ts (GET /api/v1/applications/drafts) | API-267, TEST-088, TEST-168, TEST-224 |
| SUB-112 | SUB | MIN-031 | Access control | Who may call GET /api/v1/applications/drafts: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/applications/drafts) |  |
| NANO-125 | NANO | SUB-112 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/applications/drafts) | ROLE-001 |
| SUB-1305 | SUB | MIN-031 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/applications/drafts) |  |
| SML-1181 | SMALL | SUB-1305 | Rule markDraftSubmitted | Calls markDraftSubmitted (packages/domain/src/application-drafts.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/application-drafts.ts (markDraftSubmitted) | RULE-035 |
| SUB-113 | SUB | MIN-031 | Persistence | Durable: writes go through the PostgreSQL store; store calls applicationDrafts.get, applicationDrafts.listActive, applicationDrafts.markSubmitted. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/applications/drafts) |  |
| SUB-114 | SUB | MIN-031 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/applications/drafts) |  |
| SML-075 | SMALL | SUB-114 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/applications/drafts) |  |
| NANO-126 | NANO | SML-075 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/applications/drafts) |  |
| SML-076 | SMALL | SUB-114 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts (GET /api/v1/applications/drafts) |  |
| NANO-127 | NANO | SML-076 | NOT_FOUND 404: Candidate profile not found. | Throws DomainError(NOT_FOUND) "Candidate profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-draft-routes.ts | ERR-158 |

### FEAT-039 api/applications/feedback

api/applications/feedback

```mermaid
mindmap
  root((api/applications/feedback))
    MIN_030[MIN-030 Read applications/:id/feedback]
      SUB_108[SUB-108 Access control]
        NANO_119[NANO-119 Requires a signed-in session]
      SUB_109[SUB-109 Business rules]
        SML_072[SML-072 Rule markFeedbackViewed]
        SML_1088[SML-1088 Rule isPlatformAdmin]
      SUB_110[SUB-110 Persistence - PARTIAL]
      SUB_111[SUB-111 Responses]
        SML_073[SML-073 Success responses]
          NANO_121[NANO-121 HTTP 200]
        SML_074[SML-074 Failure branches]
          NANO_122[NANO-122 NOT_FOUND 404: Application with ID id not found.]
          NANO_123[NANO-123 NOT_FOUND 404: No feedback recorded for application...]
          NANO_124[NANO-124 FORBIDDEN 403: Application feedback is private and v...]
    MIN_171[MIN-171 Submit applications/:id/feedback]
      SUB_654[SUB-654 Access control]
        NANO_855[NANO-855 Requires a signed-in session]
      SUB_655[SUB-655 Request validation]
        SML_463[SML-463 CreateApplicationFeedbackInputSchema]
          TNY_142[TNY-142 Field reasonCategory]
            NANO_857[NANO-857 reasonCategory: one of: skills_gap, experience_gap,...]
          TNY_143[TNY-143 Field stage]
            NANO_858[NANO-858 stage: minimum 2 characters]
            NANO_859[NANO-859 stage: maximum 50 characters]
            NANO_860[NANO-860 stage: default screening]
          TNY_144[TNY-144 Field strengths]
            NANO_861[NANO-861 strengths: minimum 5 characters]
            NANO_862[NANO-862 strengths: maximum 3000 characters]
          TNY_145[TNY-145 Field areasForImprovement]
            NANO_863[NANO-863 areasForImprovement: minimum 5 characters]
            NANO_864[NANO-864 areasForImprovement: maximum 3000 characters]
          TNY_146[TNY-146 Field actionableAdvice]
            NANO_865[NANO-865 actionableAdvice: minimum 5 characters]
            NANO_866[NANO-866 actionableAdvice: maximum 3000 characters]
          TNY_147[TNY-147 Field suggestedSkillIds]
            NANO_867[NANO-867 suggestedSkillIds: list of string]
            NANO_868[NANO-868 suggestedSkillIds: default]
          TNY_148[TNY-148 Field isAiAssisted]
            NANO_869[NANO-869 isAiAssisted: default false]
          TNY_149[TNY-149 Field humanReviewed]
            NANO_870[NANO-870 humanReviewed: default true]
      SUB_656[SUB-656 Business rules]
        SML_464[SML-464 Rule createApplicationFeedback]
        SML_1115[SML-1115 Rule isPlatformAdmin]
      SUB_657[SUB-657 Persistence - PARTIAL]
      SUB_658[SUB-658 Background work]
        SML_465[SML-465 Enqueue application.feedback_delivered - PARTIAL]
      SUB_659[SUB-659 Responses]
        SML_466[SML-466 Success responses]
          NANO_871[NANO-871 HTTP 201]
        SML_467[SML-467 Failure branches]
          NANO_872[NANO-872 NOT_FOUND 404: Application with ID id not found.]
          NANO_873[NANO-873 NOT_FOUND 404: Associated job for application id not...]
          NANO_874[NANO-874 FORBIDDEN 403: Only recruiters of the hiring organiz...]
          NANO_875[NANO-875 VALIDATION_FAILED 422: Skill ID skillId is not a val...]
    MIN_172[MIN-172 Submit applications/:id/feedback/request]
      SUB_660[SUB-660 Access control]
        NANO_876[NANO-876 Requires a signed-in session]
      SUB_661[SUB-661 Business rules]
        SML_468[SML-468 Rule requestApplicationFeedback]
      SUB_662[SUB-662 Persistence - PARTIAL]
      SUB_663[SUB-663 Responses]
        SML_469[SML-469 Success responses]
          NANO_877[NANO-877 HTTP 200]
        SML_470[SML-470 Failure branches]
          NANO_878[NANO-878 NOT_FOUND 404: Application with ID id not found.]
          NANO_879[NANO-879 FORBIDDEN 403: Candidates may only request feedback...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-039 | MAJOR | MOD-063 | api/applications/feedback |  | IMPLEMENTED |  | apps/api/src/application-feedback-routes.ts |  |
| MIN-030 | MINOR | FEAT-039 | Read applications/:id/feedback | GET /api/v1/applications/:id/feedback for any signed-in session; calls markFeedbackViewed, isPlatformAdmin; ephemeral (process memory); responds 200; 3 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/application-feedback-routes.ts (GET /api/v1/applications/:id/feedback) | API-053, TEST-089, TEST-169 |
| SUB-108 | SUB | MIN-030 | Access control | Who may call GET /api/v1/applications/:id/feedback: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/applications/:id/feedback) |  |
| NANO-119 | NANO | SUB-108 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/applications/:id/feedback) | ROLE-001 |
| SUB-109 | SUB | MIN-030 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/applications/:id/feedback) |  |
| SML-072 | SMALL | SUB-109 | Rule markFeedbackViewed | Calls markFeedbackViewed (packages/domain/src/application-feedback.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/application-feedback.ts (markFeedbackViewed) | RULE-038 |
| SML-1088 | SMALL | SUB-109 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-110 | SUB | MIN-030 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/applications/:id/feedback) |  |
| SUB-111 | SUB | MIN-030 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/applications/:id/feedback) |  |
| SML-073 | SMALL | SUB-111 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/applications/:id/feedback) |  |
| NANO-121 | NANO | SML-073 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/applications/:id/feedback) |  |
| SML-074 | SMALL | SUB-111 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (GET /api/v1/applications/:id/feedback) |  |
| NANO-122 | NANO | SML-074 | NOT_FOUND 404: Application with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Application with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts | ERR-054 |
| NANO-123 | NANO | SML-074 | NOT_FOUND 404: No feedback recorded for application ${id}. | Throws DomainError(NOT_FOUND) "No feedback recorded for application ${id}." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts | ERR-057 |
| NANO-124 | NANO | SML-074 | FORBIDDEN 403: Application feedback is private and visible only to the candidate (BR- | Throws DomainError(FORBIDDEN) "Application feedback is private and visible only to the candidate (BR-219)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts | ERR-058 |
| MIN-171 | MINOR | FEAT-039 | Submit applications/:id/feedback | POST /api/v1/applications/:id/feedback for any signed-in session; validates CreateApplicationFeedbackInputSchema; calls createApplicationFeedback, isPlatformAdmin; ephemeral (process memory); responds 201; 4 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback) | API-052, TEST-089, TEST-169 |
| SUB-654 | SUB | MIN-171 | Access control | Who may call POST /api/v1/applications/:id/feedback: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback) |  |
| NANO-855 | NANO | SUB-654 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback) | ROLE-001 |
| SUB-655 | SUB | MIN-171 | Request validation | The request is parsed with CreateApplicationFeedbackInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback) |  |
| SML-463 | SMALL | SUB-655 | CreateApplicationFeedbackInputSchema | CreateApplicationFeedbackInputSchema: 8 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema) | SCH-084 |
| TNY-142 | TINY | SML-463 | Field reasonCategory | reasonCategory (enum, required): one of: skills_gap, experience_gap, culture_fit, overqualified, position_filled, compensation_mismatch, other | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.reasonCategory) |  |
| NANO-857 | NANO | TNY-142 | reasonCategory: one of: skills_gap, experience_gap, culture_fit, overqualified, position_filled, compensation_mismatch, other | reasonCategory one of: skills_gap, experience_gap, culture_fit, overqualified, position_filled, compensation_mismatch, other. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.reasonCategory) |  |
| TNY-143 | TINY | SML-463 | Field stage | stage (string, optional): minimum 2 characters; maximum 50 characters; default 'screening' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.stage) |  |
| NANO-858 | NANO | TNY-143 | stage: minimum 2 characters | stage minimum 2 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.stage) |  |
| NANO-859 | NANO | TNY-143 | stage: maximum 50 characters | stage maximum 50 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.stage) |  |
| NANO-860 | NANO | TNY-143 | stage: default 'screening' | stage default 'screening'; message "screening". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.stage) |  |
| TNY-144 | TINY | SML-463 | Field strengths | strengths (string, required): minimum 5 characters; maximum 3000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.strengths) |  |
| NANO-861 | NANO | TNY-144 | strengths: minimum 5 characters | strengths minimum 5 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.strengths) |  |
| NANO-862 | NANO | TNY-144 | strengths: maximum 3000 characters | strengths maximum 3000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.strengths) |  |
| TNY-145 | TINY | SML-463 | Field areasForImprovement | areasForImprovement (string, required): minimum 5 characters; maximum 3000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.areasForImprovement) |  |
| NANO-863 | NANO | TNY-145 | areasForImprovement: minimum 5 characters | areasForImprovement minimum 5 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.areasForImprovement) |  |
| NANO-864 | NANO | TNY-145 | areasForImprovement: maximum 3000 characters | areasForImprovement maximum 3000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.areasForImprovement) |  |
| TNY-146 | TINY | SML-463 | Field actionableAdvice | actionableAdvice (string, required): minimum 5 characters; maximum 3000 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.actionableAdvice) |  |
| NANO-865 | NANO | TNY-146 | actionableAdvice: minimum 5 characters | actionableAdvice minimum 5 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.actionableAdvice) |  |
| NANO-866 | NANO | TNY-146 | actionableAdvice: maximum 3000 characters | actionableAdvice maximum 3000 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.actionableAdvice) |  |
| TNY-147 | TINY | SML-463 | Field suggestedSkillIds | suggestedSkillIds (array, optional): list of string; default [] | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.suggestedSkillIds) |  |
| NANO-867 | NANO | TNY-147 | suggestedSkillIds: list of string | suggestedSkillIds list of string. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.suggestedSkillIds) |  |
| NANO-868 | NANO | TNY-147 | suggestedSkillIds: default [] | suggestedSkillIds default []. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.suggestedSkillIds) |  |
| TNY-148 | TINY | SML-463 | Field isAiAssisted | isAiAssisted (boolean, optional): default false | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.isAiAssisted) |  |
| NANO-869 | NANO | TNY-148 | isAiAssisted: default false | isAiAssisted default false. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.isAiAssisted) |  |
| TNY-149 | TINY | SML-463 | Field humanReviewed | humanReviewed (boolean, optional): default true | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.humanReviewed) |  |
| NANO-870 | NANO | TNY-149 | humanReviewed: default true | humanReviewed default true. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (CreateApplicationFeedbackInputSchema.humanReviewed) |  |
| SUB-656 | SUB | MIN-171 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback) |  |
| SML-464 | SMALL | SUB-656 | Rule createApplicationFeedback | Calls createApplicationFeedback (packages/domain/src/application-feedback.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/application-feedback.ts (createApplicationFeedback) | RULE-036 |
| SML-1115 | SMALL | SUB-656 | Rule isPlatformAdmin | Calls isPlatformAdmin (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (isPlatformAdmin) | RULE-319 |
| SUB-657 | SUB | MIN-171 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback) |  |
| SUB-658 | SUB | MIN-171 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback) |  |
| SML-465 | SMALL | SUB-658 | Enqueue application.feedback_delivered | Dispatches job:application.feedback_delivered; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-006 |
| SUB-659 | SUB | MIN-171 | Responses | Success 201; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback) |  |
| SML-466 | SMALL | SUB-659 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback) |  |
| NANO-871 | NANO | SML-466 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback) |  |
| SML-467 | SMALL | SUB-659 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback) |  |
| NANO-872 | NANO | SML-467 | NOT_FOUND 404: Application with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Application with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts | ERR-054 |
| NANO-873 | NANO | SML-467 | NOT_FOUND 404: Associated job for application ${id} not found. | Throws DomainError(NOT_FOUND) "Associated job for application ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts | ERR-055 |
| NANO-874 | NANO | SML-467 | FORBIDDEN 403: Only recruiters of the hiring organization can provide feedback (BR-12 | Throws DomainError(FORBIDDEN) "Only recruiters of the hiring organization can provide feedback (BR-12)." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts | ERR-056 |
| NANO-875 | NANO | SML-467 | VALIDATION_FAILED 422: Skill ID ${skillId} is not a valid canonical skill (BR-144). | Throws DomainError(VALIDATION_FAILED) "Skill ID ${skillId} is not a valid canonical skill (BR-144)." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts | ERR-039 |
| MIN-172 | MINOR | FEAT-039 | Submit applications/:id/feedback/request | POST /api/v1/applications/:id/feedback/request for any signed-in session; calls requestApplicationFeedback; ephemeral (process memory); responds 200; 2 failure branch(es). Gaps: ephemeral: state held in process memory, lost on restart; no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback/request) | API-054, TEST-089, TEST-169 |
| SUB-660 | SUB | MIN-172 | Access control | Who may call POST /api/v1/applications/:id/feedback/request: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback/request) |  |
| NANO-876 | NANO | SUB-660 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback/request) | ROLE-001 |
| SUB-661 | SUB | MIN-172 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback/request) |  |
| SML-468 | SMALL | SUB-661 | Rule requestApplicationFeedback | Calls requestApplicationFeedback (packages/domain/src/application-feedback.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/application-feedback.ts (requestApplicationFeedback) | RULE-037 |
| SUB-662 | SUB | MIN-172 | Persistence | Ephemeral: state lives in API process memory and is lost on restart. | PARTIALLY_IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback/request) |  |
| SUB-663 | SUB | MIN-172 | Responses | Success 200; 2 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback/request) |  |
| SML-469 | SMALL | SUB-663 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback/request) |  |
| NANO-877 | NANO | SML-469 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback/request) |  |
| SML-470 | SMALL | SUB-663 | Failure branches | 2 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts (POST /api/v1/applications/:id/feedback/request) |  |
| NANO-878 | NANO | SML-470 | NOT_FOUND 404: Application with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Application with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts | ERR-054 |
| NANO-879 | NANO | SML-470 | FORBIDDEN 403: Candidates may only request feedback for their own applications. | Throws DomainError(FORBIDDEN) "Candidates may only request feedback for their own applications." -> HTTP 403. | IMPLEMENTED | PATH_LEVEL | apps/api/src/application-feedback-routes.ts | ERR-059 |

### FEAT-035 api/applications/my

api/applications/my

```mermaid
mindmap
  root((api/applications/my))
    MIN_032[MIN-032 Read applications/my]
      SUB_115[SUB-115 Access control]
        NANO_128[NANO-128 Requires a signed-in session]
      SUB_116[SUB-116 Business rules]
        SML_077[SML-077 Rule applicationForCandidate]
      SUB_117[SUB-117 Persistence]
      SUB_118[SUB-118 Responses]
        SML_078[SML-078 Success responses]
          NANO_129[NANO-129 HTTP 200]
        SML_079[SML-079 Failure branches]
          NANO_130[NANO-130 NOT_FOUND 404: Profile not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-035 | MAJOR | MOD-063 | api/applications/my |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-032 | MINOR | FEAT-035 | Read applications/my | GET /api/v1/applications/my for any signed-in session; calls applicationForCandidate; durable (PostgreSQL); responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/applications/my) | API-048, TEST-097, TEST-151, TEST-187, TEST-194, TEST-256 |
| SUB-115 | SUB | MIN-032 | Access control | Who may call GET /api/v1/applications/my: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/my) |  |
| NANO-128 | NANO | SUB-115 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/my) | ROLE-001 |
| SUB-116 | SUB | MIN-032 | Business rules | Domain functions from packages/domain called by the handler (1). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/my) |  |
| SML-077 | SMALL | SUB-116 | Rule applicationForCandidate | Calls applicationForCandidate (packages/domain/src/applications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/applications.ts (applicationForCandidate) | RULE-043 |
| SUB-117 | SUB | MIN-032 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/my) |  |
| SUB-118 | SUB | MIN-032 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/my) |  |
| SML-078 | SMALL | SUB-118 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/my) |  |
| NANO-129 | NANO | SML-078 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/my) |  |
| SML-079 | SMALL | SUB-118 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/applications/my) |  |
| NANO-130 | NANO | SML-079 | NOT_FOUND 404: Profile not found. | Throws DomainError(NOT_FOUND) "Profile not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-015 |

### FEAT-038 api/applications/transition

api/applications/transition

```mermaid
mindmap
  root((api/applications/transition))
    MIN_173[MIN-173 Submit applications/:id/transition]
      SUB_664[SUB-664 Access control]
        NANO_880[NANO-880 Requires a signed-in session]
      SUB_665[SUB-665 Request validation]
        SML_471[SML-471 TransitionApplicationInputSchema]
          TNY_150[TNY-150 Field applicationId]
          TNY_151[TNY-151 Field targetState]
            NANO_882[NANO-882 targetState: one of: draft, submitted, in_review, sh...]
          TNY_152[TNY-152 Field reason]
            NANO_883[NANO-883 reason: maximum 500 characters]
            NANO_884[NANO-884 reason: optional]
      SUB_666[SUB-666 Business rules]
        SML_472[SML-472 Rule transitionApplicationState]
        SML_473[SML-473 Rule candidateApplicationUpdate]
        SML_1146[SML-1146 Rule applicationMoveAudit]
        SML_1147[SML-1147 Rule hiringTeamApplicationUpdate]
      SUB_667[SUB-667 Persistence]
        SML_474[SML-474 Writes job_applications]
        SML_475[SML-475 Writes application_evidence]
        SML_476[SML-476 Writes notifications]
      SUB_668[SUB-668 Background work]
        SML_477[SML-477 Enqueue application.status_changed - PARTIAL]
      SUB_669[SUB-669 Responses]
        SML_478[SML-478 Success responses]
          NANO_885[NANO-885 HTTP 200]
        SML_479[SML-479 Failure branches]
          NANO_886[NANO-886 NOT_FOUND 404: Application with ID id not found.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-038 | MAJOR | MOD-063 | api/applications/transition |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-173 | MINOR | FEAT-038 | Submit applications/:id/transition | POST /api/v1/applications/:id/transition for any signed-in session; validates TransitionApplicationInputSchema; calls transitionApplicationState, candidateApplicationUpdate, applicationMoveAudit, hiringTeamApplicationUpdate; durable (PostgreSQL); writes job_applications, application_evidence, notifications; responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/applications/:id/transition) | API-051, TEST-097, TEST-109, TEST-137, TEST-142, TEST-150 ... |
| SUB-664 | SUB | MIN-173 | Access control | Who may call POST /api/v1/applications/:id/transition: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/applications/:id/transition) |  |
| NANO-880 | NANO | SUB-664 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/applications/:id/transition) | ROLE-001 |
| SUB-665 | SUB | MIN-173 | Request validation | The request is parsed with TransitionApplicationInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/applications/:id/transition) |  |
| SML-471 | SMALL | SUB-665 | TransitionApplicationInputSchema | TransitionApplicationInputSchema: 3 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TransitionApplicationInputSchema) | SCH-019 |
| TNY-150 | TINY | SML-471 | Field applicationId | applicationId (guid, required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TransitionApplicationInputSchema.applicationId) |  |
| TNY-151 | TINY | SML-471 | Field targetState | targetState (enum, required): one of: draft, submitted, in_review, shortlisted, interviewing, offered, hired, rejected, withdrawn | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TransitionApplicationInputSchema.targetState) |  |
| NANO-882 | NANO | TNY-151 | targetState: one of: draft, submitted, in_review, shortlisted, interviewing, offered, hired, rejected, withdrawn | targetState one of: draft, submitted, in_review, shortlisted, interviewing, offered, hired, rejected, withdrawn. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TransitionApplicationInputSchema.targetState) |  |
| TNY-152 | TINY | SML-471 | Field reason | reason (string, optional): maximum 500 characters; optional | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TransitionApplicationInputSchema.reason) |  |
| NANO-883 | NANO | TNY-152 | reason: maximum 500 characters | reason maximum 500 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TransitionApplicationInputSchema.reason) |  |
| NANO-884 | NANO | TNY-152 | reason: optional | reason optional. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (TransitionApplicationInputSchema.reason) |  |
| SUB-666 | SUB | MIN-173 | Business rules | Domain functions from packages/domain called by the handler (4). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/applications/:id/transition) |  |
| SML-472 | SMALL | SUB-666 | Rule transitionApplicationState | Calls transitionApplicationState (packages/domain/src/applications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/applications.ts (transitionApplicationState) | RULE-042 |
| SML-473 | SMALL | SUB-666 | Rule candidateApplicationUpdate | Calls candidateApplicationUpdate (packages/domain/src/notifications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/notifications.ts (candidateApplicationUpdate) | RULE-165 |
| SML-1146 | SMALL | SUB-666 | Rule applicationMoveAudit | Calls applicationMoveAudit (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (applicationMoveAudit) | RULE-328 |
| SML-1147 | SMALL | SUB-666 | Rule hiringTeamApplicationUpdate | Calls hiringTeamApplicationUpdate (packages/domain/src/notifications.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/notifications.ts (hiringTeamApplicationUpdate) | RULE-331 |
| SUB-667 | SUB | MIN-173 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/applications/:id/transition) |  |
| SML-474 | SMALL | SUB-667 | Writes job_applications | Writes table job_applications (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (job_applications) | DB-007 |
| SML-475 | SMALL | SUB-667 | Writes application_evidence | Writes table application_evidence (00003_jobs_applications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00003_jobs_applications_schema.sql (application_evidence) | DB-014 |
| SML-476 | SMALL | SUB-667 | Writes notifications | Writes table notifications (00007_notifications_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00007_notifications_schema.sql (notifications) | DB-029 |
| SUB-668 | SUB | MIN-173 | Background work | Enqueues 1 background job kind(s) in background_jobs for apps/worker. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/applications/:id/transition) |  |
| SML-477 | SMALL | SUB-668 | Enqueue application.status_changed | Dispatches job:application.status_changed; worker handler: recordEvent (no-op: marks the event recorded). | PARTIALLY_IMPLEMENTED | UNKNOWN | packages/domain/src/background-jobs.ts (DISPATCH_EVENT_KINDS) | SVC-007 |
| SUB-669 | SUB | MIN-173 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/applications/:id/transition) |  |
| SML-478 | SMALL | SUB-669 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/applications/:id/transition) |  |
| NANO-885 | NANO | SML-478 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/applications/:id/transition) |  |
| SML-479 | SMALL | SUB-669 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/applications/:id/transition) |  |
| NANO-886 | NANO | SML-479 | NOT_FOUND 404: Application with ID ${id} not found. | Throws DomainError(NOT_FOUND) "Application with ID ${id} not found." -> HTTP 404. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-054 |


## api/auth (MOD-055)

**Application:** apps/api (MOD-001). **Purpose:** API module: routes under /api/v1/auth in apps/api/src (server.ts or a *-routes.ts module).

**Nodes by level:** MODULE 1, MAJOR 7, MINOR 8, SUB 35, SMALL 47, TINY 11, NANO 42. **Status:** IMPLEMENTED 151. **Verification:** PATH_LEVEL 112, VERIFIED 31.

**User roles that reach it:** anonymous, authenticated.

**Known gaps:** MIN-033 no first-party web caller found; MIN-177 no first-party web caller found.

**Called from (web screens and components):** FEAT-170 Screen /login, FEAT-181 Screen /signup, FEAT-185 Component ChangePasswordForm, FEAT-194 Component SignOutOtherDevices, FEAT-253 Screen /forgot-password, FEAT-256 Screen /reset-password

### Module map (to minor features)

```mermaid
mindmap
  root((api/auth))
    FEAT_005[FEAT-005 api/auth/login]
      MIN_174[MIN-174 Submit auth/login]
    FEAT_006[FEAT-006 api/auth/password]
      MIN_175[MIN-175 Submit auth/password]
    FEAT_242[FEAT-242 api/auth/password-reset]
      MIN_444[MIN-444 Submit auth/password-reset/confirm]
      MIN_445[MIN-445 Submit auth/password-reset/request]
    FEAT_004[FEAT-004 api/auth/register]
      MIN_176[MIN-176 Submit auth/register]
    FEAT_009[FEAT-009 api/auth/session]
      MIN_033[MIN-033 Read auth/session]
    FEAT_007[FEAT-007 api/auth/sign-out]
      MIN_177[MIN-177 Submit auth/sign-out]
    FEAT_008[FEAT-008 api/auth/sign-out-others]
      MIN_178[MIN-178 Submit auth/sign-out-others]
```

### FEAT-005 api/auth/login

api/auth/login

```mermaid
mindmap
  root((api/auth/login))
    MIN_174[MIN-174 Submit auth/login]
      SUB_670[SUB-670 Access control]
        NANO_887[NANO-887 Open to anonymous callers]
      SUB_671[SUB-671 Request validation]
        SML_480[SML-480 LoginInputSchema]
          TNY_153[TNY-153 Field email]
          TNY_154[TNY-154 Field password]
            NANO_888[NANO-888 password: minimum 1 characters]
            NANO_889[NANO-889 password: maximum 1024 characters]
      SUB_672[SUB-672 Business rules]
        SML_481[SML-481 Rule hashPassword]
        SML_482[SML-482 Rule verifyPassword]
        SML_483[SML-483 Rule passwordNeedsRehash]
        SML_484[SML-484 Rule recentLoginFailures]
        SML_485[SML-485 Rule loginFailureDecision]
        SML_486[SML-486 Rule createSessionToken]
      SUB_673[SUB-673 Persistence]
        SML_487[SML-487 Writes users]
      SUB_674[SUB-674 Responses]
        SML_488[SML-488 Success responses]
          NANO_890[NANO-890 HTTP 200]
        SML_489[SML-489 Failure branches]
          NANO_2745[NANO-2745 RATE_LIMIT_EXCEEDED 429: Too many sign-in attempts...]
          NANO_891[NANO-891 RATE_LIMIT_EXCEEDED 429: Too many sign-in attempts f...]
          NANO_892[NANO-892 UNAUTHENTICATED 401: Invalid email or password.]
          NANO_893[NANO-893 UNAUTHENTICATED 401: Invalid email or password.]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-005 | MAJOR | MOD-055 | api/auth/login |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-174 | MINOR | FEAT-005 | Submit auth/login | POST /api/v1/auth/login for anyone (public); validates LoginInputSchema; calls hashPassword, verifyPassword, passwordNeedsRehash, recentLoginFailures ...; durable (PostgreSQL); writes users; responds 200; 4 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/auth/login) | API-006, TEST-087, TEST-090, TEST-102, TEST-114, TEST-130 ... |
| SUB-670 | SUB | MIN-174 | Access control | Who may call POST /api/v1/auth/login: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/login) |  |
| NANO-887 | NANO | SUB-670 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/login) | ROLE-001 |
| SUB-671 | SUB | MIN-174 | Request validation | The request is parsed with LoginInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/login) |  |
| SML-480 | SMALL | SUB-671 | LoginInputSchema | LoginInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (LoginInputSchema) | SCH-005 |
| TNY-153 | TINY | SML-480 | Field email | email (emailAddress(), required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (LoginInputSchema.email) |  |
| TNY-154 | TINY | SML-480 | Field password | password (string, required): minimum 1 characters; maximum 1024 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (LoginInputSchema.password) |  |
| NANO-888 | NANO | TNY-154 | password: minimum 1 characters | password minimum 1 characters; message "Password is required". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (LoginInputSchema.password) |  |
| NANO-889 | NANO | TNY-154 | password: maximum 1024 characters | password maximum 1024 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (LoginInputSchema.password) |  |
| SUB-672 | SUB | MIN-174 | Business rules | Domain functions from packages/domain called by the handler (6). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/login) |  |
| SML-481 | SMALL | SUB-672 | Rule hashPassword | Calls hashPassword (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (hashPassword) | RULE-049 |
| SML-482 | SMALL | SUB-672 | Rule verifyPassword | Calls verifyPassword (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (verifyPassword) | RULE-050 |
| SML-483 | SMALL | SUB-672 | Rule passwordNeedsRehash | Calls passwordNeedsRehash (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (passwordNeedsRehash) | RULE-051 |
| SML-484 | SMALL | SUB-672 | Rule recentLoginFailures | Calls recentLoginFailures (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (recentLoginFailures) | RULE-052 |
| SML-485 | SMALL | SUB-672 | Rule loginFailureDecision | Calls loginFailureDecision (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (loginFailureDecision) | RULE-053 |
| SML-486 | SMALL | SUB-672 | Rule createSessionToken | Calls createSessionToken (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (createSessionToken) | RULE-054 |
| SUB-673 | SUB | MIN-174 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/login) |  |
| SML-487 | SMALL | SUB-673 | Writes users | Writes table users (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (users) | DB-001 |
| SUB-674 | SUB | MIN-174 | Responses | Success 200; 4 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/login) |  |
| SML-488 | SMALL | SUB-674 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/login) |  |
| NANO-890 | NANO | SML-488 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/login) |  |
| SML-489 | SMALL | SUB-674 | Failure branches | 4 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/login) |  |
| NANO-2745 | NANO | SML-489 | RATE_LIMIT_EXCEEDED 429: Too many sign-in attempts from this network. Wait 15 minutes, then try | Throws DomainError(RATE_LIMIT_EXCEEDED) "Too many sign-in attempts from this network. Wait 15 minutes, then try again." -> HTTP 429. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-266 |
| NANO-891 | NANO | SML-489 | RATE_LIMIT_EXCEEDED 429: Too many sign-in attempts for this account. Wait 15 minutes, then try  | Throws DomainError(RATE_LIMIT_EXCEEDED) "Too many sign-in attempts for this account. Wait 15 minutes, then try again." -> HTTP 429. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-009 |
| NANO-892 | NANO | SML-489 | UNAUTHENTICATED 401: Invalid email or password. | Throws DomainError(UNAUTHENTICATED) "Invalid email or password." -> HTTP 401. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-010 |
| NANO-893 | NANO | SML-489 | UNAUTHENTICATED 401: Invalid email or password. | Throws DomainError(UNAUTHENTICATED) "Invalid email or password." -> HTTP 401. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-010 |

### FEAT-006 api/auth/password

api/auth/password

```mermaid
mindmap
  root((api/auth/password))
    MIN_175[MIN-175 Submit auth/password]
      SUB_675[SUB-675 Access control]
        NANO_894[NANO-894 Requires a signed-in session]
        NANO_895[NANO-895 Route-specific rate limit]
      SUB_676[SUB-676 Request validation]
        SML_490[SML-490 ChangePasswordInputSchema]
          TNY_155[TNY-155 Field currentPassword]
            NANO_896[NANO-896 currentPassword: minimum 1 characters]
            NANO_897[NANO-897 currentPassword: maximum 1024 characters]
          TNY_156[TNY-156 Field newPassword]
      SUB_677[SUB-677 Business rules]
        SML_491[SML-491 Rule hashPassword]
        SML_492[SML-492 Rule verifyPassword]
        SML_493[SML-493 Rule createSessionToken]
        SML_494[SML-494 Rule verifySessionToken]
        SML_1148[SML-1148 Rule accountSecurityAudit]
      SUB_678[SUB-678 Persistence]
        SML_495[SML-495 Writes users]
      SUB_679[SUB-679 Responses]
        SML_496[SML-496 Success responses]
          NANO_900[NANO-900 HTTP 200]
        SML_497[SML-497 Failure branches]
          NANO_901[NANO-901 UNAUTHENTICATED 401: Sign in again to change your pa...]
          NANO_902[NANO-902 VALIDATION_FAILED 422: Your current password is not...]
          NANO_903[NANO-903 VALIDATION_FAILED 422: Choose a new password that is...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-006 | MAJOR | MOD-055 | api/auth/password |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-175 | MINOR | FEAT-006 | Submit auth/password | Change password. Requires the current one, ends every other session (tokens issued before the change are refused by resolveSession), and returns a fresh token so this device stays signed in. Throttled like login, per account. POST /api/v1/auth/password for any signed-in session; validates ChangePasswordInputSchema; calls hashPassword, verifyPassword, createSessionToken, verifySessionToken ...; dur | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/auth/password) | API-007, TEST-142, TEST-150, TEST-270, TEST-271 |
| SUB-675 | SUB | MIN-175 | Access control | Who may call POST /api/v1/auth/password: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password) |  |
| NANO-894 | NANO | SUB-675 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password) | ROLE-001 |
| NANO-895 | NANO | SUB-675 | Route-specific rate limit | This route sets its own rate-limit configuration (429 when exceeded). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password) |  |
| SUB-676 | SUB | MIN-175 | Request validation | The request is parsed with ChangePasswordInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password) |  |
| SML-490 | SMALL | SUB-676 | ChangePasswordInputSchema | ChangePasswordInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ChangePasswordInputSchema) | SCH-006 |
| TNY-155 | TINY | SML-490 | Field currentPassword | currentPassword (string, required): minimum 1 characters; maximum 1024 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ChangePasswordInputSchema.currentPassword) |  |
| NANO-896 | NANO | TNY-155 | currentPassword: minimum 1 characters | currentPassword minimum 1 characters; message "Current password is required". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ChangePasswordInputSchema.currentPassword) |  |
| NANO-897 | NANO | TNY-155 | currentPassword: maximum 1024 characters | currentPassword maximum 1024 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ChangePasswordInputSchema.currentPassword) |  |
| TNY-156 | TINY | SML-490 | Field newPassword | newPassword (newPassword(), required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (ChangePasswordInputSchema.newPassword) |  |
| SUB-677 | SUB | MIN-175 | Business rules | Domain functions from packages/domain called by the handler (5). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password) |  |
| SML-491 | SMALL | SUB-677 | Rule hashPassword | Calls hashPassword (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (hashPassword) | RULE-049 |
| SML-492 | SMALL | SUB-677 | Rule verifyPassword | Calls verifyPassword (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (verifyPassword) | RULE-050 |
| SML-493 | SMALL | SUB-677 | Rule createSessionToken | Calls createSessionToken (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (createSessionToken) | RULE-054 |
| SML-494 | SMALL | SUB-677 | Rule verifySessionToken | Calls verifySessionToken (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (verifySessionToken) | RULE-055 |
| SML-1148 | SMALL | SUB-677 | Rule accountSecurityAudit | Calls accountSecurityAudit (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (accountSecurityAudit) | RULE-327 |
| SUB-678 | SUB | MIN-175 | Persistence | Durable: writes go through the PostgreSQL store; store calls passwordResets.invalidateUser. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password) |  |
| SML-495 | SMALL | SUB-678 | Writes users | Writes table users (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (users) | DB-001 |
| SUB-679 | SUB | MIN-175 | Responses | Success 200; 3 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password) |  |
| SML-496 | SMALL | SUB-679 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password) |  |
| NANO-900 | NANO | SML-496 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password) |  |
| SML-497 | SMALL | SUB-679 | Failure branches | 3 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password) |  |
| NANO-901 | NANO | SML-497 | UNAUTHENTICATED 401: Sign in again to change your password. | Throws DomainError(UNAUTHENTICATED) "Sign in again to change your password." -> HTTP 401. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-011 |
| NANO-902 | NANO | SML-497 | VALIDATION_FAILED 422: Your current password is not correct. | Throws DomainError(VALIDATION_FAILED) "Your current password is not correct." -> HTTP 422. | IMPLEMENTED | VERIFIED | apps/api/src/server.ts | ERR-012, TEST-163, TEST-164 |
| NANO-903 | NANO | SML-497 | VALIDATION_FAILED 422: Choose a new password that is different from the current one. | Throws DomainError(VALIDATION_FAILED) "Choose a new password that is different from the current one." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-013 |

### FEAT-242 api/auth/password-reset

api/auth/password-reset

```mermaid
mindmap
  root((api/auth/password-reset))
    MIN_444[MIN-444 Submit auth/password-reset/confirm]
      SUB_1252[SUB-1252 Access control]
        NANO_2614[NANO-2614 Open to anonymous callers]
        NANO_2615[NANO-2615 Route-specific rate limit]
      SUB_1253[SUB-1253 Request validation]
        SML_1034[SML-1034 PasswordResetConfirmInputSchema]
          TNY_828[TNY-828 Field token]
            NANO_2616[NANO-2616 token: minimum 1 characters]
            NANO_2617[NANO-2617 token: maximum 256 characters]
          TNY_829[TNY-829 Field newPassword]
      SUB_1254[SUB-1254 Business rules]
        SML_1035[SML-1035 Rule hashPassword]
        SML_1036[SML-1036 Rule hashPasswordResetToken]
        SML_1037[SML-1037 Rule passwordResetTokenUsable]
        SML_1149[SML-1149 Rule accountSecurityAudit]
      SUB_1255[SUB-1255 Persistence]
        SML_1038[SML-1038 Writes users]
      SUB_1256[SUB-1256 Responses]
        SML_1039[SML-1039 Success responses]
          NANO_2618[NANO-2618 HTTP 200]
        SML_1040[SML-1040 Failure branches]
          NANO_2619[NANO-2619 VALIDATION_FAILED 422: This reset link is not valid...]
    MIN_445[MIN-445 Submit auth/password-reset/request]
      SUB_1257[SUB-1257 Access control]
        NANO_2620[NANO-2620 Open to anonymous callers]
        NANO_2621[NANO-2621 Route-specific rate limit]
      SUB_1258[SUB-1258 Request validation]
        SML_1041[SML-1041 PasswordResetRequestInputSchema]
          TNY_830[TNY-830 Field email]
      SUB_1259[SUB-1259 Business rules]
        SML_1042[SML-1042 Rule issuePasswordResetToken]
        SML_1043[SML-1043 Rule passwordResetSendDecision]
      SUB_1260[SUB-1260 Persistence]
      SUB_1262[SUB-1262 Responses]
        SML_1045[SML-1045 Success responses]
          NANO_2622[NANO-2622 HTTP 202]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-242 | MAJOR | MOD-055 | api/auth/password-reset |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-444 | MINOR | FEAT-242 | Submit auth/password-reset/confirm | POST /api/v1/auth/password-reset/confirm for anyone (public); validates PasswordResetConfirmInputSchema; calls hashPassword, hashPasswordResetToken, passwordResetTokenUsable, accountSecurityAudit; durable (PostgreSQL); writes users; responds 200; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/auth/password-reset/confirm) | API-284, TEST-145, TEST-241, TEST-251, TEST-270 |
| SUB-1252 | SUB | MIN-444 | Access control | Who may call POST /api/v1/auth/password-reset/confirm: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/confirm) |  |
| NANO-2614 | NANO | SUB-1252 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/confirm) | ROLE-001 |
| NANO-2615 | NANO | SUB-1252 | Route-specific rate limit | This route sets its own rate-limit configuration (429 when exceeded). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/confirm) |  |
| SUB-1253 | SUB | MIN-444 | Request validation | The request is parsed with PasswordResetConfirmInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/confirm) |  |
| SML-1034 | SMALL | SUB-1253 | PasswordResetConfirmInputSchema | PasswordResetConfirmInputSchema: 2 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (PasswordResetConfirmInputSchema) | SCH-149 |
| TNY-828 | TINY | SML-1034 | Field token | token (string, required): minimum 1 characters; maximum 256 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (PasswordResetConfirmInputSchema.token) |  |
| NANO-2616 | NANO | TNY-828 | token: minimum 1 characters | token minimum 1 characters; message "Reset link is incomplete". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (PasswordResetConfirmInputSchema.token) |  |
| NANO-2617 | NANO | TNY-828 | token: maximum 256 characters | token maximum 256 characters. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (PasswordResetConfirmInputSchema.token) |  |
| TNY-829 | TINY | SML-1034 | Field newPassword | newPassword (newPassword(), required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (PasswordResetConfirmInputSchema.newPassword) |  |
| SUB-1254 | SUB | MIN-444 | Business rules | Domain functions from packages/domain called by the handler (4). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/confirm) |  |
| SML-1035 | SMALL | SUB-1254 | Rule hashPassword | Calls hashPassword (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (hashPassword) | RULE-049 |
| SML-1036 | SMALL | SUB-1254 | Rule hashPasswordResetToken | Calls hashPasswordResetToken (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (hashPasswordResetToken) | RULE-281 |
| SML-1037 | SMALL | SUB-1254 | Rule passwordResetTokenUsable | Calls passwordResetTokenUsable (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (passwordResetTokenUsable) | RULE-284 |
| SML-1149 | SMALL | SUB-1254 | Rule accountSecurityAudit | Calls accountSecurityAudit (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (accountSecurityAudit) | RULE-327 |
| SUB-1255 | SUB | MIN-444 | Persistence | Durable: writes go through the PostgreSQL store; store calls passwordResets.claim, passwordResets.invalidateUser. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/confirm) |  |
| SML-1038 | SMALL | SUB-1255 | Writes users | Writes table users (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (users) | DB-001 |
| SUB-1256 | SUB | MIN-444 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/confirm) |  |
| SML-1039 | SMALL | SUB-1256 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/confirm) |  |
| NANO-2618 | NANO | SML-1039 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/confirm) |  |
| SML-1040 | SMALL | SUB-1256 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/confirm) |  |
| NANO-2619 | NANO | SML-1040 | VALIDATION_FAILED 422: This reset link is not valid, has expired or was already used. Ask for | Throws DomainError(VALIDATION_FAILED) "This reset link is not valid, has expired or was already used. Ask for a new one." -> HTTP 422. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-257 |
| MIN-445 | MINOR | FEAT-242 | Submit auth/password-reset/request | Password reset (ADR-019). The request answers the same way whether or not an account uses the email, so it cannot be used to find accounts. A reset link carries a random token whose hash alone is stored; it works once and for 30 minutes, and at most PASSWORD_RESET_MAX_PER_HOUR links are sent to one account an hour. Setting the new password ends every session, as a password change does, and does no | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/auth/password-reset/request) | API-283, TEST-145, TEST-241, TEST-251, TEST-270, TEST-279 ... |
| SUB-1257 | SUB | MIN-445 | Access control | Who may call POST /api/v1/auth/password-reset/request: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/request) |  |
| NANO-2620 | NANO | SUB-1257 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/request) | ROLE-001 |
| NANO-2621 | NANO | SUB-1257 | Route-specific rate limit | This route sets its own rate-limit configuration (429 when exceeded). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/request) |  |
| SUB-1258 | SUB | MIN-445 | Request validation | The request is parsed with PasswordResetRequestInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/request) |  |
| SML-1041 | SMALL | SUB-1258 | PasswordResetRequestInputSchema | PasswordResetRequestInputSchema: 1 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (PasswordResetRequestInputSchema) | SCH-148 |
| TNY-830 | TINY | SML-1041 | Field email | email (emailAddress(), required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (PasswordResetRequestInputSchema.email) |  |
| SUB-1259 | SUB | MIN-445 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/request) |  |
| SML-1042 | SMALL | SUB-1259 | Rule issuePasswordResetToken | Calls issuePasswordResetToken (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (issuePasswordResetToken) | RULE-282 |
| SML-1043 | SMALL | SUB-1259 | Rule passwordResetSendDecision | Calls passwordResetSendDecision (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (passwordResetSendDecision) | RULE-283 |
| SUB-1260 | SUB | MIN-445 | Persistence | Durable: writes go through the PostgreSQL store; store calls jobs.enqueue, passwordResets.countSince, passwordResets.create, passwordResets.delete. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/request) |  |
| SUB-1262 | SUB | MIN-445 | Responses | Success 202; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/request) |  |
| SML-1045 | SMALL | SUB-1262 | Success responses | HTTP 202. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/request) |  |
| NANO-2622 | NANO | SML-1045 | HTTP 202 | Replies 202 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/password-reset/request) |  |

### FEAT-004 api/auth/register

api/auth/register

```mermaid
mindmap
  root((api/auth/register))
    MIN_176[MIN-176 Submit auth/register]
      SUB_680[SUB-680 Access control]
        NANO_904[NANO-904 Open to anonymous callers]
      SUB_681[SUB-681 Request validation]
        SML_498[SML-498 RegisterInputSchema]
          TNY_157[TNY-157 Field email]
          TNY_158[TNY-158 Field password]
            NANO_905[NANO-905 password: minimum 8 characters]
            NANO_906[NANO-906 password: maximum 256 characters]
          TNY_159[TNY-159 Field fullName]
            NANO_907[NANO-907 fullName: whitespace trimmed]
            NANO_908[NANO-908 fullName: minimum 2 characters]
            NANO_909[NANO-909 fullName: maximum 120 characters]
          TNY_160[TNY-160 Field role]
            NANO_910[NANO-910 role: one of: candidate, recruiter]
            NANO_911[NANO-911 role: default candidate]
      SUB_682[SUB-682 Business rules]
        SML_499[SML-499 Rule hashPassword]
        SML_500[SML-500 Rule createSessionToken]
        SML_501[SML-501 Rule createProfileEntity]
      SUB_683[SUB-683 Persistence]
        SML_502[SML-502 Writes users]
        SML_503[SML-503 Writes profiles]
      SUB_684[SUB-684 Responses]
        SML_504[SML-504 Success responses]
          NANO_912[NANO-912 HTTP 201]
        SML_505[SML-505 Failure branches]
          NANO_913[NANO-913 CONFLICT 409: An account with this email address alr...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-004 | MAJOR | MOD-055 | api/auth/register |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-176 | MINOR | FEAT-004 | Submit auth/register | POST /api/v1/auth/register for anyone (public); validates RegisterInputSchema; calls hashPassword, createSessionToken, createProfileEntity; durable (PostgreSQL); writes users, profiles; responds 201; 1 failure branch(es). | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/auth/register) | API-005, TEST-082, TEST-083, TEST-084, TEST-085, TEST-086 ... |
| SUB-680 | SUB | MIN-176 | Access control | Who may call POST /api/v1/auth/register: anyone (public). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/register) |  |
| NANO-904 | NANO | SUB-680 | Open to anonymous callers | auth: public. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/register) | ROLE-001 |
| SUB-681 | SUB | MIN-176 | Request validation | The request is parsed with RegisterInputSchema; a failure returns 400 with field details before any business logic runs. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/register) |  |
| SML-498 | SMALL | SUB-681 | RegisterInputSchema | RegisterInputSchema: 4 field(s) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema) | SCH-004 |
| TNY-157 | TINY | SML-498 | Field email | email (emailAddress(), required) | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema.email) |  |
| TNY-158 | TINY | SML-498 | Field password | password (string, required): minimum 8 characters; maximum 256 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema.password) |  |
| NANO-905 | NANO | TNY-158 | password: minimum 8 characters | password minimum 8 characters; message "Password must be at least 8 characters". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema.password) |  |
| NANO-906 | NANO | TNY-158 | password: maximum 256 characters | password maximum 256 characters; message "Password must be at most 256 characters". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema.password) |  |
| TNY-159 | TINY | SML-498 | Field fullName | fullName (string, required): whitespace trimmed; minimum 2 characters; maximum 120 characters | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema.fullName) |  |
| NANO-907 | NANO | TNY-159 | fullName: whitespace trimmed | fullName whitespace trimmed. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema.fullName) |  |
| NANO-908 | NANO | TNY-159 | fullName: minimum 2 characters | fullName minimum 2 characters; message "Full name must be at least 2 characters". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema.fullName) |  |
| NANO-909 | NANO | TNY-159 | fullName: maximum 120 characters | fullName maximum 120 characters; message "Full name must be at most 120 characters". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema.fullName) |  |
| TNY-160 | TINY | SML-498 | Field role | role (enum, optional): one of: candidate, recruiter; default 'candidate' | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema.role) |  |
| NANO-910 | NANO | TNY-160 | role: one of: candidate, recruiter | role one of: candidate, recruiter. | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema.role) |  |
| NANO-911 | NANO | TNY-160 | role: default 'candidate' | role default 'candidate'; message "candidate". | IMPLEMENTED | PATH_LEVEL | packages/contracts/src/index.ts (RegisterInputSchema.role) |  |
| SUB-682 | SUB | MIN-176 | Business rules | Domain functions from packages/domain called by the handler (3). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/register) |  |
| SML-499 | SMALL | SUB-682 | Rule hashPassword | Calls hashPassword (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (hashPassword) | RULE-049 |
| SML-500 | SMALL | SUB-682 | Rule createSessionToken | Calls createSessionToken (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (createSessionToken) | RULE-054 |
| SML-501 | SMALL | SUB-682 | Rule createProfileEntity | Calls createProfileEntity (packages/domain/src/profile.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/profile.ts (createProfileEntity) | RULE-176 |
| SUB-683 | SUB | MIN-176 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/register) |  |
| SML-502 | SMALL | SUB-683 | Writes users | Writes table users (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (users) | DB-001 |
| SML-503 | SMALL | SUB-683 | Writes profiles | Writes table profiles (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (profiles) | DB-002 |
| SUB-684 | SUB | MIN-176 | Responses | Success 201; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/register) |  |
| SML-504 | SMALL | SUB-684 | Success responses | HTTP 201. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/register) |  |
| NANO-912 | NANO | SML-504 | HTTP 201 | Replies 201 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/register) |  |
| SML-505 | SMALL | SUB-684 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/register) |  |
| NANO-913 | NANO | SML-505 | CONFLICT 409: An account with this email address already exists. | Throws DomainError(CONFLICT) "An account with this email address already exists." -> HTTP 409. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-008 |

### FEAT-009 api/auth/session

api/auth/session

```mermaid
mindmap
  root((api/auth/session))
    MIN_033[MIN-033 Read auth/session]
      SUB_119[SUB-119 Access control]
        NANO_131[NANO-131 Requires a signed-in session]
      SUB_120[SUB-120 Persistence]
      SUB_121[SUB-121 Responses]
        SML_080[SML-080 Success responses]
          NANO_132[NANO-132 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-009 | MAJOR | MOD-055 | api/auth/session |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-033 | MINOR | FEAT-009 | Read auth/session | Who am I, according to the server? The web app calls this on load so its idea of the session (roles, account status, profile) comes from the API, not from whatever was left in localStorage. GET /api/v1/auth/session for any signed-in session; durable (PostgreSQL); responds 200. Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (GET /api/v1/auth/session) | API-010, TEST-142, TEST-146, TEST-150, TEST-164, TEST-192 ... |
| SUB-119 | SUB | MIN-033 | Access control | Who may call GET /api/v1/auth/session: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/auth/session) |  |
| NANO-131 | NANO | SUB-119 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/auth/session) | ROLE-001 |
| SUB-120 | SUB | MIN-033 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/auth/session) |  |
| SUB-121 | SUB | MIN-033 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/auth/session) |  |
| SML-080 | SMALL | SUB-121 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/auth/session) |  |
| NANO-132 | NANO | SML-080 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (GET /api/v1/auth/session) |  |

### FEAT-007 api/auth/sign-out

api/auth/sign-out

```mermaid
mindmap
  root((api/auth/sign-out))
    MIN_177[MIN-177 Submit auth/sign-out]
      SUB_685[SUB-685 Access control]
        NANO_914[NANO-914 Requires a signed-in session]
      SUB_686[SUB-686 Persistence]
        SML_506[SML-506 Writes revoked_sessions]
      SUB_687[SUB-687 Responses]
        SML_507[SML-507 Success responses]
          NANO_915[NANO-915 HTTP 200]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-007 | MAJOR | MOD-055 | api/auth/sign-out |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-177 | MINOR | FEAT-007 | Submit auth/sign-out | Sign out: end THIS session on the server, not only in the browser. Before 2026-10-11 sign-out deleted the browser's copy and nothing else, so a copied token kept working for up to 24 hours. Tokens minted before session ids existed cannot be singled out; they are reported as such and end at expiry (or with a password change). POST /api/v1/auth/sign-out for any signed-in session; durable (PostgreSQL Gaps: no first-party web caller found | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/auth/sign-out) | API-008, TEST-102, TEST-114, TEST-136, TEST-146, TEST-150 ... |
| SUB-685 | SUB | MIN-177 | Access control | Who may call POST /api/v1/auth/sign-out: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out) |  |
| NANO-914 | NANO | SUB-685 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out) | ROLE-001 |
| SUB-686 | SUB | MIN-177 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out) |  |
| SML-506 | SMALL | SUB-686 | Writes revoked_sessions | Writes table revoked_sessions (00046_session_sign_out.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00046_session_sign_out.sql (revoked_sessions) | DB-109 |
| SUB-687 | SUB | MIN-177 | Responses | Success 200; 0 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out) |  |
| SML-507 | SMALL | SUB-687 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out) |  |
| NANO-915 | NANO | SML-507 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out) |  |

### FEAT-008 api/auth/sign-out-others

api/auth/sign-out-others

```mermaid
mindmap
  root((api/auth/sign-out-others))
    MIN_178[MIN-178 Submit auth/sign-out-others]
      SUB_688[SUB-688 Access control]
        NANO_916[NANO-916 Requires a signed-in session]
      SUB_689[SUB-689 Business rules]
        SML_508[SML-508 Rule createSessionToken]
        SML_1150[SML-1150 Rule accountSecurityAudit]
      SUB_690[SUB-690 Persistence]
        SML_509[SML-509 Writes users]
      SUB_691[SUB-691 Responses]
        SML_510[SML-510 Success responses]
          NANO_917[NANO-917 HTTP 200]
        SML_511[SML-511 Failure branches]
          NANO_918[NANO-918 UNAUTHENTICATED 401: Sign in again to manage your se...]
```

| ID | Level | Parent | Name | Description | Status | Verification | Evidence | Related |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FEAT-008 | MAJOR | MOD-055 | api/auth/sign-out-others |  | IMPLEMENTED |  | apps/api/src/server.ts |  |
| MIN-178 | MINOR | FEAT-008 | Submit auth/sign-out-others | Sign out of every other device, without changing the password: for a phone left behind or a shared computer someone forgot to sign out of. Same mechanism as a password change (sessions_valid_after, migration 00045): every token issued so far is refused and this device gets a fresh one minted at the cut-off. Allowed for suspended accounts, like a password change: securing an account is not somethin | IMPLEMENTED | VERIFIED | apps/api/src/server.ts (POST /api/v1/auth/sign-out-others) | API-009, TEST-102, TEST-146, TEST-242, TEST-270, TEST-271 |
| SUB-688 | SUB | MIN-178 | Access control | Who may call POST /api/v1/auth/sign-out-others: any signed-in session. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out-others) |  |
| NANO-916 | NANO | SUB-688 | Requires a signed-in session | Requests without a valid session token are rejected with 401 UNAUTHENTICATED. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out-others) | ROLE-001 |
| SUB-689 | SUB | MIN-178 | Business rules | Domain functions from packages/domain called by the handler (2). | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out-others) |  |
| SML-508 | SMALL | SUB-689 | Rule createSessionToken | Calls createSessionToken (packages/domain/src/auth.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/auth.ts (createSessionToken) | RULE-054 |
| SML-1150 | SMALL | SUB-689 | Rule accountSecurityAudit | Calls accountSecurityAudit (packages/domain/src/admin.ts). Rule status IMPLEMENTED; its own tests: VERIFIED. | IMPLEMENTED | VERIFIED | packages/domain/src/admin.ts (accountSecurityAudit) | RULE-327 |
| SUB-690 | SUB | MIN-178 | Persistence | Durable: writes go through the PostgreSQL store. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out-others) |  |
| SML-509 | SMALL | SUB-690 | Writes users | Writes table users (00001_core_schema.sql). | IMPLEMENTED | PATH_LEVEL | supabase/migrations/00001_core_schema.sql (users) | DB-001 |
| SUB-691 | SUB | MIN-178 | Responses | Success 200; 1 explicit failure branch(es) besides validation and access errors. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out-others) |  |
| SML-510 | SMALL | SUB-691 | Success responses | HTTP 200. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out-others) |  |
| NANO-917 | NANO | SML-510 | HTTP 200 | Replies 200 when the operation succeeds. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out-others) |  |
| SML-511 | SMALL | SUB-691 | Failure branches | 1 DomainError branch(es) in the handler, mapped to HTTP by the global error handler. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts (POST /api/v1/auth/sign-out-others) |  |
| NANO-918 | NANO | SML-511 | UNAUTHENTICATED 401: Sign in again to manage your sessions. | Throws DomainError(UNAUTHENTICATED) "Sign in again to manage your sessions." -> HTTP 401. | IMPLEMENTED | PATH_LEVEL | apps/api/src/server.ts | ERR-014 |

# Master Project Mind Map — COMPLETE PROJECT ECOSYSTEM

**Mermaid only (no images).** The master mind map below is generated from the graph. Detail mind maps for every branch, the hub/zone overview flowchart and the cross-connection chain are in [MASTER_PROJECT_DIAGRAMS.md](MASTER_PROJECT_DIAGRAMS.md).

> Generated from the repository by read-only static analysis, then cross-checked against a test run on 2026-11-30 (commit `466ba74`; vitest 1675/1675 passed, vitest-pg 85/85 passed, node-test 5/5 passed, e2e 273/273 passed; results in [EXECUTION_RESULTS.json](../quality/EXECUTION_RESULTS.json)). Every node has a stable ID, evidence (file, line, symbol), an implementation status and a confidence.

## 1. How to read this map

- The **mind map** (section 2) shows the 20 required branches with counts computed from the graph.
- The **interconnected graph** is `MASTER_PROJECT_GRAPH.json` (all 2,823 nodes and 7,228 typed edges, nothing truncated) and `MASTER_PROJECT_GRAPH.dot` (the same graph for Graphviz). Section 3 summarises it by node type; per-module subgraphs are in [MODULE_GRAPHS](../architecture/MODULE_GRAPHS.md).
- IDs are stable across every artifact. The prefix says what the node is.

| Prefix | Meaning                                                                        | Count |
| ------ | ------------------------------------------------------------------------------ | ----- |
| PROJ-  | Project                                                                        | 1     |
| ROLE-  | Role / identity                                                                | 12    |
| JOUR-  | User journey (one Playwright e2e test)                                         | 108   |
| MOD-   | Module (application, API module, domain module, migration)                     | 176   |
| FEAT-  | Feature group (API resource group)                                             | 165   |
| API-   | API endpoint (sub-feature)                                                     | 301   |
| SCR-   | Screen (routed page)                                                           | 33    |
| COMP-  | Shared UI component                                                            | 44    |
| INT-   | Interaction (UI event binding, micro-feature)                                  | 233   |
| ERR-   | Error branch (nano-feature, observable system response)                        | 262   |
| RULE-  | Business rule: exported domain function                                        | 318   |
| SCH-   | Contract schema (Zod)                                                          | 149   |
| SVC-   | Service or data-access file, background job kind                               | 129   |
| DB-    | Database table                                                                 | 118   |
| STATE- | State definition or transition table                                           | 47    |
| TEST-  | Test file                                                                      | 258   |
| EXT-   | External integration                                                           | 6     |
| INFRA- | CI workflow, deploy target, script                                             | 14    |
| F-     | Documented feature (docs/registries/FEATURE_REGISTRY.md); the project's own ID | 173   |
| J-     | Documented target journey (docs/experience/JOURNEY_REGISTRY.md)                | 28    |
| BR-    | Documented business rule (docs/registries/BUSINESS_RULE_REGISTRY.md)           | 248   |

Not used (no evidence found, so no nodes exist): `ACT-`, `DATA-`, `NANO-`, `SUB-`, `MIC-` as separate prefixes. Their levels are carried by `INT-` (micro), `ERR-` (nano) and `API-` (sub-feature); see [feature inventory](../features/COMPLETE_FEATURE_INVENTORY.json) `level`.

## 2. Mind map (20 branches in three zones)

Grouped under three zones (product and experience, application and logic, data / platform / quality); every item of every branch is in the per-branch mind maps in [MASTER_PROJECT_DIAGRAMS.md](MASTER_PROJECT_DIAGRAMS.md).

```mermaid
%%{init: {"mindmap": {"padding": 28, "maxNodeWidth": 240}}}%%
mindmap
  root((COMPLETE PROJECT ECOSYSTEM))
    PRODUCT and EXPERIENCE
      BRANCH 01 PROJECT OVERVIEW
        Applications 3
        Stack package.json
        Workspace packages 6
        External services 6
      BRANCH 02 USER PERSONAS and ROLES
        Identities 12
        Navigation sets
        Endpoint auth levels
      BRANCH 03 COMPLETE USER JOURNEYS
        108 e2e-derived journeys - 33 specs
        Run results e2e
        Documented target journeys J-01..J-28
        Structural flows from source
      BRANCH 04 COMPLETE FEATURE HIERARCHY
        Levels inventory
        API modules 48 by endpoints
        Business rules
        Documented features F-01..F-173
      BRANCH 05 SCREENS and UI COMPONENTS
        33 routed screens locked = guarded
        Shared components 44
      BRANCH 06 ACTIONS and INTERACTIONS
        233 event bindings by kind
        Traced to a request
        Not present in source
      BRANCH 07 APPLICATION FLOW and NAVIGATION
        Routing
        Role-aware navigation Layout
        Navigation analysis
    APPLICATION and LOGIC
      BRANCH 08 BUSINESS LOGIC and DECISION TREES
        53 domain modules - 318 rules
        Explicit state machines
        Decision rule shape
      BRANCH 09 FRONTEND ARCHITECTURE
        Runtime
        API client
        Browser storage
        PWA / offline
        Rule copies
      BRANCH 10 BACKEND ARCHITECTURE
        Request chain server.ts
        Persistence boundary
        Worker
      BRANCH 11 API ECOSYSTEM
        301 REST endpoints - 0 GraphQL/WS/RPC
        Verbs
        Contracts
      BRANCH 15 EXTERNAL INTEGRATIONS
        6 dependencies
        Fallbacks
      BRANCH 16 SECURITY and PERMISSIONS
        Identity and session
        Access control
        Privacy lifecycle
      BRANCH 17 ERROR HANDLING and EDGE CASES
        262 error branches by code
        Envelope
    DATA - PLATFORM - QUALITY
      BRANCH 12 DATABASE and DATA ARCHITECTURE
        Postgres
        Most-referenced tables FK in
        Persistence reality
      BRANCH 13 COMPLETE DATA FLOW
        Request path counted edges
        Async path
      BRANCH 14 STATE MANAGEMENT and LIFECYCLE
        47 state definitions
        Transition tables
        Gap
      BRANCH 18 TESTING and QUALITY
        258 files - 2014 static cases
        Executed 2026-11-30
        Link coverage textual
      BRANCH 19 INFRASTRUCTURE and DEPLOYMENT
        CI workflows
        Deploy targets
        Config
      BRANCH 20 IMPLEMENTATION GAPS and DEBT
        Status distribution capabilities
        Gaps with evidence
        Documentation vs code
```

| Branch                               | Detail artifact                                                                         |
| ------------------------------------ | --------------------------------------------------------------------------------------- |
| 01 PROJECT OVERVIEW                  | [architecture/BACKEND_ARCHITECTURE.md](../architecture/BACKEND_ARCHITECTURE.md)         |
| 02 USER PERSONAS AND ROLES           | [journeys/USER_JOURNEYS.md](../journeys/USER_JOURNEYS.md)                               |
| 03 COMPLETE USER JOURNEYS            | [journeys/USER_JOURNEYS.md](../journeys/USER_JOURNEYS.md)                               |
| 04 FEATURE HIERARCHY                 | [features/COMPLETE_FEATURE_INVENTORY.json](../features/COMPLETE_FEATURE_INVENTORY.json) |
| 05 SCREENS AND UI COMPONENTS         | [ui/SCREEN_INTERACTION_INVENTORY.md](../ui/SCREEN_INTERACTION_INVENTORY.md)             |
| 06 ACTIONS AND INTERACTIONS          | [ui/SCREEN_INTERACTION_INVENTORY.md](../ui/SCREEN_INTERACTION_INVENTORY.md)             |
| 07 APPLICATION FLOW AND NAVIGATION   | [ui/SCREEN_INTERACTION_INVENTORY.md](../ui/SCREEN_INTERACTION_INVENTORY.md)             |
| 08 BUSINESS LOGIC AND DECISION TREES | [quality/TEST_COVERAGE_MAP.md](../quality/TEST_COVERAGE_MAP.md)                         |
| 09 FRONTEND ARCHITECTURE             | [architecture/FRONTEND_ARCHITECTURE.md](../architecture/FRONTEND_ARCHITECTURE.md)       |
| 10 BACKEND ARCHITECTURE              | [architecture/BACKEND_ARCHITECTURE.md](../architecture/BACKEND_ARCHITECTURE.md)         |
| 11 API ECOSYSTEM                     | [architecture/API_ARCHITECTURE.md](../architecture/API_ARCHITECTURE.md)                 |
| 12 DATABASE AND DATA                 | [data/DATABASE_ENTITY_MAP.md](../data/DATABASE_ENTITY_MAP.md)                           |
| 13 COMPLETE DATA FLOW                | [data/END_TO_END_DATA_FLOWS.md](../data/END_TO_END_DATA_FLOWS.md)                       |
| 14 STATE MANAGEMENT AND LIFECYCLE    | [data/END_TO_END_DATA_FLOWS.md](../data/END_TO_END_DATA_FLOWS.md)                       |
| 15 EXTERNAL INTEGRATIONS             | [architecture/SYSTEM_DEPENDENCY_GRAPH.md](../architecture/SYSTEM_DEPENDENCY_GRAPH.md)   |
| 16 SECURITY AND PERMISSIONS          | [architecture/API_ARCHITECTURE.md](../architecture/API_ARCHITECTURE.md)                 |
| 17 ERROR HANDLING AND EDGE CASES     | [architecture/API_ARCHITECTURE.md](../architecture/API_ARCHITECTURE.md)                 |
| 18 TESTING AND QUALITY               | [quality/TEST_COVERAGE_MAP.md](../quality/TEST_COVERAGE_MAP.md)                         |
| 19 INFRASTRUCTURE AND DEPLOYMENT     | [architecture/BACKEND_ARCHITECTURE.md](../architecture/BACKEND_ARCHITECTURE.md)         |
| 20 IMPLEMENTATION GAPS AND DEBT      | [quality/IMPLEMENTATION_GAPS.md](../quality/IMPLEMENTATION_GAPS.md)                     |

## 3. Cross-connection graph by node type

Edge counts are computed from the graph. `CONTAINS` is omitted here (it is the hierarchy); low-count `DEPENDS_ON` and `AUTHORIZES` edges are folded into the JSON.

```mermaid
flowchart LR
  API["API<br/>301 nodes"]:::api
  COMP["COMP<br/>44 nodes"]:::journey
  DB["DB<br/>118 nodes"]:::data
  DOCBR["DOCBR<br/>248 nodes"]:::infra
  DOCF["DOCF<br/>173 nodes"]:::infra
  DOCJ["DOCJ<br/>28 nodes"]:::infra
  ERR["ERR<br/>262 nodes"]:::bad
  EXT["EXT<br/>6 nodes"]:::api
  INT["INT<br/>233 nodes"]:::journey
  JOUR["JOUR<br/>108 nodes"]:::journey
  MOD["MOD<br/>176 nodes"]:::infra
  PROJ["PROJ<br/>1 nodes"]:::infra
  ROLE["ROLE<br/>12 nodes"]:::journey
  RULE["RULE<br/>318 nodes"]:::logic
  SCH["SCH<br/>149 nodes"]:::api
  SCR["SCR<br/>33 nodes"]:::journey
  SVC["SVC<br/>129 nodes"]:::logic
  TEST["TEST<br/>258 nodes"]:::infra
  API -->|"CALLS 502"| RULE
  API -->|"CALLS 88"| SVC
  API -->|"IMPLEMENTS 221"| DOCF
  API -->|"PRODUCES 379"| ERR
  API -->|"REQUIRES 51"| ROLE
  API -->|"TESTED_BY 1416"| TEST
  API -->|"TRIGGERS 48"| SVC
  API -->|"VALIDATES 140"| SCH
  API -->|"WRITES 92"| DB
  COMP -->|"CALLS 18"| API
  COMP -->|"IMPLEMENTS 1"| DOCBR
  COMP -->|"IMPLEMENTS 4"| DOCF
  COMP -->|"NAVIGATES_TO 34"| SCR
  DB -->|"DEPENDS_ON 155"| DB
  DOCBR -->|"TESTED_BY 299"| TEST
  DOCF -->|"TESTED_BY 287"| TEST
  DOCJ -->|"TESTED_BY 3"| TEST
  EXT -->|"FALLBACK_TO 2"| PROJ
  INT -->|"CALLS 98"| API
  INT -->|"TRIGGERS 98"| API
  JOUR -->|"NAVIGATES_TO 126"| SCR
  JOUR -->|"TESTED_BY 108"| TEST
  MOD -->|"CREATES 118"| DB
  MOD -->|"DEPENDS_ON 5"| EXT
  MOD -->|"DEPENDS_ON 59"| MOD
  MOD -->|"IMPLEMENTS 103"| DOCBR
  MOD -->|"IMPLEMENTS 52"| DOCF
  PROJ -->|"DEPENDS_ON 6"| EXT
  ROLE -->|"AUTHORIZES 43"| API
  ROLE -->|"AUTHORIZES 233"| SCR
  ROLE -->|"BLOCKED_BY 20"| SCR
  ROLE -->|"TRIGGERS 49"| JOUR
  RULE -->|"TESTED_BY 401"| TEST
  SCR -->|"CALLS 90"| API
  SCR -->|"DEPENDS_ON 223"| COMP
  SCR -->|"IMPLEMENTS 3"| DOCBR
  SCR -->|"IMPLEMENTS 4"| DOCF
  SCR -->|"NAVIGATES_TO 28"| SCR
  SCR -->|"TESTED_BY 96"| TEST
  SVC -->|"IMPLEMENTS 3"| DOCBR
  SVC -->|"IMPLEMENTS 18"| DOCF
  SVC -->|"READS 61"| DB
  SVC -->|"UPDATES 11"| DB
  SVC -->|"WRITES 60"| DB
  classDef journey fill:#cfe2ff,stroke:#1565c0;
  classDef api fill:#ffe0b3,stroke:#e65100;
  classDef logic fill:#e1d5f5,stroke:#6a1b9a;
  classDef data fill:#c8ece8,stroke:#00796b;
  classDef infra fill:#e0e0e0,stroke:#546e7a;
  classDef bad fill:#f8d7da,stroke:#c62828;
```

### Edge inventory (all relationship types)

| Relationship | Edges | Meaning in this repository                                                            |
| ------------ | ----- | ------------------------------------------------------------------------------------- |
| TESTED_BY    | 2610  | test source references the item (or cites its F-/J-/BR- ID)                           |
| CONTAINS     | 1372  | hierarchy                                                                             |
| CALLS        | 796   | screen/interaction calls an API; route calls a rule or store                          |
| DEPENDS_ON   | 448   | package, FK or component dependency                                                   |
| IMPLEMENTS   | 409   | source cites a documented F-/J-/BR- ID (route block or file)                          |
| PRODUCES     | 379   | endpoint throws a DomainError                                                         |
| AUTHORIZES   | 276   | identity may reach a screen or endpoint                                               |
| TRIGGERS     | 195   | interaction fires a request; route dispatches a background job; role starts a journey |
| NAVIGATES_TO | 188   | link, navigate() or nav set                                                           |
| WRITES       | 152   | SQL INSERT/DELETE, or route to table through a persist kind                           |
| VALIDATES    | 140   | route parses with a contract schema                                                   |
| CREATES      | 118   | migration creates table                                                               |
| READS        | 61    | SQL SELECT/JOIN                                                                       |
| REQUIRES     | 51    | endpoint checks a role                                                                |
| BLOCKED_BY   | 20    | anonymous visitor redirected by RequireAuth                                           |
| UPDATES      | 11    | SQL UPDATE                                                                            |
| FALLBACK_TO  | 2     | integration degrades when not configured                                              |

Relationship types requested but with **zero** edges because no evidence exists: `CONSUMES`, `TRANSFORMS` (data transformation is inside handler bodies, not separately addressable).

## 4. Implementation status distribution (capability nodes only: API, SCR, INT, COMP, RULE, DB, EXT, JOUR, SVC, INFRA)

| Node type | IMPLEMENTED | PARTIALLY_IMPLEMENTED | NOT_IMPLEMENTED | BROKEN | MOCKED | UNREACHABLE | DEPRECATED | UNKNOWN |
| --------- | ----------- | --------------------- | --------------- | ------ | ------ | ----------- | ---------- | ------- |
| API       | 289         | 0                     | 0               | 0      | 0      | 0           | 0          | 12      |
| SCR       | 33          | 0                     | 0               | 0      | 0      | 0           | 0          | 0       |
| INT       | 233         | 0                     | 0               | 0      | 0      | 0           | 0          | 0       |
| COMP      | 42          | 0                     | 0               | 0      | 0      | 0           | 0          | 2       |
| RULE      | 308         | 0                     | 0               | 0      | 0      | 0           | 0          | 10      |
| DB        | 60          | 0                     | 58              | 0      | 0      | 0           | 0          | 0       |
| EXT       | 2           | 3                     | 0               | 0      | 1      | 0           | 0          | 0       |
| JOUR      | 108         | 0                     | 0               | 0      | 0      | 0           | 0          | 0       |
| SVC       | 86          | 43                    | 0               | 0      | 0      | 0           | 0          | 0       |
| INFRA     | 14          | 0                     | 0               | 0      | 0      | 0           | 0          | 0       |

Totals: IMPLEMENTED 1175, NOT_IMPLEMENTED 58, PARTIALLY_IMPLEMENTED 46, UNKNOWN 24, MOCKED 1. MOD and FEAT roll up their children; ERR/TEST/SCH/STATE/ROLE nodes carry no status because "implemented" is not meaningful for them.

Confidence (same node types): HIGH 718, MEDIUM 503, LOW 83. `HIGH` = source evidence plus a passing executed test: the journey's own e2e test passed, or every executed test file linked to the node passed (the link is path-level: a test that names the route or function, not an assertion-level trace). `MEDIUM` = supported by source. `LOW` = inferred.

## 5. Legend

| Colour        | Meaning                                |     | Edge style   | Meaning                           |
| ------------- | -------------------------------------- | --- | ------------ | --------------------------------- |
| Blue          | users, journeys, screens, interactions |     | solid grey   | CONTAINS                          |
| Green border  | IMPLEMENTED                            |     | solid orange | CALLS                             |
| Yellow border | PARTIALLY_IMPLEMENTED                  |     | bold teal    | WRITES / UPDATES                  |
| Red border    | NOT_IMPLEMENTED / BROKEN / UNREACHABLE |     | dotted teal  | READS / CREATES                   |
| Purple        | backend logic, services, state         |     | solid blue   | NAVIGATES_TO                      |
| Orange        | APIs and external integrations         |     | dashed       | DEPENDS_ON / VALIDATES / REQUIRES |
| Teal          | data and database                      |     | dotted       | TESTED_BY / PRODUCES / AUTHORIZES |
| Grey          | infrastructure, tests                  |     | bold red     | BLOCKED_BY                        |

## 6. Modules at a glance

| API module    | Endpoints | Durable | Ephemeral | Auth: public/optional/required | Tested (path-level) | Web-called | ID      |
| ------------- | --------- | ------- | --------- | ------------------------------ | ------------------- | ---------- | ------- |
| jobs          | 23        | 22      | 1         | 1/1/21                         | 23                  | 7          | MOD-060 |
| skills        | 17        | 3       | 14        | 5/0/12                         | 17                  | 4          | MOD-058 |
| reputation    | 15        | 0       | 15        | 2/1/12                         | 15                  | 0          | MOD-067 |
| recruiter     | 13        | 0       | 13        | 0/0/13                         | 13                  | 0          | MOD-084 |
| interviews    | 13        | 0       | 13        | 0/0/13                         | 13                  | 0          | MOD-066 |
| billing       | 12        | 12      | 0         | 4/0/8                          | 10                  | 4          | MOD-090 |
| alumni        | 11        | 0       | 11        | 0/0/11                         | 11                  | 0          | MOD-085 |
| moderation    | 10        | 9       | 1         | 1/0/9                          | 10                  | 0          | MOD-093 |
| auth          | 8         | 8       | 0         | 4/0/4                          | 8                   | 8          | MOD-055 |
| evidence      | 8         | 8       | 0         | 1/2/5                          | 8                   | 2          | MOD-057 |
| settings      | 8         | 6       | 2         | 0/0/8                          | 8                   | 4          | MOD-089 |
| admin         | 8         | 3       | 5         | 0/0/8                          | 8                   | 5          | MOD-091 |
| candidates    | 8         | 7       | 1         | 2/0/6                          | 8                   | 6          | MOD-065 |
| networking    | 8         | 0       | 8         | 0/0/8                          | 8                   | 0          | MOD-080 |
| organizations | 7         | 5       | 2         | 1/0/6                          | 7                   | 3          | MOD-059 |
| applications  | 7         | 4       | 3         | 0/0/7                          | 7                   | 2          | MOD-063 |
| courses       | 7         | 7       | 0         | 1/1/5                          | 7                   | 4          | MOD-071 |
| imports       | 7         | 7       | 0         | 0/0/7                          | 7                   | 7          | MOD-258 |
| resumes       | 7         | 0       | 7         | 0/0/7                          | 7                   | 2          | MOD-078 |
| ai            | 6         | 0       | 6         | 0/0/6                          | 6                   | 1          | MOD-069 |
| career        | 6         | 0       | 6         | 3/0/3                          | 6                   | 3          | MOD-082 |
| connections   | 6         | 6       | 0         | 0/0/6                          | 6                   | 3          | MOD-079 |
| job-templates | 6         | 0       | 6         | 0/0/6                          | 6                   | 0          | MOD-061 |
| portfolio     | 6         | 6       | 0         | 0/2/4                          | 6                   | 2          | MOD-087 |
| referrals     | 6         | 0       | 6         | 0/0/6                          | 6                   | 0          | MOD-081 |
| threads       | 5         | 5       | 0         | 0/0/5                          | 5                   | 4          | MOD-076 |
| activity      | 5         | 0       | 5         | 0/0/5                          | 5                   | 0          | MOD-086 |
| challenges    | 5         | 5       | 0         | 2/0/3                          | 5                   | 3          | MOD-068 |
| files         | 5         | 5       | 0         | 3/0/2                          | 5                   | 0          | MOD-257 |
| gamification  | 5         | 0       | 5         | 0/0/5                          | 5                   | 0          | MOD-088 |
| notifications | 5         | 5       | 0         | 0/0/5                          | 5                   | 3          | MOD-077 |
| salaries      | 5         | 0       | 5         | 2/0/3                          | 5                   | 0          | MOD-062 |
| search        | 5         | 0       | 5         | 0/3/2                          | 5                   | 1          | MOD-092 |
| certificates  | 4         | 4       | 0         | 2/0/2                          | 4                   | 1          | MOD-074 |
| learning      | 4         | 0       | 4         | 2/0/2                          | 4                   | 0          | MOD-083 |
| profile       | 3         | 3       | 0         | 0/1/2                          | 3                   | 1          | MOD-056 |
| analytics     | 3         | 0       | 3         | 0/1/2                          | 3                   | 0          | MOD-094 |
| goals         | 3         | 3       | 0         | 0/0/3                          | 3                   | 3          | MOD-259 |
| health        | 2         | 2       | 0         | 2/0/0                          | 2                   | 0          | MOD-052 |
| ready         | 1         | 1       | 0         | 1/0/0                          | 1                   | 0          | MOD-053 |
| feature-flags | 1         | 1       | 0         | 0/0/1                          | 1                   | 0          | MOD-054 |
| xp            | 1         | 0       | 1         | 0/0/1                          | 1                   | 0          | MOD-070 |
| modules       | 1         | 1       | 0         | 0/0/1                          | 1                   | 0          | MOD-072 |
| lessons       | 1         | 1       | 0         | 0/0/1                          | 1                   | 1          | MOD-073 |
| verify        | 1         | 1       | 0         | 1/0/0                          | 1                   | 1          | MOD-075 |
| references    | 1         | 1       | 0         | 1/0/0                          | 1                   | 1          | MOD-095 |
| internal      | 1         | 0       | 1         | 1/0/0                          | 1                   | 0          | MOD-096 |
| feedback      | 1         | 0       | 1         | 1/0/0                          | 1                   | 0          | MOD-064 |

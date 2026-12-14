# TalentSphere system model: linked diagram set (2026-11-10 snapshot)

> **Status: history, not current state.** This is the 2026-11-10 hand-built system model that [`PROJECT_HISTORY.md`](PROJECT_HISTORY.md#talentsphere--master-system-model) (§3) held as one 3,758-line Mermaid flowchart. That single diagram has 2,384 edges, which is above Mermaid's default limit of 500, so it could not render. It was split on 2026-12-14 into the 29 linked diagrams below. The model was prepared at source `40ee2de` (55 migrations, 277 endpoints then) and has **not** been re-checked against the current code; the generated, current map is [`../mindmap/README.md`](../mindmap/README.md).

**Navigation:** parent [`PROJECT_HISTORY.md` §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · master index [`../INDEX.md`](../INDEX.md) · current map [`../mindmap/master/MASTER_PROJECT_MINDMAP.md`](../mindmap/master/MASTER_PROJECT_MINDMAP.md)

## Scope and how this was split

- **Nothing was dropped.** Every node, edge, subgraph and label of the original is in exactly one diagram below (checked line by line, 2026-12-14). Chains such as `A --> B --> C` that crossed sections were written as separate edges.
- **Sections.** The original had 21 top-level sections (`01` to `21`). Sections whose diagram would still be too big for the renderer are shown in parts (`part 1 of 2`, ...), cut between whole groups of nodes.
- **Dashed nodes** belong to another section. An edge that leaves a section is drawn in the section where it starts, ending on a dashed copy of its target (same label, dashed border). Find the target's own section through the overview below.
- **One correction.** The original wrote registry dependency edges and feature-to-goal edges with IDs like `F_09`, while the feature nodes were defined as `F_F_09`. The `F_nn` IDs were never defined, so Mermaid drew 78 unlabelled stray nodes and the dependencies did not reach the feature nodes. These edges now use `F_F_nn`. 351 lines changed this way; no other text was changed.
- **Interactivity.** Mermaid `click` links are not used: GitHub renders Mermaid in a mode that disables them, and other renderers differ. Navigation is by the ordinary links in the table and in each section.
- **Limits.** The statuses inside the diagrams (IMPLEMENTED, TARGET and so on) are those of the 2026-11-10 snapshot and are unchanged. They were not re-verified.

## Level 0: section overview

Each box is a section; an arrow's number is how many edges of the original model go from one section to the other. The section list below links to each diagram.

```mermaid
flowchart LR
SYS["TalentSphere system model<br/>current implementation + explicit target portfolio"]
FOUND["Evidence boundary: code and tests prove bounded implementation;<br/>registries and SSOT define intent;<br/>runtime and production evidence are separate"]
SYS --> FOUND
ACTORS["01 Users and authority"]
ENTRY["02 Browser application and entry points"]
NAV["03 Mounted browser routes and screen-to-feature entry"]
FEATURESET["04 Canonical 173-feature portfolio"]
CORELOOP["05 Product outcome and core career loop"]
DOMAINS["06 Backend bounded contexts and domain services"]
API_LAYER["07 API transport and request processing"]
ROUTES["08 Endpoint inventory"]
CONTRACTS["09 Contracts and domain rule ownership"]
DATA["10 PostgreSQL relational model"]
AUTHZ["11 Identity, roles, authorization and session lifecycle"]
RULES["12 Canonical business rules BR-001…BR-248"]
CONDITIONS["13 Explicit implementation conditions read from condition matrix; branches reflect recorded current behavior"]
ASYNC["14 Durable background processing and communications"]
EXT["15 External integrations and provider boundaries"]
BILLING["16 Billing, subscription and entitlement lifecycle"]
SECURITY["17 Security, privacy and governance controls"]
FAILURE["18 Error, resilience, cancellation and recovery outcomes"]
OPS["19 Runtime, deployment, observability and operations"]
QA["20 Testing and evidence gates"]
TRACE["21 Evidence and traceability boundary"]
ROUTES -->|278| API_LAYER
RULES -->|248| DOMAINS
FEATURESET -->|173| DOMAINS
CONDITIONS -->|124| API_LAYER
DOMAINS -->|112| DATA
CONDITIONS -->|62| DOMAINS
DOMAINS -->|44| ROUTES
ENTRY -->|29| NAV
NAV -->|28| FEATURESET
DOMAINS -->|13| API_LAYER
ACTORS -->|7| ENTRY
FEATURESET -->|6| CORELOOP
API_LAYER -->|4| DATA
API_LAYER -->|3| CONTRACTS
AUTHZ -->|2| API_LAYER
ACTORS -->|2| AUTHZ
RULES -->|2| API_LAYER
API_LAYER -->|2| EXT
ENTRY -->|2| EXT
SECURITY -->|2| API_LAYER
SECURITY -->|2| DATA
API_LAYER -->|2| FAILURE
DATA -->|2| OPS
API_LAYER -->|2| QA
ENTRY -->|2| QA
TRACE -->|2| OPS
ENTRY -->|1| API_LAYER
ENTRY -->|1| CONTRACTS
API_LAYER -->|1| ASYNC
ACTORS -->|1| ASYNC
EXT -->|1| API_LAYER
ASYNC -->|1| EXT
DATA -->|1| EXT
BILLING -->|1| EXT
EXT -->|1| BILLING
SECURITY -->|1| EXT
ASYNC -->|1| FAILURE
SECURITY -->|1| FAILURE
OPS -->|1| ENTRY
OPS -->|1| API_LAYER
OPS -->|1| ASYNC
OPS -->|1| DATA
API_LAYER -->|1| OPS
ASYNC -->|1| OPS
CONTRACTS -->|1| QA
DATA -->|1| QA
TRACE -->|1| QA
TRACE -->|1| RULES
TRACE -->|1| FAILURE
```

| Section | Scope | Nodes | Edges | Diagrams |
| --- | --- | ---: | ---: | --- |
| [01 Users and authority](#01-users-and-authority) | — | 8 | 7 | 1 |
| [02 Browser application and entry points](#02-browser-application-and-entry-points) | — | 8 | 11 | 1 |
| [03 Mounted browser routes and screen-to-feature entry](#03-mounted-browser-routes-and-screen-to-feature-entry) | — | 30 | 58 | 1 |
| [04 Canonical 173-feature portfolio](#04-canonical-173-feature-portfolio) | registry identity; not proof of implementation | 173 | 496 | 3 |
| [05 Product outcome and core career loop](#05-product-outcome-and-core-career-loop) | — | 12 | 12 | 1 |
| [06 Backend bounded contexts and domain services](#06-backend-bounded-contexts-and-domain-services) | — | 15 | 58 | 1 |
| [07 API transport and request processing](#07-api-transport-and-request-processing) | — | 7 | 8 | 1 |
| [08 Endpoint inventory](#08-endpoint-inventory) | route nodes grouped by API domain | 278 | 278 | 2 |
| [09 Contracts and domain rule ownership](#09-contracts-and-domain-rule-ownership) | — | 4 | 5 | 1 |
| [10 PostgreSQL relational model](#10-postgresql-relational-model) | migration-defined; actual writes differ by module | 123 | 286 | 2 |
| [11 Identity, roles, authorization and session lifecycle](#11-identity-roles-authorization-and-session-lifecycle) | — | 7 | 10 | 1 |
| [12 Canonical business rules BR-001…BR-248](#12-canonical-business-rules-br-001br-248) | specification text; verify per current handler | 251 | 748 | 4 |
| [13 Explicit implementation conditions read from condition matrix; branches reflect recorded current behavior](#13-explicit-implementation-conditions-read-from-condition-matrix-branches-reflect-recorded-current-behavior) | — | 186 | 310 | 2 |
| [14 Durable background processing and communications](#14-durable-background-processing-and-communications) | — | 12 | 15 | 1 |
| [15 External integrations and provider boundaries](#15-external-integrations-and-provider-boundaries) | — | 9 | 11 | 1 |
| [16 Billing, subscription and entitlement lifecycle](#16-billing-subscription-and-entitlement-lifecycle) | — | 7 | 8 | 1 |
| [17 Security, privacy and governance controls](#17-security-privacy-and-governance-controls) | — | 8 | 8 | 1 |
| [18 Error, resilience, cancellation and recovery outcomes](#18-error-resilience-cancellation-and-recovery-outcomes) | — | 6 | 11 | 1 |
| [19 Runtime, deployment, observability and operations](#19-runtime-deployment-observability-and-operations) | — | 11 | 17 | 1 |
| [20 Testing and evidence gates](#20-testing-and-evidence-gates) | — | 9 | 16 | 1 |
| [21 Evidence and traceability boundary](#21-evidence-and-traceability-boundary) | — | 5 | 10 | 1 |

## 01 Users and authority

**Scope:** 01 Users and authority. Original section ID `ACTORS`; 8 nodes, 7 edges that start here.

```mermaid
flowchart LR
subgraph ACTORS["01 Users and authority"]
CAND(["Candidate / learner"])
RECR(["Recruiter / employer member"])
HM(["Hiring manager"])
INST(["Institution administrator / faculty / learner"])
REF(["External referee"])
ADMIN(["Platform administrator"])
ANON(["Anonymous visitor"])
SVC(["API / worker service identity"])
CAND --> CANDP
RECR --> RECRP
HM --> RECRP
INST --> CANDP
REF --> PUBLIC
ADMIN --> SHARED
ANON --> PUBLIC
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
CANDP["Candidate pages: dashboard, profile, applications, evidence, assessments, career, learning, course, portfolio, resumes, network"]
PUBLIC["Public pages: landing, login, signup, job browse/detail, reference, proof verify, checkout shell, privacy, terms"]
RECRP["Recruiter pages: hiring workspace, hiring job, job/application review"]
SHARED["Shared pages: messages, conversation, notifications, settings, admin, not-found"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class ADMIN,ANON,CAND,HM,INST,RECR,REF,SVC actor
class CANDP,PUBLIC,RECRP,SHARED ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · next: [02 Browser application and entry points](#02-browser-application-and-entry-points)

## 02 Browser application and entry points

**Scope:** 02 Browser application and entry points. Original section ID `ENTRY`; 8 nodes, 11 edges that start here.

```mermaid
flowchart LR
subgraph ENTRY["02 Browser application and entry points"]
PWA["React 19 + TypeScript + Vite PWA shell; React Router; design system tokens"]
LAYOUT["Layout / navigation / command palette / notices / route error boundary"]
SESSION["SessionProvider + browser token helper; localStorage bearer session"]
PUBLIC["Public pages: landing, login, signup, job browse/detail, reference, proof verify, checkout shell, privacy, terms"]
CANDP["Candidate pages: dashboard, profile, applications, evidence, assessments, career, learning, course, portfolio, resumes, network"]
RECRP["Recruiter pages: hiring workspace, hiring job, job/application review"]
SHARED["Shared pages: messages, conversation, notifications, settings, admin, not-found"]
UISTATE["Loading / empty / validation / success / failure / retry / offline-not-supported states"]
PWA --> LAYOUT --> SESSION
SESSION --> PUBLIC
SESSION --> CANDP
SESSION --> RECRP
SESSION --> SHARED
PUBLIC --> UISTATE
CANDP --> UISTATE
RECRP --> UISTATE
SHARED --> UISTATE
PWA -->|fetch JSON /api/v1; Authorization Bearer| API_ROUTER
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_ROUTER["Fastify 5 modular monolith | /api/v1 | 278 documented unique endpoint registrations (2026-10-23 inventory)"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class CANDP,LAYOUT,PUBLIC,PWA,RECRP,SESSION,SHARED,UISTATE screen
class API_ROUTER ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [01 Users and authority](#01-users-and-authority) · next: [03 Mounted browser routes and screen-to-feature entry](#03-mounted-browser-routes-and-screen-to-feature-entry)

## 03 Mounted browser routes and screen-to-feature entry

**Scope:** 03 Mounted browser routes and screen-to-feature entry. Original section ID `NAV`; 30 nodes, 58 edges that start here.

```mermaid
flowchart LR
subgraph NAV["03 Mounted browser routes and screen-to-feature entry"]
PG_0["/ → LandingPage"]
LAYOUT --> PG_0
PG_1["/login → LoginPage"]
LAYOUT --> PG_1
PG_2["/signup → SignUpPage"]
LAYOUT --> PG_2
PG_3["/checkout → CheckoutPage"]
LAYOUT --> PG_3
PG_4["/jobs → JobsPage"]
LAYOUT --> PG_4
PG_5["/jobs/:id → JobDetailPage"]
LAYOUT --> PG_5
PG_6["/reference/:id → ReferencePage"]
LAYOUT --> PG_6
PG_7["/verify/:hash → VerifyPage"]
LAYOUT --> PG_7
PG_8["/dashboard → DashboardPage"]
LAYOUT --> PG_8
PG_9["/applications → ApplicationsPage"]
LAYOUT --> PG_9
PG_10["/evidence → EvidencePage"]
LAYOUT --> PG_10
PG_11["/assessments → AssessmentsPage"]
LAYOUT --> PG_11
PG_12["/profile → ProfilePage"]
LAYOUT --> PG_12
PG_13["/settings → SettingsPage"]
LAYOUT --> PG_13
PG_14["/portfolio → PortfolioPage"]
LAYOUT --> PG_14
PG_15["/resumes → ResumesPage"]
LAYOUT --> PG_15
PG_16["/network → NetworkPage"]
LAYOUT --> PG_16
PG_17["/learning → LearningPage"]
LAYOUT --> PG_17
PG_18["/learning/:id → CoursePage"]
LAYOUT --> PG_18
PG_19["/career → CareerPage"]
LAYOUT --> PG_19
PG_20["/notifications → NotificationsPage"]
LAYOUT --> PG_20
PG_21["/messages → MessagesPage"]
LAYOUT --> PG_21
PG_22["/messages/:id → ConversationPage"]
LAYOUT --> PG_22
PG_23["/hiring → HiringPage"]
LAYOUT --> PG_23
PG_24["/hiring/jobs/:id → HiringJobPage"]
LAYOUT --> PG_24
PG_25["/admin → AdminPage"]
LAYOUT --> PG_25
PG_26["/privacy → PrivacyPage"]
LAYOUT --> PG_26
PG_27["/terms → TermsPage"]
LAYOUT --> PG_27
PG_28["* → NotFoundPage"]
LAYOUT --> PG_28
PLANNED["Planned routes only: institution, social feed, course marketplace, teaching, recruiter search, advanced career and OS workbench"]
SYS -.-> PLANNED
PG_0 --> F_F_02
PG_1 --> F_F_01
PG_2 --> F_F_01
PG_3 --> F_F_16
PG_4 --> F_F_04
PG_5 --> F_F_25
PG_6 --> F_F_94
PG_7 --> F_F_96
PG_8 --> F_F_03
PG_9 --> F_F_06
PG_10 --> F_F_96
PG_11 --> F_F_08
PG_12 --> F_F_12
PG_13 --> F_F_15
PG_14 --> F_F_26
PG_15 --> F_F_13
PG_16 --> F_F_09
PG_17 --> F_F_07
PG_18 --> F_F_07
PG_19 --> F_F_85
PG_20 --> F_F_14
PG_21 --> F_F_10
PG_22 --> F_F_10
PG_23 --> F_F_05
PG_24 --> F_F_06
PG_25 --> F_F_17
PG_26 --> F_F_15
PG_27 --> F_F_15
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
F_F_01["F-01 Authentication & Session P10 Ph0"]
F_F_02["F-02 Landing Page P3 Ph0"]
F_F_03["F-03 Dashboard (Role-Adaptive) P10 Ph0"]
F_F_04["F-04 Job Marketplace P9 Ph2"]
F_F_05["F-05 Post Job Studio P8 Ph2"]
F_F_06["F-06 ATS / Candidate Pipeline P9 Ph2–3"]
F_F_07["F-07 Learning Management System P9 Ph1"]
F_F_08["F-08 Challenges Arena P9 Ph1"]
F_F_09["F-09 Professional Networking P8 Ph2"]
F_F_10["F-10 Direct Messaging P10 Ph0"]
F_F_12["F-12 Profile Management P10 Ph0"]
F_F_13["F-13 Resume Builder P7 Ph1"]
F_F_14["F-14 Notification Center P10 Ph0"]
F_F_15["F-15 Settings P10 Ph0"]
F_F_16["F-16 Billing & Subscriptions P7 Ph5"]
F_F_17["F-17 Admin Console P10 Ph0"]
F_F_25["F-25 Job Detail View P7 Ph2"]
F_F_26["F-26 Portfolio Showcase P8 Ph1"]
F_F_85["F-85 Career Graph & Progression P9 Ph3"]
F_F_94["F-94 Verified Work History & References P7 Ph3"]
F_F_96["F-96 Skill Evidence & Digital Credentials P10 Ph2"]
LAYOUT["Layout / navigation / command palette / notices / route error boundary"]
SYS["TalentSphere system model | current implementation + explicit target portfolio"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class F_F_01,F_F_02,F_F_03,F_F_04,F_F_05,F_F_06,F_F_07,F_F_08,F_F_09,F_F_10,F_F_12,F_F_13,F_F_14,F_F_15,F_F_16,F_F_17,F_F_25,F_F_26,F_F_85,F_F_94,F_F_96,LAYOUT,SYS ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [02 Browser application and entry points](#02-browser-application-and-entry-points) · next: [04 Canonical 173-feature portfolio](#04-canonical-173-feature-portfolio)

## 04 Canonical 173-feature portfolio

**Scope:** registry identity; not proof of implementation. Original section ID `FEATURESET`; 173 nodes, 496 edges that start here.

### 04 Canonical 173-feature portfolio, part 1 of 3

```mermaid
flowchart LR
subgraph FEATURESET_P1["04 Canonical 173-feature portfolio | registry identity; not proof of implementation (part 1 of 3)"]
subgraph FC_IDENTITY["Identity capabilities"]
F_F_01["F-01 Authentication & Session P10 Ph0"]
F_F_01 -.-> MOD_IDENTITY
F_F_12["F-12 Profile Management P10 Ph0"]
F_F_12 -.-> MOD_IDENTITY
F_F_13["F-13 Resume Builder P7 Ph1"]
F_F_13 -.-> MOD_GOVERNANCE
F_F_26["F-26 Portfolio Showcase P8 Ph1"]
F_F_26 -.-> MOD_GOVERNANCE
end
subgraph FC_SHELL["Shell capabilities"]
F_F_02["F-02 Landing Page P3 Ph0"]
F_F_02 -.-> MOD_GOVERNANCE
F_F_03["F-03 Dashboard (Role-Adaptive) P10 Ph0"]
F_F_03 -.-> MOD_GOVERNANCE
F_F_15["F-15 Settings P10 Ph0"]
F_F_15 -.-> MOD_GOVERNANCE
F_F_20["F-20 Command Search (⌘K) P7 Ph2"]
F_F_20 -.-> MOD_SEARCH
F_F_21["F-21 Error Recovery & Resilience P10 Ph0"]
F_F_21 -.-> MOD_GOVERNANCE
end
subgraph FC_MARKETPLACE["Marketplace capabilities"]
F_F_04["F-04 Job Marketplace P9 Ph2"]
F_F_04 -.-> MOD_JOBS
F_F_05["F-05 Post Job Studio P8 Ph2"]
F_F_05 -.-> MOD_JOBS
F_F_25["F-25 Job Detail View P7 Ph2"]
F_F_25 -.-> MOD_JOBS
end
subgraph FC_RECRUITING["Recruiting capabilities"]
F_F_06["F-06 ATS / Candidate Pipeline P9 Ph2–3"]
F_F_06 -.-> MOD_GOVERNANCE
F_F_37["F-37 Job Templates P6 Ph2"]
F_F_37 -.-> MOD_JOBS
F_F_56["F-56 Organization & Institution Pages P5 Ph8"]
F_F_56 -.-> MOD_JOBS
F_F_59["F-59 Outreach Credits (TalentMail) P5 Ph8"]
F_F_59 -.-> MOD_INTELLIGENCE
F_F_92["F-92 Advanced Recruiter Search P9 Ph3"]
F_F_92 -.-> MOD_JOBS
F_F_102["F-102 Hiring Manager Portal P8 Ph3"]
F_F_102 -.-> MOD_JOBS
F_F_103["F-103 Candidate Comparison & Rubric P6 Ph3"]
F_F_103 -.-> MOD_GOVERNANCE
F_F_113["F-113 Recruiter Outreach Analytics P6 Ph8"]
F_F_113 -.-> MOD_JOBS
F_F_158["F-158 Talent Pool Intelligence & Analytics P6 Ph3"]
F_F_158 -.-> MOD_INTELLIGENCE
end
subgraph FC_LEARNING["Learning capabilities"]
F_F_07["F-07 Learning Management System P9 Ph1"]
F_F_07 -.-> MOD_LEARNING
F_F_44["F-44 AI Media Enrichment P6 Ph4"]
F_F_44 -.-> MOD_AI
F_F_45["F-45 Proctoring (Third-Party, vendor-gated OD-35) P4 Ph10"]
F_F_45 -.-> MOD_GOVERNANCE
F_F_66["F-66 Course Creation Studio P8 Ph7"]
F_F_66 -.-> MOD_LEARNING
F_F_67["F-67 Categories, Discovery & Comparison P6 Ph7"]
F_F_67 -.-> MOD_SEARCH
F_F_68["F-68 Quizzes, Practice Tests & Final Exams P8 Ph7"]
F_F_68 -.-> MOD_ASSESSMENT
F_F_69["F-69 Assignments & Peer Review P8 Ph7"]
F_F_69 -.-> MOD_GOVERNANCE
F_F_70["F-70 Learning Paths, Programs & Specializations P8 Ph7"]
F_F_70 -.-> MOD_LEARNING
F_F_71["F-71 Course Q&A, Discussions, Notes P6 Ph7"]
F_F_71 -.-> MOD_LEARNING
F_F_72["F-72 Course Reviews & Ratings P6 Ph7"]
F_F_72 -.-> MOD_LEARNING
F_F_73["F-73 Course Commerce P6 Ph7"]
F_F_73 -.-> MOD_LEARNING
F_F_74["F-74 Instructor Platform P6 Ph7"]
F_F_74 -.-> MOD_LEARNING
F_F_78["F-78 Practice Sets & Interview Prep P5 Ph9"]
F_F_78 -.-> MOD_ASSESSMENT
F_F_100["F-100 Peer Project Collaboration P4 Ph5"]
F_F_100 -.-> MOD_GOVERNANCE
F_F_106["F-106 Skill Prerequisite Engine P7 Ph5"]
F_F_106 -.-> MOD_EVIDENCE
F_F_107["F-107 Live Q&A with Instructors P6 Ph5"]
F_F_107 -.-> MOD_LEARNING
F_F_111["F-111 Industry-Specific Learning Hubs P4 Ph8"]
F_F_111 -.-> MOD_LEARNING
F_F_124["F-124 Project Marketplace P5 Ph5"]
F_F_124 -.-> MOD_GOVERNANCE
F_F_129["F-129 Leadership Development P3 Ph5"]
F_F_129 -.-> MOD_GOVERNANCE
F_F_132["F-132 Scholarship Discovery P3 Ph6"]
F_F_132 -.-> MOD_SEARCH
F_F_136["F-136 Micro-Learning P2 Ph4"]
F_F_136 -.-> MOD_LEARNING
F_F_137["F-137 Spaced Repetition P2 Ph6"]
F_F_137 -.-> MOD_GOVERNANCE
F_F_138["F-138 Study Accountability Partners P3 Ph6"]
F_F_138 -.-> MOD_IDENTITY
F_F_157["F-157 Skills Co-Learning Path Optimizer P4 Ph5"]
F_F_157 -.-> MOD_EVIDENCE
end
subgraph FC_ASSESSMENT["Assessment capabilities"]
F_F_08["F-08 Challenges Arena P9 Ph1"]
F_F_08 -.-> MOD_ASSESSMENT
F_F_76["F-76 Coding Contests & Live Leaderboards P5 Ph9"]
F_F_76 -.-> MOD_GOVERNANCE
F_F_77["F-77 Skill Certification Exams P8 Ph3"]
F_F_77 -.-> MOD_EVIDENCE
F_F_115["F-115 Certification Exam Platform P9 Ph3"]
F_F_115 -.-> MOD_ASSESSMENT
end
subgraph FC_SOCIAL["Social capabilities"]
F_F_09["F-09 Professional Networking P8 Ph2"]
F_F_09 -.-> MOD_NETWORK
end
F_F_01 --> F_F_03
F_F_01 --> F_F_04
F_F_12 --> F_F_04
F_F_01 --> F_F_07
F_F_12 --> F_F_07
F_F_01 --> F_F_08
F_F_12 --> F_F_08
F_F_12 --> F_F_09
F_F_01 --> F_F_10
F_F_12 --> F_F_11
F_F_01 --> F_F_12
F_F_12 --> F_F_13
F_F_01 --> F_F_14
F_F_01 --> F_F_15
F_F_01 --> F_F_16
F_F_01 --> F_F_17
F_F_01 --> F_F_18
F_F_01 --> F_F_19
F_F_01 --> F_F_20
F_F_01 --> F_F_21
F_F_01 --> F_F_24
F_F_12 --> F_F_26
F_F_01 --> F_F_40
F_F_01 --> F_F_48
F_F_12 --> F_F_53
F_F_12 --> F_F_54
F_F_12 --> F_F_56
F_F_12 --> F_F_60
F_F_12 --> F_F_64
F_F_12 --> F_F_75
F_F_12 --> F_F_80
F_F_12 --> F_F_81
F_F_12 --> F_F_84
F_F_12 --> F_F_85
F_F_26 --> F_F_89
F_F_12 --> F_F_89
F_F_12 --> F_F_90
F_F_12 --> F_F_91
F_F_12 --> F_F_92
F_F_12 --> F_F_94
F_F_12 --> F_F_96
F_F_26 --> F_F_96
F_F_12 --> F_F_99
F_F_26 --> F_F_101
F_F_12 --> F_F_108
F_F_12 --> F_F_110
F_F_13 --> F_F_112
F_F_12 --> F_F_112
F_F_01 --> F_F_120
F_F_12 --> F_F_121
F_F_26 --> F_F_124
F_F_12 --> F_F_125
F_F_26 --> F_F_133
F_F_26 --> F_F_134
F_F_26 --> F_F_143
F_F_26 --> F_F_164
F_F_03 -.-> GOAL
F_F_03 --> F_F_48
F_F_04 -.-> DISCOVER
F_F_04 --> F_F_05
F_F_04 --> F_F_06
F_F_05 --> F_F_06
F_F_04 --> F_F_25
F_F_04 --> F_F_32
F_F_04 --> F_F_34
F_F_04 --> F_F_36
F_F_05 --> F_F_37
F_F_04 --> F_F_85
F_F_04 --> F_F_86
F_F_04 --> F_F_87
F_F_04 --> F_F_97
F_F_04 --> F_F_114
F_F_04 --> F_F_117
F_F_04 --> F_F_122
F_F_04 --> F_F_130
F_F_04 --> F_F_131
F_F_04 --> F_F_142
F_F_04 --> F_F_173
F_F_06 -.-> INTERVIEW
F_F_56 --> F_F_75
F_F_06 --> F_F_85
F_F_06 --> F_F_86
F_F_56 --> F_F_86
F_F_56 --> F_F_87
F_F_06 --> F_F_88
F_F_06 --> F_F_93
F_F_06 --> F_F_97
F_F_56 --> F_F_98
F_F_06 --> F_F_102
F_F_06 --> F_F_103
F_F_92 --> F_F_103
F_F_06 --> F_F_104
F_F_102 --> F_F_105
F_F_59 --> F_F_113
F_F_06 --> F_F_113
F_F_06 --> F_F_114
F_F_06 --> F_F_119
F_F_56 --> F_F_121
F_F_06 --> F_F_122
F_F_56 --> F_F_127
F_F_06 --> F_F_141
F_F_56 --> F_F_149
F_F_102 --> F_F_154
F_F_92 --> F_F_158
F_F_102 --> F_F_166
F_F_103 --> F_F_167
F_F_56 --> F_F_171
F_F_07 -.-> LEARN
F_F_07 --> F_F_22
F_F_07 --> F_F_34
F_F_07 --> F_F_40
F_F_07 --> F_F_42
F_F_07 --> F_F_52
F_F_07 --> F_F_66
F_F_07 --> F_F_67
F_F_07 --> F_F_68
F_F_07 --> F_F_69
F_F_07 --> F_F_70
F_F_66 --> F_F_70
F_F_07 --> F_F_71
F_F_07 --> F_F_72
F_F_07 --> F_F_73
F_F_07 --> F_F_74
F_F_66 --> F_F_74
F_F_07 --> F_F_82
F_F_07 --> F_F_84
F_F_07 --> F_F_95
F_F_07 --> F_F_99
F_F_07 --> F_F_100
F_F_69 --> F_F_100
F_F_07 --> F_F_106
F_F_70 --> F_F_106
F_F_07 --> F_F_107
F_F_71 --> F_F_107
F_F_07 --> F_F_111
F_F_07 --> F_F_114
F_F_45 --> F_F_115
F_F_07 --> F_F_116
F_F_44 --> F_F_116
F_F_07 --> F_F_124
F_F_100 --> F_F_124
F_F_07 --> F_F_129
F_F_100 --> F_F_130
F_F_124 --> F_F_130
F_F_07 --> F_F_132
F_F_100 --> F_F_133
F_F_07 --> F_F_136
F_F_07 --> F_F_137
F_F_68 --> F_F_137
F_F_07 --> F_F_138
F_F_72 --> F_F_144
F_F_72 --> F_F_148
F_F_07 --> F_F_155
F_F_07 --> F_F_157
F_F_132 --> F_F_161
F_F_08 -.-> PRACTICE
F_F_08 --> F_F_22
F_F_115 --> F_F_45
F_F_08 --> F_F_76
F_F_08 --> F_F_77
F_F_08 --> F_F_78
F_F_08 --> F_F_84
F_F_08 --> F_F_88
F_F_08 --> F_F_91
F_F_08 --> F_F_92
F_F_08 --> F_F_104
F_F_77 --> F_F_115
F_F_08 --> F_F_134
F_F_08 --> F_F_135
F_F_09 --> F_F_30
F_F_09 --> F_F_108
F_F_09 --> F_F_121
F_F_09 --> F_F_125
F_F_09 --> F_F_139
F_F_09 --> F_F_140
F_F_09 --> F_F_142
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
DISCOVER["Discover: search / recommendations / recruiter discovery"]
F_F_10["F-10 Direct Messaging P10 Ph0"]
F_F_101["F-101 Badge Marketplace & Recognition P4 Ph8"]
F_F_104["F-104 Pre-Hire Assessment Customization P7 Ph3"]
F_F_105["F-105 Post-Hire Analytics & ROI Tracking P4 Ph4"]
F_F_108["F-108 Expert Network Matching P4 Ph7"]
F_F_11["F-11 AI Career Assistant (Basic) P8 Ph1/Ph4"]
F_F_110["F-110 Verified Skill Endorsements P7 Ph8"]
F_F_112["F-112 Resume Parsing & Optimization P6 Ph8"]
F_F_114["F-114 Learning Impact Tracking P9 Ph4"]
F_F_116["F-116 Accessibility & Inclusive Learning P7 Ph8"]
F_F_117["F-117 Mobile-First Job Application P5 Ph8"]
F_F_119["F-119 Diversity & Inclusion Analytics P4 Ph8"]
F_F_120["F-120 API & Integration Platform P2 Ph10"]
F_F_121["F-121 Warm Introduction Paths P8 Ph4"]
F_F_122["F-122 Application Feedback Loop P9 Ph3"]
F_F_125["F-125 Alumni Networks P7 Ph4"]
F_F_127["F-127 Company Culture Assessment P4 Ph5"]
F_F_130["F-130 Freelance Marketplace P3 Ph7"]
F_F_131["F-131 Apprenticeship Matching P3 Ph6"]
F_F_133["F-133 Volunteer Matching P2 Ph7"]
F_F_134["F-134 Code Review Practice P4 Ph5"]
F_F_135["F-135 System Design Practice P4 Ph5"]
F_F_139["F-139 Local Communities & Meetups P3 Ph7"]
F_F_14["F-14 Notification Center P10 Ph0"]
F_F_140["F-140 Affinity Groups P3 Ph7"]
F_F_141["F-141 Onboarding Preparation P1 Ph8"]
F_F_142["F-142 Referral Request System P8 Ph4"]
F_F_143["F-143 OSS Contribution Discovery P4 Ph8"]
F_F_144["F-144 Reputation Engine (multi-context) P9 Ph2"]
F_F_148["F-148 Instructor Reputation System P8 Ph7"]
F_F_149["F-149 Employer Reputation & Brand System P7 Ph8"]
F_F_154["F-154 Interview Prediction & Benchmarking P6 Ph4"]
F_F_155["F-155 Adaptive Learning System P6 Ph5"]
F_F_16["F-16 Billing & Subscriptions P7 Ph5"]
F_F_161["F-161 Internal Mobility & Succession Platform P3 Ph6–7"]
F_F_164["F-164 Skills Evidence Narrative & Storytelling P4 Ph5"]
F_F_166["F-166 Interview Performance Benchmarking P5 Ph4"]
F_F_167["F-167 Candidate Comparison & Rubric (Enhanced) P5 Ph3"]
F_F_17["F-17 Admin Console P10 Ph0"]
F_F_171["F-171 Employer Brand Management System P3 Ph8"]
F_F_173["F-173 Company-to-Skills Mapping P3 Ph4"]
F_F_18["F-18 Chrome Extension Companion P5 Ph2"]
F_F_19["F-19 Product Analytics P7 Ph1"]
F_F_22["F-22 Gamification & XP Ledger P8 Ph1"]
F_F_24["F-24 Trust, Safety & Moderation P8 Ph2"]
F_F_30["F-30 Networking Stale-Request Nudges P6 Ph2"]
F_F_32["F-32 Saved Searches & Job Alerts P7 Ph2"]
F_F_34["F-34 Multi-Entity Backend Search P7 Ph2"]
F_F_36["F-36 Application Draft Autosave P7 Ph1"]
F_F_40["F-40 Institutional Managed Learning P8 Ph3"]
F_F_42["F-42 Provider-Agnostic Media Engine P8 Ph2"]
F_F_48["F-48 OS Shell & Workbench P4 Ph2+"]
F_F_52["F-52 Certificate Verification P8 Ph3"]
F_F_53["F-53 Professional Social Graph & Feed P5 Ph8"]
F_F_54["F-54 Content Publishing P5 Ph8"]
F_F_60["F-60 Profile Views & Privacy Controls P6 Ph8"]
F_F_64["F-64 LinkedIn Migration Engine P5 Ph1/2"]
F_F_75["F-75 Employer Insights P7 Ph9"]
F_F_80["F-80 Profile Enhancements P6 Ph1/Ph8"]
F_F_81["F-81 Identity Verification P3 Ph9"]
F_F_82["F-82 Student Learning Analytics P6 Ph7"]
F_F_84["F-84 Skills Graph & Taxonomy P10 Ph1–2"]
F_F_85["F-85 Career Graph & Progression P9 Ph3"]
F_F_86["F-86 Salary Intelligence P9 Ph3"]
F_F_87["F-87 Interview Experience Repository P7 Ph4"]
F_F_88["F-88 Technical Interview Platform P9 Ph3"]
F_F_89["F-89 Contribution Verification System P5 Ph8"]
F_F_90["F-90 Peer Mentorship & Advisor Network P5 Ph4"]
F_F_91["F-91 Career Readiness Assessment P9 Ph2"]
F_F_93["F-93 Interview Video Recording & AI Feedback P7 Ph4"]
F_F_94["F-94 Verified Work History & References P7 Ph3"]
F_F_95["F-95 Career Transition Planning P7 Ph4"]
F_F_96["F-96 Skill Evidence & Digital Credentials P10 Ph2"]
F_F_97["F-97 Real-Time Job Market Analytics P5 Ph4"]
F_F_98["F-98 Employer Equity & Compensation Intelligence P7 Ph3"]
F_F_99["F-99 AI Career Coach (Enhanced) P7 Ph4"]
GOAL["Goal / target role / career intent"]
INTERVIEW["Interview: assessment / human scorecard / feedback"]
LEARN["Learn: course / lesson / path"]
MOD_AI["AI: assistant, conversations, policy, quota"]
MOD_ASSESSMENT["ASSESSMENT: challenges, exams, interviews, scorecards"]
MOD_EVIDENCE["EVIDENCE: skills, evidence, work history, credentials, freshness"]
MOD_GOVERNANCE["GOVERNANCE: admin, moderation, settings, privacy, exports, erasure"]
MOD_IDENTITY["IDENTITY: auth, profile, sessions, account lifecycle"]
MOD_INTELLIGENCE["INTELLIGENCE: career, salary, forecasts, recommendations, talent pools, segmentation"]
MOD_JOBS["JOBS: organizations, jobs, applications, feedback, templates, saved jobs"]
MOD_LEARNING["LEARNING: courses, modules, lessons, enrollments, learning impact"]
MOD_NETWORK["NETWORK: connections, messaging, warm introductions, referrals, alumni"]
MOD_SEARCH["SEARCH: search, autocomplete, saved searches, alerts"]
PRACTICE["Practice: challenge / assessment / interview prep"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class DISCOVER,F_F_10,F_F_101,F_F_104,F_F_105,F_F_108,F_F_11,F_F_110,F_F_112,F_F_114,F_F_116,F_F_117,F_F_119,F_F_120,F_F_121,F_F_122,F_F_125,F_F_127,F_F_130,F_F_131,F_F_133,F_F_134,F_F_135,F_F_139,F_F_14,F_F_140,F_F_141,F_F_142,F_F_143,F_F_144,F_F_148,F_F_149,F_F_154,F_F_155,F_F_16,F_F_161,F_F_164,F_F_166,F_F_167,F_F_17,F_F_171,F_F_173,F_F_18,F_F_19,F_F_22,F_F_24,F_F_30,F_F_32,F_F_34,F_F_36,F_F_40,F_F_42,F_F_48,F_F_52,F_F_53,F_F_54,F_F_60,F_F_64,F_F_75,F_F_80,F_F_81,F_F_82,F_F_84,F_F_85,F_F_86,F_F_87,F_F_88,F_F_89,F_F_90,F_F_91,F_F_93,F_F_94,F_F_95,F_F_96,F_F_97,F_F_98,F_F_99,GOAL,INTERVIEW,LEARN,MOD_AI,MOD_ASSESSMENT,MOD_EVIDENCE,MOD_GOVERNANCE,MOD_IDENTITY,MOD_INTELLIGENCE,MOD_JOBS,MOD_LEARNING,MOD_NETWORK,MOD_SEARCH,PRACTICE ext
```

### 04 Canonical 173-feature portfolio, part 2 of 3

```mermaid
flowchart LR
subgraph FEATURESET_P2["04 Canonical 173-feature portfolio | registry identity; not proof of implementation (part 2 of 3)"]
subgraph FC_COMMUNICATION["Communication capabilities"]
F_F_10["F-10 Direct Messaging P10 Ph0"]
F_F_10 -.-> MOD_GOVERNANCE
F_F_14["F-14 Notification Center P10 Ph0"]
F_F_14 -.-> MOD_COMMUNICATION
F_F_29["F-29 Scheduled Notification Digest P7 Ph2"]
F_F_29 -.-> MOD_COMMUNICATION
F_F_33["F-33 Video Interview Rooms P8 Ph3"]
F_F_33 -.-> MOD_ASSESSMENT
F_F_38["F-38 Legacy Chat Service (DEPRECATED) P0 – deprecated/not recommended"]
F_F_38 -.-> MOD_GOVERNANCE
end
subgraph FC_AI["AI capabilities"]
F_F_11["F-11 AI Career Assistant (Basic) P8 Ph1/Ph4"]
F_F_11 -.-> MOD_INTELLIGENCE
F_F_99["F-99 AI Career Coach (Enhanced) P7 Ph4"]
F_F_99 -.-> MOD_INTELLIGENCE
end
subgraph FC_MONETIZATION["Monetization capabilities"]
F_F_16["F-16 Billing & Subscriptions P7 Ph5"]
F_F_16 -.-> MOD_BILLING
end
subgraph FC_GOVERNANCE["Governance capabilities"]
F_F_17["F-17 Admin Console P10 Ph0"]
F_F_17 -.-> MOD_GOVERNANCE
end
subgraph FC_EDGE["Edge capabilities"]
F_F_18["F-18 Chrome Extension Companion P5 Ph2"]
F_F_18 -.-> MOD_GOVERNANCE
F_F_27["F-27 Local Resume Match Preview P6 Ph2"]
F_F_27 -.-> MOD_GOVERNANCE
F_F_28["F-28 External Job Page Scanner P6 Ph2"]
F_F_28 -.-> MOD_JOBS
end
subgraph FC_TELEMETRY["Telemetry capabilities"]
F_F_19["F-19 Product Analytics P7 Ph1"]
F_F_19 -.-> MOD_GOVERNANCE
end
subgraph FC_ENGAGEMENT["Engagement capabilities"]
F_F_22["F-22 Gamification & XP Ledger P8 Ph1"]
F_F_22 -.-> MOD_COMMUNITY
F_F_23["F-23 Leaderboard & Badges P7 Ph2"]
F_F_23 -.-> MOD_COMMUNITY
F_F_30["F-30 Networking Stale-Request Nudges P6 Ph2"]
F_F_30 -.-> MOD_NETWORK
end
subgraph FC_SAFETY["Safety capabilities"]
F_F_24["F-24 Trust, Safety & Moderation P8 Ph2"]
F_F_24 -.-> MOD_GOVERNANCE
end
subgraph FC_ANALYTICS["Analytics capabilities"]
F_F_31["F-31 KPI Aggregation & Rollups P6 Ph2"]
F_F_31 -.-> MOD_GOVERNANCE
F_F_82["F-82 Student Learning Analytics P6 Ph7"]
F_F_82 -.-> MOD_LEARNING
F_F_105["F-105 Post-Hire Analytics & ROI Tracking P4 Ph4"]
F_F_105 -.-> MOD_GOVERNANCE
F_F_114["F-114 Learning Impact Tracking P9 Ph4"]
F_F_114 -.-> MOD_LEARNING
F_F_160["F-160 Talent Segmentation & Classification P5 Ph4"]
F_F_160 -.-> MOD_INTELLIGENCE
F_F_165["F-165 Diversity, Equity & Inclusion Data System P3 Ph8"]
F_F_165 -.-> MOD_GOVERNANCE
F_F_166["F-166 Interview Performance Benchmarking P5 Ph4"]
F_F_166 -.-> MOD_ASSESSMENT
F_F_168["F-168 Hiring Prediction & Success Modeling P3 Ph5"]
F_F_168 -.-> MOD_JOBS
F_F_172["F-172 Advanced Compensation Intelligence P4 Ph8"]
F_F_172 -.-> MOD_GOVERNANCE
end
subgraph FC_CANDIDATE["Candidate capabilities"]
F_F_32["F-32 Saved Searches & Job Alerts P7 Ph2"]
F_F_32 -.-> MOD_JOBS
F_F_36["F-36 Application Draft Autosave P7 Ph1"]
F_F_36 -.-> MOD_JOBS
F_F_87["F-87 Interview Experience Repository P7 Ph4"]
F_F_87 -.-> MOD_ASSESSMENT
F_F_112["F-112 Resume Parsing & Optimization P6 Ph8"]
F_F_112 -.-> MOD_GOVERNANCE
F_F_117["F-117 Mobile-First Job Application P5 Ph8"]
F_F_117 -.-> MOD_JOBS
end
subgraph FC_PLATFORM["Platform capabilities"]
F_F_34["F-34 Multi-Entity Backend Search P7 Ph2"]
F_F_34 -.-> MOD_SEARCH
F_F_39["F-39 Unified Backend Stub (DEPRECATED) P0 – deprecated/not recommended"]
F_F_39 -.-> MOD_GOVERNANCE
F_F_42["F-42 Provider-Agnostic Media Engine P8 Ph2"]
F_F_42 -.-> MOD_GOVERNANCE
F_F_51["F-51 Media Health Monitoring P6 Ph4"]
F_F_51 -.-> MOD_GOVERNANCE
F_F_84["F-84 Skills Graph & Taxonomy P10 Ph1–2"]
F_F_84 -.-> MOD_EVIDENCE
F_F_116["F-116 Accessibility & Inclusive Learning P7 Ph8"]
F_F_116 -.-> MOD_LEARNING
F_F_120["F-120 API & Integration Platform P2 Ph10"]
F_F_120 -.-> MOD_GOVERNANCE
F_F_144["F-144 Reputation Engine (multi-context) P9 Ph2"]
F_F_144 -.-> MOD_COMMUNITY
F_F_145["F-145 Recommendation Engine Core P8 Ph2–3"]
F_F_145 -.-> MOD_INTELLIGENCE
F_F_146["F-146 Activity & Contribution Tracking P7 Ph3"]
F_F_146 -.-> MOD_COMMUNITY
F_F_147["F-147 Unified Search & Discovery P8 Ph2"]
F_F_147 -.-> MOD_SEARCH
end
subgraph FC_ADMINISTRATION["Administration capabilities"]
F_F_35["F-35 Feature Flag Console P6 Ph2"]
F_F_35 -.-> MOD_GOVERNANCE
F_F_83["F-83 Admin Platform Expansion P3 Ph8"]
F_F_83 -.-> MOD_COMMUNITY
end
subgraph FC_INSTITUTIONS["Institutions capabilities"]
F_F_40["F-40 Institutional Managed Learning P8 Ph3"]
F_F_40 -.-> MOD_LEARNING
F_F_41["F-41 Procurement & Seat Licensing P6 Ph6"]
F_F_41 -.-> MOD_GOVERNANCE
F_F_43["F-43 B2B2C Graduation Flywheel P6 Ph3"]
F_F_43 -.-> MOD_GOVERNANCE
F_F_46["F-46 Institutional Analytics P6 Ph3"]
F_F_46 -.-> MOD_GOVERNANCE
F_F_47["F-47 Faculty Dashboard P6 Ph3"]
F_F_47 -.-> MOD_GOVERNANCE
F_F_50["F-50 Institutional Course Marketplace P6 Ph3"]
F_F_50 -.-> MOD_LEARNING
end
subgraph FC_OS["OS capabilities"]
F_F_48["F-48 OS Shell & Workbench P4 Ph2+"]
F_F_48 -.-> MOD_GOVERNANCE
F_F_49["F-49 Automation & Agents P4 Ph3+"]
F_F_49 -.-> MOD_GOVERNANCE
end
subgraph FC_VERIFICATION["Verification capabilities"]
F_F_52["F-52 Certificate Verification P8 Ph3"]
F_F_52 -.-> MOD_EVIDENCE
F_F_81["F-81 Identity Verification P3 Ph9"]
F_F_81 -.-> MOD_IDENTITY
F_F_89["F-89 Contribution Verification System P5 Ph8"]
F_F_89 -.-> MOD_EVIDENCE
F_F_94["F-94 Verified Work History & References P7 Ph3"]
F_F_94 -.-> MOD_EVIDENCE
F_F_96["F-96 Skill Evidence & Digital Credentials P10 Ph2"]
F_F_96 -.-> MOD_EVIDENCE
F_F_110["F-110 Verified Skill Endorsements P7 Ph8"]
F_F_110 -.-> MOD_EVIDENCE
F_F_123["F-123 Skill Decay Tracking (Freshness Engine) P9 Ph3"]
F_F_123 -.-> MOD_EVIDENCE
F_F_162["F-162 Verified Work History Network & Graph P5 Ph4"]
F_F_162 -.-> MOD_EVIDENCE
end
subgraph FC_NETWORKING["Networking capabilities"]
F_F_53["F-53 Professional Social Graph & Feed P5 Ph8"]
F_F_53 -.-> MOD_GOVERNANCE
F_F_54["F-54 Content Publishing P5 Ph8"]
F_F_54 -.-> MOD_GOVERNANCE
F_F_58["F-58 Written Recommendations P6 Ph8"]
F_F_58 -.-> MOD_INTELLIGENCE
F_F_60["F-60 Profile Views & Privacy Controls P6 Ph8"]
F_F_60 -.-> MOD_IDENTITY
F_F_79["F-79 Articles & Newsletters P5 Ph8"]
F_F_79 -.-> MOD_GOVERNANCE
F_F_108["F-108 Expert Network Matching P4 Ph7"]
F_F_108 -.-> MOD_NETWORK
F_F_121["F-121 Warm Introduction Paths P8 Ph4"]
F_F_121 -.-> MOD_NETWORK
F_F_125["F-125 Alumni Networks P7 Ph4"]
F_F_125 -.-> MOD_NETWORK
F_F_139["F-139 Local Communities & Meetups P3 Ph7"]
F_F_139 -.-> MOD_GOVERNANCE
end
subgraph FC_COMMUNITY["Community capabilities"]
F_F_55["F-55 Groups & Communities P5 Ph8"]
F_F_55 -.-> MOD_GOVERNANCE
F_F_57["F-57 Events & Webinars P5 Ph8"]
F_F_57 -.-> MOD_GOVERNANCE
F_F_90["F-90 Peer Mentorship & Advisor Network P5 Ph4"]
F_F_90 -.-> MOD_NETWORK
F_F_133["F-133 Volunteer Matching P2 Ph7"]
F_F_133 -.-> MOD_GOVERNANCE
F_F_140["F-140 Affinity Groups P3 Ph7"]
F_F_140 -.-> MOD_GOVERNANCE
F_F_169["F-169 Community Contribution Scoring & Recognition P5 Ph7"]
F_F_169 -.-> MOD_COMMUNITY
F_F_170["F-170 Expert Network (Enhanced) P4 Ph7"]
F_F_170 -.-> MOD_NETWORK
end
subgraph FC_BUSINESS["Business capabilities"]
F_F_61["F-61 Premium Candidate Tier (OD-34 gated) P4 Ph10+"]
F_F_61 -.-> MOD_GOVERNANCE
F_F_62["F-62 Sponsored Content (NOT RECOMMENDED) P0 Ph10+ deprecated/not recommended"]
F_F_62 -.-> MOD_INTELLIGENCE
end
subgraph FC_INTELLIGENCE["Intelligence capabilities"]
F_F_63["F-63 Business-Development Graph (NOT RECOMMENDED) P0 Ph10+ deprecated/not recommended"]
F_F_63 -.-> MOD_INTELLIGENCE
F_F_75["F-75 Employer Insights P7 Ph9"]
F_F_75 -.-> MOD_GOVERNANCE
F_F_85["F-85 Career Graph & Progression P9 Ph3"]
F_F_85 -.-> MOD_INTELLIGENCE
F_F_86["F-86 Salary Intelligence P9 Ph3"]
F_F_86 -.-> MOD_INTELLIGENCE
F_F_97["F-97 Real-Time Job Market Analytics P5 Ph4"]
F_F_97 -.-> MOD_JOBS
F_F_98["F-98 Employer Equity & Compensation Intelligence P7 Ph3"]
F_F_98 -.-> MOD_GOVERNANCE
F_F_118["F-118 Emerging Skills Detection P4 Ph8"]
F_F_118 -.-> MOD_EVIDENCE
F_F_151["F-151 Skill Supply/Demand Forecasting P7 Ph4"]
F_F_151 -.-> MOD_EVIDENCE
F_F_152["F-152 Career Trajectory Analysis P7 Ph4"]
F_F_152 -.-> MOD_INTELLIGENCE
F_F_153["F-153 Learning Impact Dashboard (Enhanced) P7 Ph4"]
F_F_153 -.-> MOD_LEARNING
F_F_154["F-154 Interview Prediction & Benchmarking P6 Ph4"]
F_F_154 -.-> MOD_ASSESSMENT
F_F_173["F-173 Company-to-Skills Mapping P3 Ph4"]
F_F_173 -.-> MOD_EVIDENCE
end
subgraph FC_INTEGRATION["Integration capabilities"]
F_F_64["F-64 LinkedIn Migration Engine P5 Ph1/2"]
F_F_64 -.-> MOD_GOVERNANCE
end
subgraph FC_FOUNDATION["Foundation capabilities"]
F_F_65["F-65 LinkedIn Decoupling & Independence P8 Ph1/2"]
F_F_65 -.-> MOD_GOVERNANCE
end
subgraph FC_PROFILE["Profile capabilities"]
F_F_80["F-80 Profile Enhancements P6 Ph1/Ph8"]
F_F_80 -.-> MOD_IDENTITY
end
subgraph FC_HIRING["Hiring capabilities"]
F_F_88["F-88 Technical Interview Platform P9 Ph3"]
F_F_88 -.-> MOD_ASSESSMENT
F_F_93["F-93 Interview Video Recording & AI Feedback P7 Ph4"]
F_F_93 -.-> MOD_ASSESSMENT
F_F_104["F-104 Pre-Hire Assessment Customization P7 Ph3"]
F_F_104 -.-> MOD_ASSESSMENT
F_F_119["F-119 Diversity & Inclusion Analytics P4 Ph8"]
F_F_119 -.-> MOD_GOVERNANCE
F_F_167["F-167 Candidate Comparison & Rubric (Enhanced) P5 Ph3"]
F_F_167 -.-> MOD_GOVERNANCE
end
F_F_14 --> F_F_29
F_F_10 --> F_F_33
F_F_10 --> F_F_59
F_F_33 --> F_F_88
F_F_10 --> F_F_90
F_F_33 --> F_F_93
F_F_10 --> F_F_100
F_F_10 --> F_F_107
F_F_10 --> F_F_108
F_F_33 --> F_F_117
F_F_33 --> F_F_141
F_F_11 --> F_F_44
F_F_16 --> F_F_41
F_F_16 --> F_F_73
F_F_17 --> F_F_35
F_F_17 --> F_F_83
F_F_18 --> F_F_27
F_F_18 --> F_F_28
F_F_19 --> F_F_31
F_F_22 --> F_F_23
F_F_23 --> F_F_101
F_F_114 --> F_F_153
F_F_105 --> F_F_154
F_F_114 --> F_F_157
F_F_105 --> F_F_168
F_F_87 --> F_F_126
F_F_42 --> F_F_44
F_F_42 --> F_F_50
F_F_42 --> F_F_51
F_F_42 --> F_F_66
F_F_145 --> F_F_67
F_F_84 --> F_F_85
F_F_84 --> F_F_91
F_F_34 --> F_F_92
F_F_84 --> F_F_95
F_F_84 --> F_F_99
F_F_84 --> F_F_106
F_F_84 --> F_F_118
F_F_34 --> F_F_120
F_F_84 --> F_F_123
F_F_84 --> F_F_129
F_F_42 --> F_F_136
F_F_84 --> F_F_145
F_F_144 --> F_F_145
F_F_84 --> F_F_146
F_F_144 --> F_F_146
F_F_84 --> F_F_147
F_F_145 --> F_F_147
F_F_144 --> F_F_148
F_F_144 --> F_F_149
F_F_144 --> F_F_150
F_F_84 --> F_F_151
F_F_84 --> F_F_155
F_F_145 --> F_F_155
F_F_145 --> F_F_156
F_F_84 --> F_F_157
F_F_84 --> F_F_158
F_F_144 --> F_F_158
F_F_84 --> F_F_159
F_F_144 --> F_F_159
F_F_84 --> F_F_160
F_F_144 --> F_F_160
F_F_84 --> F_F_161
F_F_84 --> F_F_162
F_F_144 --> F_F_169
F_F_144 --> F_F_170
F_F_84 --> F_F_173
F_F_40 --> F_F_41
F_F_40 --> F_F_43
F_F_40 --> F_F_45
F_F_40 --> F_F_46
F_F_40 --> F_F_47
F_F_40 --> F_F_50
F_F_40 --> F_F_56
F_F_40 --> F_F_125
F_F_40 --> F_F_131
F_F_40 --> F_F_132
F_F_48 --> F_F_49
F_F_96 -.-> VERIFY
F_F_96 --> F_F_92
F_F_96 --> F_F_110
F_F_96 --> F_F_123
F_F_89 --> F_F_143
F_F_96 --> F_F_144
F_F_123 --> F_F_146
F_F_110 --> F_F_150
F_F_123 --> F_F_159
F_F_94 --> F_F_162
F_F_96 --> F_F_163
F_F_96 --> F_F_164
F_F_53 --> F_F_55
F_F_53 --> F_F_57
F_F_53 --> F_F_58
F_F_60 --> F_F_61
F_F_54 --> F_F_79
F_F_58 --> F_F_94
F_F_58 --> F_F_110
F_F_125 --> F_F_121
F_F_58 --> F_F_144
F_F_55 --> F_F_90
F_F_55 --> F_F_111
F_F_90 --> F_F_126
F_F_55 --> F_F_138
F_F_55 --> F_F_139
F_F_57 --> F_F_139
F_F_55 --> F_F_140
F_F_55 --> F_F_169
F_F_90 --> F_F_170
F_F_86 --> F_F_98
F_F_86 --> F_F_109
F_F_98 --> F_F_109
F_F_75 --> F_F_127
F_F_86 --> F_F_128
F_F_98 --> F_F_128
F_F_75 --> F_F_149
F_F_86 --> F_F_151
F_F_97 --> F_F_151
F_F_85 --> F_F_152
F_F_86 --> F_F_152
F_F_85 --> F_F_153
F_F_86 --> F_F_153
F_F_85 --> F_F_160
F_F_75 --> F_F_171
F_F_86 --> F_F_172
F_F_98 --> F_F_172
F_F_64 --> F_F_65
F_F_88 --> F_F_87
F_F_88 --> F_F_93
F_F_88 --> F_F_102
F_F_88 --> F_F_104
F_F_93 --> F_F_105
F_F_88 --> F_F_126
F_F_88 --> F_F_135
F_F_93 --> F_F_152
F_F_88 --> F_F_154
F_F_119 --> F_F_165
F_F_88 --> F_F_166
F_F_88 --> F_F_167
F_F_88 --> F_F_168
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
F_F_100["F-100 Peer Project Collaboration P4 Ph5"]
F_F_101["F-101 Badge Marketplace & Recognition P4 Ph8"]
F_F_102["F-102 Hiring Manager Portal P8 Ph3"]
F_F_106["F-106 Skill Prerequisite Engine P7 Ph5"]
F_F_107["F-107 Live Q&A with Instructors P6 Ph5"]
F_F_109["F-109 Salary Negotiation Guidance P5 Ph8"]
F_F_111["F-111 Industry-Specific Learning Hubs P4 Ph8"]
F_F_126["F-126 Interview Prep Marketplace P5 Ph4"]
F_F_127["F-127 Company Culture Assessment P4 Ph5"]
F_F_128["F-128 Offer Comparison Tool P7 Ph4"]
F_F_129["F-129 Leadership Development P3 Ph5"]
F_F_131["F-131 Apprenticeship Matching P3 Ph6"]
F_F_132["F-132 Scholarship Discovery P3 Ph6"]
F_F_135["F-135 System Design Practice P4 Ph5"]
F_F_136["F-136 Micro-Learning P2 Ph4"]
F_F_138["F-138 Study Accountability Partners P3 Ph6"]
F_F_141["F-141 Onboarding Preparation P1 Ph8"]
F_F_143["F-143 OSS Contribution Discovery P4 Ph8"]
F_F_148["F-148 Instructor Reputation System P8 Ph7"]
F_F_149["F-149 Employer Reputation & Brand System P7 Ph8"]
F_F_150["F-150 Peer Credibility Networks P7 Ph8"]
F_F_155["F-155 Adaptive Learning System P6 Ph5"]
F_F_156["F-156 Professional Development Plan System P6 Ph4–5"]
F_F_157["F-157 Skills Co-Learning Path Optimizer P4 Ph5"]
F_F_158["F-158 Talent Pool Intelligence & Analytics P6 Ph3"]
F_F_159["F-159 Behavioral Talent Discovery P6 Ph4"]
F_F_161["F-161 Internal Mobility & Succession Platform P3 Ph6–7"]
F_F_163["F-163 Credential Wallet & Portability P3 Ph5"]
F_F_164["F-164 Skills Evidence Narrative & Storytelling P4 Ph5"]
F_F_171["F-171 Employer Brand Management System P3 Ph8"]
F_F_44["F-44 AI Media Enrichment P6 Ph4"]
F_F_45["F-45 Proctoring (Third-Party, vendor-gated OD-35) P4 Ph10"]
F_F_56["F-56 Organization & Institution Pages P5 Ph8"]
F_F_59["F-59 Outreach Credits (TalentMail) P5 Ph8"]
F_F_66["F-66 Course Creation Studio P8 Ph7"]
F_F_67["F-67 Categories, Discovery & Comparison P6 Ph7"]
F_F_73["F-73 Course Commerce P6 Ph7"]
F_F_91["F-91 Career Readiness Assessment P9 Ph2"]
F_F_92["F-92 Advanced Recruiter Search P9 Ph3"]
F_F_95["F-95 Career Transition Planning P7 Ph4"]
MOD_ASSESSMENT["ASSESSMENT: challenges, exams, interviews, scorecards"]
MOD_BILLING["BILLING: plans, subscriptions, invoices, entitlements, Stripe"]
MOD_COMMUNICATION["COMMUNICATION: notifications, email delivery"]
MOD_COMMUNITY["COMMUNITY: activity, reputation, endorsements, gamification"]
MOD_EVIDENCE["EVIDENCE: skills, evidence, work history, credentials, freshness"]
MOD_GOVERNANCE["GOVERNANCE: admin, moderation, settings, privacy, exports, erasure"]
MOD_IDENTITY["IDENTITY: auth, profile, sessions, account lifecycle"]
MOD_INTELLIGENCE["INTELLIGENCE: career, salary, forecasts, recommendations, talent pools, segmentation"]
MOD_JOBS["JOBS: organizations, jobs, applications, feedback, templates, saved jobs"]
MOD_LEARNING["LEARNING: courses, modules, lessons, enrollments, learning impact"]
MOD_NETWORK["NETWORK: connections, messaging, warm introductions, referrals, alumni"]
MOD_SEARCH["SEARCH: search, autocomplete, saved searches, alerts"]
VERIFY["Verify: referee / credential / skill endorsement"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class F_F_100,F_F_101,F_F_102,F_F_106,F_F_107,F_F_109,F_F_111,F_F_126,F_F_127,F_F_128,F_F_129,F_F_131,F_F_132,F_F_135,F_F_136,F_F_138,F_F_141,F_F_143,F_F_148,F_F_149,F_F_150,F_F_155,F_F_156,F_F_157,F_F_158,F_F_159,F_F_161,F_F_163,F_F_164,F_F_171,F_F_44,F_F_45,F_F_56,F_F_59,F_F_66,F_F_67,F_F_73,F_F_91,F_F_92,F_F_95,MOD_ASSESSMENT,MOD_BILLING,MOD_COMMUNICATION,MOD_COMMUNITY,MOD_EVIDENCE,MOD_GOVERNANCE,MOD_IDENTITY,MOD_INTELLIGENCE,MOD_JOBS,MOD_LEARNING,MOD_NETWORK,MOD_SEARCH,VERIFY ext
```

### 04 Canonical 173-feature portfolio, part 3 of 3

```mermaid
flowchart LR
subgraph FEATURESET_P3["04 Canonical 173-feature portfolio | registry identity; not proof of implementation (part 3 of 3)"]
subgraph FC_CAREER["Career capabilities"]
F_F_91["F-91 Career Readiness Assessment P9 Ph2"]
F_F_91 -.-> MOD_ASSESSMENT
F_F_95["F-95 Career Transition Planning P7 Ph4"]
F_F_95 -.-> MOD_INTELLIGENCE
F_F_109["F-109 Salary Negotiation Guidance P5 Ph8"]
F_F_109 -.-> MOD_INTELLIGENCE
F_F_156["F-156 Professional Development Plan System P6 Ph4–5"]
F_F_156 -.-> MOD_GOVERNANCE
end
subgraph FC_GAMIFICATION["Gamification capabilities"]
F_F_101["F-101 Badge Marketplace & Recognition P4 Ph8"]
F_F_101 -.-> MOD_COMMUNITY
end
subgraph FC_JOBS["Jobs capabilities"]
F_F_122["F-122 Application Feedback Loop P9 Ph3"]
F_F_122 -.-> MOD_JOBS
F_F_130["F-130 Freelance Marketplace P3 Ph7"]
F_F_130 -.-> MOD_GOVERNANCE
F_F_131["F-131 Apprenticeship Matching P3 Ph6"]
F_F_131 -.-> MOD_GOVERNANCE
F_F_142["F-142 Referral Request System P8 Ph4"]
F_F_142 -.-> MOD_NETWORK
end
subgraph FC_CAREERS["Careers capabilities"]
F_F_126["F-126 Interview Prep Marketplace P5 Ph4"]
F_F_126 -.-> MOD_ASSESSMENT
F_F_128["F-128 Offer Comparison Tool P7 Ph4"]
F_F_128 -.-> MOD_GOVERNANCE
F_F_141["F-141 Onboarding Preparation P1 Ph8"]
F_F_141 -.-> MOD_GOVERNANCE
end
subgraph FC_COMPANIES["Companies capabilities"]
F_F_127["F-127 Company Culture Assessment P4 Ph5"]
F_F_127 -.-> MOD_ASSESSMENT
end
subgraph FC_SKILLS["Skills capabilities"]
F_F_134["F-134 Code Review Practice P4 Ph5"]
F_F_134 -.-> MOD_GOVERNANCE
F_F_135["F-135 System Design Practice P4 Ph5"]
F_F_135 -.-> MOD_GOVERNANCE
end
subgraph FC_PORTFOLIO["Portfolio capabilities"]
F_F_143["F-143 OSS Contribution Discovery P4 Ph8"]
F_F_143 -.-> MOD_COMMUNITY
end
subgraph FC_REPUTATION["Reputation capabilities"]
F_F_148["F-148 Instructor Reputation System P8 Ph7"]
F_F_148 -.-> MOD_LEARNING
F_F_149["F-149 Employer Reputation & Brand System P7 Ph8"]
F_F_149 -.-> MOD_COMMUNITY
F_F_150["F-150 Peer Credibility Networks P7 Ph8"]
F_F_150 -.-> MOD_NETWORK
end
subgraph FC_PERSONALIZATION["Personalization capabilities"]
F_F_155["F-155 Adaptive Learning System P6 Ph5"]
F_F_155 -.-> MOD_LEARNING
end
subgraph FC_DISCOVERY["Discovery capabilities"]
F_F_159["F-159 Behavioral Talent Discovery P6 Ph4"]
F_F_159 -.-> MOD_INTELLIGENCE
end
subgraph FC_ENTERPRISE["Enterprise capabilities"]
F_F_161["F-161 Internal Mobility & Succession Platform P3 Ph6–7"]
F_F_161 -.-> MOD_GOVERNANCE
end
subgraph FC_CREDENTIAL["Credential capabilities"]
F_F_163["F-163 Credential Wallet & Portability P3 Ph5"]
F_F_163 -.-> MOD_EVIDENCE
F_F_164["F-164 Skills Evidence Narrative & Storytelling P4 Ph5"]
F_F_164 -.-> MOD_EVIDENCE
end
subgraph FC_COMPANY["Company capabilities"]
F_F_171["F-171 Employer Brand Management System P3 Ph8"]
F_F_171 -.-> MOD_GOVERNANCE
end
F_F_91 --> F_F_95
F_F_91 --> F_F_99
F_F_109 --> F_F_128
F_F_91 --> F_F_156
F_F_95 --> F_F_156
F_F_91 --> F_F_161
F_F_109 --> F_F_172
F_F_149 --> F_F_171
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
F_F_172["F-172 Advanced Compensation Intelligence P4 Ph8"]
F_F_99["F-99 AI Career Coach (Enhanced) P7 Ph4"]
MOD_ASSESSMENT["ASSESSMENT: challenges, exams, interviews, scorecards"]
MOD_COMMUNITY["COMMUNITY: activity, reputation, endorsements, gamification"]
MOD_EVIDENCE["EVIDENCE: skills, evidence, work history, credentials, freshness"]
MOD_GOVERNANCE["GOVERNANCE: admin, moderation, settings, privacy, exports, erasure"]
MOD_INTELLIGENCE["INTELLIGENCE: career, salary, forecasts, recommendations, talent pools, segmentation"]
MOD_JOBS["JOBS: organizations, jobs, applications, feedback, templates, saved jobs"]
MOD_LEARNING["LEARNING: courses, modules, lessons, enrollments, learning impact"]
MOD_NETWORK["NETWORK: connections, messaging, warm introductions, referrals, alumni"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class F_F_172,F_F_99,MOD_ASSESSMENT,MOD_COMMUNITY,MOD_EVIDENCE,MOD_GOVERNANCE,MOD_INTELLIGENCE,MOD_JOBS,MOD_LEARNING,MOD_NETWORK ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [03 Mounted browser routes and screen-to-feature entry](#03-mounted-browser-routes-and-screen-to-feature-entry) · next: [05 Product outcome and core career loop](#05-product-outcome-and-core-career-loop)

## 05 Product outcome and core career loop

**Scope:** 05 Product outcome and core career loop. Original section ID `CORELOOP`; 12 nodes, 12 edges that start here.

```mermaid
flowchart LR
subgraph CORELOOP["05 Product outcome and core career loop"]
GOAL["Goal / target role / career intent"]
GAP["Gap analysis from profile, skills and evidence"]
LEARN["Learn: course / lesson / path"]
PRACTICE["Practice: challenge / assessment / interview prep"]
PROVE["Prove: project / resume / portfolio / work history"]
VERIFY["Verify: referee / credential / skill endorsement"]
DISCOVER["Discover: search / recommendations / recruiter discovery"]
MATCH["Match: eligibility / skill / role / job requirements"]
APPLY["Apply: application / evidence snapshot"]
INTERVIEW["Interview: assessment / human scorecard / feedback"]
OUTCOME["Outcome: decision / offer / hire / rejection / withdrawal"]
NEW_EVIDENCE["New evidence / career graph update / next goal"]
GOAL --> GAP --> LEARN --> PRACTICE --> PROVE --> VERIFY --> DISCOVER --> MATCH --> APPLY --> INTERVIEW --> OUTCOME --> NEW_EVIDENCE --> GOAL
end
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [04 Canonical 173-feature portfolio](#04-canonical-173-feature-portfolio) · next: [06 Backend bounded contexts and domain services](#06-backend-bounded-contexts-and-domain-services)

## 06 Backend bounded contexts and domain services

**Scope:** 06 Backend bounded contexts and domain services. Original section ID `DOMAINS`; 15 nodes, 58 edges that start here.

```mermaid
flowchart LR
subgraph DOMAINS["06 Backend bounded contexts and domain services"]
MOD_IDENTITY["IDENTITY: auth, profile, sessions, account lifecycle"]
MOD_EVIDENCE["EVIDENCE: skills, evidence, work history, credentials, freshness"]
MOD_JOBS["JOBS: organizations, jobs, applications, feedback, templates, saved jobs"]
MOD_LEARNING["LEARNING: courses, modules, lessons, enrollments, learning impact"]
MOD_ASSESSMENT["ASSESSMENT: challenges, exams, interviews, scorecards"]
MOD_NETWORK["NETWORK: connections, messaging, warm introductions, referrals, alumni"]
MOD_INTELLIGENCE["INTELLIGENCE: career, salary, forecasts, recommendations, talent pools, segmentation"]
MOD_COMMUNITY["COMMUNITY: activity, reputation, endorsements, gamification"]
MOD_COMMUNICATION["COMMUNICATION: notifications, email delivery"]
MOD_GOVERNANCE["GOVERNANCE: admin, moderation, settings, privacy, exports, erasure"]
MOD_BILLING["BILLING: plans, subscriptions, invoices, entitlements, Stripe"]
MOD_SEARCH["SEARCH: search, autocomplete, saved searches, alerts"]
MOD_AI["AI: assistant, conversations, policy, quota"]
DOM_POLICY["Cross-cutting domain policy: ownership, role checks, state machines, consent, idempotency, limits, provenance"]
DOM_ERROR["DomainError taxonomy: validation, unauthenticated, forbidden, not found, conflict, payment required, unavailable"]
DOM_POLICY --> DOM_ERROR
MOD_IDENTITY --> API_ROUTER
MOD_IDENTITY --> RG_AUTH
MOD_IDENTITY --> RG_PROFILE
MOD_EVIDENCE --> API_ROUTER
MOD_EVIDENCE --> RG_EVIDENCE
MOD_EVIDENCE --> RG_SKILLS
MOD_EVIDENCE --> RG_CANDIDATES
MOD_JOBS --> API_ROUTER
MOD_JOBS --> RG_ORGANIZATIONS
MOD_JOBS --> RG_JOBS
MOD_JOBS --> RG_SALARIES
MOD_JOBS --> RG_APPLICATIONS
MOD_LEARNING --> API_ROUTER
MOD_LEARNING --> RG_COURSES
MOD_LEARNING --> RG_MODULES
MOD_LEARNING --> RG_LESSONS
MOD_LEARNING --> RG_LEARNING
MOD_ASSESSMENT --> API_ROUTER
MOD_ASSESSMENT --> RG_INTERVIEWS
MOD_ASSESSMENT --> RG_CHALLENGES
MOD_ASSESSMENT --> RG_CERTIFICATES
MOD_NETWORK --> API_ROUTER
MOD_NETWORK --> RG_THREADS
MOD_NETWORK --> RG_CONNECTIONS
MOD_NETWORK --> RG_NETWORKING
MOD_NETWORK --> RG_REFERRALS
MOD_NETWORK --> RG_ALUMNI
MOD_INTELLIGENCE --> API_ROUTER
MOD_INTELLIGENCE --> RG_FEEDBACK
MOD_INTELLIGENCE --> RG_CAREER
MOD_INTELLIGENCE --> RG_RECRUITER
MOD_COMMUNITY --> API_ROUTER
MOD_COMMUNITY --> RG_REPUTATION
MOD_COMMUNITY --> RG_XP
MOD_COMMUNITY --> RG_ACTIVITY
MOD_COMMUNITY --> RG_GAMIFICATION
MOD_COMMUNICATION --> API_ROUTER
MOD_COMMUNICATION --> RG_NOTIFICATIONS
MOD_GOVERNANCE --> API_ROUTER
MOD_GOVERNANCE --> RG_HEALTH
MOD_GOVERNANCE --> RG_FEATURE_FLAGS
MOD_GOVERNANCE --> RG_JOB_TEMPLATES
MOD_GOVERNANCE --> RG_VERIFY
MOD_GOVERNANCE --> RG_RESUMES
MOD_GOVERNANCE --> RG_PORTFOLIO
MOD_GOVERNANCE --> RG_SETTINGS
MOD_GOVERNANCE --> RG_ADMIN
MOD_GOVERNANCE --> RG_MODERATION
MOD_GOVERNANCE --> RG_ANALYTICS
MOD_GOVERNANCE --> RG_REFERENCES
MOD_GOVERNANCE --> RG_INTERNAL
MOD_BILLING --> API_ROUTER
MOD_BILLING --> RG_BILLING
MOD_SEARCH --> API_ROUTER
MOD_SEARCH --> RG_SEARCH
MOD_AI --> API_ROUTER
MOD_AI --> RG_AI
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_ROUTER["Fastify 5 modular monolith | /api/v1 | 278 documented unique endpoint registrations (2026-10-23 inventory)"]
RG_ACTIVITY["activity routes"]
RG_ADMIN["admin routes"]
RG_AI["ai routes"]
RG_ALUMNI["alumni routes"]
RG_ANALYTICS["analytics routes"]
RG_APPLICATIONS["applications routes"]
RG_AUTH["auth routes"]
RG_BILLING["billing routes"]
RG_CANDIDATES["candidates routes"]
RG_CAREER["career routes"]
RG_CERTIFICATES["certificates routes"]
RG_CHALLENGES["challenges routes"]
RG_CONNECTIONS["connections routes"]
RG_COURSES["courses routes"]
RG_EVIDENCE["evidence routes"]
RG_FEATURE_FLAGS["feature-flags routes"]
RG_FEEDBACK["feedback routes"]
RG_GAMIFICATION["gamification routes"]
RG_HEALTH["health routes"]
RG_INTERNAL["internal routes"]
RG_INTERVIEWS["interviews routes"]
RG_JOBS["jobs routes"]
RG_JOB_TEMPLATES["job-templates routes"]
RG_LEARNING["learning routes"]
RG_LESSONS["lessons routes"]
RG_MODERATION["moderation routes"]
RG_MODULES["modules routes"]
RG_NETWORKING["networking routes"]
RG_NOTIFICATIONS["notifications routes"]
RG_ORGANIZATIONS["organizations routes"]
RG_PORTFOLIO["portfolio routes"]
RG_PROFILE["profile routes"]
RG_RECRUITER["recruiter routes"]
RG_REFERENCES["references routes"]
RG_REFERRALS["referrals routes"]
RG_REPUTATION["reputation routes"]
RG_RESUMES["resumes routes"]
RG_SALARIES["salaries routes"]
RG_SEARCH["search routes"]
RG_SETTINGS["settings routes"]
RG_SKILLS["skills routes"]
RG_THREADS["threads routes"]
RG_VERIFY["verify routes"]
RG_XP["xp routes"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class API_ROUTER,RG_ACTIVITY,RG_ADMIN,RG_AI,RG_ALUMNI,RG_ANALYTICS,RG_APPLICATIONS,RG_AUTH,RG_BILLING,RG_CANDIDATES,RG_CAREER,RG_CERTIFICATES,RG_CHALLENGES,RG_CONNECTIONS,RG_COURSES,RG_EVIDENCE,RG_FEATURE_FLAGS,RG_FEEDBACK,RG_GAMIFICATION,RG_HEALTH,RG_INTERNAL,RG_INTERVIEWS,RG_JOBS,RG_JOB_TEMPLATES,RG_LEARNING,RG_LESSONS,RG_MODERATION,RG_MODULES,RG_NETWORKING,RG_NOTIFICATIONS,RG_ORGANIZATIONS,RG_PORTFOLIO,RG_PROFILE,RG_RECRUITER,RG_REFERENCES,RG_REFERRALS,RG_REPUTATION,RG_RESUMES,RG_SALARIES,RG_SEARCH,RG_SETTINGS,RG_SKILLS,RG_THREADS,RG_VERIFY,RG_XP ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [05 Product outcome and core career loop](#05-product-outcome-and-core-career-loop) · next: [07 API transport and request processing](#07-api-transport-and-request-processing)

## 07 API transport and request processing

**Scope:** 07 API transport and request processing. Original section ID `API_LAYER`; 7 nodes, 8 edges that start here.

```mermaid
flowchart LR
subgraph API_LAYER["07 API transport and request processing"]
API_ROUTER["Fastify 5 modular monolith | /api/v1 | 278 documented unique endpoint registrations (2026-10-23 inventory)"]
API_MW["CORS / trusted proxy / global rate limit / request ID / structured logger / raw-body webhook capture"]
API_AUTH{"Bearer HMAC token valid, unrevoked, account active and route policy satisfied?"}
API_SCHEMA{"Zod request schema passes field, type, length and enum constraints?"}
API_HANDLER["Feature route handler: authenticate → authorize → validate → domain operation → storage/provider → response"]
API_ERR["HTTP error envelope: 400 / 401 / 403 / 404 / 409 / 422 / 402 / 429 / 503"]
API_OK(["HTTP JSON response + request ID + durability header where applicable"])
API_ROUTER --> API_MW --> API_AUTH
API_AUTH -->|TRUE| API_SCHEMA
API_AUTH -->|FALSE 401 or 403| API_ERR
API_SCHEMA -->|TRUE| API_HANDLER
API_SCHEMA -->|FALSE 400| API_ERR
API_HANDLER -->|success| API_OK
API_HANDLER -->|domain or infrastructure failure| API_ERR
end
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class API_AUTH,API_SCHEMA decision
class API_ERR,API_OK outcome
class API_HANDLER,API_MW,API_ROUTER api
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [06 Backend bounded contexts and domain services](#06-backend-bounded-contexts-and-domain-services) · next: [08 Endpoint inventory](#08-endpoint-inventory)

## 08 Endpoint inventory

**Scope:** route nodes grouped by API domain. Original section ID `ROUTES`; 278 nodes, 278 edges that start here.

### 08 Endpoint inventory, part 1 of 2

```mermaid
flowchart LR
subgraph ROUTES_P1["08 Endpoint inventory | route nodes grouped by API domain (part 1 of 2)"]
EP_ROOT_HEALTH["GET /health"] --> API_HANDLER
subgraph RG_HEALTH["health routes"]
EP_0["GET /api/v1/health"]
EP_0 --> API_HANDLER
end
subgraph RG_FEATURE_FLAGS["feature-flags routes"]
EP_1["GET /api/v1/feature-flags"]
EP_1 --> API_HANDLER
end
subgraph RG_AUTH["auth routes"]
EP_2["POST /api/v1/auth/register"]
EP_2 --> API_HANDLER
EP_3["POST /api/v1/auth/login"]
EP_3 --> API_HANDLER
EP_4["POST /api/v1/auth/password"]
EP_4 --> API_HANDLER
EP_5["POST /api/v1/auth/sign-out"]
EP_5 --> API_HANDLER
EP_6["POST /api/v1/auth/sign-out-others"]
EP_6 --> API_HANDLER
EP_7["GET /api/v1/auth/session"]
EP_7 --> API_HANDLER
end
subgraph RG_PROFILE["profile routes"]
EP_8["GET /api/v1/profile/me"]
EP_8 --> API_HANDLER
EP_9["PATCH /api/v1/profile/me"]
EP_9 --> API_HANDLER
EP_10["GET /api/v1/profile/:id"]
EP_10 --> API_HANDLER
end
subgraph RG_EVIDENCE["evidence routes"]
EP_11["POST /api/v1/evidence"]
EP_11 --> API_HANDLER
EP_12["GET /api/v1/evidence/:id"]
EP_12 --> API_HANDLER
EP_13["GET /api/v1/evidence/mine"]
EP_13 --> API_HANDLER
EP_14["GET /api/v1/evidence/subject/:subjectId"]
EP_14 --> API_HANDLER
EP_15["POST /api/v1/evidence/:id/verify"]
EP_15 --> API_HANDLER
EP_16["POST /api/v1/evidence/:id/dispute"]
EP_16 --> API_HANDLER
EP_17["POST /api/v1/evidence/:id/revoke"]
EP_17 --> API_HANDLER
EP_18["GET /api/v1/evidence/:id/verify-public"]
EP_18 --> API_HANDLER
end
subgraph RG_SKILLS["skills routes"]
EP_19["GET /api/v1/skills"]
EP_19 --> API_HANDLER
EP_20["POST /api/v1/skills"]
EP_20 --> API_HANDLER
EP_21["POST /api/v1/skills/relationships"]
EP_21 --> API_HANDLER
EP_22["GET /api/v1/skills/:id/graph"]
EP_22 --> API_HANDLER
EP_23["POST /api/v1/skills/freshness"]
EP_23 --> API_HANDLER
EP_24["GET /api/v1/skills/freshness/my"]
EP_24 --> API_HANDLER
EP_25["POST /api/v1/skills/:skillId/reverify"]
EP_25 --> API_HANDLER
EP_26["POST /api/v1/skills/freshness/refresh-all"]
EP_26 --> API_HANDLER
EP_27["POST /api/v1/skills/endorsements"]
EP_27 --> API_HANDLER
EP_28["GET /api/v1/skills/endorsements/recipients/:recipientId"]
EP_28 --> API_HANDLER
EP_29["DELETE /api/v1/skills/endorsements/:id"]
EP_29 --> API_HANDLER
EP_30["GET /api/v1/skills/endorsements/my/given"]
EP_30 --> API_HANDLER
EP_31["GET /api/v1/skills/forecast/top-growth"]
EP_31 --> API_HANDLER
EP_32["POST /api/v1/skills/:skillId/market-signals"]
EP_32 --> API_HANDLER
EP_33["GET /api/v1/skills/:skillId/forecast"]
EP_33 --> API_HANDLER
EP_34["POST /api/v1/skills/:skillId/forecast/generate"]
EP_34 --> API_HANDLER
end
subgraph RG_ORGANIZATIONS["organizations routes"]
EP_35["POST /api/v1/organizations"]
EP_35 --> API_HANDLER
EP_36["GET /api/v1/organizations/mine"]
EP_36 --> API_HANDLER
EP_37["GET /api/v1/organizations/:id/jobs"]
EP_37 --> API_HANDLER
EP_38["GET /api/v1/organizations/:id"]
EP_38 --> API_HANDLER
EP_39["POST /api/v1/organizations/:id/members"]
EP_39 --> API_HANDLER
EP_40["POST /api/v1/organizations/:orgId/feedback-templates"]
EP_40 --> API_HANDLER
EP_41["GET /api/v1/organizations/:orgId/feedback-templates"]
EP_41 --> API_HANDLER
end
subgraph RG_JOBS["jobs routes"]
EP_42["POST /api/v1/jobs"]
EP_42 --> API_HANDLER
EP_43["GET /api/v1/jobs"]
EP_43 --> API_HANDLER
EP_44["GET /api/v1/jobs/:id"]
EP_44 --> API_HANDLER
EP_45["PATCH /api/v1/jobs/:id/status"]
EP_45 --> API_HANDLER
EP_46["POST /api/v1/jobs/:id/save-as-template"]
EP_46 --> API_HANDLER
EP_47["POST /api/v1/jobs/:id/apply"]
EP_47 --> API_HANDLER
EP_48["GET /api/v1/jobs/:id/applications"]
EP_48 --> API_HANDLER
EP_49["POST /api/v1/jobs/saved-searches"]
EP_49 --> API_HANDLER
EP_50["GET /api/v1/jobs/saved-searches"]
EP_50 --> API_HANDLER
EP_51["GET /api/v1/jobs/saved-searches/:id"]
EP_51 --> API_HANDLER
EP_52["PATCH /api/v1/jobs/saved-searches/:id"]
EP_52 --> API_HANDLER
EP_53["DELETE /api/v1/jobs/saved-searches/:id"]
EP_53 --> API_HANDLER
EP_54["POST /api/v1/jobs/saved-searches/:id/run"]
EP_54 --> API_HANDLER
EP_55["GET /api/v1/jobs/alerts"]
EP_55 --> API_HANDLER
EP_56["PATCH /api/v1/jobs/alerts/:id/read"]
EP_56 --> API_HANDLER
EP_57["POST /api/v1/jobs/:id/save"]
EP_57 --> API_HANDLER
EP_58["DELETE /api/v1/jobs/:id/save"]
EP_58 --> API_HANDLER
EP_59["GET /api/v1/jobs/saved"]
EP_59 --> API_HANDLER
EP_60["PUT /api/v1/jobs/:jobId/draft"]
EP_60 --> API_HANDLER
EP_61["GET /api/v1/jobs/:jobId/draft"]
EP_61 --> API_HANDLER
EP_62["DELETE /api/v1/jobs/:jobId/draft"]
EP_62 --> API_HANDLER
EP_63["POST /api/v1/jobs/:jobId/draft/restore"]
EP_63 --> API_HANDLER
end
subgraph RG_JOB_TEMPLATES["job-templates routes"]
EP_64["POST /api/v1/job-templates"]
EP_64 --> API_HANDLER
EP_65["GET /api/v1/job-templates"]
EP_65 --> API_HANDLER
EP_66["GET /api/v1/job-templates/:id"]
EP_66 --> API_HANDLER
EP_67["PATCH /api/v1/job-templates/:id"]
EP_67 --> API_HANDLER
EP_68["DELETE /api/v1/job-templates/:id"]
EP_68 --> API_HANDLER
EP_69["POST /api/v1/job-templates/:id/instantiate"]
EP_69 --> API_HANDLER
end
subgraph RG_SALARIES["salaries routes"]
EP_70["POST /api/v1/salaries/reports"]
EP_70 --> API_HANDLER
EP_71["GET /api/v1/salaries/reports/my"]
EP_71 --> API_HANDLER
EP_72["DELETE /api/v1/salaries/reports/:id"]
EP_72 --> API_HANDLER
EP_73["GET /api/v1/salaries/benchmarks"]
EP_73 --> API_HANDLER
EP_74["GET /api/v1/salaries/company/:companyName"]
EP_74 --> API_HANDLER
end
subgraph RG_APPLICATIONS["applications routes"]
EP_75["GET /api/v1/applications/my"]
EP_75 --> API_HANDLER
EP_76["GET /api/v1/applications/:id"]
EP_76 --> API_HANDLER
EP_77["POST /api/v1/applications/:id/transition"]
EP_77 --> API_HANDLER
EP_78["POST /api/v1/applications/:id/feedback"]
EP_78 --> API_HANDLER
EP_79["GET /api/v1/applications/:id/feedback"]
EP_79 --> API_HANDLER
EP_80["POST /api/v1/applications/:id/feedback/request"]
EP_80 --> API_HANDLER
EP_81["GET /api/v1/applications/drafts"]
EP_81 --> API_HANDLER
end
subgraph RG_FEEDBACK["feedback routes"]
EP_82["GET /api/v1/feedback/aggregate-insights"]
EP_82 --> API_HANDLER
end
subgraph RG_CANDIDATES["candidates routes"]
EP_83["GET /api/v1/candidates/:candidateProfileId/skills/freshness"]
EP_83 --> API_HANDLER
EP_84["POST /api/v1/candidates/work-history"]
EP_84 --> API_HANDLER
EP_85["POST /api/v1/candidates/work-history/:id/verify-email"]
EP_85 --> API_HANDLER
EP_86["POST /api/v1/candidates/work-history/:id/references/request"]
EP_86 --> API_HANDLER
EP_87["POST /api/v1/candidates/work-history/references/:refId/submit"]
EP_87 --> API_HANDLER
EP_88["GET /api/v1/candidates/:candidateId/work-history"]
EP_88 --> API_HANDLER
EP_89["GET /api/v1/candidates/:candidateId/work-history-graph"]
EP_89 --> API_HANDLER
EP_90["DELETE /api/v1/candidates/work-history/:id"]
EP_90 --> API_HANDLER
end
subgraph RG_INTERVIEWS["interviews routes"]
EP_91["POST /api/v1/interviews/questions"]
EP_91 --> API_HANDLER
EP_92["GET /api/v1/interviews/questions"]
EP_92 --> API_HANDLER
EP_93["POST /api/v1/interviews/assessments"]
EP_93 --> API_HANDLER
EP_94["GET /api/v1/interviews/assessments/:id"]
EP_94 --> API_HANDLER
EP_95["POST /api/v1/interviews/assessments/:id/join"]
EP_95 --> API_HANDLER
EP_96["POST /api/v1/interviews/assessments/:id/consent"]
EP_96 --> API_HANDLER
EP_97["POST /api/v1/interviews/assessments/:id/end"]
EP_97 --> API_HANDLER
EP_98["POST /api/v1/interviews/assessments/:id/code"]
EP_98 --> API_HANDLER
EP_99["POST /api/v1/interviews/assessments/:id/scorecard"]
EP_99 --> API_HANDLER
EP_100["POST /api/v1/interviews/assessments/:id/scorecard/compensate"]
EP_100 --> API_HANDLER
EP_101["GET /api/v1/interviews/assessments/:id/scorecards"]
EP_101 --> API_HANDLER
EP_102["POST /api/v1/interviews/assessments/:id/ai-feedback"]
EP_102 --> API_HANDLER
EP_103["POST /api/v1/interviews/assessments/:id/review"]
EP_103 --> API_HANDLER
end
subgraph RG_REPUTATION["reputation routes"]
EP_104["POST /api/v1/reputation/signals"]
EP_104 --> API_HANDLER
EP_105["GET /api/v1/reputation/users/:userId"]
EP_105 --> API_HANDLER
EP_106["GET /api/v1/reputation/my/signals"]
EP_106 --> API_HANDLER
EP_107["POST /api/v1/reputation/recovery"]
EP_107 --> API_HANDLER
EP_108["POST /api/v1/reputation/recovery/:planId/tasks/:taskId/complete"]
EP_108 --> API_HANDLER
EP_109["POST /api/v1/reputation/recalculate-all"]
EP_109 --> API_HANDLER
EP_110["GET /api/v1/reputation/instructors/:instructorId"]
EP_110 --> API_HANDLER
EP_111["POST /api/v1/reputation/instructors/:instructorId/metrics"]
EP_111 --> API_HANDLER
EP_112["POST /api/v1/reputation/instructors/:instructorId/endorse"]
EP_112 --> API_HANDLER
EP_113["POST /api/v1/reputation/instructors/:instructorId/reviews"]
EP_113 --> API_HANDLER
EP_114["POST /api/v1/reputation/instructors/recompute"]
EP_114 --> API_HANDLER
EP_115["GET /api/v1/reputation/organizations/:organizationId"]
EP_115 --> API_HANDLER
EP_116["POST /api/v1/reputation/organizations/:organizationId/reviews"]
EP_116 --> API_HANDLER
EP_117["POST /api/v1/reputation/organizations/:organizationId/metrics"]
EP_117 --> API_HANDLER
EP_118["GET /api/v1/reputation/organizations/:organizationId/reviews"]
EP_118 --> API_HANDLER
end
subgraph RG_CHALLENGES["challenges routes"]
EP_119["GET /api/v1/challenges"]
EP_119 --> API_HANDLER
EP_120["GET /api/v1/challenges/:id"]
EP_120 --> API_HANDLER
EP_121["POST /api/v1/challenges"]
EP_121 --> API_HANDLER
EP_122["POST /api/v1/challenges/:id/start-session"]
EP_122 --> API_HANDLER
EP_123["POST /api/v1/challenges/:id/submit"]
EP_123 --> API_HANDLER
end
subgraph RG_AI["ai routes"]
EP_124["POST /api/v1/ai/assistant/query"]
EP_124 --> API_HANDLER
EP_125["POST /api/v1/ai/conversations"]
EP_125 --> API_HANDLER
EP_126["GET /api/v1/ai/conversations"]
EP_126 --> API_HANDLER
EP_127["GET /api/v1/ai/conversations/:id"]
EP_127 --> API_HANDLER
EP_128["POST /api/v1/ai/career-assistant/chat"]
EP_128 --> API_HANDLER
EP_129["GET /api/v1/ai/usage"]
EP_129 --> API_HANDLER
end
subgraph RG_XP["xp routes"]
EP_130["GET /api/v1/xp/ledger"]
EP_130 --> API_HANDLER
end
subgraph RG_COURSES["courses routes"]
EP_131["GET /api/v1/courses"]
EP_131 --> API_HANDLER
EP_132["POST /api/v1/courses"]
EP_132 --> API_HANDLER
EP_133["GET /api/v1/courses/:id"]
EP_133 --> API_HANDLER
EP_134["POST /api/v1/courses/:id/modules"]
EP_134 --> API_HANDLER
EP_135["POST /api/v1/courses/:id/publish"]
EP_135 --> API_HANDLER
EP_136["POST /api/v1/courses/:id/enroll"]
EP_136 --> API_HANDLER
EP_137["GET /api/v1/courses/:id/progress"]
EP_137 --> API_HANDLER
end
subgraph RG_MODULES["modules routes"]
EP_138["POST /api/v1/modules/:id/lessons"]
EP_138 --> API_HANDLER
end
subgraph RG_LESSONS["lessons routes"]
EP_139["POST /api/v1/lessons/:id/complete"]
EP_139 --> API_HANDLER
end
subgraph RG_CERTIFICATES["certificates routes"]
EP_140["GET /api/v1/certificates/:certificateNumber"]
EP_140 --> API_HANDLER
EP_141["GET /api/v1/certificates/verify/:hash"]
EP_141 --> API_HANDLER
EP_142["GET /api/v1/certificates/my"]
EP_142 --> API_HANDLER
EP_143["POST /api/v1/certificates/:certificateNumber/revoke"]
EP_143 --> API_HANDLER
end
subgraph RG_VERIFY["verify routes"]
EP_144["GET /api/v1/verify/:hash"]
EP_144 --> API_HANDLER
end
subgraph RG_THREADS["threads routes"]
EP_145["GET /api/v1/threads"]
EP_145 --> API_HANDLER
EP_146["POST /api/v1/threads"]
EP_146 --> API_HANDLER
EP_147["GET /api/v1/threads/:id"]
EP_147 --> API_HANDLER
EP_148["POST /api/v1/threads/:id/messages"]
EP_148 --> API_HANDLER
EP_149["POST /api/v1/threads/:id/read"]
EP_149 --> API_HANDLER
end
subgraph RG_NOTIFICATIONS["notifications routes"]
EP_150["GET /api/v1/notifications"]
EP_150 --> API_HANDLER
EP_151["GET /api/v1/notifications/summary"]
EP_151 --> API_HANDLER
EP_152["POST /api/v1/notifications/mark-read"]
EP_152 --> API_HANDLER
EP_153["GET /api/v1/notifications/preferences"]
EP_153 --> API_HANDLER
EP_154["PATCH /api/v1/notifications/preferences"]
EP_154 --> API_HANDLER
end
subgraph RG_RESUMES["resumes routes"]
EP_155["POST /api/v1/resumes"]
EP_155 --> API_HANDLER
EP_156["GET /api/v1/resumes"]
EP_156 --> API_HANDLER
EP_157["GET /api/v1/resumes/:id"]
EP_157 --> API_HANDLER
EP_158["PATCH /api/v1/resumes/:id"]
EP_158 --> API_HANDLER
EP_159["POST /api/v1/resumes/:id/export"]
EP_159 --> API_HANDLER
EP_160["GET /api/v1/resumes/:id/exports"]
EP_160 --> API_HANDLER
EP_161["DELETE /api/v1/resumes/exports/:exportId"]
EP_161 --> API_HANDLER
end
subgraph RG_CONNECTIONS["connections routes"]
EP_162["POST /api/v1/connections/request"]
EP_162 --> API_HANDLER
EP_163["GET /api/v1/connections"]
EP_163 --> API_HANDLER
EP_164["GET /api/v1/connections/status/:targetUserId"]
EP_164 --> API_HANDLER
EP_165["POST /api/v1/connections/:id/respond"]
EP_165 --> API_HANDLER
EP_166["POST /api/v1/connections/:id/withdraw"]
EP_166 --> API_HANDLER
EP_167["DELETE /api/v1/connections/:id"]
EP_167 --> API_HANDLER
end
subgraph RG_NETWORKING["networking routes"]
EP_168["POST /api/v1/networking/warm-intros/preferences"]
EP_168 --> API_HANDLER
EP_169["GET /api/v1/networking/warm-intros/preferences"]
EP_169 --> API_HANDLER
EP_170["GET /api/v1/networking/warm-intros/paths"]
EP_170 --> API_HANDLER
EP_171["POST /api/v1/networking/warm-intros/requests"]
EP_171 --> API_HANDLER
EP_172["GET /api/v1/networking/warm-intros/requests/incoming"]
EP_172 --> API_HANDLER
EP_173["GET /api/v1/networking/warm-intros/requests/outgoing"]
EP_173 --> API_HANDLER
EP_174["GET /api/v1/networking/warm-intros/requests/:id"]
EP_174 --> API_HANDLER
EP_175["POST /api/v1/networking/warm-intros/requests/:id/respond"]
EP_175 --> API_HANDLER
end
subgraph RG_REFERRALS["referrals routes"]
EP_176["POST /api/v1/referrals/requests"]
EP_176 --> API_HANDLER
EP_177["GET /api/v1/referrals/requests/incoming"]
EP_177 --> API_HANDLER
EP_178["GET /api/v1/referrals/requests/outgoing"]
EP_178 --> API_HANDLER
EP_179["GET /api/v1/referrals/requests/:id"]
EP_179 --> API_HANDLER
EP_180["POST /api/v1/referrals/requests/:id/respond"]
EP_180 --> API_HANDLER
EP_181["GET /api/v1/referrals/outcomes"]
EP_181 --> API_HANDLER
end
subgraph RG_CAREER["career routes"]
EP_182["POST /api/v1/career/transitions"]
EP_182 --> API_HANDLER
EP_183["GET /api/v1/career/transitions/my"]
EP_183 --> API_HANDLER
EP_184["GET /api/v1/career/benchmarks"]
EP_184 --> API_HANDLER
EP_185["POST /api/v1/career/transition-probability"]
EP_185 --> API_HANDLER
EP_186["GET /api/v1/career/pathways"]
EP_186 --> API_HANDLER
EP_187["POST /api/v1/career/milestones/readiness"]
EP_187 --> API_HANDLER
end
subgraph RG_LEARNING["learning routes"]
EP_188["POST /api/v1/learning/impact/outcomes"]
EP_188 --> API_HANDLER
EP_189["GET /api/v1/learning/impact/courses/:courseId"]
EP_189 --> API_HANDLER
EP_190["POST /api/v1/learning/impact/courses/:courseId/compute"]
EP_190 --> API_HANDLER
EP_191["GET /api/v1/learning/impact/dashboard"]
EP_191 --> API_HANDLER
end
subgraph RG_RECRUITER["recruiter routes"]
EP_192["POST /api/v1/recruiter/talent-pools"]
EP_192 --> API_HANDLER
EP_193["GET /api/v1/recruiter/talent-pools"]
EP_193 --> API_HANDLER
EP_194["GET /api/v1/recruiter/talent-pools/:poolId"]
EP_194 --> API_HANDLER
EP_195["POST /api/v1/recruiter/talent-pools/:poolId/members"]
EP_195 --> API_HANDLER
EP_196["PATCH /api/v1/recruiter/talent-pools/:poolId/members/:memberId"]
EP_196 --> API_HANDLER
EP_197["GET /api/v1/recruiter/talent-pools/:poolId/intelligence"]
EP_197 --> API_HANDLER
EP_198["POST /api/v1/recruiter/discovery/behavioral/compute"]
EP_198 --> API_HANDLER
EP_199["GET /api/v1/recruiter/discovery/behavioral"]
EP_199 --> API_HANDLER
EP_200["GET /api/v1/recruiter/discovery/behavioral/:candidateId"]
EP_200 --> API_HANDLER
EP_201["POST /api/v1/recruiter/talent-segmentation/classify"]
EP_201 --> API_HANDLER
EP_202["GET /api/v1/recruiter/talent-segmentation/segments"]
EP_202 --> API_HANDLER
EP_203["GET /api/v1/recruiter/talent-segmentation/candidates"]
EP_203 --> API_HANDLER
EP_204["GET /api/v1/recruiter/talent-segmentation/candidates/:candidateId"]
EP_204 --> API_HANDLER
end
subgraph RG_ALUMNI["alumni routes"]
EP_205["POST /api/v1/alumni/affiliations"]
EP_205 --> API_HANDLER
EP_206["POST /api/v1/alumni/affiliations/:id/verify"]
EP_206 --> API_HANDLER
EP_207["GET /api/v1/alumni/affiliations/my"]
EP_207 --> API_HANDLER
EP_208["GET /api/v1/alumni/institutions/:institutionId/directory"]
EP_208 --> API_HANDLER
EP_209["POST /api/v1/alumni/institutions/:institutionId/groups"]
EP_209 --> API_HANDLER
EP_210["GET /api/v1/alumni/institutions/:institutionId/groups"]
EP_210 --> API_HANDLER
EP_211["POST /api/v1/alumni/groups/:id/join"]
EP_211 --> API_HANDLER
EP_212["GET /api/v1/alumni/groups/:id/members"]
EP_212 --> API_HANDLER
EP_213["POST /api/v1/alumni/mentorship/request"]
EP_213 --> API_HANDLER
EP_214["POST /api/v1/alumni/mentorship/:id/respond"]
EP_214 --> API_HANDLER
EP_215["GET /api/v1/alumni/mentorship/my"]
EP_215 --> API_HANDLER
end
subgraph RG_ACTIVITY["activity routes"]
EP_216["POST /api/v1/activity/events"]
EP_216 --> API_HANDLER
EP_217["GET /api/v1/activity/events"]
EP_217 --> API_HANDLER
EP_218["GET /api/v1/activity/scores/me"]
EP_218 --> API_HANDLER
EP_219["GET /api/v1/activity/users/:userId/score"]
EP_219 --> API_HANDLER
EP_220["POST /api/v1/activity/recalculate"]
EP_220 --> API_HANDLER
end
subgraph RG_PORTFOLIO["portfolio routes"]
EP_221["POST /api/v1/portfolio/projects"]
EP_221 --> API_HANDLER
EP_222["GET /api/v1/portfolio/projects"]
EP_222 --> API_HANDLER
EP_223["GET /api/v1/portfolio/projects/:id"]
EP_223 --> API_HANDLER
EP_224["PATCH /api/v1/portfolio/projects/:id"]
EP_224 --> API_HANDLER
EP_225["DELETE /api/v1/portfolio/projects/:id"]
EP_225 --> API_HANDLER
EP_226["GET /api/v1/portfolio/showcase/:targetUserId"]
EP_226 --> API_HANDLER
end
subgraph RG_GAMIFICATION["gamification routes"]
EP_227["GET /api/v1/gamification/summary"]
EP_227 --> API_HANDLER
EP_228["GET /api/v1/gamification/transactions"]
EP_228 --> API_HANDLER
EP_229["GET /api/v1/gamification/badges"]
EP_229 --> API_HANDLER
EP_230["GET /api/v1/gamification/leaderboard"]
EP_230 --> API_HANDLER
EP_231["POST /api/v1/gamification/claim-activity"]
EP_231 --> API_HANDLER
end
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_HANDLER["Feature route handler: authenticate → authorize → validate → domain operation → storage/provider → response"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class API_HANDLER ext
```

### 08 Endpoint inventory, part 2 of 2

```mermaid
flowchart LR
subgraph ROUTES_P2["08 Endpoint inventory | route nodes grouped by API domain (part 2 of 2)"]
subgraph RG_SETTINGS["settings routes"]
EP_232["GET /api/v1/settings"]
EP_232 --> API_HANDLER
EP_233["PATCH /api/v1/settings"]
EP_233 --> API_HANDLER
EP_234["POST /api/v1/settings/export"]
EP_234 --> API_HANDLER
EP_235["GET /api/v1/settings/export/latest"]
EP_235 --> API_HANDLER
EP_236["POST /api/v1/settings/erasure/request"]
EP_236 --> API_HANDLER
EP_237["GET /api/v1/settings/erasure/status"]
EP_237 --> API_HANDLER
EP_238["POST /api/v1/settings/erasure/cancel"]
EP_238 --> API_HANDLER
EP_239["POST /api/v1/settings/erasure/execute"]
EP_239 --> API_HANDLER
end
subgraph RG_BILLING["billing routes"]
EP_240["POST /api/v1/billing/checkout"]
EP_240 --> API_HANDLER
EP_241["POST /api/v1/billing/portal"]
EP_241 --> API_HANDLER
EP_242["POST /api/v1/billing/stripe-webhook"]
EP_242 --> API_HANDLER
EP_243["GET /api/v1/billing/plans"]
EP_243 --> API_HANDLER
EP_244["GET /api/v1/billing/subscription"]
EP_244 --> API_HANDLER
EP_245["POST /api/v1/billing/subscribe"]
EP_245 --> API_HANDLER
EP_246["POST /api/v1/billing/cancel"]
EP_246 --> API_HANDLER
EP_247["GET /api/v1/billing/invoices"]
EP_247 --> API_HANDLER
EP_248["POST /api/v1/billing/webhook"]
EP_248 --> API_HANDLER
end
subgraph RG_ADMIN["admin routes"]
EP_249["GET /api/v1/admin/users"]
EP_249 --> API_HANDLER
EP_250["PATCH /api/v1/admin/users/:id/status"]
EP_250 --> API_HANDLER
EP_251["PATCH /api/v1/admin/users/:id/roles"]
EP_251 --> API_HANDLER
EP_252["GET /api/v1/admin/feature-flags"]
EP_252 --> API_HANDLER
EP_253["PUT /api/v1/admin/feature-flags/:key"]
EP_253 --> API_HANDLER
EP_254["GET /api/v1/admin/audit-logs"]
EP_254 --> API_HANDLER
EP_255["GET /api/v1/admin/health-diagnostics"]
EP_255 --> API_HANDLER
EP_256["POST /api/v1/admin/maintenance"]
EP_256 --> API_HANDLER
end
subgraph RG_SEARCH["search routes"]
EP_257["GET /api/v1/search"]
EP_257 --> API_HANDLER
EP_258["GET /api/v1/search/autocomplete"]
EP_258 --> API_HANDLER
EP_259["GET /api/v1/search/commands"]
EP_259 --> API_HANDLER
EP_260["GET /api/v1/search/history"]
EP_260 --> API_HANDLER
EP_261["DELETE /api/v1/search/history"]
EP_261 --> API_HANDLER
end
subgraph RG_MODERATION["moderation routes"]
EP_262["POST /api/v1/moderation/scan"]
EP_262 --> API_HANDLER
EP_263["POST /api/v1/moderation/reports"]
EP_263 --> API_HANDLER
EP_264["GET /api/v1/moderation/reports/my"]
EP_264 --> API_HANDLER
EP_265["GET /api/v1/moderation/reports"]
EP_265 --> API_HANDLER
EP_266["GET /api/v1/moderation/reports/:id"]
EP_266 --> API_HANDLER
EP_267["PATCH /api/v1/moderation/reports/:id/status"]
EP_267 --> API_HANDLER
EP_268["POST /api/v1/moderation/reports/:id/resolve"]
EP_268 --> API_HANDLER
EP_269["POST /api/v1/moderation/reports/:id/appeal"]
EP_269 --> API_HANDLER
EP_270["GET /api/v1/moderation/appeals"]
EP_270 --> API_HANDLER
EP_271["POST /api/v1/moderation/appeals/:id/review"]
EP_271 --> API_HANDLER
end
subgraph RG_ANALYTICS["analytics routes"]
EP_272["POST /api/v1/analytics/events"]
EP_272 --> API_HANDLER
EP_273["GET /api/v1/analytics/events"]
EP_273 --> API_HANDLER
EP_274["GET /api/v1/analytics/kpis"]
EP_274 --> API_HANDLER
end
subgraph RG_REFERENCES["references routes"]
EP_275["GET /api/v1/references/:refId"]
EP_275 --> API_HANDLER
end
subgraph RG_INTERNAL["internal routes"]
EP_276["GET /api/v1/internal/worker-jobs"]
EP_276 --> API_HANDLER
end
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_HANDLER["Feature route handler: authenticate → authorize → validate → domain operation → storage/provider → response"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class API_HANDLER ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [07 API transport and request processing](#07-api-transport-and-request-processing) · next: [09 Contracts and domain rule ownership](#09-contracts-and-domain-rule-ownership)

## 09 Contracts and domain rule ownership

**Scope:** 09 Contracts and domain rule ownership. Original section ID `CONTRACTS`; 4 nodes, 5 edges that start here.

```mermaid
flowchart LR
subgraph CONTRACTS["09 Contracts and domain rule ownership"]
CONTRACTS["packages/contracts: Zod request/response schemas, defaults, bounds, enums, URL validation"]
DOMAIN["packages/domain: pure business rules, transitions, authorization helpers and calculations"]
CONFIG["packages/config: validated environment schema and deployed-config refusals"]
OBS["packages/observability: structured logs and audit helpers"]
UIKIT["packages/ui: design tokens and shared primitives"]
API_HANDLER --> CONTRACTS --> DOMAIN
API_HANDLER --> CONFIG
API_HANDLER --> OBS
PWA --> UIKIT
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_HANDLER["Feature route handler: authenticate → authorize → validate → domain operation → storage/provider → response"]
PWA["React 19 + TypeScript + Vite PWA shell; React Router; design system tokens"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class CONFIG,CONTRACTS,DOMAIN,OBS api
class API_HANDLER,PWA ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [08 Endpoint inventory](#08-endpoint-inventory) · next: [10 PostgreSQL relational model](#10-postgresql-relational-model)

## 10 PostgreSQL relational model

**Scope:** migration-defined; actual writes differ by module. Original section ID `DATA`; 123 nodes, 286 edges that start here.

### 10 PostgreSQL relational model, part 1 of 2

```mermaid
flowchart LR
subgraph DATA_P1["10 PostgreSQL relational model | migration-defined; actual writes differ by module (part 1 of 2)"]
PG[(PostgreSQL / Supabase-hosted PostgreSQL target; pg driver in current runtime)]
CORESTORE["PgCoreStore: boot hydrate + one transaction for core ops + optimistic concurrency"]
READMODEL["API in-process Maps as hydrated read model; one API process per DB"]
SPECIALSTORE["Dedicated SQL stores: settings, erasure, saved searches/jobs, admin audit, feature flags, billing"]
EPHEMERAL["Other route state in process Maps; response may carry x-talentsphere-durability: ephemeral; lost on restart"]
PG --> CORESTORE --> READMODEL
PG --> SPECIALSTORE
API_HANDLER --> CORESTORE
API_HANDLER --> SPECIALSTORE
API_HANDLER --> EPHEMERAL
TX{"Postgres transaction committed and guarded base version still matches?"}
TX_OK["Commit succeeds; only then update read model and acknowledge"]
TX_FAIL["Rollback; do not mutate read model; return 409/503 as appropriate"]
CORESTORE --> TX
TX -->|TRUE| TX_OK --> READMODEL
TX -->|FALSE| TX_FAIL --> API_ERR
ONEWRITER{"Advisory lock 718201,1 acquired by this API process?"}
ONEWRITER_OK["Single writer active"]
ONEWRITER_NO["Second API writer refused at boot; scale-out blocked until SQL read path replaces Maps"]
API_ROUTER --> ONEWRITER
ONEWRITER -->|TRUE| ONEWRITER_OK
ONEWRITER -->|FALSE| ONEWRITER_NO
T_USERS[("users")]
T_USERS --> PG
MOD_GOVERNANCE --> T_USERS
T_PROFILES[("profiles")]
T_PROFILES --> PG
MOD_IDENTITY --> T_PROFILES
T_ORG_MEMBERSHIPS[("org_memberships")]
T_ORG_MEMBERSHIPS --> PG
MOD_GOVERNANCE --> T_ORG_MEMBERSHIPS
T_JOB_SKILLS[("job_skills")]
T_JOB_SKILLS --> PG
MOD_EVIDENCE --> T_JOB_SKILLS
T_APPLICATION_EVIDENCE[("application_evidence")]
T_APPLICATION_EVIDENCE --> PG
MOD_EVIDENCE --> T_APPLICATION_EVIDENCE
T_EVIDENCE_SKILLS[("evidence_skills")]
T_EVIDENCE_SKILLS --> PG
MOD_EVIDENCE --> T_EVIDENCE_SKILLS
T_USER_SETTINGS[("user_settings")]
T_USER_SETTINGS --> PG
MOD_GOVERNANCE --> T_USER_SETTINGS
T_DATA_EXPORT_REQUESTS[("data_export_requests")]
T_DATA_EXPORT_REQUESTS --> PG
MOD_COMMUNITY --> T_DATA_EXPORT_REQUESTS
T_DATA_ERASURE_REQUESTS[("data_erasure_requests")]
T_DATA_ERASURE_REQUESTS --> PG
MOD_GOVERNANCE --> T_DATA_ERASURE_REQUESTS
T_SAVED_SEARCHES[("saved_searches")]
T_SAVED_SEARCHES --> PG
MOD_SEARCH --> T_SAVED_SEARCHES
T_SAVED_JOBS[("saved_jobs")]
T_SAVED_JOBS --> PG
MOD_JOBS --> T_SAVED_JOBS
T_ADMIN_AUDIT_LOGS[("admin_audit_logs")]
T_ADMIN_AUDIT_LOGS --> PG
MOD_GOVERNANCE --> T_ADMIN_AUDIT_LOGS
T_FEATURE_FLAGS[("feature_flags")]
T_FEATURE_FLAGS --> PG
MOD_GOVERNANCE --> T_FEATURE_FLAGS
T_SUBSCRIPTIONS[("subscriptions")]
T_SUBSCRIPTIONS --> PG
MOD_BILLING --> T_SUBSCRIPTIONS
T_INVOICES[("invoices")]
T_INVOICES --> PG
MOD_BILLING --> T_INVOICES
T_ENTITLEMENTS[("entitlements")]
T_ENTITLEMENTS --> PG
MOD_BILLING --> T_ENTITLEMENTS
T_BILLING_EVENTS[("billing_events")]
T_BILLING_EVENTS --> PG
MOD_BILLING --> T_BILLING_EVENTS
T_STRIPE_CUSTOMERS[("stripe_customers")]
T_STRIPE_CUSTOMERS --> PG
MOD_BILLING --> T_STRIPE_CUSTOMERS
T_BACKGROUND_JOBS[("background_jobs")]
T_BACKGROUND_JOBS --> PG
MOD_JOBS --> T_BACKGROUND_JOBS
T_EVIDENCE[("evidence")]
T_EVIDENCE --> PG
MOD_EVIDENCE --> T_EVIDENCE
T_ORGANIZATIONS[("organizations")]
T_ORGANIZATIONS --> PG
MOD_JOBS --> T_ORGANIZATIONS
T_JOBS[("jobs")]
T_JOBS --> PG
MOD_JOBS --> T_JOBS
T_JOB_APPLICATIONS[("job_applications")]
T_JOB_APPLICATIONS --> PG
MOD_JOBS --> T_JOB_APPLICATIONS
T_AUDIT_LOGS[("audit_logs")]
T_AUDIT_LOGS --> PG
MOD_GOVERNANCE --> T_AUDIT_LOGS
T_SKILLS[("skills")]
T_SKILLS --> PG
MOD_EVIDENCE --> T_SKILLS
T_SKILL_RELATIONSHIPS[("skill_relationships")]
T_SKILL_RELATIONSHIPS --> PG
MOD_EVIDENCE --> T_SKILL_RELATIONSHIPS
T_CHALLENGES[("challenges")]
T_CHALLENGES --> PG
MOD_ASSESSMENT --> T_CHALLENGES
T_ASSESSMENT_SESSIONS[("assessment_sessions")]
T_ASSESSMENT_SESSIONS --> PG
MOD_IDENTITY --> T_ASSESSMENT_SESSIONS
T_CHALLENGE_SUBMISSIONS[("challenge_submissions")]
T_CHALLENGE_SUBMISSIONS --> PG
MOD_ASSESSMENT --> T_CHALLENGE_SUBMISSIONS
T_XP_TRANSACTIONS[("xp_transactions")]
T_XP_TRANSACTIONS --> PG
MOD_COMMUNITY --> T_XP_TRANSACTIONS
T_COURSES[("courses")]
T_COURSES --> PG
MOD_LEARNING --> T_COURSES
T_COURSE_MODULES[("course_modules")]
T_COURSE_MODULES --> PG
MOD_LEARNING --> T_COURSE_MODULES
T_LESSONS[("lessons")]
T_LESSONS --> PG
MOD_LEARNING --> T_LESSONS
T_COURSE_ENROLLMENTS[("course_enrollments")]
T_COURSE_ENROLLMENTS --> PG
MOD_LEARNING --> T_COURSE_ENROLLMENTS
T_LESSON_PROGRESS[("lesson_progress")]
T_LESSON_PROGRESS --> PG
MOD_LEARNING --> T_LESSON_PROGRESS
T_COURSE_CERTIFICATES[("course_certificates")]
T_COURSE_CERTIFICATES --> PG
MOD_LEARNING --> T_COURSE_CERTIFICATES
T_COURSE_SKILLS[("course_skills")]
T_COURSE_SKILLS --> PG
MOD_EVIDENCE --> T_COURSE_SKILLS
T_MESSAGE_THREADS[("message_threads")]
T_MESSAGE_THREADS --> PG
MOD_NETWORK --> T_MESSAGE_THREADS
T_THREAD_PARTICIPANTS[("thread_participants")]
T_THREAD_PARTICIPANTS --> PG
MOD_NETWORK --> T_THREAD_PARTICIPANTS
T_MESSAGES[("messages")]
T_MESSAGES --> PG
MOD_NETWORK --> T_MESSAGES
T_NOTIFICATIONS[("notifications")]
T_NOTIFICATIONS --> PG
MOD_COMMUNICATION --> T_NOTIFICATIONS
T_NOTIFICATION_PREFERENCES[("notification_preferences")]
T_NOTIFICATION_PREFERENCES --> PG
MOD_COMMUNICATION --> T_NOTIFICATION_PREFERENCES
T_AI_CONVERSATIONS[("ai_conversations")]
T_AI_CONVERSATIONS --> PG
MOD_AI --> T_AI_CONVERSATIONS
T_AI_MESSAGES[("ai_messages")]
T_AI_MESSAGES --> PG
MOD_NETWORK --> T_AI_MESSAGES
T_AI_USAGE_METERS[("ai_usage_meters")]
T_AI_USAGE_METERS --> PG
MOD_AI --> T_AI_USAGE_METERS
T_RESUMES[("resumes")]
T_RESUMES --> PG
MOD_GOVERNANCE --> T_RESUMES
T_RESUME_EXPORTS[("resume_exports")]
T_RESUME_EXPORTS --> PG
MOD_COMMUNITY --> T_RESUME_EXPORTS
T_CONNECTIONS[("connections")]
T_CONNECTIONS --> PG
MOD_NETWORK --> T_CONNECTIONS
T_PORTFOLIO_PROJECTS[("portfolio_projects")]
T_PORTFOLIO_PROJECTS --> PG
MOD_GOVERNANCE --> T_PORTFOLIO_PROJECTS
T_PORTFOLIO_PROJECT_SKILLS[("portfolio_project_skills")]
T_PORTFOLIO_PROJECT_SKILLS --> PG
MOD_EVIDENCE --> T_PORTFOLIO_PROJECT_SKILLS
T_PORTFOLIO_PROJECT_MEDIA[("portfolio_project_media")]
T_PORTFOLIO_PROJECT_MEDIA --> PG
MOD_GOVERNANCE --> T_PORTFOLIO_PROJECT_MEDIA
T_PORTFOLIO_PROJECT_EVIDENCE[("portfolio_project_evidence")]
T_PORTFOLIO_PROJECT_EVIDENCE --> PG
MOD_EVIDENCE --> T_PORTFOLIO_PROJECT_EVIDENCE
T_USER_GAMIFICATION_PROFILES[("user_gamification_profiles")]
T_USER_GAMIFICATION_PROFILES --> PG
MOD_IDENTITY --> T_USER_GAMIFICATION_PROFILES
T_GAMIFICATION_BADGES[("gamification_badges")]
T_GAMIFICATION_BADGES --> PG
MOD_COMMUNITY --> T_GAMIFICATION_BADGES
T_USER_BADGES[("user_badges")]
T_USER_BADGES --> PG
MOD_COMMUNITY --> T_USER_BADGES
T_PLATFORM_CONFIG[("platform_config")]
T_PLATFORM_CONFIG --> PG
MOD_GOVERNANCE --> T_PLATFORM_CONFIG
T_SEARCH_HISTORY[("search_history")]
T_SEARCH_HISTORY --> PG
MOD_SEARCH --> T_SEARCH_HISTORY
T_MODERATION_REPORTS[("moderation_reports")]
T_MODERATION_REPORTS --> PG
MOD_GOVERNANCE --> T_MODERATION_REPORTS
T_MODERATION_APPEALS[("moderation_appeals")]
T_MODERATION_APPEALS --> PG
MOD_GOVERNANCE --> T_MODERATION_APPEALS
T_JOB_ALERTS[("job_alerts")]
T_JOB_ALERTS --> PG
MOD_JOBS --> T_JOB_ALERTS
T_APPLICATION_DRAFTS[("application_drafts")]
T_APPLICATION_DRAFTS --> PG
MOD_JOBS --> T_APPLICATION_DRAFTS
T_APPLICATION_DRAFT_VERSIONS[("application_draft_versions")]
T_APPLICATION_DRAFT_VERSIONS --> PG
MOD_JOBS --> T_APPLICATION_DRAFT_VERSIONS
T_ANALYTICS_EVENTS[("analytics_events")]
T_ANALYTICS_EVENTS --> PG
MOD_GOVERNANCE --> T_ANALYTICS_EVENTS
T_ANALYTICS_DAILY_KPIS[("analytics_daily_kpis")]
T_ANALYTICS_DAILY_KPIS --> PG
MOD_AI --> T_ANALYTICS_DAILY_KPIS
T_CERTIFICATE_REVOCATIONS[("certificate_revocations")]
T_CERTIFICATE_REVOCATIONS --> PG
MOD_ASSESSMENT --> T_CERTIFICATE_REVOCATIONS
T_JOB_TEMPLATES[("job_templates")]
T_JOB_TEMPLATES --> PG
MOD_JOBS --> T_JOB_TEMPLATES
T_SALARY_REPORTS[("salary_reports")]
T_SALARY_REPORTS --> PG
MOD_INTELLIGENCE --> T_SALARY_REPORTS
T_SALARY_AGGREGATES[("salary_aggregates")]
T_SALARY_AGGREGATES --> PG
MOD_INTELLIGENCE --> T_SALARY_AGGREGATES
T_FEEDBACK_TEMPLATES[("feedback_templates")]
T_FEEDBACK_TEMPLATES --> PG
MOD_GOVERNANCE --> T_FEEDBACK_TEMPLATES
T_APPLICATION_FEEDBACK[("application_feedback")]
T_APPLICATION_FEEDBACK --> PG
MOD_JOBS --> T_APPLICATION_FEEDBACK
T_SKILL_FRESHNESS[("skill_freshness")]
T_SKILL_FRESHNESS --> PG
MOD_EVIDENCE --> T_SKILL_FRESHNESS
T_SKILL_FRESHNESS_HISTORY[("skill_freshness_history")]
T_SKILL_FRESHNESS_HISTORY --> PG
MOD_EVIDENCE --> T_SKILL_FRESHNESS_HISTORY
T_INTERVIEW_QUESTIONS[("interview_questions")]
T_INTERVIEW_QUESTIONS --> PG
MOD_ASSESSMENT --> T_INTERVIEW_QUESTIONS
T_INTERVIEW_ASSESSMENTS[("interview_assessments")]
T_INTERVIEW_ASSESSMENTS --> PG
MOD_ASSESSMENT --> T_INTERVIEW_ASSESSMENTS
T_INTERVIEW_SCORECARDS[("interview_scorecards")]
T_INTERVIEW_SCORECARDS --> PG
MOD_ASSESSMENT --> T_INTERVIEW_SCORECARDS
T_INTERVIEW_AI_FEEDBACKS[("interview_ai_feedbacks")]
T_INTERVIEW_AI_FEEDBACKS --> PG
MOD_ASSESSMENT --> T_INTERVIEW_AI_FEEDBACKS
T_REPUTATION_SCORES[("reputation_scores")]
T_REPUTATION_SCORES --> PG
MOD_COMMUNITY --> T_REPUTATION_SCORES
T_REPUTATION_SIGNALS[("reputation_signals")]
T_REPUTATION_SIGNALS --> PG
MOD_COMMUNITY --> T_REPUTATION_SIGNALS
T_REPUTATION_HISTORY[("reputation_history")]
T_REPUTATION_HISTORY --> PG
MOD_COMMUNITY --> T_REPUTATION_HISTORY
T_REPUTATION_RECOVERY_PLANS[("reputation_recovery_plans")]
T_REPUTATION_RECOVERY_PLANS --> PG
MOD_COMMUNITY --> T_REPUTATION_RECOVERY_PLANS
T_WARM_INTRODUCTION_PREFERENCES[("warm_introduction_preferences")]
T_WARM_INTRODUCTION_PREFERENCES --> PG
MOD_GOVERNANCE --> T_WARM_INTRODUCTION_PREFERENCES
T_WARM_INTRODUCTION_REQUESTS[("warm_introduction_requests")]
T_WARM_INTRODUCTION_REQUESTS --> PG
MOD_GOVERNANCE --> T_WARM_INTRODUCTION_REQUESTS
T_REFERRAL_REQUESTS[("referral_requests")]
T_REFERRAL_REQUESTS --> PG
MOD_NETWORK --> T_REFERRAL_REQUESTS
T_REFERRAL_OUTCOMES[("referral_outcomes")]
T_REFERRAL_OUTCOMES --> PG
MOD_NETWORK --> T_REFERRAL_OUTCOMES
T_ACTIVITY_EVENTS[("activity_events")]
T_ACTIVITY_EVENTS --> PG
MOD_COMMUNITY --> T_ACTIVITY_EVENTS
T_CONTRIBUTION_SCORES[("contribution_scores")]
T_CONTRIBUTION_SCORES --> PG
MOD_COMMUNITY --> T_CONTRIBUTION_SCORES
T_INSTRUCTOR_REPUTATION_BREAKDOWN[("instructor_reputation_breakdown")]
T_INSTRUCTOR_REPUTATION_BREAKDOWN --> PG
MOD_LEARNING --> T_INSTRUCTOR_REPUTATION_BREAKDOWN
T_INSTRUCTOR_ENDORSEMENTS[("instructor_endorsements")]
T_INSTRUCTOR_ENDORSEMENTS --> PG
MOD_LEARNING --> T_INSTRUCTOR_ENDORSEMENTS
T_SKILL_ENDORSEMENTS[("skill_endorsements")]
T_SKILL_ENDORSEMENTS --> PG
MOD_EVIDENCE --> T_SKILL_ENDORSEMENTS
T_ENDORSEMENT_WEIGHTS[("endorsement_weights")]
T_ENDORSEMENT_WEIGHTS --> PG
MOD_COMMUNITY --> T_ENDORSEMENT_WEIGHTS
T_ALUMNI_AFFILIATIONS[("alumni_affiliations")]
T_ALUMNI_AFFILIATIONS --> PG
MOD_NETWORK --> T_ALUMNI_AFFILIATIONS
T_ALUMNI_GROUPS[("alumni_groups")]
T_ALUMNI_GROUPS --> PG
MOD_NETWORK --> T_ALUMNI_GROUPS
T_ALUMNI_GROUP_MEMBERS[("alumni_group_members")]
T_ALUMNI_GROUP_MEMBERS --> PG
MOD_NETWORK --> T_ALUMNI_GROUP_MEMBERS
T_ALUMNI_MENTORSHIP[("alumni_mentorship")]
T_ALUMNI_MENTORSHIP --> PG
MOD_NETWORK --> T_ALUMNI_MENTORSHIP
T_EMPLOYER_REPUTATION_BREAKDOWN[("employer_reputation_breakdown")]
T_EMPLOYER_REPUTATION_BREAKDOWN --> PG
MOD_COMMUNITY --> T_EMPLOYER_REPUTATION_BREAKDOWN
T_EMPLOYER_REVIEWS[("employer_reviews")]
T_EMPLOYER_REVIEWS --> PG
MOD_GOVERNANCE --> T_EMPLOYER_REVIEWS
T_SKILL_MARKET_SIGNALS[("skill_market_signals")]
T_SKILL_MARKET_SIGNALS --> PG
MOD_EVIDENCE --> T_SKILL_MARKET_SIGNALS
T_SKILL_FORECASTS[("skill_forecasts")]
T_SKILL_FORECASTS --> PG
MOD_EVIDENCE --> T_SKILL_FORECASTS
T_CAREER_TRANSITIONS[("career_transitions")]
T_CAREER_TRANSITIONS --> PG
MOD_INTELLIGENCE --> T_CAREER_TRANSITIONS
T_PROGRESSION_BENCHMARKS[("progression_benchmarks")]
T_PROGRESSION_BENCHMARKS --> PG
MOD_INTELLIGENCE --> T_PROGRESSION_BENCHMARKS
T_CAREER_MILESTONE_EVALUATIONS[("career_milestone_evaluations")]
T_CAREER_MILESTONE_EVALUATIONS --> PG
MOD_INTELLIGENCE --> T_CAREER_MILESTONE_EVALUATIONS
T_LEARNING_OUTCOMES[("learning_outcomes")]
T_LEARNING_OUTCOMES --> PG
MOD_LEARNING --> T_LEARNING_OUTCOMES
T_LEARNING_IMPACT_METRICS[("learning_impact_metrics")]
T_LEARNING_IMPACT_METRICS --> PG
MOD_LEARNING --> T_LEARNING_IMPACT_METRICS
T_TALENT_POOLS[("talent_pools")]
T_TALENT_POOLS --> PG
MOD_INTELLIGENCE --> T_TALENT_POOLS
T_TALENT_POOL_MEMBERS[("talent_pool_members")]
T_TALENT_POOL_MEMBERS --> PG
MOD_INTELLIGENCE --> T_TALENT_POOL_MEMBERS
T_BEHAVIORAL_TALENT_PROFILES[("behavioral_talent_profiles")]
T_BEHAVIORAL_TALENT_PROFILES --> PG
MOD_IDENTITY --> T_BEHAVIORAL_TALENT_PROFILES
T_CANDIDATE_SEGMENTATIONS[("candidate_segmentations")]
T_CANDIDATE_SEGMENTATIONS --> PG
MOD_INTELLIGENCE --> T_CANDIDATE_SEGMENTATIONS
T_VERIFIED_WORK_HISTORIES[("verified_work_histories")]
T_VERIFIED_WORK_HISTORIES --> PG
MOD_GOVERNANCE --> T_VERIFIED_WORK_HISTORIES
T_EMPLOYMENT_REFERENCES[("employment_references")]
T_EMPLOYMENT_REFERENCES --> PG
MOD_GOVERNANCE --> T_EMPLOYMENT_REFERENCES
T_WORK_HISTORY_EMAIL_CHALLENGES[("work_history_email_challenges")]
T_WORK_HISTORY_EMAIL_CHALLENGES --> PG
MOD_ASSESSMENT --> T_WORK_HISTORY_EMAIL_CHALLENGES
T_REVOKED_SESSIONS[("revoked_sessions")]
T_REVOKED_SESSIONS --> PG
MOD_IDENTITY --> T_REVOKED_SESSIONS
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_ERR["HTTP error envelope: 400 / 401 / 403 / 404 / 409 / 422 / 402 / 429 / 503"]
API_HANDLER["Feature route handler: authenticate → authorize → validate → domain operation → storage/provider → response"]
API_ROUTER["Fastify 5 modular monolith | /api/v1 | 278 documented unique endpoint registrations (2026-10-23 inventory)"]
MOD_AI["AI: assistant, conversations, policy, quota"]
MOD_ASSESSMENT["ASSESSMENT: challenges, exams, interviews, scorecards"]
MOD_BILLING["BILLING: plans, subscriptions, invoices, entitlements, Stripe"]
MOD_COMMUNICATION["COMMUNICATION: notifications, email delivery"]
MOD_COMMUNITY["COMMUNITY: activity, reputation, endorsements, gamification"]
MOD_EVIDENCE["EVIDENCE: skills, evidence, work history, credentials, freshness"]
MOD_GOVERNANCE["GOVERNANCE: admin, moderation, settings, privacy, exports, erasure"]
MOD_IDENTITY["IDENTITY: auth, profile, sessions, account lifecycle"]
MOD_INTELLIGENCE["INTELLIGENCE: career, salary, forecasts, recommendations, talent pools, segmentation"]
MOD_JOBS["JOBS: organizations, jobs, applications, feedback, templates, saved jobs"]
MOD_LEARNING["LEARNING: courses, modules, lessons, enrollments, learning impact"]
MOD_NETWORK["NETWORK: connections, messaging, warm introductions, referrals, alumni"]
MOD_SEARCH["SEARCH: search, autocomplete, saved searches, alerts"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class CORESTORE,EPHEMERAL,PG,READMODEL,SPECIALSTORE data
class ONEWRITER,TX decision
class API_ERR,API_HANDLER,API_ROUTER,MOD_AI,MOD_ASSESSMENT,MOD_BILLING,MOD_COMMUNICATION,MOD_COMMUNITY,MOD_EVIDENCE,MOD_GOVERNANCE,MOD_IDENTITY,MOD_INTELLIGENCE,MOD_JOBS,MOD_LEARNING,MOD_NETWORK,MOD_SEARCH ext
```

### 10 PostgreSQL relational model, part 2 of 2

```mermaid
flowchart LR
subgraph DATA_P2["10 PostgreSQL relational model | migration-defined; actual writes differ by module (part 2 of 2)"]
T_WORKER_HEALTH[("worker_health")]
T_WORKER_HEALTH --> PG
MOD_COMMUNICATION --> T_WORKER_HEALTH
T_PROFILES -->|account owns profile; IDs differ| T_USERS
T_ORG_MEMBERSHIPS -->|membership belongs to organization| T_ORGANIZATIONS
T_ORG_MEMBERSHIPS -->|membership belongs to account| T_USERS
T_JOB_SKILLS -->|job-to-skill join| T_JOBS
T_JOB_SKILLS -->|job-to-skill join| T_SKILLS
T_JOB_APPLICATIONS -->|application targets job| T_JOBS
T_APPLICATION_EVIDENCE -->|application evidence join| T_JOB_APPLICATIONS
T_APPLICATION_EVIDENCE -->|application evidence join| T_EVIDENCE
T_EVIDENCE_SKILLS -->|evidence-to-skill join| T_EVIDENCE
T_EVIDENCE_SKILLS -->|evidence-to-skill join| T_SKILLS
T_VERIFIED_WORK_HISTORIES -->|candidate work history| T_PROFILES
T_VERIFIED_WORK_HISTORIES -->|employer organization| T_ORGANIZATIONS
T_EMPLOYMENT_REFERENCES -->|reference for work history| T_VERIFIED_WORK_HISTORIES
T_EMPLOYMENT_REFERENCES -->|candidate/referee profile references; check account/profile identity mapping| T_PROFILES
T_WORK_HISTORY_EMAIL_CHALLENGES -->|email challenge for work-history record| T_VERIFIED_WORK_HISTORIES
T_THREAD_PARTICIPANTS -->|thread membership| T_MESSAGE_THREADS
T_THREAD_PARTICIPANTS -->|participant account| T_USERS
T_MESSAGES -->|message belongs to thread| T_MESSAGE_THREADS
T_NOTIFICATIONS -->|notification recipient| T_USERS
T_NOTIFICATION_PREFERENCES -->|preference owner| T_USERS
T_REVOKED_SESSIONS -->|revoked session account| T_USERS
T_SAVED_JOBS -->|saved-job bookmark| T_JOBS
T_JOB_ALERTS -->|alert generated from saved search| T_SAVED_SEARCHES
T_JOB_ALERTS -->|alert references job| T_JOBS
T_APPLICATION_DRAFT_VERSIONS -->|draft version history| T_APPLICATION_DRAFTS
T_APPLICATION_DRAFTS -->|candidate draft owner| T_PROFILES
T_APPLICATION_DRAFTS -->|draft targets job| T_JOBS
T_APPLICATION_DRAFTS -->|optional resume reference| T_RESUMES
T_COURSE_MODULES -->|course contains ordered modules| T_COURSES
T_LESSONS -->|module contains ordered lessons| T_COURSE_MODULES
T_COURSE_ENROLLMENTS -->|enrollment for course| T_COURSES
T_LESSON_PROGRESS -->|progress belongs to enrollment| T_COURSE_ENROLLMENTS
T_LESSON_PROGRESS -->|progress references lesson| T_LESSONS
T_COURSE_CERTIFICATES -->|certificate issued from enrollment| T_COURSE_ENROLLMENTS
T_CERTIFICATE_REVOCATIONS -->|revocation record for certificate| T_COURSE_CERTIFICATES
T_INTERVIEW_ASSESSMENTS -->|assessment for application| T_JOB_APPLICATIONS
T_INTERVIEW_SCORECARDS -->|scorecard for assessment| T_INTERVIEW_ASSESSMENTS
T_INTERVIEW_AI_FEEDBACKS -->|AI feedback for assessment| T_INTERVIEW_ASSESSMENTS
T_TALENT_POOL_MEMBERS -->|member belongs to pool| T_TALENT_POOLS
T_TALENT_POOL_MEMBERS -->|pool candidate| T_PROFILES
T_ALUMNI_GROUP_MEMBERS -->|group membership| T_ALUMNI_GROUPS
T_ALUMNI_GROUP_MEMBERS -->|alumni member account| T_USERS
T_REFERRAL_OUTCOMES -->|outcome for referral| T_REFERRAL_REQUESTS
T_STRIPE_CUSTOMERS -->|Stripe customer belongs to account| T_USERS
T_SUBSCRIPTIONS -->|subscription owner; verify schema-specific user key| T_USERS
T_INVOICES -->|invoice owner; verify schema-specific user key| T_USERS
T_ENTITLEMENTS -->|entitlement owner; verify schema-specific user key| T_USERS
T_BILLING_EVENTS -->|billing event account; verify nullable/unknown provider events| T_USERS
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
MOD_COMMUNICATION["COMMUNICATION: notifications, email delivery"]
PG[(PostgreSQL / Supabase-hosted PostgreSQL target; pg driver in current runtime)]
T_ALUMNI_GROUPS[("alumni_groups")]
T_ALUMNI_GROUP_MEMBERS[("alumni_group_members")]
T_APPLICATION_DRAFTS[("application_drafts")]
T_APPLICATION_DRAFT_VERSIONS[("application_draft_versions")]
T_APPLICATION_EVIDENCE[("application_evidence")]
T_BILLING_EVENTS[("billing_events")]
T_CERTIFICATE_REVOCATIONS[("certificate_revocations")]
T_COURSES[("courses")]
T_COURSE_CERTIFICATES[("course_certificates")]
T_COURSE_ENROLLMENTS[("course_enrollments")]
T_COURSE_MODULES[("course_modules")]
T_EMPLOYMENT_REFERENCES[("employment_references")]
T_ENTITLEMENTS[("entitlements")]
T_EVIDENCE[("evidence")]
T_EVIDENCE_SKILLS[("evidence_skills")]
T_INTERVIEW_AI_FEEDBACKS[("interview_ai_feedbacks")]
T_INTERVIEW_ASSESSMENTS[("interview_assessments")]
T_INTERVIEW_SCORECARDS[("interview_scorecards")]
T_INVOICES[("invoices")]
T_JOBS[("jobs")]
T_JOB_ALERTS[("job_alerts")]
T_JOB_APPLICATIONS[("job_applications")]
T_JOB_SKILLS[("job_skills")]
T_LESSONS[("lessons")]
T_LESSON_PROGRESS[("lesson_progress")]
T_MESSAGES[("messages")]
T_MESSAGE_THREADS[("message_threads")]
T_NOTIFICATIONS[("notifications")]
T_NOTIFICATION_PREFERENCES[("notification_preferences")]
T_ORGANIZATIONS[("organizations")]
T_ORG_MEMBERSHIPS[("org_memberships")]
T_PROFILES[("profiles")]
T_REFERRAL_OUTCOMES[("referral_outcomes")]
T_REFERRAL_REQUESTS[("referral_requests")]
T_RESUMES[("resumes")]
T_REVOKED_SESSIONS[("revoked_sessions")]
T_SAVED_JOBS[("saved_jobs")]
T_SAVED_SEARCHES[("saved_searches")]
T_SKILLS[("skills")]
T_STRIPE_CUSTOMERS[("stripe_customers")]
T_SUBSCRIPTIONS[("subscriptions")]
T_TALENT_POOLS[("talent_pools")]
T_TALENT_POOL_MEMBERS[("talent_pool_members")]
T_THREAD_PARTICIPANTS[("thread_participants")]
T_USERS[("users")]
T_VERIFIED_WORK_HISTORIES[("verified_work_histories")]
T_WORK_HISTORY_EMAIL_CHALLENGES[("work_history_email_challenges")]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class MOD_COMMUNICATION,PG,T_ALUMNI_GROUPS,T_ALUMNI_GROUP_MEMBERS,T_APPLICATION_DRAFTS,T_APPLICATION_DRAFT_VERSIONS,T_APPLICATION_EVIDENCE,T_BILLING_EVENTS,T_CERTIFICATE_REVOCATIONS,T_COURSES,T_COURSE_CERTIFICATES,T_COURSE_ENROLLMENTS,T_COURSE_MODULES,T_EMPLOYMENT_REFERENCES,T_ENTITLEMENTS,T_EVIDENCE,T_EVIDENCE_SKILLS,T_INTERVIEW_AI_FEEDBACKS,T_INTERVIEW_ASSESSMENTS,T_INTERVIEW_SCORECARDS,T_INVOICES,T_JOBS,T_JOB_ALERTS,T_JOB_APPLICATIONS,T_JOB_SKILLS,T_LESSONS,T_LESSON_PROGRESS,T_MESSAGES,T_MESSAGE_THREADS,T_NOTIFICATIONS,T_NOTIFICATION_PREFERENCES,T_ORGANIZATIONS,T_ORG_MEMBERSHIPS,T_PROFILES,T_REFERRAL_OUTCOMES,T_REFERRAL_REQUESTS,T_RESUMES,T_REVOKED_SESSIONS,T_SAVED_JOBS,T_SAVED_SEARCHES,T_SKILLS,T_STRIPE_CUSTOMERS,T_SUBSCRIPTIONS,T_TALENT_POOLS,T_TALENT_POOL_MEMBERS,T_THREAD_PARTICIPANTS,T_USERS,T_VERIFIED_WORK_HISTORIES,T_WORK_HISTORY_EMAIL_CHALLENGES ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [09 Contracts and domain rule ownership](#09-contracts-and-domain-rule-ownership) · next: [11 Identity, roles, authorization and session lifecycle](#11-identity-roles-authorization-and-session-lifecycle)

## 11 Identity, roles, authorization and session lifecycle

**Scope:** 11 Identity, roles, authorization and session lifecycle. Original section ID `AUTHZ`; 7 nodes, 10 edges that start here.

```mermaid
flowchart LR
subgraph AUTHZ["11 Identity, roles, authorization and session lifecycle"]
REG["POST auth/register: candidate or recruiter only; email unique; password 8–256; PBKDF2 hash"]
LOGIN["POST auth/login: IP+email throttle; decoy hash for unknown email; HMAC token 24h"]
TOKEN["HMAC signed token; stable TOKEN_SECRET >=32 chars in deployed env; random process key only local fallback"]
REVOKE["revoked_sessions + sessionsValidAfter; sign-out / sign-out-others / password change"]
AUTHDEC{"Token signature + expiry + sessionId not revoked + account row/status + route role/owner check?"}
AUTH_ALLOW["Continue with current account roles/email; handler enforces ownership and tenant"]
AUTH_DENY["401 unauthenticated or 403 forbidden; do not trust client role or supplied ownership flags"]
REG --> TOKEN
LOGIN --> TOKEN
TOKEN --> REVOKE --> AUTHDEC
AUTHDEC -->|TRUE| AUTH_ALLOW
AUTHDEC -->|FALSE| AUTH_DENY
AUTH_ALLOW --> API_AUTH
AUTH_DENY --> API_ERR
CAND --> REG
RECR --> REG
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_AUTH{"Bearer HMAC token valid, unrevoked, account active and route policy satisfied?"}
API_ERR["HTTP error envelope: 400 / 401 / 403 / 404 / 409 / 422 / 402 / 429 / 503"]
CAND(["Candidate / learner"])
RECR(["Recruiter / employer member"])
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class AUTHDEC decision
class API_AUTH,API_ERR,CAND,RECR ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [10 PostgreSQL relational model](#10-postgresql-relational-model) · next: [12 Canonical business rules BR-001…BR-248](#12-canonical-business-rules-br-001br-248)

## 12 Canonical business rules BR-001…BR-248

**Scope:** specification text; verify per current handler. Original section ID `RULES`; 251 nodes, 748 edges that start here.

### 12 Canonical business rules BR-001…BR-248, part 1 of 4

```mermaid
flowchart LR
subgraph RULES_P1["12 Canonical business rules BR-001…BR-248 | specification text; verify per current handler (part 1 of 4)"]
RULE_GATE{"Rule preconditions satisfied for the requested workflow?"}
RULE_PASS["Proceed only with the allowed state transition and recorded provenance"]
RULE_FAIL["Reject, conceal or constrain operation; preserve audit and existing state"]
RULE_GATE -->|TRUE| RULE_PASS
RULE_GATE -->|FALSE| RULE_FAIL
RULE_PASS --> API_HANDLER
RULE_FAIL --> API_ERR
R_BR_01{"BR-01 Only 'ROLE_RECRUITER'/'ROLE_ADMIN' may create/edit job postings"}
R_BR_01 -->|TRUE| RULE_PASS
R_BR_01 -->|FALSE| RULE_FAIL
R_BR_01 -.-> MOD_JOBS
R_BR_02{"BR-02 Only 'ROLE_USER' may submit applications; recruiters may not apply"}
R_BR_02 -->|TRUE| RULE_PASS
R_BR_02 -->|FALSE| RULE_FAIL
R_BR_02 -.-> MOD_JOBS
R_BR_03{"BR-03 Candidates review own applications only; recruiters all for their companies"}
R_BR_03 -->|TRUE| RULE_PASS
R_BR_03 -->|FALSE| RULE_FAIL
R_BR_03 -.-> MOD_JOBS
R_BR_04{"BR-04 Only recruiters/admins create scorecards and notes"}
R_BR_04 -->|TRUE| RULE_PASS
R_BR_04 -->|FALSE| RULE_FAIL
R_BR_04 -.-> MOD_JOBS
R_BR_05{"BR-05 User edits own profile only; admin any"}
R_BR_05 -->|TRUE| RULE_PASS
R_BR_05 -->|FALSE| RULE_FAIL
R_BR_05 -.-> MOD_IDENTITY
R_BR_06{"BR-06 Flags, audit, settings, user mgmt, moderation are admin-only"}
R_BR_06 -->|TRUE| RULE_PASS
R_BR_06 -->|FALSE| RULE_FAIL
R_BR_06 -.-> MOD_GOVERNANCE
R_BR_07{"BR-07 Billing actions available to recruiters, not users/admins"}
R_BR_07 -->|TRUE| RULE_PASS
R_BR_07 -->|FALSE| RULE_FAIL
R_BR_07 -.-> MOD_JOBS
R_BR_08{"BR-08 Route-level RBAC matches shared route registry"}
R_BR_08 -->|TRUE| RULE_PASS
R_BR_08 -->|FALSE| RULE_FAIL
R_BR_08 -.-> MOD_GOVERNANCE
R_BR_09{"BR-09 Domain-level authorization backs state-changing commands"}
R_BR_09 -->|TRUE| RULE_PASS
R_BR_09 -->|FALSE| RULE_FAIL
R_BR_09 -.-> MOD_IDENTITY
R_BR_10{"BR-10 Job publish-readiness rule server-validated"}
R_BR_10 -->|TRUE| RULE_PASS
R_BR_10 -->|FALSE| RULE_FAIL
R_BR_10 -.-> MOD_JOBS
R_BR_11{"BR-11 Job lifecycle: draft→pending_approval→approved→scheduled→published→paused→closed→archived"}
R_BR_11 -->|TRUE| RULE_PASS
R_BR_11 -->|FALSE| RULE_FAIL
R_BR_11 -.-> MOD_JOBS
R_BR_12{"BR-12 Recruiters update/publish/archive only own-company jobs"}
R_BR_12 -->|TRUE| RULE_PASS
R_BR_12 -->|FALSE| RULE_FAIL
R_BR_12 -.-> MOD_JOBS
R_BR_13{"BR-13 Hidden jobs are client-preference; reversible"}
R_BR_13 -->|TRUE| RULE_PASS
R_BR_13 -->|FALSE| RULE_FAIL
R_BR_13 -.-> MOD_JOBS
R_BR_14{"BR-14 Saved-search digest runs as service-owned/audited scheduler"}
R_BR_14 -->|TRUE| RULE_PASS
R_BR_14 -->|FALSE| RULE_FAIL
R_BR_14 -.-> MOD_GOVERNANCE
R_BR_15{"BR-15 No duplicate ACTIVE application per user per job (partial UNIQUE + 90-day cooldown post-terminal)"}
R_BR_15 -->|TRUE| RULE_PASS
R_BR_15 -->|FALSE| RULE_FAIL
R_BR_15 -.-> MOD_JOBS
R_BR_16{"BR-16 No applications to closed/unavailable jobs"}
R_BR_16 -->|TRUE| RULE_PASS
R_BR_16 -->|FALSE| RULE_FAIL
R_BR_16 -.-> MOD_JOBS
R_BR_17{"BR-17 Application lifecycle server-owned append-only"}
R_BR_17 -->|TRUE| RULE_PASS
R_BR_17 -->|FALSE| RULE_FAIL
R_BR_17 -.-> MOD_JOBS
R_BR_18{"BR-18 Application drafts autosave 30s; recoverable; versions retained"}
R_BR_18 -->|TRUE| RULE_PASS
R_BR_18 -->|FALSE| RULE_FAIL
R_BR_18 -.-> MOD_JOBS
R_BR_19{"BR-19 Candidate notes/scorecards recruiter-scoped; never candidate-visible"}
R_BR_19 -->|TRUE| RULE_PASS
R_BR_19 -->|FALSE| RULE_FAIL
R_BR_19 -.-> MOD_JOBS
R_BR_20{"BR-20 Status-event history append-only"}
R_BR_20 -->|TRUE| RULE_PASS
R_BR_20 -->|FALSE| RULE_FAIL
R_BR_20 -.-> MOD_GOVERNANCE
R_BR_21{"BR-21 Lesson completion idempotent"}
R_BR_21 -->|TRUE| RULE_PASS
R_BR_21 -->|FALSE| RULE_FAIL
R_BR_21 -.-> MOD_LEARNING
R_BR_22{"BR-22 Lesson prerequisites gate progression"}
R_BR_22 -->|TRUE| RULE_PASS
R_BR_22 -->|FALSE| RULE_FAIL
R_BR_22 -.-> MOD_LEARNING
R_BR_23{"BR-23 Course completion → certificate + XP bonus"}
R_BR_23 -->|TRUE| RULE_PASS
R_BR_23 -->|FALSE| RULE_FAIL
R_BR_23 -.-> MOD_LEARNING
R_BR_24{"BR-24 Challenge language allowlist; execution limits per TD-05"}
R_BR_24 -->|TRUE| RULE_PASS
R_BR_24 -->|FALSE| RULE_FAIL
R_BR_24 -.-> MOD_ASSESSMENT
R_BR_25{"BR-25 XP idempotent UNIQUE(user_id, reference_type, reference_id); daily cap **200 XP/day**"}
R_BR_25 -->|TRUE| RULE_PASS
R_BR_25 -->|FALSE| RULE_FAIL
R_BR_25 -.-> MOD_COMMUNITY
R_BR_26{"BR-26 Resume exports append-only; artifact soft-delete"}
R_BR_26 -->|TRUE| RULE_PASS
R_BR_26 -->|FALSE| RULE_FAIL
R_BR_26 -.-> MOD_COMMUNITY
R_BR_27{"BR-27 Analytics metadata whitelist-only; no raw text/tokens/secrets"}
R_BR_27 -->|TRUE| RULE_PASS
R_BR_27 -->|FALSE| RULE_FAIL
R_BR_27 -.-> MOD_GOVERNANCE
R_BR_28{"BR-28 Admin status distinguishes live/inferred/degraded/not-configured"}
R_BR_28 -->|TRUE| RULE_PASS
R_BR_28 -->|FALSE| RULE_FAIL
R_BR_28 -.-> MOD_GOVERNANCE
R_BR_29{"BR-29 Admin actions: confirmation + audit + rollback"}
R_BR_29 -->|TRUE| RULE_PASS
R_BR_29 -->|FALSE| RULE_FAIL
R_BR_29 -.-> MOD_GOVERNANCE
R_BR_30{"BR-30 Extension data stays in chrome.storage.local; no sync/fetch/network"}
R_BR_30 -->|TRUE| RULE_PASS
R_BR_30 -->|FALSE| RULE_FAIL
R_BR_30 -.-> MOD_NETWORK
R_BR_31{"BR-31 Schedulers dry-run default; idempotent delivery keys"}
R_BR_31 -->|TRUE| RULE_PASS
R_BR_31 -->|FALSE| RULE_FAIL
R_BR_31 -.-> MOD_GOVERNANCE
R_BR_32{"BR-32 Subscription state webhook-owned"}
R_BR_32 -->|TRUE| RULE_PASS
R_BR_32 -->|FALSE| RULE_FAIL
R_BR_32 -.-> MOD_BILLING
R_BR_33{"BR-33 AI drafts never auto-commit to records"}
R_BR_33 -->|TRUE| RULE_PASS
R_BR_33 -->|FALSE| RULE_FAIL
R_BR_33 -.-> MOD_AI
R_BR_34{"BR-34 T&S report lifecycle pending→under_review→resolved/dismissed"}
R_BR_34 -->|TRUE| RULE_PASS
R_BR_34 -->|FALSE| RULE_FAIL
R_BR_34 -.-> MOD_GOVERNANCE
R_BR_35{"BR-35 SUPERSEDED — closures cited in §19.6"}
R_BR_35 -->|TRUE| RULE_PASS
R_BR_35 -->|FALSE| RULE_FAIL
R_BR_35 -.-> MOD_GOVERNANCE
R_BR_036{"BR-036 Jobs require approved org + verified owner"}
R_BR_036 -->|TRUE| RULE_PASS
R_BR_036 -->|FALSE| RULE_FAIL
R_BR_036 -.-> MOD_JOBS
R_BR_037{"BR-037 Applications require ≥70% profile"}
R_BR_037 -->|TRUE| RULE_PASS
R_BR_037 -->|FALSE| RULE_FAIL
R_BR_037 -.-> MOD_IDENTITY
R_BR_038{"BR-038 Candidates may apply only to open jobs"}
R_BR_038 -->|TRUE| RULE_PASS
R_BR_038 -->|FALSE| RULE_FAIL
R_BR_038 -.-> MOD_JOBS
R_BR_039{"BR-039 Duplicate applications prevented (DB + app)"}
R_BR_039 -->|TRUE| RULE_PASS
R_BR_039 -->|FALSE| RULE_FAIL
R_BR_039 -.-> MOD_JOBS
R_BR_040{"BR-040 Recruiters access only their org's applications"}
R_BR_040 -->|TRUE| RULE_PASS
R_BR_040 -->|FALSE| RULE_FAIL
R_BR_040 -.-> MOD_JOBS
R_BR_041{"BR-041 Strict application state machine"}
R_BR_041 -->|TRUE| RULE_PASS
R_BR_041 -->|FALSE| RULE_FAIL
R_BR_041 -.-> MOD_JOBS
R_BR_042{"BR-042 Offers require completed HM-scoped scorecard review"}
R_BR_042 -->|TRUE| RULE_PASS
R_BR_042 -->|FALSE| RULE_FAIL
R_BR_042 -.-> MOD_ASSESSMENT
R_BR_043{"BR-043 Resumes are scanned for viruses before text extraction"}
R_BR_043 -->|TRUE| RULE_PASS
R_BR_043 -->|FALSE| RULE_FAIL
R_BR_043 -.-> MOD_GOVERNANCE
R_BR_044{"BR-044 Extracted resume text encrypted at rest"}
R_BR_044 -->|TRUE| RULE_PASS
R_BR_044 -->|FALSE| RULE_FAIL
R_BR_044 -.-> MOD_GOVERNANCE
R_BR_045{"BR-045 Rejection emails sent with configurable delay (default 24h)"}
R_BR_045 -->|TRUE| RULE_PASS
R_BR_045 -->|FALSE| RULE_FAIL
R_BR_045 -.-> MOD_COMMUNICATION
R_BR_046{"BR-046 Course enrollments unique per (user, course) for active status"}
R_BR_046 -->|TRUE| RULE_PASS
R_BR_046 -->|FALSE| RULE_FAIL
R_BR_046 -.-> MOD_LEARNING
R_BR_047{"BR-047 Module progress strictly sequential"}
R_BR_047 -->|TRUE| RULE_PASS
R_BR_047 -->|FALSE| RULE_FAIL
R_BR_047 -.-> MOD_GOVERNANCE
R_BR_048{"BR-048 Course completion requires passing final assessment (≥70%)"}
R_BR_048 -->|TRUE| RULE_PASS
R_BR_048 -->|FALSE| RULE_FAIL
R_BR_048 -.-> MOD_LEARNING
R_BR_049{"BR-049 Challenge submissions run in isolated sandbox"}
R_BR_049 -->|TRUE| RULE_PASS
R_BR_049 -->|FALSE| RULE_FAIL
R_BR_049 -.-> MOD_ASSESSMENT
R_BR_050{"BR-050 Sandbox execution has hard resource limits (30s CPU, 512MB RAM, 1GB disk)"}
R_BR_050 -->|TRUE| RULE_PASS
R_BR_050 -->|FALSE| RULE_FAIL
R_BR_050 -.-> MOD_GOVERNANCE
R_BR_051{"BR-051 Challenge test cases split: public + hidden"}
R_BR_051 -->|TRUE| RULE_PASS
R_BR_051 -->|FALSE| RULE_FAIL
R_BR_051 -.-> MOD_ASSESSMENT
R_BR_052{"BR-052 Plagiarism detection runs asynchronously"}
R_BR_052 -->|TRUE| RULE_PASS
R_BR_052 -->|FALSE| RULE_FAIL
R_BR_052 -.-> MOD_GOVERNANCE
R_BR_053{"BR-053 Badges minted only upon verified milestone completion"}
R_BR_053 -->|TRUE| RULE_PASS
R_BR_053 -->|FALSE| RULE_FAIL
R_BR_053 -.-> MOD_COMMUNITY
R_BR_054{"BR-054 Referral rewards pay out after referred candidate's first verified hire"}
R_BR_054 -->|TRUE| RULE_PASS
R_BR_054 -->|FALSE| RULE_FAIL
R_BR_054 -.-> MOD_NETWORK
R_BR_055{"BR-055 Subscription changes apply at period boundary (or prorated)"}
R_BR_055 -->|TRUE| RULE_PASS
R_BR_055 -->|FALSE| RULE_FAIL
R_BR_055 -.-> MOD_BILLING
R_BR_056{"BR-056 Entitlements derive from active subscription only"}
R_BR_056 -->|TRUE| RULE_PASS
R_BR_056 -->|FALSE| RULE_FAIL
R_BR_056 -.-> MOD_BILLING
R_BR_057{"BR-057 Jobs auto-close after expiry (configurable, default 60 days)"}
R_BR_057 -->|TRUE| RULE_PASS
R_BR_057 -->|FALSE| RULE_FAIL
R_BR_057 -.-> MOD_JOBS
R_BR_058{"BR-058 Applications auto-archive after 90 days in submitted"}
R_BR_058 -->|TRUE| RULE_PASS
R_BR_058 -->|FALSE| RULE_FAIL
R_BR_058 -.-> MOD_JOBS
R_BR_059{"BR-059 Moderation flags expire after 7 days if not actioned"}
R_BR_059 -->|TRUE| RULE_PASS
R_BR_059 -->|FALSE| RULE_FAIL
R_BR_059 -.-> MOD_COMMUNITY
R_BR_060{"BR-060 XP transactions unique per (user, reference_type, reference_id)"}
R_BR_060 -->|TRUE| RULE_PASS
R_BR_060 -->|FALSE| RULE_FAIL
R_BR_060 -.-> MOD_COMMUNITY
R_BR_061{"BR-061 Profile completeness ≥70% gate for job applications"}
R_BR_061 -->|TRUE| RULE_PASS
R_BR_061 -->|FALSE| RULE_FAIL
R_BR_061 -.-> MOD_IDENTITY
R_BR_062{"BR-062 Verified organizations receive accelerated job approval"}
R_BR_062 -->|TRUE| RULE_PASS
R_BR_062 -->|FALSE| RULE_FAIL
R_BR_062 -.-> MOD_JOBS
R_BR_063{"BR-063 Candidates may request data export; delivered within 30 days"}
R_BR_063 -->|TRUE| RULE_PASS
R_BR_063 -->|FALSE| RULE_FAIL
R_BR_063 -.-> MOD_COMMUNITY
R_BR_064{"BR-064 Recruiters see verified signals on candidate profiles"}
R_BR_064 -->|TRUE| RULE_PASS
R_BR_064 -->|FALSE| RULE_FAIL
R_BR_064 -.-> MOD_IDENTITY
R_BR_065{"BR-065 AI outputs below 0.7 confidence display disclaimer"}
R_BR_065 -->|TRUE| RULE_PASS
R_BR_065 -->|FALSE| RULE_FAIL
R_BR_065 -.-> MOD_AI
R_BR_066{"BR-066 AI outputs below 0.5 confidence are suppressed"}
R_BR_066 -->|TRUE| RULE_PASS
R_BR_066 -->|FALSE| RULE_FAIL
R_BR_066 -.-> MOD_AI
R_BR_067{"BR-067 All admin actions are audit-logged"}
R_BR_067 -->|TRUE| RULE_PASS
R_BR_067 -->|FALSE| RULE_FAIL
R_BR_067 -.-> MOD_GOVERNANCE
R_BR_068{"BR-068 Account termination requires Platform Admin dual approval"}
R_BR_068 -->|TRUE| RULE_PASS
R_BR_068 -->|FALSE| RULE_FAIL
R_BR_068 -.-> MOD_IDENTITY
R_BR_069{"BR-069 Interviewer inactivity auto-escalation: 7 business days → HM escalation; 14 days → auto-transition stale_withdrawn"}
R_BR_069 -->|TRUE| RULE_PASS
R_BR_069 -->|FALSE| RULE_FAIL
R_BR_069 -.-> MOD_ASSESSMENT
R_BR_070{"BR-070 Candidate non-response auto-release: 5 business days → reminders; 8 days → candidate_unresponsive"}
R_BR_070 -->|TRUE| RULE_PASS
R_BR_070 -->|FALSE| RULE_FAIL
R_BR_070 -.-> MOD_GOVERNANCE
R_BR_071{"BR-071 Abandoned requisition protection: 21 calendar days → review; 30 days → auto-pause + billing credit"}
R_BR_071 -->|TRUE| RULE_PASS
R_BR_071 -->|FALSE| RULE_FAIL
R_BR_071 -.-> MOD_BILLING
R_BR_072{"BR-072 Managed learners access course only while org holds unexpired assigned seat"}
R_BR_072 -->|TRUE| RULE_PASS
R_BR_072 -->|FALSE| RULE_FAIL
R_BR_072 -.-> MOD_LEARNING
R_BR_073{"BR-073 Seat revocation triggers 7-day grace; in-progress assessments never interrupted"}
R_BR_073 -->|TRUE| RULE_PASS
R_BR_073 -->|FALSE| RULE_FAIL
R_BR_073 -.-> MOD_ASSESSMENT
R_BR_074{"BR-074 Seat consumption atomic; last-seat concurrency never oversells"}
R_BR_074 -->|TRUE| RULE_PASS
R_BR_074 -->|FALSE| RULE_FAIL
R_BR_074 -.-> MOD_GOVERNANCE
R_BR_075{"BR-075 Revoked seat returns to pool; learner progress and certificates retained"}
R_BR_075 -->|TRUE| RULE_PASS
R_BR_075 -->|FALSE| RULE_FAIL
R_BR_075 -.-> MOD_ASSESSMENT
R_BR_076{"BR-076 Graduation transition retains all verified signals and severs FERPA-restricted records"}
R_BR_076 -->|TRUE| RULE_PASS
R_BR_076 -->|FALSE| RULE_FAIL
R_BR_076 -.-> MOD_AI
R_BR_077{"BR-077 Bulk imports require dry-run validation preview; no silent partial imports"}
R_BR_077 -->|TRUE| RULE_PASS
R_BR_077 -->|FALSE| RULE_FAIL
R_BR_077 -.-> MOD_GOVERNANCE
R_BR_078{"BR-078 Faculty/Proctor hold no org-level billing, licensing, or user-management privileges"}
R_BR_078 -->|TRUE| RULE_PASS
R_BR_078 -->|FALSE| RULE_FAIL
R_BR_078 -.-> MOD_BILLING
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_ERR["HTTP error envelope: 400 / 401 / 403 / 404 / 409 / 422 / 402 / 429 / 503"]
API_HANDLER["Feature route handler: authenticate → authorize → validate → domain operation → storage/provider → response"]
MOD_AI["AI: assistant, conversations, policy, quota"]
MOD_ASSESSMENT["ASSESSMENT: challenges, exams, interviews, scorecards"]
MOD_BILLING["BILLING: plans, subscriptions, invoices, entitlements, Stripe"]
MOD_COMMUNICATION["COMMUNICATION: notifications, email delivery"]
MOD_COMMUNITY["COMMUNITY: activity, reputation, endorsements, gamification"]
MOD_GOVERNANCE["GOVERNANCE: admin, moderation, settings, privacy, exports, erasure"]
MOD_IDENTITY["IDENTITY: auth, profile, sessions, account lifecycle"]
MOD_JOBS["JOBS: organizations, jobs, applications, feedback, templates, saved jobs"]
MOD_LEARNING["LEARNING: courses, modules, lessons, enrollments, learning impact"]
MOD_NETWORK["NETWORK: connections, messaging, warm introductions, referrals, alumni"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class RULE_GATE decision
class API_ERR,API_HANDLER,MOD_AI,MOD_ASSESSMENT,MOD_BILLING,MOD_COMMUNICATION,MOD_COMMUNITY,MOD_GOVERNANCE,MOD_IDENTITY,MOD_JOBS,MOD_LEARNING,MOD_NETWORK ext
```

### 12 Canonical business rules BR-001…BR-248, part 2 of 4

```mermaid
flowchart LR
subgraph RULES_P2["12 Canonical business rules BR-001…BR-248 | specification text; verify per current handler (part 2 of 4)"]
R_BR_079{"BR-079 Employer-facing student showcases require recorded, revocable consent"}
R_BR_079 -->|TRUE| RULE_PASS
R_BR_079 -->|FALSE| RULE_FAIL
R_BR_079 -.-> MOD_LEARNING
R_BR_080{"BR-080 Every org-owned record scoped by 'organization_id'; cross-tenant reads prohibited"}
R_BR_080 -->|TRUE| RULE_PASS
R_BR_080 -->|FALSE| RULE_FAIL
R_BR_080 -.-> MOD_JOBS
R_BR_081{"BR-081 Institutional pricing tiers configurable per course/package; never hard-coded"}
R_BR_081 -->|TRUE| RULE_PASS
R_BR_081 -->|FALSE| RULE_FAIL
R_BR_081 -.-> MOD_LEARNING
R_BR_082{"BR-082 Course-access authorization server-side: org + learner + license + enrollment + validity"}
R_BR_082 -->|TRUE| RULE_PASS
R_BR_082 -->|FALSE| RULE_FAIL
R_BR_082 -.-> MOD_IDENTITY
R_BR_083{"BR-083 External media validated before publication; invalid/private/embed-blocked rejected"}
R_BR_083 -->|TRUE| RULE_PASS
R_BR_083 -->|FALSE| RULE_FAIL
R_BR_083 -.-> MOD_GOVERNANCE
R_BR_084{"BR-084 Provider embedding restrictions never bypassed; protected content never downloaded"}
R_BR_084 -->|TRUE| RULE_PASS
R_BR_084 -->|FALSE| RULE_FAIL
R_BR_084 -.-> MOD_GOVERNANCE
R_BR_085{"BR-085 Provider capabilities determine available playback/completion settings"}
R_BR_085 -->|TRUE| RULE_PASS
R_BR_085 -->|FALSE| RULE_FAIL
R_BR_085 -.-> MOD_GOVERNANCE
R_BR_086{"BR-086 Broken external provider isolated to affected content item; course remains functional"}
R_BR_086 -->|TRUE| RULE_PASS
R_BR_086 -->|FALSE| RULE_FAIL
R_BR_086 -.-> MOD_LEARNING
R_BR_087{"BR-087 Platform stores learner progress even for externally hosted playback where trackable"}
R_BR_087 -->|TRUE| RULE_PASS
R_BR_087 -->|FALSE| RULE_FAIL
R_BR_087 -.-> MOD_GOVERNANCE
R_BR_088{"BR-088 Unsupported providers produce explicit errors, never silent broken embeds"}
R_BR_088 -->|TRUE| RULE_PASS
R_BR_088 -->|FALSE| RULE_FAIL
R_BR_088 -.-> MOD_COMMUNITY
R_BR_089{"BR-089 Authors attest right to use external content before publication"}
R_BR_089 -->|TRUE| RULE_PASS
R_BR_089 -->|FALSE| RULE_FAIL
R_BR_089 -.-> MOD_IDENTITY
R_BR_090{"BR-090 Org provider allowlists enforced server-side"}
R_BR_090 -->|TRUE| RULE_PASS
R_BR_090 -->|FALSE| RULE_FAIL
R_BR_090 -.-> MOD_GOVERNANCE
R_BR_091{"BR-091 Course submission requires ≥5 lessons and ≥30 min total content"}
R_BR_091 -->|TRUE| RULE_PASS
R_BR_091 -->|FALSE| RULE_FAIL
R_BR_091 -.-> MOD_LEARNING
R_BR_092{"BR-092 Course requires ≥1 video or text lesson (no quiz-only courses)"}
R_BR_092 -->|TRUE| RULE_PASS
R_BR_092 -->|FALSE| RULE_FAIL
R_BR_092 -.-> MOD_LEARNING
R_BR_093{"BR-093 Structural edits to a published course require a new version"}
R_BR_093 -->|TRUE| RULE_PASS
R_BR_093 -->|FALSE| RULE_FAIL
R_BR_093 -.-> MOD_LEARNING
R_BR_094{"BR-094 Free-preview lessons ≤20% of course content"}
R_BR_094 -->|TRUE| RULE_PASS
R_BR_094 -->|FALSE| RULE_FAIL
R_BR_094 -.-> MOD_LEARNING
R_BR_095{"BR-095 Rating requires ≥20% course progress and verified enrolment"}
R_BR_095 -->|TRUE| RULE_PASS
R_BR_095 -->|FALSE| RULE_FAIL
R_BR_095 -.-> MOD_LEARNING
R_BR_096{"BR-096 Category assignment required before submission"}
R_BR_096 -->|TRUE| RULE_PASS
R_BR_096 -->|FALSE| RULE_FAIL
R_BR_096 -.-> MOD_GOVERNANCE
R_BR_097{"BR-097 Instructor must have an approved profile before publishing"}
R_BR_097 -->|TRUE| RULE_PASS
R_BR_097 -->|FALSE| RULE_FAIL
R_BR_097 -.-> MOD_IDENTITY
R_BR_098{"BR-098 Course image ≥750×422, ≤4MB"}
R_BR_098 -->|TRUE| RULE_PASS
R_BR_098 -->|FALSE| RULE_FAIL
R_BR_098 -.-> MOD_LEARNING
R_BR_099{"BR-099 Coupon cannot reduce price below platform minimum"}
R_BR_099 -->|TRUE| RULE_PASS
R_BR_099 -->|FALSE| RULE_FAIL
R_BR_099 -.-> MOD_GOVERNANCE
R_BR_100{"BR-100 Refund window 30 days from purchase (configurable), pro-rated after"}
R_BR_100 -->|TRUE| RULE_PASS
R_BR_100 -->|FALSE| RULE_FAIL
R_BR_100 -.-> MOD_GOVERNANCE
R_BR_101{"BR-101 Instructor earnings = 70% of net revenue after platform commission (configurable)"}
R_BR_101 -->|TRUE| RULE_PASS
R_BR_101 -->|FALSE| RULE_FAIL
R_BR_101 -.-> MOD_LEARNING
R_BR_102{"BR-102 Course announcements limited to 1/day/course"}
R_BR_102 -->|TRUE| RULE_PASS
R_BR_102 -->|FALSE| RULE_FAIL
R_BR_102 -.-> MOD_LEARNING
R_BR_103{"BR-103 Peer review requires ≥2 completed reviews per submission"}
R_BR_103 -->|TRUE| RULE_PASS
R_BR_103 -->|FALSE| RULE_FAIL
R_BR_103 -.-> MOD_GOVERNANCE
R_BR_104{"BR-104 Instructor cannot review or rate own course"}
R_BR_104 -->|TRUE| RULE_PASS
R_BR_104 -->|FALSE| RULE_FAIL
R_BR_104 -.-> MOD_LEARNING
R_BR_105{"BR-105 Course version preserves existing student progress"}
R_BR_105 -->|TRUE| RULE_PASS
R_BR_105 -->|FALSE| RULE_FAIL
R_BR_105 -.-> MOD_LEARNING
R_BR_106{"BR-106 Learning-path courses complete in declared order when sequenced"}
R_BR_106 -->|TRUE| RULE_PASS
R_BR_106 -->|FALSE| RULE_FAIL
R_BR_106 -.-> MOD_LEARNING
R_BR_107{"BR-107 Quiz attempts bounded by configured max; practice quizzes unlimited"}
R_BR_107 -->|TRUE| RULE_PASS
R_BR_107 -->|FALSE| RULE_FAIL
R_BR_107 -.-> MOD_GOVERNANCE
R_BR_108{"BR-108 Graded quiz contributes to course grade; passing score configurable"}
R_BR_108 -->|TRUE| RULE_PASS
R_BR_108 -->|FALSE| RULE_FAIL
R_BR_108 -.-> MOD_LEARNING
R_BR_109{"BR-109 Final exam cumulative; required for course completion when configured"}
R_BR_109 -->|TRUE| RULE_PASS
R_BR_109 -->|FALSE| RULE_FAIL
R_BR_109 -.-> MOD_LEARNING
R_BR_110{"BR-110 Program certificate issued only when all required path courses complete"}
R_BR_110 -->|TRUE| RULE_PASS
R_BR_110 -->|FALSE| RULE_FAIL
R_BR_110 -.-> MOD_LEARNING
R_BR_111{"BR-111 Assignment late submission flagged, graded per instructor policy"}
R_BR_111 -->|TRUE| RULE_PASS
R_BR_111 -->|FALSE| RULE_FAIL
R_BR_111 -.-> MOD_LEARNING
R_BR_112{"BR-112 Auto-grading for code assignments reuses the challenge sandbox"}
R_BR_112 -->|TRUE| RULE_PASS
R_BR_112 -->|FALSE| RULE_FAIL
R_BR_112 -.-> MOD_ASSESSMENT
R_BR_113{"BR-113 Question-bank reuse preserves per-attempt snapshots (no retroactive edits)"}
R_BR_113 -->|TRUE| RULE_PASS
R_BR_113 -->|FALSE| RULE_FAIL
R_BR_113 -.-> MOD_GOVERNANCE
R_BR_114{"BR-114 Course archive/unpublish preserves enrolled-student access per policy"}
R_BR_114 -->|TRUE| RULE_PASS
R_BR_114 -->|FALSE| RULE_FAIL
R_BR_114 -.-> MOD_LEARNING
R_BR_115{"BR-115 All course purchases are idempotent and webhook-owned"}
R_BR_115 -->|TRUE| RULE_PASS
R_BR_115 -->|FALSE| RULE_FAIL
R_BR_115 -.-> MOD_LEARNING
R_BR_116{"BR-116 One reaction per user per target; changeable, never additive"}
R_BR_116 -->|TRUE| RULE_PASS
R_BR_116 -->|FALSE| RULE_FAIL
R_BR_116 -.-> MOD_GOVERNANCE
R_BR_117{"BR-117 One repost per user per post"}
R_BR_117 -->|TRUE| RULE_PASS
R_BR_117 -->|FALSE| RULE_FAIL
R_BR_117 -.-> MOD_GOVERNANCE
R_BR_118{"BR-118 Post edits retain an 'edited' marker and version history"}
R_BR_118 -->|TRUE| RULE_PASS
R_BR_118 -->|FALSE| RULE_FAIL
R_BR_118 -.-> MOD_AI
R_BR_119{"BR-119 Comment authors and post authors may moderate; authors may disable comments"}
R_BR_119 -->|TRUE| RULE_PASS
R_BR_119 -->|FALSE| RULE_FAIL
R_BR_119 -.-> MOD_IDENTITY
R_BR_120{"BR-120 Mentions notify only if the recipient allows mentions"}
R_BR_120 -->|TRUE| RULE_PASS
R_BR_120 -->|FALSE| RULE_FAIL
R_BR_120 -.-> MOD_GOVERNANCE
R_BR_121{"BR-121 Follows unique; blocked/muted targets cannot be followed"}
R_BR_121 -->|TRUE| RULE_PASS
R_BR_121 -->|FALSE| RULE_FAIL
R_BR_121 -.-> MOD_GOVERNANCE
R_BR_122{"BR-122 Post visibility enforced server-side (public/connections/org/private)"}
R_BR_122 -->|TRUE| RULE_PASS
R_BR_122 -->|FALSE| RULE_FAIL
R_BR_122 -.-> MOD_NETWORK
R_BR_123{"BR-123 Newsletter subscriptions opt-in only; one-click unsubscribe (RFC 8058)"}
R_BR_123 -->|TRUE| RULE_PASS
R_BR_123 -->|FALSE| RULE_FAIL
R_BR_123 -.-> MOD_BILLING
R_BR_124{"BR-124 Feed must always offer a chronological view; ranking factors disclosed on demand"}
R_BR_124 -->|TRUE| RULE_PASS
R_BR_124 -->|FALSE| RULE_FAIL
R_BR_124 -.-> MOD_GOVERNANCE
R_BR_125{"BR-125 UGC passes pre-publish abuse scan; post rate limits per actor"}
R_BR_125 -->|TRUE| RULE_PASS
R_BR_125 -->|FALSE| RULE_FAIL
R_BR_125 -.-> MOD_GOVERNANCE
R_BR_126{"BR-126 Sponsored content labelled as sponsored; never undisclosed in organic ranking"}
R_BR_126 -->|TRUE| RULE_PASS
R_BR_126 -->|FALSE| RULE_FAIL
R_BR_126 -.-> MOD_GOVERNANCE
R_BR_127{"BR-127 Mute hides content without unfollowing and without notifying the muted party"}
R_BR_127 -->|TRUE| RULE_PASS
R_BR_127 -->|FALSE| RULE_FAIL
R_BR_127 -.-> MOD_GOVERNANCE
R_BR_128{"BR-128 Minors (16+) get private-by-default profiles and restricted outreach"}
R_BR_128 -->|TRUE| RULE_PASS
R_BR_128 -->|FALSE| RULE_FAIL
R_BR_128 -.-> MOD_IDENTITY
R_BR_129{"BR-129 Outreach credit consumed on send to a non-connection; refunded on reply within 7 days"}
R_BR_129 -->|TRUE| RULE_PASS
R_BR_129 -->|FALSE| RULE_FAIL
R_BR_129 -.-> MOD_NETWORK
R_BR_130{"BR-130 Outreach weekly caps: 20 (Pro), 50 (Team), custom (Enterprise)"}
R_BR_130 -->|TRUE| RULE_PASS
R_BR_130 -->|FALSE| RULE_FAIL
R_BR_130 -.-> MOD_GOVERNANCE
R_BR_131{"BR-131 Endorsements require an existing connection"}
R_BR_131 -->|TRUE| RULE_PASS
R_BR_131 -->|FALSE| RULE_FAIL
R_BR_131 -.-> MOD_NETWORK
R_BR_132{"BR-132 Written recommendations display only after recipient acceptance"}
R_BR_132 -->|TRUE| RULE_PASS
R_BR_132 -->|FALSE| RULE_FAIL
R_BR_132 -.-> MOD_INTELLIGENCE
R_BR_133{"BR-133 Profile-view logging honours the viewer's privacy mode"}
R_BR_133 -->|TRUE| RULE_PASS
R_BR_133 -->|FALSE| RULE_FAIL
R_BR_133 -.-> MOD_IDENTITY
R_BR_134{"BR-134 Identity-verification badges only via approved partners; failure never blocks core use"}
R_BR_134 -->|TRUE| RULE_PASS
R_BR_134 -->|FALSE| RULE_FAIL
R_BR_134 -.-> MOD_IDENTITY
R_BR_135{"BR-135 Salary aggregates displayed only with ≥5 reports for a role/location cell"}
R_BR_135 -->|TRUE| RULE_PASS
R_BR_135 -->|FALSE| RULE_FAIL
R_BR_135 -.-> MOD_INTELLIGENCE
R_BR_136{"BR-136 Anonymous reviews hide identity from employer and public, never from Platform Admin/legal"}
R_BR_136 -->|TRUE| RULE_PASS
R_BR_136 -->|FALSE| RULE_FAIL
R_BR_136 -.-> MOD_IDENTITY
R_BR_137{"BR-137 Company responses are appended, never edit the original review"}
R_BR_137 -->|TRUE| RULE_PASS
R_BR_137 -->|FALSE| RULE_FAIL
R_BR_137 -.-> MOD_GOVERNANCE
R_BR_138{"BR-138 Interview questions require moderation before public display"}
R_BR_138 -->|TRUE| RULE_PASS
R_BR_138 -->|FALSE| RULE_FAIL
R_BR_138 -.-> MOD_ASSESSMENT
R_BR_139{"BR-139 Contest submissions locked at server-authoritative end time; clock skew never extends"}
R_BR_139 -->|TRUE| RULE_PASS
R_BR_139 -->|FALSE| RULE_FAIL
R_BR_139 -.-> MOD_IDENTITY
R_BR_140{"BR-140 Certification exam pass requires the configured score in a single attempt (retake policy configurable)"}
R_BR_140 -->|TRUE| RULE_PASS
R_BR_140 -->|FALSE| RULE_FAIL
R_BR_140 -.-> MOD_ASSESSMENT
R_BR_141{"BR-141 Skills taxonomy curated by Platform Admin; no user can create canonical skills"}
R_BR_141 -->|TRUE| RULE_PASS
R_BR_141 -->|FALSE| RULE_FAIL
R_BR_141 -.-> MOD_EVIDENCE
R_BR_142{"BR-142 Skill relationships are directional: 'prerequisite_of', 'subskill_of', 'supersedes'"}
R_BR_142 -->|TRUE| RULE_PASS
R_BR_142 -->|FALSE| RULE_FAIL
R_BR_142 -.-> MOD_EVIDENCE
R_BR_143{"BR-143 Correlations ('correlates_with') are bidirectional and computed statistically"}
R_BR_143 -->|TRUE| RULE_PASS
R_BR_143 -->|FALSE| RULE_FAIL
R_BR_143 -.-> MOD_GOVERNANCE
R_BR_144{"BR-144 Every course, challenge, job, and candidate skill tag MUST reference a canonical skill"}
R_BR_144 -->|TRUE| RULE_PASS
R_BR_144 -->|FALSE| RULE_FAIL
R_BR_144 -.-> MOD_EVIDENCE
R_BR_145{"BR-145 Skill market signals update daily from aggregated data"}
R_BR_145 -->|TRUE| RULE_PASS
R_BR_145 -->|FALSE| RULE_FAIL
R_BR_145 -.-> MOD_EVIDENCE
R_BR_146{"BR-146 Skill graph traversal depth bounded (max 5 hops)"}
R_BR_146 -->|TRUE| RULE_PASS
R_BR_146 -->|FALSE| RULE_FAIL
R_BR_146 -.-> MOD_EVIDENCE
R_BR_147{"BR-147 Skill relationships must be acyclic for 'prerequisite_of' (validated at write time)"}
R_BR_147 -->|TRUE| RULE_PASS
R_BR_147 -->|FALSE| RULE_FAIL
R_BR_147 -.-> MOD_EVIDENCE
R_BR_148{"BR-148 Emerging skills require minimum 5 independent signals before taxonomy promotion"}
R_BR_148 -->|TRUE| RULE_PASS
R_BR_148 -->|FALSE| RULE_FAIL
R_BR_148 -.-> MOD_EVIDENCE
R_BR_149{"BR-149 Credentials are append-only; revocation creates a new record with 'revoked_at'"}
R_BR_149 -->|TRUE| RULE_PASS
R_BR_149 -->|FALSE| RULE_FAIL
R_BR_149 -.-> MOD_EVIDENCE
R_BR_150{"BR-150 Every credential has a public verification URL (no PII exposed)"}
R_BR_150 -->|TRUE| RULE_PASS
R_BR_150 -->|FALSE| RULE_FAIL
R_BR_150 -.-> MOD_EVIDENCE
R_BR_151{"BR-151 Credential evidence links are immutable once issued"}
R_BR_151 -->|TRUE| RULE_PASS
R_BR_151 -->|FALSE| RULE_FAIL
R_BR_151 -.-> MOD_EVIDENCE
R_BR_152{"BR-152 Endorsement weights derive from endorser's verified reputation + relationship proximity"}
R_BR_152 -->|TRUE| RULE_PASS
R_BR_152 -->|FALSE| RULE_FAIL
R_BR_152 -.-> MOD_COMMUNITY
R_BR_153{"BR-153 Anonymous endorsements are not permitted (P-01)"}
R_BR_153 -->|TRUE| RULE_PASS
R_BR_153 -->|FALSE| RULE_FAIL
R_BR_153 -.-> MOD_COMMUNITY
R_BR_154{"BR-154 Appeal path exists for disputed credentials; SLA ≤7 days"}
R_BR_154 -->|TRUE| RULE_PASS
R_BR_154 -->|FALSE| RULE_FAIL
R_BR_154 -.-> MOD_EVIDENCE
R_BR_155{"BR-155 Privacy-preserving proofs allow skill verification without revealing full profile"}
R_BR_155 -->|TRUE| RULE_PASS
R_BR_155 -->|FALSE| RULE_FAIL
R_BR_155 -.-> MOD_IDENTITY
R_BR_156{"BR-156 Credential issue requires underlying achievement verified by platform activity"}
R_BR_156 -->|TRUE| RULE_PASS
R_BR_156 -->|FALSE| RULE_FAIL
R_BR_156 -.-> MOD_EVIDENCE
R_BR_157{"BR-157 Career outcome tracking requires explicit user opt-in"}
R_BR_157 -->|TRUE| RULE_PASS
R_BR_157 -->|FALSE| RULE_FAIL
R_BR_157 -.-> MOD_INTELLIGENCE
R_BR_158{"BR-158 Aggregated career data requires k ≥5 for display"}
R_BR_158 -->|TRUE| RULE_PASS
R_BR_158 -->|FALSE| RULE_FAIL
R_BR_158 -.-> MOD_INTELLIGENCE
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
MOD_AI["AI: assistant, conversations, policy, quota"]
MOD_ASSESSMENT["ASSESSMENT: challenges, exams, interviews, scorecards"]
MOD_BILLING["BILLING: plans, subscriptions, invoices, entitlements, Stripe"]
MOD_COMMUNITY["COMMUNITY: activity, reputation, endorsements, gamification"]
MOD_EVIDENCE["EVIDENCE: skills, evidence, work history, credentials, freshness"]
MOD_GOVERNANCE["GOVERNANCE: admin, moderation, settings, privacy, exports, erasure"]
MOD_IDENTITY["IDENTITY: auth, profile, sessions, account lifecycle"]
MOD_INTELLIGENCE["INTELLIGENCE: career, salary, forecasts, recommendations, talent pools, segmentation"]
MOD_JOBS["JOBS: organizations, jobs, applications, feedback, templates, saved jobs"]
MOD_LEARNING["LEARNING: courses, modules, lessons, enrollments, learning impact"]
MOD_NETWORK["NETWORK: connections, messaging, warm introductions, referrals, alumni"]
RULE_FAIL["Reject, conceal or constrain operation; preserve audit and existing state"]
RULE_PASS["Proceed only with the allowed state transition and recorded provenance"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class MOD_AI,MOD_ASSESSMENT,MOD_BILLING,MOD_COMMUNITY,MOD_EVIDENCE,MOD_GOVERNANCE,MOD_IDENTITY,MOD_INTELLIGENCE,MOD_JOBS,MOD_LEARNING,MOD_NETWORK,RULE_FAIL,RULE_PASS ext
```

### 12 Canonical business rules BR-001…BR-248, part 3 of 4

```mermaid
flowchart LR
subgraph RULES_P3["12 Canonical business rules BR-001…BR-248 | specification text; verify per current handler (part 3 of 4)"]
R_BR_159{"BR-159 Individual career transitions visible only to the user"}
R_BR_159 -->|TRUE| RULE_PASS
R_BR_159 -->|FALSE| RULE_FAIL
R_BR_159 -.-> MOD_INTELLIGENCE
R_BR_160{"BR-160 Progression benchmarks by role require ≥20 data points to publish"}
R_BR_160 -->|TRUE| RULE_PASS
R_BR_160 -->|FALSE| RULE_FAIL
R_BR_160 -.-> MOD_INTELLIGENCE
R_BR_161{"BR-161 Salary progression tracked separately from base salary"}
R_BR_161 -->|TRUE| RULE_PASS
R_BR_161 -->|FALSE| RULE_FAIL
R_BR_161 -.-> MOD_INTELLIGENCE
R_BR_162{"BR-162 Career graph updates do not retroactively alter historical benchmarks"}
R_BR_162 -->|TRUE| RULE_PASS
R_BR_162 -->|FALSE| RULE_FAIL
R_BR_162 -.-> MOD_INTELLIGENCE
R_BR_163{"BR-163 Career path recommendations must disclose data sources and confidence intervals"}
R_BR_163 -->|TRUE| RULE_PASS
R_BR_163 -->|FALSE| RULE_FAIL
R_BR_163 -.-> MOD_INTELLIGENCE
R_BR_164{"BR-164 Reputation score is derived, never manually set"}
R_BR_164 -->|TRUE| RULE_PASS
R_BR_164 -->|FALSE| RULE_FAIL
R_BR_164 -.-> MOD_COMMUNITY
R_BR_165{"BR-165 Reputation is skill-specific"}
R_BR_165 -->|TRUE| RULE_PASS
R_BR_165 -->|FALSE| RULE_FAIL
R_BR_165 -.-> MOD_EVIDENCE
R_BR_166{"BR-166 Time-decay: signals older than 24 months count less"}
R_BR_166 -->|TRUE| RULE_PASS
R_BR_166 -->|FALSE| RULE_FAIL
R_BR_166 -.-> MOD_GOVERNANCE
R_BR_167{"BR-167 Reputation is private by default; recruiter visibility requires candidate consent or active application"}
R_BR_167 -->|TRUE| RULE_PASS
R_BR_167 -->|FALSE| RULE_FAIL
R_BR_167 -.-> MOD_JOBS
R_BR_168{"BR-168 Reputation signals are auditable"}
R_BR_168 -->|TRUE| RULE_PASS
R_BR_168 -->|FALSE| RULE_FAIL
R_BR_168 -.-> MOD_COMMUNITY
R_BR_169{"BR-169 Interview recording requires dual consent"}
R_BR_169 -->|TRUE| RULE_PASS
R_BR_169 -->|FALSE| RULE_FAIL
R_BR_169 -.-> MOD_ASSESSMENT
R_BR_170{"BR-170 Recordings encrypted at rest; retention ≤90 days unless extended"}
R_BR_170 -->|TRUE| RULE_PASS
R_BR_170 -->|FALSE| RULE_FAIL
R_BR_170 -.-> MOD_GOVERNANCE
R_BR_171{"BR-171 AI feedback is advisory; never a hiring decision input without human review"}
R_BR_171 -->|TRUE| RULE_PASS
R_BR_171 -->|FALSE| RULE_FAIL
R_BR_171 -.-> MOD_JOBS
R_BR_172{"BR-172 AI analysis excludes protected attributes"}
R_BR_172 -->|TRUE| RULE_PASS
R_BR_172 -->|FALSE| RULE_FAIL
R_BR_172 -.-> MOD_AI
R_BR_173{"BR-173 Interview questions are company-scoped; not visible to candidates before assessment"}
R_BR_173 -->|TRUE| RULE_PASS
R_BR_173 -->|FALSE| RULE_FAIL
R_BR_173 -.-> MOD_ASSESSMENT
R_BR_174{"BR-174 Assessment scores are append-only; changes are compensating entries"}
R_BR_174 -->|TRUE| RULE_PASS
R_BR_174 -->|FALSE| RULE_FAIL
R_BR_174 -.-> MOD_ASSESSMENT
R_BR_175{"BR-175 Live coding environment reuses the challenge sandbox"}
R_BR_175 -->|TRUE| RULE_PASS
R_BR_175 -->|FALSE| RULE_FAIL
R_BR_175 -.-> MOD_ASSESSMENT
R_BR_176{"BR-176 Comparison across candidates uses structured rubrics, never free-form scores"}
R_BR_176 -->|TRUE| RULE_PASS
R_BR_176 -->|FALSE| RULE_FAIL
R_BR_176 -.-> MOD_GOVERNANCE
R_BR_177{"BR-177 Salary reports require verification: self-reported (0.5) or verified via employment (1.0)"}
R_BR_177 -->|TRUE| RULE_PASS
R_BR_177 -->|FALSE| RULE_FAIL
R_BR_177 -.-> MOD_EVIDENCE
R_BR_178{"BR-178 Aggregated salary data requires k ≥5 submissions per cell"}
R_BR_178 -->|TRUE| RULE_PASS
R_BR_178 -->|FALSE| RULE_FAIL
R_BR_178 -.-> MOD_INTELLIGENCE
R_BR_179{"BR-179 Salary data displayed in minor units + ISO-4217 currency"}
R_BR_179 -->|TRUE| RULE_PASS
R_BR_179 -->|FALSE| RULE_FAIL
R_BR_179 -.-> MOD_INTELLIGENCE
R_BR_180{"BR-180 Company-specific salary data shown only if company has ≥3 reports OR opted in"}
R_BR_180 -->|TRUE| RULE_PASS
R_BR_180 -->|FALSE| RULE_FAIL
R_BR_180 -.-> MOD_INTELLIGENCE
R_BR_181{"BR-181 Users may withdraw their salary submission at any time"}
R_BR_181 -->|TRUE| RULE_PASS
R_BR_181 -->|FALSE| RULE_FAIL
R_BR_181 -.-> MOD_INTELLIGENCE
R_BR_182{"BR-182 Salary intelligence updates quarterly; historical data versioned"}
R_BR_182 -->|TRUE| RULE_PASS
R_BR_182 -->|FALSE| RULE_FAIL
R_BR_182 -.-> MOD_INTELLIGENCE
R_BR_183{"BR-183 Equity data (F-98) separately aggregated from salary"}
R_BR_183 -->|TRUE| RULE_PASS
R_BR_183 -->|FALSE| RULE_FAIL
R_BR_183 -.-> MOD_INTELLIGENCE
R_BR_184{"BR-184 Recommendation factors must be disclosed ('why am I seeing this?')"}
R_BR_184 -->|TRUE| RULE_PASS
R_BR_184 -->|FALSE| RULE_FAIL
R_BR_184 -.-> MOD_INTELLIGENCE
R_BR_185{"BR-185 Recommendations never use protected attributes"}
R_BR_185 -->|TRUE| RULE_PASS
R_BR_185 -->|FALSE| RULE_FAIL
R_BR_185 -.-> MOD_INTELLIGENCE
R_BR_186{"BR-186 Users can dismiss recommendations; dismissals train the model"}
R_BR_186 -->|TRUE| RULE_PASS
R_BR_186 -->|FALSE| RULE_FAIL
R_BR_186 -.-> MOD_INTELLIGENCE
R_BR_187{"BR-187 Recommendations may not include promoted content without explicit 'sponsored' label"}
R_BR_187 -->|TRUE| RULE_PASS
R_BR_187 -->|FALSE| RULE_FAIL
R_BR_187 -.-> MOD_INTELLIGENCE
R_BR_188{"BR-188 Recommendation engine must be replaceable without breaking downstream features"}
R_BR_188 -->|TRUE| RULE_PASS
R_BR_188 -->|FALSE| RULE_FAIL
R_BR_188 -.-> MOD_INTELLIGENCE
R_BR_189{"BR-189 Course outcome correlation requires ≥30 enrolled learners with measurable outcomes"}
R_BR_189 -->|TRUE| RULE_PASS
R_BR_189 -->|FALSE| RULE_FAIL
R_BR_189 -.-> MOD_LEARNING
R_BR_190{"BR-190 Individual learner outcomes are never exposed without consent"}
R_BR_190 -->|TRUE| RULE_PASS
R_BR_190 -->|FALSE| RULE_FAIL
R_BR_190 -.-> MOD_COMMUNITY
R_BR_191{"BR-191 Course quality scores derived from outcomes visible to instructors, not publicly ranked"}
R_BR_191 -->|TRUE| RULE_PASS
R_BR_191 -->|FALSE| RULE_FAIL
R_BR_191 -.-> MOD_LEARNING
R_BR_192{"BR-192 Learning impact analytics do not create incentives to lower standards"}
R_BR_192 -->|TRUE| RULE_PASS
R_BR_192 -->|FALSE| RULE_FAIL
R_BR_192 -.-> MOD_LEARNING
R_BR_193{"BR-193 Correlation is not causation — all outcome claims labelled as correlational"}
R_BR_193 -->|TRUE| RULE_PASS
R_BR_193 -->|FALSE| RULE_FAIL
R_BR_193 -.-> MOD_AI
R_BR_194{"BR-194 Peer mentorship sessions have a 30-day inactivity auto-close"}
R_BR_194 -->|TRUE| RULE_PASS
R_BR_194 -->|FALSE| RULE_FAIL
R_BR_194 -.-> MOD_IDENTITY
R_BR_195{"BR-195 Expert network calls may be paid; platform takes a transparent fee"}
R_BR_195 -->|TRUE| RULE_PASS
R_BR_195 -->|FALSE| RULE_FAIL
R_BR_195 -.-> MOD_NETWORK
R_BR_196{"BR-196 Industry hubs must have ≥3 active contributors to display"}
R_BR_196 -->|TRUE| RULE_PASS
R_BR_196 -->|FALSE| RULE_FAIL
R_BR_196 -.-> MOD_GOVERNANCE
R_BR_197{"BR-197 Resume parsing never auto-applies changes without user review"}
R_BR_197 -->|TRUE| RULE_PASS
R_BR_197 -->|FALSE| RULE_FAIL
R_BR_197 -.-> MOD_GOVERNANCE
R_BR_198{"BR-198 Custom assessments must be approved by Platform Admin before deployment"}
R_BR_198 -->|TRUE| RULE_PASS
R_BR_198 -->|FALSE| RULE_FAIL
R_BR_198 -.-> MOD_ASSESSMENT
R_BR_199{"BR-199 Candidate comparison requires verified profiles only"}
R_BR_199 -->|TRUE| RULE_PASS
R_BR_199 -->|FALSE| RULE_FAIL
R_BR_199 -.-> MOD_IDENTITY
R_BR_200{"BR-200 DE&I analytics use aggregated data only; individual demographic data never stored"}
R_BR_200 -->|TRUE| RULE_PASS
R_BR_200 -->|FALSE| RULE_FAIL
R_BR_200 -.-> MOD_GOVERNANCE
R_BR_201{"BR-201 Post-hire analytics require employer consent and are aggregate-only"}
R_BR_201 -->|TRUE| RULE_PASS
R_BR_201 -->|FALSE| RULE_FAIL
R_BR_201 -.-> MOD_GOVERNANCE
R_BR_202{"BR-202 Badge marketplace prohibits paid badges; all badges earned"}
R_BR_202 -->|TRUE| RULE_PASS
R_BR_202 -->|FALSE| RULE_FAIL
R_BR_202 -.-> MOD_COMMUNITY
R_BR_203{"BR-203 Mobile-first application must maintain feature parity with desktop"}
R_BR_203 -->|TRUE| RULE_PASS
R_BR_203 -->|FALSE| RULE_FAIL
R_BR_203 -.-> MOD_JOBS
R_BR_204{"BR-204 Accessibility is a release gate; WCAG 2.2 AA mandatory"}
R_BR_204 -->|TRUE| RULE_PASS
R_BR_204 -->|FALSE| RULE_FAIL
R_BR_204 -.-> MOD_GOVERNANCE
R_BR_205{"BR-205 API access requires enterprise tier; rate-limited per CON-006"}
R_BR_205 -->|TRUE| RULE_PASS
R_BR_205 -->|FALSE| RULE_FAIL
R_BR_205 -.-> MOD_GOVERNANCE
R_BR_206{"BR-206 Emerging skills require platform-wide adoption before taxonomy promotion"}
R_BR_206 -->|TRUE| RULE_PASS
R_BR_206 -->|FALSE| RULE_FAIL
R_BR_206 -.-> MOD_EVIDENCE
R_BR_207{"BR-207 Job market analytics require k ≥10 data points per geographic cell"}
R_BR_207 -->|TRUE| RULE_PASS
R_BR_207 -->|FALSE| RULE_FAIL
R_BR_207 -.-> MOD_JOBS
R_BR_208{"BR-208 All new AI-powered features inherit AI safety rules §32"}
R_BR_208 -->|TRUE| RULE_PASS
R_BR_208 -->|FALSE| RULE_FAIL
R_BR_208 -.-> MOD_AI
R_BR_209{"BR-209 Introducer consent required for each introduction"}
R_BR_209 -->|TRUE| RULE_PASS
R_BR_209 -->|FALSE| RULE_FAIL
R_BR_209 -.-> MOD_GOVERNANCE
R_BR_210{"BR-210 Max path depth = 4"}
R_BR_210 -->|TRUE| RULE_PASS
R_BR_210 -->|FALSE| RULE_FAIL
R_BR_210 -.-> MOD_GOVERNANCE
R_BR_211{"BR-211 Max 10 intro requests/week/user"}
R_BR_211 -->|TRUE| RULE_PASS
R_BR_211 -->|FALSE| RULE_FAIL
R_BR_211 -.-> MOD_GOVERNANCE
R_BR_212{"BR-212 Introducer can opt out of intro services"}
R_BR_212 -->|TRUE| RULE_PASS
R_BR_212 -->|FALSE| RULE_FAIL
R_BR_212 -.-> MOD_GOVERNANCE
R_BR_213{"BR-213 Target can block all intro requests"}
R_BR_213 -->|TRUE| RULE_PASS
R_BR_213 -->|FALSE| RULE_FAIL
R_BR_213 -.-> MOD_GOVERNANCE
R_BR_214{"BR-214 Introduction messages separate from cold outreach"}
R_BR_214 -->|TRUE| RULE_PASS
R_BR_214 -->|FALSE| RULE_FAIL
R_BR_214 -.-> MOD_NETWORK
R_BR_215{"BR-215 Paths visible only to requester"}
R_BR_215 -->|TRUE| RULE_PASS
R_BR_215 -->|FALSE| RULE_FAIL
R_BR_215 -.-> MOD_GOVERNANCE
R_BR_216{"BR-216 No path suggestion for blocked users"}
R_BR_216 -->|TRUE| RULE_PASS
R_BR_216 -->|FALSE| RULE_FAIL
R_BR_216 -.-> MOD_GOVERNANCE
R_BR_217{"BR-217 Minimum reason category required on rejection"}
R_BR_217 -->|TRUE| RULE_PASS
R_BR_217 -->|FALSE| RULE_FAIL
R_BR_217 -.-> MOD_GOVERNANCE
R_BR_218{"BR-218 Feedback delivered within 7 days of decision"}
R_BR_218 -->|TRUE| RULE_PASS
R_BR_218 -->|FALSE| RULE_FAIL
R_BR_218 -.-> MOD_GOVERNANCE
R_BR_219{"BR-219 Feedback visible only to candidate"}
R_BR_219 -->|TRUE| RULE_PASS
R_BR_219 -->|FALSE| RULE_FAIL
R_BR_219 -.-> MOD_GOVERNANCE
R_BR_220{"BR-220 Aggregate insights use k ≥10"}
R_BR_220 -->|TRUE| RULE_PASS
R_BR_220 -->|FALSE| RULE_FAIL
R_BR_220 -.-> MOD_GOVERNANCE
R_BR_221{"BR-221 AI drafts require human review before sending"}
R_BR_221 -->|TRUE| RULE_PASS
R_BR_221 -->|FALSE| RULE_FAIL
R_BR_221 -.-> MOD_AI
R_BR_222{"BR-222 Candidate can request feedback if not provided (30-day window)"}
R_BR_222 -->|TRUE| RULE_PASS
R_BR_222 -->|FALSE| RULE_FAIL
R_BR_222 -.-> MOD_GOVERNANCE
R_BR_223{"BR-223 Negative feedback must include actionable element"}
R_BR_223 -->|TRUE| RULE_PASS
R_BR_223 -->|FALSE| RULE_FAIL
R_BR_223 -.-> MOD_GOVERNANCE
R_BR_224{"BR-224 Feedback templates org-configurable"}
R_BR_224 -->|TRUE| RULE_PASS
R_BR_224 -->|FALSE| RULE_FAIL
R_BR_224 -.-> MOD_JOBS
R_BR_225{"BR-225 Freshness score computed nightly, immutable per day"}
R_BR_225 -->|TRUE| RULE_PASS
R_BR_225 -->|FALSE| RULE_FAIL
R_BR_225 -.-> MOD_EVIDENCE
R_BR_226{"BR-226 Decay curves per skill category, admin-configurable"}
R_BR_226 -->|TRUE| RULE_PASS
R_BR_226 -->|FALSE| RULE_FAIL
R_BR_226 -.-> MOD_EVIDENCE
R_BR_227{"BR-227 Freshness 20 demotes to self-reported"}
R_BR_227 -->|TRUE| RULE_PASS
R_BR_227 -->|FALSE| RULE_FAIL
R_BR_227 -.-> MOD_EVIDENCE
R_BR_228{"BR-228 Re-verification restores freshness to 100"}
R_BR_228 -->|TRUE| RULE_PASS
R_BR_228 -->|FALSE| RULE_FAIL
R_BR_228 -.-> MOD_EVIDENCE
R_BR_229{"BR-229 Self-attestation counts 0.5×"}
R_BR_229 -->|TRUE| RULE_PASS
R_BR_229 -->|FALSE| RULE_FAIL
R_BR_229 -.-> MOD_GOVERNANCE
R_BR_230{"BR-230 Freshness visible to candidate always; recruiter-visible only with consent"}
R_BR_230 -->|TRUE| RULE_PASS
R_BR_230 -->|FALSE| RULE_FAIL
R_BR_230 -.-> MOD_EVIDENCE
R_BR_231{"BR-231 Market drift alerts opt-in"}
R_BR_231 -->|TRUE| RULE_PASS
R_BR_231 -->|FALSE| RULE_FAIL
R_BR_231 -.-> MOD_SEARCH
R_BR_232{"BR-232 Freshness stored historically (time-series)"}
R_BR_232 -->|TRUE| RULE_PASS
R_BR_232 -->|FALSE| RULE_FAIL
R_BR_232 -.-> MOD_EVIDENCE
R_BR_233{"BR-233 Max 3 referral requests per 30 days per candidate"}
R_BR_233 -->|TRUE| RULE_PASS
R_BR_233 -->|FALSE| RULE_FAIL
R_BR_233 -.-> MOD_NETWORK
R_BR_234{"BR-234 Referrer consent required per request"}
R_BR_234 -->|TRUE| RULE_PASS
R_BR_234 -->|FALSE| RULE_FAIL
R_BR_234 -.-> MOD_GOVERNANCE
R_BR_235{"BR-235 Referral tag visible to recruiter (priority signal)"}
R_BR_235 -->|TRUE| RULE_PASS
R_BR_235 -->|FALSE| RULE_FAIL
R_BR_235 -.-> MOD_JOBS
R_BR_236{"BR-236 Referral rewards follow org policy; XP default"}
R_BR_236 -->|TRUE| RULE_PASS
R_BR_236 -->|FALSE| RULE_FAIL
R_BR_236 -.-> MOD_NETWORK
R_BR_237{"BR-237 System verifies referrer's employment"}
R_BR_237 -->|TRUE| RULE_PASS
R_BR_237 -->|FALSE| RULE_FAIL
R_BR_237 -.-> MOD_GOVERNANCE
R_BR_238{"BR-238 No referral request from blocked user"}
R_BR_238 -->|TRUE| RULE_PASS
R_BR_238 -->|FALSE| RULE_FAIL
R_BR_238 -.-> MOD_NETWORK
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
MOD_AI["AI: assistant, conversations, policy, quota"]
MOD_ASSESSMENT["ASSESSMENT: challenges, exams, interviews, scorecards"]
MOD_COMMUNITY["COMMUNITY: activity, reputation, endorsements, gamification"]
MOD_EVIDENCE["EVIDENCE: skills, evidence, work history, credentials, freshness"]
MOD_GOVERNANCE["GOVERNANCE: admin, moderation, settings, privacy, exports, erasure"]
MOD_IDENTITY["IDENTITY: auth, profile, sessions, account lifecycle"]
MOD_INTELLIGENCE["INTELLIGENCE: career, salary, forecasts, recommendations, talent pools, segmentation"]
MOD_JOBS["JOBS: organizations, jobs, applications, feedback, templates, saved jobs"]
MOD_LEARNING["LEARNING: courses, modules, lessons, enrollments, learning impact"]
MOD_NETWORK["NETWORK: connections, messaging, warm introductions, referrals, alumni"]
MOD_SEARCH["SEARCH: search, autocomplete, saved searches, alerts"]
RULE_FAIL["Reject, conceal or constrain operation; preserve audit and existing state"]
RULE_PASS["Proceed only with the allowed state transition and recorded provenance"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class MOD_AI,MOD_ASSESSMENT,MOD_COMMUNITY,MOD_EVIDENCE,MOD_GOVERNANCE,MOD_IDENTITY,MOD_INTELLIGENCE,MOD_JOBS,MOD_LEARNING,MOD_NETWORK,MOD_SEARCH,RULE_FAIL,RULE_PASS ext
```

### 12 Canonical business rules BR-001…BR-248, part 4 of 4

```mermaid
flowchart LR
subgraph RULES_P4["12 Canonical business rules BR-001…BR-248 | specification text; verify per current handler (part 4 of 4)"]
R_BR_239{"BR-239 Referrer max 20 referrals/quarter"}
R_BR_239 -->|TRUE| RULE_PASS
R_BR_239 -->|FALSE| RULE_FAIL
R_BR_239 -.-> MOD_NETWORK
R_BR_240{"BR-240 Referral attribution tracked 12 months"}
R_BR_240 -->|TRUE| RULE_PASS
R_BR_240 -->|FALSE| RULE_FAIL
R_BR_240 -.-> MOD_NETWORK
R_BR_241{"BR-241 Affiliation verified (email domain or institutional seat)"}
R_BR_241 -->|TRUE| RULE_PASS
R_BR_241 -->|FALSE| RULE_FAIL
R_BR_241 -.-> MOD_COMMUNICATION
R_BR_242{"BR-242 Alumni discovery respects privacy settings"}
R_BR_242 -->|TRUE| RULE_PASS
R_BR_242 -->|FALSE| RULE_FAIL
R_BR_242 -.-> MOD_NETWORK
R_BR_243{"BR-243 Alumni group default-join, opt-out allowed"}
R_BR_243 -->|TRUE| RULE_PASS
R_BR_243 -->|FALSE| RULE_FAIL
R_BR_243 -.-> MOD_NETWORK
R_BR_244{"BR-244 Alumni job postings must be from verified alumni"}
R_BR_244 -->|TRUE| RULE_PASS
R_BR_244 -->|FALSE| RULE_FAIL
R_BR_244 -.-> MOD_JOBS
R_BR_245{"BR-245 Alumni mentorship opt-in"}
R_BR_245 -->|TRUE| RULE_PASS
R_BR_245 -->|FALSE| RULE_FAIL
R_BR_245 -.-> MOD_NETWORK
R_BR_246{"BR-246 No cross-institution data leakage"}
R_BR_246 -->|TRUE| RULE_PASS
R_BR_246 -->|FALSE| RULE_FAIL
R_BR_246 -.-> MOD_GOVERNANCE
R_BR_247{"BR-247 Graduated students retain alumni status"}
R_BR_247 -->|TRUE| RULE_PASS
R_BR_247 -->|FALSE| RULE_FAIL
R_BR_247 -.-> MOD_LEARNING
R_BR_248{"BR-248 Alumni networks public or private (institution choice)"}
R_BR_248 -->|TRUE| RULE_PASS
R_BR_248 -->|FALSE| RULE_FAIL
R_BR_248 -.-> MOD_NETWORK
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
MOD_COMMUNICATION["COMMUNICATION: notifications, email delivery"]
MOD_GOVERNANCE["GOVERNANCE: admin, moderation, settings, privacy, exports, erasure"]
MOD_JOBS["JOBS: organizations, jobs, applications, feedback, templates, saved jobs"]
MOD_LEARNING["LEARNING: courses, modules, lessons, enrollments, learning impact"]
MOD_NETWORK["NETWORK: connections, messaging, warm introductions, referrals, alumni"]
RULE_FAIL["Reject, conceal or constrain operation; preserve audit and existing state"]
RULE_PASS["Proceed only with the allowed state transition and recorded provenance"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class MOD_COMMUNICATION,MOD_GOVERNANCE,MOD_JOBS,MOD_LEARNING,MOD_NETWORK,RULE_FAIL,RULE_PASS ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [11 Identity, roles, authorization and session lifecycle](#11-identity-roles-authorization-and-session-lifecycle) · next: [13 Explicit implementation conditions read from condition matrix; branches reflect recorded current behavior](#13-explicit-implementation-conditions-read-from-condition-matrix-branches-reflect-recorded-current-behavior)

## 13 Explicit implementation conditions read from condition matrix; branches reflect recorded current behavior

**Scope:** 13 Explicit implementation conditions read from condition matrix; branches reflect recorded current behavior. Original section ID `CONDITIONS`; 186 nodes, 310 edges that start here.

### 13 Explicit implementation conditions read from condition matrix; branches reflect recorded current behavior, part 1 of 2

```mermaid
flowchart LR
subgraph CONDITIONS_P1["13 Explicit implementation conditions read from condition matrix; branches reflect recorded current behavior (part 1 of 2)"]
C_AU_01{"AU-01 Email already registered"}
CY_AU_01["TRUE: 409"]
CN_AU_01["FALSE: account created, 201"]
C_AU_01 -->|TRUE| CY_AU_01
C_AU_01 -->|FALSE| CN_AU_01
C_AU_01 -.-> MOD_COMMUNICATION
CY_AU_01 --> API_ERR
CN_AU_01 --> API_HANDLER
C_AU_02{"AU-02 Sign-up role is candidate or recruiter"}
CY_AU_02["TRUE: accepted"]
CN_AU_02["FALSE: 400"]
C_AU_02 -->|TRUE| CY_AU_02
C_AU_02 -->|FALSE| CN_AU_02
C_AU_02 -.-> MOD_JOBS
CY_AU_02 --> API_HANDLER
CN_AU_02 --> API_ERR
C_AU_03{"AU-03 Password length 8 to 256"}
CY_AU_03["TRUE: accepted"]
CN_AU_03["FALSE: 400"]
C_AU_03 -->|TRUE| CY_AU_03
C_AU_03 -->|FALSE| CN_AU_03
C_AU_03 -.-> MOD_GOVERNANCE
CY_AU_03 --> API_HANDLER
CN_AU_03 --> API_ERR
C_AU_04{"AU-04 Login password correct for a known email"}
CY_AU_04["TRUE: 200 and token"]
CN_AU_04["FALSE: 401 with the same text as unknown email (decoy hash runs)"]
C_AU_04 -->|TRUE| CY_AU_04
C_AU_04 -->|FALSE| CN_AU_04
C_AU_04 -.-> MOD_COMMUNICATION
CY_AU_04 --> API_HANDLER
CN_AU_04 --> API_ERR
C_AU_05{"AU-05 Login attempts under 10 per 15 min per IP and email"}
CY_AU_05["TRUE: allowed"]
CN_AU_05["FALSE: 429"]
C_AU_05 -->|TRUE| CY_AU_05
C_AU_05 -->|FALSE| CN_AU_05
C_AU_05 -.-> MOD_COMMUNICATION
CY_AU_05 --> API_HANDLER
CN_AU_05 --> API_ERR
C_AU_06{"AU-06 Sign-ups under 20 per 15 min per IP"}
CY_AU_06["TRUE: allowed"]
CN_AU_06["FALSE: 429"]
C_AU_06 -->|TRUE| CY_AU_06
C_AU_06 -->|FALSE| CN_AU_06
C_AU_06 -.-> MOD_GOVERNANCE
CY_AU_06 --> API_HANDLER
CN_AU_06 --> API_ERR
C_AU_07{"AU-07 Global requests under 300 per 60 s per user or IP"}
CY_AU_07["TRUE: allowed"]
CN_AU_07["FALSE: 429"]
C_AU_07 -->|TRUE| CY_AU_07
C_AU_07 -->|FALSE| CN_AU_07
C_AU_07 -.-> MOD_GOVERNANCE
CY_AU_07 --> API_HANDLER
CN_AU_07 --> API_ERR
C_AU_08{"AU-08 Token has a 'sessionId'"}
CY_AU_08["TRUE: sign-out revokes it"]
CN_AU_08["FALSE: ' ended:false '; lives until expiry (24 h)"]
C_AU_08 -->|TRUE| CY_AU_08
C_AU_08 -->|FALSE| CN_AU_08
C_AU_08 -.-> MOD_IDENTITY
CY_AU_08 --> API_HANDLER
CN_AU_08 --> API_HANDLER
C_AU_09{"AU-09 'issuedAt' before 'sessionsValidAfter'"}
CY_AU_09["TRUE: 401"]
CN_AU_09["FALSE: pass"]
C_AU_09 -->|TRUE| CY_AU_09
C_AU_09 -->|FALSE| CN_AU_09
C_AU_09 -.-> MOD_IDENTITY
CY_AU_09 --> API_ERR
CN_AU_09 --> API_HANDLER
C_AU_10{"AU-10 Account status not active and route not allowed"}
CY_AU_10["TRUE: 403"]
CN_AU_10["FALSE: pass"]
C_AU_10 -->|TRUE| CY_AU_10
C_AU_10 -->|FALSE| CN_AU_10
C_AU_10 -.-> MOD_IDENTITY
CY_AU_10 --> API_ERR
CN_AU_10 --> API_HANDLER
C_AU_11{"AU-11 No account row"}
CY_AU_11["TRUE: pg storage: 401; memory storage: signed claims trusted"]
CN_AU_11["FALSE: n/a"]
C_AU_11 -->|TRUE| CY_AU_11
C_AU_11 -->|FALSE| CN_AU_11
C_AU_11 -.-> MOD_IDENTITY
CY_AU_11 --> API_ERR
CN_AU_11 --> API_HANDLER
C_AU_12{"AU-12 Only a platform admin may change roles; may not remove their own admin role"}
CY_AU_12["TRUE: allowed"]
CN_AU_12["FALSE: 403 or rejected"]
C_AU_12 -->|TRUE| CY_AU_12
C_AU_12 -->|FALSE| CN_AU_12
C_AU_12 -.-> MOD_GOVERNANCE
CY_AU_12 --> API_HANDLER
CN_AU_12 --> API_ERR
C_AU_13{"AU-13 'TOKEN_SECRET' at least 32 characters"}
CY_AU_13["TRUE: used as the key"]
CN_AU_13["FALSE: random per-process key (sessions die on restart)"]
C_AU_13 -->|TRUE| CY_AU_13
C_AU_13 -->|FALSE| CN_AU_13
C_AU_13 -.-> MOD_GOVERNANCE
CY_AU_13 --> API_HANDLER
CN_AU_13 --> API_HANDLER
C_AU_14{"AU-14 Web: a token string exists"}
CY_AU_14["TRUE: page renders"]
CN_AU_14["FALSE: redirect to '/login?return=' (no role check)"]
C_AU_14 -->|TRUE| CY_AU_14
C_AU_14 -->|FALSE| CN_AU_14
C_AU_14 -.-> MOD_GOVERNANCE
CY_AU_14 --> API_HANDLER
CN_AU_14 --> API_HANDLER
C_AU_15{"AU-15 'return' starts with one slash"}
CY_AU_15["TRUE: follow it"]
CN_AU_15["FALSE: go to '/dashboard'"]
C_AU_15 -->|TRUE| CY_AU_15
C_AU_15 -->|FALSE| CN_AU_15
C_AU_15 -.-> MOD_GOVERNANCE
CY_AU_15 --> API_HANDLER
CN_AU_15 --> API_HANDLER
C_JB_01{"JB-01 Caller is a member of the organization or platform admin (BR-12)"}
CY_JB_01["TRUE: continue"]
CN_JB_01["FALSE: 403"]
C_JB_01 -->|TRUE| CY_JB_01
C_JB_01 -->|FALSE| CN_JB_01
C_JB_01 -.-> MOD_JOBS
CY_JB_01 --> API_HANDLER
CN_JB_01 --> API_ERR
C_JB_02{"JB-02 Caller has the recruiter or platform_admin role"}
CY_JB_02["TRUE: job created as draft"]
CN_JB_02["FALSE: 403"]
C_JB_02 -->|TRUE| CY_JB_02
C_JB_02 -->|FALSE| CN_JB_02
C_JB_02 -.-> MOD_JOBS
CY_JB_02 --> API_HANDLER
CN_JB_02 --> API_ERR
C_JB_03{"JB-03 Job transition is in the allowed table"}
CY_JB_03["TRUE: continue"]
CN_JB_03["FALSE: 409"]
C_JB_03 -->|TRUE| CY_JB_03
C_JB_03 -->|FALSE| CN_JB_03
C_JB_03 -.-> MOD_JOBS
CY_JB_03 --> API_HANDLER
CN_JB_03 --> API_ERR
C_JB_04{"JB-04 Job is published"}
CY_JB_04["TRUE: visible to everyone"]
CN_JB_04["FALSE: 404 for non-managers"]
C_JB_04 -->|TRUE| CY_JB_04
C_JB_04 -->|FALSE| CN_JB_04
C_JB_04 -.-> MOD_JOBS
CY_JB_04 --> API_HANDLER
CN_JB_04 --> API_ERR
C_AP_01{"AP-01 Caller is a recruiter without the candidate role (BR-02)"}
CY_AP_01["TRUE: 403"]
CN_AP_01["FALSE: continue"]
C_AP_01 -->|TRUE| CY_AP_01
C_AP_01 -->|FALSE| CN_AP_01
C_AP_01 -.-> MOD_JOBS
CY_AP_01 --> API_ERR
CN_AP_01 --> API_HANDLER
C_AP_02{"AP-02 Job is published (BR-16)"}
CY_AP_02["TRUE: continue"]
CN_AP_02["FALSE: 422"]
C_AP_02 -->|TRUE| CY_AP_02
C_AP_02 -->|FALSE| CN_AP_02
C_AP_02 -.-> MOD_JOBS
CY_AP_02 --> API_HANDLER
CN_AP_02 --> API_ERR
C_AP_03{"AP-03 An active application exists for this job and candidate (BR-15)"}
CY_AP_03["TRUE: 409"]
CN_AP_03["FALSE: created as submitted"]
C_AP_03 -->|TRUE| CY_AP_03
C_AP_03 -->|FALSE| CN_AP_03
C_AP_03 -.-> MOD_JOBS
CY_AP_03 --> API_ERR
CN_AP_03 --> API_HANDLER
C_AP_04{"AP-04 Application transition is in the table (BR-41)"}
CY_AP_04["TRUE: continue"]
CN_AP_04["FALSE: 409"]
C_AP_04 -->|TRUE| CY_AP_04
C_AP_04 -->|FALSE| CN_AP_04
C_AP_04 -.-> MOD_JOBS
CY_AP_04 --> API_HANDLER
CN_AP_04 --> API_ERR
C_AP_05{"AP-05 Target is withdrawn: caller is the candidate or admin"}
CY_AP_05["TRUE: allowed"]
CN_AP_05["FALSE: 403"]
C_AP_05 -->|TRUE| CY_AP_05
C_AP_05 -->|FALSE| CN_AP_05
C_AP_05 -.-> MOD_GOVERNANCE
CY_AP_05 --> API_HANDLER
CN_AP_05 --> API_ERR
C_AP_06{"AP-06 Other target: caller is any member of the job's organization or admin (BR-40)"}
CY_AP_06["TRUE: allowed"]
CN_AP_06["FALSE: 403"]
C_AP_06 -->|TRUE| CY_AP_06
C_AP_06 -->|FALSE| CN_AP_06
C_AP_06 -.-> MOD_JOBS
CY_AP_06 --> API_HANDLER
CN_AP_06 --> API_ERR
C_AP_07{"AP-07 Application draft saved"}
CY_AP_07["TRUE: in memory only, lost on restart"]
CN_AP_07["FALSE: n/a"]
C_AP_07 -->|TRUE| CY_AP_07
C_AP_07 -->|FALSE| CN_AP_07
C_AP_07 -.-> MOD_JOBS
CY_AP_07 --> API_HANDLER
CN_AP_07 --> API_HANDLER
C_WH_01{"WH-01 Dates valid, none in the future, end after start"}
CY_WH_01["TRUE: role created"]
CN_WH_01["FALSE: VALIDATION_FAILED"]
C_WH_01 -->|TRUE| CY_WH_01
C_WH_01 -->|FALSE| CN_WH_01
C_WH_01 -.-> MOD_GOVERNANCE
CY_WH_01 --> API_HANDLER
CN_WH_01 --> API_ERR
C_WH_02{"WH-02 Production or staging and Resend not fully configured"}
CY_WH_02["TRUE: 503, nothing stored"]
CN_WH_02["FALSE: continue"]
C_WH_02 -->|TRUE| CY_WH_02
C_WH_02 -->|FALSE| CN_WH_02
C_WH_02 -.-> MOD_GOVERNANCE
CY_WH_02 --> API_ERR
CN_WH_02 --> API_HANDLER
C_WH_03{"WH-03 Address is not webmail or disposable"}
CY_WH_03["TRUE: continue"]
CN_WH_03["FALSE: VALIDATION_FAILED"]
C_WH_03 -->|TRUE| CY_WH_03
C_WH_03 -->|FALSE| CN_WH_03
C_WH_03 -.-> MOD_AI
CY_WH_03 --> API_HANDLER
CN_WH_03 --> API_ERR
C_WH_04{"WH-04 Role has a company with a website"}
CY_WH_04["TRUE: the address domain must match it"]
CN_WH_04["FALSE: any non-webmail domain passes"]
C_WH_04 -->|TRUE| CY_WH_04
C_WH_04 -->|FALSE| CN_WH_04
C_WH_04 -.-> MOD_GOVERNANCE
CY_WH_04 --> API_HANDLER
CN_WH_04 --> API_HANDLER
C_WH_05{"WH-05 Referee token present, hash matches and the request is under 30 days old"}
CY_WH_05["TRUE: continue"]
CN_WH_05["FALSE: 404 on view, 403 on submit ('UNAUTHORIZED' maps to 403)"]
C_WH_05 -->|TRUE| CY_WH_05
C_WH_05 -->|FALSE| CN_WH_05
C_WH_05 -.-> MOD_GOVERNANCE
CY_WH_05 --> API_HANDLER
CN_WH_05 --> API_ERR
C_WH_06{"WH-06 Email challenge expired (15 min)"}
CY_WH_06["TRUE: deleted, VALIDATION_FAILED"]
CN_WH_06["FALSE: continue"]
C_WH_06 -->|TRUE| CY_WH_06
C_WH_06 -->|FALSE| CN_WH_06
C_WH_06 -.-> MOD_ASSESSMENT
CY_WH_06 --> API_ERR
CN_WH_06 --> API_HANDLER
C_WH_07{"WH-07 Wrong-code attempts below 5"}
CY_WH_07["TRUE: attempts + 1 and VALIDATION_FAILED"]
CN_WH_07["FALSE: RATE_LIMIT_EXCEEDED; challenge kept"]
C_WH_07 -->|TRUE| CY_WH_07
C_WH_07 -->|FALSE| CN_WH_07
C_WH_07 -.-> MOD_GOVERNANCE
CY_WH_07 --> API_ERR
CN_WH_07 --> API_HANDLER
C_WH_08{"WH-08 Referee equals the candidate (id or email)"}
CY_WH_08["TRUE: CONFLICT"]
CN_WH_08["FALSE: continue"]
C_WH_08 -->|TRUE| CY_WH_08
C_WH_08 -->|FALSE| CN_WH_08
C_WH_08 -.-> MOD_COMMUNICATION
CY_WH_08 --> API_HANDLER
CN_WH_08 --> API_HANDLER
C_WH_09{"WH-09 Reference status is requested"}
CY_WH_09["TRUE: submit allowed"]
CN_WH_09["FALSE: INVALID_STATE_TRANSITION"]
C_WH_09 -->|TRUE| CY_WH_09
C_WH_09 -->|FALSE| CN_WH_09
C_WH_09 -.-> MOD_GOVERNANCE
CY_WH_09 --> API_HANDLER
CN_WH_09 --> API_HANDLER
C_WH_10{"WH-10 Ratings are integers 1 to 5"}
CY_WH_10["TRUE: continue"]
CN_WH_10["FALSE: VALIDATION_FAILED"]
C_WH_10 -->|TRUE| CY_WH_10
C_WH_10 -->|FALSE| CN_WH_10
C_WH_10 -.-> MOD_GOVERNANCE
CY_WH_10 --> API_HANDLER
CN_WH_10 --> API_ERR
C_WH_11{"WH-11 Verification score thresholds"}
CY_WH_11["TRUE: 25 verified, 50 silver, 80 gold; email +40"]
CN_WH_11["FALSE: lower tier"]
C_WH_11 -->|TRUE| CY_WH_11
C_WH_11 -->|FALSE| CN_WH_11
C_WH_11 -.-> MOD_EVIDENCE
CY_WH_11 --> API_HANDLER
CN_WH_11 --> API_HANDLER
C_WH_12{"WH-12 Viewer is not the owner or an admin"}
CY_WH_12["TRUE: email hidden; referee names and ratings hidden; average shown only with at least 3 ratings"]
CN_WH_12["FALSE: full detail"]
C_WH_12 -->|TRUE| CY_WH_12
C_WH_12 -->|FALSE| CN_WH_12
C_WH_12 -.-> MOD_GOVERNANCE
CY_WH_12 --> API_HANDLER
CN_WH_12 --> API_HANDLER
C_WH_13{"WH-13 Only the owner may delete a role"}
CY_WH_13["TRUE: allowed"]
CN_WH_13["FALSE: 403 (admins too)"]
C_WH_13 -->|TRUE| CY_WH_13
C_WH_13 -->|FALSE| CN_WH_13
C_WH_13 -.-> MOD_GOVERNANCE
CY_WH_13 --> API_HANDLER
CN_WH_13 --> API_ERR
C_CB_01{"CB-01 At least 20 different people made the move (BR-160)"}
CY_CB_01["TRUE: benchmark published"]
CN_CB_01["FALSE: 'insufficient_data'; no figures"]
C_CB_01 -->|TRUE| CY_CB_01
C_CB_01 -->|FALSE| CN_CB_01
C_CB_01 -.-> MOD_GOVERNANCE
CY_CB_01 --> API_HANDLER
CN_CB_01 --> API_HANDLER
C_CB_02{"CB-02 Caller asks for a lower threshold"}
CY_CB_02["TRUE: ignored; floor stays 20"]
CN_CB_02["FALSE: n/a"]
C_CB_02 -->|TRUE| CY_CB_02
C_CB_02 -->|FALSE| CN_CB_02
C_CB_02 -.-> MOD_GOVERNANCE
CY_CB_02 --> API_HANDLER
CN_CB_02 --> API_HANDLER
C_CB_03{"CB-03 Skill has recorded market signals"}
CY_CB_03["TRUE: forecast computed"]
CN_CB_03["FALSE: 404 (single skill); skill omitted (ranking)"]
C_CB_03 -->|TRUE| CY_CB_03
C_CB_03 -->|FALSE| CN_CB_03
C_CB_03 -.-> MOD_EVIDENCE
CY_CB_03 --> API_HANDLER
CN_CB_03 --> API_ERR
C_CB_04{"CB-04 Who may record a market signal"}
CY_CB_04["TRUE: any signed-in account"]
CN_CB_04["FALSE: 401 when anonymous"]
C_CB_04 -->|TRUE| CY_CB_04
C_CB_04 -->|FALSE| CN_CB_04
C_CB_04 -.-> MOD_GOVERNANCE
CY_CB_04 --> API_HANDLER
CN_CB_04 --> API_ERR
C_LI_01{"LI-01 Learner is enrolled and has not recorded an outcome (REV-01)"}
CY_LI_01["TRUE: outcome recorded"]
CN_LI_01["FALSE: 403 or 409"]
C_LI_01 -->|TRUE| CY_LI_01
C_LI_01 -->|FALSE| CN_LI_01
C_LI_01 -.-> MOD_GOVERNANCE
CY_LI_01 --> API_HANDLER
CN_LI_01 --> API_ERR
C_LI_02{"LI-02 Cohort of at least 30 outcomes (BR-189)"}
CY_LI_02["TRUE: impact published"]
CN_LI_02["FALSE: insufficient-data message"]
C_LI_02 -->|TRUE| CY_LI_02
C_LI_02 -->|FALSE| CN_LI_02
C_LI_02 -.-> MOD_GOVERNANCE
CY_LI_02 --> API_HANDLER
CN_LI_02 --> API_HANDLER
C_BL_01{"BL-01 'BILLING_MODE' is stripe"}
CY_BL_01["TRUE: Stripe routes active"]
CN_BL_01["FALSE: routes answer 503 'not enabled'"]
C_BL_01 -->|TRUE| CY_BL_01
C_BL_01 -->|FALSE| CN_BL_01
C_BL_01 -.-> MOD_BILLING
CY_BL_01 --> API_HANDLER
CN_BL_01 --> API_ERR
C_BL_02{"BL-02 Signature valid over the raw body"}
CY_BL_02["TRUE: event processed"]
CN_BL_02["FALSE: 401, nothing changed"]
C_BL_02 -->|TRUE| CY_BL_02
C_BL_02 -->|FALSE| CN_BL_02
C_BL_02 -.-> MOD_GOVERNANCE
CY_BL_02 --> API_HANDLER
CN_BL_02 --> API_ERR
C_BL_03{"BL-03 Event id already recorded"}
CY_BL_03["TRUE: replayed, no change"]
CN_BL_03["FALSE: processed"]
C_BL_03 -->|TRUE| CY_BL_03
C_BL_03 -->|FALSE| CN_BL_03
C_BL_03 -.-> MOD_GOVERNANCE
CY_BL_03 --> API_HANDLER
CN_BL_03 --> API_HANDLER
C_BL_04{"BL-04 Subscription event older than stored state"}
CY_BL_04["TRUE: recorded only"]
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_ERR["HTTP error envelope: 400 / 401 / 403 / 404 / 409 / 422 / 402 / 429 / 503"]
API_HANDLER["Feature route handler: authenticate → authorize → validate → domain operation → storage/provider → response"]
MOD_AI["AI: assistant, conversations, policy, quota"]
MOD_ASSESSMENT["ASSESSMENT: challenges, exams, interviews, scorecards"]
MOD_BILLING["BILLING: plans, subscriptions, invoices, entitlements, Stripe"]
MOD_COMMUNICATION["COMMUNICATION: notifications, email delivery"]
MOD_EVIDENCE["EVIDENCE: skills, evidence, work history, credentials, freshness"]
MOD_GOVERNANCE["GOVERNANCE: admin, moderation, settings, privacy, exports, erasure"]
MOD_IDENTITY["IDENTITY: auth, profile, sessions, account lifecycle"]
MOD_JOBS["JOBS: organizations, jobs, applications, feedback, templates, saved jobs"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class API_ERR,API_HANDLER,MOD_AI,MOD_ASSESSMENT,MOD_BILLING,MOD_COMMUNICATION,MOD_EVIDENCE,MOD_GOVERNANCE,MOD_IDENTITY,MOD_JOBS ext
```

### 13 Explicit implementation conditions read from condition matrix; branches reflect recorded current behavior, part 2 of 2

```mermaid
flowchart LR
subgraph CONDITIONS_P2["13 Explicit implementation conditions read from condition matrix; branches reflect recorded current behavior (part 2 of 2)"]
CN_BL_04["FALSE: state updated"]
C_BL_04 -->|TRUE| CY_BL_04
C_BL_04 -->|FALSE| CN_BL_04
C_BL_04 -.-> MOD_BILLING
CY_BL_04 --> API_HANDLER
CN_BL_04 --> API_HANDLER
C_BL_05{"BL-05 Subscription price in the server catalog and status active or trialing"}
CY_BL_05["TRUE: paid tier and entitlements"]
CN_BL_05["FALSE: free tier"]
C_BL_05 -->|TRUE| CY_BL_05
C_BL_05 -->|FALSE| CN_BL_05
C_BL_05 -.-> MOD_BILLING
CY_BL_05 --> API_HANDLER
CN_BL_05 --> API_HANDLER
C_BL_06{"BL-06 Checkout while a paid subscription is live"}
CY_BL_06["TRUE: 409"]
CN_BL_06["FALSE: session created"]
C_BL_06 -->|TRUE| CY_BL_06
C_BL_06 -->|FALSE| CN_BL_06
C_BL_06 -.-> MOD_BILLING
CY_BL_06 --> API_ERR
CN_BL_06 --> API_HANDLER
C_BL_07{"BL-07 Full refund of the live subscription's current-period charge"}
CY_BL_07["TRUE: cancel at Stripe, access ends"]
CN_BL_07["FALSE: recorded only"]
C_BL_07 -->|TRUE| CY_BL_07
C_BL_07 -->|FALSE| CN_BL_07
C_BL_07 -.-> MOD_BILLING
CY_BL_07 --> API_HANDLER
CN_BL_07 --> API_HANDLER
C_BL_08{"BL-08 Customer already linked to another account"}
CY_BL_08["TRUE: event ignored"]
CN_BL_08["FALSE: link created"]
C_BL_08 -->|TRUE| CY_BL_08
C_BL_08 -->|FALSE| CN_BL_08
C_BL_08 -.-> MOD_IDENTITY
CY_BL_08 --> API_HANDLER
CN_BL_08 --> API_HANDLER
C_BL_09{"BL-09 Deployed with 'BILLING_MODE=simulated'"}
CY_BL_09["TRUE: refused at boot"]
CN_BL_09["FALSE: allowed"]
C_BL_09 -->|TRUE| CY_BL_09
C_BL_09 -->|FALSE| CN_BL_09
C_BL_09 -.-> MOD_BILLING
CY_BL_09 --> API_HANDLER
CN_BL_09 --> API_HANDLER
C_ST_01{"ST-01 'STORAGE': explicit, else process env, else memory under test, else pg"}
CY_ST_01["TRUE: n/a"]
CN_ST_01["FALSE: n/a"]
C_ST_01 -->|TRUE| CY_ST_01
C_ST_01 -->|FALSE| CN_ST_01
C_ST_01 -.-> MOD_COMMUNITY
CY_ST_01 --> API_HANDLER
CN_ST_01 --> API_HANDLER
C_ST_02{"ST-02 pg and database unreachable"}
CY_ST_02["TRUE: refuse to start"]
CN_ST_02["FALSE: continue"]
C_ST_02 -->|TRUE| CY_ST_02
C_ST_02 -->|FALSE| CN_ST_02
C_ST_02 -.-> MOD_GOVERNANCE
CY_ST_02 --> API_HANDLER
CN_ST_02 --> API_HANDLER
C_ST_03{"ST-03 Advisory lock (718201,1) acquired"}
CY_ST_03["TRUE: continue"]
CN_ST_03["FALSE: refuse: second writer"]
C_ST_03 -->|TRUE| CY_ST_03
C_ST_03 -->|FALSE| CN_ST_03
C_ST_03 -.-> MOD_GOVERNANCE
CY_ST_03 --> API_HANDLER
CN_ST_03 --> API_HANDLER
C_ST_04{"ST-04 Lease lost while running"}
CY_ST_04["TRUE: 503 on every request"]
CN_ST_04["FALSE: normal"]
C_ST_04 -->|TRUE| CY_ST_04
C_ST_04 -->|FALSE| CN_ST_04
C_ST_04 -.-> MOD_GOVERNANCE
CY_ST_04 --> API_ERR
CN_ST_04 --> API_HANDLER
C_ST_05{"ST-05 Deployed with memory storage, weak or published token secret, PBKDF2 below 210000, default database URL"}
CY_ST_05["TRUE: exit 1"]
CN_ST_05["FALSE: continue"]
C_ST_05 -->|TRUE| CY_ST_05
C_ST_05 -->|FALSE| CN_ST_05
C_ST_05 -.-> MOD_GOVERNANCE
CY_ST_05 --> API_HANDLER
CN_ST_05 --> API_HANDLER
C_ST_06{"ST-06 Job handler outcome"}
CY_ST_06["TRUE: success completes; permanent error fails; other error retries below 3 attempts then dead; no handler is dead"]
CN_ST_06["FALSE: n/a"]
C_ST_06 -->|TRUE| CY_ST_06
C_ST_06 -->|FALSE| CN_ST_06
C_ST_06 -.-> MOD_JOBS
CY_ST_06 --> API_HANDLER
CN_ST_06 --> API_HANDLER
C_ST_07{"ST-07 Worker heartbeat 45 s or newer"}
CY_ST_07["TRUE: alive"]
CN_ST_07["FALSE: degraded"]
C_ST_07 -->|TRUE| CY_ST_07
C_ST_07 -->|FALSE| CN_ST_07
C_ST_07 -.-> MOD_COMMUNICATION
CY_ST_07 --> API_HANDLER
CN_ST_07 --> API_HANDLER
C_ST_08{"ST-08 Route not in the durable or stateless lists"}
CY_ST_08["TRUE: response carries 'x-talentsphere-durability: ephemeral'"]
CN_ST_08["FALSE: no header"]
C_ST_08 -->|TRUE| CY_ST_08
C_ST_08 -->|FALSE| CN_ST_08
C_ST_08 -.-> MOD_GOVERNANCE
CY_ST_08 --> API_HANDLER
CN_ST_08 --> API_HANDLER
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_ERR["HTTP error envelope: 400 / 401 / 403 / 404 / 409 / 422 / 402 / 429 / 503"]
API_HANDLER["Feature route handler: authenticate → authorize → validate → domain operation → storage/provider → response"]
CY_BL_04["TRUE: recorded only"]
C_BL_04{"BL-04 Subscription event older than stored state"}
MOD_BILLING["BILLING: plans, subscriptions, invoices, entitlements, Stripe"]
MOD_COMMUNICATION["COMMUNICATION: notifications, email delivery"]
MOD_COMMUNITY["COMMUNITY: activity, reputation, endorsements, gamification"]
MOD_GOVERNANCE["GOVERNANCE: admin, moderation, settings, privacy, exports, erasure"]
MOD_IDENTITY["IDENTITY: auth, profile, sessions, account lifecycle"]
MOD_JOBS["JOBS: organizations, jobs, applications, feedback, templates, saved jobs"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class API_ERR,API_HANDLER,CY_BL_04,C_BL_04,MOD_BILLING,MOD_COMMUNICATION,MOD_COMMUNITY,MOD_GOVERNANCE,MOD_IDENTITY,MOD_JOBS ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [12 Canonical business rules BR-001…BR-248](#12-canonical-business-rules-br-001br-248) · next: [14 Durable background processing and communications](#14-durable-background-processing-and-communications)

## 14 Durable background processing and communications

**Scope:** 14 Durable background processing and communications. Original section ID `ASYNC`; 12 nodes, 15 edges that start here.

```mermaid
flowchart LR
subgraph ASYNC["14 Durable background processing and communications"]
JOBTABLE[("background_jobs: kind, payload, status, attempts, run_after, lock expiry, fence")]
ENQUEUE["API dispatch after/with durable DB event; email jobs for referee and work-history challenges"]
CLAIM["Worker claim loop: FOR UPDATE SKIP LOCKED; lease + attempts fence; safe batch"]
HANDLER{"Registered job kind and lease time sufficient for bounded handler?"}
EMAIL["Email templates + provider-independent EmailService + Brevo adapter"]
DEVOUT["Development DEV OUTBOX: rendered only; NOT sent"]
DELIVERY["Provider accepts request with job ID idempotency key; acceptance is not inbox delivery"]
RETRY{"Transient failure and attempts below max?"}
RETRYQ["Retry with backoff; lease expires / redelivery"]
DEAD["Permanent / unknown handler / retries exhausted → dead-letter and alert"]
ACK["Fenced completion acknowledgement; cancellation/superseded outcome"]
HEART["worker_health heartbeat; API diagnostics can inspect queue; liveness alerting still needs operational proof"]
API_HANDLER --> ENQUEUE --> JOBTABLE --> CLAIM --> HANDLER
CLAIM --> HEART
HANDLER -->|email kind| EMAIL
HANDLER -->|event record kind| ACK
EMAIL -->|development + no provider| DEVOUT
EMAIL -->|configured provider| DELIVERY
EMAIL -->|configuration or delivery error| RETRY
RETRY -->|TRUE| RETRYQ --> JOBTABLE
RETRY -->|FALSE| DEAD
DELIVERY --> ACK
SVC --> CLAIM
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_HANDLER["Feature route handler: authenticate → authorize → validate → domain operation → storage/provider → response"]
SVC(["API / worker service identity"])
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class JOBTABLE data
class API_HANDLER,SVC ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [13 Explicit implementation conditions read from condition matrix; branches reflect recorded current behavior](#13-explicit-implementation-conditions-read-from-condition-matrix-branches-reflect-recorded-current-behavior) · next: [15 External integrations and provider boundaries](#15-external-integrations-and-provider-boundaries)

## 15 External integrations and provider boundaries

**Scope:** 15 External integrations and provider boundaries. Original section ID `EXT`; 9 nodes, 11 edges that start here.

```mermaid
flowchart LR
subgraph EXT["15 External integrations and provider boundaries"]
STRIPE["Stripe SDK gateway: customer, Checkout, Portal, cancel, invoice/subscription/refund normalization"]
STRIPE_SIG{"Webhook signature valid over raw request bytes?"}
STRIPE_EVENT["billing_events idempotency by Stripe event ID; reconcile subscription and entitlements"]
BREVO["Brevo transactional email API; requires API key, verified sender/domain and mailbox test"]
SUPABASE["Supabase PostgreSQL hosting target; Supabase Auth / Storage / Realtime / Queues are not current adapters"]
AI_LOCAL["AI gateway: local heuristic implementation; prompt firewall/quota in one path; second assistant route has gaps"]
AI_REMOTE["Remote model provider / BYO key execution: not connected; consent, entitlement and cost policy gates unresolved"]
MEDIA["Media object storage / CDN / transcoding: target only; no current provider pipeline"]
OAUTH["OAuth / external identity providers: target only; not implemented"]
API_HANDLER --> STRIPE
STRIPE --> STRIPE_SIG
STRIPE_SIG -->|TRUE| STRIPE_EVENT --> SPECIALSTORE
STRIPE_SIG -->|FALSE| API_ERR
EMAIL --> BREVO
PG --> SUPABASE
API_HANDLER --> AI_LOCAL
AI_LOCAL -.-> AI_REMOTE
PWA -.-> MEDIA
PWA -.-> OAUTH
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_ERR["HTTP error envelope: 400 / 401 / 403 / 404 / 409 / 422 / 402 / 429 / 503"]
API_HANDLER["Feature route handler: authenticate → authorize → validate → domain operation → storage/provider → response"]
EMAIL["Email templates + provider-independent EmailService + Brevo adapter"]
PG[(PostgreSQL / Supabase-hosted PostgreSQL target; pg driver in current runtime)]
PWA["React 19 + TypeScript + Vite PWA shell; React Router; design system tokens"]
SPECIALSTORE["Dedicated SQL stores: settings, erasure, saved searches/jobs, admin audit, feature flags, billing"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class AI_REMOTE,BREVO,MEDIA,OAUTH,STRIPE,SUPABASE external
class STRIPE_SIG decision
class API_ERR,API_HANDLER,EMAIL,PG,PWA,SPECIALSTORE ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [14 Durable background processing and communications](#14-durable-background-processing-and-communications) · next: [16 Billing, subscription and entitlement lifecycle](#16-billing-subscription-and-entitlement-lifecycle)

## 16 Billing, subscription and entitlement lifecycle

**Scope:** 16 Billing, subscription and entitlement lifecycle. Original section ID `BILLING`; 7 nodes, 8 edges that start here.

```mermaid
flowchart LR
subgraph BILLING["16 Billing, subscription and entitlement lifecycle"]
BILLING_MODE{"BILLING_MODE = disabled, simulated or stripe?"}
BILL_DISABLED["disabled default: checkout/paid activation denied; no paid entitlement"]
BILL_SIM["simulated: development/test only; production refused"]
BILL_STRIPE["stripe: server-side price catalog; role-plan mapping; create customer/checkout"]
PAID{"Signed provider event maps to known user, known catalog price and paid/live subscription?"}
ENTITLE["Durably reconcile subscription, invoice, customer, provider event and entitlements"]
NO_ENTITLE["Ignore unknown/superseded/duplicate event or deny paid activation"]
BILLING_MODE -->|disabled| BILL_DISABLED
BILLING_MODE -->|simulated| BILL_SIM
BILLING_MODE -->|stripe| BILL_STRIPE
BILL_STRIPE --> STRIPE
STRIPE_EVENT --> PAID
PAID -->|TRUE| ENTITLE --> SPECIALSTORE
PAID -->|FALSE| NO_ENTITLE
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
SPECIALSTORE["Dedicated SQL stores: settings, erasure, saved searches/jobs, admin audit, feature flags, billing"]
STRIPE["Stripe SDK gateway: customer, Checkout, Portal, cancel, invoice/subscription/refund normalization"]
STRIPE_EVENT["billing_events idempotency by Stripe event ID; reconcile subscription and entitlements"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class PAID decision
class SPECIALSTORE,STRIPE,STRIPE_EVENT ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [15 External integrations and provider boundaries](#15-external-integrations-and-provider-boundaries) · next: [17 Security, privacy and governance controls](#17-security-privacy-and-governance-controls)

## 17 Security, privacy and governance controls

**Scope:** 17 Security, privacy and governance controls. Original section ID `SECURITY`; 8 nodes, 8 edges that start here.

```mermaid
flowchart LR
subgraph SECURITY["17 Security, privacy and governance controls"]
SEC["Password PBKDF2; HMAC session; rate limits; CORS; trusted proxy; Zod; SQL parameterization; webhook signature"]
TENANT["Owner/participant/org membership checks; RLS policies and grants; tenant boundaries; server-derived trust flags"]
AI_POLICY["AI policy: AI_PROHIBITED assessment mode; user consent; cost/entitlement; human review; no automatic evidence"]
PRIVACY["Settings / data export / erasure request, status, cancel and execute; retention, legal text and 30-day policy unresolved"]
AUDIT["Admin audit logs; moderation reports/appeals; feature flags; governance actions"]
PRIVACY_DEC{"Erasure policy approved and grace period / due scheduler / backup deletion behavior implemented?"}
PRIVACY_HOLD["Do not claim compliant scheduled erasure; current execute route may execute immediately"]
PRIVACY_OK["Execute approved lifecycle with durable status, idempotent cleanup, recovery and audit"]
SEC --> API_MW
TENANT --> API_AUTH
AI_POLICY --> AI_LOCAL
PRIVACY --> SPECIALSTORE
AUDIT --> SPECIALSTORE
PRIVACY --> PRIVACY_DEC
PRIVACY_DEC -->|FALSE| PRIVACY_HOLD
PRIVACY_DEC -->|TRUE| PRIVACY_OK
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
AI_LOCAL["AI gateway: local heuristic implementation; prompt firewall/quota in one path; second assistant route has gaps"]
API_AUTH{"Bearer HMAC token valid, unrevoked, account active and route policy satisfied?"}
API_MW["CORS / trusted proxy / global rate limit / request ID / structured logger / raw-body webhook capture"]
SPECIALSTORE["Dedicated SQL stores: settings, erasure, saved searches/jobs, admin audit, feature flags, billing"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class PRIVACY_DEC decision
class AI_LOCAL,API_AUTH,API_MW,SPECIALSTORE ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [16 Billing, subscription and entitlement lifecycle](#16-billing-subscription-and-entitlement-lifecycle) · next: [18 Error, resilience, cancellation and recovery outcomes](#18-error-resilience-cancellation-and-recovery-outcomes)

## 18 Error, resilience, cancellation and recovery outcomes

**Scope:** 18 Error, resilience, cancellation and recovery outcomes. Original section ID `FAILURE`; 6 nodes, 11 edges that start here.

```mermaid
flowchart LR
subgraph FAILURE["18 Error, resilience, cancellation and recovery outcomes"]
FAIL["Failure classes: validation / auth / forbidden / not-found / conflict / provider / DB / timeout / lease lapse / quota / policy"]
RECOVER{"Failure is transient, safe to retry and idempotency/fencing guarantees hold?"}
RETRY_API["Client retry with bounded backoff and same idempotency key; refresh stale version after 409"]
REPAIR["Operational recovery: inspect logs, audit, queue, DB, provider; reconcile state; replay only idempotent events"]
CANCEL["Cancellation: stop before commit where possible; job cancel cooperative at acknowledgement; side effects may already have happened"]
TERMINAL(["Terminal outcomes: success / rejected / not found / conflict / degraded / dead-letter / canceled / manual intervention"])
API_ERR --> FAIL
FAIL --> RECOVER
RECOVER -->|TRUE| RETRY_API --> API_ROUTER
RECOVER -->|FALSE| REPAIR --> TERMINAL
FAIL --> CANCEL --> TERMINAL
API_OK --> TERMINAL
DEAD --> TERMINAL
PRIVACY_HOLD --> TERMINAL
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_ERR["HTTP error envelope: 400 / 401 / 403 / 404 / 409 / 422 / 402 / 429 / 503"]
API_OK(["HTTP JSON response + request ID + durability header where applicable"])
API_ROUTER["Fastify 5 modular monolith | /api/v1 | 278 documented unique endpoint registrations (2026-10-23 inventory)"]
DEAD["Permanent / unknown handler / retries exhausted → dead-letter and alert"]
PRIVACY_HOLD["Do not claim compliant scheduled erasure; current execute route may execute immediately"]
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class RECOVER decision
class TERMINAL outcome
class API_ERR,API_OK,API_ROUTER,DEAD,PRIVACY_HOLD ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [17 Security, privacy and governance controls](#17-security-privacy-and-governance-controls) · next: [19 Runtime, deployment, observability and operations](#19-runtime-deployment-observability-and-operations)

## 19 Runtime, deployment, observability and operations

**Scope:** 19 Runtime, deployment, observability and operations. Original section ID `OPS`; 11 nodes, 17 edges that start here.

```mermaid
flowchart LR
subgraph OPS["19 Runtime, deployment, observability and operations"]
WEBHOST["Static web hosting / HTTPS reverse proxy / Caddy target"]
APIHOST["API container: exactly one replica per DB until read-model exit path"]
WORKHOST["Worker container: durable queue poller; heartbeat; separate process"]
DBHOST["PostgreSQL volume / managed Supabase DB; migrations; connection pool"]
SECRETS["Environment secrets: DATABASE_URL, TOKEN_SECRET, CORS_ALLOWED_ORIGINS, TRUST_PROXY, billing/email secrets"]
LOGS["Structured JSON logs / request IDs / audit trail"]
METRICS["Target metrics: API latency/errors, DB saturation, queue age/depth, worker heartbeat, webhook failures, mail delivery, AI cost"]
BACKUP["Backup + restore + PITR where supported + storage/config/queue recovery + rollback rehearsal"]
RELEASE{"Security, migrations, critical E2E, accessibility, performance, restore, observability and owner sign-off all evidenced?"}
RELEASE_GO["Release candidate accepted for defined scope"]
RELEASE_NO["Release blocked; retain staging/preview; remediate and rerun gates"]
WEBHOST --> PWA
APIHOST --> API_ROUTER
WORKHOST --> CLAIM
DBHOST --> PG
SECRETS --> APIHOST
SECRETS --> WORKHOST
API_ROUTER --> LOGS
CLAIM --> LOGS
PG --> METRICS
LOGS --> METRICS
PG --> BACKUP
BACKUP --> RELEASE
METRICS --> RELEASE
RELEASE -->|TRUE| RELEASE_GO --> TERMINAL
RELEASE -->|FALSE| RELEASE_NO --> FAIL
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_ROUTER["Fastify 5 modular monolith | /api/v1 | 278 documented unique endpoint registrations (2026-10-23 inventory)"]
CLAIM["Worker claim loop: FOR UPDATE SKIP LOCKED; lease + attempts fence; safe batch"]
FAIL["Failure classes: validation / auth / forbidden / not-found / conflict / provider / DB / timeout / lease lapse / quota / policy"]
PG[(PostgreSQL / Supabase-hosted PostgreSQL target; pg driver in current runtime)]
PWA["React 19 + TypeScript + Vite PWA shell; React Router; design system tokens"]
TERMINAL(["Terminal outcomes: success / rejected / not found / conflict / degraded / dead-letter / canceled / manual intervention"])
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class RELEASE decision
class RELEASE_GO,RELEASE_NO outcome
class API_ROUTER,CLAIM,FAIL,PG,PWA,TERMINAL ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [18 Error, resilience, cancellation and recovery outcomes](#18-error-resilience-cancellation-and-recovery-outcomes) · next: [20 Testing and evidence gates](#20-testing-and-evidence-gates)

## 20 Testing and evidence gates

**Scope:** 20 Testing and evidence gates. Original section ID `QA`; 9 nodes, 16 edges that start here.

```mermaid
flowchart LR
subgraph QA["20 Testing and evidence gates"]
UNIT["Vitest unit: domain rules, contracts, helpers, config, migration integrity, email/billing"]
INTEGRATION["Vitest integration: Fastify routes, authz, persistence honesty, providers, workflows"]
PGTEST["PostgreSQL tests: transaction, isolation, RLS, concurrency, migrations, queue fencing"]
E2E["Playwright: browser journeys, auth, jobs, evidence, learning, messaging, admin, responsive, accessibility, performance"]
CI["GitHub Actions CI: install/build/typecheck/test/lint workflows; current run evidence must be rechecked"]
BROWSER["Reticle browser verification for user-visible changes; docs-only changes skip browser verdict"]
TESTRESULT{"Relevant test passes on current commit and environment evidence available?"}
TESTPASS["Record exact commit, command, environment, count and limitations"]
TESTFAIL["Failure / skipped / blocked / stale evidence remains open; do not claim pass"]
DOMAIN --> UNIT
API_HANDLER --> INTEGRATION
CORESTORE --> PGTEST
PWA --> E2E
API_ROUTER --> CI
PWA --> BROWSER
UNIT --> TESTRESULT
INTEGRATION --> TESTRESULT
PGTEST --> TESTRESULT
E2E --> TESTRESULT
CI --> TESTRESULT
BROWSER --> TESTRESULT
TESTRESULT -->|TRUE| TESTPASS --> RELEASE
TESTRESULT -->|FALSE| TESTFAIL --> FAIL
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
API_HANDLER["Feature route handler: authenticate → authorize → validate → domain operation → storage/provider → response"]
API_ROUTER["Fastify 5 modular monolith | /api/v1 | 278 documented unique endpoint registrations (2026-10-23 inventory)"]
CORESTORE["PgCoreStore: boot hydrate + one transaction for core ops + optimistic concurrency"]
DOMAIN["packages/domain: pure business rules, transitions, authorization helpers and calculations"]
FAIL["Failure classes: validation / auth / forbidden / not-found / conflict / provider / DB / timeout / lease lapse / quota / policy"]
PWA["React 19 + TypeScript + Vite PWA shell; React Router; design system tokens"]
RELEASE{"Security, migrations, critical E2E, accessibility, performance, restore, observability and owner sign-off all evidenced?"}
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class TESTFAIL,TESTPASS outcome
class TESTRESULT decision
class API_HANDLER,API_ROUTER,CORESTORE,DOMAIN,FAIL,PWA,RELEASE ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [19 Runtime, deployment, observability and operations](#19-runtime-deployment-observability-and-operations) · next: [21 Evidence and traceability boundary](#21-evidence-and-traceability-boundary)

## 21 Evidence and traceability boundary

**Scope:** 21 Evidence and traceability boundary. Original section ID `TRACE`; 5 nodes, 10 edges that start here.

```mermaid
flowchart LR
subgraph TRACE["21 Evidence and traceability boundary"]
IMPL["Implemented: source path + test path + durable storage evidence"]
PART["Partial: source exists but persistence, policy, end-to-end or acceptance incomplete"]
SPEC["Specified: SSOT / feature registry / business rule registry only"]
PROPOSED["Proposed: architecture target not present in current runtime"]
UNKNOWN["Unresolved: owner decision, live service evidence or uninspected behavior missing"]
FOUND --> IMPL
FOUND --> PART
FOUND --> SPEC
FOUND --> PROPOSED
FOUND --> UNKNOWN
IMPL --> TESTRESULT
PART --> RELEASE
SPEC --> RULES
PROPOSED --> RELEASE
UNKNOWN --> TERMINAL
end
%% Nodes below belong to other sections; dashed border = defined elsewhere
FOUND["Evidence boundary: code and tests prove bounded implementation; registries/SSOT define intent; runtime and production evidence are separate"]
RELEASE{"Security, migrations, critical E2E, accessibility, performance, restore, observability and owner sign-off all evidenced?"}
RULES["12 Canonical business rules BR-001…BR-248 | specification text; verify per current handler"]
TERMINAL(["Terminal outcomes: success / rejected / not found / conflict / degraded / dead-letter / canceled / manual intervention"])
TESTRESULT{"Relevant test passes on current commit and environment evidence available?"}
classDef actor fill:#e9f2ff,stroke:#3465a4,color:#142b45
classDef screen fill:#f0edff,stroke:#6652a3,color:#241a4a
classDef feature fill:#edf8f1,stroke:#3c8058,color:#173d27
classDef api fill:#fff3df,stroke:#ad7625,color:#50350c
classDef data fill:#e8f7f8,stroke:#27818a,color:#12383b
classDef decision fill:#fff0f0,stroke:#a94343,color:#4c1616
classDef external fill:#f4f0e8,stroke:#8b7752,color:#3d321e
classDef outcome fill:#eeeeee,stroke:#666,color:#222
classDef ext fill:#ffffff,stroke:#777777,stroke-dasharray:4 3,color:#333333
class FOUND,RELEASE,RULES,TERMINAL,TESTRESULT ext
```

**Navigate:** [Overview](#level-0-section-overview) · [PROJECT_HISTORY §3](PROJECT_HISTORY.md#talentsphere--master-system-model) · previous: [20 Testing and evidence gates](#20-testing-and-evidence-gates)

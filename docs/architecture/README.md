# TalentSphere — Architecture Knowledge Base

This directory is the executable architecture artifact set for the current repository. It complements [`../ARCHITECTURE.md`](../ARCHITECTURE.md), [`../FLOWMINDMAP.md`](../FLOWMINDMAP.md), and the source-derived [`../mindmap/`](../mindmap/README.md).

## Generated source and authority

The canonical source is [`../mindmap/master/MASTER_PROJECT_GRAPH.json`](../mindmap/master/MASTER_PROJECT_GRAPH.json), regenerated from the repository by `docs/mindmap/tools/`. [`knowledge_graph.json`](knowledge_graph.json) is retained as machine-readable generator data under the exception recorded in [`../governance/MARKDOWN_MIGRATION_REGISTER.md`](../governance/MARKDOWN_MIGRATION_REGISTER.md); it is not a human documentation source. The full source graph remains authoritative for document relationships.

The retained projection snapshot was generated at **2026-12-19T12:47:04Z** from commit `93c1044d12d58480828f6eb02ead55b2251e4357`. It is historical machine data, not current-head evidence; regenerate it before using its counts as current.

| Measure | Count |
| --- | ---: |
| Architecture nodes | 9,735 |
| Architecture relationships | 21,454 |
| Source graph nodes / edges | 21,006 / 59,759 |
| Node types | 28 |
| Relationship types | 20 |
| Hierarchy levels | 10 |

## Choose the source

| Need | Authority or limitation |
| --- | --- |
| Current implementation behavior | Checked-in source, tests, and [`../ARCHITECTURE.md`](../ARCHITECTURE.md) |
| Current source-derived project map | [`../mindmap/`](../mindmap/README.md) and its generator inputs; regenerate before relying on counts |
| Human-readable architecture diagrams | Mermaid blocks in this README; they are a retained snapshot from the source-derived architecture generation and are not a substitute for current code/tests |
| Machine-readable architecture projection | [`knowledge_graph.json`](knowledge_graph.json), retained for generator/validation consumers and explicitly historical until regenerated |

The seven embedded diagrams were migrated from the architecture generation recorded on
2026-12-19. Their layout and labels preserve that snapshot; no claim is made that every
diagram node reflects the current post-main source until the generation workflow is rerun.

## Deliverables

- [`knowledge_graph.json`](knowledge_graph.json) — retained machine-readable projection; see the migration register before changing its generator contract.
- Seven source-derived architecture diagrams are embedded below as Mermaid blocks. No standalone Mermaid source, rendered diagram, or HTML explorer is maintained.
- [`../governance/DOCUMENTATION_AUDIT_REPORT.md`](../governance/DOCUMENTATION_AUDIT_REPORT.md), [`../governance/DOCUMENTATION_GAP_REGISTER.md`](../governance/DOCUMENTATION_GAP_REGISTER.md), and [`../governance/DOCUMENTATION_REMEDIATION_TRACKER.md`](../governance/DOCUMENTATION_REMEDIATION_TRACKER.md) record the audit findings and remaining work.
- [`HIERARCHY.md`](HIERARCHY.md), [`DOMAINS.md`](DOMAINS.md), [`TECHNICAL_AND_DATA.md`](TECHNICAL_AND_DATA.md), and [`VERIFICATION_AND_GAPS.md`](VERIFICATION_AND_GAPS.md) — curated architecture references; this generated set points back to the current graph rather than replacing those authority documents.
- [`VALIDATION_REPORT.md`](VALIDATION_REPORT.md) — exact generation and validation results.

## Regeneration

```bash
python3 -I docs/mindmap/tools/extract.py "$W"
python3 -I docs/mindmap/tools/enrich.py "$W"
python3 -I docs/mindmap/tools/generate.py "$W"
python3 -I docs/mindmap/tools/mermaid_master.py "$W"
python3 -I docs/mindmap/tools/generate.py "$W"
python3 -I docs/mindmap/tools/catalog.py "$W"
python3 -I docs/mindmap/tools/docgraph.py
python3 docs/architecture/tools/build_architecture.py
```

Do not commit, push, or deploy generated changes without explicit authorization. Code and tests remain as-built truth; registries and SSOT remain intended product truth.

## Diagrams

### 1. Master overview

```mermaid
flowchart LR
  subgraph P["Project"]
    nPROJ_001["PROJ-001 · TalentSphere"]
  end
  subgraph A["Applications"]
    nMOD_001["MOD-001 · apps/api"]
    nMOD_002["MOD-002 · apps/web"]
    nMOD_003["MOD-003 · apps/worker"]
    nMOD_052["MOD-052 · api/health"]
    nMOD_053["MOD-053 · api/ready"]
    nMOD_054["MOD-054 · api/feature-flags"]
    nMOD_055["MOD-055 · api/auth"]
    nMOD_056["MOD-056 · api/profile"]
    nMOD_057["MOD-057 · api/evidence"]
    nMOD_058["MOD-058 · api/skills"]
    nMOD_059["MOD-059 · api/organizations"]
    nMOD_060["MOD-060 · api/jobs"]
  end
  subgraph C["Core capabilities"]
    nFEAT_001["FEAT-001 · api/health"]
    nFEAT_002["FEAT-002 · api/ready"]
    nFEAT_003["FEAT-003 · api/feature-flags"]
    nFEAT_004["FEAT-004 · api/auth/register"]
    nFEAT_005["FEAT-005 · api/auth/login"]
    nFEAT_006["FEAT-006 · api/auth/password"]
    nFEAT_007["FEAT-007 · api/auth/sign-out"]
    nFEAT_008["FEAT-008 · api/auth/sign-out-others"]
    nFEAT_009["FEAT-009 · api/auth/session"]
    nFEAT_010["FEAT-010 · api/profile/me"]
    nFEAT_011["FEAT-011 · api/profile"]
    nFEAT_012["FEAT-012 · api/evidence"]
    nFEAT_013["FEAT-013 · api/evidence/mine"]
    nFEAT_014["FEAT-014 · api/evidence/subject"]
    nFEAT_015["FEAT-015 · api/evidence/verify"]
    nFEAT_016["FEAT-016 · api/evidence/dispute"]
    nFEAT_017["FEAT-017 · api/evidence/revoke"]
    nFEAT_018["FEAT-018 · api/evidence/verify-public"]
  end
  subgraph V["Verification"]
    nTEST_001["TEST-001 · tests/unit/activity-contributions…"]
    nTEST_002["TEST-002 · tests/unit/activity-visibility-do…"]
    nTEST_003["TEST-003 · tests/unit/admin-domain.test.ts"]
    nTEST_004["TEST-004 · tests/unit/ai-gateway-domain.test…"]
    nTEST_005["TEST-005 · tests/unit/alumni-networks-domain…"]
    nTEST_006["TEST-006 · tests/unit/analytics-domain.test.…"]
    nTEST_007["TEST-007 · tests/unit/api-entry-order.test.ts"]
    nTEST_008["TEST-008 · tests/unit/api-lifecycle.test.ts"]
    nTEST_009["TEST-009 · tests/unit/application-drafts-dom…"]
    nTEST_010["TEST-010 · tests/unit/application-feedback-d…"]
    nTEST_011["TEST-011 · tests/unit/background-jobs.test.ts"]
    nTEST_012["TEST-012 · tests/unit/behavioral-talent-disc…"]
  end
  nPROJ_001 -->|"contains"| nMOD_001
  nPROJ_001 -->|"contains"| nMOD_002
  nPROJ_001 -->|"contains"| nMOD_003
```

### 2. Technical architecture

```mermaid
flowchart LR
  subgraph A["Applications"]
    nMOD_001["MOD-001 · apps/api"]
    nMOD_002["MOD-002 · apps/web"]
    nMOD_003["MOD-003 · apps/worker"]
    nMOD_052["MOD-052 · api/health"]
    nMOD_053["MOD-053 · api/ready"]
    nMOD_054["MOD-054 · api/feature-flags"]
    nMOD_055["MOD-055 · api/auth"]
    nMOD_056["MOD-056 · api/profile"]
    nMOD_057["MOD-057 · api/evidence"]
    nMOD_058["MOD-058 · api/skills"]
    nMOD_059["MOD-059 · api/organizations"]
    nMOD_060["MOD-060 · api/jobs"]
  end
  subgraph S["Services / APIs"]
    nSVC_001["SVC-001 · job:admin.user.status_updated"]
    nSVC_002["SVC-002 · job:ai.interaction.logged"]
    nSVC_003["SVC-003 · job:alumni.affiliation.created"]
    nSVC_004["SVC-004 · job:alumni.affiliation.verified"]
    nSVC_005["SVC-005 · job:alumni.mentorship.requested"]
    nSVC_006["SVC-006 · job:application.feedback_delivered"]
    nSVC_007["SVC-007 · job:application.status_changed"]
    nSVC_008["SVC-008 · job:application.submitted"]
    nSVC_009["SVC-009 · job:billing.subscription.cancelled"]
    nSVC_010["SVC-010 · job:billing.subscription.created"]
    nSVC_011["SVC-011 · job:billing.subscription.synced"]
    nSVC_012["SVC-012 · job:billing.webhook.received"]
    nSVC_013["SVC-013 · job:career.transition_recorded"]
    nSVC_014["SVC-014 · job:connection.accepted"]
    nSVC_015["SVC-015 · job:connection.removed"]
    nSVC_016["SVC-016 · job:connection.rejected"]
    nSVC_017["SVC-017 · job:connection.requested"]
    nSVC_018["SVC-018 · job:connection.withdrawn"]
    nSVC_019["SVC-019 · job:employer.reputation.updated"]
    nSVC_020["SVC-020 · job:evidence.propagate"]
    nAPI_001["API-001 · GET /health"]
    nAPI_002["API-002 · GET /ready"]
    nAPI_003["API-003 · GET /api/v1/health"]
    nAPI_004["API-004 · GET /api/v1/feature-flags"]
    nAPI_005["API-005 · POST /api/v1/auth/register"]
    nAPI_006["API-006 · POST /api/v1/auth/login"]
    nAPI_007["API-007 · POST /api/v1/auth/password"]
    nAPI_008["API-008 · POST /api/v1/auth/sign-out"]
    nAPI_009["API-009 · POST /api/v1/auth/sign-out-others"]
    nAPI_010["API-010 · GET /api/v1/auth/session"]
    nAPI_011["API-011 · GET /api/v1/profile/me"]
    nAPI_012["API-012 · PATCH /api/v1/profile/me"]
    nAPI_013["API-013 · GET /api/v1/profile/:id"]
    nAPI_014["API-014 · POST /api/v1/evidence"]
    nAPI_015["API-015 · GET /api/v1/evidence/:id"]
    nAPI_016["API-016 · GET /api/v1/evidence/mine"]
    nAPI_017["API-017 · GET /api/v1/evidence/subject/:sub…"]
    nAPI_018["API-018 · POST /api/v1/evidence/:id/verify"]
    nAPI_019["API-019 · POST /api/v1/evidence/:id/dispute"]
    nAPI_020["API-020 · POST /api/v1/evidence/:id/revoke"]
  end
  subgraph D["Database"]
    nDB_001["DB-001 · users"]
    nDB_002["DB-002 · profiles"]
    nDB_003["DB-003 · evidence"]
    nDB_004["DB-004 · organizations"]
    nDB_005["DB-005 · org_memberships"]
    nDB_006["DB-006 · jobs"]
    nDB_007["DB-007 · job_applications"]
    nDB_008["DB-008 · audit_logs"]
    nDB_009["DB-009 · feature_flags"]
    nDB_010["DB-010 · skills"]
    nDB_011["DB-011 · skill_relationships"]
    nDB_012["DB-012 · evidence_skills"]
    nDB_013["DB-013 · job_skills"]
    nDB_014["DB-014 · application_evidence"]
    nDB_015["DB-015 · challenges"]
    nDB_016["DB-016 · assessment_sessions"]
    nDB_017["DB-017 · challenge_submissions"]
    nDB_018["DB-018 · xp_transactions"]
    nDB_019["DB-019 · courses"]
    nDB_020["DB-020 · course_modules"]
  end
  subgraph X["External / infrastructure"]
    nEXT_001["EXT-001 · PostgreSQL (pg)"]
    nEXT_002["EXT-002 · Stripe"]
    nEXT_003["EXT-003 · Brevo (email)"]
    nEXT_004["EXT-004 · Service worker / PWA"]
    nEXT_005["EXT-005 · Supabase (hosted Postgres tenancy)"]
    nEXT_006["EXT-006 · Meeting links (technical intervie…"]
    nINFRA_001["INFRA-001 · .github/workflows/ci.yml"]
    nINFRA_002["INFRA-002 · .github/workflows/hosted-supabase…"]
    nINFRA_003["INFRA-003 · .github/workflows/oracle-staging.…"]
    nINFRA_004["INFRA-004 · deploy/coolify"]
    nINFRA_005["INFRA-005 · deploy/oracle"]
    nINFRA_006["INFRA-006 · scripts/audit-hosted-supabase-mig…"]
    nINFRA_007["INFRA-007 · scripts/check-client-secrets.mjs"]
    nINFRA_008["INFRA-008 · scripts/check-new-hosted-migratio…"]
  end
  nMOD_001 -->|"serves"| nAPI_001
  nMOD_002 -->|"calls"| nAPI_001
  nMOD_003 -->|"writes"| nDB_001
```

### 3. Data flow

```mermaid
flowchart LR
  subgraph J["Journeys"]
    nJOUR_001["JOUR-001 · accessibility: the skip link is r…"]
    nJOUR_002["JOUR-002 · accessibility: primary navigation…"]
    nJOUR_003["JOUR-003 · accessibility: every interactive …"]
    nJOUR_004["JOUR-004 · accessibility: focused controls r…"]
    nJOUR_005["JOUR-005 · accessibility: honours the reduce…"]
    nJOUR_006["JOUR-006 · accessibility: every vacancy on t…"]
    nJOUR_007["JOUR-007 · accessibility: each pricing optio…"]
    nJOUR_008["JOUR-008 · account-deletion: confirm stays d…"]
    nJOUR_009["JOUR-009 · account-deletion: a wrong passwor…"]
    nJOUR_010["JOUR-010 · account-deletion: the right passw…"]
    nJOUR_011["JOUR-011 · account-security: changing the pa…"]
    nJOUR_012["JOUR-012 · account-security: signing out end…"]
    nJOUR_013["JOUR-013 · account-security: signing out of …"]
    nJOUR_015["JOUR-015 · career-readiness: a candidate wit…"]
    nJOUR_016["JOUR-016 · career-readiness: picks a role, m…"]
    nJOUR_017["JOUR-017 · career-readiness: a lower educati…"]
  end
  subgraph F["Flows"]
    nFLOW_004["FLOW-004 · submit - POST /api/v1/auth/passwo…"]
    nFLOW_005["FLOW-005 · label - GET /api/v1/certificates/…"]
    nFLOW_006["FLOW-006 · load - GET /api/v1/evidence/mine"]
    nFLOW_007["FLOW-007 · load - GET /api/v1/evidence/:id/v…"]
    nFLOW_008["FLOW-008 · refresh - GET /api/v1/notificatio…"]
    nFLOW_009["FLOW-009 · PaidPlans - GET /api/v1/billing/p…"]
    nFLOW_010["FLOW-010 · PaidPlans - GET /api/v1/billing/s…"]
    nFLOW_011["FLOW-011 · PaidPlans - GET /api/v1/ai/usage"]
    nFLOW_012["FLOW-012 · PaidPlans - POST /api/v1/billing/…"]
    nFLOW_013["FLOW-013 · PaidPlans - POST /api/v1/billing/…"]
    nFLOW_014["FLOW-014 · run - POST /api/v1/auth/sign-out-…"]
    nFLOW_015["FLOW-015 · load - GET /api/v1/skills"]
    nFLOW_016["FLOW-016 · load - GET /api/v1/skills/freshne…"]
    nFLOW_017["FLOW-017 · load - GET /api/v1/skills/:id/gra…"]
    nFLOW_018["FLOW-018 · addSkill - POST /api/v1/skills/fr…"]
    nFLOW_019["FLOW-019 · refresh - GET /api/v1/auth/session"]
  end
  subgraph A["API"]
    nAPI_001["API-001 · GET /health"]
    nAPI_002["API-002 · GET /ready"]
    nAPI_003["API-003 · GET /api/v1/health"]
    nAPI_004["API-004 · GET /api/v1/feature-flags"]
    nAPI_005["API-005 · POST /api/v1/auth/register"]
    nAPI_006["API-006 · POST /api/v1/auth/login"]
    nAPI_007["API-007 · POST /api/v1/auth/password"]
    nAPI_008["API-008 · POST /api/v1/auth/sign-out"]
    nAPI_009["API-009 · POST /api/v1/auth/sign-out-others"]
    nAPI_010["API-010 · GET /api/v1/auth/session"]
    nAPI_011["API-011 · GET /api/v1/profile/me"]
    nAPI_012["API-012 · PATCH /api/v1/profile/me"]
    nAPI_013["API-013 · GET /api/v1/profile/:id"]
    nAPI_014["API-014 · POST /api/v1/evidence"]
    nAPI_015["API-015 · GET /api/v1/evidence/:id"]
    nAPI_016["API-016 · GET /api/v1/evidence/mine"]
    nAPI_017["API-017 · GET /api/v1/evidence/subject/:sub…"]
    nAPI_018["API-018 · POST /api/v1/evidence/:id/verify"]
    nAPI_019["API-019 · POST /api/v1/evidence/:id/dispute"]
    nAPI_020["API-020 · POST /api/v1/evidence/:id/revoke"]
    nAPI_021["API-021 · GET /api/v1/evidence/:id/verify-p…"]
    nAPI_022["API-022 · GET /api/v1/skills"]
  end
  subgraph S["Services"]
    nSVC_001["SVC-001 · job:admin.user.status_updated"]
    nSVC_002["SVC-002 · job:ai.interaction.logged"]
    nSVC_003["SVC-003 · job:alumni.affiliation.created"]
    nSVC_004["SVC-004 · job:alumni.affiliation.verified"]
    nSVC_005["SVC-005 · job:alumni.mentorship.requested"]
    nSVC_006["SVC-006 · job:application.feedback_delivered"]
    nSVC_007["SVC-007 · job:application.status_changed"]
    nSVC_008["SVC-008 · job:application.submitted"]
    nSVC_009["SVC-009 · job:billing.subscription.cancelled"]
    nSVC_010["SVC-010 · job:billing.subscription.created"]
    nSVC_011["SVC-011 · job:billing.subscription.synced"]
    nSVC_012["SVC-012 · job:billing.webhook.received"]
    nSVC_013["SVC-013 · job:career.transition_recorded"]
    nSVC_014["SVC-014 · job:connection.accepted"]
    nSVC_015["SVC-015 · job:connection.removed"]
    nSVC_016["SVC-016 · job:connection.rejected"]
  end
  subgraph D["Tables"]
    nDB_001["DB-001 · users"]
    nDB_002["DB-002 · profiles"]
    nDB_003["DB-003 · evidence"]
    nDB_004["DB-004 · organizations"]
    nDB_005["DB-005 · org_memberships"]
    nDB_006["DB-006 · jobs"]
    nDB_007["DB-007 · job_applications"]
    nDB_008["DB-008 · audit_logs"]
    nDB_009["DB-009 · feature_flags"]
    nDB_010["DB-010 · skills"]
    nDB_011["DB-011 · skill_relationships"]
    nDB_012["DB-012 · evidence_skills"]
    nDB_013["DB-013 · job_skills"]
    nDB_014["DB-014 · application_evidence"]
    nDB_015["DB-015 · challenges"]
    nDB_016["DB-016 · assessment_sessions"]
    nDB_017["DB-017 · challenge_submissions"]
    nDB_018["DB-018 · xp_transactions"]
    nDB_019["DB-019 · courses"]
    nDB_020["DB-020 · course_modules"]
    nDB_021["DB-021 · lessons"]
    nDB_022["DB-022 · course_enrollments"]
  end
  nJOUR_001 -->|"starts"| nFLOW_001
  nFLOW_001 -->|"requests"| nAPI_001
  nAPI_001 -->|"dispatches"| nSVC_001
  nSVC_001 -->|"persists"| nDB_001
```

### 4. User journeys

```mermaid
flowchart LR
  subgraph J["Journeys"]
    nJOUR_001["JOUR-001 · accessibility: the skip link is r…"]
    nJOUR_002["JOUR-002 · accessibility: primary navigation…"]
    nJOUR_003["JOUR-003 · accessibility: every interactive …"]
    nJOUR_004["JOUR-004 · accessibility: focused controls r…"]
    nJOUR_005["JOUR-005 · accessibility: honours the reduce…"]
    nJOUR_006["JOUR-006 · accessibility: every vacancy on t…"]
    nJOUR_007["JOUR-007 · accessibility: each pricing optio…"]
    nJOUR_008["JOUR-008 · account-deletion: confirm stays d…"]
    nJOUR_009["JOUR-009 · account-deletion: a wrong passwor…"]
    nJOUR_010["JOUR-010 · account-deletion: the right passw…"]
    nJOUR_011["JOUR-011 · account-security: changing the pa…"]
    nJOUR_012["JOUR-012 · account-security: signing out end…"]
    nJOUR_013["JOUR-013 · account-security: signing out of …"]
    nJOUR_015["JOUR-015 · career-readiness: a candidate wit…"]
    nJOUR_016["JOUR-016 · career-readiness: picks a role, m…"]
    nJOUR_017["JOUR-017 · career-readiness: a lower educati…"]
    nJOUR_019["JOUR-019 · challenges: lists real challenges…"]
    nJOUR_020["JOUR-020 · challenges: submits a solution, s…"]
    nJOUR_021["JOUR-021 · checkout-idempotency: checkout ke…"]
    nJOUR_022["JOUR-022 · core-loop: a recruiter signs up, …"]
    nJOUR_023["JOUR-023 · core-loop: a candidate signs up a…"]
    nJOUR_024["JOUR-024 · core-loop: the candidate proves a…"]
    nJOUR_025["JOUR-025 · core-loop: the referee vouches fr…"]
    nJOUR_026["JOUR-026 · core-loop: the candidate finds th…"]
    nJOUR_027["JOUR-027 · core-loop: the recruiter sees how…"]
    nJOUR_028["JOUR-028 · core-loop: the candidate sees the…"]
    nJOUR_030["JOUR-030 · credentials: a new candidate sees…"]
    nJOUR_031["JOUR-031 · credentials: an earned certificat…"]
    nJOUR_032["JOUR-032 · credentials: verified skill evide…"]
    nJOUR_033["JOUR-033 · credentials: a revoked certificat…"]
  end
  subgraph F["Application flows"]
    nFLOW_004["FLOW-004 · submit - POST /api/v1/auth/passwo…"]
    nFLOW_005["FLOW-005 · label - GET /api/v1/certificates/…"]
    nFLOW_006["FLOW-006 · load - GET /api/v1/evidence/mine"]
    nFLOW_007["FLOW-007 · load - GET /api/v1/evidence/:id/v…"]
    nFLOW_008["FLOW-008 · refresh - GET /api/v1/notificatio…"]
    nFLOW_009["FLOW-009 · PaidPlans - GET /api/v1/billing/p…"]
    nFLOW_010["FLOW-010 · PaidPlans - GET /api/v1/billing/s…"]
    nFLOW_011["FLOW-011 · PaidPlans - GET /api/v1/ai/usage"]
    nFLOW_012["FLOW-012 · PaidPlans - POST /api/v1/billing/…"]
    nFLOW_013["FLOW-013 · PaidPlans - POST /api/v1/billing/…"]
    nFLOW_014["FLOW-014 · run - POST /api/v1/auth/sign-out-…"]
    nFLOW_015["FLOW-015 · load - GET /api/v1/skills"]
    nFLOW_016["FLOW-016 · load - GET /api/v1/skills/freshne…"]
    nFLOW_017["FLOW-017 · load - GET /api/v1/skills/:id/gra…"]
    nFLOW_018["FLOW-018 · addSkill - POST /api/v1/skills/fr…"]
    nFLOW_019["FLOW-019 · refresh - GET /api/v1/auth/session"]
    nFLOW_020["FLOW-020 · signOut - POST /api/v1/auth/sign-…"]
    nFLOW_021["FLOW-021 · loadUsers - GET /api/v1/admin/use…"]
    nFLOW_022["FLOW-022 · loadLogs - GET /api/v1/admin/audi…"]
    nFLOW_023["FLOW-023 · loadHealth - GET /api/v1/admin/he…"]
    nFLOW_024["FLOW-024 · changeStatus - PATCH /api/v1/admi…"]
    nFLOW_025["FLOW-025 · toggleMaintenance - POST /api/v1/…"]
    nFLOW_026["FLOW-026 · load - GET /api/v1/applications/my"]
    nFLOW_028["FLOW-028 · load - GET /api/v1/challenges"]
  end
  subgraph S["Screens"]
    nSCR_001["SCR-001 · /"]
    nSCR_002["SCR-002 · /login"]
    nSCR_003["SCR-003 · /signup"]
    nSCR_004["SCR-004 · /checkout"]
    nSCR_005["SCR-005 · /privacy"]
    nSCR_006["SCR-006 · /terms"]
    nSCR_007["SCR-007 · /jobs"]
    nSCR_008["SCR-008 · /jobs/:id"]
    nSCR_009["SCR-009 · /reference/:id"]
    nSCR_010["SCR-010 · /verify/:hash"]
    nSCR_011["SCR-011 · /dashboard"]
    nSCR_012["SCR-012 · /applications"]
    nSCR_013["SCR-013 · /evidence"]
    nSCR_014["SCR-014 · /profile"]
    nSCR_015["SCR-015 · /settings"]
    nSCR_016["SCR-016 · /portfolio"]
    nSCR_017["SCR-017 · /resumes"]
    nSCR_018["SCR-018 · /network"]
    nSCR_019["SCR-019 · /learning"]
    nSCR_020["SCR-020 · /learning/:id"]
    nSCR_021["SCR-021 · /career"]
    nSCR_022["SCR-022 · /notifications"]
    nSCR_023["SCR-023 · /messages"]
    nSCR_024["SCR-024 · /messages/:id"]
  end
  subgraph T["Tests"]
    nTEST_001["TEST-001 · tests/unit/activity-contributions…"]
    nTEST_002["TEST-002 · tests/unit/activity-visibility-do…"]
    nTEST_003["TEST-003 · tests/unit/admin-domain.test.ts"]
    nTEST_004["TEST-004 · tests/unit/ai-gateway-domain.test…"]
    nTEST_005["TEST-005 · tests/unit/alumni-networks-domain…"]
    nTEST_006["TEST-006 · tests/unit/analytics-domain.test.…"]
    nTEST_007["TEST-007 · tests/unit/api-entry-order.test.ts"]
    nTEST_008["TEST-008 · tests/unit/api-lifecycle.test.ts"]
    nTEST_009["TEST-009 · tests/unit/application-drafts-dom…"]
    nTEST_010["TEST-010 · tests/unit/application-feedback-d…"]
    nTEST_011["TEST-011 · tests/unit/background-jobs.test.ts"]
    nTEST_012["TEST-012 · tests/unit/behavioral-talent-disc…"]
    nTEST_013["TEST-013 · tests/unit/billing-domain.test.ts"]
    nTEST_014["TEST-014 · tests/unit/billing-grants-migrati…"]
    nTEST_015["TEST-015 · tests/unit/career-trajectory-doma…"]
    nTEST_016["TEST-016 · tests/unit/certificate-revocation…"]
    nTEST_017["TEST-017 · tests/unit/certificate-verificati…"]
    nTEST_018["TEST-018 · tests/unit/challenges-assessment-…"]
  end
  nJOUR_001 -->|"starts"| nFLOW_001
  nFLOW_001 -->|"navigates"| nSCR_001
  nSCR_001 -->|"tested by"| nTEST_001
```

### 5. Dependencies

```mermaid
flowchart LR
  dAPI_003["API-003 · GET /api/v1/health"]
  dRULE_088["RULE-088 · DomainError"]
  dAPI_003 -->|"CALLS"| dRULE_088
  dSVC_049["SVC-049 · apps/api/src/storage/core-store…"]
  dAPI_003 -->|"CALLS"| dSVC_049
  dSVC_051["SVC-051 · apps/api/src/storage/feature-fl…"]
  dAPI_003 -->|"CALLS"| dSVC_051
  dAPI_004["API-004 · GET /api/v1/feature-flags"]
  dRULE_049["RULE-049 · hashPassword"]
  dAPI_004 -->|"CALLS"| dRULE_049
  dRULE_052["RULE-052 · recentLoginFailures"]
  dAPI_004 -->|"CALLS"| dRULE_052
  dRULE_053["RULE-053 · loginFailureDecision"]
  dAPI_004 -->|"CALLS"| dRULE_053
  dRULE_055["RULE-055 · verifySessionToken"]
  dAPI_004 -->|"CALLS"| dRULE_055
  dAPI_004 -->|"CALLS"| dRULE_088
  dRULE_280["RULE-280 · isParkedFeatureEnabled"]
  dAPI_004 -->|"CALLS"| dRULE_280
  dRULE_311["RULE-311 · orgRoleAllows"]
  dAPI_004 -->|"CALLS"| dRULE_311
  dRULE_319["RULE-319 · isPlatformAdmin"]
  dAPI_004 -->|"CALLS"| dRULE_319
  dRULE_321["RULE-321 · loginAttemptsPerAddressMax"]
  dAPI_004 -->|"CALLS"| dRULE_321
  dRULE_322["RULE-322 · loginAddressKey"]
  dAPI_004 -->|"CALLS"| dRULE_322
  dAPI_004 -->|"CALLS"| dSVC_051
  dAPI_005["API-005 · POST /api/v1/auth/register"]
  dAPI_005 -->|"CALLS"| dRULE_049
  dRULE_054["RULE-054 · createSessionToken"]
  dAPI_005 -->|"CALLS"| dRULE_054
  dAPI_005 -->|"CALLS"| dRULE_088
  dRULE_176["RULE-176 · createProfileEntity"]
  dAPI_005 -->|"CALLS"| dRULE_176
  dAPI_005 -->|"CALLS"| dSVC_049
  dAPI_006["API-006 · POST /api/v1/auth/login"]
  dAPI_006 -->|"CALLS"| dRULE_049
  dRULE_050["RULE-050 · verifyPassword"]
  dAPI_006 -->|"CALLS"| dRULE_050
  dRULE_051["RULE-051 · passwordNeedsRehash"]
  dAPI_006 -->|"CALLS"| dRULE_051
  dAPI_006 -->|"CALLS"| dRULE_052
  dAPI_006 -->|"CALLS"| dRULE_053
  dAPI_006 -->|"CALLS"| dRULE_054
  dAPI_006 -->|"CALLS"| dRULE_088
  dAPI_006 -->|"CALLS"| dSVC_049
  dAPI_007["API-007 · POST /api/v1/auth/password"]
  dAPI_007 -->|"CALLS"| dRULE_049
  dAPI_007 -->|"CALLS"| dRULE_050
  dAPI_007 -->|"CALLS"| dRULE_054
  dAPI_007 -->|"CALLS"| dRULE_055
  dAPI_007 -->|"CALLS"| dRULE_088
  dRULE_327["RULE-327 · accountSecurityAudit"]
  dAPI_007 -->|"CALLS"| dRULE_327
  dAPI_007 -->|"CALLS"| dSVC_049
  dAPI_008["API-008 · POST /api/v1/auth/sign-out"]
  dAPI_008 -->|"CALLS"| dSVC_049
  dAPI_009["API-009 · POST /api/v1/auth/sign-out-othe…"]
  dAPI_009 -->|"CALLS"| dRULE_054
  dAPI_009 -->|"CALLS"| dRULE_088
  dAPI_009 -->|"CALLS"| dRULE_327
  dAPI_009 -->|"CALLS"| dSVC_049
  dAPI_011["API-011 · GET /api/v1/profile/me"]
  dAPI_011 -->|"CALLS"| dRULE_088
  dAPI_012["API-012 · PATCH /api/v1/profile/me"]
  dAPI_012 -->|"CALLS"| dRULE_088
  dRULE_177["RULE-177 · updateProfileEntity"]
  dAPI_012 -->|"CALLS"| dRULE_177
  dAPI_012 -->|"CALLS"| dSVC_049
  dAPI_013["API-013 · GET /api/v1/profile/:id"]
  dRULE_029["RULE-029 · appendBounded"]
  dAPI_013 -->|"CALLS"| dRULE_029
  dAPI_013 -->|"CALLS"| dRULE_088
  dRULE_161["RULE-161 · shouldDeliverNotification"]
  dAPI_013 -->|"CALLS"| dRULE_161
  dRULE_162["RULE-162 · createNotificationEntity"]
  dAPI_013 -->|"CALLS"| dRULE_162
  dRULE_178["RULE-178 · canViewProfile"]
  dAPI_013 -->|"CALLS"| dRULE_178
  dAPI_013 -->|"CALLS"| dRULE_311
  dAPI_013 -->|"CALLS"| dSVC_049
  dAPI_014["API-014 · POST /api/v1/evidence"]
  dAPI_014 -->|"CALLS"| dRULE_088
  dRULE_095["RULE-095 · createEvidence"]
  dAPI_014 -->|"CALLS"| dRULE_095
  dAPI_014 -->|"CALLS"| dSVC_049
  dF_96["F-96 · Skill Evidence & Digital Creden…"]
  dAPI_014 -->|"IMPLEMENTS"| dF_96
  dAPI_015["API-015 · GET /api/v1/evidence/:id"]
  dAPI_015 -->|"CALLS"| dRULE_088
  dRULE_101["RULE-101 · evidenceSummaryForReviewers"]
  dAPI_015 -->|"CALLS"| dRULE_101
  dRULE_102["RULE-102 · canSeeEvidenceInternals"]
  dAPI_015 -->|"CALLS"| dRULE_102
  dAPI_015 -->|"CALLS"| dRULE_178
  dAPI_017["API-017 · GET /api/v1/evidence/subject/:s…"]
  dAPI_017 -->|"CALLS"| dRULE_088
  dAPI_017 -->|"CALLS"| dRULE_102
  dAPI_017 -->|"CALLS"| dRULE_178
  dAPI_018["API-018 · POST /api/v1/evidence/:id/verify"]
  dAPI_018 -->|"CALLS"| dRULE_088
  dRULE_097["RULE-097 · verifyEvidence"]
  dAPI_018 -->|"CALLS"| dRULE_097
  dAPI_018 -->|"CALLS"| dSVC_049
  dAPI_019["API-019 · POST /api/v1/evidence/:id/dispu…"]
  dAPI_019 -->|"CALLS"| dRULE_088
  dRULE_098["RULE-098 · disputeEvidence"]
  dAPI_019 -->|"CALLS"| dRULE_098
  dAPI_019 -->|"CALLS"| dSVC_049
  dAPI_020["API-020 · POST /api/v1/evidence/:id/revoke"]
  dAPI_020 -->|"CALLS"| dRULE_088
  dRULE_099["RULE-099 · revokeEvidence"]
  dAPI_020 -->|"CALLS"| dRULE_099
  dAPI_020 -->|"CALLS"| dSVC_049
  dAPI_021["API-021 · GET /api/v1/evidence/:id/verify…"]
  dAPI_021 -->|"CALLS"| dRULE_088
  dRULE_103["RULE-103 · generatePublicProof"]
  dAPI_021 -->|"CALLS"| dRULE_103
  dAPI_022["API-022 · GET /api/v1/skills"]
  dF_84["F-84 · Skills Graph & Taxonomy"]
  dAPI_022 -->|"IMPLEMENTS"| dF_84
  dAPI_023["API-023 · POST /api/v1/skills"]
  dAPI_023 -->|"CALLS"| dRULE_088
  dAPI_023 -->|"CALLS"| dRULE_319
  dAPI_023 -->|"CALLS"| dSVC_049
  dAPI_024["API-024 · POST /api/v1/skills/relationshi…"]
  dAPI_024 -->|"CALLS"| dRULE_088
  dRULE_227["RULE-227 · createSkillRelationship"]
  dAPI_024 -->|"CALLS"| dRULE_227
  dAPI_024 -->|"CALLS"| dRULE_319
  dAPI_025["API-025 · GET /api/v1/skills/:id/graph"]
  dRULE_072["RULE-072 · assertCanPublishAnotherJob"]
  dAPI_025 -->|"CALLS"| dRULE_072
```

### 6. Traceability and gaps

```mermaid
flowchart LR
  F["Features"] -->|IMPLEMENTED_BY| C["Code modules"]
  C -->|TESTED_BY| T["Tests"]
  F -->|BLOCKED_BY / REQUIRES| G["Gaps and unresolved evidence"]
  T -->|VALIDATES| R["Rules and contracts"]
```

### 7. Domain maps

```mermaid
flowchart LR
  subgraph P["Project"]
    nPROJ_001["PROJ-001 · TalentSphere"]
  end
  subgraph M["Applications and modules"]
    nMOD_001["MOD-001 · apps/api"]
    nMOD_002["MOD-002 · apps/web"]
    nMOD_003["MOD-003 · apps/worker"]
    nMOD_052["MOD-052 · api/health"]
    nMOD_053["MOD-053 · api/ready"]
    nMOD_054["MOD-054 · api/feature-flags"]
    nMOD_055["MOD-055 · api/auth"]
    nMOD_056["MOD-056 · api/profile"]
    nMOD_057["MOD-057 · api/evidence"]
    nMOD_058["MOD-058 · api/skills"]
    nMOD_059["MOD-059 · api/organizations"]
    nMOD_060["MOD-060 · api/jobs"]
    nMOD_061["MOD-061 · api/job-templates"]
    nMOD_062["MOD-062 · api/salaries"]
    nMOD_063["MOD-063 · api/applications"]
    nMOD_064["MOD-064 · api/feedback"]
    nMOD_065["MOD-065 · api/candidates"]
    nMOD_066["MOD-066 · api/interviews"]
    nMOD_067["MOD-067 · api/reputation"]
    nMOD_068["MOD-068 · api/challenges"]
    nMOD_069["MOD-069 · api/ai"]
    nMOD_070["MOD-070 · api/xp"]
    nMOD_071["MOD-071 · api/courses"]
    nMOD_072["MOD-072 · api/modules"]
    nMOD_073["MOD-073 · api/lessons"]
    nMOD_074["MOD-074 · api/certificates"]
    nMOD_075["MOD-075 · api/verify"]
    nMOD_076["MOD-076 · api/threads"]
    nMOD_077["MOD-077 · api/notifications"]
    nMOD_078["MOD-078 · api/resumes"]
  end
  subgraph F["Feature hierarchy"]
    nFEAT_001["FEAT-001 · api/health"]
    nFEAT_002["FEAT-002 · api/ready"]
    nFEAT_003["FEAT-003 · api/feature-flags"]
    nFEAT_004["FEAT-004 · api/auth/register"]
    nFEAT_005["FEAT-005 · api/auth/login"]
    nFEAT_006["FEAT-006 · api/auth/password"]
    nFEAT_007["FEAT-007 · api/auth/sign-out"]
    nFEAT_008["FEAT-008 · api/auth/sign-out-others"]
    nFEAT_009["FEAT-009 · api/auth/session"]
    nFEAT_010["FEAT-010 · api/profile/me"]
    nFEAT_011["FEAT-011 · api/profile"]
    nFEAT_012["FEAT-012 · api/evidence"]
    nFEAT_013["FEAT-013 · api/evidence/mine"]
    nFEAT_014["FEAT-014 · api/evidence/subject"]
    nFEAT_015["FEAT-015 · api/evidence/verify"]
    nFEAT_016["FEAT-016 · api/evidence/dispute"]
    nFEAT_017["FEAT-017 · api/evidence/revoke"]
    nFEAT_018["FEAT-018 · api/evidence/verify-public"]
    nFEAT_019["FEAT-019 · api/skills"]
    nFEAT_020["FEAT-020 · api/skills/relationships"]
    nFEAT_021["FEAT-021 · api/skills/graph"]
    nFEAT_022["FEAT-022 · api/organizations"]
    nFEAT_023["FEAT-023 · api/organizations/mine"]
    nFEAT_024["FEAT-024 · api/organizations/jobs"]
    nFEAT_025["FEAT-025 · api/organizations/members"]
    nFEAT_026["FEAT-026 · api/jobs"]
    nFEAT_027["FEAT-027 · api/jobs/status"]
    nFEAT_028["FEAT-028 · api/job-templates"]
    nFEAT_029["FEAT-029 · api/job-templates/instantiate"]
    nFEAT_030["FEAT-030 · api/jobs/save-as-template"]
    nFEAT_031["FEAT-031 · api/salaries/reports"]
    nFEAT_032["FEAT-032 · api/salaries/benchmarks"]
    nFEAT_033["FEAT-033 · api/salaries/company"]
    nFEAT_034["FEAT-034 · api/jobs/apply"]
    nFEAT_035["FEAT-035 · api/applications/my"]
    nMIN_001["MIN-001 · Delete candidates/work-history/:id"]
    nMIN_002["MIN-002 · Delete connections/:id"]
    nMIN_003["MIN-003 · Delete job-templates/:id"]
    nMIN_004["MIN-004 · Delete jobs/:id/save"]
    nMIN_005["MIN-005 · Delete jobs/:jobId/draft"]
    nMIN_006["MIN-006 · Delete jobs/saved-searches/:id"]
    nMIN_007["MIN-007 · Delete portfolio/projects/:id"]
    nMIN_008["MIN-008 · Delete resumes/exports/:exportId"]
    nMIN_009["MIN-009 · Delete salaries/reports/:id"]
    nMIN_010["MIN-010 · Delete search/history"]
    nMIN_011["MIN-011 · Delete skills/endorsements/:id"]
    nMIN_012["MIN-012 · Read activity/events"]
    nMIN_013["MIN-013 · Read activity/scores/me"]
    nMIN_014["MIN-014 · Read activity/users/:userId/score"]
    nMIN_015["MIN-015 · Read admin/audit-logs"]
    nMIN_016["MIN-016 · Read admin/feature-flags"]
    nMIN_017["MIN-017 · Read admin/health-diagnostics"]
    nMIN_018["MIN-018 · Read admin/users"]
    nMIN_019["MIN-019 · Read ai/conversations"]
    nMIN_020["MIN-020 · Read ai/conversations/:id"]
  end
  nPROJ_001 -->|"domain"| nMOD_001
  nPROJ_001 -->|"domain"| nMOD_002
  nPROJ_001 -->|"domain"| nMOD_003
```

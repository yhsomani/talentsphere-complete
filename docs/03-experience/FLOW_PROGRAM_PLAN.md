# TalentSphere — Complete User-Flow Documentation Programme

**Status:** Active · documentation only.  
**Repository baseline:** `main` at `32c0b5efb4e8442aa648a27bdd4bb06b4fe4beda` (26 December 2026).  
**Scope:** Markdown and Mermaid documentation only. No application source, database schema/migrations, runtime configuration, test, build or deployment changes.

## 1. Product scope decision

The formal owner [Decision Register](../00-governance/DECISION_REGISTER.md) records OD-A01 approving full multi-release R1–R5 scope and OD-A02 approving a broad Indian final-year-student + startup entry wedge. Therefore:

- Flows cover the full documented target product across all 22 domains and 214 features, labelled by R0–R5.
- Release availability is not the same as public-launch approval. OD-A04/OD-A05/OD-A06 and release gates remain controlling.
- R3 supervised-minor experiences are gated, not assumed available at launch; OD-A14 and legal/safeguarding prerequisites remain unresolved.
- The separate 44-screen wedge flow set under `user-flows/` remains a **PROPOSED pilot-slice artifact**, not canonical full-product scope. Its statements excluding student, instructor, learning or social experiences conflict with OD-A01 and canonical product sources and must not be used as approved exclusions.
- No uncertain business, legal, safety, price, consent or operational decision is silently closed by a diagram.

## 2. Source-of-truth hierarchy

| Subject | Authoritative source | Rule for flows |
|---|---|---|
| Approved scope and owner decisions | [Decision Register](../00-governance/DECISION_REGISTER.md), [SSOT](../../SSOT.md) | Approved decisions override proposed drafts; unresolved decisions remain OPEN |
| Product outcomes, audiences, releases | [PRD](../01-product/PRD.md), [BRD](../01-product/BRD.md) | Show release gates and accountable actors |
| Feature IDs and release | [Feature catalogue](../01-product/FEATURE_CATALOG.md) and nine domain feature specs | Every screen/flow maps to features or states why not |
| Permissions and role decisions | [Access Control](../02-architecture/ACCESS_CONTROL.md) | Navigation never grants permission; model account/capability/role/scope/resource/consent/policy |
| Navigation | [Information architecture](INFORMATION_ARCHITECTURE.md) | Destinations must resolve to a screen, external destination or OPEN mapping |
| User journeys | [User journeys](../01-product/USER_JOURNEYS.md) | Narrative remains canonical; diagrams link back |
| Business processes | [BRD §13](../01-product/BRD.md#13-business-processes), [Business rules](../01-product/BUSINESS_RULES.md) | Show initiator, responsible/receiving actor, decisions, handoffs, notification and completion |
| Screen behaviour | Nine files under [screens/](screens/) | Screen IDs, fields, actions, states and paths stay authoritative there |
| Common UX patterns | [UX spec](UX_SPECIFICATION.md), [screen standards](SCREEN_SPECIFICATIONS.md), [accessibility](ACCESSIBILITY.md) | Reuse shared states/patterns; do not duplicate component policy |
| Risks and decisions | [Risks/Open Decisions](../05-project-management/RISKS_AND_OPEN_DECISIONS.md) and Decision Register | Use existing decision IDs |

## 3. Discovery baseline

- 22 product domains; 214 features (R0 14, R1 50, R2 51, R3 50, R4 34, R5 15).
- 405 uniquely identified first-class screen specifications across nine canonical screen files.
- 27 user journeys and 13 BRD business processes.
- 35 formal roles/capabilities: 8 personal capabilities, 17 organization roles, 10 staff roles; plus five account types and seven organization types.
- Workflow-bearing nested dialogs, drawers, tabs, wizards and confirmations remain to be independently decomposed; they are not included in 405.

See [Screen Inventory](SCREEN_INVENTORY.md), [Role Inventory](ROLE_INVENTORY.md), [27 role journeys](flows/role-based-journeys.md), [13 cross-role processes](flows/cross-role-business-processes.md), [state transition index](STATE_TRANSITION_INDEX.md), and [flow traceability matrix](FLOW_TRACEABILITY_MATRIX.md).

## 4. Execution phases and quality gates

| Phase | Work | Status | Exit evidence |
|---|---|---|---|
| 1. Documentation discovery | Inventory authorities; reconcile proposed, outdated and conflicting flow docs | **PASS — discovery baseline established** | Source hierarchy and full-scope conflict recorded |
| 2. Product and role discovery | 22 domains, 214 features, 35 roles, 27 journeys, 13 processes | **PASS — baseline inventoried** | Screen and role inventories |
| 3. Information architecture | Reconcile 405 IDs, routes, entry/exit refs, global and cross-module navigation | **DRAFTED — 405 indexed; 22 module maps; entries and exits complete (27 Dec)** | Context-switch, permission and deep-link audit remain open |
| 4. Role/user journeys | Convert 27 journeys to separate role-specific diagrams | **DRAFTED — 27 diagrams / 221 source steps** | Journey, role, release and screen association audit remains open |
| 5. Module workflows | Module-level diagrams for 22 domains and nine screen groups | **DRAFTED — 22 domain maps** | Validate every edge and external/system destination |
| 6. Individual screen flows | One interaction/decision flow per screen; decompose workflow-bearing subinterfaces | **DRAFTED — 405 screen flows** | Interaction contracts, overlay census, branch and state audit remain open |
| 7. Cross-role/state workflows | Model 13 processes, handoffs, transitions, notification and exceptions | **DRAFTED — 13 business process flows; 136 state diagrams indexed** | Actor, transition, invalid path, notification and business-rule audit remain open |
| 8. Consolidation | One authoritative home per subject; index and traceability | **DRAFTED — source hierarchy, indexes and traceability published** | Keep source-of-truth links current; route mappings resolved (UXF-001); 197 entry-declared edges to mirror (UXF-023) |
| 9. Independent criticism | Product, UX, BA, edge-case, documentation and critical-review passes | **PARTIAL — scope/authority and initial structural checks performed** | Full six-lens critique and findings/resolutions register not yet run; see [audit](DOCUMENTATION_AUDIT.md) and [open items](FLOW_OPEN_ITEMS.md) |
| 10. Final audit | ID/link/branch coverage, Mermaid syntax/render, permission and NFR consistency, scope check | **PARTIAL — documentation diff, IDs, relative links and Mermaid envelope checked** | Rendered diagrams, anchor fragments, full permission/interaction/state checks remain outstanding; see [DOCUMENTATION_AUDIT.md](DOCUMENTATION_AUDIT.md) |

## 5. Sequential specialist review method

Muse AI multi-agent orchestration is not available in this context; no separate agents are claimed. The same independent lenses are applied sequentially: (1) Product Architect—scope/release/domain/feature coverage; (2) UX Architect—IA, navigation, screen states/interactions; (3) Business Analyst—actors, rules, conditions, outcomes; (4) Edge-Case Analyst—denial, empty/loading/error, timeout, cancel, expiry, duplicate operation, dispute, appeal and recovery; (5) Documentation Architect—single source, IDs, links and traceability; (6) Critical Reviewer—unreachable screens, unlabelled branches, missing failures, cross-role gaps and invented decisions.

## 6. Diagram and interface conventions

- Preserve canonical screen IDs. Each screen diagram ID is `FLOW-<SCREEN-ID>`.
- A workflow-bearing nested interface uses `UIX-<PARENT-SCREEN-ID>-NN` only when it has an independent purpose, entry/exit, permission, action lifecycle or state.
- Rounded rectangle = start/end; rectangle = screen/action/system operation; diamond = decision; parallelogram = user input/output; document = notification/generated artifact; cylinder = conceptual state/data store.
- Each diagram shows entry and access, initial/loading/empty/error states, actions, validation, system outcomes, notifications if specified, destinations, back/cancel and session recovery where relevant.
- Missing destinations or rules are marked OPEN and linked to the existing decision/risk register; no capability is invented to fill the gap.

## 7. Completion measurement

The [coverage register](FLOW_COVERAGE_REGISTER.md) records 405 screen-flow drafts, 22 module maps, 27 journey diagrams, 13 cross-role process diagrams and 136 indexed state diagrams. It distinguishes identified, drafted, validated, rendered and approved. A generated chart is not a validated flow. No 100% claim is permitted until every required gate has verifiable evidence. The current audit outcome is PARTIAL; see [DOCUMENTATION_AUDIT.md](DOCUMENTATION_AUDIT.md).

## 8. Scope protection

Only documentation files may change in this programme. Any source code, schema, migration, configuration, test, build or deployment change is out of scope.

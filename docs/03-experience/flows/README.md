# Full-Product User-Flow Index

**Status:** Master navigation index for complete R0–R5 target scope.  
**Scope authority:** [Decision Register OD-A01/OD-A02](../../00-governance/DECISION_REGISTER.md), [PRD](../../01-product/PRD.md), [Feature Catalogue](../../01-product/FEATURE_CATALOG.md).

## Start here

- [Platform overview](platform-overview.md)
- [Role-based journeys — 27 flows](role-based-journeys.md)
- [Cross-role business processes — 13 flows](cross-role-business-processes.md)
- [State transition architecture index — 136 source diagrams](../STATE_TRANSITION_INDEX.md)
- [Flow traceability matrix](../FLOW_TRACEABILITY_MATRIX.md)
- [Navigation audit](../NAVIGATION_AUDIT.md)
- [Interaction audit](../INTERACTION_AUDIT.md)
- [Open UX-flow items](../FLOW_OPEN_ITEMS.md)
- [Final documentation audit](../DOCUMENTATION_AUDIT.md)
- [Flow programme plan](../FLOW_PROGRAM_PLAN.md)
- [Complete 405-screen inventory](../SCREEN_INVENTORY.md)
- [Role and account inventory](../ROLE_INVENTORY.md)
- [Coverage register and audit gates](../FLOW_COVERAGE_REGISTER.md)
- [Diagram and interaction-contract standards](../FLOW_STANDARDS.md)

## Product-level sources of truth

| Subject | Canonical source |
|---|---|
| Product scope, audiences and releases | [PRD](../../01-product/PRD.md) |
| Business objectives, stakeholders and 13 processes | [BRD](../../01-product/BRD.md) |
| 214 feature IDs and release allocation | [Feature catalogue](../../01-product/FEATURE_CATALOG.md) |
| 27 journeys | [User journeys](../../01-product/USER_JOURNEYS.md) |
| Roles, account states and permissions | [Access Control](../../02-architecture/ACCESS_CONTROL.md) |
| Site map, navigation, contexts and homes | [Information architecture](../INFORMATION_ARCHITECTURE.md) |
| Screen behavior and field constraints | [Nine canonical screen specifications](../screens/) |
| Risks and open decisions | [Decision register](../../00-governance/DECISION_REGISTER.md), [risks/open decisions](../../05-project-management/RISKS_AND_OPEN_DECISIONS.md) |

## Screen-level flows by domain group

| Domains | Canonical screen specs | Individual flow diagrams |
|---|---|---|
| CAM / FRL / VEN | [Screens](../screens/campus-freelance-ventures.md) | [Flows](campus-freelance-ventures.md) |
| IDN / PRO | [Screens](../screens/identity-profile.md) | [Flows](identity-profile.md) |
| JOB / REC | [Screens](../screens/jobs-recruitment.md) | [Flows](jobs-recruitment.md) |
| LRN | [Screens](../screens/learning.md) | [Flows](learning.md) |
| ORG / PAY | [Screens](../screens/organizations-commerce.md) | [Flows](organizations-commerce.md) |
| PRJ / CAR / MNT | [Screens](../screens/portfolio-career-mentorship.md) | [Flows](portfolio-career-mentorship.md) |
| SKL / ASM / CRD | [Screens](../screens/skills-assessment-credentials.md) | [Flows](skills-assessment-credentials.md) |
| SOC / MSG / COM / EVT | [Screens](../screens/social-community-events.md) | [Flows](social-community-events.md) |
| TRS / PLT | [Screens](../screens/trust-platform.md) | [Flows](trust-platform.md) |

## Journey, module and cross-role levels

- Platform overview: [platform-overview.md](platform-overview.md), derived from the canonical [Information Architecture](../INFORMATION_ARCHITECTURE.md).
- Role journeys: [27 narrative journeys](../../01-product/USER_JOURNEYS.md) and [27 draft diagrams](role-based-journeys.md); traceability maps journey feature IDs to screen IDs.
- Cross-role business processes: [BRD §13](../../01-product/BRD.md#13-business-processes) and [13 draft diagrams](cross-role-business-processes.md). Control failures and unspecified handoffs remain OPEN.
- State architecture: [136 existing state diagrams indexed](../STATE_TRANSITION_INDEX.md) in the nine feature specs and shared FRD; source diagrams remain authoritative.
- Flow links: [feature→screen→flow and journey/process crosswalk](../FLOW_TRACEABILITY_MATRIX.md).
- State and interaction contracts: relevant domain screen/feature spec, [UX spec](../UX_SPECIFICATION.md), [screen standards](../SCREEN_SPECIFICATIONS.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md).

## Legacy proposed wedge flow set

[Batch 1/2 files](../user-flows/README.md) remain preserved as a proposed pilot-slice draft. They are not authoritative for full-product scope, full role taxonomy or R1–R5 screen coverage. Do not carry exclusions into canonical product scope without an approved Decision Register entry.

# Full-Product User-Flow Index

**Status:** Master navigation index for complete R0–R5 target scope.  
**Scope authority:** [Decision Register OD-A01/OD-A02](../../00-governance/DECISION_REGISTER.md), [PRD](../../01-product/PRD.md), [Feature Catalogue](../../01-product/FEATURE_CATALOG.md).

## Start here

- [Platform overview](platform-overview.md)
- [Role-based journeys — 27 flows](role-based-journeys.md)
- [Cross-role business processes — 13 flows](cross-role-business-processes.md)
- [State transition architecture index — 136 source diagrams](../STATE_AND_RECOVERY_AUDIT_REGISTER.md#8-state-transition-index)
- [Flow traceability matrix](../FLOW_TRACEABILITY_MATRIX.md)
- [Open UX-flow items](../FLOW_COVERAGE_REGISTER.md#7-flow-open-items)
- [Complete 405-screen inventory](../SCREEN_INVENTORY.md)
- [Coverage register and audit gates](../FLOW_COVERAGE_REGISTER.md)
- [Navigation row and destination tags](../SCREEN_SPECIFICATIONS.md#7-navigation-row-of-every-screen)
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
| Screen behavior and field constraints | [Nine canonical screen specifications](../../features/README.md) |
| Risks and open decisions | [Decision register](../../00-governance/DECISION_REGISTER.md), [risks/open decisions](../../05-project-management/RISKS_AND_OPEN_DECISIONS.md) |

## Screen-level flows by domain group

| Domains | Canonical screen specs | Individual flow diagrams |
|---|---|---|
| CAM / FRL / VEN | [Screens](../../features/campus-freelance-ventures/SCREENS.md) | [Flows](../../features/campus-freelance-ventures/FLOWS.md) |
| IDN / PRO | [Screens](../../features/identity-profile/SCREENS.md) | [Flows](../../features/identity-profile/FLOWS.md) |
| JOB / REC | [Screens](../../features/jobs-recruitment/SCREENS.md) | [Flows](../../features/jobs-recruitment/FLOWS.md) |
| LRN | [Screens](../../features/learning/SCREENS.md) | [Flows](../../features/learning/FLOWS.md) |
| ORG / PAY | [Screens](../../features/organizations-commerce/SCREENS.md) | [Flows](../../features/organizations-commerce/FLOWS.md) |
| PRJ / CAR / MNT | [Screens](../../features/portfolio-career-mentorship/SCREENS.md) | [Flows](../../features/portfolio-career-mentorship/FLOWS.md) |
| SKL / ASM / CRD | [Screens](../../features/skills-assessment-credentials/SCREENS.md) | [Flows](../../features/skills-assessment-credentials/FLOWS.md) |
| SOC / MSG / COM / EVT | [Screens](../../features/social-community-events/SCREENS.md) | [Flows](../../features/social-community-events/FLOWS.md) |
| TRS / PLT | [Screens](../../features/trust-platform/SCREENS.md) | [Flows](../../features/trust-platform/FLOWS.md) |

## Journey, module and cross-role levels

- Platform overview: [platform-overview.md](platform-overview.md), derived from the canonical [Information Architecture](../INFORMATION_ARCHITECTURE.md).
- Role journeys: [27 narrative journeys](../../01-product/USER_JOURNEYS.md) and [27 draft diagrams](role-based-journeys.md); traceability maps journey feature IDs to screen IDs.
- Cross-role business processes: [BRD §13](../../01-product/BRD.md#13-business-processes) and [13 draft diagrams](cross-role-business-processes.md). Control failures and unspecified handoffs remain OPEN.
- State architecture: [136 existing state diagrams indexed](../STATE_AND_RECOVERY_AUDIT_REGISTER.md#8-state-transition-index) in the nine feature specs and shared FRD; source diagrams remain authoritative.
- Flow links: [feature→screen→flow and journey/process crosswalk](../FLOW_TRACEABILITY_MATRIX.md).
- State and interaction contracts: relevant domain screen/feature spec, [UX spec](../UX_SPECIFICATION.md), [screen standards](../SCREEN_SPECIFICATIONS.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md).

# TalentSphere — Role and Account Inventory

**Status:** Canonical-role discovery index · 26 December 2026.  
**Authority:** [Access Control](../02-architecture/ACCESS_CONTROL.md) owns permissions, scope, grants, delegation, separation of duties and lifecycle. This document is a navigation index, not a second permission matrix.

## Account types and access states

| Account type | Meaning | Main lifecycle constraint |
|---|---|---|
| Visitor | Not signed in | Public pages, credential check, registration, report |
| Adult | 18+ | Personal base permission set plus approved capabilities |
| Supervised minor | 13–17, R3 only, active guardian consent | Reduced base set and safeguarding gates |
| Restricted account | Under sanction | Own-data access, export, appeal, support and obligations; other writes refused |
| Account in deletion | Deletion requested | Cooling-off cancellation and export only, per policy |

People under 13 are not accepted. Under-18 access is not accepted before R3; R3 access remains gated by legal, guardian-consent, safeguarding and independent-review decisions. See [Access Control §3.1](../02-architecture/ACCESS_CONTROL.md#31-account-types), [PRD](../01-product/PRD.md) and OD-A14.

## Personal capabilities (personal-context roles)

| Role | Purpose | Scope / lifecycle source |
|---|---|---|
| `learner` | Learn and prove skills | Automatic at registration; progress retained until erasure |
| `candidate` | Find work | Automatic for adults; restrictions apply for sanction or confirmed abuse |
| `instructor` | Teach | Application and content review; seller identity check for selling |
| `mentor` | Guide | Evidence, terms and identity review; safeguarding check for minors |
| `freelancer` | Sell services | R5 capability; identity and seller approval |
| `creator` | Publish to an audience | Adult self-activation; content-conduct suspension |
| `founder` | Form a venture | R5 self-activation; claims remain unverified unless supported |
| `guardian` | Protect a minor | Adult invitation and link verification; ends at age 18 or withdrawal |

## Organization roles

| Role | Code | Primary purpose | Scope |
|---|---|---|---|
| `org_owner` | OW | Accountable owner | org |
| `org_admin` | AD | Workspace operations | org |
| `recruiter` | RC | Hiring operations | job, unit or org |
| `hiring_manager` | HM | Hiring need and decision | job or unit |
| `interviewer` | IV | Independent interview feedback | assigned job/interviews |
| `agency_recruiter` | AG | Recruiting for clients | client |
| `billing_manager` | BM | Billing and invoices | org |
| `learning_admin` | LA | Organization learning | unit or org |
| `people_admin` | PA | Workforce records and mobility | unit or org |
| `institution_admin` | IA | Academic records | unit or org |
| `placement_officer` | PO | Placement operations | batch, unit or org |
| `faculty` | FA | Teaching and assessment | course, cohort or batch |
| `content_author` | CA | Course and test content | course or assigned items |
| `community_manager` | CM | Community operations | community record |
| `event_organizer` | EO | Events and judging setup | event record or org |
| `analyst` | AN | Aggregated group analytics | unit or org |
| `member` | MB | Organization member | self |

## Staff roles

| Role | Code | Primary purpose |
|---|---|---|
| `staff_support` | SH | Support and basic account help |
| `staff_moderator` | SM | Content moderation and case decisions |
| `staff_trust_analyst` | ST | Abuse/safeguarding risk analysis |
| `staff_content_reviewer` | SC | Course, exam, taxonomy and help quality |
| `staff_verification` | SV | People, organization and claim verification |
| `staff_finance` | SF | Refunds, payouts, reconciliation, tax and pricing |
| `staff_privacy` | SP | Data rights, legal holds and grievances |
| `staff_platform_admin` | SA | Platform configuration with separation of duties |
| `staff_security` | SS | Security events, session revocation and incident response |
| `staff_auditor` | SR | Independent read-only audit |

**Formal role count:** 8 personal capabilities + 17 organization roles + 10 staff roles = **35**. Account types are separate from roles.

## Organization types

Company/startup; recruitment agency; educational institution; training provider; community/professional body; incubator; and public/non-profit body. Organization type shapes the available context and constraints; it does not by itself grant a user permission.

## Automated and external actors

Non-human actors must appear in system flows but are not person roles: scheduled/background work, notification delivery, payment provider, identity/verification provider, calendar/video integration, external credential issuer/source, and connected app/API clients. Authority is constrained by the relevant domain contracts and [Access Control §16](../02-architecture/ACCESS_CONTROL.md#16-service-and-partner-clients).

## Journey coverage

The 27 canonical user journeys are in [USER_JOURNEYS.md](../01-product/USER_JOURNEYS.md). Keep journey names and audience descriptions there. This index does not invent a one-to-one mapping between personas and permission roles.

## Screen linkage

Every screen's access wording and feature mapping is indexed in the [complete screen inventory](SCREEN_INVENTORY.md). Permission decisions remain in [ACCESS_CONTROL.md](../02-architecture/ACCESS_CONTROL.md); do not infer role grants from navigation.

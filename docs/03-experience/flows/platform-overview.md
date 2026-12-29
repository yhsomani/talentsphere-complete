# Platform-Level User Flow — TalentSphere

**Status:** DRAFT platform overview, derived from the canonical information architecture · documentation-only.  
**Authority:** [Information Architecture §2](../INFORMATION_ARCHITECTURE.md#2-site-map), [PRD](../../01-product/PRD.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md). The Information Architecture remains authoritative for destinations, contexts and navigation; this file is a flow-level visualization and cross-reference.

## Experience-level overview

```mermaid
flowchart TD
  START([Open TalentSphere]) --> ENTRY{Signed in?}
  ENTRY -->|No| PUBLIC["Public pages: role, jobs, courses, organizations, events, help, credential check"]
  PUBLIC --> CHOICE{What does the visitor do?}
  CHOICE -->|Join| JOIN["Identity: registration and contact confirmation"]
  CHOICE -->|Sign in| LOGIN["Identity: sign in and session"]
  CHOICE -->|Accept invitation| INVITE["Invitation acceptance and organization context"]
  CHOICE -->|Read public content| PUBLIC
  CHOICE -->|Credential verification| VERIFY["Public credential check"]
  JOIN --> ELIGIBLE{Age, region and account policy permit access?}
  ELIGIBLE -->|No| SAFE["Safe refusal / public information / support"]
  ELIGIBLE -->|Yes| CONTACT["Contact verification and required consent gates"]
  CONTACT --> GUARD{Aged 13 to 17 and guardian agreement needed?}
  GUARD -->|No| HOME
  GUARD -->|Yes| WAIT["Waiting for guardian (IDN-S19): nothing except this process is available"]
  WAIT --> AGREE{Guardian proves adulthood and agrees?}
  AGREE -->|Yes| HOME
  AGREE -->|No| SAFE
  LOGIN --> AUTH{Credentials and required step-up valid?}
  AUTH -->|No| RECOVER["Recovery, locked or expired-session path"]
  RECOVER --> LOGIN
  AUTH -->|Yes| HOME["Resolve active account, capability and permitted context"]
  INVITE --> INVACC{Invitation valid and unexpired?}
  INVACC -->|No| SAFE
  INVACC -->|Yes| INVSIGN{Signed in with the invited address?}
  INVSIGN -->|No account| JOIN
  INVSIGN -->|Not signed in| LOGIN
  INVSIGN -->|Yes, and accepts| HOME
  HOME --> CONTEXT{Choose or continue one active context}
  CONTEXT --> PERSONAL["Personal context: Home / Learn / Work / Network / Me"]
  CONTEXT --> PROFESSIONAL["Professional space: Teach / Mentor / Freelance / Create / Ventures / Guardian"]
  CONTEXT --> ORG["Organization context: company / institution / agency / training provider / body / incubator"]
  CONTEXT --> STAFF["Staff console on separate staff host"]
  PERSONAL --> DOMAINS["Personal modules: IDN, PRO, SKL, ASM, CRD, LRN, SOC, MSG, COM, EVT, JOB, CAR, PRJ, MNT, CAM, PAY, TRS, PLT"]
  PROFESSIONAL --> SELLER["Capability-specific modules and own-resource scope"]
  ORG --> ORGMOD["Organization modules: ORG, JOB, REC, LRN, ASM, CRD, PAY, SOC, COM, EVT, CAM, PLT"]
  STAFF --> STAFFMOD["Least-privilege staff modules: TRS, verification, content review, finance, privacy, security, audit, platform operations"]
  DOMAINS --> CROSS["Cross-module object links: person / skill / evidence / course / job / organization / credential / event"]
  SELLER --> CROSS
  ORGMOD --> CROSS
  STAFFMOD --> CASE["Purpose-bound case, verification or operations work"]
  CROSS --> SHARED["Shared surfaces: notifications, search, command menu, messages, files, privacy, settings, help, consent"]
  CASE --> SHARED
  SHARED --> ACCESS{Permission, scope, ownership, consent and policy still valid?}
  ACCESS -->|No| DENIED["Permission denied / not found / support / appeal"]
  ACCESS -->|Yes| ACT["Complete an authorized action; record the outcome"]
  ACT --> NEXT{Continue in this context?}
  NEXT -->|Yes| CONTEXT
  NEXT -->|Switch context| CONTEXT
  NEXT -->|Sign out| LOGOUT["End session and return to public pages"]
  DENIED --> CONTEXT
```

## Context and navigation map (canonical IA diagram)

The following map is copied from the canonical Information Architecture site map in §2.1. It is the source for the context hierarchy, including the separate staff host.

```mermaid
flowchart TB
  Root["TalentSphere"]
  Root --> Public["Public pages"]
  Root --> Entry["Join, sign in, recover"]
  Root --> Personal["Personal context"]
  Root --> Prof["Professional spaces: teach, mentor, freelance, create, ventures, guardian"]
  Root --> Org["Organization contexts"]
  Root --> Staff["Staff console, separate host"]
  Public --> Entry
  Entry --> Personal
  Personal <-->|"context switcher"| Prof
  Personal <-->|"context switcher"| Org
  Org --> Company["Company"]
  Org --> Inst["Institution"]
  Org --> Agency["Agency"]
  Org --> Trainer["Training provider"]
  Org --> Body["Community or professional body"]
```

## Primary personal navigation (canonical IA §2.3)

```mermaid
flowchart LR
  Home["Home"] --> Today["Today"]
  Home --> Plan["Plan: goal, gaps, plan"]
  Learn["Learn"] --> MyL["My learning"]
  Learn --> Prac["Practice"]
  Learn --> Tests["Tests"]
  Learn --> Cat["Courses and paths"]
  Work["Work"] --> Jobs["Jobs"]
  Work --> Apps["Applications"]
  Work --> Offers["Offers"]
  Work --> Campus["Campus"]
  Network["Network"] --> Feed["Feed"]
  Network --> Conn["People"]
  Network --> Comm["Communities"]
  Network --> Ev["Events"]
  Network --> Ment["Mentors"]
  Me["Me"] --> Prof["Profile"]
  Me --> Skills["Skills and evidence"]
  Me --> Wallet["Credentials"]
  Me --> Proj["Projects"]
  Me --> Res["Résumés"]
```

## Shared navigation and object graph

- The context switcher changes the active context explicitly; the page displays which person/organization and role is active. Permissions do not union across contexts.
- Shared surfaces (search, messages, notifications, privacy, settings, help, file/media) remain cross-cutting and must enforce the target resource's scope and consent.
- Skill, role, course, job, evidence, person, organization, credential, project, event, community and mentor pages link through the canonical object graph in [Information Architecture §8](../INFORMATION_ARCHITECTURE.md#8-links-between-objects).
- Public visibility does not imply private contact, message, member directory or candidate-record access.
- Release and feature availability are evaluated independently of navigation: a route may be designed for a later release and remain unavailable until its release gate passes.

## Role-specific destinations

The canonical role/capability/organization model is in [Access Control](../../02-architecture/ACCESS_CONTROL.md). The 27 narrative journeys and their role-based diagram drafts are in [role-based-journeys.md](role-based-journeys.md).

## Exceptions and recovery

- Authentication/session recovery returns through IDN identity, not by replaying sensitive pending operations automatically.
- Permission denied and not-found handling must preserve resource confidentiality.
- Expired invitations, revoked consent, changed membership, restricted accounts and expired grants must cause the current action to be re-evaluated.
- Provider/system failures must not be rendered as successful payment, submission, verification, moderation, publication or notification delivery.
- Detailed workflow and state-specific paths remain with the relevant screen and feature specification.

## Open validation items

This overview is not yet validated. Verify direct/public access, all context switches, per-role landing destinations, session expiration, invitation expiry, context revocation, feature/release gates, staff host separation, and all cross-domain object links. A full exact route-to-screen index remains the companion to this diagram.

# Screen Flows — Organizations and Commerce (ORG / PAY)

**Status:** DRAFT · 42 source-derived screen diagrams · documentation-only.  
**Authority:** [Canonical screens](../screens/organizations-commerce.md), [organization and commerce features](../../01-product/features/organizations-commerce.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Business Rules](../../01-product/BUSINESS_RULES.md).  
**Validation:** Draft visualization only. Organization lifecycle, member grants, billing, payment authorization, refunds, seller verification, tax and month-end close require state/financial control audits before validation.

## Module maps

### ORG

```mermaid
flowchart TD
 ORG_S01["ORG-S01 Create organization"]
 ORG_S02["ORG-S02 Set-up and overview"]
 ORG_S03["ORG-S03 Members and invitations"]
 ORG_S04["ORG-S04 Answer an invitation"]
 ORG_S05["ORG-S05 Member"]
 ORG_S06["ORG-S06 Units"]
 ORG_S07["ORG-S07 Settings and policies"]
 ORG_S08["ORG-S08 Verification"]
 ORG_S09["ORG-S09 Staff verification"]
 ORG_S10["ORG-S10 Public organization page"]
 ORG_S11["ORG-S11 Page editor"]
 ORG_S12["ORG-S12 Programmes and batches"]
 ORG_S13["ORG-S13 Students"]
 ORG_S14["ORG-S14 Import"]
 ORG_S15["ORG-S15 My student record"]
 ORG_S16["ORG-S16 Assign training"]
 ORG_S17["ORG-S17 Training report"]
 ORG_S18["ORG-S18 My assigned training"]
 ORG_S19["ORG-S19 Workforce"]
 ORG_S20["ORG-S20 Share my skills"]
 ORG_S21["ORG-S21 Internal opportunities"]
 ORG_S22["ORG-S22 Manage mobility and succession"]
 ORG_S23["ORG-S23 Insights"]
 ORG_S01 --> ORG_S02
 ORG_S03 --> ORG_S05
 ORG_S04 --> ORG_S02
 ORG_S06 --> ORG_S03
 ORG_S07 --> ORG_S08
 ORG_S08 --> ORG_S02
 ORG_S11 --> ORG_S10
 ORG_S12 --> ORG_S13
 ORG_S12 --> ORG_S14
 ORG_S13 --> ORG_S14
 ORG_S14 --> ORG_S13
 ORG_S16 --> ORG_S17
 ORG_S16 --> PAY_S07
 ORG_S19 --> ORG_S14
 ORG_S19 --> ORG_S22
```

### PAY

```mermaid
flowchart TD
 PAY_S01["PAY-S01 Plans"]
 PAY_S02["PAY-S02 Checkout"]
 PAY_S03["PAY-S03 Payment result"]
 PAY_S04["PAY-S04 Orders and documents"]
 PAY_S05["PAY-S05 Ask for a refund"]
 PAY_S06["PAY-S06 My plan"]
 PAY_S07["PAY-S07 Organization billing"]
 PAY_S08["PAY-S08 Buy on account and invoices"]
 PAY_S09["PAY-S09 Billing and tax details"]
 PAY_S10["PAY-S10 Start selling"]
 PAY_S11["PAY-S11 Earnings and payouts"]
 PAY_S12["PAY-S12 Codes"]
 PAY_S13["PAY-S13 Protected payment"]
 PAY_S14["PAY-S14 Catalogue"]
 PAY_S15["PAY-S15 Discounts and grants"]
 PAY_S16["PAY-S16 Refunds and disputes"]
 PAY_S17["PAY-S17 Sellers and payouts"]
 PAY_S18["PAY-S18 Books and month end"]
 PAY_S19["PAY-S19 Tax and documents"]
 PAY_S01 --> PAY_S02
 PAY_S01 --> PAY_S06
 PAY_S02 --> PAY_S03
 PAY_S03 --> PAY_S04
 PAY_S04 --> PAY_S05
 PAY_S05 --> PAY_S04
 PAY_S06 --> PAY_S01
 PAY_S06 --> PAY_S02
 PAY_S07 --> PAY_S02
 PAY_S07 --> PAY_S08
 PAY_S07 --> PAY_S09
 PAY_S08 --> PAY_S02
 PAY_S10 --> PAY_S09
 PAY_S10 --> PAY_S11
 PAY_S11 --> PAY_S10
 PAY_S11 --> PAY_S12
 PAY_S12 --> PAY_S02
 PAY_S13 --> PAY_S02
 PAY_S16 --> PAY_S18
 PAY_S19 --> PAY_S18
```

## Individual screen flows

### FLOW-ORG-S01 — ORG-S01: Create organization

**Source:** [ORG-S01 specification](../screens/organizations-commerce.md#org-s01-create-organization)  
**Purpose:** Open a private workspace  
**Access:** Adult with verified email and second factor; others are taken there first and return  
**Entry/navigation:** Context switcher, employer and institution pages / ORG-S02  
**Route:** /organizations/new · **Features:** ORG-F01 · **Actions:** Create: ORG-P01; ask to join: ORG-P12  
**Fields:** 6 · **Validation:** Field constraints in source.  
**States:** Success: ORG-S02 with 'Only your team can see this until you verify and publish'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Context switcher, employer and institution pages / ORG-S02"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S01 — Create organization"]
 H --> I["User interaction: Create: ORG-P01; ask to join: ORG-P12"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Success: ORG-S02 with 'Only your team can see this until you verify and publish'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S01; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S02 — ORG-S02: Set-up and overview

**Source:** [ORG-S02 specification](../screens/organizations-commerce.md#org-s02-set-up-and-overview)  
**Purpose:** Show what is left to set up and the state of the organization  
**Access:** All members; actions by permission  
**Entry/navigation:** Sign-in, switcher / every ORG screen  
**Route:** o/home (block on the organization home), closing at o/settings?section=close · **Features:** ORG-F01 · **Actions:** ORG-P02, ORG-P03, ORG-P05, ORG-P06  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Unverified: 'Verify {name} to publish jobs and issue certificates'. Closing: '{name} closes on {date}. Cancel closing'. Blocked: 'You can't close yet: 2 unpaid invoices, 1 open offer', each with a link Undecided applications, accepted offers not yet started, paid learners, booked sessions, open refunds and a seller balance also block.

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Sign-in, switcher / every ORG screen"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S02 — Set-up and overview"]
 H --> I["User interaction: ORG-P02, ORG-P03, ORG-P05, ORG-P06"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Confirm source-defined outcome: Unverified: 'Verify {name} to publish jobs and issue certificates'. Closing: '{name} closes on {date}. Cancel closing'. Blocked: 'You can't "]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S02; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S03 — ORG-S03: Members and invitations

**Source:** [ORG-S03 specification](../screens/organizations-commerce.md#org-s03-members-and-invitations)  
**Purpose:** See who has access and invite people  
**Access:** organizations.member.read; invite needs organizations.member.invite  
**Entry/navigation:** People menu / ORG-S05  
**Route:** o/members, o/members?tab=invitations · **Features:** ORG-F02 · **Actions:** ORG-P07, ORG-P12, ORG-P13, ORG-P14, ORG-P15, ORG-P19  
**Fields:** 5 · **Validation:** Field constraints in source.  
**States:** Empty: 'Only you are here. Invite the people you hire or teach with.' After sending: '97 invited, 3 not sent' with the reasons and 'Correct these 3'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: People menu / ORG-S05"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S03 — Members and invitations"]
 H --> I["User interaction: ORG-P07, ORG-P12, ORG-P13, ORG-P14, ORG-P15, ORG-P19"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'Only you are here. Invite the people you hire or teach with.' After sending: '97 invited, 3 not sent' with the reasons and 'Correct "]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S05"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S03; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S04 — ORG-S04: Answer an invitation

**Source:** [ORG-S04 specification](../screens/organizations-commerce.md#org-s04-answer-an-invitation)  
**Purpose:** Decide with full knowledge  
**Access:** Anyone with the link; accepting needs sign-in with the invited address  
**Entry/navigation:** Email / sign-in or join, then ORG-S02  
**Route:** /invitations, with the secret after # so that servers and logs do not receive it · **Features:** ORG-F02 · **Actions:** ORG-P16, ORG-P17, ORG-P18  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Other address: 'This was sent to a…@example.com. Add that address to your account to accept.' Expired: 'This invitation has expired. Ask {name} for a new one.' Used: 'This invitation was already used.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Email / sign-in or join, then ORG-S02"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S04 — Answer an invitation"]
 H --> I["User interaction: ORG-P16, ORG-P17, ORG-P18"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Confirm source-defined outcome: Other address: 'This was sent to a…@example.com. Add that address to your account to accept.' Expired: 'This invitation has expired. Ask {na"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S04; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S05 — ORG-S05: Member

**Source:** [ORG-S05 specification](../screens/organizations-commerce.md#org-s05-member)  
**Purpose:** Change or end one person's access; own page for leaving  
**Access:** organizations.member.read; each action by its permission; own record: the member  
**Entry/navigation:** ORG-S03 / IDN-S12 for grants in detail  
**Route:** o/members/{membershipId} · **Features:** ORG-F02 · **Actions:** ORG-P08, ORG-P09, ORG-P10, ORG-P11  
**Fields:** 7 · **Validation:** Field constraints in source.  
**States:** Last owner: 'You are the only owner. Make someone else an owner first.' Removed: '{name} no longer has access. 3 interviews moved to {other}'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ORG-S03 / IDN-S12 for grants in detail"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S05 — Member"]
 H --> I["User interaction: ORG-P08, ORG-P09, ORG-P10, ORG-P11"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Last owner: 'You are the only owner. Make someone else an owner first.' Removed: '{name} no longer has access. 3 interviews moved to {other}"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: IDN-S12"]
 H --> P["Back/cancel: ORG-S03"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S05; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S06 — ORG-S06: Units

**Source:** [ORG-S06 specification](../screens/organizations-commerce.md#org-s06-units)  
**Purpose:** Build and change the structure  
**Access:** organizations.unit.manage; reading with organizations.settings.read  
**Entry/navigation:** People menu / ORG-S03 filtered by unit  
**Route:** o/units · **Features:** ORG-F03 · **Actions:** ORG-P20, ORG-P21, ORG-P22, ORG-P23  
**Fields:** 5 · **Validation:** Field constraints in source.  
**States:** Empty: 'You have one unit. Add campuses, departments or teams when people should see only their part.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: People menu / ORG-S03 filtered by unit"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S06 — Units"]
 H --> I["User interaction: ORG-P20, ORG-P21, ORG-P22, ORG-P23"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'You have one unit. Add campuses, departments or teams when people should see only their part.'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S03"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S06; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S07 — ORG-S07: Settings and policies

**Source:** [ORG-S07 specification](../screens/organizations-commerce.md#org-s07-settings-and-policies)  
**Purpose:** Set rules once  
**Access:** organizations.settings.read; changes by organizations.settings.manage or organizations.policy.manage with PAT-16  
**Entry/navigation:** Manage menu / ORG-S08, connections  
**Route:** o/settings, o/settings?section={group} · **Features:** ORG-F04 · **Actions:** ORG-P04, ORG-P24, ORG-P25, ORG-P26, ORG-P27  
**Fields:** 18 · **Validation:** Field constraints in source.  
**States:** Before saving: '12 people will have 7 days to add a second factor.' Too loose: 'TalentSphere needs at least 10 people in a group report. You can raise this, not lower it.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Manage menu / ORG-S08, connections"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S07 — Settings and policies"]
 H --> I["User interaction: ORG-P04, ORG-P24, ORG-P25, ORG-P26, ORG-P27"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Before saving: '12 people will have 7 days to add a second factor.' Too loose: 'TalentSphere needs at least 10 people in a group report. You"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S08"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S07; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S08 — ORG-S08: Verification

**Source:** [ORG-S08 specification](../screens/organizations-commerce.md#org-s08-verification)  
**Purpose:** Prove the organization  
**Access:** organizations.verification.submit, sending with PAT-16  
**Entry/navigation:** Set-up list, reminders, blocked actions / ORG-S02  
**Route:** o/settings/verification · **Features:** ORG-F05 · **Actions:** ORG-P28, ORG-P29, ORG-P30  
**Fields:** 8 · **Validation:** Field constraints in source.  
**States:** Waiting: 'We answer within 3 working days, by {date}.' Question: 'We need one more thing: {question}. Answer by {date}.' Rejected: reason, 'Correct and send again', 'Appeal'. Lapsed: 'Verification has lapsed. Current candidates can go on; new posts a

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Set-up list, reminders, blocked actions / ORG-S02"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S08 — Verification"]
 H --> I["User interaction: ORG-P28, ORG-P29, ORG-P30"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Waiting: 'We answer within 3 working days, by {date}.' Question: 'We need one more thing: {question}. Answer by {date}.' Rejected: reason, '"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S08; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S09 — ORG-S09: Staff verification

**Source:** [ORG-S09 specification](../screens/organizations-commerce.md#org-s09-staff-verification)  
**Purpose:** Decide from evidence, consistently  
**Access:** organizations.verification.decide; not possible with a tie to the organization  
**Entry/navigation:** Staff home / next case  
**Route:** staff /verifications?kind=organization, /verifications/{id} · **Features:** ORG-F05 · **Actions:** ORG-P31, ORG-P32  
**Fields:** 5 · **Validation:** Approve stays disabled, with the reason beside it, until one official and one authority check have passed  
**States:** Empty: 'No organization is waiting.' Conflict: '{name} decided this at {time}'. High risk: 'Sent to a second reviewer'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Staff home / next case"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S09 — Staff verification"]
 H --> I["User interaction: ORG-P31, ORG-P32"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'No organization is waiting.' Conflict: '{name} decided this at {time}'. High risk: 'Sent to a second reviewer'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S09; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S10 — ORG-S10: Public organization page

**Source:** [ORG-S10 specification](../screens/organizations-commerce.md#org-s10-public-organization-page)  
**Purpose:** Judge the organization  
**Access:** Everyone; unverified pages by direct link only  
**Entry/navigation:** Jobs, credentials, search / job, course, event, person pages  
**Route:** /organizations/{orgHandle} · **Features:** ORG-F06 · **Actions:** ORG-P33  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Not verified: 'TalentSphere has not verified this organization.' Restricted: 'This page is not available at the moment.' No jobs: 'No open jobs now. Get an alert when there is one.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Jobs, credentials, search / job, course, event, person pages"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S10 — Public organization page"]
 H --> I["User interaction: ORG-P33"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Confirm source-defined outcome: Not verified: 'TalentSphere has not verified this organization.' Restricted: 'This page is not available at the moment.' No jobs: 'No open j"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S10; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S11 — ORG-S11: Page editor

**Source:** [ORG-S11 specification](../screens/organizations-commerce.md#org-s11-page-editor)  
**Purpose:** Write, preview and publish  
**Access:** organizations.page.manage  
**Entry/navigation:** Presence menu / ORG-S10  
**Route:** o/page · **Features:** ORG-F06 · **Actions:** ORG-P34, ORG-P35  
**Fields:** 6 · **Validation:** Field constraints in source.  
**States:** Empty: 'Say what you do and what it is like to work or study here.' Not ready: 'Add a text alternative to 2 pictures before publishing', with links

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Presence menu / ORG-S10"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S11 — Page editor"]
 H --> I["User interaction: ORG-P34, ORG-P35"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'Say what you do and what it is like to work or study here.' Not ready: 'Add a text alternative to 2 pictures before publishing', wit"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S10"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S11; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S12 — ORG-S12: Programmes and batches

**Source:** [ORG-S12 specification](../screens/organizations-commerce.md#org-s12-programmes-and-batches)  
**Purpose:** Keep programmes, intakes and faculty  
**Access:** organizations.student.read; changes organizations.program.manage  
**Entry/navigation:** People menu / ORG-S13, ORG-S14  
**Route:** o/academics, o/academics/{programId} · **Features:** ORG-F07 · **Actions:** ORG-P36, ORG-P37, ORG-P38, ORG-P39, ORG-P40, ORG-P41, ORG-P45  
**Fields:** 11 · **Validation:** Field constraints in source.  
**States:** Empty: 'Add your first programme, for example B.Sc. Computer Science.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: People menu / ORG-S13, ORG-S14"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S12 — Programmes and batches"]
 H --> I["User interaction: ORG-P36, ORG-P37, ORG-P38, ORG-P39, ORG-P40, ORG-P41, ORG-P45"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'Add your first programme, for example B.Sc. Computer Science.'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S13, ORG-S14"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S12; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S13 — ORG-S13: Students

**Source:** [ORG-S13 specification](../screens/organizations-commerce.md#org-s13-students)  
**Purpose:** Find and correct records, change status, answer disputes  
**Access:** organizations.student.read in scope; changes organizations.student.manage  
**Entry/navigation:** ORG-S12 / ORG-S14, CAM screens  
**Route:** o/students, o/students/{id} · **Features:** ORG-F07 · **Actions:** ORG-P42, ORG-P43, ORG-P44, ORG-P45  
**Fields:** 11 · **Validation:** Field constraints in source.  
**States:** Empty: 'Import a list or add one student.' Graduating: '42 students graduate on {date}. Campus drives and sponsored seats end. Their accounts and certificates stay theirs.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ORG-S12 / ORG-S14, CAM screens"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S13 — Students"]
 H --> I["User interaction: ORG-P42, ORG-P43, ORG-P44, ORG-P45"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'Import a list or add one student.' Graduating: '42 students graduate on {date}. Campus drives and sponsored seats end. Their account"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S14"]
 H --> P["Back/cancel: ORG-S12"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S13; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S14 — ORG-S14: Import

**Source:** [ORG-S14 specification](../screens/organizations-commerce.md#org-s14-import)  
**Purpose:** Load many records without surprises  
**Access:** organizations.student.import or organizations.workforce.manage, PAT-16 at the start  
**Entry/navigation:** ORG-S13, ORG-S19 / ORG-S13  
**Route:** o/students/import, o/students/import/{importId}; the same screen at o/workforce/import · **Features:** ORG-F07, ORG-F09 · **Actions:** ORG-P46, ORG-P47, ORG-P48, ORG-P49, ORG-P50  
**Fields:** 7 · **Validation:** Field constraints in source.  
**States:** Check done: '480 ready, 20 with errors. Nothing has been saved yet.' Result: '480 saved. You can undo this until {time}.' Undo: '478 restored. 2 were changed later and stay as they are', with the 2 listed. Failed: 'Nothing was saved. Try again.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ORG-S13, ORG-S19 / ORG-S13"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S14 — Import"]
 H --> I["User interaction: ORG-P46, ORG-P47, ORG-P48, ORG-P49, ORG-P50"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Check done: '480 ready, 20 with errors. Nothing has been saved yet.' Result: '480 saved. You can undo this until {time}.' Undo: '478 restore"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S13"]
 H --> P["Back/cancel: ORG-S13, ORG-S19"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S14; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S15 — ORG-S15: My student record

**Source:** [ORG-S15 specification](../screens/organizations-commerce.md#org-s15-my-student-record)  
**Purpose:** See, accept, dispute or end the link with an institution  
**Access:** The person  
**Entry/navigation:** Invitation, profile / CAM-F06 workspace  
**Route:** /settings/data?section=institutions · **Features:** ORG-F07 · **Actions:** ORG-P51, ORG-P52  
**Fields:** 2 · **Validation:** Field constraints in source.  
**States:** Empty: 'No institution has a record linked to you.' After graduation: '{name} no longer sees changes in your profile. Your certificates stay yours.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Invitation, profile / CAM-F06 workspace"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S15 — My student record"]
 H --> I["User interaction: ORG-P51, ORG-P52"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'No institution has a record linked to you.' After graduation: '{name} no longer sees changes in your profile. Your certificates stay"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S15; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S16 — ORG-S16: Assign training

**Source:** [ORG-S16 specification](../screens/organizations-commerce.md#org-s16-assign-training)  
**Purpose:** Give learning to people  
**Access:** organizations.training.assign  
**Entry/navigation:** Learning menu, course page / ORG-S17, PAY-S07 for seats  
**Route:** o/training, o/training/new, o/training/{id} · **Features:** ORG-F08 · **Actions:** ORG-P53, ORG-P54, ORG-P55  
**Fields:** 9 · **Validation:** Field constraints in source.  
**States:** Empty: 'Assign a course or path to a team and see who has finished.' Shortage: 'You need 14 more seats. Remove people, add seats, or start with those who have a seat.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Learning menu, course page / ORG-S17, PAY-S07 for seats"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S16 — Assign training"]
 H --> I["User interaction: ORG-P53, ORG-P54, ORG-P55"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'Assign a course or path to a team and see who has finished.' Shortage: 'You need 14 more seats. Remove people, add seats, or start w"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S17, PAY-S07"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S16; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S17 — ORG-S17: Training report

**Source:** [ORG-S17 specification](../screens/organizations-commerce.md#org-s17-training-report)  
**Purpose:** See who has finished  
**Access:** organizations.training.read; a line manager sees direct reports  
**Entry/navigation:** ORG-S16 / —  
**Route:** o/training?view=report · **Features:** ORG-F08 · **Actions:** ORG-P56  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Small group: 'Too few people to show.' Note under the table: 'Only assigned training is shown. Private learning is never included, and we do not tell you whether there is any.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ORG-S16 / —"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S17 — Training report"]
 H --> I["User interaction: ORG-P56"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Confirm source-defined outcome: Small group: 'Too few people to show.' Note under the table: 'Only assigned training is shown. Private learning is never included, and we do"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel: ORG-S16"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S17; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S18 — ORG-S18: My assigned training

**Source:** [ORG-S18 specification](../screens/organizations-commerce.md#org-s18-my-assigned-training)  
**Purpose:** Know what is due and what the employer sees  
**Access:** The person  
**Entry/navigation:** Notification, home / course player  
**Route:** /learn?filter=assigned · **Features:** ORG-F08 · **Actions:** ORG-P57; 'Link my earlier progress' asks for agreement and calls LRN  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Empty: 'Nobody has assigned you training.' After leaving: 'Your completed courses stay here. Continue {course} on your own account.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notification, home / course player"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S18 — My assigned training"]
 H --> I["User interaction: ORG-P57; 'Link my earlier progress' asks for agreement and calls LRN"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'Nobody has assigned you training.' After leaving: 'Your completed courses stay here. Continue {course} on your own account.'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S18; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S19 — ORG-S19: Workforce

**Source:** [ORG-S19 specification](../screens/organizations-commerce.md#org-s19-workforce)  
**Purpose:** Find colleagues by agreed skills; keep work facts  
**Access:** organizations.workforce.read; line manager for direct reports; changes organizations.workforce.manage  
**Entry/navigation:** People menu / ORG-S14, ORG-S22  
**Route:** o/workforce, o/workforce/{id}, o/workforce?view=coverage · **Features:** ORG-F09 · **Actions:** ORG-P58, ORG-P59  
**Fields:** 6 · **Validation:** Field constraints in source.  
**States:** No match: 'No shared skills match. Some colleagues have not shared skills.' A record without sharing: 'Skills: Not shared', the same for every cause

```mermaid
flowchart TD
 A([Start]) --> B["Entry: People menu / ORG-S14, ORG-S22"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S19 — Workforce"]
 H --> I["User interaction: ORG-P58, ORG-P59"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: No match: 'No shared skills match. Some colleagues have not shared skills.' A record without sharing: 'Skills: Not shared', the same for eve"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: ORG-S14, ORG-S22"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S19; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S20 — ORG-S20: Share my skills

**Source:** [ORG-S20 specification](../screens/organizations-commerce.md#org-s20-share-my-skills)  
**Purpose:** Decide which skills an employer sees  
**Access:** The employee  
**Entry/navigation:** One invitation, privacy settings / —  
**Route:** /settings/privacy?section=employer-skills · **Features:** ORG-F09 · **Actions:** ORG-P60  
**Fields:** 1 · **Validation:** Field constraints in source.  
**States:** First: '{name} cannot see your skills. You can share all, some or none. If you share none, it shows 'Not shared', the same as for anyone who has not answered.' After withdrawal: 'Removed from search by {time}.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: One invitation, privacy settings / —"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S20 — Share my skills"]
 H --> I["User interaction: ORG-P60"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: First: '{name} cannot see your skills. You can share all, some or none. If you share none, it shows 'Not shared', the same as for anyone who"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S20; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S21 — ORG-S21: Internal opportunities

**Source:** [ORG-S21 specification](../screens/organizations-commerce.md#org-s21-internal-opportunities)  
**Purpose:** Find and ask for internal work in confidence  
**Access:** Active workforce record  
**Entry/navigation:** People menu, notification with a neutral text / own interests  
**Route:** o/mobility, o/mobility/{id} · **Features:** ORG-F10 · **Actions:** ORG-P61, ORG-P65, ORG-P66  
**Fields:** 2 · **Validation:** Field constraints in source.  
**States:** Before sending: 'Asha and Ravi will read this. Your manager will not be told unless you allow it.' Manager is reviewer: warning with 'Send anyway' and 'Ask HR for another reviewer'. Selected: 'May we tell your manager now?' with Yes and Not yet. Empt

```mermaid
flowchart TD
 A([Start]) --> B["Entry: People menu, notification with a neutral text / own interests"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S21 — Internal opportunities"]
 H --> I["User interaction: ORG-P61, ORG-P65, ORG-P66"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Before sending: 'Asha and Ravi will read this. Your manager will not be told unless you allow it.' Manager is reviewer: warning with 'Send a"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S21; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S22 — ORG-S22: Manage mobility and succession

**Source:** [ORG-S22 specification](../screens/organizations-commerce.md#org-s22-manage-mobility-and-succession)  
**Purpose:** Publish internal work, review interest, plan key roles  
**Access:** organizations.internal_opportunity.manage; interest: named reviewers; succession: organizations.succession.manage, named, PAT-16  
**Entry/navigation:** ORG-S21 / JOB posting  
**Route:** o/mobility/manage, o/mobility/manage/{id}, o/mobility/succession/{id} · **Features:** ORG-F10 · **Actions:** ORG-P62, ORG-P63, ORG-P64, ORG-P67, ORG-P68, ORG-P69  
**Fields:** 13 · **Validation:** Field constraints in source.  
**States:** Manager without reviewer right: 'Reviewers read interest. Counts appear from 10 people.' Not released: '{name} has not allowed us to tell their manager yet.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ORG-S21 / JOB posting"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S22 — Manage mobility and succession"]
 H --> I["User interaction: ORG-P62, ORG-P63, ORG-P64, ORG-P67, ORG-P68, ORG-P69"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Manager without reviewer right: 'Reviewers read interest. Counts appear from 10 people.' Not released: '{name} has not allowed us to tell th"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel: ORG-S21"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S22; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-ORG-S23 — ORG-S23: Insights

**Source:** [ORG-S23 specification](../screens/organizations-commerce.md#org-s23-insights)  
**Purpose:** See use and outcomes by group  
**Access:** organizations.analytics.read in scope  
**Entry/navigation:** Reports / topic pages of other domains  
**Route:** o/reports?topic={topic} · **Features:** ORG-F11 · **Actions:** ORG-P70, ORG-P71  
**Fields:** 4 · **Validation:** Field constraints in source.  
**States:** Suppressed: 'Too few people to show'. Empty: 'Figures appear after the first 30 days of use.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Reports / topic pages of other domains"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S23 — Insights"]
 H --> I["User interaction: ORG-P70, ORG-P71"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Suppressed: 'Too few people to show'. Empty: 'Figures appear after the first 30 days of use.'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S23; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S01 — PAY-S01: Plans

**Source:** [PAY-S01 specification](../screens/organizations-commerce.md#pay-s01-plans)  
**Purpose:** Compare plans honestly  
**Access:** Everyone; people under 18 see free features only  
**Entry/navigation:** Header, limit messages / PAY-S02, PAY-S06, contact form for quoted plans  
**Route:** /pricing, /pricing?for=employers · **Features:** PAY-F01, PAY-F04 · **Actions:** PAY-P01, PAY-P22  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Not in the country: 'Plans are not on sale in your country yet. Everything free works.' The free plan is shown first and with the same weight

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Header, limit messages / PAY-S02, PAY-S06, contact form for quoted plans"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S01 — Plans"]
 H --> I["User interaction: PAY-P01, PAY-P22"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Confirm source-defined outcome: Not in the country: 'Plans are not on sale in your country yet. Everything free works.' The free plan is shown first and with the same weigh"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S02, PAY-S06"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S01; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S02 — PAY-S02: Checkout

**Source:** [PAY-S02 specification](../screens/organizations-commerce.md#pay-s02-checkout)  
**Purpose:** See everything, then pay once  
**Access:** The buyer, adult; organization buyer with payments.order.create  
**Entry/navigation:** Course, booking, ticket, promotion, plan / PAY-S03  
**Route:** /checkout/{orderId} · **Features:** PAY-F02, PAY-F03 · **Actions:** PAY-P08, PAY-P09, PAY-P10, PAY-P12, PAY-P13, PAY-P14, PAY-P20  
**Fields:** 9 · **Validation:** The pay button names the amount: 'Pay INR 944.00'  
**States:** Refused: 'Your bank did not approve this payment. You have not been charged. Try again or choose another method.' Expired: 'This price was held for 30 minutes. See the current price.' No countdown is shown before the last 5 minutes. Under 18: 'Ask yo

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Course, booking, ticket, promotion, plan / PAY-S03"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S02 — Checkout"]
 H --> I["User interaction: PAY-P08, PAY-P09, PAY-P10, PAY-P12, PAY-P13, PAY-P14, PAY-P20"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Refused: 'Your bank did not approve this payment. You have not been charged. Try again or choose another method.' Expired: 'This price was h"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S03"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S02; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S03 — PAY-S03: Payment result

**Source:** [PAY-S03 specification](../screens/organizations-commerce.md#pay-s03-payment-result)  
**Purpose:** Say truly whether it worked  
**Access:** As PAY-S02  
**Entry/navigation:** Partner's page / bought item, PAY-S04  
**Route:** /checkout/{orderId}?result=1 · **Features:** PAY-F02 · **Actions:** PAY-P09; live updates  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Paid: 'Paid. Your course is open.' Checking: 'We are checking your payment with your bank. Don't pay again. We will tell you here and by email.' Paid twice: 'You were charged twice. The second payment is on its way back.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Partner's page / bought item, PAY-S04"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S03 — Payment result"]
 H --> I["User interaction: PAY-P09; live updates"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Confirm source-defined outcome: Paid: 'Paid. Your course is open.' Checking: 'We are checking your payment with your bank. Don't pay again. We will tell you here and by ema"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S04"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S03; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S04 — PAY-S04: Orders and documents

**Source:** [PAY-S04 specification](../screens/organizations-commerce.md#pay-s04-orders-and-documents)  
**Purpose:** Find purchases, receipts and refunds  
**Access:** The buyer  
**Entry/navigation:** Person menu, emails / PAY-S05, bought item  
**Route:** /orders, /orders/{orderId} · **Features:** PAY-F02, PAY-F08, PAY-F09 · **Actions:** PAY-P11, PAY-P09, PAY-P60, PAY-P61, PAY-P12  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Empty: 'You have not bought anything.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Person menu, emails / PAY-S05, bought item"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S04 — Orders and documents"]
 H --> I["User interaction: PAY-P11, PAY-P09, PAY-P60, PAY-P61, PAY-P12"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'You have not bought anything.'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S05"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S04; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S05 — PAY-S05: Ask for a refund

**Source:** [PAY-S05 specification](../screens/organizations-commerce.md#pay-s05-ask-for-a-refund)  
**Purpose:** Know the answer before asking  
**Access:** The buyer; organizations payments.refund.request  
**Entry/navigation:** PAY-S04, course page / PAY-S04  
**Route:** /orders/{orderId}/refund · **Features:** PAY-F08 · **Actions:** PAY-P53  
**Fields:** 3 · **Validation:** Field constraints in source.  
**States:** Rule not met: 'You opened 45% of this course. The rule allows up to 30%. You can still ask, and a person will answer by {date}.' Sent: 'INR 944.00 is on its way. Banks usually need several days.' Bank dispute open: 'Your bank is already looking at th

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PAY-S04, course page / PAY-S04"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S05 — Ask for a refund"]
 H --> I["User interaction: PAY-P53"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Rule not met: 'You opened 45% of this course. The rule allows up to 30%. You can still ask, and a person will answer by {date}.' Sent: 'INR "]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S04"]
 H --> P["Back/cancel: PAY-S04"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S05; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S06 — PAY-S06: My plan

**Source:** [PAY-S06 specification](../screens/organizations-commerce.md#pay-s06-my-plan)  
**Purpose:** See, change or cancel the plan  
**Access:** The person  
**Entry/navigation:** Settings, renewal notice / PAY-S01, PAY-S02  
**Route:** /settings/plan · **Features:** PAY-F04 · **Actions:** PAY-P21, PAY-P23, PAY-P24, PAY-P25, PAY-P26, PAY-P27, PAY-P28  
**Fields:** 4 · **Validation:** Field constraints in source.  
**States:** Trial: 'Your trial ends on {date}. You then go back to Free. You will not be charged.' Failed: 'We could not renew your plan. It works until {date}. Pay now or change the method.' Cancelled: 'Cancelled. You keep {plan} until {date}.' Cancel is visibl

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Settings, renewal notice / PAY-S01, PAY-S02"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S06 — My plan"]
 H --> I["User interaction: PAY-P21, PAY-P23, PAY-P24, PAY-P25, PAY-P26, PAY-P27, PAY-P28"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Trial: 'Your trial ends on {date}. You then go back to Free. You will not be charged.' Failed: 'We could not renew your plan. It works until"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S01, PAY-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S06; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S07 — PAY-S07: Organization billing

**Source:** [PAY-S07 specification](../screens/organizations-commerce.md#pay-s07-organization-billing)  
**Purpose:** Plan, seats and spend at a glance  
**Access:** payments.billing.read; seats payments.seat.assign; plan payments.subscription.manage  
**Entry/navigation:** Manage menu, seat shortage / PAY-S02, PAY-S08, PAY-S09  
**Route:** o/billing, o/billing?tab=seats, o/billing?tab=usage · **Features:** PAY-F04, PAY-F05 · **Actions:** PAY-P21, PAY-P22, PAY-P23, PAY-P24, PAY-P25, PAY-P26, PAY-P27, PAY-P28, PAY-P29, PAY-P31, PAY-P32, PAY-P33, PAY-P36  
**Fields:** 2 · **Validation:** Field constraints in source.  
**States:** No seat: 'All 10 seats are used. Free one or add seats.' Overdue: 'Invoice {number} was due on {date}. New purchases stop on {date}. Work in progress goes on.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Manage menu, seat shortage / PAY-S02, PAY-S08, PAY-S09"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S07 — Organization billing"]
 H --> I["User interaction: PAY-P21, PAY-P22, PAY-P23, PAY-P24, PAY-P25, PAY-P26, PAY-P27, PAY-P28, PAY-P29, PAY-P31, PAY-P32, PAY-P33, PAY-P36"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: No seat: 'All 10 seats are used. Free one or add seats.' Overdue: 'Invoice {number} was due on {date}. New purchases stop on {date}. Work in"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S02, PAY-S08, PAY-S09"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S07; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S08 — PAY-S08: Buy on account and invoices

**Source:** [PAY-S08 specification](../screens/organizations-commerce.md#pay-s08-buy-on-account-and-invoices)  
**Purpose:** Approve purchases, ask for credit, find and pay invoices  
**Access:** payments.billing.read; approval and credit payments.billing.manage with PAT-16  
**Entry/navigation:** PAY-S07, emails / PAY-S02  
**Route:** o/billing?tab=invoices, o/billing/orders/{orderId} · **Features:** PAY-F05, PAY-F09 · **Actions:** PAY-P11, PAY-P09, PAY-P10, PAY-P12, PAY-P34, PAY-P60, PAY-P61  
**Fields:** 4 · **Validation:** Field constraints in source.  
**States:** Waiting: '{name} must approve this purchase.' Own order: 'Someone else has to approve what you ordered.' Over limit: 'This order is above your open credit of {amount}. Pay now or ask for a higher limit.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PAY-S07, emails / PAY-S02"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S08 — Buy on account and invoices"]
 H --> I["User interaction: PAY-P11, PAY-P09, PAY-P10, PAY-P12, PAY-P34, PAY-P60, PAY-P61"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Waiting: '{name} must approve this purchase.' Own order: 'Someone else has to approve what you ordered.' Over limit: 'This order is above yo"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S02"]
 H --> P["Back/cancel: PAY-S07"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S08; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S09 — PAY-S09: Billing and tax details

**Source:** [PAY-S09 specification](../screens/organizations-commerce.md#pay-s09-billing-and-tax-details)  
**Purpose:** Correct documents the first time  
**Access:** The person, or payments.billing.manage; PAT-16  
**Entry/navigation:** PAY-S07, checkout / —  
**Route:** o/billing?tab=details; for a person /settings/plan?section=billing · **Features:** PAY-F05, PAY-F09 · **Actions:** PAY-P30, PAY-P62  
**Fields:** 9 · **Validation:** Field constraints in source.  
**States:** Saved: 'Used on documents from now on. Issued documents do not change.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PAY-S07, checkout / —"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S09 — Billing and tax details"]
 H --> I["User interaction: PAY-P30, PAY-P62"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Saved: 'Used on documents from now on. Issued documents do not change.'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel: PAY-S07"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S09; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S10 — PAY-S10: Start selling

**Source:** [PAY-S10 specification](../screens/organizations-commerce.md#pay-s10-start-selling)  
**Purpose:** Become payable  
**Access:** Adult seller, or payments.seller_account.manage; PAT-16  
**Entry/navigation:** Paid offer, Earnings / partner's page, PAY-S09, PAY-S11  
**Route:** /teach/earnings/setup, /mentor/earnings/setup, /freelance/earnings/setup, o/earnings/setup · **Features:** PAY-F06 · **Actions:** PAY-P37, PAY-P38, PAY-P39, PAY-P62  
**Fields:** 3 · **Validation:** Field constraints in source.  
**States:** Waiting: 'The payment partner is checking your details. You can prepare your course meanwhile.' Missing: list from the partner in plain words with one link each

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Paid offer, Earnings / partner's page, PAY-S09, PAY-S11"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S10 — Start selling"]
 H --> I["User interaction: PAY-P37, PAY-P38, PAY-P39, PAY-P62"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Waiting: 'The payment partner is checking your details. You can prepare your course meanwhile.' Missing: list from the partner in plain word"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S09, PAY-S11"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S10; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S11 — PAY-S11: Earnings and payouts

**Source:** [PAY-S11 specification](../screens/organizations-commerce.md#pay-s11-earnings-and-payouts)  
**Purpose:** Understand every amount and date  
**Access:** The seller, or payments.payout.read  
**Entry/navigation:** Space menu / PAY-S10, PAY-S12  
**Route:** /teach/earnings, /mentor/earnings, /freelance/earnings, o/earnings · **Features:** PAY-F06 · **Actions:** PAY-P40, PAY-P41, PAY-P42, PAY-P39, PAY-P43  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Empty: 'Your first sale appears here with the day on which it is paid out.' Failed: 'Your bank returned the payout because the account number is not valid. Your money is safe in your balance. Correct the account to be paid in the next run.' Negative:

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Space menu / PAY-S10, PAY-S12"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S11 — Earnings and payouts"]
 H --> I["User interaction: PAY-P40, PAY-P41, PAY-P42, PAY-P39, PAY-P43"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'Your first sale appears here with the day on which it is paid out.' Failed: 'Your bank returned the payout because the account numbe"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S10, PAY-S12"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S11; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S12 — PAY-S12: Codes

**Source:** [PAY-S12 specification](../screens/organizations-commerce.md#pay-s12-codes)  
**Purpose:** Offer controlled reductions, fund places  
**Access:** The seller, or payments.discount.manage  
**Entry/navigation:** PAY-S11, course page / PAY-S02 for a grant  
**Route:** /teach/earnings/codes, o/earnings/codes; grants of a sponsor at o/billing/grants · **Features:** PAY-F03 · **Actions:** PAY-P15, PAY-P16, PAY-P17, PAY-P19  
**Fields:** 10 · **Validation:** Field constraints in source.  
**States:** Empty: 'Make a code for a group, an event or a launch.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PAY-S11, course page / PAY-S02 for a grant"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S12 — Codes"]
 H --> I["User interaction: PAY-P15, PAY-P16, PAY-P17, PAY-P19"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'Make a code for a group, an event or a launch.'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S02"]
 H --> P["Back/cancel: PAY-S11"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S12; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S13 — PAY-S13: Protected payment

**Source:** [PAY-S13 specification](../screens/organizations-commerce.md#pay-s13-protected-payment)  
**Purpose:** Both sides see where the money is  
**Access:** Parties of the contract  
**Entry/navigation:** Contract / PAY-S02  
**Route:** Panel on the contract page of FRL-F04 (/freelance/contracts/{contractId}?tab=payment; client: /brief · **Features:** PAY-F07 · **Actions:** PAY-P50, PAY-P51, PAY-P10  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Freelancer before payment: 'Not secured yet. We advise you to wait before you start.' Secured: 'INR 50,000.00 is held by {partner} for this milestone.' Frozen: 'Held until the dispute is decided.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Contract / PAY-S02"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S13 — Protected payment"]
 H --> I["User interaction: PAY-P50, PAY-P51, PAY-P10"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Confirm source-defined outcome: Freelancer before payment: 'Not secured yet. We advise you to wait before you start.' Secured: 'INR 50,000.00 is held by {partner} for this "]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S13; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S14 — PAY-S14: Catalogue

**Source:** [PAY-S14 specification](../screens/organizations-commerce.md#pay-s14-catalogue)  
**Purpose:** Plan and approve products and prices  
**Access:** payments.product.manage; approval payments.price.publish  
**Entry/navigation:** Finance home / —  
**Route:** staff /finance/catalogue, /finance/catalogue/{productId} · **Features:** PAY-F01 · **Actions:** PAY-P02, PAY-P03, PAY-P04, PAY-P05, PAY-P06, PAY-P07  
**Fields:** 12 · **Validation:** Field constraints in source.  
**States:** Overlap: 'This price overlaps with version 4 from 2027-04-01. Change the start date or replace that version.' Own draft: 'Someone else must approve this.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Finance home / —"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S14 — Catalogue"]
 H --> I["User interaction: PAY-P02, PAY-P03, PAY-P04, PAY-P05, PAY-P06, PAY-P07"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Overlap: 'This price overlaps with version 4 from 2027-04-01. Change the start date or replace that version.' Own draft: 'Someone else must "]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S14; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S15 — PAY-S15: Discounts and grants

**Source:** [PAY-S15 specification](../screens/organizations-commerce.md#pay-s15-discounts-and-grants)  
**Purpose:** Control reductions paid by the platform or a sponsor  
**Access:** payments.discount.manage  
**Entry/navigation:** Finance home / —  
**Route:** staff /finance/discounts · **Features:** PAY-F03 · **Actions:** PAY-P18, PAY-P19  
**Fields:** 2 · **Validation:** Field constraints in source.  
**States:** Above the limit: 'Waiting for a second person.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Finance home / —"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S15 — Discounts and grants"]
 H --> I["User interaction: PAY-P18, PAY-P19"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Above the limit: 'Waiting for a second person.'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S15; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S16 — PAY-S16: Refunds and disputes

**Source:** [PAY-S16 specification](../screens/organizations-commerce.md#pay-s16-refunds-and-disputes)  
**Purpose:** Decide exceptions, answer banks, carry out freelance decisions  
**Access:** payments.order.read; payments.refund.approve; payments.dispute.manage; payments.held_fund.release  
**Entry/navigation:** Finance home, support ticket / PAY-S18 chain view  
**Route:** staff /finance/refunds, /finance/refunds?tab=disputes, /finance/orders/{orderId} · **Features:** PAY-F07, PAY-F08 · **Actions:** PAY-P52, PAY-P54, PAY-P55, PAY-P56, PAY-P57, PAY-P58, PAY-P59  
**Fields:** 7 · **Validation:** Field constraints in source.  
**States:** Empty: 'No case is waiting.' Own case: 'Someone else must approve what you prepared.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Finance home, support ticket / PAY-S18 chain view"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S16 — Refunds and disputes"]
 H --> I["User interaction: PAY-P52, PAY-P54, PAY-P55, PAY-P56, PAY-P57, PAY-P58, PAY-P59"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Empty: 'No case is waiting.' Own case: 'Someone else must approve what you prepared.'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S18"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S16; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S17 — PAY-S17: Sellers and payouts

**Source:** [PAY-S17 specification](../screens/organizations-commerce.md#pay-s17-sellers-and-payouts)  
**Purpose:** Run payouts, review sellers, set commission  
**Access:** payments.payout.read, payments.payout.hold, payments.payout.release, payments.seller_account.review, payments.commission.manage  
**Entry/navigation:** Finance home / seller record  
**Route:** staff /finance/payouts, /finance/payouts?tab=sellers, /finance/payouts?tab=commission · **Features:** PAY-F06 · **Actions:** PAY-P44, PAY-P45, PAY-P46, PAY-P47, PAY-P48, PAY-P49  
**Fields:** 6 · **Validation:** Field constraints in source.  
**States:** Hold without telling: 'The seller will not be told. State why in the reason.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Finance home / seller record"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S17 — Sellers and payouts"]
 H --> I["User interaction: PAY-P44, PAY-P45, PAY-P46, PAY-P47, PAY-P48, PAY-P49"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Hold without telling: 'The seller will not be told. State why in the reason.'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S17; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S18 — PAY-S18: Books and month end

**Source:** [PAY-S18 specification](../screens/organizations-commerce.md#pay-s18-books-and-month-end)  
**Purpose:** Find differences, correct by reversal, close the month  
**Access:** payments.ledger.read; actions by payments.reconciliation.run, payments.ledger.adjust, payments.period.close, payments.ledger.export  
**Entry/navigation:** Finance home / chain of one payment  
**Route:** staff /finance/reconciliation, /finance/ledger, /finance/periods/{periodId} · **Features:** PAY-F10 · **Actions:** PAY-P65, PAY-P66, PAY-P67, PAY-P68, PAY-P69, PAY-P70, PAY-P71  
**Fields:** 5 · **Validation:** Reversal shows both entries side by side before sending. Totals update while typing; 'Send' needs equal sides  
**States:** All matched: '2027-02-01: ledger, partner and bank agree.' Close refused: 'This month cannot be closed: 2 exceptions are open and 1 seller balance does not match its lines', with links

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Finance home / chain of one payment"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S18 — Books and month end"]
 H --> I["User interaction: PAY-P65, PAY-P66, PAY-P67, PAY-P68, PAY-P69, PAY-P70, PAY-P71"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: All matched: '2027-02-01: ledger, partner and bank agree.' Close refused: 'This month cannot be closed: 2 exceptions are open and 1 seller b"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Destination not identified in source; mark OPEN or return to parent context"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S18; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PAY-S19 — PAY-S19: Tax and documents

**Source:** [PAY-S19 specification](../screens/organizations-commerce.md#pay-s19-tax-and-documents)  
**Purpose:** Keep tax rules, registers, number series and credit terms  
**Access:** payments.tax_rule.manage; registers payments.ledger.export; credit payments.credit.decide  
**Entry/navigation:** Finance home / PAY-S18  
**Route:** staff /finance/documents, /finance/documents?tab=rules, /finance/documents?tab=credit · **Features:** PAY-F05, PAY-F09 · **Actions:** PAY-P35, PAY-P63, PAY-P64  
**Fields:** 8 · **Validation:** Field constraints in source.  
**States:** Rule without a note: 'Add who confirmed this rate and when.' Gap check: 'Series 2026-27 is complete: 1 to 1,204'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Finance home / PAY-S18"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S19 — Tax and documents"]
 H --> I["User interaction: PAY-P35, PAY-P63, PAY-P64"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Confirm source-defined outcome: Rule without a note: 'Add who confirmed this rate and when.' Gap check: 'Series 2026-27 is complete: 1 to 1,204'"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Navigate to: PAY-S18"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S19; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
```

## Batch notes

- 42/42 first-class ORG/PAY screen specs have DRAFT diagrams.
- Access must be checked using the active organization context and scoped grant; organization type or navigation visibility does not itself grant permission.
- Payment provider outcomes, duplicate requests, authorization/3DS challenges, pending/refused/unknown result, expiry, refunds, charge disputes and reconciliation require distinct state transitions. No payment status is inferred from UI return alone.
- Owner/admin, recruiter, learning, people, institution, placement, billing, seller, finance and staff actors remain distinct as defined in Access Control.
- External payment/tax providers are external actors only where the source integration specification defines the handoff.

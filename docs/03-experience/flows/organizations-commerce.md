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
**Entry/navigation:** IDN-S09 context switcher, ORG-S10 employer and institution pages / ORG-S02  
**Route:** /organizations/new · **Features:** ORG-F01 · **Actions:** Create: ORG-P01; ask to join: ORG-P12  
**Fields:** 6 · **Validation:** Field constraints in source.  
**States:** Success: ORG-S02 with 'Only your team can see this until you verify and publish'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): IDN-S09 context switcher, ORG-S10 employer and institution pages"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): ORG-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S01; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Success: ORG-S02 with 'Only your team can see this until you verify and publish'"]
```

### FLOW-ORG-S02 — ORG-S02: Set-up and overview

**Source:** [ORG-S02 specification](../screens/organizations-commerce.md#org-s02-set-up-and-overview)  
**Purpose:** Show what is left to set up and the state of the organization  
**Access:** All members; actions by permission  
**Entry/navigation:** IDN-S03 sign-in, IDN-S09 switcher / [rail] organization navigation by type: ORG-S03, ORG-S08, ORG-S11, ORG-S07, REC-S01, LRN-S19, CAM-S11; closing in ORG-S07  
**Route:** o/home (block on the organization home), closing at o/settings?section=close · **Features:** ORG-F01 · **Actions:** ORG-P02, ORG-P03, ORG-P05, ORG-P06  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Unverified: 'Verify {name} to publish jobs and issue certificates'. Closing: '{name} closes on {date}. Cancel closing'. Blocked: 'You can't close yet: 2 unpaid invoices, 1 open offer, 3 undecided applications', each with a link

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): IDN-S03 sign-in, IDN-S09 switcher"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S02 — Set-up and overview"]
 H --> I["User interaction: ORG-P02, ORG-P03, ORG-P05, ORG-P06"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [rail] organization navigation by type: ORG-S03, ORG-S08, ORG-S11, ORG-S07, REC-S01, LRN-S19, CAM-S11; closing in ORG-S07"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S02; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Unverified: 'Verify {name} to publish jobs and issue certificates'. Closing: '{name} closes on {date}. Cancel closing'. Blocked: 'You can't close yet: 2 unpaid invoices, 1 open offer, 3 undecided applications', each with a link"]
```

### FLOW-ORG-S03 — ORG-S03: Members and invitations

**Source:** [ORG-S03 specification](../screens/organizations-commerce.md#org-s03-members-and-invitations)  
**Purpose:** See who has access and invite people  
**Access:** organizations.member.read; invite needs organizations.member.invite  
**Entry/navigation:** [rail] People / ORG-S05, IDN-S10, IDN-S12  
**Route:** o/members, o/members?tab=invitations · **Features:** ORG-F02 · **Actions:** ORG-P07, ORG-P12, ORG-P13, ORG-P14, ORG-P15, ORG-P19  
**Fields:** 5 · **Validation:** Field constraints in source.  
**States:** Empty: 'Only you are here. Invite the people you hire or teach with.' After sending: '97 invited, 3 not sent' with the reasons and 'Correct these 3'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] People"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): ORG-S05, IDN-S10, IDN-S12"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S03; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Only you are here. Invite the people you hire or teach with.' After sending: '97 invited, 3 not sent' with the reasons and 'Correct these 3'"]
```

### FLOW-ORG-S04 — ORG-S04: Answer an invitation

**Source:** [ORG-S04 specification](../screens/organizations-commerce.md#org-s04-answer-an-invitation)  
**Purpose:** Decide with full knowledge  
**Access:** Anyone with the link; accepting needs sign-in with the invited address  
**Entry/navigation:** [email] invitation, [person menu] invitations / IDN-S03 or IDN-S01, then ORG-S02  
**Route:** /invitations, with the secret after # so that servers and logs do not receive it · **Features:** ORG-F02 · **Actions:** ORG-P16, ORG-P17, ORG-P18  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Other address: 'This was sent to a…@example.com. Add that address to your account to accept.' Expired: 'This invitation has expired. Ask {name} for a new one.' Used: 'This invitation was already used.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [email] invitation, [person menu] invitations"]
 B --> C{"Is it true that the invitation link is valid?"}
 C -->|No| D["Show not found or unavailable; disclose nothing"]
 C -->|Yes| E["Load public content; sign-in required only for protected actions"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S04 — Answer an invitation"]
 H --> I["User interaction: ORG-P16, ORG-P17, ORG-P18"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform authorized operation with current-state and separation-of-duty checks"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): IDN-S03 or IDN-S01, then ORG-S02"]
 H --> P["Back/cancel to prior safe context"]
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Other address: 'This was sent to a…@example.com. Add that address to your account to accept.' Expired: 'This invitation has expired. Ask {name} for a new one.' Used: 'This invitation was already used.'"]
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
 A([Start]) --> B["Entry (screen inventory): ORG-S03"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): IDN-S12 for grants in detail"]
 H --> P["Back/cancel: ORG-S03"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S05; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Last owner: 'You are the only owner. Make someone else an owner first.' Removed: '{name} no longer has access. 3 interviews moved to {other}'"]
```

### FLOW-ORG-S06 — ORG-S06: Units

**Source:** [ORG-S06 specification](../screens/organizations-commerce.md#org-s06-units)  
**Purpose:** Build and change the structure  
**Access:** organizations.unit.manage; reading with organizations.settings.read  
**Entry/navigation:** [rail] People / ORG-S03 filtered by unit  
**Route:** o/units · **Features:** ORG-F03 · **Actions:** ORG-P20, ORG-P21, ORG-P22, ORG-P23  
**Fields:** 5 · **Validation:** Field constraints in source.  
**States:** Empty: 'You have one unit. Add campuses, departments or teams when people should see only their part.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] People"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): ORG-S03 filtered by unit"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S06; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'You have one unit. Add campuses, departments or teams when people should see only their part.'"]
```

### FLOW-ORG-S07 — ORG-S07: Settings and policies

**Source:** [ORG-S07 specification](../screens/organizations-commerce.md#org-s07-settings-and-policies)  
**Purpose:** Set rules once  
**Access:** organizations.settings.read; changes by organizations.settings.manage or organizations.policy.manage with PAT-16  
**Entry/navigation:** [rail] Manage / ORG-S08, PLT-S15, IDN-S21, LRN-S36, REC-S17, TRS-S15, JOB-S16  
**Route:** o/settings, o/settings?section={group} · **Features:** ORG-F04 · **Actions:** ORG-P04, ORG-P24, ORG-P25, ORG-P26, ORG-P27  
**Fields:** 18 · **Validation:** Field constraints in source.  
**States:** Before saving: '12 people will have 7 days to add a second factor.' Too loose: 'TalentSphere needs at least 10 people in a group report. You can raise this, not lower it.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Manage"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): ORG-S08, PLT-S15, IDN-S21, LRN-S36, REC-S17, TRS-S15, JOB-S16"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S07; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Before saving: '12 people will have 7 days to add a second factor.' Too loose: 'TalentSphere needs at least 10 people in a group report. You can raise this, not lower it.'"]
```

### FLOW-ORG-S08 — ORG-S08: Verification

**Source:** [ORG-S08 specification](../screens/organizations-commerce.md#org-s08-verification)  
**Purpose:** Prove the organization  
**Access:** organizations.verification.submit, sending with PAT-16  
**Entry/navigation:** ORG-S02 set-up list, PLT-S01 reminders, [any] blocked actions / ORG-S02  
**Route:** o/settings/verification · **Features:** ORG-F05 · **Actions:** ORG-P28, ORG-P29, ORG-P30  
**Fields:** 8 · **Validation:** Field constraints in source.  
**States:** Waiting: 'We answer within 3 working days, by {date}.' Question: 'We need one more thing: {question}. Answer by {date}.' Rejected: reason, 'Correct and send again', 'Appeal'. Lapsed: 'Verification has lapsed. Current candidates can go on; new posts are blocked.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ORG-S02 set-up list, PLT-S01 reminders, [any] blocked actions"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): ORG-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S08; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Waiting: 'We answer within 3 working days, by {date}.' Question: 'We need one more thing: {question}. Answer by {date}.' Rejected: reason, 'Correct and send again', 'Appeal'. Lapsed: 'Verification has lapsed. Current candidates can go on; new posts are blocked.'"]
```

### FLOW-ORG-S09 — ORG-S09: Staff verification

**Source:** [ORG-S09 specification](../screens/organizations-commerce.md#org-s09-staff-verification)  
**Purpose:** Decide from evidence, consistently  
**Access:** organizations.verification.decide; not possible with a tie to the organization  
**Entry/navigation:** TRS-S21 / [next] next verification case, or the queue when none waits; ORG-S08 shows the decision to the organization  
**Route:** staff /verifications?kind=organization, /verifications/{id} · **Features:** ORG-F05 · **Actions:** ORG-P31, ORG-P32  
**Fields:** 5 · **Validation:** Approve stays disabled, with the reason beside it, until one official and one authority check have passed  
**States:** Empty: 'No organization is waiting.' Conflict: '{name} decided this at {time}'. High risk: 'Sent to a second reviewer'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [next] next verification case, or the queue when none waits; ORG-S08 shows the decision to the organization"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S09; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'No organization is waiting.' Conflict: '{name} decided this at {time}'. High risk: 'Sent to a second reviewer'"]
```

### FLOW-ORG-S10 — ORG-S10: Public organization page

**Source:** [ORG-S10 specification](../screens/organizations-commerce.md#org-s10-public-organization-page)  
**Purpose:** Judge the organization  
**Access:** Everyone; unverified pages by direct link only  
**Entry/navigation:** JOB-S02, CRD-S07, PLT-S04 / JOB-S02, LRN-S03, EVT-S02, PRO-S10, ORG-S01, SOC-S13  
**Route:** /organizations/{orgHandle} · **Features:** ORG-F06 · **Actions:** ORG-P33  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Not verified: 'TalentSphere has not verified this organization.' Restricted: 'This page is not available at the moment.' No jobs: 'No open jobs now. Get an alert when there is one.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S02, CRD-S07, PLT-S04"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S10 — Public organization page"]
 H --> I["User interaction: ORG-P33"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform authorized operation with current-state and separation-of-duty checks"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): JOB-S02, LRN-S03, EVT-S02, PRO-S10, ORG-S01, SOC-S13"]
 H --> P["Back/cancel to prior safe context"]
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Not verified: 'TalentSphere has not verified this organization.' Restricted: 'This page is not available at the moment.' No jobs: 'No open jobs now. Get an alert when there is one.'"]
```

### FLOW-ORG-S11 — ORG-S11: Page editor

**Source:** [ORG-S11 specification](../screens/organizations-commerce.md#org-s11-page-editor)  
**Purpose:** Write, preview and publish  
**Access:** organizations.page.manage  
**Entry/navigation:** [rail] Presence / ORG-S10  
**Route:** o/page · **Features:** ORG-F06 · **Actions:** ORG-P34, ORG-P35  
**Fields:** 6 · **Validation:** Field constraints in source.  
**States:** Empty: 'Say what you do and what it is like to work or study here.' Not ready: 'Add a text alternative to 2 pictures before publishing', with links

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Presence"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): ORG-S10"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S11; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Say what you do and what it is like to work or study here.' Not ready: 'Add a text alternative to 2 pictures before publishing', with links"]
```

### FLOW-ORG-S12 — ORG-S12: Programmes and batches

**Source:** [ORG-S12 specification](../screens/organizations-commerce.md#org-s12-programmes-and-batches)  
**Purpose:** Keep programmes, intakes and faculty  
**Access:** organizations.student.read; changes organizations.program.manage  
**Entry/navigation:** [rail] People / ORG-S13, ORG-S14, LRN-S33  
**Route:** o/academics, o/academics/{programId} · **Features:** ORG-F07 · **Actions:** ORG-P36, ORG-P37, ORG-P38, ORG-P39, ORG-P40, ORG-P41, ORG-P45  
**Fields:** 11 · **Validation:** Field constraints in source.  
**States:** Empty: 'Add your first programme, for example B.Sc. Computer Science.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] People"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): ORG-S13, ORG-S14, LRN-S33"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S12; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Add your first programme, for example B.Sc. Computer Science.'"]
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
 A([Start]) --> B["Entry (screen inventory): ORG-S12"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): ORG-S14, CAM screens"]
 H --> P["Back/cancel: ORG-S12"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S13; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Import a list or add one student.' Graduating: '42 students graduate on {date}. Campus drives and sponsored seats end. Their accounts and certificates stay theirs.'"]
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
 A([Start]) --> B["Entry (screen inventory): ORG-S13, ORG-S19"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): ORG-S13"]
 H --> P["Back/cancel: ORG-S13, ORG-S19"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S14; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Check done: '480 ready, 20 with errors. Nothing has been saved yet.' Result: '480 saved. You can undo this until {time}.' Undo: '478 restored. 2 were changed later and stay as they are', with the 2 listed. Failed: 'Nothing was saved. Try again.'"]
```

### FLOW-ORG-S15 — ORG-S15: My student record

**Source:** [ORG-S15 specification](../screens/organizations-commerce.md#org-s15-my-student-record)  
**Purpose:** See, accept, dispute or end the link with an institution  
**Access:** The person  
**Entry/navigation:** PLT-S01 invitation, PRO-S02 / CAM-S15  
**Route:** /settings/data?section=institutions · **Features:** ORG-F07 · **Actions:** ORG-P51, ORG-P52  
**Fields:** 2 · **Validation:** Field constraints in source.  
**States:** Empty: 'No institution has a record linked to you.' After graduation: '{name} no longer sees changes in your profile. Your certificates stay yours.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01 invitation, PRO-S02"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): CAM-S15"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S15; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'No institution has a record linked to you.' After graduation: '{name} no longer sees changes in your profile. Your certificates stay yours.'"]
```

### FLOW-ORG-S16 — ORG-S16: Assign training

**Source:** [ORG-S16 specification](../screens/organizations-commerce.md#org-s16-assign-training)  
**Purpose:** Give learning to people  
**Access:** organizations.training.assign  
**Entry/navigation:** [rail] Learning, Assigned training; LRN-S03 / ORG-S17, PAY-S07 for seats  
**Route:** o/training, o/training/new, o/training/{id} · **Features:** ORG-F08 · **Actions:** ORG-P53, ORG-P54, ORG-P55  
**Fields:** 9 · **Validation:** Field constraints in source.  
**States:** Empty: 'Assign a course or path to a team and see who has finished.' Shortage: 'You need 14 more seats. Remove people, add seats, or start with those who have a seat.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Learning, Assigned training; LRN-S03"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): ORG-S17, PAY-S07 for seats"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S16; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Assign a course or path to a team and see who has finished.' Shortage: 'You need 14 more seats. Remove people, add seats, or start with those who have a seat.'"]
```

### FLOW-ORG-S17 — ORG-S17: Training report

**Source:** [ORG-S17 specification](../screens/organizations-commerce.md#org-s17-training-report)  
**Purpose:** See who has finished  
**Access:** organizations.training.read; a line manager sees direct reports  
**Entry/navigation:** ORG-S16 / [return] ORG-S16; export downloads a file and [stay] on this screen  
**Route:** o/training?view=report · **Features:** ORG-F08 · **Actions:** ORG-P56  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Small group: 'Too few people to show.' Note under the table: 'Only assigned training is shown. Private learning is never included, and we do not tell you whether there is any.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ORG-S16"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S17 — Training report"]
 H --> I["User interaction: ORG-P56"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [return] ORG-S16; export downloads a file and [stay] on this screen"]
 H --> P["Back/cancel: ORG-S16"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S17; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Small group: 'Too few people to show.' Note under the table: 'Only assigned training is shown. Private learning is never included, and we do not tell you whether there is any.'"]
```

### FLOW-ORG-S18 — ORG-S18: My assigned training

**Source:** [ORG-S18 specification](../screens/organizations-commerce.md#org-s18-my-assigned-training)  
**Purpose:** Know what is due and what the employer sees  
**Access:** The person  
**Entry/navigation:** PLT-S01, PLT-S03 / LRN-S06  
**Route:** /learn?filter=assigned · **Features:** ORG-F08 · **Actions:** ORG-P57; 'Link my earlier progress' asks for agreement and calls LRN  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Empty: 'Nobody has assigned you training.' After leaving: 'Your completed courses stay here. Continue {course} on your own account.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01, PLT-S03"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["ORG-S18 — My assigned training"]
 H --> I["User interaction: ORG-P57; 'Link my earlier progress' asks for agreement and calls LRN"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): LRN-S06"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S18; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Nobody has assigned you training.' After leaving: 'Your completed courses stay here. Continue {course} on your own account.'"]
```

### FLOW-ORG-S19 — ORG-S19: Workforce

**Source:** [ORG-S19 specification](../screens/organizations-commerce.md#org-s19-workforce)  
**Purpose:** Find colleagues by agreed skills; keep work facts  
**Access:** organizations.workforce.read; line manager for direct reports; changes organizations.workforce.manage  
**Entry/navigation:** [rail] People / ORG-S14, ORG-S22  
**Route:** o/workforce, o/workforce/{id}, o/workforce?view=coverage · **Features:** ORG-F09 · **Actions:** ORG-P58, ORG-P59  
**Fields:** 6 · **Validation:** Field constraints in source.  
**States:** No match: 'No shared skills match. Some colleagues have not shared skills.' A record without sharing: 'Skills: Not shared', the same for every cause

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] People"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): ORG-S14, ORG-S22"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S19; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: No match: 'No shared skills match. Some colleagues have not shared skills.' A record without sharing: 'Skills: Not shared', the same for every cause"]
```

### FLOW-ORG-S20 — ORG-S20: Share my skills

**Source:** [ORG-S20 specification](../screens/organizations-commerce.md#org-s20-share-my-skills)  
**Purpose:** Decide which skills an employer sees  
**Access:** The employee  
**Entry/navigation:** PLT-S01 one invitation, IDN-S14 / [stay] saved on this screen; [return] IDN-S14  
**Route:** /settings/privacy?section=employer-skills · **Features:** ORG-F09 · **Actions:** ORG-P60  
**Fields:** 1 · **Validation:** Field constraints in source.  
**States:** First: '{name} cannot see your skills. You can share all, some or none. If you share none, it shows 'Not shared', the same as for anyone who has not answered.' After withdrawal: 'Removed from search by {time}.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01 one invitation, IDN-S14"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [stay] saved on this screen; [return] IDN-S14"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S20; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: First: '{name} cannot see your skills. You can share all, some or none. If you share none, it shows 'Not shared', the same as for anyone who has not answered.' After withdrawal: 'Removed from search by {time}.'"]
```

### FLOW-ORG-S21 — ORG-S21: Internal opportunities

**Source:** [ORG-S21 specification](../screens/organizations-commerce.md#org-s21-internal-opportunities)  
**Purpose:** Find and ask for internal work in confidence  
**Access:** Active workforce record  
**Entry/navigation:** [rail] People, PLT-S01 notification with a neutral text / [stay] the own interests tab of this screen; ORG-S22 for people who manage mobility  
**Route:** o/mobility, o/mobility/{id} · **Features:** ORG-F10 · **Actions:** ORG-P61, ORG-P65, ORG-P66  
**Fields:** 2 · **Validation:** Field constraints in source.  
**States:** Before sending: 'Asha and Ravi will read this. Your manager will not be told unless you allow it.' Manager is reviewer: warning with 'Send anyway' and 'Ask HR for another reviewer'. Selected: 'May we tell your manager now?' with Yes and Not yet. Empty: 'No internal opportunities are open.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] People, PLT-S01 notification with a neutral text"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [stay] the own interests tab of this screen; ORG-S22 for people who manage mobility"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S21; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Before sending: 'Asha and Ravi will read this. Your manager will not be told unless you allow it.' Manager is reviewer: warning with 'Send anyway' and 'Ask HR for another reviewer'. Selected: 'May we tell your manager now?' with Yes and Not yet. Empty: 'No internal opportunities are open.'"]
```

### FLOW-ORG-S22 — ORG-S22: Manage mobility and succession

**Source:** [ORG-S22 specification](../screens/organizations-commerce.md#org-s22-manage-mobility-and-succession)  
**Purpose:** Publish internal work, review interest, plan key roles  
**Access:** organizations.internal_opportunity.manage; interest: named reviewers; succession: organizations.succession.manage, named, PAT-16  
**Entry/navigation:** ORG-S21 / JOB-S13, SKL-S06  
**Route:** o/mobility/manage, o/mobility/manage/{id}, o/mobility/succession/{id} · **Features:** ORG-F10 · **Actions:** ORG-P62, ORG-P63, ORG-P64, ORG-P67, ORG-P68, ORG-P69  
**Fields:** 13 · **Validation:** Field constraints in source.  
**States:** Manager without reviewer right: 'Reviewers read interest. Counts appear from 10 people.' Not released: '{name} has not allowed us to tell their manager yet.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ORG-S21"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): JOB-S13, SKL-S06"]
 H --> P["Back/cancel: ORG-S21"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S22; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Manager without reviewer right: 'Reviewers read interest. Counts appear from 10 people.' Not released: '{name} has not allowed us to tell their manager yet.'"]
```

### FLOW-ORG-S23 — ORG-S23: Insights

**Source:** [ORG-S23 specification](../screens/organizations-commerce.md#org-s23-insights)  
**Purpose:** See use and outcomes by group  
**Access:** organizations.analytics.read in scope  
**Entry/navigation:** [rail] Reports / REC-S18 for hiring, ORG-S17 for training, CAM-S21 for placement, LRN-S32 for courses  
**Route:** o/reports?topic={topic} · **Features:** ORG-F11 · **Actions:** ORG-P70, ORG-P71  
**Fields:** 4 · **Validation:** Field constraints in source.  
**States:** Suppressed: 'Too few people to show'. Empty: 'Figures appear after the first 30 days of use.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Reports"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): REC-S18 for hiring, ORG-S17 for training, CAM-S21 for placement, LRN-S32 for courses"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to ORG-S23; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Suppressed: 'Too few people to show'. Empty: 'Figures appear after the first 30 days of use.'"]
```

### FLOW-PAY-S01 — PAY-S01: Plans

**Source:** [PAY-S01 specification](../screens/organizations-commerce.md#pay-s01-plans)  
**Purpose:** Compare plans honestly  
**Access:** Everyone; people under 18 see free features only  
**Entry/navigation:** [header] pricing, [any] limit messages / PAY-S02, PAY-S06, TRS-S09 contact form for quoted plans  
**Route:** /pricing, /pricing?for=employers · **Features:** PAY-F01, PAY-F04 · **Actions:** PAY-P01, PAY-P22  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Not in the country: 'Plans are not on sale in your country yet. Everything free works.' The free plan is shown first and with the same weight

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [header] pricing, [any] limit messages"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S01 — Plans"]
 H --> I["User interaction: PAY-P01, PAY-P22"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform authorized operation with current-state and separation-of-duty checks"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): PAY-S02, PAY-S06, TRS-S09 contact form for quoted plans"]
 H --> P["Back/cancel to prior safe context"]
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Not in the country: 'Plans are not on sale in your country yet. Everything free works.' The free plan is shown first and with the same weight"]
```

### FLOW-PAY-S02 — PAY-S02: Checkout

**Source:** [PAY-S02 specification](../screens/organizations-commerce.md#pay-s02-checkout)  
**Purpose:** See everything, then pay once  
**Access:** The buyer, adult; organization buyer with payments.order.create  
**Entry/navigation:** LRN-S04, MNT-S05, EVT-S03, JOB-S15, PAY-S01 / [external] the payment partner's form or page (INT-49), then PAY-S03; PAY-S09  
**Route:** /checkout/{orderId} · **Features:** PAY-F02, PAY-F03 · **Actions:** PAY-P08, PAY-P09, PAY-P10, PAY-P12, PAY-P13, PAY-P14, PAY-P20  
**Fields:** 9 · **Validation:** The pay button names the amount: 'Pay INR 944.00'  
**States:** Refused: 'Your bank did not approve this payment. You have not been charged. Try again or choose another method.' Expired: 'This price was held for 30 minutes. See the current price.' No countdown is shown before the last 5 minutes. Under 18: 'Ask your guardian' and no form

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S04, MNT-S05, EVT-S03, JOB-S15, PAY-S01"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [external] the payment partner's form or page (INT-49), then PAY-S03; PAY-S09"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S02; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Refused: 'Your bank did not approve this payment. You have not been charged. Try again or choose another method.' Expired: 'This price was held for 30 minutes. See the current price.' No countdown is shown before the last 5 minutes. Under 18: 'Ask your guardian' and no form"]
```

### FLOW-PAY-S03 — PAY-S03: Payment result

**Source:** [PAY-S03 specification](../screens/organizations-commerce.md#pay-s03-payment-result)  
**Purpose:** Say truly whether it worked  
**Access:** As PAY-S02  
**Entry/navigation:** [external] the payment partner's page / the bought item (for example LRN-S05, MNT-S07, EVT-S04, JOB-S14 or PAY-S06), PAY-S04  
**Route:** /checkout/{orderId}?result=1 · **Features:** PAY-F02 · **Actions:** PAY-P09; live updates  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Paid: 'Paid. Your course is open.' Checking: 'We are checking your payment with your bank. Don't pay again. We will tell you here and by email.' Paid twice: 'You were charged twice. The second payment is on its way back.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [external] the payment partner's page"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S03 — Payment result"]
 H --> I["User interaction: PAY-P09; live updates"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): the bought item (for example LRN-S05, MNT-S07, EVT-S04, JOB-S14 or PAY-S06), PAY-S04"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S03; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Paid: 'Paid. Your course is open.' Checking: 'We are checking your payment with your bank. Don't pay again. We will tell you here and by email.' Paid twice: 'You were charged twice. The second payment is on its way back.'"]
```

### FLOW-PAY-S04 — PAY-S04: Orders and documents

**Source:** [PAY-S04 specification](../screens/organizations-commerce.md#pay-s04-orders-and-documents)  
**Purpose:** Find purchases, receipts and refunds  
**Access:** The buyer  
**Entry/navigation:** [person menu] orders, [email] receipts / PAY-S05, the bought item  
**Route:** /orders, /orders/{orderId} · **Features:** PAY-F02, PAY-F08, PAY-F09 · **Actions:** PAY-P11, PAY-P09, PAY-P60, PAY-P61, PAY-P12, PAY-P62  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Empty: 'You have not bought anything.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [person menu] orders, [email] receipts"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S04 — Orders and documents"]
 H --> I["User interaction: PAY-P11, PAY-P09, PAY-P60, PAY-P61, PAY-P12, PAY-P62"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): PAY-S05, the bought item"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S04; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'You have not bought anything.'"]
```

### FLOW-PAY-S05 — PAY-S05: Ask for a refund

**Source:** [PAY-S05 specification](../screens/organizations-commerce.md#pay-s05-ask-for-a-refund)  
**Purpose:** Know the answer before asking  
**Access:** The buyer; organizations payments.refund.request  
**Entry/navigation:** PAY-S04, course page / PAY-S04  
**Route:** /orders/{orderId}/refund · **Features:** PAY-F08 · **Actions:** PAY-P53  
**Fields:** 3 · **Validation:** Field constraints in source.  
**States:** Rule not met: 'You opened 45% of this course. The rule allows up to 30%. You can still ask, and a person will answer by {date}.' Sent: 'INR 944.00 is on its way. Banks usually need several days.' Bank dispute open: 'Your bank is already looking at this payment, so we cannot refund it here.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PAY-S04, course page"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): PAY-S04"]
 H --> P["Back/cancel: PAY-S04"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S05; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Rule not met: 'You opened 45% of this course. The rule allows up to 30%. You can still ask, and a person will answer by {date}.' Sent: 'INR 944.00 is on its way. Banks usually need several days.' Bank dispute open: 'Your bank is already looking at this payment, so we cannot refund it here.'"]
```

### FLOW-PAY-S06 — PAY-S06: My plan

**Source:** [PAY-S06 specification](../screens/organizations-commerce.md#pay-s06-my-plan)  
**Purpose:** See, change or cancel the plan  
**Access:** The person  
**Entry/navigation:** [person menu] settings, PLT-S01 renewal notice / PAY-S01, PAY-S02  
**Route:** /settings/plan · **Features:** PAY-F04 · **Actions:** PAY-P21, PAY-P23, PAY-P24, PAY-P25, PAY-P26, PAY-P27, PAY-P28  
**Fields:** 4 · **Validation:** Field constraints in source.  
**States:** Trial: 'Your trial ends on {date}. You then go back to Free. You will not be charged.' Failed: 'We could not renew your plan. It works until {date}. Pay now or change the method.' Cancelled: 'Cancelled. You keep {plan} until {date}.' Cancel is visible on the page, not in a sub-menu

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [person menu] settings, PLT-S01 renewal notice"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): PAY-S01, PAY-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S06; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Trial: 'Your trial ends on {date}. You then go back to Free. You will not be charged.' Failed: 'We could not renew your plan. It works until {date}. Pay now or change the method.' Cancelled: 'Cancelled. You keep {plan} until {date}.' Cancel is visible on the page, not in a sub-menu"]
```

### FLOW-PAY-S07 — PAY-S07: Organization billing

**Source:** [PAY-S07 specification](../screens/organizations-commerce.md#pay-s07-organization-billing)  
**Purpose:** Plan, seats and spend at a glance  
**Access:** payments.billing.read; seats payments.seat.assign; plan payments.subscription.manage  
**Entry/navigation:** [rail] Manage, [any] seat shortage / PAY-S02, PAY-S08, PAY-S09  
**Route:** o/billing, o/billing?tab=seats, o/billing?tab=usage · **Features:** PAY-F04, PAY-F05 · **Actions:** PAY-P21, PAY-P22, PAY-P23, PAY-P24, PAY-P25, PAY-P26, PAY-P27, PAY-P28, PAY-P29, PAY-P31, PAY-P32, PAY-P33, PAY-P36  
**Fields:** 2 · **Validation:** Field constraints in source.  
**States:** No seat: 'All 10 seats are used. Free one or add seats.' Overdue: 'Invoice {number} was due on {date}. New purchases stop on {date}. Work in progress goes on.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Manage, [any] seat shortage"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): PAY-S02, PAY-S08, PAY-S09"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S07; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: No seat: 'All 10 seats are used. Free one or add seats.' Overdue: 'Invoice {number} was due on {date}. New purchases stop on {date}. Work in progress goes on.'"]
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
 A([Start]) --> B["Entry (screen inventory): PAY-S07, emails"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): PAY-S02"]
 H --> P["Back/cancel: PAY-S07"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S08; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Waiting: '{name} must approve this purchase.' Own order: 'Someone else has to approve what you ordered.' Over limit: 'This order is above your open credit of {amount}. Pay now or ask for a higher limit.'"]
```

### FLOW-PAY-S09 — PAY-S09: Billing and tax details

**Source:** [PAY-S09 specification](../screens/organizations-commerce.md#pay-s09-billing-and-tax-details)  
**Purpose:** Correct documents the first time  
**Access:** The person, or payments.billing.manage; PAT-16  
**Entry/navigation:** PAY-S07, PAY-S02 / [return] PAY-S07 or PAY-S02, whichever opened it  
**Route:** o/billing?tab=details; for a person /settings/plan?section=billing · **Features:** PAY-F05, PAY-F09 · **Actions:** PAY-P30, PAY-P62  
**Fields:** 11 · **Validation:** Field constraints in source.  
**States:** Saved: 'Used on documents from now on. Issued documents do not change.' Correction: 'A credit note and a new document are issued. No money moves.' An organization adds a tax certificate to one invoice (PAY-P30).

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PAY-S07, PAY-S02"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [return] PAY-S07 or PAY-S02, whichever opened it"]
 H --> P["Back/cancel: PAY-S07"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S09; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Saved: 'Used on documents from now on. Issued documents do not change.' Correction: 'A credit note and a new document are issued. No money moves.' An organization adds a tax certificate to one invoice (PAY-P30)."]
```

### FLOW-PAY-S10 — PAY-S10: Start selling

**Source:** [PAY-S10 specification](../screens/organizations-commerce.md#pay-s10-start-selling)  
**Purpose:** Become payable  
**Access:** Adult seller, or payments.seller_account.manage; PAT-16  
**Entry/navigation:** [any] a paid offer, PAY-S11 / [external] the payment partner's onboarding page, PAY-S09, PAY-S11, CRD-S11  
**Route:** /teach/earnings/setup, /mentor/earnings/setup, /freelance/earnings/setup, o/earnings/setup · **Features:** PAY-F06 · **Actions:** PAY-P37, PAY-P38, PAY-P39, PAY-P62  
**Fields:** 3 · **Validation:** Field constraints in source.  
**States:** Waiting: 'The payment partner is checking your details. You can prepare your course meanwhile.' Missing: list from the partner in plain words with one link each

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [any] a paid offer, PAY-S11"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [external] the payment partner's onboarding page, PAY-S09, PAY-S11, CRD-S11"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S10; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Waiting: 'The payment partner is checking your details. You can prepare your course meanwhile.' Missing: list from the partner in plain words with one link each"]
```

### FLOW-PAY-S11 — PAY-S11: Earnings and payouts

**Source:** [PAY-S11 specification](../screens/organizations-commerce.md#pay-s11-earnings-and-payouts)  
**Purpose:** Understand every amount and date  
**Access:** The seller, or payments.payout.read  
**Entry/navigation:** [rail] space menu Earnings / PAY-S10, PAY-S12  
**Route:** /teach/earnings, /mentor/earnings, /freelance/earnings, o/earnings · **Features:** PAY-F06 · **Actions:** PAY-P40, PAY-P41, PAY-P42, PAY-P39, PAY-P43  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Empty: 'Your first sale appears here with the day on which it is paid out.' Failed: 'Your bank returned the payout because the account number is not valid. Your money is safe in your balance. Correct the account to be paid in the next run.' Negative: 'You owe INR 938.00 from a refund. It is taken from your next sales, never from your bank.' Held, if the seller was told: the reason, the review date and 'Contest'.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] space menu Earnings"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S11 — Earnings and payouts"]
 H --> I["User interaction: PAY-P40, PAY-P41, PAY-P42, PAY-P39, PAY-P43"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): PAY-S10, PAY-S12"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S11; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Your first sale appears here with the day on which it is paid out.' Failed: 'Your bank returned the payout because the account number is not valid. Your money is safe in your balance. Correct the account to be paid in the next run.' Negative: 'You owe INR 938.00 from a refund. It is taken from your next sales, never from your bank.' Held, if the seller was told: the reason, the review date and 'Contest'."]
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
 A([Start]) --> B["Entry (screen inventory): PAY-S11, course page"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): PAY-S02 for a grant"]
 H --> P["Back/cancel: PAY-S11"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S12; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Make a code for a group, an event or a launch.'"]
```

### FLOW-PAY-S13 — PAY-S13: Protected payment

**Source:** [PAY-S13 specification](../screens/organizations-commerce.md#pay-s13-protected-payment)  
**Purpose:** Both sides see where the money is  
**Access:** Parties of the contract  
**Entry/navigation:** FRL-S10 / PAY-S02  
**Route:** Panel on the contract page of FRL-F04 (/freelance/contracts/{contractId}?tab=payment; client: /briefs/contracts/{contractId}?tab=payment or o/briefs/contracts/{contractId}?tab=payment) · **Features:** PAY-F07 · **Actions:** PAY-P50, PAY-P51, PAY-P10  
**Fields:** 0 · **Validation:** Field constraints in source.  
**States:** Freelancer before payment: 'Not secured yet. We advise you to wait before you start.' Secured: 'INR 50,000.00 is held by {partner} for this milestone.' Frozen: 'Held until the dispute is decided.' Bank dispute won: 'Held again for this milestone.' Lost: 'The bank returned this money to the client.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): FRL-S10"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S13 — Protected payment"]
 H --> I["User interaction: PAY-P50, PAY-P51, PAY-P10"]
 I --> L["Perform authorized operation with current-state and separation-of-duty checks"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): PAY-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S13; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Freelancer before payment: 'Not secured yet. We advise you to wait before you start.' Secured: 'INR 50,000.00 is held by {partner} for this milestone.' Frozen: 'Held until the dispute is decided.' Bank dispute won: 'Held again for this milestone.' Lost: 'The bank returned this money to the client.'"]
```

### FLOW-PAY-S14 — PAY-S14: Catalogue

**Source:** [PAY-S14 specification](../screens/organizations-commerce.md#pay-s14-catalogue)  
**Purpose:** Plan and approve products and prices  
**Access:** payments.product.manage; approval payments.price.publish  
**Entry/navigation:** TRS-S21 in its finance view / [stay] saved and approved products; PAY-S01 shows released prices  
**Route:** staff /finance/catalogue, /finance/catalogue/{productId} · **Features:** PAY-F01 · **Actions:** PAY-P02, PAY-P03, PAY-P04, PAY-P05, PAY-P06, PAY-P07  
**Fields:** 12 · **Validation:** Field constraints in source.  
**States:** Overlap: 'This price overlaps with version 4 from 2027-04-01. Change the start date or replace that version.' Own draft: 'Someone else must approve this.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21 in its finance view"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [stay] saved and approved products; PAY-S01 shows released prices"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S14; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Overlap: 'This price overlaps with version 4 from 2027-04-01. Change the start date or replace that version.' Own draft: 'Someone else must approve this.'"]
```

### FLOW-PAY-S15 — PAY-S15: Discounts and grants

**Source:** [PAY-S15 specification](../screens/organizations-commerce.md#pay-s15-discounts-and-grants)  
**Purpose:** Control reductions paid by the platform or a sponsor  
**Access:** payments.discount.manage  
**Entry/navigation:** TRS-S21 in its finance view / [stay] saved rules; PAY-S02 applies them at checkout  
**Route:** staff /finance/discounts · **Features:** PAY-F03 · **Actions:** PAY-P18, PAY-P19  
**Fields:** 2 · **Validation:** Field constraints in source.  
**States:** Above the limit: 'Waiting for a second person.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21 in its finance view"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [stay] saved rules; PAY-S02 applies them at checkout"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S15; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Above the limit: 'Waiting for a second person.'"]
```

### FLOW-PAY-S16 — PAY-S16: Refunds and disputes

**Source:** [PAY-S16 specification](../screens/organizations-commerce.md#pay-s16-refunds-and-disputes)  
**Purpose:** Decide exceptions, answer banks, carry out freelance decisions  
**Access:** payments.order.read; payments.refund.approve; payments.dispute.manage; payments.held_fund.release  
**Entry/navigation:** TRS-S21 in its finance view, TRS-S11 support ticket / PAY-S18 chain view  
**Route:** staff /finance/refunds, /finance/refunds?tab=disputes, /finance/orders/{orderId} · **Features:** PAY-F07, PAY-F08 · **Actions:** PAY-P52, PAY-P54, PAY-P55, PAY-P56, PAY-P57, PAY-P58, PAY-P59  
**Fields:** 7 · **Validation:** Field constraints in source.  
**States:** Empty: 'No case is waiting.' Own case: 'Someone else must approve what you prepared.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21 in its finance view, TRS-S11 support ticket"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): PAY-S18 chain view"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S16; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'No case is waiting.' Own case: 'Someone else must approve what you prepared.'"]
```

### FLOW-PAY-S17 — PAY-S17: Sellers and payouts

**Source:** [PAY-S17 specification](../screens/organizations-commerce.md#pay-s17-sellers-and-payouts)  
**Purpose:** Run payouts, review sellers, set commission  
**Access:** payments.payout.read, payments.payout.hold, payments.payout.release, payments.seller_account.review, payments.commission.manage  
**Entry/navigation:** TRS-S21 in its finance view / [stay] the seller record tab of this screen; PAY-S11 shows the seller their payouts  
**Route:** staff /finance/payouts, /finance/payouts?tab=sellers, /finance/payouts?tab=commission · **Features:** PAY-F06 · **Actions:** PAY-P44, PAY-P45, PAY-P46, PAY-P47, PAY-P48, PAY-P49, PAY-P66  
**Fields:** 9 · **Validation:** Field constraints in source.  
**States:** Hold without telling: 'The seller will not be told. State why in the reason.' Each hold shows its age, review date and ground; day 60 without a ground shows the release task.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21 in its finance view"]
 B --> C{Identity, organization context, grant, scope and policy permit?}
 C -->|No| D["Deny safely; do not disclose private organization, member, invoice or payment records"]
 C -->|Yes| E["Load current org/order/billing/seller state and authorization"]
 E --> F{Data and required provider available?}
 F -->|No| G["Loading/timeout/provider error; preserve safe inputs; retry or check status"]
 G -->|Retry/status| E
 F -->|Yes| H["PAY-S17 — Sellers and payouts"]
 H --> I["User interaction: PAY-P44, PAY-P45, PAY-P46, PAY-P47, PAY-P48, PAY-P49, PAY-P66"]
 I --> J{Input, business and financial validation passes?}
 J -->|No| K["Show source field errors; retain safe inputs; do not initiate payment/write"]
 K --> H
 J -->|Yes| L["Perform authorized operation with idempotency/status confirmation where relevant"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [stay] the seller record tab of this screen; PAY-S11 shows the seller their payouts"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S17; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Hold without telling: 'The seller will not be told. State why in the reason.' Each hold shows its age, review date and ground; day 60 without a ground shows the release task."]
```

### FLOW-PAY-S18 — PAY-S18: Books and month end

**Source:** [PAY-S18 specification](../screens/organizations-commerce.md#pay-s18-books-and-month-end)  
**Purpose:** Find differences, correct by reversal, close the month  
**Access:** payments.ledger.read; actions by payments.reconciliation.run, payments.ledger.adjust, payments.period.close, payments.ledger.export  
**Entry/navigation:** TRS-S21 in its finance view, PAY-S16, PAY-S19 / [stay] the chain view of one payment on this screen  
**Route:** staff /finance/reconciliation, /finance/ledger, /finance/periods/{periodId} · **Features:** PAY-F10 · **Actions:** PAY-P65, PAY-P66, PAY-P67, PAY-P68, PAY-P69, PAY-P70, PAY-P71  
**Fields:** 5 · **Validation:** Reversal shows both entries side by side before sending. Totals update while typing; 'Send' needs equal sides  
**States:** All matched: '2027-02-01: ledger, partner and bank agree.' Close refused: 'This month cannot be closed: 2 exceptions are open and 1 seller balance does not match its lines', with links

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21 in its finance view, PAY-S16, PAY-S19"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): [stay] the chain view of one payment on this screen"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S18; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: All matched: '2027-02-01: ledger, partner and bank agree.' Close refused: 'This month cannot be closed: 2 exceptions are open and 1 seller balance does not match its lines', with links"]
```

### FLOW-PAY-S19 — PAY-S19: Tax and documents

**Source:** [PAY-S19 specification](../screens/organizations-commerce.md#pay-s19-tax-and-documents)  
**Purpose:** Keep tax rules, registers, number series and credit terms  
**Access:** payments.tax_rule.manage; registers payments.ledger.export; credit payments.credit.decide  
**Entry/navigation:** TRS-S21 in its finance view / PAY-S18  
**Route:** staff /finance/documents, /finance/documents?tab=rules, /finance/documents?tab=credit · **Features:** PAY-F05, PAY-F09 · **Actions:** PAY-P35, PAY-P63, PAY-P64  
**Fields:** 8 · **Validation:** Field constraints in source.  
**States:** Rule without a note: 'Add who confirmed this rate and when.' Gap check: 'Series 2026-27 is complete: 1 to 1,204'

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21 in its finance view"]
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
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/refusal/conflict| N["Show accurate refusal/failure; no false paid/issued/updated state; retry or reconcile"]
 M --> O["Next, depending on the action (screen inventory): PAY-S18"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session/grant/order state remains valid?}
 Q -->|No| R["Re-authenticate/refresh; reconcile the saved operation before retry"]
 R -->|Success| S["Return to PAY-S19; inspect current state before any resubmission"]
 R -->|Failure| T([End / access ended])
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Rule without a note: 'Add who confirmed this rate and when.' Gap check: 'Series 2026-27 is complete: 1 to 1,204'"]
```

## Batch notes

- 42/42 first-class ORG/PAY screen specs have DRAFT diagrams.
- Access must be checked using the active organization context and scoped grant; organization type or navigation visibility does not itself grant permission.
- Payment provider outcomes, duplicate requests, authorization/3DS challenges, pending/refused/unknown result, expiry, refunds, charge disputes and reconciliation require distinct state transitions. No payment status is inferred from UI return alone.
- Owner/admin, recruiter, learning, people, institution, placement, billing, seller, finance and staff actors remain distinct as defined in Access Control.
- External payment/tax providers are external actors only where the source integration specification defines the handoff.

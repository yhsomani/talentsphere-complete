# Screen Flows — Organizations and Commerce (ORG / PAY)

**Status:** DRAFT · 42 source-derived screen diagrams · documentation-only.  
**Authority:** [Canonical screens](SCREENS.md), [organization and commerce features](SPEC.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Business Rules](../../01-product/BUSINESS_RULES.md).  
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

**Source:** [ORG-S01 specification](SCREENS.md#org-s01-create-organization)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S02 — ORG-S02: Set-up and overview

**Source:** [ORG-S02 specification](SCREENS.md#org-s02-set-up-and-overview)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S03 — ORG-S03: Members and invitations

**Source:** [ORG-S03 specification](SCREENS.md#org-s03-members-and-invitations)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S04 — ORG-S04: Answer an invitation

**Source:** [ORG-S04 specification](SCREENS.md#org-s04-answer-an-invitation)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S05 — ORG-S05: Member

**Source:** [ORG-S05 specification](SCREENS.md#org-s05-member)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S06 — ORG-S06: Units

**Source:** [ORG-S06 specification](SCREENS.md#org-s06-units)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S07 — ORG-S07: Settings and policies

**Source:** [ORG-S07 specification](SCREENS.md#org-s07-settings-and-policies)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S08 — ORG-S08: Verification

**Source:** [ORG-S08 specification](SCREENS.md#org-s08-verification)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S09 — ORG-S09: Staff verification

**Source:** [ORG-S09 specification](SCREENS.md#org-s09-staff-verification)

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
```

### FLOW-ORG-S10 — ORG-S10: Public organization page

**Source:** [ORG-S10 specification](SCREENS.md#org-s10-public-organization-page)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S11 — ORG-S11: Page editor

**Source:** [ORG-S11 specification](SCREENS.md#org-s11-page-editor)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S12 — ORG-S12: Programmes and batches

**Source:** [ORG-S12 specification](SCREENS.md#org-s12-programmes-and-batches)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S13 — ORG-S13: Students

**Source:** [ORG-S13 specification](SCREENS.md#org-s13-students)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S14 — ORG-S14: Import

**Source:** [ORG-S14 specification](SCREENS.md#org-s14-import)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S15 — ORG-S15: My student record

**Source:** [ORG-S15 specification](SCREENS.md#org-s15-my-student-record)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S16 — ORG-S16: Assign training

**Source:** [ORG-S16 specification](SCREENS.md#org-s16-assign-training)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S17 — ORG-S17: Training report

**Source:** [ORG-S17 specification](SCREENS.md#org-s17-training-report)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S18 — ORG-S18: My assigned training

**Source:** [ORG-S18 specification](SCREENS.md#org-s18-my-assigned-training)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S19 — ORG-S19: Workforce

**Source:** [ORG-S19 specification](SCREENS.md#org-s19-workforce)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S20 — ORG-S20: Share my skills

**Source:** [ORG-S20 specification](SCREENS.md#org-s20-share-my-skills)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S21 — ORG-S21: Internal opportunities

**Source:** [ORG-S21 specification](SCREENS.md#org-s21-internal-opportunities)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S22 — ORG-S22: Manage mobility and succession

**Source:** [ORG-S22 specification](SCREENS.md#org-s22-manage-mobility-and-succession)
**Validation:** Field constraints in source.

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
```

### FLOW-ORG-S23 — ORG-S23: Insights

**Source:** [ORG-S23 specification](SCREENS.md#org-s23-insights)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S01 — PAY-S01: Plans

**Source:** [PAY-S01 specification](SCREENS.md#pay-s01-plans)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S02 — PAY-S02: Checkout

**Source:** [PAY-S02 specification](SCREENS.md#pay-s02-checkout)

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
```

### FLOW-PAY-S03 — PAY-S03: Payment result

**Source:** [PAY-S03 specification](SCREENS.md#pay-s03-payment-result)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S04 — PAY-S04: Orders and documents

**Source:** [PAY-S04 specification](SCREENS.md#pay-s04-orders-and-documents)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S05 — PAY-S05: Ask for a refund

**Source:** [PAY-S05 specification](SCREENS.md#pay-s05-ask-for-a-refund)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S06 — PAY-S06: My plan

**Source:** [PAY-S06 specification](SCREENS.md#pay-s06-my-plan)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S07 — PAY-S07: Organization billing

**Source:** [PAY-S07 specification](SCREENS.md#pay-s07-organization-billing)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S08 — PAY-S08: Buy on account and invoices

**Source:** [PAY-S08 specification](SCREENS.md#pay-s08-buy-on-account-and-invoices)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S09 — PAY-S09: Billing and tax details

**Source:** [PAY-S09 specification](SCREENS.md#pay-s09-billing-and-tax-details)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S10 — PAY-S10: Start selling

**Source:** [PAY-S10 specification](SCREENS.md#pay-s10-start-selling)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S11 — PAY-S11: Earnings and payouts

**Source:** [PAY-S11 specification](SCREENS.md#pay-s11-earnings-and-payouts)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S12 — PAY-S12: Codes

**Source:** [PAY-S12 specification](SCREENS.md#pay-s12-codes)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S13 — PAY-S13: Protected payment

**Source:** [PAY-S13 specification](SCREENS.md#pay-s13-protected-payment)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S14 — PAY-S14: Catalogue

**Source:** [PAY-S14 specification](SCREENS.md#pay-s14-catalogue)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S15 — PAY-S15: Discounts and grants

**Source:** [PAY-S15 specification](SCREENS.md#pay-s15-discounts-and-grants)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S16 — PAY-S16: Refunds and disputes

**Source:** [PAY-S16 specification](SCREENS.md#pay-s16-refunds-and-disputes)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S17 — PAY-S17: Sellers and payouts

**Source:** [PAY-S17 specification](SCREENS.md#pay-s17-sellers-and-payouts)
**Validation:** Field constraints in source.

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
```

### FLOW-PAY-S18 — PAY-S18: Books and month end

**Source:** [PAY-S18 specification](SCREENS.md#pay-s18-books-and-month-end)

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
```

### FLOW-PAY-S19 — PAY-S19: Tax and documents

**Source:** [PAY-S19 specification](SCREENS.md#pay-s19-tax-and-documents)
**Validation:** Field constraints in source.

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
```

## Batch notes

- 42/42 first-class ORG/PAY screen specs have DRAFT diagrams.
- Access must be checked using the active organization context and scoped grant; organization type or navigation visibility does not itself grant permission.
- Payment provider outcomes, duplicate requests, authorization/3DS challenges, pending/refused/unknown result, expiry, refunds, charge disputes and reconciliation require distinct state transitions. No payment status is inferred from UI return alone.
- Owner/admin, recruiter, learning, people, institution, placement, billing, seller, finance and staff actors remain distinct as defined in Access Control.
- External payment/tax providers are external actors only where the source integration specification defines the handoff.

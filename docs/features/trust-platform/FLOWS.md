# Screen Flows — Trust, Safety and Platform (TRS / PLT)

**Status:** DRAFT · 54 source-derived screen diagrams · documentation-only.  
**Authority:** [Canonical screens](SCREENS.md), [trust/platform feature specifications](SPEC.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Security Specification](../../02-architecture/SECURITY_SPECIFICATION.md), [Business Rules](../../01-product/BUSINESS_RULES.md).  
**Validation:** DRAFT. Staff access grants, moderation, abuse signals, privacy rights, audit, platform configuration, AI, APIs, webhooks, connected apps, system health and replay require independent privilege/state/separation-of-duty review.

## Module maps

### TRS

```mermaid
flowchart TD
 TRS_S01["TRS-S01 Report dialog"]
 TRS_S02["TRS-S02 Safety centre"]
 TRS_S03["TRS-S03 Decision and appeal"]
 TRS_S04["TRS-S04 Case queue"]
 TRS_S05["TRS-S05 Case"]
 TRS_S06["TRS-S06 Appeals"]
 TRS_S07["TRS-S07 Quality and wellbeing"]
 TRS_S08["TRS-S08 Signals"]
 TRS_S09["TRS-S09 Contact support"]
 TRS_S10["TRS-S10 My support requests"]
 TRS_S11["TRS-S11 Support desk"]
 TRS_S12["TRS-S12 Account (staff)"]
 TRS_S13["TRS-S13 Support access"]
 TRS_S14["TRS-S14 Approvals"]
 TRS_S15["TRS-S15 Audit log"]
 TRS_S16["TRS-S16 Configuration"]
 TRS_S17["TRS-S17 Feature flags"]
 TRS_S18["TRS-S18 Policy documents"]
 TRS_S19["TRS-S19 Organization (staff)"]
 TRS_S20["TRS-S20 Merge accounts"]
 TRS_S21["TRS-S21 Staff home and dashboard"]
 TRS_S22["TRS-S22 Privacy desk"]
 TRS_S23["TRS-S23 Grievances and demands"]
 TRS_S24["TRS-S24 Grievance form and transparency page"]
 TRS_S25["TRS-S25 Staff access"]
 TRS_S01 --> TRS_S02
 TRS_S02 --> TRS_S03
 TRS_S02 --> TRS_S13
 TRS_S03 --> TRS_S09
 TRS_S04 --> TRS_S05
 TRS_S05 --> TRS_S12
 TRS_S05 --> TRS_S19
 TRS_S05 --> TRS_S14
 TRS_S06 --> TRS_S05
 TRS_S07 --> TRS_S05
 TRS_S08 --> TRS_S05
 TRS_S08 --> TRS_S12
 TRS_S08 --> TRS_S19
 TRS_S09 --> TRS_S10
 TRS_S10 --> TRS_S13
 TRS_S11 --> TRS_S12
 TRS_S11 --> TRS_S20
 TRS_S12 --> TRS_S20
 TRS_S13 --> TRS_S02
 TRS_S16 --> TRS_S14
 TRS_S17 --> TRS_S14
 TRS_S18 --> TRS_S14
 TRS_S19 --> TRS_S14
 TRS_S20 --> TRS_S14
 TRS_S22 --> TRS_S14
 TRS_S22 --> TRS_S23
 TRS_S23 --> TRS_S05
 TRS_S23 --> TRS_S14
 TRS_S25 --> TRS_S14
```

### PLT

```mermaid
flowchart TD
 PLT_S01["PLT-S01 Notifications"]
 PLT_S02["PLT-S02 Notification settings"]
 PLT_S03["PLT-S03 Home"]
 PLT_S04["PLT-S04 Search"]
 PLT_S05["PLT-S05 Saved searches"]
 PLT_S06["PLT-S06 Why this suggestion"]
 PLT_S07["PLT-S07 Command menu"]
 PLT_S08["PLT-S08 Upload and my files"]
 PLT_S09["PLT-S09 Media and captions"]
 PLT_S10["PLT-S10 AI draft"]
 PLT_S11["PLT-S11 AI settings and history"]
 PLT_S12["PLT-S12 AI governance"]
 PLT_S13["PLT-S13 Offline and data saver"]
 PLT_S14["PLT-S14 Metrics"]
 PLT_S15["PLT-S15 Connected apps"]
 PLT_S16["PLT-S16 API clients"]
 PLT_S17["PLT-S17 Webhooks"]
 PLT_S18["PLT-S18 Authorize an app"]
 PLT_S19["PLT-S19 Availability and calendar"]
 PLT_S20["PLT-S20 Choose a time"]
 PLT_S21["PLT-S21 Meeting room"]
 PLT_S22["PLT-S22 Language and region"]
 PLT_S23["PLT-S23 Translations"]
 PLT_S24["PLT-S24 Help centre"]
 PLT_S25["PLT-S25 Help article"]
 PLT_S26["PLT-S26 App start and permissions"]
 PLT_S27["PLT-S27 Messages and delivery"]
 PLT_S28["PLT-S28 Search health"]
 PLT_S29["PLT-S29 Event replay and background work"]
 PLT_S01 --> PLT_S02
 PLT_S05 --> PLT_S04
 PLT_S08 --> PLT_S09
 PLT_S12 --> TRS_S14
 PLT_S16 --> PLT_S17
 PLT_S19 --> PLT_S21
 PLT_S24 --> PLT_S25
 PLT_S24 --> TRS_S09
 PLT_S25 --> TRS_S09
 PLT_S27 --> TRS_S14
 PLT_S28 --> TRS_S14
 PLT_S29 --> TRS_S14
```

## Individual screen flows

### FLOW-TRS-S01 — TRS-S01: Report dialog

**Source:** [TRS-S01 specification](SCREENS.md#trs-s01-report-dialog)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [any] Report in any item menu, PLT-S24 for the public form"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S01 — Report dialog"]
 H --> I["User/system action: Load reasons TRS-P03; send TRS-P01; block through SOC"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S02"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-TRS-S02 — TRS-S02: Safety centre

**Source:** [TRS-S02 specification](SCREENS.md#trs-s02-safety-centre)
**Validation:** Unblocking asks once

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [person menu], PLT-S01 notices, CAM-S07, MSG-S07, TRS-S01"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S02 — Safety centre"]
 H --> I["User/system action: TRS-P02, TRS-P04, TRS-P06, TRS-P28"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S03, TRS-S13, SOC-S02"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-TRS-S03 — TRS-S03: Decision and appeal

**Source:** [TRS-S03 specification](SCREENS.md#trs-s03-decision-and-appeal)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Notice, TRS-S02"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S03 — Decision and appeal"]
 H --> I["User/system action: TRS-P04, TRS-P05, TRS-P06, TRS-P12"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S09"]
 H --> P["Back/cancel: TRS-S02"]
```

### FLOW-TRS-S04 — TRS-S04: Case queue

**Source:** [TRS-S04 specification](SCREENS.md#trs-s04-case-queue)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S04 — Case queue"]
 H --> I["User/system action: TRS-P07, TRS-P09"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S05, FRL-S15, JOB-S17, TRS-S07, TRS-S08"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S05 — TRS-S05: Case

**Source:** [TRS-S05 specification](SCREENS.md#trs-s05-case)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S04, TRS-S06, TRS-S08"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S05 — Case"]
 H --> I["User/system action: TRS-P08, TRS-P09, TRS-P10, TRS-P11, TRS-P12, TRS-P13, CAR-P42"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S12, TRS-S19, TRS-S14, MNT-S17"]
 H --> P["Back/cancel: TRS-S04, TRS-S06, TRS-S08"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S06 — TRS-S06: Appeals

**Source:** [TRS-S06 specification](SCREENS.md#trs-s06-appeals)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S06 — Appeals"]
 H --> I["User/system action: TRS-P14, TRS-P15"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S05 (read only)"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S07 — TRS-S07: Quality and wellbeing

**Source:** [TRS-S07 specification](SCREENS.md#trs-s07-quality-and-wellbeing)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S04"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S07 — Quality and wellbeing"]
 H --> I["User/system action: TRS-P16, TRS-P17"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S05"]
 H --> P["Back/cancel: TRS-S04"]
```

### FLOW-TRS-S08 — TRS-S08: Signals

**Source:** [TRS-S08 specification](SCREENS.md#trs-s08-signals)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S04"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S08 — Signals"]
 H --> I["User/system action: TRS-P18, TRS-P19"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S05, TRS-S12, TRS-S19"]
 H --> P["Back/cancel: TRS-S04"]
```

### FLOW-TRS-S09 — TRS-S09: Contact support

**Source:** [TRS-S09 specification](SCREENS.md#trs-s09-contact-support)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Help, error pages, TRS-S03"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S09 — Contact support"]
 H --> I["User/system action: TRS-P20"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S10"]
 H --> P["Back/cancel: TRS-S03"]
```

### FLOW-TRS-S10 — TRS-S10: My support requests

**Source:** [TRS-S10 specification](SCREENS.md#trs-s10-my-support-requests)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [person menu], PLT-S01 notice"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S10 — My support requests"]
 H --> I["User/system action: TRS-P21, TRS-P22"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S13, TRS-S20"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-TRS-S11 — TRS-S11: Support desk

**Source:** [TRS-S11 specification](SCREENS.md#trs-s11-support-desk)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S11 — Support desk"]
 H --> I["User/system action: TRS-P23, TRS-P24, TRS-P25, TRS-P26, TRS-P29"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S12, TRS-S20, PAY-S16"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S12 — TRS-S12: Account (staff)

**Source:** [TRS-S12 specification](SCREENS.md#trs-s12-account-staff)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S05, TRS-S11"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S12 — Account (staff)"]
 H --> I["User/system action: TRS-P30, TRS-P31, TRS-P32, TRS-P33, IDN-P83, SKL-P34"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S20"]
 H --> P["Back/cancel: TRS-S05, TRS-S11"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S13 — TRS-S13: Support access

**Source:** [TRS-S13 specification](SCREENS.md#trs-s13-support-access)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Push, TRS-S10"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S13 — Support access"]
 H --> I["User/system action: TRS-P27, TRS-P28, TRS-P29"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S02"]
 H --> P["Back/cancel: TRS-S10"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S14 — TRS-S14: Approvals

**Source:** [TRS-S14 specification](SCREENS.md#trs-s14-approvals)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01, TRS-S21"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S14 — Approvals"]
 H --> I["User/system action: TRS-P40, TRS-P41"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): the record concerned: TRS-S12, TRS-S19, TRS-S16, TRS-S17, TRS-S18 or TRS-S25; [return] TRS-S21"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S15 — TRS-S15: Audit log

**Source:** [TRS-S15 specification](SCREENS.md#trs-s15-audit-log)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21, ORG-S07"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S15 — Audit log"]
 H --> I["User/system action: TRS-P42, TRS-P43, TRS-P44"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): the record concerned: TRS-S12, TRS-S19 or the owning screen"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S16 — TRS-S16: Configuration

**Source:** [TRS-S16 specification](SCREENS.md#trs-s16-configuration)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S16 — Configuration"]
 H --> I["User/system action: TRS-P45, TRS-P46, TRS-P47"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S14, ASM-S23, CAM-S28, PLT-S12, PLT-S23, TRS-S17, TRS-S18"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S17 — TRS-S17: Feature flags

**Source:** [TRS-S17 specification](SCREENS.md#trs-s17-feature-flags)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S16"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S17 — Feature flags"]
 H --> I["User/system action: TRS-P49, TRS-P50, TRS-P51"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S14"]
 H --> P["Back/cancel: TRS-S16"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S18 — TRS-S18: Policy documents

**Source:** [TRS-S18 specification](SCREENS.md#trs-s18-policy-documents)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S16, footer"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S18 — Policy documents"]
 H --> I["User/system action: TRS-P52, TRS-P53, TRS-P54"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S14"]
 H --> P["Back/cancel: TRS-S16"]
```

### FLOW-TRS-S19 — TRS-S19: Organization (staff)

**Source:** [TRS-S19 specification](SCREENS.md#trs-s19-organization-staff)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S05, TRS-S08"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S19 — Organization (staff)"]
 H --> I["User/system action: TRS-P34, TRS-P35, TRS-P36"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S14, ORG verification"]
 H --> P["Back/cancel: TRS-S05, TRS-S08"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S20 — TRS-S20: Merge accounts

**Source:** [TRS-S20 specification](SCREENS.md#trs-s20-merge-accounts)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S12, TRS-S10"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S20 — Merge accounts"]
 H --> I["User/system action: TRS-P37, TRS-P38, TRS-P39"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S14"]
 H --> P["Back/cancel: TRS-S12, TRS-S10"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S21 — TRS-S21: Staff home and dashboard

**Source:** [TRS-S21 specification](SCREENS.md#trs-s21-staff-home-and-dashboard)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [staff sign-in] IDN-S03 on the staff host with IDN-S04"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S21 — Staff home and dashboard"]
 H --> I["User/system action: TRS-P55"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [staff rail] by role: TRS-S04, TRS-S06, TRS-S11, TRS-S12, TRS-S14, TRS-S15, TRS-S16, TRS-S22, TRS-S25, LRN-S24, ORG-S09, CRD-S14, MNT-S17, SKL-S08, PAY-S14, PAY-S15, PAY-S16, PAY-S17, PAY-S18, PAY-S19, PLT-S14, PLT-S27, PLT-S28, PLT-S29"]
 H --> P["Back/cancel to previous permitted context"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S22 — TRS-S22: Privacy desk

**Source:** [TRS-S22 specification](SCREENS.md#trs-s22-privacy-desk)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S22 — Privacy desk"]
 H --> I["User/system action: TRS-P56, TRS-P57, TRS-P58, TRS-P59, TRS-P60"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S14, TRS-S23"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S23 — TRS-S23: Grievances and demands

**Source:** [TRS-S23 specification](SCREENS.md#trs-s23-grievances-and-demands)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S22"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S23 — Grievances and demands"]
 H --> I["User/system action: TRS-P62, TRS-P63"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S05, TRS-S14"]
 H --> P["Back/cancel: TRS-S22"]
```

### FLOW-TRS-S24 — TRS-S24: Grievance form and transparency page

**Source:** [TRS-S24 specification](SCREENS.md#trs-s24-grievance-form-and-transparency-page)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [footer]"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S24 — Grievance form and transparency page"]
 H --> I["User/system action: TRS-P61, TRS-P64"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [stay] complaint reference and transparency report on this screen; TRS-S18 for policy text"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-TRS-S25 — TRS-S25: Staff access

**Source:** [TRS-S25 specification](SCREENS.md#trs-s25-staff-access)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S25 — Staff access"]
 H --> I["User/system action: TRS-P65, TRS-P66"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S14"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S01 — PLT-S01: Notifications

**Source:** [PLT-S01 specification](SCREENS.md#plt-s01-notifications)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [header] bell"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S01 — Notifications"]
 H --> I["User/system action: PLT-P01, PLT-P02, PLT-P06"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [any] the item named in the notification; the screens whose entry names PLT-S01 are listed under PLT-S01 in the transition catalogue; PLT-S02"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S02 — PLT-S02: Notification settings

**Source:** [PLT-S02 specification](SCREENS.md#plt-s02-notification-settings)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01, [email] footer"]
 B --> C{"Signed in, or using one-click unsubscribe from a message?"}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S02 — Notification settings"]
 H --> I["User/system action: PLT-P03, PLT-P04, PLT-P05, PLT-P83, PLT-P84"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [stay] saved; [return] PLT-S01"]
 H --> P["Back/cancel: PLT-S01"]
```

### FLOW-PLT-S03 — PLT-S03: Home

**Source:** [PLT-S03 specification](SCREENS.md#plt-s03-home)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): IDN-S03 sign-in, IDN-S09 switcher"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S03 — Home"]
 H --> I["User/system action: PLT-P11, PLT-P12, PLT-P22"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [any] the task of each home block (information architecture §5), for example JOB-S06, REC-S08, REC-S12, LRN-S06 or CAR-S04; blocks also open ASM-S11, ASM-S20, CAM-S15, CAR-S01, CRD-S09, FRL-S01, FRL-S19, LRN-S05, MNT-S14, ORG-S18, PRJ-S01, PRO-S01, PRO-S02, SOC-S06, VEN-S08"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S04 — PLT-S04: Search

**Source:** [PLT-S04 specification](SCREENS.md#plt-s04-search)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [header] search field, /, Ctrl+K, PLT-S05, PLT-S07"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S04 — Search"]
 H --> I["User/system action: PLT-P13, PLT-P14, PLT-P21, PLT-P16"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; check separation of duties and record attributable audit evidence"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): JOB-S02, LRN-S03, PRO-S10, ORG-S10, SKL-S03, COM-S03, EVT-S02, MNT-S04, SOC-S05; PLT-S05, CAM-S01, COM-S01, EVT-S01, FRL-S01, JOB-S01, LRN-S01, PRJ-S03, SOC-S08, SOC-S11"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S05 — PLT-S05: Saved searches

**Source:** [PLT-S05 specification](SCREENS.md#plt-s05-saved-searches)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S04"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S05 — Saved searches"]
 H --> I["User/system action: PLT-P15, PLT-P16, PLT-P17, PLT-P18"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): PLT-S04"]
 H --> P["Back/cancel: PLT-S04"]
```

### FLOW-PLT-S06 — PLT-S06: Why this suggestion

**Source:** [PLT-S06 specification](SCREENS.md#plt-s06-why-this-suggestion)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [any] item menu of a suggestion"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S06 — Why this suggestion"]
 H --> I["User/system action: PLT-P23, PLT-P24, IDN-P51"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): IDN-S14"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S07 — PLT-S07: Command menu

**Source:** [PLT-S07 specification](SCREENS.md#plt-s07-command-menu)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [any] Ctrl+K, Cmd+K or > on any page"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S07 — Command menu"]
 H --> I["User/system action: PLT-P25, PLT-P14"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [any] the screen of the chosen action; PLT-S04 when Enter finds no action"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S08 — PLT-S08: Upload and my files

**Source:** [PLT-S08 specification](SCREENS.md#plt-s08-upload-and-my-files)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [any] any form, IDN-S15"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S08 — Upload and my files"]
 H --> I["User/system action: PLT-P26, PLT-P27, PLT-P28, PLT-P29, PLT-P30, PLT-P31"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): PLT-S09"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S09 — PLT-S09: Media and captions

**Source:** [PLT-S09 specification](SCREENS.md#plt-s09-media-and-captions)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S06, SOC-S05, PLT-S08"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S09 — Media and captions"]
 H --> I["User/system action: PLT-P29, PLT-P32"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [return] the page before"]
 H --> P["Back/cancel: PLT-S08"]
```

### FLOW-PLT-S10 — PLT-S10: AI draft

**Source:** [PLT-S10 specification](SCREENS.md#plt-s10-ai-draft)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [any] a button that names the task on the form"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S10 — AI draft"]
 H --> I["User/system action: PLT-P33, PLT-P34, PLT-P35"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [return] the form; PLT-S11"]
 H --> P["Back/cancel to previous permitted context"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S11 — PLT-S11: AI settings and history

**Source:** [PLT-S11 specification](SCREENS.md#plt-s11-ai-settings-and-history)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S10, [person menu] settings"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S11 — AI settings and history"]
 H --> I["User/system action: PLT-P36, PLT-P40, IDN-P51"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): IDN-S14"]
 H --> P["Back/cancel: PLT-S10"]
```

### FLOW-PLT-S12 — PLT-S12: AI governance

**Source:** [PLT-S12 specification](SCREENS.md#plt-s12-ai-governance)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S16"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S12 — AI governance"]
 H --> I["User/system action: PLT-P37, PLT-P38, PLT-P39, PLT-P40"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S14"]
 H --> P["Back/cancel: TRS-S16"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S13 — PLT-S13: Offline and data saver

**Source:** [PLT-S13 specification](SCREENS.md#plt-s13-offline-and-data-saver)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S06, [any] offline banner"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S13 — Offline and data saver"]
 H --> I["User/system action: PLT-P41, PLT-P42, PLT-P43, PLT-P44"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [return] the item"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S14 — PLT-S14: Metrics

**Source:** [PLT-S14 specification](SCREENS.md#plt-s14-metrics)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S14 — Metrics"]
 H --> I["User/system action: PLT-P46, PLT-P47, PLT-P48"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [stay] saved definitions; [return] TRS-S21"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S15 — PLT-S15: Connected apps

**Source:** [PLT-S15 specification](SCREENS.md#plt-s15-connected-apps)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [person menu] settings, ORG-S07"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S15 — Connected apps"]
 H --> I["User/system action: PLT-P49, PLT-P50, PLT-P51, PLT-P59, PLT-P60"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [external] provider sign-in, then [return] this screen; PLT-S16, LRN-S36"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S16 — PLT-S16: API clients

**Source:** [PLT-S16 specification](SCREENS.md#plt-s16-api-clients)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S15"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S16 — API clients"]
 H --> I["User/system action: PLT-P52, PLT-P53, PLT-P54, PLT-P55, PLT-P56"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): PLT-S17"]
 H --> P["Back/cancel: PLT-S15"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S17 — PLT-S17: Webhooks

**Source:** [PLT-S17 specification](SCREENS.md#plt-s17-webhooks)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S16"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S17 — Webhooks"]
 H --> I["User/system action: PLT-P61, PLT-P62, PLT-P63, PLT-P64, PLT-P65"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [stay] delivery state and repairs on this screen; [return] PLT-S16"]
 H --> P["Back/cancel: PLT-S16"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S18 — PLT-S18: Authorize an app

**Source:** [PLT-S18 specification](SCREENS.md#plt-s18-authorize-an-app)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [external] partner app"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S18 — Authorize an app"]
 H --> I["User/system action: PLT-P57"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [external] partner app callback with the grant or the refusal"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S19 — PLT-S19: Availability and calendar

**Source:** [PLT-S19 specification](SCREENS.md#plt-s19-availability-and-calendar)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [header] calendar"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S19 — Availability and calendar"]
 H --> I["User/system action: PLT-P66, PLT-P67, PLT-P69, PLT-P70, PLT-P73, PLT-P50"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): PLT-S21, the item of an appointment, LRN-S15, MNT-S06; PLT-S15 to connect an outside calendar (INT-50)"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S20 — PLT-S20: Choose a time

**Source:** [PLT-S20 specification](SCREENS.md#plt-s20-choose-a-time)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S08, MNT-S05, EVT-S03, JOB-S06"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S20 — Choose a time"]
 H --> I["User/system action: PLT-P68"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [stay] confirmation step; PLT-S19"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S21 — PLT-S21: Meeting room

**Source:** [PLT-S21 specification](SCREENS.md#plt-s21-meeting-room)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01 reminder, PLT-S19"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S21 — Meeting room"]
 H --> I["User/system action: PLT-P71, PLT-P72"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): the owner's follow-up page: MNT-S09 (parties), REC-S09 (assigned interviewers), LRN-S16 (session host) or EVT-S06 (organizer roles)"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S22 — PLT-S22: Language and region

**Source:** [PLT-S22 specification](SCREENS.md#plt-s22-language-and-region)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [person menu]"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S22 — Language and region"]
 H --> I["User/system action: PLT-P74, PLT-P75, IDN-P84"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [stay] saved on this screen"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S23 — PLT-S23: Translations

**Source:** [PLT-S23 specification](SCREENS.md#plt-s23-translations)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S16"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S23 — Translations"]
 H --> I["User/system action: PLT-P76, PLT-P77"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): [stay] saved translations; [return] TRS-S16"]
 H --> P["Back/cancel: TRS-S16"]
```

### FLOW-PLT-S24 — PLT-S24: Help centre

**Source:** [PLT-S24 specification](SCREENS.md#plt-s24-help-centre)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [header] help"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S24 — Help centre"]
 H --> I["User/system action: PLT-P78, PLT-P81, PLT-P82"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; check separation of duties and record attributable audit evidence"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): PLT-S25, TRS-S09, TRS-S01"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S25 — PLT-S25: Help article

**Source:** [PLT-S25 specification](SCREENS.md#plt-s25-help-article)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S24, errors"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S25 — Help article"]
 H --> I["User/system action: PLT-P79, PLT-P80"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): the page concerned, TRS-S09"]
 H --> P["Back/cancel: PLT-S24"]
```

### FLOW-PLT-S26 — PLT-S26: App start and permissions

**Source:** [PLT-S26 specification](SCREENS.md#plt-s26-app-start-and-permissions)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [external] app icon, link or push"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S26 — App start and permissions"]
 H --> I["User/system action: PLT-P83, PLT-P84, PLT-P85"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): the linked screen, or PLT-S03"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S27 — PLT-S27: Messages and delivery

**Source:** [PLT-S27 specification](SCREENS.md#plt-s27-messages-and-delivery)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S27 — Messages and delivery"]
 H --> I["User/system action: PLT-P07, PLT-P08, PLT-P09"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S14"]
 H --> P["Back/cancel: TRS-S21"]
```

### FLOW-PLT-S28 — PLT-S28: Search health

**Source:** [PLT-S28 specification](SCREENS.md#plt-s28-search-health)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S28 — Search health"]
 H --> I["User/system action: PLT-P19, PLT-P20"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S14"]
 H --> P["Back/cancel: TRS-S21"]
```

### FLOW-PLT-S29 — PLT-S29: Event replay and background work

**Source:** [PLT-S29 specification](SCREENS.md#plt-s29-event-replay-and-background-work)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S29 — Event replay and background work"]
 H --> I["User/system action: PLT-P86, PLT-P87, PLT-P88, PLT-P89"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next, depending on the action (screen inventory): TRS-S14"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

## Batch notes

- 54/54 first-class screens have DRAFT diagrams.
- A staff screen does not imply staff-wide authority. Every privileged operation must be traced to a named staff role, permission, case purpose, access grant, second-person approval and audit rule where applicable.
- Report intake, content moderation, trust analysis, appeal, support, privacy demand, grievance, security incident, staff access and audit are separate case types and state machines.
- AI drafting, AI governance, connected apps, authorization callbacks, webhooks, event replay and background work require explicit actor/credential, consent, retry/idempotency, error and revocation paths from platform and integration documentation.
- Sensitive operations must not share a generic “admin” branch or bypass purpose-bound access and separation of duties.

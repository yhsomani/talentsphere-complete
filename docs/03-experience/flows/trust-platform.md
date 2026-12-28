# Screen Flows — Trust, Safety and Platform (TRS / PLT)

**Status:** DRAFT · 54 source-derived screen diagrams · documentation-only.  
**Authority:** [Canonical screens](../screens/trust-platform.md), [trust/platform feature specifications](../../01-product/features/trust-platform.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Security Specification](../../02-architecture/SECURITY_SPECIFICATION.md), [Business Rules](../../01-product/BUSINESS_RULES.md).  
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

**Source:** [TRS-S01 specification](../screens/trust-platform.md#trs-s01-report-dialog)  
**Purpose:** Report harm in under a minute and stop contact  
**Access:** Everyone; public form without account  
**Entry / exits:** 'Report' in any item menu / TRS-S02  
**Route:** Dialog over any page; public form at /help/report · **Features:** TRS-F01 · **Actions:** Load reasons TRS-P03; send TRS-P01; block through SOC  
**Inputs:** 7 field(s) · **Validation:** TRS-F01 table  
**States:** Sent: 'Thank you. We will look at this by 14:00 on 11 January. We never tell the other person who reported.' Duplicate: 'You already reported this' with its status. Offline: 'Saved on this device. We will send it when you are back online.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: 'Report' in any item menu / TRS-S02"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S01 — Report dialog"]
 H --> I["User/system action: Load reasons TRS-P03; send TRS-P01; block through SOC"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Confirm source-defined outcome/state: Sent: 'Thank you. We will look at this by 14:00 on 11 January. We never tell the other person who reported.' Duplicate: 'You already reporte"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S02"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-TRS-S02 — TRS-S02: Safety centre

**Source:** [TRS-S02 specification](../screens/trust-platform.md#trs-s02-safety-centre)  
**Purpose:** One place for my reports, decisions about me, blocked people and support access  
**Access:** Signed-in person; stays open for a suspended account  
**Entry / exits:** Person menu, notices / TRS-S03, TRS-S13  
**Route:** /settings/safety · **Features:** TRS-F01, TRS-F03, TRS-F05 · **Actions:** TRS-P02, TRS-P04, TRS-P06, TRS-P28  
**Inputs:** 0 field(s) · **Validation:** Unblocking asks once  
**States:** Empty reports: 'You have not reported anything. Use Report in the menu of any item if something is wrong.' Empty decisions: 'There are no decisions about your content or account.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Person menu, notices / TRS-S03, TRS-S13"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S02 — Safety centre"]
 H --> I["User/system action: TRS-P02, TRS-P04, TRS-P06, TRS-P28"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty reports: 'You have not reported anything. Use Report in the menu of any item if something is wrong.' Empty decisions: 'There are no de"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S03, TRS-S13"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-TRS-S03 — TRS-S03: Decision and appeal

**Source:** [TRS-S03 specification](../screens/trust-platform.md#trs-s03-decision-and-appeal)  
**Purpose:** Explain a decision and let the person contest it  
**Access:** Affected person; organization member with trust.appeal.create  
**Entry / exits:** Notice, TRS-S02 / TRS-S09  
**Route:** /settings/safety/decisions/{actionId}; organization /o/{orgHandle}/settings/decisions/{actionId}; si · **Features:** TRS-F02, TRS-F03 · **Actions:** TRS-P04, TRS-P05, TRS-P06, TRS-P12  
**Inputs:** 3 field(s) · **Validation:** TRS-F03 table  
**States:** Too late: 'The time to appeal ended on 9 February 2027. If you have new facts, contact support.' Sent: 'Your appeal is in. A person who did not take part in the decision will answer by 16 January.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notice, TRS-S02 / TRS-S09"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Too late: 'The time to appeal ended on 9 February 2027. If you have new facts, contact support.' Sent: 'Your appeal is in. A person who did "]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S09"]
 H --> P["Back/cancel: TRS-S02"]
```

### FLOW-TRS-S04 — TRS-S04: Case queue

**Source:** [TRS-S04 specification](../screens/trust-platform.md#trs-s04-case-queue)  
**Purpose:** Work on the right case next  
**Access:** trust.case.read  
**Entry / exits:** TRS-S21 / TRS-S05  
**Route:** staff /cases · **Features:** TRS-F02, TRS-F04 · **Actions:** TRS-P07, TRS-P09  
**Inputs:** 0 field(s) · **Validation:** None  
**States:** Empty: 'No open cases in this queue. Thank you.' A limit reached in graphic queues: 'You have reached today's limit for graphic material. Here are other queues.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S21 / TRS-S05"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S04 — Case queue"]
 H --> I["User/system action: TRS-P07, TRS-P09"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No open cases in this queue. Thank you.' A limit reached in graphic queues: 'You have reached today's limit for graphic material. He"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S05"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S05 — TRS-S05: Case

**Source:** [TRS-S05 specification](../screens/trust-platform.md#trs-s05-case)  
**Purpose:** Understand, decide and explain  
**Access:** trust.case.read; decision needs trust.case.decide; no conflict of interest  
**Entry / exits:** TRS-S04, TRS-S06, TRS-S08 / TRS-S12, TRS-S19, TRS-S14  
**Route:** staff /cases/{caseId} · **Features:** TRS-F02, TRS-F04 · **Actions:** TRS-P08, TRS-P09, TRS-P10, TRS-P11, TRS-P12, TRS-P13, CAR-P42  
**Inputs:** 8 field(s) · **Validation:** TRS-F02 table; 'Save decision' lists what is missing  
**States:** Held by another: 'Another reviewer is working on this case.' Not applied: 'JOB has not confirmed yet. Trying again.' Conflict: PAT-23

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S04, TRS-S06, TRS-S08 / TRS-S12, TRS-S19, TRS-S14"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Held by another: 'Another reviewer is working on this case.' Not applied: 'JOB has not confirmed yet. Trying again.' Conflict: PAT-23"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S12, TRS-S19, TRS-S14"]
 H --> P["Back/cancel: TRS-S04, TRS-S06, TRS-S08"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S06 — TRS-S06: Appeals

**Source:** [TRS-S06 specification](../screens/trust-platform.md#trs-s06-appeals)  
**Purpose:** A fresh second look  
**Access:** trust.appeal.decide, no part in the case  
**Entry / exits:** TRS-S21 / TRS-S05 (read only)  
**Route:** staff /appeals, /appeals/{appealId} · **Features:** TRS-F03 · **Actions:** TRS-P14, TRS-P15  
**Inputs:** 3 field(s) · **Validation:** View before outcome; answer 20 to 4,000 characters  
**States:** Empty: 'No appeals are waiting.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S21 / TRS-S05 (read only)"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No appeals are waiting.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S05"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S07 — TRS-S07: Quality and wellbeing

**Source:** [TRS-S07 specification](../screens/trust-platform.md#trs-s07-quality-and-wellbeing)  
**Purpose:** Check decisions blind, see agreement, manage exposure  
**Access:** Quality tab trust.quality.review; 'My limits' for every moderator  
**Entry / exits:** TRS-S04 / TRS-S05  
**Route:** staff /cases/quality · **Features:** TRS-F02 · **Actions:** TRS-P16, TRS-P17  
**Inputs:** 0 field(s) · **Validation:** Own outcome before comparison  
**States:** Empty: 'Today's sample is complete.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S04 / TRS-S05"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S07 — Quality and wellbeing"]
 H --> I["User/system action: TRS-P16, TRS-P17"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'Today's sample is complete.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S05"]
 H --> P["Back/cancel: TRS-S04"]
```

### FLOW-TRS-S08 — TRS-S08: Signals

**Source:** [TRS-S08 specification](../screens/trust-platform.md#trs-s08-signals)  
**Purpose:** Check risk signals and tune rules  
**Access:** trust.signal.read; rules trust.rule.manage  
**Entry / exits:** TRS-S04 / TRS-S05, TRS-S12, TRS-S19  
**Route:** staff /cases/signals · **Features:** TRS-F04 · **Actions:** TRS-P18, TRS-P19  
**Inputs:** 3 field(s) · **Validation:** Reason for each resolution; a rule needs a test file  
**States:** Empty: 'No signals to check.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S04 / TRS-S05, TRS-S12, TRS-S19"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No signals to check.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S05, TRS-S12, TRS-S19"]
 H --> P["Back/cancel: TRS-S04"]
```

### FLOW-TRS-S09 — TRS-S09: Contact support

**Source:** [TRS-S09 specification](../screens/trust-platform.md#trs-s09-contact-support)  
**Purpose:** Reach a person with the right context  
**Access:** Everyone  
**Entry / exits:** Help, error pages, TRS-S03 / TRS-S10  
**Route:** /help/contact · **Features:** TRS-F05, PLT-F13 · **Actions:** TRS-P20  
**Inputs:** 7 field(s) · **Validation:** Field table  
**States:** Sent: 'We have your request HD-4T8P1C. A person will answer by 18:00 today.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Help, error pages, TRS-S03 / TRS-S10"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S09 — Contact support"]
 H --> I["User/system action: TRS-P20"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Confirm source-defined outcome/state: Sent: 'We have your request HD-4T8P1C. A person will answer by 18:00 today.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S10"]
 H --> P["Back/cancel: TRS-S03"]
```

### FLOW-TRS-S10 — TRS-S10: My support requests

**Source:** [TRS-S10 specification](../screens/trust-platform.md#trs-s10-my-support-requests)  
**Purpose:** Follow and answer in one thread  
**Access:** Owner  
**Entry / exits:** Person menu, notice / TRS-S13  
**Route:** /help/requests, /help/requests/{ticketId} · **Features:** TRS-F05 · **Actions:** TRS-P21, TRS-P22  
**Inputs:** 0 field(s) · **Validation:** Reply 1 to 5,000 characters; rating 1 to 5  
**States:** Empty: 'You have no support requests.' Solved: 'Is it solved? Reply within 14 days to open it again.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Person menu, notice / TRS-S13"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S10 — My support requests"]
 H --> I["User/system action: TRS-P21, TRS-P22"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'You have no support requests.' Solved: 'Is it solved? Reply within 14 days to open it again.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S13"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-TRS-S11 — TRS-S11: Support desk

**Source:** [TRS-S11 specification](../screens/trust-platform.md#trs-s11-support-desk)  
**Purpose:** Answer tickets with the least access  
**Access:** trust.ticket.read, trust.ticket.reply  
**Entry / exits:** TRS-S21 / TRS-S12, TRS-S20  
**Route:** staff /support, /support/{ticketId} · **Features:** TRS-F05 · **Actions:** TRS-P23, TRS-P24, TRS-P25, TRS-P26, TRS-P29  
**Inputs:** 4 field(s) · **Validation:** Access field table  
**States:** Empty: 'No tickets are waiting.' Access refused: 'The person did not agree. Continue without access.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S21 / TRS-S12, TRS-S20"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No tickets are waiting.' Access refused: 'The person did not agree. Continue without access.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S12, TRS-S20"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S12 — TRS-S12: Account (staff)

**Source:** [TRS-S12 specification](../screens/trust-platform.md#trs-s12-account-staff)  
**Purpose:** Find an account and act under policy  
**Access:** identity.account.read; each action by its own permission  
**Entry / exits:** TRS-S05, TRS-S11 / TRS-S20  
**Route:** staff /accounts, /accounts/{accountId} · **Features:** TRS-F08, TRS-F05 · **Actions:** TRS-P30, TRS-P31, TRS-P32, TRS-P33, IDN-P83, SKL-P34  
**Inputs:** 6 field(s) · **Validation:** Name needs a second detail; reason and reference for each action  
**States:** No result: 'No account matches. Check the spelling or use the account ID.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S05, TRS-S11 / TRS-S20"]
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
 L -->|Success| M["Confirm source-defined outcome/state: No result: 'No account matches. Check the spelling or use the account ID.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S20"]
 H --> P["Back/cancel: TRS-S05, TRS-S11"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S13 — TRS-S13: Support access

**Source:** [TRS-S13 specification](../screens/trust-platform.md#trs-s13-support-access)  
**Purpose:** Agree, refuse, stop and see staff access  
**Access:** Account owner; step-up to agree  
**Entry / exits:** Push, TRS-S10 / TRS-S02  
**Route:** /settings/safety/access, and a request dialog · **Features:** TRS-F05 · **Actions:** TRS-P27, TRS-P28, TRS-P29  
**Inputs:** 0 field(s) · **Validation:** At least one area to agree  
**States:** Empty: 'Nobody from our staff has looked at your account.' Refused: 'We will help you without access.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Push, TRS-S10 / TRS-S02"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S13 — Support access"]
 H --> I["User/system action: TRS-P27, TRS-P28, TRS-P29"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'Nobody from our staff has looked at your account.' Refused: 'We will help you without access.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S02"]
 H --> P["Back/cancel: TRS-S10"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S14 — TRS-S14: Approvals

**Source:** [TRS-S14 specification](../screens/trust-platform.md#trs-s14-approvals)  
**Purpose:** Second look at sensitive actions  
**Access:** Any staff role; decides only with the action's permission  
**Entry / exits:** Notice, TRS-S21 / record concerned  
**Route:** staff /access/approvals · **Features:** TRS-F06, TRS-F07 · **Actions:** TRS-P40, TRS-P41  
**Inputs:** 0 field(s) · **Validation:** Reason needed to reject  
**States:** Empty: 'Nothing waits for your approval.' Changed: 'The record changed after this request. Ask for a new one.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notice, TRS-S21 / record concerned"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S14 — Approvals"]
 H --> I["User/system action: TRS-P40, TRS-P41"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'Nothing waits for your approval.' Changed: 'The record changed after this request. Ask for a new one.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S15 — TRS-S15: Audit log

**Source:** [TRS-S15 specification](../screens/trust-platform.md#trs-s15-audit-log)  
**Purpose:** Find who did what and prove completeness  
**Access:** trust.audit.read; trust.org_audit.read  
**Entry / exits:** TRS-S21, organization settings / record  
**Route:** staff /audit; organization /o/{orgHandle}/settings/audit · **Features:** TRS-F06 · **Actions:** TRS-P42, TRS-P43, TRS-P44  
**Inputs:** 0 field(s) · **Validation:** Period required; reason for export  
**States:** No match: 'No entries match these filters in this period.' Broken chain: red banner with the first position and incident link

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S21, organization settings / record"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S15 — Audit log"]
 H --> I["User/system action: TRS-P42, TRS-P43, TRS-P44"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: No match: 'No entries match these filters in this period.' Broken chain: red banner with the first position and incident link"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S16 — TRS-S16: Configuration

**Source:** [TRS-S16 specification](../screens/trust-platform.md#trs-s16-configuration)  
**Purpose:** Change a setting safely  
**Access:** trust.config.read; change trust.config.manage  
**Entry / exits:** TRS-S21 / TRS-S14  
**Route:** staff /config, /config/{key} · **Features:** TRS-F07 · **Actions:** TRS-P45, TRS-P46, TRS-P47  
**Inputs:** 7 field(s) · **Validation:** Type and range at once  
**States:** Waiting: 'Waiting for a second person until 11 January, 10:00.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S21 / TRS-S14"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Waiting: 'Waiting for a second person until 11 January, 10:00.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S14"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S17 — TRS-S17: Feature flags

**Source:** [TRS-S17 specification](../screens/trust-platform.md#trs-s17-feature-flags)  
**Purpose:** Control exposure; stop a broken function  
**Access:** trust.config.read; trust.flag.manage  
**Entry / exits:** TRS-S16 / TRS-S14  
**Route:** staff /config/flags, /config/flags/{key} · **Features:** TRS-F07 · **Actions:** TRS-P49, TRS-P50, TRS-P51  
**Inputs:** 7 field(s) · **Validation:** Field table  
**States:** Empty: 'No flags match.' Expired flags have a warning label

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S16 / TRS-S14"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No flags match.' Expired flags have a warning label"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S14"]
 H --> P["Back/cancel: TRS-S16"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S18 — TRS-S18: Policy documents

**Source:** [TRS-S18 specification](../screens/trust-platform.md#trs-s18-policy-documents)  
**Purpose:** Write, date and publish policies; let people read every version  
**Access:** trust.policy.publish; public reading  
**Entry / exits:** TRS-S16, footer / TRS-S14  
**Route:** staff /config/policies, /config/policies/{slug}; public reading at /policies/{policySlug} · **Features:** TRS-F07 · **Actions:** TRS-P52, TRS-P53, TRS-P54  
**Inputs:** 6 field(s) · **Validation:** Field table  
**States:** Missing language, public: 'This text is not available in Hindi yet. You can read it in English.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S16, footer / TRS-S14"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S18 — Policy documents"]
 H --> I["User/system action: TRS-P52, TRS-P53, TRS-P54"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Confirm source-defined outcome/state: Missing language, public: 'This text is not available in Hindi yet. You can read it in English.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S14"]
 H --> P["Back/cancel: TRS-S16"]
```

### FLOW-TRS-S19 — TRS-S19: Organization (staff)

**Source:** [TRS-S19 specification](../screens/trust-platform.md#trs-s19-organization-staff)  
**Purpose:** Read an organization's state and restrict or restore it  
**Access:** organizations.organization.read; actions by their permission  
**Entry / exits:** TRS-S05, TRS-S08 / TRS-S14, ORG verification  
**Route:** staff /organizations, /organizations/{orgId} · **Features:** TRS-F08 · **Actions:** TRS-P34, TRS-P35, TRS-P36  
**Inputs:** 0 field(s) · **Validation:** Case, reason and end date, as TRS-S12  
**States:** No result: 'No organization matches.' Waiting: 'Restriction waits for a second person.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S05, TRS-S08 / TRS-S14, ORG verification"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S19 — Organization (staff)"]
 H --> I["User/system action: TRS-P34, TRS-P35, TRS-P36"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: No result: 'No organization matches.' Waiting: 'Restriction waits for a second person.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S14"]
 H --> P["Back/cancel: TRS-S05, TRS-S08"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S20 — TRS-S20: Merge accounts

**Source:** [TRS-S20 specification](../screens/trust-platform.md#trs-s20-merge-accounts)  
**Purpose:** Join two accounts of one person without loss  
**Access:** Person with both accounts and step-up; staff identity.account.merge  
**Entry / exits:** TRS-S12, TRS-S10 / TRS-S14  
**Route:** staff /accounts/merges/{mergeId}; person /settings/account/merge/{mergeId} · **Features:** TRS-F08 · **Actions:** TRS-P37, TRS-P38, TRS-P39  
**Inputs:** 0 field(s) · **Validation:** Both proofs within 10 minutes; every conflict chosen  
**States:** Blocked: 'These accounts cannot be joined now, because a payout is still open. Try again after it is settled.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S12, TRS-S10 / TRS-S14"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S20 — Merge accounts"]
 H --> I["User/system action: TRS-P37, TRS-P38, TRS-P39"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Blocked: 'These accounts cannot be joined now, because a payout is still open. Try again after it is settled.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S14"]
 H --> P["Back/cancel: TRS-S12, TRS-S10"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S21 — TRS-S21: Staff home and dashboard

**Source:** [TRS-S21 specification](../screens/trust-platform.md#trs-s21-staff-home-and-dashboard)  
**Purpose:** See what needs me and how the platform is doing  
**Access:** trust.dashboard.read; sections by role  
**Entry / exits:** Sign-in / every staff screen  
**Route:** staff / · **Features:** TRS-F09 · **Actions:** TRS-P55  
**Inputs:** 0 field(s) · **Validation:** Period at most 24 months  
**States:** Nothing urgent: 'No target is at risk right now.' Stale: 'Last updated 3 hours ago'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Sign-in / every staff screen"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S21 — Staff home and dashboard"]
 H --> I["User/system action: TRS-P55"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Nothing urgent: 'No target is at risk right now.' Stale: 'Last updated 3 hours ago'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S22 — TRS-S22: Privacy desk

**Source:** [TRS-S22 specification](../screens/trust-platform.md#trs-s22-privacy-desk)  
**Purpose:** Finish data requests and manage holds on time  
**Access:** identity.data_request.manage; trust.legal_hold.manage  
**Entry / exits:** TRS-S21 / TRS-S14, TRS-S23  
**Route:** staff /privacy, /privacy/holds · **Features:** TRS-F10 · **Actions:** TRS-P56, TRS-P57, TRS-P58, TRS-P59, TRS-P60  
**Inputs:** 5 field(s) · **Validation:** Refusal needs a listed ground  
**States:** Empty: 'No requests need a person.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S21 / TRS-S14, TRS-S23"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No requests need a person.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S14, TRS-S23"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-TRS-S23 — TRS-S23: Grievances and demands

**Source:** [TRS-S23 specification](../screens/trust-platform.md#trs-s23-grievances-and-demands)  
**Purpose:** Answer formal complaints and authority demands inside their time  
**Access:** trust.grievance.handle  
**Entry / exits:** TRS-S22 / TRS-S05, TRS-S14  
**Route:** staff /privacy/grievances, /privacy/grievances/{grievanceId} · **Features:** TRS-F10 · **Actions:** TRS-P62, TRS-P63  
**Inputs:** 0 field(s) · **Validation:** Answer 20 to 5,000 characters; all four demand fields required  
**States:** Empty: 'No open grievances.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S22 / TRS-S05, TRS-S14"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S23 — Grievances and demands"]
 H --> I["User/system action: TRS-P62, TRS-P63"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No open grievances.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S05, TRS-S14"]
 H --> P["Back/cancel: TRS-S22"]
```

### FLOW-TRS-S24 — TRS-S24: Grievance form and transparency page

**Source:** [TRS-S24 specification](../screens/trust-platform.md#trs-s24-grievance-form-and-transparency-page)  
**Purpose:** Let anyone complain to a named officer and see how the platform acts  
**Access:** Public  
**Entry / exits:** Footer / reference page  
**Route:** /policies/grievance, /transparency · **Features:** TRS-F10 · **Actions:** TRS-P61, TRS-P64  
**Inputs:** 7 field(s) · **Validation:** Field table  
**States:** Before the first report: 'The first report will be published in {month}.' Sent: 'Your complaint GR-9W3K7D is received. {Officer} will answer by {date}.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Footer / reference page"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S24 — Grievance form and transparency page"]
 H --> I["User/system action: TRS-P61, TRS-P64"]
 I --> J{Required inputs and policy conditions valid?}
 J -->|No| K["Show source-defined field validation; preserve safe response; no decision/write"]
 K --> H
 J -->|Yes| L["Perform action; record actor, purpose, approval and audit evidence as required"]
 L -->|Success| M["Confirm source-defined outcome/state: Before the first report: 'The first report will be published in {month}.' Sent: 'Your complaint GR-9W3K7D is received. {Officer} will answer"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-TRS-S25 — TRS-S25: Staff access

**Source:** [TRS-S25 specification](../screens/trust-platform.md#trs-s25-staff-access)  
**Purpose:** Give, end and review staff roles  
**Access:** identity.staff_role.manage; read trust.audit.read  
**Entry / exits:** TRS-S21 / TRS-S14  
**Route:** staff /access · **Features:** TRS-F06 · **Actions:** TRS-P65, TRS-P66  
**Inputs:** 0 field(s) · **Validation:** role one of the staff roles, ends_at at most 12 months ahead, reason 20 to 1,000; auditor cannot hold another role  
**States:** Reviews empty: 'All reviews are complete until {date}.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S21 / TRS-S14"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["TRS-S25 — Staff access"]
 H --> I["User/system action: TRS-P65, TRS-P66"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Reviews empty: 'All reviews are complete until {date}.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S14"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S01 — PLT-S01: Notifications

**Source:** [PLT-S01 specification](../screens/trust-platform.md#plt-s01-notifications)  
**Purpose:** One list of news across contexts  
**Access:** Signed-in person  
**Entry / exits:** Bell / the item, PLT-S02  
**Route:** /notifications, and a panel from the header · **Features:** PLT-F01 · **Actions:** PLT-P01, PLT-P02, PLT-P06  
**Inputs:** 0 field(s) · **Validation:** None  
**States:** Empty: 'Nothing new. Interviews, answers and deadlines will appear here.' Subject gone: 'This is no longer available.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Bell / the item, PLT-S02"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S01 — Notifications"]
 H --> I["User/system action: PLT-P01, PLT-P02, PLT-P06"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'Nothing new. Interviews, answers and deadlines will appear here.' Subject gone: 'This is no longer available.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): PLT-S02"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S02 — PLT-S02: Notification settings

**Source:** [PLT-S02 specification](../screens/trust-platform.md#plt-s02-notification-settings)  
**Purpose:** Choose what arrives where and when  
**Access:** Signed-in person; one-click unsubscribe opens a result page without sign-in  
**Entry / exits:** PLT-S01, email footer / —  
**Route:** /settings/notifications · **Features:** PLT-F01 · **Actions:** PLT-P03, PLT-P04, PLT-P05, PLT-P83, PLT-P84  
**Inputs:** 6 field(s) · **Validation:** Quiet hours differ  
**States:** Push blocked by the browser: how to allow it there. Unsubscribed: 'You will get no more emails about courses. Change this'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PLT-S01, email footer / —"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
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
 L -->|Success| M["Confirm source-defined outcome/state: Push blocked by the browser: how to allow it there. Unsubscribed: 'You will get no more emails about courses. Change this'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel: PLT-S01"]
```

### FLOW-PLT-S03 — PLT-S03: Home

**Source:** [PLT-S03 specification](../screens/trust-platform.md#plt-s03-home)  
**Purpose:** The next useful action  
**Access:** Everyone in their active context  
**Entry / exits:** Sign-in, switcher / any task  
**Route:** /home; /o/{orgHandle}/home; /teach, /mentor and the other spaces · **Features:** PLT-F02, PLT-F04 · **Actions:** PLT-P11, PLT-P12, PLT-P22  
**Inputs:** 0 field(s) · **Validation:** Snooze never past the deadline  
**States:** New person: 'Start here: choose the work you want to do next.' Nothing waits: 'You are up to date.' and the next plan step

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Sign-in, switcher / any task"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S03 — Home"]
 H --> I["User/system action: PLT-P11, PLT-P12, PLT-P22"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: New person: 'Start here: choose the work you want to do next.' Nothing waits: 'You are up to date.' and the next plan step"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S04 — PLT-S04: Search

**Source:** [PLT-S04 specification](../screens/trust-platform.md#plt-s04-search)  
**Purpose:** Find any permitted object  
**Access:** Everyone; public results without sign-in  
**Entry / exits:** /, Ctrl+K / object pages  
**Route:** /search?q=&type=; field in the header · **Features:** PLT-F03 · **Actions:** PLT-P13, PLT-P14, PLT-P21, PLT-P16  
**Inputs:** 0 field(s) · **Validation:** 1 to 200 characters  
**States:** No result: 'Nothing matches 'data analist pune'. Did you mean 'data analyst'? You can also remove the filter Pune.' Index down: 'Search is limited at the moment. You can still browse jobs and courses.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: /, Ctrl+K / object pages"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S04 — Search"]
 H --> I["User/system action: PLT-P13, PLT-P14, PLT-P21, PLT-P16"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: No result: 'Nothing matches 'data analist pune'. Did you mean 'data analyst'? You can also remove the filter Pune.' Index down: 'Search is l"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S05 — PLT-S05: Saved searches

**Source:** [PLT-S05 specification](../screens/trust-platform.md#plt-s05-saved-searches)  
**Purpose:** Return to a search  
**Access:** Signed-in person  
**Entry / exits:** PLT-S04 / PLT-S04  
**Route:** /search/saved · **Features:** PLT-F03 · **Actions:** PLT-P15, PLT-P16, PLT-P17, PLT-P18  
**Inputs:** 0 field(s) · **Validation:** Unique name: 'You already have a search with this name'  
**States:** Empty: 'Save a search to open it again in one step. For new jobs, use a job alert.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PLT-S04 / PLT-S04"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S05 — Saved searches"]
 H --> I["User/system action: PLT-P15, PLT-P16, PLT-P17, PLT-P18"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'Save a search to open it again in one step. For new jobs, use a job alert.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): PLT-S04"]
 H --> P["Back/cancel: PLT-S04"]
```

### FLOW-PLT-S06 — PLT-S06: Why this suggestion

**Source:** [PLT-S06 specification](../screens/trust-platform.md#plt-s06-why-this-suggestion)  
**Purpose:** Explain and control suggestions  
**Access:** Adults; for others the settings page explains why there are none  
**Entry / exits:** Item menu / IDN consent centre  
**Route:** Panel on any suggestion; settings at /settings/privacy#suggestions · **Features:** PLT-F04 · **Actions:** PLT-P23, PLT-P24, IDN-P51  
**Inputs:** 0 field(s) · **Validation:** None  
**States:** Off: 'Personal suggestions are off. You see picks by our team.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Item menu / IDN consent centre"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S06 — Why this suggestion"]
 H --> I["User/system action: PLT-P23, PLT-P24, IDN-P51"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Off: 'Personal suggestions are off. You see picks by our team.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S07 — PLT-S07: Command menu

**Source:** [PLT-S07 specification](../screens/trust-platform.md#plt-s07-command-menu)  
**Purpose:** Reach an action by typing  
**Access:** Signed-in person; permitted actions only  
**Entry / exits:** Any page / any page  
**Route:** Overlay on Ctrl+K, Cmd+K or > · **Features:** PLT-F05 · **Actions:** PLT-P25, PLT-P14  
**Inputs:** 0 field(s) · **Validation:** 100 characters  
**States:** No match: 'No action matches. Press Enter to search for it.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Any page / any page"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S07 — Command menu"]
 H --> I["User/system action: PLT-P25, PLT-P14"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: No match: 'No action matches. Press Enter to search for it.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S08 — PLT-S08: Upload and my files

**Source:** [PLT-S08 specification](../screens/trust-platform.md#plt-s08-upload-and-my-files)  
**Purpose:** Add a file safely; see and clear storage  
**Access:** Signed-in person  
**Entry / exits:** Any form / PLT-S09  
**Route:** Component in forms; list at /settings/data/files · **Features:** PLT-F06 · **Actions:** PLT-P26, PLT-P27, PLT-P28, PLT-P29, PLT-P30, PLT-P31  
**Inputs:** 3 field(s) · **Validation:** Before sending: type, size, storage  
**States:** Rejected: 'We could not accept this file because it did not pass the safety check.' Empty list: 'Files you add to your profile, projects and messages appear here.' Paused: 'Upload paused at 60%. It continues when you are online.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Any form / PLT-S09"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Rejected: 'We could not accept this file because it did not pass the safety check.' Empty list: 'Files you add to your profile, projects and"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): PLT-S09"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S09 — PLT-S09: Media and captions

**Source:** [PLT-S09 specification](../screens/trust-platform.md#plt-s09-media-and-captions)  
**Purpose:** Watch at the right quality; correct captions  
**Access:** Reader with the owner's right; editor: file owner  
**Entry / exits:** Lesson, post, PLT-S08 / the page before  
**Route:** Player in pages; editor at /files/{fileId}/captions · **Features:** PLT-F06 · **Actions:** PLT-P29, PLT-P32  
**Inputs:** 0 field(s) · **Validation:** Cues do not overlap; at most 200 characters  
**States:** Processing: 'Your video is being prepared. You can leave this page.' Automatic captions: label 'Automatic captions, not checked yet'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Lesson, post, PLT-S08 / the page before"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S09 — Media and captions"]
 H --> I["User/system action: PLT-P29, PLT-P32"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Processing: 'Your video is being prepared. You can leave this page.' Automatic captions: label 'Automatic captions, not checked yet'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel: PLT-S08"]
```

### FLOW-PLT-S10 — PLT-S10: AI draft

**Source:** [PLT-S10 specification](../screens/trust-platform.md#plt-s10-ai-draft)  
**Purpose:** Get a draft and decide what to do with it  
**Access:** platform.ai.use; use case active  
**Entry / exits:** A button that names the task / the form  
**Route:** Panel beside the form that asks · **Features:** PLT-F07 · **Actions:** PLT-P33, PLT-P34, PLT-P35  
**Inputs:** 0 field(s) · **Validation:** Input length by use case  
**States:** Test open: 'AI help is off while your test is open.' Limit: 'You have used today's AI drafts. You can continue by hand.' Provider down: 'No suggestion this time. You can continue by hand.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: A button that names the task / the form"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S10 — AI draft"]
 H --> I["User/system action: PLT-P33, PLT-P34, PLT-P35"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Test open: 'AI help is off while your test is open.' Limit: 'You have used today's AI drafts. You can continue by hand.' Provider down: 'No "]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S11 — PLT-S11: AI settings and history

**Source:** [PLT-S11 specification](../screens/trust-platform.md#plt-s11-ai-settings-and-history)  
**Purpose:** See and control AI use  
**Access:** Person; organization platform.ai_policy.manage  
**Entry / exits:** PLT-S10, settings / IDN consent centre  
**Route:** /settings/privacy/ai; organization /o/{orgHandle}/settings/ai · **Features:** PLT-F07 · **Actions:** PLT-P36, PLT-P40, IDN-P51  
**Inputs:** 0 field(s) · **Validation:** Limit: 'Enter an amount of 0 or more'  
**States:** Empty: 'You have not used AI help yet.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PLT-S10, settings / IDN consent centre"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S11 — AI settings and history"]
 H --> I["User/system action: PLT-P36, PLT-P40, IDN-P51"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'You have not used AI help yet.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel: PLT-S10"]
```

### FLOW-PLT-S12 — PLT-S12: AI governance

**Source:** [PLT-S12 specification](../screens/trust-platform.md#plt-s12-ai-governance)  
**Purpose:** Register, test, release and stop use cases  
**Access:** platform.ai_policy.manage, platform.ai_model.manage  
**Entry / exits:** TRS-S16 / TRS-S14  
**Route:** staff /config/ai, /config/ai/{useCaseKey} · **Features:** PLT-F07 · **Actions:** PLT-P37, PLT-P38, PLT-P39, PLT-P40  
**Inputs:** 13 field(s) · **Validation:** Field table; release only after a passed evaluation  
**States:** Empty: 'No use cases are registered.' Failed: 'Evaluation did not pass: 91 of 100, needed 95.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S16 / TRS-S14"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No use cases are registered.' Failed: 'Evaluation did not pass: 91 of 100, needed 95.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S14"]
 H --> P["Back/cancel: TRS-S16"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S13 — PLT-S13: Offline and data saver

**Source:** [PLT-S13 specification](../screens/trust-platform.md#plt-s13-offline-and-data-saver)  
**Purpose:** Prepare for no connection and see what waits to be sent  
**Access:** Learner; anyone with offline drafts  
**Entry / exits:** Player, banner / the item  
**Route:** /settings/offline; 'Download' in the player; banner everywhere · **Features:** PLT-F08 · **Actions:** PLT-P41, PLT-P42, PLT-P43, PLT-P44  
**Inputs:** 0 field(s) · **Validation:** Quality one of text, audio, 240p, 480p, 720p; enough space  
**States:** Empty: 'Download a module to study without a connection.' Waiting: '3 changes are waiting to be sent.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Player, banner / the item"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S13 — Offline and data saver"]
 H --> I["User/system action: PLT-P41, PLT-P42, PLT-P43, PLT-P44"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'Download a module to study without a connection.' Waiting: '3 changes are waiting to be sent.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S14 — PLT-S14: Metrics

**Source:** [PLT-S14 specification](../screens/trust-platform.md#plt-s14-metrics)  
**Purpose:** Define figures once and read them  
**Access:** platform.analytics.read; platform.metric.manage  
**Entry / exits:** TRS-S21 / —  
**Route:** staff /config/metrics, /config/metrics/{key} · **Features:** PLT-F09 · **Actions:** PLT-P46, PLT-P47, PLT-P48  
**Inputs:** 10 field(s) · **Validation:** Field table  
**States:** Empty: 'No metric matches.' Small group: 'Not shown, because fewer than 10 people are in this group.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S21 / —"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No metric matches.' Small group: 'Not shown, because fewer than 10 people are in this group.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel: TRS-S21"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S15 — PLT-S15: Connected apps

**Source:** [PLT-S15 specification](../screens/trust-platform.md#plt-s15-connected-apps)  
**Purpose:** See and end links to other services  
**Access:** Person; organization platform.connector.manage  
**Entry / exits:** Settings / provider sign-in  
**Route:** /settings/connections; organization /o/{orgHandle}/settings/connections · **Features:** PLT-F10, PLT-F11 · **Actions:** PLT-P49, PLT-P50, PLT-P51, PLT-P59, PLT-P60  
**Inputs:** 0 field(s) · **Validation:** Removal states its effect  
**States:** Empty: 'No other service is connected.' Needs attention: 'Reconnect to keep your project up to date. Last contact on 2 March.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Settings / provider sign-in"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S15 — Connected apps"]
 H --> I["User/system action: PLT-P49, PLT-P50, PLT-P51, PLT-P59, PLT-P60"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No other service is connected.' Needs attention: 'Reconnect to keep your project up to date. Last contact on 2 March.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S16 — PLT-S16: API clients

**Source:** [PLT-S16 specification](../screens/trust-platform.md#plt-s16-api-clients)  
**Purpose:** Create, test and submit a client; review it  
**Access:** platform.api_client.manage; staff platform.partner.approve  
**Entry / exits:** PLT-S15 / PLT-S17  
**Route:** /o/{orgHandle}/settings/connections/clients; staff review /config/clients · **Features:** PLT-F10 · **Actions:** PLT-P52, PLT-P53, PLT-P54, PLT-P55, PLT-P56  
**Inputs:** 7 field(s) · **Validation:** Field table  
**States:** Empty: 'Connect your HR system or website. Create a client and test it with sample data first.' Secret: 'Copy this secret now. You cannot see it again.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PLT-S15 / PLT-S17"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'Connect your HR system or website. Create a client and test it with sample data first.' Secret: 'Copy this secret now. You cannot se"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): PLT-S17"]
 H --> P["Back/cancel: PLT-S15"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S17 — PLT-S17: Webhooks

**Source:** [PLT-S17 specification](../screens/trust-platform.md#plt-s17-webhooks)  
**Purpose:** Receive events and repair gaps  
**Access:** platform.webhook.manage  
**Entry / exits:** PLT-S16 / —  
**Route:** /o/{orgHandle}/settings/connections/webhooks · **Features:** PLT-F10 · **Actions:** PLT-P61, PLT-P62, PLT-P63, PLT-P64, PLT-P65  
**Inputs:** 0 field(s) · **Validation:** url required, https and public: 'Enter a public https address'; event_types at least one: 'Choose an event'  
**States:** Empty: 'Add an address to hear about applications and hires at once.' Failing: 'No successful delivery since 09:10. It will be switched off on 13 January.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PLT-S16 / —"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S17 — Webhooks"]
 H --> I["User/system action: PLT-P61, PLT-P62, PLT-P63, PLT-P64, PLT-P65"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'Add an address to hear about applications and hires at once.' Failing: 'No successful delivery since 09:10. It will be switched off "]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel: PLT-S16"]
 H --> Q{Step-up, approval, purpose and separation rules still satisfied?}
 Q -->|No| R["Block action or request independent approval; retain audit trail"]
 Q -->|Yes| S["Proceed only within current least-privilege grant"]
```

### FLOW-PLT-S18 — PLT-S18: Authorize an app

**Source:** [PLT-S18 specification](../screens/trust-platform.md#plt-s18-authorize-an-app)  
**Purpose:** Let a person decide about sharing data with an app  
**Access:** Signed-in adult  
**Entry / exits:** Partner app / partner app  
**Route:** /authorize · **Features:** PLT-F10 · **Actions:** PLT-P57  
**Inputs:** 0 field(s) · **Validation:** Optional items can be left out; a résumé or evidence item is chosen by the person  
**States:** Bad request: 'This app sent a request we cannot accept. Nothing was shared.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Partner app / partner app"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S18 — Authorize an app"]
 H --> I["User/system action: PLT-P57"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Bad request: 'This app sent a request we cannot accept. Nothing was shared.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S19 — PLT-S19: Availability and calendar

**Source:** [PLT-S19 specification](../screens/trust-platform.md#plt-s19-availability-and-calendar)  
**Purpose:** See appointments and set free hours  
**Access:** Signed-in person  
**Entry / exits:** Header / PLT-S21, item  
**Route:** /calendar; rules at /calendar/availability · **Features:** PLT-F11 · **Actions:** PLT-P66, PLT-P67, PLT-P69, PLT-P70, PLT-P73, PLT-P50  
**Inputs:** 8 field(s) · **Validation:** Field table  
**States:** Empty: 'No appointments this week.' Changed hours: '2 confirmed meetings are outside your new hours. They stay as they are.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Header / PLT-S21, item"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No appointments this week.' Changed hours: '2 confirmed meetings are outside your new hours. They stay as they are.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): PLT-S21"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S20 — PLT-S20: Choose a time

**Source:** [PLT-S20 specification](../screens/trust-platform.md#plt-s20-choose-a-time)  
**Purpose:** Agree on a time in the person's own zone  
**Access:** Party to the booking  
**Entry / exits:** JOB, REC, MNT, EVT / confirmation  
**Route:** Step inside a booking or interview page · **Features:** PLT-F11 · **Actions:** PLT-P68  
**Inputs:** 0 field(s) · **Validation:** One time  
**States:** No time: 'No shared time in these two weeks. Look at later dates or ask for other times.' Taken: 'Someone just took this time. These are close: …' Before R4: 'Your outside calendar is not checked.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB, REC, MNT, EVT / confirmation"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S20 — Choose a time"]
 H --> I["User/system action: PLT-P68"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: No time: 'No shared time in these two weeks. Look at later dates or ask for other times.' Taken: 'Someone just took this time. These are clo"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S21 — PLT-S21: Meeting room

**Source:** [PLT-S21 specification](../screens/trust-platform.md#plt-s21-meeting-room)  
**Purpose:** Test devices, meet, leave a clean record  
**Access:** Participants; host controls platform.meeting.host  
**Entry / exits:** Reminder, calendar / the owner's follow-up page  
**Route:** /meet/{roomId} · **Features:** PLT-F11 · **Actions:** PLT-P71, PLT-P72  
**Inputs:** 0 field(s) · **Validation:** None required except the recording answer  
**States:** Early: 'The room opens at 09:50.' Host missing after 10 minutes: 'The host has not joined. We have told them.' Weak connection: 'We turned off your picture to keep the sound clear.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Reminder, calendar / the owner's follow-up page"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S21 — Meeting room"]
 H --> I["User/system action: PLT-P71, PLT-P72"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Early: 'The room opens at 09:50.' Host missing after 10 minutes: 'The host has not joined. We have told them.' Weak connection: 'We turned o"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S22 — PLT-S22: Language and region

**Source:** [PLT-S22 specification](../screens/trust-platform.md#plt-s22-language-and-region)  
**Purpose:** Set language, zone and display  
**Access:** Everyone; visitors choose language in the footer  
**Entry / exits:** Person menu / —  
**Route:** /settings/preferences · **Features:** PLT-F12, PLT-F08 · **Actions:** PLT-P74, PLT-P75, IDN-P84  
**Inputs:** 5 field(s) · **Validation:** Lists only  
**States:** Load failed: 'We could not load Hindi. English is shown for now.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Person menu / —"]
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
 L -->|Success| M["Confirm source-defined outcome/state: Load failed: 'We could not load Hindi. English is shown for now.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S23 — PLT-S23: Translations

**Source:** [PLT-S23 specification](../screens/trust-platform.md#plt-s23-translations)  
**Purpose:** Translate and review texts in context  
**Access:** platform.translation.manage  
**Entry / exits:** TRS-S16 / —  
**Route:** staff /config/translations · **Features:** PLT-F12 · **Actions:** PLT-P76, PLT-P77  
**Inputs:** 0 field(s) · **Validation:** text required, within the limit, same placeholders: 'Keep {name} in the text'; review by another person  
**States:** Empty: 'Nothing to translate in this list.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S16 / —"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S23 — Translations"]
 H --> I["User/system action: PLT-P76, PLT-P77"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'Nothing to translate in this list.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel: TRS-S16"]
```

### FLOW-PLT-S24 — PLT-S24: Help centre

**Source:** [PLT-S24 specification](../screens/trust-platform.md#plt-s24-help-centre)  
**Purpose:** Find an answer or a person  
**Access:** Public; editor platform.help.manage  
**Entry / exits:** Header / PLT-S25, TRS-S09  
**Route:** /help; panel on any page; editor at staff /config/help · **Features:** PLT-F13 · **Actions:** PLT-P78, PLT-P81, PLT-P82  
**Inputs:** 0 field(s) · **Validation:** As the editor fields  
**States:** No result: 'No article matches. Contact support and we will answer.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Header / PLT-S25, TRS-S09"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S24 — Help centre"]
 H --> I["User/system action: PLT-P78, PLT-P81, PLT-P82"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: No result: 'No article matches. Contact support and we will answer.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): PLT-S25, TRS-S09"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S25 — PLT-S25: Help article

**Source:** [PLT-S25 specification](../screens/trust-platform.md#plt-s25-help-article)  
**Purpose:** Answer one question  
**Access:** Public  
**Entry / exits:** PLT-S24, errors / the page concerned, TRS-S09  
**Route:** /help/{articleSlug} · **Features:** PLT-F13 · **Actions:** PLT-P79, PLT-P80  
**Inputs:** 0 field(s) · **Validation:** None  
**States:** Feature not available to the person: 'This needs the role Recruiter. Your administrator can give it.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PLT-S24, errors / the page concerned, TRS-S09"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S25 — Help article"]
 H --> I["User/system action: PLT-P79, PLT-P80"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Feature not available to the person: 'This needs the role Recruiter. Your administrator can give it.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S09"]
 H --> P["Back/cancel: PLT-S24"]
```

### FLOW-PLT-S26 — PLT-S26: App start and permissions

**Source:** [PLT-S26 specification](../screens/trust-platform.md#plt-s26-app-start-and-permissions)  
**Purpose:** Start safely, explain permissions, handle old versions  
**Access:** App users  
**Entry / exits:** App, link, push / the target  
**Route:** In the native apps · **Features:** PLT-F14, PLT-F01 · **Actions:** PLT-P83, PLT-P84, PLT-P85  
**Inputs:** 0 field(s) · **Validation:** None  
**States:** Blocked version: 'This version is no longer safe to use. Update the app, or continue on the web.' Offline: opens downloads

```mermaid
flowchart TD
 A([Start]) --> B["Entry: App, link, push / the target"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S26 — App start and permissions"]
 H --> I["User/system action: PLT-P83, PLT-P84, PLT-P85"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Blocked version: 'This version is no longer safe to use. Update the app, or continue on the web.' Offline: opens downloads"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Destination not stated by screen ID; mark OPEN or return to parent/support"]
 H --> P["Back/cancel to previous permitted context"]
```

### FLOW-PLT-S27 — PLT-S27: Messages and delivery

**Source:** [PLT-S27 specification](../screens/trust-platform.md#plt-s27-messages-and-delivery)  
**Purpose:** Edit templates and keep delivery healthy  
**Access:** platform.health.read, platform.template.manage, platform.broadcast.send  
**Entry / exits:** TRS-S21 / TRS-S14  
**Route:** staff /operations/messages · **Features:** PLT-F01 · **Actions:** PLT-P07, PLT-P08, PLT-P09  
**Inputs:** 0 field(s) · **Validation:** subject 1 to 120, body 1 to 5,000, push_text 1 to 120, both languages; broadcast needs a test and send_at from now  
**States:** Healthy: 'All channels are inside their targets.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S21 / TRS-S14"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S27 — Messages and delivery"]
 H --> I["User/system action: PLT-P07, PLT-P08, PLT-P09"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Healthy: 'All channels are inside their targets.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S14"]
 H --> P["Back/cancel: TRS-S21"]
```

### FLOW-PLT-S28 — PLT-S28: Search health

**Source:** [PLT-S28 specification](../screens/trust-platform.md#plt-s28-search-health)  
**Purpose:** Keep results fresh and useful  
**Access:** platform.health.read; platform.search.reindex  
**Entry / exits:** TRS-S21 / TRS-S14  
**Route:** staff /operations/search · **Features:** PLT-F03 · **Actions:** PLT-P19, PLT-P20  
**Inputs:** 0 field(s) · **Validation:** Weights add up to 100  
**States:** Rebuild: 'Old index is in use until the new one is complete, 62%.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S21 / TRS-S14"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S28 — Search health"]
 H --> I["User/system action: PLT-P19, PLT-P20"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Rebuild: 'Old index is in use until the new one is complete, 62%.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S14"]
 H --> P["Back/cancel: TRS-S21"]
```

### FLOW-PLT-S29 — PLT-S29: Event replay and background work

**Source:** [PLT-S29 specification](../screens/trust-platform.md#plt-s29-event-replay-and-background-work)  
**Purpose:** Find and repair failed events and stuck work  
**Access:** platform.health.read; platform.event.replay; platform.job.manage  
**Entry / exits:** TRS-S21 / TRS-S14  
**Route:** staff /operations/events · **Features:** PLT-F01, TRS-F09 · **Actions:** PLT-P86, PLT-P87, PLT-P88, PLT-P89  
**Inputs:** 0 field(s) · **Validation:** reason 20 to 1,000; over 1,000 events needs a second person  
**States:** Empty: 'No failed events.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: TRS-S21 / TRS-S14"]
 B --> C{Identity, staff/customer role, scope, case relationship and grant valid?}
 C -->|No| D["Deny safely; no private content, case detail, identity data or staff-only metadata disclosure"]
 C -->|Yes| E["Load case/account/platform state and verify permitted access purpose"]
 E --> F{Required data, audit and dependent services ready?}
 F -->|No| G["Loading/timeout/maintenance/error; preserve safe case draft and retry or contact support"]
 G -->|Retry| E
 F -->|Yes| H["PLT-S29 — Event replay and background work"]
 H --> I["User/system action: PLT-P86, PLT-P87, PLT-P88, PLT-P89"]
 I --> L["Perform action; check separation of duties and record attributable audit evidence"]
 L -->|Success| M["Confirm source-defined outcome/state: Empty: 'No failed events.'"]
 L -->|Failure/conflict| N["Show accurate error; do not expose restricted content or claim case/config/data change succeeded"]
 M --> O["Next screen(s): TRS-S14"]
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

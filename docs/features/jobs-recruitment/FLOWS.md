# Screen Flows — Jobs and Recruitment (JOB / REC)

**Status:** DRAFT · 38 source-derived screen flow diagrams · documentation-only.  
**Authority:** [Canonical screens](SCREENS.md), [feature specifications](SPEC.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Information Architecture](../../03-experience/INFORMATION_ARCHITECTURE.md).  
**Validation:** Source-derived drafts only; every interaction, permission, decision, state transition, notification, destination, and diagram render remains to be independently audited.

## Module maps

### JOB

```mermaid
flowchart TD
 JOB_S01["JOB-S01 Job search"]
 JOB_S02["JOB-S02 Job page"]
 JOB_S03["JOB-S03 Saved jobs and alerts"]
 JOB_S04["JOB-S04 Apply"]
 JOB_S05["JOB-S05 My applications"]
 JOB_S06["JOB-S06 Application detail"]
 JOB_S07["JOB-S07 Suggested jobs"]
 JOB_S08["JOB-S08 Employer reviews"]
 JOB_S09["JOB-S09 Write a review"]
 JOB_S10["JOB-S10 Pay insight"]
 JOB_S11["JOB-S11 Referrals"]
 JOB_S12["JOB-S12 Job posts"]
 JOB_S13["JOB-S13 Post editor"]
 JOB_S14["JOB-S14 Post overview"]
 JOB_S15["JOB-S15 Promote a job"]
 JOB_S16["JOB-S16 Channels and import"]
 JOB_S17["JOB-S17 Post review (staff)"]
 JOB_S01 --> JOB_S02
 JOB_S01 --> JOB_S03
 JOB_S02 --> JOB_S04
 JOB_S02 --> JOB_S08
 JOB_S02 --> JOB_S10
 JOB_S02 --> JOB_S11
 JOB_S03 --> JOB_S02
 JOB_S04 --> JOB_S06
 JOB_S05 --> JOB_S06
 JOB_S05 --> REC_S08
 JOB_S05 --> REC_S12
 JOB_S06 --> REC_S08
 JOB_S06 --> REC_S12
 JOB_S07 --> JOB_S02
 JOB_S08 --> JOB_S09
 JOB_S09 --> JOB_S08
 JOB_S10 --> JOB_S01
 JOB_S11 --> JOB_S04
 JOB_S12 --> JOB_S13
 JOB_S12 --> JOB_S14
 JOB_S12 --> REC_S03
 JOB_S13 --> JOB_S14
 JOB_S13 --> REC_S03
 JOB_S14 --> JOB_S15
 JOB_S14 --> REC_S03
 JOB_S14 --> REC_S13
 JOB_S16 --> JOB_S13
```

### REC

```mermaid
flowchart TD
 REC_S01["REC-S01 Hiring home"]
 REC_S02["REC-S02 Requisition"]
 REC_S03["REC-S03 Pipeline"]
 REC_S04["REC-S04 Candidate"]
 REC_S05["REC-S05 Screening checks"]
 REC_S06["REC-S06 Send a test"]
 REC_S07["REC-S07 Plan interview"]
 REC_S08["REC-S08 Choose interview time"]
 REC_S09["REC-S09 Interviews and scorecard"]
 REC_S10["REC-S10 Decision"]
 REC_S11["REC-S11 Offer"]
 REC_S12["REC-S12 Offer to the candidate"]
 REC_S13["REC-S13 Replies due"]
 REC_S14["REC-S14 Find people"]
 REC_S15["REC-S15 Pools and outreach"]
 REC_S16["REC-S16 Employer contact"]
 REC_S17["REC-S17 Hiring settings"]
 REC_S18["REC-S18 Hiring reports"]
 REC_S19["REC-S19 Clients and submissions"]
 REC_S20["REC-S20 Confirm submission"]
 REC_S21["REC-S21 Hire handover"]
 REC_S01 --> REC_S03
 REC_S01 --> REC_S09
 REC_S01 --> REC_S11
 REC_S01 --> REC_S13
 REC_S02 --> JOB_S13
 REC_S03 --> REC_S04
 REC_S03 --> REC_S05
 REC_S03 --> REC_S13
 REC_S04 --> REC_S06
 REC_S04 --> REC_S07
 REC_S04 --> REC_S10
 REC_S04 --> REC_S11
 REC_S05 --> REC_S04
 REC_S05 --> REC_S10
 REC_S06 --> REC_S04
 REC_S07 --> REC_S04
 REC_S07 --> REC_S09
 REC_S09 --> REC_S10
 REC_S10 --> REC_S11
 REC_S10 --> REC_S13
 REC_S11 --> REC_S12
 REC_S11 --> REC_S21
 REC_S12 --> JOB_S06
 REC_S13 --> REC_S04
 REC_S13 --> REC_S10
 REC_S14 --> REC_S15
 REC_S15 --> REC_S04
 REC_S16 --> JOB_S02
 REC_S16 --> REC_S20
 REC_S17 --> REC_S03
 REC_S18 --> REC_S13
 REC_S18 --> JOB_S12
 REC_S19 --> REC_S03
 REC_S19 --> JOB_S13
 REC_S20 --> JOB_S04
```

## Individual screen flows

### FLOW-JOB-S01 — JOB-S01: Job search

**Source:** [JOB-S01 screen specification](SCREENS.md#job-s01-job-search)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Work, Jobs; PLT-S04, [link] links"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S01 — Job search"]
 H --> I["User interaction: Search and filter JOB-P12; save or hide JOB-P15; create alert JOB-P18; open"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; re-check current access and resource state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S02, JOB-S03, CAM-S01, JOB-S07, PRO-S12"]
 H --> P["Back/cancel to previous safe navigation context"]
```

### FLOW-JOB-S02 — JOB-S02: Job page

**Source:** [JOB-S02 screen specification](SCREENS.md#job-s02-job-page)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S01, JOB-S03, JOB-S07, links"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S02 — Job page"]
 H --> I["User interaction: Read JOB-P13; fit JOB-P14; save JOB-P15; apply JOB-P22; ask for a referral JOB-P43; report (CMP-48)"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; re-check current access and resource state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S04, JOB-S08, JOB-S10, JOB-S11, ORG-S10"]
 H --> P["Back/cancel: JOB-S01, JOB-S03, JOB-S07"]
```

### FLOW-JOB-S03 — JOB-S03: Saved jobs and alerts

**Source:** [JOB-S03 screen specification](SCREENS.md#job-s03-saved-jobs-and-alerts)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S01, digests"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S03 — Saved jobs and alerts"]
 H --> I["User interaction: JOB-P16, JOB-P17, JOB-P18, JOB-P19, JOB-P20, JOB-P21, JOB-P15 (note)"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S02"]
 H --> P["Back/cancel: JOB-S01"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S03; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S04 — JOB-S04: Apply

**Source:** [JOB-S04 screen specification](SCREENS.md#job-s04-apply)
**States:** No evidence: 'You have no evidence for these skills yet. You can apply without it.' Post changed: 'The employer changed this job on 12 January: city, start date.' Sent: 'Your application was sent. Example Foods plans to answer by 26 January.' Preview, before 'Submit': what a later withdrawal can and cannot undo, and what stays in the employer's record. File: remove other people's personal data first.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S02, JOB-S11, REC-S20"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S04 — Apply"]
 H --> I["User interaction: JOB-P22, JOB-P25, JOB-P26, JOB-P27, JOB-P29"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S06, PRO-S06"]
 H --> P["Back/cancel: JOB-S02, JOB-S11, REC-S20"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S04; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S05 — JOB-S05: My applications

**Source:** [JOB-S05 screen specification](SCREENS.md#job-s05-my-applications)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Work, Applications; PLT-S01"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S05 — My applications"]
 H --> I["User interaction: JOB-P23, JOB-P29"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S06, REC-S08, REC-S12, CAR-S10"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S05; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S06 — JOB-S06: Application detail

**Source:** [JOB-S06 screen specification](SCREENS.md#job-s06-application-detail)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S05, notifications"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S06 — Application detail"]
 H --> I["User interaction: JOB-P24, JOB-P28, JOB-P52, JOB-P53, REC-P17, REC-P57, apply again JOB-P22, review request in the thread answered by REC-P30, JOB-P29 (own copy of a finished application)"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S08, REC-S12, ASM-S08 for a test, MSG-S02 for messages, CAR-S09, PLT-S20, PRJ-S03"]
 H --> P["Back/cancel: JOB-S05"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S06; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S07 — JOB-S07: Suggested jobs

**Source:** [JOB-S07 screen specification](SCREENS.md#job-s07-suggested-jobs)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Home, JOB-S01"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S07 — Suggested jobs"]
 H --> I["User interaction: JOB-P30, JOB-P31, JOB-P15"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S02"]
 H --> P["Back/cancel: JOB-S01"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S07; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S08 — JOB-S08: Employer reviews

**Source:** [JOB-S08 screen specification](SCREENS.md#job-s08-employer-reviews)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Organization page, JOB-S02"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S08 — Employer reviews"]
 H --> I["User interaction: JOB-P32, JOB-P36"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; re-check current access and resource state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S09"]
 H --> P["Back/cancel: JOB-S02"]
```

### FLOW-JOB-S09 — JOB-S09: Write a review

**Source:** [JOB-S09 screen specification](SCREENS.md#job-s09-write-a-review)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S08, prompt"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S09 — Write a review"]
 H --> I["User interaction: JOB-P33, JOB-P34, JOB-P35"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S08"]
 H --> P["Back/cancel: JOB-S08"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S09; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S10 — JOB-S10: Pay insight

**Source:** [JOB-S10 screen specification](SCREENS.md#job-s10-pay-insight)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S02, JOB-S13, offer comparison"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S10 — Pay insight"]
 H --> I["User interaction: JOB-P37, JOB-P38, JOB-P39"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; re-check current access and resource state"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S01"]
 H --> P["Back/cancel: JOB-S02, JOB-S13"]
```

### FLOW-JOB-S11 — JOB-S11: Referrals

**Source:** [JOB-S11 screen specification](SCREENS.md#job-s11-referrals)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S02, notifications"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S11 — Referrals"]
 H --> I["User interaction: JOB-P43, JOB-P44, JOB-P45, JOB-P49"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S04"]
 H --> P["Back/cancel: JOB-S02"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S11; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S12 — JOB-S12: Job posts

**Source:** [JOB-S12 screen specification](SCREENS.md#job-s12-job-posts)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Hiring, Jobs"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S12 — Job posts"]
 H --> I["User interaction: JOB-P02, JOB-P01, JOB-P08, JOB-P11"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S13, JOB-S14, REC-S03, JOB-S16"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S12; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S13 — JOB-S13: Post editor

**Source:** [JOB-S13 screen specification](SCREENS.md#job-s13-post-editor)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S12, REC-S02"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S13 — Post editor"]
 H --> I["User interaction: JOB-P01, JOB-P03, JOB-P04, JOB-P05, JOB-P06"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S14, REC-S03, ASM-S06, CAM-S03, JOB-S10, SKL-S06"]
 H --> P["Back/cancel: JOB-S12, REC-S02"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S13; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S14 — JOB-S14: Post overview

**Source:** [JOB-S14 screen specification](SCREENS.md#job-s14-post-overview)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S12, JOB-S13"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S14 — Post overview"]
 H --> I["User interaction: JOB-P07, JOB-P08, JOB-P09, JOB-P10, JOB-P11, JOB-P46, JOB-P47, JOB-P50 (also cancels a schedule or discards a draft)"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S15, REC-S03, REC-S13"]
 H --> P["Back/cancel: JOB-S12, JOB-S13"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S14; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S15 — JOB-S15: Promote a job

**Source:** [JOB-S15 screen specification](SCREENS.md#job-s15-promote-a-job)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S14"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S15 — Promote a job"]
 H --> I["User interaction: JOB-P40, JOB-P41, JOB-P42"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): PAY-S02; [return] JOB-S14 with the results tab"]
 H --> P["Back/cancel: JOB-S14"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S15; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S16 — JOB-S16: Channels and import

**Source:** [JOB-S16 screen specification](SCREENS.md#job-s16-channels-and-import)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ORG-S07 settings, JOB-S12"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S16 — Channels and import"]
 H --> I["User interaction: JOB-P47, JOB-P48, JOB-P50"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S13; [external] the hiring system or board account the organization connects (INT-53)"]
 H --> P["Back/cancel: JOB-S12"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S16; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S17 — JOB-S17: Post review (staff)

**Source:** [JOB-S17 screen specification](SCREENS.md#job-s17-post-review-staff)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S04"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S17 — Post review (staff)"]
 H --> I["User interaction: JOB-P51"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): [next] next case in TRS-S04, or TRS-S04 when none waits; JOB-S14 shows the decision to the employer"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S17; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S01 — REC-S01: Hiring home

**Source:** [REC-S01 screen specification](SCREENS.md#rec-s01-hiring-home)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): IDN-S09 context switcher, IDN-S03 sign-in"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S01 — Hiring home"]
 H --> I["User interaction: REC-P02, REC-P20, REC-P42"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S03, REC-S09, REC-S11, REC-S13, CAM-S27, FRL-S19"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S01; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S02 — REC-S02: Requisition

**Source:** [REC-S02 screen specification](SCREENS.md#rec-s02-requisition)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Hiring, Requisitions; PLT-S01 approval notice"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S02 — Requisition"]
 H --> I["User interaction: REC-P01, REC-P02, REC-P03, REC-P04, REC-P05, REC-P06, REC-P07"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S13"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S02; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S03 — REC-S03: Pipeline

**Source:** [REC-S03 screen specification](SCREENS.md#rec-s03-pipeline)
**States:** Empty: 'No applications yet. The job has been open for 2 days.' Conflict: 'Asha moved this candidate to Interview at 10:42. Your move was not made.' Bulk: '58 of 60 will be rejected. 2 were never opened.' Organization restricted: applications are paused. Paused by the candidate: moves, decisions and messages are off.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S12, REC-S01"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S03 — Pipeline"]
 H --> I["User interaction: REC-P08, REC-P10, REC-P11, REC-P13, REC-P61, REC-P67, REC-P07"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S04, REC-S05, REC-S13, REC-S06, REC-S14"]
 H --> P["Back/cancel: JOB-S12, REC-S01"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S03; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S04 — REC-S04: Candidate

**Source:** [REC-S04 screen specification](SCREENS.md#rec-s04-candidate)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S03, REC-S05, REC-S13"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S04 — Candidate"]
 H --> I["User interaction: REC-P09, REC-P10, REC-P12, REC-P13, REC-P14, REC-P16, REC-P18, REC-P39"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S06, REC-S07, REC-S10, REC-S11"]
 H --> P["Back/cancel: REC-S03, REC-S05, REC-S13"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S04; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S05 — REC-S05: Screening checks

**Source:** [REC-S05 screen specification](SCREENS.md#rec-s05-screening-checks)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S03"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S05 — Screening checks"]
 H --> I["User interaction: REC-P08, REC-P14, REC-P39"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S04, REC-S10"]
 H --> P["Back/cancel: REC-S03"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S05; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S06 — REC-S06: Send a test

**Source:** [REC-S06 screen specification](SCREENS.md#rec-s06-send-a-test)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S03, REC-S04"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S06 — Send a test"]
 H --> I["User interaction: REC-P15"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S04"]
 H --> P["Back/cancel: REC-S03, REC-S04"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S06; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S07 — REC-S07: Plan interview

**Source:** [REC-S07 screen specification](SCREENS.md#rec-s07-plan-interview)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S04"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S07 — Plan interview"]
 H --> I["User interaction: REC-P19, REC-P21, REC-P22"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S04, REC-S09"]
 H --> P["Back/cancel: REC-S04"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S07; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S08 — REC-S08: Choose interview time

**Source:** [REC-S08 screen specification](SCREENS.md#rec-s08-choose-interview-time)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01, JOB-S06"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S08 — Choose interview time"]
 H --> I["User interaction: REC-P24, REC-P25, REC-P17"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): PLT-S21, or ASM-S19 for a technical interview; [return] JOB-S06, PLT-S20"]
 H --> P["Back/cancel: JOB-S06"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S08; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S09 — REC-S09: Interviews and scorecard

**Source:** [REC-S09 screen specification](SCREENS.md#rec-s09-interviews-and-scorecard)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S01, calendar"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S09 — Interviews and scorecard"]
 H --> I["User interaction: REC-P20, REC-P23, REC-P26, REC-P27, REC-P28"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S10, ASM-S19"]
 H --> P["Back/cancel: REC-S01"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S09; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S10 — REC-S10: Decision

**Source:** [REC-S10 screen specification](SCREENS.md#rec-s10-decision)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S04, REC-S05, REC-S09"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S10 — Decision"]
 H --> I["User interaction: REC-P26, REC-P28, REC-P29, REC-P30"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S11, REC-S13"]
 H --> P["Back/cancel: REC-S04, REC-S05, REC-S09"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S10; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S11 — REC-S11: Offer

**Source:** [REC-S11 screen specification](SCREENS.md#rec-s11-offer)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S10, REC-S01"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S11 — Offer"]
 H --> I["User interaction: REC-P31, REC-P32, REC-P33, REC-P34, REC-P35, REC-P36"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S12, REC-S21"]
 H --> P["Back/cancel: REC-S10, REC-S01"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S11; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S12 — REC-S12: Offer to the candidate

**Source:** [REC-S12 screen specification](SCREENS.md#rec-s12-offer-to-the-candidate)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Notification, JOB-S06"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S12 — Offer to the candidate"]
 H --> I["User interaction: REC-P37, REC-P38"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S06, CAR-S10 offer comparison"]
 H --> P["Back/cancel: JOB-S06"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S12; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S13 — REC-S13: Replies due

**Source:** [REC-S13 screen specification](SCREENS.md#rec-s13-replies-due)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S01, JOB-S14"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S13 — Replies due"]
 H --> I["User interaction: REC-P42, REC-P39, REC-P40, REC-P11"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S04, REC-S10"]
 H --> P["Back/cancel: REC-S01, JOB-S14"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S13; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S14 — REC-S14: Find people

**Source:** [REC-S14 screen specification](SCREENS.md#rec-s14-find-people)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Navigation, REC-S03"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S14 — Find people"]
 H --> I["User interaction: REC-P43, REC-P46, REC-P48"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S15"]
 H --> P["Back/cancel: REC-S03"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S14; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S15 — REC-S15: Pools and outreach

**Source:** [REC-S15 screen specification](SCREENS.md#rec-s15-pools-and-outreach)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S14"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S15 — Pools and outreach"]
 H --> I["User interaction: REC-P44, REC-P45, REC-P46, REC-P47, REC-P48"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): messages, REC-S04"]
 H --> P["Back/cancel: REC-S14"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S15; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S16 — REC-S16: Employer contact

**Source:** [REC-S16 screen specification](SCREENS.md#rec-s16-employer-contact)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01, [person menu] settings"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S16 — Employer contact"]
 H --> I["User interaction: REC-P49, REC-P50, REC-P51, REC-P68"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): MSG-S01, JOB-S02, REC-S20"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S16; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S17 — REC-S17: Hiring settings

**Source:** [REC-S17 screen specification](SCREENS.md#rec-s17-hiring-settings)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ORG-S07"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S17 — Hiring settings"]
 H --> I["User interaction: REC-P40, REC-P41, REC-P52, REC-P53, REC-P54"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S03"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S17; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S18 — REC-S18: Hiring reports

**Source:** [REC-S18 screen specification](SCREENS.md#rec-s18-hiring-reports)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Reports"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S18 — Hiring reports"]
 H --> I["User interaction: REC-P55, REC-P56"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S13, JOB-S12"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S18; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S19 — REC-S19: Clients and submissions

**Source:** [REC-S19 screen specification](SCREENS.md#rec-s19-clients-and-submissions)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Hiring, Clients"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S19 — Clients and submissions"]
 H --> I["User interaction: REC-P58, REC-P59, REC-P60, REC-P61, REC-P62"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S03, JOB-S13"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S19; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S20 — REC-S20: Confirm submission

**Source:** [REC-S20 screen specification](SCREENS.md#rec-s20-confirm-submission)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Notification, email invitation, REC-S16"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S20 — Confirm submission"]
 H --> I["User interaction: REC-P63"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S04"]
 H --> P["Back/cancel: REC-S16"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S20; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S21 — REC-S21: Hire handover

**Source:** [REC-S21 screen specification](SCREENS.md#rec-s21-hire-handover)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S11"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S21 — Hire handover"]
 H --> I["User interaction: REC-P64, REC-P65, REC-P66, REC-P32 (mark conditions)"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next, depending on the action (screen inventory): [stay] sent state on this screen; [external] the receiving HR system through INT-51; REC-S04"]
 H --> P["Back/cancel: REC-S11"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S21; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

## Batch notes

- 38 / 38 first-class JOB/REC screens have DRAFT diagrams in this companion.
- Arrows use only screen IDs stated explicitly in source navigation. Cross-domain wording without a screen ID is an unresolved mapping, not an inferred screen.
- Job application, recruitment pipeline, candidate consent, interview and offer states require separate state-transition audits; navigation diagrams do not replace those models.
- Third-party assessment, calendar, email, messaging and payment handoffs must be drawn only where the canonical feature/integration specifications identify the actor, trigger and return outcome.
- No nested modal/wizard inventory is claimed by the first-class screen count.

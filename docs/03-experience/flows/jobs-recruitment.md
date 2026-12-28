# Screen Flows — Jobs and Recruitment (JOB / REC)

**Status:** DRAFT · 38 source-derived screen flow diagrams · documentation-only.  
**Authority:** [Canonical screens](../screens/jobs-recruitment.md), [feature specifications](../../01-product/features/jobs-recruitment.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Information Architecture](../INFORMATION_ARCHITECTURE.md).  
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

**Source:** [JOB-S01 screen specification](../screens/jobs-recruitment.md#job-s01-job-search)  
**Purpose:** Find open jobs that meet hard needs  
**Access:** Everyone; UJ-02, UJ-03, UJ-04, UJ-27  
**Entry / exits:** Navigation, search, links / JOB-S02, JOB-S03  
**Route:** /jobs · **Features:** JOB-F02, JOB-F04, JOB-F10 · **Actions:** Search and filter JOB-P12; save or hide JOB-P15; create alert JOB-P18; open  
**Input fields:** 0 · **Validation:** 'Pay at least' needs an amount and a currency; a radius needs a city  
**States:** Empty: 'No open jobs match all your filters. 'Within 25 km' removes the most. Widen it, or get an alert when a job appears.' Search down: 'Search is limited at the moment. These are the newest jobs.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Navigation, search, links / JOB-S02, JOB-S03"]
 B --> E["Load public content; require sign-in only for protected actions"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S01 — Job search"]
 H --> I["User interaction: Search and filter JOB-P12; save or hide JOB-P15; create alert JOB-P18; open"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Confirm source-defined result: Empty: 'No open jobs match all your filters. 'Within 25 km' removes the most. Widen it, or get an alert when a job appears.' Search down: 'Search is l"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S02, JOB-S03"]
 H --> P["Back/cancel to previous safe navigation context"]
```

### FLOW-JOB-S02 — JOB-S02: Job page

**Source:** [JOB-S02 screen specification](../screens/jobs-recruitment.md#job-s02-job-page)  
**Purpose:** Decide whether to apply  
**Access:** Everyone; fit for signed-in adults  
**Entry / exits:** JOB-S01, JOB-S03, JOB-S07, links / JOB-S04, JOB-S08, JOB-S10, JOB-S11  
**Route:** /jobs/{jobId}/{slug} · **Features:** JOB-F03, JOB-F11 · **Actions:** Read JOB-P13; fit JOB-P14; save JOB-P15; apply JOB-P22; ask for a referral JOB-P43; report (CMP-48)  
**Input fields:** 0 · **Validation:** Field constraints in source screen spec.  
**States:** No profile data: 'Add your skills to see what you already meet.' Closed: 'This job closed on 9 February 2027. Here are open jobs like it.' Fit error: 'We could not compare your profile now. You can still apply.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB-S01, JOB-S03, JOB-S07, links / JOB-S04, JOB-S08, JOB-S10, JOB-S11"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S02 — Job page"]
 H --> I["User interaction: Read JOB-P13; fit JOB-P14; save JOB-P15; apply JOB-P22; ask for a referral JOB-P43; report (CMP-48)"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Confirm source-defined result: No profile data: 'Add your skills to see what you already meet.' Closed: 'This job closed on 9 February 2027. Here are open jobs like it.' Fit error: "]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S04, JOB-S08, JOB-S10, JOB-S11"]
 H --> P["Back/cancel: JOB-S01, JOB-S03, JOB-S07"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S02; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S03 — JOB-S03: Saved jobs and alerts

**Source:** [JOB-S03 screen specification](../screens/jobs-recruitment.md#job-s03-saved-jobs-and-alerts)  
**Purpose:** Return to jobs and control alerts  
**Access:** Signed-in adults, own data  
**Entry / exits:** JOB-S01, digests / JOB-S02  
**Route:** /jobs/saved (tabs Saved, Alerts, Hidden) · **Features:** JOB-F04 · **Actions:** JOB-P16, JOB-P17, JOB-P18, JOB-P19, JOB-P20, JOB-P21, JOB-P15 (note)  
**Input fields:** 5 · **Validation:** Field constraints in source screen spec.  
**States:** Saved: 'Save a job to compare it later. We remind you before it closes.' Alerts: 'Turn a search into an alert and we tell you about new jobs.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB-S01, digests / JOB-S02"]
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
 L -->|Success| M["Confirm source-defined result: Saved: 'Save a job to compare it later. We remind you before it closes.' Alerts: 'Turn a search into an alert and we tell you about new jobs.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S02"]
 H --> P["Back/cancel: JOB-S01"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S03; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S04 — JOB-S04: Apply

**Source:** [JOB-S04 screen specification](../screens/jobs-recruitment.md#job-s04-apply)  
**Purpose:** Send one complete application that the person has checked  
**Access:** Signed-in adults  
**Entry / exits:** JOB-S02, JOB-S11, REC-S20 / JOB-S06  
**Route:** /jobs/{jobId}/{slug}/apply · **Features:** JOB-F05 · **Actions:** JOB-P22, JOB-P25, JOB-P26, JOB-P27, JOB-P29  
**Input fields:** 10 · **Validation:** On each step and before the preview  
**States:** No evidence: 'You have no evidence for these skills yet. You can apply without it.' Post changed: 'The employer changed this job on 12 January: city, start date.' Sent: 'Your application was sent. Example Foods plans to answer by 26 January.' Preview, before 'Submit': what a later withdrawal can and cannot undo, and what stays in the employer's record. File: remove other people's personal data first.

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB-S02, JOB-S11, REC-S20 / JOB-S06"]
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
 L -->|Success| M["Confirm source-defined result: No evidence: 'You have no evidence for these skills yet. You can apply without it.' Post changed: 'The employer changed this job on 12 January: city, "]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S06"]
 H --> P["Back/cancel: JOB-S02, JOB-S11, REC-S20"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S04; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S05 — JOB-S05: My applications

**Source:** [JOB-S05 screen specification](../screens/jobs-recruitment.md#job-s05-my-applications)  
**Purpose:** See what needs action and what is waiting  
**Access:** Signed-in adults, own data  
**Entry / exits:** Navigation, notifications / JOB-S06, REC-S08, REC-S12  
**Route:** /applications · **Features:** JOB-F06 · **Actions:** JOB-P23, JOB-P29  
**Input fields:** 0 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Your applications appear here with their real status. Find a job to start.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Navigation, notifications / JOB-S06, REC-S08, REC-S12"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S05 — My applications"]
 H --> I["User interaction: JOB-P23, JOB-P29"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Confirm source-defined result: Empty: 'Your applications appear here with their real status. Find a job to start.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S06, REC-S08, REC-S12"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S05; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S06 — JOB-S06: Application detail

**Source:** [JOB-S06 screen specification](../screens/jobs-recruitment.md#job-s06-application-detail)  
**Purpose:** Understand the status and act  
**Access:** The candidate  
**Entry / exits:** JOB-S05, notifications / REC-S08, REC-S12, test in ASM, messages  
**Route:** /applications/{applicationId} · **Features:** JOB-F06, REC-F05, REC-F12 · **Actions:** JOB-P24, JOB-P28, JOB-P52, JOB-P53, REC-P17, REC-P57, apply again JOB-P22, review request in the thread answered by REC-P30, JOB-P29 (own copy of a finished application)  
**Input fields:** 7 · **Validation:** Reminder only 3 days after the reply date  
**States:** Late: 'The employer planned to answer by 26 January. That date has passed.' Withdrawn: 'You withdrew. The employer can no longer open your résumé.' Organization restricted: 'This employer is under review. Do not pay or send documents.' Ended by the platform: 'This application closed without a decision.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB-S05, notifications / REC-S08, REC-S12, test in ASM, messages"]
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
 L -->|Success| M["Confirm source-defined result: Late: 'The employer planned to answer by 26 January. That date has passed.' Withdrawn: 'You withdrew. The employer can no longer open your résumé.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S08, REC-S12"]
 H --> P["Back/cancel: JOB-S05"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S06; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S07 — JOB-S07: Suggested jobs

**Source:** [JOB-S07 screen specification](../screens/jobs-recruitment.md#job-s07-suggested-jobs)  
**Purpose:** See a few jobs with reasons, and correct them  
**Access:** Signed-in adults  
**Entry / exits:** Home, JOB-S01 / JOB-S02  
**Route:** /jobs/suggested · **Features:** JOB-F07 · **Actions:** JOB-P30, JOB-P31, JOB-P15  
**Input fields:** 0 · **Validation:** Field constraints in source screen spec.  
**States:** No consent: 'These jobs are not personalized. Turn on suggestions to use your goal and skills.' Empty: 'Add a goal or three skills to get suggestions.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Home, JOB-S01 / JOB-S02"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S07 — Suggested jobs"]
 H --> I["User interaction: JOB-P30, JOB-P31, JOB-P15"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Confirm source-defined result: No consent: 'These jobs are not personalized. Turn on suggestions to use your goal and skills.' Empty: 'Add a goal or three skills to get suggestions."]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S02"]
 H --> P["Back/cancel: JOB-S01"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S07; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S08 — JOB-S08: Employer reviews

**Source:** [JOB-S08 screen specification](../screens/jobs-recruitment.md#job-s08-employer-reviews)  
**Purpose:** Read confirmed experiences; for the employer, reply or report  
**Access:** Everyone; reply with jobs.employer_review.respond  
**Entry / exits:** Organization page, JOB-S02 / JOB-S09  
**Route:** /organizations/{orgHandle}/reviews; employer view /o/{orgHandle}/page/reviews · **Features:** JOB-F08 · **Actions:** JOB-P32, JOB-P36  
**Input fields:** 1 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'No reviews yet. People who worked or interviewed here can write one.' Under the floor: 'Averages appear from 10 reviews.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Organization page, JOB-S02 / JOB-S09"]
 B --> E["Load public content; require sign-in only for protected actions"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S08 — Employer reviews"]
 H --> I["User interaction: JOB-P32, JOB-P36"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Confirm source-defined result: Empty: 'No reviews yet. People who worked or interviewed here can write one.' Under the floor: 'Averages appear from 10 reviews.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S09"]
 H --> P["Back/cancel: JOB-S02"]
```

### FLOW-JOB-S09 — JOB-S09: Write a review

**Source:** [JOB-S09 screen specification](../screens/jobs-recruitment.md#job-s09-write-a-review)  
**Purpose:** Share an experience without being exposed  
**Access:** Signed-in, eligible people  
**Entry / exits:** JOB-S08, prompt / JOB-S08  
**Route:** /organizations/{orgHandle}/reviews/new · **Features:** JOB-F08 · **Actions:** JOB-P33, JOB-P34, JOB-P35  
**Input fields:** 5 · **Validation:** Field constraints in source screen spec.  
**States:** Not eligible: 'To review this employer, verify that you worked there or interviewed through TalentSphere.' Sent: 'We check your review within 3 working days. It is published without your name.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB-S08, prompt / JOB-S08"]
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
 L -->|Success| M["Confirm source-defined result: Not eligible: 'To review this employer, verify that you worked there or interviewed through TalentSphere.' Sent: 'We check your review within 3 workin"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S08"]
 H --> P["Back/cancel: JOB-S08"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S09; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S10 — JOB-S10: Pay insight

**Source:** [JOB-S10 screen specification](../screens/jobs-recruitment.md#job-s10-pay-insight)  
**Purpose:** See pay figures and their limits  
**Access:** Everyone; adding pay needs sign-in  
**Entry / exits:** JOB-S02, JOB-S13, offer comparison / JOB-S01  
**Route:** /pay · **Features:** JOB-F09 · **Actions:** JOB-P37, JOB-P38, JOB-P39  
**Input fields:** 8 · **Validation:** Field constraints in source screen spec.  
**States:** Suppressed: 'Too few people contributed for Pune. Figures for Maharashtra are available.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB-S02, JOB-S13, offer comparison / JOB-S01"]
 B --> E["Load public content; require sign-in only for protected actions"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S10 — Pay insight"]
 H --> I["User interaction: JOB-P37, JOB-P38, JOB-P39"]
 I --> J{Inputs and business rules valid?}
 J -->|No| K["Inline validation; preserve safe answers; link to exact field rule"]
 K --> H
 J -->|Yes| L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Confirm source-defined result: Suppressed: 'Too few people contributed for Pune. Figures for Maharashtra are available.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S01"]
 H --> P["Back/cancel: JOB-S02, JOB-S13"]
```

### FLOW-JOB-S11 — JOB-S11: Referrals

**Source:** [JOB-S11 screen specification](../screens/jobs-recruitment.md#job-s11-referrals)  
**Purpose:** Ask for and give accountable referrals  
**Access:** Signed-in adults; giving needs membership of the employer  
**Entry / exits:** JOB-S02, notifications / JOB-S04  
**Route:** /referrals (tabs Asked, Received, Given) · **Features:** JOB-F11 · **Actions:** JOB-P43, JOB-P44, JOB-P45, JOB-P49  
**Input fields:** 9 · **Validation:** Field constraints in source screen spec.  
**States:** Asked: 'Ask someone who knows your work at a company you want to join.' Declined: 'Not able to refer you.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB-S02, notifications / JOB-S04"]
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
 L -->|Success| M["Confirm source-defined result: Asked: 'Ask someone who knows your work at a company you want to join.' Declined: 'Not able to refer you.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S04"]
 H --> P["Back/cancel: JOB-S02"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S11; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S12 — JOB-S12: Job posts

**Source:** [JOB-S12 screen specification](../screens/jobs-recruitment.md#job-s12-job-posts)  
**Purpose:** See all posts, what is late and what needs attention  
**Access:** jobs.posting.read  
**Entry / exits:** Navigation / JOB-S13, JOB-S14, REC-S03  
**Route:** /o/{orgHandle}/jobs · **Features:** JOB-F01 · **Actions:** JOB-P02, JOB-P01, JOB-P08, JOB-P11  
**Input fields:** 0 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Post your first job. You can prepare it before your organization is verified.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Navigation / JOB-S13, JOB-S14, REC-S03"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["JOB-S12 — Job posts"]
 H --> I["User interaction: JOB-P02, JOB-P01, JOB-P08, JOB-P11"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Confirm source-defined result: Empty: 'Post your first job. You can prepare it before your organization is verified.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S13, JOB-S14, REC-S03"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S12; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S13 — JOB-S13: Post editor

**Source:** [JOB-S13 screen specification](../screens/jobs-recruitment.md#job-s13-post-editor)  
**Purpose:** Write, check and publish a post, or change a live one  
**Access:** jobs.posting.create, jobs.posting.update; publish with jobs.posting.publish  
**Entry / exits:** JOB-S12, REC-S02 / JOB-S14, REC-S03  
**Route:** /o/{orgHandle}/jobs/{jobId}/edit · **Features:** JOB-F01, REC-F03 · **Actions:** JOB-P01, JOB-P03, JOB-P04, JOB-P05, JOB-P06  
**Input fields:** 43 · **Validation:** Drafts save incomplete; publishing checks everything  
**States:** Held: 'Our team checks this post by 13 January, 18:00. Reason: it mentions a deposit.' Published: 'Your job is live.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB-S12, REC-S02 / JOB-S14, REC-S03"]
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
 L -->|Success| M["Confirm source-defined result: Held: 'Our team checks this post by 13 January, 18:00. Reason: it mentions a deposit.' Published: 'Your job is live.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S14, REC-S03"]
 H --> P["Back/cancel: JOB-S12, REC-S02"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S13; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S14 — JOB-S14: Post overview

**Source:** [JOB-S14 screen specification](../screens/jobs-recruitment.md#job-s14-post-overview)  
**Purpose:** See versions, state and figures; pause, confirm or close  
**Access:** jobs.posting.read; actions by permission  
**Entry / exits:** JOB-S12, JOB-S13 / JOB-S15, REC-S03, REC-S13  
**Route:** /o/{orgHandle}/jobs/{jobId}/post · **Features:** JOB-F01, JOB-F12 · **Actions:** JOB-P07, JOB-P08, JOB-P09, JOB-P10, JOB-P11, JOB-P46, JOB-P47, JOB-P50 (also cancels a schedule or discards a draft)  
**Input fields:** 2 · **Validation:** Field constraints in source screen spec.  
**States:** Close dialog: '12 people have no answer yet. Closing does not reject them.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB-S12, JOB-S13 / JOB-S15, REC-S03, REC-S13"]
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
 L -->|Success| M["Confirm source-defined result: Close dialog: '12 people have no answer yet. Closing does not reject them.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S15, REC-S03, REC-S13"]
 H --> P["Back/cancel: JOB-S12, JOB-S13"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S14; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S15 — JOB-S15: Promote a job

**Source:** [JOB-S15 screen specification](../screens/jobs-recruitment.md#job-s15-promote-a-job)  
**Purpose:** Buy labelled visibility and read its results  
**Access:** jobs.promotion.manage  
**Entry / exits:** JOB-S14 / checkout of PAY  
**Route:** /o/{orgHandle}/jobs/{jobId}/promote · **Features:** JOB-F10 · **Actions:** JOB-P40, JOB-P41, JOB-P42  
**Input fields:** 3 · **Validation:** Field constraints in source screen spec.  
**States:** 'Promotion starts when your payment is confirmed.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB-S14 / checkout of PAY"]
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
 L -->|Success| M["Confirm source-defined result: 'Promotion starts when your payment is confirmed.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Destination mapping not explicit; record OPEN or return to parent"]
 H --> P["Back/cancel: JOB-S14"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S15; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S16 — JOB-S16: Channels and import

**Source:** [JOB-S16 screen specification](../screens/jobs-recruitment.md#job-s16-channels-and-import)  
**Purpose:** Connect channels and feeds, map fields, solve problems  
**Access:** jobs.distribution.manage with step-up  
**Entry / exits:** Settings, JOB-S12 / JOB-S13  
**Route:** /o/{orgHandle}/settings/connections/jobs · **Features:** JOB-F12 · **Actions:** JOB-P47, JOB-P48, JOB-P50  
**Input fields:** 4 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Connect a hiring system to bring your jobs here without retyping.' Stopped run: 'This run would close 14 jobs. Check the feed before you continue.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Settings, JOB-S12 / JOB-S13"]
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
 L -->|Success| M["Confirm source-defined result: Empty: 'Connect a hiring system to bring your jobs here without retyping.' Stopped run: 'This run would close 14 jobs. Check the feed before you conti"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S13"]
 H --> P["Back/cancel: JOB-S12"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S16; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-JOB-S17 — JOB-S17: Post review (staff)

**Source:** [JOB-S17 screen specification](../screens/jobs-recruitment.md#job-s17-post-review-staff)  
**Purpose:** Decide a held post quickly and with the rule named  
**Access:** jobs.posting.review with step-up; UJ-23  
**Entry / exits:** Cases queue / next case  
**Route:** Staff host /cases/{caseId} with a job post as subject · **Features:** JOB-F01 · **Actions:** JOB-P51  
**Input fields:** 4 · **Validation:** Field constraints in source screen spec.  
**States:** Empty queue: 'No posts are waiting.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Cases queue / next case"]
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
 L -->|Success| M["Confirm source-defined result: Empty queue: 'No posts are waiting.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Destination mapping not explicit; record OPEN or return to parent"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to JOB-S17; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S01 — REC-S01: Hiring home

**Source:** [REC-S01 screen specification](../screens/jobs-recruitment.md#rec-s01-hiring-home)  
**Purpose:** Show what to do first today  
**Access:** recruiter, hiring_manager, interviewer, agency_recruiter; each sees own work  
**Entry / exits:** Context switcher / REC-S03, REC-S09, REC-S11, REC-S13  
**Route:** /o/{orgHandle} for people with a hiring role · **Features:** REC-F02, REC-F08 · **Actions:** REC-P02, REC-P20, REC-P42  
**Input fields:** 0 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Nothing is waiting for you. Your open jobs are below.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Context switcher / REC-S03, REC-S09, REC-S11, REC-S13"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S01 — Hiring home"]
 H --> I["User interaction: REC-P02, REC-P20, REC-P42"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Confirm source-defined result: Empty: 'Nothing is waiting for you. Your open jobs are below.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S03, REC-S09, REC-S11, REC-S13"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S01; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S02 — REC-S02: Requisition

**Source:** [REC-S02 screen specification](../screens/jobs-recruitment.md#rec-s02-requisition)  
**Purpose:** Agree need, pay band and team; approve  
**Access:** recruitment.requisition.read; edit, approve and team by permission; UJ-15  
**Entry / exits:** Navigation, approval notice / JOB-S13  
**Route:** /o/{orgHandle}/requisitions, /o/{orgHandle}/requisitions/{requisitionId} · **Features:** REC-F01 · **Actions:** REC-P01, REC-P02, REC-P03, REC-P04, REC-P05, REC-P06, REC-P07  
**Input fields:** 15 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Ask for a role here. After approval you can post it without retyping.' Own request: 'You asked for this role, so someone else must approve it.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Navigation, approval notice / JOB-S13"]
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
 L -->|Success| M["Confirm source-defined result: Empty: 'Ask for a role here. After approval you can post it without retyping.' Own request: 'You asked for this role, so someone else must approve it."]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S13"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S02; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S03 — REC-S03: Pipeline

**Source:** [REC-S03 screen specification](../screens/jobs-recruitment.md#rec-s03-pipeline)  
**Purpose:** See and move candidates of one job  
**Access:** Hiring team with recruitment.candidate.read; UJ-14, UJ-15, UJ-16  
**Entry / exits:** JOB-S12, REC-S01 / REC-S04, REC-S05, REC-S13  
**Route:** /o/{orgHandle}/jobs/{jobId} (views Board and List) · **Features:** REC-F02, REC-F03 · **Actions:** REC-P08, REC-P10, REC-P11, REC-P13, REC-P61, REC-P67, REC-P07  
**Input fields:** 8 · **Validation:** Bulk at most 100; a preview is always shown  
**States:** Empty: 'No applications yet. The job has been open for 2 days.' Conflict: 'Asha moved this candidate to Interview at 10:42. Your move was not made.' Bulk: '58 of 60 will be rejected. 2 were never opened.' Organization restricted: applications are paused. Paused by the candidate: moves, decisions and messages are off.

```mermaid
flowchart TD
 A([Start]) --> B["Entry: JOB-S12, REC-S01 / REC-S04, REC-S05, REC-S13"]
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
 L -->|Success| M["Confirm source-defined result: Empty: 'No applications yet. The job has been open for 2 days.' Conflict: 'Asha moved this candidate to Interview at 10:42. Your move was not made.' B"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S04, REC-S05, REC-S13"]
 H --> P["Back/cancel: JOB-S12, REC-S01"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S03; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S04 — REC-S04: Candidate

**Source:** [REC-S04 screen specification](../screens/jobs-recruitment.md#rec-s04-candidate)  
**Purpose:** Read what the candidate sent and take the next step  
**Access:** Hiring team; interviewers see the pack only  
**Entry / exits:** REC-S03, REC-S05, REC-S13 / REC-S06, REC-S07, REC-S10, REC-S11  
**Route:** /o/{orgHandle}/candidates/{candidateId} · **Features:** REC-F02, REC-F03, REC-F04, REC-F08 · **Actions:** REC-P09, REC-P10, REC-P12, REC-P13, REC-P14, REC-P16, REC-P18, REC-P39  
**Input fields:** 4 · **Validation:** Field constraints in source screen spec.  
**States:** Withdrawn: 'This person withdrew on 14 January. Their résumé and contact details are closed.' Test under review: 'Result under review.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: REC-S03, REC-S05, REC-S13 / REC-S06, REC-S07, REC-S10, REC-S11"]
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
 L -->|Success| M["Confirm source-defined result: Withdrawn: 'This person withdrew on 14 January. Their résumé and contact details are closed.' Test under review: 'Result under review.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S06, REC-S07, REC-S10, REC-S11"]
 H --> P["Back/cancel: REC-S03, REC-S05, REC-S13"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S04; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S05 — REC-S05: Screening checks

**Source:** [REC-S05 screen specification](../screens/jobs-recruitment.md#rec-s05-screening-checks)  
**Purpose:** Resolve flagged answers one by one  
**Access:** recruitment.candidate.move; rejecting needs recruitment.candidate.reject  
**Entry / exits:** REC-S03 / REC-S04, REC-S10  
**Route:** /o/{orgHandle}/jobs/{jobId}?view=checks · **Features:** REC-F03 · **Actions:** REC-P08, REC-P14, REC-P39  
**Input fields:** 2 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'No answers need a check.' After confirmation: 'A rejection draft is ready. Nothing has been sent.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: REC-S03 / REC-S04, REC-S10"]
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
 L -->|Success| M["Confirm source-defined result: Empty: 'No answers need a check.' After confirmation: 'A rejection draft is ready. Nothing has been sent.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S04, REC-S10"]
 H --> P["Back/cancel: REC-S03"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S05; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S06 — REC-S06: Send a test

**Source:** [REC-S06 screen specification](../screens/jobs-recruitment.md#rec-s06-send-a-test)  
**Purpose:** Send a relevant test within the time limit  
**Access:** recruitment.assessment.assign  
**Entry / exits:** REC-S03, REC-S04 / REC-S04  
**Route:** /o/{orgHandle}/candidates/{candidateId}/test; for a stage as a dialog in REC-S03 · **Features:** REC-F04 · **Actions:** REC-P15  
**Input fields:** 4 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'No published test covers a required skill of this job.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: REC-S03, REC-S04 / REC-S04"]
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
 L -->|Success| M["Confirm source-defined result: Empty: 'No published test covers a required skill of this job.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S04"]
 H --> P["Back/cancel: REC-S03, REC-S04"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S06; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S07 — REC-S07: Plan interview

**Source:** [REC-S07 screen specification](../screens/jobs-recruitment.md#rec-s07-plan-interview)  
**Purpose:** Offer times that suit everyone, move or cancel  
**Access:** recruitment.interview.schedule  
**Entry / exits:** REC-S04 / REC-S04, REC-S09  
**Route:** /o/{orgHandle}/candidates/{candidateId}/interviews/new, /o/{orgHandle}/interviews/{interviewId}/edit · **Features:** REC-F05 · **Actions:** REC-P19, REC-P21, REC-P22  
**Input fields:** 11 · **Validation:** Warning outside 08:00 to 20:00 of any participant  
**States:** No common time: 'No time suits all three. Remove a person or widen the dates.' Sent: 'Times sent. We hold them until Friday, 18:00.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: REC-S04 / REC-S04, REC-S09"]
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
 L -->|Success| M["Confirm source-defined result: No common time: 'No time suits all three. Remove a person or widen the dates.' Sent: 'Times sent. We hold them until Friday, 18:00.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S04, REC-S09"]
 H --> P["Back/cancel: REC-S04"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S07; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S08 — REC-S08: Choose interview time

**Source:** [REC-S08 screen specification](../screens/jobs-recruitment.md#rec-s08-choose-interview-time)  
**Purpose:** Candidate chooses, moves, cancels and joins  
**Access:** The candidate  
**Entry / exits:** Notification, JOB-S06 / meeting room  
**Route:** /interviews/{interviewId} · **Features:** REC-F05 · **Actions:** REC-P24, REC-P25, REC-P17  
**Input fields:** 4 · **Validation:** Field constraints in source screen spec.  
**States:** Booked: 'Thursday 21 January, 15:00 to 15:45, India Standard Time. We added it to your calendar.' Taken: 'That time was just taken. These are still free.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notification, JOB-S06 / meeting room"]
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
 L -->|Success| M["Confirm source-defined result: Booked: 'Thursday 21 January, 15:00 to 15:45, India Standard Time. We added it to your calendar.' Taken: 'That time was just taken. These are still fr"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Destination mapping not explicit; record OPEN or return to parent"]
 H --> P["Back/cancel: JOB-S06"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S08; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S09 — REC-S09: Interviews and scorecard

**Source:** [REC-S09 screen specification](../screens/jobs-recruitment.md#rec-s09-interviews-and-scorecard)  
**Purpose:** Prepare, hold and record an interview  
**Access:** recruitment.interview.conduct, recruitment.scorecard.submit; assigned people  
**Entry / exits:** REC-S01, calendar / REC-S10  
**Route:** /o/{orgHandle}/interviews, /o/{orgHandle}/interviews/{interviewId} · **Features:** REC-F05, REC-F06 · **Actions:** REC-P20, REC-P23, REC-P26, REC-P27, REC-P28  
**Input fields:** 8 · **Validation:** Every assigned topic rated or 'Not assessed'  
**States:** Empty: 'You have no interviews planned.' Hidden: 'Submit your own scorecard first. This keeps feedback independent. 1 of 2 is submitted.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: REC-S01, calendar / REC-S10"]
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
 L -->|Success| M["Confirm source-defined result: Empty: 'You have no interviews planned.' Hidden: 'Submit your own scorecard first. This keeps feedback independent. 1 of 2 is submitted.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S10"]
 H --> P["Back/cancel: REC-S01"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S09; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S10 — REC-S10: Decision

**Source:** [REC-S10 screen specification](../screens/jobs-recruitment.md#rec-s10-decision)  
**Purpose:** Compare evidence by topic and record a named decision  
**Access:** recruitment.decision.record; reject with recruitment.candidate.reject  
**Entry / exits:** REC-S04, REC-S05, REC-S09 / REC-S11, REC-S13  
**Route:** /o/{orgHandle}/candidates/{candidateId}/decision · **Features:** REC-F06 · **Actions:** REC-P26, REC-P28, REC-P29, REC-P30  
**Input fields:** 9 · **Validation:** REC-B04, REC-B15  
**States:** After: 'You rejected this application. It is sent at 11:10. Undo.' One active member: a contest goes to platform staff.

```mermaid
flowchart TD
 A([Start]) --> B["Entry: REC-S04, REC-S05, REC-S09 / REC-S11, REC-S13"]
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
 L -->|Success| M["Confirm source-defined result: After: 'You rejected this application. It is sent at 11:10. Undo.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S11, REC-S13"]
 H --> P["Back/cancel: REC-S04, REC-S05, REC-S09"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S10; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S11 — REC-S11: Offer

**Source:** [REC-S11 screen specification](../screens/jobs-recruitment.md#rec-s11-offer)  
**Purpose:** Prepare, approve, send and follow offers  
**Access:** recruitment.offer.read and recruitment.candidate.read_pay; prepare, approve, send and withdraw by permission  
**Entry / exits:** REC-S10, REC-S01 / REC-S12, REC-S21  
**Route:** /o/{orgHandle}/offers, /o/{orgHandle}/offers/{offerId} · **Features:** REC-F07 · **Actions:** REC-P31, REC-P32, REC-P33, REC-P34, REC-P35, REC-P36  
**Input fields:** 19 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Offers appear here after a decision.' Own offer: 'You prepared this offer, so someone else must approve it.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: REC-S10, REC-S01 / REC-S12, REC-S21"]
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
 L -->|Success| M["Confirm source-defined result: Empty: 'Offers appear here after a decision.' Own offer: 'You prepared this offer, so someone else must approve it.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S12, REC-S21"]
 H --> P["Back/cancel: REC-S10, REC-S01"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S11; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S12 — REC-S12: Offer to the candidate

**Source:** [REC-S12 screen specification](../screens/jobs-recruitment.md#rec-s12-offer-to-the-candidate)  
**Purpose:** Read all terms and answer without pressure  
**Access:** The candidate  
**Entry / exits:** Notification, JOB-S06 / JOB-S06, offer comparison  
**Route:** /offers/{offerId} · **Features:** REC-F07 · **Actions:** REC-P37, REC-P38  
**Input fields:** 4 · **Validation:** Field constraints in source screen spec.  
**States:** Accepted: 'You accepted on 25 January. A copy is in your files.' Replaced: 'The employer sent a new version. This one is no longer valid.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notification, JOB-S06 / JOB-S06, offer comparison"]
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
 L -->|Success| M["Confirm source-defined result: Accepted: 'You accepted on 25 January. A copy is in your files.' Replaced: 'The employer sent a new version. This one is no longer valid.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S06"]
 H --> P["Back/cancel: JOB-S06"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S12; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S13 — REC-S13: Replies due

**Source:** [REC-S13 screen specification](../screens/jobs-recruitment.md#rec-s13-replies-due)  
**Purpose:** Answer everybody who waits  
**Access:** recruitment.candidate.read, recruitment.message.send  
**Entry / exits:** REC-S01, JOB-S14 / REC-S04, REC-S10  
**Route:** /o/{orgHandle}/jobs/replies · **Features:** REC-F08 · **Actions:** REC-P42, REC-P39, REC-P40, REC-P11  
**Input fields:** 3 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Everyone has an answer.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: REC-S01, JOB-S14 / REC-S04, REC-S10"]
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
 L -->|Success| M["Confirm source-defined result: Empty: 'Everyone has an answer.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S04, REC-S10"]
 H --> P["Back/cancel: REC-S01, JOB-S14"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S13; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S14 — REC-S14: Find people

**Source:** [REC-S14 screen specification](../screens/jobs-recruitment.md#rec-s14-find-people)  
**Purpose:** Find people who chose to be found  
**Access:** recruitment.search.use, plan with search  
**Entry / exits:** Navigation, REC-S03 / REC-S15  
**Route:** /o/{orgHandle}/talent · **Features:** REC-F09 · **Actions:** REC-P43, REC-P46, REC-P48  
**Input fields:** 8 · **Validation:** Field constraints in source screen spec.  
**States:** First: 'Search by skill or role. You see only people who chose to be found.' Empty: 'Nobody matches all filters. 'At least E3 in SQL' removes the most.' No plan: 'Your plan does not include search.' with what it includes

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Navigation, REC-S03 / REC-S15"]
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
 L -->|Success| M["Confirm source-defined result: First: 'Search by skill or role. You see only people who chose to be found.' Empty: 'Nobody matches all filters. 'At least E3 in SQL' removes the most"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S15"]
 H --> P["Back/cancel: REC-S03"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S14; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S15 — REC-S15: Pools and outreach

**Source:** [REC-S15 screen specification](../screens/jobs-recruitment.md#rec-s15-pools-and-outreach)  
**Purpose:** Keep consenting people and see first messages  
**Access:** recruitment.pool.manage, recruitment.outreach.send  
**Entry / exits:** REC-S14 / messages, REC-S04  
**Route:** /o/{orgHandle}/talent/pools, /o/{orgHandle}/talent/pools/{poolId}, tab Messages · **Features:** REC-F10 · **Actions:** REC-P44, REC-P45, REC-P46, REC-P47, REC-P48  
**Input fields:** 6 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'A pool holds people who agreed to hear from you.' Refused: 'This person cannot be contacted now.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: REC-S14 / messages, REC-S04"]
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
 L -->|Success| M["Confirm source-defined result: Empty: 'A pool holds people who agreed to hear from you.' Refused: 'This person cannot be contacted now.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S04"]
 H --> P["Back/cancel: REC-S14"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S15; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S16 — REC-S16: Employer contact

**Source:** [REC-S16 screen specification](../screens/jobs-recruitment.md#rec-s16-employer-contact)  
**Purpose:** A person answers first messages and controls pools  
**Access:** Signed-in adults, own data  
**Entry / exits:** Notification, settings / messages, JOB-S02, REC-S20  
**Route:** /settings/employer-contact · **Features:** REC-F09, REC-F10 · **Actions:** REC-P49, REC-P50, REC-P51, REC-P68  
**Input fields:** 1 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'No employer has written to you.' Declined: 'This employer cannot write to you for 12 months.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notification, settings / messages, JOB-S02, REC-S20"]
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
 L -->|Success| M["Confirm source-defined result: Empty: 'No employer has written to you.' Declined: 'This employer cannot write to you for 12 months.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S02, REC-S20"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S16; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S17 — REC-S17: Hiring settings

**Source:** [REC-S17 screen specification](../screens/jobs-recruitment.md#rec-s17-hiring-settings)  
**Purpose:** Shape the process within the fairness rules  
**Access:** recruitment.workflow.manage; messages with recruitment.template.manage  
**Entry / exits:** Settings / REC-S03  
**Route:** /o/{orgHandle}/settings/hiring (Process, Scorecards, Messages, Approval) · **Features:** REC-F11, REC-F08 · **Actions:** REC-P40, REC-P41, REC-P52, REC-P53, REC-P54  
**Input fields:** 11 · **Validation:** REC-F11 validation; problems block publishing  
**States:** Refused automation: 'A rule cannot reject people. You can remind a recruiter instead.' Published: 'New jobs use version 3. 4 running jobs stay on version 2.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Settings / REC-S03"]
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
 L -->|Success| M["Confirm source-defined result: Refused automation: 'A rule cannot reject people. You can remind a recruiter instead.' Published: 'New jobs use version 3. 4 running jobs stay on vers"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S03"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S17; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S18 — REC-S18: Hiring reports

**Source:** [REC-S18 screen specification](../screens/jobs-recruitment.md#rec-s18-hiring-reports)  
**Purpose:** See speed, losses, sources and differences between groups  
**Access:** recruitment.analytics.read  
**Entry / exits:** Navigation / REC-S13, JOB-S12  
**Route:** /o/{orgHandle}/reports/hiring · **Features:** REC-F12 · **Actions:** REC-P55, REC-P56  
**Input fields:** 0 · **Validation:** Field constraints in source screen spec.  
**States:** Suppressed: 'Not shown, fewer than 10 people.' Empty: 'Figures appear after your first 10 applications.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Navigation / REC-S13, JOB-S12"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S18 — Hiring reports"]
 H --> I["User interaction: REC-P55, REC-P56"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Confirm source-defined result: Suppressed: 'Not shown, fewer than 10 people.' Empty: 'Figures appear after your first 10 applications.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S13, JOB-S12"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S18; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S19 — REC-S19: Clients and submissions

**Source:** [REC-S19 screen specification](../screens/jobs-recruitment.md#rec-s19-clients-and-submissions)  
**Purpose:** Agencies and clients manage engagements, submissions and ownership  
**Access:** recruitment.client.manage, recruitment.submission.create; UJ-16  
**Entry / exits:** Navigation / REC-S03, JOB-S13  
**Route:** /o/{orgHandle}/clients, /o/{orgHandle}/clients/{engagementId} · **Features:** REC-F13 · **Actions:** REC-P58, REC-P59, REC-P60, REC-P61, REC-P62  
**Input fields:** 9 · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Add a client to work on its jobs.' Refused: 'Not available for submission.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Navigation / REC-S03, JOB-S13"]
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
 L -->|Success| M["Confirm source-defined result: Empty: 'Add a client to work on its jobs.' Refused: 'Not available for submission.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): REC-S03, JOB-S13"]
 H --> P["Back/cancel to previous safe navigation context"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S19; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S20 — REC-S20: Confirm submission

**Source:** [REC-S20 screen specification](../screens/jobs-recruitment.md#rec-s20-confirm-submission)  
**Purpose:** The candidate decides before a client or employer gets any data  
**Access:** The named person, 18 or over  
**Entry / exits:** Notification, email invitation, REC-S16 / JOB-S04  
**Route:** /submissions/{submissionId} · **Features:** REC-F13, REC-F02 · **Actions:** REC-P63  
**Input fields:** 0 · **Validation:** Field constraints in source screen spec.  
**States:** Declined: 'Nothing was sent to the client.' Expired: 'This request ended on 20 January.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notification, email invitation, REC-S16 / JOB-S04"]
 B --> C{Authenticated, active and authorized in correct context?}
 C -->|No| D["Deny safely; no protected record disclosure; use identity/support recovery"]
 C -->|Yes| E["Load screen data, relationships, permissions and release availability"]
 E --> F{Data and dependent services available?}
 F -->|No| G["Loading/timeout/error state; retain safe form state and retry"]
 G -->|Retry| E
 F -->|Yes| H["REC-S20 — Confirm submission"]
 H --> I["User interaction: REC-P63"]
 I --> L["Perform action; re-check current access and resource state"]
 L -->|Success| M["Confirm source-defined result: Declined: 'Nothing was sent to the client.' Expired: 'This request ended on 20 January.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Next destination(s): JOB-S04"]
 H --> P["Back/cancel: REC-S16"]
 H --> Q{Session valid through action?}
 Q -->|No| R["Re-authenticate via IDN-S03; do not replay action"]
 R -->|Success| S["Return to REC-S20; read action status before retry"]
 R -->|Failure| T([End / signed out])
```

### FLOW-REC-S21 — REC-S21: Hire handover

**Source:** [REC-S21 screen specification](../screens/jobs-recruitment.md#rec-s21-hire-handover)  
**Purpose:** Check and send a hire once  
**Access:** recruitment.handover.send  
**Entry / exits:** REC-S11 / onboarding in ORG  
**Route:** /o/{orgHandle}/candidates/{candidateId}/handover · **Features:** REC-F14 · **Actions:** REC-P64, REC-P65, REC-P66, REC-P32 (mark conditions)  
**Input fields:** 7 · **Validation:** Field constraints in source screen spec.  
**States:** Unknown: 'We are checking whether it arrived. Do not send it again.' Confirmed: 'The HR system has the hire. Employee number 10432.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: REC-S11 / onboarding in ORG"]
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
 L -->|Success| M["Confirm source-defined result: Unknown: 'We are checking whether it arrived. Do not send it again.' Confirmed: 'The HR system has the hire. Employee number 10432.'"]
 L -->|Failure/conflict/timeout| N["Show failure honestly; no false sent/paid/decision state; safe retry or status check"]
 M --> O["Destination mapping not explicit; record OPEN or return to parent"]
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

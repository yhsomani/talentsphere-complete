# Screen Flows — Campus, Freelance and Ventures (CAM / FRL / VEN)

**Status:** DRAFT · generated from the canonical screen specifications on the documentation-only branch.  
**Coverage in this file:** 57 first-class screen flows across CAM, FRL, VEN.  
**Authority:** [Canonical screen specs](../screens/campus-freelance-ventures.md), [feature catalogue](../../01-product/FEATURE_CATALOG.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Information Architecture](../INFORMATION_ARCHITECTURE.md).  
**Review warning:** These are source-derived first-pass diagrams. A diagram is not VALIDATED until its action contracts, all branch destinations, role/scope checks, state transitions, business-rule references and rendering have been independently audited. Missing source information is OPEN, not invented.

## Module-level navigation maps

### CAM module map

```mermaid
flowchart TD
  CAM_S01["CAM-S01 Internships"]
  CAM_S02["CAM-S02 Internship page"]
  CAM_S03["CAM-S03 Internship terms"]
  CAM_S04["CAM-S04 My placement"]
  CAM_S05["CAM-S05 Agreement"]
  CAM_S06["CAM-S06 Log or check-in"]
  CAM_S07["CAM-S07 Report a problem"]
  CAM_S08["CAM-S08 Placement work list"]
  CAM_S09["CAM-S09 Evaluation"]
  CAM_S10["CAM-S10 Apprenticeship contract"]
  CAM_S11["CAM-S11 Drives"]
  CAM_S12["CAM-S12 Drive set-up"]
  CAM_S13["CAM-S13 Drive day"]
  CAM_S14["CAM-S14 Placement policy"]
  CAM_S15["CAM-S15 Campus home"]
  CAM_S16["CAM-S16 Drive page"]
  CAM_S17["CAM-S17 Season and record"]
  CAM_S18["CAM-S18 Appeals"]
  CAM_S19["CAM-S19 Employers"]
  CAM_S20["CAM-S20 Relationship"]
  CAM_S21["CAM-S21 Placement report"]
  CAM_S22["CAM-S22 Trainee programme"]
  CAM_S23["CAM-S23 Trainee plan"]
  CAM_S24["CAM-S24 Explore"]
  CAM_S25["CAM-S25 Kind of work or activity"]
  CAM_S26["CAM-S26 Class and guardian view"]
  CAM_S27["CAM-S27 Campus, for employers"]
  CAM_S28["CAM-S28 Explorer editor"]
  CAM_S01 --> CAM_S02
  CAM_S04 --> CAM_S05
  CAM_S04 --> CAM_S06
  CAM_S04 --> CAM_S07
  CAM_S04 --> CAM_S09
  CAM_S04 --> CAM_S10
  CAM_S05 --> CAM_S04
  CAM_S06 --> CAM_S04
  CAM_S08 --> CAM_S04
  CAM_S08 --> CAM_S10
  CAM_S09 --> CAM_S04
  CAM_S10 --> CAM_S04
  CAM_S11 --> CAM_S12
  CAM_S11 --> CAM_S13
  CAM_S11 --> CAM_S14
  CAM_S11 --> CAM_S18
  CAM_S11 --> CAM_S19
  CAM_S11 --> CAM_S21
  CAM_S12 --> CAM_S13
  CAM_S13 --> CAM_S12
  CAM_S13 --> CAM_S18
  CAM_S14 --> CAM_S11
  CAM_S15 --> CAM_S16
  CAM_S15 --> CAM_S17
  CAM_S15 --> CAM_S04
  CAM_S16 --> CAM_S17
  CAM_S17 --> CAM_S15
  CAM_S18 --> CAM_S13
  CAM_S19 --> CAM_S20
  CAM_S20 --> CAM_S12
  CAM_S22 --> CAM_S23
  CAM_S23 --> CAM_S09
  CAM_S24 --> CAM_S25
  CAM_S25 --> CAM_S24
  CAM_S26 --> CAM_S25
  CAM_S27 --> CAM_S20
  CAM_S27 --> CAM_S22
  CAM_S28 --> CAM_S25
```

### FRL module map

```mermaid
flowchart TD
  FRL_S01["FRL-S01 Services"]
  FRL_S02["FRL-S02 Service page"]
  FRL_S03["FRL-S03 Service editor"]
  FRL_S04["FRL-S04 Brief editor"]
  FRL_S05["FRL-S05 Find work"]
  FRL_S06["FRL-S06 Brief page"]
  FRL_S07["FRL-S07 Proposal"]
  FRL_S08["FRL-S08 Compare proposals"]
  FRL_S09["FRL-S09 Contract terms"]
  FRL_S10["FRL-S10 Contract"]
  FRL_S11["FRL-S11 Delivery and acceptance"]
  FRL_S12["FRL-S12 Change or end"]
  FRL_S13["FRL-S13 Secure money"]
  FRL_S14["FRL-S14 Dispute"]
  FRL_S15["FRL-S15 Staff decision"]
  FRL_S16["FRL-S16 Finish and review"]
  FRL_S17["FRL-S17 Freelance home"]
  FRL_S18["FRL-S18 Team"]
  FRL_S19["FRL-S19 My briefs"]
  FRL_S01 --> FRL_S02
  FRL_S02 --> FRL_S09
  FRL_S03 --> FRL_S02
  FRL_S04 --> FRL_S06
  FRL_S05 --> FRL_S06
  FRL_S06 --> FRL_S07
  FRL_S07 --> FRL_S17
  FRL_S08 --> FRL_S09
  FRL_S09 --> FRL_S18
  FRL_S09 --> FRL_S10
  FRL_S10 --> FRL_S11
  FRL_S10 --> FRL_S12
  FRL_S10 --> FRL_S13
  FRL_S10 --> FRL_S14
  FRL_S10 --> FRL_S16
  FRL_S11 --> FRL_S10
  FRL_S12 --> FRL_S10
  FRL_S12 --> FRL_S14
  FRL_S13 --> FRL_S10
  FRL_S14 --> FRL_S10
  FRL_S16 --> FRL_S10
  FRL_S17 --> FRL_S03
  FRL_S17 --> FRL_S05
  FRL_S17 --> FRL_S07
  FRL_S17 --> FRL_S10
  FRL_S18 --> FRL_S09
  FRL_S19 --> FRL_S04
  FRL_S19 --> FRL_S08
  FRL_S19 --> FRL_S10
```

### VEN module map

```mermaid
flowchart TD
  VEN_S01["VEN-S01 Ventures home"]
  VEN_S02["VEN-S02 Workspace"]
  VEN_S03["VEN-S03 Assumption"]
  VEN_S04["VEN-S04 Team and agreements"]
  VEN_S05["VEN-S05 Matching preferences"]
  VEN_S06["VEN-S06 Find people"]
  VEN_S07["VEN-S07 Programme and application"]
  VEN_S08["VEN-S08 Programme management"]
  VEN_S09["VEN-S09 Showcase editor"]
  VEN_S10["VEN-S10 Showcase"]
  VEN_S01 --> VEN_S02
  VEN_S01 --> VEN_S05
  VEN_S01 --> VEN_S07
  VEN_S02 --> VEN_S03
  VEN_S02 --> VEN_S04
  VEN_S02 --> VEN_S09
  VEN_S03 --> VEN_S02
  VEN_S04 --> VEN_S02
  VEN_S05 --> VEN_S06
  VEN_S06 --> VEN_S04
  VEN_S07 --> VEN_S01
  VEN_S08 --> VEN_S07
  VEN_S09 --> VEN_S10
```

## Individual screen flows

Each diagram resolves the screen's entry/access, initial data resolution, input/action surface, applicable validation, source-defined state outcomes, success/failure, navigation and recovery. The exact field constraints, action contracts and messages remain in the linked canonical screen entry.

### FLOW-CAM-S01 — CAM-S01: Internships

**Source:** [CAM-S01 specification](../screens/campus-freelance-ventures.md#cam-s01-internships)  
**Purpose:** Find an internship with known pay and length  
**Access:** public; save needs sign-in  
**Entry / navigation contract:** From JOB-S01 with the internship filter, PLT-S04, CAM-S15 → CAM-S02  
**Route:** /internships · **Features:** CAM-F01 · **Actions:** JOB-E01, CAM-E01 · job search of JOB, CAM-P01  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty with filters: 'No internship matches. 'Paid only' and 2 other filters are on.' and 'Clear filters'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): JOB-S01 with the internship filter, PLT-S04, CAM-S15"]
  ENTRY --> LOAD["Load public content; sign-in required only for protected actions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S01 — Internships"]
  SCREEN --> SURFACE["User interaction surface: JOB-E01, CAM-E01 · job search of JOB, CAM-P01"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
  NEED -->|No| PROCESS["Perform source-listed action(s)"]
  NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
  SIGNIN --> NEED
  NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S02"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty with filters: 'No internship matches. 'Paid only' and 2 other filters are on.' and 'Clear filters'"]
```

### FLOW-CAM-S02 — CAM-S02: Internship page

**Source:** [CAM-S02 specification](../screens/campus-freelance-ventures.md#cam-s02-internship-page)  
**Purpose:** Judge the offer before applying  
**Access:** public  
**Entry / navigation contract:** From CAM-S01, [link] a shared or direct link → JOB-S04 to apply; [return] CAM-S01  
**Route:** /jobs/{jobId}/{slug} with a terms block · **Features:** CAM-F01, CAM-F03 · **Actions:** CAM-E01, CAM-E04 (summary) · CAM-P01; apply in JOB  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Closed: 'This internship closed on (date)' with similar ones. Summary below the floor: 'Not enough evaluations yet'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S01, [link] a shared or direct link"]
  ENTRY --> LOAD["Load public content; sign-in required only for protected actions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S02 — Internship page"]
  SCREEN --> SURFACE["User interaction surface: CAM-E01, CAM-E04 (summary) · CAM-P01; apply in JOB"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
  NEED -->|No| PROCESS["Perform source-listed action(s)"]
  NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
  SIGNIN --> NEED
  NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): JOB-S04 to apply; [return] CAM-S01"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S01"]
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Closed: 'This internship closed on (date)' with similar ones. Summary below the floor: 'Not enough evaluations yet'"]
```

### FLOW-CAM-S03 — CAM-S03: Internship terms

**Source:** [CAM-S03 specification](../screens/campus-freelance-ventures.md#cam-s03-internship-terms)  
**Purpose:** Add what makes a post an internship  
**Access:** campus.internship.manage; staff decision block for campus.internship.review on the staff host at /cases/internships/{termsId}  
**Entry / navigation contract:** From JOB-S13 job editing → the preview step of JOB-S13; unpaid → [stay] waiting state until the staff decision on the staff block of this screen, then JOB-S14  
**Route:** Step 'Internship terms' in /o/{org}/jobs/{jobId} · **Features:** CAM-F01 · **Actions:** CAM-E01 · CAM-P02, CAM-P03, CAM-P04, CAM-P76  
**Inputs / validation:** 15 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** In review: 'We check unpaid internships before they are public. You will hear within 3 working days (config)'. Refused: reason and 'Edit terms'. Staff queue empty: 'No internship waits for a check'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): JOB-S13 job editing"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S03 — Internship terms"]
  SCREEN --> SURFACE["User interaction surface: CAM-E01 · CAM-P02, CAM-P03, CAM-P04, CAM-P76"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): the preview step of JOB-S13; unpaid → [stay] waiting state until the staff decision on the staff block of this screen, then JOB-S14"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S03; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: In review: 'We check unpaid internships before they are public. You will hear within 3 working days (config)'. Refused: reason and 'Edit terms'. Staff queue empty: 'No internship waits for a check'"]
```

### FLOW-CAM-S04 — CAM-S04: My placement

**Source:** [CAM-S04 specification](../screens/campus-freelance-ventures.md#cam-s04-my-placement)  
**Purpose:** One place for plan, record and help  
**Access:** the intern; named supervisor; campus.placement.read  
**Entry / navigation contract:** From campus home, CAM-S08, a notice → CAM-S05, CAM-S06, CAM-S07, CAM-S09, CAM-S10, CAM-S23  
**Route:** /campus/placements/{placementId}; host and institution: /o/{org}/campus/placements/{place… · **Features:** CAM-F02, CAM-F03, CAM-F09 · **Actions:** CAM-E02, CAM-E03, CAM-E04, CAM-E11 · CAM-P05, CAM-P06, CAM-P07, CAM-P10, CAM-P12, CAM-P15, CAM-P16, CAM-P18  
**Inputs / validation:** 5 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty log: 'Write a few lines each week. It takes about five minutes and supports your record later.' Waiting: 'Example Ltd still has to confirm version 2'. Ended early: last day, and 'Ask the host to confirm your dates'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): campus home, CAM-S08, a notice"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S04 — My placement"]
  SCREEN --> SURFACE["User interaction surface: CAM-E02, CAM-E03, CAM-E04, CAM-E11 · CAM-P05, CAM-P06, CAM-P07, CAM-P10, CAM-P12, CAM-P15, CAM-P16, CAM-P18"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S05, CAM-S06, CAM-S07, CAM-S09, CAM-S10, CAM-S23"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S08"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S04; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty log: 'Write a few lines each week. It takes about five minutes and supports your record later.' Waiting: 'Example Ltd still has to confirm version 2'. Ended early: last day, and 'Ask the host to confirm your dates'"]
```

### FLOW-CAM-S05 — CAM-S05: Agreement

**Source:** [CAM-S05 specification](../screens/campus-freelance-ventures.md#cam-s05-agreement)  
**Purpose:** Agree on one version  
**Access:** intern, host with campus.placement.supervise to write and campus.agreement.sign with step-up (PAT-16) to confirm, institution  
**Entry / navigation contract:** From CAM-S04 → CAM-S04  
**Route:** …/placements/{placementId}/agreement · **Features:** CAM-F02 · **Actions:** CAM-E02 · CAM-P08, CAM-P09  
**Inputs / validation:** 8 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Changed while reading: 'Version 3 replaced this one. Compare them'. Success: 'All three have confirmed. It starts on (date)'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S04"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S05 — Agreement"]
  SCREEN --> SURFACE["User interaction surface: CAM-E02 · CAM-P08, CAM-P09"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S04"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S04"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S05; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Changed while reading: 'Version 3 replaced this one. Compare them'. Success: 'All three have confirmed. It starts on (date)'"]
```

### FLOW-CAM-S06 — CAM-S06: Log or check-in

**Source:** [CAM-S06 specification](../screens/campus-freelance-ventures.md#cam-s06-log-or-check-in)  
**Purpose:** A short weekly record, or a check-in  
**Access:** intern for logs; supervisor; faculty  
**Entry / navigation contract:** From CAM-S04, a reminder → CAM-S04  
**Route:** …/placements/{placementId}/log/{date} · **Features:** CAM-F02, CAM-F04, CAM-F09 · **Actions:** CAM-E03 · CAM-P11, CAM-P12  
**Inputs / validation:** 6 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Hours above the agreement: 'This is more than the agreed 35 hours. You can still submit'. Success: 'Submitted. (Name) can now read it'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S04, a reminder"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S06 — Log or check-in"]
  SCREEN --> SURFACE["User interaction surface: CAM-E03 · CAM-P11, CAM-P12"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S04"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S04"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S06; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Hours above the agreement: 'This is more than the agreed 35 hours. You can still submit'. Success: 'Submitted. (Name) can now read it'"]
```

### FLOW-CAM-S07 — CAM-S07: Report a problem

**Source:** [CAM-S07 specification](../screens/campus-freelance-ventures.md#cam-s07-report-a-problem)  
**Purpose:** Report safely  
**Access:** the person on the placement; staff and recipient see the case in their own queues  
**Entry / navigation contract:** From CAM-S04 → [stay] reference result on this screen; TRS-S02 to follow the report; [exit] the quick-exit button opens a neutral page outside TalentSphere  
**Route:** …/placements/{placementId}/report · **Features:** CAM-F02 · **Actions:** CAM-E11 · CAM-P13, CAM-P14  
**Inputs / validation:** 7 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Success: reference, what happens next and when, how to add more. No toast, no email with the subject of the report

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S04"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S07 — Report a problem"]
  SCREEN --> SURFACE["User interaction surface: CAM-E11 · CAM-P13, CAM-P14"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): [stay] reference result on this screen; TRS-S02 to follow the report; [exit] the quick-exit button opens a neutral page outside TalentSphere"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S04"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S07; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Success: reference, what happens next and when, how to add more. No toast, no email with the subject of the report"]
```

### FLOW-CAM-S08 — CAM-S08: Placement work list

**Source:** [CAM-S08 specification](../screens/campus-freelance-ventures.md#cam-s08-placement-work-list)  
**Purpose:** See who needs attention  
**Access:** campus.placement.read; supervisors see their own  
**Entry / navigation contract:** From [rail] Hiring through CAM-S27 for a host company, [rail] Placement through CAM-S11 for an institution → CAM-S04, CAM-S10  
**Route:** Host /o/{org}/campus/placements; institution /o/{org}/placement/internships · **Features:** CAM-F02, CAM-F04 · **Actions:** CAM-E02, CAM-E03, CAM-E05 · CAM-P19, CAM-P20, CAM-P12  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Interns, apprentices and trainees appear here when they accept an offer.' A sensitive issue changes nothing here

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): [rail] Hiring through CAM-S27 for a host company, [rail] Placement through CAM-S11 for an institution"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S08 — Placement work list"]
  SCREEN --> SURFACE["User interaction surface: CAM-E02, CAM-E03, CAM-E05 · CAM-P19, CAM-P20, CAM-P12"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S04, CAM-S10"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S08; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Interns, apprentices and trainees appear here when they accept an offer.' A sensitive issue changes nothing here"]
```

### FLOW-CAM-S09 — CAM-S09: Evaluation

**Source:** [CAM-S09 specification](../screens/campus-freelance-ventures.md#cam-s09-evaluation)  
**Purpose:** Evaluate the other side and confirm facts  
**Access:** intern; host with campus.placement.evaluate; facts with campus.placement.complete  
**Entry / navigation contract:** From CAM-S04 → CAM-S04 Result  
**Route:** …/placements/{placementId}/evaluation · **Features:** CAM-F03, CAM-F09 · **Actions:** CAM-E02, CAM-E04 · CAM-P16, CAM-P17, CAM-P18  
**Inputs / validation:** 7 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Submitted, waiting: 'Yours is in. Both open on 2027-08-14 at the latest'. Revealed: both side by side

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S04"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S09 — Evaluation"]
  SCREEN --> SURFACE["User interaction surface: CAM-E02, CAM-E04 · CAM-P16, CAM-P17, CAM-P18"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S04 Result"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S04"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S09; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Submitted, waiting: 'Yours is in. Both open on 2027-08-14 at the latest'. Revealed: both side by side"]
```

### FLOW-CAM-S10 — CAM-S10: Apprenticeship contract

**Source:** [CAM-S10 specification](../screens/campus-freelance-ventures.md#cam-s10-apprenticeship-contract)  
**Purpose:** Complete, sign and follow a statutory contract  
**Access:** campus.apprenticeship.manage; campus.agreement.sign with step-up; the apprentice reads and signs  
**Entry / navigation contract:** From CAM-S08 → CAM-S04  
**Route:** /o/{org}/campus/apprenticeships/{id}; apprentice: tab in CAM-S04 · **Features:** CAM-F04 · **Actions:** CAM-E05 · CAM-P20, CAM-P21, CAM-P22, CAM-P23  
**Inputs / validation:** 14 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Returned: portal's reason and reopened fields. Rule set changed: 'This contract keeps the rules of 2026-04-01'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S08"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S10 — Apprenticeship contract"]
  SCREEN --> SURFACE["User interaction surface: CAM-E05 · CAM-P20, CAM-P21, CAM-P22, CAM-P23"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S04"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S08"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S10; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Returned: portal's reason and reopened fields. Rule set changed: 'This contract keeps the rules of 2026-04-01'"]
```

### FLOW-CAM-S11 — CAM-S11: Drives

**Source:** [CAM-S11 specification](../screens/campus-freelance-ventures.md#cam-s11-drives)  
**Purpose:** Run the season  
**Access:** campus.drive.read; 'New drive' with campus.drive.manage  
**Entry / navigation contract:** From [rail] Placement → CAM-S12, CAM-S13, CAM-S14, CAM-S18, CAM-S19, CAM-S21, CAM-S08  
**Route:** /o/{org}/placement · **Features:** CAM-F05, CAM-F08 · **Actions:** CAM-E06, CAM-E13 · CAM-P24, CAM-P25, CAM-P50  
**Inputs / validation:** 6 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Publish a placement policy, then create your first drive. Students see both.' with 'Write policy'. The dialog 'Record offers you know of' adds up to 200 rows and says 'These count as placed only when the student confirms'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): [rail] Placement"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S11 — Drives"]
  SCREEN --> SURFACE["User interaction surface: CAM-E06, CAM-E13 · CAM-P24, CAM-P25, CAM-P50"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S12, CAM-S13, CAM-S14, CAM-S18, CAM-S19, CAM-S21, CAM-S08"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S11; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Publish a placement policy, then create your first drive. Students see both.' with 'Write policy'. The dialog 'Record offers you know of' adds up to 200 rows and says 'These count as placed only when the student confirms'"]
```

### FLOW-CAM-S12 — CAM-S12: Drive set-up

**Source:** [CAM-S12 specification](../screens/campus-freelance-ventures.md#cam-s12-drive-set-up)  
**Purpose:** Prepare and publish a drive  
**Access:** campus.drive.manage; publish with campus.drive.publish  
**Entry / navigation contract:** From CAM-S11, CAM-S20 → CAM-S13  
**Route:** /o/{org}/placement/drives/{driveId}/edit · **Features:** CAM-F05 · **Actions:** CAM-E06, CAM-E07 · CAM-P25, CAM-P26, CAM-P27, CAM-P28, CAM-P29, CAM-P34  
**Inputs / validation:** 20 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Many unknown: '38 students can't be checked because marks are missing. Open the list'. Unregistered employer: 'They will get a list only of students who agree'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S11, CAM-S20"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S12 — Drive set-up"]
  SCREEN --> SURFACE["User interaction surface: CAM-E06, CAM-E07 · CAM-P25, CAM-P26, CAM-P27, CAM-P28, CAM-P29, CAM-P34"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S13"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S11, CAM-S20"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S12; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Many unknown: '38 students can't be checked because marks are missing. Open the list'. Unregistered employer: 'They will get a list only of students who agree'"]
```

### FLOW-CAM-S13 — CAM-S13: Drive day

**Source:** [CAM-S13 specification](../screens/campus-freelance-ventures.md#cam-s13-drive-day)  
**Purpose:** Run rounds, slots and attendance  
**Access:** campus.participation.manage; exceptions campus.eligibility.override  
**Entry / navigation contract:** From CAM-S11 → CAM-S12, CAM-S18  
**Route:** /o/{org}/placement/drives/{driveId} · **Features:** CAM-F05 · **Actions:** CAM-E07, CAM-E08 · CAM-P34, CAM-P35, CAM-P37, CAM-P38, CAM-P39, CAM-P40, CAM-P74  
**Inputs / validation:** 6 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Missing results: '4 results are missing, so nothing is released yet'. Empty: 'Students appear here when they register'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S11"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S13 — Drive day"]
  SCREEN --> SURFACE["User interaction surface: CAM-E07, CAM-E08 · CAM-P34, CAM-P35, CAM-P37, CAM-P38, CAM-P39, CAM-P40, CAM-P74"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S12, CAM-S18"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S11"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S13; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Missing results: '4 results are missing, so nothing is released yet'. Empty: 'Students appear here when they register'"]
```

### FLOW-CAM-S14 — CAM-S14: Placement policy

**Source:** [CAM-S14 specification](../screens/campus-freelance-ventures.md#cam-s14-placement-policy)  
**Purpose:** Set offer rules that students can read  
**Access:** campus.policy.manage; students read the published text in CAM-S17  
**Entry / navigation contract:** From CAM-S11 → CAM-S11  
**Route:** /o/{org}/placement/policy · **Features:** CAM-F05 · **Actions:** CAM-E10 · CAM-P41, CAM-P42, CAM-P43  
**Inputs / validation:** 11 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Too late: 'Drives close in less than 7 days. This version starts with the next drive'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S11"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S14 — Placement policy"]
  SCREEN --> SURFACE["User interaction surface: CAM-E10 · CAM-P41, CAM-P42, CAM-P43"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S11"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S11"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S14; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Too late: 'Drives close in less than 7 days. This version starts with the next drive'"]
```

### FLOW-CAM-S15 — CAM-S15: Campus home

**Source:** [CAM-S15 specification](../screens/campus-freelance-ventures.md#cam-s15-campus-home)  
**Purpose:** What is due, then what is open  
**Access:** campus.drive.join  
**Entry / navigation contract:** From [rail] Work, Campus; PLT-S03, PLT-S01 notices → CAM-S16, CAM-S17, CAM-S04, REC-S12 for an offer, CAM-S01  
**Route:** /campus · **Features:** CAM-F06, CAM-F02 · **Actions:** CAM-E08, CAM-E13, CAM-E02 · CAM-P30, CAM-P45, CAM-P05  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Your placement office has no open drive now. You can still look for jobs and internships yourself.' Not linked: 'Connect your student record to see drives'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): [rail] Work, Campus; PLT-S03, PLT-S01 notices"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S15 — Campus home"]
  SCREEN --> SURFACE["User interaction surface: CAM-E08, CAM-E13, CAM-E02 · CAM-P30, CAM-P45, CAM-P05"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S16, CAM-S17, CAM-S04, REC-S12 for an offer, CAM-S01"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S15; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Your placement office has no open drive now. You can still look for jobs and internships yourself.' Not linked: 'Connect your student record to see drives'"]
```

### FLOW-CAM-S16 — CAM-S16: Drive page

**Source:** [CAM-S16 specification](../screens/campus-freelance-ventures.md#cam-s16-drive-page)  
**Purpose:** Decide, register and follow one drive  
**Access:** campus.drive.join  
**Entry / navigation contract:** From CAM-S15 → offer in REC, CAM-S17  
**Route:** /campus/drives/{driveId} · **Features:** CAM-F05, CAM-F06 · **Actions:** CAM-E06, CAM-E07, CAM-E08 · CAM-P31, CAM-P32, CAM-P33, CAM-P36, CAM-P44, CAM-P47  
**Inputs / validation:** 3 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Not eligible: rule, value, 'Ask for a record check'. Not selected: 'Not selected after the technical round. Example Ltd decided on 2027-01-14'. Unregistered employer: 'This employer is not on TalentSphere. Your placement office passes on your data'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S15"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S16 — Drive page"]
  SCREEN --> SURFACE["User interaction surface: CAM-E06, CAM-E07, CAM-E08 · CAM-P31, CAM-P32, CAM-P33, CAM-P36, CAM-P44, CAM-P47"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): offer in REC, CAM-S17"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S15"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S16; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Not eligible: rule, value, 'Ask for a record check'. Not selected: 'Not selected after the technical round. Example Ltd decided on 2027-01-14'. Unregistered employer: 'This employer is not on TalentSphere. Your placement office passes on your data'"]
```

### FLOW-CAM-S17 — CAM-S17: Season and record

**Source:** [CAM-S17 specification](../screens/campus-freelance-ventures.md#cam-s17-season-and-record)  
**Purpose:** Own choice, facts, offers and appeals  
**Access:** campus.drive.join  
**Entry / navigation contract:** From CAM-S15, CAM-S16 → CAM-S15  
**Route:** /campus/season/{seasonCode} · **Features:** CAM-F06, CAM-F05 · **Actions:** CAM-E10, CAM-E12, CAM-E13 · CAM-P41, CAM-P45, CAM-P46, CAM-P47, CAM-P51  
**Inputs / validation:** 9 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Success after opting out: 'You are opted out. You can come back until 2027-06-30'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S15, CAM-S16"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S17 — Season and record"]
  SCREEN --> SURFACE["User interaction surface: CAM-E10, CAM-E12, CAM-E13 · CAM-P41, CAM-P45, CAM-P46, CAM-P47, CAM-P51"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S15"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S15, CAM-S16"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S17; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Success after opting out: 'You are opted out. You can come back until 2027-06-30'"]
```

### FLOW-CAM-S18 — CAM-S18: Appeals

**Source:** [CAM-S18 specification](../screens/campus-freelance-ventures.md#cam-s18-appeals)  
**Purpose:** Decide fairly and in time  
**Access:** campus.appeal.decide  
**Entry / navigation contract:** From CAM-S11 → CAM-S13, student records  
**Route:** /o/{org}/placement/appeals · **Features:** CAM-F05, CAM-F06 · **Actions:** CAM-E12 · CAM-P48, CAM-P49  
**Inputs / validation:** 3 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** First decider: 'You took the first decision, so another person must decide' with no buttons. Empty: 'No appeal is waiting'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S11"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S18 — Appeals"]
  SCREEN --> SURFACE["User interaction surface: CAM-E12 · CAM-P48, CAM-P49"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S13, student records"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S11"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S18; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: First decider: 'You took the first decision, so another person must decide' with no buttons. Empty: 'No appeal is waiting'"]
```

### FLOW-CAM-S19 — CAM-S19: Employers

**Source:** [CAM-S19 specification](../screens/campus-freelance-ventures.md#cam-s19-employers)  
**Purpose:** All employers of the institution  
**Access:** campus.relationship.manage  
**Entry / navigation contract:** From CAM-S11 → CAM-S20  
**Route:** /o/{org}/placement/employers · **Features:** CAM-F07 · **Actions:** CAM-E09 · CAM-P52, CAM-P53  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Add the employers you already work with. You can invite them later.' Duplicate: link to the existing record

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S11"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S19 — Employers"]
  SCREEN --> SURFACE["User interaction surface: CAM-E09 · CAM-P52, CAM-P53"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S20"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S11"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S19; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Add the employers you already work with. You can invite them later.' Duplicate: link to the existing record"]
```

### FLOW-CAM-S20 — CAM-S20: Relationship

**Source:** [CAM-S20 specification](../screens/campus-freelance-ventures.md#cam-s20-relationship)  
**Purpose:** Contacts, visits, agreements, history  
**Access:** campus.relationship.manage on either side  
**Entry / navigation contract:** From CAM-S19, CAM-S27 → CAM-S12  
**Route:** /o/{org}/placement/employers/{id}; employer /o/{org}/campus/{id} · **Features:** CAM-F07 · **Actions:** CAM-E09 · CAM-P54, CAM-P55, CAM-P56  
**Inputs / validation:** 5 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Employer left the platform or was restricted: banner and 'Drives continue as agreed'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S19, CAM-S27"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S20 — Relationship"]
  SCREEN --> SURFACE["User interaction surface: CAM-E09 · CAM-P54, CAM-P55, CAM-P56"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S12"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S19, CAM-S27"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S20; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Employer left the platform or was restricted: banner and 'Drives continue as agreed'"]
```

### FLOW-CAM-S21 — CAM-S21: Placement report

**Source:** [CAM-S21 specification](../screens/campus-freelance-ventures.md#cam-s21-placement-report)  
**Purpose:** Make, check and publish honest figures  
**Access:** campus.report.create, campus.report.publish, campus.report.read; public read  
**Entry / navigation contract:** From CAM-S11 → ORG-S10, section Placement results, after a second person publishes; [stay] draft and versions on this screen  
**Route:** /o/{org}/placement/reports/{reportId}; public: section 'Placement results' on the organiz… · **Features:** CAM-F08 · **Actions:** CAM-E13, CAM-E14 · CAM-P57, CAM-P58, CAM-P59, CAM-P60, CAM-P75  
**Inputs / validation:** 5 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Hidden figure: 'Hidden: fewer than 10 people'. Creator: 'Another person must publish this report'. Empty: 'Create a report after the cut-off date of a season'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S11"]
  ENTRY --> LOAD["Load public content; sign-in required only for protected actions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S21 — Placement report"]
  SCREEN --> SURFACE["User interaction surface: CAM-E13, CAM-E14 · CAM-P57, CAM-P58, CAM-P59, CAM-P60, CAM-P75"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
  NEED -->|No| PROCESS["Perform source-listed action(s)"]
  NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
  SIGNIN --> NEED
  NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): ORG-S10, section Placement results, after a second person publishes; [stay] draft and versions on this screen"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S11"]
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Hidden figure: 'Hidden: fewer than 10 people'. Creator: 'Another person must publish this report'. Empty: 'Create a report after the cut-off date of a season'"]
```

### FLOW-CAM-S22 — CAM-S22: Trainee programme

**Source:** [CAM-S22 specification](../screens/campus-freelance-ventures.md#cam-s22-trainee-programme)  
**Purpose:** Plan the intake  
**Access:** campus.programme.manage  
**Entry / navigation contract:** From CAM-S27 → CAM-S23  
**Route:** /o/{org}/campus/programmes/{id} · **Features:** CAM-F09 · **Actions:** CAM-E15, CAM-E02 · CAM-P61, CAM-P62, CAM-P63, CAM-P64  
**Inputs / validation:** 8 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Trainees appear here when they accept an offer from a linked post'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S27"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S22 — Trainee programme"]
  SCREEN --> SURFACE["User interaction surface: CAM-E15, CAM-E02 · CAM-P61, CAM-P62, CAM-P63, CAM-P64"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S23"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S27"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S22; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Trainees appear here when they accept an offer from a linked post'"]
```

### FLOW-CAM-S23 — CAM-S23: Trainee plan

**Source:** [CAM-S23 specification](../screens/campus-freelance-ventures.md#cam-s23-trainee-plan)  
**Purpose:** See now, next and past rotations  
**Access:** trainee; owner; current and next supervisor  
**Entry / navigation contract:** From CAM-S22, CAM-S04 → CAM-S09  
**Route:** Trainee: tab 'Rotations' in CAM-S04; owner: /o/{org}/campus/programmes/{id}/trainees/{pla… · **Features:** CAM-F09 · **Actions:** CAM-E02 · CAM-P06, CAM-P64, CAM-P17  
**Inputs / validation:** 2 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** No supervisor: 'Your programme owner is finding a supervisor. Contact: (name)'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S22, CAM-S04"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S23 — Trainee plan"]
  SCREEN --> SURFACE["User interaction surface: CAM-E02 · CAM-P06, CAM-P64, CAM-P17"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S09"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S22, CAM-S04"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S23; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: No supervisor: 'Your programme owner is finding a supervisor. Contact: (name)'"]
```

### FLOW-CAM-S24 — CAM-S24: Explore

**Source:** [CAM-S24 specification](../screens/campus-freelance-ventures.md#cam-s24-explore)  
**Purpose:** Find kinds of work by own interest  
**Access:** ages 13 to 17 with guardian link, campus.explorer.use; reading is public  
**Entry / navigation contract:** From CAR-S01, CAM-S26 class task → CAM-S25  
**Route:** /career/explore · **Features:** CAM-F10 · **Actions:** CAM-E16, CAM-E17 · CAM-P65, CAM-P67  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty list: 'Save a kind of work to find it again. Only you can see your notes.' No link: 'A parent or guardian needs to agree first'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAR-S01, CAM-S26 class task"]
  ENTRY --> LOAD["Load public content; sign-in required only for protected actions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S24 — Explore"]
  SCREEN --> SURFACE["User interaction surface: CAM-E16, CAM-E17 · CAM-P65, CAM-P67"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
  NEED -->|No| PROCESS["Perform source-listed action(s)"]
  NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
  SIGNIN --> NEED
  NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S25"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty list: 'Save a kind of work to find it again. Only you can see your notes.' No link: 'A parent or guardian needs to agree first'"]
```

### FLOW-CAM-S25 — CAM-S25: Kind of work or activity

**Source:** [CAM-S25 specification](../screens/campus-freelance-ventures.md#cam-s25-kind-of-work-or-activity)  
**Purpose:** Learn and try  
**Access:** as CAM-S24  
**Entry / navigation contract:** From CAM-S24 → CAM-S24, exploratory goal in CAR  
**Route:** /career/explore/{activityId}/{slug} · **Features:** CAM-F10 · **Actions:** CAM-E16, CAM-E17 · CAM-P66, CAM-P68  
**Inputs / validation:** 1 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Success: 'Finished. Your teacher sees that you finished, not your note'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): CAM-S24"]
  ENTRY --> LOAD["Load public content; sign-in required only for protected actions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S25 — Kind of work or activity"]
  SCREEN --> SURFACE["User interaction surface: CAM-E16, CAM-E17 · CAM-P66, CAM-P68"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
  NEED -->|No| PROCESS["Perform source-listed action(s)"]
  NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
  SIGNIN --> NEED
  NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S24, exploratory goal in CAR"]
  SCREEN --> BACK["Back/cancel to source screen(s): CAM-S24"]
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Success: 'Finished. Your teacher sees that you finished, not your note'"]
```

### FLOW-CAM-S26 — CAM-S26: Class and guardian view

**Source:** [CAM-S26 specification](../screens/campus-freelance-ventures.md#cam-s26-class-and-guardian-view)  
**Purpose:** See completion only  
**Access:** campus.explorer.assign; guardian with an active link  
**Entry / navigation contract:** From [rail] Placement for a teacher, IDN-S18 for a guardian → CAM-S25, CAM-S24  
**Route:** Teacher /o/{org}/placement/explorer; guardian: section 'Explorer' in /guardian · **Features:** CAM-F10 · **Actions:** CAM-E17 · CAM-P69, CAM-P70, CAM-P71  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Set a first activity for your class'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): [rail] Placement for a teacher, IDN-S18 for a guardian"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S26 — Class and guardian view"]
  SCREEN --> SURFACE["User interaction surface: CAM-E17 · CAM-P69, CAM-P70, CAM-P71"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S25, CAM-S24"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S26; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Set a first activity for your class'"]
```

### FLOW-CAM-S27 — CAM-S27: Campus, for employers

**Source:** [CAM-S27 specification](../screens/campus-freelance-ventures.md#cam-s27-campus-for-employers)  
**Purpose:** Invitations, visits, drives, programmes  
**Access:** campus.drive.participate, campus.relationship.manage  
**Entry / navigation contract:** From [rail] Hiring, REC-S01 → CAM-S20, CAM-S22, REC-S03, CAM-S08  
**Route:** /o/{org}/campus · **Features:** CAM-F05, CAM-F07, CAM-F09 · **Actions:** CAM-E06, CAM-E09, CAM-E15 · CAM-P24, CAM-P52, CAM-P53, CAM-P56  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Institutions that accept requests are listed here. Ask one for a campus visit.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): [rail] Hiring, REC-S01"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S27 — Campus, for employers"]
  SCREEN --> SURFACE["User interaction surface: CAM-E06, CAM-E09, CAM-E15 · CAM-P24, CAM-P52, CAM-P53, CAM-P56"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): CAM-S20, CAM-S22, REC-S03, CAM-S08"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S27; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Institutions that accept requests are listed here. Ask one for a campus visit.'"]
```

### FLOW-CAM-S28 — CAM-S28: Explorer editor

**Source:** [CAM-S28 specification](../screens/campus-freelance-ventures.md#cam-s28-explorer-editor)  
**Purpose:** Write and approve explorer content  
**Access:** campus.explorer.manage, campus.explorer.publish  
**Entry / navigation contract:** From TRS-S16 on the staff console → preview of CAM-S25  
**Route:** Staff host /config/explorer/{activityId} · **Features:** CAM-F10 · **Actions:** CAM-E16 · CAM-P72, CAM-P73  
**Inputs / validation:** 8 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Author: 'Another reviewer must approve this'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): TRS-S16 on the staff console"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["CAM-S28 — Explorer editor"]
  SCREEN --> SURFACE["User interaction surface: CAM-E16 · CAM-P72, CAM-P73"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): preview of CAM-S25"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to CAM-S28; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Author: 'Another reviewer must approve this'"]
```

### FLOW-FRL-S01 — FRL-S01: Services

**Source:** [FRL-S01 specification](../screens/campus-freelance-ventures.md#frl-s01-services)  
**Purpose:** Find a service  
**Access:** public  
**Entry / navigation contract:** From PLT-S04, PLT-S03 → FRL-S02, FRL-S04  
**Route:** /services · **Features:** FRL-F01 · **Actions:** FRL-E01 · FRL-P01  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** No result: 'No service matches. Write a brief and let freelancers come to you' with 'New brief'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): PLT-S04, PLT-S03"]
  ENTRY --> LOAD["Load public content; sign-in required only for protected actions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S01 — Services"]
  SCREEN --> SURFACE["User interaction surface: FRL-E01 · FRL-P01"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
  NEED -->|No| PROCESS["Perform source-listed action(s)"]
  NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
  SIGNIN --> NEED
  NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S02, FRL-S04"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: No result: 'No service matches. Write a brief and let freelancers come to you' with 'New brief'"]
```

### FLOW-FRL-S02 — FRL-S02: Service page

**Source:** [FRL-S02 specification](../screens/campus-freelance-ventures.md#frl-s02-service-page)  
**Purpose:** Judge and request a package  
**Access:** public; request needs sign-in  
**Entry / navigation contract:** From FRL-S01, a profile → FRL-S09  
**Route:** /services/{serviceId}/{slug} · **Features:** FRL-F01, FRL-F07 · **Actions:** FRL-E01, FRL-E09 · FRL-P02, FRL-P07, FRL-P51  
**Inputs / validation:** 1 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Paused: '(Name) takes no new work until they reopen this service'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S01, a profile"]
  ENTRY --> LOAD["Load public content; sign-in required only for protected actions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S02 — Service page"]
  SCREEN --> SURFACE["User interaction surface: FRL-E01, FRL-E09 · FRL-P02, FRL-P07, FRL-P51"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
  NEED -->|No| PROCESS["Perform source-listed action(s)"]
  NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
  SIGNIN --> NEED
  NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S09"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S01"]
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Paused: '(Name) takes no new work until they reopen this service'"]
```

### FLOW-FRL-S03 — FRL-S03: Service editor

**Source:** [FRL-S03 specification](../screens/campus-freelance-ventures.md#frl-s03-service-editor)  
**Purpose:** Describe and publish  
**Access:** freelance.service.publish  
**Entry / navigation contract:** From FRL-S17 → FRL-S02  
**Route:** /freelance/services/{serviceId}/edit · **Features:** FRL-F01 · **Actions:** FRL-E01 · FRL-P03, FRL-P04, FRL-P05, FRL-P06  
**Inputs / validation:** 9 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Not ready: 'Finish your payout details before clients can buy' with a link

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S17"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S03 — Service editor"]
  SCREEN --> SURFACE["User interaction surface: FRL-E01 · FRL-P03, FRL-P04, FRL-P05, FRL-P06"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S02"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S17"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S03; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Not ready: 'Finish your payout details before clients can buy' with a link"]
```

### FLOW-FRL-S04 — FRL-S04: Brief editor

**Source:** [FRL-S04 specification](../screens/campus-freelance-ventures.md#frl-s04-brief-editor)  
**Purpose:** Describe work so that it can be priced  
**Access:** freelance.brief.manage  
**Entry / navigation contract:** From FRL-S19, FRL-S01 → FRL-S06  
**Route:** /briefs/new, /briefs/{briefId}/edit, /o/{org}/briefs/… · **Features:** FRL-F02 · **Actions:** FRL-E02 · FRL-P10, FRL-P11, FRL-P12, FRL-P14  
**Inputs / validation:** 15 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Looks like a job: 'This reads like a job with fixed hours. A job post may fit better' with both options

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S19, FRL-S01"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S04 — Brief editor"]
  SCREEN --> SURFACE["User interaction surface: FRL-E02 · FRL-P10, FRL-P11, FRL-P12, FRL-P14"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S06"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S19, FRL-S01"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S04; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Looks like a job: 'This reads like a job with fixed hours. A job post may fit better' with both options"]
```

### FLOW-FRL-S05 — FRL-S05: Find work

**Source:** [FRL-S05 specification](../screens/campus-freelance-ventures.md#frl-s05-find-work)  
**Purpose:** Find briefs  
**Access:** public; saved filters need sign-in  
**Entry / navigation contract:** From FRL-S17 → FRL-S06  
**Route:** /briefs, /freelance/find · **Features:** FRL-F02 · **Actions:** FRL-E02 · FRL-P08  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'No brief matches now. Save this search to hear about new ones'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S17"]
  ENTRY --> LOAD["Load public content; sign-in required only for protected actions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S05 — Find work"]
  SCREEN --> SURFACE["User interaction surface: FRL-E02 · FRL-P08"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
  NEED -->|No| PROCESS["Perform source-listed action(s)"]
  NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
  SIGNIN --> NEED
  NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S06"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S17"]
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'No brief matches now. Save this search to hear about new ones'"]
```

### FLOW-FRL-S06 — FRL-S06: Brief page

**Source:** [FRL-S06 specification](../screens/campus-freelance-ventures.md#frl-s06-brief-page)  
**Purpose:** Decide whether to propose  
**Access:** public or invited  
**Entry / navigation contract:** From FRL-S05, an invitation → FRL-S07  
**Route:** /briefs/{briefId}/{slug} · **Features:** FRL-F02, FRL-F03 · **Actions:** FRL-E02 · FRL-P09, FRL-P14, FRL-P16  
**Inputs / validation:** 1 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Changed: 'The client changed the scope on 2027-02-01. See what changed'. Not invited: not found

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S05, an invitation"]
  ENTRY --> LOAD["Load public content; sign-in required only for protected actions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S06 — Brief page"]
  SCREEN --> SURFACE["User interaction surface: FRL-E02 · FRL-P09, FRL-P14, FRL-P16"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
  NEED -->|No| PROCESS["Perform source-listed action(s)"]
  NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
  SIGNIN --> NEED
  NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S07"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S05"]
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Changed: 'The client changed the scope on 2027-02-01. See what changed'. Not invited: not found"]
```

### FLOW-FRL-S07 — FRL-S07: Proposal

**Source:** [FRL-S07 specification](../screens/campus-freelance-ventures.md#frl-s07-proposal)  
**Purpose:** Propose approach, milestones and price  
**Access:** freelance.proposal.submit  
**Entry / navigation contract:** From FRL-S06 → FRL-S17  
**Route:** /freelance/proposals/{proposalId} · **Features:** FRL-F03 · **Actions:** FRL-E03 · FRL-P16, FRL-P17, FRL-P18, FRL-P19  
**Inputs / validation:** 6 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Brief closed while writing: 'This brief closed. Your draft is kept so that you can reuse it'. Result: 'The client chose another proposal. Reason: dates'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S06"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S07 — Proposal"]
  SCREEN --> SURFACE["User interaction surface: FRL-E03 · FRL-P16, FRL-P17, FRL-P18, FRL-P19"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S17"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S06"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S07; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Brief closed while writing: 'This brief closed. Your draft is kept so that you can reuse it'. Result: 'The client chose another proposal. Reason: dates'"]
```

### FLOW-FRL-S08 — FRL-S08: Compare proposals

**Source:** [FRL-S08 specification](../screens/campus-freelance-ventures.md#frl-s08-compare-proposals)  
**Purpose:** Choose on scope, proof and price  
**Access:** freelance.proposal.read  
**Entry / navigation contract:** From FRL-S19 → FRL-S09  
**Route:** /briefs/{briefId}/proposals, /o/{org}/briefs/{briefId}/proposals · **Features:** FRL-F03 · **Actions:** FRL-E03 · FRL-P20, FRL-P21  
**Inputs / validation:** 1 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Proposals appear here. Inviting three freelancers often helps' with 'Invite'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S19"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S08 — Compare proposals"]
  SCREEN --> SURFACE["User interaction surface: FRL-E03 · FRL-P20, FRL-P21"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S09"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S19"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S08; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Proposals appear here. Inviting three freelancers often helps' with 'Invite'"]
```

### FLOW-FRL-S09 — FRL-S09: Contract terms

**Source:** [FRL-S09 specification](../screens/campus-freelance-ventures.md#frl-s09-contract-terms)  
**Purpose:** Agree on one text  
**Access:** both parties; signing with freelance.contract.accept and step-up  
**Entry / navigation contract:** From FRL-S08, FRL-S02 → FRL-S18, FRL-S10  
**Route:** {contract}/terms · **Features:** FRL-F04 · **Actions:** FRL-E04, FRL-E05 · FRL-P25, FRL-P26, FRL-P27, FRL-P28  
**Inputs / validation:** 13 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** '(Name) signed version 2. Read it and sign, or ask for a change'. Newer version: comparison before signing

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S08, FRL-S02"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S09 — Contract terms"]
  SCREEN --> SURFACE["User interaction surface: FRL-E04, FRL-E05 · FRL-P25, FRL-P26, FRL-P27, FRL-P28"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S18, FRL-S10"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S08, FRL-S02"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S09; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: '(Name) signed version 2. Read it and sign, or ask for a change'. Newer version: comparison before signing"]
```

### FLOW-FRL-S10 — FRL-S10: Contract

**Source:** [FRL-S10 specification](../screens/campus-freelance-ventures.md#frl-s10-contract)  
**Purpose:** Who must do what, by when  
**Access:** parties with freelance.contract.read  
**Entry / navigation contract:** From FRL-S17, FRL-S19, notices → FRL-S11, FRL-S12, FRL-S13, FRL-S14, FRL-S16, MSG-S02, PAY-S13  
**Route:** {contract} · **Features:** FRL-F04, FRL-F05 · **Actions:** FRL-E04, FRL-E05, FRL-E07 · FRL-P23, FRL-P24, FRL-P30, FRL-P31, FRL-P34, FRL-P38  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Bank review: 'The client's bank is checking this payment. The money stays held'; then 'Money secured again' or 'The bank returned the money to the client'. Late: the options of FRL-B13 or FRL-B14 for the affected side. Outside payment in the thread: warning with what is lost and 'Report'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S17, FRL-S19, notices"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S10 — Contract"]
  SCREEN --> SURFACE["User interaction surface: FRL-E04, FRL-E05, FRL-E07 · FRL-P23, FRL-P24, FRL-P30, FRL-P31, FRL-P34, FRL-P38"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S11, FRL-S12, FRL-S13, FRL-S14, FRL-S16, MSG-S02, PAY-S13"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S17, FRL-S19"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S10; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Bank review: 'The client's bank is checking this payment. The money stays held'; then 'Money secured again' or 'The bank returned the money to the client'. Late: the options of FRL-B13 or FRL-B14 for the affected side. Outside payment in the thread: warning with what is lost and 'Report'"]
```

### FLOW-FRL-S11 — FRL-S11: Delivery and acceptance

**Source:** [FRL-S11 specification](../screens/campus-freelance-ventures.md#frl-s11-delivery-and-acceptance)  
**Purpose:** Deliver and accept against criteria  
**Access:** freelance.milestone.submit; freelance.milestone.accept with step-up  
**Entry / navigation contract:** From FRL-S10 → FRL-S10  
**Route:** {contract}/milestones/{milestoneId} · **Features:** FRL-F04 · **Actions:** FRL-E05, FRL-E06 · FRL-P35, FRL-P36, FRL-P37  
**Inputs / validation:** 7 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** File not safe: 'One file did not pass the safety check. The delivery counts after you replace it'. Accepted automatically: the record says so with the reminder times

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S10"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S11 — Delivery and acceptance"]
  SCREEN --> SURFACE["User interaction surface: FRL-E05, FRL-E06 · FRL-P35, FRL-P36, FRL-P37"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S10"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S10"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S11; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: File not safe: 'One file did not pass the safety check. The delivery counts after you replace it'. Accepted automatically: the record says so with the reminder times"]
```

### FLOW-FRL-S12 — FRL-S12: Change or end

**Source:** [FRL-S12 specification](../screens/campus-freelance-ventures.md#frl-s12-change-or-end)  
**Purpose:** Change terms or end by agreement  
**Access:** freelance.contract.accept; accepting with step-up  
**Entry / navigation contract:** From FRL-S10 → FRL-S10, FRL-S14  
**Route:** {contract}/changes/new, {contract}/changes/{changeId} · **Features:** FRL-F04, FRL-F05 · **Actions:** FRL-E07 · FRL-P29, FRL-P30, FRL-P38  
**Inputs / validation:** 6 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** 'No answer by 2027-03-09 means no change'. Ending with money held: 'Without agreement by 2027-03-16 a dispute opens'. Ending with no money held and no delivery waiting: 'Without an answer by 2027-03-16 you can end the contract alone', then 'End contract'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S10"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S12 — Change or end"]
  SCREEN --> SURFACE["User interaction surface: FRL-E07 · FRL-P29, FRL-P30, FRL-P38"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S10, FRL-S14"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S10"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S12; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: 'No answer by 2027-03-09 means no change'. Ending with money held: 'Without agreement by 2027-03-16 a dispute opens'. Ending with no money held and no delivery waiting: 'Without an answer by 2027-03-16 you can end the contract alone', then 'End contract'"]
```

### FLOW-FRL-S13 — FRL-S13: Secure money

**Source:** [FRL-S13 specification](../screens/campus-freelance-ventures.md#frl-s13-secure-money)  
**Purpose:** Put the milestone money into protected holding  
**Access:** client with freelance.milestone.accept and step-up, billing_manager  
**Entry / navigation contract:** From FRL-S10 → PAY checkout → FRL-S10  
**Route:** {contract}/milestones/{milestoneId}/secure · **Features:** FRL-F05 · **Actions:** FRL-E05, PAY-E16 · FRL-P33, FRL-P34  
**Inputs / validation:** 1 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Waiting: 'We are waiting for the bank. Don't pay again'. Failed: 'The payment was not completed. No money was taken'. No partner: 'Protected payment is not available for this country'. A client that is not a verified organization and has not passed an identity check is asked to pass it before securing money for the first time (FRL-B02)

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S10"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S13 — Secure money"]
  SCREEN --> SURFACE["User interaction surface: FRL-E05, PAY-E16 · FRL-P33, FRL-P34"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): PAY checkout → FRL-S10"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S10"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S13; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Waiting: 'We are waiting for the bank. Don't pay again'. Failed: 'The payment was not completed. No money was taken'. No partner: 'Protected payment is not available for this country'. A client that is not a verified organization and has not passed an identity check is asked to pass it before securing money for the first time (FRL-B02)"]
```

### FLOW-FRL-S14 — FRL-S14: Dispute

**Source:** [FRL-S14 specification](../screens/campus-freelance-ventures.md#frl-s14-dispute)  
**Purpose:** Settle with evidence and known dates  
**Access:** parties with freelance.dispute.create  
**Entry / navigation contract:** From FRL-S10, FRL-S12 → FRL-S10  
**Route:** {contract}/disputes/{disputeId} · **Features:** FRL-F06 · **Actions:** FRL-E08 · FRL-P39, FRL-P40, FRL-P41, FRL-P42, FRL-P43, FRL-P44  
**Inputs / validation:** 5 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Opened: 'The money stays held. (Name) has until 2027-03-12, 18:00 IST to answer'. Missed answer: 'Our team now reviews what is here. Missing the date does not decide the case'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S10, FRL-S12"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S14 — Dispute"]
  SCREEN --> SURFACE["User interaction surface: FRL-E08 · FRL-P39, FRL-P40, FRL-P41, FRL-P42, FRL-P43, FRL-P44"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S10"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S10, FRL-S12"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S14; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Opened: 'The money stays held. (Name) has until 2027-03-12, 18:00 IST to answer'. Missed answer: 'Our team now reviews what is here. Missing the date does not decide the case'"]
```

### FLOW-FRL-S15 — FRL-S15: Staff decision

**Source:** [FRL-S15 specification](../screens/campus-freelance-ventures.md#frl-s15-staff-decision)  
**Purpose:** Decide on facts  
**Access:** freelance.dispute.decide with step-up and reason  
**Entry / navigation contract:** From TRS-S04 filtered to work disputes → [next] next case in TRS-S04, or TRS-S04 when none waits; the decision appears on FRL-S14 and FRL-S10 for both sides  
**Route:** Staff host /cases/work-disputes/{disputeId} · **Features:** FRL-F06 · **Actions:** FRL-E08 · FRL-P40, FRL-P45, FRL-P46, FRL-P47  
**Inputs / validation:** 4 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Same person: 'You took part in this decision, so another person must act'. Above the limit: 'A second person must approve before money moves'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): TRS-S04 filtered to work disputes"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S15 — Staff decision"]
  SCREEN --> SURFACE["User interaction surface: FRL-E08 · FRL-P40, FRL-P45, FRL-P46, FRL-P47"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): [next] next case in TRS-S04, or TRS-S04 when none waits; the decision appears on FRL-S14 and FRL-S10 for both sides"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S15; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Same person: 'You took part in this decision, so another person must act'. Above the limit: 'A second person must approve before money moves'"]
```

### FLOW-FRL-S16 — FRL-S16: Finish and review

**Source:** [FRL-S16 specification](../screens/campus-freelance-ventures.md#frl-s16-finish-and-review)  
**Purpose:** Confirm skills, choose disclosure, review  
**Access:** client and freelancer, freelance.review.create  
**Entry / navigation contract:** From FRL-S10 → FRL-S10  
**Route:** {contract}/finish · **Features:** FRL-F04, FRL-F07 · **Actions:** FRL-E04, FRL-E09 · FRL-P32, FRL-P48, FRL-P49, FRL-P50  
**Inputs / validation:** 6 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** 'Your review is in. Both open on 2027-04-20 at the latest'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S10"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S16 — Finish and review"]
  SCREEN --> SURFACE["User interaction surface: FRL-E04, FRL-E09 · FRL-P32, FRL-P48, FRL-P49, FRL-P50"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S10"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S10"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S16; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: 'Your review is in. Both open on 2027-04-20 at the latest'"]
```

### FLOW-FRL-S17 — FRL-S17: Freelance home

**Source:** [FRL-S17 specification](../screens/campus-freelance-ventures.md#frl-s17-freelance-home)  
**Purpose:** Next step in work and proposals  
**Access:** freelancer  
**Entry / navigation contract:** From IDN-S09 context switcher → FRL-S03, FRL-S05, FRL-S07, FRL-S10, PAY-S11  
**Route:** /freelance · **Features:** FRL-F01, FRL-F03, FRL-F05 · **Actions:** FRL-E01, FRL-E03, FRL-E04 · FRL-P22, FRL-P23, FRL-P54  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Publish a service or answer a brief. Start only when the money is secured.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): IDN-S09 context switcher"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S17 — Freelance home"]
  SCREEN --> SURFACE["User interaction surface: FRL-E01, FRL-E03, FRL-E04 · FRL-P22, FRL-P23, FRL-P54"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S03, FRL-S05, FRL-S07, FRL-S10, PAY-S11"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S17; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Publish a service or answer a brief. Start only when the money is secured.'"]
```

### FLOW-FRL-S18 — FRL-S18: Team

**Source:** [FRL-S18 specification](../screens/campus-freelance-ventures.md#frl-s18-team)  
**Purpose:** Members, roles, shares  
**Access:** lead with freelance.team.manage; members; client sees roles  
**Entry / navigation contract:** From FRL-S09 → FRL-S09  
**Route:** {contract}/team · **Features:** FRL-F08 · **Actions:** FRL-E04 · FRL-P52, FRL-P53  
**Inputs / validation:** 3 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** 'Waiting for (name) to agree. You can't sign before that'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): FRL-S09"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S18 — Team"]
  SCREEN --> SURFACE["User interaction surface: FRL-E04 · FRL-P52, FRL-P53"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S09"]
  SCREEN --> BACK["Back/cancel to source screen(s): FRL-S09"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S18; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: 'Waiting for (name) to agree. You can't sign before that'"]
```

### FLOW-FRL-S19 — FRL-S19: My briefs

**Source:** [FRL-S19 specification](../screens/campus-freelance-ventures.md#frl-s19-my-briefs)  
**Purpose:** The client's side of all work  
**Access:** freelance.brief.manage  
**Entry / navigation contract:** From PLT-S03, [rail] Hiring through REC-S01 → FRL-S04, FRL-S08, FRL-S10  
**Route:** /briefs/mine, /o/{org}/briefs · **Features:** FRL-F02, FRL-F04 · **Actions:** FRL-E02, FRL-E04 · FRL-P13, FRL-P15, FRL-P23  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Describe a piece of work and what you will accept. Freelancers answer with milestones and prices.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): PLT-S03, [rail] Hiring through REC-S01"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["FRL-S19 — My briefs"]
  SCREEN --> SURFACE["User interaction surface: FRL-E02, FRL-E04 · FRL-P13, FRL-P15, FRL-P23"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): FRL-S04, FRL-S08, FRL-S10"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to FRL-S19; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Describe a piece of work and what you will accept. Freelancers answer with milestones and prices.'"]
```

### FLOW-VEN-S01 — VEN-S01: Ventures home

**Source:** [VEN-S01 specification](../screens/campus-freelance-ventures.md#ven-s01-ventures-home)  
**Purpose:** Own ventures and what is next  
**Access:** founder; ventures.venture.create  
**Entry / navigation contract:** From IDN-S09 context switcher → VEN-S02, VEN-S05, VEN-S07, VEN-S06  
**Route:** /ventures · **Features:** VEN-F01, VEN-F03 · **Actions:** VEN-E01, VEN-E02, VEN-E05 · VEN-P01, VEN-P02, VEN-P07, VEN-P18  
**Inputs / validation:** No independent field table detected; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Write down one idea and the claim that worries you most. Only you can see it.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): IDN-S09 context switcher"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["VEN-S01 — Ventures home"]
  SCREEN --> SURFACE["User interaction surface: VEN-E01, VEN-E02, VEN-E05 · VEN-P01, VEN-P02, VEN-P07, VEN-P18"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): VEN-S02, VEN-S05, VEN-S07, VEN-S06"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to VEN-S01; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Write down one idea and the claim that worries you most. Only you can see it.'"]
```

### FLOW-VEN-S02 — VEN-S02: Workspace

**Source:** [VEN-S02 specification](../screens/campus-freelance-ventures.md#ven-s02-workspace)  
**Purpose:** See what is known, tested and next  
**Access:** members; adviser reads and comments  
**Entry / navigation contract:** From VEN-S01 → VEN-S03, VEN-S04, VEN-S09  
**Route:** /ventures/{ventureId} · **Features:** VEN-F01 · **Actions:** VEN-E01, VEN-E03 · VEN-P03, VEN-P04, VEN-P05, VEN-P08, VEN-P32  
**Inputs / validation:** 6 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** No assumptions: 'What must be true for this to work? Start with one claim.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): VEN-S01"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["VEN-S02 — Workspace"]
  SCREEN --> SURFACE["User interaction surface: VEN-E01, VEN-E03 · VEN-P03, VEN-P04, VEN-P05, VEN-P08, VEN-P32"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): VEN-S03, VEN-S04, VEN-S09"]
  SCREEN --> BACK["Back/cancel to source screen(s): VEN-S01"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to VEN-S02; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: No assumptions: 'What must be true for this to work? Start with one claim.'"]
```

### FLOW-VEN-S03 — VEN-S03: Assumption

**Source:** [VEN-S03 specification](../screens/campus-freelance-ventures.md#ven-s03-assumption)  
**Purpose:** Say what would prove you wrong, then test  
**Access:** ventures.venture.manage  
**Entry / navigation contract:** From VEN-S02 → VEN-S02  
**Route:** /ventures/{ventureId}/assumptions/{assumptionId} · **Features:** VEN-F01 · **Actions:** VEN-E03 · VEN-P08, VEN-P09, VEN-P10  
**Inputs / validation:** 10 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Running: 'Method, measure and limit are fixed until you record a result'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): VEN-S02"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["VEN-S03 — Assumption"]
  SCREEN --> SURFACE["User interaction surface: VEN-E03 · VEN-P08, VEN-P09, VEN-P10"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): VEN-S02"]
  SCREEN --> BACK["Back/cancel to source screen(s): VEN-S02"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to VEN-S03; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Running: 'Method, measure and limit are fixed until you record a result'"]
```

### FLOW-VEN-S04 — VEN-S04: Team and agreements

**Source:** [VEN-S04 specification](../screens/campus-freelance-ventures.md#ven-s04-team-and-agreements)  
**Purpose:** People, and topics to settle early  
**Access:** members; ventures.member.manage to invite  
**Entry / navigation contract:** From VEN-S02, VEN-S06 → VEN-S02  
**Route:** /ventures/{ventureId}/team · **Features:** VEN-F01 · **Actions:** VEN-E01, VEN-E02 · VEN-P05, VEN-P06, VEN-P07, VEN-P11  
**Inputs / validation:** 6 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Alone: 'These topics are easier to settle before the first conflict. Invite someone, or read them now.'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): VEN-S02, VEN-S06"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["VEN-S04 — Team and agreements"]
  SCREEN --> SURFACE["User interaction surface: VEN-E01, VEN-E02 · VEN-P05, VEN-P06, VEN-P07, VEN-P11"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): VEN-S02"]
  SCREEN --> BACK["Back/cancel to source screen(s): VEN-S02, VEN-S06"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to VEN-S04; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Alone: 'These topics are easier to settle before the first conflict. Invite someone, or read them now.'"]
```

### FLOW-VEN-S05 — VEN-S05: Matching preferences

**Source:** [VEN-S05 specification](../screens/campus-freelance-ventures.md#ven-s05-matching-preferences)  
**Purpose:** Say what you bring and look for, and who must not see it  
**Access:** ventures.match.use  
**Entry / navigation contract:** From VEN-S01, VEN-S06 → VEN-S06  
**Route:** /ventures/people/preferences · **Features:** VEN-F02 · **Actions:** VEN-E04 · VEN-P12, VEN-P13  
**Inputs / validation:** 12 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** On: 'You are visible to people who have matching on, except those you hid from'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): VEN-S01, VEN-S06"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["VEN-S05 — Matching preferences"]
  SCREEN --> SURFACE["User interaction surface: VEN-E04 · VEN-P12, VEN-P13"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): VEN-S06"]
  SCREEN --> BACK["Back/cancel to source screen(s): VEN-S01, VEN-S06"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to VEN-S05; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: On: 'You are visible to people who have matching on, except those you hid from'"]
```

### FLOW-VEN-S06 — VEN-S06: Find people

**Source:** [VEN-S06 specification](../screens/campus-freelance-ventures.md#ven-s06-find-people)  
**Purpose:** Find someone by mutual interest  
**Access:** ventures.match.use, preference on  
**Entry / navigation contract:** From VEN-S01 → MSG-S02 thread, VEN-S04, VEN-S05  
**Route:** /ventures/people · **Features:** VEN-F02 · **Actions:** VEN-E07 · VEN-P14, VEN-P15, VEN-P16, VEN-P17  
**Inputs / validation:** 1 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Nobody matches all conditions. Widening the region would show more people.' Preference off: explanation and link to VEN-S05

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): VEN-S01"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["VEN-S06 — Find people"]
  SCREEN --> SURFACE["User interaction surface: VEN-E07 · VEN-P14, VEN-P15, VEN-P16, VEN-P17"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): MSG-S02 thread, VEN-S04, VEN-S05"]
  SCREEN --> BACK["Back/cancel to source screen(s): VEN-S01"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to VEN-S06; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Nobody matches all conditions. Widening the region would show more people.' Preference off: explanation and link to VEN-S05"]
```

### FLOW-VEN-S07 — VEN-S07: Programme and application

**Source:** [VEN-S07 specification](../screens/campus-freelance-ventures.md#ven-s07-programme-and-application)  
**Purpose:** Know the price of joining, then apply  
**Access:** public; ventures.application.create  
**Entry / navigation contract:** From VEN-S01, an organization page → VEN-S01  
**Route:** /ventures/programmes/{programmeId}, application at …/apply · **Features:** VEN-F03 · **Actions:** VEN-E05, VEN-E06 · VEN-P19, VEN-P23, VEN-P33  
**Inputs / validation:** 4 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Declined: 'Not selected. Reason: (text). Decided by (name) on (date)'. Waiting list: position

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): VEN-S01, an organization page"]
  ENTRY --> LOAD["Load public content; sign-in required only for protected actions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["VEN-S07 — Programme and application"]
  SCREEN --> SURFACE["User interaction surface: VEN-E05, VEN-E06 · VEN-P19, VEN-P23, VEN-P33"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
  NEED -->|No| PROCESS["Perform source-listed action(s)"]
  NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
  SIGNIN --> NEED
  NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): VEN-S01"]
  SCREEN --> BACK["Back/cancel to source screen(s): VEN-S01"]
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Declined: 'Not selected. Reason: (text). Decided by (name) on (date)'. Waiting list: position"]
```

### FLOW-VEN-S08 — VEN-S08: Programme management

**Source:** [VEN-S08 specification](../screens/campus-freelance-ventures.md#ven-s08-programme-management)  
**Purpose:** Run intake and cohort  
**Access:** ventures.programme.manage, ventures.application.read, ventures.application.decide  
**Entry / navigation contract:** From [rail] organization navigation, PLT-S03 for the organization → VEN-S07  
**Route:** /o/{org}/ventures/{programmeId} · **Features:** VEN-F03 · **Actions:** VEN-E05, VEN-E06 · VEN-P20, VEN-P21, VEN-P22, VEN-P24, VEN-P25, VEN-P26  
**Inputs / validation:** 15 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Empty: 'Applications appear here after (date)'. Locked: 'Criteria are fixed because the programme is open'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): [rail] organization navigation, PLT-S03 for the organization"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["VEN-S08 — Programme management"]
  SCREEN --> SURFACE["User interaction surface: VEN-E05, VEN-E06 · VEN-P20, VEN-P21, VEN-P22, VEN-P24, VEN-P25, VEN-P26"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): VEN-S07"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to VEN-S08; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Applications appear here after (date)'. Locked: 'Criteria are fixed because the programme is open'"]
```

### FLOW-VEN-S09 — VEN-S09: Showcase editor

**Source:** [VEN-S09 specification](../screens/campus-freelance-ventures.md#ven-s09-showcase-editor)  
**Purpose:** Show progress to chosen people  
**Access:** ventures.showcase.share  
**Entry / navigation contract:** From VEN-S02 → VEN-S10  
**Route:** /ventures/{ventureId}/showcase · **Features:** VEN-F04 · **Actions:** VEN-E08 · VEN-P27, VEN-P28, VEN-P29, VEN-P31  
**Inputs / validation:** 6 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Refused text: marked words and 'Showcase pages can't state amounts sought, valuations or share offers'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): VEN-S02"]
  ENTRY --> ACCESS{Access condition satisfied?}
  ACCESS -->|No| DENY["Denied or not found: disclose no protected data; return safely or use support"]
  ACCESS -->|Yes| LOAD["Load screen data and current permissions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["VEN-S09 — Showcase editor"]
  SCREEN --> SURFACE["User interaction surface: VEN-E08 · VEN-P27, VEN-P28, VEN-P29, VEN-P31"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| PROCESS["Perform source-listed action(s)"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): VEN-S10"]
  SCREEN --> BACK["Back/cancel to source screen(s): VEN-S02"]
  SCREEN --> SESSION{Session still valid?}
  SESSION -->|Yes| SCREEN
  SESSION -->|No| REAUTH["Re-authenticate through IDN-S03; do not replay an unconfirmed sensitive action"]
  REAUTH -->|Success| RESUME["Return to VEN-S09; check action status before retry"]
  REAUTH -->|Failure| END([End / signed out])
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Refused text: marked words and 'Showcase pages can't state amounts sought, valuations or share offers'"]
```

### FLOW-VEN-S10 — VEN-S10: Showcase

**Source:** [VEN-S10 specification](../screens/campus-freelance-ventures.md#ven-s10-showcase)  
**Purpose:** Read, follow, offer help  
**Access:** by audience  
**Entry / navigation contract:** From [link] a share or link with a token, VEN-S09 → MSG-S04, which sends a message request; [return] the referring page  
**Route:** /ventures/showcases/{id} or link with token · **Features:** VEN-F04 · **Actions:** VEN-E08 · VEN-P30, VEN-P31  
**Inputs / validation:** 1 field(s) with field-level rules in source spec; Field-level constraints are in the screen specification.  
**Source-defined states:** Withdrawn: 'This page is no longer shared'

```mermaid
flowchart TD
  START([Start / entry]) --> ENTRY["Entry (screen inventory): [link] a share or link with a token, VEN-S09"]
  ENTRY --> ACCESS{"Is it true that the audience or link includes this viewer?"}
  ACCESS -->|No| DENY["Show not found or unavailable; disclose nothing"]
  ACCESS -->|Yes| LOAD["Load public content; sign-in required only for protected actions"]
  LOAD --> READY{Required data available?}
  READY -->|No| LOADERR["Loading, timeout or service error: show retry; do not show a false success"]
  LOADERR -->|Retry| LOAD
  READY -->|Yes| SCREEN["VEN-S10 — Showcase"]
  SCREEN --> SURFACE["User interaction surface: VEN-E08 · VEN-P30, VEN-P31"]
  SURFACE --> VALID{Field and business validation passes?}
  VALID -->|No| INVALID["Show field-level errors from source constraints; retain safe entries"]
  INVALID --> SCREEN
  VALID -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
  NEED -->|No| PROCESS["Perform source-listed action(s)"]
  NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
  SIGNIN --> NEED
  NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
  PROCESS -->|Success| SUCCESS["Success: show the confirmed result of this action"]
  PROCESS -->|Failure or timeout| FAILURE["Show source-defined error where present; never mark the action successful; offer safe retry/status check"]
  SUCCESS --> NEXT["Next, depending on the action (screen inventory): MSG-S04, which sends a message request; [return] the referring page"]
  SCREEN --> BACK["Back/cancel to prior navigation context where available"]
  SCREEN -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Withdrawn: 'This page is no longer shared'"]
```

## Batch audit notes

- Screen count in this file: **57**.
- Every screen has a separate `FLOW-<SCREEN-ID>` chart draft.
- Module-map edges are created only from explicit destination references in each screen's `Path` field. Wording such as “application in JOB” that does not carry a canonical screen ID remains an OPEN mapping.
- Public screens do not receive an artificial sign-in gate. Authenticated screens include the canonical identity re-auth path.
- Screens with no declared field table do not receive an artificial validation diamond; field-bearing screens do.
- System/network failure and back-navigation paths are shown as shared recovery behavior and still require confirmation against the global UX rules.
- Notifications and external integrations are added only when their trigger/recipient/destination is stated in source; otherwise they remain an audit gap.

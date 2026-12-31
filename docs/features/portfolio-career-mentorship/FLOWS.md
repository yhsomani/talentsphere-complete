# Screen Flows — Portfolio, Career and Mentorship (PRJ / CAR / MNT)

**Status:** DRAFT · 41 source-derived screen diagrams · documentation-only.  
**Authority:** [Canonical screens](SCREENS.md), [feature specifications](SPEC.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Business Rules](../../01-product/BUSINESS_RULES.md).  
**Validation:** These diagrams do not approve mentor eligibility, payment, session recording, ownership, endorsement or referral policies; where the sources leave these undecided, the interaction or state audit must retain OPEN status.

## Module maps

### PRJ

```mermaid
flowchart TD
 PRJ_S01["PRJ-S01 My projects"]
 PRJ_S02["PRJ-S02 Project editor"]
 PRJ_S03["PRJ-S03 Project page"]
 PRJ_S04["PRJ-S04 Portfolio builder"]
 PRJ_S05["PRJ-S05 Portfolio page"]
 PRJ_S06["PRJ-S06 Source links"]
 PRJ_S07["PRJ-S07 Contribution requests"]
 PRJ_S08["PRJ-S08 Team workspace"]
 PRJ_S09["PRJ-S09 Project feedback"]
 PRJ_S10["PRJ-S10 Opportunities"]
 PRJ_S11["PRJ-S11 Opportunity page"]
 PRJ_S12["PRJ-S12 Opportunity editor"]
 PRJ_S01 --> PRJ_S02
 PRJ_S01 --> PRJ_S03
 PRJ_S01 --> PRJ_S04
 PRJ_S01 --> PRJ_S07
 PRJ_S02 --> PRJ_S03
 PRJ_S02 --> PRJ_S06
 PRJ_S03 --> PRJ_S07
 PRJ_S03 --> PRJ_S08
 PRJ_S03 --> PRJ_S09
 PRJ_S04 --> PRJ_S05
 PRJ_S05 --> PRJ_S03
 PRJ_S07 --> PRJ_S03
 PRJ_S08 --> PRJ_S02
 PRJ_S09 --> CAR_S04
 PRJ_S10 --> PRJ_S11
 PRJ_S10 --> PRJ_S12
 PRJ_S11 --> PRJ_S08
 PRJ_S12 --> PRJ_S11
```

### CAR

```mermaid
flowchart TD
 CAR_S01["CAR-S01 Goals"]
 CAR_S02["CAR-S02 Goal editor"]
 CAR_S03["CAR-S03 Gap view"]
 CAR_S04["CAR-S04 Plan"]
 CAR_S05["CAR-S05 Path explorer"]
 CAR_S06["CAR-S06 Path step"]
 CAR_S07["CAR-S07 Readiness"]
 CAR_S08["CAR-S08 Interview preparation"]
 CAR_S09["CAR-S09 Interview experiences"]
 CAR_S10["CAR-S10 Offer comparison"]
 CAR_S11["CAR-S11 Career assistant"]
 CAR_S12["CAR-S12 Outcome check-in"]
 CAR_S13["CAR-S13 Editorial paths"]
 CAR_S01 --> CAR_S02
 CAR_S01 --> CAR_S03
 CAR_S01 --> CAR_S04
 CAR_S01 --> CAR_S05
 CAR_S01 --> CAR_S07
 CAR_S01 --> CAR_S11
 CAR_S02 --> CAR_S01
 CAR_S02 --> CAR_S03
 CAR_S03 --> CAR_S04
 CAR_S03 --> PRJ_S02
 CAR_S05 --> CAR_S06
 CAR_S05 --> CAR_S02
 CAR_S06 --> CAR_S02
 CAR_S08 --> CAR_S09
 CAR_S11 --> CAR_S04
 CAR_S12 --> CAR_S01
```

### MNT

```mermaid
flowchart TD
 MNT_S01["MNT-S01 Mentor application"]
 MNT_S02["MNT-S02 Offerings and availability"]
 MNT_S03["MNT-S03 Find a mentor"]
 MNT_S04["MNT-S04 Mentor page"]
 MNT_S05["MNT-S05 Booking"]
 MNT_S06["MNT-S06 Bookings"]
 MNT_S07["MNT-S07 Booking page"]
 MNT_S08["MNT-S08 Session room"]
 MNT_S09["MNT-S09 Notes and actions"]
 MNT_S10["MNT-S10 Mentor home"]
 MNT_S11["MNT-S11 Review"]
 MNT_S12["MNT-S12 Mentoring programmes"]
 MNT_S13["MNT-S13 Matching"]
 MNT_S14["MNT-S14 My programme"]
 MNT_S15["MNT-S15 Group sessions"]
 MNT_S16["MNT-S16 Group session editor"]
 MNT_S17["MNT-S17 Mentor review queue"]
 MNT_S01 --> MNT_S02
 MNT_S02 --> MNT_S16
 MNT_S03 --> MNT_S04
 MNT_S03 --> MNT_S15
 MNT_S04 --> MNT_S05
 MNT_S05 --> MNT_S07
 MNT_S06 --> MNT_S07
 MNT_S07 --> MNT_S08
 MNT_S08 --> MNT_S09
 MNT_S08 --> MNT_S11
 MNT_S09 --> CAR_S04
 MNT_S09 --> MNT_S05
 MNT_S10 --> MNT_S02
 MNT_S10 --> MNT_S06
 MNT_S10 --> MNT_S16
 MNT_S11 --> MNT_S06
 MNT_S12 --> MNT_S13
 MNT_S13 --> MNT_S12
 MNT_S14 --> MNT_S05
 MNT_S14 --> MNT_S06
 MNT_S15 --> MNT_S05
 MNT_S15 --> MNT_S08
 MNT_S16 --> MNT_S15
```

## Individual screen flows

### FLOW-PRJ-S01 — PRJ-S01: My projects

**Source:** [PRJ-S01 specification](SCREENS.md#prj-s01-my-projects)
**Validation:** Delete asks for confirmation and names lost evidence (PAT-08)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Me, Projects; PLT-S03, PRO-S02"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S01 — My projects"]
 H --> I["Action surface: Add (PRJ-P02), archive (PRJ-P06), delete (PRJ-P07), restore (PRJ-P55), list (PRJ-P01, PRJ-P12, PRJ-P34), new portfolio (PRJ-P13)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): PRJ-S02, PRJ-S03, PRJ-S04, PRJ-S07, PRJ-S10"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-PRJ-S02 — PRJ-S02: Project editor

**Source:** [PRJ-S02 specification](SCREENS.md#prj-s02-project-editor)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PRJ-S01, PRJ-S03"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S02 — Project editor"]
 H --> I["Action surface: Save (PRJ-P04), files (PRJ-P08, PRJ-P09, PRJ-P10), contributions (PRJ-P26, PRJ-P27, PRJ-P28, PRJ-P30), publish (PRJ-P05)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): PRJ-S03, PRJ-S06"]
 H --> P["Back/cancel: PRJ-S01, PRJ-S03"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to PRJ-S02; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PRJ-S03 — PRJ-S03: Project page

**Source:** [PRJ-S03 specification](SCREENS.md#prj-s03-project-page)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PRO-S10, PRJ-S05, PLT-S04, JOB-S06"]
 B --> C{"Is it true that the project is visible to this viewer?"}
 C -->|No| D["Show not found or unavailable; disclose nothing"]
 C -->|Yes| E["Load public content; sign-in required only for protected actions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S03 — Project page"]
 H --> I["Action surface: Read (PRJ-P03, PRJ-P11), dispute (PRJ-P33), withdraw (PRJ-P32); owner: edit, share, ask for feedback (PRJ-P38)"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform authorized operation; record actor/consent where required"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): PRO-S10, PRJ-S07, PRJ-S08, PRJ-S09, PRJ-S02, SOC-S06"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-PRJ-S04 — PRJ-S04: Portfolio builder

**Source:** [PRJ-S04 specification](SCREENS.md#prj-s04-portfolio-builder)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PRJ-S01"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S04 — Portfolio builder"]
 H --> I["Action surface: Save (PRJ-P14), publish (PRJ-P15), unpublish (PRJ-P16), delete (PRJ-P49), links (PRJ-P18, PRJ-P19, PRJ-P20), views (PRJ-P22), domain from R5 (PRJ-P53)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): PRJ-S05"]
 H --> P["Back/cancel: PRJ-S01"]
```

### FLOW-PRJ-S05 — PRJ-S05: Portfolio page

**Source:** [PRJ-S05 specification](SCREENS.md#prj-s05-portfolio-page)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [link] shared address, PRO-S10"]
 B --> C{"Is it true that the portfolio is public or the link holder is admitted?"}
 C -->|No| D["Show not found or unavailable; disclose nothing"]
 C -->|Yes| E["Load public content; sign-in required only for protected actions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S05 — Portfolio page"]
 H --> I["Action surface: Open (PRJ-P17, PRJ-P21), report"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform authorized operation; record actor/consent where required"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): PRJ-S03, MSG-S04 to contact"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-PRJ-S06 — PRJ-S06: Source links

**Source:** [PRJ-S06 specification](SCREENS.md#prj-s06-source-links)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PRJ-S02"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S06 — Source links"]
 H --> I["Action surface: Add (PRJ-P23), check or change signals (PRJ-P24), remove (PRJ-P25), connect account"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): [external] the source host for consent, then [return] PRJ-S02"]
 H --> P["Back/cancel: PRJ-S02"]
```

### FLOW-PRJ-S07 — PRJ-S07: Contribution requests

**Source:** [PRJ-S07 specification](SCREENS.md#prj-s07-contribution-requests)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Notification, email, PRJ-S01"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S07 — Contribution requests"]
 H --> I["Action surface: List (PRJ-P34), accept or refuse (PRJ-P29), decide (PRJ-P31), settle (PRJ-P52), ask for review (PRJ-P33)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): PRJ-S03"]
 H --> P["Back/cancel: PRJ-S01"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to PRJ-S07; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PRJ-S08 — PRJ-S08: Team workspace

**Source:** [PRJ-S08 specification](SCREENS.md#prj-s08-team-workspace)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PRJ-S03, invitation"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S08 — Team workspace"]
 H --> I["Action surface: Milestones (PRJ-P35, PRJ-P36, PRJ-P37, PRJ-P50), members (PRJ-P27, PRJ-P28), team actions (PRJ-P54)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MSG-S02 conversation, PRJ-S02, PRJ-S12"]
 H --> P["Back/cancel: PRJ-S03"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to PRJ-S08; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PRJ-S09 — PRJ-S09: Project feedback

**Source:** [PRJ-S09 specification](SCREENS.md#prj-s09-project-feedback)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PRJ-S03, notification"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S09 — Project feedback"]
 H --> I["Action surface: Ask (PRJ-P38), read (PRJ-P39), answer (PRJ-P40), helpful, show or retract (PRJ-P41), add plan item (CAR-P10)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): CAR-S04"]
 H --> P["Back/cancel: PRJ-S03"]
```

### FLOW-PRJ-S10 — PRJ-S10: Opportunities

**Source:** [PRJ-S10 specification](SCREENS.md#prj-s10-opportunities)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Search, plan, PRJ-S01"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S10 — Opportunities"]
 H --> I["Action surface: Search (PRJ-P42), post (PRJ-P43)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): PRJ-S11, PRJ-S12"]
 H --> P["Back/cancel: PRJ-S01"]
```

### FLOW-PRJ-S11 — PRJ-S11: Opportunity page

**Source:** [PRJ-S11 specification](SCREENS.md#prj-s11-opportunity-page)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PRJ-S10"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S11 — Opportunity page"]
 H --> I["Action surface: Read (PRJ-P44), send (PRJ-P46), withdraw (PRJ-P51), read and decide (PRJ-P47, PRJ-P48), pause or close (PRJ-P45), report"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): PRJ-S08, source host"]
 H --> P["Back/cancel: PRJ-S10"]
```

### FLOW-PRJ-S12 — PRJ-S12: Opportunity editor

**Source:** [PRJ-S12 specification](SCREENS.md#prj-s12-opportunity-editor)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PRJ-S10, PRJ-S08"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S12 — Opportunity editor"]
 H --> I["Action surface: Save and publish (PRJ-P43, PRJ-P45)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): PRJ-S11"]
 H --> P["Back/cancel: PRJ-S10, PRJ-S08"]
```

### FLOW-CAR-S01 — CAR-S01: Goals

**Source:** [CAR-S01 specification](SCREENS.md#car-s01-goals)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Home, Plan; PLT-S03"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S01 — Goals"]
 H --> I["Action surface: List (CAR-P01), make active or reopen (CAR-P04), pause, achieve, drop (CAR-P05), swap trial (CAR-P03)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): CAR-S02, CAR-S03, CAR-S04, CAR-S05, CAR-S07, CAR-S11, CAM-S24"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CAR-S02 — CAR-S02: Goal editor

**Source:** [CAR-S02 specification](SCREENS.md#car-s02-goal-editor)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): CAR-S01, [any] onboarding, 'Set a goal' or 'Set as my goal' on a role or job page (CAR-F01), CAR-S06"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S02 — Goal editor"]
 H --> I["Action surface: Create (CAR-P02), save (CAR-P03)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): CAR-S01, CAR-S03"]
 H --> P["Back/cancel: CAR-S01, CAR-S06"]
```

### FLOW-CAR-S03 — CAR-S03: Gap view

**Source:** [CAR-S03 specification](SCREENS.md#car-s03-gap-view)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): CAR-S01, job page"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S03 — Gap view"]
 H --> I["Action surface: Load (CAR-P06), refresh (CAR-P07), not relevant (CAR-P03), add to plan (CAR-P10)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): CAR-S04, ASM-S13 for tests, LRN-S01 for courses, PRJ-S02, CAR-S07, CAR-S11, MNT-S03"]
 H --> P["Back/cancel: CAR-S01"]
```

### FLOW-CAR-S04 — CAR-S04: Plan

**Source:** [CAR-S04 specification](SCREENS.md#car-s04-plan)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S03, CAR-S01, CAR-S03"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S04 — Plan"]
 H --> I["Action surface: Load (CAR-P08, CAR-P40), create (CAR-P09), items (CAR-P10, CAR-P11, CAR-P12, CAR-P13), propose and apply (CAR-P14, CAR-P15), share (CAR-P39), pause (CAR-P41)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): the linked LRN-S03, ASM-S08, PRJ-S02, MNT-S05 or JOB-S02, ASM-S05, ASM-S13, CAR-S08, CAR-S11, MNT-S03"]
 H --> P["Back/cancel: CAR-S01, CAR-S03"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to CAR-S04; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-CAR-S05 — CAR-S05: Path explorer

**Source:** [CAR-S05 specification](SCREENS.md#car-s05-path-explorer)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): CAR-S01, role page"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S05 — Path explorer"]
 H --> I["Action surface: Search (CAR-P17)"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform authorized operation; record actor/consent where required"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): CAR-S06, CAR-S02"]
 H --> P["Back/cancel: CAR-S01"]
```

### FLOW-CAR-S06 — CAR-S06: Path step

**Source:** [CAR-S06 specification](SCREENS.md#car-s06-path-step)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): CAR-S05"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S06 — Path step"]
 H --> I["Action surface: Load (CAR-P18), set as goal (CAR-P02), save to exploring goal (CAR-P03)"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform authorized operation; record actor/consent where required"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): CAR-S02, role page"]
 H --> P["Back/cancel: CAR-S05"]
```

### FLOW-CAR-S07 — CAR-S07: Readiness

**Source:** [CAR-S07 specification](SCREENS.md#car-s07-readiness)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): CAR-S01, CAR-S03"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S07 — Readiness"]
 H --> I["Action surface: Load (CAR-P16), note or hide (CAR-P03)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): one action for each dimension, through CAR-S04 or the linked LRN-S03, ASM-S08, PRJ-S02, MNT-S05 or JOB-S02"]
 H --> P["Back/cancel: CAR-S01, CAR-S03"]
```

### FLOW-CAR-S08 — CAR-S08: Interview preparation

**Source:** [CAR-S08 specification](SCREENS.md#car-s08-interview-preparation)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Interview page, application, CAR-S04"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S08 — Interview preparation"]
 H --> I["Action surface: List and start (CAR-P19, CAR-P20), save (CAR-P21), delete (CAR-P22), share experience"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): practice, mock interview, CAR-S09"]
 H --> P["Back/cancel: CAR-S04"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to CAR-S08; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-CAR-S09 — CAR-S09: Interview experiences

**Source:** [CAR-S09 specification](SCREENS.md#car-s09-interview-experiences)
**Validation:** This screen has no form; JOB-S09 validates a review.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): CAR-S08, JOB-S06 for a closed application"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S09 — Interview experiences"]
 H --> I["Action surface: Read (JOB-P32), share (opens JOB-S09), report"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): JOB-S09 to share; [return] CAR-S08"]
 H --> P["Back/cancel: CAR-S08"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to CAR-S09; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-CAR-S10 — CAR-S10: Offer comparison

**Source:** [CAR-S10 specification](SCREENS.md#car-s10-offer-comparison)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S12, JOB-S05"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S10 — Offer comparison"]
 H --> I["Action surface: Load and export (CAR-P27), create (CAR-P28), save (CAR-P29), delete (CAR-P30)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): REC-S12"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to CAR-S10; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-CAR-S11 — CAR-S11: Career assistant

**Source:** [CAR-S11 specification](SCREENS.md#car-s11-career-assistant)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): 'Explain this' on CAR-S03 and CAR-S04, CAR-S01"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S11 — Career assistant"]
 H --> I["Action surface: List (CAR-P31), start (CAR-P32), ask (CAR-P33), decide (CAR-P35), delete (CAR-P34), report an answer"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): CAR-S04, résumé drafts"]
 H --> P["Back/cancel: CAR-S03, CAR-S04, CAR-S01"]
```

### FLOW-CAR-S12 — CAR-S12: Outcome check-in

**Source:** [CAR-S12 specification](SCREENS.md#car-s12-outcome-check-in)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [email], PLT-S01"]
 B --> C{"Owner aged 18 or over signed in, or turning off from the message?"}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S12 — Outcome check-in"]
 H --> I["Action surface: Load (CAR-P36), answer, skip or delete (CAR-P37), turn off (CAR-P38)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): CAR-S01, PRO-S02"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CAR-S13 — CAR-S13: Editorial paths

**Source:** [CAR-S13 specification](SCREENS.md#car-s13-editorial-paths)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Staff navigation"]
 B --> C{Holds career.path.manage?}
 C -->|No| D["Refuse without disclosing drafts"]
 C -->|Yes| H["CAR-S13 — Editorial paths"]
 H --> I["Action surface: List (CAR-P43), draft (CAR-P44), change own draft (CAR-P45), approve (CAR-P46), retire or discard (CAR-P47)"]
 I --> Q{"Approving: is the viewer the author?"}
 Q -->|Yes| R["Refused: another editor must approve"]
 R --> H
 Q -->|No, or another action| L["Perform authorized operation; record actor and audit"]
 L -->|Success| M["Success: show the confirmed status"]
 L -->|Failure/conflict| N["Keep the typed text; reload and retry"]
 M --> O["Next: CAR-S06 for a published path"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-MNT-S01 — MNT-S01: Mentor application

**Source:** [MNT-S01 specification](SCREENS.md#mnt-s01-mentor-application)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [header] create menu, PRO-S02"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S01 — Mentor application"]
 H --> I["Action surface: Load (MNT-P01), save (MNT-P02), submit (MNT-P03), pause or stop (MNT-P04)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S02, CRD-S11"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S01; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S02 — MNT-S02: Offerings and availability

**Source:** [MNT-S02 specification](SCREENS.md#mnt-s02-offerings-and-availability)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MNT-S01, MNT-S10"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S02 — Offerings and availability"]
 H --> I["Action surface: List (MNT-P07), create (MNT-P08), change or activate (MNT-P09)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): seller account, MNT-S16"]
 H --> P["Back/cancel: MNT-S01, MNT-S10"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S02; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S03 — MNT-S03: Find a mentor

**Source:** [MNT-S03 specification](SCREENS.md#mnt-s03-find-a-mentor)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Network, CAR-S03, CAR-S04"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S03 — Find a mentor"]
 H --> I["Action surface: Search (MNT-P10)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S04, MNT-S15"]
 H --> P["Back/cancel: CAR-S03, CAR-S04"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S03; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S04 — MNT-S04: Mentor page

**Source:** [MNT-S04 specification](SCREENS.md#mnt-s04-mentor-page)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MNT-S03, person page"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S04 — Mentor page"]
 H --> I["Action surface: Load (MNT-P11), slots (MNT-P12), reviews (MNT-P48), answer (MNT-P49), book (MNT-P13)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S05, MNT-S15"]
 H --> P["Back/cancel: MNT-S03"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S04; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S05 — MNT-S05: Booking

**Source:** [MNT-S05 specification](SCREENS.md#mnt-s05-booking)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MNT-S04, MNT-S14, MNT-S15"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S05 — Booking"]
 H --> I["Action surface: Slots (MNT-P12), hold (MNT-P13), submit (MNT-P14), seat (MNT-P45), share an item (MNT-P56)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): PAY-S02 checkout, MNT-S07, PLT-S20"]
 H --> P["Back/cancel: MNT-S04, MNT-S14, MNT-S15"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S05; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S06 — MNT-S06: Bookings

**Source:** [MNT-S06 specification](SCREENS.md#mnt-s06-bookings)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Network, MNT-S10, PLT-S19"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S06 — Bookings"]
 H --> I["Action surface: List (MNT-P16), decide (MNT-P15)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S07, MNT-S09"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S06; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S07 — MNT-S07: Booking page

**Source:** [MNT-S07 specification](SCREENS.md#mnt-s07-booking-page)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MNT-S06, notification"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S07 — Booking page"]
 H --> I["Action surface: Load (MNT-P17), move (MNT-P18, MNT-P19), quote and cancel (MNT-P20, MNT-P21), problem (MNT-P29), report (MNT-P51), attendance (MNT-P24), shared items (MNT-P56, MNT-P57, MNT-P58), choose refund or new time (MNT-P59)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S08, MSG-S02 thread, PAY-S04 order"]
 H --> P["Back/cancel: MNT-S06"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S07; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S08 — MNT-S08: Session room

**Source:** [MNT-S08 specification](SCREENS.md#mnt-s08-session-room)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MNT-S07, reminder"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S08 — Session room"]
 H --> I["Action surface: Load (MNT-P22), join (MNT-P23), notes (MNT-P25, MNT-P26, MNT-P27), questions (MNT-P46), report (MNT-P51)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S09, MNT-S11"]
 H --> P["Back/cancel: MNT-S07"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S08; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S09 — MNT-S09: Notes and actions

**Source:** [MNT-S09 specification](SCREENS.md#mnt-s09-notes-and-actions)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MNT-S08, MNT-S06"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S09 — Notes and actions"]
 H --> I["Action surface: Load (MNT-P25), add (MNT-P26), change (MNT-P27), delete (MNT-P28), export (MNT-P54), add to plan (CAR-P10)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): CAR-S04, MNT-S05, MNT-S11"]
 H --> P["Back/cancel: MNT-S08, MNT-S06"]
```

### FLOW-MNT-S10 — MNT-S10: Mentor home

**Source:** [MNT-S10 specification](SCREENS.md#mnt-s10-mentor-home)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): IDN-S09 context switcher"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S10 — Mentor home"]
 H --> I["Action surface: Load (MNT-P50), pause or stop (MNT-P04), answer review (MNT-P49)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S02, MNT-S06, MNT-S16, PAY-S11"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S10; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S11 — MNT-S11: Review

**Source:** [MNT-S11 specification](SCREENS.md#mnt-s11-review)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Notification, MNT-S09"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S11 — Review"]
 H --> I["Action surface: Send (MNT-P47)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S06"]
 H --> P["Back/cancel: MNT-S09"]
```

### FLOW-MNT-S12 — MNT-S12: Mentoring programmes

**Source:** [MNT-S12 specification](SCREENS.md#mnt-s12-mentoring-programmes)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] organization navigation"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S12 — Mentoring programmes"]
 H --> I["Action surface: List (MNT-P30), create (MNT-P31), change (MNT-P32), state (MNT-P33), invite (MNT-P34), report (MNT-P40), sessions (MNT-P53)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S13"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S12; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S13 — MNT-S13: Matching

**Source:** [MNT-S13 specification](SCREENS.md#mnt-s13-matching)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MNT-S12"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S13 — Matching"]
 H --> I["Action surface: Propose (MNT-P36), list (MNT-P37), decide (MNT-P39)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S12"]
 H --> P["Back/cancel: MNT-S12"]
```

### FLOW-MNT-S14 — MNT-S14: My programme

**Source:** [MNT-S14 specification](SCREENS.md#mnt-s14-my-programme)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01 invitation, PLT-S03"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S14 — My programme"]
 H --> I["Action surface: Join, change, opt out, leave (MNT-P35), answer or end (MNT-P38)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S05, MNT-S06"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-MNT-S15 — MNT-S15: Group sessions

**Source:** [MNT-S15 specification](SCREENS.md#mnt-s15-group-sessions)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MNT-S03, MNT-S04"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S15 — Group sessions"]
 H --> I["Action surface: Find (MNT-P41), take a seat or wait (MNT-P45)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S05, MNT-S08"]
 H --> P["Back/cancel: MNT-S03, MNT-S04"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S15; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S16 — MNT-S16: Group session editor

**Source:** [MNT-S16 specification](SCREENS.md#mnt-s16-group-session-editor)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MNT-S10"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S16 — Group session editor"]
 H --> I["Action surface: Create (MNT-P42), change (MNT-P43), cancel (MNT-P44)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): MNT-S15"]
 H --> P["Back/cancel: MNT-S10"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S16; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S17 — MNT-S17: Mentor review queue

**Source:** [MNT-S17 specification](SCREENS.md#mnt-s17-mentor-review-queue)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21, TRS-S05"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S17 — Mentor review queue"]
 H --> I["Action surface: Queue (MNT-P05), decide (MNT-P06), pause, suspend or restore (MNT-P52), decide a booking problem (MNT-P29), record the minors check (MNT-P55)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Next, depending on the action (screen inventory): TRS-S05, TRS-S15"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S17; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

## Batch notes

- 41/41 first-class screens have DRAFT diagrams.
- Contribution ownership, project collaborator authority, private/public portfolio visibility, feedback, mentoring eligibility, booking and cancellation, paid session, group program and review workflows need their own state transition and cross-role audit.
- Payment-related mentoring actions must link to PAY screen/state flows and approved payment rules; no direct/off-platform settlement path is inferred.
- Cross-screen paths are created only where canonical specs state a destination screen ID.

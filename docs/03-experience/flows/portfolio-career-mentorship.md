# Screen Flows — Portfolio, Career and Mentorship (PRJ / CAR / MNT)

**Status:** DRAFT · 41 source-derived screen diagrams · documentation-only.  
**Authority:** [Canonical screens](../screens/portfolio-career-mentorship.md), [feature specifications](../../01-product/features/portfolio-career-mentorship.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Business Rules](../../01-product/BUSINESS_RULES.md).  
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

**Source:** [PRJ-S01 specification](../screens/portfolio-career-mentorship.md#prj-s01-my-projects)  
**Purpose:** See, start and continue projects and portfolios  
**Access:** Any signed-in person; own records  
**Entry / exits:** Me, home, profile / PRJ-S02, PRJ-S03, PRJ-S04, PRJ-S07  
**Route:** /profile/projects · **Features:** PRJ-F01, PRJ-F02, PRJ-F04 · **Actions:** Add (PRJ-P02), archive (PRJ-P06), delete (PRJ-P07), restore (PRJ-P55), list (PRJ-P01, PRJ-P12, PRJ-P34), new portfolio (PRJ-P13)  
**Inputs:** 0 field(s) · **Validation:** Delete asks for confirmation and names lost evidence (PAT-08)  
**States:** Empty: 'Show something you made, fixed, organized or cared for. It does not need a file.' Action: 'Add project'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Me, home, profile / PRJ-S02, PRJ-S03, PRJ-S04, PRJ-S07"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S01 — My projects"]
 H --> I["Action surface: Add (PRJ-P02), archive (PRJ-P06), delete (PRJ-P07), restore (PRJ-P55), list (PRJ-P01, PRJ-P12, PRJ-P34), new portfolio (PRJ-P13)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Empty: 'Show something you made, fixed, organized or cared for. It does not need a file.' Action: 'Add project'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: PRJ-S02, PRJ-S03, PRJ-S04, PRJ-S07"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-PRJ-S02 — PRJ-S02: Project editor

**Source:** [PRJ-S02 specification](../screens/portfolio-career-mentorship.md#prj-s02-project-editor)  
**Purpose:** Describe a project and publish it  
**Access:** Owner; contributor with edit for content  
**Entry / exits:** PRJ-S01, PRJ-S03 / PRJ-S03, PRJ-S06  
**Route:** /profile/projects/{projectId}/edit · **Features:** PRJ-F01, PRJ-F03, PRJ-F04 · **Actions:** Save (PRJ-P04), files (PRJ-P08, PRJ-P09, PRJ-P10), contributions (PRJ-P26, PRJ-P27, PRJ-P28, PRJ-P30), publish (PRJ-P05)  
**Inputs:** 20 field(s) · **Validation:** Field table; the confidential name check warns and does not block  
**States:** Autosave (PAT-05). Success: 'Published. Two skills now show work to look at.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PRJ-S01, PRJ-S03 / PRJ-S03, PRJ-S06"]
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
 L -->|Success| M["Confirm source-defined state/result: Autosave (PAT-05). Success: 'Published. Two skills now show work to look at.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: PRJ-S03, PRJ-S06"]
 H --> P["Back/cancel: PRJ-S01, PRJ-S03"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to PRJ-S02; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PRJ-S03 — PRJ-S03: Project page

**Source:** [PRJ-S03 specification](../screens/portfolio-career-mentorship.md#prj-s03-project-page)  
**Purpose:** Let a reader judge the work and its support  
**Access:** By visibility; public when published publicly  
**Entry / exits:** Profile, portfolio, search, application / person, PRJ-S07, PRJ-S08, PRJ-S09  
**Route:** /projects/{projectId}/{slug} · **Features:** PRJ-F01, PRJ-F03, PRJ-F04, PRJ-F06 · **Actions:** Read (PRJ-P03, PRJ-P11), dispute (PRJ-P33), withdraw (PRJ-P32); owner: edit, share, ask for feedback (PRJ-P38)  
**Inputs:** 0 field(s) · **Validation:** Dispute reason 10 to 500 characters  
**States:** Disputed contribution: 'Under discussion' without reasons. Restricted: the owner sees the reason and appeal

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Profile, portfolio, search, application / person, PRJ-S07, PRJ-S08, PRJ-S09"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S03 — Project page"]
 H --> I["Action surface: Read (PRJ-P03, PRJ-P11), dispute (PRJ-P33), withdraw (PRJ-P32); owner: edit, share, ask for feedback (PRJ-P38)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Disputed contribution: 'Under discussion' without reasons. Restricted: the owner sees the reason and appeal"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: PRJ-S07, PRJ-S08, PRJ-S09"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to PRJ-S03; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PRJ-S04 — PRJ-S04: Portfolio builder

**Source:** [PRJ-S04 specification](../screens/portfolio-career-mentorship.md#prj-s04-portfolio-builder)  
**Purpose:** Arrange a page, publish it and manage private links  
**Access:** Owner  
**Entry / exits:** PRJ-S01 / PRJ-S05  
**Route:** /profile/portfolios/{portfolioId}/edit · **Features:** PRJ-F02 · **Actions:** Save (PRJ-P14), publish (PRJ-P15), unpublish (PRJ-P16), delete (PRJ-P49), links (PRJ-P18, PRJ-P19, PRJ-P20), views (PRJ-P22), domain from R5 (PRJ-P53)  
**Inputs:** 11 field(s) · **Validation:** Field constraints in source.  
**States:** Empty views: 'No views yet. Your own visits are not counted.' New link: shown once with 'Copy' Before publishing or creating a link: 'Withdrawing it stops later access. It cannot undo what was already read.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PRJ-S01 / PRJ-S05"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S04 — Portfolio builder"]
 H --> I["Action surface: Save (PRJ-P14), publish (PRJ-P15), unpublish (PRJ-P16), delete (PRJ-P49), links (PRJ-P18, PRJ-P19, PRJ-P20), views (PRJ-P22), domain from R5 (PRJ-P5"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Empty views: 'No views yet. Your own visits are not counted.' New link: shown once with 'Copy'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: PRJ-S05"]
 H --> P["Back/cancel: PRJ-S01"]
```

### FLOW-PRJ-S05 — PRJ-S05: Portfolio page

**Source:** [PRJ-S05 specification](../screens/portfolio-career-mentorship.md#prj-s05-portfolio-page)  
**Purpose:** Present chosen work to a visitor  
**Access:** Public, or holder of a link  
**Entry / exits:** Shared address, profile / PRJ-S03, contact  
**Route:** /people/{handle}/portfolio/{pageName}; the first portfolio also at /people/{handle}/portfolio; private li · **Features:** PRJ-F02 · **Actions:** Open (PRJ-P17, PRJ-P21), report  
**Inputs:** 0 field(s) · **Validation:** Passcode  
**States:** Expired: 'This link is no longer active. Ask the person who sent it for a new one.' Wrong passcode: 'That passcode is not right.' After 10: 'Try again in 15 minutes.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Shared address, profile / PRJ-S03, contact"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S05 — Portfolio page"]
 H --> I["Action surface: Open (PRJ-P17, PRJ-P21), report"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Expired: 'This link is no longer active. Ask the person who sent it for a new one.' Wrong passcode: 'That passcode is not right.' After 10: "]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: PRJ-S03"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-PRJ-S06 — PRJ-S06: Source links

**Source:** [PRJ-S06 specification](../screens/portfolio-career-mentorship.md#prj-s06-source-links)  
**Purpose:** Add a repository or live site and choose shown signals  
**Access:** Owner or contributor with edit  
**Entry / exits:** PRJ-S02 / source host for consent, back  
**Route:** /profile/projects/{projectId}/edit/sources · **Features:** PRJ-F03 · **Actions:** Add (PRJ-P23), check or change signals (PRJ-P24), remove (PRJ-P25), connect account  
**Inputs:** 4 field(s) · **Validation:** Safe public address  
**States:** Empty: 'Add a repository or a live site if there is one. Many projects have none.' Host down: 'We could not check this today. The last check was on {date}.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PRJ-S02 / source host for consent, back"]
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
 L -->|Success| M["Confirm source-defined state/result: Empty: 'Add a repository or a live site if there is one. Many projects have none.' Host down: 'We could not check this today. The last check"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["No exact screen ID stated; mark OPEN or return to parent"]
 H --> P["Back/cancel: PRJ-S02"]
```

### FLOW-PRJ-S07 — PRJ-S07: Contribution requests

**Source:** [PRJ-S07 specification](../screens/portfolio-career-mentorship.md#prj-s07-contribution-requests)  
**Purpose:** Answer when named, and confirm other people's parts  
**Access:** The named person or confirmer  
**Entry / exits:** Notification, email, PRJ-S01 / PRJ-S03  
**Route:** /profile/projects/requests, /profile/projects/requests/{contributionId} · **Features:** PRJ-F04 · **Actions:** List (PRJ-P34), accept or refuse (PRJ-P29), decide (PRJ-P31), settle (PRJ-P52), ask for review (PRJ-P33)  
**Inputs:** 4 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Nobody has asked you for anything. Requests to confirm work appear here.' Answered elsewhere: 'You already answered on {date}.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notification, email, PRJ-S01 / PRJ-S03"]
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
 L -->|Success| M["Confirm source-defined state/result: Empty: 'Nobody has asked you for anything. Requests to confirm work appear here.' Answered elsewhere: 'You already answered on {date}.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: PRJ-S03"]
 H --> P["Back/cancel: PRJ-S01"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to PRJ-S07; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PRJ-S08 — PRJ-S08: Team workspace

**Source:** [PRJ-S08 specification](../screens/portfolio-career-mentorship.md#prj-s08-team-workspace)  
**Purpose:** Share milestones and roles  
**Access:** Owner and accepted members  
**Entry / exits:** PRJ-S03, invitation / conversation, PRJ-S02  
**Route:** /projects/{projectId}/team · **Features:** PRJ-F05 · **Actions:** Milestones (PRJ-P35, PRJ-P36, PRJ-P37, PRJ-P50), members (PRJ-P27, PRJ-P28), team actions (PRJ-P54)  
**Inputs:** 5 field(s) · **Validation:** Title 3 to 120; date within 2 years  
**States:** Empty: 'Agree on the first result you want to reach together.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PRJ-S03, invitation / conversation, PRJ-S02"]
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
 L -->|Success| M["Confirm source-defined state/result: Empty: 'Agree on the first result you want to reach together.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: PRJ-S02"]
 H --> P["Back/cancel: PRJ-S03"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to PRJ-S08; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-PRJ-S09 — PRJ-S09: Project feedback

**Source:** [PRJ-S09 specification](../screens/portfolio-career-mentorship.md#prj-s09-project-feedback)  
**Purpose:** Ask for, give and read critique  
**Access:** Owner; invited reviewer  
**Entry / exits:** PRJ-S03, notification / CAR-S04  
**Route:** /projects/{projectId}/feedback, /feedback/{feedbackId} · **Features:** PRJ-F06 · **Actions:** Ask (PRJ-P38), read (PRJ-P39), answer (PRJ-P40), helpful, show or retract (PRJ-P41), add plan item (CAR-P10)  
**Inputs:** 7 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Ask one or two people a precise question. You will get better answers than from 'What do you think?'' Closed: 'This request has closed.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PRJ-S03, notification / CAR-S04"]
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
 L -->|Success| M["Confirm source-defined state/result: Empty: 'Ask one or two people a precise question. You will get better answers than from 'What do you think?'' Closed: 'This request has clos"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: CAR-S04"]
 H --> P["Back/cancel: PRJ-S03"]
```

### FLOW-PRJ-S10 — PRJ-S10: Opportunities

**Source:** [PRJ-S10 specification](../screens/portfolio-career-mentorship.md#prj-s10-opportunities)  
**Purpose:** Find defined, unpaid work to join  
**Access:** Signed in, 18 or older  
**Entry / exits:** Search, plan, PRJ-S01 / PRJ-S11, PRJ-S12  
**Route:** /projects/opportunities · **Features:** PRJ-F07 · **Actions:** Search (PRJ-P42), post (PRJ-P43)  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'No open calls match. Remove a filter, or post what you need for your own project.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Search, plan, PRJ-S01 / PRJ-S11, PRJ-S12"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["PRJ-S10 — Opportunities"]
 H --> I["Action surface: Search (PRJ-P42), post (PRJ-P43)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Empty: 'No open calls match. Remove a filter, or post what you need for your own project.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: PRJ-S11, PRJ-S12"]
 H --> P["Back/cancel: PRJ-S01"]
```

### FLOW-PRJ-S11 — PRJ-S11: Opportunity page

**Source:** [PRJ-S11 specification](../screens/portfolio-career-mentorship.md#prj-s11-opportunity-page)  
**Purpose:** Decide whether to join, or manage answers  
**Access:** Signed in, 18 or older; poster sees interests  
**Entry / exits:** PRJ-S10 / PRJ-S08, source host  
**Route:** /projects/opportunities/{opportunityId} · **Features:** PRJ-F07 · **Actions:** Read (PRJ-P44), send (PRJ-P46), withdraw (PRJ-P51), read and decide (PRJ-P47, PRJ-P48), pause or close (PRJ-P45), report  
**Inputs:** 2 field(s) · **Validation:** Message 20 to 1,000; up to 5 projects  
**States:** Filled: 'This call is filled.' Closed before an answer: 'The call closed before a decision.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PRJ-S10 / PRJ-S08, source host"]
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
 L -->|Success| M["Confirm source-defined state/result: Filled: 'This call is filled.' Closed before an answer: 'The call closed before a decision.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: PRJ-S08"]
 H --> P["Back/cancel: PRJ-S10"]
```

### FLOW-PRJ-S12 — PRJ-S12: Opportunity editor

**Source:** [PRJ-S12 specification](../screens/portfolio-career-mentorship.md#prj-s12-opportunity-editor)  
**Purpose:** Describe unpaid work honestly  
**Access:** Adult poster; organization with projects.opportunity.publish  
**Entry / exits:** PRJ-S10, PRJ-S08 / PRJ-S11  
**Route:** /projects/opportunities/new, /projects/opportunities/{opportunityId}/edit · **Features:** PRJ-F07 · **Actions:** Save and publish (PRJ-P43, PRJ-P45)  
**Inputs:** 15 field(s) · **Validation:** Field table and PRJ-B17  
**States:** Refused: 'Unpaid work can't be posted by a company. Post a paid job, internship or brief.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: PRJ-S10, PRJ-S08 / PRJ-S11"]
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
 L -->|Success| M["Confirm source-defined state/result: Refused: 'Unpaid work can't be posted by a company. Post a paid job, internship or brief.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: PRJ-S11"]
 H --> P["Back/cancel: PRJ-S10, PRJ-S08"]
```

### FLOW-CAR-S01 — CAR-S01: Goals

**Source:** [CAR-S01 specification](../screens/portfolio-career-mentorship.md#car-s01-goals)  
**Purpose:** See the active goal, the next step and waiting goals  
**Access:** Any signed-in person; own data  
**Entry / exits:** Home / CAR-S02, CAR-S03, CAR-S04, CAR-S05, CAR-S07, CAR-S11  
**Route:** /career · **Features:** CAR-F01 · **Actions:** List (CAR-P01), make active or reopen (CAR-P04), pause, achieve, drop (CAR-P05), swap trial (CAR-P03)  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'You don't need to know what you want yet. Pick a role, a job, or start by exploring.' Three equal actions

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Home / CAR-S02, CAR-S03, CAR-S04, CAR-S05, CAR-S07, CAR-S11"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S01 — Goals"]
 H --> I["Action surface: List (CAR-P01), make active or reopen (CAR-P04), pause, achieve, drop (CAR-P05), swap trial (CAR-P03)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Empty: 'You don't need to know what you want yet. Pick a role, a job, or start by exploring.' Three equal actions"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: CAR-S02, CAR-S03, CAR-S04, CAR-S05, CAR-S07, CAR-S11"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CAR-S02 — CAR-S02: Goal editor

**Source:** [CAR-S02 specification](../screens/portfolio-career-mentorship.md#car-s02-goal-editor)  
**Purpose:** Set or change a direction  
**Access:** Owner; under 18 only 'Exploring'  
**Entry / exits:** CAR-S01, onboarding, role, job, CAR-S06 / CAR-S01, CAR-S03  
**Route:** /career/goals/new, /career/goals/{goalId}/edit · **Features:** CAR-F01 · **Actions:** Create (CAR-P02), save (CAR-P03)  
**Inputs:** 9 field(s) · **Validation:** Field constraints in source.  
**States:** Limit: 'You have 5 open goals. Close or drop one first.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: CAR-S01, onboarding, role, job, CAR-S06 / CAR-S01, CAR-S03"]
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
 L -->|Success| M["Confirm source-defined state/result: Limit: 'You have 5 open goals. Close or drop one first.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: CAR-S01, CAR-S03"]
 H --> P["Back/cancel: CAR-S01, CAR-S06"]
```

### FLOW-CAR-S03 — CAR-S03: Gap view

**Source:** [CAR-S03 specification](../screens/portfolio-career-mentorship.md#car-s03-gap-view)  
**Purpose:** See what is shown, open and unknown for a role or job  
**Access:** Owner  
**Entry / exits:** CAR-S01, job page / CAR-S04, tests, courses, PRJ-S02  
**Route:** /career/gaps with goal in the address · **Features:** CAR-F02 · **Actions:** Load (CAR-P06), refresh (CAR-P07), not relevant (CAR-P03), add to plan (CAR-P10)  
**Inputs:** 0 field(s) · **Validation:** Reason for 'not relevant' up to 300  
**States:** Exploring: 'You are exploring, so there is nothing to compare. Try a path instead.' Too little: 'This source lists too few requirements to compare.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: CAR-S01, job page / CAR-S04, tests, courses, PRJ-S02"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S03 — Gap view"]
 H --> I["Action surface: Load (CAR-P06), refresh (CAR-P07), not relevant (CAR-P03), add to plan (CAR-P10)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Exploring: 'You are exploring, so there is nothing to compare. Try a path instead.' Too little: 'This source lists too few requirements to c"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: CAR-S04, PRJ-S02"]
 H --> P["Back/cancel: CAR-S01"]
```

### FLOW-CAR-S04 — CAR-S04: Plan

**Source:** [CAR-S04 specification](../screens/portfolio-career-mentorship.md#car-s04-plan)  
**Purpose:** Keep and adjust the steps  
**Access:** Owner; a person the plan was shared with at /career/shared/{planId}  
**Entry / exits:** Home, CAR-S01, CAR-S03 / the linked course, test, project, booking or job  
**Route:** /career/plan · **Features:** CAR-F03 · **Actions:** Load (CAR-P08, CAR-P40), create (CAR-P09), items (CAR-P10, CAR-P11, CAR-P12, CAR-P13), propose and apply (CAR-P14, CAR-P15), share (CAR-P39), pause (CAR-P41)  
**Inputs:** 10 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Tell us your hours and we suggest a few steps, or add your own.' Return after a break: 'Welcome back. Shall we fit the plan to now?' with 'Yes' and 'Leave it as it is'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Home, CAR-S01, CAR-S03 / the linked course, test, project, booking or job"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S04 — Plan"]
 H --> I["Action surface: Load (CAR-P08, CAR-P40), create (CAR-P09), items (CAR-P10, CAR-P11, CAR-P12, CAR-P13), propose and apply (CAR-P14, CAR-P15), share (CAR-P39), pause "]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Empty: 'Tell us your hours and we suggest a few steps, or add your own.' Return after a break: 'Welcome back. Shall we fit the plan to now?'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["No exact screen ID stated; mark OPEN or return to parent"]
 H --> P["Back/cancel: CAR-S01, CAR-S03"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to CAR-S04; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-CAR-S05 — CAR-S05: Path explorer

**Source:** [CAR-S05 specification](../screens/portfolio-career-mentorship.md#car-s05-path-explorer)  
**Purpose:** Browse routes between roles with their certainty  
**Access:** Everyone; under 18 without job links and pay  
**Entry / exits:** CAR-S01, role page / CAR-S06, CAR-S02  
**Route:** /career/paths; signed out at the same address · **Features:** CAR-F04 · **Actions:** Search (CAR-P17)  
**Inputs:** 0 field(s) · **Validation:** Role from the taxonomy  
**States:** No route: 'We found no route in our data. That does not mean there is none.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: CAR-S01, role page / CAR-S06, CAR-S02"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S05 — Path explorer"]
 H --> I["Action surface: Search (CAR-P17)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: No route: 'We found no route in our data. That does not mean there is none.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: CAR-S06, CAR-S02"]
 H --> P["Back/cancel: CAR-S01"]
```

### FLOW-CAR-S06 — CAR-S06: Path step

**Source:** [CAR-S06 specification](../screens/portfolio-career-mentorship.md#car-s06-path-step)  
**Purpose:** Understand one step  
**Access:** As CAR-S05  
**Entry / exits:** CAR-S05 / CAR-S02, role page  
**Route:** /career/paths/{pathId} · **Features:** CAR-F04 · **Actions:** Load (CAR-P18), set as goal (CAR-P02), save to exploring goal (CAR-P03)  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Editorial: 'Written by our editors, not from data. Checked on {date}.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: CAR-S05 / CAR-S02, role page"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S06 — Path step"]
 H --> I["Action surface: Load (CAR-P18), set as goal (CAR-P02), save to exploring goal (CAR-P03)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Editorial: 'Written by our editors, not from data. Checked on {date}.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: CAR-S02"]
 H --> P["Back/cancel: CAR-S05"]
```

### FLOW-CAR-S07 — CAR-S07: Readiness

**Source:** [CAR-S07 specification](../screens/portfolio-career-mentorship.md#car-s07-readiness)  
**Purpose:** See six dimensions, with reasons  
**Access:** Owner  
**Entry / exits:** CAR-S01, CAR-S03 / one action for each dimension  
**Route:** /career/readiness with goal in the address · **Features:** CAR-F05 · **Actions:** Load (CAR-P16), note or hide (CAR-P03)  
**Inputs:** 0 field(s) · **Validation:** Note up to 300  
**States:** Part failed: 'We could not check this now' on that card

```mermaid
flowchart TD
 A([Start]) --> B["Entry: CAR-S01, CAR-S03 / one action for each dimension"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S07 — Readiness"]
 H --> I["Action surface: Load (CAR-P16), note or hide (CAR-P03)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Part failed: 'We could not check this now' on that card"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["No exact screen ID stated; mark OPEN or return to parent"]
 H --> P["Back/cancel: CAR-S01, CAR-S03"]
```

### FLOW-CAR-S08 — CAR-S08: Interview preparation

**Source:** [CAR-S08 specification](../screens/portfolio-career-mentorship.md#car-s08-interview-preparation)  
**Purpose:** Prepare within the time left  
**Access:** Owner, 18 or older  
**Entry / exits:** Interview page, application, CAR-S04 / practice, mock interview, CAR-S09  
**Route:** /interviews/prepare, /interviews/prepare/{prepId} · **Features:** CAR-F06 · **Actions:** List and start (CAR-P19, CAR-P20), save (CAR-P21), delete (CAR-P22), share experience  
**Inputs:** 9 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Choose an interview, a job or a role and we make a short list.' Under 24 hours: 'Four things are enough for now.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Interview page, application, CAR-S04 / practice, mock interview, CAR-S09"]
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
 L -->|Success| M["Confirm source-defined state/result: Empty: 'Choose an interview, a job or a role and we make a short list.' Under 24 hours: 'Four things are enough for now.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: CAR-S09"]
 H --> P["Back/cancel: CAR-S04"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to CAR-S08; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-CAR-S09 — CAR-S09: Interview experiences

**Source:** [CAR-S09 specification](../screens/portfolio-career-mentorship.md#car-s09-interview-experiences)  
**Purpose:** Read and share how interviews went  
**Access:** Signed in, 18 or older  
**Entry / exits:** CAR-S08, closed application / —  
**Route:** /interviews/experiences, /interviews/experiences/new · **Features:** CAR-F06 · **Actions:** Read (CAR-P23), share (CAR-P24), edit (CAR-P25), withdraw (CAR-P26), report  
**Inputs:** 6 field(s) · **Validation:** Field constraints in source.  
**States:** Below 3: 'Not enough people have shared yet. We wait for 3 to protect them.' Own held entry: 'Held until enough people have shared, to protect you.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: CAR-S08, closed application / —"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["CAR-S09 — Interview experiences"]
 H --> I["Action surface: Read (CAR-P23), share (CAR-P24), edit (CAR-P25), withdraw (CAR-P26), report"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Below 3: 'Not enough people have shared yet. We wait for 3 to protect them.' Own held entry: 'Held until enough people have shared, to prote"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["No exact screen ID stated; mark OPEN or return to parent"]
 H --> P["Back/cancel: CAR-S08"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to CAR-S09; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-CAR-S10 — CAR-S10: Offer comparison

**Source:** [CAR-S10 specification](../screens/portfolio-career-mentorship.md#car-s10-offer-comparison)  
**Purpose:** Compare offers privately on the whole package  
**Access:** Owner, 18 or older  
**Entry / exits:** Offer page, applications / offer page  
**Route:** /offers/compare, /offers/compare/{comparisonId} · **Features:** CAR-F07 · **Actions:** Load and export (CAR-P27), create (CAR-P28), save (CAR-P29), delete (CAR-P30)  
**Inputs:** 24 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Add an offer to see what is certain, what is not, and what to ask.' Changed offer: 'This offer changed on {date}. Update your copy?'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Offer page, applications / offer page"]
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
 L -->|Success| M["Confirm source-defined state/result: Empty: 'Add an offer to see what is certain, what is not, and what to ask.' Changed offer: 'This offer changed on {date}. Update your copy?'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["No exact screen ID stated; mark OPEN or return to parent"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to CAR-S10; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-CAR-S11 — CAR-S11: Career assistant

**Source:** [CAR-S11 specification](../screens/portfolio-career-mentorship.md#car-s11-career-assistant)  
**Purpose:** Get explanations and drafts  
**Access:** 18 or older with consent  
**Entry / exits:** 'Explain this' on CAR-S03 and CAR-S04, CAR-S01 / CAR-S04, résumé drafts  
**Route:** /career/assistant, /career/assistant/{conversationId} · **Features:** CAR-F08 · **Actions:** List (CAR-P31), start (CAR-P32), ask (CAR-P33), decide (CAR-P35), delete (CAR-P34), report an answer  
**Inputs:** 4 field(s) · **Validation:** Message 1 to 4,000  
**States:** No consent: what is sent, to whom, why, with 'Agree' and 'Not now'. Limit: 'You can ask again at {time}.' Test: 'The assistant is off while you take this test.' Service down: links to the ordinary views

```mermaid
flowchart TD
 A([Start]) --> B["Entry: 'Explain this' on CAR-S03 and CAR-S04, CAR-S01 / CAR-S04, résumé drafts"]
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
 L -->|Success| M["Confirm source-defined state/result: No consent: what is sent, to whom, why, with 'Agree' and 'Not now'. Limit: 'You can ask again at {time}.' Test: 'The assistant is off while "]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: CAR-S04"]
 H --> P["Back/cancel: CAR-S03, CAR-S04, CAR-S01"]
```

### FLOW-CAR-S12 — CAR-S12: Outcome check-in

**Source:** [CAR-S12 specification](../screens/portfolio-career-mentorship.md#car-s12-outcome-check-in)  
**Purpose:** Say what happened next  
**Access:** Owner, 18 or older; turning off works from the message without sign-in  
**Entry / exits:** Email, notification / CAR-S01, profile  
**Route:** /career/check-ins/{checkInId} · **Features:** CAR-F09 · **Actions:** Load (CAR-P36), answer, skip or delete (CAR-P37), turn off (CAR-P38)  
**Inputs:** 4 field(s) · **Validation:** Field constraints in source.  
**States:** Success: 'Thank you. Shall we close your goal?' when work was found

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Email, notification / CAR-S01, profile"]
 B --> C{Account state, role/capability, ownership and consent valid?}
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
 L -->|Success| M["Confirm source-defined state/result: Success: 'Thank you. Shall we close your goal?' when work was found"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: CAR-S01"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-MNT-S01 — MNT-S01: Mentor application

**Source:** [MNT-S01 specification](../screens/portfolio-career-mentorship.md#mnt-s01-mentor-application)  
**Purpose:** Apply, and later change the mentor profile  
**Access:** Adult with a public profile  
**Entry / exits:** Create menu, profile / MNT-S02, identity check  
**Route:** /mentor/apply; after approval /mentor/profile · **Features:** MNT-F01 · **Actions:** Load (MNT-P01), save (MNT-P02), submit (MNT-P03), pause or stop (MNT-P04)  
**Inputs:** 11 field(s) · **Validation:** Field constraints in source.  
**States:** Submitted: 'A person will answer by {date}.' Rejected: reason, appeal, date of the next application

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Create menu, profile / MNT-S02, identity check"]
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
 L -->|Success| M["Confirm source-defined state/result: Submitted: 'A person will answer by {date}.' Rejected: reason, appeal, date of the next application"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S02"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S01; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S02 — MNT-S02: Offerings and availability

**Source:** [MNT-S02 specification](../screens/portfolio-career-mentorship.md#mnt-s02-offerings-and-availability)  
**Purpose:** Set what can be booked, when and for how much  
**Access:** mentorship.offering.manage  
**Entry / exits:** MNT-S01, MNT-S10 / seller account, MNT-S16  
**Route:** /mentor/offerings, /mentor/availability · **Features:** MNT-F01, MNT-F03 · **Actions:** List (MNT-P07), create (MNT-P08), change or activate (MNT-P09)  
**Inputs:** 10 field(s) · **Validation:** Field constraints in source.  
**States:** Seller account missing: 'Paid sessions open when your seller account is ready.' Empty: 'Add one session type. A free 30-minute talk is a good start.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: MNT-S01, MNT-S10 / seller account, MNT-S16"]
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
 L -->|Success| M["Confirm source-defined state/result: Seller account missing: 'Paid sessions open when your seller account is ready.' Empty: 'Add one session type. A free 30-minute talk is a goo"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S16"]
 H --> P["Back/cancel: MNT-S01, MNT-S10"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S02; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S03 — MNT-S03: Find a mentor

**Source:** [MNT-S03 specification](../screens/portfolio-career-mentorship.md#mnt-s03-find-a-mentor)  
**Purpose:** Find a few suitable mentors  
**Access:** Everyone of 18 or older  
**Entry / exits:** Network, CAR-S03, CAR-S04 / MNT-S04, MNT-S15  
**Route:** /mentors · **Features:** MNT-F02 · **Actions:** Search (MNT-P10)  
**Inputs:** 0 field(s) · **Validation:** Need up to 200  
**States:** No result: 'No mentor fits all of this. The narrowest filter is {filter}.' with 'Remove it' and group sessions

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Network, CAR-S03, CAR-S04 / MNT-S04, MNT-S15"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S03 — Find a mentor"]
 H --> I["Action surface: Search (MNT-P10)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: No result: 'No mentor fits all of this. The narrowest filter is {filter}.' with 'Remove it' and group sessions"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S04, MNT-S15"]
 H --> P["Back/cancel: CAR-S03, CAR-S04"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S03; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S04 — MNT-S04: Mentor page

**Source:** [MNT-S04 specification](../screens/portfolio-career-mentorship.md#mnt-s04-mentor-page)  
**Purpose:** Decide whether this mentor fits  
**Access:** As MNT-S03  
**Entry / exits:** MNT-S03, person page / MNT-S05  
**Route:** /mentors/{handle} · **Features:** MNT-F02, MNT-F07 · **Actions:** Load (MNT-P11), slots (MNT-P12), reviews (MNT-P48), answer (MNT-P49), book (MNT-P13)  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Under 10 reviews: 'Too few reviews for an average.' No time: 'No free time in 60 days.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: MNT-S03, person page / MNT-S05"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S04 — Mentor page"]
 H --> I["Action surface: Load (MNT-P11), slots (MNT-P12), reviews (MNT-P48), answer (MNT-P49), book (MNT-P13)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Under 10 reviews: 'Too few reviews for an average.' No time: 'No free time in 60 days.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S05"]
 H --> P["Back/cancel: MNT-S03"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S04; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S05 — MNT-S05: Booking

**Source:** [MNT-S05 specification](../screens/portfolio-career-mentorship.md#mnt-s05-booking)  
**Purpose:** Choose a time, ask a question, pay  
**Access:** Adult mentee, or party of a programme match  
**Entry / exits:** MNT-S04, MNT-S14, MNT-S15 / checkout, MNT-S07  
**Route:** /mentors/{handle}/book/{offeringId} · **Features:** MNT-F03, MNT-F06 · **Actions:** Slots (MNT-P12), hold (MNT-P13), submit (MNT-P14), seat (MNT-P45)  
**Inputs:** 5 field(s) · **Validation:** Field constraints in source.  
**States:** Taken: 'This time was just taken. These are free:' with three. Hold ended: 'We gave the time back. Your text is saved.' Refused: 'This mentor can't take this booking.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: MNT-S04, MNT-S14, MNT-S15 / checkout, MNT-S07"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S05 — Booking"]
 H --> I["Action surface: Slots (MNT-P12), hold (MNT-P13), submit (MNT-P14), seat (MNT-P45)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Taken: 'This time was just taken. These are free:' with three. Hold ended: 'We gave the time back. Your text is saved.' Refused: 'This mento"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S07"]
 H --> P["Back/cancel: MNT-S04, MNT-S14, MNT-S15"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S05; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S06 — MNT-S06: Bookings

**Source:** [MNT-S06 specification](../screens/portfolio-career-mentorship.md#mnt-s06-bookings)  
**Purpose:** See and handle bookings  
**Access:** Own bookings by side  
**Entry / exits:** Network, mentor home, calendar / MNT-S07  
**Route:** /mentor/bookings for mentors; /sessions for mentees · **Features:** MNT-F03 · **Actions:** List (MNT-P16), decide (MNT-P15)  
**Inputs:** 0 field(s) · **Validation:** Note up to 500  
**States:** Mentee empty: 'Sessions you book appear here.' with 'Find a mentor'. Mentor empty: 'No bookings yet. Check that your free hours are set.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Network, mentor home, calendar / MNT-S07"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S06 — Bookings"]
 H --> I["Action surface: List (MNT-P16), decide (MNT-P15)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Mentee empty: 'Sessions you book appear here.' with 'Find a mentor'. Mentor empty: 'No bookings yet. Check that your free hours are set.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S07"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S06; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S07 — MNT-S07: Booking page

**Source:** [MNT-S07 specification](../screens/portfolio-career-mentorship.md#mnt-s07-booking-page)  
**Purpose:** Move, cancel, prepare, solve a problem  
**Access:** Parties; supervisor reads times  
**Entry / exits:** MNT-S06, notification / MNT-S08, thread, order  
**Route:** /bookings/{bookingId} · **Features:** MNT-F03, MNT-F04, MNT-F07 · **Actions:** Load (MNT-P17), move (MNT-P18, MNT-P19), quote and cancel (MNT-P20, MNT-P21), problem (MNT-P29), report (MNT-P51), attendance (MNT-P24)  
**Inputs:** 7 field(s) · **Validation:** Field constraints in source.  
**States:** Cancel dialog: 'You get back {amount} ({percent}%). After {time} it is {next}%.' Quote changed: the new amount and a new confirmation

```mermaid
flowchart TD
 A([Start]) --> B["Entry: MNT-S06, notification / MNT-S08, thread, order"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S07 — Booking page"]
 H --> I["Action surface: Load (MNT-P17), move (MNT-P18, MNT-P19), quote and cancel (MNT-P20, MNT-P21), problem (MNT-P29), report (MNT-P51), attendance (MNT-P24)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Cancel dialog: 'You get back {amount} ({percent}%). After {time} it is {next}%.' Quote changed: the new amount and a new confirmation"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S08"]
 H --> P["Back/cancel: MNT-S06"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S07; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S08 — MNT-S08: Session room

**Source:** [MNT-S08 specification](../screens/portfolio-career-mentorship.md#mnt-s08-session-room)  
**Purpose:** Meet, and write notes together  
**Access:** Parties; named supervisor for a minor  
**Entry / exits:** MNT-S07, reminder / MNT-S09, MNT-S11  
**Route:** /sessions/{sessionId} · **Features:** MNT-F04, MNT-F05, MNT-F06 · **Actions:** Load (MNT-P22), join (MNT-P23), notes (MNT-P25, MNT-P26, MNT-P27), questions (MNT-P46), report (MNT-P51)  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Early: 'The room opens at {time}.' Other absent after 10 minutes: 'We are waiting. At {time} you can leave and it counts as held for you.' Minor: '{Supervisor} can join at any time.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: MNT-S07, reminder / MNT-S09, MNT-S11"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S08 — Session room"]
 H --> I["Action surface: Load (MNT-P22), join (MNT-P23), notes (MNT-P25, MNT-P26, MNT-P27), questions (MNT-P46), report (MNT-P51)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Early: 'The room opens at {time}.' Other absent after 10 minutes: 'We are waiting. At {time} you can leave and it counts as held for you.' M"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S09, MNT-S11"]
 H --> P["Back/cancel: MNT-S07"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S08; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S09 — MNT-S09: Notes and actions

**Source:** [MNT-S09 specification](../screens/portfolio-career-mentorship.md#mnt-s09-notes-and-actions)  
**Purpose:** Keep the result of a session  
**Access:** Parties; supervisor reads shared notes  
**Entry / exits:** MNT-S08, MNT-S06 / CAR-S04, MNT-S05  
**Route:** /sessions/{sessionId}/notes · **Features:** MNT-F04 · **Actions:** Load (MNT-P25), add (MNT-P26), change (MNT-P27), delete (MNT-P28), export (MNT-P54), add to plan (CAR-P10)  
**Inputs:** 5 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Write down what you agreed. One action is enough.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: MNT-S08, MNT-S06 / CAR-S04, MNT-S05"]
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
 L -->|Success| M["Confirm source-defined state/result: Empty: 'Write down what you agreed. One action is enough.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: CAR-S04, MNT-S05"]
 H --> P["Back/cancel: MNT-S08, MNT-S06"]
```

### FLOW-MNT-S10 — MNT-S10: Mentor home

**Source:** [MNT-S10 specification](../screens/portfolio-career-mentorship.md#mnt-s10-mentor-home)  
**Purpose:** Run mentoring and see one's own quality facts  
**Access:** Approved mentor  
**Entry / exits:** Context switcher / MNT-S02, MNT-S06, MNT-S16, earnings  
**Route:** /mentor · **Features:** MNT-F01, MNT-F07 · **Actions:** Load (MNT-P50), pause or stop (MNT-P04), answer review (MNT-P49)  
**Inputs:** 0 field(s) · **Validation:** Stop names the number of bookings that will be cancelled  
**States:** Limited: 'New bookings are paused until a person has looked at this, by {time}.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Context switcher / MNT-S02, MNT-S06, MNT-S16, earnings"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S10 — Mentor home"]
 H --> I["Action surface: Load (MNT-P50), pause or stop (MNT-P04), answer review (MNT-P49)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Limited: 'New bookings are paused until a person has looked at this, by {time}.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S02, MNT-S06, MNT-S16"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S10; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S11 — MNT-S11: Review

**Source:** [MNT-S11 specification](../screens/portfolio-career-mentorship.md#mnt-s11-review)  
**Purpose:** Tell others and the mentor how it went  
**Access:** Mentee of a completed booking, 14 days  
**Entry / exits:** Notification, MNT-S09 / MNT-S06  
**Route:** /bookings/{bookingId}/review · **Features:** MNT-F07 · **Actions:** Send (MNT-P47)  
**Inputs:** 4 field(s) · **Validation:** Field constraints in source.  
**States:** Too late: 'The time for a review has ended. You can still report a problem.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notification, MNT-S09 / MNT-S06"]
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
 L -->|Success| M["Confirm source-defined state/result: Too late: 'The time for a review has ended. You can still report a problem.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S06"]
 H --> P["Back/cancel: MNT-S09"]
```

### FLOW-MNT-S12 — MNT-S12: Mentoring programmes

**Source:** [MNT-S12 specification](../screens/portfolio-career-mentorship.md#mnt-s12-mentoring-programmes)  
**Purpose:** Set up and follow a programme  
**Access:** ORG:mentorship.programme.manage; report: mentorship.report.read; supervisor: sessions tab  
**Entry / exits:** Organization navigation / MNT-S13  
**Route:** /o/{orgHandle}/mentoring, /o/{orgHandle}/mentoring/{programmeId} · **Features:** MNT-F05 · **Actions:** List (MNT-P30), create (MNT-P31), change (MNT-P32), state (MNT-P33), invite (MNT-P34), report (MNT-P40), sessions (MNT-P53)  
**Inputs:** 11 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Pair people who can learn from each other. Start with one group and one goal.' Small group: 'Fewer than 10 people. We don't show figures.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Organization navigation / MNT-S13"]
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
 L -->|Success| M["Confirm source-defined state/result: Empty: 'Pair people who can learn from each other. Start with one group and one goal.' Small group: 'Fewer than 10 people. We don't show fig"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S13"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S12; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S13 — MNT-S13: Matching

**Source:** [MNT-S13 specification](../screens/portfolio-career-mentorship.md#mnt-s13-matching)  
**Purpose:** Check proposed pairs and approve them  
**Access:** ORG:mentorship.match.decide  
**Entry / exits:** MNT-S12 / MNT-S12  
**Route:** /o/{orgHandle}/mentoring/{programmeId}/matches · **Features:** MNT-F05 · **Actions:** Propose (MNT-P36), list (MNT-P37), decide (MNT-P39)  
**Inputs:** 0 field(s) · **Validation:** Capacity; line manager needs an extra confirmation  
**States:** Empty: 'Nobody is waiting for a pair.' Running: progress of the proposal (PAT-25)

```mermaid
flowchart TD
 A([Start]) --> B["Entry: MNT-S12 / MNT-S12"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S13 — Matching"]
 H --> I["Action surface: Propose (MNT-P36), list (MNT-P37), decide (MNT-P39)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Empty: 'Nobody is waiting for a pair.' Running: progress of the proposal (PAT-25)"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S12"]
 H --> P["Back/cancel: MNT-S12"]
```

### FLOW-MNT-S14 — MNT-S14: My programme

**Source:** [MNT-S14 specification](../screens/portfolio-career-mentorship.md#mnt-s14-my-programme)  
**Purpose:** Join, set wishes, answer a match, book  
**Access:** Participant or invited person  
**Entry / exits:** Invitation, home / MNT-S05, MNT-S06  
**Route:** /programmes/mentoring/{programmeId} · **Features:** MNT-F05 · **Actions:** Join, change, opt out, leave (MNT-P35), answer or end (MNT-P38)  
**Inputs:** 6 field(s) · **Validation:** Field constraints in source.  
**States:** Waiting: 'We are looking for a pair. You will hear by {date}.' Minor: names of supervisor and guardian contact

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Invitation, home / MNT-S05, MNT-S06"]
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
 L -->|Success| M["Confirm source-defined state/result: Waiting: 'We are looking for a pair. You will hear by {date}.' Minor: names of supervisor and guardian contact"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S05, MNT-S06"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-MNT-S15 — MNT-S15: Group sessions

**Source:** [MNT-S15 specification](../screens/portfolio-career-mentorship.md#mnt-s15-group-sessions)  
**Purpose:** Find a group session and take a seat  
**Access:** Everyone of 18 or older  
**Entry / exits:** MNT-S03, MNT-S04 / MNT-S05, MNT-S08  
**Route:** /mentors/groups, /mentors/groups/{sessionId} · **Features:** MNT-F06 · **Actions:** Find (MNT-P41), take a seat or wait (MNT-P45)  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Full: 'All seats are taken. You can wait for a free one.' Empty: 'No group session on this topic yet.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: MNT-S03, MNT-S04 / MNT-S05, MNT-S08"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S15 — Group sessions"]
 H --> I["Action surface: Find (MNT-P41), take a seat or wait (MNT-P45)"]
 I --> L["Perform authorized operation; record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Full: 'All seats are taken. You can wait for a free one.' Empty: 'No group session on this topic yet.'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S05, MNT-S08"]
 H --> P["Back/cancel: MNT-S03, MNT-S04"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S15; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S16 — MNT-S16: Group session editor

**Source:** [MNT-S16 specification](../screens/portfolio-career-mentorship.md#mnt-s16-group-session-editor)  
**Purpose:** Plan a group session or office hours  
**Access:** Approved mentor  
**Entry / exits:** MNT-S10 / MNT-S15  
**Route:** /mentor/groups/new, /mentor/groups/{sessionId}/edit · **Features:** MNT-F06 · **Actions:** Create (MNT-P42), change (MNT-P43), cancel (MNT-P44)  
**Inputs:** 11 field(s) · **Validation:** Field constraints in source.  
**States:** Below minimum, 48 hours before: '3 of 5 seats are booked. Hold it anyway?'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: MNT-S10 / MNT-S15"]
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
 L -->|Success| M["Confirm source-defined state/result: Below minimum, 48 hours before: '3 of 5 seats are booked. Hold it anyway?'"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["Navigate to: MNT-S15"]
 H --> P["Back/cancel: MNT-S10"]
 H --> Q{Session, booking/payment and consent remain valid?}
 Q -->|No| R["Re-authenticate or recheck state; do not repeat a payment, booking or share blindly"]
 R -->|Success| S["Return to MNT-S16; reconcile current outcome"]
 R -->|Failure| T([End / access ended])
```

### FLOW-MNT-S17 — MNT-S17: Mentor review queue

**Source:** [MNT-S17 specification](../screens/portfolio-career-mentorship.md#mnt-s17-mentor-review-queue)  
**Purpose:** Decide applications, renewals, quality and safety reviews  
**Access:** STF:mentorship.mentor.review; safety: mentorship.safeguarding.handle; step-up sign-in  
**Entry / exits:** Staff navigation, case / case, audit  
**Route:** Staff host /mentor-reviews, /mentor-reviews/{mentorId} · **Features:** MNT-F01, MNT-F07 · **Actions:** Queue (MNT-P05), decide (MNT-P06), pause, suspend or restore (MNT-P52)  
**Inputs:** 4 field(s) · **Validation:** Field constraints in source.  
**States:** Own application: 'You can't decide your own case.' Safety items show the end of the 72 hours for adults, and that the block on sessions with minors has no end until decided

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Staff navigation, case / case, audit"]
 B --> C{Account state, role/capability, ownership and consent valid?}
 C -->|No| D["Deny safely; state the access route without exposing another person's private work"]
 C -->|Yes| E["Load current project/goal/booking/session state and permissions"]
 E --> F{Data/service ready and object still active?}
 F -->|No| G["Loading/timeout/offline/error; retain safe draft and retry or inspect state"]
 G -->|Retry| E
 F -->|Yes| H["MNT-S17 — Mentor review queue"]
 H --> I["Action surface: Queue (MNT-P05), decide (MNT-P06), pause, suspend or restore (MNT-P52)"]
 I --> J{Input, policy, and state preconditions valid?}
 J -->|No| K["Show source validation; preserve safe entries; do not mutate the object"]
 K --> H
 J -->|Yes| L["Perform authorized operation and record actor/consent where required"]
 L -->|Success| M["Confirm source-defined state/result: Own application: 'You can't decide your own case.' Safety items show the end of the 72 hours for adults, and that the block on sessions with minors has no end until decided"]
 L -->|Failure/conflict/expiry| N["Show accurate outcome; protect money, evidence and records; safe retry/status check"]
 M --> O["No exact screen ID stated; mark OPEN or return to parent"]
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

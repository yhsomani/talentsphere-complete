# Screen Flows — Skills, Assessment and Credentials (SKL / ASM / CRD)

**Status:** DRAFT · 46 source-derived screen diagrams · documentation-only.  
**Authority:** [Canonical screens](SCREENS.md), [feature specification](SPEC.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Business Rules](../../01-product/BUSINESS_RULES.md).  
**Validation:** Source-derived. Assessment integrity, grading, credential issuance and dispute, identity verification, endorsement and source evidence require separate state and separation-of-duty audits.

## Module maps

### SKL

```mermaid
flowchart TD
 SKL_S01["SKL-S01 My skills"]
 SKL_S02["SKL-S02 Skill and its evidence"]
 SKL_S03["SKL-S03 Skill page"]
 SKL_S04["SKL-S04 Role page"]
 SKL_S05["SKL-S05 Endorsements"]
 SKL_S06["SKL-S06 Organization role profiles"]
 SKL_S07["SKL-S07 Skill demand"]
 SKL_S08["SKL-S08 Taxonomy workbench"]
 SKL_S09["SKL-S09 Release and impact"]
 SKL_S01 --> SKL_S02
 SKL_S01 --> SKL_S05
 SKL_S01 --> ASM_S13
 SKL_S02 --> SKL_S05
 SKL_S02 --> CRD_S12
 SKL_S02 --> ASM_S10
 SKL_S02 --> ASM_S13
 SKL_S03 --> SKL_S04
 SKL_S03 --> SKL_S01
 SKL_S03 --> ASM_S05
 SKL_S03 --> ASM_S13
 SKL_S04 --> SKL_S01
 SKL_S05 --> SKL_S02
 SKL_S07 --> SKL_S03
 SKL_S08 --> SKL_S09
```

### ASM

```mermaid
flowchart TD
 ASM_S01["ASM-S01 Question bank"]
 ASM_S02["ASM-S02 Question editor"]
 ASM_S03["ASM-S03 Question review"]
 ASM_S04["ASM-S04 Coding workspace"]
 ASM_S05["ASM-S05 Practice library"]
 ASM_S06["ASM-S06 Test builder"]
 ASM_S07["ASM-S07 Assignments and results"]
 ASM_S08["ASM-S08 Test lobby"]
 ASM_S09["ASM-S09 Test"]
 ASM_S10["ASM-S10 Result"]
 ASM_S11["ASM-S11 Grading queue"]
 ASM_S12["ASM-S12 Grading"]
 ASM_S13["ASM-S13 Exams"]
 ASM_S14["ASM-S14 Integrity review"]
 ASM_S15["ASM-S15 Your explanation"]
 ASM_S16["ASM-S16 Case and design exercise"]
 ASM_S17["ASM-S17 Mock interviews"]
 ASM_S18["ASM-S18 Mock room"]
 ASM_S19["ASM-S19 Live interview room"]
 ASM_S20["ASM-S20 My tests"]
 ASM_S21["ASM-S21 Test analytics"]
 ASM_S22["ASM-S22 Adjustments"]
 ASM_S23["ASM-S23 Runtimes"]
 ASM_S01 --> ASM_S02
 ASM_S01 --> ASM_S03
 ASM_S01 --> ASM_S06
 ASM_S02 --> ASM_S03
 ASM_S05 --> ASM_S04
 ASM_S05 --> ASM_S16
 ASM_S05 --> ASM_S17
 ASM_S06 --> ASM_S07
 ASM_S07 --> ASM_S14
 ASM_S08 --> ASM_S09
 ASM_S08 --> ASM_S22
 ASM_S08 --> CRD_S11
 ASM_S09 --> ASM_S10
 ASM_S10 --> CRD_S02
 ASM_S10 --> SKL_S02
 ASM_S10 --> ASM_S05
 ASM_S11 --> ASM_S12
 ASM_S13 --> ASM_S08
 ASM_S13 --> CRD_S11
 ASM_S15 --> ASM_S10
 ASM_S16 --> ASM_S10
 ASM_S17 --> ASM_S18
 ASM_S18 --> ASM_S17
 ASM_S20 --> ASM_S08
 ASM_S20 --> ASM_S10
 ASM_S20 --> ASM_S13
 ASM_S20 --> ASM_S22
 ASM_S21 --> ASM_S02
```

### CRD

```mermaid
flowchart TD
 CRD_S01["CRD-S01 Credentials"]
 CRD_S02["CRD-S02 Credential"]
 CRD_S03["CRD-S03 Add a credential"]
 CRD_S04["CRD-S04 Templates"]
 CRD_S05["CRD-S05 Issue"]
 CRD_S06["CRD-S06 Issued register"]
 CRD_S07["CRD-S07 Public check"]
 CRD_S08["CRD-S08 Ask for verification"]
 CRD_S09["CRD-S09 Verification inbox"]
 CRD_S10["CRD-S10 Answer by link"]
 CRD_S11["CRD-S11 Identity check"]
 CRD_S12["CRD-S12 Dispute"]
 CRD_S13["CRD-S13 Dispute handling"]
 CRD_S14["CRD-S14 Verification desk"]
 CRD_S01 --> CRD_S02
 CRD_S01 --> CRD_S03
 CRD_S01 --> CRD_S08
 CRD_S02 --> CRD_S07
 CRD_S02 --> CRD_S12
 CRD_S03 --> CRD_S02
 CRD_S04 --> CRD_S05
 CRD_S05 --> CRD_S06
 CRD_S06 --> CRD_S13
 CRD_S07 --> CRD_S02
 CRD_S08 --> CRD_S01
 CRD_S08 --> CRD_S12
 CRD_S13 --> CRD_S06
```

## Individual screen flows

### FLOW-SKL-S01 — SKL-S01: My skills

**Source:** [SKL-S01 specification](SCREENS.md#skl-s01-my-skills)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PRO-S02, PRO-S01, SKL-S03"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S01 — My skills"]
 H --> I["Action: Add SKL-P07; edit, feature, order SKL-P08; remove SKL-P09 with undo (PAT-09); choose after split SKL-P15; propose SKL-P03; list SKL-P06"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): SKL-S02, SKL-S05, ASM-S13"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SKL-S02 — SKL-S02: Skill and its evidence

**Source:** [SKL-S02 specification](SCREENS.md#skl-s02-skill-and-its-evidence)
**Features:** SKL-F03, SKL-F05, SKL-F04

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): SKL-S01, notices"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S02 — Skill and its evidence"]
 H --> I["Action: Read SKL-P10, SKL-P11; who sees details SKL-P12; contest SKL-P13; notices SKL-P08"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): SKL-S05, CRD-S12, ASM-S10, ASM-S13"]
 H --> P["Back/cancel: SKL-S01"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to SKL-S02; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-SKL-S03 — SKL-S03: Skill page

**Source:** [SKL-S03 specification](SCREENS.md#skl-s03-skill-page)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S04, [any] skill chips"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S03 — Skill page"]
 H --> I["Action: Read SKL-P02; 'Add to my skills' SKL-P07; search SKL-P01"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; record actor, evidence provenance and permitted scope"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): SKL-S04, SKL-S01, ASM-S05, ASM-S13, COM-S01, SKL-S07, SOC-S11"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SKL-S04 — SKL-S04: Role page

**Source:** [SKL-S04 specification](SCREENS.md#skl-s04-role-page)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Search, career goal, SKL-S03"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S04 — Role page"]
 H --> I["Action: Read SKL-P05; list SKL-P04"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; record actor, evidence provenance and permitted scope"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): SKL-S01, job search"]
 H --> P["Back/cancel: SKL-S03"]
```

### FLOW-SKL-S05 — SKL-S05: Endorsements

**Source:** [SKL-S05 specification](SCREENS.md#skl-s05-endorsements)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): SKL-S02, notification"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S05 — Endorsements"]
 H --> I["Action: Offer SKL-P16; ask SKL-P17; answer SKL-P18; withdraw or remove SKL-P19"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): SKL-S02"]
 H --> P["Back/cancel: SKL-S02"]
```

### FLOW-SKL-S06 — SKL-S06: Organization role profiles

**Source:** [SKL-S06 specification](SCREENS.md#skl-s06-organization-role-profiles)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): JOB-S13, ORG-S22"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S06 — Organization role profiles"]
 H --> I["Action: SKL-P20, SKL-P21, SKL-P22; suggest SKL-P23"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): JOB-S13"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SKL-S07 — SKL-S07: Skill demand

**Source:** [SKL-S07 specification](SCREENS.md#skl-s07-skill-demand)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): SKL-S03, institution reports"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S07 — Skill demand"]
 H --> I["Action: SKL-P24; download CSV"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; record actor, evidence provenance and permitted scope"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): SKL-S03"]
 H --> P["Back/cancel: SKL-S03"]
```

### FLOW-SKL-S08 — SKL-S08: Taxonomy workbench

**Source:** [SKL-S08 specification](SCREENS.md#skl-s08-taxonomy-workbench)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S08 — Taxonomy workbench"]
 H --> I["Action: SKL-P26, SKL-P27, SKL-P32, SKL-P33, SKL-P31"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): SKL-S09"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SKL-S09 — SKL-S09: Release and impact

**Source:** [SKL-S09 specification](SCREENS.md#skl-s09-release-and-impact)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): SKL-S08"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S09 — Release and impact"]
 H --> I["Action: SKL-P25, SKL-P31, SKL-P28, SKL-P29, SKL-P30"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [stay] published release with public notes on this screen; SKL-S08"]
 H --> P["Back/cancel: SKL-S08"]
```

### FLOW-ASM-S01 — ASM-S01: Question bank

**Source:** [ASM-S01 specification](SCREENS.md#asm-s01-question-bank)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Hiring, Tests"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S01 — Question bank"]
 H --> I["Action: ASM-P01, ASM-P02, ASM-P08; retire or mark leaked ASM-P07 (PAT-08)"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S02, ASM-S03, ASM-S06"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-ASM-S02 — ASM-S02: Question editor

**Source:** [ASM-S02 specification](SCREENS.md#asm-s02-question-editor)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ASM-S01"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S02 — Question editor"]
 H --> I["Action: Save ASM-P04; run the solution ASM-P10; submit ASM-P05"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S03"]
 H --> P["Back/cancel: ASM-S01"]
```

### FLOW-ASM-S03 — ASM-S03: Question review

**Source:** [ASM-S03 specification](SCREENS.md#asm-s03-question-review)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01, ASM-S01"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S03 — Question review"]
 H --> I["Action: ASM-P03, ASM-P06"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [next] next item, or ASM-S01 when none waits"]
 H --> P["Back/cancel: ASM-S01"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S03; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S04 — ASM-S04: Coding workspace

**Source:** [ASM-S04 specification](SCREENS.md#asm-s04-coding-workspace)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ASM-S05, ASM-S09, LRN-S06"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S04 — Coding workspace"]
 H --> I["Action: Run ASM-P10, ASM-P11, ASM-P12; save and hints ASM-P15; submit ASM-P16; runtimes ASM-P09"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; record actor, evidence provenance and permitted scope"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [next] next problem in ASM-S05; [return] ASM-S09, ASM-S19 or LRN-S06 when embedded"]
 H --> P["Back/cancel: ASM-S05"]
```

### FLOW-ASM-S05 — ASM-S05: Practice library

**Source:** [ASM-S05 specification](SCREENS.md#asm-s05-practice-library)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Learn, Practice; SKL-S03, CAR-S04"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S05 — Practice library"]
 H --> I["Action: ASM-P13, ASM-P14, ASM-P17"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; record actor, evidence provenance and permitted scope"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S04, ASM-S16, ASM-S17"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-ASM-S06 — ASM-S06: Test builder

**Source:** [ASM-S06 specification](SCREENS.md#asm-s06-test-builder)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ASM-S01, JOB-S13, LRN-S20"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S06 — Test builder"]
 H --> I["Action: ASM-P18, ASM-P19, ASM-P20, ASM-P21, ASM-P22, ASM-P23"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S07, ASM-S21"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S06; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S07 — ASM-S07: Assignments and results

**Source:** [ASM-S07 specification](SCREENS.md#asm-s07-assignments-and-results)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ASM-S06, hiring pipeline"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S07 — Assignments and results"]
 H --> I["Action: ASM-P24, ASM-P25, ASM-P26, ASM-P40; release ASM-P37 (PAT-06)"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): result, ASM-S14"]
 H --> P["Back/cancel: ASM-S06"]
```

### FLOW-ASM-S08 — ASM-S08: Test lobby

**Source:** [ASM-S08 specification](SCREENS.md#asm-s08-test-lobby)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Invitation, ASM-S20, ASM-S13"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S08 — Test lobby"]
 H --> I["Action: ASM-P27; accept or decline ASM-P28; start ASM-P29"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S09, ASM-S22, CRD-S11"]
 H --> P["Back/cancel: ASM-S20, ASM-S13"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S08; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S09 — ASM-S09: Test

**Source:** [ASM-S09 specification](SCREENS.md#asm-s09-test)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ASM-S08"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S09 — Test"]
 H --> I["Action: ASM-P30, ASM-P31, ASM-P32, ASM-P33"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [stay] receipt, ASM-S10, ASM-S04"]
 H --> P["Back/cancel: ASM-S08"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S09; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S10 — ASM-S10: Result

**Source:** [ASM-S10 specification](SCREENS.md#asm-s10-result)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Notice, ASM-S20"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S10 — Result"]
 H --> I["Action: ASM-P34; regrade ASM-P39; keep evidence ASM-P65"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): CRD-S02, SKL-S02, ASM-S05, ASM-S15, SOC-S06"]
 H --> P["Back/cancel: ASM-S20"]
```

### FLOW-ASM-S11 — ASM-S11: Grading queue

**Source:** [ASM-S11 specification](SCREENS.md#asm-s11-grading-queue)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S03"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S11 — Grading queue"]
 H --> I["Action: ASM-P35"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S12"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S11; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S12 — ASM-S12: Grading

**Source:** [ASM-S12 specification](SCREENS.md#asm-s12-grading)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ASM-S11"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S12 — Grading"]
 H --> I["Action: ASM-P36, ASM-P37; correct a key ASM-P38 with preview"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [next] next answer, or ASM-S11 when none waits"]
 H --> P["Back/cancel: ASM-S11"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S12; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S13 — ASM-S13: Exams

**Source:** [ASM-S13 specification](SCREENS.md#asm-s13-exams)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): SKL-S03, CAR-S04"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S13 — Exams"]
 H --> I["Action: ASM-P41, ASM-P42"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Perform action; record actor, evidence provenance and permitted scope"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): PAY-S02, ASM-S08, CRD-S11, ASM-S22"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S13; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S14 — ASM-S14: Integrity review

**Source:** [ASM-S14 specification](SCREENS.md#asm-s14-integrity-review)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S14 — Integrity review"]
 H --> I["Action: ASM-P43, ASM-P44, ASM-P45"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [next] next case; ASM-S15 asks the test taker for an explanation"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S14; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S15 — ASM-S15: Your explanation

**Source:** [ASM-S15 specification](SCREENS.md#asm-s15-your-explanation)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Notice, ASM-S10"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S15 — Your explanation"]
 H --> I["Action: ASM-P48, ASM-P46, ASM-P47"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S10"]
 H --> P["Back/cancel: ASM-S10"]
```

### FLOW-ASM-S16 — ASM-S16: Case and design exercise

**Source:** [ASM-S16 specification](SCREENS.md#asm-s16-case-and-design-exercise)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ASM-S05"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S16 — Case and design exercise"]
 H --> I["Action: Save ASM-P31 or ASM-P15; submit ASM-P16 or ASM-P33"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S10"]
 H --> P["Back/cancel: ASM-S05"]
```

### FLOW-ASM-S17 — ASM-S17: Mock interviews

**Source:** [ASM-S17 specification](SCREENS.md#asm-s17-mock-interviews)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ASM-S05, interview preparation"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S17 — Mock interviews"]
 H --> I["Action: ASM-P53, ASM-P54, ASM-P55"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S18, mentor booking"]
 H --> P["Back/cancel: ASM-S05"]
```

### FLOW-ASM-S18 — ASM-S18: Mock room

**Source:** [ASM-S18 specification](SCREENS.md#asm-s18-mock-room)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ASM-S17"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S18 — Mock room"]
 H --> I["Action: ASM-P55, ASM-P56"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S17"]
 H --> P["Back/cancel: ASM-S17"]
```

### FLOW-ASM-S19 — ASM-S19: Live interview room

**Source:** [ASM-S19 specification](SCREENS.md#asm-s19-live-interview-room)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): REC-S08 for the candidate, REC-S09 for the interviewer"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S19 — Live interview room"]
 H --> I["Action: ASM-P57, ASM-P58, ASM-P59, ASM-P60, ASM-P10"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): REC-S09 scorecard"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-ASM-S20 — ASM-S20: My tests

**Source:** [ASM-S20 specification](SCREENS.md#asm-s20-my-tests)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Learn, Tests; PLT-S03"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S20 — My tests"]
 H --> I["Action: ASM-P27, ASM-P61"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S08, ASM-S10, ASM-S13, ASM-S22"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S20; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S21 — ASM-S21: Test analytics

**Source:** [ASM-S21 specification](SCREENS.md#asm-s21-test-analytics)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ASM-S06"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S21 — Test analytics"]
 H --> I["Action: ASM-P62"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): ASM-S02"]
 H --> P["Back/cancel: ASM-S06"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S21; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S22 — ASM-S22: Adjustments

**Source:** [ASM-S22 specification](SCREENS.md#asm-s22-adjustments)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ASM-S08, ASM-S13, ASM-S20"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S22 — Adjustments"]
 H --> I["Action: ASM-P49, ASM-P50; decide ASM-P51, ASM-P52"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [return] the screen that opened it"]
 H --> P["Back/cancel: ASM-S08, ASM-S13, ASM-S20"]
```

### FLOW-ASM-S23 — ASM-S23: Runtimes

**Source:** [ASM-S23 specification](SCREENS.md#asm-s23-runtimes)
**Validation:** Field constraints in source.
**States:** Shared states; specific outcomes not stated.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S16"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S23 — Runtimes"]
 H --> I["Action: ASM-P63, ASM-P64"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): TRS-S15"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S01 — CRD-S01: Credentials

**Source:** [CRD-S01 specification](SCREENS.md#crd-s01-credentials)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Me, Credentials; PLT-S01 notices"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S01 — Credentials"]
 H --> I["Action: CRD-P01, CRD-P26; claim one sent by email CRD-P20"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): CRD-S02, CRD-S03, CRD-S08"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to CRD-S01; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-CRD-S02 — CRD-S02: Credential

**Source:** [CRD-S02 specification](SCREENS.md#crd-s02-credential)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): CRD-S01"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S02 — Credential"]
 H --> I["Action: CRD-P02, CRD-P04, CRD-P05, CRD-P06, CRD-P07, CRD-P08, CRD-P09, CRD-P45"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): CRD-S07, CRD-S12, PRO-S02 profile, SOC-S06"]
 H --> P["Back/cancel: CRD-S01"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to CRD-S02; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-CRD-S03 — CRD-S03: Add a credential

**Source:** [CRD-S03 specification](SCREENS.md#crd-s03-add-a-credential)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): CRD-S01"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S03 — Add a credential"]
 H --> I["Action: CRD-P03, CRD-P46"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): CRD-S02; [external] a wallet or issuer the holder connects (INT-54)"]
 H --> P["Back/cancel: CRD-S01"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to CRD-S03; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-CRD-S04 — CRD-S04: Templates

**Source:** [CRD-S04 specification](SCREENS.md#crd-s04-templates)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Learning, Certificates"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S04 — Templates"]
 H --> I["Action: CRD-P10, CRD-P11, CRD-P12, CRD-P13"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): CRD-S05"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S05 — CRD-S05: Issue

**Source:** [CRD-S05 specification](SCREENS.md#crd-s05-issue)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): CRD-S04"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S05 — Issue"]
 H --> I["Action: CRD-P14"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): CRD-S06"]
 H --> P["Back/cancel: CRD-S04"]
```

### FLOW-CRD-S06 — CRD-S06: Issued register

**Source:** [CRD-S06 specification](SCREENS.md#crd-s06-issued-register)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Learning, Certificates"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S06 — Issued register"]
 H --> I["Action: CRD-P15, CRD-P16, CRD-P17, CRD-P18, CRD-P19"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): CRD-S13"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S07 — CRD-S07: Public check

**Source:** [CRD-S07 specification](SCREENS.md#crd-s07-public-check)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [link] QR code or link, [footer]"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S07 — Public check"]
 H --> I["Action: CRD-P21, CRD-P24; keys for outside checkers CRD-P22, CRD-P23"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): CRD-S02 for the holder, ORG-S10"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S08 — CRD-S08: Ask for verification

**Source:** [CRD-S08 specification](SCREENS.md#crd-s08-ask-for-verification)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Claim on the profile, CRD-S01"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S08 — Ask for verification"]
 H --> I["Action: CRD-P25, CRD-P26, CRD-P27, CRD-P28"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): CRD-S01, CRD-S12"]
 H --> P["Back/cancel: CRD-S01"]
```

### FLOW-CRD-S09 — CRD-S09: Verification inbox

**Source:** [CRD-S09 specification](SCREENS.md#crd-s09-verification-inbox)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): PLT-S01, PLT-S03"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S09 — Verification inbox"]
 H --> I["Action: CRD-P29, CRD-P30"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [next] next request, or the empty inbox when none waits"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S10 — CRD-S10: Answer by link

**Source:** [CRD-S10 specification](SCREENS.md#crd-s10-answer-by-link)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [email] single-use link"]
 B --> C{"Is it true that the single-use link is still valid?"}
 C -->|No| D["Show not found or unavailable; disclose nothing"]
 C -->|Yes| E["Load public content; sign-in required only for protected actions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S10 — Answer by link"]
 H --> I["Action: CRD-P31, CRD-P32"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [stay] thank-you state; ORG-S01 for organization sign-up"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S11 — CRD-S11: Identity check

**Source:** [CRD-S11 specification](SCREENS.md#crd-s11-identity-check)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): MNT-S01, PAY-S10, ASM-S08, IDN-S09 settings"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S11 — Identity check"]
 H --> I["Action: CRD-P35, CRD-P36"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [external] the identity provider, then [return] the screen that opened it"]
 H --> P["Back/cancel: ASM-S08"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to CRD-S11; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-CRD-S12 — CRD-S12: Dispute

**Source:** [CRD-S12 specification](SCREENS.md#crd-s12-dispute)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): CRD-S02, CRD-S08, SKL-S02"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S12 — Dispute"]
 H --> I["Action: CRD-P39, CRD-P40, CRD-P43"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [stay] the dispute and its state on this screen"]
 H --> P["Back/cancel: CRD-S02, CRD-S08, SKL-S02"]
```

### FLOW-CRD-S13 — CRD-S13: Dispute handling

**Source:** [CRD-S13 specification](SCREENS.md#crd-s13-dispute-handling)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): Notice, CRD-S06"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S13 — Dispute handling"]
 H --> I["Action: CRD-P41, CRD-P42, CRD-P44"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): CRD-S06"]
 H --> P["Back/cancel: CRD-S06"]
```

### FLOW-CRD-S14 — CRD-S14: Verification desk

**Source:** [CRD-S14 specification](SCREENS.md#crd-s14-verification-desk)
**Validation:** Field constraints in source.

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S14 — Verification desk"]
 H --> I["Action: CRD-P33, CRD-P34, CRD-P38, CRD-P47"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next, depending on the action (screen inventory): [next] next item, or the desk when none waits"]
 H --> P["Back/cancel to prior safe context"]
```

## Batch notes

- 46/46 first-class SKL/ASM/CRD screens have DRAFT diagrams.
- Evidence provenance, skill taxonomy, assessment attempts, integrity case, accommodations, grader/appeal independence and credential authenticity/revocation are different state domains; they must not be collapsed into one “verified” state.
- Timed assessment interruption, disconnection, accommodation changes, proctoring, manual review, result release and appeal windows require detailed state-transition specifications and explicit governing rules.
- Third-party credential issuer/assessment provider callbacks remain external destinations only where identified in the domain integrations.

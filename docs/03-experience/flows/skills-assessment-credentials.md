# Screen Flows — Skills, Assessment and Credentials (SKL / ASM / CRD)

**Status:** DRAFT · 46 source-derived screen diagrams · documentation-only.  
**Authority:** [Canonical screens](../screens/skills-assessment-credentials.md), [feature specification](../../01-product/features/skills-assessment-credentials.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Business Rules](../../01-product/BUSINESS_RULES.md).  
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

**Source:** [SKL-S01 specification](../screens/skills-assessment-credentials.md#skl-s01-my-skills)  
**Purpose:** Keep an honest list of skills and see which have proof  
**Access:** Any signed-in person, own record  
**Entry / exits:** Profile, onboarding, skill page / SKL-S02, SKL-S05, ASM-S13  
**Route:** /profile/skills; add dialog /profile/skills?add=1 · **Features:** SKL-F02, SKL-F05, SKL-F01 · **Actions:** Add SKL-P07; edit, feature, order SKL-P08; remove SKL-P09 with undo (PAT-09); choose after split SKL-P15; propose SKL-P03; list SKL-P06  
**Inputs:** 6 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Add the skills you use. A skill counts even without proof, and you can add proof later.' Action 'Add a skill'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Profile, onboarding, skill page / SKL-S02, SKL-S05, ASM-S13"]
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
 L -->|Success| M["Show source-defined result/state: Empty: 'Add the skills you use. A skill counts even without proof, and you can add proof later.' Action 'Add a skill'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): SKL-S02, SKL-S05, ASM-S13"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SKL-S02 — SKL-S02: Skill and its evidence

**Source:** [SKL-S02 specification](../screens/skills-assessment-credentials.md#skl-s02-skill-and-its-evidence)  
**Purpose:** See every proof behind one skill and control it  
**Access:** Owner. Others see evidence in the profile part of PRO  
**Entry / exits:** SKL-S01, notices / SKL-S05, CRD-S12, ASM-S10, ASM-S13  
**Route:** /profile/skills/{skillSlug} · **Features:** SKL-F03, SKL-F05, SKL-F04 · **Actions:** Read SKL-P10, SKL-P11; who sees details SKL-P12; contest SKL-P13; notices SKL-P08  
**Inputs:** 0 field(s) · **Validation:** Contest reason 30 to 3,000 characters: 'Tell us in a sentence or two what is wrong'  
**States:** Empty: 'No proof yet. You could take a test, link a project or ask someone who saw your work.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: SKL-S01, notices / SKL-S05, CRD-S12, ASM-S10, ASM-S13"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S02 — Skill and its evidence"]
 H --> I["Action: Read SKL-P10, SKL-P11; who sees details SKL-P12; contest SKL-P13; notices SKL-P08"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Empty: 'No proof yet. You could take a test, link a project or ask someone who saw your work.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): SKL-S05, CRD-S12, ASM-S10, ASM-S13"]
 H --> P["Back/cancel: SKL-S01"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to SKL-S02; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-SKL-S03 — SKL-S03: Skill page

**Source:** [SKL-S03 specification](../screens/skills-assessment-credentials.md#skl-s03-skill-page)  
**Purpose:** Explain a skill and lead to roles, learning, tests and jobs  
**Access:** Public  
**Entry / exits:** Search, chips anywhere / SKL-S04, SKL-S01, ASM-S05, ASM-S13  
**Route:** /skills/{skillSlug} · **Features:** SKL-F01 · **Actions:** Read SKL-P02; 'Add to my skills' SKL-P07; search SKL-P01  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Replaced skill: redirect with 'This skill is now part of React'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Search, chips anywhere / SKL-S04, SKL-S01, ASM-S05, ASM-S13"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S03 — Skill page"]
 H --> I["Action: Read SKL-P02; 'Add to my skills' SKL-P07; search SKL-P01"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Replaced skill: redirect with 'This skill is now part of React'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): SKL-S04, SKL-S01, ASM-S05, ASM-S13"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SKL-S04 — SKL-S04: Role page

**Source:** [SKL-S04 specification](../screens/skills-assessment-credentials.md#skl-s04-role-page)  
**Purpose:** Show what a role needs and compare with the own record  
**Access:** Public; comparison for the signed-in person only  
**Entry / exits:** Search, career goal, SKL-S03 / SKL-S01, job search  
**Route:** /roles/{roleSlug} · **Features:** SKL-F06 · **Actions:** Read SKL-P05; list SKL-P04  
**Inputs:** 0 field(s) · **Validation:** Country select  
**States:** Under the floor: 'Not enough recent posts to show how often each skill is asked for.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Search, career goal, SKL-S03 / SKL-S01, job search"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S04 — Role page"]
 H --> I["Action: Read SKL-P05; list SKL-P04"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Under the floor: 'Not enough recent posts to show how often each skill is asked for.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): SKL-S01"]
 H --> P["Back/cancel: SKL-S03"]
```

### FLOW-SKL-S05 — SKL-S05: Endorsements

**Source:** [SKL-S05 specification](../screens/skills-assessment-credentials.md#skl-s05-endorsements)  
**Purpose:** Ask for, give and accept endorsements with context  
**Access:** Connected adults  
**Entry / exits:** SKL-S02, notification / SKL-S02  
**Route:** /profile/skills/endorsements; one item ?item={endorsementId} · **Features:** SKL-F04 · **Actions:** Offer SKL-P16; ask SKL-P17; answer SKL-P18; withdraw or remove SKL-P19  
**Inputs:** 7 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Ask someone who saw your work. One sentence with context is worth more than many clicks.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: SKL-S02, notification / SKL-S02"]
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
 L -->|Success| M["Show source-defined result/state: Empty: 'Ask someone who saw your work. One sentence with context is worth more than many clicks.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): SKL-S02"]
 H --> P["Back/cancel: SKL-S02"]
```

### FLOW-SKL-S06 — SKL-S06: Organization role profiles

**Source:** [SKL-S06 specification](../screens/skills-assessment-credentials.md#skl-s06-organization-role-profiles)  
**Purpose:** Keep reusable, short requirement lists  
**Access:** skills.role_profile.manage to edit; members read  
**Entry / exits:** Job editor, internal roles / job editor  
**Route:** /o/{orgHandle}/jobs/role-profiles, /{roleProfileId} · **Features:** SKL-F06 · **Actions:** SKL-P20, SKL-P21, SKL-P22; suggest SKL-P23  
**Inputs:** 6 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Save the requirements of a role once and use them in every post.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Job editor, internal roles / job editor"]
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
 L -->|Success| M["Show source-defined result/state: Empty: 'Save the requirements of a role once and use them in every post.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SKL-S07 — SKL-S07: Skill demand

**Source:** [SKL-S07 specification](../screens/skills-assessment-credentials.md#skl-s07-skill-demand)  
**Purpose:** Show demand with its uncertainty  
**Access:** Public summary; filters after sign-in; CSV by plan  
**Entry / exits:** SKL-S03, institution reports / SKL-S03  
**Route:** /skills/demand · **Features:** SKL-F07 · **Actions:** SKL-P24; download CSV  
**Inputs:** 0 field(s) · **Validation:** Period 1 to 36 months, one country  
**States:** Empty: 'Not enough data for this place. Try a wider area.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: SKL-S03, institution reports / SKL-S03"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S07 — Skill demand"]
 H --> I["Action: SKL-P24; download CSV"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Empty: 'Not enough data for this place. Try a wider area.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): SKL-S03"]
 H --> P["Back/cancel: SKL-S03"]
```

### FLOW-SKL-S08 — SKL-S08: Taxonomy workbench

**Source:** [SKL-S08 specification](../screens/skills-assessment-credentials.md#skl-s08-taxonomy-workbench)  
**Purpose:** Handle proposals and draft changes  
**Access:** skills.taxonomy.manage  
**Entry / exits:** Console home / SKL-S09  
**Route:** Staff host /config/taxonomy · **Features:** SKL-F01 · **Actions:** SKL-P26, SKL-P27, SKL-P32, SKL-P33, SKL-P31  
**Inputs:** 8 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'No proposals are waiting.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Console home / SKL-S09"]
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
 L -->|Success| M["Show source-defined result/state: Empty: 'No proposals are waiting.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): SKL-S09"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-SKL-S09 — SKL-S09: Release and impact

**Source:** [SKL-S09 specification](../screens/skills-assessment-credentials.md#skl-s09-release-and-impact)  
**Purpose:** Judge, approve, publish and follow a release  
**Access:** Read skills.taxonomy.manage; decide skills.taxonomy.publish  
**Entry / exits:** SKL-S08 / public notes  
**Route:** Staff host /config/taxonomy/releases/{releaseId} · **Features:** SKL-F01 · **Actions:** SKL-P25, SKL-P31, SKL-P28, SKL-P29, SKL-P30  
**Inputs:** 0 field(s) · **Validation:** Notes up to 5,000 characters; return needs a comment  
**States:** Author opens approval: 'You wrote this release, so another person must approve it'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: SKL-S08 / public notes"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["SKL-S09 — Release and impact"]
 H --> I["Action: SKL-P25, SKL-P31, SKL-P28, SKL-P29, SKL-P30"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Author opens approval: 'You wrote this release, so another person must approve it'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel: SKL-S08"]
```

### FLOW-ASM-S01 — ASM-S01: Question bank

**Source:** [ASM-S01 specification](../screens/skills-assessment-credentials.md#asm-s01-question-bank)  
**Purpose:** Find, reuse and maintain questions  
**Access:** assessment.question.read; create with assessment.question.manage  
**Entry / exits:** Tests / ASM-S02, ASM-S03, ASM-S06  
**Route:** /o/{orgHandle}/assessments/questions; instructors /teach/questions/bank · **Features:** ASM-F01, ASM-F13 · **Actions:** ASM-P01, ASM-P02, ASM-P08; retire or mark leaked ASM-P07 (PAT-08)  
**Inputs:** 0 field(s) · **Validation:** Import: CSV or QTI 3.0, 1,000 rows. Retire reason 20 to 1,000 characters  
**States:** Empty: 'No questions yet. Write one or import a file.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Tests / ASM-S02, ASM-S03, ASM-S06"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S01 — Question bank"]
 H --> I["Action: ASM-P01, ASM-P02, ASM-P08; retire or mark leaked ASM-P07 (PAT-08)"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Empty: 'No questions yet. Write one or import a file.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S02, ASM-S03, ASM-S06"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-ASM-S02 — ASM-S02: Question editor

**Source:** [ASM-S02 specification](../screens/skills-assessment-credentials.md#asm-s02-question-editor)  
**Purpose:** Write one version of a question and prove that it works  
**Access:** assessment.question.manage  
**Entry / exits:** ASM-S01 / ASM-S03  
**Route:** /o/{orgHandle}/assessments/questions/{questionId}/edit · **Features:** ASM-F01 · **Actions:** Save ASM-P04; run the solution ASM-P10; submit ASM-P05  
**Inputs:** 21 field(s) · **Validation:** Field constraints in source.  
**States:** Submit fails: the failing test is opened. Approved version: read-only with 'Make a new version'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ASM-S01 / ASM-S03"]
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
 L -->|Success| M["Show source-defined result/state: Submit fails: the failing test is opened. Approved version: read-only with 'Make a new version'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S03"]
 H --> P["Back/cancel: ASM-S01"]
```

### FLOW-ASM-S03 — ASM-S03: Question review

**Source:** [ASM-S03 specification](../screens/skills-assessment-credentials.md#asm-s03-question-review)  
**Purpose:** Check another person's question before use  
**Access:** assessment.question.approve, not an editor of the version  
**Entry / exits:** Notification, ASM-S01 / next item  
**Route:** /o/{orgHandle}/assessments/questions/review, /{versionId} · **Features:** ASM-F01 · **Actions:** ASM-P03, ASM-P06  
**Inputs:** 0 field(s) · **Validation:** All five checks answered; changes need notes of 20 to 4,000 characters: 'Say what should change'  
**States:** Empty: 'Nothing to review.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notification, ASM-S01 / next item"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S03 — Question review"]
 H --> I["Action: ASM-P03, ASM-P06"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Empty: 'Nothing to review.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel: ASM-S01"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S03; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S04 — ASM-S04: Coding workspace

**Source:** [ASM-S04 specification](../screens/skills-assessment-credentials.md#asm-s04-coding-workspace)  
**Purpose:** Read a task, write, run and submit code  
**Access:** Signed-in person; visitors can read  
**Entry / exits:** ASM-S05, tests, lessons / next problem  
**Route:** /practice/{questionId}; embedded in ASM-S09, ASM-S19 and lessons · **Features:** ASM-F02, ASM-F03, ASM-F04 · **Actions:** Run ASM-P10, ASM-P11, ASM-P12; save and hints ASM-P15; submit ASM-P16; runtimes ASM-P09  
**Inputs:** 0 field(s) · **Validation:** 256 KB, 20 files: 'Your code is over 256 KB'  
**States:** Waiting: 'Your code is in the queue.' Platform fault: 'We could not run this. Your code is saved.' Offline: Run disabled

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ASM-S05, tests, lessons / next problem"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S04 — Coding workspace"]
 H --> I["Action: Run ASM-P10, ASM-P11, ASM-P12; save and hints ASM-P15; submit ASM-P16; runtimes ASM-P09"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Waiting: 'Your code is in the queue.' Platform fault: 'We could not run this. Your code is saved.' Offline: Run disabled"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel: ASM-S05"]
```

### FLOW-ASM-S05 — ASM-S05: Practice library

**Source:** [ASM-S05 specification](../screens/skills-assessment-credentials.md#asm-s05-practice-library)  
**Purpose:** Find the next useful problem  
**Access:** Public; progress when signed in  
**Entry / exits:** Learn, skill page, plan / ASM-S04, ASM-S16, ASM-S17  
**Route:** /practice · **Features:** ASM-F04 · **Actions:** ASM-P13, ASM-P14, ASM-P17  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Empty for a skill: 'No practice for this skill yet. See related skills.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Learn, skill page, plan / ASM-S04, ASM-S16, ASM-S17"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S05 — Practice library"]
 H --> I["Action: ASM-P13, ASM-P14, ASM-P17"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Empty for a skill: 'No practice for this skill yet. See related skills.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S04, ASM-S16, ASM-S17"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-ASM-S06 — ASM-S06: Test builder

**Source:** [ASM-S06 specification](../screens/skills-assessment-credentials.md#asm-s06-test-builder)  
**Purpose:** Compose, check and publish a test  
**Access:** assessment.definition.manage; publish assessment.definition.publish  
**Entry / exits:** Tests, job set-up, course editor / ASM-S07  
**Route:** /o/{orgHandle}/assessments/{assessmentId}/edit; list at /o/{orgHandle}/assessments · **Features:** ASM-F05 · **Actions:** ASM-P18, ASM-P19, ASM-P20, ASM-P21, ASM-P22, ASM-P23  
**Inputs:** 16 field(s) · **Validation:** Field constraints in source.  
**States:** Empty list: 'Build a short test from reviewed questions, or start from a role template.' Published: read-only with 'Make a new version'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Tests, job set-up, course editor / ASM-S07"]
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
 L -->|Success| M["Show source-defined result/state: Empty list: 'Build a short test from reviewed questions, or start from a role template.' Published: read-only with 'Make a new version'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S07"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S06; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S07 — ASM-S07: Assignments and results

**Source:** [ASM-S07 specification](../screens/skills-assessment-credentials.md#asm-s07-assignments-and-results)  
**Purpose:** Assign people and follow states and results  
**Access:** assessment.assignment.create; results assessment.attempt.read  
**Entry / exits:** ASM-S06, hiring pipeline / result, ASM-S14  
**Route:** /o/{orgHandle}/assessments/{assessmentId}/people · **Features:** ASM-F05, ASM-F07 · **Actions:** ASM-P24, ASM-P25, ASM-P26, ASM-P40; release ASM-P37 (PAT-06)  
**Inputs:** 5 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Nobody has this test yet. Assign people or a group.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ASM-S06, hiring pipeline / result, ASM-S14"]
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
 L -->|Success| M["Show source-defined result/state: Empty: 'Nobody has this test yet. Assign people or a group.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S14"]
 H --> P["Back/cancel: ASM-S06"]
```

### FLOW-ASM-S08 — ASM-S08: Test lobby

**Source:** [ASM-S08 specification](../screens/skills-assessment-credentials.md#asm-s08-test-lobby)  
**Purpose:** Tell everything before the clock starts  
**Access:** The assigned person  
**Entry / exits:** Invitation, ASM-S20, ASM-S13 / ASM-S09, ASM-S22, CRD-S11  
**Route:** /tests/{assignmentId} · **Features:** ASM-F06, ASM-F08 · **Actions:** ASM-P27; accept or decline ASM-P28; start ASM-P29  
**Inputs:** 0 field(s) · **Validation:** Conditions box: 'Confirm that you read the conditions'. Recording box only for controlled mode, unticked  
**States:** Not open yet: date in own zone and 'Add to calendar'. Closed: who to contact

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Invitation, ASM-S20, ASM-S13 / ASM-S09, ASM-S22, CRD-S11"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S08 — Test lobby"]
 H --> I["Action: ASM-P27; accept or decline ASM-P28; start ASM-P29"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Not open yet: date in own zone and 'Add to calendar'. Closed: who to contact"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S09, ASM-S22, CRD-S11"]
 H --> P["Back/cancel: ASM-S20, ASM-S13"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S08; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S09 — ASM-S09: Test

**Source:** [ASM-S09 specification](../screens/skills-assessment-credentials.md#asm-s09-test)  
**Purpose:** Answer without distraction or loss  
**Access:** The assigned person, one live session  
**Entry / exits:** ASM-S08 / receipt, ASM-S10  
**Route:** /attempts/{attemptId} · **Features:** ASM-F06, ASM-F02, ASM-F10 · **Actions:** ASM-P30, ASM-P31, ASM-P32, ASM-P33  
**Inputs:** 0 field(s) · **Validation:** By type; open questions are listed before submitting, never blocked  
**States:** Offline: 'You are offline. Keep working; we save when you are back.' Elsewhere: 'This test is open on another device. Continue here?' Time over: 'Time is over. Your answers were submitted.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ASM-S08 / receipt, ASM-S10"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S09 — Test"]
 H --> I["Action: ASM-P30, ASM-P31, ASM-P32, ASM-P33"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Offline: 'You are offline. Keep working; we save when you are back.' Elsewhere: 'This test is open on another device. Continue here?' Time o"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S10"]
 H --> P["Back/cancel: ASM-S08"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S09; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S10 — ASM-S10: Result

**Source:** [ASM-S10 specification](../screens/skills-assessment-credentials.md#asm-s10-result)  
**Purpose:** Explain the result and the next step  
**Access:** The person  
**Entry / exits:** Notice, ASM-S20 / CRD-S02, SKL-S02, ASM-S05  
**Route:** /attempts/{attemptId}/result · **Features:** ASM-F07, ASM-F08 · **Actions:** ASM-P34; regrade ASM-P39; keep evidence ASM-P65  
**Inputs:** 0 field(s) · **Validation:** Reason 30 to 2,000 characters: 'Tell us which answer and why'  
**States:** Waiting: 'Example Ltd will release this by 12 March at the latest.' On hold: 'We are looking at this attempt' and link to ASM-S15. Not passed: section results and the next date, only visible to the person

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notice, ASM-S20 / CRD-S02, SKL-S02, ASM-S05"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S10 — Result"]
 H --> I["Action: ASM-P34; regrade ASM-P39; keep evidence ASM-P65"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Waiting: 'Example Ltd will release this by 12 March at the latest.' On hold: 'We are looking at this attempt' and link to ASM-S15. Not passe"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): CRD-S02, SKL-S02, ASM-S05"]
 H --> P["Back/cancel: ASM-S20"]
```

### FLOW-ASM-S11 — ASM-S11: Grading queue

**Source:** [ASM-S11 specification](../screens/skills-assessment-credentials.md#asm-s11-grading-queue)  
**Purpose:** See what waits and in which order  
**Access:** assessment.attempt.grade  
**Entry / exits:** Home / ASM-S12  
**Route:** /o/{orgHandle}/assessments/grading; instructors /teach/questions/grading · **Features:** ASM-F07 · **Actions:** ASM-P35  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Nothing to grade.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Home / ASM-S12"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S11 — Grading queue"]
 H --> I["Action: ASM-P35"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Empty: 'Nothing to grade.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S12"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S11; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S12 — ASM-S12: Grading

**Source:** [ASM-S12 specification](../screens/skills-assessment-credentials.md#asm-s12-grading)  
**Purpose:** Score one answer by its rubric, without knowing whose it is  
**Access:** Assigned grader  
**Entry / exits:** ASM-S11 / next answer  
**Route:** /o/{orgHandle}/assessments/grading/{evaluationId} · **Features:** ASM-F07, ASM-F10 · **Actions:** ASM-P36, ASM-P37; correct a key ASM-P38 with preview  
**Inputs:** 5 field(s) · **Validation:** Field constraints in source.  
**States:** Code run failed on the platform: 'Score waits; the run is repeated'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ASM-S11 / next answer"]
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
 L -->|Success| M["Show source-defined result/state: Code run failed on the platform: 'Score waits; the run is repeated'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel: ASM-S11"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S12; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S13 — ASM-S13: Exams

**Source:** [ASM-S13 specification](../screens/skills-assessment-credentials.md#asm-s13-exams)  
**Purpose:** Choose and book a skill exam  
**Access:** Public to read; adults book  
**Entry / exits:** Skill page, plan / checkout, ASM-S08, CRD-S11  
**Route:** /tests/exams, /tests/exams/{assessmentId} · **Features:** ASM-F08 · **Actions:** ASM-P41, ASM-P42  
**Inputs:** 0 field(s) · **Validation:** Form choice needed: 'Choose standard or controlled'  
**States:** Empty: 'No exam for this skill yet. Practice or a project can show it too.' Waiting time: 'You can take this again from 12 March'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Skill page, plan / checkout, ASM-S08, CRD-S11"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S13 — Exams"]
 H --> I["Action: ASM-P41, ASM-P42"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Empty: 'No exam for this skill yet. Practice or a project can show it too.' Waiting time: 'You can take this again from 12 March'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S08, CRD-S11"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S13; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S14 — ASM-S14: Integrity review

**Source:** [ASM-S14 specification](../screens/skills-assessment-credentials.md#asm-s14-integrity-review)  
**Purpose:** Decide fairly on what was noticed  
**Access:** assessment.integrity.read, assessment.integrity.decide; appeals assessment.appeal.decide  
**Entry / exits:** Notification / next case  
**Route:** /o/{orgHandle}/assessments/integrity, /{reviewId}; staff /cases/{caseId} · **Features:** ASM-F09 · **Actions:** ASM-P43, ASM-P44, ASM-P45  
**Inputs:** 3 field(s) · **Validation:** Field constraints in source.  
**States:** Own grading: 'You graded this attempt, so another person must review it'. Empty: 'No open reviews.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notification / next case"]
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
 L -->|Success| M["Show source-defined result/state: Own grading: 'You graded this attempt, so another person must review it'. Empty: 'No open reviews.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S14; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S15 — ASM-S15: Your explanation

**Source:** [ASM-S15 specification](../screens/skills-assessment-credentials.md#asm-s15-your-explanation)  
**Purpose:** Tell the person what was noticed and hear them  
**Access:** The person  
**Entry / exits:** Notice, ASM-S10 / ASM-S10  
**Route:** /attempts/{attemptId}/review · **Features:** ASM-F09 · **Actions:** ASM-P48, ASM-P46, ASM-P47  
**Inputs:** 0 field(s) · **Validation:** Explanation up to 3,000 characters, 5 files; appeal 30 to 3,000: 'Tell us why you disagree'  
**States:** Opening text: 'We noticed something we would like to understand. This is not a finding against you.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notice, ASM-S10 / ASM-S10"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S15 — Your explanation"]
 H --> I["Action: ASM-P48, ASM-P46, ASM-P47"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Opening text: 'We noticed something we would like to understand. This is not a finding against you.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S10"]
 H --> P["Back/cancel: ASM-S10"]
```

### FLOW-ASM-S16 — ASM-S16: Case and design exercise

**Source:** [ASM-S16 specification](../screens/skills-assessment-credentials.md#asm-s16-case-and-design-exercise)  
**Purpose:** Work on an open problem with a drawing, sheet or text  
**Access:** Signed-in person  
**Entry / exits:** ASM-S05 / ASM-S10  
**Route:** /practice/{questionId}; embedded in ASM-S09 · **Features:** ASM-F10 · **Actions:** Save ASM-P31 or ASM-P15; submit ASM-P16 or ASM-P33  
**Inputs:** 0 field(s) · **Validation:** 500 objects; outline of at least 50 characters: 'Add a short outline so that others can follow your drawing'  
**States:** Empty canvas: 'Add a box or start with the outline.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ASM-S05 / ASM-S10"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S16 — Case and design exercise"]
 H --> I["Action: Save ASM-P31 or ASM-P15; submit ASM-P16 or ASM-P33"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Empty canvas: 'Add a box or start with the outline.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S10"]
 H --> P["Back/cancel: ASM-S05"]
```

### FLOW-ASM-S17 — ASM-S17: Mock interviews

**Source:** [ASM-S17 specification](../screens/skills-assessment-credentials.md#asm-s17-mock-interviews)  
**Purpose:** Arrange practice and reread feedback  
**Access:** Adults  
**Entry / exits:** ASM-S05, interview preparation / ASM-S18, mentor booking  
**Route:** /practice/interviews · **Features:** ASM-F11 · **Actions:** ASM-P53, ASM-P54, ASM-P55  
**Inputs:** 6 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Practise once before it counts. Nobody else can see that you did.' No match: 'Nobody is free at these times yet. Add two more times or start with the simulator.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ASM-S05, interview preparation / ASM-S18, mentor booking"]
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
 L -->|Success| M["Show source-defined result/state: Empty: 'Practise once before it counts. Nobody else can see that you did.' No match: 'Nobody is free at these times yet. Add two more times "]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S18"]
 H --> P["Back/cancel: ASM-S05"]
```

### FLOW-ASM-S18 — ASM-S18: Mock room

**Source:** [ASM-S18 specification](../screens/skills-assessment-credentials.md#asm-s18-mock-room)  
**Purpose:** Run the practice and exchange feedback  
**Access:** Participants  
**Entry / exits:** ASM-S17 / ASM-S17  
**Route:** /practice/interviews/{roomId} · **Features:** ASM-F11 · **Actions:** ASM-P55, ASM-P56  
**Inputs:** 0 field(s) · **Validation:** Four feedback areas of 20 to 2,000 characters: 'Write at least 20 characters'  
**States:** Partner missing: 'Your partner is not here yet. After 15 minutes you can use the simulator.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ASM-S17 / ASM-S17"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S18 — Mock room"]
 H --> I["Action: ASM-P55, ASM-P56"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Partner missing: 'Your partner is not here yet. After 15 minutes you can use the simulator.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S17"]
 H --> P["Back/cancel: ASM-S17"]
```

### FLOW-ASM-S19 — ASM-S19: Live interview room

**Source:** [ASM-S19 specification](../screens/skills-assessment-credentials.md#asm-s19-live-interview-room)  
**Purpose:** Hold a technical interview in one place  
**Access:** Named participants; host assessment.interview_room.host  
**Entry / exits:** Interview page / scorecard in REC  
**Route:** /interviews/{interviewId}/room; interviewer /o/{orgHandle}/interviews/{interviewId}/room · **Features:** ASM-F12 · **Actions:** ASM-P57, ASM-P58, ASM-P59, ASM-P60, ASM-P10  
**Inputs:** 0 field(s) · **Validation:** Notes up to 10,000 characters  
**States:** Waiting: 'The interviewer will let you in.' Reconnecting: 'Your code is saved.' Video lost: phone details

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Interview page / scorecard in REC"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S19 — Live interview room"]
 H --> I["Action: ASM-P57, ASM-P58, ASM-P59, ASM-P60, ASM-P10"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Waiting: 'The interviewer will let you in.' Reconnecting: 'Your code is saved.' Video lost: phone details"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-ASM-S20 — ASM-S20: My tests

**Source:** [ASM-S20 specification](../screens/skills-assessment-credentials.md#asm-s20-my-tests)  
**Purpose:** See what is due, waiting and finished  
**Access:** Signed-in person  
**Entry / exits:** Learn, home / ASM-S08, ASM-S10, ASM-S13, ASM-S22  
**Route:** /tests · **Features:** ASM-F13, ASM-F06 · **Actions:** ASM-P27, ASM-P61  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Tests you are asked to take, or choose to take, appear here.' Action 'Browse exams'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Learn, home / ASM-S08, ASM-S10, ASM-S13, ASM-S22"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S20 — My tests"]
 H --> I["Action: ASM-P27, ASM-P61"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Empty: 'Tests you are asked to take, or choose to take, appear here.' Action 'Browse exams'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S08, ASM-S10, ASM-S13, ASM-S22"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S20; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S21 — ASM-S21: Test analytics

**Source:** [ASM-S21 specification](../screens/skills-assessment-credentials.md#asm-s21-test-analytics)  
**Purpose:** Find weak questions and see how a test works  
**Access:** assessment.analytics.read  
**Entry / exits:** ASM-S06 / ASM-S02  
**Route:** /o/{orgHandle}/assessments/{assessmentId}/analytics · **Features:** ASM-F13 · **Actions:** ASM-P62  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Under the floor: 'Figures appear after 30 attempts. There are 12 so far.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ASM-S06 / ASM-S02"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["ASM-S21 — Test analytics"]
 H --> I["Action: ASM-P62"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Under the floor: 'Figures appear after 30 attempts. There are 12 so far.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): ASM-S02"]
 H --> P["Back/cancel: ASM-S06"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to ASM-S21; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-ASM-S22 — ASM-S22: Adjustments

**Source:** [ASM-S22 specification](../screens/skills-assessment-credentials.md#asm-s22-adjustments)  
**Purpose:** Ask for what the person needs, in confidence  
**Access:** The person. Decisions: staff /verifications/adjustments; institutions /o/{orgHandle}/assessments/adjustments, assessment.adjustment.manage  
**Entry / exits:** ASM-S08, ASM-S13, ASM-S20 / same  
**Route:** /tests/adjustments · **Features:** ASM-F06 · **Actions:** ASM-P49, ASM-P50; decide ASM-P51, ASM-P52  
**Inputs:** 6 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Need more time, breaks or another format? Extra time of 25% or 50% is given at once.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: ASM-S08, ASM-S13, ASM-S20 / same"]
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
 L -->|Success| M["Show source-defined result/state: Empty: 'Need more time, breaks or another format? Extra time of 25% or 50% is given at once.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel: ASM-S08, ASM-S13, ASM-S20"]
```

### FLOW-ASM-S23 — ASM-S23: Runtimes

**Source:** [ASM-S23 specification](../screens/skills-assessment-credentials.md#asm-s23-runtimes)  
**Purpose:** Keep languages and the sandbox healthy  
**Access:** assessment.execution.manage  
**Entry / exits:** Configuration / audit  
**Route:** Staff host /config/runtimes · **Features:** ASM-F03 · **Actions:** ASM-P63, ASM-P64  
**Inputs:** 6 field(s) · **Validation:** Field constraints in source.  
**States:** Shared states; specific outcomes not stated.

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Configuration / audit"]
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
 L -->|Success| M["Show source-defined result/state: Shared states; specific outcomes not stated."]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S01 — CRD-S01: Credentials

**Source:** [CRD-S01 specification](../screens/skills-assessment-credentials.md#crd-s01-credentials)  
**Purpose:** Everything a person has earned or can prove  
**Access:** Owner  
**Entry / exits:** Me, notices / CRD-S02, CRD-S03, CRD-S08  
**Route:** /credentials · **Features:** CRD-F01, CRD-F04 · **Actions:** CRD-P01, CRD-P26; claim one sent by email CRD-P20  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Certificates, badges and verified jobs or degrees appear here. Only you see them until you share.' Action 'Verify a job or degree'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Me, notices / CRD-S02, CRD-S03, CRD-S08"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S01 — Credentials"]
 H --> I["Action: CRD-P01, CRD-P26; claim one sent by email CRD-P20"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Empty: 'Certificates, badges and verified jobs or degrees appear here. Only you see them until you share.' Action 'Verify a job or degree'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): CRD-S02, CRD-S03, CRD-S08"]
 H --> P["Back/cancel to prior safe context"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to CRD-S01; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-CRD-S02 — CRD-S02: Credential

**Source:** [CRD-S02 specification](../screens/skills-assessment-credentials.md#crd-s02-credential)  
**Purpose:** Understand, show, share and export one credential  
**Access:** Holder  
**Entry / exits:** CRD-S01 / CRD-S07, CRD-S12, profile  
**Route:** /credentials/{credentialId} · **Features:** CRD-F01, CRD-F02, CRD-F07 · **Actions:** CRD-P02, CRD-P04, CRD-P05, CRD-P06, CRD-P07, CRD-P08, CRD-P09, CRD-P45  
**Inputs:** 4 field(s) · **Validation:** Field constraints in source.  
**States:** Name not confirmed: 'Check how your name should appear. It can't be changed after signing without a new certificate.' Revoked: reason, date, 'Contest this'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: CRD-S01 / CRD-S07, CRD-S12, profile"]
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
 L -->|Success| M["Show source-defined result/state: Name not confirmed: 'Check how your name should appear. It can't be changed after signing without a new certificate.' Revoked: reason, date,"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): CRD-S07, CRD-S12"]
 H --> P["Back/cancel: CRD-S01"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to CRD-S02; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-CRD-S03 — CRD-S03: Add a credential

**Source:** [CRD-S03 specification](../screens/skills-assessment-credentials.md#crd-s03-add-a-credential)  
**Purpose:** Bring in proof from elsewhere and label it honestly  
**Access:** Signed-in person  
**Entry / exits:** CRD-S01 / CRD-S02  
**Route:** /credentials/new · **Features:** CRD-F01, CRD-F07 · **Actions:** CRD-P03, CRD-P46  
**Inputs:** 7 field(s) · **Validation:** Field constraints in source.  
**States:** Partly passed: 'The signature is valid, but we don't know this issuer.' In R1 to R3 only the uploaded kind is offered

```mermaid
flowchart TD
 A([Start]) --> B["Entry: CRD-S01 / CRD-S02"]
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
 L -->|Success| M["Show source-defined result/state: Partly passed: 'The signature is valid, but we don't know this issuer.' In R1 to R3 only the uploaded kind is offered"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): CRD-S02"]
 H --> P["Back/cancel: CRD-S01"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to CRD-S03; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-CRD-S04 — CRD-S04: Templates

**Source:** [CRD-S04 specification](../screens/skills-assessment-credentials.md#crd-s04-templates)  
**Purpose:** Define what a certificate or badge means  
**Access:** credentials.template.read, credentials.template.manage  
**Entry / exits:** Certificates / CRD-S05  
**Route:** /o/{orgHandle}/credentials/templates, /{templateId} · **Features:** CRD-F02 · **Actions:** CRD-P10, CRD-P11, CRD-P12, CRD-P13  
**Inputs:** 9 field(s) · **Validation:** Field constraints in source.  
**States:** Unverified organization: 'Verify your organization before you publish a template.' Empty: 'Say what people must do to earn it. That text appears on every certificate.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Certificates / CRD-S05"]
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
 L -->|Success| M["Show source-defined result/state: Unverified organization: 'Verify your organization before you publish a template.' Empty: 'Say what people must do to earn it. That text app"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): CRD-S05"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S05 — CRD-S05: Issue

**Source:** [CRD-S05 specification](../screens/skills-assessment-credentials.md#crd-s05-issue)  
**Purpose:** Issue by hand to one or many  
**Access:** credentials.credential.issue with step-up  
**Entry / exits:** CRD-S04 / CRD-S06  
**Route:** /o/{orgHandle}/credentials/issue · **Features:** CRD-F02 · **Actions:** CRD-P14  
**Inputs:** 5 field(s) · **Validation:** Field constraints in source.  
**States:** Partly refused: '95 issued, 5 need attention' with a download

```mermaid
flowchart TD
 A([Start]) --> B["Entry: CRD-S04 / CRD-S06"]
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
 L -->|Success| M["Show source-defined result/state: Partly refused: '95 issued, 5 need attention' with a download"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): CRD-S06"]
 H --> P["Back/cancel: CRD-S04"]
```

### FLOW-CRD-S06 — CRD-S06: Issued register

**Source:** [CRD-S06 specification](../screens/skills-assessment-credentials.md#crd-s06-issued-register)  
**Purpose:** Find, correct, suspend and revoke  
**Access:** credentials.credential.read; change credentials.credential.revoke  
**Entry / exits:** Certificates / CRD-S13  
**Route:** /o/{orgHandle}/credentials, /{credentialId} · **Features:** CRD-F06 · **Actions:** CRD-P15, CRD-P16, CRD-P17, CRD-P18, CRD-P19  
**Inputs:** 6 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Nothing issued yet.' Over 50: 'A second person must confirm this.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Certificates / CRD-S13"]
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
 L -->|Success| M["Show source-defined result/state: Empty: 'Nothing issued yet.' Over 50: 'A second person must confirm this.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): CRD-S13"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S07 — CRD-S07: Public check

**Source:** [CRD-S07 specification](../screens/skills-assessment-credentials.md#crd-s07-public-check)  
**Purpose:** Answer 'is this valid today?' to anyone  
**Access:** Public, not indexed  
**Entry / exits:** QR code, link, footer / CRD-S02 for the holder  
**Route:** /verify, /verify/{code} · **Features:** CRD-F03 · **Actions:** CRD-P21, CRD-P24; keys for outside checkers CRD-P22, CRD-P23  
**Inputs:** 0 field(s) · **Validation:** Code 26 letters or digits; spaces, hyphens and case ignored. Report text up to 1,000 characters  
**States:** Valid, 'Was valid until', 'On hold', 'Revoked on', 'Replaced', 'The holder has ended this link', 'We don't know this code. Check for typing mistakes.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: QR code, link, footer / CRD-S02 for the holder"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S07 — Public check"]
 H --> I["Action: CRD-P21, CRD-P24; keys for outside checkers CRD-P22, CRD-P23"]
 I --> L["Perform action; record actor, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Valid, 'Was valid until', 'On hold', 'Revoked on', 'Replaced', 'The holder has ended this link', 'We don't know this code. Check for typing "]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): CRD-S02"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S08 — CRD-S08: Ask for verification

**Source:** [CRD-S08 specification](../screens/skills-assessment-credentials.md#crd-s08-ask-for-verification)  
**Purpose:** Have a job or degree confirmed, and find another way if nobody answers  
**Access:** Signed-in person  
**Entry / exits:** Claim on the profile, CRD-S01 / CRD-S01, CRD-S12  
**Route:** /credentials/verify, /credentials/verify/{requestId} · **Features:** CRD-F04 · **Actions:** CRD-P25, CRD-P26, CRD-P27, CRD-P28  
**Inputs:** 6 field(s) · **Validation:** Field constraints in source.  
**States:** No reply: 'Example Ltd did not answer in 14 days. This happens often and says nothing about you. Others see only 'Not verified'.' with next steps. Changes: both versions and 'Use these dates' or 'Contest'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Claim on the profile, CRD-S01 / CRD-S01, CRD-S12"]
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
 L -->|Success| M["Show source-defined result/state: No reply: 'Example Ltd did not answer in 14 days. This happens often and says nothing about you. Others see only 'Not verified'.' with next "]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): CRD-S01, CRD-S12"]
 H --> P["Back/cancel: CRD-S01"]
```

### FLOW-CRD-S09 — CRD-S09: Verification inbox

**Source:** [CRD-S09 specification](../screens/skills-assessment-credentials.md#crd-s09-verification-inbox)  
**Purpose:** Answer claims quickly and only on facts  
**Access:** credentials.verification.respond  
**Entry / exits:** Notice, home / next request  
**Route:** /o/{orgHandle}/verifications · **Features:** CRD-F04 · **Actions:** CRD-P29, CRD-P30  
**Inputs:** 4 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'No requests. When someone names your organization on a job or degree, they can ask you to confirm it here.' Own claim: 'You can't answer a request about yourself'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notice, home / next request"]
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
 L -->|Success| M["Show source-defined result/state: Empty: 'No requests. When someone names your organization on a job or degree, they can ask you to confirm it here.' Own claim: 'You can't an"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S10 — CRD-S10: Answer by link

**Source:** [CRD-S10 specification](../screens/skills-assessment-credentials.md#crd-s10-answer-by-link)  
**Purpose:** Let an organization without an account answer  
**Access:** Holder of a single-use link  
**Entry / exits:** Email / thank-you page, organization sign-up  
**Route:** /verify/answer/{token} · **Features:** CRD-F04 · **Actions:** CRD-P31, CRD-P32  
**Inputs:** 2 field(s) · **Validation:** CRD-S09 fields plus the two below  
**States:** Ended: 'This link has been used or has ended. No action is needed.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Email / thank-you page, organization sign-up"]
 B --> C{Actor, role/capability, ownership, assignment and policy valid?}
 C -->|No| D["Deny safely; do not expose another person's evidence, answers or identity data"]
 C -->|Yes| E["Load current skill/evidence/assessment/credential state and permissions"]
 E --> F{Record and service available?}
 F -->|No| G["Loading/timeout/offline/provider error; preserve safe draft and offer retry/status check"]
 G -->|Retry/status| E
 F -->|Yes| H["CRD-S10 — Answer by link"]
 H --> I["Action: CRD-P31, CRD-P32"]
 I --> J{Field constraints, attempt rules and state preconditions pass?}
 J -->|No| K["Show source validation; preserve entries; no state advancement"]
 K --> H
 J -->|Yes| L["Perform action; record actor, decision, evidence provenance and permitted scope"]
 L -->|Success| M["Show source-defined result/state: Ended: 'This link has been used or has ended. No action is needed.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel to prior safe context"]
```

### FLOW-CRD-S11 — CRD-S11: Identity check

**Source:** [CRD-S11 specification](../screens/skills-assessment-credentials.md#crd-s11-identity-check)  
**Purpose:** Confirm a real person with the least data  
**Access:** Adults, own account  
**Entry / exits:** Mentor or seller set-up, ASM-S08, settings / provider, then back  
**Route:** /settings/account/identity · **Features:** CRD-F05 · **Actions:** CRD-P35, CRD-P36  
**Inputs:** 4 field(s) · **Validation:** Field constraints in source.  
**States:** Failed: 'The check could not be completed. This does not affect your account. Try again or ask for a manual check.' Waiting: 'Usually minutes, at most 2 working days for a manual check'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Mentor or seller set-up, ASM-S08, settings / provider, then back"]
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
 L -->|Success| M["Show source-defined result/state: Failed: 'The check could not be completed. This does not affect your account. Try again or ask for a manual check.' Waiting: 'Usually minute"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel: ASM-S08"]
 H --> Q{Attempt/review/identity/consent state still valid?}
 Q -->|No| R["Stop sensitive action; explain changed state; reload or use appeal/support route"]
 R -->|Resolved| S["Return to CRD-S11; reconcile current status before retry"]
 R -->|Not resolved| T([End / action blocked])
```

### FLOW-CRD-S12 — CRD-S12: Dispute

**Source:** [CRD-S12 specification](../screens/skills-assessment-credentials.md#crd-s12-dispute)  
**Purpose:** Contest a wrong credential, revocation or answer  
**Access:** The person concerned  
**Entry / exits:** CRD-S02, CRD-S08, SKL-S02 / same  
**Route:** /credentials/disputes/new, /credentials/disputes/{disputeId} · **Features:** CRD-F06 · **Actions:** CRD-P39, CRD-P40, CRD-P43  
**Inputs:** 3 field(s) · **Validation:** Field constraints in source.  
**States:** Sent: 'Example Institute has until 14 March. If they don't answer, we decide.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: CRD-S02, CRD-S08, SKL-S02 / same"]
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
 L -->|Success| M["Show source-defined result/state: Sent: 'Example Institute has until 14 March. If they don't answer, we decide.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel: CRD-S02, CRD-S08, SKL-S02"]
```

### FLOW-CRD-S13 — CRD-S13: Dispute handling

**Source:** [CRD-S13 specification](../screens/skills-assessment-credentials.md#crd-s13-dispute-handling)  
**Purpose:** Answer as issuer, or decide as platform  
**Access:** credentials.dispute.respond; staff credentials.dispute.decide  
**Entry / exits:** Notice, CRD-S06 / CRD-S06  
**Route:** /o/{orgHandle}/credentials/disputes/{disputeId}; staff /cases/{caseId} · **Features:** CRD-F06 · **Actions:** CRD-P41, CRD-P42, CRD-P44  
**Inputs:** 3 field(s) · **Validation:** Field constraints in source.  
**States:** Late: 'The platform is deciding this now.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Notice, CRD-S06 / CRD-S06"]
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
 L -->|Success| M["Show source-defined result/state: Late: 'The platform is deciding this now.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Next screen(s): CRD-S06"]
 H --> P["Back/cancel: CRD-S06"]
```

### FLOW-CRD-S14 — CRD-S14: Verification desk

**Source:** [CRD-S14 specification](../screens/skills-assessment-credentials.md#crd-s14-verification-desk)  
**Purpose:** Check contacts, documents and identity exceptions  
**Access:** credentials.verification.review, credentials.identity_check.review; keys credentials.signing_key.rotate  
**Entry / exits:** Console home / next item  
**Route:** Staff host /verifications/claims, /verifications/identity; keys at /config/issuer-keys · **Features:** CRD-F04, CRD-F05, CRD-F06 · **Actions:** CRD-P33, CRD-P34, CRD-P38, CRD-P47  
**Inputs:** 3 field(s) · **Validation:** Field constraints in source.  
**States:** Empty: 'Nothing to check.'

```mermaid
flowchart TD
 A([Start]) --> B["Entry: Console home / next item"]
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
 L -->|Success| M["Show source-defined result/state: Empty: 'Nothing to check.'"]
 L -->|Failure/conflict/timeout| N["Show failure accurately; do not invent a result, grade, credential or verification"]
 M --> O["Destination not explicit; mark OPEN or return to parent"]
 H --> P["Back/cancel to prior safe context"]
```

## Batch notes

- 46/46 first-class SKL/ASM/CRD screens have DRAFT diagrams.
- Evidence provenance, skill taxonomy, assessment attempts, integrity case, accommodations, grader/appeal independence and credential authenticity/revocation are different state domains; they must not be collapsed into one “verified” state.
- Timed assessment interruption, disconnection, accommodation changes, proctoring, manual review, result release and appeal windows require detailed state-transition specifications and explicit governing rules.
- Third-party credential issuer/assessment provider callbacks remain external destinations only where identified in the domain integrations.

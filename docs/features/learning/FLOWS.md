# Screen Flows — Learning (LRN)

**Status:** DRAFT · 39 source-derived first-pass diagrams · documentation-only.  
**Authority:** [Canonical learning screens](SCREENS.md), [learning feature specification](SPEC.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Information Architecture](../../03-experience/INFORMATION_ARCHITECTURE.md).  
**Validation:** Drafts only. Course authoring, learner assessment, grading, peer review, cohort/session, publication and payout have important state/approval dependencies; those are not validated by a navigation chart.

## Module map

### LRN

```mermaid
flowchart TD
 LRN_S01["LRN-S01 Course catalogue"]
 LRN_S02["LRN-S02 Compare courses"]
 LRN_S03["LRN-S03 Course page"]
 LRN_S04["LRN-S04 Enrol"]
 LRN_S05["LRN-S05 My learning"]
 LRN_S06["LRN-S06 Lesson player"]
 LRN_S07["LRN-S07 Quiz and test in a course"]
 LRN_S08["LRN-S08 Assignment"]
 LRN_S09["LRN-S09 Peer review"]
 LRN_S10["LRN-S10 Guided project"]
 LRN_S11["LRN-S11 Learning path"]
 LRN_S13["LRN-S13 Cohort"]
 LRN_S15["LRN-S15 Live session"]
 LRN_S17["LRN-S17 Course questions"]
 LRN_S18["LRN-S18 My notes"]
 LRN_S29["LRN-S29 Write a course review"]
 LRN_S30["LRN-S30 Completion and certificate"]
 LRN_S31["LRN-S31 My progress"]
 LRN_S34["LRN-S34 My academic record"]
 LRN_S37["LRN-S37 Practice"]
 LRN_S38["LRN-S38 Financial aid"]
 LRN_S27["LRN-S27 Teaching home"]
 LRN_S19["LRN-S19 Courses"]
 LRN_S20["LRN-S20 Course editor"]
 LRN_S21["LRN-S21 Lesson editor"]
 LRN_S22["LRN-S22 Preview, submit and publish"]
 LRN_S23["LRN-S23 Authors and shares"]
 LRN_S12["LRN-S12 Path builder"]
 LRN_S14["LRN-S14 Cohort management"]
 LRN_S16["LRN-S16 Session setup and attendance"]
 LRN_S28["LRN-S28 Grading"]
 LRN_S32["LRN-S32 Course figures and support"]
 LRN_S26["LRN-S26 Instructor page"]
 LRN_S24["LRN-S24 Course review queue"]
 LRN_S25["LRN-S25 Course review"]
 LRN_S33["LRN-S33 Academic programme"]
 LRN_S35["LRN-S35 Import and export"]
 LRN_S36["LRN-S36 Learning tools"]
 LRN_S39["LRN-S39 Aid management"]
 LRN_S01 --> LRN_S02
 LRN_S01 --> LRN_S03
 LRN_S01 --> LRN_S11
 LRN_S02 --> LRN_S03
 LRN_S03 --> LRN_S04
 LRN_S03 --> LRN_S06
 LRN_S03 --> LRN_S26
 LRN_S03 --> LRN_S38
 LRN_S04 --> LRN_S06
 LRN_S05 --> LRN_S06
 LRN_S05 --> LRN_S13
 LRN_S05 --> LRN_S30
 LRN_S05 --> LRN_S31
 LRN_S05 --> LRN_S34
 LRN_S05 --> LRN_S37
 LRN_S06 --> LRN_S07
 LRN_S06 --> LRN_S08
 LRN_S06 --> LRN_S10
 LRN_S06 --> LRN_S17
 LRN_S06 --> LRN_S30
 LRN_S08 --> LRN_S09
 LRN_S10 --> LRN_S30
 LRN_S11 --> LRN_S03
 LRN_S11 --> LRN_S06
 LRN_S13 --> LRN_S06
 LRN_S13 --> LRN_S15
 LRN_S29 --> LRN_S03
 LRN_S30 --> LRN_S29
 LRN_S31 --> LRN_S06
 LRN_S38 --> LRN_S05
 LRN_S27 --> LRN_S28
 LRN_S27 --> LRN_S17
 LRN_S27 --> LRN_S19
 LRN_S27 --> LRN_S32
 LRN_S19 --> LRN_S20
 LRN_S19 --> LRN_S12
 LRN_S19 --> LRN_S14
 LRN_S19 --> LRN_S32
 LRN_S19 --> LRN_S35
 LRN_S20 --> LRN_S21
 LRN_S20 --> LRN_S22
 LRN_S20 --> LRN_S23
 LRN_S21 --> LRN_S22
 LRN_S22 --> LRN_S06
 LRN_S22 --> LRN_S20
 LRN_S23 --> LRN_S20
 LRN_S12 --> LRN_S11
 LRN_S14 --> LRN_S16
 LRN_S14 --> LRN_S32
 LRN_S16 --> LRN_S15
 LRN_S32 --> LRN_S20
 LRN_S26 --> LRN_S03
 LRN_S24 --> LRN_S25
 LRN_S33 --> LRN_S14
 LRN_S35 --> LRN_S20
 LRN_S36 --> LRN_S21
```

## Individual screen flows

### FLOW-LRN-S01 — LRN-S01: Course catalogue

**Source:** [LRN-S01 screen specification](SCREENS.md#lrn-s01-course-catalogue)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Learn, Courses and paths; PLT-S04, CAR-S03"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S01 — Course catalogue"]
 H --> I["Action surface: Search and filter LRN-P01; add to comparison; save the search (PLT-F03)"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Run conceptual action; enforce assignment, review and separation rules"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S02, LRN-S03, LRN-S11"]
 H --> P["Back/cancel to previous safe context"]
```

### FLOW-LRN-S02 — LRN-S02: Compare courses

**Source:** [LRN-S02 screen specification](SCREENS.md#lrn-s02-compare-courses)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S01"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S02 — Compare courses"]
 H --> I["Action surface: Remove a course; open it; LRN-P01"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Run conceptual action; enforce assignment, review and separation rules"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S03"]
 H --> P["Back/cancel: LRN-S01"]
```

### FLOW-LRN-S03 — LRN-S03: Course page

**Source:** [LRN-S03 screen specification](SCREENS.md#lrn-s03-course-page)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S01, search, plan"]
 B --> C{"Is it true that the course is public or the viewer is an organization member?"}
 C -->|No| D["Show not found or unavailable; disclose nothing"]
 C -->|Yes| E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S03 — Course page"]
 H --> I["Action surface: Enrol or Continue LRN-P06; play a sample LRN-P02; reviews LRN-P03; report (PAT-26); add to plan (CAR)"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Run conceptual action; enforce assignment, review and separation rules"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S04, LRN-S06, LRN-S26, LRN-S38, LRN-S29, MSG-S02, ORG-S16"]
 H --> P["Back/cancel: LRN-S01"]
```

### FLOW-LRN-S04 — LRN-S04: Enrol

**Source:** [LRN-S04 screen specification](SCREENS.md#lrn-s04-enrol)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S03"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S04 — Enrol"]
 H --> I["Action surface: 'Start course', 'Go to payment' LRN-P06"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S06, or PAY-S02 checkout"]
 H --> P["Back/cancel: LRN-S03"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S04; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S05 — LRN-S05: My learning

**Source:** [LRN-S05 screen specification](SCREENS.md#lrn-s05-my-learning)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Learn, My learning; PLT-S03"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S05 — My learning"]
 H --> I["Action surface: LRN-P07, LRN-P28, LRN-P19; leave a course LRN-P09 with PAT-10; take or keep a version LRN-P10 after the list of differences"]
 I --> L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S06, LRN-S13, LRN-S30, LRN-S31, LRN-S34, LRN-S37, LRN-S08, LRN-S09, LRN-S18"]
 H --> P["Back/cancel to previous safe context"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S05; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S06 — LRN-S06: Lesson player

**Source:** [LRN-S06 screen specification](SCREENS.md#lrn-s06-lesson-player)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S05, LRN-S03"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S06 — Lesson player"]
 H --> I["Action surface: Load LRN-P11; progress LRN-P12; confirm LRN-P13; launch LRN-P14; note LRN-P49; ask LRN-P45"]
 I --> L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): [next] next lesson, LRN-S07, LRN-S08, LRN-S10, LRN-S17, LRN-S30, ASM-S04, LRN-S18, PLT-S09, PLT-S13; [external] an outside tool launched inside the player (INT-52)"]
 H --> P["Back/cancel: LRN-S05, LRN-S03"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S06; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S07 — LRN-S07: Quiz and test in a course

**Source:** [LRN-S07 screen specification](SCREENS.md#lrn-s07-quiz-and-test-in-a-course)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S06"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S07 — Quiz and test in a course"]
 H --> I["Action surface: Start LRN-P14; answers through ASM; ask for one more attempt LRN-P45 with audience staff"]
 I --> L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): ASM-S09 for a graded attempt; LRN-S06 for the next lesson"]
 H --> P["Back/cancel: LRN-S06"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S07; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S08 — LRN-S08: Assignment

**Source:** [LRN-S08 screen specification](SCREENS.md#lrn-s08-assignment)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S06, LRN-S05"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S08 — Assignment"]
 H --> I["Action surface: Load LRN-P15; autosave LRN-P16; submit LRN-P17 (PAT-10); requests LRN-P18; rate a review LRN-P20"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S09"]
 H --> P["Back/cancel: LRN-S06, LRN-S05"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S08; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S09 — LRN-S09: Peer review

**Source:** [LRN-S09 screen specification](SCREENS.md#lrn-s09-peer-review)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S05, LRN-S08"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S09 — Peer review"]
 H --> I["Action surface: LRN-P19, LRN-P20; 'I know whose work this is', 'I cannot open it', report (PAT-26)"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): [next] next review, or LRN-S05 when none waits"]
 H --> P["Back/cancel: LRN-S05, LRN-S08"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S09; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S10 — LRN-S10: Guided project

**Source:** [LRN-S10 screen specification](SCREENS.md#lrn-s10-guided-project)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S06"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S10 — Guided project"]
 H --> I["Action surface: Save and check LRN-P25; complete LRN-P26"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S30, portfolio draft (PRJ)"]
 H --> P["Back/cancel: LRN-S06"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S10; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S11 — LRN-S11: Learning path

**Source:** [LRN-S11 screen specification](SCREENS.md#lrn-s11-learning-path)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S01, plan"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S11 — Learning path"]
 H --> I["Action surface: LRN-P05, LRN-P27, LRN-P28; ask for an exemption LRN-P29"]
 I --> NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Run conceptual action; enforce assignment, review and separation rules"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S03, LRN-S06"]
 H --> P["Back/cancel: LRN-S01"]
```

### FLOW-LRN-S13 — LRN-S13: Cohort

**Source:** [LRN-S13 screen specification](SCREENS.md#lrn-s13-cohort)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S05"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S13 — Cohort"]
 H --> I["Action surface: LRN-P36; own choice LRN-P37"]
 I --> L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S06, LRN-S15, community space (COM)"]
 H --> P["Back/cancel: LRN-S05"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S13; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S15 — LRN-S15: Live session

**Source:** [LRN-S15 screen specification](SCREENS.md#lrn-s15-live-session)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S13, PLT-S19, PLT-S01 reminder"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S15 — Live session"]
 H --> I["Action surface: Join LRN-P41; ask for a correction (private question, LRN-P45)"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): PLT-S21 room; recording in PLT-S09"]
 H --> P["Back/cancel: LRN-S13"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S15; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S17 — LRN-S17: Course questions

**Source:** [LRN-S17 screen specification](SCREENS.md#lrn-s17-course-questions)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S06, LRN-S27"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S17 — Course questions"]
 H --> I["Action surface: LRN-P44, LRN-P45, LRN-P46, LRN-P47; report (PAT-26)"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S06 at the lesson minute"]
 H --> P["Back/cancel: LRN-S06, LRN-S27"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S17; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S18 — LRN-S18: My notes

**Source:** [LRN-S18 screen specification](SCREENS.md#lrn-s18-my-notes)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S05, LRN-S06"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S18 — My notes"]
 H --> I["Action surface: LRN-P48, LRN-P49, LRN-P50 with PAT-09; LRN-P91"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S06 at the lesson minute"]
 H --> P["Back/cancel: LRN-S05, LRN-S06"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S18; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S29 — LRN-S29: Write a course review

**Source:** [LRN-S29 screen specification](SCREENS.md#lrn-s29-write-a-course-review)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S30, LRN-S03"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S29 — Write a course review"]
 H --> I["Action surface: LRN-P70, LRN-P71"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S03"]
 H --> P["Back/cancel: LRN-S30, LRN-S03"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S29; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S30 — LRN-S30: Completion and certificate

**Source:** [LRN-S30 screen specification](SCREENS.md#lrn-s30-completion-and-certificate)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S06, LRN-S05"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S30 — Completion and certificate"]
 H --> I["Action surface: LRN-P08, LRN-P73"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): credential (CRD), LRN-S29, profile"]
 H --> P["Back/cancel: LRN-S06, LRN-S05"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S30; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S31 — LRN-S31: My progress

**Source:** [LRN-S31 screen specification](SCREENS.md#lrn-s31-my-progress)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S05, suggestion message"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S31 — My progress"]
 H --> I["Action surface: LRN-P74, LRN-P77"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S06"]
 H --> P["Back/cancel: LRN-S05"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S31; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S34 — LRN-S34: My academic record

**Source:** [LRN-S34 screen specification](SCREENS.md#lrn-s34-my-academic-record)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S05"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S34 — My academic record"]
 H --> I["Action surface: LRN-P83; transcript and error report LRN-P84"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): CRD-S02 when the transcript is issued; [stay] request and error-report states on this screen"]
 H --> P["Back/cancel: LRN-S05"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S34; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S37 — LRN-S37: Practice

**Source:** [LRN-S37 screen specification](SCREENS.md#lrn-s37-practice)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S05, PLT-S01 reminder"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S37 — Practice"]
 H --> I["Action surface: LRN-P90, LRN-P91, LRN-P77"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S06 at the lesson"]
 H --> P["Back/cancel: LRN-S05"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S37; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S38 — LRN-S38: Financial aid

**Source:** [LRN-S38 screen specification](SCREENS.md#lrn-s38-financial-aid)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S03"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S38 — Financial aid"]
 H --> I["Action surface: LRN-P92, LRN-P93, LRN-P94"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Run conceptual action; enforce assignment, review and separation rules"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S05"]
 H --> P["Back/cancel: LRN-S03"]
```

### FLOW-LRN-S27 — LRN-S27: Teaching home

**Source:** [LRN-S27 screen specification](SCREENS.md#lrn-s27-teaching-home)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): IDN-S09 context switch"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S27 — Teaching home"]
 H --> I["Action surface: LRN-P51, LRN-P21, LRN-P44; announcement LRN-P78"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S28, LRN-S17, LRN-S19, LRN-S32, LRN-S16"]
 H --> P["Back/cancel to previous safe context"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S27; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S19 — LRN-S19: Courses

**Source:** [LRN-S19 screen specification](SCREENS.md#lrn-s19-courses)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S27"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S19 — Courses"]
 H --> I["Action surface: New LRN-P52; new version LRN-P60; pause or withdraw LRN-P65 (PAT-08, says what learners keep)"]
 I --> L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S20, LRN-S12, LRN-S14, LRN-S32, LRN-S35, LRN-S39"]
 H --> P["Back/cancel: LRN-S27"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S19; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S20 — LRN-S20: Course editor

**Source:** [LRN-S20 screen specification](SCREENS.md#lrn-s20-course-editor)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S19"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S20 — Course editor"]
 H --> I["Action surface: LRN-P53, LRN-P54, LRN-P55, LRN-P56, LRN-P58; check LRN-P61"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S21, LRN-S22, LRN-S23, ASM-S06"]
 H --> P["Back/cancel: LRN-S19"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S20; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S21 — LRN-S21: Lesson editor

**Source:** [LRN-S21 screen specification](SCREENS.md#lrn-s21-lesson-editor)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S20"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S21 — Lesson editor"]
 H --> I["Action surface: LRN-P57, LRN-P59; new questions open the ASM builder"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S22"]
 H --> P["Back/cancel: LRN-S20"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S21; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S22 — LRN-S22: Preview, submit and publish

**Source:** [LRN-S22 screen specification](SCREENS.md#lrn-s22-preview-submit-and-publish)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S20"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S22 — Preview, submit and publish"]
 H --> I["Action surface: LRN-P61, LRN-P62; appeal LRN-P109"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S06 in preview, LRN-S20 at the problem"]
 H --> P["Back/cancel: LRN-S20"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S22; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S23 — LRN-S23: Authors and shares

**Source:** [LRN-S23 screen specification](SCREENS.md#lrn-s23-authors-and-shares)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S20, invitation"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S23 — Authors and shares"]
 H --> I["Action surface: LRN-P63, LRN-P64"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S20"]
 H --> P["Back/cancel: LRN-S20"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S23; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S12 — LRN-S12: Path builder

**Source:** [LRN-S12 screen specification](SCREENS.md#lrn-s12-path-builder)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S19"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S12 — Path builder"]
 H --> I["Action surface: LRN-P30, LRN-P31, LRN-P32, LRN-P29 (decide)"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S11 preview"]
 H --> P["Back/cancel: LRN-S19"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S12; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S14 — LRN-S14: Cohort management

**Source:** [LRN-S14 screen specification](SCREENS.md#lrn-s14-cohort-management)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S19"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S14 — Cohort management"]
 H --> I["Action surface: LRN-P33, LRN-P34, LRN-P35, LRN-P37"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S16, LRN-S32"]
 H --> P["Back/cancel: LRN-S19"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S14; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S16 — LRN-S16: Session setup and attendance

**Source:** [LRN-S16 screen specification](SCREENS.md#lrn-s16-session-setup-and-attendance)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S14, LRN-S27"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S16 — Session setup and attendance"]
 H --> I["Action surface: LRN-P38, LRN-P39, LRN-P40, LRN-P42, LRN-P43"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S15"]
 H --> P["Back/cancel: LRN-S14, LRN-S27"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S16; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S28 — LRN-S28: Grading

**Source:** [LRN-S28 screen specification](SCREENS.md#lrn-s28-grading)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S27"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S28 — Grading"]
 H --> I["Action surface: LRN-P21, LRN-P22, LRN-P23, LRN-P24; keys for next and levels"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): [next] next submission, or LRN-S27 when none waits"]
 H --> P["Back/cancel: LRN-S27"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S28; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S32 — LRN-S32: Course figures and support

**Source:** [LRN-S32 screen specification](SCREENS.md#lrn-s32-course-figures-and-support)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S19, LRN-S27"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S32 — Course figures and support"]
 H --> I["Action surface: LRN-P75, LRN-P76, LRN-P78, LRN-P72"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S20, message"]
 H --> P["Back/cancel: LRN-S19, LRN-S27"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S32; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S26 — LRN-S26: Instructor page

**Source:** [LRN-S26 screen specification](SCREENS.md#lrn-s26-instructor-page)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S03"]
 B --> E["Load public content; sign-in required only for protected actions"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S26 — Instructor page"]
 H --> I["Action surface: LRN-P04, LRN-P69"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| NEED{"Does this action need sign-in, a permission or a link the viewer lacks?"}
 NEED -->|No| L["Run conceptual action; enforce assignment, review and separation rules"]
 NEED -->|Sign-in needed| SIGNIN["Sign in (IDN-S03), return to the same place and continue"]
 SIGNIN --> NEED
 NEED -->|Not permitted| NOTALLOWED["Refuse without disclosing protected data"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S03, profile (PRO)"]
 H --> P["Back/cancel: LRN-S03"]
```

### FLOW-LRN-S24 — LRN-S24: Course review queue

**Source:** [LRN-S24 screen specification](SCREENS.md#lrn-s24-course-review-queue)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): TRS-S21"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S24 — Course review queue"]
 H --> I["Action surface: LRN-P66, LRN-P67"]
 I --> L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S25"]
 H --> P["Back/cancel to previous safe context"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S24; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S25 — LRN-S25: Course review

**Source:** [LRN-S25 screen specification](SCREENS.md#lrn-s25-course-review)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S24"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S25 — Course review"]
 H --> I["Action surface: Save LRN-P67; decide LRN-P68; appeal LRN-P110"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): [next] next review in LRN-S24; LRN-S22 shows the decision to the authors"]
 H --> P["Back/cancel: LRN-S24"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S25; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S33 — LRN-S33: Academic programme

**Source:** [LRN-S33 screen specification](SCREENS.md#lrn-s33-academic-programme)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): [rail] Learning, Programmes; ORG-S12"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S33 — Academic programme"]
 H --> I["Action surface: LRN-P79, LRN-P80, LRN-P81, LRN-P82, LRN-P83"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S14, ORG-S13"]
 H --> P["Back/cancel to previous safe context"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S33; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S35 — LRN-S35: Import and export

**Source:** [LRN-S35 screen specification](SCREENS.md#lrn-s35-import-and-export)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S19"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S35 — Import and export"]
 H --> I["Action surface: LRN-P85"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S20"]
 H --> P["Back/cancel: LRN-S19"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S35; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S36 — LRN-S36: Learning tools

**Source:** [LRN-S36 screen specification](SCREENS.md#lrn-s36-learning-tools)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): ORG-S07, PLT-S15"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S36 — Learning tools"]
 H --> I["Action surface: LRN-P86, LRN-P87"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): LRN-S21"]
 H --> P["Back/cancel to previous safe context"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S36; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

### FLOW-LRN-S39 — LRN-S39: Aid management

**Source:** [LRN-S39 screen specification](SCREENS.md#lrn-s39-aid-management)

```mermaid
flowchart TD
 A([Start]) --> B["Entry (screen inventory): LRN-S19"]
 B --> C{Correct identity, capability, organization/course scope and assignment?}
 C -->|No| D["Deny safely; identify required access route without disclosing protected learner/course data"]
 C -->|Yes| E["Load current course, learner, cohort, assessment or review state"]
 E --> F{Required data/service ready?}
 F -->|No| G["Loading/timeout/offline/service error; preserve safe progress and retry or resume"]
 G -->|Retry/resume| E
 F -->|Yes| H["LRN-S39 — Aid management"]
 H --> I["Action surface: LRN-P95, LRN-P96, LRN-P97, LRN-P98"]
 I --> J{Field constraints and business prerequisites pass?}
 J -->|No| K["Show source field errors; preserve entered content"]
 K --> H
 J -->|Yes| L["Run conceptual action; enforce assignment, review and separation rules"]
 L -->|Success| M["Success: show the confirmed result of this action"]
 L -->|Failure/conflict| N["Show failure honestly; no false publish/grade/payment; safe retry or inspect status"]
 M --> O["Next, depending on the action (screen inventory): [stay] decision recorded on this screen; LRN-S38 shows the answer to the applicant"]
 H --> P["Back/cancel: LRN-S19"]
 H --> Q{User session, assignment and object state still valid?}
 Q -->|No| R["Re-authenticate or reload current state; do not resubmit a stale action"]
 R -->|Success| S["Return to LRN-S39; reconcile unsent work before continuing"]
 R -->|Failure| T([End / access ended])
```

## Batch notes

- 39/39 first-class learning screens have DRAFT diagrams.
- Learning covers multiple actor classes: learner, instructor, content author, faculty, organization learning administrator, staff content reviewer and finance roles. The access control source remains authoritative; a screen's audience label is not a grant.
- Grading, peer review, assessment integrity, appeals, publishing/review, academic records, finance aid and payout require entity-specific state diagrams and separate-of-duties validation.
- Any timed assessment, proctoring, live session or external learning-tool interaction requires source-specific timeout, interruption, identity and recovery contracts; gaps remain OPEN where not present in canonical docs.

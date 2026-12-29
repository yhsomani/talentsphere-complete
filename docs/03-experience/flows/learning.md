# Screen Flows — Learning (LRN)

**Status:** DRAFT · 39 source-derived first-pass diagrams · documentation-only.  
**Authority:** [Canonical learning screens](../screens/learning.md), [learning feature specification](../../01-product/features/learning.md), [Access Control](../../02-architecture/ACCESS_CONTROL.md), [Information Architecture](../INFORMATION_ARCHITECTURE.md).  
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

**Source:** [LRN-S01 screen specification](../screens/learning.md#lrn-s01-course-catalogue)  
**Purpose:** Find a course or path by skill and honest facts  
**Access:** Learner, visitor; PUB  
**Entry / exits:** [rail] Learn, Courses and paths; PLT-S04, CAR-S03 / LRN-S02, LRN-S03, LRN-S11  
**Route:** /courses, paths under /paths · **Features:** LRN-F01, LRN-F07 · **Actions:** Search and filter LRN-P01; add to comparison; save the search (PLT-F03)  
**Inputs:** 0 field(s) · **Validation:** Search up to 100 characters; fifth course: 'You can compare up to 4 courses'  
**States:** Empty: 'No course matches all your filters. Without 'Hindi captions' there are 6.' Search down: list by skill with 'Search is not available now. You can browse by skill.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'No course matches all your filters. Without 'Hindi captions' there are 6.' Search down: list by skill with 'Search is not available now. You can browse by skill.'"]
```

### FLOW-LRN-S02 — LRN-S02: Compare courses

**Source:** [LRN-S02 screen specification](../screens/learning.md#lrn-s02-compare-courses)  
**Purpose:** Choose between 2 to 4 courses on equal facts  
**Access:** Learner; PUB  
**Entry / exits:** LRN-S01 / LRN-S03  
**Route:** /courses?compare={id},{id} · **Features:** LRN-F01 · **Actions:** Remove a course; open it; LRN-P01  
**Inputs:** 0 field(s) · **Validation:** At least 2  
**States:** One left: 'Add another course to compare.' with 'Back to courses'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: One left: 'Add another course to compare.' with 'Back to courses'"]
```

### FLOW-LRN-S03 — LRN-S03: Course page

**Source:** [LRN-S03 screen specification](../screens/learning.md#lrn-s03-course-page)  
**Purpose:** Judge a course and start it  
**Access:** Everyone; PUB, members for organization courses  
**Entry / exits:** LRN-S01, search, plan / LRN-S04, LRN-S06, LRN-S26, LRN-S38, LRN-S29, MSG-S02, ORG-S16  
**Route:** /courses/{courseId}/{slug} · **Features:** LRN-F01, LRN-F02, LRN-F14 · **Actions:** Enrol or Continue LRN-P06; play a sample LRN-P02; reviews LRN-P03; report (PAT-26); add to plan (CAR)  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Reviews empty: 'No reviews yet. Learners can write one after a quarter of the course.' Paused: 'This course is not taking new learners now.' Withdrawn: 'This course is no longer offered' with similar courses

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Reviews empty: 'No reviews yet. Learners can write one after a quarter of the course.' Paused: 'This course is not taking new learners now.' Withdrawn: 'This course is no longer offered' with similar courses"]
```

### FLOW-LRN-S04 — LRN-S04: Enrol

**Source:** [LRN-S04 screen specification](../screens/learning.md#lrn-s04-enrol)  
**Purpose:** Confirm what the person will get, then enrol or pay  
**Access:** Learner; USR  
**Entry / exits:** LRN-S03 / LRN-S06, or PAY-S02 checkout  
**Route:** /courses/{courseId}/{slug}/enrol · **Features:** LRN-F02 · **Actions:** 'Start course', 'Go to payment' LRN-P06  
**Inputs:** 2 field(s) · **Validation:** A cohort must have places  
**States:** Payment pending: 'Payment received, opening your course', refreshed by the live stream. Full: 'This cohort is full. The next one starts on 3 May.' Under 18 and paid: 'Ask your guardian'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Payment pending: 'Payment received, opening your course', refreshed by the live stream. Full: 'This cohort is full. The next one starts on 3 May.' Under 18 and paid: 'Ask your guardian'"]
```

### FLOW-LRN-S05 — LRN-S05: My learning

**Source:** [LRN-S05 screen specification](../screens/learning.md#lrn-s05-my-learning)  
**Purpose:** Continue, and see what is due  
**Access:** Learner; USR  
**Entry / exits:** [rail] Learn, My learning; PLT-S03 / LRN-S06, LRN-S13, LRN-S30, LRN-S31, LRN-S34, LRN-S37, LRN-S08, LRN-S09, LRN-S18  
**Route:** /learn · **Features:** LRN-F02, LRN-F16, LRN-F07 · **Actions:** LRN-P07, LRN-P28, LRN-P19; leave a course LRN-P09 with PAT-10; take or keep a version LRN-P10 after the list of differences  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Courses you start appear here. Pick a skill you want to show, and we list courses that end in proof.' with 'Find a course'. Ended access: 'Access ended on 4 June. Your notes and results are still here.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Courses you start appear here. Pick a skill you want to show, and we list courses that end in proof.' with 'Find a course'. Ended access: 'Access ended on 4 June. Your notes and results are still here.'"]
```

### FLOW-LRN-S06 — LRN-S06: Lesson player

**Source:** [LRN-S06 screen specification](../screens/learning.md#lrn-s06-lesson-player)  
**Purpose:** Learn, on any device and connection  
**Access:** Learner with open access; staff in preview  
**Entry / exits:** LRN-S05, LRN-S03 / [next] next lesson, LRN-S07, LRN-S08, LRN-S10, LRN-S17, LRN-S30, ASM-S04, LRN-S18, PLT-S09, PLT-S13; [external] an outside tool launched inside the player (INT-52)  
**Route:** /learn/{enrolmentId}/lessons/{lessonId} · **Features:** LRN-F03, LRN-F10 · **Actions:** Load LRN-P11; progress LRN-P12; confirm LRN-P13; launch LRN-P14; note LRN-P49; ask LRN-P45  
**Inputs:** 0 field(s) · **Validation:** 'I have read this' is active after the time floor, with the remaining time shown  
**States:** Media preparing: 'This video is still being prepared. You can read the transcript.' Offline: 'Offline. Your progress is kept on this device and sent later.' Tool failed: 'The tool did not answer. Try again.' Access ended: LRN-S05 text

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Media preparing: 'This video is still being prepared. You can read the transcript.' Offline: 'Offline. Your progress is kept on this device and sent later.' Tool failed: 'The tool did not answer. Try again.' Access ended: LRN-S05 text"]
```

### FLOW-LRN-S07 — LRN-S07: Quiz and test in a course

**Source:** [LRN-S07 screen specification](../screens/learning.md#lrn-s07-quiz-and-test-in-a-course)  
**Purpose:** Check understanding, or be graded, with rules known first  
**Access:** Learner  
**Entry / exits:** LRN-S06 / ASM-S09 for a graded attempt; LRN-S06 for the next lesson  
**Route:** /learn/{enrolmentId}/lessons/{lessonId} with type quiz or test · **Features:** LRN-F04 · **Actions:** Start LRN-P14; answers through ASM; ask for one more attempt LRN-P45 with audience staff  
**Inputs:** 0 field(s) · **Validation:** By ASM  
**States:** Waiting time: 'You can try again today at 16:40.' Start failed: 'The test cannot start now. Your attempt was not used.' Written answers: 'A person will grade 2 answers. You will hear by 14 May.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Waiting time: 'You can try again today at 16:40.' Start failed: 'The test cannot start now. Your attempt was not used.' Written answers: 'A person will grade 2 answers. You will hear by 14 May.'"]
```

### FLOW-LRN-S08 — LRN-S08: Assignment

**Source:** [LRN-S08 screen specification](../screens/learning.md#lrn-s08-assignment)  
**Purpose:** Do, submit and learn from graded work  
**Access:** Learner; learning.submission.create  
**Entry / exits:** LRN-S06, LRN-S05 / LRN-S09  
**Route:** /learn/{enrolmentId}/lessons/{lessonId} with type assignment · **Features:** LRN-F05 · **Actions:** Load LRN-P15; autosave LRN-P16; submit LRN-P17 (PAT-10); requests LRN-P18; rate a review LRN-P20  
**Inputs:** 8 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Receipt: 'Submitted on 10 February at 18:20. 10 points are deducted because it was late.' Closed: 'Closed on 12 March. You can ask for an extension.' Waiting for a grader: the date by which the grade is due; a capstone past it shows 'Another grader now has your work.' Ungraded: 'Nobody graded this in time. It counts as done, without points, and your other work decides the score.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Receipt: 'Submitted on 10 February at 18:20. 10 points are deducted because it was late.' Closed: 'Closed on 12 March. You can ask for an extension.' Waiting for a grader: the date by which the grade is due; a capstone past it shows 'Another grader now has your work.' Ungraded: 'Nobody graded this in time. It counts as done, without points, and your other work decides the score.'"]
```

### FLOW-LRN-S09 — LRN-S09: Peer review

**Source:** [LRN-S09 screen specification](../screens/learning.md#lrn-s09-peer-review)  
**Purpose:** Judge another learner's work fairly and usefully  
**Access:** Assigned reviewer; learning.peer_review.create  
**Entry / exits:** LRN-S05, LRN-S08 / [next] next review, or LRN-S05 when none waits  
**Route:** /learn/{enrolmentId}/reviews/{reviewId} · **Features:** LRN-F05 · **Actions:** LRN-P19, LRN-P20; 'I know whose work this is', 'I cannot open it', report (PAT-26)  
**Inputs:** 3 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** None: 'No reviews are waiting. We will tell you when one arrives.' Taken over: 'This review was given to someone else because its date passed.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: None: 'No reviews are waiting. We will tell you when one arrives.' Taken over: 'This review was given to someone else because its date passed.'"]
```

### FLOW-LRN-S10 — LRN-S10: Guided project

**Source:** [LRN-S10 screen specification](../screens/learning.md#lrn-s10-guided-project)  
**Purpose:** Build something real, step by step  
**Access:** Learner  
**Entry / exits:** LRN-S06 / LRN-S30, portfolio draft (PRJ)  
**Route:** /learn/{enrolmentId}/lessons/{lessonId} with type project · **Features:** LRN-F06 · **Actions:** Save and check LRN-P25; complete LRN-P26  
**Inputs:** 4 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Finished: 'Project finished. A private draft is in your portfolio. Nobody sees it until you publish it.' Check failed to run: 'We could not check this step. You can continue.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Finished: 'Project finished. A private draft is in your portfolio. Nobody sees it until you publish it.' Check failed to run: 'We could not check this step. You can continue.'"]
```

### FLOW-LRN-S11 — LRN-S11: Learning path

**Source:** [LRN-S11 screen specification](../screens/learning.md#lrn-s11-learning-path)  
**Purpose:** See the whole route, then follow it  
**Access:** PUB; own route USR  
**Entry / exits:** LRN-S01, plan / LRN-S03, LRN-S06  
**Route:** /paths/{pathId}/{slug}; own route /learn/paths/{pathEnrolmentId} · **Features:** LRN-F07 · **Actions:** LRN-P05, LRN-P27, LRN-P28; ask for an exemption LRN-P29  
**Inputs:** 0 field(s) · **Validation:** Exemption: 1 to 10 evidence items; text up to 1,000 characters  
**States:** Step waived: 'This course is no longer offered. The path owner waived this step.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Step waived: 'This course is no longer offered. The path owner waived this step.'"]
```

### FLOW-LRN-S13 — LRN-S13: Cohort

**Source:** [LRN-S13 screen specification](../screens/learning.md#lrn-s13-cohort)  
**Purpose:** Know what happens when, with whom  
**Access:** Members and staff  
**Entry / exits:** LRN-S05 / LRN-S06, LRN-S15, community space (COM)  
**Route:** /learn/cohorts/{cohortId} · **Features:** LRN-F08 · **Actions:** LRN-P36; own choice LRN-P37  
**Inputs:** 0 field(s) · **Validation:** One choice  
**States:** Cancelled: 'This cohort will not start: too few people joined. Choose by 9 May: the group of 1 June, your own pace, or a refund. Your access stays until then.' Stopped: 'This cohort was stopped: {reason}. Choose by {date}.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Cancelled: 'This cohort will not start: too few people joined. Choose by 9 May: the group of 1 June, your own pace, or a refund. Your access stays until then.' Stopped: 'This cohort was stopped: {reason}. Choose by {date}.'"]
```

### FLOW-LRN-S15 — LRN-S15: Live session

**Source:** [LRN-S15 screen specification](../screens/learning.md#lrn-s15-live-session)  
**Purpose:** Prepare, join, and later watch  
**Access:** Members and staff  
**Entry / exits:** LRN-S13, PLT-S19, PLT-S01 reminder / PLT-S21 room; recording in PLT-S09  
**Route:** /learn/sessions/{sessionId} · **Features:** LRN-F09 · **Actions:** Join LRN-P41; ask for a correction (private question, LRN-P45)  
**Inputs:** 1 field(s) · **Validation:** A choice is required if recording is planned  
**States:** Early: 'The room opens at 17:45.' Not held: 'This session did not take place. It does not count against you.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Early: 'The room opens at 17:45.' Not held: 'This session did not take place. It does not count against you.'"]
```

### FLOW-LRN-S17 — LRN-S17: Course questions

**Source:** [LRN-S17 screen specification](../screens/learning.md#lrn-s17-course-questions)  
**Purpose:** Ask, answer and find answers  
**Access:** Learners with open access; course staff  
**Entry / exits:** LRN-S06, LRN-S27 / LRN-S06 at the lesson minute  
**Route:** /learn/{enrolmentId}/questions; staff {base}/questions · **Features:** LRN-F10 · **Actions:** LRN-P44, LRN-P45, LRN-P46, LRN-P47; report (PAT-26)  
**Inputs:** 5 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Ask the first question. Others with the same doubt will thank you.' Held: 'Only the course staff can see this now, because it is about graded work.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Ask the first question. Others with the same doubt will thank you.' Held: 'Only the course staff can see this now, because it is about graded work.'"]
```

### FLOW-LRN-S18 — LRN-S18: My notes

**Source:** [LRN-S18 screen specification](../screens/learning.md#lrn-s18-my-notes)  
**Purpose:** Keep and find private notes  
**Access:** Owner only  
**Entry / exits:** LRN-S05, LRN-S06 / LRN-S06 at the lesson minute  
**Route:** /learn/notes, and a tab in LRN-S06 · **Features:** LRN-F10 · **Actions:** LRN-P48, LRN-P49, LRN-P50 with PAT-09; LRN-P91  
**Inputs:** 1 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Write a note while you learn. It keeps the lesson and the minute.' Conflict: PAT-23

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Write a note while you learn. It keeps the lesson and the minute.' Conflict: PAT-23"]
```

### FLOW-LRN-S29 — LRN-S29: Write a course review

**Source:** [LRN-S29 screen specification](../screens/learning.md#lrn-s29-write-a-course-review)  
**Purpose:** Tell others what the course is like  
**Access:** Learner with at least 25% done  
**Entry / exits:** LRN-S30, LRN-S03 / LRN-S03  
**Route:** /learn/{enrolmentId}/review · **Features:** LRN-F14 · **Actions:** LRN-P70, LRN-P71  
**Inputs:** 6 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Too early: 'You can review after 3 more required items.' Published: 'Your review is online. You can change it at any time.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Too early: 'You can review after 3 more required items.' Published: 'Your review is online. You can change it at any time.'"]
```

### FLOW-LRN-S30 — LRN-S30: Completion and certificate

**Source:** [LRN-S30 screen specification](../screens/learning.md#lrn-s30-completion-and-certificate)  
**Purpose:** See what is missing, then get the certificate  
**Access:** Learner, also after access ended  
**Entry / exits:** LRN-S06, LRN-S05 / credential (CRD), LRN-S29, profile  
**Route:** /learn/{enrolmentId}/completion · **Features:** LRN-F15 · **Actions:** LRN-P08, LRN-P73  
**Inputs:** 2 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Not complete: '2 items are missing, and your score is 58%. You need 60%. You can still improve the test 'Joins'.' Pending: 'Certificate pending. Your completion is recorded.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Not complete: '2 items are missing, and your score is 58%. You need 60%. You can still improve the test 'Joins'.' Pending: 'Certificate pending. Your completion is recorded.'"]
```

### FLOW-LRN-S31 — LRN-S31: My progress

**Source:** [LRN-S31 screen specification](../screens/learning.md#lrn-s31-my-progress)  
**Purpose:** Steer one's own pace, and see what others see  
**Access:** Learner  
**Entry / exits:** LRN-S05, suggestion message / LRN-S06  
**Route:** /learn/progress · **Features:** LRN-F16 · **Actions:** LRN-P74, LRN-P77  
**Inputs:** 3 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Start a course to see your pace here.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Start a course to see your pace here.'"]
```

### FLOW-LRN-S34 — LRN-S34: My academic record

**Source:** [LRN-S34 screen specification](../screens/learning.md#lrn-s34-my-academic-record)  
**Purpose:** See credit, get a transcript, report an error  
**Access:** Student; USR  
**Entry / exits:** LRN-S05 / CRD-S02 when the transcript is issued; [stay] request and error-report states on this screen  
**Route:** /learn/academic-record · **Features:** LRN-F17 · **Actions:** LRN-P83; transcript and error report LRN-P84  
**Inputs:** 1 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Your institution has not recorded credit yet.' Requested: 'Your institution's transcript is being prepared. We will tell you when it is ready.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Your institution has not recorded credit yet.' Requested: 'Your institution's transcript is being prepared. We will tell you when it is ready.'"]
```

### FLOW-LRN-S37 — LRN-S37: Practice

**Source:** [LRN-S37 screen specification](../screens/learning.md#lrn-s37-practice)  
**Purpose:** Recall what was learned, in a few minutes  
**Access:** Owner only  
**Entry / exits:** LRN-S05, PLT-S01 reminder / LRN-S06 at the lesson  
**Route:** /learn/practice · **Features:** LRN-F19 · **Actions:** LRN-P90, LRN-P91, LRN-P77  
**Inputs:** 3 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Done: 'Nothing more today. The next cards are due on Thursday.' Empty: 'Switch on practice for a course, and we suggest cards from its quizzes.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Done: 'Nothing more today. The next cards are due on Thursday.' Empty: 'Switch on practice for a course, and we suggest cards from its quizzes.'"]
```

### FLOW-LRN-S38 — LRN-S38: Financial aid

**Source:** [LRN-S38 screen specification](../screens/learning.md#lrn-s38-financial-aid)  
**Purpose:** Judge the chance and apply  
**Access:** PUB to read; USR of 18 or older to apply  
**Entry / exits:** LRN-S03 / LRN-S05  
**Route:** /courses/{courseId}/{slug}/aid; own applications in LRN-S05 · **Features:** LRN-F20 · **Actions:** LRN-P92, LRN-P93, LRN-P94  
**Inputs:** 3 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** None: 'No aid is open for this course now.' Approved: 'You have a place. Start by 30 June.' Declined: reason, criterion and other open programmes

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: None: 'No aid is open for this course now.' Approved: 'You have a place. Start by 30 June.' Declined: reason, criterion and other open programmes"]
```

### FLOW-LRN-S27 — LRN-S27: Teaching home

**Source:** [LRN-S27 screen specification](../screens/learning.md#lrn-s27-teaching-home)  
**Purpose:** Do what learners are waiting for  
**Access:** Instructor, faculty  
**Entry / exits:** IDN-S09 context switch / LRN-S28, LRN-S17, LRN-S19, LRN-S32, LRN-S16  
**Route:** /teach; in an organization the same list is part of /o/{orgHandle}/home · **Features:** LRN-F13, LRN-F16 · **Actions:** LRN-P51, LRN-P21, LRN-P44; announcement LRN-P78  
**Inputs:** 2 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Nothing is waiting. Your next session is on Tuesday.' Earnings: 'Earnings can't be loaded now' with 'Try again'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Nothing is waiting. Your next session is on Tuesday.' Earnings: 'Earnings can't be loaded now' with 'Try again'"]
```

### FLOW-LRN-S19 — LRN-S19: Courses

**Source:** [LRN-S19 screen specification](../screens/learning.md#lrn-s19-courses)  
**Purpose:** See and start courses, paths and imports  
**Access:** learning.course.read  
**Entry / exits:** LRN-S27 / LRN-S20, LRN-S12, LRN-S14, LRN-S32, LRN-S35, LRN-S39  
**Route:** {base}/courses · **Features:** LRN-F11, LRN-F12 · **Actions:** New LRN-P52; new version LRN-P60; pause or withdraw LRN-P65 (PAT-08, says what learners keep)  
**Inputs:** 0 field(s) · **Validation:** New course: title 10 to 120 characters, language, level, visibility (fields of LRN-S20)  
**States:** Empty: 'Teach something you can prove. Start with what a learner will be able to do.' with 'New course'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Teach something you can prove. Start with what a learner will be able to do.' with 'New course'"]
```

### FLOW-LRN-S20 — LRN-S20: Course editor

**Source:** [LRN-S20 screen specification](../screens/learning.md#lrn-s20-course-editor)  
**Purpose:** Build the course from its outcomes  
**Access:** learning.course.update  
**Entry / exits:** LRN-S19 / LRN-S21, LRN-S22, LRN-S23, ASM-S06  
**Route:** {base}/courses/{courseId}/edit · **Features:** LRN-F11 · **Actions:** LRN-P53, LRN-P54, LRN-P55, LRN-P56, LRN-P58; check LRN-P61  
**Inputs:** 20 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** In review: 'This version is with a reviewer until 14 May. Take it back to edit.' Conflict: PAT-23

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: In review: 'This version is with a reviewer until 14 May. Take it back to edit.' Conflict: PAT-23"]
```

### FLOW-LRN-S21 — LRN-S21: Lesson editor

**Source:** [LRN-S21 screen specification](../screens/learning.md#lrn-s21-lesson-editor)  
**Purpose:** Make one lesson, with access for everyone  
**Access:** learning.course.update  
**Entry / exits:** LRN-S20 / LRN-S22  
**Route:** {base}/courses/{courseId}/edit/lessons/{lessonId} · **Features:** LRN-F11, LRN-F05, LRN-F06 · **Actions:** LRN-P57, LRN-P59; new questions open the ASM builder  
**Inputs:** 29 field(s) · **Validation:** As in the table; only fields of the chosen type appear  
**States:** Converting: 'We are preparing the video. You can go on.' Failed: 'This file could not be read. Use MP4, MOV or WebM.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Converting: 'We are preparing the video. You can go on.' Failed: 'This file could not be read. Use MP4, MOV or WebM.'"]
```

### FLOW-LRN-S22 — LRN-S22: Preview, submit and publish

**Source:** [LRN-S22 screen specification](../screens/learning.md#lrn-s22-preview-submit-and-publish)  
**Purpose:** See the course as a learner, fix gaps, send and publish it  
**Access:** learning.course.submit, learning.course.publish  
**Entry / exits:** LRN-S20 / LRN-S06 in preview, LRN-S20 at the problem  
**Route:** {base}/courses/{courseId}/submit · **Features:** LRN-F11, LRN-F12 · **Actions:** LRN-P61, LRN-P62; appeal (TRS-F03)  
**Inputs:** 2 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Sent: 'Sent. You will have an answer by Thursday 14 May.' Changes: '3 points to change. Each one links to its place.' Published: 'Your course is online.'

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
 H --> I["Action surface: LRN-P61, LRN-P62; appeal (TRS-F03)"]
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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Sent: 'Sent. You will have an answer by Thursday 14 May.' Changes: '3 points to change. Each one links to its place.' Published: 'Your course is online.'"]
```

### FLOW-LRN-S23 — LRN-S23: Authors and shares

**Source:** [LRN-S23 screen specification](../screens/learning.md#lrn-s23-authors-and-shares)  
**Purpose:** Agree on roles and money before the first sale  
**Access:** Course owner; each author for their own part  
**Entry / exits:** LRN-S20, invitation / LRN-S20  
**Route:** {base}/courses/{courseId}/authors; invitation /teach/invitations/{courseId} · **Features:** LRN-F11 · **Actions:** LRN-P63, LRN-P64  
**Inputs:** 4 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Waiting: 'Waiting for Asha to accept 30%. The course cannot be sold yet.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Waiting: 'Waiting for Asha to accept 30%. The course cannot be sold yet.'"]
```

### FLOW-LRN-S12 — LRN-S12: Path builder

**Source:** [LRN-S12 screen specification](../screens/learning.md#lrn-s12-path-builder)  
**Purpose:** Order courses towards one result  
**Access:** learning.path.manage  
**Entry / exits:** LRN-S19 / LRN-S11 preview  
**Route:** {base}/paths/{pathId}/edit; /o/{orgHandle}/programmes lists · **Features:** LRN-F07 · **Actions:** LRN-P30, LRN-P31, LRN-P32, LRN-P29 (decide)  
**Inputs:** 13 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Add the first course. A path needs at least 2 steps.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Add the first course. A path needs at least 2 steps.'"]
```

### FLOW-LRN-S14 — LRN-S14: Cohort management

**Source:** [LRN-S14 screen specification](../screens/learning.md#lrn-s14-cohort-management)  
**Purpose:** Plan and run dated groups  
**Access:** learning.cohort.manage  
**Entry / exits:** LRN-S19 / LRN-S16, LRN-S32  
**Route:** {base}/cohorts, {base}/cohorts/{cohortId} · **Features:** LRN-F08 · **Actions:** LRN-P33, LRN-P34, LRN-P35, LRN-P37  
**Inputs:** 11 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Minimum missed: '6 of 10 places are taken. Decide by tomorrow, 10:00: start anyway, move, or cancel.' Stop: 'Future sessions are cancelled and each member chooses a new date, their own pace or a refund.' Empty: 'Plan a first group with fixed dates.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Minimum missed: '6 of 10 places are taken. Decide by tomorrow, 10:00: start anyway, move, or cancel.' Stop: 'Future sessions are cancelled and each member chooses a new date, their own pace or a refund.' Empty: 'Plan a first group with fixed dates.'"]
```

### FLOW-LRN-S16 — LRN-S16: Session setup and attendance

**Source:** [LRN-S16 screen specification](../screens/learning.md#lrn-s16-session-setup-and-attendance)  
**Purpose:** Schedule a class and keep a correct attendance record  
**Access:** learning.live_session.host  
**Entry / exits:** LRN-S14, LRN-S27 / LRN-S15  
**Route:** {base}/sessions/{sessionId} · **Features:** LRN-F09 · **Actions:** LRN-P38, LRN-P39, LRN-P40, LRN-P42, LRN-P43  
**Inputs:** 9 field(s) · **Validation:** As in the table; correction reason 10 to 500 characters  
**States:** Recording blocked: 'Recording was not announced, so it cannot be started.' or 'A person under 18 is here, so this session cannot be recorded.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Recording blocked: 'Recording was not announced, so it cannot be started.' or 'A person under 18 is here, so this session cannot be recorded.'"]
```

### FLOW-LRN-S28 — LRN-S28: Grading

**Source:** [LRN-S28 screen specification](../screens/learning.md#lrn-s28-grading)  
**Purpose:** Grade fairly and in time  
**Access:** learning.submission.grade  
**Entry / exits:** LRN-S27 / [next] next submission, or LRN-S27 when none waits  
**Route:** {base}/grading, {base}/grading/{submissionId} · **Features:** LRN-F05 · **Actions:** LRN-P21, LRN-P22, LRN-P23, LRN-P24; keys for next and levels  
**Inputs:** 9 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'No work is waiting.' Waiting for an answer: 'The learner can answer until 21 May. You can grade, but not apply a penalty.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'No work is waiting.' Waiting for an answer: 'The learner can answer until 21 May. You can grade, but not apply a penalty.'"]
```

### FLOW-LRN-S32 — LRN-S32: Course figures and support

**Source:** [LRN-S32 screen specification](../screens/learning.md#lrn-s32-course-figures-and-support)  
**Purpose:** Improve the course, and help people in time  
**Access:** learning.analytics.read; names need learning.learner.read  
**Entry / exits:** LRN-S19, LRN-S27 / LRN-S20, message  
**Route:** {base}/courses/{courseId}/figures · **Features:** LRN-F16, LRN-F13, LRN-F14 · **Actions:** LRN-P75, LRN-P76, LRN-P78, LRN-P72  
**Inputs:** 1 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Small group: 'Too few learners to show. Figures appear from 10.' Support list empty: 'Nobody needs a message now.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Small group: 'Too few learners to show. Figures appear from 10.' Support list empty: 'Nobody needs a message now.'"]
```

### FLOW-LRN-S26 — LRN-S26: Instructor page

**Source:** [LRN-S26 screen specification](../screens/learning.md#lrn-s26-instructor-page)  
**Purpose:** Judge a teacher on checked facts  
**Access:** PUB; edit by the owner  
**Entry / exits:** LRN-S03 / LRN-S03, profile (PRO)  
**Route:** /instructors/{handle}; edit /teach/profile · **Features:** LRN-F13 · **Actions:** LRN-P04, LRN-P69  
**Inputs:** 5 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Hidden: 'This page is not available.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Hidden: 'This page is not available.'"]
```

### FLOW-LRN-S24 — LRN-S24: Course review queue

**Source:** [LRN-S24 screen specification](../screens/learning.md#lrn-s24-course-review-queue)  
**Purpose:** Take the next review without a conflict  
**Access:** staff_content_reviewer; learning.quality_review.decide  
**Entry / exits:** TRS-S21 / LRN-S25  
**Route:** Staff host /course-reviews · **Features:** LRN-F12 · **Actions:** LRN-P66, LRN-P67  
**Inputs:** 0 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'No course is waiting.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'No course is waiting.'"]
```

### FLOW-LRN-S25 — LRN-S25: Course review

**Source:** [LRN-S25 screen specification](../screens/learning.md#lrn-s25-course-review)  
**Purpose:** Decide on evidence, point by point  
**Access:** Claimant; for organization courses learning.course.approve  
**Entry / exits:** LRN-S24 / [next] next review in LRN-S24; LRN-S22 shows the decision to the authors  
**Route:** Staff host /course-reviews/{reviewId}; organization /o/{orgHandle}/courses/reviews/{reviewId} · **Features:** LRN-F12 · **Actions:** Save LRN-P67; decide LRN-P68  
**Inputs:** 5 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Claim ended: 'This review went back to the queue after 2 working days without changes.'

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
 H --> I["Action surface: Save LRN-P67; decide LRN-P68"]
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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Claim ended: 'This review went back to the queue after 2 working days without changes.'"]
```

### FLOW-LRN-S33 — LRN-S33: Academic programme

**Source:** [LRN-S33 screen specification](../screens/learning.md#lrn-s33-academic-programme)  
**Purpose:** Define credit, and record it with two people  
**Access:** learning.programme.manage; credit: learning.credit.approve  
**Entry / exits:** [rail] Learning, Programmes; ORG-S12 / LRN-S14, ORG-S13  
**Route:** /o/{orgHandle}/programmes/{programmeId} · **Features:** LRN-F17 · **Actions:** LRN-P79, LRN-P80, LRN-P81, LRN-P82, LRN-P83  
**Inputs:** 13 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Not verified: 'Only a verified institution can give credit. Finish verification first.' Own proposal: 'Another person must approve this.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Not verified: 'Only a verified institution can give credit. Finish verification first.' Own proposal: 'Another person must approve this.'"]
```

### FLOW-LRN-S35 — LRN-S35: Import and export

**Source:** [LRN-S35 screen specification](../screens/learning.md#lrn-s35-import-and-export)  
**Purpose:** Bring content in, take it out  
**Access:** learning.course.update  
**Entry / exits:** LRN-S19 / LRN-S20  
**Route:** {base}/courses/transfers · **Features:** LRN-F18 · **Actions:** LRN-P85  
**Inputs:** 5 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Unreadable: 'The file imsmanifest.xml is missing. Export the package again.' Duplicate: 'You imported this package on 2 May. Import it again?'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Unreadable: 'The file imsmanifest.xml is missing. Export the package again.' Duplicate: 'You imported this package on 2 May. Import it again?'"]
```

### FLOW-LRN-S36 — LRN-S36: Learning tools

**Source:** [LRN-S36 screen specification](../screens/learning.md#lrn-s36-learning-tools)  
**Purpose:** Connect external tools and systems with least data  
**Access:** learning.interop.manage, step-up  
**Entry / exits:** ORG-S07, PLT-S15 / LRN-S21  
**Route:** /o/{orgHandle}/settings/connections/learning-tools · **Features:** LRN-F18 · **Actions:** LRN-P86, LRN-P87  
**Inputs:** 11 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** Empty: 'Connect a tool or system you already use.' Test failed: 'The key could not be read at the address you gave.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: Empty: 'Connect a tool or system you already use.' Test failed: 'The key could not be read at the address you gave.'"]
```

### FLOW-LRN-S39 — LRN-S39: Aid management

**Source:** [LRN-S39 screen specification](../screens/learning.md#lrn-s39-aid-management)  
**Purpose:** Fund places and decide fairly  
**Access:** learning.aid.manage, learning.aid.decide  
**Entry / exits:** LRN-S19 / [stay] decision recorded on this screen; LRN-S38 shows the answer to the applicant  
**Route:** /o/{orgHandle}/courses/aid; platform programmes on the staff host /course-aid · **Features:** LRN-F20 · **Actions:** LRN-P95, LRN-P96, LRN-P97, LRN-P98  
**Inputs:** 15 field(s) · **Validation:** Field constraints in source screen spec.  
**States:** No place: 'The last place was given a moment ago.' Small numbers: 'Totals appear from 10 applications.'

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
 H -.-> STATES["Screen states from the specification (empty, refusal, error and success), not action results: No place: 'The last place was given a moment ago.' Small numbers: 'Totals appear from 10 applications.'"]
```

## Batch notes

- 39/39 first-class learning screens have DRAFT diagrams.
- Learning covers multiple actor classes: learner, instructor, content author, faculty, organization learning administrator, staff content reviewer and finance roles. The access control source remains authoritative; a screen's audience label is not a grant.
- Grading, peer review, assessment integrity, appeals, publishing/review, academic records, finance aid and payout require entity-specific state diagrams and separate-of-duties validation.
- Any timed assessment, proctoring, live session or external learning-tool interaction requires source-specific timeout, interruption, identity and recovery contracts; gaps remain OPEN where not present in canonical docs.

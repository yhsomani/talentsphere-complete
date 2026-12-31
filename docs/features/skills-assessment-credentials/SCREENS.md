# Screens: skills, assessment and credentials

Screens of SKL, ASM and CRD. Layout codes, default states, form defaults, accessibility and analytics that every screen inherits are in the [screen specifications](../../03-experience/SCREEN_SPECIFICATIONS.md); addresses are in the [information architecture](../../03-experience/INFORMATION_ARCHITECTURE.md). PAT and CMP codes name patterns and components of the UX specification and design system. A missing row has a fixed meaning: Validation, there is a field table below or nothing to enter; States, Small screen and Accessibility, only the defaults apply; Analytics, no events are sent. In field tables "Req." means required, and a dash means none.

## SKL — Skills and evidence

```mermaid
flowchart LR
  S01["SKL-S01 My skills"] --> S02["SKL-S02 Skill and its evidence"]
  S03["SKL-S03 Skill page"] --> S01
  S03 --> S04["SKL-S04 Role page"]
  S04 --> S01
  S02 --> S05["SKL-S05 Endorsements"]
  S06["SKL-S06 Organization role profiles"] --> S04
  S03 --> S07["SKL-S07 Skill demand"]
  S08["SKL-S08 Taxonomy workbench"] --> S09["SKL-S09 Release and impact"]
```

### SKL-S01 My skills

| Aspect | Specification |
|---|---|
| Route | `/profile/skills`; add dialog `/profile/skills?add=1` |
| Purpose | Keep an honest list of skills and see which have proof |
| Access | Any signed-in person, own record |
| From / to | PRO-S02, PRO-S01, SKL-S03 / SKL-S02, SKL-S05, ASM-S13 |
| Layout | LT-LIST without preview |
| Sections | Suggestions from new evidence (CMP-24); "Choose what applies" cards after a split; featured skills; all skills as rows with skill chip, claimed level, evidence badge, freshness (CMP-37, CMP-36, CMP-25); add dialog (CMP-17, CMP-12) |
| Data | SKL-E04, SKL-E01 |
| Actions | Add SKL-P07; edit, feature, order SKL-P08; remove SKL-P09 with undo (PAT-09); choose after split SKL-P15; propose SKL-P03; list SKL-P06 |
| States | Empty: "Add the skills you use. A skill counts even without proof, and you can add proof later." Action "Add a skill" |
| Small screen | Rows stack; order through a menu |
| Accessibility | Reordering by "Move up" and "Move down"; level and proof read as one sentence |
| Analytics | `skill_added`, `skill_removed`, `remap_chosen` |
| Features | SKL-F02, SKL-F05, SKL-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| SKL-S01.skill_id | Skill | Skill picker | Yes | — | From the taxonomy, not yet listed | "You already have this skill" | "Propose this term" if not found |
| SKL-S01.claimed_level | Your level | Radio with descriptors | Yes | — | 1 to 4 | "Choose the level that fits best" | Full descriptor text visible |
| SKL-S01.years_used | Years of use | Number | No | — | 0 to 60 | "Enter a number from 0 to 60" | |
| SKL-S01.last_used_year | Last used | Year | No | Current year | 1950 to now | "Enter a year up to this year" | |
| SKL-S01.featured | Show among my top skills | Switch | No | Off | At most 10 | "You can feature 10 skills. Remove one first" | |
| SKL-S01.visibility | Who can see it | Select | Yes | Skills section setting | Listed values | — | PAT-28 preview |

### SKL-S02 Skill and its evidence

| Aspect | Specification |
|---|---|
| Route | `/profile/skills/{skillSlug}` |
| Purpose | See every proof behind one skill and control it |
| Access | Owner. Others see evidence in the profile part of PRO |
| From / to | SKL-S01, notices / SKL-S05, CRD-S12, ASM-S10, ASM-S13 |
| Layout | LT-DETAIL: evidence list; side column with claimed level, proof level, freshness, renewal |
| Sections | "What we know" sentence; evidence rows (PAT-20, CMP-36) with source, issuer, date, conditions, status; history; "Ways to add proof"; "Something is wrong" |
| Data | SKL-E04, SKL-E05, SKL-E06 |
| Actions | Read SKL-P10, SKL-P11; who sees details SKL-P12; contest SKL-P13; notices SKL-P08 |
| Validation | Contest reason 30 to 3,000 characters: "Tell us in a sentence or two what is wrong" |
| States | Empty: "No proof yet. You could take a test, link a project or ask someone who saw your work." |
| Small screen | Side column first, as a summary |
| Accessibility | Level explained in words beside every badge |
| Analytics | `evidence_opened`, `evidence_visibility_changed`, `evidence_contested` |
| Features | SKL-F02, SKL-F03, SKL-F04, SKL-F05 |

### SKL-S03 Skill page

| Aspect | Specification |
|---|---|
| Route | `/skills/{skillSlug}` |
| Purpose | Explain a skill and lead to roles, learning, tests and jobs |
| Access | Public |
| From / to | PLT-S04, [any] skill chips / SKL-S04, SKL-S01, ASM-S05, ASM-S13, COM-S01, SKL-S07, SOC-S11 |
| Layout | LT-DETAIL |
| Sections | Description, four levels, own evidence when signed in, roles, ways to prove it, courses, jobs, related skills, source and licence note |
| Data | SKL-E01, SKL-E02 |
| Actions | Read SKL-P02; "Add to my skills" SKL-P07; search SKL-P01 |
| States | Replaced skill: redirect with "This skill is now part of React" |
| Small screen | Own evidence, then description |
| Accessibility | Level table with row headers |
| Analytics | `skill_page_add_clicked` |
| Features | SKL-F01 |

### SKL-S04 Role page

| Aspect | Specification |
|---|---|
| Route | `/roles/{roleSlug}` |
| Purpose | Show what a role needs and compare with the own record |
| Access | Public; comparison for the signed-in person only |
| From / to | Search, career goal, SKL-S03 / SKL-S01, job search |
| Layout | LT-DETAIL |
| Sections | Must-have and useful skills with level, observed share, sample and period; own proof beside each; open jobs; "Set as my goal" |
| Data | SKL-E03, SKL-E08, SKL-E04 |
| Actions | Read SKL-P05; list SKL-P04 |
| Validation | Country select |
| States | Under the floor: "Not enough recent posts to show how often each skill is asked for." |
| Small screen | One card per skill |
| Accessibility | Comparison in words: "SQL: asked at Working, you have proof E3" |
| Analytics | `role_compared`, `goal_set_clicked` |
| Features | SKL-F06 |

### SKL-S05 Endorsements

| Aspect | Specification |
|---|---|
| Route | `/profile/skills/endorsements`; one item `?item={endorsementId}` |
| Purpose | Ask for, give and accept endorsements with context |
| Access | Connected adults |
| From / to | SKL-S02, notification / SKL-S02 |
| Layout | LT-LIST with tabs To accept, Asked, Given (CMP-20) |
| Sections | Ask form; give form with preview of how it will appear and at which level |
| Data | SKL-E06 |
| Actions | Offer SKL-P16; ask SKL-P17; answer SKL-P18; withdraw or remove SKL-P19 |
| States | Empty: "Ask someone who saw your work. One sentence with context is worth more than many clicks." |
| Small screen | Form as a page |
| Analytics | `endorsement_requested`, `endorsement_given`, `endorsement_accepted` |
| Features | SKL-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| SKL-S05.endorser_ids | Whom do you ask? | Person picker | Yes, ask | — | 1 to 5 connections | "Choose up to 5 people" | |
| SKL-S05.skill_id | Skill | Select of own skills | Yes | From the page | Listed | "Choose a skill" | |
| SKL-S05.context_id | Where did you work together? | Select | Yes | — | On both records | "Choose something you both have on your record" | |
| SKL-S05.message | Message | Text area | No, ask | — | Up to 300 | "Shorten to 300 characters" | |
| SKL-S05.relationship | Your relationship | Select | Yes, give | — | Eight values | "Choose your relationship" | |
| SKL-S05.observed_level | Level you saw | Radio | No, give | — | 1 to 4 | — | |
| SKL-S05.statement | What did you see? | Text area | Yes, give | — | 30 to 500 | "Write at least 30 characters" | |

### SKL-S06 Organization role profiles

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/jobs/role-profiles`, `/{roleProfileId}` |
| Purpose | Keep reusable, short requirement lists |
| Access | `skills.role_profile.manage` to edit; members read |
| From / to | JOB-S13, ORG-S22 / JOB-S13 |
| Layout | LT-LIST, then LT-FORM |
| Sections | List with use count; editor with requirement rows and suggestions from text |
| Data | SKL-E03 |
| Actions | SKL-P20, SKL-P21, SKL-P22; suggest SKL-P23 |
| States | Empty: "Save the requirements of a role once and use them in every post." |
| Small screen | One requirement per page section |
| Accessibility | Rows reorder by menu |
| Analytics | `role_profile_saved`, `requirement_suggested` |
| Features | SKL-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| SKL-S06.name | Role name | Text | Yes | — | 2 to 100 | "Enter a role name" | |
| SKL-S06.description | Description | Text area | No | — | Up to 2,000 | — | |
| SKL-S06.source_text | Post text for suggestions | Text area | No | — | Up to 20,000 | — | Not stored |
| SKL-S06.requirement_skill | Skill | Skill picker | Yes | — | 1 to 30 rows | "Add at least one skill" | |
| SKL-S06.importance | Importance | Radio | Yes | Useful | At most 8 must-have | "Choose at most 8 must-have skills" | Warning from 7 |
| SKL-S06.min_level | Level needed | Select | Yes | Working | 1 to 4 | — | |

### SKL-S07 Skill demand

| Aspect | Specification |
|---|---|
| Route | `/skills/demand` |
| Purpose | Show demand with its uncertainty |
| Access | Public summary; filters after sign-in; CSV by plan |
| From / to | SKL-S03, institution reports / SKL-S03 |
| Layout | LT-DASH |
| Sections | Filters, trend chart (CMP-54), table, "How we count" |
| Data | SKL-E08 |
| Actions | SKL-P24; download CSV (shown only with `skills.demand.read`) |
| Validation | Period 1 to 36 months, one country |
| States | Empty: "Not enough data for this place. Try a wider area." |
| Small screen | Table before chart |
| Accessibility | The table holds all chart data |
| Analytics | `demand_filtered`, `demand_downloaded` |
| Features | SKL-F07 |

### SKL-S08 Taxonomy workbench

| Aspect | Specification |
|---|---|
| Route | Staff host `/config/taxonomy` |
| Purpose | Handle proposals and draft changes |
| Access | `skills.taxonomy.manage` |
| From / to | TRS-S21 / SKL-S09 |
| Layout | LT-LIST with preview |
| Sections | Proposals by count; skill search; change form; open draft with checks |
| Data | SKL-E01, SKL-E02, SKL-E03, SKL-E07 |
| Actions | SKL-P26, SKL-P27, SKL-P32, SKL-P33, SKL-P31 |
| States | Empty: "No proposals are waiting." |
| Small screen | Read only, with a note that editing needs a wide screen |
| Accessibility | Relation loops described in words |
| Features | SKL-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| SKL-S08.change_type | Change | Select | Yes | Add | Nine types | — | |
| SKL-S08.preferred_name | Name | Text per language | Yes, add and rename | — | 2 to 80, unique | "Another active skill already has this name" | English and Hindi |
| SKL-S08.synonyms | Synonyms | Tag input | No | — | Up to 50 | "This word needs a label, because two skills use it" | |
| SKL-S08.disambiguation | Label | Text | If shared | — | Up to 60 | "Add a short label" | |
| SKL-S08.description | Description | Text area | Yes, add | — | Up to 1,000 | "Describe the skill" | |
| SKL-S08.targets | Becomes | Skill picker | Yes, merge and split | — | 1, or 2 to 10 | "A split needs at least 2 skills" | |
| SKL-S08.descriptors | Level texts | 4 text areas | No | General ones | Up to 300 each | — | |
| SKL-S08.reason | Why | Text area | Yes | — | 20 to 1,000 | "Give a reason" | |

### SKL-S09 Release and impact

| Aspect | Specification |
|---|---|
| Route | Staff host `/config/taxonomy/releases/{releaseId}` |
| Purpose | Judge, approve, publish and follow a release |
| Access | Read `skills.taxonomy.manage`; decide `skills.taxonomy.publish` |
| From / to | SKL-S08 / [stay] published release with public notes on this screen; SKL-S08 |
| Layout | LT-DETAIL |
| Sections | Changes with counts, notes per language, checks, comments, remap progress |
| Data | SKL-E07 |
| Actions | SKL-P25, SKL-P31, SKL-P28, SKL-P29, SKL-P30 |
| Validation | Notes up to 5,000 characters; return needs a comment |
| States | Author opens approval: "You wrote this release, so another person must approve it" |
| Small screen | Read and approve |
| Accessibility | Progress as text |
| Features | SKL-F01 |

## ASM — Assessment and practice

```mermaid
flowchart LR
  B1["ASM-S01 Question bank"] --> B2["ASM-S02 Question editor"] --> B3["ASM-S03 Question review"]
  B1 --> B4["ASM-S06 Test builder"] --> B5["ASM-S07 Assignments and results"]
  B4 --> B6["ASM-S21 Test analytics"]
  P1["ASM-S05 Practice library"] --> P2["ASM-S04 Coding workspace"]
  P1 --> P3["ASM-S16 Case and design exercise"]
  H["ASM-S20 My tests"] --> L["ASM-S08 Test lobby"] --> T["ASM-S09 Test"] --> R["ASM-S10 Result"]
  V["ASM-S13 Exams"] --> L
  L --> AC["ASM-S22 Adjustments"]
  T --> P2
  G1["ASM-S11 Grading queue"] --> G2["ASM-S12 Grading"] --> R
  I1["ASM-S14 Integrity review"] --> I2["ASM-S15 Your explanation"] --> R
  M1["ASM-S17 Mock interviews"] --> M2["ASM-S18 Mock room"]
  REC["Interview in REC"] --> LR["ASM-S19 Live interview room"]
  X["ASM-S23 Runtimes"]
```

### ASM-S01 Question bank

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/assessments/questions`; instructors `/teach/questions/bank` |
| Purpose | Find, reuse and maintain questions |
| Access | `assessment.question.read`; create with `assessment.question.manage` |
| From / to | [rail] Hiring, Tests / ASM-S02, ASM-S03, ASM-S06 |
| Layout | LT-LIST with preview |
| Sections | Filters by type, skill, difficulty, pool, state, author; rows with use, exposure and quality mark; import dialog with row report |
| Data | ASM-E01, ASM-E02 |
| Actions | ASM-P01, ASM-P02, ASM-P08; retire or mark leaked ASM-P07 (PAT-08) |
| Validation | Import: CSV or QTI 3.0, 1,000 rows. Retire reason 20 to 1,000 characters |
| States | Empty: "No questions yet. Write one or import a file." |
| Small screen | No preview |
| Accessibility | Quality mark in words |
| Analytics | `question_searched`, `questions_imported` |
| Features | ASM-F01, ASM-F13 |

### ASM-S02 Question editor

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/assessments/questions/{questionId}/edit` |
| Purpose | Write one version of a question and prove that it works |
| Access | `assessment.question.manage` |
| From / to | ASM-S01 / ASM-S03 |
| Layout | LT-FORM, **autosave**, with a "View as test taker" pane |
| Sections | Prompt, answer, tests, skills, hints, explanation, checks; version comparison (CMP-57); reports from test takers, "Mark handled" |
| Data | ASM-E02 |
| Actions | Save ASM-P04; run the solution ASM-P10; submit ASM-P05, ASM-P67 |
| States | Submit fails: the failing test is opened. Approved version: read-only with "Make a new version" |
| Small screen | One section at a time; code sections advise a wide screen |
| Accessibility | Option rows add and move by keyboard |
| Analytics | `question_submitted` |
| Features | ASM-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| ASM-S02.type | Question type | Select | Yes | Single choice | Thirteen types | — | Fixed after saving |
| ASM-S02.pool | Use | Radio | Yes | Private | Private, practice, validation | "This question was public, so it can't be used in exams" | |
| ASM-S02.language | Language | Select | Yes | Person's | Listed | — | |
| ASM-S02.prompt | Question | Rich text | Yes | — | 10 to 10,000 | "Enter a question of at least 10 characters" | |
| ASM-S02.media | Files in the question | File | No | — | 10 of 20 MB | "Describe this image for people who can't see it" | Text alternative |
| ASM-S02.options | Options | Row list | By type | 4 rows | Single choice 2 to 10; multiple choice 2 to 12; ordering 3 to 12; matching up to 12 pairs; all different | "Two options are the same" | Choice, ordering, matching |
| ASM-S02.answer_key | Correct answer | By type | Automatic types | — | At least one | "Mark the correct answer" | |
| ASM-S02.tolerance | Allowed difference | Number and unit | Numeric | 0 | 0 or more | "Enter 0 or more" | Absolute or percent |
| ASM-S02.rubric | Rubric | Row list | Open types | — | 1 to 10 criteria, points above 0 | "Add at least one criterion" | Texts per level |
| ASM-S02.runtimes | Languages allowed | Checkboxes | Code, SQL | All active | At least one | "Choose a language" | |
| ASM-S02.starter_code | Starter code | Code editor | No | — | 256 KB | — | Per language |
| ASM-S02.solution | Reference solution | Code editor | Code, SQL | — | Passes all tests within half the limit | "The solution fails test 4 (time limit)" | |
| ASM-S02.tests | Tests | Row list | Code, SQL | 1 visible | 1 to 100 with category, weight, visible or hidden | "Add at least one hidden test" | |
| ASM-S02.limits | Validation and limits | Number fields | No | Contract defaults | Up to contract maximum | "The most is 10 seconds" | |
| ASM-S02.dataset | Dataset | File | SQL | — | 16 MB | "The file is too large" | |
| ASM-S02.written_alternative | Written alternative | Rich text | Spoken | — | 10 to 10,000 | "Add a written way to answer" | |
| ASM-S02.skills | Skills and level | Skill picker | Yes | — | 1 to 5 | "Link at least one skill" | |
| ASM-S02.difficulty | Difficulty | Radio | Yes | Medium | 3 values | — | |
| ASM-S02.expected_minutes | Expected time | Number | Yes | 2 | 0.2 to 240 | "Enter the time in minutes" | Stored in seconds |
| ASM-S02.hints | Hints | Row list | No | — | 0 to 5 of 500 | — | In order |
| ASM-S02.explanation | Explanation | Rich text | Practice | — | Up to 10,000 | "Explain the answer for practice questions" | |

### ASM-S03 Question review

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/assessments/questions/review`, `/{versionId}` |
| Purpose | Check another person's question before use |
| Access | `assessment.question.approve`, not an editor of the version |
| From / to | PLT-S01, ASM-S01 / [next] next item, or ASM-S01 when none waits |
| Layout | LT-LIST, then LT-DETAIL |
| Sections | "Answer it first" step with hidden key; key and tests; change view; checklist: correct, clear, fair, accessible, level |
| Data | ASM-E02 |
| Actions | ASM-P03, ASM-P06 |
| Validation | All five checks answered; changes need notes of 20 to 4,000 characters: "Say what should change" |
| States | Empty: "Nothing to review." |
| Small screen | Steps |
| Analytics | `question_reviewed` |
| Features | ASM-F01 |

### ASM-S04 Coding workspace

| Aspect | Specification |
|---|---|
| Route | `/practice/{questionId}`; embedded in ASM-S09, ASM-S19 and lessons |
| Purpose | Read a task, write, run and submit code |
| Access | Signed-in person; visitors can read |
| From / to | ASM-S05, ASM-S09, LRN-S06 / [next] next problem in ASM-S05; [return] ASM-S09, ASM-S19 or LRN-S06 when embedded |
| Layout | LT-PLAYER: task, editor (CMP-51), result; panes can be resized |
| Sections | Task and examples; language with version; editor; own input; run and submit; results per test; hints; solution; report a fault |
| Data | ASM-E08, ASM-E13, ASM-E07 |
| Actions | Run ASM-P10, ASM-P11, ASM-P12; save and hints ASM-P15; submit ASM-P16; runtimes ASM-P09 |
| Validation | 256 KB, 20 files: "Your code is over 256 KB" |
| States | Waiting: "Your code is in the queue." Platform fault: "We could not run this. Your code is saved." Offline: Run disabled |
| Small screen | Tabs Task, Code, Result; notes that a wide screen is easier |
| Accessibility | Tab moves focus by default, "Ctrl+M" changes it; result announced as "7 of 10 tests passed"; editor text up to 32 px |
| Analytics | `code_run`, `code_submitted`, `hint_opened` (no code) |
| Features | ASM-F02, ASM-F03, ASM-F04 |

### ASM-S05 Practice library

| Aspect | Specification |
|---|---|
| Route | `/practice` |
| Purpose | Find the next useful problem |
| Access | Public; progress when signed in |
| From / to | [rail] Learn, Practice; SKL-S03, CAR-S04 / ASM-S04, ASM-S16, ASM-S17 |
| Layout | LT-LIST |
| Sections | "Next for you" with reasons (PAT-18); filters; list with type, difficulty, time, own state |
| Data | ASM-E01, ASM-E13 |
| Actions | ASM-P13, ASM-P14, ASM-P17 |
| States | Empty for a skill: "No practice for this skill yet. See related skills." |
| Small screen | Filters in a sheet |
| Accessibility | State in words, not by a tick alone |
| Analytics | `practice_opened`, `practice_filtered` |
| Features | ASM-F04 |

### ASM-S06 Test builder

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/assessments/{assessmentId}/edit`; list at `/o/{orgHandle}/assessments` |
| Purpose | Compose, check and publish a test |
| Access | `assessment.definition.manage`; publish `assessment.definition.publish` |
| From / to | ASM-S01, JOB-S13, LRN-S20 / ASM-S07, ASM-S21 |
| Layout | LT-FORM, **autosave**, summary with length, skills, warnings |
| Sections | Basics; sections and questions; rules; results; checks; trial; for a platform exam "Who confirms?" and "Waiting for your approval" |
| Data | ASM-E03, ASM-E04 |
| Actions | ASM-P18, ASM-P19, ASM-P20, ASM-P21, ASM-P22, ASM-P23, ASM-P72 |
| States | Empty list: "Build a short test from reviewed questions, or start from a role template." Published: read-only with "Make a new version" |
| Small screen | One section at a time |
| Accessibility | Questions move by menu |
| Analytics | `test_published`, `test_trial_started` |
| Features | ASM-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| ASM-S06.purpose | What is it for? | Radio | Yes | By context | Allowed for the organization | — | Fixed after publishing |
| ASM-S06.title | Title | Text | Yes | — | 5 to 120 | "Enter a title of at least 5 characters" | |
| ASM-S06.instructions | Instructions | Rich text | No | — | Up to 5,000 | — | |
| ASM-S06.section_title | Section title | Text | Yes | "Section 1" | 1 to 120; 1 to 20 sections | "Name the section" | |
| ASM-S06.items | Questions or rule | Picker or rule | Yes | — | 1 to 200; pool at least twice the draw | "This rule needs 12 approved questions. There are 5" | |
| ASM-S06.points | Points | Number | Yes | From question | Above 0 | "Enter points above 0" | |
| ASM-S06.negative_points | Points lost for a wrong answer | Number | No | 0 | 0 to the points | "Not more than the points" | Shown to the person |
| ASM-S06.section_minutes | Section time | Number | No | — | 1 to the total | "Longer than the whole test" | |
| ASM-S06.duration | Total time in minutes | Number | Yes | 45 | 5 to 480 | "Enter 5 to 480 minutes" | Warning over 90 for hiring |
| ASM-S06.order | Order | Radio | Yes | Shuffled | 2 values | — | |
| ASM-S06.back_allowed | May go back | Switch | Yes | On | — | — | |
| ASM-S06.pass_percent | Pass mark | Number | If pass or fail | — | 1 to 100 | "Enter 1 to 100" | |
| ASM-S06.ai_mode | AI help | Radio | Yes | None chosen | 3 modes | "Choose which AI help is allowed" | |
| ASM-S06.monitoring_mode | Monitoring | Radio | Yes | None chosen | Controlled only for exams | "Choose a monitoring mode" | Lists what is collected |
| ASM-S06.result_view | What the person sees | Radio | Yes | Section results | 3 values | — | |
| ASM-S06.evidence_allowed | Can become evidence | Switch | No | Off | ASM-F05.R7 | "Add a pass mark and at least 10 questions for this skill" | Hiring, institution |
| ASM-S06.second_person | Who confirms? | Person picker | Platform exam | — | Holds publish permission; not yourself | "Choose another person" | |

### ASM-S07 Assignments and results

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/assessments/{assessmentId}/people` |
| Purpose | Assign people and follow states and results |
| Access | `assessment.assignment.create`; results `assessment.attempt.read` |
| From / to | ASM-S06, hiring pipeline / result, ASM-S14 |
| Layout | LT-LIST with table (CMP-26) |
| Sections | Assign dialog; states; released results; "On hold" without reason; per person extend, reopen, credit time, void and cancel with a reason; requests for more time |
| Data | ASM-E05, ASM-E06, ASM-E09 |
| Actions | ASM-P24, ASM-P25, ASM-P26, ASM-P40; release ASM-P37 (PAT-06) |
| States | Empty: "Nobody has this test yet. Assign people or a group." |
| Small screen | Cards |
| Accessibility | None beyond default. No sign of an adjustment in any column, filter or timing figure |
| Analytics | `test_assigned`, `result_released` |
| Features | ASM-F05, ASM-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| ASM-S07.people | People or group | Picker | Yes | — | Up to 500 people | "Choose at least one person" | Doubles joined |
| ASM-S07.opens_at | Opens | Date and time | Yes | Now | Before closing | "Opening must be before closing" | Zone shown |
| ASM-S07.closes_at | Closes | Date and time | Hiring | 7 days | Test plus longest adjustment | "Leave at least 4 hours for this test" | |
| ASM-S07.attempts_allowed | Attempts | Number | Yes | 1 | 1 to 5 | "Enter 1 to 5" | |
| ASM-S07.message | Message | Text area | No | Template | Up to 1,000 | — | |
| ASM-S07.change_reason | Reason for the change | Text area | For a change | — | 10 to 500 | "Give a reason" | The person reads it |

### ASM-S08 Test lobby

| Aspect | Specification |
|---|---|
| Route | `/tests/{assignmentId}` |
| Purpose | Tell everything before the clock starts |
| Access | The assigned person |
| From / to | Invitation, ASM-S20, ASM-S13 / ASM-S09, ASM-S22, CRD-S11 |
| Layout | LT-FOCUS |
| Sections | Who asks and why; length, sections, marking; help allowed; what is recorded, how long, who sees the result; retake rule; device check; recording consent (PAT-15); adjustment link; "Decline this test"; "Ask for more time"; where the window moved: old and new date, the reason and "Appeal" |
| Data | ASM-E05, ASM-E04 |
| Actions | ASM-P27; accept or decline ASM-P28; start ASM-P29; ask ASM-P68, appeal ASM-P69 |
| Validation | Conditions box: "Confirm that you read the conditions". Recording box only for controlled mode, unticked |
| States | Not open yet: date in own zone and "Add to calendar". Closed: who to contact |
| Small screen | "Start" fixed at the bottom with the length |
| Accessibility | A sample question to try the controls without a clock |
| Analytics | `test_lobby_opened`, `test_started`, `test_declined` |
| Features | ASM-F06, ASM-F08 |

### ASM-S09 Test

| Aspect | Specification |
|---|---|
| Route | `/attempts/{attemptId}` |
| Purpose | Answer without distraction or loss |
| Access | The assigned person, one live session |
| From / to | ASM-S08 / [stay] receipt, ASM-S10, ASM-S04 |
| Layout | LT-PLAYER without navigation; timer bar (CMP-58) |
| Sections | Question; answer area by type; outline with answered, open and flagged; saved time; summary before submitting; receipt; "Report this question", which does not stop the clock |
| Data | ASM-E06, ASM-E07 |
| Actions | ASM-P30, ASM-P31, ASM-P32, ASM-P33, ASM-P66 |
| Validation | By type; open questions are listed before submitting, never blocked |
| States | Offline: "You are offline. Keep working; we save when you are back." Elsewhere: "This test is open on another device. Continue here?" Time over: "Time is over. Your answers were submitted." |
| Small screen | One question; outline in a sheet |
| Accessibility | Time spoken at 10, 5 and 1 minutes only; clock can be hidden; drag types have select lists; no time-out besides the test time |
| Analytics | `test_submitted` with reason; nothing about answers |
| Features | ASM-F06, ASM-F02, ASM-F10 |

### ASM-S10 Result

| Aspect | Specification |
|---|---|
| Route | `/attempts/{attemptId}/result` |
| Purpose | Explain the result and the next step |
| Access | The person |
| From / to | Notice, ASM-S20 / CRD-S02, SKL-S02, ASM-S05, ASM-S15, SOC-S06 |
| Layout | LT-DETAIL |
| Sections | Outcome, sections, comments, answers if allowed; conditions; badge; "Keep as evidence?" for hiring; "Ask for a check"; late grading: the new date, and after a second miss "Refund" or "Free retake" |
| Data | ASM-E09 |
| Actions | ASM-P34; regrade ASM-P39; keep evidence ASM-P65, remedy ASM-P71 |
| Validation | Reason 30 to 2,000 characters: "Tell us which answer and why" |
| States | Waiting: "Example Ltd will release this by 12 March at the latest." On hold: "We are looking at this attempt" and link to ASM-S15. Not passed: section results and the next date, only visible to the person; late: "Grading is late. The new date is 12 March." |
| Small screen | Outcome first |
| Accessibility | Charts have text values |
| Analytics | `result_viewed`, `regrade_requested` |
| Features | ASM-F07, ASM-F08 |

### ASM-S11 Grading queue

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/assessments/grading`; instructors `/teach/questions/grading` |
| Purpose | See what waits and in which order |
| Access | `assessment.attempt.grade` |
| From / to | PLT-S03 / ASM-S12 |
| Layout | LT-LIST |
| Sections | Groups by test and question; age; round; regrade requests; due date on each item, overdue first |
| Data | ASM-E09 |
| Actions | ASM-P35 |
| States | Empty: "Nothing to grade." |
| Analytics | `grading_opened` |
| Features | ASM-F07 |

### ASM-S12 Grading

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/assessments/grading/{evaluationId}` |
| Purpose | Score one answer by its rubric, without knowing whose it is |
| Access | Assigned grader |
| From / to | ASM-S11 / [next] next answer, or ASM-S11 when none waits |
| Layout | LT-DETAIL: answer; rubric in the side column, **autosave** |
| Sections | Blind label; answer view by type; criteria; pinned comments; AI draft panel (CMP-45) marked as draft; "I know this person"; reports on this question |
| Data | ASM-E07, ASM-E09 |
| Actions | ASM-P36, ASM-P37; correct a key ASM-P38 with preview; reports ASM-P67 |
| States | Code run failed on the platform: "Score waits; the run is repeated" |
| Small screen | Tabs Answer and Rubric |
| Accessibility | Canvas answers show the outline beside the drawing |
| Analytics | `answer_graded` |
| Features | ASM-F07, ASM-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| ASM-S12.criterion_points | Points per criterion | Number or level | Yes | — | 0 to maximum | "Criterion 3 needs a score" | |
| ASM-S12.comment | Comment | Text area | Under 50% | — | Up to 4,000 | "Explain a score under half" | Seen by the person |
| ASM-S12.conflict | I know this person or have an interest | Checkbox | No | Off | — | — | Moves the item on |
| ASM-S12.new_key | Corrected answer | By type | Key correction | — | Valid key | "Enter the correct answer" | With reason |
| ASM-S12.reason | Reason | Text area | Key correction, regrade | — | 20 to 2,000 | "Give a reason" | |

### ASM-S13 Exams

| Aspect | Specification |
|---|---|
| Route | `/tests/exams`, `/tests/exams/{assessmentId}` |
| Purpose | Choose and book a skill exam |
| Access | Public to read; adults book |
| From / to | SKL-S03, CAR-S04 / PAY-S02, ASM-S08, CRD-S11, ASM-S22 |
| Layout | LT-LIST, then LT-DETAIL |
| Sections | Outline with weights; comparison of standard and controlled form (PAT-13); price; badge preview; own next date; own booking with "Move" and "Cancel", the deadline for both, and what a late cancellation or no show costs, shown before booking |
| Data | ASM-E03, ASM-E04 |
| Actions | ASM-P41, ASM-P42, ASM-P73 |
| Validation | Form choice needed: "Choose standard or controlled" |
| States | Empty: "No exam for this skill yet. Practice or a project can show it too." Waiting time: "You can take this again from 12 March" |
| Small screen | Comparison as two cards |
| Accessibility | Adjustment link before booking |
| Analytics | `exam_viewed`, `exam_booked` |
| Features | ASM-F08 |

### ASM-S14 Integrity review

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/assessments/integrity`, `/{reviewId}`; staff `/cases/{caseId}` |
| Purpose | Decide fairly on what was noticed |
| Access | `assessment.integrity.read`, `assessment.integrity.decide`; appeals `assessment.appeal.decide` |
| From / to | PLT-S01 / [next] next case; ASM-S15 asks the test taker for an explanation |
| Layout | LT-LIST, then LT-DETAIL |
| Sections | Timeline of signals with connection incidents; "Other explanations" beside each; answers; similar answers side by side; recording player with access note; explanation; decision |
| Data | ASM-E10, ASM-E11, ASM-E06 |
| Actions | ASM-P43, ASM-P44, ASM-P45 |
| States | Own grading: "You graded this attempt, so another person must review it". Empty: "No open reviews." |
| Small screen | Timeline as a list |
| Accessibility | Timeline is a table for screen readers |
| Features | ASM-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| ASM-S14.action | Decision | Radio | Yes | — | Ask, no action, clear, uphold, offer retake | "Choose a decision" | Uphold only after asking |
| ASM-S14.points | Points relied on | Checkboxes | Ask, uphold | — | At least one | "Name what you rely on" | Plain-language text shown |
| ASM-S14.reason | Reason | Text area | Yes | — | 50 to 2,000 | "Write at least 50 characters" | Sent to the person |

### ASM-S15 Your explanation

| Aspect | Specification |
|---|---|
| Route | `/attempts/{attemptId}/review` |
| Purpose | Tell the person what was noticed and hear them |
| Access | The person |
| From / to | Notice, ASM-S10 / ASM-S10 |
| Layout | LT-FOCUS |
| Sections | "What we noticed", "What this does not mean", dates, explanation, decision, appeal; status timeline (CMP-41) |
| Data | ASM-E11 |
| Actions | ASM-P48, ASM-P46, ASM-P47 |
| Validation | Explanation up to 3,000 characters, 5 files; appeal 30 to 3,000: "Tell us why you disagree" |
| States | Opening text: "We noticed something we would like to understand. This is not a finding against you." |
| Accessibility | Can be answered through the help desk by voice |
| Features | ASM-F09 |

### ASM-S16 Case and design exercise

| Aspect | Specification |
|---|---|
| Route | `/practice/{questionId}`; embedded in ASM-S09 |
| Purpose | Work on an open problem with a drawing, sheet or text |
| Access | Signed-in person |
| From / to | ASM-S05 / ASM-S10 |
| Layout | LT-PLAYER: brief, canvas or sheet, outline |
| Sections | Shape list, links, text, undo; synchronized outline; rubric headings; self-check or reviewer comments |
| Data | ASM-E07, ASM-E13 |
| Actions | Save ASM-P31 or ASM-P15; submit ASM-P16 or ASM-P33 |
| Validation | 500 objects; outline of at least 50 characters: "Add a short outline so that others can follow your drawing" |
| States | Empty canvas: "Add a box or start with the outline." |
| Small screen | Outline first; drawing can be viewed and simply edited |
| Accessibility | Every object can be added, linked and moved from the outline |
| Analytics | `exercise_submitted` |
| Features | ASM-F10 |

### ASM-S17 Mock interviews

| Aspect | Specification |
|---|---|
| Route | `/practice/interviews` |
| Purpose | Arrange practice and reread feedback |
| Access | Adults |
| From / to | ASM-S05, interview preparation / ASM-S18, mentor booking |
| Layout | LT-FORM, then list |
| Sections | Partner choice (peer, mentor, simulator labelled AI); form; upcoming; past feedback; a deleted author shows as "A former partner"; delete states that feedback you wrote stays with your partner without your name |
| Data | ASM-E12 |
| Actions | ASM-P53, ASM-P54, ASM-P55 |
| States | Empty: "Practise once before it counts. Nobody else can see that you did." No match: "Nobody is free at these times yet. Add two more times or start with the simulator." |
| Small screen | Steps |
| Accessibility | Simulator works in text only |
| Analytics | `mock_requested`, `mock_completed` |
| Features | ASM-F11 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| ASM-S17.kind | Practise with | Radio | Yes | — | 3 values | "Choose a partner" | |
| ASM-S17.topic | Topic or role | Combobox | Yes | From goal | Up to 120 | "Choose a topic" | |
| ASM-S17.language | Language | Select | Yes | Person's | Listed | — | |
| ASM-S17.level | Level | Radio | Peer | — | 1 to 4 | "Choose a level" | |
| ASM-S17.length | Length | Select | Yes | 45 minutes | 20 to 90 | — | |
| ASM-S17.offered_times | Times you can | Slot picker | Peer | — | 1 to 10 within 14 days | "Add at least one time" | Own zone |

### ASM-S18 Mock room

| Aspect | Specification |
|---|---|
| Route | `/practice/interviews/{roomId}` |
| Purpose | Run the practice and exchange feedback |
| Access | Participants |
| From / to | ASM-S17 / ASM-S17 |
| Layout | LT-PLAYER |
| Sections | Guide with questions and timer, video or text, shared editor, private notes, role switch at half time, leave, report, block; feedback form |
| Data | ASM-E12 |
| Actions | ASM-P55, ASM-P56 |
| Validation | Four feedback areas of 20 to 2,000 characters: "Write at least 20 characters" |
| States | Partner missing: "Your partner is not here yet. After 15 minutes you can use the simulator." |
| Small screen | Video over tabs |
| Accessibility | Live captions where the meeting service has them; chat always |
| Analytics | `mock_feedback_given` |
| Features | ASM-F11 |

### ASM-S19 Live interview room

| Aspect | Specification |
|---|---|
| Route | `/interviews/{interviewId}/room`; interviewer `/o/{orgHandle}/interviews/{interviewId}/room` |
| Purpose | Hold a technical interview in one place |
| Access | Named participants; host `assessment.interview_room.host` |
| From / to | REC-S08 for the candidate, REC-S09 for the interviewer / REC-S09 scorecard |
| Layout | LT-PLAYER |
| Sections | Participant list; task; editor or canvas; run; video; chat; for interviewers a separate notes panel by criterion; trial room for the candidate |
| Data | ASM-E12, ASM-E08 |
| Actions | ASM-P57, ASM-P58, ASM-P59, ASM-P60, ASM-P10 |
| Validation | Notes up to 10,000 characters |
| States | Waiting: "The interviewer will let you in." Reconnecting: "Your code is saved." Video lost: phone details |
| Small screen | Works with a note that a wide screen is better |
| Accessibility | "Follow changes" speaks edits by line; own text size; the interviewer sees no accessibility setting |
| Analytics | `room_joined`, `room_ended` |
| Features | ASM-F12 |

### ASM-S20 My tests

| Aspect | Specification |
|---|---|
| Route | `/tests` |
| Purpose | See what is due, waiting and finished |
| Access | Signed-in person |
| From / to | [rail] Learn, Tests; PLT-S03 / ASM-S08, ASM-S10, ASM-S13, ASM-S22 |
| Layout | LT-LIST |
| Sections | Due, In progress with remaining time, Waiting for a result, Finished |
| Data | ASM-E05, ASM-E06, ASM-E09 |
| Actions | ASM-P27, ASM-P61, ASM-P68; change a booking ASM-P73 |
| States | Empty: "Tests you are asked to take, or choose to take, appear here." Action "Browse exams"; expired: "Ask to reopen" |
| Analytics | `tests_opened` |
| Features | ASM-F13, ASM-F06 |

### ASM-S21 Test analytics

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/assessments/{assessmentId}/analytics` |
| Purpose | Find weak questions and see how a test works |
| Access | `assessment.analytics.read` |
| From / to | ASM-S06 / ASM-S02 |
| Layout | LT-DASH |
| Sections | Attempts, completion, spread, time; item table with share correct, discrimination, time, wrong options, reports; version filter |
| Data | ASM-E01, ASM-E06, ASM-E09 |
| Actions | ASM-P62 |
| States | Under the floor: "Figures appear after 30 attempts. There are 12 so far." |
| Small screen | Table as cards |
| Accessibility | Figures explained in plain words |
| Analytics | `test_analytics_viewed` |
| Features | ASM-F13 |

### ASM-S22 Adjustments

| Aspect | Specification |
|---|---|
| Route | `/tests/adjustments` |
| Purpose | Ask for what the person needs, in confidence |
| Access | The person. Decisions: staff `/verifications/adjustments`; institutions `/o/{orgHandle}/assessments/adjustments`, `assessment.adjustment.manage` |
| From / to | ASM-S08, ASM-S13, ASM-S20 / [return] the screen that opened it |
| Layout | LT-FORM; decision view LT-LIST |
| Sections | "Employers and graders never see this"; form; current adjustments with "End" |
| Data | ASM-E14 |
| Actions | ASM-P49, ASM-P50; decide ASM-P51, ASM-P52; decide a window appeal ASM-P70 |
| States | Empty: "Need more time, breaks or another format? Extra time of 25% or 50% is given at once." |
| Accessibility | Highest care: tested with people who use the feature |
| Features | ASM-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| ASM-S22.kind | What would help? | Checkboxes | Yes | — | Eight kinds | "Choose at least one" | |
| ASM-S22.scope | For | Radio | Yes | All tests | 2 values | — | |
| ASM-S22.extra_percent | Extra time | Number | Other time | — | 1 to 200 | "Enter 1 to 200 percent" | |
| ASM-S22.need_statement | Anything we should know? | Text area | Other kinds | — | Up to 1,000 | "Tell us what would help" | "You don't need to name a condition" |
| ASM-S22.decision | Decision (staff) | Radio | Yes | — | Grant, decline, ask | "Choose a decision" | |
| ASM-S22.decision_reason | Reason (staff) | Text area | Decline, ask | — | 20 to 1,000 | "Give a reason" | Sent to the person |

### ASM-S23 Runtimes

| Aspect | Specification |
|---|---|
| Route | Staff host `/config/runtimes` |
| Purpose | Keep languages and the sandbox healthy |
| Access | `assessment.execution.manage` |
| From / to | TRS-S16 / TRS-S15 |
| Layout | LT-DASH |
| Sections | Queue age by priority, pools, platform faults, outcomes; runtime table; edit form with second approval; "Pause practice runs" |
| Data | ASM-E08 (figures only), configuration |
| Actions | ASM-P63, ASM-P64 |
| Small screen | Read and pause |
| Features | ASM-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| ASM-S23.language | Language | Text | Yes | — | 1 to 40 | "Enter a language" | |
| ASM-S23.version | Version | Text | Yes | — | 1 to 40 | "Enter the exact version" | |
| ASM-S23.image_digest | Image | Text | Yes | — | Built and scanned image | "This image was not scanned" | |
| ASM-S23.commands | Compile and run commands | Two text fields | Run: yes | — | Up to 500 | "Enter the run command" | |
| ASM-S23.limits | Default limits | Number fields | Yes | Contract | Up to contract maximum | "Over the maximum" | |
| ASM-S23.support_ends_on | Support ends | Date | No | — | Future | "Choose a future date" | Owners told 90 days before |

## CRD — Credentials and verification

```mermaid
flowchart LR
  W["CRD-S01 Credentials"] --> D["CRD-S02 Credential"] --> PUBL["CRD-S07 Public check"]
  W --> ADD["CRD-S03 Add a credential"]
  PRO["Claim on the profile"] --> RQ["CRD-S08 Ask for verification"]
  RQ --> INB["CRD-S09 Verification inbox"]
  RQ --> EXT["CRD-S10 Answer by link"]
  RQ --> DESK["CRD-S14 Verification desk"]
  D --> DIS["CRD-S12 Dispute"] --> DH["CRD-S13 Dispute handling"]
  T["CRD-S04 Templates"] --> ISS["CRD-S05 Issue"] --> REG["CRD-S06 Issued register"]
  REG --> DH
  IDC["CRD-S11 Identity check"] --> DESK
```

### CRD-S01 Credentials

| Aspect | Specification |
|---|---|
| Route | `/credentials` |
| Purpose | Everything a person has earned or can prove |
| Access | Owner |
| From / to | [rail] Me, Credentials; PLT-S01 notices / CRD-S02, CRD-S03, CRD-S08 |
| Layout | LT-LIST |
| Sections | Groups Verified, Not verified, Expired or ended; credential cards (CMP-44); open verification requests with next step; add |
| Data | CRD-E02, CRD-E04 |
| Actions | CRD-P01, CRD-P26; claim one sent by email CRD-P20 |
| States | Empty: "Certificates, badges and verified jobs or degrees appear here. Only you see them until you share." Action "Verify a job or degree" |
| Accessibility | Status before title in reading order |
| Analytics | `wallet_opened` |
| Features | CRD-F01, CRD-F04 |

### CRD-S02 Credential

| Aspect | Specification |
|---|---|
| Route | `/credentials/{credentialId}` |
| Purpose | Understand, show, share and export one credential |
| Access | Holder |
| From / to | CRD-S01 / CRD-S07, CRD-S12, PRO-S02 profile, SOC-S06 |
| Layout | LT-DETAIL |
| Sections | Credential view; criteria and conditions; skills and evidence level; history with reasons; show on profile; links with open counts; PDF; export with field preview; "Something is wrong" |
| Data | CRD-E02, CRD-E03, CRD-E07 |
| Actions | CRD-P02, CRD-P04, CRD-P05, CRD-P06, CRD-P07, CRD-P08, CRD-P09, CRD-P45 |
| States | Name not confirmed: "Check how your name should appear. It can't be changed after signing without a new certificate." Revoked: reason, date, "Contest this" |
| Small screen | Share fixed at the bottom |
| Accessibility | QR code has the link as text |
| Analytics | `credential_shared`, `credential_exported`, `share_stopped` |
| Features | CRD-F01, CRD-F02, CRD-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S02.printed_name | Name on the credential | Text | Before signing | Profile name | 1 to 160 | "Enter the name to print" | |
| CRD-S02.share_note | Who is this link for? | Text | No | — | Up to 80 | — | Only the holder sees it |
| CRD-S02.expires_on | Link ends on | Date | Yes | In 6 months | 1 day to 24 months | "Choose a date within 24 months" | |
| CRD-S02.export_format | Format | Radio | Export | Signed file | 3 formats | — | |

### CRD-S03 Add a credential

| Aspect | Specification |
|---|---|
| Route | `/credentials/new` |
| Purpose | Bring in proof from elsewhere and label it honestly |
| Access | Signed-in person |
| From / to | CRD-S01 / CRD-S02; [external] a wallet or issuer the holder connects (INT-54) |
| Layout | LT-FORM in steps: file or link, check result, proof of control, skills |
| Sections | Uploader (CMP-14); result with four separate checks in words; skill mapping to confirm |
| Data | CRD-E02 |
| Actions | CRD-P03, CRD-P46 |
| States | Partly passed: "The signature is valid, but we don't know this issuer." In R1 to R3 only the uploaded kind is offered |
| Small screen | Steps |
| Accessibility | Each check has text, not only a mark |
| Analytics | `credential_added` with check result |
| Features | CRD-F01, CRD-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S03.file | File | File | File or link | — | PDF, PNG, JPEG 10 MB; badge file 1 MB | "Choose a PDF, PNG or JPEG up to 10 MB" | |
| CRD-S03.url | Link | URL | File or link | — | `https` | "Enter a link that starts with https" | |
| CRD-S03.title | Title | Text | Upload | — | 5 to 120 | "Enter the title" | |
| CRD-S03.issuer_name | Issued by | Organization picker | Upload | — | Free text allowed, 160 | "Enter who issued it" | |
| CRD-S03.issued_on | Date | Date | Upload | — | Not in the future | "Choose a past date" | |
| CRD-S03.expires_on | Valid until | Date | No | — | After issue | "Must be after the issue date" | |
| CRD-S03.proof_code | Code sent to the address in the badge | Text | Import | — | 6 digits | "This code is wrong or too old" | |

### CRD-S04 Templates

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/credentials/templates`, `/{templateId}` |
| Purpose | Define what a certificate or badge means |
| Access | `credentials.template.read`, `credentials.template.manage` |
| From / to | [rail] Learning, Certificates / CRD-S05 |
| Layout | LT-LIST, then LT-FORM with live preview |
| Sections | List with use count; editor; preview of certificate and public page |
| Data | CRD-E01 |
| Actions | CRD-P10, CRD-P11, CRD-P12, CRD-P13 |
| States | Unverified organization: "Verify your organization before you publish a template." Empty: "Say what people must do to earn it. That text appears on every certificate." |
| Small screen | Preview on its own tab |
| Accessibility | Colour contrast of the design is checked |
| Analytics | `template_published` |
| Features | CRD-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S04.kind | Kind | Radio | Yes | Certificate | 4 kinds | — | |
| CRD-S04.title | Title | Text | Yes | — | 5 to 120 | "Enter a title of at least 5 characters" | |
| CRD-S04.criteria | What must someone do? | Text area | Yes | — | 50 to 2,000 | "Describe the criteria in at least 50 characters" | Public |
| CRD-S04.assessment_basis | How is it checked? | Radio | Yes | — | 5 values | "Choose how it is checked" | Sets the evidence level, shown beside |
| CRD-S04.conditions | Conditions | Text area | Tested, controlled | — | Up to 1,000 | "Describe supervision and identity check" | Public |
| CRD-S04.skills | Skills | Skill picker with level | No | — | Up to 20 | — | |
| CRD-S04.valid_months | Valid for | Number | No | No expiry | 1 to 120 | "Enter 1 to 120 months" | |
| CRD-S04.logo | Logo | File | No | Organization logo | JPEG, PNG or WebP, 1 MB | "Use a JPEG, PNG or WebP up to 1 MB" | |
| CRD-S04.signatory | Signed by, title | Two text fields | No | — | 80 each | — | |

### CRD-S05 Issue

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/credentials/issue` |
| Purpose | Issue by hand to one or many |
| Access | `credentials.credential.issue` with step-up |
| From / to | CRD-S04 / CRD-S06 |
| Layout | LT-FORM: recipients, preview, confirm |
| Sections | Rows or CSV with template file; preview with problems by row; confirmation naming the organization; progress (PAT-25) and report |
| Data | CRD-E02 |
| Actions | CRD-P14 |
| States | Partly refused: "95 issued, 5 need attention" with a download |
| Small screen | Single recipients only |
| Accessibility | Row problems linked from the summary |
| Analytics | `credentials_issued` with count class |
| Features | CRD-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S05.template_id | Template | Select | Yes | — | Published | "Choose a template" | |
| CRD-S05.recipient | Person or email | Picker | One of | — | Valid address | "Enter a valid email" | |
| CRD-S05.recipients_file | CSV file | File | One of | — | 5,000 rows | "Use at most 5,000 rows" | |
| CRD-S05.printed_name | Name | Text | Yes | From account | 1 to 160 | "Enter a name" | Holder confirms |
| CRD-S05.issued_on | Date earned | Date | Yes | Today | Not in the future | "Choose today or earlier" | |

### CRD-S06 Issued register

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/credentials`, `/{credentialId}` |
| Purpose | Find, correct, suspend and revoke |
| Access | `credentials.credential.read`; change `credentials.credential.revoke` |
| From / to | [rail] Learning, Certificates / CRD-S13 |
| Layout | LT-LIST with preview |
| Sections | Search by name or code; status; history; action dialog showing who is affected (PAT-08, PAT-16); for a credential awaiting claim "Cancel" and "Change address"; bulk revocations waiting for the second person |
| Data | CRD-E02, CRD-E03 |
| Actions | CRD-P15, CRD-P16, CRD-P17, CRD-P18, CRD-P19, cancel or re-address CRD-P49, approve a bulk revoke CRD-P48 |
| States | Empty: "Nothing issued yet." Over 50: "A second person must confirm this." |
| Analytics | `credential_status_changed` |
| Features | CRD-F02, CRD-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S06.action | Action | Radio | Yes | — | Correct, suspend, end suspension, revoke | "Choose an action" | |
| CRD-S06.reason_class | Reason | Select | Yes | — | List of CRD-B08 | "Choose a reason" | |
| CRD-S06.reason | Explanation for the holder | Text area | Yes | — | 20 to 1,000 | "Write at least 20 characters" | Holder reads it |
| CRD-S06.corrected_name | Corrected name | Text | Correct | Present | 1 to 160 | "Enter a name" | |
| CRD-S06.corrected_dates | Corrected dates | Dates | Correct | Present | Issue before expiry | "Check the dates" | |
| CRD-S06.review_by | Decide by | Date | Suspend | In 14 days | Up to 30 days | "Choose a date within 30 days" | |
| CRD-S06.new_email | New address | Email | To change address | — | A valid address | "Enter a valid address" | The old link stops |
| CRD-S06.second_person | Who confirms? | Person picker | Revoke over 50 | — | Holds revoke permission; not yourself | "Choose another person" | |

### CRD-S07 Public check

| Aspect | Specification |
|---|---|
| Route | `/verify`, `/verify/{code}`, `/verify/not-me/{token}` |
| Purpose | Answer "is this valid today?" to anyone |
| Access | Public, not indexed |
| From / to | [link] QR code or link, [footer] / CRD-S02 for the holder, ORG-S10 |
| Layout | LT-FOCUS |
| Sections | Code field; status in words; name, title, issuer, dates, criteria, conditions, evidence level explained; "Compare the name with the document"; genuine address note; "Report a problem"; on the not-me link from a claim email: issuer and title, "This is not me" with a confirm step, no account |
| Data | CRD-E02, CRD-E07 |
| Actions | CRD-P21, CRD-P24; keys for outside checkers CRD-P22, CRD-P23; refuse a claim CRD-P50 |
| Validation | Code 26 letters or digits; spaces, hyphens and case ignored. Report text up to 1,000 characters |
| States | Valid, "Was valid until", "On hold", "Revoked on", "Replaced", "The holder has ended this link", "We don't know this code. Check for typing mistakes."; after refusal: "We cancelled this invitation and erased your address." |
| Small screen | Status fills the first view |
| Accessibility | Works without scripts; status is the first text after the heading |
| Analytics | `credential_checked` with status only, no code |
| Features | CRD-F03 |

### CRD-S08 Ask for verification

| Aspect | Specification |
|---|---|
| Route | `/credentials/verify`, `/credentials/verify/{requestId}` |
| Purpose | Have a job, degree or licence confirmed, and find another way if nobody answers |
| Access | Signed-in person |
| From / to | Claim on the profile, CRD-S01 / CRD-S01, CRD-S12 |
| Layout | LT-FORM: claim, route, consent, follow |
| Sections | Exact fields to be sent; receiver; consent; timeline; next steps |
| Data | CRD-E04, CRD-E05 |
| Actions | CRD-P25, CRD-P26, CRD-P27, CRD-P28 |
| States | No reply: "Example Ltd did not answer in 14 days. This happens often and says nothing about you. Others see only 'Not verified'." with next steps. Contact refused: "This contact can't be used" with another route. Changes: both versions and "Use these dates" or "Contest" |
| Small screen | Steps |
| Analytics | `verification_requested`, `verification_route_changed` |
| Features | CRD-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S08.claim_id | Job, degree or licence | Select | Yes | From the page | Organization, title and dates filled | "Add the dates to this job first" | |
| CRD-S08.route | How | Radio | Yes | Organization | Routes open for this claim | "Choose a way" | |
| CRD-S08.contact | Work email of a contact | Email | External, manager | — | Not a free-mail domain | "Use an address at the organization" | Staff check the domain |
| CRD-S08.contact_relation | Who is this? | Select | Manager | — | Former manager, HR, registrar | "Choose who this is" | |
| CRD-S08.documents | Documents | File | Documents | — | 5 of 10 MB; PDF, PNG, JPEG | "Choose up to 5 files" | "Cover numbers and pay that we don't need" |
| CRD-S08.consent | Send these details to Example Ltd | Checkbox | Yes | Off | Ticked | "We need your agreement to send this" | |

### CRD-S09 Verification inbox

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/verifications` |
| Purpose | Answer claims quickly and only on facts |
| Access | `credentials.verification.respond` |
| From / to | PLT-S01, PLT-S03 / [next] next request, or the empty inbox when none waits |
| Layout | LT-LIST with preview |
| Sections | Due dates; claim fields with a tick for each; four answers; skills; row-by-row list answering |
| Data | CRD-E04, CRD-E05 |
| Actions | CRD-P29, CRD-P30 |
| States | Empty: "No requests. When someone names your organization on a job or degree, they can ask you to confirm it here." Own claim: "You can't answer a request about yourself" |
| Small screen | One request per page |
| Accessibility | Answers reachable by keyboard shortcuts that can be turned off |
| Analytics | `verification_answered` with outcome |
| Features | CRD-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S09.outcome | Your answer | Radio | Yes | — | Confirm, confirm with changes, not right, unable to answer | "Choose an answer" | |
| CRD-S09.changed_fields | Correct values | Same as the claim | With changes | Claimed values | At least one changed | "Change at least one field" | Title or degree, dates |
| CRD-S09.confirmed_skills | Skills you can confirm | Checkboxes | No | None | From the claim | — | Gives E2 |
| CRD-S09.private_reason | Why is it not right? | Text area | Not right | — | 20 to 500 | "Write at least 20 characters" | "Only this person reads it. Don't write about performance" |
| CRD-S09.tie | Do you have a family or money tie to this person? | Radio | Yes | — | None, family tie, money tie | "Choose an answer" | With a tie another member answers; if there is none, the result stays at E1 at most |

### CRD-S10 Answer by link

| Aspect | Specification |
|---|---|
| Route | `/verify/answer/{token}` |
| Purpose | Let an organization without an account answer |
| Access | Holder of a single-use link |
| From / to | [email] single-use link / [stay] thank-you state; ORG-S01 for organization sign-up |
| Layout | LT-FOCUS |
| Sections | Who asks and why; what TalentSphere is; claim; the fields of CRD-S09; own name and role; who named you, why, and how long your address is kept; "I am not the right person" and "Do not contact me again", both without an account; the tie question of CRD-S09 |
| Data | CRD-E04, CRD-E05 |
| Actions | CRD-P31, CRD-P32 |
| Validation | CRD-S09 fields plus the two below |
| States | Ended: "This link has been used or has ended. No action is needed." |
| Accessibility | No account, no challenge puzzle |
| Features | CRD-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S10.answerer_name | Your name | Text | Yes | — | 2 to 160 | "Enter your name" | Kept in the audit record |
| CRD-S10.answerer_role | Your role | Text | Yes | — | 2 to 80 | "Enter your role" | Shown to the person |

### CRD-S11 Identity check

| Aspect | Specification |
|---|---|
| Route | `/settings/account/identity` |
| Purpose | Confirm a real person with the least data |
| Access | Adults, own account |
| From / to | MNT-S01, PAY-S10, ASM-S08, IDN-S09 settings / [external] the identity provider, then [return] the screen that opened it |
| Layout | LT-FOCUS |
| Sections | "Why", "Who checks", "What we keep" and "What we never get" lists; country and method; consent (PAT-15); state; withdraw |
| Data | CRD-E06 |
| Actions | CRD-P35, CRD-P36 |
| States | Failed: "The check could not be completed. This does not affect your account. Try again or ask for a manual check." Waiting: "Usually minutes, at most 2 working days for a manual check" |
| Small screen | Continues on the phone by QR code |
| Accessibility | Manual route offered from the first page |
| Analytics | `identity_check_started`, `identity_check_ended` without the result |
| Features | CRD-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S11.country | Country of your document | Select | Yes | Account country | Open countries | "Choose a country" | |
| CRD-S11.method | How | Radio | Yes | Automatic | Listed for the country | "Choose a way" | At least 2 document types |
| CRD-S11.legal_name | Name on the document | Text | Yes | Profile name | 1 to 160 | "Enter the name as on the document" | Erased once the match is decided, at the latest after 30 days |
| CRD-S11.consent | I agree to this check | Checkbox | Yes | Off | Ticked | "We need your agreement" | |

### CRD-S12 Dispute

| Aspect | Specification |
|---|---|
| Route | `/credentials/disputes/new`, `/credentials/disputes/{disputeId}` |
| Purpose | Contest a wrong credential, revocation or answer |
| Access | The person concerned |
| From / to | CRD-S02, CRD-S08, SKL-S02 / [stay] the dispute and its state on this screen |
| Layout | LT-FORM, then status timeline (PAT-22) |
| Sections | What is contested; form; who has it now and until when; answers; "Ask TalentSphere to decide" |
| Data | CRD-E08 |
| Actions | CRD-P39, CRD-P40, CRD-P43 |
| States | Sent: "Example Institute has until 14 March. If they don't answer, we decide." |
| Analytics | `dispute_opened` |
| Features | CRD-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S12.wrong_part | What is wrong? | Radio | Yes | — | Name, dates, title, status, answer, not mine | "Choose what is wrong" | |
| CRD-S12.statement | Tell us what is right | Text area | Yes | — | 30 to 3,000 | "Write at least 30 characters" | The issuer reads it |
| CRD-S12.files | Files | File | No | — | 5 of 10 MB | "Choose up to 5 files" | |

### CRD-S13 Dispute handling

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/credentials/disputes/{disputeId}`; staff `/cases/{caseId}` |
| Purpose | Answer as issuer, or decide as platform |
| Access | `credentials.dispute.respond`; staff `credentials.dispute.decide` |
| From / to | Notice, CRD-S06 / CRD-S06 |
| Layout | LT-DETAIL |
| Sections | Statement, credential history, earlier answers, form |
| Data | CRD-E08, CRD-E03 |
| Actions | CRD-P41, CRD-P42, CRD-P44 |
| States | Late: "The platform is deciding this now." |
| Features | CRD-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S13.answer | Answer | Radio | Yes | — | Issuer: correct or refuse. Staff: corrected, upheld, rejected | "Choose an answer" | |
| CRD-S13.corrected_fields | Corrected values | Name, dates, title | If correcting | Present | As CRD-S06 | "Change at least one field" | |
| CRD-S13.reason | Explanation | Text area | Yes | — | Issuer 20, staff 50, up to 2,000 | "Explain your answer" | Sent to the person |

### CRD-S14 Verification desk

| Aspect | Specification |
|---|---|
| Route | Staff host `/verifications/claims`, `/verifications/identity`; keys at `/config/issuer-keys` |
| Purpose | Check contacts, documents and identity exceptions |
| Access | `credentials.verification.review`, `credentials.identity_check.review`; keys `credentials.signing_key.rotate` |
| From / to | TRS-S21 / [next] next item, or the desk when none waits |
| Layout | LT-LIST with preview |
| Sections | Queue by due date; contact with domain findings; documents in a protected viewer without download; identity exceptions show only two names and the match result; quality samples with the first result hidden; "I know this person"; issuer keys |
| Data | CRD-E04, CRD-E05, CRD-E06, CRD-E09 |
| Actions | CRD-P33, CRD-P34, CRD-P38, CRD-P47 |
| States | Empty: "Nothing to check." |
| Small screen | Not supported; states it |
| Features | CRD-F04, CRD-F05, CRD-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| CRD-S14.decision | Decision | Radio | Yes | — | By item kind | "Choose a decision" | |
| CRD-S14.source_checked | Where did you check the domain? | Text | Contact | — | 5 to 500 | "Name an independent source" | Not a source from the claimant |
| CRD-S14.reason | Reason | Text area | Yes | — | 20 to 1,000 | "Give a reason" | |

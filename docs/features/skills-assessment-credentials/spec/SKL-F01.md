# SKL-F01 Skill taxonomy

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

A taxonomy that cannot change becomes wrong; one that changes without care breaks profiles, posts and tests. The answer is releases with an impact report and explicit remapping.

| Aspect | Specification |
| --- | --- |
| Objective | One governed vocabulary of skills, role profiles, level descriptors, synonyms and relations, used by every domain |
| Users | All people (search and propose); taxonomy editors; platform admins; all domains |
| User story | SKL-F01.U1 As a job seeker, I want "ReactJS" and "React" to mean the same skill, so that I am found by either word.<br>SKL-F01.U2 As a taxonomy editor, I want to see who is affected before I merge or split a skill, so that I do not damage records.<br>SKL-F01.U3 As a person whose skill was split, I want to choose what applies to me, so that my record stays true |
| Preconditions | A first release exists (seeded, reviewed and published in R1). Editors have staff access with step-up sign-in |
| Trigger | A search or picker use; a proposal; a scheduled quarterly release (config) or an urgent correction |
| Main flow | 1. An editor opens a draft release and adds changes: add, rename, add synonym, merge, split, retire, change relation, change descriptor.<br>2. The system checks each change for loops, duplicates and missing translations.<br>3. The system computes the impact: people, evidence, posts, courses, questions and role profiles touched by each change.<br>4. The editor writes release notes and submits.<br>5. A second person approves.<br>6. On publication the release gets the next number, SKL-V04 is sent and remapping jobs run.<br>7. People with a split skill are asked to choose |
| Alternative flows | A person proposes a term from any skill picker: it is saved to the person's record as original wording with the nearest skill or with no mapping, and enters the proposal queue. The approver returns the draft with comments. An urgent correction uses the same steps with one change |
| Result | Every domain works on one published release number. Old IDs resolve to their successor |
| Rules | SKL-B01, SKL-B02, SKL-B03, SKL-B04, SKL-B05, SKL-B19 |
| Input | Names and synonyms per language, description, relations, descriptors, change notes, source reference |
| Output | Searchable skills, public skill pages, release notes, impact report |
| Permissions | Read: public. Propose: signed-in person. Draft: `skills.taxonomy.manage`. Approve and publish: `skills.taxonomy.publish` and not the author |
| Validation | Preferred name 2 to 80 characters, unique per language after normalizing case, spaces and punctuation. A synonym may point to more than one skill only if a disambiguation label is given. No loops in broader or prerequisite relations. A merge has one target; a split has 2 to 10 targets |
| Errors | "Another active skill already has this name", with a link. "This change would create a loop: A, B, A". "You wrote this release, so another person must approve it" |
| Edge cases | A chain of merges resolves to the final target. A term proposed by many people is one proposal with a count. A name used by two fields ("Spring") shows a label for each. A release published during a test does not change that test |
| Depends on | TRS-F07 |
| Integrations | INT-43, INT-41; SKL-V04 |
| Screens / Data / API | SKL-S01, SKL-S03, SKL-S08, SKL-S09 / SKL-E01, SKL-E02, SKL-E07 / SKL-P01, SKL-P02, SKL-P03, SKL-P15, SKL-P25, SKL-P26, SKL-P27, SKL-P28, SKL-P29, SKL-P30, SKL-P31, SKL-P32, SKL-P33 |

| ID | The system must |
| --- | --- |
| SKL-F01.R1 | Return matching skills for a typed prefix, synonym or common misspelling in the person's language and in English, with the preferred name, kind and disambiguation label |
| SKL-F01.R2 | Give each published release a rising number, a publication time and notes, and record on every remap the release that caused it |
| SKL-F01.R3 | Refuse approval of a release by any person who drafted a change in it |
| SKL-F01.R4 | Show, before submission, the count of person skills, evidence items, open posts, published courses, questions and role profiles touched by each change |
| SKL-F01.R5 | After a merge, move person skills to the target. If the person already holds the target, combine them: keep the higher claimed level, all evidence and the earlier start date |
| SKL-F01.R6 | After a split, keep the old skill visible with the label "Choose what applies" and offer the targets; never choose for the person |
| SKL-F01.R7 | Keep `original_skill_id` on evidence and resolve any retired, merged or split ID on every read operation |
| SKL-F01.R8 | Complete remapping of all records within 24 hours of publication (config), resume after a failure without repeating finished records, and report the remaining count to staff |
| SKL-F01.R9 | Show the source classification, its version, its licence text and a mark for changed entries on the public skill page |
| SKL-F01.R10 | Tell the proposer of a skill the result and offer the mapped skill (GAP-490) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F01.A1 | Given "ReactJS" is a synonym of React, when a person types "reactjs", then React is the first result | SKL-F01.T1 | API |
| SKL-F01.A2 | Given an editor drafted a release, when the same editor approves it, then the action is refused and the release stays in review | SKL-F01.T2 | security |
| SKL-F01.A3 | Given a person holds A (level 2) and B (level 3) and A is merged into B, when remapping runs, then one skill B at level 3 has the evidence of both | SKL-F01.T3 | integration |
| SKL-F01.A4 | Given skill C is split into D and E, when the person has not chosen, then C and its evidence stay visible with "Choose what applies" and neither D nor E is added | SKL-F01.T4 | integration |
| SKL-F01.A5 | Given the remap job stops half-way, when it restarts, then every record is remapped exactly once | SKL-F01.T5 | integration |
| SKL-F01.A6 | Given a change that makes a broader-skill loop, when it is saved, then it is refused and the loop is named | SKL-F01.T6 | unit |
| SKL-F01.A7 | Given a proposed skill mapped to another, when the release is published, then the proposer is told and offered the mapped skill | SKL-F01.T7 | integration |

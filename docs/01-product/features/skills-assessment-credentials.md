# Skills, assessment and credentials

This group turns "I can do this" into something another person can check. **SKL** owns the skill vocabulary and the evidence behind each skill. **ASM** runs practice, tests and interviews and produces scores. **CRD** issues, verifies, shares and withdraws credentials. Entity details are in the [data part](../../02-architecture/data/skills-assessment-credentials.md), contracts in the [API part](../../02-architecture/api/skills-assessment-credentials.md), screens in the [screen part](../../03-experience/screens/skills-assessment-credentials.md) and work packages in the [backlog part](../../05-project-management/backlog/skills-assessment-credentials.md). Feature identity and releases are in the [catalogue](../FEATURE_CATALOG.md).

## Permissions

Permission names, their sensitivity and the roles that hold them are in [access control](../../02-architecture/ACCESS_CONTROL.md) (sections 8.5 to 8.7). The platform's own question bank, exams and certificates belong to the platform organization, so the organization screens and operations serve them too. An independent instructor uses the same tools for questions and tests in a personal context.

## SKL — Skills and evidence

SKL gives every other domain one language for skills and one honest answer to "how do we know?". It keeps three things apart that other products merge: what a person **claims** (a level), what **proof** exists (E0 to E4) and how **fresh** that proof is. It does not score tests (ASM), check documents (CRD) or advise on careers (CAR). It never computes a score for a person.

### SKL business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| SKL-B01 | Every domain refers to a skill by its ID. Free text is kept only as the original wording beside the ID, and is never used for matching | One vocabulary; prevents silent mismatches |
| SKL-B02 | A skill ID is permanent. A rename keeps the ID. A merged or retired skill keeps its row and stays readable | Old applications and credentials must stay meaningful |
| SKL-B03 | The taxonomy changes only through a published release. The person who drafts a release cannot approve it | Two-person control over data that every domain relies on |
| SKL-B04 | Remapping: a rename needs no action; a merge moves records automatically; a split keeps the old skill on the person's record until the person chooses; a retirement keeps the record and labels it "No longer in the taxonomy". Evidence is never deleted and its level never changes because of a release | A machine cannot know which half of a split skill someone has |
| SKL-B05 | Skill level has four steps: 1 Foundation, 2 Working, 3 Advanced, 4 Expert. Each has a written descriptor; a skill may have its own descriptors | Four steps can be told apart by a reviewer; finer scales are guesswork |
| SKL-B06 | A claimed level and a proof level are always shown as two facts. A claim without active evidence is E0 "Claimed" | Honesty without punishing people who have no proof yet |
| SKL-B07 | A person can hold up to 100 skills (config) and feature up to 10 (config) | Stops keyword stuffing; assumption to be tuned |
| SKL-B08 | The evidence level comes only from the derivation table below. A producer cannot ask for a higher level | One scale, owned by SKL |
| SKL-B09 | The proof level of a skill is the highest level among its active evidence. The number of items never raises it | Many weak proofs are not a strong proof |
| SKL-B10 | Evidence expires on the date given by its source. Without a source date: E3 from a test 24 months (config), E4 from a controlled exam 24 months (config), E1 and E2 never expire but age | Scored results describe a moment; confirmations describe a fact |
| SKL-B11 | Freshness is separate from the level: "Recent" up to 24 months, "Ageing" 24 to 36 months, "Old" after 36 months (config, can differ by skill) | Fast-moving tools age faster than durable skills |
| SKL-B12 | Evidence is never edited. A correction creates a new record that supersedes the old one, and both stay in the history | Employers may have relied on the first version |
| SKL-B13 | Conflicts: if two active items show different achieved levels, both are shown and the item with the higher evidence level leads; on a tie the newer one leads. A failed or lower later test is private to the person and never becomes evidence | Different conditions measure different things; failure must not be published |
| SKL-B14 | Revocation affects only the named evidence and whatever was derived from it. The skill stays on the person's record with its next highest proof | A withdrawn badge does not remove a skill |
| SKL-B15 | An endorser needs an accepted connection, a shared context that both records show (organization, project, course, contract or community), and either the skill at E2 or higher or a stated supervising relationship. One endorsement per endorser and skill. Mutual endorsements of the same skill within 30 days (config) are shown as E1, not E2 | Endorsements without context carry no information |
| SKL-B16 | Evidence is private when it is created, except that the proof level follows the visibility of the skill itself. The person chooses which details others see | The person owns the record |
| SKL-B17 | Requirements in a job post are decided by the employer. A role profile is a reference and never changes a published post | One owner for each decision |
| SKL-B18 | A demand figure needs at least 30 posts from at least 5 employers in the period (config). Below that the place shows "Not enough data" | Small samples mislead and can identify an employer |
| SKL-B19 | Skills taken from an outside classification keep their source, version and licence text, and changes to them are marked | Assumption: the first release is seeded from ESCO, which is reported to be reusable with attribution |
| SKL-B20 | Renewal is never compulsory. An expired or old proof is never described as a lost skill | Avoids pressure and false statements |

### How evidence gets its level

A fact and a skill are different subjects. A verified job proves that the job was held (a **claim** subject). It proves a skill only to the extent that someone confirmed or tested that skill (a **skill** subject). Each evidence record names one subject.

| Level | Source and condition | Producer (event) | Expiry |
| --- | --- | --- | --- |
| E0 | The person added the skill. No evidence record is written | SKL-F02 | — |
| E1 | Course completed without graded work | LRN (LRN-V03) | None |
| E1 | Published project that lists the skill | PRJ (PRJ-V01) | None |
| E1 | Event attended | EVT (EVT-V03) | None |
| E1 | Accepted community answer tagged with the skill | COM (COM-V02) | None |
| E1 | Uploaded or imported credential that could not be checked, or a document that staff reviewed without an answer from the issuer | CRD (CRD-V03) | As printed on it |
| E2 | Contribution confirmed by a named collaborator | PRJ (PRJ-V02) | None |
| E2 | Endorsement that meets SKL-B15 | SKL-F04 | None |
| E2 | Client confirmed the work, with the client's consent | FRL (FRL-V03) | None |
| E2 | Supervisor of a verified job or internship confirmed the skill by name | CRD, CAM (CRD-V03, CAM-V02) | None |
| E3 | Test passed in `open` or `standard` mode with a published pass mark, not a practice or mock attempt | ASM (ASM-V02) | 24 months (config) |
| E3 | Graded assignment, project or capstone, or a course that includes graded work linked to the skill | LRN (LRN-V03, LRN-V04) | 24 months (config) |
| E3 | Contest result with a published method and at least one solved problem that needs the skill | EVT (EVT-V04) | 24 months (config) |
| E3 | Imported credential with a valid signature from a recognized issuer, matched to the holder, that states an assessment of the skill | CRD (CRD-V03) | As stated in it |
| E4 | Passed validation exam in `controlled` mode with a passed identity check | ASM and CRD (ASM-V02, CRD-V01) | 24 months (config) |
| E4 | Credential from a verified issuer whose template declares a controlled, identity-checked assessment of the skill | CRD (CRD-V01) | As set by the template |
| E4, claim only | Employment, degree or licence confirmed by the responsible organization | CRD (CRD-V03) | As set by the source |

A hiring test creates evidence only when its definition allows it and the candidate agrees after seeing the result. An attempt under integrity review creates nothing until the review clears it. A validation exam pass and the badge issued for it are one proof: the badge record supersedes the attempt record.

### SKL life cycles

Skill:

```mermaid
stateDiagram-v2
  [*] --> proposed: term suggested
  proposed --> active: accepted in a published release
  proposed --> rejected: duplicate or out of scope
  active --> merged: replaced by one skill
  active --> split: replaced by several
  active --> retired: no longer used
```

Taxonomy release:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> in_review: submitted with impact report
  in_review --> draft: changes requested
  in_review --> approved: second person approves
  approved --> published: goes live, remapping starts
  published --> superseded: next release published
  draft --> discarded
```

Evidence:

```mermaid
stateDiagram-v2
  [*] --> active: source fact accepted
  active --> suspended: source under dispute or review
  suspended --> active: source cleared
  active --> expired: valid_until passed
  active --> superseded: newer version of the same proof
  active --> revoked: source revoked or voided
  suspended --> revoked: source revoked or voided
  expired --> revoked: source revoked later
```

Endorsement:

```mermaid
stateDiagram-v2
  [*] --> requested: subject asks
  [*] --> offered: endorser writes unasked
  requested --> offered: endorser writes
  requested --> declined: endorser declines or 30 days pass
  offered --> accepted: subject accepts
  offered --> declined: subject declines
  accepted --> withdrawn: endorser withdraws
  accepted --> removed: subject removes
```

### SKL-F01 Skill taxonomy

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
| Screens / Data / API | SKL-S03, SKL-S08, SKL-S09 / SKL-E01, SKL-E02, SKL-E07 / SKL-P01, SKL-P02, SKL-P03, SKL-P15, SKL-P25, SKL-P26, SKL-P27, SKL-P28, SKL-P29, SKL-P30, SKL-P31, SKL-P32, SKL-P33 |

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

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F01.A1 | Given "ReactJS" is a synonym of React, when a person types "reactjs", then React is the first result | SKL-F01.T1 | API |
| SKL-F01.A2 | Given an editor drafted a release, when the same editor approves it, then the action is refused and the release stays in review | SKL-F01.T2 | security |
| SKL-F01.A3 | Given a person holds A (level 2) and B (level 3) and A is merged into B, when remapping runs, then one skill B at level 3 has the evidence of both | SKL-F01.T3 | integration |
| SKL-F01.A4 | Given skill C is split into D and E, when the person has not chosen, then C and its evidence stay visible with "Choose what applies" and neither D nor E is added | SKL-F01.T4 | integration |
| SKL-F01.A5 | Given the remap job stops half-way, when it restarts, then every record is remapped exactly once | SKL-F01.T5 | integration |
| SKL-F01.A6 | Given a change that makes a broader-skill loop, when it is saved, then it is refused and the loop is named | SKL-F01.T6 | unit |

### SKL-F02 Personal skill record

| Aspect | Specification |
| --- | --- |
| Objective | One list of the skills a person says they have, each with level, recency and proof status |
| Users | All individuals; viewers allowed by the profile's visibility |
| User story | SKL-F02.U1 As a graduate, I want to add skills quickly and see which have proof, so that I know what to strengthen.<br>SKL-F02.U2 As a recruiter, I want claims and proof shown apart, so that I can judge them |
| Preconditions | An account with a profile. The taxonomy has a published release |
| Trigger | The person opens "Skills", adds one during onboarding, confirms one from a résumé import, or evidence arrives for a skill not yet listed |
| Main flow | 1. The person searches and picks a skill.<br>2. They choose a level by reading four descriptors and, if they wish, years of use and last used year.<br>3. The skill is saved as "Claimed".<br>4. If evidence for that skill already exists, it is linked and the proof level appears.<br>5. The person orders skills and features up to 10 |
| Alternative flows | Evidence arrives first: the skill is offered as a suggestion ("Your exam supports SQL. Add it?") and is not added without consent. A term is not found: the person proposes it (SKL-F01). A résumé import gives a list to confirm |
| Result | The record is saved, the profile shows it according to its visibility, and SKL-V03 is sent |
| Rules | SKL-B05, SKL-B06, SKL-B07, SKL-B09, SKL-B16 |
| Input | Skill, claimed level, years of use, last used year, featured flag, order, visibility |
| Output | Skill list with claimed level, proof level, freshness and count of proof items |
| Permissions | The owner edits. Others read what PRO visibility allows |
| Validation | Level required. Years 0 to 60. Last used year from 1950 to the current year. No duplicate skill |
| Errors | "You already have this skill" with a link. "You can list 100 skills. Remove one to add another" |
| Edge cases | Removing a skill with evidence hides the evidence but keeps it in the ledger; adding the skill again links it back. A retired skill can stay but cannot be newly added. Two devices edit the order: the later save with a stale version gets the conflict choice |
| Depends on | SKL-F01, PRO-F02 |
| Integrations | INT-03, INT-15; SKL-V03, PRO-V03 |
| Screens / Data / API | SKL-S01, SKL-S02 / SKL-E04 / SKL-P06, SKL-P07, SKL-P08, SKL-P09, SKL-P14 |

| ID | The system must |
| --- | --- |
| SKL-F02.R1 | Let a person add, change, order, feature and remove skills, up to 100 skills and 10 featured (config) |
| SKL-F02.R2 | Show the descriptor of each level before the person chooses one |
| SKL-F02.R3 | Show the claimed level and the proof level as separate, worded facts wherever a skill appears |
| SKL-F02.R4 | Offer, but not add, a skill for which evidence arrives and which the person has not listed |
| SKL-F02.R5 | Recompute the proof level within 60 seconds after evidence is recorded, suspended, expired or revoked |
| SKL-F02.R6 | Hide a removed skill from every other person at once and keep its evidence in the owner's ledger |
| SKL-F02.R7 | Refuse a second record for the same person and skill, including after a merge |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F02.A1 | Given no evidence, when a person adds SQL at level 2, then it shows "Working, claimed" and proof level E0 | SKL-F02.T1 | UI |
| SKL-F02.A2 | Given five E1 items on a skill, when the proof level is computed, then it is E1 | SKL-F02.T2 | unit |
| SKL-F02.A3 | Given 100 skills, when another is added, then it is refused with the limit message | SKL-F02.T3 | API |
| SKL-F02.A4 | Given two requests that add the same skill at the same time, when both finish, then one record exists and one request gets `duplicate` | SKL-F02.T4 | integration |
| SKL-F02.A5 | Given a skill hidden by its owner, when another person reads the profile, then neither the skill nor its proof level is returned | SKL-F02.T5 | security |
| SKL-F02.A6 | Given an exam supports an unlisted skill, when the owner opens the list, then a suggestion appears and the public profile is unchanged | SKL-F02.T6 | E2E |

### SKL-F03 Evidence ledger

The ledger is what makes the platform different, so it accepts facts only from the domain that owns them. Nobody, including staff, can type in evidence.

| Aspect | Specification |
| --- | --- |
| Objective | Keep every proof behind a skill or claim with source, date, conditions, strength, status and history |
| Users | All individuals (owners); employers and institutions (readers by permission); producing domains |
| User story | SKL-F03.U1 As a job seeker, I want to see each proof and choose who sees it, so that I control my record.<br>SKL-F03.U2 As a recruiter, I want to know how a skill was proven and when, so that I can decide whether to test again.<br>SKL-F03.U3 As a person, I want to contest a wrong record, so that it does not harm me |
| Preconditions | The source is a registered producer. The subject person exists |
| Trigger | A producer's event from the derivation table; a status event from the source; the daily expiry job |
| Main flow | 1. A producer publishes a fact with the person, skills, source ID, conditions and dates.<br>2. SKL checks the producer, finds the derivation rule and sets the level.<br>3. SKL writes one evidence record per skill or claim and links it to the person skill if listed.<br>4. SKL-V01 is sent.<br>5. The owner gets a notice and chooses visibility.<br>6. A permitted reader opens the skill and sees source type, issuer, date, conditions, level, freshness and status |
| Alternative flows | The source is suspended: the evidence becomes `suspended` and stops counting. The source is corrected: a new record supersedes the old. The owner contests: the ledger opens the right path (dispute in CRD, regrade in ASM, or a report in TRS) and shows its progress |
| Result | One true current state per proof, and a history that is never rewritten |
| Rules | SKL-B08, SKL-B09, SKL-B10, SKL-B12, SKL-B13, SKL-B14, SKL-B16 |
| Input | Producer event; visibility choice; contest reason |
| Output | Evidence list and detail; proof level; public and recruiter views |
| Permissions | Owner reads all. Others read what the owner made visible, or what was frozen in an application the owner sent. `skills.evidence.revoke`, with a reason and a second person, for policy cases |
| Validation | Known producer, source type and derivation rule. `valid_until` after `occurred_on`. One record per source, source version, subject and person |
| Errors | An unknown combination is stored in the producer's failure queue, not guessed. The owner sees "This proof can't be opened right now", never a wrong level |
| Edge cases | The event arrives twice: one record. The revocation arrives before the issue event: the later issue event creates a record that is already revoked. Two accounts of one person were merged: evidence follows the surviving account. An application snapshot shows the state at the time of applying and the current state |
| Depends on | SKL-F02 |
| Integrations | INT-02, INT-05, INT-07, INT-13, INT-14, INT-26, INT-32, INT-33, INT-44; SKL-V01, SKL-V02, SKL-V05 |
| Screens / Data / API | SKL-S02 / SKL-E05 / SKL-P10, SKL-P11, SKL-P12, SKL-P13, SKL-P14, SKL-P34 |

| ID | The system must |
| --- | --- |
| SKL-F03.R1 | Create evidence only from a registered producer's event and set the level from the derivation table, ignoring any level sent by the producer |
| SKL-F03.R2 | Store subject, source type, source ID, issuer, date, conditions, level, valid-until date and derivation rule version on every record |
| SKL-F03.R3 | Keep exactly one record per person, subject, source and source version, however often the event is delivered |
| SKL-F03.R4 | Move evidence to suspended, expired, superseded or revoked within 60 seconds of the source event, and send the matching event |
| SKL-F03.R5 | Refuse any change to the facts of a record; only status, visibility and supersession may change |
| SKL-F03.R6 | Show the reason category of a revoked item only to the owner. Other people no longer see the item; an employer that received it in an application sees "No longer valid" and the date |
| SKL-F03.R7 | Give the owner a link to the correct dispute path from every item |
| SKL-F03.R8 | Never write a failed attempt, a private score or an open integrity review as evidence |
| SKL-F03.R9 | On account erasure, delete the person's evidence and send SKL-V02 with reason `erased` |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F03.A1 | Given a course completion without graded work, when LRN-V03 arrives with a requested level E3, then evidence is stored as E1 | SKL-F03.T1 | integration |
| SKL-F03.A2 | Given the same ASM-V02 event is delivered three times, when processing ends, then one evidence record exists | SKL-F03.T2 | integration |
| SKL-F03.A3 | Given a skill with E4 and E2 proof, when the E4 source is revoked, then the proof level becomes E2 within 60 seconds and REC receives SKL-V02 | SKL-F03.T3 | integration |
| SKL-F03.A4 | Given a verified employment without confirmed skills, when CRD-V03 arrives, then the claim has E4 evidence and no skill level changes | SKL-F03.T4 | integration |
| SKL-F03.A5 | Given an attempt was failed, when the ledger is read by anyone, then the attempt does not appear | SKL-F03.T5 | security |
| SKL-F03.A6 | Given a revocation arrives before its issue event, when the issue event arrives, then the record ends as revoked | SKL-F03.T6 | integration |
| SKL-F03.A7 | Given a person without permission guesses an evidence ID, when they request it, then the answer is 404 | SKL-F03.T7 | security |

### SKL-F04 Skill endorsement by qualified peers

| Aspect | Specification |
| --- | --- |
| Objective | Let someone who saw the work confirm a skill, in a stated context |
| Users | Professionals, former managers, classmates, project partners |
| User story | SKL-F04.U1 As a professional, I want a former manager to confirm how I used a skill, so that others can trust it.<br>SKL-F04.U2 As an endorser, I want to state exactly what I saw, so that I am not vouching for more |
| Preconditions | Both accounts are active and connected. The subject lists the skill |
| Trigger | The subject asks, or the endorser offers |
| Main flow | 1. The subject picks a skill, a shared context and up to 5 people.<br>2. The endorser sees the context, chooses the relationship, the level they observed and writes one or two sentences.<br>3. The system checks SKL-B15 and shows the endorser how it will appear.<br>4. The subject accepts.<br>5. Evidence is recorded and shown with the endorser's name, relationship and context |
| Alternative flows | The endorser declines; the subject sees only "Not given". The subject declines or later removes an endorsement. The endorser withdraws and the evidence is revoked. The endorser does not hold the skill and did not supervise: the text can still be given and is stored as E1 "Peer comment" |
| Result | An endorsement with context, or nothing visible |
| Rules | SKL-B08, SKL-B09, SKL-B15 |
| Input | Skill, context reference, relationship, observed level, statement |
| Output | Endorsement card; evidence E2 or E1 |
| Permissions | Connected signed-in adults. People aged 13 to 17 cannot give or receive endorsements |
| Validation | Statement 30 to 500 characters. Not oneself. 5 requests per skill and 20 requests a week (config) |
| Errors | "Choose something you both have on your record", "You already endorsed this skill" |
| Edge cases | The endorser's account is closed: the text stays as "Former member" and drops to E1, because nobody named stands behind it. A block between the two removes the endorsement. An endorsement loop inside a small group raises a signal for TRS |
| Depends on | SKL-F03, SOC-F01 |
| Integrations | INT-40; SKL-V01, SKL-V02, SOC-V03 |
| Screens / Data / API | SKL-S05, SKL-S02 / SKL-E06, SKL-E05 / SKL-P16, SKL-P17, SKL-P18, SKL-P19 |

| ID | The system must |
| --- | --- |
| SKL-F04.R1 | Require a shared context that both records show and a relationship chosen from colleague, manager, report, teacher, classmate, client, project partner or community peer |
| SKL-F04.R2 | Set E2 only when SKL-B15 is met and E1 otherwise, and tell the endorser before sending |
| SKL-F04.R3 | Publish nothing before the subject accepts |
| SKL-F04.R4 | Revoke the evidence within 60 seconds when the endorsement is withdrawn or removed, or when either person blocks the other |
| SKL-F04.R5 | Label mutual endorsements of the same skill given within 30 days (config) and hold them at E1 |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F04.A1 | Given a former manager in the same verified organization, when the endorsement is accepted, then E2 evidence shows name, relationship and context | SKL-F04.T1 | E2E |
| SKL-F04.A2 | Given two people endorse each other for Python within 30 days, when both are accepted, then both are E1 and labelled mutual | SKL-F04.T2 | integration |
| SKL-F04.A3 | Given no shared context, when an endorsement is submitted, then it is refused with the reason | SKL-F04.T3 | API |
| SKL-F04.A4 | Given an offered endorsement, when the subject has not accepted, then no other person can read it | SKL-F04.T4 | security |

### SKL-F05 Skill freshness

| Aspect | Specification |
| --- | --- |
| Objective | Show how old a proof is and suggest an easy way to renew it, without pressure |
| Users | All individuals; readers of the profile |
| User story | SKL-F05.U1 As a professional, I want to know which proof is about to expire, so that I can renew it when it suits me |
| Preconditions | The skill has at least one evidence item or a last used year |
| Trigger | A daily job; opening the skill |
| Main flow | 1. The job computes the freshness label from the newest active evidence or last used year.<br>2. The skill shows the label and the date.<br>3. 60 days (config) before an E3 or E4 item expires, the owner gets one notice with renewal options: retake, newer project, confirmation from work.<br>4. The person acts, snoozes for 90 days or turns the notices off for that skill |
| Alternative flows | The owner updates "last used": the label changes to "Used in 2026, proof from 2023" |
| Result | Honest dates beside the level |
| Rules | SKL-B10, SKL-B11, SKL-B20 |
| Input | Evidence dates, last used year, snooze choice |
| Output | Label, notice, renewal options |
| Permissions | Readers see the label wherever they see the skill. Notices go only to the owner |
| Validation | A skill-specific period is 6 to 120 months |
| Errors | If no renewal option exists: "No renewal is offered for this skill yet. Your proof keeps its date" |
| Edge cases | Periods count calendar months, so 31 August plus 6 months is the last day of February. Many items expire in one week: one combined notice |
| Depends on | SKL-F03 |
| Integrations | INT-16, INT-40; SKL-V03, SKL-V05 |
| Screens / Data / API | SKL-S01, SKL-S02 / SKL-E04, SKL-E05 / SKL-P06, SKL-P08, SKL-P11 |

| ID | The system must |
| --- | --- |
| SKL-F05.R1 | Show "Recent", "Ageing" or "Old" with the date it is based on, and never change the proof level because of age alone |
| SKL-F05.R2 | Send at most one notice for each expiring item and at most one combined notice a month |
| SKL-F05.R3 | Offer only renewal options that exist now and state the price if there is one |
| SKL-F05.R4 | Stop notices for a skill at once when the owner turns them off |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F05.A1 | Given an E2 item from 40 months ago, when the skill is shown, then it reads E2 and "Old" with the date | SKL-F05.T1 | unit |
| SKL-F05.A2 | Given an exam expires in 60 days, when the job runs on three days in a row, then one notice is sent | SKL-F05.T2 | integration |
| SKL-F05.A3 | Given notices are off for a skill, when its proof expires, then the label changes and no notice is sent | SKL-F05.T3 | integration |

### SKL-F06 Role and skill requirement maps

| Aspect | Specification |
| --- | --- |
| Objective | State what a role needs, from a curated profile and from live posts, so that people and employers use the same terms |
| Users | Job seekers, employers, institutions; CAR and JOB domains |
| User story | SKL-F06.U1 As a career switcher, I want to see what a data analyst role usually asks for, so that I can compare it with my record.<br>SKL-F06.U2 As a recruiter, I want a starting list of requirements, so that I write a fair and short post |
| Preconditions | A role profile exists in the published release, or an organization has its own |
| Trigger | Opening a role page; writing a post; setting a career goal |
| Main flow | 1. The person opens a role.<br>2. They see required and useful skills with levels, and for each the share of recent posts that ask for it when the sample is large enough.<br>3. Signed in, they see beside each skill their own proof level or "Not on your record".<br>4. A recruiter copies the list into a post and edits it |
| Alternative flows | An organization keeps its own role profile, copied from the platform's or written new, for its posts and internal roles. A post text gives suggested skills that the recruiter confirms one by one |
| Result | A requirement list with IDs that JOB and CAR can use |
| Rules | SKL-B01, SKL-B17, SKL-B18 |
| Input | Role, country, post text (for suggestions), requirement edits |
| Output | Requirement map with importance, level, observed share and sample size |
| Permissions | Platform role pages are public. Organization profiles: `skills.role_profile.manage` to edit, members to read |
| Validation | 1 to 30 requirements; at most 8 marked "must have" (config) with a warning above 6. Level 1 to 4 |
| Errors | "Choose at most 8 must-have skills. Long lists put good people off" |
| Edge cases | A requirement was merged: the map shows the new skill and the change note. Too few posts: curated map only, with "Not enough recent posts" |
| Depends on | SKL-F01, JOB-F01 |
| Integrations | INT-15, INT-43; JOB-V01 |
| Screens / Data / API | SKL-S04, SKL-S06 / SKL-E03, SKL-E08 / SKL-P04, SKL-P05, SKL-P20, SKL-P21, SKL-P22, SKL-P23 |

| ID | The system must |
| --- | --- |
| SKL-F06.R1 | Show each requirement with skill, importance (must have or useful), minimum level and origin (curated, observed or organization) |
| SKL-F06.R2 | Show an observed share only with its period, country and sample size, and only above the floor in SKL-B18 |
| SKL-F06.R3 | Suggest skills from post text as unconfirmed items; none enters a post without the recruiter's action. Release R1 matches names and synonyms; the AI service is used only from R2 |
| SKL-F06.R4 | Let an organization create, version and retire its own role profiles, visible only inside the organization until used in a post |
| SKL-F06.R5 | Leave published posts unchanged when a role profile changes |
| SKL-F06.R6 | Compare a signed-in person's record with the map one skill at a time and give no total or percentage |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F06.A1 | Given a role with 12 recent posts, when its page opens, then only the curated map is shown with "Not enough recent posts" | SKL-F06.T1 | API |
| SKL-F06.A2 | Given a signed-in person, when they compare, then each skill shows their proof level and no overall score appears | SKL-F06.T2 | UI |
| SKL-F06.A3 | Given a published post made from a profile, when the profile changes, then the post's requirements stay the same | SKL-F06.T3 | integration |
| SKL-F06.A4 | Given a member of another organization, when they request an organization's profile, then the answer is 404 | SKL-F06.T4 | security |
| SKL-F06.A5 | Given nine must-have skills, when the profile is saved, then it is refused with the limit message | SKL-F06.T5 | API |

### SKL-F07 Skill demand insight

| Aspect | Specification |
| --- | --- |
| Objective | Show which skills are asked for, where, and how sure the figure is |
| Users | Learners, institutions, employers |
| User story | SKL-F07.U1 As a placement officer, I want to see demand by region with its uncertainty, so that I can advise on curricula without overreacting |
| Preconditions | At least three monthly snapshots exist |
| Trigger | Opening the insight page; a monthly job |
| Main flow | 1. The job counts distinct open posts and employers per skill, role, region and month, after removing duplicates and promoted copies.<br>2. It stores a snapshot with sample size and a confidence label.<br>3. The person filters by role, region and period and sees a trend, a table and the method |
| Alternative flows | Below the floor the cell shows "Not enough data". A taxonomy release changes a skill: past figures are recalculated with a note |
| Result | A figure with a period, sample and method |
| Rules | SKL-B18 |
| Input | Filters |
| Output | Trend, table, CSV download, method text |
| Permissions | Public summary; filters for signed-in people; CSV needs an entitlement (PAY-F04) |
| Validation | Period of 1 to 36 months; one country at a time |
| Errors | "Not enough data for this place. Try a wider area" |
| Edge cases | One employer posts most of the roles: the label drops to "Low confidence" when one employer holds more than 40% (config). Figures cover posts on TalentSphere only, and the page says so |
| Depends on | SKL-F06, PLT-F09 |
| Integrations | INT-43; JOB-V01 |
| Screens / Data / API | SKL-S07 / SKL-E08 / SKL-P24 |

| ID | The system must |
| --- | --- |
| SKL-F07.R1 | Show each figure with period, region, number of posts, number of employers and a confidence label of high, medium or low |
| SKL-F07.R2 | Suppress every cell below the floor in SKL-B18, including in downloads and in totals that would reveal it |
| SKL-F07.R3 | Count a post once per month even if it is reposted, distributed or promoted |
| SKL-F07.R4 | State on the page that figures describe posts on the platform, not the whole labour market |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F07.A1 | Given a skill with 29 posts, when the page or CSV is opened, then the figure is suppressed in both | SKL-F07.T1 | API |
| SKL-F07.A2 | Given one job distributed to three channels, when the snapshot runs, then it counts once | SKL-F07.T2 | integration |
| SKL-F07.A3 | Given one employer holds 60% of the posts, when the figure is shown, then confidence is "Low" with the reason | SKL-F07.T3 | unit |

## ASM — Assessment and practice

ASM lets people practise, take tests that count and be interviewed on real work, and it lets authors write good questions once. It owns questions, tests, attempts, scores and integrity findings. It does not decide whether a candidate moves on (REC), whether a course is complete (LRN) or what a result is worth as proof (SKL). In the interface a timed assessment is called a "test". Three principles shape the domain: the server is the only clock, untrusted code never touches people or data, and a person decides every open answer and every integrity finding.

An assessment definition has one purpose: `practice`, `course`, `hiring`, `institution`, `validation`, `contest` or `mock`. The purpose fixes who sees the result and whether it can become evidence.

### ASM business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| ASM-B01 | A published question version or assessment version never changes. An attempt stays on the version it started with | Every score must be reproducible |
| ASM-B02 | Questions for the `practice` and `validation` pools need approval by a person who did not write them. For an organization's private pool this is a setting, on by default | Wrong questions harm people who cannot see the key |
| ASM-B03 | A validation question is served at most 500 times or to 25% of attempts in any 30 days (config), then rests for 180 days (config) or is retired. A question reported or found in public is `compromised` and leaves all new papers at once | Limits memorizing and leaks |
| ASM-B04 | Pools are separate. A question that was ever public, in practice or in a solution cannot enter the validation pool | A known question proves nothing |
| ASM-B05 | Code runs only inside the execution contract below. The API, the database and the reviewer's browser never run submitted code | Untrusted code is the highest technical risk of the group |
| ASM-B06 | Each job gets a new sandbox that is destroyed afterwards. It has no network, no secrets, no shared disk and no identity of the person | A break-out finds nothing useful |
| ASM-B07 | Hidden test inputs, expected outputs and their names are never sent to a test taker, a log, an error message or the AI service. The person sees a count passed per category if the test allows it | Keeps tests usable and fair |
| ASM-B08 | A platform failure never costs the person anything: the job is retried twice, then marked "We could not run this", the answer is kept, and time lost to a recorded platform incident is credited | Fairness |
| ASM-B09 | The server sets `deadline_at` when the attempt starts and decides what arrived in time. A client clock is only a display | Prevents clock changes and disputes |
| ASM-B10 | Answers are saved within 5 seconds of a change and on every move between questions. Answers that reach the server up to 30 seconds (config) after the deadline count; later ones do not. At the deadline the last saved answers are submitted automatically | Weak connections must not decide a result |
| ASM-B11 | One live session per attempt. Opening it elsewhere moves the session there and makes the first screen read-only | Recovery after a device failure without parallel sessions |
| ASM-B12 | Adjustments (extra time, breaks, formats) are confidential. Employers, graders and other candidates never learn that one was given, and no result or report mentions it. Extra time of 25% or 50% is granted on request without documents (config) | Health data; disclosure can lead to discrimination |
| ASM-B13 | Before starting, the person sees: length, sections, marking, negative marks, permitted help including AI, monitoring, what is recorded, how long it is kept, who sees the result, and the retake rule. The clock starts only on an explicit action | Informed participation |
| ASM-B14 | Closed answers and code tests are scored by fixed rules. Essays, files, spoken answers and canvases are scored by a named person against a rubric. AI may suggest comments, never a score that counts | Shared decision on AI |
| ASM-B15 | Open answers are graded without the person's name. Validation exams use two graders; if their totals differ by more than 10% of the points (config), a third decides | Reduces bias and error |
| ASM-B16 | Results are released: practice at once; course, validation and contest when scoring is final; hiring when the employer releases them and at the latest when the application closes. The person always gets their own outcome and section results | No one is judged on a result they cannot see |
| ASM-B17 | A regrade writes a new evaluation. A corrected key or a regrade that the person asked for can raise a released score, never lower it. A lower score after release needs an upheld integrity review or a grading error confirmed by two people | People may already have relied on the result |
| ASM-B18 | A validation exam can be retaken after 14 days, at most 4 times in 12 months (config). The best valid pass counts. Failed attempts are visible only to the person | Prevents memorizing; protects learners |
| ASM-B19 | Monitoring has three modes: `open` (none), `standard` (browser signals listed below) and `controlled` (identity check, plus a recorded screen and camera reviewed by a person, or a supervised place). Recording needs separate consent. A person who refuses recording is offered a supervised place where one exists, or the standard form. There is no emotion, gaze, voice or face analysis | Proportionality; emotion analysis is excluded by shared decision |
| ASM-B20 | An integrity signal is an indicator. It never changes a score, a stage or an account by itself. Only a named reviewer can void an attempt, with a written reason | Signals are often innocent |
| ASM-B21 | The person hears about a review within 1 working day, has 7 days to explain, and gets a decision within 10 working days after that. They can appeal within 14 days to a different person (all config) | Fair hearing |
| ASM-B22 | Each test states one AI mode: `ai_open` (any tool, use must be described), `ai_platform` (only the platform assistant, whose use is logged and shown to the grader) or `ai_none`. During `ai_none` the AI service refuses the person's requests in every part of the platform | The rule must be the same everywhere and known in advance |
| ASM-B23 | Practice, mock interviews and live interview rooms never create skill evidence | They have no known conditions |
| ASM-B24 | A hiring test of more than 90 minutes, or more than 120 minutes in one application (config), shows the recruiter a warning and the candidate the full length before accepting | Proportionate effort |
| ASM-B25 | Recordings are deleted 30 days after the result is final, or 30 days after an integrity case closes (config). Only the assigned reviewers can open them and each opening is logged | Data minimization |
| ASM-B26 | Nothing is recorded in a mock or live interview without the visible consent of every participant. Refusing has no effect on the outcome and is not shown in the hiring record | Consent must be free |
| ASM-B27 | People aged 13 to 17 may practise and take course and institution tests in `open` or `standard` mode. Controlled recording, hiring tests, mock interviews with strangers and live rooms are closed to them | Shared age decision |

### Question types

| Type key | The person gives | Scoring | Partial credit |
| --- | --- | --- | --- |
| `single_choice` | One of 2 to 10 options | Automatic | No |
| `multiple_choice` | Any of 2 to 12 options | Automatic | Per correct option minus per wrong option, never below 0, if the author allows it |
| `ordering` | An order of 3 to 12 items | Automatic | By share of correctly ordered pairs |
| `matching` | Pairs between two lists of up to 12 | Automatic | Per correct pair |
| `numeric` | A number, with a unit if asked | Automatic, with absolute or relative tolerance | No |
| `short_text` | Up to 200 characters | Automatic against accepted answers after normalizing case, spaces and accents; answers not on the list go to a person | No |
| `essay` | Up to 5,000 words | Person, rubric | By rubric |
| `code` | Source files in an allowed language | Automatic tests; optional rubric for quality by a person | By weighted tests |
| `sql` | One or more statements | Automatic comparison of the result set or the final state | By weighted checks |
| `file_upload` | 1 to 5 files | Person, rubric | By rubric |
| `spoken` | Audio of up to 5 minutes; a written alternative is always offered | Person, rubric on content only, never on accent or voice | By rubric |
| `canvas` | A diagram of shapes, links and text, with a text outline | Person, rubric | By rubric |
| `spreadsheet` | A workbook edited in the browser | Automatic check of named cells and formulas; optional rubric | Per checked cell |

### Isolated code execution contract

This contract holds for every caller: practice, tests, courses, contests and interview rooms. The values are starting assumptions and configuration. A question may lower a limit or raise it up to the maximum.

| Matter | Default | Maximum | When exceeded |
| --- | --- | --- | --- |
| Languages | Runtime list held in configuration: key, language, version, compile and run commands, file name, support end date. First list: Python, JavaScript, TypeScript, Java, C, C++, C#, Go, SQL | — | An ended runtime can't be used for new work; old answers stay readable |
| Source size | 256 KB in total, 20 files | 1 MB, 50 files | Refused before running |
| Compile time | 10 s CPU | 30 s | `compile_error` with the reason "took too long" |
| CPU time per test | 2 s | 10 s | `time_limit` |
| Wall time per test | 3 times the CPU limit | 30 s | `time_limit` |
| Memory | 256 MB | 1,024 MB | `memory_limit` |
| Output | 1 MB; the first 64 KB are returned | 5 MB | `output_limit` |
| Processes and threads | 32 | 64 | `process_limit` |
| Files | 16 MB of temporary space, 64 open files | 64 MB, 256 | `file_limit` |
| Tests in one job | 50 | 100 | Refused when the question is saved |
| Whole job | 120 s wall | 300 s | Remaining tests are `not_run`; the job is `failed` with reason `job_limit` |
| Network | None: no DNS, no loopback to other sandboxes, no metadata service | None | The program sees a failed connection |
| Sandbox | One use, unprivileged user, read-only system image, isolation stronger than a shared-kernel container | — | Destroyed at the end, always |
| SQL | A new throwaway database for each job, filled from the question's dataset; 5 s a statement; 1,000 rows returned | 30 s, 10,000 rows | `time_limit`, `output_limit` |

Job states are `queued`, `running`, `finished`, `failed`, `cancelled`. Test outcomes are `accepted`, `wrong_answer`, `compile_error`, `runtime_error`, `time_limit`, `memory_limit`, `output_limit`, `process_limit`, `file_limit`, `not_run` and `platform_error`. `platform_error` is never scored as wrong. A visible test returns input, expected output, actual output, time and memory. A hidden test returns nothing by itself; only the passed count for its category, and only if the assessment allows it.

### Integrity signals

| Signal | Mode | What it can mean | What it does not prove |
| --- | --- | --- | --- |
| `focus_lost` | standard, controlled | The test window lost focus, with duration | A call, a notification or an assistive tool does the same |
| `large_paste` | standard, controlled | More than 200 characters (config) were pasted into one answer | Pasting one's own notes, where allowed |
| `session_moved` | all | The attempt continued on another device or network | A device failure |
| `answer_timing` | standard, controlled | A long correct answer in an unlikely time | Prior practice |
| `similar_answer` | all that count | Code or text close to another answer or a known source | Short tasks have few possible answers |
| `identity_mismatch` | controlled | The identity check at the start did not match | A changed name or a poor camera |
| `recording_gap` | controlled | Screen or camera recording stopped | A weak connection |

The third column is the possible meaning; the fourth is the innocent cause that a reviewer must consider. In `open` mode only `session_moved` and `similar_answer` are collected, and the person is told about both.

### ASM life cycles

Question version:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> in_review: submitted
  in_review --> draft: changes requested
  in_review --> approved: another person approves
  draft --> approved: private pool with review off
  approved --> resting: exposure limit reached
  resting --> approved: rest period over
  approved --> compromised: found in public or reported
  resting --> compromised
  approved --> retired
  resting --> retired
  compromised --> retired
```

Assessment version:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> validated: checks pass
  validated --> draft: edited
  validated --> published
  published --> superseded: newer version published
  published --> retired
  superseded --> retired
```

Assignment:

```mermaid
stateDiagram-v2
  [*] --> assigned
  assigned --> in_use: first attempt started
  in_use --> completed: no attempts left or window closed
  assigned --> expired: window closed without a start
  assigned --> declined: person declines
  assigned --> cancelled: organizer cancels
  expired --> assigned: window reopened
```

Attempt:

```mermaid
stateDiagram-v2
  [*] --> ready: conditions read and accepted
  ready --> in_progress: person starts, clock begins
  ready --> cancelled: window closed or left
  in_progress --> submitted: person submits or deadline reached
  submitted --> grading: scoring starts
  grading --> evaluated: evaluation final
  evaluated --> grading: regrade
  submitted --> voided: integrity upheld or technical void
  grading --> voided
  evaluated --> voided
  voided --> evaluated: appeal decided for the person
```

Evaluation:

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> auto_scored: fixed rules applied
  auto_scored --> awaiting_person: open answers exist
  auto_scored --> final: nothing open
  awaiting_person --> second_grader: two graders required
  second_grader --> adjudication: difference over the limit
  second_grader --> final
  adjudication --> final
  awaiting_person --> final
  final --> superseded: newer evaluation final
```

Execution job:

```mermaid
stateDiagram-v2
  [*] --> queued
  queued --> running: sandbox ready
  running --> finished: every test has an outcome
  running --> queued: platform fault, up to 2 retries
  running --> failed: job limit or third platform fault
  queued --> cancelled
  running --> cancelled
```

Integrity review:

```mermaid
stateDiagram-v2
  [*] --> open: signal threshold or report
  open --> closed_no_action: nothing to ask
  open --> awaiting_explanation: person notified
  awaiting_explanation --> in_review: explanation received or 7 days pass
  in_review --> cleared
  in_review --> upheld: attempt voided
  in_review --> retake_offered: conditions failed, no fault
  upheld --> appealed: within 14 days
  retake_offered --> appealed: within 14 days
  appealed --> cleared: decision changed
  appealed --> upheld_final: decision kept
```

Interview room (mock and live):

```mermaid
stateDiagram-v2
  [*] --> seeking: waiting for a peer
  [*] --> scheduled: time agreed
  seeking --> scheduled: matched
  seeking --> cancelled: 72 hours without a match
  scheduled --> open: 15 minutes before start
  open --> live: both present
  open --> no_show: 15 minutes after start
  live --> ended
  scheduled --> cancelled
```

Accommodation request:

```mermaid
stateDiagram-v2
  [*] --> granted: standard extra time
  [*] --> requested: anything else
  requested --> more_information
  more_information --> requested
  requested --> granted
  requested --> declined: with reason and appeal
  granted --> ended: withdrawn or period over
```

### ASM-F01 Question bank

| Aspect | Specification |
| --- | --- |
| Objective | A shared store of versioned, reviewed questions of thirteen types, linked to skills, with control over how often each is seen |
| Users | Faculty, instructors, content authors, recruiters, reviewers |
| User story | ASM-F01.U1 As a faculty member, I want to reuse and improve questions, so that I do not write each exam from nothing.<br>ASM-F01.U2 As a reviewer, I want to try a question as a test taker before I approve it, so that I find unclear wording.<br>ASM-F01.U3 As an exam owner, I want leaked questions removed at once, so that results stay meaningful |
| Preconditions | An organization context, or the independent instructor's own space. Permission `assessment.question.manage` |
| Trigger | "New question", an import, or a new version of an existing question |
| Main flow | 1. The author picks a type and writes the prompt, answer key, explanation and points.<br>2. They link 1 to 5 skills with a level and choose difficulty and expected time.<br>3. For code and SQL they add a reference solution, starter code and tests in categories, and run them.<br>4. They preview as a test taker.<br>5. They submit; a reviewer solves it, checks key, wording, fairness and accessibility, and approves or asks for changes.<br>6. The approved version can be used in assessments |
| Alternative flows | Import a file (CSV for closed types, QTI 3.0 package) with a report by row. A new version of an approved question starts from the old one. A test taker reports a fault; the author gets a task |
| Result | An approved, immutable version with an owner, skills and usage counts |
| Rules | ASM-B01, ASM-B02, ASM-B03, ASM-B04, ASM-B07, ASM-B14 |
| Input | Type, prompt, media, options, key, tolerance, rubric, tests, skills, difficulty, time, pool, language |
| Output | Question record, versions, review notes, item statistics |
| Permissions | Read with key: `assessment.question.read`. Write: `assessment.question.manage`. Approve: `assessment.question.approve` and not the author. An independent instructor's private questions need no second person |
| Validation | Prompt 10 to 10,000 characters. A key exists for every automatic type. Options are unique. Images have a text alternative. A code question's reference solution passes all tests and uses at most half of the time limit. A spoken question has a written alternative |
| Errors | "The reference solution fails test 4 (time limit)". "Row 12: no correct option marked" |
| Edge cases | An approved question used in a published assessment is retired: the assessment keeps its version, and the owner is told. Two authors edit the same draft: version conflict choice. A compromised question in a running attempt stays for that attempt, and can be left out of scoring by a regrade |
| Depends on | SKL-F01, ORG-F02 |
| Integrations | INT-43; no outgoing events |
| Screens / Data / API | ASM-S01, ASM-S02, ASM-S03 / ASM-E01, ASM-E02 / ASM-P01, ASM-P02, ASM-P03, ASM-P04, ASM-P05, ASM-P06, ASM-P07, ASM-P08 |

| ID | The system must |
| --- | --- |
| ASM-F01.R1 | Support all thirteen types in the table above with the stated limits and scoring |
| ASM-F01.R2 | Make a version read-only on approval and create a new draft version for any later change |
| ASM-F01.R3 | Refuse approval by a person who wrote or edited that version |
| ASM-F01.R4 | Run a code or SQL reference solution against all tests in the execution contract before submission is accepted |
| ASM-F01.R5 | Count each serving of a question and stop serving it when ASM-B03 is reached |
| ASM-F01.R6 | Remove a compromised question from all papers created after the mark, within 60 seconds, and list the attempts that contained it |
| ASM-F01.R7 | Refuse to move a question from a public pool to the validation pool |
| ASM-F01.R8 | Import up to 1,000 questions as drafts and report each refused row with its reason |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F01.A1 | Given an approved version, when its author changes the key, then a new draft version is made and the approved one stays the same | ASM-F01.T1 | integration |
| ASM-F01.A2 | Given a version, when its author tries to approve it, then the action is refused | ASM-F01.T2 | security |
| ASM-F01.A3 | Given a code question whose solution fails one test, when it is submitted, then it is refused and the test is named | ASM-F01.T3 | integration |
| ASM-F01.A4 | Given a question reaches 500 servings, when the next paper is made, then the question is not in it | ASM-F01.T4 | integration |
| ASM-F01.A5 | Given a question is marked compromised, when a new attempt starts one minute later, then it is not served | ASM-F01.T5 | integration |
| ASM-F01.A6 | Given a member without `assessment.question.read`, when they request a private question, then the answer is 404 and no key or hidden test is returned | ASM-F01.T6 | security |

### ASM-F02 Coding workspace

| Aspect | Specification |
| --- | --- |
| Objective | Edit, run and test code in the browser with keyboard and screen reader support |
| Users | Learners, candidates, contest participants, interviewers (inside ASM-F12) |
| User story | ASM-F02.U1 As a developer, I want to run my code on sample and own input, so that I can find mistakes before I submit.<br>ASM-F02.U2 As a blind developer, I want to reach editor, output and errors by keyboard, so that I can work alone |
| Preconditions | A code or SQL question, a lesson exercise or a free practice pad |
| Trigger | Opening the question |
| Main flow | 1. The person sees the task, chooses a language and gets starter code.<br>2. They edit; the draft is saved.<br>3. "Run" sends the code with sample tests or their own input.<br>4. The state changes from waiting to running to a result per test with output, time and memory.<br>5. "Submit" runs all tests, including hidden ones, and stores the answer |
| Alternative flows | Changing language keeps a draft for each language. On a small screen, task, code and result are tabs. Offline: editing continues and Run is disabled with the reason |
| Result | A saved draft or a scored response |
| Rules | ASM-B05, ASM-B07, ASM-B08, ASM-B22 |
| Input | Files, language key, own input |
| Output | Test results, compiler messages, console output |
| Permissions | `assessment.practice.use`, or `assessment.attempt.take` during the person's own attempt |
| Validation | Size limits of the contract; allowed languages of the question |
| Errors | "Your program used more than 256 MB". "We could not run this. Your code is saved and this run does not count". "You can run code again in 20 seconds" |
| Edge cases | A very long line of output is cut with a notice. Tabs inside the editor are typed only after leaving the default mode where Tab moves focus. A runtime version changes between practice and test: the version is always shown |
| Depends on | ASM-F03 |
| Integrations | INT-10, INT-42; no outgoing events |
| Screens / Data / API | ASM-S04 / ASM-E07, ASM-E08, ASM-E13 / ASM-P09, ASM-P10, ASM-P11, ASM-P12, ASM-P15 |

| ID | The system must |
| --- | --- |
| ASM-F02.R1 | Provide syntax colours, line numbers, indentation, find, undo and an adjustable text size, with completion off in tests unless the author allows it |
| ASM-F02.R2 | Save the draft within 5 seconds of a change and restore it on any device |
| ASM-F02.R3 | Show the job state and announce the result to screen readers with the number of passed tests first |
| ASM-F02.R4 | Show the runtime name and exact version and the limits that apply |
| ASM-F02.R5 | Let the person leave the editor with the keyboard by a documented key and never trap focus |
| ASM-F02.R6 | Limit runs to 10 a minute for each person (config) and show the waiting time |
| ASM-F02.R7 | Return the result of a sample run within 5 seconds for 95% of runs at expected load, measured from request to last test, for programs that finish within 1 second (target, assumption) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F02.A1 | Given a program with a syntax error, when it is run, then the compiler message with file and line is shown and no test is marked wrong | ASM-F02.T1 | E2E |
| ASM-F02.A2 | Given a hidden test fails, when the person submits, then the browser receives no input, output or name of that test | ASM-F02.T2 | security |
| ASM-F02.A3 | Given a keyboard-only person, when they enter and leave the editor, then focus reaches output and Submit without a trap | ASM-F02.T3 | accessibility |
| ASM-F02.A4 | Given an 11th run in one minute, when it is requested, then it is refused with the waiting time and the draft is kept | ASM-F02.T4 | API |
| ASM-F02.A5 | Given the expected load of the capacity plan, when sample runs are made, then the time in ASM-F02.R7 is met | ASM-F02.T5 | performance |

### ASM-F03 Isolated code execution

| Aspect | Specification |
| --- | --- |
| Objective | Run untrusted programs and SQL without risk to people, data or the platform |
| Users | ASM, LRN, EVT and REC as callers; platform admins |
| User story | ASM-F03.U1 As the platform owner, I want each program isolated and thrown away, so that an attack reaches nothing.<br>ASM-F03.U2 As a platform admin, I want to add or end a language version without a release, so that runtimes stay current |
| Preconditions | The runtime is active. The caller holds a valid job request |
| Trigger | A run, a submission, a question check or a regrade |
| Main flow | 1. ASM checks size, language, rate and permission and writes a job.<br>2. The execution service takes the job, creates a sandbox and copies in only source, input and limits.<br>3. It compiles and runs each test under the limits.<br>4. It compares results outside the sandbox.<br>5. It returns outcomes and destroys the sandbox.<br>6. ASM stores the outcomes and removes hidden details before any reply |
| Alternative flows | The person cancels: the sandbox is destroyed within 5 seconds. A platform fault: retry in a new sandbox, at most twice. Load is high: tests in progress go before course work, and course work before practice |
| Result | One outcome per test, and no sandbox left over |
| Rules | ASM-B05, ASM-B06, ASM-B07, ASM-B08 |
| Input | Source files, runtime key, tests, limits, priority |
| Output | Job state, outcomes, limited output, time and memory used |
| Permissions | Callers inside the platform only. No partner access. `assessment.execution.manage` with a second person for runtimes and limits |
| Validation | Limits at or below the maximum. Known runtime. Output is treated as untrusted text everywhere |
| Errors | "This language version is no longer available for new work" |
| Edge cases | Fork bombs, endless output, disk filling, attempts to reach the network and reading system files each have a test. A checker with a custom comparison also runs in a sandbox of its own. The same job delivered twice stores one scored result |
| Depends on | PLT-F06 |
| Integrations | INT-10, INT-11; no cross-domain events |
| Screens / Data / API | ASM-S23, ASM-S04 / ASM-E08 / ASM-P09, ASM-P10, ASM-P11, ASM-P12, ASM-P63, ASM-P64 |

| ID | The system must |
| --- | --- |
| ASM-F03.R1 | Enforce every limit in the execution contract outside the control of the submitted program |
| ASM-F03.R2 | Create a new sandbox for each job and destroy it within 10 seconds after the job ends, whatever the outcome |
| ASM-F03.R3 | Give a sandbox no network route, no credentials, no personal data and no access to other jobs |
| ASM-F03.R4 | Compare expected and actual output outside the sandbox and never copy hidden expected output into it |
| ASM-F03.R5 | Mark platform faults as `platform_error`, retry twice and never score them as wrong |
| ASM-F03.R6 | Hold runtimes as configuration with a version, a support end date and a notice to question owners 90 days before the end (config) |
| ASM-F03.R7 | Order the queue by priority: running tests and contests, live interviews, question checks, courses, practice |
| ASM-F03.R8 | Escape and cut program output before showing it in any screen or log |
| ASM-F03.R9 | Stop accepting practice runs before test runs when capacity is short, and say so on the practice screen |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F03.A1 | Given a program that opens a network connection, when it runs, then the connection fails and nothing leaves the sandbox | ASM-F03.T1 | security |
| ASM-F03.A2 | Given a fork bomb, an endless print and a memory filler, when each runs, then each ends with its limit outcome and other jobs are not affected | ASM-F03.T2 | security |
| ASM-F03.A3 | Given a program writes a file, when the next job of the same person runs, then the file does not exist | ASM-F03.T3 | security |
| ASM-F03.A4 | Given a sandbox host dies during a run, when the job is retried, then one result is stored and nothing is marked wrong | ASM-F03.T4 | integration |
| ASM-F03.A5 | Given a SQL answer that drops a table, when the next answer runs, then its database is complete | ASM-F03.T5 | integration |
| ASM-F03.A6 | Given output that contains script markup, when a reviewer opens it, then it is shown as text | ASM-F03.T6 | security |
| ASM-F03.A7 | Given practice load above capacity, when a test submission arrives, then it runs before waiting practice jobs | ASM-F03.T7 | performance |

### ASM-F04 Practice library

In R2 "discussion" means a written solution, reviewed hints and a way to report a fault. From R3 each problem also links to a discussion thread owned by COM (COM-F02), so that ASM does not build a second forum.

| Aspect | Specification |
| --- | --- |
| Objective | Help people get better at coding, SQL, aptitude and domain problems at their own pace |
| Users | Learners, job seekers, returning professionals |
| User story | ASM-F04.U1 As a student, I want problems at my level with hints, so that I learn instead of giving up.<br>ASM-F04.U2 As a person without a computing background, I want practice in my own field, so that this is useful to me too |
| Preconditions | Published practice problems exist for the skill |
| Trigger | "Practice" in navigation, a plan item, a skill page or a role page |
| Main flow | 1. The person filters by skill, type, difficulty and state.<br>2. They open a problem and try it.<br>3. They ask for hints one at a time if needed.<br>4. They submit and get immediate feedback.<br>5. After solving it, or after choosing "Show solution", they read the explanation.<br>6. Progress is saved and a next problem is suggested with a reason |
| Alternative flows | Not signed in: problems can be read and closed questions tried; saving and running code need an account. Reported fault: the person gets an answer when it is handled |
| Result | Private progress. No evidence and no public rank |
| Rules | ASM-B02, ASM-B04, ASM-B23, ASM-B27 |
| Input | Answers, hint requests, reports |
| Output | Feedback, hints, solution, progress |
| Permissions | `assessment.practice.use`. Progress is visible only to the person |
| Validation | As for the question type |
| Errors | "Not correct yet. 7 of 10 tests pass" with the category of the failed tests |
| Edge cases | A problem gets a new version: progress stays, marked "Solved on an earlier version". A problem that appears in a live contest is hidden until the contest ends |
| Depends on | ASM-F01, ASM-F02 |
| Integrations | INT-16; none outgoing |
| Screens / Data / API | ASM-S05, ASM-S04 / ASM-E13 / ASM-P13, ASM-P14, ASM-P15, ASM-P16, ASM-P17 |

| ID | The system must |
| --- | --- |
| ASM-F04.R1 | Filter by skill, type, difficulty, expected time, language and own state (new, started, solved) |
| ASM-F04.R2 | Reveal hints one at a time and record how many were used, visible only to the person |
| ASM-F04.R3 | Show the solution only after solving or after an explicit choice, and mark the problem accordingly |
| ASM-F04.R4 | Keep all practice progress private and out of recruiter views, evidence and feeds |
| ASM-F04.R5 | Give a reason with each suggested problem ("Next step in SQL joins") and let the person turn suggestions off |
| ASM-F04.R6 | Take a fault report on every problem and answer the reporter when it is closed |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F04.A1 | Given a wrong answer, when it is submitted, then the person sees which category failed and no hidden test data | ASM-F04.T1 | E2E |
| ASM-F04.A2 | Given a recruiter views a profile, when the person has solved 200 problems, then no practice data is shown | ASM-F04.T2 | security |
| ASM-F04.A3 | Given a visitor without an account, when they try to run code, then they are asked to sign in and their code is still there afterwards | ASM-F04.T3 | E2E |
| ASM-F04.A4 | Given a problem is used in a running contest, when the library is searched, then it is not listed | ASM-F04.T4 | integration |

### ASM-F05 Assessment builder

| Aspect | Specification |
| --- | --- |
| Objective | Compose fair timed tests from the bank with sections, rules and scoring |
| Users | Instructors, faculty, recruiters, institutions, event organizers |
| User story | ASM-F05.U1 As a recruiter, I want a 45-minute test for a role from reviewed questions, so that I do not need to write one.<br>ASM-F05.U2 As a faculty member, I want each student to get an equal but different paper, so that copying is harder |
| Preconditions | Permission `assessment.definition.manage`. Approved questions exist |
| Trigger | "New test", or copying a test |
| Main flow | 1. The author chooses the purpose and enters title, target skills and instructions.<br>2. They add sections with fixed questions or rules ("4 of 12 medium SQL questions").<br>3. They set time, order, points, negative marks, pass mark, retakes, AI mode, monitoring mode and what the person sees afterwards.<br>4. The system checks the draft and shows length, skills covered and warnings.<br>5. The author takes a trial attempt.<br>6. They publish and assign people, a group or a job stage |
| Alternative flows | Start from a template for a role. A change after publishing creates a new version for people who have not started |
| Result | A published version and assignments with windows |
| Rules | ASM-B01, ASM-B13, ASM-B19, ASM-B22, ASM-B24 |
| Input | Settings, sections, selection rules, people or groups, window, message |
| Output | Published test, assignment list, invitations |
| Permissions | `assessment.definition.manage` to build, `assessment.definition.publish` to publish (a second person for platform exams), `assessment.assignment.create` to assign |
| Validation | 1 to 20 sections, 1 to 200 questions, 5 to 480 minutes. A rule has at least twice as many approved questions as it draws. Points above 0. The pass mark is 1% to 100%. `controlled` mode only for `validation` and `institution` purposes. An assignment window is at least as long as the test plus the largest adjustment |
| Errors | "Section 2 asks for 6 hard questions and needs at least 12 approved ones. There are 5". "This test takes 110 minutes. Consider a shorter one" is a warning, not a block |
| Edge cases | The time zone of the window is shown in the organizer's and the person's zone. A person is assigned twice through two groups: one assignment. A question is retired after publishing: new papers skip it if the pool stays large enough, otherwise the author must act |
| Depends on | ASM-F01 |
| Integrations | INT-09, INT-10, INT-11, INT-40; no outgoing events |
| Screens / Data / API | ASM-S06, ASM-S07 / ASM-E03, ASM-E04, ASM-E05 / ASM-P18, ASM-P19, ASM-P20, ASM-P21, ASM-P22, ASM-P23, ASM-P24, ASM-P25, ASM-P26 |

| ID | The system must |
| --- | --- |
| ASM-F05.R1 | Build papers from fixed questions and from selection rules by skill, type and difficulty |
| ASM-F05.R2 | Check the draft for missing keys, thin pools, unreachable pass mark, missing text alternatives and total length before publishing |
| ASM-F05.R3 | Create an immutable version on publishing and keep started attempts on their version |
| ASM-F05.R4 | Require a stated AI mode, monitoring mode and result visibility; there is no silent default at publishing |
| ASM-F05.R5 | Assign to people, groups or a hiring stage, once per person, with a window, an attempt limit and a message |
| ASM-F05.R6 | Let the author take a trial attempt that is excluded from statistics and results |
| ASM-F05.R7 | Allow evidence from a hiring or institution test only if the author switches it on, the pass mark is published and at least 10 questions or one graded task cover the skill (config) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F05.A1 | Given a rule draws 6 from 5 approved questions, when the author publishes, then it is refused with the section named | ASM-F05.T1 | API |
| ASM-F05.A2 | Given a person started version 1, when version 2 is published, then the person finishes version 1 and new starters get version 2 | ASM-F05.T2 | integration |
| ASM-F05.A3 | Given a person is in two assigned groups, when the assignment is sent, then one assignment and one message exist | ASM-F05.T3 | integration |
| ASM-F05.A4 | Given a member without the permission, when they publish through the API, then the answer is 403 | ASM-F05.T4 | security |
| ASM-F05.A5 | Given no AI mode is chosen, when the author publishes, then the field is named as missing | ASM-F05.T5 | UI |


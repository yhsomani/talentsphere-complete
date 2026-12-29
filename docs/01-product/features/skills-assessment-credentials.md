# Skills, assessment and credentials

This group turns "I can do this" into something another person can check. **SKL** owns the skill vocabulary and the evidence behind each skill. **ASM** runs practice, tests and interviews and produces scores. **CRD** issues, verifies, shares and withdraws credentials. Entity details are in the [data part](../../02-architecture/data/skills-assessment-credentials.md), contracts in the [API part](../../02-architecture/api/skills-assessment-credentials.md), screens in the [screen part](../../03-experience/screens/skills-assessment-credentials.md) and work packages in the [backlog part](../../05-project-management/backlog/skills-assessment-credentials.md). Feature identity and releases are in the [catalogue](../FEATURE_CATALOG.md).

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../GAP_REGISTER.md#5-proposed-product-behaviour).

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
| E0 | The person added the skill, or uploaded a file that nobody has checked. No evidence record is written | SKL-F02, CRD-F01 | — |
| E1 | Course completed without graded work | LRN (LRN-V03) | None |
| E1 | Published project that lists the skill | PRJ (PRJ-V01) | None |
| E1 | Event attended | EVT (EVT-V03) | None |
| E1 | Accepted community answer tagged with the skill | COM (COM-V02) | None |
| E1 | Imported credential with a valid signature but an issuer that is not known, or a document that staff reviewed without an answer from the issuer | CRD (CRD-V03) | As printed on it |
| E2 | Contribution confirmed by a named collaborator | PRJ (PRJ-V02) | None |
| E2 | Endorsement that meets SKL-B15 | SKL-F04 | None |
| E2 | Client confirmed the work, with the client's consent | FRL (FRL-V03) | None |
| E2 | Supervisor of a verified job or internship confirmed the skill by name | CRD, CAM (CRD-V03, CAM-V02) | None |
| E3 | Test passed in `open` or `standard` mode with a published pass mark, not a practice or mock attempt | ASM (ASM-V02) | 24 months (config) |
| E3 | Graded assignment, project or capstone, or a course that includes graded work linked to the skill | LRN (LRN-V03, LRN-V04) | 24 months (config) |
| E3 | Contest result with a published method and at least one solved problem that needs the skill | EVT (EVT-V04) | 24 months (config) |
| E3 | Imported credential with a valid signature from a known issuer, matched to the holder, that states an assessment of the skill. It is E4 if it also states an identity-checked, controlled assessment | CRD (CRD-V03) | As stated in it |
| E4 | Passed validation exam in `controlled` mode with a passed identity check | ASM and CRD (ASM-V02, CRD-V01) | 24 months (config) |
| E4 | Credential from a verified issuer whose template declares a controlled, identity-checked assessment of the skill | CRD (CRD-V01) | As set by the template |
| E4, claim only | Employment, degree or licence confirmed by the responsible organization, or proven by a signed credential of a known issuer | CRD (CRD-V03) | As set by the source |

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
| SKL-F04.R6 | Request endorsements and references through one request, with an optional skill tag; a tagged answer follows SKL-F04 and an untagged one PRO-F08 (GAP-525) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F04.A1 | Given a former manager in the same verified organization, when the endorsement is accepted, then E2 evidence shows name, relationship and context | SKL-F04.T1 | E2E |
| SKL-F04.A2 | Given two people endorse each other for Python within 30 days, when both are accepted, then both are E1 and labelled mutual | SKL-F04.T2 | integration |
| SKL-F04.A3 | Given no shared context, when an endorsement is submitted, then it is refused with the reason | SKL-F04.T3 | API |
| SKL-F04.A4 | Given an offered endorsement, when the subject has not accepted, then no other person can read it | SKL-F04.T4 | security |
| SKL-F04.A5 | Given a request with a skill tag, when the person answers, then the answer is stored as an endorsement once | SKL-F04.T5 | API |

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
| Permissions | Public summary; filters for signed-in people; the CSV file needs `skills.demand.read` (organization or staff) and, for an organization, an entitlement (PAY-F04) |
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
| SKL-F07.R5 | Give the figures file only to a holder of `skills.demand.read` in an organization or staff context, with the plan entitlement for an organization |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SKL-F07.A1 | Given a skill with 29 posts, when the page or CSV is opened, then the figure is suppressed in both | SKL-F07.T1 | API |
| SKL-F07.A2 | Given one job distributed to three channels, when the snapshot runs, then it counts once | SKL-F07.T2 | integration |
| SKL-F07.A3 | Given one employer holds 60% of the posts, when the figure is shown, then confidence is "Low" with the reason | SKL-F07.T3 | unit |
| SKL-F07.A4 | Given an organization member without `skills.demand.read`, when they ask for the file, then the answer is 403 | SKL-F07.T4 | security |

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
| ASM-B24 | A hiring test of more than 90 minutes, or more than 180 minutes in total for one job, is refused (REC-B10). More than 120 minutes in one application (config) shows the recruiter a warning and the candidate the full length before accepting | Proportionate effort |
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
| Screens / Data / API | ASM-S04, ASM-S09 / ASM-E07, ASM-E08, ASM-E13 / ASM-P09, ASM-P10, ASM-P11, ASM-P12, ASM-P15 |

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
| Errors | "Section 2 asks for 6 hard questions and needs at least 12 approved ones. There are 5". For a purpose other than hiring, "This test takes 110 minutes. Consider a shorter one" is a warning, not a block. A hiring test over 90 minutes is refused (ASM-B24) |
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

### ASM-F06 Assessment delivery

| Aspect | Specification |
| --- | --- |
| Objective | Let a person take a test calmly, with correct time and no lost work, on weak connections too |
| Users | Test takers: learners, candidates, students, contest participants |
| User story | ASM-F06.U1 As a candidate with an unstable connection, I want my answers kept, so that the network does not decide my result.<br>ASM-F06.U2 As a person who needs extra time, I want it without telling the employer, so that I am judged on skill.<br>ASM-F06.U3 As a test taker, I want to know the rules before the clock starts, so that nothing surprises me |
| Preconditions | An open assignment or booking. The person accepted the conditions. For controlled mode, the identity check passed |
| Trigger | "Open test" from an invitation, a course, an application or an exam booking |
| Main flow | 1. The lobby shows the conditions of ASM-B13 and checks browser, connection and, if needed, microphone.<br>2. The person starts; the server sets the deadline.<br>3. They answer, flag questions and see answered and open counts.<br>4. Answers are saved with a sequence number, and the saved time is shown.<br>5. They review the summary and submit.<br>6. They get a receipt with time and number of answers |
| Alternative flows | **Connection lost:** a banner shows it, work continues on loaded questions, answers wait in the browser; the clock keeps running. **Device lost:** the person signs in elsewhere and continues. **Time ends:** saved answers are submitted. **Platform incident:** the lost time is added and shown. **Declining a hiring test:** the employer sees "Declined" without a reason |
| Result | A submitted attempt and event ASM-V01 |
| Rules | ASM-B09, ASM-B10, ASM-B11, ASM-B12, ASM-B13, ASM-B16, ASM-B19, ASM-B22, ASM-B27 |
| Input | Answers, flags, heartbeats, consent to recording, adjustment request |
| Output | Paper, remaining time, saved state, receipt |
| Permissions | `assessment.attempt.take` and the own assignment. An organizer sees state, not answers, until submission. Adjustments: `assessment.adjustment.manage`; for hiring tests only platform staff decide, so the employer never learns of the request |
| Validation | Answer shape and size for each type. A sequence number older than the stored one is ignored |
| Errors | "Not saved yet. We keep trying; you can go on". "Time is over. Your last saved answers were submitted at 10:45". "This test is open on another device. Continue here?" |
| Edge cases | A changed device clock has no effect. The window closes during an attempt: the attempt keeps its full time unless the conditions said that all stop together. The browser lacks a function: the lobby says so before the clock starts |
| Depends on | ASM-F05 |
| Integrations | INT-09, INT-10, INT-11, INT-40, INT-42; ASM-V01 |
| Screens / Data / API | ASM-S08, ASM-S09, ASM-S20, ASM-S22 / ASM-E05, ASM-E06, ASM-E07, ASM-E14 / ASM-P27, ASM-P28, ASM-P29, ASM-P30, ASM-P31, ASM-P32, ASM-P33, ASM-P49, ASM-P50, ASM-P51, ASM-P52 |

| ID | The system must |
| --- | --- |
| ASM-F06.R1 | Compute the deadline on the server as start time plus duration, plus the approved adjustment, plus credited incident time |
| ASM-F06.R2 | Save each changed answer within 5 seconds and confirm it with the server's time; keep unsent answers in the browser until confirmed |
| ASM-F06.R3 | Accept saves and submission until 30 seconds after the deadline (config), then submit the last saved answers by itself within 60 seconds |
| ASM-F06.R4 | Restore the attempt on another device with all saved answers and the correct remaining time, and make the earlier screen read-only |
| ASM-F06.R5 | Load the next questions of the open section in advance so that a loss of connection of up to 5 minutes does not stop work |
| ASM-F06.R6 | Announce remaining time at 10, 5 and 1 minutes, visually and to screen readers, and let the person hide the clock between these |
| ASM-F06.R7 | Apply adjustments without any trace in what organizers, graders or employers can read |
| ASM-F06.R8 | Store one submission per attempt, however often the request is repeated |
| ASM-F06.R9 | Never send answer keys, hidden tests or points of unseen questions to the browser |
| ASM-F06.R10 | Refuse AI service requests from a person with a running `ai_none` attempt, on every surface, and say why |
| ASM-F06.R11 | Run a recording check before a controlled-mode attempt, start the clock only when it passes, and on stopped recording or withdrawn consent pause, explain and let the person resume or end without a finding of cheating (GAP-480) |
| ASM-F06.R12 | Let the person report a faulty question during an attempt without stopping the clock, and show the report to the grader and the author (GAP-483) |
| ASM-F06.R13 | Let the assigner extend, reopen, cancel, credit time to or void an assigned test with a reason and a notice, and let the taker ask for more time (GAP-484) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F06.A1 | Given a 60-minute test with 25% extra time, when it starts at 10:00:00 UTC, then the deadline is 11:15:00 UTC whatever the device clock says | ASM-F06.T1 | unit |
| ASM-F06.A2 | Given the connection fails for 3 minutes, when it returns before the deadline, then all answers written meanwhile are saved in order | ASM-F06.T2 | E2E |
| ASM-F06.A3 | Given a save arrives 31 seconds after the deadline, when it is processed, then it is refused with `attempt_closed` and the last earlier save counts | ASM-F06.T3 | API |
| ASM-F06.A4 | Given the person submits twice at once, when both requests finish, then one submission and one ASM-V01 exist | ASM-F06.T4 | integration |
| ASM-F06.A5 | Given a person has extra time, when the recruiter reads the result by screen, API or export, then nothing shows an adjustment | ASM-F06.T5 | security |
| ASM-F06.A6 | Given a running `ai_none` attempt, when the person asks the career assistant in another tab, then the request is refused with the reason | ASM-F06.T6 | integration |
| ASM-F06.A7 | Given a screen reader and 400% zoom, when a person completes a test with every closed type, then all steps work and each time warning is announced once | ASM-F06.T7 | accessibility |
| ASM-F06.A8 | Given a controlled attempt, when recording stops, then the person is told and no integrity finding is made automatically | ASM-F06.T8 | E2E |
| ASM-F06.A9 | Given a running attempt, when the person reports a question, then the attempt continues and the report reaches the grader | ASM-F06.T9 | E2E |
| ASM-F06.A10 | Given an assigned test, when the assigner extends it, then the taker sees the new date and the change is logged | ASM-F06.T10 | API |

### ASM-F07 Evaluation and grading

| Aspect | Specification |
| --- | --- |
| Objective | Turn answers into a score that can be explained, with a human decision where judgement is needed |
| Users | Graders, faculty, instructors, hiring managers, test takers |
| User story | ASM-F07.U1 As a grader, I want a rubric and no names, so that I grade the work.<br>ASM-F07.U2 As a test taker, I want to see how my result came about and ask for a check, so that I can trust it.<br>ASM-F07.U3 As an exam owner, I want to correct a wrong key once for everyone, so that all are treated alike |
| Preconditions | The attempt is submitted |
| Trigger | ASM-V01; a grader opens the queue; a key correction; a regrade request |
| Main flow | 1. Closed, code, SQL and spreadsheet answers are scored by rule.<br>2. Open answers enter the grading queue.<br>3. A grader scores each criterion and comments.<br>4. If two graders are required, the second does not see the first; a large difference goes to a third.<br>5. The evaluation becomes final and is released under ASM-B16.<br>6. ASM-V02 goes to SKL, CRD, REC, LRN, EVT and CAR |
| Alternative flows | The person asks for a regrade within 14 days (config), stating question and reason; a different grader answers. A corrected key starts a regrade of all affected attempts with a preview. A grader declares a conflict of interest and the item moves on |
| Result | A final evaluation with section scores, pass or fail, and feedback |
| Rules | ASM-B07, ASM-B08, ASM-B14, ASM-B15, ASM-B16, ASM-B17 |
| Input | Rubric scores, comments, corrections, regrade reason |
| Output | Evaluation, result page, events |
| Permissions | `assessment.attempt.grade` for assigned items; `assessment.result.release` to release; `assessment.attempt.read` for hiring use. The person reads their own result. Regrade request: `assessment.appeal.create` |
| Validation | Each criterion scored within its range. A comment is required for a score under 50% of a criterion or an override |
| Errors | "Criterion 3 needs a score". "This attempt is under review, so the result can't be released yet" |
| Edge cases | A code job ended with `platform_error`: the score waits and the job is repeated. A grader leaves: items return to the queue after 48 hours (config). A regrade crosses the pass mark upwards: evidence and credentials are created; the earlier result stays in the history |
| Depends on | ASM-F06 |
| Integrations | INT-07, INT-08, INT-09, INT-10, INT-11; ASM-V02, ASM-V03 |
| Screens / Data / API | ASM-S07, ASM-S10, ASM-S11, ASM-S12 / ASM-E07, ASM-E09 / ASM-P34, ASM-P35, ASM-P36, ASM-P37, ASM-P38, ASM-P39, ASM-P40, ASM-P65 |

| ID | The system must |
| --- | --- |
| ASM-F07.R1 | Score automatic types by the published rules and give the same score for the same answer and version every time |
| ASM-F07.R2 | Hide name, photo, organization and earlier scores from graders, and give each answer a random label |
| ASM-F07.R3 | Refuse to finalize while an open answer has no human score |
| ASM-F07.R4 | Require two independent graders in validation exams and a third when totals differ by more than 10% of the points (config) |
| ASM-F07.R5 | Hold release and all outgoing results while an integrity review is open |
| ASM-F07.R6 | Keep every evaluation with its number, grader, rubric version and reason, and mark the earlier one superseded |
| ASM-F07.R7 | Show the person total, section scores, pass mark, grader comments and, if the author allows it, the correct answers |
| ASM-F07.R8 | Preview a mass regrade with counts of raised, unchanged and protected scores before it runs |
| ASM-F07.R9 | Answer a regrade request within 10 working days (config) with a reason |
| ASM-F07.R10 | Set a grading due time of 10 working days (config) for open answers, escalate when it passes, tell the person with a new date and offer a refund or free retake after a second miss (GAP-481) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F07.A1 | Given an essay without a human score, when finalizing is tried, then it is refused | ASM-F07.T1 | API |
| ASM-F07.A2 | Given two graders give 60 and 75 of 100, when the second saves, then a third grader is asked | ASM-F07.T2 | integration |
| ASM-F07.A3 | Given a corrected key would raise 40 scores and lower 3, when the regrade runs, then 40 rise, 3 keep their score and the preview showed both numbers | ASM-F07.T3 | integration |
| ASM-F07.A4 | Given a grader opens an answer, when the page and its data are inspected, then no identity field is present | ASM-F07.T4 | security |
| ASM-F07.A5 | Given an open integrity review, when scoring ends, then no ASM-V02 is sent and the person sees "Result on hold" with the reason | ASM-F07.T5 | integration |
| ASM-F07.A6 | Given ASM-V02 for evaluation 2 arrives before evaluation 1, when consumers process both, then evaluation 2 stays current | ASM-F07.T6 | integration |
| ASM-F07.A7 | Given an answer not graded on time, when the due time passes, then it is escalated and the person has a new date | ASM-F07.T7 | integration |

### ASM-F08 Skill validation exams

| Aspect | Specification |
| --- | --- |
| Objective | Offer platform exams whose result an employer can rely on, at two strengths |
| Users | All individuals; employers as readers |
| User story | ASM-F08.U1 As a self-taught developer, I want one exam that many employers accept, so that I do not repeat the same test for each application.<br>ASM-F08.U2 As a recruiter, I want to know what the exam covered and under which conditions, so that I can judge its value |
| Preconditions | An active exam for the skill. For the controlled form: identity check passed (CRD-F05) and consent to recording, or a supervised place |
| Trigger | "Prove this skill" on a skill, plan or exam page |
| Main flow | 1. The person reads outline, length, conditions, price, retake rule and what the badge will say.<br>2. They choose the standard or the controlled form.<br>3. They pay if there is a price, or use an entitlement.<br>4. They take the exam.<br>5. A pass issues a badge and evidence: E3 for standard, E4 for controlled.<br>6. The result page suggests next steps |
| Alternative flows | Fail: section results and the date of the next possible attempt; nothing is published. Reuse: the person attaches the badge to applications without a new test |
| Result | A badge with level, date, expiry, conditions and outline, or a private result |
| Rules | ASM-B03, ASM-B15, ASM-B17, ASM-B18, ASM-B19, SKL-B08, SKL-B10 |
| Input | Form choice, payment, consent, answers |
| Output | Result, badge, evidence |
| Permissions | `assessment.attempt.take`, adults only. Publishing an exam needs `assessment.definition.publish` and a second person |
| Validation | Retake wait and yearly limit. One open booking per exam |
| Errors | "You can take this exam again from 12 March". "The identity check did not finish, so only the standard form is open to you" |
| Edge cases | Paid but unable to sit because of a platform incident: free new booking or full refund by choice. The verified name differs from the profile name: the badge uses the verified name with the person's consent. An exam is retired: valid badges stay valid until expiry |
| Depends on | ASM-F06, ASM-F07, CRD-F02; the controlled form also CRD-F05 |
| Integrations | INT-07, INT-08; ASM-V02, CRD-V01, PAY-V01 |
| Screens / Data / API | ASM-S08, ASM-S10, ASM-S13 / ASM-E03, ASM-E05, ASM-E06 / ASM-P29, ASM-P34, ASM-P41, ASM-P42 |

| ID | The system must |
| --- | --- |
| ASM-F08.R1 | Publish for each exam an outline with weights, length, form, pass mark, conditions, price, validity and, once at least 30 people took it, their number |
| ASM-F08.R2 | Require a passed identity check for the controlled form before the clock starts |
| ASM-F08.R3 | Issue one badge on a pass with the evidence level that the conditions justify, within 10 minutes after the result is final |
| ASM-F08.R4 | Enforce the 14-day wait and 4 attempts in 12 months (config), counting from each start and leaving out technical voids |
| ASM-F08.R5 | Show failed attempts to nobody but the person |
| ASM-F08.R6 | Set the pass mark by a documented method with at least three subject experts and review it yearly or after 200 attempts (config) |
| ASM-F08.R7 | Give a new booking or a refund, by the person's choice, when the platform prevented the attempt |
| ASM-F08.R8 | Offer the supervised-place form only where places, booking, a named supervisor, check-in and the failure states (no show, place closed, interrupted) are set up, and give a free new booking when the place failed (GAP-479) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F08.A1 | Given a pass in the standard form, when the result is final, then one badge exists and the skill has E3, not E4 | ASM-F08.T1 | integration |
| ASM-F08.A2 | Given no passed identity check, when the person starts the controlled form, then the start is refused before the clock runs | ASM-F08.T2 | API |
| ASM-F08.A3 | Given a failed attempt 5 days ago, when a new booking is made, then it is refused with the next date | ASM-F08.T3 | API |
| ASM-F08.A4 | Given a failed attempt, when a recruiter, a connection or a visitor looks at the person, then nothing shows it | ASM-F08.T4 | security |
| ASM-F08.A5 | Given the badge job runs twice for one pass, when it ends, then one badge exists | ASM-F08.T5 | integration |
| ASM-F08.A6 | Given a booked supervised exam whose place closes, when the supervisor records it, then the person gets a free new booking or a refund | ASM-F08.T6 | E2E |

### ASM-F09 Integrity and appeals

| Aspect | Specification |
| --- | --- |
| Objective | Protect the meaning of results without treating people as suspects |
| Users | Test takers; reviewers in organizations and on the trust team |
| User story | ASM-F09.U1 As a test taker, I want to see what was noticed and explain it, so that I am judged fairly.<br>ASM-F09.U2 As a reviewer, I want the context beside each signal, so that I do not mistake a weak connection for cheating |
| Preconditions | The conditions named the monitoring mode and the person accepted them |
| Trigger | A signal pattern above the threshold of the test, a report, or a similarity finding |
| Main flow | 1. Signals are stored with time and question.<br>2. After submission the pattern is compared with the threshold; one signal alone opens a review only for `identity_mismatch` or a strong `similar_answer`.<br>3. A review opens, the result is held and ASM-V04 is sent.<br>4. A reviewer looks at signals, answers and context and either closes the case or asks the person.<br>5. The person sees the points in plain words, explains and may add files.<br>6. The reviewer decides: cleared, attempt voided, or retake offered, with a written reason.<br>7. The person can appeal to a different reviewer |
| Alternative flows | Clearing releases the result. An upheld case voids the attempt, sends ASM-V03 and revokes what was derived from it. Repeated upheld cases can be referred to TRS, which alone decides on accounts |
| Result | A reasoned decision and a closed case |
| Rules | ASM-B19, ASM-B20, ASM-B21, ASM-B25 |
| Input | Signals, recordings where consented, explanation, files |
| Output | Notice, decision, appeal decision |
| Permissions | `assessment.integrity.read` to look, `assessment.integrity.decide` to decide; never the grader, author or hiring manager of the same attempt. `assessment.appeal.create` for the person; `assessment.appeal.decide` for a person who did not decide before |
| Validation | A decision needs a reason of 50 to 2,000 characters and names the points relied on. Explanation up to 3,000 characters and 5 files |
| Errors | "This attempt was graded by you, so another person must review it" |
| Edge cases | No explanation in 7 days: the reviewer decides on what exists; silence is not an admission. For a person with an approved adjustment, `focus_lost` is not counted. The employer closes the job during the review: the case is still finished. An organization without a second reviewer: the platform's trust team decides the appeal |
| Depends on | ASM-F06, TRS-F03 |
| Integrations | INT-13, INT-35; ASM-V03, ASM-V04 |
| Screens / Data / API | ASM-S14, ASM-S15 / ASM-E10, ASM-E11 / ASM-P32, ASM-P43, ASM-P44, ASM-P45, ASM-P46, ASM-P47, ASM-P48 |

| ID | The system must |
| --- | --- |
| ASM-F09.R1 | Collect only the signals listed for the mode, and list them to the person before the start |
| ASM-F09.R2 | Never change a score, a hiring stage or an account because of a signal without a named person's decision |
| ASM-F09.R3 | Tell the person within 1 working day after a review opens what was noticed, what happens next and by when |
| ASM-F09.R4 | Give 7 days to explain and decide within 10 working days after that (config); remind the reviewer at 7 working days and escalate at 10 |
| ASM-F09.R5 | Show reviewers known innocent causes beside each signal and connection incidents at the same time |
| ASM-F09.R6 | Tell an employer only "Result on hold" during a review and "Result not available" after an upheld one |
| ASM-F09.R7 | Accept one appeal within 14 days and refuse the first reviewer as its decider |
| ASM-F09.R8 | Delete recordings by ASM-B25 and log each opening with person and reason |
| ASM-F09.R9 | Perform no emotion, gaze, voice or face analysis and offer no setting to enable it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F09.A1 | Given an attempt with ten `focus_lost` signals, when it is scored, then the score is the same as without them | ASM-F09.T1 | integration |
| ASM-F09.A2 | Given a review is upheld, when it closes, then ASM-V03 is sent and the evidence and badge from the attempt are revoked | ASM-F09.T2 | integration |
| ASM-F09.A3 | Given the first reviewer opens the appeal, when they try to decide, then it is refused | ASM-F09.T3 | security |
| ASM-F09.A4 | Given a recruiter reads a held result, when page and API are inspected, then neither signals nor reasons are present | ASM-F09.T4 | security |
| ASM-F09.A5 | Given an appeal clears the attempt, when it closes, then the original result is released and new evidence is recorded | ASM-F09.T5 | integration |
| ASM-F09.A6 | Given a case closed 31 days ago, when the recording is requested, then it no longer exists | ASM-F09.T6 | integration |

### ASM-F10 System design and case exercises

| Aspect | Specification |
| --- | --- |
| Objective | Assess open problems where the reasoning matters more than one right answer |
| Users | Engineers, designers, business roles; reviewers |
| User story | ASM-F10.U1 As a product manager, I want to solve a business case and get structured feedback, so that I can improve my reasoning.<br>ASM-F10.U2 As a reviewer, I want to comment on a part of the diagram, so that feedback is specific |
| Preconditions | A canvas, spreadsheet, essay or file question with a rubric |
| Trigger | A practice exercise, a course task or a section of a test |
| Main flow | 1. The person reads the brief, constraints and rubric headings.<br>2. They build a diagram or workbook and write the reasoning.<br>3. They submit.<br>4. A reviewer scores by rubric and pins comments to parts of the work.<br>5. The person reads the comments and, in practice, may submit one improved version |
| Alternative flows | In practice without a reviewer: a self-check against a model answer. AI may draft comments for the reviewer, marked as a draft |
| Result | A scored or commented exercise |
| Rules | ASM-B14, ASM-B15, ASM-B23 |
| Input | Shapes, links, text outline, cells, files |
| Output | Rubric scores, pinned comments |
| Permissions | As ASM-F07 |
| Validation | Canvas up to 500 objects. The text outline is required before submitting |
| Errors | "Add a short outline so that reviewers who can't see the drawing can follow it" |
| Edge cases | The drawing cannot be loaded in a reviewer's browser: the outline and an image are shown. An object with a comment is deleted in the improved version: the comment stays with a snapshot |
| Depends on | ASM-F07 |
| Integrations | INT-10, INT-42; ASM-V02 |
| Screens / Data / API | ASM-S09, ASM-S12, ASM-S16 / ASM-E07, ASM-E09 / ASM-P31, ASM-P36, ASM-P37 |

| ID | The system must |
| --- | --- |
| ASM-F10.R1 | Offer a canvas with boxes, arrows, text, groups and an undo history that works by keyboard |
| ASM-F10.R2 | Build an editable text outline from the canvas objects and keep it with the answer |
| ASM-F10.R3 | Show rubric headings before the start and full criteria with the result |
| ASM-F10.R4 | Attach reviewer comments to an object, cell or paragraph |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F10.A1 | Given a keyboard-only person, when they add two boxes and link them, then the drawing and the outline show both and the link | ASM-F10.T1 | accessibility |
| ASM-F10.A2 | Given a comment on a box, when the person opens the result, then the comment leads to that box and its outline line | ASM-F10.T2 | E2E |
| ASM-F10.A3 | Given an AI draft comment, when the reviewer has not confirmed it, then the person never sees it | ASM-F10.T3 | security |

### ASM-F11 Mock interviews

| Aspect | Specification |
| --- | --- |
| Objective | Practise an interview with a peer, a mentor or a guided simulator and get useful, private feedback |
| Users | Job seekers, students, mentors |
| User story | ASM-F11.U1 As a job seeker, I want to practise with someone at my level, so that the real interview feels familiar.<br>ASM-F11.U2 As a nervous candidate, I want to rehearse alone first, so that I can make mistakes in private |
| Preconditions | Adults only. A chosen role or topic |
| Trigger | "Practise an interview" on an application, the plan or the practice page |
| Main flow | 1. The person picks topic, language, length and partner type.<br>2. **Peer:** they give free times; the system pairs people; each interviews the other for half the time with a guide and questions. **Mentor:** booking goes through MNT-F03. **Simulator:** an AI partner, labelled as such, asks from a reviewed question set by text or speech.<br>3. They meet in the mock room.<br>4. Each gives feedback in four areas: understanding, approach, explaining ideas, next step.<br>5. The person keeps notes and picks one thing to improve |
| Alternative flows | No match in 72 hours: offer more times, a mentor or the simulator. Partner missing after 15 minutes: the room offers the simulator; two no-shows in 60 days pause peer matching for that person for 14 days (config) |
| Result | Private feedback and an optional plan item |
| Rules | ASM-B23, ASM-B26, ASM-B27 |
| Input | Topic, times, feedback, notes |
| Output | Room, questions, feedback, simulator summary |
| Permissions | `assessment.practice.use`; only the participants see the session. No recruiter or organization can see that it took place |
| Validation | Length 20 to 90 minutes. Feedback 20 to 2,000 characters per area |
| Errors | "Nobody is free at these times yet. Add two more times or start with the simulator" |
| Edge cases | One person blocks or reports the other during the session: the room closes for both and TRS gets the report. The AI service is down: a fixed question list with a timer replaces the simulator |
| Depends on | MNT-F03, PLT-F07 |
| Integrations | INT-18, INT-40, INT-42; MNT-V01, PLT-V03 |
| Screens / Data / API | ASM-S17, ASM-S18 / ASM-E12 / ASM-P53, ASM-P54, ASM-P55, ASM-P56 |

| ID | The system must |
| --- | --- |
| ASM-F11.R1 | Pair peers by topic, language, level and time, never by photo, age, gender or institution |
| ASM-F11.R2 | Show only first name, language and topic until both confirm the time |
| ASM-F11.R3 | Label the simulator as AI at all times and base its feedback on the text of the answers, never on voice, face or mood |
| ASM-F11.R4 | Keep all mock interview data out of evidence, applications, recruiter search and organization reports |
| ASM-F11.R5 | Provide report, block and leave on the room screen at all times |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F11.A1 | Given two people with one common time and topic, when matching runs, then one room is scheduled and both are told in their time zones | ASM-F11.T1 | integration |
| ASM-F11.A2 | Given a person of 16 with guardian consent, when they ask for a peer interview, then it is not offered | ASM-F11.T2 | security |
| ASM-F11.A3 | Given a finished simulator session, when the ledger and applications are checked, then nothing was added | ASM-F11.T3 | integration |
| ASM-F11.A4 | Given the AI service is unavailable, when a session starts, then the fixed question list is offered | ASM-F11.T4 | E2E |

### ASM-F12 Live technical interview room

| Aspect | Specification |
| --- | --- |
| Objective | Run a real interview on shared code or a shared canvas, with structured private notes that feed the scorecard |
| Users | Interviewers, candidates |
| User story | ASM-F12.U1 As an interviewer, I want editor, task and notes in one place, so that I can listen instead of switching windows.<br>ASM-F12.U2 As a candidate, I want to try the room before the interview, so that the tool does not cost me time |
| Preconditions | An interview scheduled in REC (REC-F05) with the technical room selected |
| Trigger | The interviewer or candidate opens the interview link |
| Main flow | 1. The candidate sees who will attend and tests audio and editor beforehand.<br>2. Both join; the interviewer admits the candidate.<br>3. The interviewer opens a prepared question; both edit and run code or draw.<br>4. The interviewer writes private notes under the scorecard criteria.<br>5. On ending, code, drawing and notes are attached to the interview; the scorecard opens with the notes |
| Alternative flows | Video fails: the room keeps editor and chat, and shows the phone option set by the recruiter. An observer joins only if named to the candidate before the start |
| Result | An interview record in REC with the shared work |
| Rules | ASM-B05, ASM-B22, ASM-B26, ASM-B27 |
| Input | Questions, code, drawing, notes, chat |
| Output | Final work, notes for the scorecard |
| Permissions | `assessment.interview_room.host` and named participants. Candidates never see notes; other interviewers see them only after submitting their own scorecard |
| Validation | Up to 6 participants. Length up to 180 minutes |
| Errors | "Reconnecting. Your code is saved". "The interviewer has not arrived yet. You will be told if this is moved" |
| Edge cases | Two people edit the same line: both changes are merged and shown. A screen reader user can switch on "Follow changes", which announces edits by line. The interview runs over: the room stays open 30 minutes after the planned end |
| Depends on | ASM-F02, REC-F05 |
| Integrations | INT-21; REC-V02, PLT-V03 |
| Screens / Data / API | ASM-S19 / ASM-E08, ASM-E12 / ASM-P57, ASM-P58, ASM-P59, ASM-P60 |

| ID | The system must |
| --- | --- |
| ASM-F12.R1 | Merge simultaneous edits without loss and show each participant's name at their cursor |
| ASM-F12.R2 | Keep interviewer notes out of the candidate's page, data stream and exports |
| ASM-F12.R3 | Offer the candidate a trial room from the time of the invitation |
| ASM-F12.R4 | Show who is present and announce joins; allow no hidden participant |
| ASM-F12.R5 | Restore code, drawing and notes after a reconnect within 10 seconds |
| ASM-F12.R6 | Pass the final work and notes to REC once, as part of the hiring record |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F12.A1 | Given two people type in one line at once, when edits settle, then both see the same text and no character is lost | ASM-F12.T1 | integration |
| ASM-F12.A2 | Given the interviewer writes notes, when the candidate's network traffic is inspected, then no note is in it | ASM-F12.T2 | security |
| ASM-F12.A3 | Given the candidate's connection drops for one minute, when it returns, then code and position are restored | ASM-F12.T3 | E2E |
| ASM-F12.A4 | Given the room ends twice through a retry, when REC reads the interview, then one record exists | ASM-F12.T4 | integration |

### ASM-F13 Assessment history and analytics

| Aspect | Specification |
| --- | --- |
| Objective | Give people their results in one place and tell authors which questions work |
| Users | Test takers, authors, exam owners |
| User story | ASM-F13.U1 As a learner, I want to see my results over time, so that I know what improved.<br>ASM-F13.U2 As an author, I want to see questions that confuse people, so that I can fix them |
| Preconditions | At least one attempt; for item figures at least 30 attempts (config) |
| Trigger | Opening "Tests" or the analytics tab of a test |
| Main flow | 1. The person sees upcoming, finished and expired tests with conditions, result and next step.<br>2. The author sees attempts, completion, score spread and time.<br>3. For each question: share correct, discrimination, median time, chosen wrong options, exposure and fault reports.<br>4. Weak questions carry a reason and lead to the editor |
| Alternative flows | The person exports results through the data export. An author compares two versions |
| Result | Private history; better questions |
| Rules | ASM-B03, ASM-B12, ASM-B16, ASM-B18 |
| Input | Filters |
| Output | History list, item statistics |
| Permissions | The person reads their own. `assessment.analytics.read` shows groups, never one person's score |
| Validation | Group figures need at least 10 people; item statistics at least 30 attempts (config) |
| Errors | "Figures appear after 30 attempts. There are 12 so far" |
| Edge cases | Voided and trial attempts are left out. A question used in several tests shows figures for each and overall |
| Depends on | ASM-F07 |
| Integrations | INT-41; no outgoing events |
| Screens / Data / API | ASM-S01, ASM-S20, ASM-S21 / ASM-E01, ASM-E06, ASM-E09 / ASM-P61, ASM-P62 |

| ID | The system must |
| --- | --- |
| ASM-F13.R1 | List all attempts of the person with purpose, organization, state, result when released and actions allowed now |
| ASM-F13.R2 | Compute for each question the share correct, the discrimination (correlation of item and rest score) and the median time |
| ASM-F13.R3 | Mark a question for review when discrimination is under 0.15, or the share correct is under 10% or over 95% (config) |
| ASM-F13.R4 | Suppress figures below the group floors, including after filtering |
| ASM-F13.R5 | Leave out trial, voided and practice attempts, and never report adjustments |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F13.A1 | Given 29 attempts, when the author opens item statistics, then the figure is withheld with the count needed | ASM-F13.T1 | API |
| ASM-F13.A2 | Given a filter leaves 8 people, when group figures are requested, then they are suppressed | ASM-F13.T2 | security |
| ASM-F13.A3 | Given a hiring result not yet released, when the candidate opens the history, then it shows "Waiting for Example Ltd" and the latest release rule | ASM-F13.T3 | UI |

## CRD — Credentials and verification

CRD answers one question for anyone who asks: "is this claim true, now?". It issues signed credentials, asks the responsible organization to confirm jobs and degrees, checks identity through a provider, and corrects or withdraws what turns out to be wrong. It does not decide who deserves a certificate (LRN, ASM and the issuer do) and it does not rank people. In the interface a course result is a "certificate", a proven skill is a "badge" and "credential" is the collective name.

### CRD business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| CRD-B01 | A new credential is visible only to its holder. The holder alone decides about profile, sharing and applications | The person owns the record |
| CRD-B02 | Only a verified organization issues in its own name. For an independent instructor, the platform organization issues and names the instructor as teacher | GEN-B30; an unknown issuer proves little |
| CRD-B03 | A credential is signed when issued and never edited. A correction issues a new one that supersedes it; the old link points to the new one | A signature is worthless if content can change |
| CRD-B04 | One active credential per holder, template and source record. A renewal supersedes the earlier one | Prevents inflated counts |
| CRD-B05 | The public page shows: status, title, name as printed, issuer and its verification state, issue and expiry date, criteria, conditions and evidence level. Nothing else. For a holder under 18 it shows first name and initial | Least data |
| CRD-B06 | A check code has at least 128 bits of randomness. A wrong code always gives the same "not found" answer | Codes cannot be guessed or listed |
| CRD-B07 | A template sets expiry: none, or 1 to 120 months. Expired is not revoked: the page says "Was valid until" | Accurate wording |
| CRD-B08 | Suspending or revoking needs a reason from the list: issued in error, criteria not met, integrity finding, issuer request, holder request, signing key compromised. The holder is told first, with the reason and the way to dispute. The public page shows the status within 60 seconds and never the reason | Fairness and accuracy |
| CRD-B09 | A claim is answered by the named organization through a member with `credentials.verification.respond`. Nobody answers a claim about themselves. A contact outside the platform is used only at a domain that staff checked independently of the claimant. The message to an outside contact says who named them, why, and how long the address is kept (pending counsel confirmation of the notice and lawful basis). Without an account the contact can answer "not the right person" or "do not contact me again"; reminders stop at once and every later request to that address is refused, whoever names it. The claimant sees only "This contact can't be used". The same applies to a self-arranged supervisor (CAM-P07). Every answer carries a declaration of any family or money tie to the person. With a tie no evidence is recorded and another member with the permission gets the request; if there is none, the level is at most E1 | The main fraud route is a friend posing as the employer |
| CRD-B10 | A request gets reminders after 5 and 10 days and closes after 14 days (config) as `expired`, shown to the person as "No reply" | Matches the integration contract; assumption |
| CRD-B11 | No reply, "unable to answer" and "declined" are neutral. Others see "Not verified", the same as for a claim that was never sent. No filter, ranking or label uses these outcomes | Silence of an old employer says nothing about the person |
| CRD-B12 | A verifier answers only the listed fields (organization, title or degree, dates) and may confirm skills by name. There is no field for opinions, performance or reasons for leaving | Prevents an unofficial blacklist |
| CRD-B13 | A document reviewed by staff without an answer from the organization gives E1 and the text "Document reviewed", never "Verified" | The document can be genuine and the claim false |
| CRD-B14 | A person can have 5 open requests (config) and ask the same organization about the same claim again after 30 days (config) | Protects organizations from repeated mail |
| CRD-B15 | For an identity check the platform stores: provider, reference, result, document country, whether the name matched, whether the person is 18 or over, date and expiry. It never receives or stores the document image, its number, the face image or a biometric template. This holds in the manual check too: the document is shown live to the provider and no copy is made | Least data; identity theft risk |
| CRD-B16 | No single identity document is compulsory. The Aadhaar number is never asked for or stored. The provider offers at least two document types per country, and a manual check exists for people the automatic check fails | Lawful choice and inclusion; counsel confirms per country |
| CRD-B17 | A passed identity check is valid for 24 months (config), or until the verified name changes. 3 tries in 24 hours, then a manual check | Assumption |
| CRD-B18 | A dispute goes first to the issuer or verifier, who has 10 working days (config). Without an answer or agreement the platform decides within 10 working days. A dispute alone does not change the status | Ends every dispute; stops disputes used as delay |
| CRD-B19 | When an issuer closes or loses verification, its credentials stay checkable with the text "Issuer no longer active" or "Issuer not verified now" and the date. They are revoked only when fraud by the issuer is shown | Holders did nothing wrong |
| CRD-B20 | An imported credential passes three checks: signature, known issuer, and holder match. Missing one check, it is shown with what is missing and never as "Verified" | Anyone can sign a file and call themselves a university |
| CRD-B21 | Money never buys, speeds up or keeps a credential status, and no plan or payment changes the order or speed of claim, identity or organization review queues. No verifier, staff or organization member, is paid, ranked or given a target by the share of positive answers. A refund does not revoke an earned certificate; the refund rule of the course decides whether a refund is still possible after completion | GEN-B14 |
| CRD-B22 | After revocation or correction, the platform tells signed-in people who opened the holder's share link in the last 12 months (config) and hiring teams with an open application that relied on it | They should not keep relying on it |

### CRD life cycles

Credential:

```mermaid
stateDiagram-v2
  [*] --> awaiting_claim: recipient has no account
  [*] --> active: issued and signed
  [*] --> unverified: uploaded by the holder
  awaiting_claim --> active: recipient claims it
  awaiting_claim --> lapsed: 180 days unclaimed
  unverified --> active: check passed
  active --> suspended: serious doubt under review
  suspended --> active: doubt removed
  suspended --> revoked
  active --> expired: expiry date passed
  active --> superseded: corrected or renewed
  active --> revoked
  expired --> revoked: later finding
```

Verification request:

```mermaid
stateDiagram-v2
  [*] --> sent: person confirms the fields
  sent --> confirmed
  sent --> confirmed_with_changes: verifier corrects a field
  sent --> declined: the claim is not right, reason given
  sent --> unable: records missing or policy
  sent --> expired: 14 days without answer
  sent --> cancelled: person withdraws
  sent --> contact_unusable: contact refuses
  contact_unusable --> sent: another route or another contact
  expired --> sent: another route or a new try
  unable --> in_document_review: person adds documents
  expired --> in_document_review: person adds documents
  in_document_review --> document_reviewed
  in_document_review --> declined
```

Identity check:

```mermaid
stateDiagram-v2
  [*] --> started: consent given
  started --> with_provider
  with_provider --> passed
  with_provider --> failed
  with_provider --> needs_review: name differs or automatic check unsure
  needs_review --> passed
  needs_review --> failed
  started --> cancelled
  passed --> expired: 24 months or name change
  failed --> started: new try
```

Credential dispute:

```mermaid
stateDiagram-v2
  [*] --> with_issuer
  with_issuer --> resolved: issuer corrects or person accepts
  with_issuer --> with_platform: refused or 10 working days pass
  with_platform --> resolved: corrected, upheld or rejected
  with_issuer --> withdrawn
  with_platform --> withdrawn
```

### CRD-F01 Credential wallet

| Aspect | Specification |
| --- | --- |
| Objective | One place for everything a person has earned or can prove, with full control of who sees it |
| Users | All individuals |
| User story | CRD-F01.U1 As a graduate, I want my degree, certificates and badges together, so that I can show them when needed.<br>CRD-F01.U2 As a holder, I want to stop a shared link, so that I control my data |
| Preconditions | An account |
| Trigger | A credential is issued, a claim is verified, or the person adds one |
| Main flow | 1. The person opens "Credentials" and sees items grouped as verified, not verified and expired.<br>2. They open one and see issuer, dates, criteria, linked skills, status and history.<br>3. They show it on the profile or create a share link with an end date.<br>4. They see each active link, how often it was opened, and can stop it |
| Alternative flows | Add from elsewhere: upload a PDF or image, or enter a link; it is stored as "Uploaded by you", E0, with the offer to verify. A credential sent by email before the person had an account is claimed after confirming that address |
| Result | A private wallet with chosen views |
| Rules | CRD-B01, CRD-B05, CRD-B06, CRD-B20 |
| Input | File, title, issuer, dates, link options |
| Output | Wallet list, share link, PDF |
| Permissions | `credentials.credential.share`; holder only |
| Validation | PDF, PNG or JPEG up to 10 MB. Issue date not in the future. Share end date 1 day to 24 months. At most 20 active links for each credential |
| Errors | "This file could not be checked for safety. Try another file" |
| Edge cases | The holder hides a credential used in an application: the frozen copy there stays, the public view ends. The same certificate is uploaded and later issued on the platform: the person is asked to merge them. Links opened by the holder are not counted |
| Depends on | SKL-F03 |
| Integrations | INT-12, INT-02; PLT-V01, CRD-V01 |
| Screens / Data / API | CRD-S01, CRD-S02, CRD-S03 / CRD-E02, CRD-E07 / CRD-P01, CRD-P02, CRD-P03, CRD-P04, CRD-P05, CRD-P06, CRD-P07, CRD-P08, CRD-P09, CRD-P20 |

| ID | The system must |
| --- | --- |
| CRD-F01.R1 | List all credentials of the holder with status, source and visibility, and keep each private until the holder acts |
| CRD-F01.R2 | Create share links with a purpose note, an end date and a stop action that works within 60 seconds |
| CRD-F01.R3 | Label an uploaded file "Uploaded by you, not verified" on every surface where others can see it |
| CRD-F01.R4 | Let the holder delete uploaded items and hide, but not delete, issued ones |
| CRD-F01.R5 | Attach a credential issued to an email address only to an account that confirmed that address |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F01.A1 | Given a new badge, when another person views the profile, then it is not shown until the holder adds it | CRD-F01.T1 | security |
| CRD-F01.A2 | Given a stopped link, when it is opened after 60 seconds, then the page says that the link has ended and shows no data | CRD-F01.T2 | API |
| CRD-F01.A3 | Given an uploaded certificate, when it is added to the profile, then it carries "not verified" and gives no evidence | CRD-F01.T3 | integration |
| CRD-F01.A4 | Given a credential sent to an address, when an account without that address tries to claim it, then it is refused | CRD-F01.T4 | security |
| CRD-F01.A5 | Given an issued credential, when the holder tries to delete it, then only hiding is offered and the status record stays | CRD-F01.T5 | UI |

### CRD-F02 Credential issuing

| Aspect | Specification |
| --- | --- |
| Objective | Issue signed certificates and badges that state what was done, under which conditions and for how long they count |
| Users | Instructors, institutions, employers, event organizers |
| User story | CRD-F02.U1 As an institution, I want certificates to go out when results are final, so that nobody waits for paper.<br>CRD-F02.U2 As an employer, I want the criteria on the certificate, so that I know what it means |
| Preconditions | The organization is verified. A template is published |
| Trigger | LRN-V03, ASM-V02, EVT-V03, EVT-V04, CAM-V02, FRL-V03 with a template; or a manual or bulk issue |
| Main flow | 1. An authorized person creates a template: kind, title, criteria, conditions, skills, expiry, design.<br>2. A second look by preview; then publishing.<br>3. A source event or a person issues.<br>4. The system checks issuer, template, duplicate and the holder's confirmed name.<br>5. It signs, stores, sends CRD-V01 and tells the holder |
| Alternative flows | Bulk issue from a CSV: preview by row, then a background job with a report. A recipient without an account gets an email to claim it. Signing is unavailable: the item waits as "Certificate pending" and is retried hourly |
| Result | A signed credential with a check code |
| Rules | CRD-B02, CRD-B03, CRD-B04, CRD-B07, CRD-B21, SKL-B08 |
| Input | Template fields; recipients; dates |
| Output | Credential, PDF, check code, issue report |
| Permissions | `credentials.template.manage`; `credentials.credential.issue` with step-up for manual and bulk issue |
| Validation | Title 5 to 120, criteria 50 to 2,000 characters. 0 to 20 skills. Bulk up to 5,000 rows (config). A template that declares a controlled assessment must name its identity check and supervision method |
| Errors | "Row 31: this person already holds this certificate". "Verify your organization before issuing" |
| Edge cases | The template changes after issue: earlier credentials keep their version. The same event arrives twice: one credential. The issuer is restricted between event and signing: nothing is issued and the holder sees who must act |
| Depends on | CRD-F01, ORG-F05 |
| Integrations | INT-04, INT-08, INT-26, INT-32, INT-33; CRD-V01, ORG-V02 |
| Screens / Data / API | CRD-S02, CRD-S04, CRD-S05, CRD-S06 / CRD-E01, CRD-E02, CRD-E09 / CRD-P10, CRD-P11, CRD-P12, CRD-P13, CRD-P14, CRD-P15, CRD-P22, CRD-P47 |

| ID | The system must |
| --- | --- |
| CRD-F02.R1 | Refuse issuing by an organization that is not verified or is restricted at the moment of signing |
| CRD-F02.R2 | Require criteria and conditions in every template and print them on the credential page |
| CRD-F02.R3 | Sign each credential with the issuer's own key held in the key service; no person and no application log can read a private key |
| CRD-F02.R4 | Issue at most one active credential for a holder, template and source, however often the event arrives |
| CRD-F02.R5 | Ask the holder to confirm the printed name before the first credential is issued |
| CRD-F02.R6 | Report a bulk issue by row as issued, waiting for claim, duplicate or refused with the reason |
| CRD-F02.R7 | Keep old public keys published after a rotation, so that earlier signatures can still be checked |
| CRD-F02.R8 | Let the issuer cancel or re-address a credential that awaits claim, and let the recipient answer "This is not me" without an account, which voids the invitation and erases the address (GAP-482) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F02.A1 | Given an unverified organization, when it issues by API, then the answer is `rule_violated` with GEN-B30 | CRD-F02.T1 | security |
| CRD-F02.A2 | Given LRN-V03 arrives twice, when processing ends, then one certificate exists | CRD-F02.T2 | integration |
| CRD-F02.A3 | Given a CSV of 100 rows with 3 duplicates and 2 bad dates, when it is issued, then 95 are issued and 5 rows show their reason | CRD-F02.T3 | integration |
| CRD-F02.A4 | Given one changed character in the signed content, when the signature is checked, then it is invalid | CRD-F02.T4 | security |
| CRD-F02.A5 | Given a key was rotated, when an older credential is checked, then it is still valid | CRD-F02.T5 | integration |
| CRD-F02.A6 | Given a credential awaiting claim at a wrong address, when the recipient answers that it is not them, then the invitation is void and the address is erased | CRD-F02.T6 | security |

### CRD-F03 Public verification page

| Aspect | Specification |
| --- | --- |
| Objective | Let anyone check a credential in seconds, without an account |
| Users | Employers, institutions, the public |
| User story | CRD-F03.U1 As a recruiter with a paper certificate, I want to scan its code and see whether it is valid today, so that I do not rely on paper |
| Preconditions | A check code, link or QR code |
| Trigger | Opening `/verify/{code}` or typing the code at `/verify` |
| Main flow | 1. The checker opens the link.<br>2. The page shows the status first, in words, then name, title, issuer, dates, criteria and conditions.<br>3. The checker compares the name with the person or paper.<br>4. If something is wrong, they report it |
| Alternative flows | Superseded: "Replaced" with a link to the new one. The holder ended this link: "The holder has ended this link. Ask them for a new one" |
| Result | A true present answer |
| Rules | CRD-B05, CRD-B06, CRD-B07, CRD-B08, CRD-B19 |
| Input | Code |
| Output | One of: valid, was valid until, on hold, revoked, replaced, link ended, not found |
| Permissions | Public |
| Validation | Codes ignore spaces, hyphens and letter case |
| Errors | "We don't know this code. Check for typing mistakes. A code we don't know can't be confirmed" |
| Edge cases | Name printed on a forged paper differs from the page: the page tells the checker to compare. Many wrong codes from one address: slowed, then a challenge. The page works without scripts |
| Depends on | CRD-F02 |
| Integrations | INT-13; CRD-V02, CRD-V04 |
| Screens / Data / API | CRD-S07 / CRD-E02, CRD-E03, CRD-E07 / CRD-P21, CRD-P22, CRD-P23, CRD-P24 |

| ID | The system must |
| --- | --- |
| CRD-F03.R1 | Show the present status from the source, at most 60 seconds old |
| CRD-F03.R2 | Show only the fields in CRD-B05 and exclude the page from search engines |
| CRD-F03.R3 | Give the same answer and response time class for unknown and malformed codes |
| CRD-F03.R4 | State on the page the web address that genuine checks use, to expose copied pages |
| CRD-F03.R5 | Accept a report of misuse from anyone and open a case in TRS |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F03.A1 | Given a credential revoked one minute ago, when its page is opened, then it says "Revoked" with the date and no reason | CRD-F03.T1 | E2E |
| CRD-F03.A2 | Given a valid page, when its source is inspected, then no email, account ID or profile link is present | CRD-F03.T2 | security |
| CRD-F03.A3 | Given 1,000 random codes from one address, when they are requested, then limits apply and no answer differs from "not found" | CRD-F03.T3 | security |
| CRD-F03.A4 | Given a screen reader, when the page opens, then the status is the first content after the heading | CRD-F03.T4 | accessibility |

### CRD-F04 Employment and education verification

R1 depends on this feature for its strongest proof, and many organizations will not answer at first. The design therefore gives the person a useful next step after every outcome and never lets silence look like a bad sign.

| Aspect | Specification |
| --- | --- |
| Objective | Let the organization named in a claim confirm it, once, for all future employers |
| Users | Professionals, graduates; verifiers in companies and institutions; verification staff |
| User story | CRD-F04.U1 As a professional, I want my former employer to confirm my job once, so that later employers need not ask again.<br>CRD-F04.U2 As a personnel officer, I want to answer in under two minutes, so that I can answer at all.<br>CRD-F04.U3 As a person whose employer never replies, I want another way, so that I am not stuck |
| Preconditions | The claim is on the profile |
| Trigger | "Get this verified" beside a job or degree |
| Main flow | 1. The person picks the claim and sees exactly which fields go to whom.<br>2. The system finds the route: a verified organization on the platform goes to its inbox.<br>3. The person agrees and sends.<br>4. A verifier compares with their records and answers: confirm, confirm with changes, not right, or unable to answer. They may confirm listed skills.<br>5. CRD-V03 is sent; the profile shows "Verified by" and the date |
| Alternative flows | **Not on the platform:** staff check the organization's domain from an independent source within 3 working days (config); then a single-use link goes to a work address at that domain. **No reply:** the person is offered a second contact, a named former manager (E2 confirmation), a document review (E1) or a new try after 30 days. **Unable:** the same choices. **Organization closed, or merged outside the platform (records are never merged here):** the successor, or documents. **Changes:** the person accepts the corrected fields into the profile or opens a dispute. **Official document systems:** used from R4 when access is approved |
| Result | A verified claim, or a neutral open end with a next step |
| Rules | CRD-B09, CRD-B10, CRD-B11, CRD-B12, CRD-B13, CRD-B14 |
| Input | Claim, optional contact, consent; answer fields; documents |
| Output | Outcome, date, verifier organization, evidence |
| Permissions | `credentials.verification.request`; `credentials.verification.respond`; `credentials.verification.review` for staff |
| Validation | Consent recorded. Single-use link valid for 14 days. "Not right" needs a reason of 20 to 500 characters that only the person reads. Documents: PDF, PNG or JPEG, up to 5 files of 10 MB |
| Errors | "This organization already has your request from 2 May". "This link has been used or has ended" |
| Edge cases | The verifier is the person: refused. The claim is edited during the check: the result applies to the version sent. Several verifiers answer: the first counts, the second is told. The verifier's organization later turns out to be fake: TRS action revokes its answers. A verifier wants to retract: a new answer with a reason starts a correction. Documents are deleted 30 days after the decision. The person is reminded before sending a document to remove personal data of other people; an upheld privacy report replaces a file in a snapshot as in PLT-F06 |
| Depends on | PRO-F02, ORG-F05 |
| Integrations | INT-02, INT-40; CRD-V03, PRO-V03, REC-V04 |
| Screens / Data / API | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 / CRD-E04, CRD-E05 / CRD-P25, CRD-P26, CRD-P27, CRD-P28, CRD-P29, CRD-P30, CRD-P31, CRD-P32, CRD-P33, CRD-P34 |

| ID | The system must |
| --- | --- |
| CRD-F04.R1 | Show the person the exact fields and the receiving organization, and store consent for the purpose `verification` before sending |
| CRD-F04.R2 | Never use a contact given only by the claimant without an independent check of its domain by staff |
| CRD-F04.R3 | Remind after 5 and 10 days, close after 14 days (config) and offer at least two next steps the same day |
| CRD-F04.R4 | Show others "Not verified" for every outcome except a confirmation, without telling which outcome it was |
| CRD-F04.R5 | Refuse an answer from the claimant, from a member without the permission or with a used link |
| CRD-F04.R6 | Give verifiers only the answer fields in CRD-B12 and no free text to employers |
| CRD-F04.R7 | Create a verified claim automatically when an offer accepted on the platform starts, after both sides confirm the start date |
| CRD-F04.R8 | Remove the verified mark within 10 seconds when a verified field is edited, and offer a new request; accepting the verifier's own corrected values keeps the mark on the new claim version |
| CRD-F04.R9 | Let an organization answer up to 200 requests in one list (config) by confirming row by row |
| CRD-F04.R10 | Tell an outside contact who named them, why and how long the address is kept, and offer "not the right person" and "do not contact me again" without an account. Either answer stops reminders at once, and no later request from anyone sends mail to that address |
| CRD-F04.R11 | Ask for the tie declaration with every answer, by an account or by link. With a declared tie, record no evidence and pass the request to another member with the permission; with no other member, record at most E1 |
| CRD-F04.R12 | Order claim, identity and organization review queues without any use of plan or payment, and set no pay, rank or target for a verifier by the share of positive answers |
| CRD-F04.R13 | Send a random share (config) of `staff_verification` decisions on claims and identity exceptions to a second reviewer, who decides without seeing the first result. A wrong result is corrected under CRD-F06 and the people in CRD-B22 are told |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F04.A1 | Given a verified former employer, when its officer confirms, then the claim shows "Verified by" and has E4 evidence | CRD-F04.T1 | E2E |
| CRD-F04.A2 | Given no answer for 14 days, when the request closes, then the person sees "No reply" with next steps and a recruiter sees "Not verified" | CRD-F04.T2 | integration |
| CRD-F04.A3 | Given the officer answers "not right", when a recruiter opens the profile, then neither the answer nor the reason is visible | CRD-F04.T3 | security |
| CRD-F04.A4 | Given the claimant is also an administrator of the organization, when they answer their own request, then it is refused | CRD-F04.T4 | security |
| CRD-F04.A5 | Given the claimant names a free-mail address as contact, when they send, then no mail goes there and the request waits for a staff check | CRD-F04.T5 | API |
| CRD-F04.A6 | Given two officers answer at the same time, when both submit, then one answer is stored and the other gets `state_conflict` | CRD-F04.T6 | integration |
| CRD-F04.A7 | Given a reviewed document only, when the claim is shown, then it says "Document reviewed" at E1 | CRD-F04.T7 | integration |
| CRD-F04.A8 | Given a contact who chose "do not contact me again", when any person names that address, then no mail is sent and the claimant sees only "This contact can't be used" | CRD-F04.T8 | security |
| CRD-F04.A9 | Given a verifier who declares a tie and another member with the permission, when the answer is sent, then no evidence is recorded and that member gets the request | CRD-F04.T9 | security |
| CRD-F04.A10 | Given a verifier who declares a tie and no other member with the permission, when the answer is sent, then the level is at most E1 | CRD-F04.T10 | integration |
| CRD-F04.A11 | Given two waiting requests, one from a paying organization, when the queue is sorted, then the plan has no effect on the order | CRD-F04.T11 | integration |
| CRD-F04.A12 | Given a sampled decision with a wrong result, when the second reviewer disagrees, then the correction reaches everyone who relied on it | CRD-F04.T12 | integration |

### CRD-F05 Identity verification

| Aspect | Specification |
| --- | --- |
| Objective | Confirm that a real person stands behind a high-trust role or a controlled exam, and keep the least data |
| Users | Sellers, mentors, instructors, controlled-exam takers, anyone who wishes |
| User story | CRD-F05.U1 As a mentor, I want to prove who I am without giving my papers to TalentSphere, so that people trust me and my data is safe |
| Preconditions | Adult account; consent for this purpose |
| Trigger | A feature that needs it, or "Verify my identity" in settings |
| Main flow | 1. The page says why it is needed, what the provider does, what TalentSphere keeps and the alternative.<br>2. The person consents and goes to the provider.<br>3. The provider checks a document and that the person is present.<br>4. A signed message brings the result.<br>5. The account shows "Identity checked" with month and year |
| Alternative flows | The name differs: staff see only the two names and the match result, and decide. The automatic check fails 3 times or the person cannot use it: a manual check by video call with the provider, in which the document is shown and never uploaded, copied or recorded. The person refuses: functions that do not need it stay open |
| Result | A yes or no with a date; no documents on the platform |
| Rules | CRD-B15, CRD-B16, CRD-B17 |
| Input | Consent, country, legal name for comparison |
| Output | Result, name match, adult yes or no, expiry |
| Permissions | `credentials.identity_check.start` for oneself; `credentials.identity_check.review` for exceptions |
| Validation | Provider messages are accepted only with a valid signature and a known reference |
| Errors | "The check could not be completed. This does not affect your account. You can try again or ask for a manual check" |
| Edge cases | One identity on two accounts: the provider's repeated-person mark opens a case; no automatic block. The person's name has one word or another script: a manual comparison. Withdrawn consent: the result is deleted and roles that need it are paused after notice |
| Depends on | IDN-F07 |
| Integrations | Identity-check provider behind the CRD adapter; CRD-V03, IDN-V05; INT-55 |
| Screens / Data / API | CRD-S11, CRD-S14 / CRD-E06 / CRD-P35, CRD-P36, CRD-P37, CRD-P38 |

| ID | The system must |
| --- | --- |
| CRD-F05.R1 | Store only the fields of CRD-B15 and reject a provider message that contains more than the agreed fields |
| CRD-F05.R2 | Explain before consent what is checked, who checks it, what is kept and what happens on refusal |
| CRD-F05.R3 | Offer at least two document types and a manual route in every country where the feature is open |
| CRD-F05.R4 | Show others only "Identity checked" and month and year, and only if the person's role requires it or they choose it |
| CRD-F05.R5 | Expire the result after 24 months (config) with notice 60 and 14 days before |
| CRD-F05.R6 | Treat a failed check as private and give no restriction because of it alone |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F05.A1 | Given a passed check, when the stored record is inspected, then it has no document number, image or face data | CRD-F05.T1 | security |
| CRD-F05.A2 | Given a provider message with a wrong signature, when it arrives, then it is refused and logged | CRD-F05.T2 | security |
| CRD-F05.A3 | Given the same provider message twice, when both are processed, then one result and one CRD-V03 exist | CRD-F05.T3 | integration |
| CRD-F05.A4 | Given a married name on the document and another on the profile, when staff approve, then the check passes and both names stay private | CRD-F05.T4 | E2E |
| CRD-F05.A5 | Given a person withdraws consent, when it is processed, then the result is gone and the affected roles were told first | CRD-F05.T5 | integration |

### CRD-F06 Revocation, correction and dispute

| Aspect | Specification |
| --- | --- |
| Objective | Fix or withdraw a claim fairly, and tell those who relied on it |
| Users | Issuers, verifiers, holders, staff |
| User story | CRD-F06.U1 As an issuer, I want to correct a misspelled name, so that the certificate stays usable.<br>CRD-F06.U2 As a holder, I want to contest a revocation, so that an error does not cost me a job |
| Preconditions | An issued credential or an answered verification |
| Trigger | An error, an integrity finding, a report, a holder's request, a compromised key |
| Main flow | 1. An authorized person chooses correct, suspend or revoke, with a reason.<br>2. The system shows who is affected and asks for step-up sign-in.<br>3. The holder is told first.<br>4. The status changes, the public page follows, and CRD-V02 or CRD-V04 is sent.<br>5. SKL stops counting the evidence; hiring teams with an open application see a neutral notice |
| Alternative flows | **Dispute:** the holder states what is wrong and adds files; the issuer answers; unresolved cases go to staff, whose decision binds. **Holder request:** a holder can ask for removal of their name from a credential. **Key compromise:** all credentials signed with the key after the suspected date are re-signed or revoked in one supervised job |
| Result | A correct present status and a complete history |
| Rules | CRD-B03, CRD-B08, CRD-B18, CRD-B19, CRD-B22 |
| Input | Action, reason, corrected fields, dispute text, files |
| Output | New status, new credential, notices, decision |
| Permissions | `credentials.credential.revoke`; `credentials.dispute.create`; `credentials.dispute.respond`; `credentials.dispute.decide` for staff who did not act before |
| Validation | Reason from the list plus 20 to 1,000 characters. A dispute within 12 months of the action |
| Errors | "This credential was already replaced on 3 June" |
| Edge cases | A bulk revocation above 50 (config) needs a second person. A dispute succeeds: a corrected credential is issued and linked to the old one; the revoked record is not reopened. The issuer no longer exists: staff decide |
| Depends on | CRD-F02 |
| Integrations | INT-13, INT-35; CRD-V02, CRD-V04, SKL-V02 |
| Screens / Data / API | CRD-S06, CRD-S12, CRD-S13, CRD-S14 / CRD-E03, CRD-E08, CRD-E09 / CRD-P16, CRD-P17, CRD-P18, CRD-P19, CRD-P39, CRD-P40, CRD-P41, CRD-P42, CRD-P43, CRD-P44, CRD-P47 |

| ID | The system must |
| --- | --- |
| CRD-F06.R1 | Record every status change with actor, reason class, time and earlier status, and allow no deletion of this history |
| CRD-F06.R2 | Send the holder's notice before any other notice of the same change |
| CRD-F06.R3 | Issue a correction as a new signed credential and point the old page to it |
| CRD-F06.R4 | Show third parties the status and date, never the reason |
| CRD-F06.R5 | Move a dispute to staff after 10 working days without an issuer's answer (config) and decide within 10 more |
| CRD-F06.R6 | Tell the people in CRD-B22 within 24 hours, in neutral words, and never change an application stage |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F06.A1 | Given a revoked badge, when the public page, the profile and an open application are read within 5 minutes, then all show it as not valid | CRD-F06.T1 | E2E |
| CRD-F06.A2 | Given a correction, when the old link is opened, then it says "Replaced" and leads to the new credential | CRD-F06.T2 | E2E |
| CRD-F06.A3 | Given a revocation of 51 credentials by one person, when it is confirmed, then it waits for a second person | CRD-F06.T3 | security |
| CRD-F06.A4 | Given an issuer is silent for 10 working days, when the job runs, then the dispute is with the platform and both sides are told | CRD-F06.T4 | integration |
| CRD-F06.A5 | Given a member without the permission, when they revoke by API, then it is refused and audited | CRD-F06.T5 | security |

### CRD-F07 Portable credentials

| Aspect | Specification |
| --- | --- |
| Objective | Take credentials out and bring them in through open standards |
| Users | All individuals, issuers |
| User story | CRD-F07.U1 As a holder, I want my badges in a format that other systems can check, so that I am not tied to one site.<br>CRD-F07.U2 As a learner with badges from elsewhere, I want them recognized, so that I do not start again |
| Preconditions | An issued credential, or a file or link in a supported format |
| Trigger | "Export" on a credential, or "Add from elsewhere" |
| Main flow | 1. Export: the person chooses Open Badges 3.0 (signed file or picture with the file inside) and sees which fields it holds.<br>2. Import: the person gives a file or link; the system checks format, signature, issuer, holder and status.<br>3. The person proves control of the address or key named in it.<br>4. The result page shows each check in words.<br>5. Skills named by the issuer are mapped to the taxonomy, and the person confirms the mapping |
| Alternative flows | Open Badges 2.0 is accepted for import only. An issuer that is not known can be proposed to staff |
| Result | A file that can be checked anywhere, or an imported credential with an honest label |
| Rules | CRD-B01, CRD-B20, SKL-B08 |
| Input | File, link, proof of control |
| Output | Signed file; check result |
| Permissions | Holder only |
| Validation | 1 MB for each file, 200 imports for each person (config). Outside addresses are fetched through the protected fetch service |
| Errors | "The signature is valid, but we don't know this issuer" |
| Edge cases | The status address does not answer: "Status not checked since" and the date. The issuer revokes later: the daily check updates the wallet and evidence. A file names another person: it is refused |
| Depends on | CRD-F02 |
| Integrations | INT-54, INT-43; CRD-V03 |
| Screens / Data / API | CRD-S02, CRD-S03 / CRD-E02, CRD-E09 / CRD-P22, CRD-P23, CRD-P45, CRD-P46 |

| ID | The system must |
| --- | --- |
| CRD-F07.R1 | Export each issued credential as an Open Badges 3.0 credential in the W3C Verifiable Credentials 2.0 data model, with a status address that others can read |
| CRD-F07.R2 | Import Open Badges 2.0 and 3.0 and report signature, issuer, holder and status checks separately |
| CRD-F07.R3 | Accept an import as "Verified, issued elsewhere" only when all three checks of CRD-B20 pass |
| CRD-F07.R4 | Check the status of imported credentials daily and show the date of the last answer |
| CRD-F07.R5 | Keep exported credentials checkable after the holder leaves, without personal data on the platform |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F07.A1 | Given an exported badge, when an independent checker reads it, then the signature is valid | CRD-F07.T1 | integration |
| CRD-F07.A2 | Given a self-signed file that names a known university, when it is imported, then it says that the issuer is not known | CRD-F07.T2 | security |
| CRD-F07.A3 | Given a badge issued to another address, when it is imported, then it is refused until control of that address is proven | CRD-F07.T3 | security |
| CRD-F07.A4 | Given an outside status address on an internal network, when it is fetched, then the request is blocked | CRD-F07.T4 | security |

# Skills, assessment and credentials

This group turns "I can do this" into something another person can check. **SKL** owns the skill vocabulary and the evidence behind each skill. **ASM** runs practice, tests and interviews and produces scores. **CRD** issues, verifies, shares and withdraws credentials. Entity details are in the [data part](DATA.md), contracts in the [API part](API.md), screens in the [screen part](SCREENS.md) and work packages in the [backlog part](BACKLOG.md). Feature identity and releases are in the [catalogue](../../01-product/FEATURE_CATALOG.md).

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour).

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
| E3 | Contest or hackathon result with a published method and at least one solved problem that needs the skill, or a placed or passing judged entry that needs it | EVT (EVT-V04) | 24 months (config) |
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

### SKL features

| Feature | Name |
| --- | --- |
| [SKL-F01](spec/SKL-F01.md) | Skill taxonomy |
| [SKL-F02](spec/SKL-F02.md) | Personal skill record |
| [SKL-F03](spec/SKL-F03.md) | Evidence ledger |
| [SKL-F04](spec/SKL-F04.md) | Skill endorsement by qualified peers |
| [SKL-F05](spec/SKL-F05.md) | Skill freshness |
| [SKL-F06](spec/SKL-F06.md) | Role and skill requirement maps |
| [SKL-F07](spec/SKL-F07.md) | Skill demand insight |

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
| ASM-B19 | Monitoring has three modes: `open` (none), `standard` (browser signals listed below) and `controlled` (identity check, plus a recorded screen and camera reviewed by a person). Recording needs separate consent. A person who refuses recording is offered the standard form. In-person supervised places are not specified. There is no emotion, gaze, voice or face analysis | Proportionality; emotion analysis is excluded by shared decision |
| ASM-B20 | An integrity signal is an indicator. It never changes a score, a stage or an account by itself. Only a named reviewer can void an attempt, with a written reason. This rule governs voiding because of an integrity signal; voiding for a recorded platform incident and crediting lost time follow ASM-P26 and ASM-F06.R13. | Signals are often innocent |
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

### ASM features

| Feature | Name |
| --- | --- |
| [ASM-F01](spec/ASM-F01.md) | Question bank |
| [ASM-F02](spec/ASM-F02.md) | Coding workspace |
| [ASM-F03](spec/ASM-F03.md) | Isolated code execution |
| [ASM-F04](spec/ASM-F04.md) | Practice library |
| [ASM-F05](spec/ASM-F05.md) | Assessment builder |
| [ASM-F06](spec/ASM-F06.md) | Assessment delivery |
| [ASM-F07](spec/ASM-F07.md) | Evaluation and grading |
| [ASM-F08](spec/ASM-F08.md) | Skill validation exams |
| [ASM-F09](spec/ASM-F09.md) | Integrity and appeals |
| [ASM-F10](spec/ASM-F10.md) | System design and case exercises |
| [ASM-F11](spec/ASM-F11.md) | Mock interviews |
| [ASM-F12](spec/ASM-F12.md) | Live technical interview room |
| [ASM-F13](spec/ASM-F13.md) | Assessment history and analytics |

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
  awaiting_claim --> cancelled: issuer cancels or "This is not me"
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

### CRD features

| Feature | Name |
| --- | --- |
| [CRD-F01](spec/CRD-F01.md) | Credential wallet |
| [CRD-F02](spec/CRD-F02.md) | Credential issuing |
| [CRD-F03](spec/CRD-F03.md) | Public verification page |
| [CRD-F04](spec/CRD-F04.md) | Employment and education verification |
| [CRD-F05](spec/CRD-F05.md) | Identity verification |
| [CRD-F06](spec/CRD-F06.md) | Revocation, correction and dispute |
| [CRD-F07](spec/CRD-F07.md) | Portable credentials |

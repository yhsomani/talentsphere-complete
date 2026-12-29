# ASM-F01 Question bank

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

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

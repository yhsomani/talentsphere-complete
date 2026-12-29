# ASM-F02 Coding workspace

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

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

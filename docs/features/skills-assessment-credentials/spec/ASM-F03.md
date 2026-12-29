# ASM-F03 Isolated code execution

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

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

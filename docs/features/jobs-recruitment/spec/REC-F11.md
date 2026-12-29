# REC-F11 Workflow configuration

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | An organization shapes its process without breaking fairness or running jobs |
| Users | `recruiter` with `org` scope |
| User story | REC-F11.U1 As a recruiting lead I define stages, scorecards and templates for a job family.<br>REC-F11.U2 As a recruiting lead I automate reminders and preparation, not decisions |
| Preconditions | Plan with configuration |
| Trigger | "Settings, Hiring" |
| Main flow | 1. The admin copies a template.<br>2. They add, rename and order stages, each with a type.<br>3. They define scorecard topics, message templates, approval and time targets.<br>4. They add automations from the allowed list.<br>5. A check shows problems and the candidate's view.<br>6. They publish a version |
| Alternative flows | New version for running jobs: the recruiter maps old stages to new ones and accepts.<br>Return to an earlier version: publish it again as a new version |
| Result | A versioned template used by new jobs |
| Rules | REC-B02, REC-B03, REC-B14, REC-B29 |
| Input | Stages, topics, templates, automations |
| Output | Template version, change history |
| Permissions | `recruitment.workflow.manage`, `recruitment.template.manage` |
| Validation | 3 to 15 stages; exactly one `new`, at least one `decision` before `offer`; 1 to 8 topics each with 4 described steps |
| Errors | Automation that would reject, rank or offer: refused with REC-B03 |
| Edge cases | Two people publish at once: the second sees the first version.<br>Template in use cannot be deleted, only retired.<br>Unit template (R4) overrides the organization template |
| Depends on | REC-F02 |
| Integrations | INT-20, INT-39 |
| Screens / Data / API | REC-S17 / REC-E03 / REC-P52, REC-P53, REC-P54 |

Allowed automations: remind a person, ask for a scorecard, propose interview times when a candidate is moved, send a prepared receipt or delay message, assign a task, send a test when a person moves someone into an assessment stage, notify an external system by webhook.

| ID | The system must |
| --- | --- |
| REC-F11.R1 | require one type for each stage and show the candidate wording beside it |
| REC-F11.R2 | offer only the listed automations and record each run with its rule version |
| REC-F11.R3 | leave running jobs on their version until their recruiter accepts a stage map that covers every candidate |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F11.A1 | Given a job with 30 candidates on version 1 / When version 2 is published / Then the job stays on version 1 | REC-F11.T1 | integration |
| REC-F11.A2 | Given a map that leaves out a used stage / When it is accepted / Then the answer is 422 with the stage name | REC-F11.T2 | API |
| REC-F11.A3 | Given a request to automate rejection by test score / When it is saved / Then it is refused with REC-B03 | REC-F11.T3 | API |

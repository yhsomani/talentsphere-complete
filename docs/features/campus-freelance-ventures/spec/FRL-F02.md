# FRL-F02 Project briefs

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Help a client describe work well enough that freelancers can price it |
| Users | Clients: people and organizations; freelancers as readers |
| User story | **FRL-F02.U1** As a client, I want guidance on scope and acceptance, so that proposals can be compared.<br>**FRL-F02.U2** As a client, I want to invite chosen freelancers only.<br>**FRL-F02.U3** As a freelancer, I want to see budget, dates and client history before I spend time |
| Preconditions | Signed in as an adult, or acting for a verified organization |
| Trigger | The client chooses "New brief" |
| Main flow | 1. The client states the outcome, scope, what is out of scope, deliverables and acceptance criteria.<br>2. They set budget, dates, skills and what they will provide.<br>3. They choose public or invited only, and the closing date.<br>4. The system checks for unpaid work, payment outside the platform and contact details.<br>5. The brief is published.<br>6. Freelancers find it or receive an invitation |
| Alternative flows | **Help with writing:** an AI draft from the client's notes, labelled, edited by the client.<br>**Questions:** freelancers ask in the brief; answers are visible to every reader.<br>**Close without award:** the client gives a reason; every open proposal is told |
| Result | An `open` brief |
| Rules | FRL-B03, FRL-B04, FRL-B05, FRL-B20 |
| Input | Fields of FRL-S04 |
| Output | Brief page; client facts: identity or organization check, briefs awarded, contracts completed, disputes decided against |
| Permissions | `freelance.brief.manage`, `freelance.contract.accept` for awarding |
| Validation | Title 10 to 100; scope 100 to 5,000 characters; 1 to 10 acceptance criteria; closing date 2 to 60 days ahead |
| Errors | Free work requested: "Briefs can't ask for finished work before payment. Make the trial a paid milestone" |
| Edge cases | A material change after proposals: each freelancer is told and may update or withdraw. The brief looks like a job (fixed hours, one employer, no end): the client is pointed to JOB. The client organization is restricted: the brief is hidden and proposals are kept |
| Depends on | ORG-F01 |
| Integrations | INT-41, INT-42; consumes ORG-V02, TRS-V01 |
| Screens / Data / API | FRL-S04, FRL-S05, FRL-S06, FRL-S19 / FRL-E02 / FRL-P08, FRL-P09, FRL-P10, FRL-P11, FRL-P12, FRL-P13, FRL-P14, FRL-P15 |

| ID | The system must |
| --- | --- |
| FRL-F02.R1 | require outcome, scope, at least one acceptance criterion, a budget or its label, and a closing date before publishing |
| FRL-F02.R2 | refuse text that asks for finished work without payment, and explain the paid trial |
| FRL-F02.R3 | show an invited-only brief to invited freelancers and the client's team only |
| FRL-F02.R4 | pause a brief at the proposal limit and tell the client |
| FRL-F02.R5 | close a brief at its closing date and remind the client to answer open proposals after 3 and 10 days |
| FRL-F02.R6 | show the client facts from platform records, never from the client's own text |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| FRL-F02.A1 | Given a complete brief, when it is published, then freelancers find it with budget, dates and client facts | FRL-F02.T1 | E2E |
| FRL-F02.A2 | Given text that asks for free sample designs, when publishing is tried, then it is refused with the reason | FRL-F02.T2 | API |
| FRL-F02.A3 | Given an invited-only brief, when another freelancer opens its address, then "not found" is shown | FRL-F02.T3 | security |
| FRL-F02.A4 | Given 49 proposals, when two are submitted at once, then exactly one is stored and the brief is paused | FRL-F02.T4 | integration |
| FRL-F02.A5 | Given open proposals, when the scope changes, then every proposer is told once and sees what changed | FRL-F02.T5 | integration |

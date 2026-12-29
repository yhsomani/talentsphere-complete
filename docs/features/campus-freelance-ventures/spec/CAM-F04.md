# CAM-F04 Apprenticeships

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

An apprenticeship is a training contract under law, not a long internship. The government portal is the authority. The platform prepares the data, tracks the life cycle and keeps references. It does not register contracts on anyone's behalf.

| Aspect | Specification |
| --- | --- |
| Objective | Let employers hire apprentices, prepare a complete contract and follow training to the final assessment |
| Users | Apprentices aged 18 or older; `people_admin`; supervisors |
| User story | **CAM-F04.U1** As an employer, I want the statutory fields checked before I submit to the portal, so that it is not returned.<br>**CAM-F04.U2** As an apprentice, I want to see my registration number, stipend and rights.<br>**CAM-F04.U3** As a supervisor, I want basic training and on-the-job hours in one place |
| Preconditions | Verified organization; an accepted offer on a post of work type "apprenticeship"; a rule set for the country exists |
| Trigger | The offer is accepted (REC-V04) |
| Main flow | 1. The system creates a contract in `draft` from offer and rule set.<br>2. The employer completes the statutory fields.<br>3. Both parties sign.<br>4. The employer submits on the government portal and records the date.<br>5. The employer records the registration number: `registered`.<br>6. On the start date the contract is `active`; logs and check-ins work as in CAM-F02.<br>7. At the end, assessment result and certificate reference are recorded |
| Alternative flows | **Portal returns it:** the reason is recorded and fields reopen; changed fields need both signatures again.<br>**Suspension:** with dates and reason.<br>**Termination:** by either side with a statutory reason and notice date |
| Result | A contract with signed versions, registration number, training record and result |
| Rules | CAM-B01, CAM-B06, CAM-B08, CAM-B12, CAM-B13 |
| Input | Fields of CAM-S10 |
| Output | Contract, checklist of missing items, printable copy, training summary |
| Permissions | `campus.apprenticeship.manage` for the employer, and `campus.agreement.sign` with step-up to sign; the apprentice reads and signs their own |
| Validation | Stipend at least the minimum in the rule set for that category and year; months in range; registration number matches the rule set's pattern and is unique per country |
| Errors | "This stipend is below the minimum of the rule set dated 2026-04-01" with the amount. Activation without a number: "Add the registration number first" |
| Edge cases | The rule set changes during a contract: the contract keeps the set it was signed under and shows a notice. The apprentice moves employer: the first contract ends as `terminated` with reason "Transfer" and a new one refers to it. A wrong number is corrected with a second person's approval |
| Depends on | CAM-F02, REC-F07 |
| Integrations | Consumes REC-V04; produces CAM-V01, CAM-V02 and CAM-V05 through the linked placement; INT-26 |
| Screens / Data / API | CAM-S06, CAM-S08, CAM-S10 / CAM-E05, CAM-E02 / CAM-P20, CAM-P21, CAM-P22, CAM-P23 |

| ID | The system must |
| --- | --- |
| CAM-F04.R1 | keep statutory fields, categories, minimum stipends and durations in a dated rule set for each country |
| CAM-F04.R2 | block `active` until a registration number and both signatures on the same version exist |
| CAM-F04.R3 | offer no field or file type for a national identity number, and refuse typed text that matches its pattern |
| CAM-F04.R4 | record each change of state with person, date and reason |
| CAM-F04.R5 | state on every contract page that registration takes place on the government portal and that the platform does not confirm legal validity |
| CAM-F04.R6 | refuse an apprentice who is younger than 18 on the start date |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F04.A1 | Given a signed and registered contract, when the start date arrives, then it becomes `active` with a linked placement | CAM-F04.T1 | integration |
| CAM-F04.A2 | Given a stipend below the rule set's minimum, when the employer sends it for signature, then it is refused with the minimum shown | CAM-F04.T2 | API |
| CAM-F04.A3 | Given a signed contract is changed after a portal return, when the employer submits again, then both signatures are asked for first | CAM-F04.T3 | E2E |
| CAM-F04.A4 | Given a registration number already used, when it is entered on a second contract, then 409 `duplicate` is returned | CAM-F04.T4 | API |
| CAM-F04.A5 | Given text that looks like a national identity number, when it is entered in notes, then saving is refused with an explanation | CAM-F04.T5 | security |

# CAM-F09 Graduate and trainee programmes

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let employers run a yearly intake whose members rotate through teams with a plan and a named supervisor each time |
| Users | `people_admin`, `recruiter`, rotation supervisors, trainees |
| User story | **CAM-F09.U1** As a programme owner, I want rotations planned for the whole intake.<br>**CAM-F09.U2** As a trainee, I want to know my next team, supervisor and goals |
| Preconditions | Verified organization; pipeline configuration (REC-F11) |
| Trigger | The owner chooses "New trainee programme" |
| Main flow | 1. The owner sets name, intake size, length, rotation pattern and goals.<br>2. One or more JOB postings recruit for it.<br>3. Each accepted hire becomes a placement of kind trainee in the programme.<br>4. The owner assigns rotations and names a supervisor for each.<br>5. Trainees log their work and are reviewed at the end of each rotation.<br>6. The programme closes with a completion record for each trainee who finished |
| Alternative flows | **Swap:** a trainee asks the owner for another rotation in the thread; the owner decides with a reason.<br>**Leave of absence:** the placement pauses and later rotations move.<br>**Early permanent role:** through ORG-F10; the placement is marked finished by agreement |
| Result | A closed programme with rotation history and records |
| Rules | CAM-B07, CAM-B09, CAM-B10, CAM-B31 |
| Input | Fields of CAM-S22 |
| Output | Rotation plan, trainee timeline, open gaps |
| Permissions | `campus.programme.manage`; supervisors see their current and next trainees; trainees see their own plan |
| Validation | Length 6 to 36 months (config); 1 to 8 rotations of at least 4 weeks; rotations of one trainee do not overlap |
| Errors | "This rotation overlaps the one that ends on 2027-06-30" |
| Edge cases | A unit closes: its future rotations are marked "Needs a new team". More trainees than places in a unit: a warning, and the owner decides |
| Depends on | CAM-F01, CAM-F02, REC-F11 |
| Integrations | Consumes REC-V04; produces CAM-V01, CAM-V02; INT-19, INT-26 |
| Screens / Data / API | CAM-S04, CAM-S06, CAM-S09, CAM-S22, CAM-S23, CAM-S27 / CAM-E15, CAM-E02 / CAM-P61, CAM-P62, CAM-P63, CAM-P64 |

| ID | The system must |
| --- | --- |
| CAM-F09.R1 | refuse overlapping rotations for one trainee, and warn the owner when a rotation has no named supervisor 14 days (config) before its start |
| CAM-F09.R2 | give trainee and supervisor the plan at least 14 days (config) before a rotation, and record later changes with a reason |
| CAM-F09.R3 | ask for a two-way evaluation at the end of each rotation under CAM-B09 |
| CAM-F09.R4 | list trainees without a current supervisor at the top of the owner's page |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F09.A1 | Given a programme with three rotations, when a hire is accepted, then a trainee placement with that pattern is created | CAM-F09.T1 | integration |
| CAM-F09.A2 | Given an existing rotation, when an overlapping one is saved, then it is refused with the conflicting dates | CAM-F09.T2 | unit |
| CAM-F09.A3 | Given a supervisor whose membership ends, when the owner opens the programme, then the trainee appears under "No supervisor" | CAM-F09.T3 | integration |

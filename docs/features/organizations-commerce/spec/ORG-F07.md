# ORG-F07 Institution administration

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

An institution's file is often a spreadsheet with mistakes in it. The import therefore treats the file as a proposal: check, show, confirm, and allow a way back.

| Aspect | Specification |
| --- | --- |
| Objective | An institution keeps correct programme, batch, student and faculty records that placement, learning and credentials can rely on |
| Users | `institution_admin`, `faculty`, `placement_officer`; students |
| User story | **ORG-F07.U1** As an institution admin I want to import a batch and see errors before anything is saved. **ORG-F07.U2** As faculty I want to see my batches only. **ORG-F07.U3** As a student I want to see and dispute what my institution records about me. **ORG-F07.U4** As a graduate I want my institution's access to end |
| Preconditions | Verified organization of type `institution` or `training_provider` |
| Trigger | "Programmes", "Students", "Import"; student opens an institution invitation |
| Main flow | 1. Admin creates a programme (award, field, duration) and a batch (intake, end date, unit)<br>2. Admin assigns faculty to the batch<br>3. Admin uploads a file and matches its columns<br>4. System checks every row and shows: new, changed (old and new value), unchanged, error, possible duplicate<br>5. Admin corrects in the preview or uploads again, chooses to skip rows with errors, and confirms<br>6. System writes the accepted rows and sends invitations if chosen<br>7. Each student accepts the link between their account and the record |
| Alternative flows | **Single student:** form instead of file. **Roll back:** within 72 hours, with a list of rows that cannot be undone. **Status change:** one student or a whole batch. **Student disputes a field:** the request goes to the admin; the student's note stays beside the field until resolved. **Declines the link:** the record stays unlinked and the person is not asked again for 180 days |
| Result | Records with history; ORG-V05 for each status change |
| Rules | ORG-B06, ORG-B08, ORG-B15, ORG-B16, ORG-B17, ORG-B26 |
| Input | Programme, batch and student fields; CSV or XLSX file |
| Output | Preview, result report, error file with a reason column |
| Permissions | `organizations.program.manage`, `organizations.student.read`, `organizations.student.manage`, `organizations.student.import`; error files with records need `organizations.student.export` |
| Validation | File up to 20 MB and 20,000 rows (config), UTF-8 or detected encoding; student number unique in the institution; end date after start; grade scale known; cells that start with `=`, `+`, `-` or `@` are treated as text |
| Errors | Per row: "Row 214: batch CS-2027 does not exist." Whole file: "We could not read this file. Save it as CSV and try again." |
| Edge cases | Same student twice in one file: both rows are errors. Student number reused for another person: shown as a changed name and needs a tick per row. Two imports at once on the same batch: the second waits and re-checks its preview before writing. Record changed between preview and confirmation: that row is held back. Person already linked in another institution: allowed, and neither sees the other. Before IDN-F09 is live, rows with an age under 18 are errors |
| Depends on | ORG-F02 |
| Integrations | INT-25, INT-40, ORG-V05, ORG-V03 for faculty |
| Screens / Data / API | ORG-S12, ORG-S13, ORG-S14, ORG-S15 / ORG-E08, ORG-E09, ORG-E10, ORG-E14 / ORG-P36, ORG-P37, ORG-P38, ORG-P39, ORG-P40, ORG-P41, ORG-P42, ORG-P43, ORG-P44, ORG-P45, ORG-P46, ORG-P47, ORG-P48, ORG-P49, ORG-P50, ORG-P51, ORG-P52, ORG-P73 |

| ID | The system must |
| --- | --- |
| ORG-F07.R1 | Check a file of 5,000 rows in at most 60 seconds and show progress (target) |
| ORG-F07.R2 | Write nothing to student records before confirmation |
| ORG-F07.R3 | Classify each row as `new`, `changed`, `unchanged`, `error` or `possible_duplicate`, with field-level old and new values |
| ORG-F07.R4 | Match rows by student number first, then propose, never decide, matches by email or by name and birth date |
| ORG-F07.R5 | Commit all accepted rows as one unit: after a failure, no accepted row remains, and the batch says `failed` |
| ORG-F07.R6 | Reverse an import within 72 hours by restoring the earlier values, and leave and list rows that changed later or whose student already accepted a link |
| ORG-F07.R7 | Link a record to an account only after the person accepts, and show the person each stored field and who can see it |
| ORG-F07.R8 | On `graduated`, `left` or `transferred`: set the end date, publish ORG-V05, end sponsored seats at the end of the paid period or after 30 days, whichever is sooner, and stop showing the person's profile data to the institution |
| ORG-F07.R9 | Limit `faculty` to the batches they are assigned to |
| ORG-F07.R10 | Give the student a dispute action on every field, and escalate a dispute to the owner when it is open for 30 days |
| ORG-F07.R11 | Let an admin void a never-claimed student record with a reason, erase its personal data here and in import rows and pending invitations, keep only the record ID, reason, actor and time, and refuse a record that any person has accepted (GAP-474) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F07.A1 | Given a file with 480 good and 20 faulty rows, when the admin skips errors and confirms, then 480 records are written and an error file has 20 rows with reasons | ORG-F07.T1 | E2E |
| ORG-F07.A2 | Given a preview, when the admin closes the page, then no student record has changed | ORG-F07.T2 | integration |
| ORG-F07.A3 | Given a commit that fails at row 300, when it ends, then none of the rows is kept | ORG-F07.T3 | integration |
| ORG-F07.A4 | Given an import 10 hours ago and 2 rows edited since, when it is rolled back, then all other rows are restored, 2 are listed and the state is `partly_rolled_back` | ORG-F07.T4 | integration |
| ORG-F07.A5 | Given faculty of batch A, when they open a student of batch B, then the answer is 404 | ORG-F07.T5 | security |
| ORG-F07.A6 | Given a student who graduates, when 30 days pass, then sponsored seats have ended, their account and certificates remain, and new profile changes are not visible to the institution | ORG-F07.T6 | E2E |
| ORG-F07.A7 | Given a cell with `=HYPERLINK(...)`, when the error file is opened, then the cell is plain text | ORG-F07.T7 | security |
| ORG-F07.A8 | Given a record created for the wrong person and not claimed, when the admin voids it, then the personal data is gone and the void is logged | ORG-F07.T8 | security |
| ORG-F07.A9 | Given a record that a student has linked, when the admin tries to void it, then it is refused | ORG-F07.T9 | API |

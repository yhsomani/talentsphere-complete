# ASM-F10 System design and case exercises

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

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

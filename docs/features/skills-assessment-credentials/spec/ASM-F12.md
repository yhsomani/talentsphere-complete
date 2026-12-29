# ASM-F12 Live technical interview room

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Run a real interview on shared code or a shared canvas, with structured private notes that feed the scorecard |
| Users | Interviewers, candidates |
| User story | ASM-F12.U1 As an interviewer, I want editor, task and notes in one place, so that I can listen instead of switching windows.<br>ASM-F12.U2 As a candidate, I want to try the room before the interview, so that the tool does not cost me time |
| Preconditions | An interview scheduled in REC (REC-F05) with the technical room selected |
| Trigger | The interviewer or candidate opens the interview link |
| Main flow | 1. The candidate sees who will attend and tests audio and editor beforehand.<br>2. Both join; the interviewer admits the candidate.<br>3. The interviewer opens a prepared question; both edit and run code or draw.<br>4. The interviewer writes private notes under the scorecard criteria.<br>5. On ending, code, drawing and notes are attached to the interview; the scorecard opens with the notes |
| Alternative flows | Video fails: the room keeps editor and chat, and shows the phone option set by the recruiter. An observer joins only if named to the candidate before the start |
| Result | An interview record in REC with the shared work |
| Rules | ASM-B05, ASM-B22, ASM-B26, ASM-B27 |
| Input | Questions, code, drawing, notes, chat |
| Output | Final work, notes for the scorecard |
| Permissions | `assessment.interview_room.host` and named participants. Candidates never see notes; other interviewers see them only after submitting their own scorecard |
| Validation | Up to 6 participants. Length up to 180 minutes |
| Errors | "Reconnecting. Your code is saved". "The interviewer has not arrived yet. You will be told if this is moved" |
| Edge cases | Two people edit the same line: both changes are merged and shown. A screen reader user can switch on "Follow changes", which announces edits by line. The interview runs over: the room stays open 30 minutes after the planned end |
| Depends on | ASM-F02, REC-F05 |
| Integrations | INT-21; REC-V02, PLT-V03 |
| Screens / Data / API | ASM-S19 / ASM-E08, ASM-E12 / ASM-P57, ASM-P58, ASM-P59, ASM-P60 |

| ID | The system must |
| --- | --- |
| ASM-F12.R1 | Merge simultaneous edits without loss and show each participant's name at their cursor |
| ASM-F12.R2 | Keep interviewer notes out of the candidate's page, data stream and exports |
| ASM-F12.R3 | Offer the candidate a trial room from the time of the invitation |
| ASM-F12.R4 | Show who is present and announce joins; allow no hidden participant |
| ASM-F12.R5 | Restore code, drawing and notes after a reconnect within 10 seconds |
| ASM-F12.R6 | Pass the final work and notes to REC once, as part of the hiring record |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ASM-F12.A1 | Given two people type in one line at once, when edits settle, then both see the same text and no character is lost | ASM-F12.T1 | integration |
| ASM-F12.A2 | Given the interviewer writes notes, when the candidate's network traffic is inspected, then no note is in it | ASM-F12.T2 | security |
| ASM-F12.A3 | Given the candidate's connection drops for one minute, when it returns, then code and position are restored | ASM-F12.T3 | E2E |
| ASM-F12.A4 | Given the room ends twice through a retry, when REC reads the interview, then one record exists | ASM-F12.T4 | integration |

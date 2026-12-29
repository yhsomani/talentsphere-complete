# PLT-F08 Offline and low-bandwidth use

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Keep learning and applications moving on weak or paid-by-volume connections |
| Users | Learners, job seekers |
| User story | PLT-F08.U1 As a learner, I download a module on Wi-Fi and study on the train.<br>PLT-F08.U2 As a job seeker, I fill an application offline and send it when I am back.<br>PLT-F08.U3 As a person with little data, I choose text and audio instead of video. |
| Preconditions | Enrolment or draft exists; browser with storage permission, or the app |
| Trigger | "Download", a lost connection, or the data saver switch |
| Main flow | 1. The person chooses a module and sees size by quality.<br>2. The system builds a pack: text, images, chosen media, practice questions without score.<br>3. Work offline is stored on the device with time and base version.<br>4. On contact, changes are sent in order; the answer lists accepted, merged and conflicting ones. |
| Alternative flows | a. **Conflict:** both versions are shown and the person chooses.<br>b. **Access lost:** the pack ends; own notes and progress are still sent.<br>c. **Storage full:** the size needed and the largest packs are shown.<br>d. **Data saver:** images on tap, video 240p or audio, no preloading. |
| Result (postconditions) | Work kept and joined; the person knows what was sent |
| Rules (IDs) | PLT-B31, PLT-B32, PLT-B45 |
| Input | Module, quality, local changes |
| Output | Pack, sync result |
| Permissions | Own enrolments and drafts |
| Validation | Up to 5 devices and 10 GB of packs for a person (config); a device clock that differs by over 10 minutes is corrected by the server's time |
| Errors (user-visible outcome) | "3 changes are waiting to be sent" stays visible until sent. Nothing says "saved" when it exists only on the device; the words are "Saved on this device" |
| Edge cases | Application written offline for a job that closed meanwhile (kept as a draft, with the reason); two devices offline at once; private browsing (packs are not offered); sign-out with unsent work (asks first) |
| Depends on | PLT-F06 |
| Integrations (INT and event IDs) | Uses the interfaces of LRN-F03 and JOB-F05; no event of its own |
| Screens / Data / API (IDs) | PLT-S13, PLT-S22 / PLT-E23, PLT-E24 / PLT-P41, PLT-P42, PLT-P43, PLT-P44 |

| What | Offline | When back |
| --- | --- | --- |
| Lesson, notes, practice without score | Yes | Notes: conflict asks. Progress: furthest point |
| Application draft, message draft | Yes | Sent only after the person confirms once more for an application; messages queue with their time |
| Assignment draft | Yes | Submission time is the time the server receives it; the deadline rule belongs to LRN-F05 |
| Quiz or test that counts, offers, payments, live rooms | No | The screen says why |

| ID | The system must |
| --- | --- |
| PLT-F08.R1 | Encrypt packs with a key bound to account and device, and delete them on sign-out |
| PLT-F08.R2 | Apply each offline change once, by its client ID, however often it is sent |
| PLT-F08.R3 | Keep both versions of a text in conflict until the person has chosen |
| PLT-F08.R4 | Never build a pack that holds an item that counts towards a grade or credential |
| PLT-F08.R5 | Keep the pages named in PLT-B45 inside their size limit, checked in the delivery pipeline |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F08.A1 | Given a note edited on two offline devices, when both reconnect, then the person sees both texts and nothing is lost | PLT-F08.T1 | integration |
| PLT-F08.A2 | Given a pack and a refunded course, when the device next has contact, then the lessons no longer open and the person's own notes are saved | PLT-F08.T2 | integration |
| PLT-F08.A3 | Given a batch sent twice after a lost answer, when it is processed, then progress and notes are stored once | PLT-F08.T3 | API |
| PLT-F08.A4 | Given a connection of 400 kbit/s, when the job page is opened, then the text can be read within 5 seconds | PLT-F08.T4 | performance |

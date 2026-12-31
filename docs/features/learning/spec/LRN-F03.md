# LRN-F03 Learning player

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let a person learn on any device and connection, and record progress that means something |
| Users | Enrolled learners; visitors for sample lessons |
| User story | LRN-F03.U1 As a learner, I want to continue where I stopped on another device, so that short sessions add up.<br>LRN-F03.U2 As a person who cannot or does not want to watch video, I want the transcript to count as fully as the video, so that I can complete the course.<br>LRN-F03.U3 As a commuter, I want lessons offline, so that a weak connection does not stop me |
| Preconditions | Open access, or a sample lesson |
| Trigger | Opening a course or a lesson |
| Main flow | 1. The system opens the last position.<br>2. The learner plays, reads or works through the lesson.<br>3. The player sends played ranges or steps every 15 seconds and on pause.<br>4. The server credits progress and marks the lesson complete when its rule is met.<br>5. The outline updates and the next lesson is offered |
| Alternative flows | Reading: scroll to the end, or confirm. Download: fetch and confirm. Embedded page: opens in a sandboxed frame or a new tab, then confirm. External tool: launch and wait for its result. Offline: events are stored and sent later with their times |
| Result | Lesson progress with status, basis and position; the enrolment's progress share |
| Rules | LRN-B10, LRN-B11, LRN-B12, LRN-B13, LRN-B14, LRN-B17, LRN-B42, LRN-B46 |
| Input | Play, pause, seek, speed, quality and caption choice; read position; confirmations |
| Output | Media stream, captions, transcript, files, progress |
| Permissions | The learner for their enrolment; course staff and reviewers in preview, which records no progress |
| Validation | Ranges inside the media length; clock time against credited time; lesson belongs to the learner's version |
| Errors | Media not ready: "This video is still being prepared", with the transcript. Expired media address: renewed silently. Connection too slow: quality drops one step and the player says so once |
| Edge cases | Two devices at once: ranges are merged and the later position wins. Device clock changed: offline credit is limited by server time between download and upload. A patch replaces a lesson: completion stays. Speed 3x: allowed, credited as 2x |
| Depends on | LRN-F02; PLT-F06; PLT-F08 for offline |
| Integrations | PLT-F06 for renditions and signed addresses; INT-52 for external tools; INT-42 for the learning helper |
| Screens / Data / API | LRN-S06, LRN-S32 / LRN-E03, LRN-E04, LRN-E05, LRN-E06, LRN-E25 / LRN-P08, LRN-P11, LRN-P12, LRN-P13, LRN-P14, LRN-P102, LRN-P103 |

Lesson types: `video`, `audio`, `reading`, `interactive`, `download`, `embedded`, `external_tool`, `quiz`, `test`, `assignment`, `project`, `live`.

| ID | The system must |
| --- | --- |
| LRN-F03.R1 | Resume at the last position on any device, within 5 seconds of the point where the learner stopped |
| LRN-F03.R2 | Offer speed 0.5x to 3x, quality choice including audio only, captions, a searchable transcript with time links, and full keyboard control |
| LRN-F03.R3 | Compute video progress from distinct played seconds and refuse credit above 2 times the elapsed clock time |
| LRN-F03.R4 | Complete a video lesson when 90% (config) has been played or when its transcript has been read to the end with the reading-time floor |
| LRN-F03.R5 | Record for each completed lesson the basis: `measured`, `confirmed`, `assessed`, `tool_reported` or `waived` |
| LRN-F03.R6 | Never lose reported progress: events carry an ID, repeats are ignored, and offline events are accepted for 30 days |
| LRN-F03.R7 | Show progress as items and remaining time, for example "7 of 12 required items, about 3 hours left" |
| LRN-F03.R8 | Allow lessons marked offline-capable to be stored on the device, encrypted for the app, and expire them 30 days (config) after the last connection |
| LRN-F03.R9 | Run embedded and interactive content on a separate origin with no access to the session, camera, microphone or location |
| LRN-F03.R10 | Give media addresses that work for one learner and for at most 4 hours (config) |
| LRN-F03.R11 | Let a learner report a problem with a lesson, and show it to the course staff with the lesson version (GAP-489) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F03.A1 | Given a 10-minute video, when the learner seeks to the last 30 seconds and plays to the end, then 5% is credited and the lesson is not complete | LRN-F03.T1 | integration |
| LRN-F03.A2 | Given a client that reports 10 played minutes after 1 minute of clock time, when the server receives it, then at most 2 minutes are credited | LRN-F03.T2 | security |
| LRN-F03.A3 | Given a learner who uses the transcript only, when they reach its end after the time floor, then the lesson completes with the basis `measured` | LRN-F03.T3 | accessibility |
| LRN-F03.A4 | Given the same event sent twice, when both are processed, then progress changes once | LRN-F03.T4 | integration |
| LRN-F03.A5 | Given a lesson finished offline, when the device reconnects after 2 days, then the lesson is complete with the original date | LRN-F03.T5 | E2E |
| LRN-F03.A6 | Given a person without access, when they request a paid lesson by its ID, then the answer is 404 and no media address is returned | LRN-F03.T6 | security |
| LRN-F03.A7 | Given the keyboard only, when the learner plays, changes speed, opens captions and moves on, then each action works and focus stays visible | LRN-F03.T7 | accessibility |
| LRN-F03.A8 | Given a lesson, when the learner reports a broken video, then the course staff see it with the lesson version | LRN-F03.T8 | E2E |

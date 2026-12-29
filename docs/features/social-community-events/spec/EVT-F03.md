# EVT-F03 Attendance and participation record

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Record who was there, with or without a network, and give the person proof of it |
| Users | Attendees, check-in staff, organizers |
| User story | EVT-F03.U1 As door staff I scan tickets offline. <br>EVT-F03.U2 As an attendee I get a private record that I can show. <br>EVT-F03.U3 As an organizer I close attendance with corrections |
| Preconditions | Confirmed registration; staff hold a role for this event |
| Trigger | A scan, a name search at the door, or joining an online session |
| Main flow | 1. Staff download the list on a device. <br>2. They scan a code. <br>3. The device checks signature and list, and shows name and ticket type. <br>4. It stores the scan with time and device. <br>5. It uploads when online. <br>6. The organizer closes attendance. <br>7. Records are published and evidence is made |
| Alternative flows | Manual entry with a reason. Walk-in registration when seats are free. Undo a wrong scan. Online presence counted from the room. The attendee disputes a missing record within 14 days (config) |
| Result | One attendance record for each person and session |
| Rules | EVT-B10, EVT-B11, EVT-B12 |
| Input | Ticket code, scan time, device; room presence |
| Output | Attendance list; private record; E1 evidence |
| Permissions | `events.attendance.record` |
| Validation | Code signature valid; scan time not in the future and inside the session window plus 2 hours |
| Errors | "Already checked in at 09:12." "This ticket is for another event." "This ticket was cancelled" |
| Edge cases | A cancelled ticket is scanned by a device that is offline: accepted at the door and marked for review after upload. The device clock is wrong: the offset measured at download corrects the time. A device is lost: its list is revoked and expires by itself |
| Depends on | EVT-F02, SKL-F03 |
| Integrations | INT-33; produces EVT-V03; consumes PLT-V03 |
| Screens / Data / API | EVT-S04, EVT-S06, EVT-S07 / EVT-E05 / EVT-P17, EVT-P18, EVT-P19, EVT-P20, EVT-P21, EVT-P58, EVT-P59 |

| ID | The system must |
| --- | --- |
| EVT-F03.R1 | Check in a ticket without a network and upload the scans once when the network returns |
| EVT-F03.R2 | Keep one check-in for each registration and session, with the earliest valid scan time |
| EVT-F03.R3 | Hold on the device no more than EVT-B10 allows and erase it 24 hours after the event ends |
| EVT-F03.R4 | Publish EVT-V03 only after the organizer closed attendance or 7 days after the end |
| EVT-F03.R5 | Keep the attendance record visible to the attendee and the organizer only, unless the attendee shares it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| EVT-F03.A1 | Given a device without network, when 200 tickets are scanned and the network returns, then 200 check-ins exist with their scan times | EVT-F03.T1 | E2E |
| EVT-F03.A2 | Given two offline devices scan one ticket at 09:10 and 09:12, when both upload, then one check-in at 09:10 exists and the second is noted as a duplicate | EVT-F03.T2 | integration |
| EVT-F03.A3 | Given an online attendee present for 69% of the time, when attendance is closed, then no evidence is made; with 70% it is E1 | EVT-F03.T3 | unit |
| EVT-F03.A4 | Given a ticket code with a changed character, when it is scanned offline, then it is refused | EVT-F03.T4 | security |

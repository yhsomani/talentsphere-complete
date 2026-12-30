# PLT-F11 Calendar, scheduling and live rooms

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Find a time that works, keep it right across zones and meet without another tool |
| Users | Interviewers, candidates, mentors, mentees, instructors, organizers |
| User story | PLT-F11.U1 As a mentor, I set weekly hours, pauses and exceptions once.<br>PLT-F11.U2 As a candidate, I choose a time shown in my own time zone.<br>PLT-F11.U3 As an interviewer, I see my appointments in my own calendar through a private feed, and from R4 I connect that calendar without showing what is in it.<br>PLT-F11.U4 As a participant with a weak connection, I join by audio. |
| Preconditions | A domain asks for slots or creates an appointment. A connected calendar (R4) needs the connection of PLT-F10 |
| Trigger | Booking, interview proposal, class or event creation |
| Main flow | 1. People set weekly hours, minimum notice, pause between meetings and exceptions.<br>2. The domain asks for slots for one or more people, length and window.<br>3. PLT takes rules, own appointments and, from R4, busy times of a connected calendar and returns free slots.<br>4. The other person chooses; PLT holds the slot for 15 minutes (config), or 10 minutes for mentoring (MNT-B07), reads busy times again and confirms.<br>5. All get the entry, a calendar file and reminders.<br>6. The room opens 10 minutes before; people test sound and picture and join. |
| Alternative flows | a. **Slot taken:** the nearest three free times are offered.<br>b. **Move or cancel:** the owning domain's rule applies; the calendar entry updates in place.<br>c. **External room link:** the organizer uses another meeting tool; attendance is then confirmed by people, not by the room.<br>d. **Phone or in person:** place or number instead of a room.<br>e. **Recording:** asked before joining; a person who refuses joins an unrecorded session. |
| Result (postconditions) | One entry in every calendar; attendance facts in PLT-V03 |
| Rules (IDs) | PLT-B03, PLT-B38, PLT-B39, PLT-B40 |
| Input | Availability rules, busy times, length, participants, place |
| Output | Slots, event, calendar file, join token, attendance |
| Permissions | Own availability; slots only through a booking that the person takes part in; `platform.meeting.host` for host controls |
| Validation | Meeting 10 minutes to 8 hours; window up to 90 days (config); at most 20 people for shared slots |
| Errors (user-visible outcome) | Calendar connection lost (R4): "Your calendar was last checked on 2 March. Reconnect to avoid double bookings." |
| Edge cases | The hour that does not exist or comes twice when clocks change (the missing hour is not offered; the repeated hour shows its offset); zone without daylight saving with one that has it; travel; an all-day busy entry; the host does not come (waiting people are told after 10 minutes and the owning domain decides) |
| Depends on | PLT-F01 |
| Integrations (INT and event IDs) | INT-21, INT-50; produces PLT-V03; consumes REC-V02, MNT-V01, MNT-V03, EVT-V02, EVT-V05 |
| Screens / Data / API (IDs) | PLT-S15, PLT-S19, PLT-S20, PLT-S21 / PLT-E13, PLT-E17, PLT-E18, PLT-E19 / PLT-P66, PLT-P67, PLT-P68, PLT-P69, PLT-P70, PLT-P71, PLT-P72, PLT-P73 |

Release split. **R1:** availability, slots, appointments, calendar files, a private subscription feed for each person, and external meeting links, phone or place. **R3:** own live rooms, when mentoring and live learning need them. **R4:** two-way connection with outside calendars, together with PLT-F10 (INT-50). Until R4 "busy times" means the person's appointments on the platform and the exceptions they enter; the slot picker says "Your outside calendar is not checked".

| Room size (config) | Use | Functions |
| --- | --- | --- |
| Up to 8 | Interview, mentoring | Sound, picture, screen, chat, waiting room |
| Up to 100 | Class, group mentoring | Plus raised hand, polls, breakout groups |
| Up to 1,000 | Webinar | Up to 10 speakers; others watch, write and vote |

| ID | The system must |
| --- | --- |
| PLT-F11.R1 | Return free slots for two people over 14 days within 1 second (95th percentile target) |
| PLT-F11.R2 | Prevent two confirmed appointments at overlapping times for one person, also when two requests arrive together |
| PLT-F11.R3 | Read the busy times of a connected calendar (R4) again at confirmation, and store only their start and end |
| PLT-F11.R4 | Show each time in the viewer's zone with its name, and the other person's local time |
| PLT-F11.R5 | Send calendar files that update and cancel the same entry, and offer a private feed address that the person can replace at any time, whose entries have neutral titles unless the person allows full ones |
| PLT-F11.R6 | Give a join token for one person, one room and one role, valid for at most 10 minutes; a domain may set a shorter time |
| PLT-F11.R7 | Reduce the picture before the sound on weak connections, and work at 100 kbit/s with sound only |
| PLT-F11.R8 | Record only after every participant agreed, and stop within 5 seconds when one withdraws |
| PLT-F11.R9 | Offer live captions where the language is supported, and keep room controls usable by keyboard and screen reader |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F11.A1 | Given two mentees who confirm the same slot in the same second, when both requests are processed, then one succeeds and the other gets three other times | PLT-F11.T1 | integration |
| PLT-F11.A2 | Given a mentor in Berlin with a weekly 10:00 hour and a mentee in Delhi, when European clocks change, then the mentor's time stays 10:00 and the mentee sees the new local time | PLT-F11.T2 | unit |
| PLT-F11.A3 | (R4) Given a connected calendar with an entry "Doctor", when a recruiter asks for slots, then the time is not offered and no title appears in any answer or log | PLT-F11.T3 | security |
| PLT-F11.A4 | Given a join token of one person, when another account uses it, then joining is refused | PLT-F11.T4 | security |
| PLT-F11.A5 | Given a recording in progress, when one participant withdraws consent, then it stops within 5 seconds and all see that it stopped | PLT-F11.T5 | E2E |
| PLT-F11.A6 | Given a screen reader, when a person chooses a slot, then day, time and zone are announced and no drag is needed | PLT-F11.T6 | accessibility |

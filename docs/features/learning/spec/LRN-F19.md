# LRN-F19 Review practice

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Keep knowledge usable after the course by short, spaced recall |
| Users | Learners |
| User story | LRN-F19.U1 As a learner, I want a 5-minute practice made from my courses, so that I do not forget.<br>LRN-F19.U2 As a learner, I want to pause or stop it without losing anything, so that it never becomes a duty |
| Preconditions | At least one completed quiz, or a card the learner made |
| Trigger | Learner switches practice on for a course; opens practice; a reminder they allowed |
| Main flow | 1. The system proposes cards from missed and key questions.<br>2. The learner accepts or removes them.<br>3. Due cards appear, at most 20 a day (config).<br>4. The learner recalls, reveals and rates the answer.<br>5. The system plans the next date |
| Alternative flows | Own cards from notes. Offline practice. After a break, due cards are spread over 14 days |
| Result | Updated card schedule |
| Rules | LRN-B18, LRN-B33, LRN-B43 |
| Input | Card answers, own cards, daily limit |
| Output | Due cards, next dates |
| Permissions | The learner only |
| Validation | Front and back 1 to 500 characters |
| Errors | A source question was withdrawn in ASM: its card is retired silently |
| Edge cases | Access to the course ended: cards stay, lesson links say that access ended |
| Depends on | LRN-F04 |
| Integrations | ASM practice items through the ASM interface; INT-40 |
| Screens / Data / API | LRN-S37 / LRN-E20 / LRN-P77, LRN-P90, LRN-P91 |

| ID | The system must |
| --- | --- |
| LRN-F19.R1 | Make cards only after the learner switches practice on for that course |
| LRN-F19.R2 | Schedule by LRN-B43 and show at most the learner's daily limit, 5 to 100, default 20 (config) |
| LRN-F19.R3 | Use no streak loss, ranking or penalty, and send reminders only on days the learner chose |
| LRN-F19.R4 | Send no practice result to instructors, organizations or SKL |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| LRN-F19.A1 | Given a card at the 7-day step, when it is answered correctly, then it is due after 21 days; when not, then after 1 day | LRN-F19.T1 | unit |
| LRN-F19.A2 | Given 140 overdue cards after a break, when practice opens, then the overdue cards are spread over 14 days | LRN-F19.T2 | unit |
| LRN-F19.A3 | Given an instructor, when they open the learner's data, then no practice data exists there | LRN-F19.T3 | security |
| LRN-F19.A4 | Given reminder days Monday and Thursday, when Tuesday has due cards, then no reminder is sent | LRN-F19.T4 | unit |

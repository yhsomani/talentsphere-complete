# CAR-F03 Career plan

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Turn a goal into a few dated steps that fit the person's time, and adjust when life changes. |
| Users | All individuals. |
| User story | CAR-F03.U1 As a parent with 4 free hours a week I want a plan that fits those hours so that I can keep it.<br>CAR-F03.U2 As someone back after a month of illness I want to restart without blame so that I do not give up.<br>CAR-F03.U3 As a mentee I want to share my plan with my mentor so that we talk about the next step. |
| Preconditions | An open goal. An exploring goal gets a plan of trials. |
| Trigger | "Make a plan", or adding the first item from anywhere. |
| Main flow | 1. The person confirms hours a week and a target month.<br>2. The system proposes up to 8 items from open requirements, each with a reason, estimate and link.<br>3. The person removes, changes or adds items and accepts.<br>4. Items show on the plan board and, if chosen, in the calendar.<br>5. Linked items complete themselves when the course, test, project, booking or application is done.<br>6. The next item is offered on the home page. |
| Alternative flows | A. Start with an empty plan.<br>B. Three dates pass or 14 days go by without activity (config): a calm message offers a new proposal, once.<br>C. Hours change: the system proposes new dates.<br>D. Pause for a chosen time: no reminders are sent.<br>E. Share with one mentor or adviser, to read or to read and suggest. |
| Result | An active plan. Completing an item publishes CAR-V02. |
| Rules | CAR-B09, CAR-B10, CAR-B11 |
| Input | Hours, target month, items (kind, title, link, estimate, dates, note), sharing choice. |
| Output | Board, list and calendar views; proposal with reasons and differences. |
| Permissions | Owner. A mentor or adviser named by the owner reads, or also suggests, while sharing is on. |
| Validation | At most 60 open items. Title 3 to 160 characters. Estimate 0.5 to 200 hours. End date not before start date. |
| Errors | Linked course closed: "This course is no longer open. Choose another or keep the step without a link." |
| Edge cases | The requirement is met by another route: the item is marked "May no longer be needed" and the person decides. Two devices edit one item: conflict view. The person drops the goal: the plan closes, and completed items stay in history. A paid course is suggested: free options for the same skill are shown in the same place when they exist. |
| Depends on | CAR-F02. |
| Integrations (INT and event IDs) | INT-16, INT-17, INT-18, INT-23, INT-40; CAR-V02; consumes LRN-V02, LRN-V03, ASM-V02, MNT-V02, PRJ-V01, JOB-V03, REC-V05. |
| Screens / Data / API | CAR-S04 / CAR-E02, CAR-E03 / CAR-P08, CAR-P09, CAR-P10, CAR-P11, CAR-P12, CAR-P13, CAR-P14, CAR-P15, CAR-P39, CAR-P40, CAR-P41 |

| ID | The system must |
| --- | --- |
| CAR-F03.R1 | Propose at most 8 items at a time, each with the requirement it serves and an estimate in hours. |
| CAR-F03.R2 | Support these kinds of item: learn, practise, prove, build, meet, apply, other. |
| CAR-F03.R3 | Keep the sum of planned hours for any week within the person's hours, or move dates and say so. |
| CAR-F03.R4 | Show a proposal as differences and apply only the parts the person accepts. |
| CAR-F03.R5 | Show a passed date as "Date passed" with the four choices of CAR-B09 and no warning colour. |
| CAR-F03.R6 | Send at most one plan reminder a week, stop after 2 without a reaction, and send none while paused. |
| CAR-F03.R7 | Complete a linked item once from the producing domain's event, even if the event is repeated. |
| CAR-F03.R8 | End a mentor's access to the plan when the owner stops sharing or 30 days after their last booking (config), whichever is first. |
| CAR-F03.R9 | Never choose an item for a proposal because it is promoted. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAR-F03.A1 | Given 4 hours a week and 40 hours of proposed work, when the plan is proposed, then no week holds more than 4 hours and the end date is at least 10 weeks away. | CAR-F03.T1 | unit |
| CAR-F03.A2 | Given no activity for 14 days, when the person returns, then one message offers a new proposal and no item has changed. | CAR-F03.T2 | integration |
| CAR-F03.A3 | Given a proposal with 5 changes, when the person accepts 2, then only those 2 are applied. | CAR-F03.T3 | API |
| CAR-F03.A4 | Given a plan item linked to a course, when LRN-V03 arrives twice, then the item is `done` and CAR-V02 is published once. | CAR-F03.T4 | integration |
| CAR-F03.A5 | Given a paused plan, when an item's date passes, then no reminder is sent. | CAR-F03.T5 | integration |
| CAR-F03.A6 | Given a mentor whose access ended, when they open the plan address, then the answer is 404. | CAR-F03.T6 | security |
| CAR-F03.A7 | Given a keyboard, when an item is moved between columns through its menu, then the move is made and announced. | CAR-F03.T7 | accessibility |

# CAM-F10 School explorer

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Help people aged 13 to 17 find out what kinds of work exist and what leads there, with no route for employers to reach them |
| Users | School students with guardian consent; guardians; `faculty` of schools; `staff_content_reviewer` |
| User story | **CAM-F10.U1** As a school student, I want to try short tasks from real kinds of work.<br>**CAM-F10.U2** As a guardian, I want to know what my child can do here and what is off.<br>**CAM-F10.U3** As a teacher, I want to set an activity and see who finished it |
| Preconditions | The student has an active guardian link (IDN-F09) |
| Trigger | The student opens "Explore"; a teacher assigns an activity |
| Main flow | 1. The student picks subjects or interests by hand.<br>2. The page lists kinds of work that match the picks, in alphabetical order.<br>3. The student opens one: a day at work, typical skills, school subjects, routes in, common myths.<br>4. The student tries a 10 to 40 minute activity.<br>5. The student saves kinds of work and writes private reflections.<br>6. A saved kind of work can become an exploratory goal in CAR |
| Alternative flows | **Class activity:** the teacher assigns; the student sees who assigned it and what the teacher will see.<br>**Turns 18:** the saved items stay private in the adult account; nothing is published.<br>**Consent withdrawn:** access stops and data follows IDN-F09 |
| Result | Saved items, finished activities and private notes |
| Rules | CAM-B26, CAM-B28, CAM-B29 |
| Input | Chosen interests, saved items, reflections |
| Output | Kinds of work, activities, a personal list, class completion |
| Permissions | Student: `campus.explorer.use`, own data. Guardian: activity titles and dates. Teacher: completion of assigned activities for own class (`campus.explorer.assign`). Staff: `campus.explorer.manage`, `campus.explorer.publish`. Employers and recruiters: none |
| Validation | Reflection at most 2,000 characters with a reminder not to write contact details; activities rated for the age range |
| Errors | No guardian link: "A parent or guardian needs to agree first" with the next step |
| Edge cases | A visitor from a search engine sees a kind of work without an account and without tracking. A sponsored activity is not allowed. Reflections are not scanned; the page always shows help contacts for the country |
| Depends on | IDN-F09, CAR-F01, ORG-F07 |
| Integrations | CAR interface for goals; consumes IDN-V03, IDN-V04, IDN-V05; INT-43 |
| Screens / Data / API | CAM-S24, CAM-S25, CAM-S26, CAM-S28 / CAM-E16, CAM-E17 / CAM-P65, CAM-P66, CAM-P67, CAM-P68, CAM-P69, CAM-P70, CAM-P71, CAM-P72, CAM-P73 |

| ID | The system must |
| --- | --- |
| CAM-F10.R1 | exclude explorer users and their data from people search, recruiter tools, recommendations and behavioural analytics |
| CAM-F10.R2 | show no employer name, logo, link, post or message route anywhere in the explorer |
| CAM-F10.R3 | choose kinds of work only by what the student picked, never by past behaviour |
| CAM-F10.R4 | show the guardian and the teacher only the data listed under Permissions, and tell the student so |
| CAM-F10.R5 | publish an activity only after review by a staff content reviewer who did not write it |
| CAM-F10.R6 | stop access within 5 minutes after guardian consent is withdrawn |
| CAM-F10.R7 | Let the student create a one-page printable summary of chosen items on the device, with no public link (GAP-510) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAM-F10.A1 | Given a 15-year-old with guardian consent, when they finish an activity, then it appears in their list and the guardian sees its title and date only | CAM-F10.T1 | E2E |
| CAM-F10.A2 | Given a recruiter with every recruitment permission, when they search for that student or call an explorer route, then nothing is found | CAM-F10.T2 | security |
| CAM-F10.A3 | Given a teacher who assigned an activity, when they read the class list, then completion is shown and reflections are not in the response | CAM-F10.T3 | security |
| CAM-F10.A4 | Given consent is withdrawn, when 5 minutes have passed, then the session is refused and the guardian gets confirmation | CAM-F10.T4 | integration |
| CAM-F10.A5 | Given the explorer is used for 10 minutes, when analytics events are inspected, then none refers to the student | CAM-F10.T5 | security |
| CAM-F10.A6 | Given a student with saved items, when they print the summary, then only chosen items appear and no link is created | CAM-F10.T6 | E2E |

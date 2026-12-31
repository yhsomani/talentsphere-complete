# VEN-F01 Venture workspace

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Turn an idea into tested assumptions and visible steps, with little ceremony |
| Users | Founders, student founders, early team members |
| User story | **VEN-F01.U1** As a founder, I want to write my riskiest assumption first and test it cheaply.<br>**VEN-F01.U2** As a team member, I want to see what we learned and what is next.<br>**VEN-F01.U3** As a founder, I want a list of things to agree with my team before trouble starts |
| Preconditions | Adult account; `founder` capability, self-activated |
| Trigger | The person chooses "New venture" |
| Main flow | 1. The founder names the venture and writes problem, people affected and first idea.<br>2. They add assumptions and rate risk and present certainty.<br>3. The page lists the most risky and least certain first.<br>4. For one they set a test, a measure and a limit, and start it.<br>5. They record the result and a decision: keep, change or drop.<br>6. They set milestones and invite members.<br>7. The team works through the agreement checklist |
| Alternative flows | **From a project:** a PRJ project becomes a venture and stays linked.<br>**Pause or close:** with a short note on what was learned; the workspace stays readable to members.<br>**Reopen:** within 90 days (config) the person who was owner at closing reopens it (R9).<br>**Export:** everything as a file |
| Result | An `active` venture with a history of tests and decisions |
| Rules | VEN-B01, VEN-B02, VEN-B07, VEN-B08, VEN-B09, VEN-B11, VEN-B12, VEN-B14 |
| Input | Fields of VEN-S02, VEN-S03 and VEN-S04 |
| Output | Assumption list, test log, milestones, checklist state, team |
| Permissions | `ventures.venture.create`, `ventures.venture.manage`, `ventures.member.manage`. Role `adviser` reads only |
| Validation | Name 2 to 80; claim 20 to 300; measure and limit are needed before `testing`; at most 200 assumptions |
| Errors | "Say what result would prove this wrong before you start the test" |
| Edge cases | Two members edit one assumption: the later one sees both versions. The last active member leaves: the venture closes and is kept 90 days (config) for return. A member is erased: contributions show "Former member" |
| Depends on | PRJ-F01 |
| Integrations | PRJ interface for milestones; INT-45, INT-42; produces VEN-V01, VEN-V02 |
| Screens / Data / API | VEN-S01, VEN-S02, VEN-S03, VEN-S04 / VEN-E01, VEN-E02, VEN-E03 / VEN-P01, VEN-P02, VEN-P03, VEN-P04, VEN-P05, VEN-P06, VEN-P07, VEN-P08, VEN-P09, VEN-P10, VEN-P11, VEN-P32 |

**Agreement checklist topics:** roles and decisions; time each person gives; money put in and spent; what happens to rights in the work; how shares will be decided; what happens when someone leaves; other jobs and employer consent; confidentiality; how to settle a disagreement. Each topic has questions to discuss, a state for each member, and an optional link to the team's own document. The platform stores no share percentages.

| ID | The system must |
| --- | --- |
| VEN-F01.R1 | refuse the state `testing` without a test, a measure and a limit |
| VEN-F01.R2 | order open assumptions by risk times uncertainty, each rated 1 to 5, and show both ratings |
| VEN-F01.R3 | keep every result and decision with date and author, without silent change |
| VEN-F01.R4 | show a checklist topic as discussed only when every active member marked it so, and show the notice of VEN-B07 on the page and every export |
| VEN-F01.R5 | end a member's access within 1 minute after leaving or removal and publish VEN-V02 |
| VEN-F01.R6 | give no one outside the venture any sign that it exists until it is shared |
| VEN-F01.R7 | let any active member export the workspace |
| VEN-F01.R8 | Let a former owner reopen a closed venture within 90 days (config) (GAP-499) |
| VEN-F01.R9 | For R8: record the closing time and owner; let only that person, adult and unrestricted, make it `active` again within 90 days as its owner; members who had left return only by invitation |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| VEN-F01.A1 | Given an assumption without a limit, when testing is started, then it is refused and the field is named | VEN-F01.T1 | API |
| VEN-F01.A2 | Given three members and two have marked the topic "what happens when someone leaves" as discussed, when the list is shown, then the topic is not shown as discussed and the third member is named to the team | VEN-F01.T2 | unit |
| VEN-F01.A3 | Given a removed member with an open page, when they save, then 404 is returned | VEN-F01.T3 | security |
| VEN-F01.A4 | Given a student venture, when the university's admin searches, then nothing shows it | VEN-F01.T4 | security |
| VEN-F01.A5 | Given a new founder, when they create a venture, add an assumption, test it and record a decision, then the history shows all four steps | VEN-F01.T5 | E2E |
| VEN-F01.A6 | Given a venture closed 30 days ago, when its former owner reopens it, then it is active with its records | VEN-F01.T6 | API |
| VEN-F01.A7 | Given a venture closed 91 days ago, or a member who was not the owner, when reopening is asked, then it is refused | VEN-F01.T7 | API |

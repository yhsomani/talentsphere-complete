# MSG-F04 Group conversations

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let a small named group talk without a community |
| Users | Teams, cohorts, colleagues |
| User story | MSG-F04.U1 As a member I start a group with people I know. <br>MSG-F04.U2 As a person I choose whether to join and I can leave |
| Preconditions | 18 or older, or a group that a teacher makes inside a course or institution |
| Trigger | "New group" |
| Main flow | 1. The person names the group and picks people. <br>2. Those with a direct relationship are added; others get an invitation. <br>3. Members write. <br>4. The creator is administrator and can name others |
| Alternative flows | Remove a member, leave, rename. The last administrator leaves: the longest member becomes administrator |
| Result | A group with a known member list |
| Rules | MSG-B01, MSG-B11, MSG-B15, MSG-B16, SOC-B05 |
| Input | Name, members |
| Output | Conversation of kind `group` |
| Permissions | `messaging.group.create`; group administrators change name and members |
| Validation | Name 1 to 80 characters; 3 to 50 members |
| Errors | "{Name} needs to accept an invitation first", shown for every person without a relationship |
| Edge cases | Two members have blocked each other: each sees the other's messages collapsed, and neither can add the other to a new group. New members see messages only from their joining time |
| Depends on | MSG-F01 |
| Integrations | INT-40; consumes SOC-V03; used by SOC-F11 and PRJ-F05 |
| Screens / Data / API | MSG-S02, MSG-S04, MSG-S06 / MSG-E01, MSG-E02 / MSG-P18, MSG-P19, MSG-P20, MSG-P21, MSG-P26 |

| ID | The system must |
| --- | --- |
| MSG-F04.R1 | Add directly only people whom the adder may write to, and invite all others |
| MSG-F04.R2 | Show a new member only messages sent after they joined |
| MSG-F04.R3 | Let every member leave at any time and always keep one administrator |
| MSG-F04.R4 | Refuse a group that mixes adults and minors, except one made by a teacher in a shared course or institution |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MSG-F04.A1 | Given A picks two connections and a stranger, when the group is made, then the connections are members and the stranger has an invitation | MSG-F04.T1 | API |
| MSG-F04.A2 | Given a member who joined today, when they scroll back, then earlier messages are not shown | MSG-F04.T2 | API |
| MSG-F04.A3 | Given a group with 49 members, when two people are added at once by two administrators, then one is added and the other call is refused | MSG-F04.T3 | integration |

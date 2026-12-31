# COM-F01 Community creation and membership

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Give people with a shared purpose a governed place |
| Users | Community owners, `community_manager`, members |
| User story | COM-F01.U1 As an owner I create a community with purpose, type and rules. <br>COM-F01.U2 As a person I find a community and join or ask to join. <br>COM-F01.U3 As a member I leave and decide what happens to my words |
| Preconditions | COM-B02 is met |
| Trigger | "Create a community"; "Join" |
| Main flow | 1. The owner enters name, purpose, type, topics and rules. <br>2. The system creates default spaces. <br>3. The owner writes the starting threads and invites people. <br>4. The owner lists the community. <br>5. A person reads purpose and rules, agrees and joins. <br>6. They choose a notification level |
| Alternative flows | Private: request with answers to up to 3 questions; a moderator approves. Invitation by link or name. Institution: members come from records. Transfer ownership, archive, restore; delete an archived community (R11) |
| Result | An active community with an accountable owner |
| Rules | COM-B01, COM-B02, COM-B03, COM-B04, COM-B05, COM-B17, COM-B18, COM-B19 |
| Input | Community details, questions, invitations, role changes |
| Output | Community page, member list, role list |
| Permissions | `community.community.create`, `community.membership.join`; through the role `community.community.manage`, `community.member.manage` |
| Validation | Name 3 to 80 characters, unique address; purpose 30 to 500; 1 to 15 rules of up to 300 characters |
| Errors | "This address is taken." "You can join again on {date}" |
| Edge cases | A join request is approved twice: one membership. The last owner tries to leave: they must name a successor or archive. A moderator personally blocks a member: another moderator handles that member |
| Depends on | SOC-F03 |
| Integrations | INT-38, INT-40, INT-41; produces COM-V01, COM-V03; consumes ORG-V03, ORG-V05, IDN-V04, TRS-V01, TRS-V02 |
| Screens / Data / API | COM-S01, COM-S02, COM-S03, COM-S09, COM-S10 / COM-E01, COM-E02 / COM-P01, COM-P02, COM-P03, COM-P04, COM-P05, COM-P06, COM-P07, COM-P08, COM-P09, COM-P10, COM-P11, COM-P36, COM-P41, COM-P42 |

| ID | The system must |
| --- | --- |
| COM-F01.R1 | Show type, purpose, rules, owner, activity and price before a person joins |
| COM-F01.R2 | List a community only when the conditions of COM-B03 are met, and name what is missing |
| COM-F01.R3 | Keep one membership record per person and community |
| COM-F01.R4 | Refuse any change that would leave an active community without an owner |
| COM-F01.R5 | Answer "not found" for an unlisted community to anyone without a membership or invitation |
| COM-F01.R6 | Keep content written while a community was private readable by members only after it becomes public |
| COM-F01.R7 | Add and remove members of an institution community within 5 minutes of the record change |
| COM-F01.R8 | Ask moderators and then members to take over a community without an answering owner before archiving it, and reactivate an ownerless archived community for a former moderator or member only after `staff_moderator` confirms, within 12 months |
| COM-F01.R9 | Show the owner of a community the figures of members, active members, share of questions with an accepted answer, time to first answer, returning members and removals upheld on appeal, suppressing every group under 10 and every total that would reveal one |
| COM-F01.R10 | Let a suspended member leave, keep the end date of the suspension on the record, and apply it again when the person joins before that date |
| COM-F01.R11 | Let an owner delete an archived community after step-up, member notice, a 14-day export window (config) and refunds of unused paid time (GAP-500) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| COM-F01.A1 | Given a new community without starting threads, when the owner lists it, then it stays a draft and the missing items are named | COM-F01.T1 | API |
| COM-F01.A2 | Given a private community, when a moderator approves a request, then the person can read and write | COM-F01.T2 | E2E |
| COM-F01.A3 | Given a single owner, when they leave, then it is refused with the choices "name a successor" and "archive" | COM-F01.T3 | API |
| COM-F01.A4 | Given an unlisted community, when an outsider opens its address, then the answer is 404 and search does not show it | COM-F01.T4 | security |
| COM-F01.A5 | Given a private community becomes public, when a visitor reads it, then old threads are absent | COM-F01.T5 | security |
| COM-F01.A6 | Given a member is erased, when others open their threads, then the author is "Former member" and no personal data of the author remains | COM-F01.T6 | integration |
| COM-F01.A7 | Given a removed member of a public community whose time under COM-B17 is over, when they join, then the same membership record is active with role `member`; before that time the answer is 422 with the date | COM-F01.T7 | API |
| COM-F01.A8 | Given a community whose only owner is erased and whose moderators do not accept, when a member accepts within 30 days, then the community stays active with that member as owner; when nobody accepts, it is archived read-only | COM-F01.T8 | integration |
| COM-F01.A9 | Given an ownerless archived community, when a former moderator asks in month 3 and staff confirm, then it is `active` with that person as owner | COM-F01.T9 | integration |
| COM-F01.A10 | Given a community with 9 active members, when the owner opens the figures, then the number is suppressed | COM-F01.T10 | API |
| COM-F01.A11 | Given a member suspended for 10 more days who left, when they join again, then they are suspended until the same date | COM-F01.T11 | API |
| COM-F01.A12 | Given an archived paid community, when the owner deletes it, when they pass step-up and confirm, then members are told the date, can export for 14 days (config), renewals stop, unused paid time is refunded and only then is it deleted | COM-F01.T12 | E2E |
| COM-F01.A13 | Given an active community, a moderator, or an owner without step-up, when deletion is asked, then it is refused and nothing is scheduled | COM-F01.T13 | security |

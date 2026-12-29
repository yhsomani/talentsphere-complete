# ORG-F02 Members, invitations and roles

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | The right people get the right access, and lose it at once when they leave |
| Users | Owners, admins; invited people; members who leave |
| User story | **ORG-F02.U1** As an admin I want to invite people with a role so that they can work. **ORG-F02.U2** As an invited person I want to see who invites me and to what before I accept. **ORG-F02.U3** As an owner I want to hand over ownership safely. **ORG-F02.U4** As a member I want to leave without asking |
| Preconditions | Organization `active`; inviter holds the invite permission in the target unit |
| Trigger | "Invite people"; opening an invitation link; member menu |
| Main flow | 1. Admin enters up to 100 addresses, chooses roles and a unit, may add a message<br>2. System checks scope and limits, then creates invitations<br>3. Each person receives an email naming the organization, its verification state, the inviter and the role<br>4. Person signs in or registers with an account that has that verified address<br>5. Person sees the role and what the organization can see about them, and accepts<br>6. System creates the membership and permission grants together; access works on the next request |
| Alternative flows | **Address differs:** the person adds and verifies the invited address, or declines; the invitation is not moved to another address. **Change roles:** admin edits, sees the difference, saves. **Suspend:** access stops, membership kept. **Remove:** admin confirms; open work owned by the person is listed for handover. **Transfer ownership:** owner picks a member with step-up, the new owner accepts, both changes happen together. **Leave:** member confirms; the last owner is told to transfer first |
| Result | Membership and grants match exactly; every change is audited and the affected person is told |
| Rules | ORG-B02, ORG-B03, ORG-B04, ORG-B05, ORG-B06, ORG-B07, ORG-B10, ORG-B24, ORG-B26, ORG-B27 |
| Input | Addresses, roles, unit, message, end date (optional) |
| Output | Invitations with state per address; member list |
| Permissions | `organizations.member.read`, `organizations.member.invite`, `organizations.member.remove`; roles: `identity.grant.manage`; ownership: `organizations.ownership.transfer` with step-up |
| Validation | Address format; message up to 500 characters; at least one role; end date in the future; roles offered are limited to those the admin may grant |
| Errors | Expired link: "This invitation has expired. Ask {organization} for a new one." Last owner: "You are the only owner. Make someone else an owner first." |
| Edge cases | Two owners demote each other at the same moment: the second request fails, one owner stays. Address already a member: reported per row, others are sent. Invitation opened by an account under 18: acceptance refused. Organization restricted meanwhile: acceptance refused until lifted |
| Depends on | ORG-F01, IDN-F06 |
| Integrations | INT-38, INT-40, INT-48 (members provisioned from an enterprise directory follow the same rules), ORG-V03 |
| Screens / Data / API | ORG-S03, ORG-S04, ORG-S05 / ORG-E03, ORG-E04 / ORG-P07, ORG-P08, ORG-P09, ORG-P10, ORG-P11, ORG-P12, ORG-P13, ORG-P14, ORG-P15, ORG-P16, ORG-P17, ORG-P18, ORG-P19 |

| ID | The system must |
| --- | --- |
| ORG-F02.R1 | Accept 1 to 100 addresses per request and return a result per address: `invited`, `already_member`, `already_invited`, `invalid` or `limit_reached` |
| ORG-F02.R2 | Refuse any role or unit beyond the inviter's own permissions and scope, checked again when the invitation is accepted |
| ORG-F02.R3 | Accept an invitation only for an account that has verified the invited address, once, before expiry |
| ORG-F02.R4 | Create the membership and its permission grants in one transaction and publish ORG-V03 |
| ORG-F02.R5 | Lock the organization row while an owner is removed, demoted, suspended or leaves, and refuse the change if no active owner would remain |
| ORG-F02.R6 | End access for a removed or suspended member in all sessions, tokens and live connections within 60 seconds |
| ORG-F02.R7 | On removal, show counts of open items the person owns (posts, interviews, assignments, approvals) and require a new owner for each type or an explicit "leave unassigned" |
| ORG-F02.R8 | Remove access automatically on the membership's end date and warn the admin 7 days earlier |
| ORG-F02.R9 | Tell the affected person of every role change, suspension and removal, without the internal reason unless the admin chooses to share it |
| ORG-F02.R10 | Resend at most 3 times per invitation, and make the earlier link invalid each time |
| ORG-F02.R11 | Treat a last owner who has died, is incapable or cannot recover the account as in ORG-B03 only after two staff members have checked evidence, and appoint an owner where no `org_admin` exists only after a passed authority check and a second approval |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F02.A1 | Given an invitation as `recruiter`, when the person accepts with the invited address, then they can act as recruiter in that unit on the next request | ORG-F02.T1 | E2E |
| ORG-F02.A2 | Given two owners who demote each other at the same time, when both requests run, then exactly one succeeds and one owner remains | ORG-F02.T2 | integration |
| ORG-F02.A3 | Given an `org_admin`, when they try to grant `org_owner`, then the answer is 403 and nothing changes | ORG-F02.T3 | security |
| ORG-F02.A4 | Given a link used once, when it is opened again, then it shows "This invitation was already used" and creates nothing | ORG-F02.T4 | API |
| ORG-F02.A5 | Given a member with an open session, when they are removed, then requests in that context fail within 60 seconds and their personal context still works | ORG-F02.T5 | security |
| ORG-F02.A6 | Given 100 addresses of which 3 are invalid, when sent, then 97 invitations exist and 3 rows show the reason | ORG-F02.T6 | API |
| ORG-F02.A7 | Given the admin who sent an invitation has lost the right to grant that role, when the person accepts, then acceptance is refused and admins are told | ORG-F02.T7 | integration |
| ORG-F02.A8 | Given no `org_admin`, when one staff member tries to appoint an owner without a passed authority check, then it is refused | ORG-F02.T8 | security |

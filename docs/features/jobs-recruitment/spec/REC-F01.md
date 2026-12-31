# REC-F01 Requisitions and approval

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Headcount, pay band and team are agreed before candidates invest time |
| Users | `hiring_manager`, `recruiter`, approvers |
| User story | REC-F01.U1 As a hiring manager I ask for a role with a reason and a pay band.<br>REC-F01.U2 As an approver I decide with the cost and purpose in view.<br>REC-F01.U3 As a recruiter I start a post from an approved requisition without retyping |
| Preconditions | Organization policy "Approval before posting" is on; units exist |
| Trigger | "New requisition", or a leaver replaced |
| Main flow | 1. The manager enters role, unit, openings, reason, pay band, target date and team.<br>2. They submit; the approval chain is shown with names.<br>3. Approvers decide in order.<br>4. After the last approval the recruiter creates the post from it.<br>5. The requisition fills when accepted offers equal openings |
| Alternative flows | Sent back: returns to draft with the question.<br>Refused: ends with the reason and can be copied.<br>Approver absent: a delegate under IDN-F06, or a reminder after 3 working days and the next level after 7 (config).<br>Post above the approved band: new approval of the difference, by an approver who has permission to see pay |
| Result | An approved need that limits openings and pay of post and offers |
| Rules | REC-B01, REC-B15 |
| Input | Form REC-S02 |
| Output | Requisition, approval history |
| Permissions | `recruitment.requisition.create`, `recruitment.requisition.read`, `recruitment.requisition.approve`, `recruitment.team.manage` |
| Validation | Openings 1 to 500; band upper bound at least the lower; 1 to 5 approvers, none of them the requester |
| Errors | Own request: "You asked for this role, so someone else must approve it" |
| Edge cases | Band changed after approval: approval starts again.<br>All approvers left: the owner is asked to name one.<br>Organization without the policy: the record is approved at creation and this screen shows only team and openings |
| Depends on | ORG-F03 |
| Integrations | INT-38, INT-40; consumes ORG-V03 |
| Screens / Data / API | REC-S02 / REC-E01, REC-E02 / REC-P01, REC-P02, REC-P03, REC-P04, REC-P05, REC-P06, REC-P07, REC-P69 |

| ID | The system must |
| --- | --- |
| REC-F01.R1 | refuse publishing of a linked post until the requisition is approved, if the policy is on |
| REC-F01.R2 | refuse a decision by the requester and record name, time and reason for every other decision |
| REC-F01.R3 | ask for a new approval when openings or the pay band rise after approval |
| REC-F01.R4 | mark the requisition filled when accepted offers equal openings, and offer to close the post and answer the remaining candidates |
| REC-F01.R5 | reduce the filled count and return the requisition to `approved` when an accepted offer ends before the start, without a new approval if openings and pay band are unchanged |
| REC-F01.R6 | Show the affected post, candidates and open offers before a requisition is held or cancelled, and require a choice to keep or withdraw each open offer (GAP-463); an offer that is sent and unanswered must be withdrawn (REC-P36) or named as kept, and accepted offers are not changed; only a holder of `recruitment.offer.withdraw` can choose to withdraw, and others can keep the offer or ask such a holder |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| REC-F01.A1 | Given a chain of two approvers / When both approve / Then the state is `approved` and a post can be published | REC-F01.T1 | integration |
| REC-F01.A2 | Given the requester is also an approver / When they approve / Then the answer is 422 and nothing changes | REC-F01.T2 | security |
| REC-F01.A3 | Given an approved band up to INR 1,200,000 / When it is raised / Then the state returns to `pending_approval` and the open post keeps its old range | REC-F01.T3 | integration |
| REC-F01.A4 | Given one opening that is filled / When the candidate ends the offer before the start / Then the requisition is `approved` with none filled and a new offer can be prepared | REC-F01.T4 | integration |
| REC-F01.A5 | Given a requisition with one open offer, when a manager cancels it, then nothing changes until a choice is made for the offer | REC-F01.T5 | E2E |
| REC-F01.A6 | Given a person without `recruitment.offer.withdraw`, when they hold or cancel a requisition with a sent offer, then no withdraw choice is shown and REC-P36 refuses them | REC-F01.T6 | security |

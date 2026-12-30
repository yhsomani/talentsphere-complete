# IDN-F06 Permission and delegation service

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Every domain asks this service the same question: may this account, in this context, perform this permission on this scope? The answer is allow, or deny with a machine-readable reason. The owning domain then applies its own rule for the record, for example "only an interviewer assigned to this candidate".

| Aspect | Specification |
| --- | --- |
| Objective | Give organizations exact, explainable control of who may do what, for how long, and on whose behalf |
| Users | `org_owner`, `org_admin`, any member who delegates, staff |
| User story | IDN-F06.U1 As an admin I want a custom role so that an intern can screen but not reject.<br>IDN-F06.U2 As a hiring manager going on leave I want to delegate approvals until a date so that hiring continues.<br>IDN-F06.U3 As an owner I want to know why a person has access so that I can remove the right grant |
| Preconditions | Active organization context with the permission in question |
| Trigger | Role editor, member page, "Delegate my work", or a permission check |
| Main flow | 1. The admin copies a system role or starts from zero and picks permissions by domain.<br>2. The editor shows the effect in words and warns of risky combinations.<br>3. The admin grants the role to a member for the whole organization or chosen units, with optional start and end.<br>4. The grant takes effect and the member is told.<br>5. The access explanation shows each permission with the grant that gives it |
| Alternative flows | Delegation: the giver picks permissions, scope, receiver and dates; the receiver accepts; both see the end date.<br>Early end by giver, receiver or an admin.<br>Role edited: the change shows how many people it affects before saving.<br>Staff roles: granted only with two-person approval under TRS-F06 |
| Result (postconditions) | Grants or delegations stored; caches cleared; audit entry; people told |
| Rules (IDs) | IDN-B19, IDN-B20, IDN-B21, IDN-B22, IDN-B23, IDN-B24, IDN-B25, IDN-B26, IDN-B27 |
| Input | Role name, permissions, member, scope, dates, reason |
| Output | Decision with reason; access explanation; lists of roles, grants and delegations |
| Permissions | `identity.role.read`, `identity.role.manage`, `identity.grant.read`, `identity.grant.manage`, `identity.delegation.create`, `identity.delegation.manage`; staff roles need `identity.staff_role.manage` |
| Validation | Role name unique in the organization. End after start. Unit belongs to the organization. Receiver is an active member |
| Errors (user-visible outcome) | Too much power: "You can't grant permissions you don't hold: approve offers."<br>Last owner: "Make someone else an owner first." |
| Edge cases | Two admins edit one role: version conflict with both versions. Giver's own role changes during a delegation: only the parts still held continue. Role deleted while granted: refused until the grants are moved. A delegate cannot approve what the giver requested |
| Depends on | IDN-F05; unit scopes come with ORG-F03 |
| Integrations (INT and event IDs) | INT-38, INT-39; produces IDN-V06; consumes ORG-V03 |
| Screens / Data / API (IDs) | IDN-S10, IDN-S11, IDN-S12, IDN-S13 / IDN-E07, IDN-E08, IDN-E09 / IDN-P36, IDN-P37, IDN-P38, IDN-P39, IDN-P40, IDN-P41, IDN-P42, IDN-P43, IDN-P44, IDN-P45, IDN-P46, IDN-P47, IDN-P48, IDN-P49 |

| ID | The system must |
| --- | --- |
| IDN-F06.R1 | Answer a permission check with allow, or deny and one reason: `not_authenticated`, `account_restricted`, `no_context`, `no_grant`, `out_of_scope`, `conflict`, `consent_missing`, `no_entitlement`, `step_up_required`, `approval_required` |
| IDN-F06.R2 | Deny when the service cannot decide or cannot be reached |
| IDN-F06.R3 | Refuse a revoked or expired grant or delegation on the next request, and within 5 seconds on open streams and cached decisions |
| IDN-F06.R4 | Refuse a grant, role or delegation that contains a permission the actor does not hold in that scope, except that an organization owner may assign a system role of their own organization (IDN-B22) |
| IDN-F06.R5 | Refuse any change that leaves an organization without an active owner, also when two changes run at once |
| IDN-F06.R6 | Start a delegation only after acceptance and end it on its date, on revocation, or when either membership ends |
| IDN-F06.R7 | Record actions under a delegation with both people and show "Asha Rao for Imran Khan" in histories |
| IDN-F06.R8 | Refuse an approval when the approver, or the person they act for, made the request |
| IDN-F06.R9 | Explain any member's access by listing each permission, its source, its scope and its end |
| IDN-F06.R10 | Answer 95% of permission checks within 10 milliseconds inside the application, as a target to be measured |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F06.A1 | Given a grant for the Pune unit, when its holder opens a requisition of the Delhi unit, then the check denies with `out_of_scope` | IDN-F06.T1 | integration |
| IDN-F06.A2 | Given a delegation of `recruitment.offer.approve` whose last day is 2027-02-10, when it is 2027-02-11 in the organization's time zone, then approval is refused | IDN-F06.T2 | integration |
| IDN-F06.A3 | Given an admin without `billing` permissions, when they add one to a custom role, then saving is refused and the permission is named | IDN-F06.T3 | API |
| IDN-F06.A4 | Given two owners who remove each other at the same moment, when both requests run, then one succeeds and one is refused | IDN-F06.T4 | integration |
| IDN-F06.A5 | Given Imran requested an offer and delegated approval to Asha, when Asha approves that offer, then it is refused under IDN-B26 | IDN-F06.T5 | integration |
| IDN-F06.A6 | Given a grant was revoked, when its holder sends the next request to any application instance, then the action is denied | IDN-F06.T6 | integration |
| IDN-F06.A7 | Given a planned load of permission checks, when it runs for 10 minutes, then the 95th percentile is reported against the 10 millisecond target | IDN-F06.T7 | performance |
| IDN-F06.A8 | Given an organization owner without recruiter permissions, when they assign the system recruiter role in their own organization, then it is saved and the owner gains no permission | IDN-F06.T8 | API |

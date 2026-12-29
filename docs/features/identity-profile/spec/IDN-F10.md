# IDN-F10 Enterprise sign-in and provisioning

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

An organization controls membership and how its context is opened. It never controls the person's account. A person who joins through an identity system therefore has two sides: an organization identity owned by the employer, and a personal sign-in owned by them.

| Aspect | Specification |
| --- | --- |
| Objective | Let large organizations manage joiners, movers and leavers from their own identity system without taking the person's account |
| Users | `org_owner`, `org_admin`, employees, staff and students of institutions |
| User story | IDN-F10.U1 As an IT admin I want SAML or OpenID Connect sign-in so that our own rules apply.<br>IDN-F10.U2 As an IT admin I want leavers removed automatically so that nobody keeps access.<br>IDN-F10.U3 As an employee who leaves I want to keep my learning and credentials so that my work record stays mine |
| Preconditions | Organization verified with a proved email domain (ORG-F05); plan includes enterprise sign-in |
| Trigger | Admin opens enterprise sign-in settings; a member signs in; the identity system sends a change |
| Main flow | 1. The admin creates a connection and enters or uploads the provider's details.<br>2. They test it with their own account.<br>3. They map groups to roles and units.<br>4. They activate it and choose optional or required sign-in, with a start date.<br>5. The identity system creates users through SCIM.<br>6. An employee signs in, passes the age gate if not known, and links or creates a personal account.<br>7. Changes and removals follow the identity system |
| Alternative flows | Existing personal account: the person proves it once and links the organization identity.<br>No personal sign-in yet: the person can work in the organization context and is reminded to add one, without the employer being told.<br>Leaver: grants and sessions of that organization end; a message to personal contacts explains what stays.<br>Emergency: two owners keep a passkey as a way in for when the provider fails |
| Result (postconditions) | Memberships and grants match the identity system; every change logged |
| Rules (IDs) | IDN-B02, IDN-B11, IDN-B16, IDN-B21, IDN-B22, IDN-B40, IDN-B41, IDN-B42, IDN-B43 |
| Input | Metadata or issuer address, certificates, client ID and secret, group map, SCIM requests |
| Output | Connection state, test result, provisioning log, SCIM token shown once |
| Permissions | `identity.sso.manage`, with step-up, and approval by a second owner or administrator when one exists |
| Validation | Signed assertions with the right audience, issuer, time window of 5 minutes and one-time ID. Email domain proved by this organization |
| Errors (user-visible outcome) | Employee: "Your organization's sign-in didn't work. Contact your administrator." with a reference. Admin: the exact failed check |
| Edge cases | Certificate about to expire: notices at 30, 14 and 3 days; two certificates allowed. `org_owner` can neither be given nor removed by a group. A change that would remove more than 20% of members and more than 10 people (config) stops and asks an owner. Person is in two enterprises: two organization identities, one account. Re-hired person: the same external ID reopens the membership. Student under 18 added by a university: age gate and guardian rules apply |
| Depends on | IDN-F06, ORG-F03, ORG-F05 |
| Integrations (INT and event IDs) | INT-38, INT-48; produces IDN-V06, IDN-V07; consumes ORG-V02, ORG-V03 |
| Screens / Data / API (IDs) | IDN-S21, IDN-S22, IDN-S23 / IDN-E02, IDN-E08, IDN-E13 / IDN-P69, IDN-P70, IDN-P71, IDN-P72, IDN-P73, IDN-P74, IDN-P75, IDN-P76, IDN-P77, IDN-P78, IDN-P79, IDN-P80, IDN-P81, IDN-P82 |

| ID | The system must |
| --- | --- |
| IDN-F10.R1 | Support SAML 2.0 and OpenID Connect sign-in and SCIM 2.0 users and groups |
| IDN-F10.R2 | Refuse an assertion that is unsigned, replayed, for another audience or older than 5 minutes |
| IDN-F10.R3 | Open only the connecting organization's context with an organization identity |
| IDN-F10.R4 | End the person's grants and sessions in the organization within 60 seconds of a SCIM deactivation and leave every other context working |
| IDN-F10.R5 | Never delete, rename or read the personal account on an organization's instruction |
| IDN-F10.R6 | Stop using a removed member's work email for codes and recovery, and ask the person to add another contact at next sign-in |
| IDN-F10.R7 | Offer an account without a personal sign-in to its owner for 90 days after removal, then erase it |
| IDN-F10.R8 | Require at least 2 owners with a passkey as emergency way in before "required" can be turned on, and stop a directory change that removes more than 20% of members and more than 10 people until an owner agrees |
| IDN-F10.R9 | Apply a repeated SCIM request without creating a second user |
| IDN-F10.R10 | Show each provisioning change with time, action, result and error for 180 days |
| IDN-F10.R11 | When enterprise sign-in is switched off or the plan ends, give members 30 days notice (config) where the change is planned, offer a personal sign-in by each proved contact, and keep the claim path for provisioned accounts (GAP-454) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F10.A1 | Given an active connection, when a new user is created by SCIM and signs in, then they reach only that organization's context with the mapped role | IDN-F10.T1 | E2E |
| IDN-F10.A2 | Given a leaver with a personal passkey, when SCIM deactivates them, then the organization answers 404 within 60 seconds and personal learning records open as before | IDN-F10.T2 | E2E |
| IDN-F10.A3 | Given an assertion captured and sent again, when it arrives, then it is refused and logged | IDN-F10.T3 | security |
| IDN-F10.A4 | Given an organization that has not proved a domain, when it asserts an address in that domain, then sign-in is refused | IDN-F10.T4 | security |
| IDN-F10.A5 | Given the identity system sends the same create request twice, when both run, then one membership exists and both answers name it | IDN-F10.T5 | API |
| IDN-F10.A6 | Given a removed member whose only contact is the work email, when recovery is tried with that mailbox, then no code is sent | IDN-F10.T6 | security |
| IDN-F10.A7 | Given only one owner with a passkey, when "required" is turned on, then it is refused with the reason | IDN-F10.T7 | API |
| IDN-F10.A8 | Given a provisioned person without a personal sign-in, when the plan ends, then they can claim the account by a proved contact | IDN-F10.T8 | integration |

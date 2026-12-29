# Features: organizations and commerce

This file specifies the features of two domains. ORG covers organizations, institutions, their people and their workforce. PAY covers prices, orders, subscriptions, money owed to sellers, tax documents and the books. Who pays for what, and what is never sold, is in the [business model](../../01-product/BUSINESS_MODEL.md). All values marked "(config)" are starting assumptions that staff change through TRS-F07 without a release.

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour).

## ORG — Organizations and institutions

An organization is the tenant of the platform. It gives a company, agency, institution, training provider, nonprofit or community body one place to hold its people, structure, rules and public facts. ORG decides who belongs to an organization, how it is structured, whether it has been shown to be real, and what its institution and workforce records say. It does not evaluate permissions (IDN), run hiring (REC) or placement (CAM), hold courses (LRN), or take money (PAY). It never owns a person: a member, student or employee keeps the same account, profile, learning and credentials when they leave.

### Organization types

The type selects which modules are offered and which verification evidence is asked for. It does not change the permission model.

| Type | Typical body | Modules offered | Official evidence asked for (config by country) |
| --- | --- | --- | --- |
| `company` | Employer of any size | Hiring, corporate learning, workforce, page | Company or partnership register entry, or business tax registration |
| `startup` | Early venture, may not be registered yet | Hiring, page, link to a venture | Register entry; an unregistered venture stays unverified and cannot post jobs |
| `agency` | Recruitment or staffing firm | Hiring for clients, client units, page | Register entry and, where the law asks for one, a recruitment licence number |
| `institution` | School, college, university | Programmes, batches, students, placement, credentials | Recognition by the education regulator or affiliating university |
| `training_provider` | Academy, coaching firm | Courses, cohorts, credentials, sales | Register entry or business tax registration |
| `nonprofit` | Charity, foundation, sponsor | Grants, mentoring programmes, events | Charity, trust or society registration |
| `community_body` | Professional association, chapter | Community, events, memberships | Registration, or a letter from a parent body that is already verified |
| `incubator` | Incubator or accelerator | Ventures, mentorship, events | Registration, or a letter from a verified host institution |

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| ORG-B01 | A person may own at most 3 unverified organizations at a time (config) | Limits fake employers; assumption |
| ORG-B02 | An organization in state `active` or `restricted` always has at least one active owner. A removal, demotion or departure that would leave none is refused | An organization without an owner cannot be secured or closed |
| ORG-B03 | When the last owner's account is erased or permanently restricted, which ORG-B02 cannot refuse, the longest-serving active `org_admin` is offered ownership. If nobody accepts in 30 days (config), staff handle it as a support case with verification evidence. The same applies to a last owner who dies, is incapable or cannot recover the account, once two staff members have checked evidence of it (pending counsel confirmation of the evidence accepted). Without an active `org_admin`, staff appoint an owner only after a repeated authority check (ORG-B11) and a second approval | Prevents both orphaned tenants and silent takeover |
| ORG-B04 | Every organization record carries `org_id`. A request reads or writes only the organization of the active context. No context covers two organizations | Tenant isolation |
| ORG-B05 | One account has at most one membership in one organization. Several roles and units sit inside that membership | One place to remove access |
| ORG-B06 | A person can grant only permissions they hold themselves, and only inside their own unit scope. Only an owner can grant or remove `org_owner` | Stops privilege escalation |
| ORG-B07 | An invitation is bound to one email address, works once and expires after 14 days (config), 7 days for an ownership transfer (config). Its secret is stored only as a hash | A forwarded or old link must not open a tenant |
| ORG-B08 | Units form one tree, at most 6 levels deep including the root (config). A role granted at a unit applies to that unit and everything below it, never upwards or sideways | Predictable scope |
| ORG-B09 | A unit policy may be stricter than its parent's, never looser. No organization policy can weaken a platform rule | Central control; lawful operation |
| ORG-B10 | An unverified organization may have at most 10 members (config). It cannot publish jobs, issue credentials, confirm claims about people, sell, have its page indexed or contact candidates | An unproven body must not reach the public in its own name |
| ORG-B11 | Verification needs one item of official evidence plus one independent link between the applicant and the organization: a checked domain, a letter from an officer named in the register, or a call back to a published number. An email domain alone never verifies | Existence and authority are two different facts |
| ORG-B12 | Verification lasts 24 months (config). A change of legal name, registration number, type or country, or the replacement of all owners within 30 days, requires a new check at once | Facts go stale; takeover signal |
| ORG-B13 | Owners are reminded 60, 30 and 7 days before expiry (config). After expiry there is a 30-day grace period with full function, then state `lapsed`: no new posts, credentials or claims; existing posts and applications continue; the page says "Verification has lapsed" | Candidates in progress must not be harmed by an employer's late paperwork |
| ORG-B14 | A person who decides a verification has no membership in that organization. A rejection states its reason and can be appealed | Fairness |
| ORG-B15 | A student record belongs to the institution. The person's profile belongs to the person. They are linked only after the person accepts, and neither overwrites the other | Ownership and consent |
| ORG-B16 | A bulk import writes nothing before a person has seen the preview and confirmed it. It can be rolled back within 72 hours (config). A row changed after the import is not rolled back and is listed | Bulk mistakes are the main risk in institution data |
| ORG-B17 | When a student graduates, leaves or transfers, the record is closed with a date and reason, seats and campus eligibility end, and the institution sees nothing new about the person unless the person agrees as an alumnus | Purpose has ended |
| ORG-B18 | For learning that an employer assigned or paid for, the employer may see: assigned, due date, started, completed with its date, and passed or not passed for a mandatory test. The person is told this before they start. It never sees scores, percentage complete, notes, course questions, answers, attempts, time of day or time spent (same rule as LRN-B39) | Enough to manage training, not to watch people |
| ORG-B19 | Learning, assessments, goals, applications and mentoring that a person does in personal context are never shown to an employer, not even as a count | Private career development must be safe |
| ORG-B20 | An employee's skills appear in the workforce directory only by that person's agreement, skill by skill if wanted, and stop within 24 hours of withdrawal. Someone who has not agreed is shown as "Not shared" | Agreement is not real if refusal is visible as refusal |
| ORG-B21 | Interest in an internal opportunity is visible only to the opportunity's named reviewers. The current manager is told only when the employee has confirmed that they may be | People stop applying if their manager finds out |
| ORG-B22 | A succession list is visible only to its named editors and viewers, needs a job-related reason per entry, never uses protected characteristics, and never changes how the system treats the person elsewhere. The person receives their own entry in a data export unless the law allows it to be withheld | Accountable planning |
| ORG-B23 | Group statistics need at least 10 people in every shown cell (config, never below 10). Smaller cells, and any cell that would let one be worked out by subtraction, are suppressed | Shared privacy floor |
| ORG-B24 | Removing a member ends their access in every session within 60 seconds. Personal learning, credentials and history stay with the person | Security, and personal ownership |
| ORG-B25 | Closing an organization takes effect after 30 days (config) and can be cancelled in that time. It is refused while there are unpaid invoices, held funds, active placements, open offers, undecided applications, accepted offers not yet started, paid learners, booked sessions, open refunds or a seller balance. Two staff members can close an insolvent organization with evidence despite these; no claim is cancelled (pending counsel and finance confirmation) | Obligations to others come first |
| ORG-B26 | Staff memberships need an adult account. Student records may refer to people aged 13 to 17 only when IDN-F09 is live and a guardian link is confirmed | Shared age decision |
| ORG-B27 | An organization can see its own membership, student and workforce records. It cannot see that a member also belongs to another organization | Private affiliation |

### Permissions

Permissions, their default roles and their checks are defined in [access control](../../02-architecture/ACCESS_CONTROL.md) under the names `organizations.…` and `identity.…`. Three rights come from a relation in a record and not from a role:

| Relation | Where it is stored | What it gives |
| --- | --- | --- |
| Line manager | Manager in the workforce record | Training state and agreed skills of direct reports, nothing else |
| Named reviewer | Internal opportunity | Interest sent to that opportunity. Nobody else sees it, owners and admins included |
| Assigned faculty | Batch | Student records of that batch, read only |

### Life cycles

Organization:

```mermaid
stateDiagram-v2
  [*] --> active: created
  active --> restricted: trust action
  restricted --> active: action reversed
  active --> closing: owner closes
  closing --> active: cancelled within 30 days
  closing --> closed: waiting period ends
  restricted --> closed: staff decision, or ban final after the appeal time
  active --> closed: insolvent, two staff with evidence
  restricted --> closed: insolvent, two staff with evidence
  closed --> [*]
```

Verification request (the organization shows the outcome as `unverified`, `pending`, `verified`, `lapsed` or `revoked`):

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> submitted: evidence complete
  submitted --> in_review: reviewer takes it
  submitted --> withdrawn
  in_review --> info_requested: something is missing
  info_requested --> in_review: answered
  info_requested --> rejected: no answer in 14 days
  in_review --> approved
  in_review --> rejected
  approved --> lapsed: expiry and grace passed
  approved --> revoked: false evidence or trust action
  approved --> superseded: newer approval
```

Invitation:

```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> accepted: creates the membership
  pending --> declined
  pending --> revoked
  pending --> expired: 14 days, or 7 for an ownership transfer
```

Membership:

```mermaid
stateDiagram-v2
  [*] --> active
  active --> suspended
  suspended --> active
  active --> ended
  suspended --> ended
```

A unit is `active` or `archived`; a batch is `planned`, `active`, `completed` or `archived`. Student record:

```mermaid
stateDiagram-v2
  [*] --> active
  active --> on_leave
  on_leave --> active
  active --> graduated
  active --> left
  on_leave --> left
  active --> transferred
  graduated --> active: correction within 90 days
  left --> active: re-admitted
```

Import batch:

```mermaid
stateDiagram-v2
  [*] --> uploaded
  uploaded --> checking
  checking --> ready: preview available
  checking --> failed: file unreadable
  ready --> cancelled
  ready --> expired: 7 days without a decision
  ready --> committing: person confirms
  committing --> committed
  committing --> failed: nothing kept
  committed --> rolling_back: within 72 hours
  rolling_back --> rolled_back
  rolling_back --> partly_rolled_back: some rows changed since
```

Training recipient:

```mermaid
stateDiagram-v2
  [*] --> assigned
  [*] --> waiting_seat: no free seat
  waiting_seat --> assigned
  assigned --> started
  started --> completed
  assigned --> waived
  started --> waived
  assigned --> ended: person left
  started --> ended: person left
  waiting_seat --> ended: person left
```

Internal opportunity:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> open
  open --> filled
  open --> closed
  draft --> closed
```

Internal interest:

```mermaid
stateDiagram-v2
  [*] --> submitted
  submitted --> in_discussion
  in_discussion --> accepted
  submitted --> not_selected
  in_discussion --> not_selected
  submitted --> withdrawn
  in_discussion --> withdrawn
```

### ORG-F01 Organization creation

Creation is short on purpose: a name, a type and a country are enough to start setting up in private. Proof comes later, in ORG-F05, before anything public.

| Aspect | Specification |
| --- | --- |
| Objective | A person can open a private workspace for an organization in under 3 minutes |
| Users | Any adult signed-in person; becomes `org_owner` |
| User story | **ORG-F01.U1** As a founder I want to create my organization so that I can invite my team. **ORG-F01.U2** As an owner I want to close it so that nothing runs in our name |
| Preconditions | Verified email; second factor set up (IDN-F03) |
| Trigger | "Create an organization" in the context switcher or on the employer or institution page |
| Main flow | 1. Person enters name, type, country, website and their own position<br>2. System looks for verified organizations with the same website domain or a similar name in the country<br>3. No match is found, or the person says "This is a different organization"<br>4. System creates the organization, its root unit, the owner membership and default policies in one transaction<br>5. The person's context switches to the new organization and shows a setup list |
| Alternative flows | **Match found:** the person can ask that organization's admins for access; the request reveals no member names. **Close:** owner confirms with step-up, sees what blocks closing, and starts the 30-day period; if there is another owner, that owner must agree first. **Export:** the owner asks for a copy of the organization's records in the settings, confirms with step-up and downloads it with its list of contents (ORG-F01.R8). **Insolvent:** two staff members close it with evidence (ORG-F01.R9). **Cancel closing:** any owner, any time before the date |
| Result | Organization `active`, verification `unverified`, one owner |
| Rules | ORG-B01, ORG-B02, ORG-B03, ORG-B10, ORG-B25 |
| Input | Name, type, country, website, size band, own position |
| Output | Organization, root unit, membership, setup list |
| Permissions | Create: `organizations.organization.create`, any adult account. Edit: `organizations.settings.manage`. Close: `organizations.organization.close` with step-up. Export: `organizations.data.export` with step-up, plus the matching export permission for candidate or student records |
| Validation | Name 2 to 120 characters; web address over `https`; country supported for organizations |
| Errors | Limit reached: "You already have 3 organizations that are not verified. Verify or close one first." Closing blocked: lists each open item with a link |
| Edge cases | Two people create the same organization at once: both succeed as unverified; the first to be verified keeps the domain, the second sees a request-access offer. Double submit creates one organization |
| Depends on | IDN-F02 |
| Integrations | INT-38, INT-39, ORG-V02 on closing, ORG-V03 |
| Screens / Data / API | ORG-S01, ORG-S02, ORG-S07 / ORG-E01, ORG-E02, ORG-E03 / ORG-P01, ORG-P02, ORG-P03, ORG-P04, ORG-P05, ORG-P06 |

| ID | The system must |
| --- | --- |
| ORG-F01.R1 | Create the organization, root unit, owner membership and default policy set in one transaction, or none of them |
| ORG-F01.R2 | Refuse a fourth unverified organization owned by one account with rule ID ORG-B01 |
| ORG-F01.R3 | Compare the website's registrable domain and a normalized name with verified organizations in the same country and show up to 3 possible matches before creating |
| ORG-F01.R4 | Generate a unique lower-case handle of 3 to 30 characters, and refuse reserved words |
| ORG-F01.R5 | List every item of ORG-B25 that blocks closing, by type and count, and start the closing period only when there is none, except as in ORG-F01.R9 |
| ORG-F01.R6 | During `closing`, block new posts, orders and invitations, show the closing date to all members and let any owner cancel |
| ORG-F01.R7 | At closing, end all memberships, publish ORG-V02 with level `closed`, and keep finance and hiring records by their retention class |
| ORG-F01.R8 | Let an owner who holds `organizations.data.export` get a file of the organization's records with a list of its contents within 72 hours (config), also while the organization is restricted, unpaid or closing; include candidate records only with `recruitment.candidate.export`, and never while the organization is restricted or after a permanent ban (JOB-F06.R9), and student records only with `organizations.student.export`, and name in the list what was left out and why (pending counsel confirmation) |
| ORG-F01.R9 | Let two staff members close an insolvent organization with evidence despite the blockers, cancel no claim, end undecided applications as in JOB-F06.R10 and keep accepted offers (pending counsel and finance confirmation) |
| ORG-F01.R10 | Offer the organization type incubator with the modules and verification evidence of the role catalogue (data value incubator) (GAP-503) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F01.A1 | Given an adult with a second factor, when they submit a valid form, then the organization, root unit and owner membership exist and the context is switched | ORG-F01.T1 | E2E |
| ORG-F01.A2 | Given the policy step fails, when creation runs, then no organization, unit or membership remains | ORG-F01.T2 | integration |
| ORG-F01.A3 | Given 3 unverified organizations, when a fourth is submitted, then the answer is 422 with ORG-B01 | ORG-F01.T3 | API |
| ORG-F01.A4 | Given the same idempotency key sent twice at once, when both arrive, then one organization exists | ORG-F01.T4 | API |
| ORG-F01.A5 | Given an open offer, when an owner closes the organization, then closing is refused and the offer is listed | ORG-F01.T5 | integration |
| ORG-F01.A6 | Given an `org_admin` who is not an owner, when they call close, then the answer is 403 | ORG-F01.T6 | security |
| ORG-F01.A7 | Given an owner without `organizations.student.export`, when the export is ready, then it holds no student record and names the omission | ORG-F01.T7 | integration |
| ORG-F01.A8 | Given an insolvent organization with unpaid invoices and undecided applications / When a second staff member approves the closing with evidence / Then it is closed, the applications are `closed`, and every invoice and claim is still recorded | ORG-F01.T8 | integration |
| ORG-F01.A9 | Given an incubator, when it registers, then it can choose the type incubator | ORG-F01.T9 | API |

### ORG-F02 Members, invitations and roles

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

### ORG-F03 Units and workspaces

Before R4 an organization works only with its root unit. All records already carry a unit, so the tree can be added without changing them.

| Aspect | Specification |
| --- | --- |
| Objective | Large organizations separate campuses, departments, teams and client accounts without separate tenants |
| Users | Owners, admins, unit admins |
| User story | **ORG-F03.U1** As an admin I want units that match our structure so that people see only their part. **ORG-F03.U2** As an agency admin I want one unit per client so that client data never mixes |
| Preconditions | Verified organization; plan includes units |
| Trigger | "Units" in settings; directory sync |
| Main flow | 1. Admin adds a unit: name, kind, parent, code<br>2. Admin gives members a role at that unit<br>3. System applies the role to the unit and those below<br>4. Records created in the unit carry its ID<br>5. Members switch units from the workspace header if they hold more than one |
| Alternative flows | **Move a unit:** system shows how many people gain or lose access, then applies at once. **Archive:** requires that members, open posts and active batches are moved first. **Client unit:** kind `client` turns off inheritance from the parent; access is given by name |
| Result | Access follows the tree; reports can be cut by unit |
| Rules | ORG-B04, ORG-B06, ORG-B08, ORG-B09 |
| Input | Name, kind, parent, code, cost centre |
| Output | Tree with member and record counts |
| Permissions | `organizations.unit.manage` at or above the unit |
| Validation | Name 2 to 80 characters, unique among siblings; code unique in the organization; at most 6 levels and 2,000 units (config); no loops |
| Errors | "Move or archive the 3 units below this one first." Loop: "A unit cannot sit inside itself." |
| Edge cases | Two admins move units so that together they would form a loop: a tree lock lets one through. An archived unit's records stay readable to those who could read them. A unit admin cannot move a unit out of their own scope |
| Depends on | ORG-F02 |
| Integrations | INT-38, INT-48, ORG-V03 when scope changes |
| Screens / Data / API | ORG-S06 / ORG-E02, ORG-E03 / ORG-P20, ORG-P21, ORG-P22, ORG-P23 |

| ID | The system must |
| --- | --- |
| ORG-F03.R1 | Keep one tree per organization with exactly one root that cannot be moved or archived |
| ORG-F03.R2 | Apply a unit role to all units below, except through a `client` unit unless the role was granted there by name |
| ORG-F03.R3 | Show before a move the number of people who gain and lose access, and publish ORG-V03 for each after the move |
| ORG-F03.R4 | Refuse to archive a unit with active members, sub-units, open posts, active batches or running assignments |
| ORG-F03.R5 | Return only records of units in the caller's scope from every list, search and export |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F03.A1 | Given a role at "North campus", when the person lists students, then only those of North campus and its departments appear | ORG-F03.T1 | API |
| ORG-F03.A2 | Given a client unit, when a recruiter with a role only at the root opens it, then the answer is 404 | ORG-F03.T2 | security |
| ORG-F03.A3 | Given two concurrent moves that would form a loop, when both run, then one is refused | ORG-F03.T3 | integration |
| ORG-F03.A4 | Given a unit with an open post, when it is archived, then the request is refused and the post is named | ORG-F03.T4 | API |

### ORG-F04 Organization settings and policies

| Aspect | Specification |
| --- | --- |
| Objective | An organization sets its own rules once and they hold everywhere |
| Users | Owners, admins |
| User story | **ORG-F04.U1** As an admin I want to require a second factor so that accounts are safe. **ORG-F04.U2** As an HR lead I want hiring defaults so that every post follows them |
| Preconditions | Organization `active` |
| Trigger | "Settings" in the organization workspace |
| Main flow | 1. Admin opens a policy group<br>2. System shows the current value, where it comes from (platform, organization or unit) and who changed it last<br>3. Admin changes it and sees the effect ("12 people will have to add a second factor")<br>4. Admin saves; security policies need step-up<br>5. The new policy version applies from now or from a chosen date |
| Alternative flows | **Unit override:** a stricter value for a unit. **Domain:** admin adds a domain, publishes a DNS record or answers a code sent to an address on the domain, and system checks it |
| Result | A versioned policy that every domain reads through one interface |
| Rules | ORG-B08, ORG-B09, ORG-B12 |
| Input | Policy values, effective date, domain names |
| Output | Effective policy per unit; history |
| Permissions | `organizations.settings.read`, `organizations.settings.manage` for name, brand and domains, `organizations.policy.manage` with step-up |
| Validation | Each policy key has a type, range and platform minimum; effective date up to 90 days ahead |
| Errors | "TalentSphere needs at least 10 people in a group report. You can raise this, not lower it." |
| Edge cases | Requiring a second factor does not lock people out: they get 7 days (config) and then can only add a factor. Domain already proven by another verified organization: refused with a dispute route. A domain check that fails 3 days in a row removes the proof and tells owners |
| Depends on | ORG-F02 |
| Integrations | INT-37, INT-40; policies are read by JOB, REC, LRN, MSG and PLT-F07 |
| Screens / Data / API | ORG-S07 / ORG-E05, ORG-E01 / ORG-P24, ORG-P25, ORG-P26, ORG-P27 |

Policy keys. A key appears with the release of the feature that uses it:

| Group | Keys and defaults (config) |
| --- | --- |
| Security | `require_second_factor` true for owners and billing roles, false for others; `session_max_hours` 12; `allowed_email_domains` none; `sso_required` false (R4) |
| Hiring | `pay_range_required` true, cannot be turned off, a post may give a stated reason instead; `reapply_wait_days` 0; `offer_approvers_min` 1; `scorecard_before_discussion` true |
| Data | `candidate_retention_months` 24, may be shortened; `export_allowed_roles` owner and admin; `analytics_min_group` 10 |
| Learning | `result_visible_to_employer` false; `self_enrol_catalogue` false |
| AI | `ai_drafting` true; `ai_summaries_in_hiring` false; it cannot be turned on until the AI quality gate passes (ORG-F04.R7) |
| Branding | Logo, colour checked for contrast, email signature |

| ID | The system must |
| --- | --- |
| ORG-F04.R1 | Store each policy change as a new version with the author, time and effective date, and keep earlier versions |
| ORG-F04.R2 | Compute the effective value as the strictest of platform, organization and unit chain, and return its source |
| ORG-F04.R3 | Refuse a value below the platform minimum with 422 and the minimum |
| ORG-F04.R4 | Show the number of people affected before a security policy is saved |
| ORG-F04.R5 | Prove a domain by DNS text record or by a code to `admin`, `hostmaster` or `postmaster` at the domain, and re-check DNS weekly |
| ORG-F04.R6 | Make a policy change effective in all domains within 60 seconds |
| ORG-F04.R7 | Keep the `ai_summaries_in_hiring` switch off by default, and refuse to turn it on, at any level, until the AI summary use case has passed its evaluation and release approval (PLT-F07.R8) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F04.A1 | Given an organization retention of 12 months and a unit value of 18, when the unit policy is saved, then it is refused as looser | ORG-F04.T1 | unit |
| ORG-F04.A2 | Given a member without a second factor, when the policy starts and 7 days pass, then they reach only the page to add one | ORG-F04.T2 | E2E |
| ORG-F04.A3 | Given a domain held by a verified organization, when another adds it, then it is refused without naming the holder | ORG-F04.T3 | API |
| ORG-F04.A4 | Given a `member` role, when they call the policy operation, then the answer is 403 | ORG-F04.T4 | security |
| ORG-F04.A5 | Given a summary use case that has not passed its evaluation, when an owner turns on `ai_summaries_in_hiring`, then the answer is 422 and the value stays off | ORG-F04.T5 | API |

### ORG-F05 Organization verification

> **Proposed, not approved:** GAP-446 limits an organization while a check caused by a takeover signal is open. See the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour). The requirements below are unchanged.

| Aspect | Specification |
| --- | --- |
| Objective | People can trust that an employer or issuer exists and that the people acting for it are allowed to |
| Users | Owners, admins; `staff_verification` |
| User story | **ORG-F05.U1** As an owner I want to prove our organization so that we can hire. **ORG-F05.U2** As a reviewer I want all evidence in one place so that I decide consistently. **ORG-F05.U3** As a candidate I want to see what was checked and when |
| Preconditions | Organization `active`; step-up done |
| Trigger | "Verify your organization"; expiry reminder; change that needs a new check |
| Main flow | 1. Owner sees which evidence their type and country need<br>2. Owner enters legal name and registration number, uploads documents, proves a domain<br>3. System checks the number's format, the register where an interface exists, the domain, and duplicates<br>4. Reviewer compares evidence with independent sources and records each check as passed, failed or not possible<br>5. Reviewer approves or rejects with a reason<br>6. Organization becomes `verified` with an end date; the public page shows what was checked |
| Alternative flows | **More information:** reviewer asks a specific question; owner has 14 days. **Rejected:** reason, what to correct, new request after correction, or appeal through TRS-F03. **Re-verification:** same flow, pre-filled; the old approval stays valid while the review runs, until its grace end. **High risk:** signals from TRS-F04 require a second reviewer |
| Result | Verification state, evidence record, ORG-V01 |
| Rules | ORG-B10, ORG-B11, ORG-B12, ORG-B13, ORG-B14 |
| Input | Legal name, registration type and number, documents, domain, officer name, contact number |
| Output | Decision, checks, valid-until date |
| Permissions | `organizations.verification.submit`; `organizations.verification.decide` for staff |
| Validation | 1 to 6 files, PDF, JPEG or PNG, 10 MB each; number format by country and type; officer name required for a letter |
| Errors | "We could not find this number in the register. Check it, or upload the certificate." |
| Edge cases | Two organizations claim one registration number: both go to one reviewer; branches of the same legal entity are allowed when the first owner confirms. Register interface down: manual path, no automatic failure. Evidence proves false later: revoke and publish ORG-V02. Overseas recruitment of people in India: a licence number is asked for (reported Indian emigration rules, assumption until counsel confirms) |
| Depends on | ORG-F01, TRS-F02 |
| Integrations | INT-35, INT-40, ORG-V01, ORG-V02; INT-59 |
| Screens / Data / API | ORG-S08, ORG-S09 / ORG-E06, ORG-E01 / ORG-P28, ORG-P29, ORG-P30, ORG-P31, ORG-P32 |

| ID | The system must |
| --- | --- |
| ORG-F05.R1 | Show the exact evidence list for the organization's type and country before the person starts |
| ORG-F05.R2 | Refuse approval unless one official check and one authority check are recorded as passed |
| ORG-F05.R3 | Show the review target of 3 working days (config) and tell the owner when it is missed |
| ORG-F05.R4 | Set the end date to 24 months after approval and send reminders 60, 30 and 7 days before |
| ORG-F05.R5 | Move to `lapsed` when the 30-day grace period ends, block new posts, credentials and claims, and leave running applications untouched |
| ORG-F05.R6 | Start a new check when legal name, number, type or country changes, or when all owners change within 30 days |
| ORG-F05.R7 | Show the public: verified or not, legal name, country, kinds of evidence checked, date. Never show documents or officer names |
| ORG-F05.R8 | Refuse a reviewer who has or had in the past 24 months a membership in the organization |
| ORG-F05.R9 | Require a second reviewer when the risk level is high or the decision overturns an earlier one |
| ORG-F05.R10 | Order the review queue without any use of plan or payment (CRD-B21), and set no reviewer pay, rank or target by the share of approvals |
| ORG-F05.R11 | Send a random share (config) of organization decisions to a second reviewer who decides without seeing the first result; correct a wrong result, publishing ORG-V02 where verification is lost |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F05.A1 | Given complete evidence, when the reviewer approves, then the state is `verified`, the date is set and JOB accepts a post | ORG-F05.T1 | E2E |
| ORG-F05.A2 | Given only a proven email domain, when approval is tried, then it is refused with ORG-B11 | ORG-F05.T2 | unit |
| ORG-F05.A3 | Given a lapsed organization with 5 candidates in progress, when a recruiter opens the pipeline, then it works, and publishing a new post answers 422 | ORG-F05.T3 | integration |
| ORG-F05.A4 | Given a verified organization, when its legal name is changed, then a new request opens and the page keeps the earlier verified name until the decision | ORG-F05.T4 | integration |
| ORG-F05.A5 | Given a reviewer who was a member last year, when they open the case, then deciding is not possible | ORG-F05.T5 | security |
| ORG-F05.A6 | Given two reviewers decide at the same time, when both submit, then the second gets 412 and sees the first decision | ORG-F05.T6 | API |
| ORG-F05.A7 | Given two waiting organizations, one paying, when the work list is sorted, then the plan has no effect on the order | ORG-F05.T7 | integration |
| ORG-F05.A8 | Given a sampled organization decision, when the second reviewer opens it, then the first result is not shown until their own is recorded | ORG-F05.T8 | security |

### ORG-F06 Organization page

| Aspect | Specification |
| --- | --- |
| Objective | Visitors can judge an organization by checked facts, open roles and programmes |
| Users | Visitors, candidates, students; page editors |
| User story | **ORG-F06.U1** As a candidate I want facts about an employer so that I can decide to apply. **ORG-F06.U2** As an editor I want to preview and publish changes |
| Preconditions | Organization exists; public and indexable only when verified |
| Trigger | Opening the page from a job, credential, search or link; "Edit page" |
| Main flow | 1. Editor fills in summary, facts, places, links, benefits and pictures<br>2. Editor previews on small and wide screens<br>3. Editor publishes a version<br>4. Visitors see facts, verification, open jobs, programmes, events and people who chose to be shown |
| Alternative flows | **Institution:** adds programmes and, only when published by CAM-F08, placement outcomes. **Roll back:** editor republishes an earlier version. **Unverified:** page is visible only to members and by direct link, with the label "Not verified" |
| Result | A published version; search entry updated |
| Rules | ORG-B10, ORG-B13, ORG-B23, ORG-B27 |
| Input | Summary, sections, media, links, languages |
| Output | Public page, search document |
| Permissions | `organizations.page.manage`; reading is public |
| Validation | Summary 50 to 2,000 characters; up to 12 images with text alternatives; up to 5 links checked for safety |
| Errors | "Add a text alternative to each picture before publishing." |
| Edge cases | A person is listed as staff only if they allow it in their own profile and their membership is active. Restricted organization: page shows a neutral notice and no jobs. Placement rates without a published report are held for review. Paid plans add layout options, never a badge that looks like verification |
| Depends on | ORG-F05 |
| Integrations | INT-41, INT-35 |
| Screens / Data / API | ORG-S10, ORG-S11 / ORG-E07 / ORG-P33, ORG-P34, ORG-P35 |

| ID | The system must |
| --- | --- |
| ORG-F06.R1 | Mark each fact with its source: "Checked by TalentSphere on {date}" or "Stated by the organization" |
| ORG-F06.R2 | Allow search engines only for verified, unrestricted organizations |
| ORG-F06.R3 | Keep drafts separate from the published version and keep the last 20 versions |
| ORG-F06.R4 | List open jobs, programmes and events from their owning domains at reading time, not copied into the page |
| ORG-F06.R5 | Show a person under "People" only with that person's setting and an active membership, and remove them within 1 hour when either ends |
| ORG-F06.R6 | Answer the public page within 500 ms at the 95th percentile (target) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F06.A1 | Given a verified organization, when a visitor opens the page, then checked and stated facts are told apart by text, not only by colour | ORG-F06.T1 | accessibility |
| ORG-F06.A2 | Given an unverified organization, when a search engine requests the page, then it is marked not to be indexed | ORG-F06.T2 | API |
| ORG-F06.A3 | Given a listed employee who leaves, when 1 hour has passed, then the page does not show them | ORG-F06.T3 | integration |
| ORG-F06.A4 | Given a picture without a text alternative, when the editor publishes, then it is refused and the picture is named | ORG-F06.T4 | UI |

### ORG-F07 Institution administration

An institution's file is often a spreadsheet with mistakes in it. The import therefore treats the file as a proposal: check, show, confirm, and allow a way back.

| Aspect | Specification |
| --- | --- |
| Objective | An institution keeps correct programme, batch, student and faculty records that placement, learning and credentials can rely on |
| Users | `institution_admin`, `faculty`, `placement_officer`; students |
| User story | **ORG-F07.U1** As an institution admin I want to import a batch and see errors before anything is saved. **ORG-F07.U2** As faculty I want to see my batches only. **ORG-F07.U3** As a student I want to see and dispute what my institution records about me. **ORG-F07.U4** As a graduate I want my institution's access to end |
| Preconditions | Verified organization of type `institution` or `training_provider` |
| Trigger | "Programmes", "Students", "Import"; student opens an institution invitation |
| Main flow | 1. Admin creates a programme (award, field, duration) and a batch (intake, end date, unit)<br>2. Admin assigns faculty to the batch<br>3. Admin uploads a file and matches its columns<br>4. System checks every row and shows: new, changed (old and new value), unchanged, error, possible duplicate<br>5. Admin corrects in the preview or uploads again, chooses to skip rows with errors, and confirms<br>6. System writes the accepted rows and sends invitations if chosen<br>7. Each student accepts the link between their account and the record |
| Alternative flows | **Single student:** form instead of file. **Roll back:** within 72 hours, with a list of rows that cannot be undone. **Status change:** one student or a whole batch. **Student disputes a field:** the request goes to the admin; the student's note stays beside the field until resolved. **Declines the link:** the record stays unlinked and the person is not asked again for 180 days |
| Result | Records with history; ORG-V05 for each status change |
| Rules | ORG-B06, ORG-B08, ORG-B15, ORG-B16, ORG-B17, ORG-B26 |
| Input | Programme, batch and student fields; CSV or XLSX file |
| Output | Preview, result report, error file with a reason column |
| Permissions | `organizations.program.manage`, `organizations.student.read`, `organizations.student.manage`, `organizations.student.import`; error files with records need `organizations.student.export` |
| Validation | File up to 20 MB and 20,000 rows (config), UTF-8 or detected encoding; student number unique in the institution; end date after start; grade scale known; cells that start with `=`, `+`, `-` or `@` are treated as text |
| Errors | Per row: "Row 214: batch CS-2027 does not exist." Whole file: "We could not read this file. Save it as CSV and try again." |
| Edge cases | Same student twice in one file: both rows are errors. Student number reused for another person: shown as a changed name and needs a tick per row. Two imports at once on the same batch: the second waits and re-checks its preview before writing. Record changed between preview and confirmation: that row is held back. Person already linked in another institution: allowed, and neither sees the other. Before IDN-F09 is live, rows with an age under 18 are errors |
| Depends on | ORG-F02 |
| Integrations | INT-25, INT-40, ORG-V05, ORG-V03 for faculty |
| Screens / Data / API | ORG-S12, ORG-S13, ORG-S14, ORG-S15 / ORG-E08, ORG-E09, ORG-E10, ORG-E14 / ORG-P36, ORG-P37, ORG-P38, ORG-P39, ORG-P40, ORG-P41, ORG-P42, ORG-P43, ORG-P44, ORG-P45, ORG-P46, ORG-P47, ORG-P48, ORG-P49, ORG-P50, ORG-P51, ORG-P52 |

| ID | The system must |
| --- | --- |
| ORG-F07.R1 | Check a file of 5,000 rows in at most 60 seconds and show progress (target) |
| ORG-F07.R2 | Write nothing to student records before confirmation |
| ORG-F07.R3 | Classify each row as `new`, `changed`, `unchanged`, `error` or `possible_duplicate`, with field-level old and new values |
| ORG-F07.R4 | Match rows by student number first, then propose, never decide, matches by email or by name and birth date |
| ORG-F07.R5 | Commit all accepted rows as one unit: after a failure, no accepted row remains, and the batch says `failed` |
| ORG-F07.R6 | Reverse an import within 72 hours by restoring the earlier values, and leave and list rows that changed later or whose student already accepted a link |
| ORG-F07.R7 | Link a record to an account only after the person accepts, and show the person each stored field and who can see it |
| ORG-F07.R8 | On `graduated`, `left` or `transferred`: set the end date, publish ORG-V05, end sponsored seats at the end of the paid period or after 30 days, whichever is sooner, and stop showing the person's profile data to the institution |
| ORG-F07.R9 | Limit `faculty` to the batches they are assigned to |
| ORG-F07.R10 | Give the student a dispute action on every field, and escalate a dispute to the owner when it is open for 30 days |
| ORG-F07.R11 | Let an admin void a never-claimed student record with a reason and remove its personal data (GAP-474) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F07.A1 | Given a file with 480 good and 20 faulty rows, when the admin skips errors and confirms, then 480 records are written and an error file has 20 rows with reasons | ORG-F07.T1 | E2E |
| ORG-F07.A2 | Given a preview, when the admin closes the page, then no student record has changed | ORG-F07.T2 | integration |
| ORG-F07.A3 | Given a commit that fails at row 300, when it ends, then none of the rows is kept | ORG-F07.T3 | integration |
| ORG-F07.A4 | Given an import 10 hours ago and 2 rows edited since, when it is rolled back, then all other rows are restored, 2 are listed and the state is `partly_rolled_back` | ORG-F07.T4 | integration |
| ORG-F07.A5 | Given faculty of batch A, when they open a student of batch B, then the answer is 404 | ORG-F07.T5 | security |
| ORG-F07.A6 | Given a student who graduates, when 30 days pass, then sponsored seats have ended, their account and certificates remain, and new profile changes are not visible to the institution | ORG-F07.T6 | E2E |
| ORG-F07.A7 | Given a cell with `=HYPERLINK(...)`, when the error file is opened, then the cell is plain text | ORG-F07.T7 | security |
| ORG-F07.A8 | Given a record created for the wrong person and not claimed, when the admin voids it, then the personal data is gone and the void is logged | ORG-F07.T8 | security |

### ORG-F08 Corporate learning

Employees learn on one account for life. The design question is what the employer may see. The answer is fixed in ORG-B18 and ORG-B19, shown to the person before they start, and cannot be widened by a contract.

| Aspect | Specification |
| --- | --- |
| Objective | An employer trains its people and can show that training was done, without watching them learn |
| Users | `learning_admin`, line managers, employees |
| User story | **ORG-F08.U1** As a learning lead I want to assign a path to a group with a due date. **ORG-F08.U2** As a manager I want to see who has finished. **ORG-F08.U3** As an employee I want to know what my employer sees, and keep what I earned when I leave |
| Preconditions | Learning seats or course licences available (PAY-F05); course allows organization purchase |
| Trigger | "Assign learning"; a person joins a unit with a standing assignment |
| Main flow | 1. Learning lead chooses a course or path<br>2. Chooses people by unit, by position or by name<br>3. Sets due date, purpose, whether it is required, and whether pass or fail is reported<br>4. System shows seats needed and free, and people who cannot be assigned<br>5. Lead confirms; ORG-V04 is published; LRN creates funded enrolments<br>6. Employee sees the assignment, its reason and the "What your employer sees" panel<br>7. Progress returns as the permitted fields only |
| Alternative flows | **Standing assignment:** new unit members are added on joining. **Already completed:** counted if the employee reports it and it is within the validity set by the lead. **Waive:** with a reason. **Not enough seats:** save as draft, buy more, or confirm for as many people as there are seats; the others are listed as "Waiting for a seat". **Employee leaves:** seat returns; the person keeps completed courses and certificates, and may continue unfinished courses at their own cost |
| Result | Funded enrolments, reports by unit |
| Rules | ORG-B18, ORG-B19, ORG-B23, ORG-B24 |
| Input | Content, people, due date, purpose, reporting options |
| Output | Assignment status, report, export |
| Permissions | `organizations.training.assign`, `organizations.training.read`; line manager for direct reports |
| Validation | Up to 5,000 people per assignment (config); due date at least 1 day ahead; purpose 10 to 300 characters |
| Errors | "You need 14 more seats. Remove people or add seats." |
| Edge cases | Employee already has the course: LRN keeps one enrolment. The assignment is linked to it, and earlier progress is counted, only after the employee agrees. Until then the lead sees "Assigned". Course withdrawn: recipients keep access until the due date and the lead is told. Reporting option changed after start: applies only to people who have not started. Two assignments of the same course: one enrolment, both report |
| Depends on | ORG-F03, LRN-F02, PAY-F05 |
| Integrations | INT-27, INT-39, ORG-V04; consumes LRN-V02, LRN-V03, LRN-V05 (LRN-V05 leads to a private reminder to the employee, not to the employer) |
| Screens / Data / API | ORG-S16, ORG-S17, ORG-S18 / ORG-E11 / ORG-P53, ORG-P54, ORG-P55, ORG-P56, ORG-P57 |

| ID | The system must |
| --- | --- |
| ORG-F08.R1 | Show the seat shortage before confirmation, reserve a seat per recipient without overselling, and list each person without a seat with the cause `no_seat` |
| ORG-F08.R2 | Cause one funded enrolment per person and course, even when the event is delivered twice |
| ORG-F08.R3 | Show the employee, before the first lesson, the list of fields the employer sees, with the reporting option for results |
| ORG-F08.R4 | Return to the employer only the fields listed in ORG-B18; no operation, export or event may hold another field |
| ORG-F08.R5 | Never include personal-context learning in any employer view, and give no hint that it exists |
| ORG-F08.R6 | Send reminders 7 days and 1 day before the due date and 1 day after, to the employee only |
| ORG-F08.R7 | On departure, set unfinished recipients to `ended`, release the seat and leave completed learning with the person |
| ORG-F08.R8 | Suppress unit totals under 10 people for viewers who are not the learning lead or the direct manager of those people |
| ORG-F08.R9 | Define close, cancel and remove recipient for a training assignment: release unused seats, keep the employee's progress, stop reminders and tell the employee (GAP-468) |
| ORG-F08.R10 | Let the lead accept an equivalent activity as completion of mandatory training, with a reason, as the equal alternative to the course (GAP-515) |
| ORG-F08.R11 | Assign single courses without learning paths, and offer a path as a choice only where LRN-F07 is released (GAP-521) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F08.A1 | Given 50 people and 50 free seats, when the lead assigns a path, then 50 funded enrolments exist and 50 seats are used | ORG-F08.T1 | E2E |
| ORG-F08.A2 | Given an employee who also takes a private course, when the lead opens or exports any report, then that course does not appear in any form | ORG-F08.T2 | security |
| ORG-F08.A3 | Given ORG-V04 delivered twice, when LRN handles it, then there is one enrolment per person | ORG-F08.T3 | integration |
| ORG-F08.A4 | Given result reporting off, when an employee fails, then the lead sees "In progress" and no attempt count | ORG-F08.T4 | API |
| ORG-F08.A5 | Given an employee who leaves with one finished and one open course, when removal completes, then the certificate stays, the open course asks the person to pay to go on, and one seat is free | ORG-F08.T5 | E2E |
| ORG-F08.A6 | Given a line manager, when they ask for the training of a person who is not their report, then the answer is 404 | ORG-F08.T6 | security |
| ORG-F08.A7 | Given 100 people and 90 free seats, when the lead confirms, then 90 seats are taken, 10 people are listed with `no_seat` and can be retried | ORG-F08.T7 | integration |
| ORG-F08.A8 | Given an assignment with an unfinished recipient, when the lead removes them, then the seat is free, progress stays and no reminder is sent | ORG-F08.T8 | integration |
| ORG-F08.A9 | Given an employee who did an equivalent activity, when the lead accepts it, then the assignment is complete and records the activity | ORG-F08.T9 | API |
| ORG-F08.A10 | Given a release without LRN-F07, when a lead creates an assignment, then a course can be assigned and no path is offered | ORG-F08.T10 | integration |

### ORG-F09 Workforce directory and skills

| Aspect | Specification |
| --- | --- |
| Objective | An organization can find who can do what, from skills people agreed to share |
| Users | `people_admin`, managers, employees |
| User story | **ORG-F09.U1** As an HR lead I want to find colleagues with a skill for a project. **ORG-F09.U2** As an employee I want to choose which skills my employer sees and change my mind |
| Preconditions | Active membership with a workforce record; plan includes workforce |
| Trigger | "Workforce" in the workspace; "Share skills with {organization}" in the employee's settings |
| Main flow | 1. Work facts (position, unit, manager, start date) come from the directory sync, an import or a form<br>2. Employee is invited once to share skills<br>3. Employee sees each skill with its evidence level and chooses all, some or none<br>4. HR searches by skill, level and unit<br>5. Results show agreed skills with their evidence level and date |
| Alternative flows | **Withdraw:** skills leave search within 10 seconds, and exports and saved lists within 24 hours. **Correct work facts:** employee sends a correction. **Employer's confirmation:** a confirmed contribution can be offered to the employee's skill record as E2; the employee accepts or not |
| Result | Directory of work facts for all employees, and skills for those who agreed |
| Rules | ORG-B19, ORG-B20, ORG-B23, ORG-B27 |
| Input | Work facts; sharing choice per skill |
| Output | Directory, skill search, coverage by unit |
| Permissions | `organizations.workforce.read`, `organizations.workforce.manage`; the employee controls sharing |
| Validation | Manager is an active member and not the person; no loops in reporting lines; one record per membership |
| Errors | "No shared skills match. Some colleagues have not shared skills." |
| Edge cases | Fewer than 10 people in a coverage cell: suppressed. Skill revoked at source: removed on SKL-V02. Contract staff: kind `contractor`, same rules. Employee leaves: sharing ends that day, work facts are kept by the retention class |
| Depends on | ORG-F03, SKL-F03 |
| Integrations | INT-22, INT-37, INT-48; consumes SKL-V02 and REC-V04 |
| Screens / Data / API | ORG-S14, ORG-S19, ORG-S20 / ORG-E12, ORG-E14 / ORG-P58, ORG-P59, ORG-P60 |

| ID | The system must |
| --- | --- |
| ORG-F09.R1 | Keep sharing off until the employee turns it on, and record the choice as consent with purpose `workforce_skills` for that organization |
| ORG-F09.R2 | Show "Not shared" in the same way for people who refused, withdrew or never answered |
| ORG-F09.R3 | Remove withdrawn skills from search within 10 seconds, and from lists and future exports within 24 hours |
| ORG-F09.R4 | Show each skill with evidence level, date and source type, and no total score or rank for the person |
| ORG-F09.R5 | Never offer sharing status as a filter, a column in an export or a statistic by unit |
| ORG-F09.R6 | After REC-V04, prepare an invitation that opens 14 days before the start date (config), create the workforce record as `starting` when the person accepts, and set it `active` on the start date |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F09.A1 | Given an employee who shares 2 of 8 skills, when HR opens the record, then 2 skills are shown and nothing says that there are more | ORG-F09.T1 | security |
| ORG-F09.A2 | Given a withdrawal, when 24 hours pass, then a search for that skill does not return the person | ORG-F09.T2 | integration |
| ORG-F09.A3 | Given a unit of 7, when coverage is opened, then the cell says "Too few people to show" | ORG-F09.T3 | unit |
| ORG-F09.A4 | Given a manager of another unit, when they open the person's record, then the answer is 404 | ORG-F09.T4 | security |

### ORG-F10 Internal mobility

| Aspect | Specification |
| --- | --- |
| Objective | People can move inside the organization without risk, and leaders can plan for key roles |
| Users | Employees, `people_admin`, hiring managers |
| User story | **ORG-F10.U1** As an employee I want to see internal roles and projects and ask in confidence. **ORG-F10.U2** As a hiring manager I want to offer work to colleagues first. **ORG-F10.U3** As an HR lead I want a succession view for key roles |
| Preconditions | Active workforce record; plan includes workforce |
| Trigger | "Opportunities at {organization}"; "New internal opportunity" |
| Main flow | 1. Manager describes a role, project, secondment or rotation, with needed skills, time and reviewers<br>2. Opens it to the whole organization or chosen units, optionally before public posting<br>3. Employee sees it with an explained fit based on their own private skill record, computed for them only<br>4. Employee sends interest, choosing which skills and note to include<br>5. Reviewers discuss with the employee<br>6. When selected, the employee confirms that the current manager may be told; start date is agreed; the workforce record changes |
| Alternative flows | **Role with a job post:** interest becomes an internal application in JOB and REC through INT-46, marked confidential. **Withdraw:** at any time. **Succession:** HR names a key role, adds people with a reason and readiness ("ready now", "in 1 to 2 years", "later") and reviews every 12 months |
| Result | Move recorded, or a private end without trace to the manager |
| Rules | ORG-B19, ORG-B20, ORG-B21, ORG-B22, ORG-B23 |
| Input | Opportunity fields; interest note; succession entries |
| Output | Internal list, interest list for reviewers, succession view |
| Permissions | Employees read and express interest; `organizations.internal_opportunity.manage`; named reviewers read interest; `organizations.succession.manage` with step-up |
| Validation | Title 5 to 120 characters; 1 to 5 reviewers; note up to 1,000 characters |
| Errors | "One of the reviewers is your current manager. You can still send your interest, or ask HR for another reviewer." |
| Edge cases | Manager is a reviewer: warning before sending, and HR can replace the reviewer. Notification on a shared screen: neutral text "You have a message about an opportunity". Reviewer leaves: loses access and HR names another. Employee leaves the organization: open interest is withdrawn |
| Depends on | ORG-F09, JOB-F01 |
| Integrations | INT-46; consumes REC-V04 |
| Screens / Data / API | ORG-S21, ORG-S22 / ORG-E13, ORG-E15, ORG-E16 / ORG-P61, ORG-P62, ORG-P63, ORG-P64, ORG-P65, ORG-P66, ORG-P67, ORG-P68, ORG-P69 |

| ID | The system must |
| --- | --- |
| ORG-F10.R1 | Show interest only to the named reviewers, not to admins, owners or the current manager |
| ORG-F10.R2 | Show the employee the reviewers' names and warn when one is their manager, before sending |
| ORG-F10.R3 | Require the employee's own confirmation before the current manager is told |
| ORG-F10.R4 | Compute fit for the employee's own eyes; reviewers get only what the employee included |
| ORG-F10.R5 | Open an internal role to employees for the set head start of 0 to 30 days before the public post goes live |
| ORG-F10.R6 | Keep each succession entry with author, job-related reason and review date, and log every view |
| ORG-F10.R7 | Let either side withdraw an accepted internal move before its start date, and tell open applicants when the role is filled or closed (GAP-476) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F10.A1 | Given an employee's interest, when their manager opens any screen, report or notification, then nothing shows it | ORG-F10.T1 | security |
| ORG-F10.A2 | Given a selected employee who has not confirmed, when the reviewer tries to inform the manager in the system, then it is refused | ORG-F10.T2 | API |
| ORG-F10.A3 | Given a 10-day head start, when an outside visitor searches on day 5, then the role is not found | ORG-F10.T3 | integration |
| ORG-F10.A4 | Given a succession list, when an `org_owner` who is not a viewer opens it, then the answer is 404 | ORG-F10.T4 | security |
| ORG-F10.A5 | Given an accepted internal move not yet started, when the employee withdraws, then the role reopens and reviewers are told | ORG-F10.T5 | integration |

### ORG-F11 Organization analytics

| Aspect | Specification |
| --- | --- |
| Objective | Leaders see whether hiring, learning and placement work, without exposing individuals |
| Users | Leaders, analysts, programme leads |
| User story | **ORG-F11.U1** As a leader I want to see use and outcomes by unit. **ORG-F11.U2** As an analyst I want an export with definitions |
| Preconditions | Plan includes analytics; metric definitions published by PLT-F09 |
| Trigger | "Insights" in the workspace; scheduled report |
| Main flow | 1. User chooses a topic: people, hiring, learning, skills, placement, spend<br>2. System shows metrics with their definition, period and data time<br>3. User cuts by unit, period or programme<br>4. System suppresses small groups<br>5. User exports the table or schedules a monthly report |
| Alternative flows | **Return on learning:** spend per completion and validated skills gained are shown side by side; no money value is invented. The organization may enter its own value per outcome, labelled as its own input |
| Result | A view or file with definitions and suppression notes |
| Rules | ORG-B08, ORG-B19, ORG-B21, ORG-B23 |
| Input | Topic, period, cuts |
| Output | Charts with table view, CSV |
| Permissions | `organizations.analytics.read` in unit scope; export needs a role in the policy `export_allowed_roles` |
| Validation | Period up to 36 months; at most 2 cuts at a time |
| Errors | "Too few people to show" in place of a number |
| Edge cases | Person moves unit: counted in the unit at the time. Erased person: stays in past totals without identity. A filter that isolates one person: suppressed like any small cell |
| Depends on | PLT-F09 |
| Integrations | INT-37; reads metric results from PLT |
| Screens / Data / API | ORG-S23 / ORG-E03, ORG-E11, ORG-E12, PLT-E12 / ORG-P70, ORG-P71 |

| ID | The system must |
| --- | --- |
| ORG-F11.R1 | Suppress every cell under 10 people and enough other cells in the same row or column that it cannot be computed |
| ORG-F11.R2 | Show definition, numerator, denominator, period and time of the last update with each metric |
| ORG-F11.R3 | Offer no metric or cut that uses protected characteristics, sharing refusals or private learning, and none on internal interest under the floor |
| ORG-F11.R4 | Produce exports with the same suppression, and record who exported what |
| ORG-F11.R5 | Refresh at least once a day and show the time |
| ORG-F11.R6 | Show every scheduled report with its owner and recipients, let a permitted person stop it, and end or reassign it when the owner loses the role (GAP-470) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F11.A1 | Given units of 40 and 6 and a shown total of 46, when cut by unit, then both unit cells are suppressed | ORG-F11.T1 | unit |
| ORG-F11.A2 | Given a unit analyst, when they ask for another unit, then the answer is 404 | ORG-F11.T2 | security |
| ORG-F11.A3 | Given an export, when it is opened, then it has definitions, period and suppression notes | ORG-F11.T3 | integration |
| ORG-F11.A4 | Given a chart, when used with a screen reader, then the same numbers are in a table | ORG-F11.T4 | accessibility |
| ORG-F11.A5 | Given a schedule whose owner lost the role, when the role change is applied, then the report is not sent until a permitted owner takes it | ORG-F11.T5 | security |

## PAY — Commerce and finance

PAY decides what is sold, at which price, who may use what they bought, who is owed what, and what the books say. Other domains place an order, react to a result and never hold payment state. PAY does not decide course completion (LRN), session outcomes (MNT), milestone acceptance or disputes about work (FRL), or advertising rules (JOB). TalentSphere never pools customers' money: a licensed payment partner collects, holds and splits it, and PAY keeps an exact mirror. Card data never reaches TalentSphere; PAY stores only the partner's token.

### Business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| PAY-B01 | Prices, limits, commissions, taxes and periods are dated configuration. A published version is never edited; a change is a new version approved by a second person | Every past sale can be explained |
| PAY-B02 | The buyer sees item price, discount, tax, total, renewal date and refund rule before paying. No paid extra is pre-selected, no fee appears at the last step, and no invented scarcity or countdown is shown | Fair dealing; reported Indian dark-pattern rules (assumption until counsel confirms) |
| PAY-B03 | An order line copies price, discount, tax treatment, commission rule and refund rule at the moment of sale. Later changes never touch it | No later surprises |
| PAY-B04 | Access is granted only on the partner's signed confirmation, checked by reading the payment from the partner (INT-49), or on an approved credit invoice, never on the browser's return | A browser can lie or close |
| PAY-B05 | A price shown at checkout is held for 30 minutes (config). A seat or time slot that its domain holds for less time shortens this. After that the order expires and is priced again | Limits stale prices |
| PAY-B06 | A line takes one coupon at most. A coupon may be used together with one grant; the coupon is applied first, then the grant. A price never goes below zero. Total discount paid by a seller is limited by the seller's own floor | Predictable stacking |
| PAY-B07 | A discount states who pays for it: platform, seller or sponsor. Commission is computed on the price after seller-funded discount and before platform-funded or sponsor-funded discount | A seller is not charged for a gift by others |
| PAY-B08 | A shown earlier price is the lowest price of the last 30 days (config), otherwise no comparison is shown | Honest discounts |
| PAY-B09 | One trial per person or organization and plan family. Trials last 14 days (config), need no payment method, and end on the free plan unless the buyer chose to continue | No trap |
| PAY-B10 | A renewal is announced 7 days before a monthly and 30 days before a yearly charge (config) with amount, date and a cancel link. The bank's own notice for recurring debits, reported in India as at least 24 hours before, comes on top and is monitored | Prior notice; assumption until counsel confirms |
| PAY-B11 | A recurring debit above the amount that needs new approval by the payer, reported in India as INR 15,000, is sent as a payment request instead of an automatic charge (config by country and method) | Reported e-mandate framework, assumption |
| PAY-B12 | An upgrade starts at once and charges the difference for the rest of the period. A downgrade starts at the period end | The buyer never loses paid value |
| PAY-B13 | When use is above a new, lower limit, nothing is deleted. New items are blocked. The owner has 14 days (config) to choose what stays active; then the most recently used items stay active and the rest are paused. Running applications, attempts and enrolments always finish | People other than the payer must not be harmed |
| PAY-B14 | A failed renewal is retried 4 times in 14 days (config) with full access. Then the plan ends and the free limits apply | Most failures are accidental |
| PAY-B15 | Cancelling takes at most as many steps as subscribing, in the same place, with no call or chat. One optional question and one alternative may be shown, never as an obstacle. Access lasts until the paid period ends | Cancellation as easy as sign-up |
| PAY-B16 | People under 18 cannot buy, sell or be sent to checkout. A guardian or an institution can pay for them | Shared age decision |
| PAY-B17 | A seller can publish a paid offer only when the seller account is `active`: identity checked (CRD-F05), partner checks passed, tax details complete | Prevents earnings that cannot be paid |
| PAY-B18 | Earnings become payable after a hold: 15 days after a course or membership sale, 3 days after a mentoring session or event has ended (config). The hold is never shorter than the refund window | Money must be there for refunds |
| PAY-B19 | Payouts run weekly when the payable balance is at least INR 500 (config). Below that, the balance is carried over and paid out in full on closing the account | Transfer cost |
| PAY-B20 | A returned or failed payout goes back to the seller's balance. A temporary fault is retried once the next working day; a wrong account needs correction by the seller with step-up | No lost money |
| PAY-B21 | A seller's negative balance is settled from future earnings only. No debit from the seller's bank without agreement. After 90 days (config) finance reviews it: wait, agree on repayment, or write off with a second approval. Finance may also write off an overdue invoice. A write-off needs a reason, evidence and a second person, and the debt stays visible | Fairness and control |
| PAY-B22 | Money for freelance work is held only by the licensed partner. TalentSphere cannot spend, pool or earn interest on it. It leaves the hold only by the client's acceptance, the contract's automatic acceptance, agreement of both parties, or a decided dispute | Reported payment-aggregator rules; trust |
| PAY-B23 | A refund goes back to the original payment method. If that is closed, finance may approve a transfer to an account in the buyer's own name | Stops laundering and fraud |
| PAY-B24 | The sum of refunds, lost disputes and credit notes never exceeds the amount paid; a credit note whose document is replaced by a corrected one does not count. A line can have only one open refund request | Correctness |
| PAY-B25 | Default refund rules by product kind are in the table below. A rule in the law or a failure by the platform or seller always wins over them | Clear expectations |
| PAY-B26 | A refund reverses seller earning, commission and taxes in the same proportion and ends the access that this purchase gave. Access from another source stays. It never revokes a credential by itself | Consistent books; learning is a fact |
| PAY-B27 | A card or bank dispute freezes the seller's share at once. No refund can be sent for the same payment while it is open. For money held for a contract it also freezes the held fund and stops automatic acceptance; the bank result ends this: lost, the fund is `returned`; won, it is `secured` again, or stays `frozen` while a work dispute is open. Both parties are told each time | No double return |
| PAY-B28 | Fiscal documents have unbroken numbers per legal entity, document type and financial year. An issued document is never changed or deleted; a credit note corrects it | Reported tax practice |
| PAY-B29 | Tax and withholding rates come from dated rules approved by finance. Reported Indian rates (GST on services, 0.5% collection at source and 0.1% deduction at source for operators) are only starting assumptions and need a tax adviser's approval before use | Tax law decides, not code |
| PAY-B30 | Every ledger entry has at least two postings whose debits and credits are equal in each currency. Entries are only added. A mistake is corrected by a reversing entry and a new one | Books that can be audited |
| PAY-B31 | A closed month accepts no entries. A correction is posted in the open month with a reference to the original | Stable reports |
| PAY-B32 | Ledger, partner report and bank statement are compared daily. Every difference becomes an exception with an owner. Only rounding of up to 1.00 per currency and day (config) is posted automatically | Differences are found while they can be explained |
| PAY-B33 | A partner message is accepted only with a valid signature, stored before it is processed, applied once, and never moves a payment backwards | Messages arrive late, twice and out of order |
| PAY-B34 | A person never approves their own price, refund, credit, payout release, adjustment or month end | Separation of duties |
| PAY-B35 | One seat belongs to one active member at a time. A seat can be moved at any time, at most twice in 30 days per seat (config). Ending a membership frees the seat | Prevents seat sharing |
| PAY-B36 | Buying on credit needs approved terms and a limit. An invoice overdue by 30 days (config) blocks new purchases; after 60 days paid limits fall to the free plan. Candidates, students and learners in progress are never cut off | Credit risk stays with the contract parties |
| PAY-B37 | Evidence strength, verification, reviews, search rank outside marked places, refusal reasons and people's data are not products and cannot be entered in the catalogue | Trust is the product |

Default refund rules (config, shown at checkout and copied to the order line):

| Product kind | Buyer's own request | Seller or platform fault |
| --- | --- | --- |
| Course | Full, within 14 days and with at most 30% of required items opened; a course with an issued certificate counts as fully used | Full, also for a cohort stopped for a reason of the provider or platform, and for a learner who can no longer finish a course withdrawn under LRN-B45 (pending finance confirmation) |
| Mentoring session | Full until 24 hours before; 50% until 2 hours before; then none | Full if the mentor cancels or does not come |
| Event ticket | By the option the organizer chose before the first sale (EVT-B08); full until 48 hours before if none was chosen. After a postponement, full while there is no new date and until 7 days after it is announced, or until the new start if earlier (EVT-B04) | Full on cancellation, also when no date is set within 90 days of a postponement; choice of refund or new date on a move (pending finance confirmation) |
| Plan, monthly | Not refunded; access to the period end | The part not delivered |
| Plan, yearly | Full within 14 days of the first purchase or a renewal; then not refunded | The part not delivered |
| Job promotion | The part not yet delivered | Full for the affected days |
| Assessment credits | Unused credits within 14 days | Voided attempts are credited back |
| Community membership | As plan, monthly or yearly | The part not delivered |
| Freelance milestone | By agreement or dispute decision (FRL-F06) | By dispute decision |

### Permissions

Names and default roles are in [access control](../../02-architecture/ACCESS_CONTROL.md) under `payments.…`. A person acts on their own orders, plans and seller account as owner of the record. For an organization, the acting context must hold the permission. Sensitive staff actions need a written reason and a second person.

### Life cycles

Order:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> awaiting_approval: organization needs approval
  awaiting_approval --> awaiting_payment
  awaiting_approval --> cancelled: refused
  draft --> awaiting_payment: buyer confirms
  draft --> expired: 30 minutes
  awaiting_payment --> paid: signed confirmation
  awaiting_payment --> on_account: credit invoice issued
  awaiting_payment --> expired
  awaiting_payment --> cancelled
  draft --> paid: total is zero
  on_account --> paid: invoice settled
  expired --> paid: late confirmation, still deliverable
  paid --> partly_refunded
  paid --> refunded
  on_account --> cancelled: credited in full
  partly_refunded --> refunded
```

Payment attempt:

```mermaid
stateDiagram-v2
  [*] --> created
  created --> action_required: approval by the payer
  created --> processing
  action_required --> processing
  processing --> succeeded
  processing --> failed
  processing --> unknown: no answer in 15 minutes
  unknown --> succeeded: asked the partner
  unknown --> failed: asked the partner
  created --> abandoned
  action_required --> abandoned
```

Subscription:

```mermaid
stateDiagram-v2
  [*] --> trialing
  [*] --> active
  trialing --> active: buyer chose to continue
  trialing --> ended: trial over
  active --> past_due: renewal failed
  past_due --> active: paid
  past_due --> ended: 14 days
  active --> ended: period end after cancellation
```

Entitlement:

```mermaid
stateDiagram-v2
  [*] --> scheduled
  [*] --> active
  scheduled --> active
  active --> grace: renewal failed
  grace --> active
  grace --> ended
  active --> ended: period over or seat moved
  active --> revoked: refund, lost dispute or abuse
```

Price:

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> in_approval
  in_approval --> draft: sent back
  in_approval --> scheduled: approved
  scheduled --> active: start date
  scheduled --> retired: withdrawn
  active --> retired: replaced or withdrawn
```

Seller account and payout:

```mermaid
stateDiagram-v2
  [*] --> in_progress
  in_progress --> in_review: details complete
  in_review --> active
  in_review --> in_progress: more needed
  in_review --> refused
  active --> restricted: check expired or risk
  restricted --> active
  active --> closed: balance settled
  restricted --> closed
```

```mermaid
stateDiagram-v2
  [*] --> scheduled
  scheduled --> held: risk or finance
  held --> scheduled: released
  scheduled --> sent
  scheduled --> cancelled
  sent --> settled
  sent --> failed
  settled --> returned: bank sends it back
```

Refund and payment dispute:

```mermaid
stateDiagram-v2
  [*] --> requested
  requested --> declined: rule not met, with reason
  requested --> awaiting_approval: above limit or exception
  requested --> approved: rule met
  awaiting_approval --> approved
  awaiting_approval --> declined
  approved --> processing
  processing --> succeeded
  processing --> failed
  failed --> processing: retried or other account
  succeeded --> failed: partner reports failure
```

```mermaid
stateDiagram-v2
  [*] --> opened
  opened --> evidence_sent
  opened --> accepted: we agree or deadline passed
  evidence_sent --> won
  evidence_sent --> lost
  accepted --> [*]
```

Held fund, invoice and accounting period:

```mermaid
stateDiagram-v2
  [*] --> requested
  requested --> secured: partner confirms
  requested --> cancelled
  secured --> frozen: work or bank dispute opened
  frozen --> secured: work dispute withdrawn or bank dispute won
  secured --> released
  secured --> returned
  frozen --> released
  frozen --> returned: also a lost bank dispute
  frozen --> split
```

```mermaid
stateDiagram-v2
  [*] --> draft
  draft --> issued
  issued --> part_paid
  issued --> paid
  issued --> overdue
  part_paid --> paid
  part_paid --> overdue
  overdue --> paid
  issued --> credited
  part_paid --> credited: corrected document
  paid --> credited: corrected document
  overdue --> credited
  overdue --> written_off
```

```mermaid
stateDiagram-v2
  [*] --> open
  open --> closing: checks run
  closing --> open: a check failed
  closing --> closed: second person approves
```

### PAY-F01 Product and price catalogue

| Aspect | Specification |
| --- | --- |
| Objective | Finance can change what is sold and for how much without a release, and every past price stays explainable |
| Users | `staff_finance`; buyers see the result |
| User story | **PAY-F01.U1** As finance staff I want to plan a price from a date. **PAY-F01.U2** As a second approver I want to see exactly what changes and for whom. **PAY-F01.U3** As a visitor I want to compare plans honestly |
| Preconditions | Staff session with step-up; tax category approved |
| Trigger | "New product" or "New price"; opening `/pricing` |
| Main flow | 1. Staff drafts a product: kind, name, what it grants, tax category, refund rule<br>2. Staff drafts a price: amount, currency, country group, billing period, start date, who it applies to<br>3. System shows a comparison with the current price and the number of affected subscribers<br>4. A second person approves<br>5. On the start date the new price becomes active and the old one is retired<br>6. The pricing page shows it |
| Alternative flows | **Renewal at a new price:** existing subscribers keep the old price until they were told at least 30 days before (config) and the next period starts. **Withdraw:** a scheduled price can be withdrawn; an active one can only be replaced or retired. **Seller prices:** course, session, event ticket and paid community prices are set by the seller in the owning domain and become prices of kind `seller` without staff approval, inside the limits set by finance |
| Result | Dated price versions; PAY-V03 when an entitlement definition changes |
| Rules | PAY-B01, PAY-B02, PAY-B08, PAY-B34, PAY-B37 |
| Input | Product, entitlement values, price fields |
| Output | Catalogue, public plans, change record |
| Permissions | `payments.product.manage`, `payments.price.publish` (reason and second person) |
| Validation | Amount from 0 in minor units; one active price per product, country group, period and segment at any time; start at least 1 hour ahead; tax category required |
| Errors | "This price overlaps with version 4 from 2027-04-01. Change the start date or replace that version." |
| Edge cases | Buyer is in checkout when the price changes: the held price is valid until the order expires. Country without a price: product is shown as "Not available in your country yet". Approver edits: not possible, they send it back. A plan that stops being sold keeps running for current subscribers |
| Depends on | TRS-F07 |
| Integrations | INT-39, TRS-V03, PAY-V03 |
| Screens / Data / API | PAY-S01, PAY-S14 / PAY-E01, PAY-E02 / PAY-P01, PAY-P02, PAY-P03, PAY-P04, PAY-P05, PAY-P06, PAY-P07 |

| ID | The system must |
| --- | --- |
| PAY-F01.R1 | Keep each price as an immutable version with validity, country group, currency, period and segment |
| PAY-F01.R2 | Refuse two versions of the same key whose validity overlaps |
| PAY-F01.R3 | Require approval by a second person who did not draft or edit the version |
| PAY-F01.R4 | Compute for any past date the price, tax rule and entitlements that were valid then |
| PAY-F01.R5 | Refuse products whose grant list contains a key marked `never_sold` (PAY-B37) |
| PAY-F01.R6 | Show on the pricing page the same amounts as checkout, with tax shown according to the country's rule |
| PAY-F01.R7 | Keep the old price for a running subscription until notice was given and the next period starts |
| PAY-F01.R8 | Let a seller mark a course as purchasable by organizations with a seat price and licence terms that define ORG-F08 course licences (GAP-508) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F01.A1 | Given a price approved for 1 April, when a quote is made on 31 March and on 1 April, then each has the price valid that day | PAY-F01.T1 | unit |
| PAY-F01.A2 | Given the author of a price, when they approve it, then the answer is 403 | PAY-F01.T2 | security |
| PAY-F01.A3 | Given an active version, when any field is changed by any route, then it is refused | PAY-F01.T3 | API |
| PAY-F01.A4 | Given two overlapping drafts approved at the same time, when both commit, then one fails | PAY-F01.T4 | integration |
| PAY-F01.A5 | Given a product that grants a verified badge, when it is saved, then it is refused with PAY-B37 | PAY-F01.T5 | unit |
| PAY-F01.A6 | Given a course not marked purchasable, when an organization tries to buy seats, then the purchase is refused | PAY-F01.T6 | API |

### PAY-F02 Checkout and orders

| Aspect | Specification |
| --- | --- |
| Objective | A buyer pays once, knows the full price first, and gets access without doubt |
| Users | Adults buying for themselves; members with the right to buy for an organization |
| User story | **PAY-F02.U1** As a buyer I want to see the total before I pay. **PAY-F02.U2** As a buyer whose connection dropped I want to know whether I paid. **PAY-F02.U3** As a buyer I want all my orders in one place |
| Preconditions | Adult account; product on sale in the buyer's country |
| Trigger | "Buy", "Book" or "Upgrade" in another domain |
| Main flow | 1. The owning domain asks PAY for an order with product and subject<br>2. System checks that the subject can still be bought, applies price, discount and tax and holds the price<br>3. Buyer checks lines, billing country, refund rule and total<br>4. Buyer pays in the partner's hosted form by UPI, card, net banking or wallet, as offered in the country<br>5. The partner sends a signed message; the attempt becomes `succeeded`, the order `paid`, the ledger entry is posted and access is granted in one transaction<br>6. Buyer sees the result, the next step and the receipt |
| Alternative flows | **Total is zero:** no payment form, order becomes `paid`. **Payment refused:** plain reason, other method, same order. **No answer:** state "We are checking your payment", no second payment is asked for; the system asks the partner by itself. **Paid after expiry:** access is granted if the item is still available at that price, otherwise refunded in full. **Paid twice:** the second payment is refunded automatically. **Organization purchase:** see PAY-F05 |
| Result | Order `paid`, entitlement or enrolment, ledger entry, receipt |
| Rules | PAY-B02, PAY-B03, PAY-B04, PAY-B05, PAY-B16, PAY-B33 |
| Input | Product, subject, quantity, code, billing name and address where the law asks, tax number |
| Output | Order, payment state, receipt |
| Permissions | `payments.order.create` |
| Validation | Quantity 1 to 500; at most 20 lines, one currency per order; tax number checked by format |
| Errors | "Your bank did not approve this payment. You have not been charged. Try again or choose another method." |
| Edge cases | Seat or slot taken while paying: the owning domain holds it, and the order expires with that hold. Browser closed after paying: access still arrives. Two tabs: same order is reopened. Message arrives before the browser returns: the return page reads the state from the server. Buyer already has the course: order refused with a link to it |
| Depends on | PAY-F01 |
| Integrations | INT-28, INT-29, INT-30, INT-49, PAY-V01; EVT-V02, MNT-V01 confirm subjects |
| Screens / Data / API | PAY-S02, PAY-S03, PAY-S04 / PAY-E04, PAY-E05, PAY-E06, PAY-E21 / PAY-P08, PAY-P09, PAY-P10, PAY-P11, PAY-P12, PAY-P72 |

| ID | The system must |
| --- | --- |
| PAY-F02.R1 | Compute all amounts on the server in minor units, rounding half up per line and tax component, and ignore amounts sent by the client |
| PAY-F02.R2 | Show item price, discount, each tax, total, renewal date and refund rule on one screen before the pay button |
| PAY-F02.R3 | Allow at most one `processing` attempt per order |
| PAY-F02.R4 | Mark the order paid, post the ledger entry, create the entitlement and write PAY-V01 in one transaction |
| PAY-F02.R5 | Ask the partner for the state of every attempt without an answer after 1, 5, 15 and 60 minutes, then daily for 5 days, and give an attempt still without an answer to finance |
| PAY-F02.R6 | Refund automatically within 1 hour a payment that cannot be matched to a deliverable order |
| PAY-F02.R7 | Never receive, log or store card numbers or security codes; the payment form is loaded from the partner |
| PAY-F02.R8 | Reach access within 10 seconds of the partner's message at the 95th percentile (target) |
| PAY-F02.R9 | Refuse checkout for accounts under 18 and offer "Ask your guardian" without showing a payment form |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F02.A1 | Given a course, when payment is confirmed, then the order is paid, the learner is enrolled once and the ledger balances | PAY-F02.T1 | E2E |
| PAY-F02.A2 | Given the browser returns with "success" but no signed message exists, when the result page opens, then no access is given and it says that the payment is being checked | PAY-F02.T2 | security |
| PAY-F02.A3 | Given the same success message delivered 5 times, when processed, then one ledger entry and one entitlement exist | PAY-F02.T3 | integration |
| PAY-F02.A4 | Given "failed" arrives after "succeeded", when processed, then the order stays paid | PAY-F02.T4 | integration |
| PAY-F02.A5 | Given two attempts that both succeed, when the second is confirmed, then it is refunded and the buyer is told | PAY-F02.T5 | integration |
| PAY-F02.A6 | Given a request with a lower amount in the body, when sent, then it is refused as an unknown field | PAY-F02.T6 | security |
| PAY-F02.A7 | Given only a keyboard and a screen reader, when a buyer pays, then every step including errors can be completed | PAY-F02.T7 | accessibility |

### PAY-F03 Discounts, coupons and grants

A discount lowers a price. A grant is money or places that a sponsor gives to named or eligible people. LRN-F20 decides who gets course aid; PAY makes the grant valid at checkout.

| Aspect | Specification |
| --- | --- |
| Objective | Price reductions are controlled, honest and paid for by a known party |
| Users | Sellers, `staff_finance`, sponsors, buyers |
| User story | **PAY-F03.U1** As an instructor I want a code for 50 people until Friday. **PAY-F03.U2** As a sponsor I want to fund 200 places and see how many are used. **PAY-F03.U3** As a buyer I want to know why a code does not work |
| Preconditions | Seller account active for seller codes; paid or approved funding for grants |
| Trigger | "New code"; "Fund places"; entering a code |
| Main flow | 1. Creator sets kind, value, products, limit in total and per person, dates<br>2. System shows the result on a real price, including the seller's earning<br>3. Code becomes active on its date<br>4. Buyer enters the code; system checks and shows the new total<br>5. A use is reserved while paying and counted when paid |
| Alternative flows | **Pause or end:** no new uses; held orders finish. **Grant:** sponsor buys an amount or a number of places; people qualify by list, institution batch or aid award; each use reduces the grant. **Unused grant:** returned to the sponsor or extended, by the contract |
| Result | Lower price with a known funder; usage report |
| Rules | PAY-B06, PAY-B07, PAY-B08, PAY-B34 |
| Input | Kind (percent, amount, free, grant), value, scope, limits, dates |
| Output | Code, uses, remaining amount |
| Permissions | `payments.discount.manage`; platform-funded codes above the limit need a second person |
| Validation | Percent 1 to 100; code 4 to 24 letters and digits, not case-sensitive; end at most 12 months after start; total uses 1 to 100,000 |
| Errors | "This code ended on 2027-03-01." "This code is for another course." "You have already used this code." |
| Edge cases | Last use claimed by two buyers: one gets it, the other sees that the code is used up. Refund: the use is given back while the code is active. Buying one's own course with a code: refused. Guessing codes: limited to 10 tries per hour. Sponsor sees numbers, and names only of people who agreed |
| Depends on | PAY-F02 |
| Integrations | INT-28; LRN-F20 reads grants |
| Screens / Data / API | PAY-S02, PAY-S12, PAY-S15 / PAY-E03 / PAY-P13, PAY-P14, PAY-P15, PAY-P16, PAY-P17, PAY-P18, PAY-P19, PAY-P20 |

| ID | The system must |
| --- | --- |
| PAY-F03.R1 | Apply coupon first and grant second, at most one of each per line, never below zero |
| PAY-F03.R2 | Reserve a use for the life of the order and release it on expiry, cancellation or full refund |
| PAY-F03.R3 | Never exceed total or per-person limits under concurrent checkouts |
| PAY-F03.R4 | Record the funder on the order line and compute commission by PAY-B07 |
| PAY-F03.R5 | Return a specific reason for a refused code, except that an unknown and a private code give the same answer |
| PAY-F03.R6 | Stop a grant when its balance is used, and tell the sponsor at 80% and 100% |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F03.A1 | Given a price of 1,000.00, a 20% seller code and a grant of 500.00, when applied, then the buyer pays 300.00 before tax and commission is computed on 800.00 | PAY-F03.T1 | unit |
| PAY-F03.A2 | Given one use left and 20 checkouts at once, when all apply the code, then one succeeds | PAY-F03.T2 | integration |
| PAY-F03.A3 | Given an expired order, when 30 minutes have passed, then its reserved use is free again | PAY-F03.T3 | integration |
| PAY-F03.A4 | Given 11 wrong codes in an hour, when the next is tried, then the answer is 429 | PAY-F03.T4 | security |

### PAY-F04 Subscriptions and entitlements

| Aspect | Specification |
| --- | --- |
| Objective | People and organizations get exactly what their plan says, can change it any time, and are never surprised by a charge |
| Users | Individuals, `org_owner`, `billing_manager` |
| User story | **PAY-F04.U1** As a person I want to try a plan without giving a card. **PAY-F04.U2** As a subscriber I want to be told before I am charged. **PAY-F04.U3** As a subscriber I want to cancel in a minute. **PAY-F04.U4** As an organization I want to upgrade in the middle of a month and pay only the difference |
| Preconditions | Plan on sale in the country; for a paid period, a payment method that allows recurring debits or payment by request |
| Trigger | "Choose plan", "Change plan", "Cancel plan"; renewal date |
| Main flow | 1. Buyer compares plans and chooses one and a period<br>2. Buyer starts a trial or pays at checkout and approves the recurring debit with the bank<br>3. System creates subscription and entitlements; limits change everywhere<br>4. System announces each renewal, charges, issues the invoice and extends the period<br>5. Buyer can see use against each limit at any time |
| Alternative flows | **Upgrade:** preview shows credit for unused time, charge today and next renewal; starts at once. **Downgrade:** takes effect at period end; screen lists what will be above the new limits. **Cancel:** two steps, access to period end, can be taken back until then. **Failed charge:** retry on day 1, 3, 7 and 14, message each time with a payment link; the subscriber can pay by another method. **Debit approval withdrawn at the bank:** treated as "pay by request", not as cancellation; the buyer is asked. **Amount above the debit limit:** payment request 7 days before the date |
| Result | Current subscription, entitlements, PAY-V03 |
| Rules | PAY-B09, PAY-B10, PAY-B11, PAY-B12, PAY-B13, PAY-B14, PAY-B15, PAY-B16 |
| Input | Plan, period, quantity, payment method |
| Output | Subscription, next charge, usage |
| Permissions | `payments.subscription.manage`; `payments.billing.read` to see an organization's plan |
| Validation | One subscription per plan family and holder; quantity at least the seats in use, unless seats are freed first |
| Errors | "Your plan allows 3 active jobs. Close one or change the plan." with both actions |
| Edge cases | Two people change the organization's plan at once: 412 for the second. Renewal and cancellation in the same minute: a cancellation recorded before the charge is created wins; if the charge already went out, it is refunded. Free feature later moves to a plan: current users keep it for 12 months (config). Account erasure: subscription ends, no further charge. Clock: periods end at 23:59:59 in the billing time zone; a plan started on the 31st renews on the last day of a shorter month |
| Depends on | PAY-F01 |
| Integrations | INT-39, INT-49, INT-40, PAY-V03, PAY-V01 |
| Screens / Data / API | PAY-S01, PAY-S06, PAY-S07 / PAY-E07, PAY-E08 / PAY-P21, PAY-P22, PAY-P23, PAY-P24, PAY-P25, PAY-P26, PAY-P27, PAY-P28 |

| ID | The system must |
| --- | --- |
| PAY-F04.R1 | Answer "may this holder use this key, and how much is left" within 20 ms at the 95th percentile (target), from one service that every domain calls |
| PAY-F04.R2 | Reserve and count use of a limited key in one step so that two requests cannot both take the last unit |
| PAY-F04.R3 | Compute proration by day: unused days of the old price as credit, remaining days of the new price as charge, and show both before confirmation |
| PAY-F04.R4 | Send the renewal notice 7 days (monthly) or 30 days (yearly) before the charge, and not charge if the notice was not accepted for delivery on any channel; the charge then moves to 7 days after a new notice |
| PAY-F04.R5 | Offer cancellation on the plan page with at most two confirmations, without contact with staff, and confirm it in writing |
| PAY-F04.R6 | End a trial on the free plan when the buyer did not choose to continue, with reminders 3 days and 1 day before |
| PAY-F04.R7 | On going over a limit after a downgrade: block new items, keep all data readable, let the owner choose what stays active for 14 days, then pause the least recently used |
| PAY-F04.R8 | Retry a failed renewal on days 1, 3, 7 and 14, keep access until then, and stop retrying at once when the bank says that the method is closed |
| PAY-F04.R9 | Publish PAY-V03 on each change, and make new limits effective in all domains within 60 seconds |
| PAY-F04.R10 | Keep access to a person's own data, export, applications, credentials and safety tools in every state, including after non-payment |
| PAY-F04.R11 | End the subscription, revoke the recurring debit approval and stop further charges when a plan payment is refunded in full or lost in a dispute (GAP-461) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F04.A1 | Given a monthly plan at 300.00 with 20 of 30 days left, when the person upgrades to 600.00, then today's charge before tax is 200.00 | PAY-F04.T1 | unit |
| PAY-F04.A2 | Given a limit of 3 jobs and 2 in use, when two jobs are published at once, then one is published and the other gets 402 | PAY-F04.T2 | integration |
| PAY-F04.A3 | Given 8 active jobs and a downgrade to 3, when the period ends, then no job is deleted, new jobs are refused, and after 14 days 3 are active and 5 paused with their applications open to the team | PAY-F04.T3 | E2E |
| PAY-F04.A4 | Given a subscriber, when they cancel, then it takes no more steps than subscribing, and access lasts to the period end | PAY-F04.T4 | UI |
| PAY-F04.A5 | Given a trial without a decision, when it ends, then no charge exists and the plan is free | PAY-F04.T5 | integration |
| PAY-F04.A6 | Given a renewal whose notice failed on every channel, when the renewal date comes, then no charge is made | PAY-F04.T6 | integration |
| PAY-F04.A7 | Given a person whose plan ended for non-payment, when they export their data or withdraw an application, then it works | PAY-F04.T7 | E2E |
| PAY-F04.A8 | Given a plan whose last charge was refunded in full, when the next renewal date arrives, then no charge is made | PAY-F04.T8 | integration |

### PAY-F05 Organization billing

| Aspect | Specification |
| --- | --- |
| Objective | An organization can buy the way organizations buy: seats, approval, purchase orders, one invoice, cost centres |
| Users | `billing_manager`, `org_owner`, `learning_admin` (seats), `staff_finance` |
| User story | **PAY-F05.U1** As a billing manager I want to add 20 seats and pay by invoice. **PAY-F05.U2** As a finance department we want our purchase order number on the invoice. **PAY-F05.U3** As a learning lead I want to move a seat to someone else |
| Preconditions | Verified organization; billing details complete; for credit: approved terms |
| Trigger | "Billing"; seat shortage in another feature; contract signed |
| Main flow | 1. Billing manager enters legal billing name, address, tax number and billing contacts<br>2. Chooses plan and seats, or accepts a quote prepared by staff<br>3. If the organization's rule asks for approval, a second member approves<br>4. Pays at once, or by invoice with a purchase order number<br>5. Seats are given by name, by unit or on joining<br>6. Spend is shown by cost centre |
| Alternative flows | **Credit terms:** the organization applies; finance decides limit and days (30 by default, config). **Add seats:** charged for the remaining period, starts at once. **Remove seats:** from the next period; seats in use must be freed first. **Bank transfer:** matched by reference; an unmatched transfer goes to a work list. **Customer deducts tax:** the invoice accepts the net amount plus the certificate |
| Result | Active seats, invoice, spend report |
| Rules | PAY-B12, PAY-B34, PAY-B35, PAY-B36 |
| Input | Billing details, seats, purchase order number, cost centre split, contacts |
| Output | Quote, invoice, seat list, usage report |
| Permissions | `payments.billing.read`, `payments.billing.manage` with step-up, `payments.seat.assign`; `payments.credit.decide` for staff |
| Validation | Purchase order number up to 40 characters; cost centre split adds up to 100%; seats 1 to 50,000; at least one billing contact |
| Errors | "This order is above your open credit of {amount}. Pay now or ask for a higher limit." |
| Edge cases | Last seat given to two people at once: one succeeds. Member leaves: seat is free at once and the learner keeps finished work. Purchase order limit reached: next invoice waits for a new number and the contact is told 14 days before. Overdue: messages on day 1, 7, 14 and 30, then PAY-B36. Organization closes: unused prepaid months are credited only if the contract says so |
| Depends on | PAY-F04, ORG-F02 |
| Integrations | INT-27, INT-39, INT-40, PAY-V03; consumes ORG-V03, ORG-V02 |
| Screens / Data / API | PAY-S07, PAY-S08, PAY-S09, PAY-S19 / PAY-E07, PAY-E08, PAY-E15, PAY-E19 / PAY-P29, PAY-P30, PAY-P31, PAY-P32, PAY-P33, PAY-P34, PAY-P35, PAY-P36 |

| ID | The system must |
| --- | --- |
| PAY-F05.R1 | Never give more seats than bought, also under concurrent requests |
| PAY-F05.R2 | Free a seat within 60 seconds after ORG-V03 reports that the membership ended |
| PAY-F05.R3 | Print the purchase order number, tax number and cost centres on the invoice |
| PAY-F05.R4 | Refuse an order on account when open invoices plus the order exceed the approved limit |
| PAY-F05.R5 | Show spend by cost centre, unit and product for any period up to 24 months |
| PAY-F05.R6 | Send reminders on days 1, 7, 14 and 30 after the due date, block new purchases on day 30, and apply free limits on day 60, without stopping work in progress |
| PAY-F05.R7 | Match incoming transfers by reference and amount, and place the others on a work list within 1 working day |
| PAY-F05.R8 | Let finance write off an overdue invoice only with a reason, evidence and a second person, and keep the invoice and the written-off amount visible (pending finance confirmation) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F05.A1 | Given 10 seats with 9 used, when 3 people are given a seat at once, then one succeeds and two get 402 | PAY-F05.T1 | integration |
| PAY-F05.A2 | Given approved terms of 30 days, when an order is placed on account, then access starts and an invoice with the purchase order number is issued | PAY-F05.T2 | E2E |
| PAY-F05.A3 | Given an invoice 60 days overdue, when an interview is running, then it goes on, and a new job post is limited by the free plan | PAY-F05.T3 | integration |
| PAY-F05.A4 | Given a `recruiter`, when they open invoices, then the answer is 403 | PAY-F05.T4 | security |
| PAY-F05.A5 | Given an application for credit, when the same staff member prepares and approves it above the limit, then it is refused | PAY-F05.T5 | security |
| PAY-F05.A6 | Given an overdue invoice, when one person writes it off alone, then it stays `overdue`. | PAY-F05.T6 | security |

### PAY-F06 Seller accounts, commissions and payouts

| Aspect | Specification |
| --- | --- |
| Objective | Instructors, mentors, creators, organizers, freelancers and training providers are paid the right amount on a known day |
| Users | Sellers (persons and organizations), `staff_finance` |
| User story | **PAY-F06.U1** As an instructor I want to see what I earn from each sale and when I am paid. **PAY-F06.U2** As finance staff I want to hold a risky payout. **PAY-F06.U3** As a seller I want to fix a failed payout myself |
| Preconditions | Adult or verified organization; country supported by the partner |
| Trigger | "Start selling"; a sale; the weekly payout run |
| Main flow | 1. Seller accepts seller terms and sees the commission rule that applies<br>2. Seller completes the partner's checks on the partner's page and enters tax details<br>3. Account becomes `active` and paid offers can be published<br>4. Each sale adds an earning with price, discount, commission, tax and withholding, and its release date<br>5. Released earnings are paid in the weekly run<br>6. Seller gets a statement per payout |
| Alternative flows | **Checks need more:** list of what is missing. **Payout failed:** reason and "Correct bank details". **Hold:** finance holds with a reason and a review date at most 30 days ahead, renews once, and tells the seller, unless that would harm an investigation; the seller can contest it through support (TRS-F05). After 60 days it is released unless a legal order, partner block or open dispute is named. **Revenue share:** if a plan ever includes other sellers' content, its pool is divided by a published formula and appears as an earning line each month. No plan does so at the start. **Close:** remaining balance is paid out below the minimum, after the last hold ends |
| Result | Earnings, payouts and statements that add up to the ledger |
| Rules | PAY-B03, PAY-B07, PAY-B17, PAY-B18, PAY-B19, PAY-B20, PAY-B21, PAY-B29, PAY-B34 |
| Input | Terms, legal name, tax details, bank account on the partner's page |
| Output | Balance (pending, payable, on its way), statement, payout state |
| Permissions | `payments.seller_account.manage` with step-up, `payments.payout.read`; staff: `payments.seller_account.review`, `payments.commission.manage`, `payments.payout.hold`, `payments.payout.release` |
| Validation | Bank account holder matches the verified name by the partner's check; tax number format; commission rate 0 to 50% |
| Errors | "Your bank returned the payout because the account number is not valid. Your money is safe in your balance. Correct the account to be paid in the next run." |
| Edge cases | Commission rule changes: only later sales. Refund after payout: balance may become negative. Two co-instructors: split is set in the course, adds up to 100% and is copied to each line. Seller's verification expires: sales stop, payouts of earned money continue unless the partner forbids it. Bank details changed in the last 72 hours: payout waits and the seller is told by all channels. Seller restricted for fraud: money is held, not taken |
| Depends on | PAY-F02, CRD-F05 |
| Integrations | INT-49, INT-28, INT-29, INT-30, PAY-V04; consumes CRD-V03, ORG-V02, MNT-V02, LRN-V01; INT-55 |
| Screens / Data / API | PAY-S10, PAY-S11, PAY-S17 / PAY-E09, PAY-E10, PAY-E11, PAY-E12, PAY-E18 / PAY-P37, PAY-P38, PAY-P39, PAY-P40, PAY-P41, PAY-P42, PAY-P43, PAY-P44, PAY-P45, PAY-P46, PAY-P47, PAY-P48, PAY-P49 |

| ID | The system must |
| --- | --- |
| PAY-F06.R1 | Copy the commission rule version and rate to the order line at sale and use only that copy later |
| PAY-F06.R2 | Show the seller for each sale: list price, discount and funder, net price, commission, tax, withholding, earning, release date |
| PAY-F06.R3 | Release an earning on its date only if it is not refunded, disputed or held |
| PAY-F06.R4 | Create at most one payout per seller, currency and run, with an amount equal to the sum of its lines |
| PAY-F06.R5 | Put a failed or returned payout back to the payable balance on the day of the message |
| PAY-F06.R6 | Offset a negative balance against new earnings, oldest first, and show each offset |
| PAY-F06.R7 | Delay payouts by 72 hours after a change of bank details and tell the seller on every verified channel |
| PAY-F06.R8 | Require a second person for commission rules and for release of a payout above the limit |
| PAY-F06.R9 | Store no full bank account number; show the last 4 characters returned by the partner |
| PAY-F06.R10 | Let a seller download statements for at least 24 months |
| PAY-F06.R11 | Give each payout hold set by finance a reason and a review date at most 30 days ahead, allow one renewal, and let a seller who was told contest it through TRS-F05 (pending finance and counsel confirmation) |
| PAY-F06.R12 | On day 60 of a hold without a named legal order, partner block or open dispute, create a release task and an alert for finance in the daily job |
| PAY-F06.R13 | Let finance write off a seller balance that has been negative for 90 days (config) only with a reason, evidence and a second person, and keep the debt visible on the seller record (pending finance confirmation) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F06.A1 | Given a sale at a 20% commission, when the rule changes to 25% the next day, then the first sale still has 20% in earnings, payout and refund | PAY-F06.T1 | integration |
| PAY-F06.A2 | Given a payout returned by the bank, when the message arrives, then the balance is restored, the ledger is reversed and the seller sees how to correct it | PAY-F06.T2 | E2E |
| PAY-F06.A3 | Given a refund after payout, when it is done, then the balance is negative and the next earning reduces it | PAY-F06.T3 | integration |
| PAY-F06.A4 | Given the payout run starts twice, when both finish, then each seller has one payout | PAY-F06.T4 | integration |
| PAY-F06.A5 | Given bank details changed 10 hours ago, when the run starts, then this seller is skipped and told | PAY-F06.T5 | security |
| PAY-F06.A6 | Given an account not yet `active`, when a paid course is published, then publishing is refused with the missing steps | PAY-F06.T6 | integration |
| PAY-F06.A7 | Given a hold on day 60 without a named ground, when the daily job runs, then finance gets a release task and an alert. | PAY-F06.T7 | integration |

### PAY-F07 Held funds and milestone release

FRL decides when work is accepted or a dispute is settled. PAY only carries out that decision with the licensed partner and records it.

| Aspect | Specification |
| --- | --- |
| Objective | A freelancer starts knowing that the money is there; a client pays out only for accepted work |
| Users | Clients, freelancers, `staff_finance` |
| User story | **PAY-F07.U1** As a client I want to secure the first milestone. **PAY-F07.U2** As a freelancer I want to see that the money is secured before I start. **PAY-F07.U3** As finance staff I want to carry out a dispute decision exactly |
| Preconditions | Active contract (FRL-V01); freelancer's seller account active; partner offers holding in both parties' countries |
| Trigger | FRL-V01; client chooses "Secure milestone"; FRL-V02; dispute decision |
| Main flow | 1. Contract becomes active; PAY prepares a held fund per milestone<br>2. Client sees the milestone amount, TalentSphere's fee on top and tax, and pays the total into the partner's hold<br>3. Partner confirms; PAY publishes PAY-V05; the freelancer sees "Secured"<br>4. Client accepts, or the contract's review time passes; FRL-V02<br>5. PAY tells the partner to release; partner confirms; PAY-V06; the earning becomes payable without a further hold |
| Alternative flows | **Dispute:** hold is frozen on FRL-V04; the decision gives amounts for each side that add up to the held amount. **Bank dispute:** the fund is frozen and nothing leaves it while the bank decides; lost returns it, won makes it `secured` again, and both parties are told each time. **Contract ends before work:** money returns to the client. **Partner's maximum holding time is near:** both parties and finance are told 14 days before; they release, return or secure again |
| Result | Money released, returned or split; both sides see the same state |
| Rules | PAY-B03, PAY-B22, PAY-B24, PAY-B34 |
| Input | Milestone amount, payment, release or return instruction |
| Output | Held fund state, receipt, earning |
| Permissions | Parties of the contract; `payments.held_fund.release` for staff after a decision, with a second person |
| Validation | Amount equals the milestone; one held fund per milestone; split adds up exactly |
| Errors | "The release has been accepted by the payment partner and is on its way. This can take up to 1 working day." |
| Edge cases | Acceptance and dispute in the same minute: the first recorded by FRL wins. Partner does not answer a release: state stays `secured` with "release on its way"; it is asked again, never sent as a second instruction with another key. Client's card payment is disputed after release: PAY-F08 applies. No partner in the country: protected payment is not offered and the contract says so before signing |
| Depends on | PAY-F06 |
| Integrations | INT-31, INT-49, PAY-V05, PAY-V06; consumes FRL-V01, FRL-V02, FRL-V04 |
| Screens / Data / API | PAY-S13, PAY-S16 / PAY-E16, PAY-E11 / PAY-P50, PAY-P51, PAY-P52 |

| ID | The system must |
| --- | --- |
| PAY-F07.R1 | Show "Secured" only after the partner's signed confirmation for the full amount |
| PAY-F07.R2 | Send each release, return or split with one stable key, so that a repeat moves no money twice |
| PAY-F07.R3 | Refuse a release while the fund is `frozen`, except by a recorded dispute decision; while a bank dispute is open nothing leaves it |
| PAY-F07.R4 | Mirror each hold in the ledger as held money and never as revenue or own cash |
| PAY-F07.R5 | Compare the mirror with the partner's balance per fund every day |
| PAY-F07.R6 | Carry out a dispute decision within 1 working day and require a second person |
| PAY-F07.R7 | End a bank-dispute freeze by the bank result (lost: `returned`; won: `secured`, or `frozen` while a work dispute is open), tell FRL, and tell both parties when the freeze starts and when it ends (pending finance and counsel confirmation) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F07.A1 | Given a secured milestone, when the client accepts, then the release is sent once and both sides see it as released after the partner confirms | PAY-F07.T1 | E2E |
| PAY-F07.A2 | Given FRL-V02 delivered 3 times, when processed, then one release exists | PAY-F07.T2 | integration |
| PAY-F07.A3 | Given a frozen fund, when the client tries to get the money back, then it is refused with the dispute as reason | PAY-F07.T3 | API |
| PAY-F07.A4 | Given a split of 60 and 40 percent of 999.99, when carried out, then the parts add up to 999.99 | PAY-F07.T4 | unit |
| PAY-F07.A5 | Given a partner balance that differs from the mirror, when the daily check runs, then an exception is open and further releases of that fund wait | PAY-F07.T5 | integration |
| PAY-F07.A6 | Given a fund frozen only by a bank dispute, when the bank dispute is won, then the fund is `secured` and both parties are told. | PAY-F07.T6 | integration |

### PAY-F08 Refunds, disputes and chargebacks

| Aspect | Specification |
| --- | --- |
| Objective | Money goes back fairly and quickly, and everyone's share is corrected |
| Users | Buyers, sellers, `staff_support`, `staff_finance` |
| User story | **PAY-F08.U1** As a buyer I want to know before asking whether I will get a refund. **PAY-F08.U2** As finance staff I want to answer a chargeback before the deadline. **PAY-F08.U3** As a seller I want to see why money was taken back |
| Preconditions | A paid order |
| Trigger | "Ask for a refund"; cancellation event (EVT-V05, MNT-V03); withdrawn course; dispute message from the partner |
| Main flow | 1. Buyer chooses a line; system shows the rule, the use so far and the amount<br>2. Buyer chooses a reason and confirms<br>3. Rule met: approved at once. Rule not met: buyer can explain and staff decide within 3 working days (config)<br>4. System sends the refund to the partner, posts the reversal and ends the access<br>5. Buyer sees each step and the expected bank time |
| Alternative flows | **Partial:** amount or units, by finance or by rule. **Cancelled event or session:** refund starts without a request. **Bank refuses the refund:** finance asks for another account in the buyer's name. **Chargeback:** share is frozen, evidence is collected (order, access record, terms shown, messages with staff), a person reviews and sends it before the deadline; the result is posted. **Declined:** reason, and a way to complain through TRS-F05 |
| Result | Refund `succeeded`, reversal posted, access ended, PAY-V02 |
| Rules | PAY-B23, PAY-B24, PAY-B25, PAY-B26, PAY-B27, PAY-B34 |
| Input | Order line, reason, explanation, amount for staff |
| Output | Decision with rule, timeline, credit note |
| Permissions | `payments.refund.request`; staff: `payments.refund.approve`, `payments.dispute.manage`, `payments.order.read` |
| Validation | Amount above 0 and up to what is left; explanation 10 to 1,000 characters when the rule is not met |
| Errors | "You opened 45% of this course. The rule allows up to 30%. You can still ask, and a person will look at it." |
| Edge cases | Two refund requests at once: one is taken. Refund asked while a chargeback is open: refused with an explanation. Partner reports the refund as failed after success: state returns to `failed`, access is not given back automatically, finance decides. Order with a grant: the sponsor's part returns to the grant, not to the buyer. Many refunds by one person: a risk signal for review, never automatic refusal of a rule that is met |
| Depends on | PAY-F02 |
| Integrations | INT-28, INT-29, INT-30, INT-49, PAY-V02; consumes EVT-V05, MNT-V03 |
| Screens / Data / API | PAY-S04, PAY-S05, PAY-S16 / PAY-E13, PAY-E14 / PAY-P53, PAY-P54, PAY-P55, PAY-P56, PAY-P57, PAY-P58, PAY-P59 |

| ID | The system must |
| --- | --- |
| PAY-F08.R1 | Show rule, result and amount before the buyer sends the request |
| PAY-F08.R2 | Approve without a person when the rule is met, and send the refund to the partner within 1 hour |
| PAY-F08.R3 | Keep refunded plus disputed plus credited amounts at or below the paid amount (a credit note replaced by a corrected document does not count), under concurrent requests |
| PAY-F08.R4 | Reverse earning, commission, tax and withholding in proportion, with rounding differences on the platform's share |
| PAY-F08.R5 | Publish PAY-V02 when the partner accepts the refund, so that access ends at that time and not on request |
| PAY-F08.R6 | Require a second person for refunds outside the rule above INR 5,000 (config) |
| PAY-F08.R7 | Freeze the seller's share when a dispute opens, warn finance 7 and 2 days before the deadline, and post won or lost |
| PAY-F08.R8 | Refund all paid tickets of a cancelled event within 24 hours without requests (target for up to 10,000 tickets) |
| PAY-F08.R9 | Tell the seller about each reversal with order, reason group and amount, without the buyer's explanation |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F08.A1 | Given a course bought 5 days ago with 10% opened, when a refund is asked, then it is approved at once and access ends when the partner accepts it | PAY-F08.T1 | E2E |
| PAY-F08.A2 | Given a 40% partial refund of 1,180.00, when posted, then 472.00 is reversed in the same proportion on every account | PAY-F08.T2 | unit |
| PAY-F08.A3 | Given two full refund requests at the same moment, when processed, then one refund exists | PAY-F08.T3 | integration |
| PAY-F08.A4 | Given an open chargeback, when staff start a refund for the payment, then it is refused | PAY-F08.T4 | API |
| PAY-F08.A5 | Given a lost chargeback after payout, when posted, then the seller balance is reduced and the ledger balances | PAY-F08.T5 | integration |
| PAY-F08.A6 | Given a learner with a certificate, when the payment is lost in a dispute, then access to the course ends and the certificate stays valid | PAY-F08.T6 | integration |
| PAY-F08.A7 | Given a staff member who created an exception refund above the limit, when they approve it, then it is refused | PAY-F08.T7 | security |

### PAY-F09 Invoices and tax documents

| Aspect | Specification |
| --- | --- |
| Objective | Each buyer and seller gets the document that their country asks for, correct the first time |
| Users | Buyers, sellers, billing managers, `staff_finance` |
| User story | **PAY-F09.U1** As a business buyer I want our tax number on the invoice. **PAY-F09.U2** As a seller I want proof of tax withheld. **PAY-F09.U3** As finance staff I want to load a new tax rate from a date |
| Preconditions | Tax rules approved for the country; legal entity set up |
| Trigger | Order paid or placed on account; refund; end of tax period |
| Main flow | 1. System finds supplier, buyer, place of supply, category and rule valid on that date<br>2. Computes tax per line<br>3. Issues the document with the next number<br>4. Sends or offers it for download as PDF and as data<br>5. At period end prepares registers of tax charged, collected and withheld |
| Alternative flows | **Marketplace sale:** the seller is the supplier of the course; TalentSphere issues the document in the seller's name if the seller agreed, and a separate invoice to the seller for commission. **Buyer's details wrong:** the buyer asks within 30 days (config); a full credit note and a new linked document are issued and no money moves. **Customer's tax certificate:** stored against its invoice. **Registered electronic invoice:** where the law asks, sent to the authority's service and reference printed. **Withholding:** computed at sale, certificate offered to the seller when finance uploads it |
| Result | Document `issued`, registers complete |
| Rules | PAY-B28, PAY-B29, PAY-B31 |
| Input | Tax profile, order, tax rules |
| Output | Invoice, bill of supply, credit note, commission invoice, statement, register |
| Permissions | Own documents: owner of the record; `payments.billing.read` for organizations; `payments.tax_rule.manage` for staff with a second person |
| Validation | Tax number format and check digit by country; rate 0 to 100%; no gap or overlap in dates of a rule |
| Errors | "This GSTIN does not match the state you chose. Check both." |
| Edge cases | Seller without registration: document without tax, as the rules allow; sales can be limited by rule (config). Tax service down: order goes on with the local rule, document follows when it is back. Buyer deletes the account: documents are kept for the legal period with reduced personal data. Correction after month end: credit note in the open month. Foreign buyer: export rule |
| Depends on | PAY-F02 |
| Integrations | INT-49, INT-40 |
| Screens / Data / API | PAY-S04, PAY-S08, PAY-S09, PAY-S19 / PAY-E15, PAY-E18 / PAY-P60, PAY-P61, PAY-P62, PAY-P63, PAY-P64 |

| ID | The system must |
| --- | --- |
| PAY-F09.R1 | Give numbers without a gap per legal entity, document type and financial year, also under concurrent issue |
| PAY-F09.R2 | Refuse any change of an issued document and link each credit note to its original |
| PAY-F09.R3 | Choose the rule by country, region, category, supplier and buyer status and date, and store the rule version on the line |
| PAY-F09.R4 | Issue the document within 5 minutes of payment (target) |
| PAY-F09.R5 | Keep per seller and financial year: gross sales, commission, tax, collected and deducted amounts |
| PAY-F09.R6 | Require approval by a second person and a note of the adviser's confirmation for each tax rule version |
| PAY-F09.R7 | Produce documents as tagged, readable PDF and as structured data |
| PAY-F09.R8 | Let the buyer ask within 30 days (config) of issue for a corrected document, and then issue a full credit note and a new linked document without moving money or changing a ledger balance (pending tax adviser confirmation, OD-14) |
| PAY-F09.R9 | Store each tax certificate against its invoice, and refuse one that names no invoice or an amount above what is unpaid |
| PAY-F09.R10 | Keep an unmatched or excess bank transfer in a queue with a 10 working day deadline (config; pending finance confirmation), let finance allocate, return or hold it as customer credit, and tell the customer (GAP-478) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F09.A1 | Given 200 orders paid at the same moment, when documents are issued, then numbers are unique and without a gap | PAY-F09.T1 | integration |
| PAY-F09.A2 | Given a rate that changes on 1 July, when a June order is refunded in July, then the credit note uses the June rate | PAY-F09.T2 | unit |
| PAY-F09.A3 | Given an issued invoice, when any role tries to edit it, then it is refused | PAY-F09.T3 | security |
| PAY-F09.A4 | Given buyer and supplier in the same state and in different states, when tax is computed, then the split of components follows the rule for each case | PAY-F09.T4 | unit |
| PAY-F09.A5 | Given a seller, when they open another seller's document, then the answer is 404 | PAY-F09.T5 | security |
| PAY-F09.A6 | Given a wrong tax number, when a correction is accepted, then the original is `credited`, the new document is linked and the ledger change is zero. | PAY-F09.T6 | integration |
| PAY-F09.A7 | Given a tax certificate that names no invoice, when it is uploaded, then it is refused. | PAY-F09.T7 | API |
| PAY-F09.A8 | Given a transfer above the invoice amount, when it is received, then it appears in the queue and the customer is told | PAY-F09.T8 | integration |

### PAY-F10 Ledger, reconciliation and reporting

| Aspect | Specification |
| --- | --- |
| Objective | The books are complete, balanced and equal to partner and bank, and a month can be closed with confidence |
| Users | `staff_finance`, `staff_auditor` |
| User story | **PAY-F10.U1** As finance staff I want to see every difference between our books and the partner. **PAY-F10.U2** As a second approver I want to close a month only when all checks pass. **PAY-F10.U3** As an auditor I want to follow one payment from order to bank |
| Preconditions | Chart of accounts and posting rules approved |
| Trigger | Any money event; daily run at 04:00 in the entity's time zone; month end |
| Main flow | 1. Each money event posts one balanced entry in the same transaction<br>2. Daily run reads the partner's settlement report and bank statement<br>3. System matches by partner reference, then by amount and date<br>4. Differences become exceptions with kind, amount and owner<br>5. Finance resolves each: wait, match by hand, correct by reversal, or ask the partner<br>6. At month end the checklist runs, one person prepares and another closes |
| Alternative flows | **Correction:** reversal plus new entry, with reason and second person. **Report missing:** run is `failed`, alert, repeated each hour. **Export:** journal lines for the accounting system, each entry once |
| Result | Closed month, reports by product, seller type, country and cost |
| Rules | PAY-B30, PAY-B31, PAY-B32, PAY-B33, PAY-B34 |
| Input | Money events, partner report, bank statement |
| Output | Ledger, exceptions, trial balance, deferred revenue, amounts owed to sellers, tax registers, export |
| Permissions | `payments.ledger.read`, `payments.ledger.adjust`, `payments.ledger.export`, `payments.reconciliation.run`, `payments.period.close` |
| Validation | Postings balance per currency; account exists and is open; period open; reason 10 to 500 characters |
| Errors | "This month cannot be closed: 2 exceptions are open and 1 seller balance does not match its lines." |
| Edge cases | Money event at midnight: belongs to the day of the partner's time in the entity's time zone. Two currencies: never netted; exchange is an entry with both sides. Partner changes a past report: a new run shows only the differences. Entry fails: the money event fails with it, nothing is half done |
| Depends on | PAY-F02 |
| Integrations | INT-49 |
| Screens / Data / API | PAY-S18 / PAY-E11, PAY-E17, PAY-E20, PAY-E21 / PAY-P65, PAY-P66, PAY-P67, PAY-P68, PAY-P69, PAY-P70, PAY-P71, PAY-P72 |

| ID | The system must |
| --- | --- |
| PAY-F10.R1 | Refuse an entry whose debits and credits differ in any currency, in the application and in the database |
| PAY-F10.R2 | Allow no update or delete of entries for any role |
| PAY-F10.R3 | Post each money event once, using the event's own ID as a unique key |
| PAY-F10.R4 | Finish the daily match before 08:00 and open an exception for each difference above the rounding limit |
| PAY-F10.R5 | Verify a partner message's signature and time, store it, answer within 2 seconds and process it afterwards |
| PAY-F10.R6 | Close a month only when: all days are matched or their exceptions explained, trial balance is zero, seller balances equal their lines, held funds equal the partner's, and document numbers have no gap |
| PAY-F10.R7 | Spread plan revenue by day over the paid period |
| PAY-F10.R8 | Show the full chain order, attempt, message, entry, settlement and bank line from any of them |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PAY-F10.A1 | Given an entry of 100.00 debit and 99.99 credit, when posted, then it is refused at both levels | PAY-F10.T1 | integration |
| PAY-F10.A2 | Given a message with a wrong signature, when received, then the answer is 401, nothing is processed and an alert is raised | PAY-F10.T2 | security |
| PAY-F10.A3 | Given "refund done" arrives before "payment succeeded", when both are processed, then the final state has the payment and the refund and the ledger balances | PAY-F10.T3 | integration |
| PAY-F10.A4 | Given a partner report with one payment that we do not have, when matched, then an exception `missing_in_ledger` exists with the amount | PAY-F10.T4 | integration |
| PAY-F10.A5 | Given a closed June, when a June mistake is corrected, then the reversal is in July with a reference and June's report is unchanged | PAY-F10.T5 | integration |
| PAY-F10.A6 | Given the person who prepared the close, when they approve it, then the answer is 403 | PAY-F10.T6 | security |

### Posting examples

The numbers are arithmetic illustrations, not prices or approved rates: price 1,000.00 before tax, tax 18%, commission 20%, collection at source 0.5%, deduction at source 0.1%, partner fee 20.00 plus tax 3.60. It is assumed that TalentSphere acts as agent for marketplace sales, so only the commission is revenue; finance must confirm this.

| Account | Kind |
| --- | --- |
| 1000 Bank | Asset |
| 1100 Partner clearing | Asset: collected by the partner, not yet paid out |
| 1200 Receivable from customers | Asset |
| 1250 Tax deducted by customers | Asset |
| 1300 Input tax | Asset |
| 1400 Owed by sellers | Asset: negative seller balances |
| 1500 Held at partner | Memorandum asset |
| 1600 Disputed payments | Asset |
| 2100 Sellers, pending | Liability |
| 2110 Sellers, payable | Liability |
| 2120 Sellers, frozen | Liability |
| 2200 Output tax | Liability |
| 2300 Collected at source | Liability |
| 2310 Deducted at source | Liability |
| 2400 Deferred revenue | Liability |
| 2500 Held for contracts | Memorandum liability |
| 4100 Commission | Revenue |
| 4200 Subscriptions | Revenue |
| 5100 Partner fees | Expense |
| 5200 Dispute losses | Expense |
| 5300 Rounding | Expense |

| Event | Debit | Credit |
| --- | --- | --- |
| Course sold for 1,180.00 | 1100: 1,180.00 | 2100: 938.00 · 4100: 200.00 · 2200: 36.00 · 2300: 5.00 · 2310: 1.00 |
| Partner fee | 5100: 20.00 · 1300: 3.60 | 1100: 23.60 |
| Hold ends | 2100: 938.00 | 2110: 938.00 |
| Payout settled by the partner | 2110: 938.00 | 1100: 938.00 |
| Payout returned by the bank | 1100: 938.00 | 2110: 938.00 |
| TalentSphere's share reaches the bank | 1000: 218.40 | 1100: 218.40 |
| Full refund before payout | 2100: 938.00 · 4100: 200.00 · 2200: 36.00 · 2300: 5.00 · 2310: 1.00 | 1100: 1,180.00 |
| Partial refund of 40% before payout | 2100: 375.20 · 4100: 80.00 · 2200: 14.40 · 2300: 2.00 · 2310: 0.40 | 1100: 472.00 |
| Full refund after payout | 1400: 938.00 · 4100: 200.00 · 2200: 36.00 · 2300: 5.00 · 2310: 1.00 | 1100: 1,180.00 |
| Later earning offsets the negative balance | 2110: 938.00 | 1400: 938.00 |
| Chargeback opened before payout | 1600: 1,180.00 | 1100: 1,180.00 |
| Seller share frozen with it | 2100: 938.00 | 2120: 938.00 |
| Chargeback lost | 2120: 938.00 · 4100: 200.00 · 2200: 36.00 · 2300: 5.00 · 2310: 1.00 | 1600: 1,180.00 |
| Chargeback won | 1100: 1,180.00 · 2120: 938.00 | 1600: 1,180.00 · 2100: 938.00 |
| Yearly plan of 12,000.00 plus tax paid | 1100: 14,160.00 | 2400: 12,000.00 · 2200: 2,160.00 |
| One twelfth earned (posted by day, shown as a month) | 2400: 1,000.00 | 4200: 1,000.00 |
| The same plan sold on account | 1200: 14,160.00 | 2400: 12,000.00 · 2200: 2,160.00 |
| Customer pays and deducts 1,200.00 of tax | 1000: 12,960.00 · 1250: 1,200.00 | 1200: 14,160.00 |
| Milestone of 50,000.00 secured with a client fee of 10% (5,000.00) and 900.00 tax on the fee | 1500: 55,900.00 | 2500: 55,900.00 |
| Milestone released: hold ends | 2500: 55,900.00 | 1500: 55,900.00 |
| Milestone released: sale recorded | 1100: 55,900.00 | 2110: 49,700.00 · 4100: 5,000.00 · 2200: 900.00 · 2300: 250.00 · 2310: 50.00 |

For freelance work the client pays the fee on top of the milestone, so the freelancer's earning has no commission taken off. A reversal repeats the original postings with the sides exchanged and carries the ID of the original entry.

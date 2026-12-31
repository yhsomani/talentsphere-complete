# Access control

This file owns roles, capabilities, permissions, scopes and the rules that decide whether a person, a staff member or a machine may do something. Features, screens and API parts refer to the permission names defined here and do not define their own. Entities are in the [data dictionary](DATA_DICTIONARY.md), the notation used by operations is in the [API specification](API_SPECIFICATION.md#4-authentication-and-authorization-notation), general rules (`GEN-B…`) are in the [business rules](../01-product/BUSINESS_RULES.md), and threats and controls are in the [security specification](SECURITY_SPECIFICATION.md). Everything here is target behaviour.

## 1. Principles

1. **Deny by default** (GEN-B33). An action is allowed only when a rule here allows it. An operation without a declared access rule cannot be deployed.
2. **The server decides.** Hiding a button is a courtesy. Every request, export, search result, notification, file link, live-room join and background job is checked on the server.
3. **One context at a time** (GEN-B32). A person acts as themselves or for one organization. Permissions from different contexts never add up.
4. **Permission is not enough.** Scope, relationship, purpose and consent are checked separately from the permission.
5. **Least privilege, for a limited time.** Powerful rights are narrow, expire and are reviewed.
6. **Owning an organization is not a key to people's data.** Owners and administrators do not see candidates, student records, scorecards or test results unless they also hold a role that needs them. They can give themselves that role, and the audit log shows it.
7. **Staff have no silent access** (GEN-B36). Staff read personal records only for a recorded reason. The reading is logged, and the person can see that it happened unless law forbids telling them.
8. **A refusal reveals nothing.** Someone who may not know that a record exists receives 404.

## 2. Words used here

| Word | Meaning |
| --- | --- |
| Account | One person. `IDN-E01` |
| Capability | A personal function that a person has switched on or been approved for, such as `mentor`. `IDN-E06` |
| Role | A named bundle of permissions. `IDN-E07` |
| Grant | A role given to an account in one organization, with a scope and an optional end date. `IDN-E08` |
| Permission | The right to do one kind of thing, named `domain.resource.action` |
| Context | The personal context, or one organization membership. Sent as `X-Acting-Context` |
| Scope | The part of the organization, or the records, that a grant reaches |
| Relationship | A tie to one record: owner, party, assignee, guardian |
| Entitlement | What a plan includes. `PAY-E08`. It limits use and never grants permission |
| Step-up | A second factor within the last 10 minutes (config) |

## 3. Individual users

### 3.1 Account types

Every signed-in person holds a base set of permissions without a role (section 9.1). Age, guardian consent and restrictions reduce it.

| Account type | Who | What it can do | How it is checked |
| --- | --- | --- | --- |
| Visitor | Not signed in | Read P0 Public pages, verify a credential, register, report illegal content | Rate limits by IP address |
| Adult | 18 or older | The full base set, and any capability | Declared date of birth at registration; a stronger check where a capability or payment needs it |
| Supervised minor | 13 to 17, from R3, with active guardian consent | The reduced base set | Declared date of birth, verified guardian link (`IDN-E12`), consent record |
| Restricted account | A person under a sanction | Read own data, export, appeal, contact support, pay what is owed, withdraw applications, and answer an open offer or interview. Submitted applications are kept and the employer is never told of the restriction. Every other write is refused. Where the restriction is for conduct that endangers others, the trust decision also says whether open interviews are cancelled; the employer is told only that the interview is cancelled. | `TRS-E03` action in force |
| Account in deletion | A person who asked for deletion | Cancel the request within the cooling-off time, download the export | `IDN-E11` state |

No adult acts or gives consent for another adult: a helper, relative or staff member cannot answer a consent, apply or share in a person's name. The guardian of a supervised minor (section 3.3) is not this case. No helper may be named (OD-A22), so no such role or delegation exists.

People under 13 are not accepted. Until R3, people under 18 are not accepted, and R3 opens to them only after the owner decision OD-A14 and its legal, guardian-consent, safeguarding and independent-review conditions. The age of majority is 18 in every region. Configuration may set a higher age for a region or a feature, never a lower one.

When a supervised person turns 18, the guardian link ends, the guardian loses access, every setting stays private, and the person chooses what to open.

### 3.2 Capabilities

A capability is gained once and used in the personal context. A person can also perform a similar function for an organization through a role. The two are separate.

| Capability | Gained by | Checked by | Suspended when | Lost when | Effect of loss |
| --- | --- | --- | --- | --- | --- |
| `learner` | Automatic at registration | Nobody | Account restricted | Account closed | Progress is kept until erasure |
| `candidate` | Automatic for adults | Declared age of 18 or more | Account restricted, or application abuse confirmed | Account closed | Open applications are withdrawn with a neutral notice |
| `instructor` | Application: profile, sample lesson, instructor terms. Selling also needs the CRD-F05 identity check and an approved seller account | `staff_content_reviewer` for content, `staff_verification` for identity | Upheld quality or conduct case; new terms not accepted within 30 days (config); expired seller check (selling only) | Given up, or permanent sanction | No new enrolments. Current learners keep the access they bought |
| `mentor` | Application: expertise with evidence at E2 or higher, conduct terms, identity check. A further safeguarding check before mentoring minors | `staff_verification` | Safeguarding report under review: new bookings and sessions with minors stop at once; a person decides within 72 hours, after which the stop for adults ends and the block on minors stays until decided (MNT-B20); expired identity check; two missed sessions in 30 days (config) | Given up, or permanent sanction | Future sessions are cancelled and refunded in full, also on a safety suspension |
| `freelancer` | From R5: identity check, seller account, freelance terms | `staff_verification` | Unresolved payment or identity problem; upheld fraud case | Given up after open contracts end, or permanent sanction | No new contracts. Open contracts follow the dispute rules |
| `creator` | Self-activated by adults with a public profile who accept the creator terms | Automatic check: no sanction in the last 90 days (config) | Repeated content sanctions | Given up, or permanent sanction | Scheduled posts stop. Published items stay unless a case removes them |
| `founder` | From R5: self-activated by adults | Nobody. Claims about investors or revenue are labelled "not verified" | Upheld misrepresentation case | Given up | The venture passes to another member or closes |
| `guardian` | An adult accepts an invitation and passes verification of adulthood and of the link | Provider check; `staff_verification` for exceptions | Dispute about the link, or a safeguarding concern | The minor turns 18, the link is withdrawn, or `staff_privacy` ends it | The minor's account is paused until another guardian consents |

Rules for all capabilities:

- Gaining, suspending and losing a capability writes an audit entry. The person is told the reason and how to appeal.
- An automatic suspension lasts at most 72 hours (config) without a human decision (GEN-B26). One exception: the block on sessions with people under 18 after a safeguarding report about a mentor has no automatic end and stays until a named person with `mentorship.safeguarding.handle` decides (MNT-B20).
- A suspended `candidate` capability, or a restricted account, keeps submitted applications and can still answer an open offer or interview (with step-up to accept). On permanent closure the neutral withdrawal above applies. The exception: where a restriction for conduct that endangers others cancels open interviews (section 3.1), the interview can no longer be attended.
- Suspension stops new activity first. It does not cut off people who have paid or are in the middle of something, unless safety requires it.
- A capability is never a statement of quality. Evidence levels and credentials do that.

### 3.3 Guardian access

A guardian sees which features are on, who can contact the minor, enrolled courses, booked events and the consent history. A guardian can withdraw consent, switch features off, ask for export and ask for deletion. A guardian cannot read messages, private notes or test answers, and cannot act as the minor. If a safety case shows that a guardian is a risk, `staff_trust_analyst` can suspend the link, and the guardian is told only that access has ended.

## 4. Organization types

| Type | May do after verification | Particular roles | Particular limits |
| --- | --- | --- | --- |
| Company or startup | Hire, train staff, issue credentials, buy services | `recruiter`, `hiring_manager`, `interviewer`, `people_admin`, `learning_admin` | — |
| Recruitment agency | Hire for clients it represents | `agency_recruiter` | A post names the client or says "Client name shared after shortlisting". The client engagement must be active. Overseas work needs licence evidence |
| Educational institution | Manage students, run placement, issue credentials, teach | `institution_admin`, `placement_officer`, `faculty` | Acts on students only through its own student records |
| Training provider | Publish and sell courses, issue certificates | `learning_admin`, `content_author` | May not present a programme as a recognised degree without a verified partner institution |
| Community or professional body | Communities, events, memberships | `community_manager`, `event_organizer` | Opens recruitment only after company verification |
| Incubator | Venture programmes | `event_organizer`, `analyst` | No investment transactions |
| Public or non-profit body | As a company | As a company | Verification uses public registers |

| Access by state | Members can | Members cannot |
| --- | --- | --- |
| Unverified | Set up, invite up to 10 members (config), prepare drafts | Publish jobs, contact candidates, issue credentials, receive money (GEN-B30) |
| Verified | Everything that their roles and the plan allow | — |
| Restricted | Read own records other than candidate applications, refund, export without candidate data | Publish, search candidates, start outreach, issue, receive payouts, open, answer or decide running applications (they are paused, JOB-F06.R9) |
| Closed | An owner downloads the export for 30 days (config) | Everything else |

Every organization has at least one `org_owner` (GEN-B34). The last owner cannot leave, be removed or be downgraded before passing ownership on. An organization with more than 10 members (config) is asked to name a second owner.

## 5. Decision order

Each request runs these checks in this order, and the first failure ends the check. Cheap and broad checks come first. Checks that could reveal a record come before any message about it. Step-up comes last, so that nobody is asked for a second factor for something they may not do.

```mermaid
flowchart TD
  A["Request"] --> B{"1. Identity: valid session or client?"}
  B -- no --> B1["401 not_authenticated"]
  B -- yes --> C{"2. Do age, guardian consent and restrictions allow it?"}
  C -- no --> C1["403 account_restricted"]
  C -- yes --> D{"3. Is the active context valid, and does the organization state allow it?"}
  D -- no --> D1["403 not_permitted"]
  D -- yes --> E{"4. Does this context hold the permission?"}
  E -- no --> E1["404 if existence is private, else 403 not_permitted"]
  E -- yes --> F{"5. Is the record inside the tenant, scope and unit?"}
  F -- no --> F1["404 not_found"]
  F -- yes --> G{"6. Owner, party or assignee where required, and no conflict of interest?"}
  G -- no --> G1["404 or 403 not_permitted"]
  G -- yes --> H{"7. Purpose stated and consent present?"}
  H -- no --> H1["403 consent_missing"]
  H -- yes --> I{"8. Does the plan include it, with limit left?"}
  I -- no --> I1["402 entitlement_required"]
  I -- yes --> J{"9. Step-up or second person needed?"}
  J -- "step-up missing" --> J1["401 step_up_required"]
  J -- "approval missing" --> J2["202 waiting for approval"]
  J -- satisfied --> K["Allow, apply field rules, write audit"]
```

| Step | Input | Rule |
| --- | --- | --- |
| 1 Identity | Session, token or client credential | Expired, revoked or wrong-audience credentials fail |
| 2 Age and restriction | Age band, region, guardian consent, sanctions | Read from current data, not from the session. Answering an open offer or interview is the exception of section 3.1 |
| 3 Active context | `X-Acting-Context` | The membership must be active. A context that the person does not hold fails. The server never falls back to another context |
| 4 Permission | Grants of that context only | A deny in an organization policy wins over an allow in a role |
| 5 Scope and unit | `org_id`, `unit_id`, job, course, client | `org_id` in the path, the context and the record must be equal |
| 6 Relationship | Owner, party, assignee, conflict rules | Sections 10 and 18 |
| 7 Purpose and consent | Purpose of the operation, `IDN-E10` | The domain that owns the data checks this itself |
| 8 Entitlement | `PAY-E08` | Never blocks export, deletion, reporting harm, appeals or safety actions |
| 9 Step-up and approval | Time of the last second factor, approval record | Section 8.2 |

After "Allow", **field rules** apply. The response leaves out fields that the caller may not see, and names them in `hidden_fields` only when the caller may know that they exist. Search, counts, exports and suggestions use the same decision, so a hidden record never changes a total or an autocomplete list.

**Freshness.** A changed grant, membership or restriction takes effect on the next request, and within 5 seconds (config) on open streams, sockets and cached decisions. If the decision service cannot read its data, the answer is no.

**Explanation.** Every decision has a reason code. A holder of `identity.grant.read` can ask "Why can this member do this?" and see the grant, scope and policy that decide it.

## 6. Scopes

A grant has exactly one scope. A grant without a scope is invalid; there is no silent default.

| Scope | Written as | Reaches |
| --- | --- | --- |
| Self | `self` | The person's own records |
| Record | `record:{type}:{id}` | One record and its children, for example one community or one event |
| Job | `job:{id}` | One posting, its requisition and its candidates |
| Course or cohort | `course:{id}`, `cohort:{id}` | One course or cohort, with its learners' work in it |
| Batch | `batch:{id}` | The students of one batch |
| Client | `client:{id}` | One client engagement of an agency |
| Unit | `unit:{id}` | One organization unit and the units below it |
| Organization | `org` | Every record of the organization that the permission covers |
| Platform | `platform` | Staff only |

- A grant may also carry limits: `max_pay_band`, `max_amount`, `region`.
- Unit scope reaches down the tree, never up or sideways. Before a unit is moved, the administrator sees who gains and who loses access. Grants are recalculated in the same transaction.
- A record without a unit is visible only to grants with `org` scope.
- A child record has the unit of its parent: a candidate record has that of its job, a submission that of its course.
- Units arrive in R4 (ORG-F03). Before that, grants use `org` or a narrower record scope.

## 7. Roles

System roles cannot be edited. An organization whose plan includes it can create custom roles from the organization permissions in section 8. A custom role cannot contain a permission that its author does not hold, a staff permission or a personal permission.

### 7.1 Personal capabilities as roles

| Role | Purpose | Scope | May | Must never |
| --- | --- | --- | --- | --- |
| `learner` | Learn and prove skills | `self` | Enrol, submit, take tests, review peers when assigned | See another learner's scores or an answer key |
| `candidate` | Find work | `self` | Apply, withdraw, answer, accept or decline offers | See other candidates, internal notes, or scorecards that were not shared |
| `instructor` | Teach | Own courses | Author, answer, grade, see learners' progress in own courses | See learners' contact details, other courses or hiring data; pass own course through quality review |
| `mentor` | Guide | Own bookings | Offer, host, share notes | Read a mentee's plan that was not shared; move paid sessions off the platform |
| `freelancer` | Sell services | Own listings and contracts | Propose, deliver, be paid | Ask for payment outside the protected flow while a contract is open |
| `creator` | Publish to an audience | Own content | Publish, schedule, see group figures | See a list of named readers, except subscribers who agreed to it |
| `founder` | Form a venture | Own ventures | Invite, match, share a showcase | Offer securities or take investment on the platform |
| `guardian` | Protect a minor | Linked minor | Consent, limit, export, ask for deletion | Read private messages or act as the minor |

### 7.2 Organization roles

The short code is used in the matrices.

| Code | Role | Purpose | Usual scope | May | Must never |
| --- | --- | --- | --- | --- | --- |
| OW | `org_owner` | Accountable for the organization | `org` | Settings, members, billing, ownership, closing | See candidate, student or learner records without a role that needs them |
| AD | `org_admin` | Runs the workspace | `org` | Members, roles, policies, units, integrations | Remove or demote an owner, transfer ownership, close the organization |
| RC | `recruiter` | Runs hiring | `job`, `unit` or `org` | Post, search, screen, schedule, prepare and send offers | Approve an offer that they prepared; use protected characteristics |
| HM | `hiring_manager` | Owns the hiring need and the decision | `job` or `unit` | Ask for headcount, read their candidates, decide, approve offers within limits | See candidates of other jobs; reject in bulk |
| IV | `interviewer` | Gives independent feedback | `job`, assigned interviews | Read the interview pack, submit a scorecard | See others' scorecards before submitting; see pay expectations; export |
| AG | `agency_recruiter` | Recruits for clients | `client` | Submit consenting candidates, manage submissions | Move a candidate to another client without new consent; see a client's other candidates |
| BM | `billing_manager` | Pays the bills | `org` | Plans, invoices, purchase orders, seats | See candidates, learners or content |
| LA | `learning_admin` | Runs organization learning | `unit` or `org` | Assign, build paths, see progress reports | See tests that an employee took personally |
| PA | `people_admin` | Runs workforce records and mobility | `unit` or `org` | Workforce directory, internal roles, onboarding | See an employee's applications to other employers |
| IA | `institution_admin` | Runs academic records | `unit` or `org` | Programmes, batches, students, faculty | See a student's private profile, or applications outside the institution's drives |
| PO | `placement_officer` | Runs placement | `batch`, `unit` or `org` | Drives, eligibility, outcomes, employer relations | Accept an offer for a student; share a student record without a drive or consent |
| FA | `faculty` | Teaches and assesses | `course`, `cohort` or `batch` | Teach, grade, supervise projects and internships | Change enrolment status or see placement pay |
| CA | `content_author` | Writes courses and tests | `course` or assigned items | Draft and edit content | Approve or publish own content; read learners' results by name |
| CM | `community_manager` | Runs a community | `record:community` | Rules, members, moderation, library | Read private messages; decide a report about themselves |
| EO | `event_organizer` | Runs events | `record:event` or `org` | Events, tickets, attendance, judging set-up | Judge an entry of a team to which they belong |
| AN | `analyst` | Reads group figures | `unit` or `org` | Dashboards with at least 10 people in a group | See a named person's record |
| MB | `member` | Belongs to the organization | `self` | See the member directory, take assigned training, refer people | Act in public for the organization |

- The creator of an organization becomes `org_owner` and is offered `recruiter` during set-up, so that a small company can start without role administration. Taking the second role is a visible choice.
- `community_manager` and `event_organizer` can also be held in the personal context, for a community or event that a person owns. The grant then has the scope of that one record.

### 7.3 Staff roles

Staff roles work only on the staff host with a staff account. Section 14 holds the common rules.

| Code | Role | Purpose | May | Must never |
| --- | --- | --- | --- | --- |
| SH | `staff_support` | Help people | Read tickets and basic account state, ask for a temporary access grant | See messages, test answers, identity documents or full payout details; change a decision |
| SM | `staff_moderator` | Apply content rules | Read reported content with its context, decide cases | Decide an appeal against an own decision; open private content without a report |
| ST | `staff_trust_analyst` | Find and stop abuse | Risk signals, linked accounts, severe cases, safeguarding | Decide on an automatic signal alone |
| SC | `staff_content_reviewer` | Keep learning and exam quality | Review courses, platform exams, taxonomy, help | Approve content that they wrote |
| SV | `staff_verification` | Confirm people, organizations and claims | Decide verification from evidence | Verify anyone they are tied to; copy documents out |
| SF | `staff_finance` | Keep correct books | Refunds, payouts, reconciliation, prices, tax set-up | Approve an own refund, price or adjustment; read messages |
| SP | `staff_privacy` | Uphold data rights and legal duties | Data requests, holds, grievances, transparency reports | Use personal data for another purpose |
| SA | `staff_platform_admin` | Run configuration | Settings, flags, templates, jobs, staff roles with a second person | Read private content; approve an own change |
| SS | `staff_security` | Detect and respond | Security events, session revocation, incidents, break-glass | Change moderation, finance or hiring results |
| SR | `staff_auditor` | Check independently | Read audit, configuration history and samples | Change anything, or hold another staff role |

## 8. Permission catalogue

### 8.1 Naming

- A name is `domain.resource.action` in lower case, with the resource in the singular. The first part is the domain name that events use: `identity`, `profile`, `skills`, `assessment`, `credentials`, `learning`, `social`, `messaging`, `community`, `events`, `jobs`, `recruitment`, `campus`, `freelance`, `ventures`, `projects`, `career`, `mentorship`, `organizations`, `payments`, `trust`, `platform`.
- `read` covers listing and opening. `manage` means create, update and delete, and is used where separating them protects nobody. `publish`, `approve`, `decide`, `export`, `send` and `assign` are always separate, because their effect leaves the workspace or the person who prepared them. `manage` never includes them.
- A name is never reused for another meaning.
- An operation on a person's own record in the personal context needs sign-in and ownership (`USR` with `OWN` in the API parts). It also has a name here when age, a capability or a sanction can take it away.

### 8.2 Columns and symbols

**Ctx** (context): `P` personal, `O` organization, `S` staff. Several letters mean the same right in different contexts, each with its own scope.

**Sens.** (sensitivity):

| Level | Meaning |
| --- | --- |
| 1 | Ordinary use, or public content |
| 2 | Affects other people, or shows personal data (P2) |
| 3 | Shows sensitive data (P3), or has a public, contractual or financial effect |
| 4 | Shows restricted data (P4), or can change who has power, money or standing |

**Check**:

| Symbol | Meaning |
| --- | --- |
| SU | Step-up sign-in, written `+SU` in the API parts |
| 2P | A second person approves before it takes effect |
| 2P* | A second person approves above a configured limit |
| RS | A written reason is required |
| LG | Reading is logged with record and purpose |
| — | Normal audit rules only |

Every staff permission needs step-up, so the column shows SU only for members of organizations and for persons.

A **second person** holds the same permission, is not the requester, sees the exact change, and answers within 24 hours (config). Without an answer the request expires. If the change differs from what was approved, the approval is void.

### 8.3 Identity and access (IDN)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `identity.capability.activate` | Ask for or switch on a personal capability | P | 1 | — |
| `identity.security.manage` | Change own password, factors, passkeys, recovery details and sessions | P | 4 | SU |
| `identity.consent.manage` | Give and withdraw own consents | P | 2 | — |
| `identity.data_request.create` | Ask for export, correction or deletion of own data | P | 3 | SU |
| `identity.guardian_link.manage` | Give, limit or withdraw consent for a linked minor | P | 4 | SU |
| `identity.role.read` | See roles and what they contain | O S | 1 | — |
| `identity.role.manage` | Create, change and retire custom roles | O | 4 | SU |
| `identity.grant.read` | See who holds which role, and why | O S | 2 | — |
| `identity.grant.manage` | Give, change and remove roles of members | O | 4 | SU |
| `identity.delegation.create` | Lend own permissions to a colleague for a limited time | O | 3 | SU |
| `identity.delegation.manage` | See and end any delegation in the organization | O | 3 | — |
| `identity.sso.manage` | Set up enterprise sign-in and user sync | O | 4 | SU, and 2P when another owner or administrator exists |
| `identity.access_review.run` | Start and complete an access review | O S | 3 | — |
| `identity.account.read` | See account state, capabilities and memberships of a person | S | 2 | LG |
| `identity.account.read_contact` | Reveal an email address or phone number | S | 3 | RS, LG |
| `identity.account.restrict` | Restrict or suspend an account | S | 4 | RS |
| `identity.account.restore` | Lift a restriction | S | 4 | RS |
| `identity.account.merge` | Join two accounts of one person | S | 4 | RS, 2P |
| `identity.recovery.review` | Decide a recovery request that automation could not | S | 4 | RS, 2P |
| `identity.session.revoke` | End sessions and tokens of an account | S | 3 | RS |
| `identity.security_event.read` | Read security events of one account with an open ticket, case or incident; device and city, never a full network address | S | 3 | LG |
| `identity.consent.read` | Read a person's consent history | S | 3 | RS, LG |
| `identity.data_request.manage` | Process data requests | S | 4 | RS |
| `identity.guardian_link.review` | Decide guardian link exceptions | S | 4 | RS |
| `identity.staff_role.manage` | Give and remove staff roles | S | 4 | RS, 2P |

### 8.4 Professional profile (PRO)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `profile.profile.update` | Edit own profile, entries and preferences | P | 1 | — |
| `profile.resume.manage` | Import, build and version own résumés | P | 2 | — |
| `profile.visibility.manage` | Decide who sees which section | P | 2 | — |
| `profile.public_page.publish` | Make a public, indexable page | P | 2 | — |
| `profile.open_to_work.manage` | Say that one is open to work, and to whom | P | 3 | — |
| `profile.recommendation.create` | Write a recommendation for someone with a stated relationship | P | 2 | — |
| `profile.analytics.read` | See figures about views of the own profile | P | 1 | — |
| `profile.person.read` | Open a person's profile for the organization, limited to what the person shows to that audience | O | 2 | — |

### 8.5 Skills and evidence (SKL)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `skills.person_skill.manage` | Edit own skills and link evidence | P | 1 | — |
| `skills.endorsement.create` | Confirm a skill of a known person in a stated context | P | 2 | — |
| `skills.evidence.read` | Read evidence that a person shared with the organization, or that a case needs | O S | 2 | — |
| `skills.role_profile.manage` | Edit role requirement maps of the organization or platform | O S | 2 | — |
| `skills.demand.read` | Download skill demand figures as a file | O S | 1 | — |
| `skills.taxonomy.manage` | Draft changes to skills, synonyms and relations | S | 2 | — |
| `skills.taxonomy.publish` | Release a taxonomy version | S | 3 | RS, 2P |
| `skills.evidence.revoke` | Mark evidence as false or withdrawn | S | 4 | RS, 2P |

### 8.6 Assessment (ASM)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `assessment.practice.use` | Practise and run code | P | 1 | — |
| `assessment.attempt.take` | Take a test | P | 2 | — |
| `assessment.appeal.create` | Contest an own result or integrity finding | P | 2 | — |
| `assessment.question.read` | See questions with their answers | P O S | 3 | LG for platform exams |
| `assessment.question.manage` | Write and edit questions | P O S | 2 | — |
| `assessment.question.approve` | Approve another author's question | O S | 3 | — |
| `assessment.definition.read` | See tests and their settings | P O S | 2 | — |
| `assessment.definition.manage` | Build and edit tests | P O S | 2 | — |
| `assessment.definition.publish` | Release a test version for use | P O S | 3 | 2P for platform exams |
| `assessment.assignment.create` | Assign a test to people | P O | 2 | — |
| `assessment.adjustment.manage` | Set extra time and other access adjustments | O S | 4 | LG |
| `assessment.attempt.read` | Read attempts and answers in scope | P O S | 3 | LG |
| `assessment.attempt.grade` | Score answers with a rubric | P O S | 3 | — |
| `assessment.result.release` | Release results to test takers | P O S | 3 | — |
| `assessment.integrity.read` | See integrity signals | P O S | 3 | LG |
| `assessment.integrity.decide` | Decide an integrity review | P O S | 4 | RS |
| `assessment.appeal.decide` | Decide an appeal; never by the first decider | O S | 4 | RS |
| `assessment.analytics.read` | See quality figures of questions and tests | P O S | 1 | — |
| `assessment.interview_room.host` | Run a live technical interview | O | 2 | — |
| `assessment.execution.manage` | Set languages, limits and state of the code sandbox | S | 4 | RS, 2P |

### 8.7 Credentials (CRD)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `credentials.credential.share` | Hold, hide and share own credentials | P | 2 | — |
| `credentials.verification.request` | Ask for a claim to be verified | P | 2 | — |
| `credentials.identity_check.start` | Start the own identity check | P | 4 | — |
| `credentials.dispute.create` | Contest a credential or a verification answer | P | 2 | — |
| `credentials.template.read` | See credential templates | O S | 1 | — |
| `credentials.template.manage` | Create and edit templates and criteria | O | 2 | — |
| `credentials.credential.read` | See credentials that the organization issued | O S | 2 | — |
| `credentials.credential.issue` | Issue a credential in the organization's name | O | 4 | SU for bulk or manual issue |
| `credentials.credential.revoke` | Revoke or correct an issued credential | O S | 4 | SU, RS; 2P for staff |
| `credentials.verification.respond` | Confirm or decline a claim that names the organization | O | 3 | — |
| `credentials.verification.review` | Decide claims that need platform review | S | 3 | RS, LG |
| `credentials.dispute.respond` | Answer a dispute as issuer | O | 3 | — |
| `credentials.dispute.decide` | Decide an unresolved dispute | S | 4 | RS |
| `credentials.identity_check.review` | Decide an identity check exception | S | 4 | RS, LG |
| `credentials.signing_key.rotate` | Rotate or revoke a signing key | S | 4 | RS, 2P |

### 8.8 Learning (LRN)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `learning.enrolment.create` | Enrol oneself | P | 1 | — |
| `learning.submission.create` | Submit work | P | 1 | — |
| `learning.peer_review.create` | Review the work of assigned peers | P | 2 | — |
| `learning.course_question.create` | Ask and reply in a course | P | 1 | — |
| `learning.course_review.create` | Rate a course after taking part | P | 2 | — |
| `learning.course.read` | See unpublished courses in scope | P O S | 1 | — |
| `learning.course.create` | Start a course | P O | 1 | — |
| `learning.course.update` | Edit drafts | P O | 2 | — |
| `learning.course.submit` | Send a course to quality review | P O | 2 | — |
| `learning.course.approve` | Approve another author's course inside the organization | O | 3 | — |
| `learning.course.publish` | Publish an approved version | P O | 3 | — |
| `learning.course.archive` | Stop new enrolments | P O | 3 | — |
| `learning.learner.read` | See learners and their progress in scope | P O | 3 | — |
| `learning.enrolment.manage` | Add, move and remove learners | O | 2 | — |
| `learning.submission.grade` | Grade work and give feedback | P O | 3 | — |
| `learning.grade.change` | Change a released grade or revoke a completion | P O | 4 | RS |
| `learning.completion.override` | Mark completion against the normal rule | O | 4 | RS, 2P |
| `learning.cohort.manage` | Create and run cohorts | P O | 2 | — |
| `learning.live_session.host` | Run a live class and its recording | P O | 2 | — |
| `learning.announcement.send` | Write to enrolled learners | P O | 2 | — |
| `learning.analytics.read` | See group learning figures and early warnings in scope | P O | 2 | — |
| `learning.path.manage` | Build learning paths | P O | 2 | — |
| `learning.programme.manage` | Edit the structure of an academic programme | O | 3 | — |
| `learning.credit.approve` | Approve a credit record | O | 4 | RS |
| `learning.aid.manage` | Set up aid schemes | O S | 3 | 2P* |
| `learning.aid.decide` | Decide an aid application | O S | 3 | RS |
| `learning.interop.manage` | Set up external learning tools and packages | O | 3 | SU |
| `learning.quality_review.decide` | Decide the platform's quality review | S | 3 | RS |
| `learning.course.unpublish` | Take a course down, or stop a cohort | S | 4 | RS |

### 8.9 Network (SOC) and messaging (MSG)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `social.connection.create` | Connect and follow | P | 1 | — |
| `social.post.create` | Publish, edit and delete own posts | P | 2 | — |
| `social.comment.create` | Comment, react and repost | P | 1 | — |
| `social.article.publish` | Publish long-form articles | P | 2 | — |
| `social.introduction.request` | Ask a contact for an introduction | P | 2 | — |
| `social.newsletter.publish` | Publish a newsletter to subscribers | P O | 3 | — |
| `social.series.manage` | Schedule posts and run series | P O | 2 | — |
| `social.audience.read` | See figures about the own or organization audience | P O | 1 | — |
| `social.org_update.manage` | Draft, edit and remove organization posts, and hide comments on them | O | 2 | — |
| `social.org_update.publish` | Post in the organization's name | O | 3 | — |
| `social.topic.manage` | Merge, rename and block topics | S | 2 | RS |
| `messaging.message.send` | Write in a conversation in which one takes part | P O | 2 | — |
| `messaging.request.send` | Write to someone outside one's contacts | P O | 2 | — |
| `messaging.group.create` | Start a group conversation | P | 2 | — |
| `messaging.org_thread.read` | Read organization threads tied to a record in scope | O | 3 | — |
| `messaging.org_thread.reply` | Answer in those threads in the organization's name | O | 3 | — |
| `messaging.reported_message.read` | Read reported messages, and up to 10 messages around each (config) | S | 3 | RS, LG |

### 8.10 Communities (COM) and events (EVT)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `community.community.create` | Create a community | P O | 2 | — |
| `community.membership.join` | Join, or ask to join | P | 1 | — |
| `community.thread.create` | Start threads, answer and vote | P | 1 | — |
| `community.community.manage` | Edit rules, spaces and settings | P O | 2 | — |
| `community.member.manage` | Admit and remove members, give community roles | P O | 3 | — |
| `community.content.moderate` | Hide, lock, pin and remove content, warn members | P O | 3 | RS |
| `community.case.escalate` | Send a case to platform staff | P O | 2 | — |
| `community.library.manage` | Curate the library | P O | 1 | — |
| `community.plan.manage` | Set paid membership plans | P O | 3 | SU |
| `community.analytics.read` | See group figures | P O | 1 | — |
| `events.registration.create` | Register, join a team and submit an entry | P | 1 | — |
| `events.leaderboard.join` | Appear in a public ranking | P | 2 | — |
| `events.event.manage` | Create and edit events, sessions and forms | P O | 2 | — |
| `events.event.publish` | Publish an event | P O | 3 | — |
| `events.event.cancel` | Cancel an event and start refunds | P O | 3 | SU when tickets were sold |
| `events.ticket.manage` | Set ticket types and prices | P O | 3 | — |
| `events.registration.read` | See registrations | P O | 3 | — |
| `events.registration.manage` | Accept, move and cancel registrations | P O | 2 | — |
| `events.registration.export` | Export the attendee list. Held in a sponsor organization, it covers only that sponsor's consented adult contacts (EVT-P68), never the list | O | 3 | SU, LG |
| `events.attendance.record` | Check people in | P O | 2 | — |
| `events.session.host` | Run a webinar or workshop | P O | 2 | — |
| `events.entry.judge` | Score assigned entries | P O | 3 | — |
| `events.result.publish` | Publish results | P O | 3 | 2P when a prize or credential depends on it |
| `events.result.change` | Correct published results | P O | 4 | RS, 2P |
| `events.booth.manage` | Run a career fair booth | O | 2 | — |

### 8.11 Job marketplace (JOB)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `jobs.application.submit` | Apply, answer and withdraw | P | 2 | — |
| `jobs.saved_job.manage` | Save jobs and set alerts | P | 1 | — |
| `jobs.employer_review.create` | Review a workplace or an interview | P | 2 | — |
| `jobs.pay_report.create` | Give a pay data point | P | 3 | — |
| `jobs.referral.request` | Ask for a referral | P | 2 | — |
| `jobs.posting.read` | See drafts, versions and figures of posts | O S | 1 | — |
| `jobs.posting.create` | Draft a post | O | 1 | — |
| `jobs.posting.update` | Edit a post | O | 2 | — |
| `jobs.posting.publish` | Publish or reopen a post | O | 3 | — |
| `jobs.posting.close` | Pause or close a post | O | 3 | — |
| `jobs.posting.review` | Decide posts that a safety check holds | S | 3 | RS |
| `jobs.promotion.manage` | Buy and manage labelled promotion | O | 3 | — |
| `jobs.application.read` | See applications and snapshots for jobs in scope | O | 3 | — |
| `jobs.referral.create` | Refer a person, with their consent, to a job of the own organization | O | 2 | — |
| `jobs.referral.manage` | Set referral rules and settle duplicates | O | 2 | — |
| `jobs.employer_review.respond` | Answer reviews in public | O | 3 | — |
| `jobs.pay_insight.read` | See pay ranges with source and sample size | P O | 1 | — |
| `jobs.distribution.manage` | Connect external job channels | O | 3 | SU |

### 8.12 Recruitment (REC)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `recruitment.offer.accept` | Accept, decline or answer an own offer | P | 4 | SU to accept |
| `recruitment.requisition.read` | See requisitions | O | 2 | — |
| `recruitment.requisition.create` | Ask for headcount | O | 2 | — |
| `recruitment.requisition.approve` | Approve headcount and pay band | O | 3 | — |
| `recruitment.team.manage` | Choose the hiring team of a job | O | 3 | — |
| `recruitment.candidate.read` | See candidates in the pipeline | O | 3 | — |
| `recruitment.candidate.read_pay` | See pay expectations and offered pay | O | 3 | — |
| `recruitment.candidate.create` | Add a candidate by hand, with source and consent | O | 3 | — |
| `recruitment.candidate.comment` | Write internal notes | O | 2 | — |
| `recruitment.candidate.move` | Change stage | O | 3 | — |
| `recruitment.candidate.reject` | Reject with a reason; the acting person is recorded | O | 4 | RS |
| `recruitment.candidate.export` | Export candidate data | O | 4 | SU, RS, LG |
| `recruitment.adjustment.read` | See requested interview adjustments | O | 4 | LG |
| `recruitment.screening.manage` | Set screening questions and eligibility rules | O | 3 | — |
| `recruitment.assessment.assign` | Send a test to a candidate | O | 3 | — |
| `recruitment.assessment.read` | See a candidate's result for that job | O | 3 | — |
| `recruitment.interview.read` | See interviews in scope | O | 2 | — |
| `recruitment.interview.schedule` | Plan, move and cancel interviews | O | 2 | — |
| `recruitment.interview.conduct` | Open the interview pack and hold the interview | O | 3 | — |
| `recruitment.scorecard.submit` | Submit the own scorecard | O | 3 | — |
| `recruitment.scorecard.read` | Read all scorecards; interviewers only after their own | O | 3 | — |
| `recruitment.decision.record` | Record the hiring decision as a named person | O | 4 | RS |
| `recruitment.offer.read` | See offers | O | 3 | — |
| `recruitment.offer.prepare` | Draft and change an offer | O | 3 | — |
| `recruitment.offer.approve` | Approve an offer; never by its preparer | O | 4 | SU |
| `recruitment.offer.send` | Send an approved offer | O | 4 | — |
| `recruitment.offer.withdraw` | Withdraw a sent offer | O | 4 | SU, RS |
| `recruitment.message.send` | Write to candidates and use templates | O | 2 | — |
| `recruitment.template.manage` | Edit message, scorecard and offer templates | O | 2 | — |
| `recruitment.search.use` | Search people who chose to be found | O | 3 | LG |
| `recruitment.pool.manage` | Keep talent pools of consenting people | O | 3 | — |
| `recruitment.outreach.send` | Contact found people within limits | O | 3 | — |
| `recruitment.workflow.manage` | Edit stages, rules and automation | O | 3 | — |
| `recruitment.analytics.read` | See hiring figures and fairness measures for groups | O | 2 | — |
| `recruitment.client.manage` | Manage an agency's client engagements | O | 3 | — |
| `recruitment.submission.create` | Submit a candidate to a client, with consent | O | 3 | — |
| `recruitment.handover.send` | Send an accepted hire to onboarding or an HR system | O | 4 | — |

### 8.13 Early careers and campus (CAM)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `campus.drive.join` | Take part in drives of the own institution | P | 2 | — |
| `campus.placement.log` | Keep the own internship log, evaluate and raise issues | P | 2 | — |
| `campus.explorer.use` | Use the school explorer | P | 1 | — |
| `campus.explorer.assign` | Assign explorer activities to an own class | O | 2 | — |
| `campus.explorer.manage` | Write explorer activities | S | 2 | — |
| `campus.explorer.publish` | Approve and publish explorer activities; never by their author | S | 3 | RS |
| `campus.internship.manage` | Set internship terms on posts in scope | O | 2 | — |
| `campus.internship.review` | Decide the check of an unpaid internship | S | 3 | RS |
| `campus.placement.read` | See placements in scope | O | 3 | — |
| `campus.placement.supervise` | Confirm logs, hold check-ins, handle issues | O | 2 | — |
| `campus.placement.evaluate` | Evaluate an intern | O | 3 | — |
| `campus.placement.complete` | Confirm completion, which creates a record | O | 3 | — |
| `campus.agreement.sign` | Sign an internship or apprenticeship agreement for the organization | O | 4 | SU |
| `campus.apprenticeship.manage` | Keep apprenticeship contracts and statutory fields | O | 3 | — |
| `campus.programme.manage` | Run trainee intakes and rotations | O | 2 | — |
| `campus.drive.read` | See drives that the organization runs or was invited to | O | 2 | — |
| `campus.drive.manage` | Set up a drive, its rounds and slots | O | 2 | — |
| `campus.drive.publish` | Open a drive to students and employers | O | 3 | — |
| `campus.drive.participate` | Take part in a drive as an employer | O | 3 | — |
| `campus.eligibility.override` | Admit or exclude a student against the rule | O | 4 | RS |
| `campus.appeal.decide` | Decide a student's placement appeal; never by the first decider | O | 4 | RS |
| `campus.participation.manage` | Manage participants, rounds and attendance | O | 3 | — |
| `campus.policy.manage` | Set placement policy, such as the one-offer rule | O | 3 | — |
| `campus.outcome.record` | Record placement outcomes | O | 3 | — |
| `campus.relationship.manage` | Manage employer or campus relations | O | 2 | — |
| `campus.report.read` | See outcome reports for groups | O | 2 | — |
| `campus.report.create` | Create a frozen placement report | O | 3 | — |
| `campus.report.publish` | Publish a placement report; never by its creator | O | 4 | RS |
| `campus.report.export` | Export named outcome data for a stated duty | O | 4 | SU, RS, LG |

### 8.14 Freelance (FRL) and ventures (VEN)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `freelance.service.publish` | Publish service packages | P O | 2 | — |
| `freelance.brief.manage` | Write, open and close project briefs | P O | 2 | — |
| `freelance.proposal.submit` | Propose for a brief | P O | 2 | — |
| `freelance.proposal.read` | Compare proposals to own briefs | P O | 3 | — |
| `freelance.contract.read` | See contracts to which one is a party | P O | 3 | — |
| `freelance.contract.accept` | Agree to a contract or a change | P O | 4 | SU |
| `freelance.team.manage` | Set members and shares of a contract team | P O | 3 | SU to change shares |
| `freelance.milestone.submit` | Deliver work | P O | 2 | — |
| `freelance.milestone.accept` | Accept work, which releases money | P O | 4 | SU |
| `freelance.milestone.secure` | Put milestone money into protected holding | P O | 4 | SU |
| `freelance.dispute.create` | Open a work dispute | P O | 3 | — |
| `freelance.review.create` | Review the other party | P O | 2 | — |
| `freelance.dispute.decide` | Decide a work dispute | S | 4 | RS, 2P* |
| `ventures.venture.create` | Create a venture | P | 1 | — |
| `ventures.venture.manage` | Edit a venture, its assumptions and milestones | P | 2 | — |
| `ventures.member.manage` | Invite and remove venture members | P | 3 | — |
| `ventures.match.use` | Search for co-founders and be found | P | 2 | — |
| `ventures.showcase.share` | Share a showcase with chosen people | P | 2 | — |
| `ventures.application.create` | Apply to a programme | P | 2 | — |
| `ventures.programme.manage` | Run a venture programme | O | 2 | — |
| `ventures.application.read` | Read programme applications | O | 3 | — |
| `ventures.application.decide` | Admit or decline a venture | O | 3 | RS |

### 8.15 Projects (PRJ), career (CAR) and mentorship (MNT)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `projects.project.manage` | Create and edit own projects and milestones | P | 1 | — |
| `projects.project.publish` | Publish a project or portfolio | P | 2 | — |
| `projects.contribution.confirm` | Confirm a collaborator's part | P O | 2 | — |
| `projects.source.connect` | Link a repository or live site | P | 2 | — |
| `projects.feedback.create` | Give a structured review | P | 2 | — |
| `projects.opportunity.publish` | Publish a call for collaborators | P O | 2 | — |
| `career.goal.manage` | Set goals and plans | P | 1 | — |
| `career.plan.share` | Share a plan with a named person | P | 2 | — |
| `career.plan.read` | Read a plan that was shared with the reader | P O | 3 | — |
| `career.assistant.use` | Use the career assistant | P | 2 | — |
| `career.offer_comparison.manage` | Compare own offers | P | 3 | — |
| `career.outcome.create` | Report what happened next | P | 2 | — |
| `career.outcome.read` | See outcome figures for groups | O S | 2 | — |
| `career.path.manage` | Curate career paths | S | 2 | RS, 2P |
| `mentorship.booking.create` | Book a mentor | P | 1 | — |
| `mentorship.review.create` | Review a session | P | 2 | — |
| `mentorship.offering.manage` | Set offerings, prices and availability | P | 2 | — |
| `mentorship.offering.publish` | Become bookable | P | 2 | — |
| `mentorship.booking.decide` | Accept, decline or move a booking | P | 2 | — |
| `mentorship.session.host` | Hold a session and share notes | P | 2 | — |
| `mentorship.programme.manage` | Run an organization's mentoring programme | O | 2 | — |
| `mentorship.match.decide` | Confirm programme matches | O | 2 | — |
| `mentorship.report.read` | See group figures of a programme | O | 2 | — |
| `mentorship.mentor.review` | Decide mentor applications, quality reviews and booking problems | S | 3 | RS |
| `mentorship.safeguarding.handle` | Handle safeguarding reports | S | 4 | RS, LG |

### 8.16 Organizations (ORG)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `organizations.organization.create` | Create an organization | P | 1 | — |
| `organizations.settings.read` | See settings and policies | O | 1 | — |
| `organizations.settings.manage` | Edit name, brand and defaults | O | 2 | — |
| `organizations.policy.manage` | Edit security, data, hiring and learning policies | O | 4 | SU |
| `organizations.member.read` | See the member list | O | 2 | — |
| `organizations.member.invite` | Invite people as `member` | O | 2 | — |
| `organizations.member.remove` | Suspend or remove members | O | 3 | RS |
| `organizations.unit.manage` | Create, move and close units | O | 3 | — |
| `organizations.verification.submit` | Send verification evidence | O | 3 | — |
| `organizations.page.manage` | Edit and publish the public page | O | 3 | — |
| `organizations.ownership.transfer` | Pass ownership to a member, who must accept | O | 4 | SU |
| `organizations.organization.close` | Close the organization | O | 4 | SU, RS, and 2P when another owner exists |
| `organizations.data.export` | Export the organization's data | O | 4 | SU, RS, LG |
| `organizations.program.manage` | Edit administrative programmes and batches | O | 2 | — |
| `organizations.student.read` | See student records in scope | O | 3 | — |
| `organizations.student.manage` | Add, change and end student records | O | 3 | — |
| `organizations.student.import` | Import records in bulk | O | 3 | SU |
| `organizations.student.export` | Export student records | O | 4 | SU, RS, LG |
| `organizations.training.assign` | Assign training to staff | O | 2 | — |
| `organizations.training.read` | See progress in assigned training by name | O | 3 | — |
| `organizations.workforce.read` | See the workforce directory and agreed skills | O | 3 | — |
| `organizations.workforce.manage` | Edit workforce records and onboarding | O | 3 | — |
| `organizations.internal_opportunity.manage` | Publish internal roles and projects | O | 2 | — |
| `organizations.succession.manage` | See and edit a succession plan on which the holder is a named editor or viewer | O | 4 | SU, LG |
| `organizations.analytics.read` | See figures of the organization for groups | O | 2 | — |
| `organizations.organization.read` | See an organization's record and state | S | 2 | LG |
| `organizations.verification.decide` | Decide organization verification | S | 4 | RS |
| `organizations.ownership.appoint` | Appoint an owner to an organization that lost its last owner (ORG-B03) | S | 4 | RS, 2P |
| `organizations.organization.restrict` | Restrict or suspend an organization | S | 4 | RS, 2P |
| `organizations.organization.restore` | Lift a restriction | S | 4 | RS |

### 8.17 Commerce (PAY)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `payments.order.create` | Buy | P O | 3 | — |
| `payments.subscription.manage` | Start, change and cancel a plan | P O | 3 | — |
| `payments.refund.request` | Ask for a refund | P O | 2 | — |
| `payments.seller_account.manage` | Set up payout and tax details | P O | 4 | SU |
| `payments.payout.read` | See earnings and payouts in scope | P O S | 3 | — |
| `payments.discount.manage` | Create coupons and grants for own products, or for the platform | P O S | 3 | 2P* |
| `payments.billing.read` | See plan, invoices and usage | O | 2 | — |
| `payments.billing.manage` | Edit billing details, purchase orders and cost centres | O | 4 | SU |
| `payments.seat.assign` | Give and take paid seats | O | 2 | — |
| `payments.product.manage` | Draft products and prices | S | 3 | — |
| `payments.price.publish` | Make a price or plan live | S | 4 | RS, 2P |
| `payments.commission.manage` | Set commission rules | S | 4 | RS, 2P |
| `payments.tax_rule.manage` | Set tax rules and document series | S | 4 | RS, 2P |
| `payments.order.read` | Read orders, payments and refunds | S | 3 | LG |
| `payments.refund.approve` | Approve a refund outside the automatic rule | S | 4 | RS, 2P* |
| `payments.credit.decide` | Decide an organization's credit terms and limit | S | 4 | RS, 2P* |
| `payments.payout.hold` | Hold a payout | S | 4 | RS |
| `payments.payout.release` | Release a held payout | S | 4 | RS, 2P* |
| `payments.held_fund.release` | Carry out a decided dispute on held money | S | 4 | RS, 2P |
| `payments.dispute.manage` | Answer card and bank disputes | S | 3 | — |
| `payments.seller_account.review` | Decide seller checks that the provider sends back | S | 4 | RS, LG |
| `payments.ledger.read` | Read the ledger | S | 3 | LG |
| `payments.ledger.adjust` | Post a reversing, correcting or write-off entry | S | 4 | RS, 2P |
| `payments.ledger.export` | Export finance data | S | 4 | RS, LG |
| `payments.reconciliation.run` | Run and resolve reconciliation | S | 3 | — |
| `payments.period.close` | Close an accounting period | S | 4 | RS, 2P |

### 8.18 Trust and administration (TRS)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `trust.report.create` | Report anything, and block people | P O | 1 | — |
| `trust.appeal.create` | Appeal a decision about oneself or one's organization | P O | 2 | — |
| `trust.ticket.create` | Open a support ticket or grievance | P O | 1 | — |
| `trust.org_audit.read` | Read the organization's own audit log | O | 3 | LG |
| `trust.org_audit.export` | Export it | O | 4 | SU, LG |
| `trust.case.read` | Read reports and cases with their context | S | 3 | LG |
| `trust.case.assign` | Assign and prioritize cases | S | 2 | — |
| `trust.case.decide` | Decide a case and apply the action | S | 4 | RS; 2P for permanent removal of an account or organization |
| `trust.action.reverse` | Reverse an action after a new fact or an appeal | S | 4 | RS |
| `trust.appeal.decide` | Decide an appeal; never by the first decider | S | 4 | RS |
| `trust.quality.review` | Sample decisions for quality, verification decisions included; a holder sees only samples of decisions their own role may take | S | 3 | LG |
| `trust.signal.read` | Read risk signals and links between accounts | S | 3 | LG |
| `trust.rule.manage` | Change detection rules | S | 4 | RS, 2P |
| `trust.ticket.read` | Read tickets | S | 3 | LG |
| `trust.ticket.reply` | Answer and close tickets | S | 2 | — |
| `trust.access_grant.request` | Ask for temporary access to one record | S | 3 | RS |
| `trust.access_grant.approve` | Approve such a request; never one's own | S | 4 | RS |
| `trust.break_glass.use` | Take emergency access | S | 4 | RS, reviewed afterwards |
| `trust.audit.read` | Read the platform audit log | S | 4 | LG |
| `trust.audit.export` | Export audit entries | S | 4 | RS, LG |
| `trust.config.read` | Read configuration and its history | S | 2 | — |
| `trust.config.manage` | Draft a configuration change | S | 3 | — |
| `trust.config.publish` | Make it live | S | 4 | RS, 2P |
| `trust.flag.manage` | Change feature flags | S | 3 | RS; 2P to switch on or widen, none to switch off |
| `trust.policy.publish` | Publish a version of a policy or terms | S | 4 | RS, 2P |
| `trust.legal_hold.manage` | Place and lift legal holds | S | 4 | RS, 2P |
| `trust.grievance.handle` | Handle statutory grievances and lawful orders | S | 4 | RS |
| `trust.transparency.publish` | Publish transparency reports | S | 3 | 2P |
| `trust.dashboard.read` | See health and business figures for groups | S | 2 | — |
| `trust.incident.manage` | Open, run and close incidents | S | 4 | RS |

### 8.19 Platform services (PLT)

| Permission | Meaning | Ctx | Sens. | Check |
| --- | --- | --- | --- | --- |
| `platform.file.create` | Upload files within limits | P O | 1 | — |
| `platform.search.use` | Search | P O | 1 | — |
| `platform.ai.use` | Use AI functions that policy allows | P O | 2 | — |
| `platform.connected_account.manage` | Connect and disconnect external accounts | P | 3 | SU to connect |
| `platform.meeting.host` | Open a meeting room for an own booking, class or event | P O | 2 | — |
| `platform.api_client.manage` | Create API clients and rotate their secrets | O | 4 | SU |
| `platform.webhook.manage` | Subscribe endpoints and replay deliveries | O | 4 | SU |
| `platform.connector.manage` | Connect external systems | O | 4 | SU |
| `platform.ai_policy.manage` | Set what AI may be used for, in the organization or on the platform | O S | 4 | SU, RS; 2P for staff |
| `platform.ai_model.manage` | Approve models, prompts and evaluation results | S | 4 | RS, 2P |
| `platform.ai_request.read` | Read a stored AI request for an investigation | S | 4 | RS, LG |
| `platform.analytics.read` | See product figures for groups | S | 2 | — |
| `platform.metric.manage` | Define metrics | S | 2 | — |
| `platform.template.manage` | Edit notification templates | S | 3 | 2P for security and legal messages |
| `platform.broadcast.send` | Send a service message to many people | S | 4 | RS, 2P |
| `platform.translation.manage` | Edit translations | S | 1 | — |
| `platform.help.manage` | Edit help articles | S | 1 | — |
| `platform.file.quarantine` | Quarantine or release a file | S | 4 | RS |
| `platform.partner.approve` | Approve partner clients and scopes | S | 4 | RS, 2P |
| `platform.search.reindex` | Rebuild search indexes | S | 2 | — |
| `platform.job.manage` | Pause, retry and cancel background jobs | S | 3 | RS |
| `platform.event.replay` | Replay failed events; more than 1,000 need a second person | S | 4 | RS |
| `platform.health.read` | See technical health | S | 1 | — |

## 9. Who holds which permission

Symbols in every matrix:

| Symbol | Meaning |
| --- | --- |
| Y | Held, within the scope of the grant |
| A | Held only for records that are assigned to the person, or that the person created or is a party to |
| L | Limited as the note under the table says |
| – | Not held |

A role or permission that is not in a table has no grant there. The checks in section 8 apply in addition.

### 9.1 Personal context

**Adult** and **Minor** are the base sets. Every adult holds the roles `learner` and `candidate`, and every supervised minor holds `learner`, so those two roles are the base sets. The last column shows what the other capabilities add. Everyone keeps the base set.

Narrow grants (OD-A23): a minor's `social.connection.create` covers following organizations only (SOC-P08). An adult without the `mentor` capability holds `mentorship.offering.manage` only for the own mentor application, and nothing is bookable. The community permissions apply only to a community where the person holds the owner or moderator role that allows the action.

| Permission | Adult | Minor | Added by a capability |
| --- | --- | --- | --- |
| `identity.capability.activate` | Y | – | – |
| `identity.security.manage` | Y | Y | – |
| `identity.consent.manage` | Y | L | `guardian` L |
| `identity.data_request.create` | Y | Y | `guardian` L |
| `identity.guardian_link.manage` | – | – | `guardian` Y |
| `profile.profile.update` | Y | Y | – |
| `profile.resume.manage` | Y | Y | – |
| `profile.visibility.manage` | Y | L | – |
| `profile.public_page.publish` | Y | – | – |
| `profile.open_to_work.manage` | Y | – | – |
| `profile.recommendation.create` | Y | – | – |
| `profile.analytics.read` | Y | – | – |
| `skills.person_skill.manage` | Y | Y | – |
| `skills.endorsement.create` | Y | – | – |
| `assessment.practice.use` | Y | Y | – |
| `assessment.attempt.take` | Y | Y | – |
| `assessment.appeal.create` | Y | Y | `guardian` L |
| `assessment.question.read` | – | – | `instructor` A |
| `assessment.question.manage` | – | – | `instructor` A |
| `assessment.definition.read` | – | – | `instructor` A |
| `assessment.definition.manage` | – | – | `instructor` A |
| `assessment.definition.publish` | – | – | `instructor` A |
| `assessment.assignment.create` | – | – | `instructor` A |
| `assessment.attempt.read` | – | – | `instructor` A |
| `assessment.attempt.grade` | – | – | `instructor` A |
| `assessment.result.release` | – | – | `instructor` A |
| `assessment.integrity.read` | – | – | `instructor` A |
| `assessment.integrity.decide` | – | – | `instructor` A |
| `assessment.analytics.read` | – | – | `instructor` A |
| `credentials.credential.share` | Y | L | – |
| `credentials.verification.request` | Y | – | – |
| `credentials.identity_check.start` | Y | – | – |
| `credentials.dispute.create` | Y | Y | `guardian` L |
| `learning.enrolment.create` | Y | L | – |
| `learning.submission.create` | Y | Y | – |
| `learning.peer_review.create` | Y | L | – |
| `learning.course_question.create` | Y | Y | – |
| `learning.course_review.create` | Y | – | – |
| `learning.course.read` | – | – | `instructor` A |
| `learning.course.create` | – | – | `instructor` Y |
| `learning.course.update` | – | – | `instructor` A |
| `learning.course.submit` | – | – | `instructor` A |
| `learning.course.publish` | – | – | `instructor` A, after quality review |
| `learning.course.archive` | – | – | `instructor` A |
| `learning.learner.read` | – | – | `instructor` A |
| `learning.submission.grade` | – | – | `instructor` A |
| `learning.grade.change` | – | – | `instructor` A |
| `learning.cohort.manage` | – | – | `instructor` A |
| `learning.live_session.host` | – | – | `instructor` A |
| `learning.announcement.send` | – | – | `instructor` A |
| `learning.analytics.read` | – | – | `instructor` A |
| `learning.path.manage` | – | – | `instructor` A |
| `social.connection.create` | Y | L | – |
| `social.post.create` | Y | – | – |
| `social.comment.create` | Y | – | – |
| `social.article.publish` | Y | – | – |
| `social.introduction.request` | Y | – | – |
| `social.newsletter.publish` | – | – | `creator` Y |
| `social.series.manage` | – | – | `creator` Y |
| `social.audience.read` | – | – | `creator` Y |
| `messaging.message.send` | Y | L | – |
| `messaging.request.send` | Y | – | – |
| `messaging.group.create` | Y | – | – |
| `community.community.create` | Y | – | – |
| `community.community.manage` | A | – | – |
| `community.member.manage` | A | – | – |
| `community.content.moderate` | A | – | – |
| `community.case.escalate` | A | – | – |
| `community.library.manage` | A | – | – |
| `community.plan.manage` | A | – | – |
| `community.analytics.read` | A | – | – |
| `community.membership.join` | Y | L | – |
| `community.thread.create` | Y | L | – |
| `events.registration.create` | Y | L | – |
| `events.leaderboard.join` | Y | – | – |
| `events.event.manage` | Y | – | – |
| `events.event.publish` | Y | – | – |
| `events.entry.judge` | A | – | – |
| `jobs.application.submit` | Y | – | – |
| `jobs.saved_job.manage` | Y | – | – |
| `jobs.employer_review.create` | Y | – | – |
| `jobs.pay_report.create` | Y | – | – |
| `jobs.pay_insight.read` | Y | – | – |
| `jobs.referral.request` | Y | – | – |
| `recruitment.offer.accept` | A | – | – |
| `campus.drive.join` | A | – | – |
| `campus.placement.log` | A | – | – |
| `campus.explorer.use` | Y | Y | – |
| `freelance.brief.manage` | Y | – | – |
| `freelance.proposal.read` | A | – | – |
| `freelance.contract.read` | A | – | – |
| `freelance.contract.accept` | A | – | – |
| `freelance.milestone.accept` | A | – | – |
| `freelance.milestone.secure` | A | – | – |
| `freelance.dispute.create` | A | – | – |
| `freelance.review.create` | A | – | – |
| `freelance.service.publish` | – | – | `freelancer` Y |
| `freelance.team.manage` | – | – | `freelancer` A |
| `freelance.proposal.submit` | – | – | `freelancer` Y |
| `freelance.milestone.submit` | – | – | `freelancer` A |
| `ventures.venture.create` | – | – | `founder` Y |
| `ventures.venture.manage` | – | – | `founder` A |
| `ventures.member.manage` | – | – | `founder` A |
| `ventures.match.use` | – | – | `founder` Y |
| `ventures.showcase.share` | – | – | `founder` A |
| `ventures.application.create` | – | – | `founder` A |
| `projects.project.manage` | Y | Y | – |
| `projects.project.publish` | Y | – | – |
| `projects.contribution.confirm` | A | A | – |
| `projects.source.connect` | Y | – | – |
| `projects.feedback.create` | Y | L | – |
| `projects.opportunity.publish` | Y | – | – |
| `career.goal.manage` | Y | Y | – |
| `career.plan.share` | Y | L | – |
| `career.plan.read` | A | – | – |
| `career.assistant.use` | Y | – | – |
| `career.offer_comparison.manage` | Y | – | – |
| `career.outcome.create` | Y | – | – |
| `mentorship.booking.create` | Y | L | – |
| `mentorship.review.create` | A | A | – |
| `mentorship.offering.manage` | A | – | `mentor` Y |
| `mentorship.offering.publish` | – | – | `mentor` Y |
| `mentorship.booking.decide` | – | – | `mentor` A |
| `mentorship.session.host` | – | – | `mentor` A |
| `organizations.organization.create` | Y | – | – |
| `payments.order.create` | Y | – | – |
| `payments.subscription.manage` | Y | – | – |
| `payments.refund.request` | A | – | – |
| `payments.seller_account.manage` | – | – | `instructor`, `mentor`, `freelancer`, `creator` Y |
| `payments.payout.read` | – | – | `instructor`, `mentor`, `freelancer`, `creator` A |
| `payments.discount.manage` | – | – | `instructor`, `mentor`, `creator` A |
| `trust.report.create` | Y | Y | – |
| `trust.appeal.create` | Y | Y | `guardian` L |
| `trust.ticket.create` | Y | Y | – |
| `platform.file.create` | Y | Y | – |
| `platform.search.use` | Y | L | – |
| `platform.ai.use` | Y | L | – |
| `platform.connected_account.manage` | Y | – | – |
| `platform.meeting.host` | – | – | `instructor`, `mentor`, `freelancer` A |

**Limits (L) for minors**

| Subject | Limit |
| --- | --- |
| Consent | May withdraw any consent. May give only those that the guardian allowed |
| Visibility | May choose `private`, `institution` or named people |
| Sharing a credential | By a link to a named person, never a public post |
| Courses, communities, events, mentoring | Only those marked suitable for ages 13 to 17 and allowed by the guardian. Mentoring only through a programme of the person's institution |
| Peer review, project feedback | Only inside the same cohort or institution |
| Messages | Only with people who share an institution, course or supervised booking |
| Sharing a plan | With the guardian, or with staff of the institution |
| AI | Only learning help approved for this age, with no history kept for personalization |
| Search | No people search |

**Limits (L) for guardians.** They act for the linked minor only, in consent, data requests, appeals and disputes. A guardian buys for a minor from the own adult account.

A person who owns a community or an event personally holds, for that record only, those permissions of `community_manager` or `event_organizer` that have context P in section 8.10.

### 9.2 Organization context

Every role also holds what `member` (MB) holds. Every member holds `trust.report.create`, `trust.appeal.create`, `trust.ticket.create`, `platform.file.create`, `platform.search.use`, `messaging.message.send`, `organizations.member.read`, and `platform.ai.use` when the organization's policy allows it. A policy can limit the member list to the own unit.

**Identity, organization, billing and integrations**

| Permission | OW | AD | BM | PA | IA | LA | AN |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `freelance.milestone.secure` | Y | – | Y | – | – | – | – |
| `identity.role.read` | Y | Y | – | – | – | – | – |
| `identity.role.manage` | Y | Y | – | – | – | – | – |
| `identity.grant.read` | Y | Y | – | – | – | – | – |
| `identity.grant.manage` | Y | L | – | – | – | – | – |
| `identity.delegation.create` | Y | Y | Y | Y | Y | Y | – |
| `identity.delegation.manage` | Y | Y | – | – | – | – | – |
| `identity.sso.manage` | Y | Y | – | – | – | – | – |
| `identity.access_review.run` | Y | Y | – | – | – | – | – |
| `organizations.settings.read` | Y | Y | Y | – | – | – | – |
| `organizations.settings.manage` | Y | Y | – | – | – | – | – |
| `organizations.policy.manage` | Y | Y | – | – | – | – | – |
| `organizations.member.invite` | Y | Y | – | Y | Y | – | – |
| `organizations.member.remove` | Y | L | – | – | – | – | – |
| `organizations.unit.manage` | Y | Y | – | – | – | – | – |
| `organizations.verification.submit` | Y | Y | – | – | – | – | – |
| `organizations.page.manage` | Y | Y | – | – | – | – | – |
| `organizations.ownership.transfer` | Y | – | – | – | – | – | – |
| `organizations.organization.close` | Y | – | – | – | – | – | – |
| `organizations.data.export` | L | – | – | – | – | – | – |
| `organizations.analytics.read` | Y | Y | – | Y | Y | Y | Y |
| `payments.billing.read` | Y | – | Y | – | – | – | – |
| `payments.billing.manage` | Y | – | Y | – | – | – | – |
| `payments.order.create` | Y | – | Y | – | – | – | – |
| `payments.subscription.manage` | Y | – | Y | – | – | – | – |
| `payments.refund.request` | Y | – | Y | – | – | – | – |
| `payments.seat.assign` | Y | Y | Y | – | – | Y | – |
| `payments.seller_account.manage` | Y | – | Y | – | – | – | – |
| `payments.payout.read` | Y | – | Y | – | – | – | – |
| `payments.discount.manage` | Y | – | Y | – | – | – | – |
| `trust.org_audit.read` | Y | Y | – | – | – | – | – |
| `trust.org_audit.export` | Y | – | – | – | – | – | – |
| `platform.api_client.manage` | Y | Y | – | – | – | – | – |
| `platform.webhook.manage` | Y | Y | – | – | – | – | – |
| `platform.connector.manage` | Y | Y | – | – | – | – | – |
| `platform.ai_policy.manage` | Y | Y | – | – | – | – | – |

- L for `org_admin`: not for a person who holds `org_owner`, and never to give `org_owner`.
- L for the data export: candidate and student records are included only when the person also holds the matching export permission (`recruitment.candidate.export`, `organizations.student.export`), and the file names what was left out. Candidate and application records are never included while the organization is restricted or after a permanent ban (JOB-F06.R9). The export stays open while the organization is restricted, unpaid or closing (ORG-F01).
- `identity.delegation.create` is also held by RC, HM, PO, CM and EO.

**Jobs and recruitment**

| Permission | RC | HM | IV | AG | PA | AN | MB |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `jobs.posting.read` | Y | Y | A | Y | – | – | – |
| `jobs.posting.create` | Y | Y | – | Y | – | – | – |
| `jobs.posting.update` | Y | A | – | Y | – | – | – |
| `jobs.posting.publish` | Y | – | – | Y | – | – | – |
| `jobs.posting.close` | Y | – | – | Y | – | – | – |
| `jobs.promotion.manage` | Y | – | – | – | – | – | – |
| `jobs.application.read` | Y | Y | – | Y | – | – | – |
| `jobs.referral.create` | Y | Y | Y | – | Y | – | Y |
| `jobs.referral.manage` | Y | – | – | – | Y | – | – |
| `jobs.employer_review.respond` | Y | – | – | – | Y | – | – |
| `jobs.pay_insight.read` | Y | Y | – | Y | Y | – | – |
| `jobs.distribution.manage` | Y | – | – | – | – | – | – |
| `recruitment.requisition.read` | Y | A | – | – | Y | – | – |
| `recruitment.requisition.create` | Y | Y | – | – | – | – | – |
| `recruitment.requisition.approve` | – | L | – | – | Y | – | – |
| `recruitment.team.manage` | Y | Y | – | Y | – | – | – |
| `recruitment.candidate.read` | Y | Y | L | Y | – | – | – |
| `recruitment.candidate.read_pay` | Y | Y | – | Y | – | – | – |
| `recruitment.candidate.create` | Y | – | – | Y | – | – | – |
| `recruitment.candidate.comment` | Y | Y | – | Y | – | – | – |
| `recruitment.candidate.move` | Y | Y | – | Y | – | – | – |
| `recruitment.candidate.reject` | Y | Y | – | L | – | – | – |
| `recruitment.candidate.export` | L | – | – | – | – | – | – |
| `recruitment.adjustment.read` | Y | – | L | – | – | – | – |
| `recruitment.screening.manage` | Y | Y | – | Y | – | – | – |
| `recruitment.assessment.assign` | Y | – | – | Y | – | – | – |
| `recruitment.assessment.read` | Y | Y | L | Y | – | – | – |
| `recruitment.interview.read` | Y | Y | A | Y | – | – | – |
| `recruitment.interview.schedule` | Y | Y | – | Y | – | – | – |
| `recruitment.interview.conduct` | A | A | A | A | – | – | – |
| `recruitment.scorecard.submit` | A | A | A | A | – | – | – |
| `recruitment.scorecard.read` | Y | Y | L | – | – | – | – |
| `recruitment.decision.record` | L | Y | – | – | – | – | – |
| `recruitment.offer.read` | Y | Y | – | L | Y | – | – |
| `recruitment.offer.prepare` | Y | – | – | – | – | – | – |
| `recruitment.offer.approve` | – | L | – | – | Y | – | – |
| `recruitment.offer.send` | Y | – | – | – | – | – | – |
| `recruitment.offer.withdraw` | Y | – | – | – | – | – | – |
| `recruitment.message.send` | Y | Y | – | Y | – | – | – |
| `messaging.request.send` | Y | – | – | Y | – | – | – |
| `messaging.org_thread.read` | Y | Y | – | Y | – | – | – |
| `messaging.org_thread.reply` | Y | Y | – | Y | – | – | – |
| `recruitment.template.manage` | Y | – | – | Y | – | – | – |
| `recruitment.search.use` | Y | – | – | Y | – | – | – |
| `recruitment.pool.manage` | Y | – | – | Y | – | – | – |
| `recruitment.outreach.send` | Y | – | – | Y | – | – | – |
| `recruitment.workflow.manage` | L | – | – | – | – | – | – |
| `recruitment.analytics.read` | Y | Y | – | Y | – | Y | – |
| `recruitment.client.manage` | – | – | – | Y | – | – | – |
| `recruitment.submission.create` | – | – | – | Y | – | – | – |
| `recruitment.handover.send` | Y | – | – | – | Y | – | – |
| `profile.person.read` | Y | Y | L | Y | – | – | – |
| `skills.evidence.read` | Y | Y | L | Y | – | – | – |
| `skills.role_profile.manage` | Y | Y | – | – | Y | – | – |
| `skills.demand.read` | Y | Y | – | Y | Y | Y | – |
| `assessment.interview_room.host` | A | A | A | A | – | – | – |

- **Interviewer:** sees the pack of the own interviews only: snapshot, evidence, the results that the interview plan includes, and adjustments that affect the interview. No pay. Other scorecards appear after the own one is submitted.
- **Agency recruiter:** rejects only before submission to the client; afterwards the client decides. Sees the state of an offer, and its terms only when the client shares them.
- **Recruiter:** export and workflow need a grant with `org` scope, and a policy can switch export off. A recruiter records the decision only when the job has no hiring manager.
- **Approval limits:** a hiring manager approves requisitions and offers up to `max_pay_band` in the grant; `people_admin` approves above it. When only one person in the organization may hire, that person, as `org_owner`, holds `recruitment.offer.approve` and may approve an own offer after step-up. The audit entry says "sole approver".

**Learning, assessment and credentials**

| Permission | LA | CA | FA | IA | PA | AN |
| --- | --- | --- | --- | --- | --- | --- |
| `learning.course.read` | Y | A | Y | Y | – | – |
| `learning.course.create` | Y | Y | Y | – | – | – |
| `learning.course.update` | Y | A | A | – | – | – |
| `learning.course.submit` | Y | A | A | – | – | – |
| `learning.course.approve` | Y | – | – | – | – | – |
| `learning.course.publish` | Y | – | – | – | – | – |
| `learning.course.archive` | Y | – | – | – | – | – |
| `learning.learner.read` | Y | – | Y | Y | – | – |
| `learning.enrolment.manage` | Y | – | Y | Y | – | – |
| `learning.submission.grade` | – | – | Y | – | – | – |
| `learning.grade.change` | – | – | Y | – | – | – |
| `learning.completion.override` | Y | – | – | Y | – | – |
| `learning.cohort.manage` | Y | – | Y | Y | – | – |
| `learning.live_session.host` | – | – | Y | – | – | – |
| `learning.announcement.send` | Y | – | Y | – | – | – |
| `learning.analytics.read` | Y | – | Y | Y | – | Y |
| `learning.path.manage` | Y | – | – | – | – | – |
| `learning.programme.manage` | – | – | – | Y | – | – |
| `learning.credit.approve` | – | – | – | Y | – | – |
| `learning.aid.manage` | Y | – | – | Y | – | – |
| `learning.aid.decide` | Y | – | – | Y | – | – |
| `learning.interop.manage` | Y | – | – | Y | – | – |
| `assessment.question.read` | Y | A | Y | – | – | – |
| `assessment.question.manage` | Y | A | Y | – | – | – |
| `assessment.question.approve` | Y | – | Y | – | – | – |
| `assessment.definition.read` | Y | A | Y | – | – | – |
| `assessment.definition.manage` | Y | A | Y | – | – | – |
| `assessment.definition.publish` | Y | – | Y | – | – | – |
| `assessment.assignment.create` | Y | – | Y | – | – | – |
| `assessment.adjustment.manage` | – | – | Y | Y | – | – |
| `assessment.attempt.read` | – | – | Y | – | – | – |
| `assessment.attempt.grade` | – | – | Y | – | – | – |
| `assessment.result.release` | – | – | Y | – | – | – |
| `assessment.integrity.read` | – | – | Y | Y | – | – |
| `assessment.integrity.decide` | – | – | Y | – | – | – |
| `assessment.appeal.decide` | – | – | – | Y | – | – |
| `assessment.analytics.read` | Y | A | Y | Y | – | Y |
| `credentials.template.read` | Y | – | Y | Y | Y | – |
| `credentials.template.manage` | Y | – | – | Y | – | – |
| `credentials.credential.read` | Y | – | – | Y | Y | – |
| `credentials.credential.issue` | Y | – | – | Y | Y | – |
| `credentials.credential.revoke` | Y | – | – | Y | Y | – |
| `credentials.verification.respond` | – | – | – | Y | Y | – |
| `credentials.dispute.respond` | Y | – | – | Y | Y | – |
| `organizations.training.assign` | Y | – | – | – | Y | – |
| `organizations.training.read` | Y | – | – | – | L | – |

- L: `people_admin` sees by name only training that a law or policy makes mandatory.
- **Hiring tests.** For tests used for a job in scope, RC also holds `assessment.question.read`, `assessment.question.manage`, `assessment.definition.read`, `assessment.definition.manage`, `assessment.definition.publish`. Adjustments for a hiring test are decided by platform staff (ASM-P51), so the employer does not learn of them. RC, HM and assigned IV hold `assessment.attempt.read` and `assessment.attempt.grade`. RC and HM hold `assessment.integrity.read` and `assessment.integrity.decide`. An appeal goes to platform staff when no different person in the organization can decide it.
- **Employers without `people_admin`.** OW holds `credentials.verification.respond` until a `people_admin` is named.

**Institution, workforce and campus**

| Permission | RC | PA | IA | PO | FA | AN | MB |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `organizations.program.manage` | – | – | Y | – | – | – | – |
| `organizations.student.read` | – | – | Y | Y | Y | – | – |
| `organizations.student.manage` | – | – | Y | – | – | – | – |
| `organizations.student.import` | – | – | Y | – | – | – | – |
| `organizations.student.export` | – | – | Y | – | – | – | – |
| `organizations.workforce.read` | – | Y | – | – | – | – | – |
| `organizations.workforce.manage` | – | Y | – | – | – | – | – |
| `organizations.succession.manage` | – | A | – | – | – | – | – |
| `organizations.internal_opportunity.manage` | Y | Y | – | – | – | – | – |
| `campus.internship.manage` | Y | – | – | – | – | – | – |
| `campus.explorer.assign` | – | – | – | – | Y | – | – |
| `campus.placement.read` | Y | Y | Y | Y | Y | – | A |
| `campus.placement.supervise` | – | Y | – | Y | Y | – | A |
| `campus.placement.evaluate` | – | Y | – | – | Y | – | A |
| `campus.placement.complete` | – | Y | – | Y | – | – | – |
| `campus.agreement.sign` | – | Y | – | Y | – | – | – |
| `campus.apprenticeship.manage` | – | Y | – | Y | – | – | – |
| `campus.programme.manage` | Y | Y | – | – | – | – | – |
| `campus.drive.read` | Y | – | Y | Y | L | – | – |
| `campus.drive.manage` | – | – | – | Y | – | – | – |
| `campus.drive.publish` | – | – | – | Y | – | – | – |
| `campus.drive.participate` | Y | – | – | – | – | – | – |
| `campus.eligibility.override` | – | – | – | Y | – | – | – |
| `campus.appeal.decide` | – | – | Y | Y | – | – | – |
| `campus.participation.manage` | – | – | – | Y | – | – | – |
| `campus.policy.manage` | – | – | Y | Y | – | – | – |
| `campus.outcome.record` | – | – | – | Y | – | – | – |
| `campus.relationship.manage` | Y | – | – | Y | – | – | – |
| `campus.report.read` | – | – | Y | Y | – | Y | – |
| `campus.report.create` | – | – | – | Y | – | – | – |
| `campus.report.publish` | – | – | Y | – | – | – | – |
| `campus.report.export` | – | – | Y | Y | – | – | – |
| `career.plan.read` | – | A | – | A | A | – | A |
| `career.outcome.read` | – | – | Y | Y | – | Y | – |
| `projects.contribution.confirm` | – | – | – | – | A | – | A |

- A member marked A in a campus row is the named supervisor of the intern. L: faculty see a drive as dates and rounds, without offers or pay.
- **Relations that need no permission.** A line manager recorded in `ORG-E12 WorkforceRecord` reads training state and agreed skills of direct reports only. A named reviewer of an `ORG-E13 InternalOpportunity` reads who is interested in it. Nobody else does, owners and administrators included.
- `org_owner` gets no succession plan by role.

**Public voice, communities, events, mentoring, services and ventures**

| Permission | OW | AD | CM | EO | FA | LA | PA | PO | AN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `social.org_update.manage` | Y | Y | Y | – | – | – | – | – | – |
| `social.org_update.publish` | Y | Y | Y | – | – | – | – | – | – |
| `social.newsletter.publish` | Y | Y | Y | – | – | – | – | – | – |
| `social.series.manage` | Y | Y | Y | – | – | – | – | – | – |
| `social.audience.read` | Y | Y | Y | – | – | – | – | – | Y |
| `community.community.create` | Y | Y | – | – | – | – | – | – | – |
| `community.community.manage` | – | – | Y | – | – | – | – | – | – |
| `community.member.manage` | – | – | Y | – | – | – | – | – | – |
| `community.content.moderate` | – | – | Y | – | – | – | – | – | – |
| `community.case.escalate` | – | – | Y | – | – | – | – | – | – |
| `community.library.manage` | – | – | Y | – | – | – | – | – | – |
| `community.plan.manage` | Y | – | Y | – | – | – | – | – | – |
| `community.analytics.read` | Y | – | Y | – | – | – | – | – | Y |
| `events.event.manage` | – | – | – | Y | – | – | – | Y | – |
| `events.event.publish` | – | – | – | Y | – | – | – | Y | – |
| `events.event.cancel` | – | – | – | Y | – | – | – | Y | – |
| `events.ticket.manage` | – | – | – | Y | – | – | – | – | – |
| `events.registration.read` | – | – | – | Y | – | – | – | Y | – |
| `events.registration.manage` | – | – | – | Y | – | – | – | Y | – |
| `events.registration.export` | – | – | – | Y | – | – | – | – | – |
| `events.attendance.record` | – | – | – | Y | A | – | – | Y | – |
| `events.session.host` | – | – | – | Y | A | – | – | Y | – |
| `events.entry.judge` | – | – | – | – | A | – | – | – | – |
| `events.result.publish` | – | – | – | Y | – | – | – | – | – |
| `events.result.change` | – | – | – | Y | – | – | – | – | – |
| `platform.meeting.host` | – | – | A | A | A | – | – | A | – |
| `mentorship.programme.manage` | – | – | – | – | – | Y | Y | – | – |
| `mentorship.match.decide` | – | – | – | – | – | Y | Y | – | – |
| `mentorship.report.read` | – | – | – | – | – | Y | Y | – | Y |
| `projects.opportunity.publish` | – | – | Y | – | Y | – | – | – | – |
| `freelance.service.publish` | Y | – | – | – | – | – | – | – | – |
| `freelance.brief.manage` | Y | – | – | – | – | – | – | – | – |
| `freelance.proposal.submit` | Y | – | – | – | – | – | – | – | – |
| `freelance.proposal.read` | Y | – | – | – | – | – | – | – | – |
| `freelance.contract.read` | Y | – | – | – | – | – | – | – | – |
| `freelance.contract.accept` | Y | – | – | – | – | – | – | – | – |
| `freelance.team.manage` | Y | – | – | – | – | – | – | – | – |
| `freelance.milestone.submit` | Y | – | – | – | – | – | – | – | – |
| `freelance.milestone.accept` | Y | – | – | – | – | – | – | – | – |
| `freelance.dispute.create` | Y | – | – | – | – | – | – | – | – |
| `freelance.review.create` | Y | – | – | – | – | – | – | – | – |
| `ventures.programme.manage` | Y | – | – | Y | – | – | – | – | – |
| `ventures.application.read` | Y | – | – | Y | – | – | – | – | – |
| `ventures.application.decide` | Y | – | – | – | – | – | – | – | – |

- RC holds `events.booth.manage`, `events.registration.read` for the own booth, and `platform.meeting.host` for own interviews. HM, IV and AG hold `platform.meeting.host` for own interviews.
- Any member can be made a judge or host of one event. That assignment gives only `events.entry.judge`, or `events.session.host` with `platform.meeting.host`, for that event.
- Only owners can commit the organization to a service contract by default. A larger client puts the freelance permissions into a custom role.

### 9.3 Staff

| Permission | SH | SM | ST | SC | SV | SF | SP | SA | SS | SR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `identity.role.read` | – | – | – | – | – | – | – | Y | Y | Y |
| `identity.grant.read` | – | – | – | – | – | – | – | Y | Y | Y |
| `identity.access_review.run` | – | – | – | – | – | – | – | Y | Y | – |
| `identity.account.read` | Y | Y | Y | – | Y | Y | Y | – | Y | – |
| `identity.account.read_contact` | L | – | Y | – | Y | – | Y | – | – | – |
| `identity.account.restrict` | – | – | Y | – | – | – | – | – | Y | – |
| `identity.account.restore` | – | – | Y | – | – | – | – | – | – | – |
| `identity.account.merge` | – | – | Y | – | Y | – | – | – | – | – |
| `identity.recovery.review` | – | – | Y | – | Y | – | – | – | Y | – |
| `identity.session.revoke` | – | – | Y | – | – | – | – | – | Y | – |
| `identity.security_event.read` | – | – | Y | – | – | – | – | – | Y | Y |
| `identity.consent.read` | – | – | – | – | – | – | Y | – | – | Y |
| `identity.data_request.manage` | – | – | – | – | – | – | Y | – | – | – |
| `identity.guardian_link.review` | – | – | – | – | Y | – | Y | – | – | – |
| `identity.staff_role.manage` | – | – | – | – | – | – | – | Y | Y | – |
| `skills.evidence.read` | – | – | Y | – | Y | – | – | – | – | – |
| `skills.role_profile.manage` | – | – | – | Y | – | – | – | – | – | – |
| `skills.demand.read` | – | – | – | Y | – | – | – | – | – | – |
| `skills.taxonomy.manage` | – | – | – | Y | – | – | – | – | – | – |
| `skills.taxonomy.publish` | – | – | – | Y | – | – | – | – | – | – |
| `skills.evidence.revoke` | – | – | Y | – | Y | – | – | – | – | – |
| `assessment.question.read` | – | – | – | Y | – | – | – | – | – | – |
| `assessment.question.manage` | – | – | – | Y | – | – | – | – | – | – |
| `assessment.question.approve` | – | – | – | Y | – | – | – | – | – | – |
| `assessment.definition.read` | – | – | – | Y | – | – | – | – | – | – |
| `assessment.definition.manage` | – | – | – | Y | – | – | – | – | – | – |
| `assessment.definition.publish` | – | – | – | Y | – | – | – | – | – | – |
| `assessment.adjustment.manage` | – | – | – | Y | – | – | – | – | – | – |
| `assessment.attempt.read` | – | – | Y | Y | – | – | – | – | – | – |
| `assessment.attempt.grade` | – | – | – | Y | – | – | – | – | – | – |
| `assessment.result.release` | – | – | – | Y | – | – | – | – | – | – |
| `assessment.integrity.read` | – | – | Y | Y | – | – | – | – | – | – |
| `assessment.integrity.decide` | – | – | Y | Y | – | – | – | – | – | – |
| `assessment.appeal.decide` | – | – | Y | Y | – | – | – | – | – | – |
| `assessment.analytics.read` | – | – | – | Y | – | – | – | – | – | – |
| `assessment.execution.manage` | – | – | – | – | – | – | – | Y | Y | – |
| `credentials.template.read` | – | – | Y | – | Y | – | – | – | – | – |
| `credentials.credential.read` | – | – | Y | – | Y | – | – | – | – | – |
| `credentials.credential.revoke` | – | – | Y | – | Y | – | – | – | – | – |
| `credentials.verification.review` | – | – | – | – | Y | – | – | – | – | – |
| `credentials.dispute.decide` | – | – | – | – | Y | – | – | – | – | – |
| `credentials.identity_check.review` | – | – | – | – | Y | – | – | – | – | – |
| `credentials.signing_key.rotate` | – | – | – | – | – | – | – | Y | Y | – |
| `learning.course.read` | – | – | – | Y | – | – | – | – | – | – |
| `learning.quality_review.decide` | – | – | – | Y | – | – | – | – | – | – |
| `learning.course.unpublish` | – | – | Y | Y | – | – | – | – | – | – |
| `learning.aid.manage` | – | – | – | – | – | Y | – | – | – | – |
| `learning.aid.decide` | – | – | – | Y | – | – | – | – | – | – |
| `social.topic.manage` | – | Y | – | Y | – | – | – | – | – | – |
| `messaging.reported_message.read` | – | Y | Y | – | – | – | – | – | – | – |
| `jobs.posting.read` | – | Y | Y | – | – | – | – | – | – | – |
| `jobs.posting.review` | – | Y | Y | – | – | – | – | – | – | – |
| `campus.internship.review` | – | – | Y | – | – | – | – | – | – | – |
| `campus.explorer.manage` | – | – | – | Y | – | – | – | – | – | – |
| `campus.explorer.publish` | – | – | – | Y | – | – | – | – | – | – |
| `freelance.dispute.decide` | – | – | Y | – | – | L | – | – | – | – |
| `career.outcome.read` | – | – | – | Y | – | – | – | – | – | – |
| `career.path.manage` | – | – | – | Y | – | – | – | – | – | – |
| `mentorship.mentor.review` | – | – | Y | – | Y | – | – | – | – | – |
| `mentorship.safeguarding.handle` | – | – | Y | – | – | – | – | – | – | – |
| `organizations.organization.read` | Y | Y | Y | – | Y | Y | Y | – | – | – |
| `organizations.verification.decide` | – | – | – | – | Y | – | – | – | – | – |
| `organizations.ownership.appoint` | – | – | – | – | Y | – | – | – | – | – |
| `organizations.organization.restrict` | – | – | Y | – | Y | – | – | – | – | – |
| `organizations.organization.restore` | – | – | Y | – | Y | – | – | – | – | – |
| `payments.product.manage` | – | – | – | – | – | Y | – | – | – | – |
| `payments.price.publish` | – | – | – | – | – | Y | – | – | – | – |
| `payments.commission.manage` | – | – | – | – | – | Y | – | – | – | – |
| `payments.tax_rule.manage` | – | – | – | – | – | Y | – | – | – | – |
| `payments.discount.manage` | – | – | – | – | – | Y | – | – | – | – |
| `payments.order.read` | L | – | Y | – | – | Y | – | – | – | – |
| `payments.payout.read` | – | – | – | – | – | Y | – | – | – | – |
| `payments.refund.approve` | – | – | – | – | – | Y | – | – | – | – |
| `payments.credit.decide` | – | – | – | – | – | Y | – | – | – | – |
| `payments.payout.hold` | – | – | Y | – | – | Y | – | – | – | – |
| `payments.payout.release` | – | – | – | – | – | Y | – | – | – | – |
| `payments.held_fund.release` | – | – | – | – | – | Y | – | – | – | – |
| `payments.dispute.manage` | – | – | – | – | – | Y | – | – | – | – |
| `payments.seller_account.review` | – | – | – | – | Y | – | – | – | – | – |
| `payments.ledger.read` | – | – | – | – | – | Y | – | – | – | Y |
| `payments.ledger.adjust` | – | – | – | – | – | Y | – | – | – | – |
| `payments.ledger.export` | – | – | – | – | – | Y | – | – | – | – |
| `payments.reconciliation.run` | – | – | – | – | – | Y | – | – | – | – |
| `payments.period.close` | – | – | – | – | – | Y | – | – | – | – |
| `trust.case.read` | – | Y | Y | – | – | – | Y | – | – | – |
| `trust.case.assign` | – | Y | Y | – | – | – | – | – | – | – |
| `trust.case.decide` | – | Y | Y | – | – | – | – | – | – | – |
| `trust.action.reverse` | – | Y | Y | – | – | – | – | – | – | – |
| `trust.appeal.decide` | – | Y | Y | – | – | – | – | – | – | – |
| `trust.quality.review` | – | – | Y | – | Y | – | – | – | – | Y |
| `trust.signal.read` | – | – | Y | – | – | – | – | – | Y | – |
| `trust.rule.manage` | – | – | Y | – | – | – | – | – | Y | – |
| `trust.ticket.read` | Y | – | – | – | – | – | Y | – | – | – |
| `trust.ticket.reply` | Y | – | – | – | – | – | Y | – | – | – |
| `trust.access_grant.request` | Y | – | Y | – | Y | – | Y | – | Y | – |
| `trust.access_grant.approve` | – | – | Y | – | – | – | Y | – | Y | – |
| `trust.break_glass.use` | – | – | – | – | – | – | – | – | Y | – |
| `trust.audit.read` | – | – | – | – | – | – | Y | – | Y | Y |
| `trust.audit.export` | – | – | – | – | – | – | – | – | – | Y |
| `trust.config.read` | – | – | – | – | – | Y | – | Y | Y | Y |
| `trust.config.manage` | – | – | – | – | – | – | – | Y | – | – |
| `trust.config.publish` | – | – | – | – | – | – | – | Y | – | – |
| `trust.flag.manage` | – | – | – | – | – | – | – | Y | Y | – |
| `trust.policy.publish` | – | – | – | – | – | – | Y | – | – | – |
| `trust.legal_hold.manage` | – | – | – | – | – | – | Y | – | – | – |
| `trust.grievance.handle` | – | – | – | – | – | – | Y | – | – | – |
| `trust.transparency.publish` | – | – | – | – | – | – | Y | – | – | – |
| `trust.dashboard.read` | – | – | Y | – | – | Y | Y | Y | Y | Y |
| `trust.incident.manage` | – | – | – | – | – | – | – | Y | Y | – |
| `platform.ai_policy.manage` | – | – | – | – | – | – | – | Y | – | – |
| `platform.ai_model.manage` | – | – | – | – | – | – | – | Y | – | – |
| `platform.ai_request.read` | – | – | – | – | – | – | Y | – | Y | – |
| `platform.analytics.read` | – | – | – | – | – | – | – | Y | – | Y |
| `platform.metric.manage` | – | – | – | – | – | – | – | Y | – | – |
| `platform.template.manage` | – | – | – | – | – | – | – | Y | – | – |
| `platform.broadcast.send` | – | – | – | – | – | – | Y | Y | – | – |
| `platform.translation.manage` | – | – | – | Y | – | – | – | Y | – | – |
| `platform.help.manage` | Y | – | – | Y | – | – | – | Y | – | – |
| `platform.file.quarantine` | – | – | Y | – | – | – | – | – | Y | – |
| `platform.partner.approve` | – | – | – | – | – | – | – | Y | Y | – |
| `platform.search.reindex` | – | – | – | – | – | – | – | Y | – | – |
| `platform.job.manage` | – | – | – | – | – | – | – | Y | – | – |
| `platform.event.replay` | – | – | – | – | – | – | – | Y | – | – |
| `platform.health.read` | – | – | – | – | – | – | – | Y | Y | – |

- L for `identity.account.read_contact`: only with an approved access grant for the person of the case or ticket (section 14.2).
- L for orders and support: state, date and product, no payment details.
- L for freelance disputes: `staff_trust_analyst` decides; `staff_finance` is the second person above the limit, and carries out the money part with `payments.held_fund.release`.

## 10. Ownership and party rules

| Record | Who owns or controls it | Who else reaches it |
| --- | --- | --- |
| Profile, résumé, skills, plan, projects, private notes | The person | Audiences that the person chose |
| Application snapshot | The candidate and the employer; frozen when sent | Hiring team in scope. The candidate always sees what was sent |
| Candidate record, notes, scorecards | The employer | Not the candidate. A data request returns what law requires, decided by the employer with help from `staff_privacy` |
| Offer | The employer until sent; then both are parties | The institution sees state only, when the drive policy and the student's notice say so |
| Conversation | Its participants | Nobody else, except reported messages in a case |
| Organization thread | The organization, through scope on the linked record | The external participant |
| Course content | Its author, or the organization in whose context it was made | Learners, as enrolled |
| Attempt and answers | The test taker and the assigning organization | Graders in scope |
| Credential | The issuer controls content and status, the holder controls display | Anyone with a link that the holder shared |
| Student record | The institution | The student reads it and can ask for correction |
| Workforce record | The employer | The employee reads it |
| Booking, contract | Both parties | Staff, in a dispute |
| Report about someone | The reporter and the platform | The subject learns the decision and the content concerned, never the reporter's name |

- Leaving an organization ends access at once. Work that was made in its context stays with it. The person keeps the own profile, credentials and evidence (GEN-B02).
- When an owner's account is erased, a jointly owned record passes to the other owner. A record of only that person is removed or anonymized by its deletion rule.
- Changing the owner of an organization record needs a permission holder in the same organization. Records never move between organizations. Two organization records cannot be merged: no operation, permission or staff action exists for it.

## 11. Tenant boundaries

1. Every organization record carries `org_id`. The active context sets the tenant for the whole transaction. The application checks it first and PostgreSQL row-level security checks it again.
2. A person who belongs to two organizations sees each through its own context. No screen, search, export or notification mixes them.
3. Data crosses a tenant boundary only through one of these recorded acts: an application, a client submission, a drive invitation, an internship agreement, a verification request, a service contract, or a share by the person. Each one copies or shows the named fields only, and can be ended.
4. An agency and its client are two tenants. The client sees submitted candidates. The agency sees the outcome of its own submissions.
5. An institution and an employer in a drive are two tenants. The employer sees participants who joined and only the fields that the drive names.
6. Caches, search indexes, files, queues, logs and AI requests carry the tenant and are checked by it.
7. Figures that compare organizations use at least 10 organizations and 10 people in each group.
8. Joining platform staff rights with an organization role is not possible: staff accounts have no memberships.

## 12. Visibility levels

The person sets a level for each section of the profile (`PRO-E07`) and for each shareable object. A higher row includes fewer people. The level answers "who may see it"; the permission answers "who may open such records at all". Both must hold.

| Level | Who sees it | Search engines | Typical use |
| --- | --- | --- | --- |
| `public` | Everyone, without sign-in | Yes, when the person agreed to indexing | Public page, published portfolio |
| `signed_in` | Every signed-in adult who is not blocked | No | Headline, skills |
| `connections` | Accepted connections | No | Posts to contacts, current goals |
| `applied_employers` | Organizations with an open application or an accepted contact request, through their hiring roles | No | Pay wishes, notice period, selected evidence |
| `connections_and_applied` | Accepted connections and the organizations of `applied_employers` | No | PRO-B04 "connections and employers I apply to" |
| `institution` | Named staff of the institution in which the person has an active student record, by role | No | Marks, placement preferences |
| `private` | The person only | No | The default for every new section |

Other files write `only_me` for `private` and `employers_applied` for `applied_employers`.

- A named-person share (`PRO-E12`) adds one viewer without changing the level.
- A block wins over every level. A sanction, legal hold or age rule can only narrow visibility.
- The current employer can be excluded. It then does not see open-to-work state or preferences, in search or in counts.
- Pay, disability and health adjustments, contact details and identity results can never be `public` or `signed_in`.
- "View as" shows the page as each audience sees it, using the same decision service.
- A supervised minor can use only `institution`, `private` and named people.

## 13. Delegation and temporary grants

| Kind | Entity | Who | Limits |
| --- | --- | --- | --- |
| Delegation | `IDN-E09` | A member lends own permissions to another member of the same organization | Names the permissions and scope; at most 90 days (config); cannot be passed on; ends when the lender loses the right or leaves; the receiver must accept |
| Temporary role | `IDN-E08` with end date | Holder of `identity.grant.manage` | At most 12 months (config) for external people such as contract recruiters; reminder 7 days before the end |
| Assignment | On the record | Interviewer, judge, grader, supervisor | Ends with the task, at the latest 30 days after it closes |
| Staff access grant | `TRS-E07` | Staff | Section 14.2 |
| Partner access | `PLT-E13`, `PLT-E14` | A person or an organization allows a client | Section 16 |

- **Not delegable:** `identity.grant.manage`, `identity.role.manage`, `identity.sso.manage`, `organizations.ownership.transfer`, `organizations.organization.close`, `organizations.policy.manage`, every export permission, `payments.billing.manage`, `payments.seller_account.manage`, and everything in the personal context.
- `recruitment.offer.approve` may be delegated, for holidays. The delegate is bound by the lender's limit and by the rule that a preparer cannot approve.
- Work done under a delegation shows both names: "Asha for Ravi".
- Nobody can give or lend a permission that they do not hold in that scope. One exception: an `org_owner` may assign a system role of their own organization without holding each of its permissions; assigning it gives the owner nothing and needs the same step-up as any role change.

## 14. Staff access

### 14.1 Base rules

- Staff use a separate host, a staff account tied to the company directory, a hardware-bound passkey and a managed device. The staff account is not their personal account.
- Staff roles are given for 6 months (config) and need renewal.
- Every view of a P3 or P4 record writes who, whose record, which fields, why, and for which case.
- Contact details, documents and payout details are masked. Revealing one field is a separate, logged act.
- Staff cannot act as a user. Support shows the person how, or uses a co-browsing view that the person starts, that hides P3 and P4 fields, and that the person can end.
- Bulk reading above 50 personal records an hour (config) stops the session and alerts `staff_security`.
- People see staff access to their private data in their own activity log, unless law or a safety investigation forbids it. The hold on telling is reviewed every 90 days (config).

### 14.2 Access grants

```mermaid
stateDiagram-v2
  [*] --> Requested: staff member names person, fields, case and reason
  Requested --> Approved: a different approver agrees
  Requested --> Refused
  Requested --> Expired: no answer in 24 hours
  Approved --> Active: first use, after step-up
  Active --> Ended: time is over, case closed or ended by hand
  Active --> Revoked: misuse suspected
  Refused --> [*]
  Expired --> [*]
  Ended --> [*]
  Revoked --> [*]
```

A grant covers one person or one organization, named record types and one case. It lasts at most 60 minutes (config), also by default (TRS-B15). When the person asked for help, the person's own confirmation in the ticket replaces the approver for P2 and P3 data. P4 data always needs an approver.

### 14.3 Break-glass

Break-glass is for a threat to life, an active attack or an outage that normal grants cannot serve in time.

1. Two different security staff members who hold `trust.break_glass.use` act together: one states the reason and incident, the other confirms, and each passes step-up.
2. The security on-call, the platform on-call and the auditor are alerted at once.
3. Access lasts at most 30 minutes (config), covers what the incident names, and every action is recorded.
4. The person concerned is told, and `staff_privacy`, who did not use it, reviews it within 2 working days. The review records whether it was justified and what would make it unnecessary next time.
5. Credentials that were exposed are rotated.

Direct access to the production database is not part of normal work. When it is needed, it follows the production access path in [deployment and operations](../04-engineering/DEPLOYMENT_AND_OPERATIONS.md#2-access-to-production): reason, second person, read-only role, at most 4 hours, recorded.

## 15. Moderation access

| Situation | What a moderator sees | What stays hidden |
| --- | --- | --- |
| Public content is reported | The content, its earlier versions, the thread | The reporter's name, unless needed and logged |
| A private message is reported | The reported message and up to 10 messages around it (config) | The rest of the conversation |
| A profile is reported | What the reporter could see | Private sections, unless a grant is approved |
| A job post is reported | The post, versions, organization state, complaint history | Candidates and applications |
| A community case is escalated | The case file of the community | Unrelated private threads |
| Serious harm: threat to life, child safety, extortion | What the case needs, through `staff_trust_analyst` | Everything unrelated |

- People who moderate a community through `community_manager` work only in their community and cannot see platform risk signals.
- Material that shows child sexual abuse is never copied, exported or shown again. A trained `staff_trust_analyst` follows the law's reporting path.
- Moderators are assigned; they cannot pick cases about people or organizations they know. They can hand a case back.

## 16. Service and partner clients

**Internal services.** Each process role has its own identity, short-lived credentials and only the rights it needs. A background job carries the account, context and purpose of the request that caused it, and the decision is made again when it runs. System jobs have a named system actor with a fixed list of permissions. No service holds a general "all" right. The sandbox has no identity in the core system.

**Partner clients** (PLT-F10, `PLT-E14`):

| Scope | Allows | Also needed |
| --- | --- | --- |
| `jobs.write` | Create, change and close the own organization's posts | Verified organization |
| `applications.stage.write` | Report a stage back | Not granted until an operation requires it. A rejection or offer needs the ID of the person who decided |
| `learning.launch` | Launch learning and receive results through learning-tool standards | Institution or enterprise agreement |
| `directory.sync` | Create, change and end members | Enterprise sign-in; can never give `org_owner` |

- A scope is listed only when an operation requires it. No scope reads a person's data today, so no person authorization can be granted until such an operation and its scope are added.
- A client never has more rights than the person or organization that authorized it. When that person's right ends, the client's access ends.
- Personal scopes last 90 days (config) without use, then need new authorization. People see and end every connection in one place.
- No partner scope gives access to private messages, integrity signals, minors' data, identity documents, internal notes or scorecards.

## 17. Separation of duties

| No. | Must be different people | Enforced |
| --- | --- | --- |
| 1 | Preparer and approver of an offer | When the organization has more than one person who may hire |
| 2 | Requester and approver of a requisition | Always |
| 3 | First decider and decider of the appeal (GEN-B24) | Always, in moderation, assessment, campus and verification |
| 4 | Author and approver of a question, course or platform exam | Always for platform exams and quality review; by policy inside organizations |
| 5 | Creator and publisher of a placement report | Always |
| 6 | Requester and approver of a staff access grant or staff role | Always |
| 7 | Author and approver of a configuration, price, commission, tax or detection rule | Always |
| 8 | Requester and approver of a refund above the limit, ledger adjustment or payout release | Always |
| 9 | Person who changes payout details and person who releases a held payout | Always |
| 10 | Decider of a money dispute and person who carries it out | Above the limit |
| 11 | Developer of a change and its reviewer | Always, in the delivery pipeline |
| 12 | User of break-glass and its reviewer | Always |

**Staff role pairs that nobody may hold together:** `staff_auditor` with any other; `staff_finance` with `staff_platform_admin`; `staff_finance` with `staff_verification`; `staff_moderator` with `staff_support`; `staff_privacy` with `staff_platform_admin`; `staff_security` with `staff_finance`. A person holds at most two staff roles. Filling every staff role therefore takes at least six people. A role whose permissions need a second person needs two holders, or its actions wait. The launch team plans for this before R1.

## 18. Conflict of interest

The system refuses, or passes the task to someone else, when the acting person:

- is the subject, the reporter or a party of the case, or decided an earlier step of it;
- would grade, review, endorse as assessor, or approve own work, or pay themselves (GEN-B35);
- is an accepted connection of the person concerned, and the act is a platform verification, a moderation decision, a quality review or an exam grading;
- belonged, in the last 24 months (config), to the organization concerned, and the act is a staff decision about it;
- is a judge of an entry of the own team, organization or student;
- is a mentor, instructor or seller rating own services, or belongs to an organization whose review is concerned;
- is a candidate for the job on whose hiring team the person sits. That person loses access to the job's pipeline while the application is open.

People can declare a further conflict on any assigned task. Declaring one reassigns the task and is not held against them. An interviewer who knows a candidate declares the relationship on the scorecard; the hiring team sees it.

## 19. Access review

| Review | Who | How often (config) | If it is not done |
| --- | --- | --- | --- |
| Owners, administrators, billing, export rights in an organization | `org_owner` | Every 6 months; every 3 months from 200 members | Reminders for 14 days, then exports are paused |
| All other organization grants | Holder of `identity.access_review.run` | Every 12 months | Grants unused for 180 days are proposed for removal |
| Staff roles | Role holder's manager and `staff_security` | Every 3 months | The role ends |
| Service and partner clients | `staff_security`; the organization for its own | Every 6 months | Unused clients are disabled after 90 days |
| Break-glass and access grants | `staff_auditor` | A sample every month | Reported to the owner of the platform |

An administrator sees at any time: unused rights, people without a second factor, external people, delegations and custom roles with sensitive permissions. Joining, changing role and leaving are handled at the event, not at the review: a leaver loses access in the same transaction, and through directory sync within 60 seconds (config, IDN-B41).

## 20. Test expectations

| No. | Expectation | Level |
| --- | --- | --- |
| 1 | Every operation in the OpenAPI document names an access rule, and every permission named exists in section 8 | unit, in the pipeline |
| 2 | For each role and permission, an allowed and a refused case run against the matrix in section 9 | integration |
| 3 | Every organization operation is called with a valid member of another organization and answers 404 | security |
| 4 | Each operation on one record is called with another person's ID, a changed `org_id` and a changed parent ID | security |
| 5 | Row-level security refuses cross-tenant rows when the application check is switched off in a test build | security |
| 6 | Removing a role, membership or consent stops an open session, stream, socket, export and running job in the stated time | integration |
| 7 | Each two-person action fails with one person, with the same person twice, after expiry and after a changed request | API |
| 8 | Step-up is asked for after 10 minutes, and never for an action that would be refused anyway | API |
| 9 | Search, counts, autocomplete, notifications, exports and AI answers leave out what the caller may not open | security |
| 10 | Each separation and conflict rule has a refused case | API |
| 11 | Minor and guardian limits hold in every domain, through a direct API call as well as the screens | security |
| 12 | Permission failure of the decision service closes access | integration |
| 13 | Staff reading creates an audit entry and an entry in the person's activity log | integration |
| 14 | A person removed as last owner, a self-promotion and a grant above the own rights are refused, also when sent at the same moment | API |

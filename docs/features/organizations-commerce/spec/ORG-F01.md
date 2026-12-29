# ORG-F01 Organization creation

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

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

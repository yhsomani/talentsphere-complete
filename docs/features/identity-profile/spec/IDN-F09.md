# IDN-F09 Guardian-linked accounts

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

> **Proposed, not approved:** GAP-442 adds teen confirmation and cancellation, and a "This isn't me" answer. See the [gap register](../../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour). The requirements below are unchanged.

The teen starts the process, or a guardian sends the teen a link. In both cases both sides must act, so that neither is signed up by the other. The platform checks that the guardian is an identifiable adult. It records the stated relationship and does not claim to prove parenthood.

| Aspect | Specification |
| --- | --- |
| Objective | Let people aged 13 to 17 learn and explore safely, with a real adult who agreed, and hand control to them at 18 |
| Users | Teens, guardians, trust staff |
| User story | IDN-F09.U1 As a teen I want to invite my guardian so that I can begin.<br>IDN-F09.U2 As a guardian I want to see and limit what my child can do so that I can agree with confidence.<br>IDN-F09.U3 As someone turning 18 I want full control so that my guardian no longer sees my account |
| Preconditions | Teen accounts switched on for the country. Guardian is 18 or over |
| Trigger | Registration at 13 to 17, a guardian's invitation, a renewal date, or an 18th birthday |
| Main flow | 1. The teen registers and names a guardian's email or phone.<br>2. The guardian opens the invitation, reads the notice for guardians, and signs in or registers.<br>3. The guardian turns on two-step sign-in and passes an adult check through CRD-F05 or an accepted age provider.<br>4. The guardian states the relationship, reviews each purpose and setting, and consents.<br>5. The teen's account opens with protective settings.<br>6. The guardian dashboard shows summaries and settings |
| Alternative flows | Refused or no answer in 14 days: the account and its data are removed.<br>Second guardian: same steps; the first is told. Either can tighten a setting; loosening needs both.<br>Withdrawal: account restricted, 30 days to find another consent, then deletion.<br>Renewal every 12 months.<br>Turning 18: notices to both 30 days before; on the day the link ends and the person completes the review |
| Result (postconditions) | Link `active`; consents stored in the guardian's name for the teen; limits sent to all domains |
| Rules (IDs) | IDN-B02, IDN-B04, IDN-B10, IDN-B34, IDN-B35, IDN-B36, IDN-B37, IDN-B38, IDN-B39 |
| Input | Guardian contact, relationship, adult-check result, consent decisions, settings |
| Output | Link state, dashboard, notices |
| Permissions | `identity.guardian_link.manage`, held by the guardian, for the linked teen only. The teen reads the own link and holds no permission to give or withdraw consent. `identity.guardian_link.review` for staff exceptions |
| Validation | Guardian and teen are different accounts and the contacts differ. Guardian age confirmed |
| Errors (user-visible outcome) | Adult check failed: "We couldn't confirm that you are an adult. You can try another way." The teen sees only "Your guardian hasn't finished yet" |
| Edge cases | Guardians disagree: the stricter setting applies. A teen reports the guardian or feels unsafe: the report goes to trust staff and is not shown to the guardian. A school asks for many students: each still needs a guardian; the school's list never replaces consent. Guardian deletes their account: treated as withdrawal, with 30 days to replace. Teen moves to a country where teen accounts are off: restricted, export offered |
| Depends on | IDN-F07, TRS-F02, CRD-F05 |
| Integrations (INT and event IDs) | INT-36, INT-37, INT-40; produces IDN-V02, IDN-V05, IDN-V06; consumes CRD-V03 |
| Screens / Data / API (IDs) | IDN-S17, IDN-S18, IDN-S19, IDN-S20 / IDN-E01, IDN-E06, IDN-E10, IDN-E11, IDN-E12 / IDN-P61, IDN-P62, IDN-P63, IDN-P64, IDN-P65, IDN-P66, IDN-P67, IDN-P68, IDN-P84, IDN-P87, IDN-P92, IDN-P93, IDN-P94, IDN-P95 |

| ID | The system must |
| --- | --- |
| IDN-F09.R1 | Keep the teen's account closed, apart from the waiting page and help, until a guardian link is `active` |
| IDN-F09.R2 | Accept consent only from an account with a passed adult check and two-step sign-in |
| IDN-F09.R3 | Apply these limits to every teen: private profile, no public or recruiter search, no `candidate` capability, no own payments, no behavioural analytics or targeted recommendations, and no direct messages from adults without a shared institution, course or booking |
| IDN-F09.R4 | Show teen and guardian the same list of what the guardian can see, and never show message text, notes or answers to the guardian |
| IDN-F09.R5 | Restrict the account within 5 minutes of the last guardian's withdrawal and schedule deletion after 30 days |
| IDN-F09.R6 | Tell both people 30 days and 7 days before the 18th birthday what will change |
| IDN-F09.R7 | End guardian access at 00:00 on the 18th birthday in the teen's time zone and refuse any later guardian request |
| IDN-F09.R8 | Keep every protective setting after the birthday until the person changes it, and open adult features only after the review in IDN-B38 |
| IDN-F09.R9 | Refuse a birth-date change from under 18 to 18 or over without a passed age check |
| IDN-F09.R10 | Store of the adult check only the result, provider, method and date |
| IDN-F09.R11 | Let a school ask a guardian for permission in a request that names the school and separates school purposes from platform purposes, each accepted or refused on its own (GAP-502) |
| IDN-F09.R12 | Remind the guardian of an open invitation once at day 7 (config), the single rule that journeys follow (GAP-512) |
| IDN-F09.R13 | Keep the teen-account switch of every country off until CAM-F10 is released for it, in addition to the gates of IDN-B02 (GAP-524) |
| IDN-F09.R14 | Let an active guardian request an export and deletion for the linked teen only, tell the teen of each request, build the guardian's copy only from an allow-list (account, profile, learning progress, consents and orders), never message text, private notes, answers, reports, blocks, mutes, safety cases, sessions or security events; require every active guardian to confirm a deletion; let the teen object, which sends the request to trust staff and stops erasure until they decide; cancel a pending request when the link ends or the teen turns 18; and hand the guardian nothing after the link ends (CF-34; what a guardian may receive or ask to delete is to be confirmed by counsel) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F09.A1 | Given a waiting teen, when the guardian passes the check and consents, then the account opens with all limits of IDN-F09.R3 | IDN-F09.T1 | E2E |
| IDN-F09.A2 | Given an active link, when the guardian requests the teen's messages through any operation, then the answer is 404 | IDN-F09.T2 | security |
| IDN-F09.A3 | Given one guardian withdraws and no other exists, when 5 minutes pass, then the account is `restricted` and learning progress is kept | IDN-F09.T3 | integration |
| IDN-F09.A4 | Given a birthday tomorrow, when the day begins in the teen's time zone, then the link is `ended`, the guardian gets 404, and the profile is still private | IDN-F09.T4 | integration |
| IDN-F09.A5 | Given an 18-year-old who has not done the review, when they try to apply for a job, then they are led to the review first | IDN-F09.T5 | E2E |
| IDN-F09.A6 | Given a teen, when they change the birth date to an adult one, then nothing changes and an age check is offered | IDN-F09.T6 | API |
| IDN-F09.A7 | Given an invitation 15 days old without consent, when the daily job runs, then the teen's account and data are gone | IDN-F09.T7 | integration |
| IDN-F09.A8 | Given two active guardians, when one withdraws, then the account stays `active` and the other guardian is told | IDN-F09.T8 | integration |
| IDN-F09.A9 | Given a school request, when the guardian refuses the school purpose, then the platform consent is unchanged | IDN-F09.T9 | security |
| IDN-F09.A10 | Given an invitation 7 days old, when the daily job runs, then one reminder is sent | IDN-F09.T10 | integration |
| IDN-F09.A11 | Given a country without CAM-F10, when a 15-year-old tries to register, then registration is refused as under IDN-B02 | IDN-F09.T11 | integration |
| IDN-F09.A12 | Given an active link, when the guardian requests an export, then the teen is told and the file holds only the allow-listed sections, with no message, report, block, safety case or security event | IDN-F09.T12 | security |
| IDN-F09.A13 | Given a guardian without an active link to a teen, when they ask for that teen's export or deletion, then the answer is 404 | IDN-F09.T13 | security |
| IDN-F09.A14 | Given two active guardians, when one asks to delete the teen's account and the teen objects or the other has not confirmed, then nothing is erased | IDN-F09.T14 | security |

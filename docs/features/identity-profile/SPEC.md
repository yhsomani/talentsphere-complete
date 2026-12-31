# Identity and profile features

This group covers who a person is on the platform, how they prove it, what they may do, what they agreed to, and what they choose to show about their working life. IDN holds the account and every access decision. PRO holds the professional facts a person states and the audience for each of them. Names, releases and dependencies come from the [feature catalogue](../../01-product/FEATURE_CATALOG.md). Every number marked "(config)" is a starting assumption held in platform configuration.

Behaviour that a review proposes but the owner has not accepted is not in this file. It is listed in the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour).

> Feature specifications state risks in [risks and open decisions](../../05-project-management/RISKS_AND_OPEN_DECISIONS.md) and alternatives in each "Alternative flows" row. The review template's separate alternatives and risks sections do not apply to these domain files.

## IDN Identity and access

IDN gives each person one account that lasts through every job, course and organization. Its value is that people keep control when they change employer, that organizations can trust who acted, and that one place answers "may this person do this now?". IDN does not decide what a profile says (PRO), whether an organization is real (ORG), whether a government document is genuine (CRD with a provider) or how messages are delivered (PLT). It never stores identity documents.

### IDN business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| IDN-B01 | One person has one account. Work, study and teaching are capabilities and memberships of that account, never extra accounts | Product principle; splits evidence otherwise |
| IDN-B02 | Until guardian-linked accounts (IDN-F09) are switched on for a country, registration needs age 18 or over. After that, ages 13 to 17 may register and wait for a guardian. Under 13 is never accepted | Shared age decision |
| IDN-B03 | Birth date and country are asked before any contact detail. A refused attempt stores nothing on the server. A signed marker in the browser stops a new attempt for 24 hours (config) | Collect least data; no hint of the accepted age |
| IDN-B04 | Region switches are configuration keyed by country, optional state and age band: registration open, minimum age, teen accounts, social features, messaging, analytics default. A missing entry means closed. A regional default applies only to analytics that need no consent; where consent is needed it stays off until the person turns it on. | Laws differ and change |
| IDN-B05 | A contact is used only after a code proves control. Codes have 6 digits, live 10 minutes, allow 5 wrong tries, can be resent after 60 seconds and at most 5 times an hour per contact (config) | Balance of guessing risk and slow delivery |
| IDN-B06 | A password has 12 to 128 characters, is checked against a list of known leaked passwords, and has no composition rule and no forced expiry | Length and leak checks work better than forced symbols |
| IDN-B07 | Answers to registration, sign-in and recovery never reveal whether an account exists | Prevents account discovery |
| IDN-B08 | A personal session ends after 30 days without use or 90 days in total. Entering an organization context needs a sign-in or step-up no older than 12 hours by default; an organization may set 1 to 12 hours, and organization work also ends after 12 hours without use. Staff sessions end after 15 minutes without use or 8 hours in total (config) | Risk rises with the reach of the context |
| IDN-B09 | Step-up is a second factor, or a passkey with user verification, within the last 10 minutes. It is needed to change sign-in methods, contacts or payout details, create an export, delete the account, grant or edit roles, accept guardian duty, change enterprise sign-in, and wherever another domain marks an operation `+SU`. SMS is never the step-up proof for an action of sensitivity 4. A person with no second factor adds the first one after a fresh password or code sign-in and a code sent to a proved email; every proved contact is told | Shared API convention |
| IDN-B10 | Two-step sign-in is mandatory for staff, `org_owner`, `org_admin`, `recruiter`, `agency_recruiter`, `billing_manager`, `people_admin`, `institution_admin`, `placement_officer`, `guardian`, every seller and anyone with an active payout account (the CTL-02 list). Others are given 7 days (config) after the duty starts, except staff and guardians, who need it before they start. SMS never counts as the second factor for staff | These accounts can harm other people |
| IDN-B11 | At least one personal sign-in method and one proved personal contact must remain at all times. An organization's sign-in never counts as personal | People must not lose their account with their job |
| IDN-B12 | Recovery needs proof, not persuasion. Two independent proofs, at least one of which is not a contact, allow immediate recovery. One proof starts a wait of 72 hours, or 7 days for organization owners and people with payouts (config). A password reset by one-time link is the one exception to the wait: it sets the password only, leaves second factors in place, starts the IDN-B14 hold on an account with no second factor, and is not offered to staff accounts, organization owners or people with payouts. Without any proof, only a person who passed an identity check here earlier may ask for a review; otherwise there is no recovery | Support staff are the usual target of account theft |
| IDN-B13 | No staff member can set a password, add a contact, remove a factor, shorten a wait or read a code. In a review, two holders of `identity.recovery.review` can only accept or refuse a repeated identity check. Acceptance counts as one proof and starts the 7-day wait | Closes the support shortcut |
| IDN-B14 | For 72 hours after recovery (config) the account cannot change payout details, export data, delete itself, change contacts again or grant roles | Limits harm if the recovery was hostile |
| IDN-B15 | A contact change is announced to every old and new contact. The old contact can reverse it for 14 days (config) | Gives the true owner time |
| IDN-B16 | An outside identity is linked only from inside a signed-in account with step-up. A matching email address never links by itself | A provider may not have checked the address |
| IDN-B17 | One verified email, phone or outside identity belongs to one account | Follows from IDN-B01 |
| IDN-B18 | Two accounts of one person are joined only after the person proves control of both. Every join, an empty account included, is carried out under TRS-F08 with a support ticket and a second staff member's approval, and can be undone for 30 days (config) | A wrong join exposes or mixes two people's records |
| IDN-B19 | One context is active per request. Permissions from other contexts are never added | Shared context decision |
| IDN-B20 | Access is denied unless allowed. The check follows the decision order in [access control](../../02-architecture/ACCESS_CONTROL.md): identity, age and restriction, active context, permission, scope and unit, relationship, purpose and consent, entitlement, then step-up or approval. The first failure decides the answer | One explainable result |
| IDN-B21 | A removed grant, membership or delegation stops working on the next request, and within 5 seconds (config) on open streams and cached decisions | Access control, freshness |
| IDN-B22 | Nobody can grant, delegate or place in a role a permission that they do not hold in the same or a wider scope, except that an organization owner may assign a system role of their own organization (access control) | Prevents self-promotion |
| IDN-B23 | An organization always has at least one active `org_owner` | Otherwise nobody can govern it |
| IDN-B24 | A delegation covers a chosen part of the giver's own permissions, needs the receiver's acceptance, lasts 1 to 90 days (config), cannot be passed on, and ends at once when the giver loses the permission | Cover for absence without permanent power |
| IDN-B25 | Permissions marked non-delegable are: transfer or close an organization, manage roles, manage grants, manage enterprise sign-in, and every staff permission | Too powerful for cover |
| IDN-B26 | A request and its approval need two different people. A person acting for someone else counts as both people for this rule | Keeps separation of duties real |
| IDN-B27 | An organization can have 50 custom roles with 200 permissions each (config). System roles cannot be edited, only copied | Limits confusion |
| IDN-B28 | Consent is asked per purpose, unticked, in plain words, separate from the terms, and recorded with the version shown. Processing that the service cannot run without is listed as "needed", not presented as a choice | A choice must be real |
| IDN-B29 | Withdrawing is as easy as giving, needs no reason and never removes unrelated features. The purpose is refused from the next use on, and data derived only for it is deleted within 24 hours (config) | Shared consent decision |
| IDN-B30 | A material change to a purpose needs a new answer. Until it is given, the purpose counts as not agreed | Old consent does not cover new use |
| IDN-B31 | An export is ready within 72 hours (config), covers every domain, and leaves out other people's private data and security secrets. The download stays available for 7 days | Useful without creating a leak |
| IDN-B32 | Deletion has a grace period of 14 days (config). The account disappears from view at once. Signing in and choosing "Keep my account" cancels it. Erasure is complete within 30 days after the request was confirmed, grace period included | Mistakes and coercion happen; retention class RT-ACC |
| IDN-B33 | Duties that involve others are settled before the grace period starts: sole ownership of an organization, active paid contracts, unsettled payouts. The restriction applies at once. A deletion still blocked after 30 days is referred to `staff_privacy`, who within 5 working days (config) of the referral name the date the duty ends or approve erasure of everything the duty does not need (pending counsel confirmation of what a duty may keep). A legal hold does not stop deletion of everything that is not held. Everything that the blocker does not need is erased by day 30 | Protects third parties without trapping the person |
| IDN-B34 | A guardian is an adult who has passed an accepted adult check and states the relationship. A teen has at most 2 active guardians. More than 6 teens for one guardian (config) needs staff review | Verifiable consent; spots abuse |
| IDN-B35 | Guardian consent lasts 12 months (config) and is renewed. When the last active guardian withdraws or the consent runs out, the teen's account is restricted at once and deleted after 30 days (config) unless a guardian consents again | A teen should not lose work over a short lapse |
| IDN-B36 | A guardian sees activity summaries, contacts by adults, consents and settings. A guardian never sees message text, private notes or answers. The teen sees the same list of what the guardian can see | Protection without surveillance |
| IDN-B37 | On the 18th birthday, at 00:00 in the person's time zone, guardian access ends. People born on 29 February turn 18 on 1 March in a common year. Every protective setting stays until the person changes it | Control passes to the adult; nothing becomes public by itself |
| IDN-B38 | Someone who turns 18 must accept the terms and answer the consents in their own name before adult features open. The guardian's consents end | Consent cannot be inherited |
| IDN-B39 | Birth date can be corrected once without review when both dates are 18 or over. A correction that moves a teen to adult needs an age check. A correction to under 18 applies the teen rules at once | Stops the age gate being edited away |
| IDN-B40 | An organization's sign-in opens only that organization's context. It gives the organization no view of the personal account | Separates work from person |
| IDN-B41 | When an identity system removes a member, their grants, tokens and sessions in that organization end within 60 seconds (config). The personal account, evidence and credentials stay | A leaver loses access, not their career |
| IDN-B42 | After removal, a work email can no longer be used for codes or recovery | Mailboxes are reassigned |
| IDN-B43 | An account created by provisioning that never got a personal sign-in can be claimed for 90 days (config) after removal, then it is erased. Organization records follow DEL-OWNER | Fair chance to keep evidence |
| IDN-B44 | Security notices cannot be switched off and are sent to every proved contact | The owner must learn of an attack |

### IDN life cycles

Account. `restricted` covers sanctions and safety limits and always carries a reason.

```mermaid
stateDiagram-v2
  [*] --> pending: registration started
  pending --> active: contact proved, age 18 or over
  pending --> awaiting_guardian: contact proved, age 13 to 17
  pending --> erased: not completed in 7 days
  awaiting_guardian --> active: guardian consents
  awaiting_guardian --> erased: no consent in 14 days
  active --> locked: owner reports theft
  locked --> active: recovery completed
  restricted --> locked: owner reports theft
  locked --> restricted: recovery completed, restriction remains
  deletion_scheduled --> locked: owner reports theft
  locked --> deletion_scheduled: recovery completed, deletion still wanted
  active --> restricted: sanction, guardian withdrawal or age review
  restricted --> active: reason removed
  active --> deletion_scheduled: owner confirms deletion
  restricted --> deletion_scheduled: owner confirms or 30 days without guardian
  deletion_scheduled --> active: owner cancels in 14 days
  deletion_scheduled --> erasing: grace period ends
  erasing --> erased: every domain confirms
  erased --> [*]
```

An account that was restricted before it was scheduled returns to `restricted`, not `active`, when deletion is cancelled.

Recovery request.

```mermaid
stateDiagram-v2
  [*] --> started
  started --> ready: two proofs
  started --> waiting: one proof
  waiting --> ready: wait ends or second proof given
  waiting --> cancelled: owner says it was not them
  ready --> cancelled: owner says it was not them
  ready --> completed: new sign-in method set
  started --> expired: 1 hour without proof
  ready --> expired: 72 hours unused
  completed --> [*]
  cancelled --> [*]
  expired --> [*]
```

Role grant.

```mermaid
stateDiagram-v2
  [*] --> scheduled: start date in the future
  [*] --> active: starts now
  scheduled --> active: start reached
  scheduled --> revoked: removed
  active --> expired: end reached
  active --> revoked: removed or membership ended
```

Delegation.

```mermaid
stateDiagram-v2
  [*] --> proposed
  proposed --> active: accepted
  proposed --> declined
  proposed --> revoked: giver withdraws it
  proposed --> expired: end reached
  active --> expired: end reached
  active --> revoked: revoked or giver lost the permission
```

Data request.

```mermaid
stateDiagram-v2
  [*] --> received
  received --> action_needed: a duty must be settled first
  action_needed --> received: settled
  action_needed --> cancelled: person withdraws the request
  completed --> cancelled: nomination ended
  received --> scheduled: deletion, grace period runs
  scheduled --> cancelled: person keeps the account
  scheduled --> in_progress: grace period ends
  received --> in_progress
  received --> cancelled
  in_progress --> ready: export file made
  in_progress --> completed
  in_progress --> rejected: refused, reason given
  ready --> completed: 7 days passed
  completed --> [*]
```

Guardian link.

```mermaid
stateDiagram-v2
  [*] --> invited
  invited --> declined: guardian refuses
  invited --> expired: 14 days
  invited --> verifying: guardian signs in
  verifying --> active: adult check passed and consent given
  verifying --> declined: guardian refuses
  verifying --> expired: 14 days from invitation
  active --> renewal_due: 30 days before 12 months end
  renewal_due --> active: renewed
  renewal_due --> withdrawn: not renewed in time
  active --> withdrawn: guardian withdraws
  renewal_due --> withdrawn: guardian withdraws
  active --> ended: teen turns 18 or link replaced
  renewal_due --> ended: teen turns 18
```

Enterprise sign-in connection: `draft` → `testing` → `active` → `disabled`; a disabled connection can return to `testing`. Capability: `requested` → `active` → `suspended` or `ended`; a suspended capability can become `active` again, and an ended one can be requested again.

### IDN features

| Feature | Name |
| --- | --- |
| [IDN-F01](spec/IDN-F01.md) | Registration and age gate |
| [IDN-F02](spec/IDN-F02.md) | Sign-in and sessions |
| [IDN-F03](spec/IDN-F03.md) | Account security |
| [IDN-F04](spec/IDN-F04.md) | Account recovery |
| [IDN-F05](spec/IDN-F05.md) | Capabilities and context switching |
| [IDN-F06](spec/IDN-F06.md) | Permission and delegation service |
| [IDN-F07](spec/IDN-F07.md) | Consent and preference centre |
| [IDN-F08](spec/IDN-F08.md) | Data export, correction and account deletion |
| [IDN-F09](spec/IDN-F09.md) | Guardian-linked accounts |
| [IDN-F10](spec/IDN-F10.md) | Enterprise sign-in and provisioning |

## PRO Professional profile

PRO gives a person one place for professional facts and lets them decide, section by section, who sees them. Its value is that a fact is entered once and reused in applications, résumés and public pages without losing control of it. PRO stores what the person says. Whether a claim is true comes from CRD and SKL, and PRO only shows that status. PRO does not rank people, does not score profiles, and does not decide who a recruiter may contact.

### PRO business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| PRO-B01 | Every account has one profile. It starts empty and private | INT-01 |
| PRO-B02 | Everything in a profile is a claim until CRD or SKL says otherwise. The status words are: Not verified, Check requested, Verified by (name, date), Changed since verification, Not confirmed. "Not confirmed" is visible to the person only | Truth is owned elsewhere |
| PRO-B03 | Changing a verified field (organization, title or degree, start or end date) removes the verified mark after a warning. Other fields do not affect it | INT-02 |
| PRO-B04 | A section is shown to one audience setting: public; signed-in people; connections; employers I apply to; connections and employers I apply to; only me; and, for a supervised minor only, my institution. "Public" includes everybody. "Signed-in people" includes connections and employers | Two groups that do not contain each other need a combined choice |
| PRO-B05 | Sections start as "only me". Onboarding proposes a wider setting per section, and nothing widens until the person confirms | Nothing is public by accident |
| PRO-B06 | A single entry can be more private than its section, never more open | One predictable upper limit |
| PRO-B07 | Birth date, contact details, exact address, pay expectation, notice period, hidden employers and work restrictions are never available for "public" or "signed-in people" | Privacy class P3 and safety |
| PRO-B08 | An application freezes what the person chose to send. A later visibility change does not alter it, and the page says so | Snapshot rule |
| PRO-B09 | A narrower setting takes effect on the profile page with the next request and in search within 10 seconds, always. A wider one may take 5 minutes | INT-03 timing |
| PRO-B10 | Hidden employers are the organizations of all current experience entries, proposed automatically, plus any that the person adds. Hiding covers the organization, its declared parent and child organizations, and agencies while they act for it | People search discreetly |
| PRO-B11 | People acting in the context of a hidden employer do not see the person in candidate search, matching, counts or suggestions, nor any open-to-work sign. The page states the limits: a colleague can still see what is public, and an employer that is not on the platform cannot be recognised | Honest limits |
| PRO-B12 | Open to work is off by default. Its only audience is "recruiters of verified organizations", so that an employer is not told by a wider setting. It ends after 90 days (config) unless renewed, with a reminder 7 days before. The public page never shows it | Stale signals waste time; public signals reach the employer |
| PRO-B13 | Under 18, sections can be set only to "only me" or the person's institution, or be shared with named people (access control section 12), and the public page, open to work, recommendations and view records are not available | Shared age decision |
| PRO-B14 | An import never changes the profile by itself. Each found item is accepted, edited or skipped by the person | Parsers make mistakes |
| PRO-B15 | Only files that the person provides are imported. The platform does not ask for passwords to other sites and does not read other sites on the person's behalf | Lawful and safe |
| PRO-B16 | Import skips photo, birth date, gender, marital status, religion, caste, nationality and identity numbers, and lists what was skipped | Protected characteristics are never used |
| PRO-B17 | The source file and read text are deleted 24 hours after the import is finished, or 30 days after upload if it is not finished (config) | Class RT-EPH |
| PRO-B18 | A résumé is built from chosen profile facts plus text written for that résumé. Verified marks appear only on facts that are verified at the moment the version is made | One source of facts |
| PRO-B19 | A finished résumé version never changes. A version sent with an application is kept as long as the application needs it | Both sides must see the same document |
| PRO-B20 | A person can keep 3 résumés on the free plan and 20 with Plus (from R2), and 50 versions of each (config). Nothing is deleted when a plan ends (PAY-B13) | Protects storage; far above normal use |
| PRO-B21 | AI help is off until the AI service exists (R2) and the person agrees to `ai_assistance`. It may reword, shorten and point out gaps. It must not add a fact, number, date or skill that is not in the person's own data. Every draft is labelled and needs acceptance | Shared AI decision |
| PRO-B22 | A handle has 3 to 30 lower-case letters, digits or hyphens, starts and ends with a letter or digit, and is unique. It can change twice in 12 months. The old one redirects for 12 months and is given to nobody else in that time (config) | Address rules |
| PRO-B23 | Publishing the page and allowing search engines are two separate choices, both off at first | Different consequences |
| PRO-B24 | No minimum completeness is needed for anything. Tips say what a missing part would help with. Completeness is never shown to others or used in ranking | Shared hiring decision |
| PRO-B25 | A recommendation is written by a connected, adult member who states the relationship and period. The person decides if it is shown and cannot edit it. The writer can withdraw it. It is an opinion and never becomes evidence | Facts and opinions stay apart |
| PRO-B26 | Two people who recommended each other within 90 days (config) are labelled "Recommended each other" | Readers can weigh it |
| PRO-B27 | A reference is a recommendation shown only to employers that the person picks for one application. The person always sees its full text | No secret files about people |
| PRO-B28 | A visitor chooses how their visits appear: by name, by type of person, or private. Private visits are not recorded with an identity, and a person who visits privately sees only totals about their own visitors | Fair exchange |
| PRO-B29 | Visits from an organization context show the organization only if it has at least 10 members. Otherwise the type and size group are shown | A small group identifies a person |
| PRO-B30 | Visit details are kept 90 days, daily totals 24 months (config). Visits by people under 18 are never recorded, and grouped figures need at least 10 visitors | Privacy floor |
| PRO-B31 | A profile has one main language. Translations hold only text the person wrote; organization names, dates and verified facts stay as they are. A missing translation falls back to the main language with a label | One set of facts |
| PRO-B32 | Entries offered by other domains (an accepted offer, a finished internship, a venture role) arrive as suggestions that only the person sees until accepted | The person owns the profile |

### PRO life cycles

Profile page.

```mermaid
stateDiagram-v2
  [*] --> private: account created
  private --> published: person publishes the public page
  published --> private: person unpublishes or deletion requested
  private --> restricted: account restricted
  published --> restricted: account restricted or page removed by moderation
  restricted --> published: action reversed on appeal
  restricted --> private: restriction ends
```

After a restriction the page returns to `private`, so that the person decides again. If a moderation action is reversed on appeal, it returns to `published`.

Education, experience and profile items share one small life cycle: `suggested` → `current` → `removed`; a suggestion that is refused becomes `removed`.

Import.

```mermaid
stateDiagram-v2
  [*] --> uploaded
  uploaded --> reading: safety scan passed
  uploaded --> failed: unsafe or unreadable type
  reading --> ready_for_review
  reading --> failed: no text found
  ready_for_review --> applied: person saves chosen items
  ready_for_review --> discarded
  ready_for_review --> expired: 30 days
  applied --> [*]
```

Résumé: `active` → `archived` and back. Résumé version: `draft` → `final`; a final version is never edited.

Open to work: `off` → `on` → `expired` → `on`; `on` → `off` at any time.

Recommendation.

```mermaid
stateDiagram-v2
  [*] --> requested: person asks
  [*] --> draft: writer starts unasked
  requested --> draft: writer starts
  requested --> declined: writer refuses or 30 days pass
  draft --> submitted
  submitted --> published: person shows it
  submitted --> hidden: person keeps it hidden
  submitted --> draft: person asks for a correction
  published --> hidden
  hidden --> published
  submitted --> withdrawn: writer withdraws
  published --> withdrawn: writer withdraws
  hidden --> withdrawn: writer withdraws
  published --> removed: moderation
```

### PRO features

| Feature | Name |
| --- | --- |
| [PRO-F01](spec/PRO-F01.md) | Guided onboarding |
| [PRO-F02](spec/PRO-F02.md) | Profile core and sections |
| [PRO-F03](spec/PRO-F03.md) | Résumé import |
| [PRO-F04](spec/PRO-F04.md) | Résumé builder and variants |
| [PRO-F05](spec/PRO-F05.md) | Visibility and audience controls |
| [PRO-F06](spec/PRO-F06.md) | Public profile page |
| [PRO-F07](spec/PRO-F07.md) | Open-to-work and work preferences |
| [PRO-F08](spec/PRO-F08.md) | Recommendations and references |
| [PRO-F09](spec/PRO-F09.md) | Profile analytics |
| [PRO-F10](spec/PRO-F10.md) | Multilingual profile |

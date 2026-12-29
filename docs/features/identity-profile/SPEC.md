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
| IDN-B04 | Region switches are configuration keyed by country, optional state and age band: registration open, minimum age, teen accounts, social features, messaging, analytics default. A missing entry means closed | Laws differ and change |
| IDN-B05 | A contact is used only after a code proves control. Codes have 6 digits, live 10 minutes, allow 5 wrong tries, can be resent after 60 seconds and at most 5 times an hour per contact (config) | Balance of guessing risk and slow delivery |
| IDN-B06 | A password has 12 to 128 characters, is checked against a list of known leaked passwords, and has no composition rule and no forced expiry | Length and leak checks work better than forced symbols |
| IDN-B07 | Answers to registration, sign-in and recovery never reveal whether an account exists | Prevents account discovery |
| IDN-B08 | A personal session ends after 30 days without use or 180 days in total. Entering an organization context needs a sign-in or step-up no older than 12 hours by default; an organization may set 1 to 24 hours. Staff sessions end after 30 minutes without use or 10 hours in total (config) | Risk rises with the reach of the context |
| IDN-B09 | Step-up is a second factor, or a passkey with user verification, within the last 10 minutes. It is needed to change sign-in methods, contacts or payout details, create an export, delete the account, grant or edit roles, accept guardian duty, change enterprise sign-in, and wherever another domain marks an operation `+SU`. SMS is never the step-up proof for an action of sensitivity 4 | Shared API convention |
| IDN-B10 | Two-step sign-in is mandatory for staff, `org_owner`, `org_admin`, `billing_manager`, `guardian` and anyone with an active payout account. Others are given 7 days (config) after the duty starts, except staff and guardians, who need it before they start. SMS never counts as the second factor for staff | These accounts can harm other people |
| IDN-B11 | At least one personal sign-in method and one proved personal contact must remain at all times. An organization's sign-in never counts as personal | People must not lose their account with their job |
| IDN-B12 | Recovery needs proof, not persuasion. Two independent proofs allow immediate recovery. One proof starts a wait of 72 hours, or 7 days for organization owners and people with payouts (config). Without any proof, only a person who passed an identity check here earlier may ask for a review; otherwise there is no recovery | Support staff are the usual target of account theft |
| IDN-B13 | No staff member can set a password, add a contact, remove a factor, shorten a wait or read a code. In a review, two holders of `identity.recovery.review` can only accept or refuse a repeated identity check. Acceptance counts as one proof and starts the 7-day wait | Closes the support shortcut |
| IDN-B14 | For 72 hours after recovery (config) the account cannot change payout details, export data, delete itself, change contacts again or grant roles | Limits harm if the recovery was hostile |
| IDN-B15 | A contact change is announced to every old and new contact. The old contact can reverse it for 14 days (config) | Gives the true owner time |
| IDN-B16 | An outside identity is linked only from inside a signed-in account with step-up. A matching email address never links by itself | A provider may not have checked the address |
| IDN-B17 | One verified email, phone or outside identity belongs to one account | Follows from IDN-B01 |
| IDN-B18 | Two accounts of one person are joined only after the person proves control of both. Every join, an empty account included, is carried out under TRS-F08 with a support ticket and a second staff member's approval, and can be undone for 30 days (config) | A wrong join exposes or mixes two people's records |
| IDN-B19 | One context is active per request. Permissions from other contexts are never added | Shared context decision |
| IDN-B20 | Access is denied unless allowed. The check follows the decision order in [access control](../../02-architecture/ACCESS_CONTROL.md): identity, age and restriction, active context, permission, scope and unit, relationship, purpose and consent, entitlement, then step-up or approval. The first failure decides the answer | One explainable result |
| IDN-B21 | A removed grant, membership or delegation stops working on the next request, and within 5 seconds (config) on open streams and cached decisions | Access control, freshness |
| IDN-B22 | Nobody can grant, delegate or place in a role a permission that they do not hold in the same or a wider scope | Prevents self-promotion |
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
| IDN-B33 | Duties that involve others are settled before the grace period starts: sole ownership of an organization, active paid contracts, unsettled payouts. The restriction applies at once. A deletion still blocked after 30 days is referred to `staff_privacy`, who within 5 working days (config) of the referral name the date the duty ends or approve erasure of everything the duty does not need (pending counsel confirmation of what a duty may keep). A legal hold does not stop deletion of everything that is not held | Protects third parties without trapping the person |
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

### IDN-F01 Registration and age gate

> **Proposed, not approved:** GAP-444 adds a review for suspected under-age accounts. See the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour). The requirements below are unchanged.

The age question comes first because the platform then holds no contact detail of a child it must refuse. The page does not say which age is accepted before the date is entered.

| Aspect | Specification |
| --- | --- |
| Objective | Create exactly one account for a real, reachable person and put the right age protection in place before anything else happens |
| Users | Any visitor |
| User story | IDN-F01.U1 As a visitor I want to register in a few steps so that I can start.<br>IDN-F01.U2 As a person invited by an organization I want to register from the invitation so that I join the right organization.<br>IDN-F01.U3 As a returning person I want to be led to sign-in so that I do not create a second account |
| Preconditions | Not signed in. Registration is switched on for the stated country |
| Trigger | "Join", an invitation link, or a first visit through an outside identity provider |
| Main flow | 1. The person states birth date and country of residence.<br>2. The system applies the switch for that country and age.<br>3. The person gives a name and an email or phone, or chooses an identity provider.<br>4. The person reads the terms and privacy notice and accepts the terms.<br>5. The system sends a code and the person enters it.<br>6. The person creates a passkey or a password, or skips this if a provider was used.<br>7. The account becomes active and the person continues to the page that brought them |
| Alternative flows | Age 13 to 17 where teen accounts are on: after step 6 the account waits for a guardian (IDN-F09).<br>Contact already used: the same screen appears, and the message sent to that contact offers sign-in instead of a code.<br>Provider gives no email: the person adds one contact and proves it.<br>Invitation: the contact is filled in and the organization is shown; membership is created by ORG-F02 after the account is active |
| Result (postconditions) | Account `active` or `awaiting_guardian`; one proved contact; terms version recorded; an empty private profile requested from PRO; a session open |
| Rules (IDs) | IDN-B01, IDN-B02, IDN-B03, IDN-B04, IDN-B05, IDN-B06, IDN-B07, IDN-B16, IDN-B17 |
| Input | Birth date, country, state where a switch needs it, name, email or phone, provider assertion, code, passkey or password, terms acceptance, language |
| Output | Account, session, confirmation message |
| Permissions | None |
| Validation | Birth date is a real past date not more than 120 years ago. Name has 1 to 120 characters. Contact is well formed. Terms are accepted |
| Errors (user-visible outcome) | Age not accepted: "You can't create an account right now." with a link to the age policy.<br>Country closed: "TalentSphere is not open in your country yet."<br>Wrong code: "That code is not right. You have 3 tries left."<br>Delivery failed: offer the other contact type |
| Edge cases | Two tabs finish the same registration: the second shows the signed-in state. Person moves country later: switches are checked again on the change. Temporary email domains are accepted but raise a risk signal to TRS |
| Depends on | TRS-F07 for switches; the code-sending part of PLT-F01 |
| Integrations (INT and event IDs) | INT-01, INT-40, INT-62; produces IDN-V01 |
| Screens / Data / API (IDs) | IDN-S01, IDN-S02 / IDN-E01, IDN-E02, IDN-E03, IDN-E10 / IDN-P01, IDN-P02, IDN-P03, IDN-P04, IDN-P07, IDN-P08, IDN-P84 |

| ID | The system must |
| --- | --- |
| IDN-F01.R1 | Ask birth date and country before any other personal detail and show no accepted age before the answer |
| IDN-F01.R2 | Refuse an age below the minimum for that country without storing birth date, country or contact in the account store |
| IDN-F01.R3 | Block a further attempt in the same browser for 24 hours after an age refusal, whatever date is then entered |
| IDN-F01.R4 | Create the account in state `pending` and move it to `active` or `awaiting_guardian` only after a contact is proved |
| IDN-F01.R5 | Return the same status, body shape and response-time band for a used and an unused contact |
| IDN-F01.R6 | Refuse a password that is shorter than 12 characters or on the leaked-password list, and say which of the two applies |
| IDN-F01.R7 | Remove `pending` accounts and their data 7 days after they were started |
| IDN-F01.R8 | Record the version and language of the terms and privacy notice that were shown, with the time |
| IDN-F01.R9 | Create no optional consent during registration unless the person ticks an unticked box for that purpose |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F01.A1 | Given India is open for 18 and over, when a person aged 25 completes every step, then the account is `active`, one contact is proved and IDN-V01 is published once | IDN-F01.T1 | E2E |
| IDN-F01.A2 | Given teen accounts are off, when a birth date gives an age one day short of 18, then registration is refused and no row with that date exists | IDN-F01.T2 | integration |
| IDN-F01.A3 | Given an age refusal 5 minutes ago, when the same browser submits an adult date, then the refusal is shown again | IDN-F01.T3 | UI |
| IDN-F01.A4 | Given an email that belongs to an account, when it is entered in registration, then the response equals that for a new email and the mailbox receives a sign-in offer | IDN-F01.T4 | security |
| IDN-F01.A5 | Given two parallel submissions of the same contact and code, when both are processed, then one account exists | IDN-F01.T5 | integration |
| IDN-F01.A6 | Given a code was entered wrongly 5 times, when the right code is entered, then it is refused and a new code is needed | IDN-F01.T6 | API |
| IDN-F01.A7 | Given only a keyboard and a screen reader, when the person registers, then every step, error and code field can be completed | IDN-F01.T7 | accessibility |

### IDN-F02 Sign-in and sessions

> **Proposed, not approved:** GAP-441 adds protection against recycled or swapped phone numbers. See the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour). The requirements below are unchanged.

| Aspect | Specification |
| --- | --- |
| Objective | Let the owner in quickly with a method that resists phishing, and show and end every open session |
| Users | Everyone with an account |
| User story | IDN-F02.U1 As a member I want to sign in with a passkey so that I need no password.<br>IDN-F02.U2 As a member on a borrowed computer I want a one-time code so that I leave no password there.<br>IDN-F02.U3 As a member I want to see and end sessions so that a lost phone is harmless |
| Preconditions | Account not `erasing` or `erased` |
| Trigger | "Sign in", a protected link, or an expired session |
| Main flow | 1. The person enters an email or phone, or uses a passkey offered by the browser.<br>2. The system offers the same method list for every entry: passkey, password, one-time code, identity provider.<br>3. The person proves one method.<br>4. If two-step sign-in is on and the method was not a passkey with user verification, the second factor is asked.<br>5. A session opens in the last used context if its rules are met, otherwise in the personal context.<br>6. The person lands on the page they asked for |
| Alternative flows | Provider sign-in with an unlinked identity: the person is asked to sign in another way and link it, or to register.<br>Work email of an organization with enterprise sign-in: offered beside the personal methods (IDN-F10).<br>Account `deletion_scheduled`: only "Keep my account", export download and sign-out are available.<br>Account `restricted`: sign-in works, with the reason shown.<br>Account `locked`: the person is led to recovery |
| Result (postconditions) | Active session bound to the device; sign-in recorded; alert sent when the device is new |
| Rules (IDs) | IDN-B05, IDN-B06, IDN-B07, IDN-B08, IDN-B10, IDN-B11, IDN-B16 |
| Input | Contact, passkey assertion, password, code, provider assertion, "Remember this device" choice |
| Output | Session cookie or token pair; list of sessions |
| Permissions | Own sessions only |
| Validation | Passkey challenge is single use and lives 5 minutes. Return address must be a path on the platform; any other value is ignored and the home page opens |
| Errors (user-visible outcome) | Failed proof: "Those details don't match. Try again or recover your account."<br>Too many tries: "Wait 15 minutes, use a passkey, or recover your account."<br>Provider unavailable: other methods stay usable |
| Edge cases | A flood of wrong passwords slows password sign-in only; passkeys and open sessions still work, so an attacker cannot lock the owner out. A password changed on one device ends all other sessions. "Remember this device" skips the second factor for 30 days on that browser, never the step-up |
| Depends on | IDN-F01 |
| Integrations (INT and event IDs) | INT-40, INT-48, INT-62; produces IDN-V07 for risky sign-ins |
| Screens / Data / API (IDs) | IDN-S03, IDN-S04, IDN-S07, IDN-S24 / IDN-E02, IDN-E03, IDN-E04, IDN-E14 / IDN-P04, IDN-P05, IDN-P06, IDN-P07, IDN-P08, IDN-P09, IDN-P11, IDN-P12, IDN-P13, IDN-P14 |

| ID | The system must |
| --- | --- |
| IDN-F02.R1 | Support passkey, password, one-time code by email or SMS, and each outside provider approved under OD-A15 (none at R0, so no provider button is shown) |
| IDN-F02.R2 | Offer the same method list and the same error for known and unknown contacts |
| IDN-F02.R3 | Limit failed proofs to 5 per account in 15 minutes and 10 per network address in 1 minute, without ending sessions or blocking passkeys |
| IDN-F02.R4 | Keep the browser session in a secure, HTTP-only, same-site cookie and issue a new session ID after every sign-in and step-up |
| IDN-F02.R5 | Apply the idle and total limits of IDN-B08 on the server |
| IDN-F02.R6 | List each active session with device type, browser or app, approximate city, first and last use, and mark the current one |
| IDN-F02.R7 | End a chosen session, or all others, so that their next request fails |
| IDN-F02.R8 | End all other sessions when a password is changed or a factor is removed |
| IDN-F02.R9 | Open a return link only when it points to a platform path |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F02.A1 | Given a registered passkey with user verification, when it is used, then the session opens without a further factor | IDN-F02.T1 | E2E |
| IDN-F02.A2 | Given 5 wrong passwords in 15 minutes, when the owner uses a passkey, then sign-in succeeds | IDN-F02.T2 | security |
| IDN-F02.A3 | Given sessions on a phone and a laptop, when "Sign out everywhere else" is chosen on the laptop, then the phone's next request answers 401 | IDN-F02.T3 | integration |
| IDN-F02.A4 | Given a personal session last proved 13 hours ago, when the person opens an organization with the default policy, then a new proof is asked and the personal context stays open | IDN-F02.T4 | E2E |
| IDN-F02.A5 | Given a return link to another website, when sign-in succeeds, then the person lands on the home page | IDN-F02.T5 | security |
| IDN-F02.A6 | Given an account in `deletion_scheduled`, when the owner signs in, then only keep, download and sign-out are possible | IDN-F02.T6 | API |

### IDN-F03 Account security

| Aspect | Specification |
| --- | --- |
| Objective | Make a stolen password insufficient, ask for fresh proof before harmful actions, and tell the owner when something unusual happens |
| Users | Everyone; two-step sign-in is mandatory for the roles in IDN-B10 |
| User story | IDN-F03.U1 As a member I want a second factor so that a leaked password does not cost me my account.<br>IDN-F03.U2 As a member I want an alert I can answer with "This wasn't me" so that I can act at once.<br>IDN-F03.U3 As an organization owner I want two-step sign-in to be required so that one weak account does not expose candidates.<br>IDN-F03.U4 As a person with two accounts I want to join them so that my record is in one place |
| Preconditions | Signed in |
| Trigger | Security settings, a duty that requires two-step sign-in, a `+SU` operation, or a risk event |
| Main flow | 1. The person opens security settings and sees methods, contacts and gaps in order of risk.<br>2. They add a passkey or an authenticator app and prove it once.<br>3. The system shows 10 single-use recovery codes and asks the person to confirm that they were stored.<br>4. Two-step sign-in turns on.<br>5. Later, a sensitive action asks for step-up and then continues where it stopped |
| Alternative flows | Alert answered "This wasn't me": the account is `locked`, all sessions end and recovery starts.<br>Alert answered "Yes, me": the event is marked confirmed.<br>Duty begins: a banner shows the days left; after the grace period the organization context is closed until two-step sign-in is on, while the personal context works.<br>Duplicate account: the person proves the second account on IDN-S08, chooses the account to keep and sees what moves |
| Result (postconditions) | Factors changed; other sessions ended where required; security event stored; owner told |
| Rules (IDs) | IDN-B08, IDN-B09, IDN-B10, IDN-B11, IDN-B15, IDN-B16, IDN-B17, IDN-B18, IDN-B44 |
| Input | Factor type and proof, contact, alert answer, second account proof |
| Output | Factor list, recovery codes shown once, sign-in history |
| Permissions | `identity.security.manage` on the own account. Organizations see only whether a member meets their policy, never the factors |
| Validation | Authenticator code accepted within one 30-second step either side and never twice. A new factor must be proved before it counts |
| Errors (user-visible outcome) | Last personal method: "Add another way to sign in before you remove this one."<br>Contact in use: "This can't be added. If it's yours, sign in to that account to join them." This text is shown only after control of the contact is proved |
| Edge cases | Step-up expires during a long form: the form is kept and proof is asked again. A shared family phone cannot be the proved phone of two accounts. A contact change during the post-recovery hold is refused with the end time |
| Depends on | IDN-F02 |
| Integrations (INT and event IDs) | INT-62, INT-40; produces IDN-V07; consumes PLT-V02 to mark a contact unreachable |
| Screens / Data / API (IDs) | IDN-S04, IDN-S06, IDN-S07, IDN-S08 / IDN-E02, IDN-E03, IDN-E11, IDN-E14 / IDN-P10, IDN-P15, IDN-P16, IDN-P17, IDN-P18, IDN-P19, IDN-P20, IDN-P21, IDN-P22, IDN-P23, IDN-P24, IDN-P25, IDN-P26, IDN-P60 |

| ID | The system must |
| --- | --- |
| IDN-F03.R1 | Support passkeys and authenticator apps as second factors, and SMS only for non-staff and never as step-up for an action of sensitivity 4 |
| IDN-F03.R2 | Require step-up no older than 10 minutes for every action in IDN-B09 and resume the action without loss of input |
| IDN-F03.R3 | Show recovery codes once, store only their hashes, and cancel the old set when a new one is made |
| IDN-F03.R4 | Hand a notice to every proved contact to delivery within 2 minutes of a new device, changed factor, changed contact, recovery start, export or deletion request |
| IDN-F03.R5 | Lock the account and end all sessions when the owner answers "This wasn't me" |
| IDN-F03.R6 | Refuse removal of the last personal sign-in method or last proved personal contact |
| IDN-F03.R7 | Close an organization context to a person who misses the two-step deadline, and reopen it as soon as two-step sign-in is on |
| IDN-F03.R8 | Keep sign-in and security history visible to the owner for 180 days |
| IDN-F03.R9 | Join two accounts only after both are proved in the same browser session within 10 minutes, and list what will move and what will close. Every join, empty accounts included, opens a support ticket, waits for a second staff member and can be undone for 30 days |
| IDN-F03.R10 | Let an old contact reverse a contact change for 14 days by a link that locks the account and restores the old contact |
| IDN-F03.R11 | Lock an account that is deletion_scheduled or restricted when its owner reports "This wasn't me", pause any deletion timer, and return it to the earlier state after recovery (GAP-448) |
| IDN-F03.R12 | List remembered devices, let the person revoke one or all, and revoke all on password change, lock, recovery and factor removal (GAP-453) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F03.A1 | Given a session with a proof 11 minutes old, when an export is requested, then step-up is asked and the request continues after it | IDN-F03.T1 | E2E |
| IDN-F03.A2 | Given a new `org_admin` without two-step sign-in, when 7 days pass, then the organization context is closed with an enrolment link and the personal context works | IDN-F03.T2 | integration |
| IDN-F03.A3 | Given a new-device alert, when "This wasn't me" is chosen, then all sessions end and recovery starts within 60 seconds | IDN-F03.T3 | security |
| IDN-F03.A4 | Given a used recovery code, when it is entered again, then it is refused | IDN-F03.T4 | unit |
| IDN-F03.A5 | Given a provider identity that is not linked, when it is used to sign in, then nothing is linked and the person sees the same two choices, "Sign in and link" and "Create an account", whether or not an account has that email | IDN-F03.T5 | security |
| IDN-F03.A6 | Given a second account with one application, when the person proves both, then nothing moves yet and a staff merge request with a ticket is opened with both proofs | IDN-F03.T6 | integration |
| IDN-F03.A7 | Given one passkey and no other method, when its removal is tried, then it is refused and the passkey still works | IDN-F03.T7 | API |
| IDN-F03.A8 | Given a non-staff person whose only second factor is SMS, when they step up for a sensitivity-4 action, then SMS is refused and they are asked to add a passkey or an authenticator app | IDN-F03.T8 | security |
| IDN-F03.A9 | Given a second account that holds nothing, when the person proves both, then nothing moves until a second staff member approves, and the join can be undone for 30 days | IDN-F03.T9 | integration |
| IDN-F03.A10 | Given an account scheduled for deletion, when the owner locks it and recovers it, then it is deletion_scheduled again with the remaining time | IDN-F03.T10 | integration |
| IDN-F03.A11 | Given two remembered devices, when the password is changed, then both must pass the second factor again | IDN-F03.T11 | security |

### IDN-F04 Account recovery

Recovery is slow on purpose when proof is thin. A proof is one of: control of a proved contact, a recovery code, a passkey or authenticator still held, or a repeat of an identity check made earlier under CRD-F05. Email and phone count as two proofs. Two email addresses count as one.

| Aspect | Specification |
| --- | --- |
| Objective | Give the owner a way back that an attacker cannot use faster than the owner can stop it |
| Users | People who cannot sign in |
| User story | IDN-F04.U1 As a member who lost a phone I want to use a recovery code so that I get in now.<br>IDN-F04.U2 As an owner under attack I want to cancel someone else's recovery so that they fail |
| Preconditions | None. The visitor may not be signed in |
| Trigger | "I can't sign in", or a locked account |
| Main flow | 1. The person enters a contact.<br>2. The system gives a neutral answer and sends a code if an account matches.<br>3. The person proves the contact and is asked for a second proof.<br>4. With two proofs they set a new passkey or password.<br>5. All sessions and old passwords end, every contact is told, and the 72-hour hold begins |
| Alternative flows | One proof: the wait starts, all contacts are told at the start, at half time and at the end, and each message has "Cancel".<br>Second proof found during the wait: recovery continues at once.<br>No proof: a person with an earlier identity check can repeat it and ask for a review by two staff members; for anyone else the page explains that the account cannot be recovered and offers registration.<br>Staff account: recovery is not self-service; two holders of `identity.staff_role.manage` approve a new enrolment under TRS-F06 |
| Result (postconditions) | New sign-in method, no old sessions, hold in place, audit entry |
| Rules (IDs) | IDN-B05, IDN-B07, IDN-B12, IDN-B13, IDN-B14, IDN-B42, IDN-B44 |
| Input | Contact, code, second proof, new method |
| Output | Request state and the time it becomes ready |
| Permissions | None to start. Cancelling needs a link from a notice or a signed-in session |
| Validation | One open request per account. A work email removed by its organization is not a proof |
| Errors (user-visible outcome) | Not enough proof: "We need one more proof, or you can wait until 12 January, 10:30."<br>Cancelled: "This recovery was stopped by the account's owner." |
| Edge cases | Attacker and owner both hold a contact: any cancel wins, and a second cancelled request in 30 days makes every request in the next 30 days need two proofs. Person dies or is incapable: handled by the nominee process in IDN-F08. Phone number reassigned by the carrier: SMS alone gives only one proof, so the wait applies |
| Depends on | IDN-F02, CRD-F05 for the identity-check proof from R2 |
| Integrations (INT and event IDs) | INT-40; produces IDN-V07 |
| Screens / Data / API (IDs) | IDN-S05 / IDN-E03, IDN-E05, IDN-E14 / IDN-P27, IDN-P28, IDN-P29, IDN-P30, IDN-P83 |

| ID | The system must |
| --- | --- |
| IDN-F04.R1 | Give the same answer whether or not the contact matches an account |
| IDN-F04.R2 | Allow recovery at once only with two proofs of different kinds |
| IDN-F04.R3 | With one proof, wait 72 hours, or 7 days for an `org_owner` or a person with an active payout account |
| IDN-F04.R4 | Notify every proved contact at the start, midway and at the end of a wait, each time with a one-step cancel link |
| IDN-F04.R5 | End all sessions and remove the password and any factor the person marks as lost when recovery completes |
| IDN-F04.R6 | Refuse the actions in IDN-B14 for 72 hours after completion and show the end time |
| IDN-F04.R7 | Provide no staff function that changes a sign-in method, contact or waiting time |
| IDN-F04.R8 | Require two proofs for every new request for 30 days after two cancelled requests |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F04.A1 | Given a proved email and a valid recovery code, when both are given, then a new passkey can be set at once and old sessions fail | IDN-F04.T1 | E2E |
| IDN-F04.A2 | Given only a proved phone, when recovery starts, then it is `waiting` for 72 hours and the email address receives a notice with a cancel link | IDN-F04.T2 | integration |
| IDN-F04.A3 | Given a waiting request, when the cancel link is used, then the request is `cancelled` and cannot complete | IDN-F04.T3 | security |
| IDN-F04.A4 | Given a recovery completed 1 hour ago, when payout details are changed, then the change is refused with the time the hold ends | IDN-F04.T4 | API |
| IDN-F04.A5 | Given a support agent with full support permissions, when every staff operation is listed and tried, then none changes a sign-in method or a wait | IDN-F04.T5 | security |
| IDN-F04.A6 | Given an unknown contact, when recovery is asked, then text and response-time band equal those for a known contact | IDN-F04.T6 | security |

### IDN-F05 Capabilities and context switching

A capability is something a person does for themselves, such as teaching. A membership is something they do for an organization. Both appear in one switcher as contexts: Personal, each professional capability with its own workspace, and each organization.

| Aspect | Specification |
| --- | --- |
| Objective | Let one person work in several roles without a second account and without mixing powers or data |
| Users | Everyone |
| User story | IDN-F05.U1 As a professional who also teaches I want to switch to my instructor workspace so that I see only teaching work.<br>IDN-F05.U2 As a recruiter I want the page to show for whom I act so that I never message a candidate as myself by mistake |
| Preconditions | Signed in |
| Trigger | Context switcher, a link that needs another context, or "Start teaching" and similar entry points |
| Main flow | 1. The person opens the switcher and sees their contexts with the organization's name and role.<br>2. They choose one.<br>3. The system checks membership, session age and policy.<br>4. Navigation, data and permissions change together, and the chosen context is shown on every page |
| Alternative flows | Link to an organization page: a member sees it in that context with the notice "You are now working as Asha Rao, Recruiter at Acme Ltd"; anyone else gets "not found" or "no access".<br>Add a capability: the person reads its duties, the owning domain checks its conditions (for example MNT for mentors), and the state becomes `requested` or `active`.<br>End a capability: open duties are listed first |
| Result (postconditions) | One active context for the tab; new requests carry it |
| Rules (IDs) | IDN-B01, IDN-B08, IDN-B10, IDN-B19, IDN-B20 |
| Input | Context ID, capability name |
| Output | Context list with state and reason if closed |
| Permissions | `identity.capability.activate`; own contexts only |
| Validation | Context belongs to the person and is open. `learner` and `candidate` need no request. Teens can hold only `learner` |
| Errors (user-visible outcome) | Context closed: "You no longer have access to Acme Ltd." with the date and a way back to Personal |
| Edge cases | Two tabs in two contexts: each request carries its own context, so neither changes the other. Membership ends while a form is open: submit fails and the text can be copied. From 8 contexts the switcher shows a search field |
| Depends on | IDN-F02 |
| Integrations (INT and event IDs) | INT-38, INT-39; produces IDN-V06; consumes ORG-V03, CRD-V03 |
| Screens / Data / API (IDs) | IDN-S09 / IDN-E04, IDN-E06, IDN-E08 / IDN-P31, IDN-P32, IDN-P33, IDN-P34, IDN-P35 |

| ID | The system must |
| --- | --- |
| IDN-F05.R1 | Evaluate each request in exactly the one context it names, and in the personal context if it names none |
| IDN-F05.R2 | Show the acting context in the page header, before sending a message, and before any payment or approval |
| IDN-F05.R3 | Never fall back to another context. A link to an organization page opens in that context only for a member, with the notice "You are now working as …", and asks first when a form is unsaved |
| IDN-F05.R4 | Refuse a context that is closed, ended or not the person's own, with 404 |
| IDN-F05.R5 | Remember the last context per device and open it at sign-in only if its session rule is met |
| IDN-F05.R6 | Grant `learner` at registration and `candidate` for every adult, and ask the owning domain before activating any other capability that has conditions |
| IDN-F05.R7 | Keep the person's credentials and evidence unchanged when a capability ends |
| IDN-F05.R8 | Let the owning domain refuse a requested capability with a reason, let the person withdraw the request, and state when it can be asked again (GAP-455) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F05.A1 | Given a person who is recruiter at Acme and learning admin at Beta, when they act for Beta, then Acme's candidates answer 404 | IDN-F05.T1 | security |
| IDN-F05.A2 | Given one tab for Acme and one for Personal, when a message is sent from each, then each shows its own sender | IDN-F05.T2 | E2E |
| IDN-F05.A3 | Given an unsaved form in Personal, when a link to a page of Beta is followed, then the person is asked first, and staying keeps the form and the context | IDN-F05.T3 | UI |
| IDN-F05.A4 | Given membership in Acme ended 2 minutes ago, when an old tab submits a form, then it is refused and the typed text remains on the page | IDN-F05.T4 | E2E |
| IDN-F05.A5 | Given a request for `mentor`, when MNT has not approved it, then the state is `requested` and no mentor action is allowed | IDN-F05.T5 | integration |
| IDN-F05.A6 | Given a requested capability, when the owning domain refuses it, then the state is refused and the reason and next date are shown | IDN-F05.T6 | API |

### IDN-F06 Permission and delegation service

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
| IDN-F06.R4 | Refuse a grant, role or delegation that contains a permission the actor does not hold in that scope |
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

### IDN-F07 Consent and preference centre

The starting purposes are below. Each has its own switch. The list is data in a policy document (TRS-E11), so that counsel can add or change purposes without a release.

| Purpose key | Asked when | What stops on withdrawal |
| --- | --- | --- |
| `analytics` | First session, as an open choice | Usage events are no longer recorded for the person; earlier events lose their link to the person |
| `recommendations` | First use of suggestions | Stored suggestions and the behaviour history behind them are deleted; lists use only the present search terms |
| `career_guidance` | First gap view, plan or outcome check-in | Gaps and plans are no longer computed; plans the person wrote stay; answers leave future group statistics |
| `recruiter_discovery` | When open-to-work is turned on | The person leaves candidate search and new outreach is refused. Existing applications continue |
| `talent_pool` | When an organization asks, once per organization | The person leaves that organization's pool only |
| `workforce_skills` | When an employer or sponsor asks, once per organization | Skill proof and detailed learning progress are no longer shared with it; it keeps only the facts its contract needs, which were stated beforehand |
| `verification` | For each claim sent for checking | Open requests are withdrawn; finished results stay until the claim is removed |
| `ai_assistance` | First AI help on own content | AI features on that content are off; saved drafts stay |
| `marketing` | Settings or a course page | No further promotional messages on any channel |
| `recording` | Before each recorded session or interview | Recording of the person stops; an existing recording follows the rule of the session's owner, stated at the time |
| `external_ai_training` | Never asked by default; only for a separate named programme | Data leaves the next training set. The person is told that trained models are not undone |
| `equality_monitoring` | On the optional equality questions after applying (REC-F12) | The answers are deleted; group figures already published stay |

| Aspect | Specification |
| --- | --- |
| Objective | Let a person see and change every optional use of their data in one place, with the effect stated before they choose |
| Users | Everyone |
| User story | IDN-F07.U1 As a member I want to turn off one use without losing others so that I keep control.<br>IDN-F07.U2 As a member I want to see what I agreed to and when so that I can hold the platform to it |
| Preconditions | Signed in. Before sign-in, only necessary storage is used |
| Trigger | A feature needs a purpose, a new policy version, or the privacy centre |
| Main flow | 1. At the moment of need a short notice names the purpose, data, receiver, duration and effect of "No".<br>2. The person chooses "Yes" or "No"; both have equal weight.<br>3. The decision is stored with version, language and place.<br>4. Later the person opens the privacy centre, reads the current state and changes it.<br>5. The system states what stops and what is kept, applies it and confirms |
| Alternative flows | No answer: counts as "No" and is asked again only when the person uses the feature.<br>Refused: not asked again for 90 days (config) unless the person starts it.<br>Material change: the purpose is paused and asked again.<br>Under 18: only purposes allowed for the age band are shown and the guardian decides |
| Result (postconditions) | New consent entry; earlier entry kept; consumers told |
| Rules (IDs) | IDN-B28, IDN-B29, IDN-B30, IDN-B38 |
| Input | Purpose key, decision, notice version |
| Output | Current state, history, effect text |
| Permissions | `identity.consent.manage` for the person; `identity.guardian_link.manage` for a teen's purposes; staff read with `identity.consent.read`, a reason and a log entry |
| Validation | Purpose exists, is allowed for age and region, and the shown version is current |
| Errors (user-visible outcome) | Version changed while reading: the new text is shown and nothing is stored |
| Edge cases | Withdrawal while a job runs: the job checks before it writes and stops. Two devices answer differently: the later decision wins and both are kept. A message already handed to a provider may still arrive; the page says so |
| Depends on | IDN-F01, TRS-F07 |
| Integrations (INT and event IDs) | INT-37, INT-40; produces IDN-V05 |
| Screens / Data / API (IDs) | IDN-S14 / IDN-E10 / IDN-P50, IDN-P51, IDN-P52 |

| ID | The system must |
| --- | --- |
| IDN-F07.R1 | Store each decision as a new entry with purpose, decision, notice version, language, time and place of asking, and never change an entry |
| IDN-F07.R2 | Present "Yes" and "No" with equal size, contrast and number of steps, and no preselected answer |
| IDN-F07.R3 | Refuse processing for a purpose from the moment of withdrawal when IDN is asked, have every consumer check it at each use, and have data derived only for that purpose deleted within 24 hours |
| IDN-F07.R4 | Show the effect text of the purpose before a withdrawal is applied |
| IDN-F07.R5 | Pause a purpose for every person whose last decision was for an older version when the new version is marked material |
| IDN-F07.R6 | Hide and refuse `analytics`, `recommendations`, `recruiter_discovery`, `talent_pool`, `marketing` and `external_ai_training` for people under 18 |
| IDN-F07.R7 | List processing that needs no consent separately, with its reason |
| IDN-F07.R8 | Accept a consent decision only from the person's own session, or from a linked guardian where IDN-F09 asks for the guardian's consent. No other adult account, staff member or helper can answer for a person |
| IDN-F07.R9 | Let a person decline new terms: the account keeps sign-in, export, deletion, appeal, support and running paid obligations, and every other write waits for acceptance; for a teenager the guardian is asked and both are told the effect (GAP-452) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F07.A1 | Given `recruiter_discovery` is agreed and the person is in search, when it is withdrawn, then the next consent check refuses and the next candidate search omits the person | IDN-F07.T1 | integration |
| IDN-F07.A2 | Given a new material version, when it is published, then the purpose is paused and earlier entries are unchanged | IDN-F07.T2 | integration |
| IDN-F07.A3 | Given a consent prompt, when it is inspected, then no answer is preselected and both choices take one action | IDN-F07.T3 | UI |
| IDN-F07.A4 | Given a teen account, when consent to `analytics` is sent to the API, then it is refused | IDN-F07.T4 | API |
| IDN-F07.A5 | Given the event consumer was down for 1 hour, when it returns, then it applies the withdrawal before any other personal processing | IDN-F07.T5 | integration |
| IDN-F07.A6 | Given a consent request, when another adult account tries to answer it, then it is refused | IDN-F07.T6 | security |
| IDN-F07.A7 | Given new terms and a person with a running paid booking, when they decline, then the booking can be completed and export works, and new purchases are refused | IDN-F07.T7 | integration |

### IDN-F08 Data export, correction and account deletion

| Aspect | Specification |
| --- | --- |
| Objective | Let people take, correct and remove their data themselves, and be able to prove that it was done |
| Users | Everyone; privacy staff for exceptions |
| User story | IDN-F08.U1 As a member I want a full export so that I can use my history elsewhere.<br>IDN-F08.U2 As a member I want to correct a wrong record held by an employer so that I am judged on facts.<br>IDN-F08.U3 As a leaver I want my account deleted, with time to change my mind |
| Preconditions | Signed in with step-up. No post-recovery hold for export or deletion |
| Trigger | Privacy centre |
| Main flow | Export: 1. Choose all data or chosen areas.<br>2. The system collects from every domain.<br>3. A notice says that it is ready.<br>4. Download with step-up.<br>Deletion: 5. The system shows what goes, what stays and why, and duties to settle.<br>6. The person can export first, types DELETE and confirms with step-up.<br>7. The account is hidden, sessions end and the grace period starts.<br>8. After 14 days every domain erases and confirms.<br>9. A last message states completion and any kept records |
| Alternative flows | Correction of own fields: edited directly in the owning screen.<br>Correction of a record owned by an organization or issuer: a request goes to the owner, who answers within 30 days (config) with accept or refuse and a reason; the person can take it to TRS-F10.<br>Cancel deletion in the grace period: everything returns as it was.<br>Nominee: the person names someone and chooses whether they may ask for closing, export or both after death or incapacity. The nominee asks without an account through the public form (TRS-P61); two staff members check the proof before anything happens; the nominee gets no sign-in and no message text.<br>Objection to a use: handled as a request to TRS-F10 |
| Result (postconditions) | Request stored with a dated trail; file available or data erased; kept items listed |
| Rules (IDs) | IDN-B09, IDN-B14, IDN-B31, IDN-B32, IDN-B33, IDN-B44 |
| Input | Kind, areas, reason (optional), confirmation text, nominee contact |
| Output | ZIP with JSON and readable HTML, CSV for tables, original files; status page |
| Permissions | `identity.data_request.create` for the person; a guardian or the teen for a teen's account; no other adult for an adult (access control section 3.1); `identity.data_request.manage` for `staff_privacy` |
| Validation | One open export and one open deletion at a time. Confirmation text is exact |
| Errors (user-visible outcome) | Duty open: "You are the only owner of Acme Ltd. Choose a new owner or close it first." with the action.<br>A domain fails to export: the file names the missing part and a new try follows |
| Edge cases | Legal hold: held records stay, access is restricted, and the person is told unless the law forbids it. Active applications: the employer sees "Paused by the candidate" during the grace period, and they are withdrawn when it ends. Messages stay for the other people under "Former member". A new registration with the same contact after erasure is a new account. Erasure is applied again after any restore from a backup |
| Depends on | IDN-F07, PLT-F06; from R1, the staff work queue in TRS-F10 |
| Integrations (INT and event IDs) | INT-36, INT-40; produces IDN-V03, IDN-V04 |
| Screens / Data / API (IDs) | IDN-S15, IDN-S16, IDN-S24 / IDN-E11 / IDN-P53, IDN-P54, IDN-P55, IDN-P56, IDN-P57, IDN-P58, IDN-P59 |

| ID | The system must |
| --- | --- |
| IDN-F08.R1 | Prepare an export within 72 hours, keep it for 7 days, and give each download link a life of 15 minutes |
| IDN-F08.R2 | Leave out other people's private data, hidden reviewer names, security secrets and integrity detection rules, and say that they were left out |
| IDN-F08.R3 | Show before confirmation each category that is erased, made anonymous or kept, with the reason and the end date of what is kept |
| IDN-F08.R4 | Hide the account from search, profile pages and new contact within 10 seconds of the deletion request |
| IDN-F08.R5 | Restore the earlier state in full when deletion is cancelled during the grace period |
| IDN-F08.R6 | Track a confirmation from each domain, repeat the order daily while one is missing, and alert privacy staff 5 days after the erasure order |
| IDN-F08.R7 | Mark erasure complete only when every domain has confirmed, within 30 days after the person confirmed the request |
| IDN-F08.R8 | Refer a deletion blocked by an unsettled duty for 30 days to `staff_privacy` with the duty named. Within 5 working days (config) of the referral staff name the end date or approve erasure of everything the duty does not need, and the person sees the reason and end date |
| IDN-F08.R9 | Keep a record of the finished request without contact details for 24 months |
| IDN-F08.R10 | Pass a correction request to the record's owner within 1 hour and show the person the answer and its reason |
| IDN-F08.R11 | Store what each nominee may ask for (closing, export or both), accept the nominee's request without an account, act only after two staff members have checked the proof, refuse what was not allowed and offer what was, and give the nominee no sign-in and no message text (proof accepted: pending counsel confirmation) |
| IDN-F08.R12 | Offer pause: hide the profile, stop new messages and invitations and optional notices, keep everything, keep running obligations, and resume on the next confirmed request (GAP-505) |
| IDN-F08.R13 | At R0 handle deletion exceptions and referrals of IDN-F08.R8 through a support ticket to `staff_privacy`; the TRS-F10 queue extends this from R1 (GAP-518) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F08.A1 | Given data in every built domain, when a full export is made, then it holds one section per domain and opens without the platform | IDN-F08.T1 | integration |
| IDN-F08.A2 | Given a deletion on day 0, when the owner signs in on day 10 and keeps the account, then profile, memberships and applications are as before | IDN-F08.T2 | E2E |
| IDN-F08.A3 | Given one domain does not confirm, when 5 days have passed since IDN-V04, then the request is still `in_progress` and privacy staff are alerted | IDN-F08.T3 | integration |
| IDN-F08.A4 | Given a sole owner, when deletion is asked, then the state is `action_needed` and the grace period has not started | IDN-F08.T4 | API |
| IDN-F08.A5 | Given an export link from yesterday, when it is opened by someone else, then the file is not served | IDN-F08.T5 | security |
| IDN-F08.A6 | Given a legal hold on two messages, when erasure runs, then only those two messages remain and are restricted | IDN-F08.T6 | integration |
| IDN-F08.A7 | Given deletion was requested twice at the same time, when both run, then one request exists | IDN-F08.T7 | API |
| IDN-F08.A8 | Given a wrong job title held by an employer, when the person asks for a correction and the employer refuses, then the person sees the reason and a way to take it to privacy staff | IDN-F08.T8 | integration |
| IDN-F08.A9 | Given a nominee allowed only to close, when they ask for an export, then it is refused and closing is offered | IDN-F08.T9 | security |
| IDN-F08.A10 | Given a payout dispute open for 30 days, when staff approve partial erasure, then only the named payment records stay and the person sees the reason and end date | IDN-F08.T10 | integration |
| IDN-F08.A11 | Given an active account, when the person pauses it, then others cannot find or message it and resuming restores it | IDN-F08.T11 | E2E |
| IDN-F08.A12 | Given an R0 deletion blocked for 30 days, when the daily job runs, then a support ticket with the duty named reaches staff_privacy | IDN-F08.T12 | integration |

### IDN-F09 Guardian-linked accounts

> **Proposed, not approved:** GAP-442 adds teen confirmation and cancellation, and a "This isn't me" answer. See the [gap register](../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour). The requirements below are unchanged.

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
| Screens / Data / API (IDs) | IDN-S17, IDN-S18, IDN-S19, IDN-S20 / IDN-E01, IDN-E06, IDN-E10, IDN-E12 / IDN-P61, IDN-P62, IDN-P63, IDN-P64, IDN-P65, IDN-P66, IDN-P67, IDN-P68, IDN-P84 |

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

### IDN-F10 Enterprise sign-in and provisioning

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

## PRO Professional profile

PRO gives a person one place for professional facts and lets them decide, section by section, who sees them. Its value is that a fact is entered once and reused in applications, résumés and public pages without losing control of it. PRO stores what the person says. Whether a claim is true comes from CRD and SKL, and PRO only shows that status. PRO does not rank people, does not score profiles, and does not decide who a recruiter may contact.

### PRO business rules

| ID | Rule | Reason or source of the value |
| --- | --- | --- |
| PRO-B01 | Every account has one profile. It starts empty and private | INT-01 |
| PRO-B02 | Everything in a profile is a claim until CRD or SKL says otherwise. The status words are: Not verified, Check requested, Verified by (name, date), Changed since verification, Not confirmed. "Not confirmed" is visible to the person only | Truth is owned elsewhere |
| PRO-B03 | Changing a verified field (organization, title or degree, start or end date) removes the verified mark after a warning. Other fields do not affect it | INT-02 |
| PRO-B04 | A section is shown to one audience setting: public; signed-in people; connections; employers I apply to; connections and employers I apply to; only me. "Public" includes everybody. "Signed-in people" includes connections and employers | Two groups that do not contain each other need a combined choice |
| PRO-B05 | Sections start as "only me". Onboarding proposes a wider setting per section, and nothing widens until the person confirms | Nothing is public by accident |
| PRO-B06 | A single entry can be more private than its section, never more open | One predictable upper limit |
| PRO-B07 | Birth date, contact details, exact address, pay expectation, notice period, hidden employers and work restrictions are never available for "public" or "signed-in people" | Privacy class P3 and safety |
| PRO-B08 | An application freezes what the person chose to send. A later visibility change does not alter it, and the page says so | Snapshot rule |
| PRO-B09 | A narrower setting takes effect on the profile page with the next request and in search within 10 seconds, always. A wider one may take 5 minutes | INT-03 timing |
| PRO-B10 | Hidden employers are the organizations of all current experience entries, proposed automatically, plus any that the person adds. Hiding covers the organization, its declared parent and child organizations, and agencies while they act for it | People search discreetly |
| PRO-B11 | People acting in the context of a hidden employer do not see the person in candidate search, matching, counts or suggestions, nor any open-to-work sign. The page states the limits: a colleague can still see what is public, and an employer that is not on the platform cannot be recognised | Honest limits |
| PRO-B12 | Open to work is off by default. Its audience is "recruiters of verified organizations" or "signed-in people". It ends after 90 days (config) unless renewed, with a reminder 7 days before. The public page never shows it | Stale signals waste time; public signals reach the employer |
| PRO-B13 | Under 18, sections can be set only to "only me" or "connections", and the public page, open to work, recommendations and view records are not available | Shared age decision |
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

### PRO-F01 Guided onboarding

The first session must give something useful before it asks for much. The person says what they came for, and the next screens follow that. Every question can be skipped.

| Aspect | Specification |
| --- | --- |
| Objective | Turn a new account into a started profile and one useful action in a few minutes |
| Users | New users, and people who return to unfinished steps |
| User story | PRO-F01.U1 As a new member I want to say what I came for so that I see relevant next steps.<br>PRO-F01.U2 As a busy person I want to skip and return so that I am not blocked |
| Preconditions | Account `active` |
| Trigger | First arrival after registration without another destination, or "Finish setting up" |
| Main flow | 1. The person picks up to 2 intents: find work, learn, prove skills, hire, teach or mentor, explore.<br>2. They enter a display name and, if they like, a headline and city.<br>3. They choose to import a résumé, type the latest role or study, or skip.<br>4. They pick up to 10 skills or skip.<br>5. They see the proposed audience for each filled section and confirm or change it.<br>6. They land on a page that fits the first intent with one suggested action |
| Alternative flows | Arrived from a job, course or invitation: only the name is asked, then they return there; the rest waits on the home page.<br>Intent "hire": led to ORG-F01 or to accept an invitation.<br>Under 18: "find work" and "hire" are absent, and audiences are limited by PRO-B13 |
| Result (postconditions) | Steps stored; profile started; audiences confirmed or still "only me" |
| Rules (IDs) | PRO-B01, PRO-B05, PRO-B13, PRO-B24 |
| Input | Intents, name, headline, city, import file, first entry, skills, audiences |
| Output | Started profile, next action |
| Permissions | `profile.profile.update`, `profile.visibility.manage`; own profile |
| Validation | Name has 1 to 120 characters. At most 2 intents and 10 skills |
| Errors (user-visible outcome) | One step fails to save: the answer stays on the page with "Try again"; other steps are unaffected |
| Edge cases | The person closes the browser: the next visit continues at the first open step. Import is still reading: the flow goes on and a notice appears when it is ready. The account event has not arrived: the profile is created when first asked for |
| Depends on | PRO-F02 |
| Integrations (INT and event IDs) | INT-01; produces PRO-V01, PRO-V02; hands skills to SKL-F02 and a goal to CAR-F01 |
| Screens / Data / API (IDs) | PRO-S01 / PRO-E01, PRO-E07 / PRO-P03, PRO-P04, PRO-P02, PRO-P29 |

| ID | The system must |
| --- | --- |
| PRO-F01.R1 | Let the person skip every step and leave onboarding from every step |
| PRO-F01.R2 | Save each step on its own and resume at the first open step on any device |
| PRO-F01.R3 | Show no more than 6 steps, and only a name step when the person came from another task |
| PRO-F01.R4 | Send the person back to the task that brought them as soon as the needed step is done |
| PRO-F01.R5 | Change no audience until the person confirms the audience step |
| PRO-F01.R6 | Stop showing the reminder on the home page after the person dismisses it |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F01.A1 | Given a new adult with intent "find work", when all steps are done, then the profile holds the answers and one job action is offered | PRO-F01.T1 | E2E |
| PRO-F01.A2 | Given a new member who skips every step, when they finish, then the home page opens, the profile is private and no section is visible to others | PRO-F01.T2 | E2E |
| PRO-F01.A3 | Given a person who left at step 3 on a phone, when they sign in on a laptop, then step 3 opens with earlier answers kept | PRO-F01.T3 | integration |
| PRO-F01.A4 | Given a person who registered from a job page, when they enter a name, then the job page opens with the application ready to start | PRO-F01.T4 | E2E |
| PRO-F01.A5 | Given a teen account, when onboarding opens, then work and hiring intents and the audiences "public" and "signed-in people" are absent | PRO-F01.T5 | API |

### PRO-F02 Profile core and sections

| Aspect | Specification |
| --- | --- |
| Objective | Hold professional facts once, in a structure that applications, résumés and evidence can use |
| Users | All individuals |
| User story | PRO-F02.U1 As a professional I want to record jobs and degrees with dates so that others understand my path.<br>PRO-F02.U2 As a career returner I want to describe a break neutrally so that I need not hide it.<br>PRO-F02.U3 As a member I want suggested entries from finished work so that I do not retype |
| Preconditions | Account `active` |
| Trigger | Profile page, onboarding, import, or a suggestion |
| Main flow | 1. The person opens the profile and sees sections with status and audience.<br>2. They add or edit an entry.<br>3. The system checks dates and organization and saves.<br>4. The entry shows "Not verified" with an offer to ask for a check if the organization can answer.<br>5. The person sorts items inside a section and hides empty sections |
| Alternative flows | Organization not found: free text is kept and can be linked later.<br>Suggested entry: accept, edit then accept, or refuse.<br>Verified entry: a warning names the fields that would remove the mark.<br>Removal: undo for 10 seconds, then the entry is gone |
| Result (postconditions) | Entry stored with source and status; listeners told |
| Rules (IDs) | PRO-B01, PRO-B02, PRO-B03, PRO-B06, PRO-B24, PRO-B32 |
| Input | Display name, pronouns (optional), headline, summary, city, languages, education, experience, breaks, publications, achievements, volunteering, licences, links |
| Output | Structured profile |
| Permissions | `profile.profile.update` on the own profile |
| Validation | End not before start. Start not in the future, except a role that has been accepted. Headline up to 160, summary up to 2,600, description up to 4,000 characters. Up to 100 entries per section (config). Links pass the unsafe-link check |
| Errors (user-visible outcome) | "The end date is before the start date."<br>Section full: "You can keep 100 entries here. Remove one to add another." |
| Edge cases | Two jobs overlap: allowed. Only a year is known: month is optional. The organization is renamed, or has merged outside the platform (organization records are never merged here): the entry keeps the name the person knew and links to the current page. Two tabs edit one entry: conflict view. CRD answers after the entry was edited: "Changed since verification" |
| Depends on | IDN-F01 |
| Integrations (INT and event IDs) | INT-02, INT-12, INT-22, INT-45; produces PRO-V01, PRO-V03; consumes CRD-V01, CRD-V02, CRD-V03, CAM-V02, VEN-V01, PRJ-V02, SKL-V01, SKL-V02 |
| Screens / Data / API (IDs) | PRO-S02, PRO-S03 / PRO-E01, PRO-E02, PRO-E03, PRO-E04 / PRO-P01, PRO-P02, PRO-P05, PRO-P06, PRO-P07, PRO-P08, PRO-P09, PRO-P10, PRO-P11, PRO-P12, PRO-P13, PRO-P14, PRO-P50 |

| ID | The system must |
| --- | --- |
| PRO-F02.R1 | Store education, experience and items as separate entries with source, status, audience limit and order |
| PRO-F02.R2 | Accept dates by month and year, or by year alone, and mark a current role without an end |
| PRO-F02.R3 | Show the status words of PRO-B02 on every entry, using the last status received from CRD |
| PRO-F02.R4 | Warn before a verified field is changed, and remove the mark within 10 seconds after the save |
| PRO-F02.R5 | Offer a career break as an entry type with an optional reason that starts as "only me" |
| PRO-F02.R6 | Show suggested entries to the person only and add nothing until they accept |
| PRO-F02.R7 | Never ask for birth date, gender, marital status, religion, caste or identity numbers in a profile field |
| PRO-F02.R8 | Refuse a change made from an outdated copy and show both versions |
| PRO-F02.R9 | Keep the person's own spelling of an organization beside the linked organization |
| PRO-F02.R10 | Let the person add and remove a profile photo with its own audience, "only me" by default for people under 18, scanned before use, and shown publicly only when the audience is public (GAP-459) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F02.A1 | Given an experience form, when the end is before the start, then the save is refused and focus moves to the end date | PRO-F02.T1 | UI |
| PRO-F02.A2 | Given a verified job, when the title is changed and the warning confirmed, then the entry says "Changed since verification" | PRO-F02.T2 | integration |
| PRO-F02.A3 | Given a verified job, when only the description changes, then the mark stays | PRO-F02.T3 | unit |
| PRO-F02.A4 | Given a completed internship, when CAM-V02 arrives twice, then one suggestion exists and others cannot see it | PRO-F02.T4 | integration |
| PRO-F02.A5 | Given two tabs on one entry, when both save, then the second gets a conflict with both versions | PRO-F02.T5 | API |
| PRO-F02.A6 | Given another member, when they send a change to this person's entry, then the answer is 404 and nothing changes | PRO-F02.T6 | security |
| PRO-F02.A7 | Given the account was erased, when the profile is requested by ID or handle, then the answer is 404 and no entry remains in the store | PRO-F02.T7 | integration |
| PRO-F02.A8 | Given a profile photo with audience "only me", when another person opens the profile, then no photo is returned | PRO-F02.T8 | security |

### PRO-F03 Résumé import

| Aspect | Specification |
| --- | --- |
| Objective | Save typing without letting a parser write the person's history |
| Users | Job seekers |
| User story | PRO-F03.U1 As a job seeker I want to upload my résumé and check what was found so that my profile is right.<br>PRO-F03.U2 As a member of another network I want to use the data export I downloaded there so that I need not retype |
| Preconditions | Account `active`; adult or teen |
| Trigger | "Import" in onboarding, profile or résumé library |
| Main flow | 1. The person picks a file they own.<br>2. The file passes the safety scan.<br>3. Rule-based reading finds sections and dates.<br>4. The review shows each item beside the source text, marked "Clear" or "Please check".<br>5. The person accepts, edits or skips each one.<br>6. Items that match existing entries are shown side by side with "Keep mine", "Use new" or "Keep both".<br>7. The person saves; only the accepted items are written |
| Alternative flows | Nothing readable: the file can still be kept as an uploaded résumé, and typing is offered.<br>AI reading from R2, only with `ai_assistance`, for files that rules cannot read well; the review is the same.<br>Leave and return: decisions are kept for 30 days |
| Result (postconditions) | New entries with source `import`; file deleted by PRO-B17 |
| Rules (IDs) | PRO-B14, PRO-B15, PRO-B16, PRO-B17, PRO-B21 |
| Input | PDF, DOCX, RTF, TXT up to 10 MB and 20 pages, or a ZIP or CSV export up to 50 MB |
| Output | List of found items with source position and certainty; summary of what was added and skipped |
| Permissions | `profile.resume.manage` on own data |
| Validation | File type is checked by content, not by name. A ZIP is limited to 1,000 files and 200 MB unpacked |
| Errors (user-visible outcome) | Password-protected: "Remove the password and upload again."<br>Scan failed: "This file could not be checked, so it was not opened."<br>Unsafe: "This file is not safe and was deleted." |
| Edge cases | Image-only PDF: from the release that adds text recognition, it is tried and every item is marked "Please check"; at R1 see PRO-F03.R9. Two-column layout: order may be wrong, so source text is shown. Hindi or mixed text: supported for reading; unknown languages keep the raw text. File holds other people's contacts (referees): skipped. Import started twice: the second waits |
| Depends on | PRO-F02, PLT-F06; PLT-F07 for the AI option |
| Integrations (INT and event IDs) | INT-42; consumes PLT-V01; produces PRO-V01, PRO-V03 |
| Screens / Data / API (IDs) | PRO-S04, PRO-S05 / PRO-E11 / PRO-P15, PRO-P16, PRO-P17, PRO-P18, PRO-P19 |

| ID | The system must |
| --- | --- |
| PRO-F03.R1 | Write nothing to the profile before the person saves the review |
| PRO-F03.R2 | Show for each item the source text it came from and a "Clear" or "Please check" mark |
| PRO-F03.R3 | Find likely duplicates by organization, title or degree, and overlapping dates, and never merge them without a choice |
| PRO-F03.R4 | Skip the data named in PRO-B16 and list the kinds that were skipped |
| PRO-F03.R5 | Read a file of up to 5 pages within 30 seconds for 95 of 100 files, as a target to be measured, and let the person leave the page meanwhile |
| PRO-F03.R6 | Delete the file and the read text at the times in PRO-B17, also when the import failed |
| PRO-F03.R7 | Save all accepted items or none, and make a repeated save add nothing twice |
| PRO-F03.R8 | Treat text inside a file as data and never as an instruction, including for AI reading |
| PRO-F03.R9 | At R1 import text PDF and DOCX files only; archive exports and text recognition of images come in a later release (GAP-529) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F03.A1 | Given a résumé with 3 jobs, when one is edited, one accepted and one skipped, then the profile gains exactly 2 entries as shown in the review | PRO-F03.T1 | E2E |
| PRO-F03.A2 | Given an existing job with the same employer and dates, when the file is imported, then the person is asked and nothing is merged alone | PRO-F03.T2 | integration |
| PRO-F03.A3 | Given a file with birth date and marital status, when it is read, then neither is in the found items, and the review says that they were skipped | PRO-F03.T3 | integration |
| PRO-F03.A4 | Given a ZIP that unpacks to more than 200 MB, when it is uploaded, then it is refused and deleted | PRO-F03.T4 | security |
| PRO-F03.A5 | Given the save is sent twice with the same key, when both run, then each item exists once | PRO-F03.T5 | API |
| PRO-F03.A6 | Given an import finished 25 hours ago, when storage is checked, then file and read text are gone | PRO-F03.T6 | integration |
| PRO-F03.A7 | Given an image-only PDF at R1, when the person imports it, then they are told it cannot be read and can type or keep the file | PRO-F03.T7 | integration |

### PRO-F04 Résumé builder and variants

| Aspect | Specification |
| --- | --- |
| Objective | Make a fitting résumé for each kind of role from one set of facts, and know which version went where |
| Users | Job seekers |
| User story | PRO-F04.U1 As a job seeker I want a variant for each kind of role so that I show what matters.<br>PRO-F04.U2 As an applicant I want to see the exact version I sent so that I can prepare for the interview |
| Preconditions | Account `active` |
| Trigger | Résumé library, or "Choose résumé" in an application |
| Main flow | 1. The person starts from the profile, from another résumé, or empty.<br>2. They choose sections and entries and their order.<br>3. They write a summary and, where useful, a résumé-only wording for an entry.<br>4. The preview shows pages, length and accessibility hints.<br>5. "Save version" makes a final version.<br>6. They download it or attach it to an application |
| Alternative flows | A profile fact changed: the résumé says "Your profile changed" and offers each update; nothing changes by itself.<br>Job in mind: the editor lists which stated requirements the résumé shows, and never gives a score.<br>AI help from R2: reworded text beside the old, accepted piece by piece.<br>Uploaded file as résumé: kept as it is, without structure |
| Result (postconditions) | Final version stored; use in applications listed |
| Rules (IDs) | PRO-B18, PRO-B19, PRO-B20, PRO-B21 |
| Input | Name for the résumé, template, chosen entries, wording, language, paper size |
| Output | PDF (tagged for screen readers), DOCX, plain text |
| Permissions | `profile.resume.manage` on own résumés |
| Validation | Résumé name 1 to 80 characters. At most 10 pages. At least one contact method or the platform link |
| Errors (user-visible outcome) | Limit reached: "You have {limit} résumés. Archive one first."<br>File could not be made: the version stays, "Try again" |
| Edge cases | Deleting a résumé that was sent: it is archived; the employer keeps the version sent. An experience entry is removed from the profile: finished versions keep it. A credential is revoked: finished versions keep their text, the online check shows the revocation, and the person is told which versions name it. Names in Hindi and English on one page use fonts that hold both |
| Depends on | PRO-F02 |
| Integrations (INT and event IDs) | INT-42; the version is frozen by JOB in INT-19; consumes SKL-V02, CRD-V02 |
| Screens / Data / API (IDs) | PRO-S06, PRO-S07 / PRO-E05, PRO-E06 / PRO-P20, PRO-P21, PRO-P22, PRO-P23, PRO-P24, PRO-P25, PRO-P26, PRO-P27 |

| ID | The system must |
| --- | --- |
| PRO-F04.R1 | Build a résumé from chosen profile entries without changing the profile |
| PRO-F04.R2 | Mark résumé-only wording and never copy it to the profile unasked |
| PRO-F04.R3 | Make each finished version unchangeable, with a number, a date and the list of source entry versions |
| PRO-F04.R4 | List for each version the applications that used it |
| PRO-F04.R5 | Show profile changes since the last version and apply only those the person picks |
| PRO-F04.R6 | Make PDF files with tags, reading order and selectable text, and a DOCX and plain-text form of the same content |
| PRO-F04.R7 | Reject an AI draft that contains a number, date, organization or skill not found in the source, before the person sees it |
| PRO-F04.R8 | Save drafts 2 seconds after typing stops |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F04.A1 | Given a profile with 4 jobs, when a résumé with 2 is finished, then the file shows 2 and the profile still has 4 | PRO-F04.T1 | E2E |
| PRO-F04.A2 | Given a finished version, when a change is sent to it, then the answer is 409 `state_conflict` | PRO-F04.T2 | API |
| PRO-F04.A3 | Given a version used in an application, when the résumé is deleted, then it is archived and the application still opens the version | PRO-F04.T3 | integration |
| PRO-F04.A4 | Given an AI draft with an invented percentage, when it is checked, then it is not shown and the person sees "No good suggestion this time" | PRO-F04.T4 | integration |
| PRO-F04.A5 | Given a made PDF, when an accessibility checker and a screen reader read it, then headings, lists and order are right | PRO-F04.T5 | accessibility |
| PRO-F04.A6 | Given another member's résumé ID, when it is requested, then the answer is 404 | PRO-F04.T6 | security |
| PRO-F04.A7 | Given a free account with 3 résumés, when a fourth is created, then the answer is 422 PRO-B20; with Plus the 20th is accepted and the 21st refused. | PRO-F04.T7 | API |

### PRO-F05 Visibility and audience controls

People think in terms of readers, not of flags. The control therefore names readers, and "View as" shows the true result, made by the same access check that serves real visitors.

| Aspect | Specification |
| --- | --- |
| Objective | Let the person predict exactly who sees what |
| Users | All individuals |
| User story | PRO-F05.U1 As a member I want a separate audience for each section so that I share work but not contact details.<br>PRO-F05.U2 As an employee I want my employer kept out so that I can look for work safely.<br>PRO-F05.U3 As a careful person I want to see my profile as others do so that I need not guess |
| Preconditions | Account `active` |
| Trigger | Audience button on a section, the visibility page, or the onboarding step |
| Main flow | 1. The person opens the visibility page and sees all sections with their audience.<br>2. They change an audience.<br>3. If it becomes wider, the page says who gains access.<br>4. They check with "View as": public, signed-in person, connection, employer I applied to, hidden employer.<br>5. The change is saved and applied |
| Alternative flows | One entry more private than its section.<br>"Hide everything": all sections to "only me", page unpublished and open-to-work off, in one step with undo.<br>Before R3 there are no connections, so audiences with "connections" are not offered |
| Result (postconditions) | Rules stored; search and read copies updated |
| Rules (IDs) | PRO-B04, PRO-B05, PRO-B06, PRO-B07, PRO-B08, PRO-B09, PRO-B10, PRO-B11, PRO-B13 |
| Input | Section or entry, audience, hidden organizations |
| Output | Current rules, preview |
| Permissions | `profile.visibility.manage` on own profile |
| Validation | Audience allowed for the section, age and release |
| Errors (user-visible outcome) | Not allowed: the choice is shown as unavailable with the reason, for example "Contact details can't be public" |
| Edge cases | A blocked person sees "not found", whatever the audience. Recruiter connected to the person: sees the wider of the two audiences, unless acting for a hidden employer. Application withdrawn: the employer keeps the snapshot by its retention rule but no longer counts as "employer I apply to" for the live profile. A search engine may keep an old copy for some days; the page says so |
| Depends on | PRO-F02, IDN-F07 |
| Integrations (INT and event IDs) | INT-03, INT-34; produces PRO-V02; consumes IDN-V02, IDN-V03, IDN-V05 |
| Screens / Data / API (IDs) | PRO-S08, PRO-S09 / PRO-E07 / PRO-P28, PRO-P29, PRO-P30 |

| ID | The system must |
| --- | --- |
| PRO-F05.R1 | Apply one audience to each section and an optional, narrower one to each entry |
| PRO-F05.R2 | Use the same access check for profile pages, search, exports, recruiter views, suggestions and "View as" |
| PRO-F05.R3 | Refuse "public" and "signed-in people" for the fields in PRO-B07, also through the API |
| PRO-F05.R4 | Apply a narrower audience to the next request for the page, and pass it to search under INT-03 |
| PRO-F05.R5 | State who gains access before a wider audience is saved |
| PRO-F05.R6 | Treat a reader as "employer I apply to" only while they act for an organization with an open application of this person and hold access to that application |
| PRO-F05.R7 | Give no hint in counts, filters or messages that a hidden section exists to a reader who may not see it |
| PRO-F05.R8 | Do all three changes of "Hide everything" in one transaction and offer undo for 10 seconds |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F05.A1 | Given education set to "signed-in people", when a visitor opens the page, then education is absent and nothing says that it is hidden | PRO-F05.T1 | security |
| PRO-F05.A2 | Given a section set to "employers I apply to", when a recruiter of an applied employer opens it, then it is shown, and a recruiter of another employer does not see it | PRO-F05.T2 | integration |
| PRO-F05.A3 | Given a public section, when it is set to "only me", then the next request omits it, and search omits it within the INT-03 time | PRO-F05.T3 | integration |
| PRO-F05.A4 | Given each audience, when "View as" and a real reader of that kind are compared, then both show the same fields | PRO-F05.T4 | integration |
| PRO-F05.A5 | Given a request that sets contact details to "public", when it is sent to the API, then the answer is 422 with rule PRO-B07 | PRO-F05.T5 | API |
| PRO-F05.A6 | Given two devices that change different sections at once, when both save, then both changes are kept or one gets a conflict, and no section becomes wider than chosen | PRO-F05.T6 | integration |

### PRO-F06 Public profile page

| Aspect | Specification |
| --- | --- |
| Objective | Give people one address to share that shows only what they published |
| Users | All adult individuals; visitors |
| User story | PRO-F06.U1 As a professional I want a short address so that I can put it on a card or résumé.<br>PRO-F06.U2 As a visitor I want to see what is checked and what is only stated so that I can judge |
| Preconditions | Adult account `active`; at least a display name |
| Trigger | "Publish page" |
| Main flow | 1. The person picks a handle.<br>2. They see the page as a visitor would.<br>3. They publish and choose separately if search engines may list it.<br>4. Visitors open the address and see public sections with their status words |
| Alternative flows | Signed-in readers see the same address with the sections their audience allows, plus actions such as connect or message where contact rules allow.<br>Unpublish: the address answers "not found" at once.<br>Handle change: the old address redirects |
| Result (postconditions) | Page reachable; listing choice sent to search engines by page headers and the site map |
| Rules (IDs) | PRO-B04, PRO-B07, PRO-B09, PRO-B13, PRO-B22, PRO-B23 |
| Input | Handle, publish choice, listing choice, which sections |
| Output | Page, link, QR code, link preview with name and headline only |
| Permissions | `profile.public_page.publish`; reading needs none |
| Validation | Handle form, reserved words, uniqueness. At least one section is public |
| Errors (user-visible outcome) | Handle taken: "That name is taken" with 3 free suggestions.<br>Reserved: "This name can't be used" |
| Edge cases | A handle that looks like another person or a brand: allowed unless reserved, and it can be reported. Account restricted or deleted: "not found". A revoked credential disappears from the page after CRD-V02. Mass reading by robots: limits by network address, and names lists are never offered |
| Depends on | PRO-F05 |
| Integrations (INT and event IDs) | INT-03, INT-12, INT-13, INT-35; produces PRO-V02; consumes TRS-V01, TRS-V02 |
| Screens / Data / API (IDs) | PRO-S10, PRO-S11 / PRO-E01, PRO-E07 / PRO-P31, PRO-P32, PRO-P33, PRO-P34 |

| ID | The system must |
| --- | --- |
| PRO-F06.R1 | Serve at `/people/{handle}` only sections and entries whose audience is "public" to visitors who are not signed in |
| PRO-F06.R2 | Tell search engines not to list the page unless the person allowed it, and remove it from the site map when that changes |
| PRO-F06.R3 | Answer an unknown, unpublished, restricted and erased profile alike with 404 |
| PRO-F06.R4 | Redirect an old handle for 12 months and give it to nobody else in that time |
| PRO-F06.R5 | Show the checked or not-checked status in words beside each claim |
| PRO-F06.R6 | Show the main content without scripts and within 2.5 seconds on a mid-range phone with a slow 4G connection at the 75th percentile, as a target to be measured |
| PRO-F06.R7 | Offer "Report this profile" to every visitor |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F06.A1 | Given a page with public experience and private education, when a visitor opens it and reads its source, then no education data is present | PRO-F06.T1 | security |
| PRO-F06.A2 | Given listing is not allowed, when the page is fetched, then it carries the "do not list" instruction and is not in the site map | PRO-F06.T2 | integration |
| PRO-F06.A3 | Given two people ask for one handle at the same time, when both save, then one gets it and the other sees "taken" | PRO-F06.T3 | API |
| PRO-F06.A4 | Given a handle changed yesterday, when the old address is opened, then it redirects to the new one | PRO-F06.T4 | integration |
| PRO-F06.A5 | Given a published page, when it is unpublished, then the next visit answers 404 | PRO-F06.T5 | E2E |
| PRO-F06.A6 | Given a teen account, when publishing is sent to the API, then it is refused with `account_restricted` | PRO-F06.T6 | API |

### PRO-F07 Open-to-work and work preferences

| Aspect | Specification |
| --- | --- |
| Objective | Let job seekers say what they want, and to whom, without telling their employer |
| Users | Job seekers |
| User story | PRO-F07.U1 As a job seeker I want to state pay, place and notice so that I get fitting offers.<br>PRO-F07.U2 As an employee I want to be open to recruiters but not to my company so that my job is safe |
| Preconditions | Adult account `active` |
| Trigger | Work preferences page, job search, or an accepted offer (to switch off) |
| Main flow | 1. The person enters roles, employment types, work modes, places, pay, notice and earliest start.<br>2. They turn on "Open to work" and pick the audience.<br>3. The page proposes current employers as hidden and lets them add more.<br>4. For the audience "recruiters", consent `recruiter_discovery` is asked with its effect.<br>5. The page shows what a recruiter sees and what a hidden employer sees |
| Alternative flows | Preferences without open to work: used only for the person's own search and alerts.<br>Reminder after 83 days: keep, change or stop.<br>Consent withdrawn: open to work turns off by itself.<br>New current job added: its employer is proposed as hidden and open-to-work is paused for that employer until the person answers |
| Result (postconditions) | Preferences stored; discovery state sent |
| Rules (IDs) | PRO-B07, PRO-B10, PRO-B11, PRO-B12, PRO-B13 |
| Input | See field table of PRO-S12 |
| Output | Preference record, preview |
| Permissions | `profile.open_to_work.manage`, `profile.profile.update` on own record |
| Validation | Pay is positive with currency and period. Up to 5 roles and 10 places. Notice 0 to 365 days |
| Errors (user-visible outcome) | Consent missing: "Recruiters can only find you if you agree. You can still search and apply." |
| Edge cases | Pay expectation is shown to recruiters only if the person allows it for that audience; otherwise it only compares with posts for the person. Current employer is free text: the person is told that it can't be recognised and is asked to link it. The person works at an agency: the agency is hidden for all its clients' searches. An application to a hidden employer is allowed after a clear question |
| Depends on | PRO-F05 |
| Integrations (INT and event IDs) | INT-03, INT-17, INT-37; produces PRO-V04, PRO-V02; consumes IDN-V05, REC-V04 |
| Screens / Data / API (IDs) | PRO-S12 / PRO-E08 / PRO-P35, PRO-P36, PRO-P37 |

| ID | The system must |
| --- | --- |
| PRO-F07.R1 | Keep open to work off until the person turns it on and, for recruiters, has agreed to `recruiter_discovery` |
| PRO-F07.R2 | Propose every linked current employer as hidden, already selected, before open to work can be turned on |
| PRO-F07.R3 | Leave the person out of candidate search, matches, counts, suggestions and saved searches for hidden employers, their declared group, and agencies acting for them |
| PRO-F07.R4 | Never show the open-to-work sign on the public page or in link previews |
| PRO-F07.R5 | State the two limits in PRO-B11 beside the hiding control |
| PRO-F07.R6 | Turn open to work off after 90 days without renewal, after a reminder 7 days before |
| PRO-F07.R7 | Show the pay expectation to recruiters only when the separate choice for it is on |
| PRO-F07.R8 | Turn open to work off in the same step when `recruiter_discovery` is withdrawn |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F07.A1 | Given a hidden employer, when its recruiter searches with filters that fit the person, then results, counts and saved-search alerts omit the person | PRO-F07.T1 | security |
| PRO-F07.A2 | Given an agency recruiter acting for the hidden employer, when they search for that client, then the person is omitted; for another client the person appears | PRO-F07.T2 | integration |
| PRO-F07.A3 | Given open to work turned on 90 days ago without renewal, when the daily job runs, then it is `expired` and recruiter search omits the person | PRO-F07.T3 | integration |
| PRO-F07.A4 | Given pay is not shared, when a recruiter opens the profile, then no pay field or hint is present | PRO-F07.T4 | API |
| PRO-F07.A5 | Given consent is refused, when open to work for recruiters is saved, then it is refused with `consent_missing` and preferences stay | PRO-F07.T5 | API |
| PRO-F07.A6 | Given a new current job at a linked company, when it is saved, then recruiters of that company cannot find the person even before the question is answered | PRO-F07.T6 | integration |

### PRO-F08 Recommendations and references

| Aspect | Specification |
| --- | --- |
| Objective | Add a human voice with a known relationship, without letting praise pass as proof |
| Users | Professionals |
| User story | PRO-F08.U1 As a professional I want a former manager to describe our work so that readers get context.<br>PRO-F08.U2 As a writer I want to withdraw my words so that they never mislead.<br>PRO-F08.U3 As a candidate I want to share a reference with one employer only |
| Preconditions | Both are adults, connected, and not blocked by each other |
| Trigger | "Ask for a recommendation" or "Recommend" on a profile |
| Main flow | 1. The person asks one connection and names the relationship, period and an optional topic.<br>2. The writer confirms or corrects the relationship and writes.<br>3. The person reads it and shows it, hides it, or asks once for a correction.<br>4. Shown text appears with writer, relationship and period |
| Alternative flows | Unasked recommendation: same review by the person.<br>Reference: the writer agrees to "reference" use; the person shares it with one application; the employer sees it there only.<br>Withdrawal by the writer removes it everywhere, including references not yet opened; employers who opened it see "Withdrawn" |
| Result (postconditions) | Recommendation in a clear state; both told |
| Rules (IDs) | PRO-B13, PRO-B25, PRO-B26, PRO-B27 |
| Input | Relationship, period, organization, text, use |
| Output | Shown recommendation, or shared reference |
| Permissions | `profile.recommendation.create` for the writer; the person decides on display |
| Validation | Text 50 to 3,000 characters. One recommendation per writer, person and relationship. At most 10 open requests (config) |
| Errors (user-visible outcome) | Not connected: "You can ask people you are connected with."<br>Existing one: "Edit the recommendation you already wrote" |
| Edge cases | Writer's account is erased: the text is removed, because it is theirs. Connection ends later: the text stays, both can still remove it. Paid or traded praise is reported to TRS. Writer edits a shown text: it goes back to the person for approval |
| Depends on | SOC-F01, PRO-F02 |
| Integrations (INT and event IDs) | INT-35, INT-40; produces PRO-V01; consumes SOC-V03, TRS-V01, IDN-V04 |
| Screens / Data / API (IDs) | PRO-S13, PRO-S14 / PRO-E09 / PRO-P38, PRO-P39, PRO-P40, PRO-P41, PRO-P42, PRO-P43 |

| ID | The system must |
| --- | --- |
| PRO-F08.R1 | Accept a recommendation only between connected adults with a stated relationship and period |
| PRO-F08.R2 | Show nothing until the person agrees, and offer the person no way to change the words |
| PRO-F08.R3 | Remove a withdrawn text from the profile with the next request and from search under INT-03 |
| PRO-F08.R4 | Label recommendations given both ways within 90 days |
| PRO-F08.R5 | Show a reference only inside the application it was shared with, and log each opening for the person |
| PRO-F08.R6 | Never create evidence or change a skill level from a recommendation |
| PRO-F08.R7 | Let the person revoke a shared reference and cancel an open request; the employer loses access to a revoked reference at its next read (GAP-456) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F08.A1 | Given a submitted text, when the person has not decided, then no other reader can see it | PRO-F08.T1 | API |
| PRO-F08.A2 | Given a shown text, when the writer withdraws it, then the next page view omits it and the person is told | PRO-F08.T2 | E2E |
| PRO-F08.A3 | Given a reference shared with application A, when a recruiter of employer B opens the profile, then no sign of it exists | PRO-F08.T3 | security |
| PRO-F08.A4 | Given two members recommend each other 10 days apart, when either is shown, then the label "Recommended each other" is present | PRO-F08.T4 | integration |
| PRO-F08.A5 | Given a writer who submits twice in two tabs, when both run, then one recommendation exists | PRO-F08.T5 | API |
| PRO-F08.A6 | Given a reference shared with an application, when the person revokes it, then the employer's next read does not return it | PRO-F08.T6 | security |

### PRO-F09 Profile analytics

| Aspect | Specification |
| --- | --- |
| Objective | Show useful interest in a profile without exposing visitors |
| Users | Professionals |
| User story | PRO-F09.U1 As a professional I want to know what kind of visitors open my profile so that I can improve it.<br>PRO-F09.U2 As a visitor I want to look without leaving my name so that I can research freely |
| Preconditions | Profile `published`, or visible to signed-in people |
| Trigger | Analytics page; the setting "How I appear to others" |
| Main flow | 1. The person sees total visits, trend and sources for 7, 30 or 90 days.<br>2. A list shows visitors as each chose to appear.<br>3. "What was opened" shows sections and projects.<br>4. Definitions and limits are beside each figure |
| Alternative flows | The person visits others privately: only totals are shown, with the reason.<br>Fewer than 10 visitors: groups are not shown |
| Result (postconditions) | None; reading only. Changing the setting affects future visits |
| Rules (IDs) | PRO-B13, PRO-B28, PRO-B29, PRO-B30 |
| Input | Period, appearance setting |
| Output | Figures and visitor list |
| Permissions | `profile.analytics.read` on the own profile |
| Validation | Period is one of the offered ones |
| Errors (user-visible outcome) | Figures late: "Updated up to 09:00 today" |
| Edge cases | Own visits, robots and staff do not count. Repeated visits by one person on one day count once. Visitor becomes private later: named past visits turn anonymous. Visitor's account erased: becomes anonymous. Visits by recruiters in hidden organizations: shown as "Someone from an organization you hid", so that the person knows |
| Depends on | PRO-F06, PLT-F09 |
| Integrations (INT and event IDs) | Consumes IDN-V04, IDN-V05 |
| Screens / Data / API (IDs) | PRO-S15 / PRO-E10 / PRO-P44, PRO-P45 |

| ID | The system must |
| --- | --- |
| PRO-F09.R1 | Record a visitor's identity only when their setting allows it, and by default show type of person, not name |
| PRO-F09.R2 | Show an organization's name only when it has at least 10 members |
| PRO-F09.R3 | Show only totals to a person whose own visits are private |
| PRO-F09.R4 | Turn earlier named visits anonymous within 24 hours after a visitor changes to private or is erased |
| PRO-F09.R5 | Leave out groups with fewer than 10 visitors and say that they were left out |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F09.A1 | Given a visitor with setting "private", when they open the profile, then the total rises by one and no record names them | PRO-F09.T1 | integration |
| PRO-F09.A2 | Given a recruiter from a 6-person company, when they visit, then the entry shows type and size group, not the name | PRO-F09.T2 | API |
| PRO-F09.A3 | Given 7 visitors in the period, when groups are requested, then none is shown and the reason is given | PRO-F09.T3 | unit |
| PRO-F09.A4 | Given a teen visits, when records are checked, then no visit exists | PRO-F09.T4 | integration |

### PRO-F10 Multilingual profile

| Aspect | Specification |
| --- | --- |
| Objective | Let readers in several languages understand one profile, without several sets of facts |
| Users | International and regional-language users |
| User story | PRO-F10.U1 As a Hindi speaker I want my summary in Hindi and English so that both readers understand it.<br>PRO-F10.U2 As a reader I want to know if a text was translated by a machine so that I read it with care |
| Preconditions | Profile with a main language |
| Trigger | "Add a language" |
| Main flow | 1. The person picks a language.<br>2. The editor shows main text and translation side by side.<br>3. They write, or ask for a machine draft and check it.<br>4. They publish the language.<br>5. Readers see the version that fits their language and can switch |
| Alternative flows | Main text changed: affected translations are marked "Out of date" and still shown.<br>Remove a language: its texts are deleted; facts stay |
| Result (postconditions) | Translation stored per field with state |
| Rules (IDs) | PRO-B21, PRO-B31 |
| Input | Language, texts |
| Output | Profile in the reader's language |
| Permissions | `profile.profile.update`; `ai_assistance` consent for drafts |
| Validation | Up to 5 languages (config). Same length limits as the main text |
| Errors (user-visible outcome) | Draft not available: "Write it yourself or try later" |
| Edge cases | Right-to-left languages show mixed text in the right order. Name in another script is an own field, not a translation. Audience rules follow the section for all languages |
| Depends on | PRO-F02, PLT-F12 |
| Integrations (INT and event IDs) | INT-41, INT-42; produces PRO-V01 |
| Screens / Data / API (IDs) | PRO-S10, PRO-S16 / PRO-E01, PRO-E02, PRO-E03, PRO-E04 / PRO-P46, PRO-P47, PRO-P48, PRO-P49 |

| ID | The system must |
| --- | --- |
| PRO-F10.R1 | Keep facts once and store translations only for text fields |
| PRO-F10.R2 | Label machine drafts until the person confirms them, and show no unconfirmed draft to others |
| PRO-F10.R3 | Fall back to the main language field by field with a language label |
| PRO-F10.R4 | Mark a translation "Out of date" when its main text changes |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F10.A1 | Given a Hindi summary and an English-only job text, when a Hindi reader opens the page, then the summary is Hindi and the job text is English with a label | PRO-F10.T1 | E2E |
| PRO-F10.A2 | Given an unconfirmed machine draft, when another person opens the page in that language, then the main language is shown | PRO-F10.T2 | API |
| PRO-F10.A3 | Given a section set to "only me", when a translation of it is published, then nobody else sees either text | PRO-F10.T3 | security |

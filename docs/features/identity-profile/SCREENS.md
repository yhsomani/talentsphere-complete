# Screens: identity and profile

Screens of IDN and PRO. Layout templates, default states, form rules, accessibility and analytics defaults are in the [screen specifications](../../03-experience/SCREEN_SPECIFICATIONS.md); addresses follow the [information architecture](../../03-experience/INFORMATION_ARCHITECTURE.md). PAT codes are patterns in the [UX specification](../../03-experience/UX_SPECIFICATION.md), CMP codes components in the [design system](../../03-experience/DESIGN_SYSTEM.md). Entries state only what is particular: a missing row for validation, small screen, accessibility or analytics means that the template's and shared rules apply and nothing is added. A field table is always the validation rule. A dash in the error column of a field with a length limit means "Use at most … characters" with the limit. "Access" is persona and permission, "Components" is sections and components, "Data" and "Actions" name entities and API operations, and "States" covers loading, empty, error and success.

## IDN screens

```mermaid
flowchart TD
  S01["IDN-S01 Join"] --> S02["IDN-S02 Confirm contact"]
  S02 -->|"18 or over"| W["PRO-S01 Welcome"]
  S02 -->|"13 to 17"| S19["IDN-S19 Waiting for guardian"]
  S03["IDN-S03 Sign in"] --> S04["IDN-S04 Second step"]
  S03 --> S05["IDN-S05 Recover"]
  S03 --> S23["IDN-S23 Organization sign-in"]
  S03 --> S24["IDN-S24 Account status"]
  S04 --> H["Home"]
  H --> S06["IDN-S06 Security"]
  S06 --> S07["IDN-S07 Sessions and activity"]
  S06 --> S08["IDN-S08 Join two accounts"]
  H --> S09["IDN-S09 Contexts and capabilities"]
  H --> S14["IDN-S14 Privacy centre"]
  S14 --> S15["IDN-S15 My data"]
  S15 --> S16["IDN-S16 Delete account"]
  S16 --> S24
  M["Organization members"] --> S10["IDN-S10 Roles"]
  S10 --> S11["IDN-S11 Role editor"]
  M --> S12["IDN-S12 Member access"]
  M --> S13["IDN-S13 Delegate my work"]
  OS["Organization settings"] --> S21["IDN-S21 Enterprise sign-in"]
  S21 --> S22["IDN-S22 User sync"]
  G["Invitation message"] --> S17["IDN-S17 Guardian consent"]
  S17 --> S18["IDN-S18 Guardian home"]
  S19 -->|"consent given"| W
  B["18th birthday"] --> S20["IDN-S20 Now you are 18"]
  NT["New terms"] --> S25["IDN-S25 New terms"]
```

### IDN-S01 Join

| Aspect | Specification |
|---|---|
| Route | `/join` |
| Purpose | Start one account after the age and country check |
| Access | Visitor; a signed-in person is sent home |
| From / to | [any] Join, an action that needs an account, ORG-S04, IDN-S17 / IDN-S02, IDN-S03; [external] a consumer sign-in provider and back (integration specification §7.2; none at R0, IDN-F02.R1) |
| Layout | LT-FOCUS, two steps: "About you", "How to reach you" |
| Components | CMP-16 step line, CMP-10 date, CMP-06 country, provider buttons CMP-01 (none at R0, IDN-F02.R1), CMP-04, CMP-07 terms, invitation banner CMP-23 |
| Data | IDN-E01, IDN-E02, IDN-E10 |
| Actions | Continue: IDN-P01, IDN-P02. Provider (not at R0, IDN-F02.R1): IDN-P07, IDN-P08. Enterprise address: IDN-P76 |
| Validation | The page never says which age is accepted |
| States | Refusal page: "You can't create an account right now." with links to the age policy and public pages; no retry button. Country closed: "TalentSphere is not open in your country yet." |
| Small screen | Date as three number fields; provider buttons under the contact field |
| Accessibility extras | Birth date accepts typed text; no picker is needed. The refusal takes focus |
| Analytics events | None before consent; counts per step come from the server without a person |
| Features | IDN-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S01.birth_date | Date of birth | Date | Yes | Empty | Real past date, at most 120 years ago | Enter your date of birth, for example 14 03 1999 | Not editable after step 1 |
| IDN-S01.country | Where do you live? | Country select | Yes | From the browser's region, to be confirmed | Listed country | Choose your country | — |
| IDN-S01.region | State or region | Select | If the country needs it | Empty | Listed region | Choose your state | Hidden otherwise |
| IDN-S01.account_name | Your name | Text | Yes | From the provider, if any | 1–120 | Enter your name | Hint: "As you want us to address you" |
| IDN-S01.contact | Email or mobile number | Email or phone | Yes, unless a provider gives it | Invitation address | Shared types | Enter an email like name@example.com, or a mobile number with country | — |
| IDN-S01.language | Language | Select | Yes | Browser language if offered | Offered language | Choose a language | English and Hindi first |
| IDN-S01.terms_accepted | I accept the terms | Checkbox | Yes | Unticked | Ticked | Accept the terms to continue | Terms and privacy notice open beside it; optional consents are not here |

### IDN-S02 Confirm contact

| Aspect | Specification |
|---|---|
| Route | `/join/confirm` |
| Purpose | Prove the contact and set the first way to sign in |
| Access | Visitor with an open registration in this browser |
| From / to | IDN-S01 / PRO-S01, the page the person came from, or IDN-S19 |
| Layout | LT-FOCUS: code, then "Choose how you'll sign in" |
| Components | CMP-04 code field, resend timer, CMP-01 "Use a passkey (recommended)", CMP-03 "Use a password instead" |
| Data | IDN-E02, IDN-E03, IDN-E04 |
| Actions | Confirm: IDN-P03. Send again: IDN-P04. Passkey: IDN-P06. "Change address" returns to IDN-S01 with answers kept |
| States | Always "We sent a message to a…@example.com", also when the address has an account. Code used up: "Ask for a new code" Proved contact of a banned account: "This contact can't be used to join." with "Appeal". |
| Small screen | Code filled from the message where the phone supports it |
| Accessibility extras | One code field, paste allowed; the timer is announced once, not each second |
| Features | IDN-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S02.code | 6-digit code | Text, digits | Yes | Empty | 6 digits, 10 minutes, 5 tries | That code is not right. You have 3 tries left | Not stored |
| IDN-S02.password | Password | Password with show button | If no passkey | Empty | 12–128, not leaked | Use at least 12 characters / This password has appeared in a data leak. Choose another | Password managers allowed |

### IDN-S03 Sign in

| Aspect | Specification |
|---|---|
| Route | `/sign-in?next=` |
| Purpose | Let the owner in |
| Access | Everyone |
| From / to | [header] sign in, [any] protected link, [system] ended session / IDN-S04, IDN-S05, IDN-S23, IDN-S24; [external] a consumer sign-in provider and back (integration specification §7.2; none at R0, IDN-F02.R1); the home of the last context (PLT-S03, ORG-S02, REC-S01, or TRS-S21 on the staff host); [return] the wanted page |
| Layout | LT-FOCUS |
| Components | CMP-04 contact with passkey suggestion, method list, provider buttons (none at R0, IDN-F02.R1), "I can't sign in", "Join" |
| Data | IDN-E02, IDN-E03, IDN-E04 |
| Actions | IDN-P05, IDN-P06, IDN-P04, IDN-P07, IDN-P08 (provider actions not at R0, IDN-F02.R1), IDN-P76 |
| Validation | `next` only to platform paths |
| States | "Those details don't match. Try again or recover your account." Provider down: "{provider} sign-in isn't answering. Use another way." |
| Small screen | Passkey offered first |
| Accessibility extras | No puzzle to solve. If a robot check is needed it has a non-visual, non-memory way |
| Features | IDN-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S03.contact | Email or mobile number | Email or phone | Unless passkey or provider | Empty | Shared types | Enter your email or mobile number | — |
| IDN-S03.password | Password | Password | For this method | Empty | 1–128 | Enter your password | — |
| IDN-S03.code | 6-digit code | Digits | For this method | Empty | 6 digits | That code is not right | — |
| IDN-S03.remember_device | Skip the second step on this device for 30 days | Checkbox | No | Unticked | — | — | Hidden for staff and in organization sign-in |

### IDN-S04 Second step

Used at sign-in as a page and later as a step-up dialog over the running task.

| Aspect | Specification |
|---|---|
| Route | `/sign-in/second-step`; as a dialog it has no address |
| Purpose | Fresh proof (PAT-16) |
| Access | Person who passed the first step, or a signed-in person |
| From / to | IDN-S03, any `+SU` action / [return] the wanted page from the `next` parameter of IDN-S03, or [stay] the same action continued on the calling screen; TRS-S21 after a staff sign-in |
| Layout | LT-FOCUS or dialog CMP-17 |
| Components | Reason line ("Confirm it's you to export your data"), best method first, "Use another way" |
| Data | IDN-E03, IDN-E04 |
| Actions | IDN-P09, IDN-P10 |
| States | No second factor yet: "Set up a second step first" and a way to IDN-S06 that returns here. For a sensitivity-4 action SMS is not offered (IDN-B09) |
| Small screen | Sheet CMP-18 |
| Accessibility extras | Focus returns to the control that opened it; typed data stays |
| Features | IDN-F02, IDN-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S04.proof_code | Code from your app, message or recovery list | Text | Unless passkey | Empty | 6 digits, or 10 characters for a recovery code | That code is not right. You have 2 tries left | A used recovery code is crossed out in IDN-S06 |

### IDN-S05 Recover account

| Aspect | Specification |
|---|---|
| Route | `/recover`, `/recover/{recoveryId}`, `/recover/cancel`, `/reset-password` |
| Purpose | Get the owner back in, and let the owner stop others |
| Access | Anyone |
| From / to | IDN-S03, a security notice / IDN-S06 after success |
| Layout | LT-FOCUS with steps: contact, proof, second proof, new sign-in |
| Components | CMP-16, list of possible proofs, waiting card with end time and "Add a second proof", CMP-41 progress; "Forgot your password?" link form and new-password page |
| Data | IDN-E05, IDN-E03 |
| Actions | IDN-P27, IDN-P04, IDN-P28, IDN-P29, IDN-P30, IDN-P96, IDN-P97 |
| Validation | As IDN-S02 |
| States | Waiting: "To protect this account we wait until 12 January, 10:30. We told every contact on it. You can close this page." No proof: "We can't return this account without proof. Our support team can't either." Cancel page: "Stopped. Check your sign-in methods now." Reset asked: "If an account matches, we sent a link." Dead link: "This link no longer works. Ask for a new one." |
| Accessibility extras | End time in words with time zone; no countdown |
| Features | IDN-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S05.contact | Email or mobile number on the account | Email or phone | Yes | From IDN-S03 | Shared types | Enter an email or mobile number | Neutral answer always |
| IDN-S05.code | Code | Digits | Yes | Empty | 6 digits | That code is not right | — |
| IDN-S05.recovery_code | Recovery code | Text | No | Empty | 10 characters | This code is wrong or already used | One of the second proofs |
| IDN-S05.lost_factors | Which of these did you lose? | Checkboxes | No | None | — | — | Removed at completion |
| IDN-S05.password | New password | Password | If no passkey | Empty | 12–128, not leaked | As IDN-S02 | — |

### IDN-S06 Security settings

| Aspect | Specification |
|---|---|
| Route | `/settings/security` |
| Purpose | Manage sign-in methods, contacts and the second step |
| Access | Signed-in person; changes need step-up |
| From / to | [person menu], PLT-S01 security notice, [any] duty banner / IDN-S07, IDN-S08 |
| Layout | LT-SETTINGS |
| Components | "To do" list by risk; Ways to sign in; Second step; Recovery codes; Contacts; Linked providers and organizations; Remembered devices with "Remove" and "Remove all". Rows CMP-25, dialogs CMP-17 for add, remove, codes and contact change |
| Data | IDN-E02, IDN-E03, IDN-E15 |
| Actions | IDN-P15, IDN-P16, IDN-P17, IDN-P18, IDN-P19, IDN-P20, IDN-P23, IDN-P24, IDN-P25, IDN-P26, IDN-P10, IDN-P88, IDN-P89 |
| States | Hold after recovery: "You can change contacts again from 14 January, 09:00." Last method: "Add another way to sign in before you remove this one." |
| Accessibility extras | QR code for the app has the key as text beside it |
| Analytics events | `factor_added` with kind |
| Features | IDN-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S06.label | Name of this device or key | Text | No | Suggested from the device | 1–60 | — | — |
| IDN-S06.new_password | New password | Password | Yes, in its dialog | Empty | 12–128, not leaked | As IDN-S02 | Ends other sessions; said before saving |
| IDN-S06.proof | Code from the app | Digits | Yes, in its dialog | Empty | 6 digits | That code is not right. Check the clock on your phone | — |
| IDN-S06.codes_stored | I have stored these codes | Checkbox | Yes, in its dialog | Unticked | Ticked | Store the codes first. We show them once | Download as text, print, copy |
| IDN-S06.contact_value | New email or mobile number | Email or phone | Yes, in its dialog | Empty | Shared types | As IDN-S01 | Then code; old contact is told |

### IDN-S07 Sessions and activity

| Aspect | Specification |
|---|---|
| Route | `/settings/security/activity` |
| Purpose | See and end sessions; answer alerts |
| Access | Signed-in person; one alert can be answered from a notice link without signing in |
| From / to | IDN-S06, notice / IDN-S05 after "This wasn't me" |
| Layout | LT-SETTINGS, two tabs CMP-20 |
| Components | Sessions list with "This device"; activity list with filters; alert banner with two buttons |
| Data | IDN-E04, IDN-E14 |
| Actions | IDN-P11, IDN-P12, IDN-P13, IDN-P21, IDN-P22 |
| States | Activity empty: "Sign-ins and security changes of the last 180 days will be listed here." |
| Accessibility extras | Place is called "near Pune", never exact |
| Analytics events | `sessions_ended` |
| Features | IDN-F02, IDN-F03 |

### IDN-S08 Join two accounts

| Aspect | Specification |
|---|---|
| Route | `/settings/security/join-accounts` |
| Purpose | End up with one account, with nothing lost by surprise |
| Access | Signed-in adult or minor with step-up |
| From / to | IDN-S06 when a contact is in use, help / IDN-S06; after a join request, TRS-S20 shows its progress |
| Layout | LT-FOCUS, steps: prove the other, choose, review, confirm |
| Components | Two account cards CMP-24, table "Moves", "Closes", "Needs our staff" (every join) CMP-26 |
| Data | IDN-E11, IDN-E02 |
| Actions | Prove: IDN-P05, IDN-P09. Preview and confirm: IDN-P60 |
| Validation | Proofs not older than 10 minutes |
| States | Staff needed: "Our staff will check this and join the accounts, and may ask you questions. Both keep working until then." |
| Small screen | Cards one below the other |
| Accessibility extras | Cards are a radio group with full text |
| Features | IDN-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S08.keep | Which account do you want to keep? | Radio | Yes | None | One of two | Choose the account to keep | Shows creation month and content counts |

### IDN-S09 Contexts and capabilities

| Aspect | Specification |
|---|---|
| Route | Switcher CMP-46 in the header; page `/settings/account` |
| Purpose | Change for whom one acts; add or end capabilities; edit account basics (the time zone is set on PLT-S22) |
| Access | Signed-in person |
| From / to | [header] context switcher, [person menu] / PLT-S03 for the chosen context (REC-S01, LRN-S27, MNT-S10, FRL-S17, VEN-S01, SOC-S14 or IDN-S18 for a space); adding a capability [stay] lists its duties on this screen, then opens that space home, or MNT-S01 where MNT checks conditions first; ORG-S01 to create an organization, ORG-S02 for an organization context, CRD-S11 when a capability needs an identity check |
| Layout | Menu CMP-19, on the page LT-SETTINGS |
| Components | Switcher as in the information architecture. Page: account basics, "What I do here" with state and conditions, organizations with "Leave" (ORG) |
| Data | IDN-E01, IDN-E06, IDN-E08 |
| Actions | IDN-P31, IDN-P84, IDN-P32, IDN-P33, IDN-P34, IDN-P35, IDN-P36 |
| States | Closed context: "You no longer have access to Acme Ltd since 3 January." |
| Small screen | Switcher as a full-height sheet CMP-18 |
| Accessibility extras | The switcher states the current context; after switching, focus goes to the page title |
| Analytics events | `context_switched` with kinds only; `capability_requested` |
| Features | IDN-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S09.account_name | Your name | Text | Yes | Stored | 1–120 | Enter your name | For messages from us; the public name is in the profile |
| IDN-S09.birth_date | Date of birth | Date | Yes | Stored | One free correction between adult dates | We need an age check for this change | Step-up |
| IDN-S09.country | Country | Select | Yes | Stored | Listed | Choose your country | Effects are shown before saving |
| IDN-S09.language | Language | Select | Yes | Stored | Offered | Choose a language | — |
| IDN-S09.confirm_open_duties | I know what happens to my open work | Checkbox | When duties are listed | Unticked | Ticked | Read the list and confirm | When a capability is ended |

### IDN-S10 Roles

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/members/roles` |
| Purpose | See what each role may do |
| Access | Permission `identity.role.read` |
| From / to | ORG-S03 / IDN-S11, IDN-S12 |
| Layout | LT-LIST |
| Components | CMP-26 with name, kind, people, last change; "Copy and edit"; "Create role" with `identity.role.manage` |
| Data | IDN-E07 |
| Actions | IDN-P37, IDN-P40 |
| States | No custom role: "The standard roles cover most teams. Copy one if you need a different mix." Retire refused: "4 people still have this role. Give them another one first." |
| Small screen | Rows as cards |
| Features | IDN-F06 |

### IDN-S11 Role editor

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/members/roles/{roleId}` and `/new` |
| Purpose | Compose a role and understand its effect |
| Access | `identity.role.manage` with step-up; others read only |
| From / to | IDN-S10 / IDN-S10 |
| Layout | LT-FORM with a side summary |
| Components | Permissions grouped by domain with search and plain words; warning CMP-23 for risky pairs, for example prepare and approve offers; side summary "People with this role can…"; affected people before saving |
| Data | IDN-E07 |
| Actions | IDN-P38, IDN-P39 |
| Validation | Permissions the editor lacks are shown as unavailable with the reason |
| States | Conflict: both versions CMP-57 |
| Small screen | One domain at a time |
| Accessibility extras | Each group is a fieldset with a count in its name |
| Analytics events | `role_saved` with number of permissions |
| Features | IDN-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S11.name | Role name | Text | Yes | "Copy of …" | 1–60, unique | Another role has this name | — |
| IDN-S11.description | What is it for? | Text area | No | Empty | 300 | — | Seen when granting |
| IDN-S11.permissions | What may they do? | Checkbox groups | Yes | From the copied role | 1–200 | Choose at least one permission | Technical name on request |

### IDN-S12 Member access

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/members/{membershipId}/access` and tab "Delegations" at `/o/{orgHandle}/members/delegations` |
| Purpose | Give, limit and explain access |
| Access | `identity.grant.read`; changes `identity.grant.manage`; delegations `identity.delegation.manage` |
| From / to | ORG-S03, ORG-S05, PLT-S01 notices / IDN-S11 |
| Layout | LT-DETAIL |
| Components | Grants CMP-26 with scope and end; "Why?" list with source per permission; delegations; two-step state "Meets your policy: yes or no"; "Give a role" dialog |
| Data | IDN-E08, IDN-E09 |
| Actions | IDN-P41, IDN-P42, IDN-P43, IDN-P48, IDN-P49 |
| States | Last owner: "Make someone else an owner first." |
| Small screen | "Why?" is a page of its own |
| Analytics events | `grant_changed` with role kind |
| Features | IDN-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S12.role_id | Role | Select | Yes | Empty | Active role the giver may give | You can't grant permissions you don't hold: approve offers | — |
| IDN-S12.scope | Where? | Radio and unit picker | Yes | Whole organization | Unit of this organization | Choose at least one unit | One grant per unit; units from R4 |
| IDN-S12.starts_at | From | Date | No | Now | Not in the past | Choose today or later | — |
| IDN-S12.ends_at | Until | Date | No | No end | After the start | The end must be after the start | Suggested for temporary staff |
| IDN-S12.reason | Reason | Text | When ending someone else's delegation | Empty | 10–300 | Tell both people why, in at least 10 characters | Shown to both |

### IDN-S13 Delegate my work

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/members/my-delegations` |
| Purpose | Lend permissions for an absence; answer requests |
| Access | `identity.delegation.create`; the receiver sees own requests without it |
| From / to | [person menu] in an organization, PLT-S01 / [return] the previous page |
| Layout | LT-LIST with a form dialog |
| Components | Given, received, waiting for my answer; sentence preview: "Asha can approve offers for Pune from 1 to 14 February. She acts in your name and both names are recorded." |
| Data | IDN-E09 |
| Actions | IDN-P44, IDN-P45, IDN-P46, IDN-P47 |
| States | Empty: "Going away? Lend a colleague exactly what they need, until a date." |
| Small screen | Form as pages |
| Accessibility extras | The sentence preview is announced when the form is complete |
| Analytics events | `delegation_created` with days |
| Features | IDN-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S13.to | To whom? | Member picker | Yes | Empty | Active member, not oneself | Choose a colleague | — |
| IDN-S13.permissions | What may they do? | Checkboxes | Yes | None | 1–50 delegable, own | Choose at least one | Others shown with reason |
| IDN-S13.scope | Where? | Radio | Yes | Own scope | Not wider than own | Choose where this applies | — |
| IDN-S13.starts_on | First day | Date | Yes | Today | Today or later | Choose today or later | Organization's time zone |
| IDN-S13.ends_on | Last day | Date | Yes | Empty | 1–90 days | Choose a last day within 90 days | Last day included |
| IDN-S13.reason | Note | Text | No | Empty | 300 | — | Seen by administrators |

### IDN-S14 Privacy centre

| Aspect | Specification |
|---|---|
| Route | `/settings/privacy` |
| Purpose | See and change every optional use of data |
| Access | Signed-in person; for a minor, read with "Decided by your guardian" |
| From / to | [person menu], [any] every consent prompt, PLT-S06, PLT-S11 / IDN-S15, PRO-S08, ORG-S20 |
| Layout | LT-SETTINGS |
| Components | "Your choices" CMP-47 rows with purpose, state, date, receiver; "Needed to run your account" with reasons; per-organization choices; history; links to visibility and data. The consent prompt itself (PAT-15) is a dialog with the same parts |
| Data | IDN-E10 |
| Actions | IDN-P50, IDN-P51, IDN-P52 |
| Validation | Current notice version |
| States | Before withdrawal: "If you turn this off: you leave candidate search now. Applications you sent stay with those employers." After: "Off since today, 14:02. Stored suggestions are deleted by tomorrow, 14:02." |
| Small screen | One purpose per card |
| Accessibility extras | "Yes" and "No" are equal buttons in the prompt; no colour preference |
| Analytics events | None on decisions |
| Features | IDN-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S14.decision | One switch per purpose | Switch CMP-09, saved after the effect text | — | Off | Allowed for age and region | This isn't available for your account | Saved to `state` of IDN-E10 |

### IDN-S15 My data

| Aspect | Specification |
|---|---|
| Route | `/settings/data` |
| Purpose | Export, correct, object, name a nominee |
| Access | Signed-in person with step-up for new requests |
| From / to | IDN-S14 / IDN-S16, PLT-S08 |
| Layout | LT-SETTINGS |
| Components | Export card, correction form, objection form, nominee card, pause card ("Pause my account" or "Resume", saying what stops and what keeps running), list of requests with timeline CMP-41 and a line per area |
| Data | IDN-E11 |
| Actions | IDN-P53, IDN-P54, IDN-P55, IDN-P56, IDN-P90, IDN-P91 |
| States | Export running: "We are collecting your data. We'll tell you when it's ready, by 13 January." Partly failed: "Learning is missing. We are trying again." Paused: "Your profile is hidden. Applications and bookings you already have continue." |
| Analytics events | `export_requested` |
| Features | IDN-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S15.areas | What do you want? | Radio "Everything" or checkboxes | Yes | Everything | At least one | Choose at least one area | — |
| IDN-S15.subject | Which record is wrong? | Record picker | For a correction | From the page the person came from | Record about the person | Choose the record | `subject_type`, `subject_id` |
| IDN-S15.details | What is wrong, and what is right? | Text area | For correction and objection | Empty | 10–2000 | Describe it in at least 10 characters | Sent to the record's owner; the page says so |
| IDN-S15.nominee_name | Name of the person you trust | Text | For a nominee | Empty | 1–120 | Enter a name | — |
| IDN-S15.nominee_contact | Their email or mobile number | Email or phone | For a nominee | Empty | Not own | Enter another person's contact | Not contacted now |
| IDN-S15.nominee_may | What may they ask for? | Radio | For a nominee | None chosen | Close the account, get an export, or both | Choose what they may ask for | They get no sign-in and no message text |

### IDN-S16 Delete account

| Aspect | Specification |
|---|---|
| Route | `/settings/data/delete` |
| Purpose | Leave with full knowledge and without obstacles |
| Access | Signed-in person with step-up |
| From / to | IDN-S15 / IDN-S24 |
| Layout | LT-FOCUS, steps: what happens, settle, confirm (PAT-08) |
| Components | Three lists: erased, kept without your name, kept with reason and end date; open duties with a direct action each; "Download my data first" |
| Data | IDN-E11 |
| Actions | IDN-P57, IDN-P58, IDN-P54 |
| States | Duty open: "You are the only owner of Acme Ltd. Choose a new owner or close it first." Referred to our privacy staff: "An open matter still blocks part of this. By {date} we will name when it ends or erase everything it does not need." Partial erasure: what stays, why and until when. No offers or guilt texts |
| Small screen | Lists folded with counts |
| Accessibility extras | Confirmation word is given as text and may be copied |
| Features | IDN-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S16.reason | Would you tell us why? | Text area | No | Empty | 500 | — | Stored without the person |
| IDN-S16.confirmation | Type DELETE to confirm | Text | Yes | Empty | Exactly the word shown (DELETE in English), any letter case | Type DELETE | The word is translated with the page |

### IDN-S17 Guardian consent

| Aspect | Specification |
|---|---|
| Route | `/guardian/invitation`, `/guardian/links/{linkId}/renew` |
| Purpose | Let an adult decide with full information |
| Access | Holder of an invitation; deciding needs sign-in, two steps and an adult check |
| From / to | [email] guardian invitation message / IDN-S01 or IDN-S03 and back, IDN-S18 |
| Layout | LT-FOCUS, steps: read, prove you are an adult, choose, confirm |
| Components | What the young person can and cannot do; what you will see and not see; adult check hand-over (CRD-F05); consents; settings; summary |
| Data | IDN-E12, IDN-E10 |
| Actions | IDN-P63, IDN-P64, IDN-P16, IDN-P17 |
| States | Check failed: "We couldn't confirm that you are an adult. You can try another way." Refused: "We'll tell Ravi that you decided not to. The account will be removed." |
| Small screen | Steps can be left and continued for 14 days |
| Accessibility extras | Notice in short sentences, in English and Hindi, with a listen option |
| Features | IDN-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S17.relationship | I am their | Radio | Yes | None | Mother, father, legal guardian, other relative | Tell us how you are related | Recorded as stated |
| IDN-S17.consents | One choice per optional use | Radio pairs Yes and No | Yes | None | Each answered | Answer each question | Only purposes allowed under 18 |
| IDN-S17.messages_enabled | Messages with their school, course and booked mentors | Switch | — | Off | — | — | Strangers are never allowed |
| IDN-S17.communities_enabled | Communities of their school or course | Switch | — | On | — | — | — |
| IDN-S17.events_enabled | Online events | Switch | — | On | — | — | — |
| IDN-S17.study_hours | Hours without notifications | Time range | No | 21:00–08:00 | Start and end differ | Choose two different times | Never shorter than the platform's quiet hours |
| IDN-S17.confirm | I agree that Ravi uses TalentSphere with these settings | Checkbox | Yes | Unticked | Ticked | Tick to agree | Notice version stored |

### IDN-S18 Guardian home

| Aspect | Specification |
|---|---|
| Route | `/guardian`, `/guardian/people/{linkId}` |
| Purpose | See what matters and change limits |
| Access | Capability `guardian`, own links only |
| From / to | IDN-S09 switcher, PLT-S01 notices / IDN-S17 for renewal, CAM-S26 |
| Layout | LT-DASH, then LT-DETAIL per young person |
| Components | Requests; safety notices; per person: enrolled courses, events, communities, adults who can write, settings, consents, "What Ravi knows that you can see"; "Withdraw consent"; "Export" with its state and download, "Ask for deletion" with the deletion check, "Confirm" for the other guardian's request and "Take back", a card for new terms |
| Data | IDN-E12, IDN-E10, IDN-E11 |
| Actions | IDN-P65, IDN-P66, IDN-P67, IDN-P62 (second guardian), IDN-P87, IDN-P92, IDN-P93, IDN-P94, IDN-P95 |
| Validation | Settings as in IDN-S17. Withdrawal asks for confirmation and an optional reason of 500 characters |
| States | Empty: "No requests now. You'll hear from us if something needs you." Loosening with two guardians: "Meera also has to agree." Export asked: "Ravi was told. Your copy holds only account, profile, learning progress, consents and orders." Deletion asked: "Ravi was told. You can take this back until 24 January." Two guardians: "Waiting for Meera to confirm. Nothing is deleted yet." Objection: "Ravi objected. Staff will decide." |
| Features | IDN-F09 |

### IDN-S19 Waiting for guardian

| Aspect | Specification |
|---|---|
| Route | `/join/waiting` |
| Purpose | Tell a teen what happens and let them act |
| Access | Account `awaiting_guardian`, or `restricted` after a withdrawal |
| From / to | IDN-S02, sign-in / PRO-S01 when opened |
| Layout | LT-FOCUS |
| Components | Status line, days left, invite form, what a guardian will see, public pages to read meanwhile, "Get help" |
| Data | IDN-E12 |
| Actions | IDN-P61, IDN-P62, IDN-P14 (sign out) |
| States | "We wrote to m…@example.com. Your guardian hasn't finished yet. If nobody agrees by 24 January, we delete what you entered." |
| Accessibility extras | Reading level for age 13 |
| Features | IDN-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S19.guardian_contact | Your parent's or guardian's email or mobile number | Email or phone | Yes | Empty | Differs from own | Use a contact that is not yours | At most 5 invitations a day |
| IDN-S19.message | Add a line | Text area | No | Empty | 300 | — | — |

### IDN-S20 Now you are 18

| Aspect | Specification |
|---|---|
| Route | `/welcome/adult-review` |
| Purpose | Hand over control |
| Access | Account with `adult_review_due` |
| From / to | [system] first visit after the 18th birthday, or any adult feature / PLT-S03, PRO-S08 |
| Layout | LT-FOCUS, steps: what changed, terms, your choices, contacts |
| Components | "Your guardian can no longer see your account"; list of settings, all still private; terms; consents CMP-47; contact check, because a guardian may share a mailbox |
| Data | IDN-E01, IDN-E10, IDN-E02 |
| Actions | IDN-P68, IDN-P51, IDN-P23 |
| States | "Later" is allowed; learning goes on, adult features stay closed. Done: "This account is yours. Nothing was made public." |
| Analytics events | None before the consent step |
| Features | IDN-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S20.terms_accepted | I accept the terms in my own name | Checkbox | Yes | Unticked | Ticked | Accept the terms to open adult features | — |
| IDN-S20.consents | One choice per purpose | Radio pairs | No | None | — | — | No answer counts as No |
| IDN-S20.contact_confirmed | Only I can read this email and number | Checkbox | Yes | Unticked | Ticked, or contact changed | Confirm, or change the contact | — |

### IDN-S21 Enterprise sign-in

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/settings/connections/sign-in` |
| Purpose | Set up, test, map and enforce |
| Access | `identity.sso.manage` with step-up; a second owner or administrator approves |
| From / to | ORG-S07 / IDN-S22 |
| Layout | LT-FORM: provider, test, groups, start |
| Components | Our addresses with copy buttons; upload CMP-14; test result list; group table CMP-26; enforcement card with emergency owners; certificate dates |
| Data | IDN-E13 |
| Actions | IDN-P69, IDN-P70, IDN-P71, IDN-P72, IDN-P73 |
| States | Empty: "Let your people sign in with your own system. Their personal accounts stay theirs." Test failed: "The answer was signed with another certificate." |
| Small screen | Usable; a note says that a wide screen is easier |
| Analytics events | `sso_activated` with protocol |
| Features | IDN-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S21.protocol | Standard | Radio | Yes | SAML 2.0 | SAML 2.0 or OpenID Connect | Choose one | Fixed after creation |
| IDN-S21.name | Name shown to your people | Text | Yes | Organization name | 1–60 | Enter a name | — |
| IDN-S21.metadata | Provider file | File | SAML, or the next two | Empty | XML, 200 KB | This is not a provider file | Fills the fields below |
| IDN-S21.issuer | Issuer | Text or URL | Yes | From the file | 2048 | Enter the issuer | — |
| IDN-S21.sign_in_url | Sign-in address | URL | Yes | From the file | `https` | Use an address that starts with https | — |
| IDN-S21.client_id | Client ID | Text | OpenID Connect | Empty | 255 | Enter the client ID | — |
| IDN-S21.client_secret | Client secret | Password | OpenID Connect | Empty | 500 | Enter the client secret | Never shown again |
| IDN-S21.certificates | Certificates | File or text | SAML | From the file | At most 2, not expired | This certificate ended on 3 January | — |
| IDN-S21.email_domains | Email domains | Checkboxes | Yes | None | Proved domains | Prove this domain first | Link to ORG-F05 |
| IDN-S21.group_map | Group → role and place | Table rows | No | Empty | Up to 200 rows; no owner role | Owners can't be set through a group | Unmapped people get `member` |
| IDN-S21.enforcement | Who must use it? | Radio | Yes | Optional | "Required" needs 2 emergency owners | Two owners need a passkey first | — |
| IDN-S21.enforced_from | Required from | Date | If required | In 14 days | Tomorrow or later | Choose a later date | People are told |

### IDN-S22 User sync

| Aspect | Specification |
|---|---|
| Route | `/o/{orgHandle}/settings/connections/sign-in/sync` |
| Purpose | Switch on sync, see each change, decide on stopped changes |
| Access | `identity.sso.manage` |
| From / to | IDN-S21, PLT-S01 / ORG-S05 |
| Layout | LT-LIST |
| Components | Switch, address and token (shown once), held-change banner with the list of people, log CMP-26 with filters |
| Data | IDN-E13 |
| Actions | IDN-P71, IDN-P74, IDN-P75 |
| States | Log empty: "Changes from your system will be listed here within a minute." Held: "Your system wants to remove 150 of 500 people. We stopped it. Apply or reject?" |
| Small screen | Rows as cards |
| Features | IDN-F10 |

### IDN-S23 Organization sign-in

| Aspect | Specification |
|---|---|
| Route | `/sign-in/organization` |
| Purpose | Enter through an employer or institution, and keep a personal side |
| Access | Person sent back by an identity system |
| From / to | IDN-S03 / [external] the organization's identity provider (INT-48), then ORG-S02; IDN-S06 |
| Layout | LT-FOCUS |
| Components | Two cards: "I already have a TalentSphere account", "I'm new". Text: "Acme Ltd manages your access to Acme Ltd. It can't see your personal account." Later: "Add a personal way to sign in" |
| Data | IDN-E02, IDN-E13 |
| Actions | IDN-P77, IDN-P78, IDN-P05 |
| Validation | Birth date as IDN-S01 when it is not known |
| States | "Your organization's sign-in didn't work. Contact your administrator and give this reference: 7F3K." After leaving: "Acme Ltd ended your access. Your learning and credentials are still yours." |
| Features | IDN-F10 |

### IDN-S24 Account status

| Aspect | Specification |
|---|---|
| Route | `/account-status` |
| Purpose | Explain a restricted, locked or leaving account and offer what is possible |
| Access | Person whose account is not `active` |
| From / to | IDN-S03 / IDN-S05, IDN-S15, TRS-S03 for an appeal |
| Layout | LT-FOCUS |
| Components | State in one sentence, date, reason, what still works, one main action |
| Data | IDN-E01, IDN-E11 |
| Actions | IDN-P31, IDN-P55, IDN-P56, IDN-P59, IDN-P14 |
| States | Leaving: "Your account will be deleted on 24 January, 14:00. Nobody can see it now." with "Keep my account". Kept: "Welcome back. Everything is as it was." Teen, when a guardian asked: "Your guardian asked to delete your account. You can download your data." with "I object" (IDN-P59) and without "Keep my account". After objecting: "Staff will decide. Nothing is deleted meanwhile." |
| Features | IDN-F02, IDN-F08 |

### IDN-S25 New terms

| Aspect | Specification |
|---|---|
| Route | `/terms/review` |
| Purpose | Accept or decline new terms |
| Access | Signed-in person whose accepted version is older than a material version |
| From / to | [system] next visit or a blocked write / the page the person came from, IDN-S15, IDN-S16, IDN-S18 |
| Layout | LT-FOCUS |
| Components | What changed, links to terms and privacy notice, "Accept" and "I don't accept" equal in weight, list of what still works |
| Data | IDN-E01 |
| Actions | IDN-P85, IDN-P86; guardian: IDN-P87 from IDN-S18 |
| States | Declined: "You can still sign in, export, delete, appeal, get support, report or block someone, withdraw consent, cancel and finish what you paid for. Other changes wait until you accept." Teen: "Your guardian needs to answer. We asked them. Until then, other changes wait." |
| Accessibility extras | Reading level for age 13 for teens |
| Features | IDN-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| IDN-S25.decision | Do you accept the new terms? | Buttons | Yes | None | Accept or decline | Choose an answer | No preselected answer; teens cannot accept |

## PRO screens

```mermaid
flowchart TD
  S01["PRO-S01 Welcome"] --> S04["PRO-S04 Import a file"]
  S01 --> H["Home"]
  H --> S02["PRO-S02 My profile"]
  S02 --> S03["PRO-S03 Entry form"]
  S02 --> S04
  S04 --> S05["PRO-S05 Review import"]
  S05 --> S02
  S02 --> S08["PRO-S08 Visibility"]
  S08 --> S09["PRO-S09 View as"]
  S08 --> S11["PRO-S11 Public page settings"]
  S11 --> S10["PRO-S10 Person page"]
  S02 --> S13["PRO-S13 Recommendations"]
  S13 --> S14["PRO-S14 Write a recommendation"]
  S10 --> S14
  S02 --> S15["PRO-S15 Profile analytics"]
  S02 --> S16["PRO-S16 Languages"]
  H --> S06["PRO-S06 Résumés"]
  S06 --> S07["PRO-S07 Résumé editor"]
  H --> S12["PRO-S12 Work preferences"]
  S12 --> S09
```

### PRO-S01 Welcome

| Aspect | Specification |
|---|---|
| Route | `/welcome` |
| Purpose | Learn the intent and give a useful first step |
| Access | Signed-in person, new or with open steps |
| From / to | IDN-S02, PLT-S03 reminder / [return] the task that brought the person; otherwise the page of the first intent chosen: JOB-S01, LRN-S01, CAR-S01, PRO-S02 or ORG-S01; PRO-S03, PRO-S04 and SKL-S01 inside the steps |
| Layout | LT-FOCUS with CMP-16, at most 6 steps |
| Components | Intent cards, name, start (import, type, skip), skills CMP-12, audience step PAT-28, finish. "Skip" and "Leave" on every step |
| Data | PRO-E01, PRO-E07, PRO-E11 |
| Actions | PRO-P03, PRO-P04, PRO-P02, PRO-P08, PRO-P05, PRO-P15, PRO-P29 |
| Validation | the entry step uses PRO-S03 |
| States | "Your file is still being read. We'll tell you when it's ready." Finish: "Done. Only you can see your profile" or "Signed-in people can now see your experience" |
| Small screen | One question per page |
| Accessibility extras | Step title says "Step 2 of 5, can be skipped" |
| Analytics events | `onboarding_step_done`, `onboarding_step_skipped` with step |
| Features | PRO-F01 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S01.intents | What brings you here? | Checkbox cards | No | None | At most 2 | Choose up to 2 | Find work, learn, prove skills, hire, teach or mentor, explore |
| PRO-S01.display_name | Name on your profile | Text | No | Empty | 1–120 | Enter a name of up to 120 characters | Asked again when something needs it |
| PRO-S01.headline | What do you do, or want to do? | Text | No | Empty | 160 | — | — |
| PRO-S01.city | City | Text with suggestions | No | Empty | 80 | — | — |
| PRO-S01.skills | Skills you have | Skill picker | No | Empty | At most 10 | Choose up to 10 now | Saved by SKL-F02 |
| PRO-S01.audiences | Who may see this? | Select per filled section | No | Proposal shown; "Only me" stays until confirmed | Allowed audiences | — | "Confirm" and "Keep private" are equal |

### PRO-S02 My profile

| Aspect | Specification |
|---|---|
| Route | `/profile` |
| Purpose | See, complete and arrange own facts |
| Access | Owner |
| From / to | [rail] Me, Profile; PLT-S03 / PRO-S03, PRO-S04, PRO-S08, PRO-S11, PRO-S13, PRO-S15, PRO-S16, MNT-S01, ORG-S15, PRJ-S01, SKL-S01 |
| Layout | LT-DETAIL; side column: audience summary, public address, suggestions |
| Components | Basics (dialog), suggestions from finished work, summary, experience, education, skills (SKL), credentials (CRD), projects (PRJ), items. Each section: audience button, status CMP-32, add, order. Tips "What could help next" without a percentage |
| Data | PRO-E01, PRO-E02, PRO-E03, PRO-E04, PRO-E07 |
| Actions | PRO-P01, PRO-P02, PRO-P07, PRO-P10, PRO-P13, PRO-P14, PRO-P50; "Ask for a check" is CRD-F04 |
| States | Empty: "Add your latest job, course or project. You decide who sees it." Not confirmed: "Example Ltd did not confirm this. Only you see this note." |
| Small screen | Side column becomes a card row on top; sections folded after the first three entries |
| Accessibility extras | Ordering has "Move up" and "Move down" |
| Analytics events | `profile_section_added` with section |
| Features | PRO-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S02.display_name | Name | Text | Yes | Stored | 1–120 | Enter a name | — |
| PRO-S02.name_other_script | Name in another script | Text | No | Stored | 120 | — | — |
| PRO-S02.pronouns | Pronouns | Text with suggestions | No | Empty | 40 | — | Same audience as basics |
| PRO-S02.headline | Headline | Text | No | Stored | 160 | — | — |
| PRO-S02.summary | About | Rich text | No | Stored | 2,600 | — | Autosave |
| PRO-S02.city | City | Text | No | Stored | 80 | — | — |
| PRO-S02.country | Country | Select | No | From the account | Listed | Choose a country | Separate from the account country |
| PRO-S02.photo | Photo | File | No | None | JPEG, PNG, WebP; 5 MB; 200 px | Use a picture of at least 200 by 200 pixels | Own audience; crop; never required |
| PRO-S02.main_language | Language of this profile | Select | Yes | Account language | Offered | Choose a language | — |

### PRO-S03 Entry form

One form for education, experience and items; it shows the fields of the chosen kind.

| Aspect | Specification |
|---|---|
| Route | `/profile/{section}/new`, `/profile/{section}/{entryId}` |
| Purpose | Add or change one fact |
| Access | Owner |
| From / to | PRO-S02, PRO-S01, a suggestion / PRO-S02 |
| Layout | LT-FORM; on wide screens a sheet over the profile |
| Components | Fields, audience of this entry, warning CMP-23 for verified fields, "Remove" with undo (PAT-09) |
| Data | PRO-E02, PRO-E03, PRO-E04, PRO-E07 |
| Actions | PRO-P05, PRO-P06, PRO-P07, PRO-P08, PRO-P09, PRO-P10, PRO-P11, PRO-P12, PRO-P13, PRO-P50, PRO-P29 |
| States | "Example Ltd confirmed this job. If you change the title or dates, the mark goes until they confirm again." After a current job: "Hide your open-to-work sign from Example Ltd?" |
| Small screen | Full page |
| Accessibility extras | Month and year are two selects with one group label |
| Analytics events | `profile_entry_saved` with kind |
| Features | PRO-F02 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S03.kind | What is it? | Select | Yes | From the section | Kinds of PRO-E03 or PRO-E04 | Choose a kind | Career break included |
| PRO-S03.organization | Organization, school or publisher | Organization picker | Job, internship, venture, education | Empty | 160; free text allowed | Enter the organization's name | Saves name and link |
| PRO-S03.title | Title, or name of the item | Text | Yes, not for a break | Empty | 120; 160 for items | Enter a title | — |
| PRO-S03.qualification | Degree or certificate | Text | Education | Empty | 160 | Enter what you studied for | — |
| PRO-S03.field | Subject | Text | No | Empty | 160 | — | Education |
| PRO-S03.result | Result | Text | No | Empty | 40 | — | Education; shown only if you tick "Show result" |
| PRO-S03.employment_type | Type of work | Select | No | Empty | List | — | Experience |
| PRO-S03.work_mode | Where you worked | Select | No | Empty | On site, hybrid, remote | — | Experience |
| PRO-S03.city | City | Text | No | Empty | 80 | — | Experience |
| PRO-S03.start | Start | Month and year | Experience: year | Empty | Not in the future, except an accepted suggestion | Enter the year you started | Month optional |
| PRO-S03.is_current | I'm still there | Checkbox | No | Unticked | — | — | Hides the end |
| PRO-S03.end | End | Month and year | If not current | Empty | Not before the start | The end date is before the start date | Education up to 10 years ahead |
| PRO-S03.break_reason | Reason | Select | No | Empty | List of PRO-E03 | — | "Only me" unless you change it |
| PRO-S03.skills | Skills used | Skill picker | No | Empty | 15 | Choose up to 15 | Experience |
| PRO-S03.level | Level | Select | Language | Empty | Basic, conversational, professional, native | Choose a level | Language |
| PRO-S03.identifier | Number | Text | No | Empty | 80 | — | Licence, publication |
| PRO-S03.url | Link | URL | No, yes for link | Empty | Shared type | This link looks unsafe | Items |
| PRO-S03.description | What did you do? | Rich text | No | Empty | 4,000; 2,000 for items | — | Autosave as draft on this device |
| PRO-S03.audience | Who may see this entry? | Select | Yes | As the section | Not wider than the section | — | Saves an entry rule |

### PRO-S04 Import a file

| Aspect | Specification |
|---|---|
| Route | `/profile/import` |
| Purpose | Bring in a résumé or own data export |
| Access | Owner |
| From / to | PRO-S01, PRO-S02, PRO-S06 / PRO-S05 |
| Layout | LT-FOCUS |
| Components | CMP-14, what is read and what is never kept, how to get an export elsewhere, AI choice from R2 |
| Data | PRO-E11 |
| Actions | PRO-P15, PRO-P16, PRO-P19; upload by PLT-F06 |
| States | "Remove the password and upload again." · "This file could not be checked, so it was not opened." · "We found no text. You can still use this file as a résumé." |
| Small screen | Choose from files or cloud storage |
| Accessibility extras | Progress is announced at start and end |
| Analytics events | `import_started`, `import_failed` with reason |
| Features | PRO-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S04.file | Your résumé or export | File | Yes | Empty | PDF, DOCX, RTF, TXT up to 10 MB and 20 pages; ZIP, CSV up to 50 MB | Choose a PDF, DOCX, RTF, TXT, ZIP or CSV file | Must be the person's own; said beside it |
| PRO-S04.use_ai | Let AI read a difficult layout | Checkbox | No | Unticked | Consent `ai_assistance` | — | From R2 |

### PRO-S05 Review import

| Aspect | Specification |
|---|---|
| Route | `/profile/import/{importId}` |
| Purpose | Decide on each found item |
| Access | Owner |
| From / to | PRO-S04, notice / PRO-S02 |
| Layout | LT-DETAIL: items in the main column, source text beside |
| Components | Groups by section; item card with "Clear" or "Please check"; double entries CMP-57; skipped kinds; sticky "Save 6 items" |
| Data | PRO-E11 |
| Actions | PRO-P16, PRO-P17, PRO-P18, PRO-P19 |
| Validation | Each accepted item follows PRO-S03 |
| States | "Nothing is in your profile yet. Check each item." Saved: "5 added, 1 updated, 2 skipped. Your file will be deleted tomorrow." |
| Small screen | Source text opens in a sheet |
| Accessibility extras | The mark is a word; "Accept all clear items" exists, items to check are never included |
| Analytics events | `import_applied` with counts |
| Features | PRO-F03 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S05.decision | Accept, Edit or Skip; for a double entry Keep mine, Use new or Keep both | Radio per item | Yes, to save the item | Open | One choice | 3 items still need a choice | Open items are not saved |

### PRO-S06 Résumés

| Aspect | Specification |
|---|---|
| Route | `/resumes` |
| Purpose | Find, create and reuse résumés |
| Access | Owner |
| From / to | [rail] Me, Résumés; JOB-S04 / PRO-S07, PRO-S04 |
| Layout | LT-LIST |
| Components | CMP-24 cards: name, language, last version, "Used in 3 applications"; archived tab; "New résumé" dialog; "Archive", "Unarchive", "Remove version" |
| Data | PRO-E05, PRO-E06 |
| Actions | PRO-P20, PRO-P21, PRO-P24, PRO-P26, PRO-P27, PRO-P23 |
| States | Empty: "Make a résumé from your profile. You can keep one for each kind of role." Archive: "Employers keep the version you sent." At the limit of active résumés (3 on the free plan, 20 with Plus, PRO-B20): the limit is stated, with archiving one as the way to make room |
| Analytics events | `resume_created` with origin |
| Features | PRO-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S06.name | Name of this résumé | Text | Yes | "Résumé 2" | 1–80, unique | You already have a résumé with this name | Only you see it |
| PRO-S06.origin | Start from | Radio | Yes | My profile | Profile, copy, empty, file | Choose a start | Copy asks which one |
| PRO-S06.language | Language | Select | Yes | Profile language | Offered | Choose a language | — |

### PRO-S07 Résumé editor

| Aspect | Specification |
|---|---|
| Route | `/resumes/{resumeId}` |
| Purpose | Compose, finish and download |
| Access | Owner |
| From / to | PRO-S06, application / PRO-S06, application |
| Layout | LT-FORM: sections on one side, page preview on the other |
| Components | Entry checkboxes with order, résumé-only wording, "Your profile changed" list, requirement list "Shown" or "Not shown" for a chosen job, AI panel CMP-45 from R2, versions CMP-41 |
| Data | PRO-E05, PRO-E06 |
| Actions | PRO-P22, PRO-P23, PRO-P25, PRO-P26, PRO-P27 |
| Validation | Autosave |
| States | Finished: "Version 4 is ready. It will not change." AI refused: "No good suggestion this time." |
| Small screen | Tabs "Edit" and "Preview" |
| Accessibility extras | The preview has the same content as text; the made PDF is tagged |
| Analytics events | `resume_version_finished`, `resume_downloaded` with format |
| Features | PRO-F04 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S07.name | Name of this résumé | Text | Yes | Stored | 1–80 | Enter a name | — |
| PRO-S07.template | Design | Radio with pictures | Yes | Plain | Offered | Choose a design | All are readable by machines |
| PRO-S07.paper | Paper | Radio | Yes | A4; Letter for US and CA | — | — | — |
| PRO-S07.contact | Contact shown | Checkboxes | Yes | Primary email | At least one contact or the profile link | Show at least one way to reach you | — |
| PRO-S07.summary | Summary for this résumé | Rich text | No | Profile summary | 1,500 | — | Saved in `content` |
| PRO-S07.entries | What to include | Checkbox list | Yes | Entries of the last 10 years | At least one | Include at least one entry | — |
| PRO-S07.entry_text | Wording for this résumé | Rich text per entry | No | Profile text | 4,000 | — | Labelled "Only in this résumé" |

### PRO-S08 Visibility

| Aspect | Specification |
|---|---|
| Route | `/profile/visibility` |
| Purpose | Decide who sees what |
| Access | Owner |
| From / to | PRO-S02, IDN-S14, PRO-S12 / PRO-S09, PRO-S11 |
| Layout | LT-SETTINGS |
| Components | Row per section with audience select and exceptions; "Who gains access" before a wider choice; hidden employers (from PRO-S12); "What always stays private"; "Shared with named people": add a person and a section, list, "Stop sharing"; "Hide everything" |
| Data | PRO-E07, PRO-E08, PRO-E12 |
| Actions | PRO-P28, PRO-P29, PRO-P36, PRO-P53, PRO-P54, PRO-P55 |
| States | Wider: "Everyone who is signed in will see your experience." Narrower: "Hidden now. Search follows within 10 seconds; other search engines may take days." "Everything is hidden. Undo" |
| Small screen | Select opens as a sheet with explanations |
| Accessibility extras | Each option has a one-line description tied to it |
| Analytics events | `visibility_changed` with direction only |
| Features | PRO-F05 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S08.audience | Who may see your experience? (one per section) | Select | Yes | Only me | Everyone; signed-in people; connections; employers I apply to; connections and employers I apply to; only me | Contact details can't be public | Connections from R3; unavailable options say why |

### PRO-S09 View as

| Aspect | Specification |
|---|---|
| Route | `/profile/preview?as=` |
| Purpose | Show the true result (PAT-28) |
| Access | Owner |
| From / to | PRO-S08, PRO-S11, PRO-S12 / [return] the screen that opened it |
| Layout | LT-DETAIL inside a frame with a reader switch |
| Components | CMP-20: visitor, signed-in person, connection, employer I applied to, my current employer; the page of PRO-S10 without actions |
| Data | PRO-E01, PRO-E07, PRO-E08 |
| Actions | PRO-P30 |
| States | Nothing visible: "A visitor sees \"not found\"." Current employer: "They see no open-to-work sign and can't find you in candidate search." |
| Small screen | Reader switch as a select |
| Accessibility extras | The frame title names the reader |
| Analytics events | `profile_previewed` with reader kind |
| Features | PRO-F05 |

### PRO-S10 Person page

| Aspect | Specification |
|---|---|
| Route | `/people/{handle}` |
| Purpose | Present a person as they chose |
| Access | Anyone, with the fields their audience allows |
| From / to | [link] shared link, PLT-S04, SOC-S03 / PRJ-S03, CRD-S07, SOC-S01 to connect, MSG-S04 to message, PRO-S14, PRJ-S05 |
| Layout | LT-DETAIL |
| Components | Header with name, headline, city; sections with status words and CMP-36; side: links, languages. Actions for signed-in readers where contact rules allow; menu with share, block, report (PAT-26) |
| Data | PRO-E01, PRO-E02, PRO-E03, PRO-E04, PRO-E09 |
| Actions | PRO-P31, PRO-P32 |
| States | Not found, hidden, blocked, restricted and erased look alike: "This page isn't available." Owner sees "You're viewing your own page" with an edit link |
| Small screen | One main action fixed at the bottom |
| Accessibility extras | "Not verified" is text of normal contrast, not faded |
| Analytics events | `profile_shared` |
| Features | PRO-F06, PRO-F10 |

### PRO-S11 Public page settings

| Aspect | Specification |
|---|---|
| Route | `/profile/public-page` |
| Purpose | Publish, name and list the page |
| Access | Adult owner |
| From / to | PRO-S02, PRO-S08 / PRO-S10, PRO-S09 |
| Layout | LT-SETTINGS |
| Components | Handle, publish switch, listing switch, public sections, link and QR code |
| Data | PRO-E01 |
| Actions | PRO-P33, PRO-P34 |
| States | No public section: "Make at least one section visible to everyone first." Published: "Your page is live at …/people/asha-rao" |
| Accessibility extras | QR code has the address as text |
| Analytics events | `public_page_published`, `public_page_unpublished` |
| Features | PRO-F06 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S11.handle | Address of your page | Text | Yes | Suggestion from the name | 3–30, a–z, 0–9, hyphen inside; free; not reserved | That name is taken. Free: asha-rao-2, … | 2 changes in 12 months; count shown |
| PRO-S11.published | Publish my page | Switch | — | Off | One public section and a name | — | — |
| PRO-S11.search_engine_listing | Let search engines show it | Switch | — | Off | Only when published | — | Says that removal elsewhere takes time |

### PRO-S12 Work preferences

| Aspect | Specification |
|---|---|
| Route | `/settings/work-preferences` |
| Purpose | State wishes and choose who may know |
| Access | Adult owner |
| From / to | [person menu] settings, JOB-S01, PLT-S01 reminder / PRO-S09, IDN-S14, PRO-S08 |
| Layout | LT-FORM: "What I want", "Open to work", "Hidden from" |
| Components | Fields; consent prompt PAT-15; hidden organizations list with "Current employer"; limits text; preview of what a recruiter sees |
| Data | PRO-E08 |
| Actions | PRO-P35, PRO-P36, PRO-P37, IDN-P51 |
| States | On: "Recruiters of verified organizations can find you until 10 April. Hidden from: Example Ltd." Limits: "A colleague can still see what everyone sees. We can't recognise an employer that isn't on TalentSphere." |
| Small screen | One part per page |
| Analytics events | `open_to_work_changed` with state only |
| Features | PRO-F07 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S12.role_ids | Roles | Role picker | To be open to work | From the career goal | 1–5 | Choose at least one role | — |
| PRO-S12.employment_types | Type of work | Checkboxes | No | None | List | — | — |
| PRO-S12.work_modes | How | Checkboxes | No | None | On site, hybrid, remote | — | — |
| PRO-S12.places | Where | City picker | No | Profile city | 10 | Choose up to 10 places | "I can move" per place |
| PRO-S12.pay_min | Lowest pay | Money with period | No | Empty | Over 0 | Enter an amount above 0 | — |
| PRO-S12.show_pay | Show it to recruiters | Checkbox | No | Unticked | — | — | Otherwise only used to compare for you |
| PRO-S12.notice_days | Notice period in days | Number | No | Empty | 0–365 | Enter 0 to 365 | — |
| PRO-S12.available_from | Earliest start | Date | No | Empty | Today or later | Choose today or later | — |
| PRO-S12.work_permission | Countries where you may work | Country rows | No | Empty | 10 | Choose up to 10 | Recruiters see it only for the country of their job |
| PRO-S12.open_state | I'm open to work | Switch | — | Off | — | — | 90 days |
| PRO-S12.open_audience | Who may know? | Text | If on | Recruiters | Recruiters of verified organizations (the only audience) | — | Consent for the first |
| PRO-S12.hidden_orgs | Hide from these organizations | Checkboxes and picker | Answer for each current employer | Current employers ticked | 100 | Decide for Example Ltd | Unticking asks once |

### PRO-S13 Recommendations

| Aspect | Specification |
|---|---|
| Route | `/profile/recommendations` |
| Purpose | Ask, decide, share and take back |
| Access | Adult |
| From / to | PRO-S02, notice, application (JOB) / PRO-S14 |
| Layout | LT-LIST with tabs received, given, requests |
| Components | Cards with full text, relationship, state; actions show, hide, ask for a correction, share as reference; "Ask someone" dialog; openings of references with "Stop sharing"; "Cancel request" on an open request |
| Data | PRO-E09 |
| Actions | PRO-P38, PRO-P39, PRO-P41, PRO-P42, PRO-P43, PRO-P51, PRO-P52 |
| States | Empty: "Ask someone who worked with you. You decide whether it's shown." |
| Analytics events | `recommendation_requested` |
| Features | PRO-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S13.writer | Who? | Connection picker | Yes | Empty | Adult connection | Choose a connection | — |
| PRO-S13.relationship | They were | Select | Yes | Empty | List of PRO-E09, seen from the writer | Choose your relationship | — |
| PRO-S13.period | When? | Month range | Yes | From a shared job | From not after to | Enter when you worked together | — |
| PRO-S13.note | What could they write about? | Text area | No | Empty | 500 | — | — |
| PRO-S13.correction_note | What is wrong? | Text area | For a correction | Empty | 10–500 | Say what is wrong | Once |
| PRO-S13.application_id | Share with which application? | Select | For a reference | Empty | Own open application | Choose an application | — |

### PRO-S14 Write a recommendation

| Aspect | Specification |
|---|---|
| Route | `/recommendations/{recommendationId}/edit`, `/people/{handle}/recommend` |
| Purpose | Write honestly, with the relationship stated |
| Access | Connected adult writer |
| From / to | Notice, PRO-S10 / PRO-S13 |
| Layout | LT-FORM |
| Components | Who sees it, fields, decline button equal in weight |
| Data | PRO-E09 |
| Actions | PRO-P40, PRO-P42 |
| Validation | Autosave |
| States | "Asha will read this first and decides whether to show it. You can withdraw it at any time." |
| Analytics events | `recommendation_submitted` |
| Features | PRO-F08 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S14.relationship | How did you work together? | Select | Yes | From the request | List | Choose your relationship | Can be corrected |
| PRO-S14.period | When? | Month range | Yes | From the request | From not after to | Enter when you worked together | — |
| PRO-S14.organization | Where? | Organization picker | No | From the request | 160 | — | — |
| PRO-S14.text | Your recommendation | Text area | Yes | Empty | 50–3,000 | Write at least 50 characters | Plain text |
| PRO-S14.use | May it be used | Radio | Yes | On the profile | On the profile; only as a reference to chosen employers | Choose how it may be used | — |

### PRO-S15 Profile analytics

| Aspect | Specification |
|---|---|
| Route | `/profile/analytics` |
| Purpose | Show interest within privacy limits |
| Access | Adult owner |
| From / to | PRO-S02 / PRO-S08 |
| Layout | LT-DASH |
| Components | Total and trend CMP-54, sources, visitor list as they chose to appear, sections opened, definitions; setting "How I appear to others" |
| Data | PRO-E10 |
| Actions | PRO-P44, PRO-P45 |
| States | Empty: "Visits to your profile will be counted here." Few: "Groups appear from 10 visitors, to protect people." Own setting private: "You visit privately, so you see totals only." |
| Small screen | Chart becomes a table by week |
| Accessibility extras | Each chart has a table |
| Analytics events | `view_mode_changed` |
| Features | PRO-F09 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S15.view_mode | When I open a profile, show | Radio | Yes | Type of person | My name; type of person; nothing | — | Effect on own list is stated |

### PRO-S16 Languages

| Aspect | Specification |
|---|---|
| Route | `/profile/languages`, `/profile/languages/{lang}` |
| Purpose | Keep translations |
| Access | Owner |
| From / to | PRO-S02 / PRO-S09 |
| Layout | LT-FORM, original and translation side by side |
| Components | Language list with state; text pairs; "Draft by machine" label CMP-45; publish |
| Data | PRO-E01 |
| Actions | PRO-P46, PRO-P47, PRO-P48, PRO-P49 |
| Validation | Autosave |
| States | Empty: "Add a language so that more readers understand you. Facts and dates stay the same." Out of date: "You changed the English text on 3 January." |
| Small screen | Original above, folded |
| Accessibility extras | Each text field carries its language and direction |
| Analytics events | `profile_language_published` with language |
| Features | PRO-F10 |

| ID | Label | Type | Req. | Default | Validation and limits | Error message | Notes |
|---|---|---|---|---|---|---|---|
| PRO-S16.language | Language to add | Select | Yes | Empty | Up to 5 in total | You can have 5 languages | — |
| PRO-S16.text | Translation (one per text) | As the original | No | Empty or machine draft | Limits of the original | — | Empty falls back to the main language |

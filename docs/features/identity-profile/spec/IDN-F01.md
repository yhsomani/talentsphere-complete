# IDN-F01 Registration and age gate

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

> **Proposed, not approved:** GAP-444 adds a review for suspected under-age accounts. See the [gap register](../../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour). The requirements below are unchanged.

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

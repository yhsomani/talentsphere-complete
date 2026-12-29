# IDN-F02 Sign-in and sessions

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

> **Proposed, not approved:** GAP-441 adds protection against recycled or swapped phone numbers. See the [gap register](../../../01-product/GAP_REGISTER.md#5-proposed-product-behaviour). The requirements below are unchanged.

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

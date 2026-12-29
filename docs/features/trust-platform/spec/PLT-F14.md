# PLT-F14 Mobile apps

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

The installable web app serves phones from R1. Native apps begin in R4 for what the web does less well: reliable push, larger offline packs, camera check-in and background upload.

| Aspect | Specification |
| --- | --- |
| Objective | Native capability where the web is not enough, with the same account and rules |
| Users | People who mainly use a phone: learners, candidates, recruiters on the move |
| User story | PLT-F14.U1 As a candidate, I tap a push message and land on the interview, not the home page.<br>PLT-F14.U2 As a learner, I download a course and play it with the screen off.<br>PLT-F14.U3 As a person with an old phone, I am told early when a version ends. |
| Preconditions | Android 10 or iOS 16 or newer (config); signed in |
| Trigger | App opened, link tapped, push received |
| Main flow | 1. The person signs in with the same methods, with device biometrics as a local unlock.<br>2. The app registers its push address after an explained request.<br>3. Links to platform addresses open the matching screen in the right context.<br>4. Offline packs and uploads run in the background. |
| Alternative flows | a. **Link to a screen the app does not have:** opens in the browser with the session kept.<br>b. **Old version:** notice 60 days before the end; after the end a page explains the update and links to the web.<br>c. **Lost phone:** the person ends the device in security settings; packs become unreadable. |
| Result (postconditions) | Same data and permissions as on the web |
| Rules (IDs) | PLT-B02, PLT-B06, PLT-B31, PLT-B44 |
| Input | Device model class, app version, push address, language |
| Output | Screens, push, background work |
| Permissions | Device permissions asked only when a function needs them; camera, microphone, storage, notifications |
| Validation | App version checked at start and once a day |
| Errors (user-visible outcome) | Push switched off in the system: the settings page says so and opens the system setting |
| Edge cases | Two accounts on a family phone (one signed in at a time, push stops at sign-out); lock screen (text follows PLT-B06); store review delays a fix (a flag switches the function off); digital purchases follow the store's rules by configuration |
| Depends on | PLT-F08 |
| Integrations (INT and event IDs) | INT-40; push services through the adapter of PLT-F01 |
| Screens / Data / API (IDs) | PLT-S26, and the small-screen form of every other screen / PLT-E24, PLT-E23 / PLT-P83, PLT-P84, PLT-P85 |

| ID | The system must |
| --- | --- |
| PLT-F14.R1 | Open any platform link on its screen, after sign-in if needed, and keep the target through sign-in |
| PLT-F14.R2 | Keep tokens in the system's secure storage and end them when the device is removed |
| PLT-F14.R3 | Read the minimum version by platform from configuration, and block only below it |
| PLT-F14.R4 | Stop push to a device within 1 minute of sign-out |
| PLT-F14.R5 | Start to a usable home within 3 seconds on a phone with 3 GB of memory (95th percentile target) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F14.A1 | Given a push about an interview in an organization context, when it is tapped, then the interview opens in that context | PLT-F14.T1 | E2E |
| PLT-F14.A2 | Given a version below the minimum, when the app starts, then the update page appears with a web link, and unsent offline work is kept | PLT-F14.T2 | E2E |
| PLT-F14.A3 | Given a signed-out phone, when a message arrives for the account, then no push is shown on it | PLT-F14.T3 | security |
| PLT-F14.A4 | Given large system text and a screen reader, when the main paths are used, then no text is cut and every control has a name | PLT-F14.T4 | accessibility |

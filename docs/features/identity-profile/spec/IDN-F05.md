# IDN-F05 Capabilities and context switching

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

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

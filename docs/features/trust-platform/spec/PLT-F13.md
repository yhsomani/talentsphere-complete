# PLT-F13 Help and guidance

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | People solve most questions where they are, and reach a person when they cannot |
| Users | Everyone; help editors |
| User story | PLT-F13.U1 As a member, I open help on a page and see articles about that page.<br>PLT-F13.U2 As a new recruiter, I take a short tour and leave it when I want.<br>PLT-F13.U3 As an editor, I see which searches find nothing. |
| Preconditions | None; public articles need no sign-in |
| Trigger | Help button, link in an error, first visit to a complex page |
| Main flow | 1. Help opens beside the page with up to 5 fitting articles.<br>2. The person searches or reads.<br>3. They say whether it helped.<br>4. "Contact support" is always visible and carries the page and error reference into the ticket. |
| Alternative flows | a. **Tour:** up to 5 steps, can be left and reopened.<br>b. **AI answer (R3):** a short answer built only from published articles, with links and a label. |
| Result (postconditions) | Question answered, or a ticket with context |
| Rules (IDs) | PLT-B43, PLT-B26 |
| Input | Page ID, search words, feedback |
| Output | Articles, tours, ticket link |
| Permissions | Public; `platform.help.manage` |
| Validation | An article has an owner, audience, language and a review date at most 12 months ahead |
| Errors (user-visible outcome) | Help cannot load: contact details stay visible |
| Edge cases | Article for a feature the person cannot use (says who can grant it); article older than its review date (marked for the editor, not the reader); person signed out |
| Depends on | TRS-F05 |
| Integrations (INT and event IDs) | INT-41 for the article index; INT-42 for the AI answer |
| Screens / Data / API (IDs) | PLT-S24, PLT-S25, TRS-S09 / PLT-E21 / PLT-P78, PLT-P79, PLT-P80, PLT-P81, PLT-P82 |

| ID | The system must |
| --- | --- |
| PLT-F13.R1 | Show articles linked to the current screen and context in the person's language |
| PLT-F13.R2 | Keep "Contact support" one step away on every help page |
| PLT-F13.R3 | Start a tour at most once by itself, never over a form in use, and keep it closed when it was closed |
| PLT-F13.R4 | List searches without result and articles with under 50% helpful votes (at least 20 votes) for editors each week |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F13.A1 | Given the job form, when help opens, then articles on job posting come first | PLT-F13.T1 | UI |
| PLT-F13.A2 | Given a tour closed at step 2, when the person returns, then it does not start again and can be opened from help | PLT-F13.T2 | E2E |
| PLT-F13.A3 | Given a keyboard and a screen reader, when a tour runs, then each step is announced, reachable and can be closed with Escape | PLT-F13.T3 | accessibility |

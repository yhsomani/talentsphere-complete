# TRS-F05 Support desk

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

Targets for a first human answer (config): account locked or payment problem 4 hours, blocked work with a deadline today 4 hours, other 24 hours, feedback 72 hours. Staffed hours are shown beside the target.

| Aspect | Specification |
| --- | --- |
| Objective | Solve a person's problem quickly without giving staff standing access to private data |
| Users | Everyone; support staff |
| User story | TRS-F05.U1 As a member, I ask for help and follow the answer in one thread.<br>TRS-F05.U2 As a support agent, I ask to see the page that fails, with the person's consent.<br>TRS-F05.U3 As a member, I see who looked at my account, when and why, and I can stop it.<br>TRS-F05.U4 As a person who cannot sign in, I can still get help. |
| Preconditions | For access: an open ticket on which the agent works |
| Trigger | "Contact support" in help, an error page, a notice or the account menu |
| Main flow | 1. The person describes the problem; matching help articles are offered and can be skipped.<br>2. The ticket gets a category, priority and target time.<br>3. An agent answers.<br>4. If the agent must see the account, they request named areas for 15, 30 or 60 minutes with a reason.<br>5. The person approves in the app after a step-up check.<br>6. The agent sees the approved areas read-only; the person sees a banner and can end it.<br>7. The access ends, and a list of what was opened is attached to the ticket.<br>8. The ticket is solved and the person rates the help. |
| Alternative flows | a. **Assisted change:** the agent proposes a change; the person sees it and confirms it on their own screen.<br>b. **Cannot sign in:** email with a code opens a ticket limited to recovery; no account fact is confirmed in the thread.<br>c. **Person cannot consent because they cannot sign in:** a second staff member approves access to basic account state only, and the person is told by email.<br>d. **Emergency access:** two security staff members, a reason, at most 30 minutes, then the person is told and privacy staff review it within 2 working days.<br>e. **Organization ticket:** an `org_admin` consents for organization settings only, never for a member's personal data. |
| Result (postconditions) | Problem answered; access ended; complete record |
| Rules (IDs) | TRS-B12, TRS-B15, TRS-B16, TRS-B17, TRS-B18 |
| Input | Category, subject, description, files, consent |
| Output | Thread, access record, satisfaction rating |
| Permissions | Person: `trust.ticket.create`. Staff: `trust.ticket.read`, `trust.ticket.reply`, `trust.access_grant.request`, `trust.access_grant.approve`, `trust.break_glass.use`; consent of the person |
| Validation | Areas come from a closed list; messages, assessment answers, payout numbers, identity documents and secrets are never in it |
| Errors (user-visible outcome) | Access refused or not answered: the agent continues by asking for a description or screenshots. A ticket is never closed because access was refused. |
| Edge cases | The person withdraws consent in the middle; the account is under a trust case (the agent sees "Trust case open" only); guardian of a minor; agent changes during access (the grant does not move) |
| Depends on | TRS-F06 |
| Integrations (INT and event IDs) | INT-40; account recovery is carried out by IDN-F04 |
| Screens / Data / API (IDs) | TRS-S02, TRS-S09, TRS-S10, TRS-S11, TRS-S12, TRS-S13 / TRS-E06, TRS-E07 / TRS-P20, TRS-P21, TRS-P22, TRS-P23, TRS-P24, TRS-P25, TRS-P26, TRS-P27, TRS-P28, TRS-P29 |

| ID | The system must |
| --- | --- |
| TRS-F05.R1 | Create a ticket from any account state, including signed out, with a reference and target time |
| TRS-F05.R2 | Refuse account data to an agent without an active grant for that person, area and ticket |
| TRS-F05.R3 | End a grant within 10 seconds when its time limit passes, the ticket is solved, the person ends it, or the agent's role changes |
| TRS-F05.R4 | Record every page and record opened under a grant, and show the person the list in plain words |
| TRS-F05.R5 | Offer no function that opens a session as another person |
| TRS-F05.R6 | Detect card numbers, passwords and identity numbers typed into a ticket, hide them and warn the writer |
| TRS-F05.R7 | Reopen a solved ticket when the person replies within 14 days, with its history |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| TRS-F05.A1 | Given an agent without a grant, when they call the account view for a person, then only the ticket-safe fields return and the attempt is logged | TRS-F05.T1 | security |
| TRS-F05.A2 | Given a request for "applications list, 30 minutes", when the person agrees, then the agent can open that list and nothing else, and after 30 minutes gets a refusal | TRS-F05.T2 | E2E |
| TRS-F05.A3 | Given an active grant, when the person presses "Stop access", then the agent's requests fail within 10 seconds | TRS-F05.T3 | integration |
| TRS-F05.A4 | Given emergency access by two people, when it ends, then the person is told and a privacy review task exists | TRS-F05.T4 | integration |
| TRS-F05.A5 | Given a person who refuses access, when the agent works on, then the ticket stays open and its target is unchanged | TRS-F05.T5 | API |
| TRS-F05.A6 | Given a card number in a message, when it is sent, then staff see it masked and it is not stored in clear | TRS-F05.T6 | security |

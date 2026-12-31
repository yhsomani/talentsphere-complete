# IDN-F07 Consent and preference centre

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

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
| `recording` | Before each recorded session or interview | Recording of the person stops; an existing recording follows the rule of the session's owner, stated at the time |
| `external_ai_training` | Never asked by default; only for a separate named programme | Data leaves the next training set. The person is told that trained models are not undone |
| `equality_monitoring` | On the optional equality questions after applying (REC-F12) | The answers are deleted; group figures already published stay |
| `research` | Before a study | No further use in research |
| `partner_sharing` | Before anything goes to a partner for its own use | Sharing stops |
| `pay_insight` | When an accepted offer could add to pay figures | The person's point leaves later figures |
| `alumni_link` | On accepting an alumni invitation | The link to the institution ends |
| `marketing_email`, `marketing_sms` | Settings, one per channel | Promotional messages on that channel stop |
| `model_training` | Only for a separate named programme, for an own model | Data leaves the next training set |
| `terms` | Accepting the terms; a record only, not a switch | Not withdrawn here; closing the account ends it |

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
| Screens / Data / API (IDs) | IDN-S14 / IDN-E10 / IDN-P50, IDN-P51, IDN-P52; new terms: IDN-S25 / IDN-E01 / IDN-P85, IDN-P86, IDN-P87 |

| ID | The system must |
| --- | --- |
| IDN-F07.R1 | Store each decision as a new entry with purpose, decision, notice version, language, time and place of asking, and never change an entry |
| IDN-F07.R2 | Present "Yes" and "No" with equal size, contrast and number of steps, and no preselected answer |
| IDN-F07.R3 | Refuse processing for a purpose from the moment of withdrawal when IDN is asked, have every consumer check it at each use, and have data derived only for that purpose deleted within 24 hours |
| IDN-F07.R4 | Show the effect text of the purpose before a withdrawal is applied |
| IDN-F07.R5 | Pause a purpose for every person whose last decision was for an older version when the new version is marked material |
| IDN-F07.R6 | Hide and refuse `analytics`, `recommendations`, `recruiter_discovery`, `talent_pool`, `marketing_email`, `marketing_sms`, `research`, `partner_sharing`, `pay_insight`, `model_training` and `external_ai_training` for people under 18 |
| IDN-F07.R7 | List processing that needs no consent separately, with its reason |
| IDN-F07.R8 | Accept a consent decision only from the person's own session, or from a linked guardian where IDN-F09 asks for the guardian's consent. No other adult account, staff member or helper can answer for a person |
| IDN-F07.R9 | Let a person decline new terms: the account keeps sign-in, export, deletion, appeal, support and running paid obligations, and also reporting, blocking, muting, withdrawing a consent and cancelling, and every other write waits for acceptance; for a teenager the guardian is asked and both are told the effect (GAP-452) |
| IDN-F07.R10 | Process nothing that needs consent for a visitor without an account, who has no consent record: no non-essential cookie and no analytics tied to the visitor, until counsel decides how a visitor's consent is recorded (CF-19) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| IDN-F07.A1 | Given `recruiter_discovery` is agreed and the person is in search, when it is withdrawn, then the next consent check refuses and the next candidate search omits the person | IDN-F07.T1 | integration |
| IDN-F07.A2 | Given a new material version, when it is published, then the purpose is paused and earlier entries are unchanged | IDN-F07.T2 | integration |
| IDN-F07.A3 | Given a consent prompt, when it is inspected, then no answer is preselected and both choices take one action | IDN-F07.T3 | UI |
| IDN-F07.A4 | Given a teen account, when consent to `analytics` is sent to the API, then it is refused | IDN-F07.T4 | API |
| IDN-F07.A5 | Given the event consumer was down for 1 hour, when it returns, then it applies the withdrawal before any other personal processing | IDN-F07.T5 | integration |
| IDN-F07.A6 | Given a consent request, when another adult account tries to answer it, then it is refused | IDN-F07.T6 | security |
| IDN-F07.A7 | Given new terms and a person with a running paid booking, when they decline, then the booking can be completed and export works, and new purchases are refused | IDN-F07.T7 | integration |
| IDN-F07.A8 | Given a visitor without an account, when any page is used, then no non-essential cookie is set and no analytics event is tied to the visitor | IDN-F07.T8 | security |
| IDN-F07.A9 | Given a teen and new material terms, when the teen tries to accept them, then it is refused and the state is `waiting_guardian` until a linked guardian accepts or declines | IDN-F07.T9 | integration |

# SOC-F11 Warm introductions

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Reach someone through a person both sides know, with everyone's agreement |
| Users | Job seekers, founders, professionals aged 18 or older |
| User story | SOC-F11.U1 As a job seeker I ask a shared contact to introduce me. <br>SOC-F11.U2 As the shared contact I pass it on with my own note, or refuse without a scene. <br>SOC-F11.U3 As the target I decide before any contact |
| Preconditions | The contact is connected to both; the target accepts introductions |
| Trigger | "Ask for an introduction" on a profile |
| Main flow | 1. The person chooses one shared contact and states purpose and message. <br>2. The contact reads it and forwards it with their own note. <br>3. The target reads both and accepts. <br>4. A group conversation of the three opens |
| Alternative flows | The contact or target refuses or stays silent: the asker sees "Not possible at this time" at expiry. The asker cancels |
| Result | A conversation all three agreed to, or nothing |
| Rules | SOC-B05, SOC-B28, SOC-B29 |
| Input | Contact, target, purpose, message, contact's note |
| Output | Request state; conversation |
| Permissions | `social.introduction.request` |
| Validation | Message 50 to 1,000 characters; purpose from the list job, advice, venture, collaboration, other |
| Errors | "You already have 5 open requests" |
| Edge cases | A connection ends before forwarding: the request expires. A second contact cannot be asked for the same target while the first request is open. A block at any stage ends it silently |
| Depends on | SOC-F01, MSG-F01 |
| Integrations | INT-34, INT-40 |
| Screens / Data / API | SOC-S01, SOC-S02, SOC-S15 / SOC-E13, SOC-E14 / SOC-P52, SOC-P53, SOC-P54, SOC-P55, SOC-P60 |

| ID | The system must |
| --- | --- |
| SOC-F11.R1 | List only shared contacts whose connection list the asker may see |
| SOC-F11.R2 | Contact the target only after the shared contact forwards the request |
| SOC-F11.R3 | Open a conversation only after the target accepts |
| SOC-F11.R4 | Report a refusal and a missing answer with the same words and at the same moment, the expiry date |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| SOC-F11.A1 | Given a shared contact, when the request is forwarded and accepted, then one conversation with three people exists | SOC-F11.T1 | E2E |
| SOC-F11.A2 | Given the contact refuses, when the asker looks before the expiry date, then the state is "Waiting" | SOC-F11.T2 | API |
| SOC-F11.A3 | Given a target who does not accept introductions, when the asker opens the profile, then no introduction action is offered and a forced call is refused | SOC-F11.T3 | security |

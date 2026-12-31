# CRD-F05 Identity verification

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Confirm that a real person stands behind a high-trust role or a controlled exam, and keep the least data |
| Users | Sellers, mentors, instructors, controlled-exam takers, anyone who wishes |
| User story | CRD-F05.U1 As a mentor, I want to prove who I am without giving my papers to TalentSphere, so that people trust me and my data is safe |
| Preconditions | Adult account; consent for this purpose |
| Trigger | A feature that needs it, or "Verify my identity" in settings |
| Main flow | 1. The page says why it is needed, what the provider does, what TalentSphere keeps and the alternative.<br>2. The person consents and goes to the provider.<br>3. The provider checks a document and that the person is present.<br>4. A signed message brings the result.<br>5. The account shows "Identity checked" with month and year |
| Alternative flows | The name differs: staff see only the two names and the match result, and decide. The automatic check fails 3 times or the person cannot use it: a manual check by video call with the provider, in which the document is shown and never uploaded, copied or recorded. The person refuses: functions that do not need it stay open |
| Result | A yes or no with a date; no documents on the platform |
| Rules | CRD-B15, CRD-B16, CRD-B17 |
| Input | Consent, country, legal name for comparison |
| Output | Result, name match, adult yes or no, expiry |
| Permissions | `credentials.identity_check.start` for oneself; `credentials.identity_check.review` for exceptions |
| Validation | Provider messages are accepted only with a valid signature and a known reference |
| Errors | "The check could not be completed. This does not affect your account. You can try again or ask for a manual check" |
| Edge cases | One identity on two accounts: the provider's repeated-person mark opens a case; no automatic block. The person's name has one word or another script: a manual comparison. Withdrawn consent: the result is deleted and roles that need it are paused after notice |
| Depends on | IDN-F07 |
| Integrations | Identity-check provider behind the CRD adapter; CRD-V03, IDN-V05; INT-55 |
| Screens / Data / API | CRD-S11, CRD-S14 / CRD-E06 / CRD-P35, CRD-P36, CRD-P37, CRD-P38 |

| ID | The system must |
| --- | --- |
| CRD-F05.R1 | Store only the fields of CRD-B15, hold the entered `legal_name` only until the name match is decided (at most 30 days, config; to be confirmed by counsel), and reject a provider message that contains more than the agreed fields |
| CRD-F05.R2 | Explain before consent what is checked, who checks it, what is kept and what happens on refusal |
| CRD-F05.R3 | Offer at least two document types and a manual route in every country where the feature is open |
| CRD-F05.R4 | Show others only "Identity checked" and month and year, and only if the person's role requires it or they choose it |
| CRD-F05.R5 | Expire the result after 24 months (config) with notice 60 and 14 days before |
| CRD-F05.R6 | Treat a failed check as private and give no restriction because of it alone |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CRD-F05.A1 | Given a passed check, when the stored record is inspected, then it has no document number, image or face data | CRD-F05.T1 | security |
| CRD-F05.A2 | Given a provider message with a wrong signature, when it arrives, then it is refused and logged | CRD-F05.T2 | security |
| CRD-F05.A3 | Given the same provider message twice, when both are processed, then one result and one CRD-V03 exist | CRD-F05.T3 | integration |
| CRD-F05.A4 | Given a married name on the document and another on the profile, when staff approve, then the check passes and both names stay private | CRD-F05.T4 | E2E |
| CRD-F05.A5 | Given a person withdraws consent, when it is processed, then the result is gone and the affected roles were told first | CRD-F05.T5 | integration |

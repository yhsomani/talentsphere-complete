# PRO-F10 Multilingual profile

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let readers in several languages understand one profile, without several sets of facts |
| Users | International and regional-language users |
| User story | PRO-F10.U1 As a Hindi speaker I want my summary in Hindi and English so that both readers understand it.<br>PRO-F10.U2 As a reader I want to know if a text was translated by a machine so that I read it with care |
| Preconditions | Profile with a main language |
| Trigger | "Add a language" |
| Main flow | 1. The person picks a language.<br>2. The editor shows main text and translation side by side.<br>3. They write, or ask for a machine draft and check it.<br>4. They publish the language.<br>5. Readers see the version that fits their language and can switch |
| Alternative flows | Main text changed: affected translations are marked "Out of date" and still shown.<br>Remove a language: its texts are deleted; facts stay |
| Result (postconditions) | Translation stored per field with state |
| Rules (IDs) | PRO-B21, PRO-B31 |
| Input | Language, texts |
| Output | Profile in the reader's language |
| Permissions | `profile.profile.update`; `ai_assistance` consent for drafts |
| Validation | Up to 5 languages (config). Same length limits as the main text |
| Errors (user-visible outcome) | Draft not available: "Write it yourself or try later" |
| Edge cases | Right-to-left languages show mixed text in the right order. Name in another script is an own field, not a translation. Audience rules follow the section for all languages |
| Depends on | PRO-F02, PLT-F12 |
| Integrations (INT and event IDs) | INT-41, INT-42; produces PRO-V01 |
| Screens / Data / API (IDs) | PRO-S10, PRO-S16 / PRO-E01, PRO-E02, PRO-E03, PRO-E04 / PRO-P46, PRO-P47, PRO-P48, PRO-P49 |

| ID | The system must |
| --- | --- |
| PRO-F10.R1 | Keep facts once and store translations only for text fields |
| PRO-F10.R2 | Label machine drafts until the person confirms them, and show no unconfirmed draft to others |
| PRO-F10.R3 | Fall back to the main language field by field with a language label |
| PRO-F10.R4 | Mark a translation "Out of date" when its main text changes |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PRO-F10.A1 | Given a Hindi summary and an English-only job text, when a Hindi reader opens the page, then the summary is Hindi and the job text is English with a label | PRO-F10.T1 | E2E |
| PRO-F10.A2 | Given an unconfirmed machine draft, when another person opens the page in that language, then the main language is shown | PRO-F10.T2 | API |
| PRO-F10.A3 | Given a section set to "only me", when a translation of it is published, then nobody else sees either text | PRO-F10.T3 | security |

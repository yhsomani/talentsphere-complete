# PLT-F12 Localization

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | People use the product in their own language and formats, with rules that fit their place |
| Users | Everyone; translators |
| User story | PLT-F12.U1 As a Hindi reader, I use the main paths completely in Hindi.<br>PLT-F12.U2 As a person in India, I see ₹12,50,000 and not ₹1,250,000.<br>PLT-F12.U3 As a translator, I see each text in its place and what changed. |
| Preconditions | Language active in configuration |
| Trigger | First visit, language change, new interface text, new country |
| Main flow | 1. The first language comes from the browser; the person can change it at any time.<br>2. Interface text loads by language and version.<br>3. Dates, numbers, money, plurals and sorting follow the locale.<br>4. New source text enters the translation list; a translator writes, a second one reviews, and it is published without a release. |
| Alternative flows | a. **Missing text:** fallback as in PLT-B41, and an entry in the list of missing texts.<br>b. **Content in another language:** shown in its own language with a language mark and "Show translation", labelled as automatic.<br>c. **Country rule:** features, consent texts, currencies and required fields follow the country settings from TRS-F07. |
| Result (postconditions) | Consistent language and format in app, email and documents |
| Rules (IDs) | PLT-B41, PLT-B42, TRS-B19 |
| Input | Language, region, time zone, number format, translation text |
| Output | Localized interface, messages and documents |
| Permissions | Own preferences; `platform.translation.manage` |
| Validation | Placeholders in a translation equal those in the source; a language goes live at 100% of the texts on the main paths and 95% in total (config) |
| Errors (user-visible outcome) | Language pack cannot load: English is shown with a notice, and the choice is kept |
| Edge cases | Hindi text longer than English (layouts allow 40% more length); names in one word or five; Latin digits in Hindi; a right-to-left quote in an English page; sorting of mixed scripts |
| Depends on | TRS-F07 |
| Integrations (INT and event IDs) | INT-43 for skill names; consumes SKL-V04, TRS-V03 |
| Screens / Data / API (IDs) | PLT-S22, PLT-S23 / PLT-E20 / PLT-P74, PLT-P75, PLT-P76, PLT-P77 |

| ID | The system must |
| --- | --- |
| PLT-F12.R1 | Launch R1 in English and Hindi for all R1 paths, emails and legal texts |
| PLT-F12.R2 | Keep every interface text outside the code, with a key, a description and a length limit |
| PLT-F12.R3 | Format numbers, money, dates, lists and plurals by locale, with Indian grouping for `en-IN` and `hi-IN` |
| PLT-F12.R4 | Use logical directions in every layout so that a right-to-left language can be switched on without a redesign, checked with a mirrored test language |
| PLT-F12.R5 | Mark the language of each content item, so that screen readers and search use it |
| PLT-F12.R6 | Accept any Unicode name of 1 to 200 characters and never split it by itself |
| PLT-F12.R7 | Store the language and version of each consent text that a person accepted, and show it in that language later |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F12.A1 | Given Hindi, when a person goes from registration to a sent application, then no English interface text appears | PLT-F12.T1 | E2E |
| PLT-F12.A2 | Given ₹1250000, when it is shown in `en-IN`, then it reads ₹12,50,000 | PLT-F12.T2 | unit |
| PLT-F12.A3 | Given a consent text that is missing in the chosen language, when consent is asked, then the person is told and can read the English text before deciding | PLT-F12.T3 | UI |
| PLT-F12.A4 | Given the mirrored test language, when the main pages are drawn, then no text is cut and navigation is mirrored | PLT-F12.T4 | UI |
| PLT-F12.A5 | Given the name "Madhavi", when a form asks for a name, then one word is accepted | PLT-F12.T5 | unit |

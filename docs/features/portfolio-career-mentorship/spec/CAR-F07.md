# CAR-F07 Offer comparison

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let a person compare offers on the whole package and on what matters to them, privately. |
| Users | Candidates with one or more offers, on or outside the platform. |
| User story | CAR-F07.U1 As a graduate with two offers I want to see certain money apart from a possible bonus so that the larger headline does not mislead me.<br>CAR-F07.U2 As a candidate I want private notes on each offer so that I can think over a few days. |
| Preconditions | 18 or older. |
| Trigger | "Compare" on an offer, or "Compare offers" in the applications area. |
| Main flow | 1. The person adds up to 5 offers (config), prefilled from TalentSphere offers or typed.<br>2. For each they give pay parts, benefits, place, travel and conditions.<br>3. The system shows certain first-year money, conditional money at target, certain second-year money and yearly costs the person entered.<br>4. It lists items without a money value side by side and marks conditions to read: service agreement, repayment of a bonus, notice period, probation.<br>5. The person rates how each offer fits what matters to them and writes notes. |
| Alternative flows | A. Compare one offer with the current job.<br>B. Different currencies: shown apart; the person may enter a rate, which is shown with its date.<br>C. Export to a private file.<br>D. Delete the comparison. |
| Result | A private comparison. No winner is named. |
| Rules | CAR-B14, CAR-B15, CAR-B19 |
| Input | Fixed pay, guaranteed and target variable pay, joining bonus and repayment terms, employer contributions, allowances, equity as text, costs, leave, place, mode, travel time, growth, team, deadline, ratings, notes. |
| Output | Table, totals with their parts, list of conditions, open questions to ask the employer. |
| Permissions | Owner only. No staff access outside a logged support grant. |
| Validation | Amounts zero or more, up to 13 digits in minor units. Guaranteed variable not above target variable. Rating 1 to 5 for each chosen factor. |
| Errors | Offer changed by the employer after copying: "This offer changed on …. Update your copy?" |
| Edge cases | An offer expires while comparing: the deadline is shown at the top; the comparison does not extend it. Pay quoted as "cost to company": the page explains that employer contributions are part of it and asks for the split. Hourly or stipend offers: converted with the hours or months the person confirms. |
| Depends on | REC-F07. |
| Integrations (INT and event IDs) | Reads the person's own offers from REC on request; consumes REC-V04; INT-36 |
| Screens / Data / API | CAR-S10 / CAR-E07 / CAR-P27, CAR-P28, CAR-P29, CAR-P30 |

| ID | The system must |
| --- | --- |
| CAR-F07.R1 | Compute certain first-year money as fixed pay + guaranteed variable + joining bonus + cash allowances, and certain second-year money without the joining bonus. |
| CAR-F07.R2 | Show conditional money (target variable minus guaranteed part), employer contributions and equity in separate rows that are never added to certain money. |
| CAR-F07.R3 | State that figures are before tax and that this is not tax or legal advice. |
| CAR-F07.R4 | Never name a best offer, and never total the person's ratings. |
| CAR-F07.R5 | Encrypt comparison content at field level and keep it out of search, analytics and staff views. |
| CAR-F07.R6 | Send a comparison to the assistant only when the person attaches it to one message. |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| CAR-F07.A1 | Given fixed INR 1,000,000, guaranteed variable 50,000, target variable 200,000 and joining bonus 100,000, when computed, then certain first year is 1,150,000, conditional is 150,000 and certain second year is 1,050,000. | CAR-F07.T1 | unit |
| CAR-F07.A2 | Given an INR and an EUR offer without a rate, when shown, then amounts stay in their currency and no combined order is offered. | CAR-F07.T2 | UI |
| CAR-F07.A3 | Given the recruiter of one offer, when they query any route, then nothing shows that a comparison exists. | CAR-F07.T3 | security |
| CAR-F07.A4 | Given the owner deletes a comparison, when 24 hours have passed, then its content is not in the live database. | CAR-F07.T4 | integration |

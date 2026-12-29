# MNT-F01 Mentor profile and onboarding

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | Let a suitable person become bookable with clear limits, and keep others out with a reason. |
| Users | Mentors; `staff_verification`. |
| User story | MNT-F01.U1 As an experienced engineer I want to state what I can and cannot help with so that people book me for the right thing.<br>MNT-F01.U2 As a recent graduate I want to mentor as a near peer without pretending to be a veteran.<br>MNT-F01.U3 As a reviewer I want evidence, declarations and checks on one page so that I decide fairly. |
| Preconditions | Signed-in adult with a public profile page. |
| Trigger | "Become a mentor". |
| Main flow | 1. The person reads the duties and limits.<br>2. They choose a kind, up to 8 topics with proof, languages and who they want to help.<br>3. They write what they do and do not cover, and declare employer and interests.<br>4. They complete the identity check and accept the conduct terms.<br>5. They create at least one offering: length, format, price or free, instant or by request.<br>6. They set weekly hours in the calendar and submit.<br>7. A reviewer decides within 5 working days (config) with a reason.<br>8. The mentor becomes bookable. |
| Alternative flows | A. Changes requested: the parts are marked; the person submits again.<br>B. Rejected: reason, appeal route, new application after 30 days.<br>C. Paid offering without an active seller account: it stays a draft; free offerings can open.<br>D. Pause until a date: no new bookings, existing ones stay.<br>E. Stop mentoring: future bookings are cancelled with full refunds after a warning that counts them. |
| Result | Status `approved`, capability `mentor` active, profile in search. |
| Rules | MNT-B01, MNT-B02, MNT-B03, MNT-B04, MNT-B05, MNT-B06, MNT-B09 |
| Input | Kind, topics, proof, languages, about, scope, exclusions, declarations, offerings, terms acceptance. |
| Output | Mentor page, decision notice, dashboard. |
| Permissions | `mentorship.offering.manage`, `mentorship.offering.publish`; decision: `mentorship.mentor.review`. |
| Validation | About 100 to 2,000 characters. Scope and exclusions 20 to 500 each. Offering title 5 to 80. Length 15, 30, 45, 60 or 90 minutes. Price inside MNT-B06. |
| Errors | Topic without proof: "Add proof or a confirmed job for this topic, or remove it." Promise of a job found: the sentence is marked with MNT-B04. |
| Edge cases | Proof behind a topic is revoked: the topic is hidden and the mentor told; with no topic left the profile is paused. The price changes while someone books: the held booking keeps its price. A reviewer knows the applicant: they pass the case on. |
| Depends on | PRO-F06, CRD-F05. |
| Integrations (INT and event IDs) | INT-29, INT-41, INT-50; MNT-V04; consumes CRD-V03, SKL-V02, IDN-V02; INT-43, INT-55 |
| Screens / Data / API | MNT-S01, MNT-S02, MNT-S10, MNT-S17 / MNT-E01, MNT-E02 / MNT-P01, MNT-P02, MNT-P03, MNT-P04, MNT-P05, MNT-P06, MNT-P07, MNT-P08, MNT-P09, MNT-P50, MNT-P52 |

| ID | The system must |
| --- | --- |
| MNT-F01.R1 | Refuse submission until identity check, one topic with proof, scope, exclusions, declarations, terms and one offering are present. |
| MNT-F01.R2 | Show the kind (`experienced` or `near_peer`), the proof behind each topic, the exclusions and the declared interests on the mentor page. |
| MNT-F01.R3 | Require a decision by a named reviewer who is not the applicant, with a reason in plain words. |
| MNT-F01.R4 | Show the mentor, before publishing a paid offering, the price, tax treatment, commission and net amount. |
| MNT-F01.R5 | Keep a paid offering in `draft` until the seller account is active. |
| MNT-F01.R6 | Ask for a renewed declaration every 12 months, with notices 30 and 7 days before, and pause new bookings if it is missing. |
| MNT-F01.R7 | Remove a mentor who is not `approved` from search within 10 seconds and publish MNT-V04. |
| MNT-F01.R8 | When a mentor retires an offering, keep confirmed bookings, decline pending requests with a notice and take the offering out of search (GAP-501) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| MNT-F01.A1 | Given a complete application, when a reviewer approves it, then the capability is active, the page is public and the audit log holds the reviewer and reason. | MNT-F01.T1 | E2E |
| MNT-F01.A2 | Given no identity check, when the person submits, then it is refused with a link to the check. | MNT-F01.T2 | API |
| MNT-F01.A3 | Given a reviewer who is the applicant, when they decide, then the answer is 403. | MNT-F01.T3 | security |
| MNT-F01.A4 | Given a paid offering and no active seller account, when it is activated, then it stays a draft with the missing step named. | MNT-F01.T4 | integration |
| MNT-F01.A5 | Given an approved mentor with 3 future bookings, when they stop mentoring, then the 3 are cancelled with full refund cases and each mentee is told. | MNT-F01.T5 | integration |
| MNT-F01.A6 | Given an offering with a confirmed and a pending booking, when it is retired, then the confirmed one stays and the pending one is declined | MNT-F01.T6 | integration |

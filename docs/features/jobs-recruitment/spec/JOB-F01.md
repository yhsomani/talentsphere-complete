# JOB-F01 Job publishing

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

The checks run before publishing because a scam post does its damage in the first hours. Findings are of three kinds: "advice" (can be ignored), "fix" (must be corrected) and "hold" (a trust analyst decides). A finding always quotes the wording that caused it.

| Aspect | Specification |
| --- | --- |
| Objective | An employer publishes a complete, lawful and honest post in one sitting |
| Users | `recruiter`, `hiring_manager`, `agency_recruiter`; trust analysts for held posts |
| User story | JOB-F01.U1 As a recruiter I publish a structured post so that suitable people understand the job and apply.<br>JOB-F01.U2 As a recruiter I change a live post without misleading people who already applied.<br>JOB-F01.U3 As a job seeker I can trust that a post is real, current and free of charges.<br>JOB-F01.U4 As a trust analyst I decide on held posts with the findings in front of me |
| Preconditions | Active organization context with the permission; verified organization to publish |
| Trigger | "Post a job", "Duplicate", an approved requisition, or an edit of an existing post |
| Main flow | 1. The recruiter starts blank, from a previous post or from a requisition.<br>2. They complete the sections: role, place and mode, pay, requirements, selection process, questions, closing date.<br>3. The draft saves itself. Advice appears beside each field.<br>4. They open the preview as a candidate sees it.<br>5. They choose "Publish". All checks run.<br>6. With no "fix" or "hold" finding the post opens, linked to its hiring record and pipeline (REC-E01).<br>7. The post enters search and alerts |
| Alternative flows | "Fix" finding: publishing stops and focus goes to the field.<br>"Hold" finding or new employer: state `in_review`; the author sees the reason and expected time.<br>Staff ask for a change: state `needs_changes` with the text and the rule.<br>Edit after applications: locked fields are read-only with the reason; a change under JOB-B10 shows the notice that applicants will receive before it is saved.<br>Closing: the recruiter sees how many people have no answer, and chooses to keep deciding or to answer them now |
| Result | A numbered version is public, or the draft waits with a clear reason. All decisions are in the history |
| Rules | JOB-B01, JOB-B02, JOB-B03, JOB-B04, JOB-B05, JOB-B06, JOB-B07, JOB-B08, JOB-B09, JOB-B10, JOB-B11, JOB-B12, JOB-B21 |
| Input | The fields of form JOB-S13; for overseas work the registration number and document |
| Output | Public job page, search entry, structured data for search engines, post history |
| Permissions | `jobs.posting.create`, `jobs.posting.update`, `jobs.posting.publish`, `jobs.posting.close`; staff `jobs.posting.review` for held posts |
| Validation | Field limits in JOB-S13. At least 1 required skill and at most 10; at most 10 screening questions; closing date 1 to 90 days ahead |
| Errors | Not verified: "Your organization must be verified before this post can go live. Your draft is saved."<br>Limit used: number of open posts, and the choice to close one or change plan.<br>Changed by a colleague: both versions side by side |
| Edge cases | Organization loses verification or is restricted: open posts pause and applicants are told.<br>Two recruiters publish the same draft: the second gets the published state.<br>Same text published by another organization: "hold" as a possible copy.<br>Closing date passes while in review: the author is asked for a new date.<br>Role changed in the taxonomy: the post keeps its text and is remapped (INT-43) |
| Depends on | ORG-F05, SKL-F01, TRS-F04, TRS-F07 |
| Integrations | INT-35, INT-39, INT-40, INT-41, INT-43; publishes JOB-V01, JOB-V02, JOB-V05; consumes ORG-V01, ORG-V02, SKL-V04, TRS-V01, TRS-V02 |
| Screens / Data / API | JOB-S12, JOB-S13, JOB-S14, JOB-S17 / JOB-E01, JOB-E02, REC-E01 / JOB-P01, JOB-P02, JOB-P03, JOB-P04, JOB-P05, JOB-P06, JOB-P07, JOB-P08, JOB-P09, JOB-P10, JOB-P11, JOB-P51 |

| ID | The system must |
| --- | --- |
| JOB-F01.R1 | save a draft with only a title, and list every missing item when publishing is asked |
| JOB-F01.R2 | refuse to publish for an organization that is unverified, restricted or at its limit of open posts, and keep the draft |
| JOB-F01.R3 | require a pay range with currency and period, or one of these reasons: "Set by a public pay scale", "Commission only", "Client does not permit it"; and label the post "Pay not given" when one of these reasons is used. An unpaid internship is instead labelled "Unpaid" with its reason and publishes only after the check of CAM-B02 and CAM-B03 |
| JOB-F01.R4 | check every text field for requests for payment, documents or contact outside the platform, copied text, link domains that do not match the organization, and pay more than 3 times the upper quartile for the role and city (config), and return each finding with its kind and the quoted text |
| JOB-F01.R5 | check wording against the discrimination list for the work country and post language, suggest neutral wording, and allow an exception only with a legal basis and a staff decision |
| JOB-F01.R6 | refuse a post covered by JOB-B06 while the country setting blocks work abroad; once allowed, require and display the registration or permit reference for a post covered by JOB-B06, and hold it until staff have confirmed the reference |
| JOB-F01.R7 | create a new immutable version for every change to a published post, refuse changes to locked fields, and notify active applicants of changes under JOB-B10 within 15 minutes |
| JOB-F01.R8 | ask for confirmation that the job is open every 30 days, pause the post 7 days after an unanswered request, and show "Confirmed open on" with the date on the public page |
| JOB-F01.R9 | close the post at the end of the closing date in the time zone of the first work location, remove it from search within 10 seconds, and mark its page as closed |
| JOB-F01.R10 | show the number of undecided candidates before closing, and never change their status because of the closing itself |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| JOB-F01.A1 | Given a verified employer with more than 3 earlier posts and no findings / When the recruiter publishes / Then the post is open, appears in search within 60 seconds and version 1 is stored | JOB-F01.T1 | E2E |
| JOB-F01.A2 | Given a draft with "registration fee of INR 500" / When it is published / Then it is held, the sentence is quoted and nothing is public | JOB-F01.T2 | integration |
| JOB-F01.A3 | Given a post with one submitted application / When the lower pay bound is reduced / Then the change is refused with JOB-B09; and when the upper bound is raised a new version is stored and the applicant is notified | JOB-F01.T3 | API |
| JOB-F01.A4 | Given work abroad is allowed by configuration and a post in Dubai open to applicants in India without a registration number / When it is published / Then publishing stops at that field | JOB-F01.T4 | API |
| JOB-F01.A5 | Given a member without `jobs.posting.publish` / When they call publish / Then the answer is 403 and the draft is unchanged | JOB-F01.T5 | security |
| JOB-F01.A6 | Given two recruiters editing one draft / When the second saves with an old version / Then the answer is 412 and both texts are shown | JOB-F01.T6 | integration |
| JOB-F01.A7 | Given 12 undecided candidates / When the post reaches its closing date / Then it closes, all 12 keep their status and the recruiter receives the list of open answers | JOB-F01.T7 | integration |

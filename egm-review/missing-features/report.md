# Missing features and functionality: document review

Date: 2026-12-29. Documents only; no code was compared.
Method: one round of six independent reviewers (EGM review loop, Sonnet). One round does not mean the list is complete.

## Totals

93 findings: 7 blocker, 61 major, 25 minor. Three pairs overlap (guardian wrong-contact, drive cancellation, catalogue dependencies), so about 90 are distinct.
"Missing" means the reviewers' keyword searches found nothing; a differently worded rule could exist.

## Blockers (searched again by the lead; guardian items are one area)

| #   | Gap                                                                                                       | Where                                                       |
| --- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 1   | A recycled or swapped phone number can open the old account by text code                                  | features/identity-profile.md:229,244                        |
| 2   | A teenager cannot confirm, cancel or remove a guardian; a wrongly contacted person has no "This isn't me" | features/identity-profile.md:568-576; USER_JOURNEYS.md:667  |
| 3   | No child-safety reporting or emergency disclosure flow                                                    | features/trust-platform.md:45,54                            |
| 4   | No process for a suspected underage account                                                               | features/identity-profile.md:74                             |
| 5   | A restricted account inside a live paid contract, booking or event has no defined rights                  | ACCESS_CONTROL.md:42; features/campus-freelance-ventures.md |
| 6   | A possibly taken-over organization stays verified while its re-check fails or goes unanswered             | features/organizations-commerce.md:40,396                   |

The blockers are drafted as proposals GAP-441 to GAP-446 in `docs/01-product/GAP_REGISTER.md`. None is approved. The other findings, GAP-447 to GAP-530, were approved by the owner (OD-A17) and are written into the specifications.

## What was verified

Blockers and a sample of major findings (refund against subscription, breach notice type, incubator type, ban evasion, account lock states, CAR-F01, home blocks) were searched again. All other findings are as the reviewers reported them and are unverified.

## Decisions before any change

Most fixes add product, legal, security or money rules, so they need owner approval. The child-safety, age and guardian items also need counsel.

A repeated remark (all four feature-spec reviewers): the specifications have no "alternatives considered" section, which EGM's template asks for. It is a template difference, not a missing feature, and is not counted.

## Full reports

### Identity, profile, trust and platform

```text
**Result:** 18 findings: 4 Blocker, 12 Major, 2 Nit. Both target files, the persona, the standard, FEATURE_CATALOG, PRD, GAP_REGISTER and RISKS_AND_OPEN_DECISIONS were read in full. Nothing was edited.

  Short paths: IP = `/home/user/talentsphere-complete/docs/01-product/features/identity-profile.md`; TP = `.../docs/01-product/features/trust-platform.md`; other paths are under `.../docs/`. "Searched" means a regex over `docs/` unless a file is named.

  ## Blockers

  **1. IP:229, IP:244. No protection against a recycled or SIM-swapped phone number at sign-in.**
  - Evidence: SMS one-time code is a primary sign-in method (IDN-F02.R1), and a second factor is asked only if two-step is on (IP:228, step 4). Reassignment is handled only for recovery (IP:331).
  - Searched `reassign|recycled|SIM swap|number porting`: only `01-product/ECOSYSTEM_JOURNEY_ARCHITECTURE.md:48` and `03-experience/SCREEN_INVENTORY.md:712`, which name it as a requirement or open question. THR-02 (`02-architecture/SECURITY_SPECIFICATION.md:120`) lists number takeover, but its cited controls do not cover code sign-in for a member with no second factor. CF-100 concerns recovery only.
  - Why: the new holder of a number can enter the old owner's account.
  - Add: SMS code alone cannot open an account after a dormancy period or a reassignment signal without a second proof, plus a "this number is no longer mine" path.

  **2. IP:568-570, IP:574. A teen cannot confirm, cancel or remove a guardian.**
  - Evidence: after the teen types a contact, whoever receives it passes an adult check, states a relationship and consents, and the account opens. There is no teen confirmation and no `cancelled` link state (IP:154-167).
  - `IDN-P61..P68` (`02-architecture/api/identity-profile.md:90-97`) have no teen cancel or remove, and IDN-S19 offers only view, invite and sign out. A waiting teen also has no delete action.
  - "link replaced" (IP:166) has no actor. `identity.guardian_link.review` (IP:574) has no operation in the identity API, so the unsafe-guardian report (IP:577) has no defined way to end the link.
  - Searched `replace guardian|remove guardian|cancel invitation|wrong guardian`: nothing beyond IP:166.
  - Why: a mistyped contact can make a stranger the guardian, with activity summaries and control of settings.
  - Add: teen confirms the named guardian before activation, can cancel or resend an invitation, and staff can end a link for safety.

  **3. TP:45, TP:54-55. No child-safety reporting or emergency disclosure flow.**
  - Evidence: TRS-B29 allows data to an authority only on a written demand. The `child_safety` and `threat_to_life` rows end at hiding, a queue and an on-call alert.
  - Single sentences exist at `02-architecture/ACCESS_CONTROL.md:1427` ("follows the law's reporting path") and `SECURITY_SPECIFICATION.md:439`. There is no action, state, deadline, permission, record or exception to TRS-B29.
  - Searched `POCSO|police|law enforcement|mandatory report|NCMEC|emergency disclosure`: no matches.
  - Why: a proactive report or a disclosure to save a life is either undefined or appears forbidden.
  - Add: a proactive referral and emergency disclosure path with approver, clock, preservation and transparency count, subject to counsel.

  **4. IP:74. No flow for a suspected underage or under-13 account.**
  - Evidence: the life cycle has `restricted: age review`, and `state_reason` has `age_review` (`02-architecture/data/identity-profile.md:32`). No feature says who raises it, what the person sees, what proof is accepted, or what happens to data if the person is a child.
  - No report reason (TP:52-72) or staff restrict kind (TRS-P32) covers it. IDN-B39 covers only self-made birth date edits.
  - Searched `age review|underage|under 13|suspected minor|false age|wrong age`: no flow. RSK-14 names false age as a cause and OD-12 asks what age evidence is enough; neither defines this.
  - Why: R1 is 18+ only, and the gate is self-declared.
  - Add: an IDN age-review feature with trigger, restriction, proof, deadline, appeal and erasure outcomes.

  ## Majors

  **5. TP:1037-1180. No notification type for breach notices, outages or service messages.**
  - Evidence: PLT-F01.R12 (TP:1022) refuses unregistered notices. The only staff-broadcast type is `product_news`, which is marketing and opt-in (TP:1180), although TP:996 describes service broadcasts.
  - `SECURITY_SPECIFICATION.md:546,551-552` requires notice to affected people and guardians. TRS-F10.R8 (TP:724) only starts a record.
  - NFR-AVL-06 (`01-product/NFR.md:77`) asks for a status page that no feature owns.
  - Why: a required notice cannot be sent, or only to opted-in people.
  - Add: locked types `data_breach_notice` and `service_notice`, and a status or maintenance feature.

  **6. IP:72-79. No `locked` transition from `deletion_scheduled` or `restricted`.**
  - Evidence: IDN-F03.R5 (IP:292) locks on "This wasn't me", but only `active` can lock. IDN-F02.A6 limits a `deletion_scheduled` account to keep, download and sign-out.
  - A later lock from `restricted` would also need to return to `restricted`, not `active` (IP:73).
  - Why: a hijacker who schedules deletion, or takes over a sanctioned account, cannot be locked out as specified.
  - Add: both transitions, with return to the prior state after recovery.

  **7. TP:92. A ban "may not return" but nothing enforces it.**
  - Evidence: IP:525 says a registration with the same contact after erasure is a new account, and IP:77 lets a restricted account be deleted.
  - Searched `evasion|may not return|ban list|contact hash|return after a ban`: no rule. GAP-019 mentions recurrence prevention only generically.
  - Why: a banned scammer can erase and register again.
  - Add: a retained, disclosed block record with retention, matching at registration and an appeal route.

  **8. TP:84. `hide_until_changed` has no "I fixed it" path.**
  - Evidence: the action life cycle (TP:150-157) has no satisfied state, and TRS-P04..P13 have no author submit or reviewer check. The row says hidden at most 30 days "then removed".
  - Searched `resubmit|has been fixed|until the author fixes`: nothing for moderation.
  - Why: a corrected post can still be removed.
  - Add: submit-fix action, reviewer outcome, restore state, and the clock pauses while under review.

  **9. TP:453. No operation to contest an automatic hold.**
  - Evidence: the employer is offered "a way to add proof", but TRS-P12 answers only staff-initiated questions. TRS-F03 preconditions (TP:391) exclude risk holds on posts, payouts and outreach.
  - Searched `add proof|held post` in the jobs screens and the trust and job APIs: found the staff decision (JOB-P51), no submit-proof operation.
  - Why: an honest user held by a false positive can only wait or open a support ticket.
  - Add: "Add proof / ask for review" on every hold, with target time and outcome notice.

  **10. TP:579. No path for declining new terms.**
  - Evidence: a material change requires re-acceptance before use. No decline outcome, accept screen or operation is defined. Export, deletion, appeal and running obligations are not said to remain open.
  - Searched `accept new terms|decline terms|re-accept`: nothing. CF-18 covers only the missing acceptance record.
  - Why: a person who refuses could be locked out of their own data.
  - Add: accept and decline states, what stays available, and the guardian variant for teens.

  **11. IP:237. "Remember this device" cannot be seen or revoked.**
  - Evidence: it skips the second factor for 30 days. No session list field, forget action, or clearing on password change, lock or recovery.
  - Searched `remember_device|trusted device|forget this device`: only the checkbox and this rule; no match in the data dictionary.
  - Why: "end sessions so a lost phone is harmless" (IDN-F02.U3) is not met for the second factor.
  - Add: list and revoke remembered devices; clear them on password change, lock, recovery and factor removal.

  **12. IP:170, IP:615. No behaviour when enterprise sign-in is disabled or the plan ends.**
  - Evidence: the plan is a precondition and `disabled` is a state. Nothing says what members can do then, including provisioned people with no personal sign-in (IP:618).
  - Searched SSO with `disabled|downgrade|plan ends`: nothing. The emergency way covers two owners only.
  - Why: a whole workforce can lose access.
  - Add: notice period, fallback sign-in and claim path for disable and plan lapse.

  **13. IP:170, IP:368. No refusal outcome for a requested capability.**
  - Evidence: states are `requested`, `active`, `suspended`, `ended`; the data enum (IDN-E06) matches. There is no refused state, reason shown, re-request rule or cancel action for a pending request.
  - `03-experience/DECISION_POINT_CATALOGUE.md:57` notes that reject and appeal have no canonical test.
  - Why: an applicant can wait indefinitely.
  - Add: `refused` and withdraw transitions with reason and re-apply rule.

  **14. IP:1067, IP:735-750. The person cannot stop sharing a reference or cancel a request.**
  - Evidence: PRO-P43 only creates a share, and PRO-E09 `shares` has no revoke time (data line 685). The requester has no withdraw transition from `requested`; only the writer can withdraw.
  - Searched `unshare|stop sharing|cancel recommendation request`: nothing for recommendations.
  - Why: a reference shared with the wrong application cannot be taken back.
  - Add: revoke share (opened ones show "No longer shared") and cancel request.

  **15. TP:1195-1202. Hiding and reordering home blocks is missing.**
  - Evidence: `01-product/PRD.md:115` promises it for blocks from group 3 down. PLT-F02 offers only snooze and dismiss of items, as does PLT-P12.
  - Searched `hide or reorder|block order|home layout`: only PRD:115. CF-116 asks a narrower question.
  - Why: a PRD commitment has no flow, requirement or operation.
  - Add: a PLT-F02 requirement, acceptance case and preference operation.

  **16. IP:3-5 and TP:3-5 (whole files). Alternatives and feature risks required by the supplied standard are absent.**
  - Evidence: neither file has an alternatives-considered section or per-feature risk and mitigation section ("Alternative flows" are user paths). Searched only these two files, so decision records elsewhere were not assessed.
  - Why: `feature-spec-standard.md` says a specification fails without alternatives.
  - Add: short rejected-options and risks blocks per domain, or a link to where they live.

  ## Nits

  **17. IP:808. Profile photo is missing from PRO-F02.**
  - Evidence: it exists in `PRO-P02 photo_file_id`, the visibility section enum and screen field `PRO-S02.photo`, but the feature file has no add or remove action, audience default, under-18 rule or public-page behaviour.
  - Why: the owning specification gives no rules for a sensitive field.
  - Add: photo to PRO-F02 inputs, with those rules.

  **18. TP:363. No state or notice for a missed moderation target.**
  - Evidence: alerts fire only at 50% and 80% for S0 and S1. Appeals do tell the person (TRS-F03.R5, TP:413); cases and reporters get nothing. CF-155 covers grievances only.
  - Why: overdue cases can stay silent.
  - Add: an `overdue` flag with escalation and a reporter update.

  ## Limits
  - Other files were searched, not read in full, except `02-architecture/api/identity-profile.md` (full).
  - Some long matching lines were omitted by the search tool, so "nothing found" claims have that limit.
  - Findings 7 and 9 partly touch the broad GAP-019; the specific missing behaviour is not listed there.
  - No user memory note was opened or used.
```

### Jobs, recruitment, organizations and payments

```text
Result: 19 findings (1 Blocker, 12 Major, 6 Nit). Nothing was edited. None matches a CF item or GAP entry that I saw in the two "already known" files.

  J = /home/user/talentsphere-complete/docs/01-product/features/jobs-recruitment.md
  O = /home/user/talentsphere-complete/docs/01-product/features/organizations-commerce.md
  Other paths are under /home/user/talentsphere-complete/docs/. "Searched" means case-insensitive grep, over all of docs/ unless a narrower scope is named.

  **1. Blocker. O:396, O:40, O:416**
  - Missing: the outcome when a re-check triggered by ownership replacement or a changed legal fact is rejected or unanswered, and any limit on the organization while it runs.
  - Evidence: ORG-B12 calls this a "takeover signal", but O:396 keeps the old approval valid "until its grace end". The states at O:96-100 end an approval only by lapse, "false evidence or trust action", or a newer approval. Searched "takeover", "owners_changed", "all owners" and re-verification near reject or fail: nothing more.
  - Why: a taken-over organization can stay "verified", and keep posting and seeing candidates, until up to 30 days after the old expiry.
  - Add: "For cause owners_changed or fact_changed, block new posts, credentials and candidate exports during the check; rejection or no answer revokes the old approval."

  **2. Major. O:791-801, O:716, O:737**
  - Missing: what a full refund or lost chargeback does to the subscription and its recurring debit.
  - Evidence: the entitlement goes to `revoked` (O:814) and PAY-B26 ends access. The subscription has no matching transition. PAY-F04 (O:1062, O:1070) is silent, PAY-P25 cancels only at period end (02-architecture/api/organizations-commerce.md:236), and the PAY-V02 consumers (same file:413) include no subscription step. Searched subscription or renewal near refund, chargeback or dispute: no rule.
  - Why: a refunded yearly plan can be charged again, and "One subscription per plan family" (O:1068) may block a new purchase.
  - Add: "A full refund or lost dispute of a plan ends the subscription, revokes the debit approval and stops all further charges."

  **3. Major. J:1087, J:1101-1110, J:764-784**
  - Missing: what a sent rejection (or a filled job) does to booked or proposed interviews and unused test invitations.
  - Evidence: cancellation is specified for withdrawal (J:472) and employer ban or closure (J:463). REC-F08.R4 (J:1196) stops only scheduled messages. REC-V05 consumers (02-architecture/api/jobs-recruitment.md:341) cancel nothing. Searched rejection with cancel, interview and test: no rule.
  - Why: rejected candidates can receive reminders, attend interviews or take tests, and interviewer slots stay blocked.
  - Add: "When a rejection is sent, cancel open interviews and test invitations, free the slots and tell interviewers."

  **4. Major. J:756-761, J:885-886, J:899-902**
  - Missing: the effect of holding or cancelling a requisition on its post, candidates, interviews and unsent or sent offers; also cancel from `draft` or `pending_approval`.
  - Evidence: REC-P04 accepts `on_hold|cancelled` with no stated effects (api/jobs-recruitment.md:178). Searched requisition with cancel or on hold: only the reason code `job_cancelled`, a template key and data enums. REC-F01 is R4.
  - Why: a post can stay open, and an offer can be accepted, for a role that no longer exists.
  - Add: "Hold or cancel previews affected post, candidates and offers, pauses or closes the post, and requires an explicit choice for each open offer."

  **5. Major. J:842, J:1406, J:1424**
  - Missing: a way to record a no-show on or after the start date in R1 to R3.
  - Evidence: an accepted offer can be ended only "before start" (J:842). "Did not start" exists only in REC-F14, which is R4 (01-product/FEATURE_CATALOG.md:232); REC-F07 is R1 (:225). The data model already has `did_not_start` (02-architecture/data/jobs-recruitment.md:653).
  - Why: the candidate stays "hired", the opening stays filled and hire figures are wrong.
  - Add: "REC-F07: either side can record 'did not start' for a set number of days after the start date."

  **6. Major. J:1139**
  - Missing: failed or overdue offer conditions, and any candidate action to supply or dispute them.
  - Evidence: condition states are only `open, met, waived` (data/jobs-recruitment.md:644), and REC-P32 sets only `met|waived` (api/jobs-recruitment.md:206). `condition_not_met` is an end reason (data:653), but no flow uses it. J:1139 says conditions have a "by when", with nothing on passing it.
  - Why: background checks fail or run late, and both sides are left with an accepted offer in an undefined state.
  - Add: "Add `not_met` and overdue handling, with candidate notice, response window and a named person who decides."

  **7. Major. J:410, J:396**
  - Missing: any way to correct a submitted application, for example a wrong résumé file.
  - Evidence: JOB-P25 returns 409 "already submitted" (api/jobs-recruitment.md:37). Withdraw and reapply is blocked while a stated waiting period runs (J:410). Searched amend, update, replace or correct with submitted application or résumé: only a snapshot test.
  - Why: one wrong file can permanently lose the candidate the job, with personal data possibly sent in error.
  - Add: "Allow one replacement before the first opening by the employer, or exempt such a withdrawal from the waiting period."

  **8. Major. J:1008-1017**
  - Missing: what happens when a test due date passes, and recruiter actions to extend, resend or cancel.
  - Evidence: data has state `expired` (data/jobs-recruitment.md:489) with no flow. REC has only send and read (api/jobs-recruitment.md:189-190). ASM-P26 changes the window or cancels (api/skills-assessment-credentials.md:128) but needs `assessment.assignment.create`, which is not in REC-F04 permissions (J:1014) or in the recruiter table (ACCESS_CONTROL.md:955 onward).
  - Why: a candidate who misses the date has no defined next step and the recruiter cannot help.
  - Add: "On expiry, notify both; the recruiter can extend once or cancel with a reason."

  **9. Major. O:532-533, O:548-555**
  - Missing: the behavior of closing or cancelling a training assignment, stopping a standing assignment, and removing a recipient added by mistake.
  - Evidence: ORG-P55 offers "close" (api/organizations-commerce.md:82) and data has `closed, cancelled`. Recipient states (O:158-172) have only waive and person left. Screen fields ORG-S16 (03-experience/screens/organizations-commerce.md:422-430) have no close or cancel. Searched close or cancel with training assignment: no rule.
  - Why: seats, funded enrolments, reminders and future joiners have no defined outcome.
  - Add: "Define close, cancel and remove: seat release, unfinished enrolments, standing rule, reminders and employee notice."

  **10. Major. J:679, J:695, J:78**
  - Missing: handling of a feed item that reappears after its post closed, or that changes a locked field or lowers pay after applications exist.
  - Evidence: absent twice closes the post (J:679), closed posts never reopen (J:78), and only one post per external reference is allowed (J:695; data/jobs-recruitment.md:361). INT-53 (02-architecture/INTEGRATION_SPECIFICATION.md:1298-1316) updates the present post. No link to JOB-B09 or JOB-B10 (J:27-28) was found. Searched reappear and reopen closed post: nothing.
  - Why: one bad feed run can permanently block a real job, or a sync can change terms applicants relied on.
  - Add: "A reappearing reference creates a new linked draft; a locked-field change is refused and reported."

  **11. Major. O:653-654**
  - Missing: list, stop and ownership transfer for scheduled monthly analytics reports.
  - Evidence: ORG-P71 only sets `schedule` none or monthly (api/organizations-commerce.md:98). Searched schedule or report near cancel, stop or delete: no entity or operation. The screen limits recipients to "people with the same right" (screens/organizations-commerce.md:576).
  - Why: a user cannot turn the report off, and nothing says what happens when its creator leaves.
  - Add: "Show schedules with owner, let permitted users stop them, and end or reassign them when the owner loses the role."

  **12. Major. J:63, J:104**
  - Missing: a stated appeal or second review when staff refuse a held job post or an employer review.
  - Evidence: JOB-P51 decides `refuse` (api/jobs-recruitment.md:63). TRS-F03 covers moderation actions, serious reports and organization verification (01-product/features/trust-platform.md:391); it is not stated that these refusals count. The jobs screens file contains no "appeal". J:546 offers appeal only for review removal.
  - Why: a wrong refusal of a lawful post has no defined route.
  - Add: "Each refusal notice names the rule and offers TRS-F03 appeal to a different reviewer."

  **13. Major. J:169, J:719, J:924**
  - Missing: behavior when the promised next-update date of a hold passes.
  - Evidence: the candidate is told to expect an update "by the date shown" (J:169). REC-B06 reminders follow the reply date only (J:719). Searched `next_update_on` and hold date passing: only input fields and limits.
  - Why: the product makes a dated promise and nobody is prompted to keep it.
  - Add: "Remind the recruiter before and on the date, require a new date, and tell the candidate if it is missed."

  **14. Nit. J:1130-1131**
  - Missing: absent or silent offer approver.
  - Evidence: requisitions have delegate and escalation (J:886); offers have none. Searched offer approval near delegate, reminder, escalate or absent: nothing.
  - Why: an offer can sit in `pending_approval` indefinitely.
  - Add: "Apply the J:886 delegate and reminder rule to offer approval."

  **15. Nit. O:127-138**
  - Missing: voiding a student record created for the wrong person.
  - Evidence: ORG-P43 to P45 offer add, correct and status only (api/organizations-commerce.md:65-67); import rollback ends after 72 hours. Searched delete, remove or void student record: nothing.
  - Why: the only exit records a false "left" and keeps wrong personal data.
  - Add: "Void a never-claimed record with a reason, removing its personal data and invitation."

  **16. Nit. J:95-112**
  - Missing: editing a published review, and correcting a refused employer reply.
  - Evidence: JOB-P34 sends an edit back to `in_review` (api/jobs-recruitment.md:46) but the diagram has no such transition and does not say whether the old text stays public. JOB-P36 returns 409 "reply exists" (:48) with no reply edit or delete.
  - Why: implementers will guess visibility, and one refused reply may block any reply.
  - Add: "Keep the old version public during re-review; allow edit and resubmit of a reply."

  **17. Nit. O:185-196, O:615-617**
  - Missing: an accepted internal move that falls through, and notice to other applicants when an opportunity is filled or closed.
  - Evidence: `accepted` has no exit although O:616 says withdraw "at any time". Searched opportunity filled or closed near told or notify: nothing.
  - Why: records and applicants can be left in a false state.
  - Add: "Allow accepted to withdrawn before the start date; on fill or close, mark and tell open interests."

  **18. Nit. J:130-143, J:603**
  - Missing: a promotion campaign paid for but starting on a future date.
  - Evidence: orders take `starts_on` (api/jobs-recruitment.md:52), but states have no `scheduled` (data:324) and J:603 starts it when payment is confirmed.
  - Why: the campaign may start early and use paid days.
  - Add: "Add `scheduled` with start, cancel and refund rules."

  **19. Nit. O:1108, O:1129**
  - Missing: resolving an unmatched or excess bank transfer.
  - Evidence: it goes to a "work list"; the only related staff operation found resolves reconciliation exceptions (api/organizations-commerce.md:289). Searched overpayment and unmatched: no rule for return or credit.
  - Why: customer money can sit unallocated while the invoice turns overdue.
  - Add: "Staff can allocate, return or hold as credit, with a deadline and customer notice."

  **Coverage**
  - Read in full: both target files, the persona, the feature-spec standard, FEATURE_CATALOG, PRD, GAP_REGISTER, RISKS_AND_OPEN_DECISIONS, both API files and both data files for these domains, and the jobs screens file.
  - Not read in full: screens/organizations-commerce.md (lines 1-159 and 610-686 not read), INTEGRATION_SPECIFICATION.md, ACCESS_CONTROL.md, trust-platform.md and the ASM API file (searched and partly read). Flows, backlog, FRD and business-rule files were only searched or not read.

  **Outside the requested scope, not counted:** neither target file has the "Alternatives Considered" section or per-feature Non-Goals that the feature-spec standard requires. The standard says a spec with a single path fails it.

  No user memory was used and there is nothing new to save.
```

### Learning, skills, assessment and credentials

```text
**Result:** I found 13 gaps (9 Major, 4 Nit) and no Blocker. Separately, both target files fail one requirement of the supplied standard (see the end). "Spec" below means the two target files. Paths are under `/home/user/talentsphere-complete/docs/`. LEARN = `01-product/features/learning.md`; SKAC = `01-product/features/skills-assessment-credentials.md`. Nothing was edited.

  **1. Major. SKAC:436, 946-948. The supervised-place exam form is not specified.**
  - Missing: the list of places, booking a seat, the supervisor role, identity and attendance capture, no-show and incident handling, and what happens where no place exists.
  - Evidence: ASM-B19 and ASM-F08 offer a "supervised place". A search of `docs/` for supervised place, invigilator and proctor found it named as an option or adjustment. API ASM-P42 has `supervision?` and the data model has `supervision enum(none, recorded, in_person)`. I found no flow or screen.
  - Why it matters: it is the stated route to E4 for people who refuse recording or whose assistive tools break it.
  - Add: a supervised-sitting flow with actors, booking, check-in, failure states and acceptance criteria, or remove the option.

  **2. Major. SKAC:858, 867, 497. Controlled-mode recording has no device and failure path.**
  - Missing: camera and screen-share check before the clock starts, permission denied, recording stopping mid-exam (warn, resume or pause), and consent withdrawn mid-exam.
  - Evidence: the ASM-F06 lobby checks "browser, connection and, if needed, microphone". The only mid-exam handling found is the `recording_gap` signal, reviewed afterwards. Searches for camera permission, screen share and recording stops found no in-exam state.
  - Why it matters: a candidate can sit a whole paid exam unrecorded and learn of it only when a review opens.
  - Add: a recording-readiness gate and a "recording stopped" state with resume, time credit and consent-withdrawal rules.

  **3. Major. SKAC:569-577, 904-913. Open-answer grading has no due time or escalation.**
  - Missing: a grading deadline, an overdue alert, reassignment when nobody claims the item, and what the test taker sees while waiting.
  - Evidence: the only timer is "A grader leaves: items return to the queue after 48 hours". `awaiting_person` has one exit, a score. LRN-B25 (LEARN:47) defines these times for coursework. I searched grading due, overdue and `awaiting_person`. CF-113 covers only LRN peer disagreement.
  - Why it matters: paid validation exams and hiring results can stay unreleased indefinitely.
  - Add: an ASM grading service time per purpose, with escalation, notice and a refund or retake outcome.

  **4. Major. SKAC:1211-1215, 1323. A credential sent to a wrong address cannot be cancelled or re-addressed.**
  - Missing: cancel, change recipient, resend, and "this is not me" for the person who receives it.
  - Evidence: `awaiting_claim` leads only to `active` or `lapsed` (180 days). CRD-P16 revoke returns "409 not active". CRD-P19 correct changes name and dates, not the address. I searched resend, claim link and `awaiting_claim`.
  - Why it matters: a typo in a bulk CSV lets a stranger claim a signed credential.
  - Add: an issuer cancel and re-address action on `awaiting_claim`, plus a recipient rejection.

  **5. Major. SKAC:648, 858-859. A test taker cannot report a faulty question during a test.**
  - Evidence: ASM-F01 says "A test taker reports a fault; the author gets a task". ASM-F06 has no such step. The ASM-S09 actions are ASM-P30 to P33 only. I searched report fault and report question. The fault report is required only for practice (ASM-F04.R6).
  - Why it matters: wrong or broken items in counted tests surface only through statistics or a later regrade.
  - Add: "Report this question" in delivery, saved with the attempt, not stopping the clock, visible to the grader and author.

  **6. Major. SKAC:536-545, 812-839. Managing assigned tests is absent from the spec.**
  - Missing: organizer extends or reopens a window, cancels, credits incident minutes or voids for a technical fault, the test taker is told, and the test taker asks for a new window.
  - Evidence: the life cycle has `cancelled` and "window reopened". API ASM-P26 implements window change, cancel, `incident_minutes` and void. No ASM flow, requirement or acceptance criterion covers them. The notification list (`01-product/features/trust-platform.md:1063-1067`) has no cancelled or window-changed type. CF-57 covers only who may void.
  - Why it matters: a candidate who missed a window because of an outage has no path, and a cancellation can be silent.
  - Add: an assignment-management flow with notices, permissions and acceptance criteria, plus a "request more time" action.

  **7. Major. LEARN:289, 534, 601; SKAC:264-266. Events that the features rely on have no notification type.**
  - Missing: major version offer (180-day clock), cohort date move, live session scheduled or cancelled, aid decision, extension or regrade answer, peer review assigned, endorsement request or offer.
  - Evidence: I read the notification rows at `trust-platform.md:1055-1169` and searched type names. None of these appears. LRN-F09.A5 requires members told within 1 minute. The API says move notices are sent but names no type. I did not check whether calendar messages cover live sessions.
  - Why it matters: people miss deadlines, sessions or offers they were never told about.
  - Add: a notification type, recipient and opt-out rule for each.

  **8. Major. LEARN:72-84, 664-674, 700. Author pause, resume and withdraw of a course has no behaviour.**
  - Missing: the action, reason, confirmation showing affected learners and cohorts, resume rules, and an acceptance criterion.
  - Evidence: the states and the `learning.course.archive` permission appear, and LRN-B45 gives consequences. API LRN-P65 and backlog LRN-W10 exist. No LRN-F11 or F12 flow or requirement describes the action.
  - Why it matters: it ends access that people paid for.
  - Add: a requirement set for pause, resume and withdraw with preview and learner notice.

  **9. Major. LEARN:745-771. Course announcements are not in the feature spec.**
  - Evidence: API LRN-P78 (audience, 5 a day, no paid promotion), screen LRN-S27, permission `learning.announcement.send` and backlog LRN-W12 exist. LEARN never mentions announcements.
  - Why it matters: it is a mass-message channel with no product rule for opt-out, report, edit or retraction, or minors.
  - Add: an announcements requirement under LRN-F13 or F08 covering those rules.

  **10. Nit. LEARN:83. A draft course cannot be discarded.**
  - Evidence: the life cycle has `draft --> archived: draft discarded`. I searched discard and delete. The API has lesson deletion only.
  - Add: a discard action for an unpublished course or version, with a co-author rule.

  **11. Nit. LEARN:310-317, 693. The player has no "report a problem with this lesson".**
  - Evidence: quality review is triggered by "reports", but the player actions (`03-experience/screens/learning.md:167`) are progress, confirm, launch, note and ask. A public course question (LRN-F10) is the only near substitute.
  - Add: a lesson fault report that goes to course staff and feeds the quality alert.

  **12. Nit. SKAC:133. A skill proposal has no result for the proposer.**
  - Missing: telling them of accept, synonym or reject, and mapping their original wording to the accepted skill.
  - Evidence: API SKL-P03 and SKL-P33 create and decide proposals. I searched proposer, proposal notification and `original_wording` and found neither step.
  - Add: notify the proposer and offer the mapped skill for their record.

  **13. Nit. LEARN:403, 428. A person listed on a team submission cannot say "I did not take part".**
  - Evidence: API LRN-P16 offers `confirm_part` true only, and I found no decline or removal. CF-58 is about whether the grade counts, not this.
  - Add: a decline-or-remove action for a listed member, with notice to the submitter and grader.

  **Standard compliance (separate from the gap list).** Neither target file has an Alternatives Considered, Goals and Non-Goals, or Risks and Mitigations section. `feature-spec-standard.md` says a spec without an evaluation of alternatives fails. There are a few one-line design reasons (LEARN:351, SKAC:123), but no rejected options for the domains as a whole. A search of `docs/01-product` for those headings matched only `PRD.md` and `GAP_REGISTER.md`. Treat this as a Major if the standard is meant to apply to these domain files.

  **Read coverage.**
  - Read in full: the persona, the standard, both target files (SKAC in two pages), `FEATURE_CATALOG.md`, `PRD.md`, `GAP_REGISTER.md`, `RISKS_AND_OPEN_DECISIONS.md`.
  - Not read in full: all other `docs/` files, which I searched or read in part. This includes the API, data, screen and backlog files and `trust-platform.md`. Some long lines in search output were omitted.
  - "Not found" claims rest on keyword searches, so a differently worded specification could be missed.
  - No user memory notes were used, and there is nothing new to save.
```

### Community, events, portfolio, mentorship, campus, freelance, ventures

```text
**Result: 11 findings (1 Blocker, 7 Major, 3 Nit).** No mode was given, so I reviewed as REVIEW. Nothing was edited.

  Target files, all under `/home/user/talentsphere-complete/docs/01-product/features/`:
  - SOC = `social-community-events.md`
  - PCM = `portfolio-career-mentorship.md`
  - CFV = `campus-freelance-ventures.md`

  "Searched" means a grep over `docs/`, or over the named owner file.

  **1. Blocker. CFV:733, CFV:1025-1027 (FRL-B11, FRL-F04). No behaviour for a restricted account that is inside a live contract, booking or paid event.**
  - Evidence: `docs/02-architecture/ACCESS_CONTROL.md:42` lists what a restricted account may do and ends "Every other write is refused". The list has no deliver, request changes, open dispute or cancel. `docs/01-product/features/trust-platform.md:90` instead says "running paid obligations" stay open and does not define them. PCM:1173 covers only a restricted mentor. I searched restrict/suspend against contract, freelance, milestone, client and mentee, and found no rule. CF-85 covers only interviews.
  - Why it matters: a restricted client may be unable to reject a delivery, so silence auto-accepts and releases money. A restricted freelancer may be unable to deliver or answer a dispute. A restricted mentee or ticket buyer may be unable to cancel for a refund.
  - Add: "For each domain, list what a restricted party can still do on a running paid obligation, and state whether automatic acceptance and other timers pause."

  **2. Major. CFV:155-158, CFV:172-193, CFV:448-451 (CAM-F05). Cancelling a drive has no defined effect on participants.**
  - Evidence: the drive can reach `d_cancelled`, but DriveParticipation has no matching end state. CAM-F05 has no cancel flow, requirement or acceptance test. Operation CAM-P28 exists (`api/campus-freelance-ventures.md:38`). `INTEGRATION_SPECIFICATION.md:1631` covers only an employer cancelling ("registrations ended"). `USER_JOURNEYS.md:551` says eligibility is restored.
  - Why it matters: offered and accepted participations, penalties, offer-limit counts and linked applications are undefined, including when the officer cancels.
  - Add: "CAM-F05 cancel flow: the end state for each participation status, the effect on offers, penalties and policy counts, and one notice with the reason."

  **3. Major. SOC:1250-1254, SOC:1325 (EVT-F01, EVT-F02). A platform-restricted event leaves registrants with no defined outcome.**
  - Evidence: `restricted` returns to published or ends cancelled. Nothing states notice, ticket sales, check-in, room access, refund right, or what happens if the start time passes while restricted. TRS-B26 (`trust-platform.md:42`) covers organization restriction for applicants, learners and credential holders, not ticket holders. I searched event/registrant with restricted.
  - Why it matters: paid attendees can lose the event and have no refund trigger.
  - Add: "While restricted: stop sales, tell registrants, give paid ones a full-refund right, and auto-cancel with refunds if not reversed before the start."

  **4. Major. SOC:1277, SOC:1207, SOC:1211 (EVT-F02). An organizer can cancel one person's registration, but no refund or appeal rule applies.**
  - Evidence: the state diagram allows "person or organizer". EVT-P60 (`api/social-community-events.md:353`) takes a reason and returns "refund state" with no amount. EVT-B08 sets refunds for self-cancellation under the organizer's rule and for a cancelled event only. No EVT-F02 flow or test covers removal. I searched the API, data and screens.
  - Why it matters: with a "none" refund rule, a removed buyer could lose the money.
  - Add: "Organizer removal of a paid registration refunds in full, states the reason and offers a contest route."

  **5. Major. PCM:713 (CAR-F04). No feature for writing, reviewing, publishing or retiring editorial career paths.**
  - Evidence: the permission `career.path.manage` exists (`ACCESS_CONTROL.md:594`), and `backlog/portfolio-career-mentorship.md:71` asks for "editorial paths with two reviewers and sources". The API has only the two public reads, CAR-P17 and CAR-P18 (`api/portfolio-career-mentorship.md:135-136`). I searched for path editing operations and screens and found none.
  - Why it matters: at launch most steps will have fewer than 10 people, so editorial text is the only content, and there is no way to create it.
  - Add: "Editor flow: draft, source, second-editor review, publish, review date, retire, with operations and a screen."

  **6. Major. CFV:181-182, CFV:513-515 (CAM-F05, CAM-F06). A student withdrawing from a drive has no user flow, rules or undo.**
  - Evidence: the state `withdrawn` and CAM-P33 exist (`api/campus-freelance-ventures.md:43`). Neither CAM-F05 nor CAM-F06 describes the action. `screens/campus-freelance-ventures.md:372` lists CAM-P33 on the drive page, but my grep for "withdraw" in that file showed no drive withdraw control. `withdrawn --> registered` happens only when an ended acceptance had closed it.
  - Why it matters: it is unknown whether withdrawal counts as a missed round or penalty, or whether a mistaken withdrawal can be reversed before the deadline.
  - Add: "Withdraw flow: warning of consequences, penalty rule, and re-registration until the deadline."

  **7. Major. CFV:450 (CAM-F05). The student's explanation of a no-show has no action.**
  - Evidence: the penalty applies after 48 hours "in which the student can explain". There is no operation or field. CAM-P74 `excuse_absence` is officer-only, and CAM-P47 is an appeal against a decision. I searched explain/absence/penalty across `docs/`.
  - Why it matters: the safeguard before an exclusion cannot be used.
  - Add: "Student submits an absence explanation with files within 48 hours, and a named officer excuses or confirms before any penalty."

  **8. Major. SOC:1356, SOC:1442 (EVT-F02, EVT-F04). Organizers cannot send a message to all registrants.**
  - Evidence: automatic notices cover changes and cancellation only. No EVT operation or screen sends joining instructions or a venue note. MSG-F03 opens threads per registration context, which is not a bulk send. `platform.broadcast.send` is staff-only. I searched announce, broadcast and message registrants.
  - Why it matters: organizers will export the list and write outside the platform, which spreads personal data.
  - Add: "Organizer announcement to registrants by state, with rate limit, no marketing, and a report link."

  **9. Nit. CFV:1268, CFV:1370 (VEN-F01). A closed venture is "kept 90 days for return" but cannot return.**
  - Evidence: `v_closed` has no outgoing transition. VEN-P05 (`api/campus-freelance-ventures.md:308`) is owner-only "Pause, resume, close, change owner", and after the last member leaves there is no active owner. I searched for reopen, restore and return.
  - Why it matters: the promised recovery cannot be built.
  - Add: "Former owner or member reopens within 90 days, or remove the promise."

  **10. Nit (Major if owners must be able to delete). SOC:880 (COM life cycle). "Owner deletes" an archived community has no action.**
  - Evidence: COM-P05 offers archive, restore and take over only (`api/social-community-events.md:211`). I searched for a community delete operation or permission and found none. No member notice or export step exists either.
  - Why it matters: owners cannot do what the life cycle says, and members get no warning before the 12-month deletion.
  - Add: "Delete flow with step-up, member notice, export window, and paid refunds."

  **11. Nit. PCM:1085, PCM:994 (MNT-F01). Retiring or pausing one offering with future bookings is undefined.**
  - Evidence: flows D and E cover pausing or closing the whole profile. The offering states include `retired`, and MNT-P09 allows it, with no rule for existing held, requested or confirmed bookings. I searched offering with retire and future booking.
  - Why it matters: bookings may be silently kept or cancelled.
  - Add: "Retiring or pausing an offering keeps confirmed bookings and declines pending requests with notice."

  **Outside the requested scope.** The feature-spec standard requires an evaluation of alternatives. In the three targets I saw only occasional one-line rationales (for example CFV:261 and CFV:398), not a per-feature evaluation.

  **Coverage and limits**
  - Read in full: the persona, the standard, the three targets (paged), FEATURE_CATALOG, PRD, GAP_REGISTER and RISKS_AND_OPEN_DECISIONS.
  - Read only by targeted grep, not in full: the API, data, screen, access-control, trust, integration, journey and backlog files. An absence claim means my search terms found nothing, so a differently worded rule could exist.
  - I did not report items already in CF-1 to CF-170.
  - No memory notes were opened or used.
  - Nothing worth saving to memory came out of this review.
```

### Journeys and user types

```text
**Result:** 18 findings: 1 Blocker, 10 Major, 7 Nit. All 214 catalogued features have a `### XXX-Fnn` spec heading, so no feature is missing a specification. The gaps are journey steps with no supporting feature, one organization type, and catalogue/spec disagreements. This was document search and reading only; nothing was run or edited.

  ## Blocker

  **1. No "This isn't me" path for a wrongly contacted guardian (UJ-22 failure)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:667`
  - **Missing:** a way for the recipient to say they are not the guardian, close the request, have their contact removed and tell the teen to check it.
  - **Evidence:**
    - IDN-F09 (`/home/user/talentsphere-complete/docs/01-product/features/identity-profile.md:569`, line 576) has only refuse or no answer.
    - `/home/user/talentsphere-complete/docs/02-architecture/api/identity-profile.md:93` allows `decision enum(consent, renew, refuse)`, on a signed-in route.
    - `/home/user/talentsphere-complete/docs/03-experience/screens/identity-profile.md:427` says on refusal "The account will be removed".
    - The same API file at line 92 shows the minor's first name to whoever holds the token, before sign-in.
    - Searching `docs/` for "isn't me", "not the guardian", "wrong contact" and "not my child" found no guardian equivalent outside the journey and its flow copy.
  - **Why it matters:** a stranger gets a child's name and has no way to have their own contact removed. Pressing "refuse" deletes the account instead of letting the teen correct the address.
  - **Add:** IDN-F09 requirement, acceptance test and no-account API action "This isn't me" that voids the invitation, erases the contact, keeps the teen waiting and asks for a new contact.

  ## Major

  **2. School permission request is unsupported (UJ-22 main alternative)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:666`
  - **Missing:** a request that names the school, separates school uses from platform uses, and lets the guardian refuse one without losing the other.
  - **Evidence:** IDN-F09 starts only from the teen or guardian (`identity-profile.md:567-568` in `/home/user/talentsphere-complete/docs/01-product/features/`). Its only school text is an edge case at line 577. The consent form (`/home/user/talentsphere-complete/docs/03-experience/screens/identity-profile.md:434-440`) has no school name or school-specific purposes.
  - **Why it matters:** consent for institutional use of a minor's data cannot be separated.
  - **Add:** a school-initiated consent flow in IDN-F09 or ORG-F07 with per-controller purposes.

  **3. Incubator organization type does not exist in the organization spec or data model**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/features/organizations-commerce.md:15-23`
  - **Missing:** an `incubator` type.
  - **Evidence:** `/home/user/talentsphere-complete/docs/02-architecture/ACCESS_CONTROL.md:87` defines Incubator. `/home/user/talentsphere-complete/docs/01-product/USER_TYPE_AND_ROLE_CATALOG.md:254` marks ORG-010 "Same". The spec table and the enum at `/home/user/talentsphere-complete/docs/02-architecture/data/organizations-commerce.md:39` list company, startup, agency, institution, training_provider, nonprofit and community_body only. A case-insensitive search of `docs/` for "incubator" found no type value anywhere.
  - **Why it matters:** VEN-F03 is for "an incubator or university" (`/home/user/talentsphere-complete/docs/01-product/features/campus-freelance-ventures.md:1440`), and UJ-13 step 6 applies to an incubator. No organization can be registered as one.
  - **Add:** `incubator` to the type table and enum, with modules and verification evidence, or remove it from Access Control and the catalogue.

  **4. Event sponsors have no feature (UJ-21 end state)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:646` ("sponsors with permitted contacts only")
  - **Missing:** a sponsor record on an event, participant consent per sponsor, and sponsor access to consented contacts.
  - **Evidence:** EVT-F05 lists sponsors as users (`/home/user/talentsphere-complete/docs/01-product/features/social-community-events.md:1476`) and EVT-B18 mentions sponsors' staff (line 1221). Searching for "sponsor" in the feature specs, architecture and experience docs found no EVT operation or data field. Consented contact sharing exists only for career fair booths (EVT-F07, R4), while UJ-21 is R3.
  - **Why it matters:** organizers would hand contacts to sponsors outside the product, without recorded consent.
  - **Add:** an EVT-F05 requirement for sponsor listing and opt-in contact sharing per sponsor, default off.

  **5. "Pause" does not exist (UJ-25)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:732` and step 1 at line 724
  - **Missing:** a pause that hides the profile and stops messages with nothing deleted.
  - **Evidence:** IDN-F08 (`/home/user/talentsphere-complete/docs/01-product/features/identity-profile.md:507`) covers export, correction and deletion only, as does its catalogue row (`/home/user/talentsphere-complete/docs/01-product/FEATURE_CATALOG.md:61`). PRO-F05 "Hide everything" (`identity-profile.md:939`, R1) hides sections but does not stop messages. Searching `docs/` for "pause account", "pause profile", "deactivat" and "hibernat" found no personal pause.
  - **Why it matters:** the R0 journey promises three options and two exist, so people who want silence may delete.
  - **Add:** an IDN-F08 requirement and account state "paused".

  **6. A mentee cannot share a résumé or mock result with a mentor (UJ-10 step 5)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:382`
  - **Missing:** per-item sharing with a mentor, with access ending after the session.
  - **Evidence:** MNT-F03 and MNT-F04 share only the question, the active plan and last actions (`/home/user/talentsphere-complete/docs/01-product/features/portfolio-career-mentorship.md:1164`, line 1212). PRO-F05 has no mentor audience (`identity-profile.md:938`). ASM-F11 results are visible to participants only (`/home/user/talentsphere-complete/docs/01-product/features/skills-assessment-credentials.md:1075`). The booking API has only `share_plan`.
  - **Why it matters:** the features the journey cites (MNT-F04, PRO-F05, ASM-F11) do not deliver the step.
  - **Add:** an MNT-F03 requirement for a revocable per-booking grant on chosen résumé versions and mock results.

  **7. No shared link for a client's reviewer (UJ-16 main alternative)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:526`
  - **Missing:** a link that lets a client on another system review candidates.
  - **Evidence:** the REC-F13 alternative "Client not on the platform" (`/home/user/talentsphere-complete/docs/01-product/features/jobs-recruitment.md:1369`) has the agency run its own pipeline, with no reviewer access. Searching `docs/` for "client reviewer", "external reviewer" and "share a link with" found only the journey and its flow.
  - **Why it matters:** candidate data would leave by email or spreadsheet, outside consent and end-date controls.
  - **Add:** an REC-F13 expiring, consent-bound reviewer link, or delete the alternative.

  **8. Selling course seats to a company has no owning requirement (UJ-18 step 9)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:572`
  - **Missing:** the seller-side setting that offers a course for organization purchase, and the definition of a course licence.
  - **Evidence:** ORG-F08 preconditions assume "course licences" and "course allows organization purchase" (`/home/user/talentsphere-complete/docs/01-product/features/organizations-commerce.md:530`). Searching `docs/` for both terms and field-name variants finds that line only. PAY-F05 (lines 1098-1119) describes a buyer's "plan and seats". Partial plumbing exists: PAY-P08 has `quantity` and `beneficiary_account_id`, and the product data has kind `licence` and an `audience` field.
  - **Why it matters:** "corporate buyers" is the journey's stated goal.
  - **Add:** an LRN-F11 or PAY-F01 requirement for organization-purchasable courses with seat price and assignment.

  **9. R3 employer invitations and contacts have no R3 feature (UJ-17 step 3)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:542` and line 554
  - **Missing:** the "basic employer contacts" promised for R3.
  - **Evidence:** the only cited feature, CAM-F07, is R4 (`/home/user/talentsphere-complete/docs/01-product/FEATURE_CATALOG.md:244`), and its screens CAM-S19 and CAM-S20 are R4. CAM-F05 (R3) is triggered when "an employer accepts a campus invitation" (`campus-freelance-ventures.md:448` in `/home/user/talentsphere-complete/docs/01-product/features/`), an invitation only CAM-F07 defines. Searching "employer contact" and "basic contact" found no R3 definition.
  - **Why it matters:** the R3 journey gate cannot pass as written for registered employers.
  - **Add:** an R3 invite-and-contact requirement in CAM-F05, or move step 3 to R4.

  **10. Printable summary does not exist (UJ-01 step 6)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:162`
  - **Missing:** the one-page summary for a school adviser.
  - **Evidence:** CAM-F10 (`/home/user/talentsphere-complete/docs/01-product/features/campus-freelance-ventures.md:675-713`) outputs saved items, activities and private notes only. Searching `docs/` for "print" and "one-page" found no summary feature.
  - **Why it matters:** it is part of the end state and a success measure (adviser rating), and the teen profile is private.
  - **Add:** a CAM-F10 requirement for a locally generated printable summary with no public URL.

  **11. A message request cannot name a project (UJ-07 step 8)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:316`
  - **Missing:** a project reference on a message request.
  - **Evidence:** MSG-E04 (`/home/user/talentsphere-complete/docs/02-architecture/data/social-community-events.md:478-489`) has `org_id` and `job_id` but no project. Searching `docs/` for "enquir" and "names the project" found no feature text.
  - **Why it matters:** the recipient cannot tell which work prompted the enquiry.
  - **Add:** an optional `project_id` in MSG-F02 and MSG-E04, shown to the recipient.

  ## Nit

  **12. Catalogue "Depends on" omits dependencies the specs require**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/FEATURE_CATALOG.md:10` ("Features that must exist first")
  - **Evidence:** 37 features found in my comparison of IDN, PRO, LRN, JOB and CAM; other domains were not compared exhaustively.
    - IDN-F01, F04, F07, F08, F09, F10
    - PRO-F03
    - LRN-F01, F03, F04, F05, F06, F07, F08, F10, F11, F13, F14, F17
    - JOB-F01, F02, F03, F05, F06, F07, F08, F09, F11
    - CAM-F01, F02, F03, F04, F05, F06, F07, F09, F10
    - Example: catalogue line 54 shows IDN-F01 with none, the spec (`identity-profile.md:193`) needs TRS-F07 and PLT-F01. Catalogue line 202 omits TRS-F04 and TRS-F07 for JOB-F01 (`jobs-recruitment.md:198`).
    - No hard dependency on a later release was found.
  - **Why it matters:** build order planned from the catalogue would be wrong.
  - **Add:** reconcile the column with the spec rows and add a consistency check.

  **13. Guardian reminders (UJ-01 failure)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:165`
  - **Evidence:** the journey promises reminders on days 3 and 7. IDN-F09 (`identity-profile.md:569`) has none, and `/home/user/talentsphere-complete/docs/01-product/FRD.md:502` allows one, at half the period.
  - **Why it matters:** the timing cannot be tested.
  - **Add:** state one rule in IDN-F09 and the journey.

  **14. Alternative mentors after a mentor cancels (UJ-10 failure)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:388`
  - **Evidence:** MNT-B12 (`portfolio-career-mentorship.md:952`) offers "the next free times", not three other mentors.
  - **Why it matters:** the recovery promised to a nervous mentee is absent.
  - **Add:** extend MNT-B12 with up to three other mentors.

  **15. Drive cancellation effects (UJ-17 failure)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:551`
  - **Evidence:** CAM-P28 and `/home/user/talentsphere-complete/docs/02-architecture/INTEGRATION_SPECIFICATION.md:1631` cover part of it. CAM-F05 (`campus-freelance-ventures.md:477-502`) has no requirement or test for releasing slots and rooms or restoring eligibility.
  - **Why it matters:** the failure path has no acceptance test.
  - **Add:** a CAM-F05 requirement and acceptance test for cancellation.

  **16. Release line contradicts its own steps (UJ-05)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:275`
  - **Evidence:** R1 includes step 4, which cites CAR-F02 (R2). Step 1 is placed in R2 although PRJ-F04 is R1.
  - **Why it matters:** the release gate scope is ambiguous.
  - **Add:** correct the release line or mark the partial steps.

  **17. "Equal alternative" for mandatory training (UJ-19 main alternative)**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/USER_JOURNEYS.md:598`
  - **Evidence:** ORG-F08 offers only "Waive: with a reason" (`organizations-commerce.md:533`). "equal alternative" appears in `docs/` only in the journey and its flow.
  - **Why it matters:** a waiver is not equivalent training or audit proof for someone needing an adjustment.
  - **Add:** an ORG-F08 requirement for an assignable equivalent activity that counts as completion.

  **18. JRN journeys cannot be checked against features**
  - **Location:** `/home/user/talentsphere-complete/docs/01-product/ECOSYSTEM_JOURNEY_ARCHITECTURE.md:47-116`
  - **Evidence:** a search for feature IDs returns zero matches in this file and in `/home/user/talentsphere-complete/docs/01-product/JOURNEY_RECONCILIATION_CROSSWALK.md`. I did not trace JRN to FLOW-GF to features.
  - **Why it matters:** an unsupported lifecycle journey would go unnoticed. The file is marked proposed.
  - **Add:** a feature column, with "none" where there is no support.

  ## Not reported
  `USER_TYPE_AND_ROLE_CATALOG.md:326-343` already declares nine records with no Access Control equivalent (advisor, programme sponsor, multi-entity group, content supplier and others). UXF-013 in the flow coverage register tracks the owner review.

  ## Coverage limits
  - **Read in full:** the persona file, the three targets, FEATURE_CATALOG, PRD, FRD, GAP_REGISTER and RISKS_AND_OPEN_DECISIONS. No other standards were supplied.
  - **Not read in full:** all the feature spec files under `/home/user/talentsphere-complete/docs/01-product/features/` (identity-profile, social-community-events, campus-freelance-ventures, jobs-recruitment, organizations-commerce, learning, portfolio-career-mentorship, skills-assessment-credentials, trust-platform). I read relevant sections and searched the rest.
  - **Architecture and experience docs:** mostly searched, with targeted sections read.
  - **Meaning of "missing":** the terms listed were not found. A feature worded differently could have escaped the search.
```

### Scope: duplicates, priorities, dependencies

```text
Zoom-out review: 14 findings, no Blockers, 11 Major, 3 Nit. The context check passes (PRD states the objective and why). Paths are under /home/user/talentsphere-complete/docs/01-product/.

  **1. Major. FEATURE_CATALOG.md:61 and features/identity-profile.md:526. An R0 Must depends on an R1 feature.**
  Evidence: IDN-F08 (R0 M) lists "staff work queue in TRS-F10". TRS-F10 is R1 (catalogue:353). UJ-25 puts the privacy operations desk in R1 (USER_JOURNEYS.md:736). CF-147 covers only TRS-F08.
  Suggestion: make the TRS-F10 queue an R1 extension, not a dependency of IDN-F08, and name how R0 handles exceptions.

  **2. Major. FEATURE_CATALOG.md:151 and :344. R1 blocking is owned by an R3 feature.**
  Evidence: the SOC-F01 row is R3, but its text says block and mute ship in R1. TRS-F01 (R1 M) already owns "Reporting and blocking", yet its block record is stored as SOC-E03 and is "needed from R1, before the rest of SOC-F01" (trust-platform.md:314). SOC-F01 also depends on PRO-F06.
  Suggestion: move block and mute into TRS-F01 (or give them their own R1 ID) and leave SOC-F01 as connections and follows.

  **3. Major. FEATURE_CATALOG.md:287. CAR-F01 (R1 M) needs later-release features.**
  Evidence: CAR-F01.R3 requires three trials (short project, practice set, talk or conversation) for exploring users (portfolio-career-mentorship.md:597). The practice library is R2 (ASM-F04); events and mentors are R3. The gap view is also R2 (:578). UJ-03 says R1 is "goal only" (USER_JOURNEYS.md:228).
  Suggestion: cut R1 to storing a target role, or move CAR-F01 to R2 with CAR-F02.

  **4. Major. FEATURE_CATALOG.md:320 and :132. A Must depends on a Should.**
  Evidence: ORG-F08 (R4 M) depends on LRN-F07 (S). The spec allows assigning "a course or path" (organizations-commerce.md:532) but lists LRN-F07 as a dependency (:542).
  Suggestion: depend on LRN-F02 and treat path assignment as optional, or make LRN-F07 M.

  **5. Major. FEATURE_CATALOG.md:292 and :209. Interview reviews are built twice, the first before their gate.**
  Evidence: CAR-F06 (R3) publishes interview experiences (rounds, topics, tips) per organization (portfolio-career-mentorship.md:785-801). JOB-F08 (R4) covers "what work and interviews are like" (jobs-recruitment.md:521). OD-23, on review publication terms, gates only JOB-F08 and JOB-F09 at R4.
  Suggestion: remove experience sharing from CAR-F06 and keep it as JOB-F08's interview review type.

  **6. Major. FEATURE_CATALOG.md:152. The feed is an R3 Must that no R3 acceptance journey needs.**
  Evidence: the R3 promise is a college placement season (PRD.md:171). In USER_JOURNEYS.md, SOC-F02 is cited only by UJ-05 step 6 (:267), and UJ-05 is not in the R3 acceptance list.
  Suggestion: make SOC-F02 S or move it to R4; keep SOC-F03 where communities and organization updates need it.

  **7. Major. FEATURE_CATALOG.md:62 and :247. Under-18 accounts ship a release before the school product.**
  Evidence: IDN-F09 is R3 M. CAM-F10, the school explorer, is R4 S. UJ-01 cannot run its discovery or summary steps until R4 (USER_JOURNEYS.md:168). OD-A14 (whether under-18 opens) is still pending.
  Suggestion: move IDN-F09 and under-18 access to R4 with CAM-F10, updating PRD.md:60, :171 and UJ-22.

  **8. Major. FEATURE_CATALOG.md:76 and :87. Two features collect the same peer statement.**
  Evidence: PRO-F08 and SKL-F04 are both R3 S, both need a connection, and both take a relationship, context and free text from, for example, a former manager (identity-profile.md:1063-1067; skills-assessment-credentials.md:262-266). Their mutual-praise windows differ: 90 days (PRO-F08.R4) and 30 days (SKL-F04.R5).
  Suggestion: merge into one request with an optional skill tag that alone can create evidence.

  **9. Major. FEATURE_CATALOG.md:134 and :192. Live sessions are specified twice.**
  Evidence: LRN-F09 and EVT-F04 (both R3 S) each define lobby or join, recording notice, questions or chat, polls, captions, presence counting across devices and recording publication over PLT-F11 (learning.md:569-593; social-community-events.md:1437-1462). Recording deadlines differ (48 hours target and 24 hours).
  Suggestion: one live-session capability in PLT-F11, with course attendance and event registration as thin adapters.

  **10. Major. FEATURE_CATALOG.md:361 and PRD.md:123-125. R1 search is far wider than the R1 loop.**
  Evidence: PLT-F03 (R1 M) covers people, courses, events, communities and content, most of which arrive in R2 or R3. Recruiter people search is REC-F09 (R2). It also adds 50 generic saved searches while jobs already use JOB-F04 (trust-platform.md:1236).
  Suggestion: limit R1 to jobs, organizations and skills, use JOB-F04 for saving, and add object types with their releases.

  **11. Major. FEATURE_CATALOG.md:204 (and the rows at :61, :202, :206, :207). The catalogue, which owns dependencies, disagrees with the specs.**
  Evidence: JOB-F03 spec adds SKL-F03 and PRO-F07 (jobs-recruitment.md:318). JOB-F01 adds TRS-F04 and TRS-F07 (:198). JOB-F05 adds SKL-F03 and PLT-F06 (:397). JOB-F06 adds MSG-F03 (:448). IDN-F08 adds PLT-F06 and TRS-F10. Release planning from the catalogue would miss these.
  Suggestion: reconcile every catalogue "Depends on" cell with its spec and check it automatically.

  **12. Nit. FEATURE_CATALOG.md:363. The command menu duplicates search in R1.**
  Evidence: PLT-F05 and PLT-F03 both claim Ctrl+K (trust-platform.md:1320 and :1234).
  Suggestion: fold actions into PLT-F03 and move the command menu out of R1.

  **13. Nit. FEATURE_CATALOG.md:71. Résumé import is wide for an R1 Must.**
  Evidence: it takes PDF, DOCX, RTF, TXT, other-network ZIP or CSV exports up to 50 MB, and text recognition for image PDFs (identity-profile.md:853, :858).
  Suggestion: R1 takes text PDF and DOCX; defer export archives and OCR.

  **14. Nit. FEATURE_CATALOG.md:159 and :318. Two features are named "organization page".**
  Evidence: "SOC-F09 Organization pages and updates" against "ORG-F06 Organization page"; the SOC-F09 spec says ORG-F06 owns the page (social-community-events.md:439).
  Suggestion: rename SOC-F09 to "Organization updates and followers".

  **Coverage**
  - Read in full: persona, zoom-out standard, FEATURE_CATALOG.md, PRD.md, GAP_REGISTER.md, RISKS_AND_OPEN_DECISIONS.md, DECISION_REGISTER.md.
  - Not read in full: all nine files in features/ (dependency rows plus selected sections), USER_JOURNEYS.md (selected journeys and searches), IMPLEMENTATION_ROADMAP.md and REQUIREMENTS_TRACEABILITY.md (search hits only). Other product documents were not opened.
  - Findings 6, 7 and 10 are scope judgments, not contradictions. Moving releases needs an owner decision (IMPLEMENTATION_ROADMAP.md:278); none of these argues against removing anything from R1-R5 scope (OD-A01).
  - No source code was read, nothing was edited, and no validation commands were run. No memory notes were used.
```

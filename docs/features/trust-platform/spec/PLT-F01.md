# PLT-F01 Notifications

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

A domain states a fact and a recipient. PLT decides whether, when, where and in which language the person hears it. Appointments, contracts and money use the category `transaction` because missing them causes harm.

| Channel | Used for | Default rule |
| --- | --- | --- |
| In app | Every type | Always, except when the subject is no longer visible |
| Email | `transaction`, `security`, `hiring`, `learning`, digests | On, by type as in the table below |
| Push (browser from R1, phone app from R4) | Items with a time or a waiting person | Off until the person allows it at a moment that explains the use |
| SMS | Security codes; appointment changes within 12 hours when no other channel is confirmed | Only to a verified number; never marketing |
| Digest | `social`, `community`, `learning` suggestions, job alerts | Daily at 08:00 or weekly on Monday 08:00 local time; job alerts daily; others weekly |

| Aspect | Specification |
| --- | --- |
| Objective | People hear what matters once, in their language, at a suitable time |
| Users | Everyone; staff for templates and delivery health |
| User story | PLT-F01.U1 As a candidate, I hear at once when an interview moves.<br>PLT-F01.U2 As any member, I choose channels by category and my quiet hours.<br>PLT-F01.U3 As a person with several contexts, I have one list that says which context an item belongs to.<br>PLT-F01.U4 As an operator, I see a provider failing before people complain. |
| Preconditions | The type is registered with category, default channels, template in English and Hindi, and expiry |
| Trigger | A registered event, or a "notify" call from the owning domain |
| Main flow | 1. PLT checks that the recipient may still see the subject and asks the owner for display text.<br>2. It stores the in-app item.<br>3. It works out channels from category, preferences, consent, age, quiet hours and limits.<br>4. It joins items with the same collapse key.<br>5. It renders the template in the person's language and hands it to the provider.<br>6. Provider callbacks update the delivery state.<br>7. Opening the item switches context if needed and marks it as read. |
| Alternative flows | a. **Provider fails:** second provider, then the next channel for security and transaction.<br>b. **Address is dead:** the address is marked, PLT-V02 is published and IDN asks the person to correct it.<br>c. **Digest:** items collect until the chosen time; an empty digest is not sent.<br>d. **Broadcast:** a service message to many people needs a second person and a test send first. |
| Result (postconditions) | Item stored; delivery recorded; nothing sent twice |
| Rules (IDs) | PLT-B01, PLT-B02, PLT-B03, PLT-B04, PLT-B05, PLT-B06, PLT-B07, PLT-B08, PLT-B09, PLT-B46 |
| Input | Type, recipient, subject, values, not-before, expiry, collapse key |
| Output | In-app item, outside messages, delivery states |
| Permissions | Own items and preferences. Staff: `platform.template.manage`, `platform.broadcast.send`, `platform.health.read`, `platform.event.replay`, `platform.job.manage` |
| Validation | A template may use only registered values; both launch languages must exist before a type goes live |
| Errors (user-visible outcome) | Preferences cannot be saved: the switch returns to its earlier state with "Not saved. Try again." |
| Edge cases | Account under deletion (only security and data-request messages); person in two time zones in one day (zone in settings holds until changed); the matter ends before sending (dropped); two emails for one account (primary only, security to both) |
| Depends on | IDN-F07 |
| Integrations (INT and event IDs) | INT-40, INT-37; consumes every event in the table of types; produces PLT-V02 |
| Screens / Data / API (IDs) | PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 / PLT-E01, PLT-E02, PLT-E03, PLT-E22, PLT-E24, PLT-E25 / PLT-P01, PLT-P02, PLT-P03, PLT-P04, PLT-P05, PLT-P06, PLT-P07, PLT-P08, PLT-P09, PLT-P10, PLT-P86, PLT-P87, PLT-P88, PLT-P89 |

| ID | The system must |
| --- | --- |
| PLT-F01.R1 | Create an in-app item within 5 seconds of the event and hand a security message to a provider within 10 seconds (95th percentile targets) |
| PLT-F01.R2 | Refuse to switch off `security` and `transaction`, except a part that a type's row marks as switchable, and explain why beside the locked switch |
| PLT-F01.R3 | Hold messages in quiet hours and send them at the end, joined where possible, or drop them if expired |
| PLT-F01.R4 | Send one message for one source event, recipient and channel, even when the event arrives several times |
| PLT-F01.R5 | Check visibility of the subject at the moment of sending and drop the message if it is lost |
| PLT-F01.R6 | Change provider as in PLT-B07, and alert staff when less than 95% of messages of a channel are accepted in 10 minutes (config) |
| PLT-F01.R7 | Mark an address after one permanent failure or complaint, and stop sending to it, except security messages when no other address exists |
| PLT-F01.R8 | Offer one-click unsubscribe in every email that can be switched off, and record it as the person's choice |
| PLT-F01.R9 | Show the unread count as the number of items that wait, across contexts, updated within 5 seconds on open devices |
| PLT-F01.R10 | Replay failed events only to the consumer that failed, in order per subject, with a reason and with a second person above 1,000 events; refuse an event older than 25 days and name the reconciliation job instead |
| PLT-F01.R11 | Show the state of work that takes longer than 2 seconds to the person who started it, and let that person or a holder of `platform.job.manage` cancel it |
| PLT-F01.R12 | Register one notification type, with owner, audience, time and category, for every notice that a requirement names, and refuse a release in which a requirement names a notice without a registered type |
| PLT-F01.R13 | Register the locked types data_breach_notice and service_notice, category security and transaction, and show open service incidents on a public status page that PLT-F01 owns (GAP-447) |
| PLT-F01.R14 | Register a type, audience and opt-out rule for version offers, cohort moves, live sessions, aid decisions, regrades, peer review and endorsements (GAP-485) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| PLT-F01.A1 | Given quiet hours and a new follower at 23:00, when the event arrives, then the app shows it and no push or email is sent before 08:00 | PLT-F01.T1 | integration |
| PLT-F01.A2 | Given an interview moved at 23:00 for 09:00 next day, when the event arrives, then the push is sent at once | PLT-F01.T2 | integration |
| PLT-F01.A3 | Given one event delivered three times, when it is processed, then one email exists | PLT-F01.T3 | integration |
| PLT-F01.A4 | Given the first email provider is down, when a sign-in code is asked for, then the second provider accepts it within 20 seconds | PLT-F01.T4 | integration |
| PLT-F01.A5 | Given a rejected application, when the email is sent, then its text contains neither the result nor a reason | PLT-F01.T5 | integration |
| PLT-F01.A6 | Given an unsubscribe link, when it is opened without sign-in, then only that category and channel are off within 1 minute | PLT-F01.T6 | E2E |
| PLT-F01.A7 | Given an account of a person aged 15, when a marketing message is requested, then nothing is created | PLT-F01.T7 | security |
| PLT-F01.A8 | Given 1,000 failed events that are replayed twice, when both runs finish, then each effect exists once | PLT-F01.T8 | integration |
| PLT-F01.A9 | Given a failed event 26 days old, when a replay is asked for, then it is refused with the name of the reconciliation job | PLT-F01.T9 | API |
| PLT-F01.A10 | Given a requirement that names a notice, when the release check runs without a registered type, then the check fails with the requirement ID | PLT-F01.T10 | integration |
| PLT-F01.A11 | Given a breach notice and a user who switched off every optional category, when the notice is sent, then it reaches the user and cannot be switched off | PLT-F01.T11 | integration |
| PLT-F01.A12 | Given each of those events, when it occurs, then exactly one message of a registered type is created | PLT-F01.T12 | integration |

#### All notification types

"Call" means that the owning domain asks PLT directly because the matter has no cross-domain event. **App** is always included. **D** is the digest. A locked type cannot be switched off. "Off" means that outside channels can be switched off by category; the item in the app stays. No type is sent before the release of its feature.

| Type | Trigger | Audience | Default channels | Can be switched off | Category |
| --- | --- | --- | --- | --- | --- |
| `account_welcome` | IDN-V01 | New member | App, email | No | transaction |
| `security_code` | Call, IDN-F02 | Person who signs in | Email or SMS | No | security |
| `security_alert` | IDN-V07 | Account owner | App, email, push | No | security |
| `account_restricted` | IDN-V02 | Account owner | App, email | No | security |
| `account_deletion_requested` | IDN-V03 | Account owner | App, email | No | security |
| `account_erased` | IDN-V04 | Last known email | Email | No | security |
| `permissions_changed` | IDN-V06 | Person whose access changed | App, email | No | security |
| `data_export_ready` | Call, IDN-F08 | Person who asked | App, email | No | transaction |
| `guardian_request` | Call, IDN-F09 | Guardian | Email, SMS | No | transaction |
| `support_access_request` | Call, TRS-F05 | Account owner | App, push, email | No | security |
| `support_access_ended` | Call, TRS-F05 | Account owner | App, email | No | security |
| `policy_changed` | TRS-V03 | Everyone affected | App, email if material | No | transaction |
| `verification_answered` | CRD-V03 | Claim owner | App, email | Email only | transaction |
| `credential_issued` | CRD-V01 | Holder | App, email | Off | learning |
| `credential_revoked` | CRD-V02 | Holder; organizations that relied on it | App, email | No | transaction |
| `evidence_added` | SKL-V01 | Person | App | Off | learning |
| `evidence_revoked` | SKL-V02 | Person; recruiter with an open application | App, email | No | transaction |
| `skill_proof_ageing` | Call, SKL-F05 | Person | App, D | Off | learning |
| `profile_viewed_summary` | Call, PRO-F09 | Person | App, D | Off | social |
| `recommendation_received` | Call, PRO-F08 | Person | App, email | Off | social |
| `assessment_assigned` | Call, ASM-F06 | Test taker | App, email | No | transaction |
| `assessment_closing` | Call, ASM-F06, 24 hours before | Test taker who has not started | App, email, push | No | transaction |
| `assessment_result_ready` | ASM-V02 | Test taker, after release | App, email | Off | learning |
| `assessment_voided` | ASM-V03 | Test taker | App, email | No | transaction |
| `integrity_review_opened` | ASM-V04 | Test taker | App, email | No | transaction |
| `job_alert` | JOB-V01 matched by JOB-F04 | Person with a saved alert | D daily, or push if chosen | Off | digest |
| `saved_job_closing` | JOB-V02, and call 48 hours before | Person who saved it | App, push | Off | hiring |
| `application_received` | JOB-V03 | Candidate | App, email | No | transaction |
| `new_application` | JOB-V03 | Recruiters of the job | App, D daily | Off | hiring |
| `application_withdrawn` | JOB-V04 | Recruiters of the job | App | Off | hiring |
| `application_status_changed` | REC-V01 | Candidate | App, email | Off | hiring |
| `application_decision` | REC-V05 | Candidate | App, email | No | transaction |
| `reply_overdue` | Call, REC-F08 | Recruiter, hiring manager | App, email | Off | hiring |
| `interview_scheduled` | REC-V02 | Candidate, interviewers | App, email, push | No | transaction |
| `interview_reminder` | Call, REC-F05, 24 hours and 1 hour before | Candidate, interviewers | App, push; email at 24 hours | Off | hiring |
| `scorecard_due` | Call, REC-F06 | Interviewer | App, email | Off | hiring |
| `offer_sent` | REC-V03 | Candidate | App, email, push | No | transaction |
| `offer_accepted` | REC-V04 | Recruiter, hiring manager | App, email | Off | hiring |
| `offer_expiring` | Call, REC-F07, 48 hours before | Candidate | App, email, push | No | transaction |
| `outreach_received` | Call, REC-F10 | Candidate who allowed contact | App, email | Off | hiring |
| `placement_drive_published` | CAM-V03 | Eligible students | App, email | Off | hiring |
| `placement_started` | CAM-V01 | Intern, supervisor, institution mentor | App, email | No | transaction |
| `placement_log_due` | Call, CAM-F02 | Intern | App, push | Off | learning |
| `enrolment_started` | LRN-V02 | Learner | App, email | No | transaction |
| `course_completed` | LRN-V03 | Learner | App, email | Off | learning |
| `learner_at_risk` | LRN-V05 | Instructor or adviser | App, D | Off | learning |
| `learning_reminder` | Call, LRN-F03, by the learner's own schedule | Learner | App, push | Off | learning |
| `assignment_due` | Call, LRN-F05, 48 hours before | Learner | App, email | Off | learning |
| `feedback_ready` | Call, LRN-F05 | Learner | App, email | Off | learning |
| `course_question_answered` | Call, LRN-F10 | Learner who asked | App, email | Off | learning |
| `course_review_decision` | Call, LRN-F12 | Instructor | App, email | No | transaction |
| `course_published` | LRN-V01 | Followers of the instructor | App, D | Off | learning |
| `training_assigned` | ORG-V04 | Employee | App, email | No | transaction |
| `cohort_cancelled` | LRN-V06 | Members and staff of the cohort | App, email | No | transaction |
| `course_withdrawn` | LRN-V07 | Learners with access | App, email | No | transaction |
| `goal_next_step` | CAR-V01, CAR-V02 | Person | App | Off | learning |
| `outcome_check_in` | CAR-V03, and call at 30, 90 and 180 days | Person with a goal | App, email | Off | learning |
| `connection_request` | Call, SOC-F01 | Person asked | App, D | Off | social |
| `connection_accepted` | SOC-V01 | Person who asked | App | Off | social |
| `post_response` | Call, SOC-F04 | Author | App, D | Off | social |
| `mention` | SOC-V02 | Mentioned person | App, push | Off | social |
| `newsletter_issue` | Call, SOC-F07 | Subscriber | Email | Off, by newsletter | digest |
| `message_received` | MSG-V01 | Participant | App, push; email after 30 minutes unread | Off | social |
| `message_request` | Call, MSG-F02 | Person asked | App, D | Off | social |
| `community_joined` | COM-V01 | New member, moderators if approval is needed | App | Off | community |
| `community_ownership_offer` | Call, COM-F01 | Moderators, then members | App, email | Off | community |
| `answer_accepted` | COM-V02 | Answer author | App | Off | community |
| `thread_activity` | Call, COM-F02 | Follower of the thread | App, D | Off | community |
| `event_published` | EVT-V01 | Followers and community members | App, D | Off | community |
| `event_registration` | EVT-V02 | Attendee | App, email with calendar file | No | transaction |
| `event_reminder` | Call, EVT-F02, 24 hours and 15 minutes before | Attendee | App, email, push | Off | community |
| `event_cancelled` | EVT-V05 | Attendee | App, email, push | No | transaction |
| `event_changed` | EVT-V06 | Registered people | App, email, push | No | transaction |
| `registration_decided` | Call, EVT-F02, also when no answer came in time | Person who asked | App, email | No | transaction |
| `event_result` | EVT-V04 | Participant | App, email | Off | community |
| `project_confirmation_request` | Call, PRJ-F04 | Named collaborator | App, email | Off | social |
| `project_published` | PRJ-V01 | Co-contributors | App | Off | social |
| `project_handover_offer` | Call, PRJ-F05 | Members with `manage` access | App, email | No | transaction |
| `booking_confirmed` | MNT-V01 | Mentee, mentor | App, email with calendar file | No | transaction |
| `session_reminder` | Call, MNT-F03, 24 hours and 15 minutes before | Mentee, mentor | App, push; email at 24 hours | Off | learning |
| `session_follow_up` | MNT-V02 | Mentee, mentor | App, email | Off | learning |
| `booking_cancelled` | MNT-V03 | Other party; both parties when the platform cancels; the named supervisor when a minor takes part and the cause is `safety` | App, email, push | No | transaction |
| `booking_problem_decided` | Call, MNT-F04 | Mentee, mentor | App, email | No | transaction |
| `contract_activated` | FRL-V01 | Client, freelancer | App, email | No | transaction |
| `milestone_accepted` | FRL-V02 | Freelancer | App, email | No | transaction |
| `work_dispute_step` | FRL-V04, and calls from FRL-F06 | Client, freelancer | App, email | No | transaction |
| `organization_invitation` | Call, ORG-F02 | Invited person | Email, app | No | transaction |
| `organization_verified` | ORG-V01 | Owners, admins | App, email | No | transaction |
| `organization_restricted` | ORG-V02 | Owners, admins | App, email | No | security |
| `membership_changed` | ORG-V03 | Member | App, email | No | transaction |
| `application_closed_without_decision` | JOB-F06.R10 | Candidate | App, email | No | transaction |
| `candidates_reassigned` | ORG-V03, REC-F08.R6 | New owner of the candidates | App, email | No | transaction |
| `order_receipt` | PAY-V01 | Buyer | App, email | No | transaction |
| `refund_completed` | PAY-V02 | Buyer | App, email | No | transaction |
| `payment_failed` | Call, PAY-F02, PAY-F04 | Buyer, billing manager | App, email | No | transaction |
| `renewal_notice` | Call, PAY-F04, 7 days before a monthly and 30 days before a yearly charge (config, PAY-B10) | Subscriber | App, email | No | transaction |
| `entitlement_limit` | PAY-V03, and call at 80% | Account or organization admin | App, email | The 80% notice only | transaction |
| `delivery_reminder` | Call, FRL-F04 | Client | App, email | No | transaction |
| `proposal_result` | Call, FRL-F03 | Freelancer | App, email | No | transaction |
| `verification_expiring` | Call, ORG-F05 | Organization admins | App, email | No | transaction |
| `trial_ending` | Call, PAY-F04 | Subscriber | App, email | No | transaction |
| `invoice_overdue` | Call, PAY-F05 | Organization billing admins | App, email | No | transaction |
| `training_reminder` | Call, ORG-F08 | Assigned person | App, email | No | transaction |
| `internal_opportunity_message` | Call, ORG-F10 | Employee | App, email | No | transaction |
| `payout_failed` | Call, PAY-F06 | Seller | App, email | No | transaction |
| `information_request` | Call, TRS-F02 | Person asked | App, email | No | transaction |
| `payout_settled` | PAY-V04 | Seller | App, email | No | transaction |
| `held_fund_released` | PAY-V06 | Freelancer, client | App, email | No | transaction |
| `held_fund_bank_dispute` | Call, PAY-F07, when a bank dispute opens or ends | Freelancer, client | App, email | No | transaction |
| `report_received` | Call, TRS-F01 | Reporter | App, email if no account | No | transaction |
| `report_decided` | Call, TRS-F02 | Reporter | App, email if no account | No | transaction |
| `moderation_decision` | TRS-V01, and call for `warn` and `educate` | Person or organization affected | App, email | No | security |
| `moderation_reversed` | TRS-V02 | Person or organization affected | App, email | No | security |
| `appeal_update` | Call, TRS-F03 | Person who appealed | App, email | No | transaction |
| `support_reply` | Call, TRS-F05 | Person who asked | App, email | No | transaction |
| `grievance_update` | Call, TRS-F10 | Complainant | Email, app | No | transaction |
| `approval_requested` | Call, TRS-F06 | Staff approvers | App, email | No | transaction |
| `account_merge_step` | Call and TRS-V04, TRS-F08 | Owner of both accounts | App, email to both | No | security |
| `file_rejected` | PLT-V01 | Uploader | App | No | transaction |
| `recording_ready` | PLT-V03, after processing | Participants with access | App | Off | learning |
| `connection_needs_attention` | Call, PLT-F10 | Person or organization admin | App, email | Repeat reminder only | transaction |
| `webhook_disabled` | Call, PLT-F10 | Organization admin | App, email | No | transaction |
| `offline_pack_expiring` | Call, PLT-F08, 3 days before | Person | App, push | Off | learning |
| `guardian_renewal_due` | Call, IDN-F09, before the 12-month consent ends (lead time config) | Guardians of the person | Email, SMS | No | transaction |
| `adulthood_approaching` | Call, IDN-F09, 30 days before the 18th birthday | Person and guardians | App, email | No | transaction |
| `correction_answered` | Call, IDN-F08, when the record owner answers | Person who asked for the correction | App, email | No | transaction |
| `sso_certificate_expiring` | Call, IDN-F10, 30, 14 and 3 days before the certificate ends | Organization admins who manage enterprise sign-in | App, email | No | transaction |
| `open_to_work_ending` | Call, PRO-F07, 7 days before it ends | Person | App, email | Off | hiring |
| `posting_date_needed` | Call, JOB-F01, when the closing date passes during review | Author of the job post | App, email | No | transaction |
| `organization_closing` | Call, ORG-F01, when closing starts | All members | App, email | No | transaction |
| `membership_ending` | Call, ORG-F02, 7 days before a membership end date | Organization admins | App, email | No | transaction |
| `credit_limit_reached` | Call, PAY-F05, when an order on account is refused for the approved limit | Organization billing admins | App, email | No | transaction |
| `grant_limit` | Call, PAY-F03, at 80% and 100% of a grant balance | Sponsor of the grant | App, email | No | transaction |
| `payout_waiting` | Call, PAY-F06, when a payout is delayed or held (the notice of a hold is left out if it would harm an investigation) | Seller | App, email; every verified channel after a change of bank details | No | transaction |
| `holding_time_ending` | Call, PAY-F07, 14 days before the partner's holding limit | Client, freelancer, `staff_finance` | App, email | No | transaction |
| `refund_refused` | Call, PAY-F08, when a refund request is refused or the bank refuses the money back | Buyer | App, email | No | transaction |
| `storage_limit` | Call, PLT-F06, at 80% and 100% of the storage limit | Person, or organization admins for organization storage | App, email | No | transaction |
| `product_news` | Call, staff broadcast | People who opted in | Email | Yes, opt-in | marketing |
| `data_breach_notice` | Call, TRS-F10 | Affected people | App, email | No | security |
| `service_notice` | Call, PLT-F01 | Affected users | App, email | No | transaction |
| `course_version_offer` | Call, LRN-F12 | Enrolled learners | App, email | Yes | transaction |
| `cohort_moved` | Call, LRN-F08 | Cohort members | App, email | No | transaction |
| `live_session_changed` | Call, LRN-F09 | Registered learners | App, email, push | No | transaction |
| `aid_decision` | Call, LRN-F14 | Applicant | App, email | No | transaction |
| `regrade_result` | Call, ASM-F07 | Test taker | App, email | No | transaction |
| `peer_review_update` | Call, LRN-F05 | Submitter and reviewers | App, email | Yes | transaction |
| `endorsement_update` | Call, SKL-F04 | Subject and endorser | App, email | Yes | social |

Three `transaction` types have a part that can be switched off, as their row says, because nothing is lost at that moment.

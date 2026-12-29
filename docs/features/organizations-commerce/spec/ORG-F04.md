# ORG-F04 Organization settings and policies

Feature of [this module](../SPEC.md), which holds the domain rules and life cycles.

| Aspect | Specification |
| --- | --- |
| Objective | An organization sets its own rules once and they hold everywhere |
| Users | Owners, admins |
| User story | **ORG-F04.U1** As an admin I want to require a second factor so that accounts are safe. **ORG-F04.U2** As an HR lead I want hiring defaults so that every post follows them |
| Preconditions | Organization `active` |
| Trigger | "Settings" in the organization workspace |
| Main flow | 1. Admin opens a policy group<br>2. System shows the current value, where it comes from (platform, organization or unit) and who changed it last<br>3. Admin changes it and sees the effect ("12 people will have to add a second factor")<br>4. Admin saves; security policies need step-up<br>5. The new policy version applies from now or from a chosen date |
| Alternative flows | **Unit override:** a stricter value for a unit. **Domain:** admin adds a domain, publishes a DNS record or answers a code sent to an address on the domain, and system checks it |
| Result | A versioned policy that every domain reads through one interface |
| Rules | ORG-B08, ORG-B09, ORG-B12 |
| Input | Policy values, effective date, domain names |
| Output | Effective policy per unit; history |
| Permissions | `organizations.settings.read`, `organizations.settings.manage` for name, brand and domains, `organizations.policy.manage` with step-up |
| Validation | Each policy key has a type, range and platform minimum; effective date up to 90 days ahead |
| Errors | "TalentSphere needs at least 10 people in a group report. You can raise this, not lower it." |
| Edge cases | Requiring a second factor does not lock people out: they get 7 days (config) and then can only add a factor. Domain already proven by another verified organization: refused with a dispute route. A domain check that fails 3 days in a row removes the proof and tells owners |
| Depends on | ORG-F02 |
| Integrations | INT-37, INT-40; policies are read by JOB, REC, LRN, MSG and PLT-F07 |
| Screens / Data / API | ORG-S07 / ORG-E05, ORG-E01 / ORG-P24, ORG-P25, ORG-P26, ORG-P27 |

Policy keys. A key appears with the release of the feature that uses it:

| Group | Keys and defaults (config) |
| --- | --- |
| Security | `require_second_factor` true for owners and billing roles, false for others; `session_max_hours` 12; `allowed_email_domains` none; `sso_required` false (R4) |
| Hiring | `pay_range_required` true, cannot be turned off, a post may give a stated reason instead; `reapply_wait_days` 0; `offer_approvers_min` 1; `scorecard_before_discussion` true |
| Data | `candidate_retention_months` 24, may be shortened; `export_allowed_roles` owner and admin; `analytics_min_group` 10 |
| Learning | `result_visible_to_employer` false; `self_enrol_catalogue` false |
| AI | `ai_drafting` true; `ai_summaries_in_hiring` false; it cannot be turned on until the AI quality gate passes (ORG-F04.R7) |
| Branding | Logo, colour checked for contrast, email signature |

| ID | The system must |
| --- | --- |
| ORG-F04.R1 | Store each policy change as a new version with the author, time and effective date, and keep earlier versions |
| ORG-F04.R2 | Compute the effective value as the strictest of platform, organization and unit chain, and return its source |
| ORG-F04.R3 | Refuse a value below the platform minimum with 422 and the minimum |
| ORG-F04.R4 | Show the number of people affected before a security policy is saved |
| ORG-F04.R5 | Prove a domain by DNS text record or by a code to `admin`, `hostmaster` or `postmaster` at the domain, and re-check DNS weekly |
| ORG-F04.R6 | Make a policy change effective in all domains within 60 seconds |
| ORG-F04.R7 | Keep the `ai_summaries_in_hiring` switch off by default, and refuse to turn it on, at any level, until the AI summary use case has passed its evaluation and release approval (PLT-F07.R8) |

| ID | Given / When / Then | Test ID | Test level |
| --- | --- | --- | --- |
| ORG-F04.A1 | Given an organization retention of 12 months and a unit value of 18, when the unit policy is saved, then it is refused as looser | ORG-F04.T1 | unit |
| ORG-F04.A2 | Given a member without a second factor, when the policy starts and 7 days pass, then they reach only the page to add one | ORG-F04.T2 | E2E |
| ORG-F04.A3 | Given a domain held by a verified organization, when another adds it, then it is refused without naming the holder | ORG-F04.T3 | API |
| ORG-F04.A4 | Given a `member` role, when they call the policy operation, then the answer is 403 | ORG-F04.T4 | security |
| ORG-F04.A5 | Given a summary use case that has not passed its evaluation, when an owner turns on `ai_summaries_in_hiring`, then the answer is 422 and the value stays off | ORG-F04.T5 | API |

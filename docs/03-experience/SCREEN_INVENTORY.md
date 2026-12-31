# TalentSphere — Complete Screen Inventory

**Status:** Discovery baseline · documentation-only. The tables between `generated` markers are rebuilt by `python3 scripts/generate_screen_inventory.py`; change the owning screen file or catalogue row, not the table (`OD-A11`).  
**Authority:** The `SCREENS.md` files of the [feature modules](../features/README.md) own screen names, routes, purpose, access, navigation, field validation, actions and states. This index does not replace them.

## Census

<!-- generated:census -->

| Measure | Count |
| --- | --- |
| Product domains | 22 |
| Catalogued features | 214 |
| Screen specifications | 409 |
| Unique screen IDs | 409 |
| Release distribution | R0 14; R1 49; R2 52; R3 50; R4 34; R5 15 |

<!-- /generated:census -->

User journeys: 27 ([user journeys](../01-product/USER_JOURNEYS.md)). Business processes: 13 (BRD §13).

**Scope resolution:** OD-A01 approves full multi-release R1–R5 scope; OD-A02 approves a broad Indian final-year-student + startup entry wedge. The 44-screen wedge flow set is PROPOSED and is not the full-product inventory.

## Domain census

<!-- generated:domains -->

| Domain | Features | Screens | Canonical specification |
| --- | ---: | ---: | --- |
| ASM | 13 | 23 | [ASM screens](../features/skills-assessment-credentials/SCREENS.md) |
| CAM | 10 | 28 | [CAM screens](../features/campus-freelance-ventures/SCREENS.md) |
| CAR | 9 | 13 | [CAR screens](../features/portfolio-career-mentorship/SCREENS.md) |
| COM | 7 | 11 | [COM screens](../features/social-community-events/SCREENS.md) |
| CRD | 7 | 14 | [CRD screens](../features/skills-assessment-credentials/SCREENS.md) |
| EVT | 8 | 15 | [EVT screens](../features/social-community-events/SCREENS.md) |
| FRL | 8 | 19 | [FRL screens](../features/campus-freelance-ventures/SCREENS.md) |
| IDN | 10 | 25 | [IDN screens](../features/identity-profile/SCREENS.md) |
| JOB | 12 | 17 | [JOB screens](../features/jobs-recruitment/SCREENS.md) |
| LRN | 20 | 39 | [LRN screens](../features/learning/SCREENS.md) |
| MNT | 7 | 17 | [MNT screens](../features/portfolio-career-mentorship/SCREENS.md) |
| MSG | 5 | 7 | [MSG screens](../features/social-community-events/SCREENS.md) |
| ORG | 11 | 23 | [ORG screens](../features/organizations-commerce/SCREENS.md) |
| PAY | 10 | 20 | [PAY screens](../features/organizations-commerce/SCREENS.md) |
| PLT | 14 | 29 | [PLT screens](../features/trust-platform/SCREENS.md) |
| PRJ | 7 | 12 | [PRJ screens](../features/portfolio-career-mentorship/SCREENS.md) |
| PRO | 10 | 16 | [PRO screens](../features/identity-profile/SCREENS.md) |
| REC | 14 | 22 | [REC screens](../features/jobs-recruitment/SCREENS.md) |
| SKL | 7 | 9 | [SKL screens](../features/skills-assessment-credentials/SCREENS.md) |
| SOC | 11 | 15 | [SOC screens](../features/social-community-events/SCREENS.md) |
| TRS | 10 | 25 | [TRS screens](../features/trust-platform/SCREENS.md) |
| VEN | 4 | 10 | [VEN screens](../features/campus-freelance-ventures/SCREENS.md) |

<!-- /generated:domains -->

## Screen register

Release is derived from linked feature IDs. A screen linked to multiple features can span multiple releases. Role/access wording and navigation text are retained from the source rather than normalized by assumption.

<!-- generated:register -->

| Screen ID | Screen | Domain | Release(s) | Feature IDs | Role/access wording | Route | Entry / exit wording | Specification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IDN-S01 | Join | IDN | R0 | IDN-F01 | Visitor; a signed-in person is sent home | /join | [any] Join, an action that needs an account, ORG-S04, IDN-S17 / IDN-S02, IDN-S03; [external] a consumer sign-in provider and back (integration specification §7.2; none at R0, IDN-F02.R1) | [Spec](../features/identity-profile/SCREENS.md#idn-s01-join) |
| IDN-S02 | Confirm contact | IDN | R0 | IDN-F01 | Visitor with an open registration in this browser | /join/confirm | IDN-S01 / PRO-S01, the page the person came from, or IDN-S19 | [Spec](../features/identity-profile/SCREENS.md#idn-s02-confirm-contact) |
| IDN-S03 | Sign in | IDN | R0 | IDN-F02 | Everyone | /sign-in?next= | [header] sign in, [any] protected link, [system] ended session / IDN-S04, IDN-S05, IDN-S23, IDN-S24; [external] a consumer sign-in provider and back (integration specification §7.2; none at R0, IDN-F02.R1); the home of the last context (PLT-S03, ORG-S02, REC-S01, or TRS-S21 on the staff host); [return] the wanted page | [Spec](../features/identity-profile/SCREENS.md#idn-s03-sign-in) |
| IDN-S04 | Second step | IDN | R0 | IDN-F02, IDN-F03 | Person who passed the first step, or a signed-in person | /sign-in/second-step; as a dialog it has no address | IDN-S03, any +SU action / [return] the wanted page from the next parameter of IDN-S03, or [stay] the same action continued on the calling screen; TRS-S21 after a staff sign-in | [Spec](../features/identity-profile/SCREENS.md#idn-s04-second-step) |
| IDN-S05 | Recover account | IDN | R0 | IDN-F04 | Anyone | /recover, /recover/{recoveryId}, /recover/cancel, /reset-password | IDN-S03, a security notice / IDN-S06 after success | [Spec](../features/identity-profile/SCREENS.md#idn-s05-recover-account) |
| IDN-S06 | Security settings | IDN | R0 | IDN-F03 | Signed-in person; changes need step-up | /settings/security | [person menu], PLT-S01 security notice, [any] duty banner / IDN-S07, IDN-S08 | [Spec](../features/identity-profile/SCREENS.md#idn-s06-security-settings) |
| IDN-S07 | Sessions and activity | IDN | R0 | IDN-F02, IDN-F03 | Signed-in person; one alert can be answered from a notice link without signing in | /settings/security/activity | IDN-S06, notice / IDN-S05 after "This wasn't me" | [Spec](../features/identity-profile/SCREENS.md#idn-s07-sessions-and-activity) |
| IDN-S08 | Join two accounts | IDN | R0 | IDN-F03 | Signed-in adult or minor with step-up | /settings/security/join-accounts | IDN-S06 when a contact is in use, help / IDN-S06; after a join request, TRS-S20 shows its progress | [Spec](../features/identity-profile/SCREENS.md#idn-s08-join-two-accounts) |
| IDN-S09 | Contexts and capabilities | IDN | R0 | IDN-F05 | Signed-in person | Switcher CMP-46 in the header; page /settings/account | [header] context switcher, [person menu] / PLT-S03 for the chosen context (REC-S01, LRN-S27, MNT-S10, FRL-S17, VEN-S01, SOC-S14 or IDN-S18 for a space); adding a capability [stay] lists its duties on this screen, then opens that space home, or MNT-S01 where MNT checks conditions first; ORG-S01 to create an organization, ORG-S02 for an organization context, CRD-S11 when a capability needs an identity check | [Spec](../features/identity-profile/SCREENS.md#idn-s09-contexts-and-capabilities) |
| IDN-S10 | Roles | IDN | R0 | IDN-F06 | Permission identity.role.read | /o/{orgHandle}/members/roles | ORG-S03 / IDN-S11, IDN-S12 | [Spec](../features/identity-profile/SCREENS.md#idn-s10-roles) |
| IDN-S11 | Role editor | IDN | R0 | IDN-F06 | identity.role.manage with step-up; others read only | /o/{orgHandle}/members/roles/{roleId} and /new | IDN-S10 / IDN-S10 | [Spec](../features/identity-profile/SCREENS.md#idn-s11-role-editor) |
| IDN-S12 | Member access | IDN | R0 | IDN-F06 | identity.grant.read; changes identity.grant.manage; delegations identity.delegation.manage | /o/{orgHandle}/members/{membershipId}/access and tab "Delegations" at /o/{orgHandle}/members/delegations | ORG-S03, ORG-S05, PLT-S01 notices / IDN-S11 | [Spec](../features/identity-profile/SCREENS.md#idn-s12-member-access) |
| IDN-S13 | Delegate my work | IDN | R0 | IDN-F06 | identity.delegation.create; the receiver sees own requests without it | /o/{orgHandle}/members/my-delegations | [person menu] in an organization, PLT-S01 / [return] the previous page | [Spec](../features/identity-profile/SCREENS.md#idn-s13-delegate-my-work) |
| IDN-S14 | Privacy centre | IDN | R0 | IDN-F07 | Signed-in person; for a minor, read with "Decided by your guardian" | /settings/privacy | [person menu], [any] every consent prompt, PLT-S06, PLT-S11 / IDN-S15, PRO-S08, ORG-S20 | [Spec](../features/identity-profile/SCREENS.md#idn-s14-privacy-centre) |
| IDN-S15 | My data | IDN | R0 | IDN-F08 | Signed-in person with step-up for new requests | /settings/data | IDN-S14 / IDN-S16, PLT-S08 | [Spec](../features/identity-profile/SCREENS.md#idn-s15-my-data) |
| IDN-S16 | Delete account | IDN | R0 | IDN-F08 | Signed-in person with step-up | /settings/data/delete | IDN-S15 / IDN-S24 | [Spec](../features/identity-profile/SCREENS.md#idn-s16-delete-account) |
| IDN-S17 | Guardian consent | IDN | R3 | IDN-F09 | Holder of an invitation; deciding needs sign-in, two steps and an adult check | /guardian/invitation, /guardian/links/{linkId}/renew | [email] guardian invitation message / IDN-S01 or IDN-S03 and back, IDN-S18 | [Spec](../features/identity-profile/SCREENS.md#idn-s17-guardian-consent) |
| IDN-S18 | Guardian home | IDN | R3 | IDN-F09 | Capability guardian, own links only | /guardian, /guardian/people/{linkId} | IDN-S09 switcher, PLT-S01 notices / IDN-S17 for renewal, CAM-S26 | [Spec](../features/identity-profile/SCREENS.md#idn-s18-guardian-home) |
| IDN-S19 | Waiting for guardian | IDN | R3 | IDN-F09 | Account awaiting_guardian, or restricted after a withdrawal | /join/waiting | IDN-S02, sign-in / PRO-S01 when opened | [Spec](../features/identity-profile/SCREENS.md#idn-s19-waiting-for-guardian) |
| IDN-S20 | Now you are 18 | IDN | R3 | IDN-F09 | Account with adult_review_due | /welcome/adult-review | [system] first visit after the 18th birthday, or any adult feature / PLT-S03, PRO-S08 | [Spec](../features/identity-profile/SCREENS.md#idn-s20-now-you-are-18) |
| IDN-S21 | Enterprise sign-in | IDN | R4 | IDN-F10 | identity.sso.manage with step-up; a second owner or administrator approves | /o/{orgHandle}/settings/connections/sign-in | ORG-S07 / IDN-S22 | [Spec](../features/identity-profile/SCREENS.md#idn-s21-enterprise-sign-in) |
| IDN-S22 | User sync | IDN | R4 | IDN-F10 | identity.sso.manage | /o/{orgHandle}/settings/connections/sign-in/sync | IDN-S21, PLT-S01 / ORG-S05 | [Spec](../features/identity-profile/SCREENS.md#idn-s22-user-sync) |
| IDN-S23 | Organization sign-in | IDN | R4 | IDN-F10 | Person sent back by an identity system | /sign-in/organization | IDN-S03 / [external] the organization's identity provider (INT-48), then ORG-S02; IDN-S06 | [Spec](../features/identity-profile/SCREENS.md#idn-s23-organization-sign-in) |
| IDN-S24 | Account status | IDN | R0 | IDN-F02, IDN-F08 | Person whose account is not active | /account-status | IDN-S03 / IDN-S05, IDN-S15, TRS-S03 for an appeal | [Spec](../features/identity-profile/SCREENS.md#idn-s24-account-status) |
| IDN-S25 | New terms | IDN | R0 | IDN-F07 | Signed-in person whose accepted version is older than a material version | /terms/review | [system] next visit or a blocked write / the page the person came from, IDN-S15, IDN-S16, IDN-S18 | [Spec](../features/identity-profile/SCREENS.md#idn-s25-new-terms) |
| PRO-S01 | Welcome | PRO | R1 | PRO-F01 | Signed-in person, new or with open steps | /welcome | IDN-S02, PLT-S03 reminder / [return] the task that brought the person; otherwise the page of the first intent chosen: JOB-S01, LRN-S01, CAR-S01, PRO-S02 or ORG-S01; PRO-S03, PRO-S04 and SKL-S01 inside the steps | [Spec](../features/identity-profile/SCREENS.md#pro-s01-welcome) |
| PRO-S02 | My profile | PRO | R1 | PRO-F02 | Owner | /profile | [rail] Me, Profile; PLT-S03 / PRO-S03, PRO-S04, PRO-S08, PRO-S11, PRO-S13, PRO-S15, PRO-S16, MNT-S01, ORG-S15, PRJ-S01, SKL-S01 | [Spec](../features/identity-profile/SCREENS.md#pro-s02-my-profile) |
| PRO-S03 | Entry form | PRO | R1 | PRO-F02 | Owner | /profile/{section}/new, /profile/{section}/{entryId} | PRO-S02, PRO-S01, a suggestion / PRO-S02 | [Spec](../features/identity-profile/SCREENS.md#pro-s03-entry-form) |
| PRO-S04 | Import a file | PRO | R1 | PRO-F03 | Owner | /profile/import | PRO-S01, PRO-S02, PRO-S06 / PRO-S05 | [Spec](../features/identity-profile/SCREENS.md#pro-s04-import-a-file) |
| PRO-S05 | Review import | PRO | R1 | PRO-F03 | Owner | /profile/import/{importId} | PRO-S04, notice / PRO-S02 | [Spec](../features/identity-profile/SCREENS.md#pro-s05-review-import) |
| PRO-S06 | Résumés | PRO | R1 | PRO-F04 | Owner | /resumes | [rail] Me, Résumés; JOB-S04 / PRO-S07, PRO-S04 | [Spec](../features/identity-profile/SCREENS.md#pro-s06-résumés) |
| PRO-S07 | Résumé editor | PRO | R1 | PRO-F04 | Owner | /resumes/{resumeId} | PRO-S06, application / PRO-S06, application | [Spec](../features/identity-profile/SCREENS.md#pro-s07-résumé-editor) |
| PRO-S08 | Visibility | PRO | R1 | PRO-F05 | Owner | /profile/visibility | PRO-S02, IDN-S14, PRO-S12 / PRO-S09, PRO-S11 | [Spec](../features/identity-profile/SCREENS.md#pro-s08-visibility) |
| PRO-S09 | View as | PRO | R1 | PRO-F05 | Owner | /profile/preview?as= | PRO-S08, PRO-S11, PRO-S12 / [return] the screen that opened it | [Spec](../features/identity-profile/SCREENS.md#pro-s09-view-as) |
| PRO-S10 | Person page | PRO | R1, R5 | PRO-F06, PRO-F10 | Anyone, with the fields their audience allows | /people/{handle} | [link] shared link, PLT-S04, SOC-S03 / PRJ-S03, CRD-S07, SOC-S01 to connect, MSG-S04 to message, PRO-S14, PRJ-S05 | [Spec](../features/identity-profile/SCREENS.md#pro-s10-person-page) |
| PRO-S11 | Public page settings | PRO | R1 | PRO-F06 | Adult owner | /profile/public-page | PRO-S02, PRO-S08 / PRO-S10, PRO-S09 | [Spec](../features/identity-profile/SCREENS.md#pro-s11-public-page-settings) |
| PRO-S12 | Work preferences | PRO | R1 | PRO-F07 | Adult owner | /settings/work-preferences | [person menu] settings, JOB-S01, PLT-S01 reminder / PRO-S09, IDN-S14, PRO-S08 | [Spec](../features/identity-profile/SCREENS.md#pro-s12-work-preferences) |
| PRO-S13 | Recommendations | PRO | R3 | PRO-F08 | Adult | /profile/recommendations | PRO-S02, notice, application (JOB) / PRO-S14 | [Spec](../features/identity-profile/SCREENS.md#pro-s13-recommendations) |
| PRO-S14 | Write a recommendation | PRO | R3 | PRO-F08 | Connected adult writer | /recommendations/{recommendationId}/edit, /people/{handle}/recommend | Notice, PRO-S10 / PRO-S13 | [Spec](../features/identity-profile/SCREENS.md#pro-s14-write-a-recommendation) |
| PRO-S15 | Profile analytics | PRO | R3 | PRO-F09 | Adult owner | /profile/analytics | PRO-S02 / PRO-S08 | [Spec](../features/identity-profile/SCREENS.md#pro-s15-profile-analytics) |
| PRO-S16 | Languages | PRO | R5 | PRO-F10 | Owner | /profile/languages, /profile/languages/{lang} | PRO-S02 / PRO-S09 | [Spec](../features/identity-profile/SCREENS.md#pro-s16-languages) |
| SKL-S01 | My skills | SKL | R1, R3 | SKL-F02, SKL-F05, SKL-F01 | Any signed-in person, own record | /profile/skills; add dialog /profile/skills?add=1 | PRO-S02, PRO-S01, SKL-S03 / SKL-S02, SKL-S05, ASM-S13 | [Spec](../features/skills-assessment-credentials/SCREENS.md#skl-s01-my-skills) |
| SKL-S02 | Skill and its evidence | SKL | R1, R3 | SKL-F02, SKL-F03, SKL-F04, SKL-F05 | Owner. Others see evidence in the profile part of PRO | /profile/skills/{skillSlug} | SKL-S01, notices / SKL-S05, CRD-S12, ASM-S10, ASM-S13 | [Spec](../features/skills-assessment-credentials/SCREENS.md#skl-s02-skill-and-its-evidence) |
| SKL-S03 | Skill page | SKL | R1 | SKL-F01 | Public | /skills/{skillSlug} | PLT-S04, [any] skill chips / SKL-S04, SKL-S01, ASM-S05, ASM-S13, COM-S01, SKL-S07, SOC-S11 | [Spec](../features/skills-assessment-credentials/SCREENS.md#skl-s03-skill-page) |
| SKL-S04 | Role page | SKL | R1 | SKL-F06 | Public; comparison for the signed-in person only | /roles/{roleSlug} | Search, career goal, SKL-S03 / SKL-S01, job search | [Spec](../features/skills-assessment-credentials/SCREENS.md#skl-s04-role-page) |
| SKL-S05 | Endorsements | SKL | R3 | SKL-F04 | Connected adults | /profile/skills/endorsements; one item ?item={endorsementId} | SKL-S02, notification / SKL-S02 | [Spec](../features/skills-assessment-credentials/SCREENS.md#skl-s05-endorsements) |
| SKL-S06 | Organization role profiles | SKL | R1 | SKL-F06 | skills.role_profile.manage to edit; members read | /o/{orgHandle}/jobs/role-profiles, /{roleProfileId} | JOB-S13, ORG-S22 / JOB-S13 | [Spec](../features/skills-assessment-credentials/SCREENS.md#skl-s06-organization-role-profiles) |
| SKL-S07 | Skill demand | SKL | R4 | SKL-F07 | Public summary; filters after sign-in; CSV by plan | /skills/demand | SKL-S03, institution reports / SKL-S03 | [Spec](../features/skills-assessment-credentials/SCREENS.md#skl-s07-skill-demand) |
| SKL-S08 | Taxonomy workbench | SKL | R1 | SKL-F01 | skills.taxonomy.manage | Staff host /config/taxonomy | TRS-S21 / SKL-S09 | [Spec](../features/skills-assessment-credentials/SCREENS.md#skl-s08-taxonomy-workbench) |
| SKL-S09 | Release and impact | SKL | R1 | SKL-F01 | Read skills.taxonomy.manage; decide skills.taxonomy.publish | Staff host /config/taxonomy/releases/{releaseId} | SKL-S08 / [stay] published release with public notes on this screen; SKL-S08 | [Spec](../features/skills-assessment-credentials/SCREENS.md#skl-s09-release-and-impact) |
| ASM-S01 | Question bank | ASM | R2 | ASM-F01, ASM-F13 | assessment.question.read; create with assessment.question.manage | /o/{orgHandle}/assessments/questions; instructors /teach/questions/bank | [rail] Hiring, Tests / ASM-S02, ASM-S03, ASM-S06 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s01-question-bank) |
| ASM-S02 | Question editor | ASM | R2 | ASM-F01 | assessment.question.manage | /o/{orgHandle}/assessments/questions/{questionId}/edit | ASM-S01 / ASM-S03 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s02-question-editor) |
| ASM-S03 | Question review | ASM | R2 | ASM-F01 | assessment.question.approve, not an editor of the version | /o/{orgHandle}/assessments/questions/review, /{versionId} | PLT-S01, ASM-S01 / [next] next item, or ASM-S01 when none waits | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s03-question-review) |
| ASM-S04 | Coding workspace | ASM | R2 | ASM-F02, ASM-F03, ASM-F04 | Signed-in person; visitors can read | /practice/{questionId}; embedded in ASM-S09, ASM-S19 and lessons | ASM-S05, ASM-S09, LRN-S06 / [next] next problem in ASM-S05; [return] ASM-S09, ASM-S19 or LRN-S06 when embedded | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s04-coding-workspace) |
| ASM-S05 | Practice library | ASM | R2 | ASM-F04 | Public; progress when signed in | /practice | [rail] Learn, Practice; SKL-S03, CAR-S04 / ASM-S04, ASM-S16, ASM-S17 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s05-practice-library) |
| ASM-S06 | Test builder | ASM | R2 | ASM-F05 | assessment.definition.manage; publish assessment.definition.publish | /o/{orgHandle}/assessments/{assessmentId}/edit; list at /o/{orgHandle}/assessments | ASM-S01, JOB-S13, LRN-S20 / ASM-S07, ASM-S21 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s06-test-builder) |
| ASM-S07 | Assignments and results | ASM | R2 | ASM-F05, ASM-F07 | assessment.assignment.create; results assessment.attempt.read | /o/{orgHandle}/assessments/{assessmentId}/people | ASM-S06, hiring pipeline / result, ASM-S14 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s07-assignments-and-results) |
| ASM-S08 | Test lobby | ASM | R2 | ASM-F06, ASM-F08 | The assigned person | /tests/{assignmentId} | Invitation, ASM-S20, ASM-S13 / ASM-S09, ASM-S22, CRD-S11 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s08-test-lobby) |
| ASM-S09 | Test | ASM | R2, R3 | ASM-F06, ASM-F02, ASM-F10 | The assigned person, one live session | /attempts/{attemptId} | ASM-S08 / [stay] receipt, ASM-S10, ASM-S04 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s09-test) |
| ASM-S10 | Result | ASM | R2 | ASM-F07, ASM-F08 | The person | /attempts/{attemptId}/result | Notice, ASM-S20 / CRD-S02, SKL-S02, ASM-S05, ASM-S15, SOC-S06 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s10-result) |
| ASM-S11 | Grading queue | ASM | R2 | ASM-F07 | assessment.attempt.grade | /o/{orgHandle}/assessments/grading; instructors /teach/questions/grading | PLT-S03 / ASM-S12 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s11-grading-queue) |
| ASM-S12 | Grading | ASM | R2, R3 | ASM-F07, ASM-F10 | Assigned grader | /o/{orgHandle}/assessments/grading/{evaluationId} | ASM-S11 / [next] next answer, or ASM-S11 when none waits | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s12-grading) |
| ASM-S13 | Exams | ASM | R2 | ASM-F08 | Public to read; adults book | /tests/exams, /tests/exams/{assessmentId} | SKL-S03, CAR-S04 / PAY-S02, ASM-S08, CRD-S11, ASM-S22 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s13-exams) |
| ASM-S14 | Integrity review | ASM | R2 | ASM-F09 | assessment.integrity.read, assessment.integrity.decide; appeals assessment.appeal.decide | /o/{orgHandle}/assessments/integrity, /{reviewId}; staff /cases/{caseId} | PLT-S01 / [next] next case; ASM-S15 asks the test taker for an explanation | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s14-integrity-review) |
| ASM-S15 | Your explanation | ASM | R2 | ASM-F09 | The person | /attempts/{attemptId}/review | Notice, ASM-S10 / ASM-S10 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s15-your-explanation) |
| ASM-S16 | Case and design exercise | ASM | R3 | ASM-F10 | Signed-in person | /practice/{questionId}; embedded in ASM-S09 | ASM-S05 / ASM-S10 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s16-case-and-design-exercise) |
| ASM-S17 | Mock interviews | ASM | R3 | ASM-F11 | Adults | /practice/interviews | ASM-S05, interview preparation / ASM-S18, mentor booking | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s17-mock-interviews) |
| ASM-S18 | Mock room | ASM | R3 | ASM-F11 | Participants | /practice/interviews/{roomId} | ASM-S17 / ASM-S17 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s18-mock-room) |
| ASM-S19 | Live interview room | ASM | R4 | ASM-F12 | Named participants; host assessment.interview_room.host | /interviews/{interviewId}/room; interviewer /o/{orgHandle}/interviews/{interviewId}/room | REC-S08 for the candidate, REC-S09 for the interviewer / REC-S09 scorecard | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s19-live-interview-room) |
| ASM-S20 | My tests | ASM | R2 | ASM-F13, ASM-F06 | Signed-in person | /tests | [rail] Learn, Tests; PLT-S03 / ASM-S08, ASM-S10, ASM-S13, ASM-S22 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s20-my-tests) |
| ASM-S21 | Test analytics | ASM | R2 | ASM-F13 | assessment.analytics.read | /o/{orgHandle}/assessments/{assessmentId}/analytics | ASM-S06 / ASM-S02 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s21-test-analytics) |
| ASM-S22 | Adjustments | ASM | R2 | ASM-F06 | The person. Decisions: staff /verifications/adjustments; institutions /o/{orgHandle}/assessments/adjustments, assessment.adjustment.manage | /tests/adjustments | ASM-S08, ASM-S13, ASM-S20 / [return] the screen that opened it | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s22-adjustments) |
| ASM-S23 | Runtimes | ASM | R2 | ASM-F03 | assessment.execution.manage | Staff host /config/runtimes | TRS-S16 / TRS-S15 | [Spec](../features/skills-assessment-credentials/SCREENS.md#asm-s23-runtimes) |
| CRD-S01 | Credentials | CRD | R1 | CRD-F01, CRD-F04 | Owner | /credentials | [rail] Me, Credentials; PLT-S01 notices / CRD-S02, CRD-S03, CRD-S08 | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s01-credentials) |
| CRD-S02 | Credential | CRD | R1, R2, R4 | CRD-F01, CRD-F02, CRD-F07 | Holder | /credentials/{credentialId} | CRD-S01 / CRD-S07, CRD-S12, PRO-S02 profile, SOC-S06 | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s02-credential) |
| CRD-S03 | Add a credential | CRD | R1, R4 | CRD-F01, CRD-F07 | Signed-in person | /credentials/new | CRD-S01 / CRD-S02; [external] a wallet or issuer the holder connects (INT-54) | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s03-add-a-credential) |
| CRD-S04 | Templates | CRD | R2 | CRD-F02 | credentials.template.read, credentials.template.manage | /o/{orgHandle}/credentials/templates, /{templateId} | [rail] Learning, Certificates / CRD-S05 | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s04-templates) |
| CRD-S05 | Issue | CRD | R2 | CRD-F02 | credentials.credential.issue with step-up | /o/{orgHandle}/credentials/issue | CRD-S04 / CRD-S06 | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s05-issue) |
| CRD-S06 | Issued register | CRD | R2 | CRD-F02, CRD-F06 | credentials.credential.read; change credentials.credential.revoke | /o/{orgHandle}/credentials, /{credentialId} | [rail] Learning, Certificates / CRD-S13 | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s06-issued-register) |
| CRD-S07 | Public check | CRD | R2 | CRD-F03 | Public, not indexed | /verify, /verify/{code}, /verify/not-me/{token} | [link] QR code or link, [footer] / CRD-S02 for the holder, ORG-S10 | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s07-public-check) |
| CRD-S08 | Ask for verification | CRD | R1 | CRD-F04 | Signed-in person | /credentials/verify, /credentials/verify/{requestId} | Claim on the profile, CRD-S01 / CRD-S01, CRD-S12 | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s08-ask-for-verification) |
| CRD-S09 | Verification inbox | CRD | R1 | CRD-F04 | credentials.verification.respond | /o/{orgHandle}/verifications | PLT-S01, PLT-S03 / [next] next request, or the empty inbox when none waits | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s09-verification-inbox) |
| CRD-S10 | Answer by link | CRD | R1 | CRD-F04 | Holder of a single-use link | /verify/answer/{token} | [email] single-use link / [stay] thank-you state; ORG-S01 for organization sign-up | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s10-answer-by-link) |
| CRD-S11 | Identity check | CRD | R2 | CRD-F05 | Adults, own account | /settings/account/identity | MNT-S01, PAY-S10, ASM-S08, IDN-S09 settings / [external] the identity provider, then [return] the screen that opened it | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s11-identity-check) |
| CRD-S12 | Dispute | CRD | R2 | CRD-F06 | The person concerned | /credentials/disputes/new, /credentials/disputes/{disputeId} | CRD-S02, CRD-S08, SKL-S02 / [stay] the dispute and its state on this screen | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s12-dispute) |
| CRD-S13 | Dispute handling | CRD | R2 | CRD-F06 | credentials.dispute.respond; staff credentials.dispute.decide | /o/{orgHandle}/credentials/disputes/{disputeId}; staff /cases/{caseId} | Notice, CRD-S06 / CRD-S06 | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s13-dispute-handling) |
| CRD-S14 | Verification desk | CRD | R1, R2 | CRD-F04, CRD-F05, CRD-F06 | credentials.verification.review, credentials.identity_check.review; keys credentials.signing_key.rotate | Staff host /verifications/claims, /verifications/identity; keys at /config/issuer-keys | TRS-S21 / [next] next item, or the desk when none waits | [Spec](../features/skills-assessment-credentials/SCREENS.md#crd-s14-verification-desk) |
| LRN-S01 | Course catalogue | LRN | R2 | LRN-F01, LRN-F07 | Learner, visitor; PUB | /courses, paths under /paths | [rail] Learn, Courses and paths; PLT-S04, CAR-S03 / LRN-S02, LRN-S03, LRN-S11 | [Spec](../features/learning/SCREENS.md#lrn-s01-course-catalogue) |
| LRN-S02 | Compare courses | LRN | R2 | LRN-F01 | Learner; PUB | /courses?compare={id},{id} | LRN-S01 / LRN-S03 | [Spec](../features/learning/SCREENS.md#lrn-s02-compare-courses) |
| LRN-S03 | Course page | LRN | R2 | LRN-F01, LRN-F02, LRN-F14 | Everyone; PUB, members for organization courses | /courses/{courseId}/{slug} | LRN-S01, search, plan / LRN-S04, LRN-S06, LRN-S26, LRN-S38, LRN-S29, MSG-S02, ORG-S16 | [Spec](../features/learning/SCREENS.md#lrn-s03-course-page) |
| LRN-S04 | Enrol | LRN | R2 | LRN-F02 | Learner; USR | /courses/{courseId}/{slug}/enrol | LRN-S03 / LRN-S06, or PAY-S02 checkout | [Spec](../features/learning/SCREENS.md#lrn-s04-enrol) |
| LRN-S05 | My learning | LRN | R2 | LRN-F02, LRN-F16, LRN-F07 | Learner; USR | /learn | [rail] Learn, My learning; PLT-S03 / LRN-S06, LRN-S13, LRN-S30, LRN-S31, LRN-S34, LRN-S37, LRN-S08, LRN-S09, LRN-S18 | [Spec](../features/learning/SCREENS.md#lrn-s05-my-learning) |
| LRN-S06 | Lesson player | LRN | R2 | LRN-F03, LRN-F10 | Learner with open access; staff in preview | /learn/{enrolmentId}/lessons/{lessonId} | LRN-S05, LRN-S03 / [next] next lesson, LRN-S07, LRN-S08, LRN-S10, LRN-S17, LRN-S30, ASM-S04, LRN-S18, PLT-S09, PLT-S13; [external] an outside tool launched inside the player (INT-52) | [Spec](../features/learning/SCREENS.md#lrn-s06-lesson-player) |
| LRN-S07 | Quiz and test in a course | LRN | R2 | LRN-F04 | Learner | /learn/{enrolmentId}/lessons/{lessonId} with type quiz or test | LRN-S06 / ASM-S09 for a graded attempt; LRN-S06 for the next lesson | [Spec](../features/learning/SCREENS.md#lrn-s07-quiz-and-test-in-a-course) |
| LRN-S08 | Assignment | LRN | R2 | LRN-F05 | Learner; learning.submission.create | /learn/{enrolmentId}/lessons/{lessonId} with type assignment | LRN-S06, LRN-S05 / LRN-S09 | [Spec](../features/learning/SCREENS.md#lrn-s08-assignment) |
| LRN-S09 | Peer review | LRN | R2 | LRN-F05 | Assigned reviewer; learning.peer_review.create | /learn/{enrolmentId}/reviews/{reviewId} | LRN-S05, LRN-S08 / [next] next review, or LRN-S05 when none waits | [Spec](../features/learning/SCREENS.md#lrn-s09-peer-review) |
| LRN-S10 | Guided project | LRN | R2 | LRN-F06 | Learner | /learn/{enrolmentId}/lessons/{lessonId} with type project | LRN-S06 / LRN-S30, portfolio draft (PRJ) | [Spec](../features/learning/SCREENS.md#lrn-s10-guided-project) |
| LRN-S11 | Learning path | LRN | R2 | LRN-F07 | PUB; own route USR | /paths/{pathId}/{slug}; own route /learn/paths/{pathEnrolmentId} | LRN-S01, plan / LRN-S03, LRN-S06 | [Spec](../features/learning/SCREENS.md#lrn-s11-learning-path) |
| LRN-S12 | Path builder | LRN | R2 | LRN-F07 | learning.path.manage | {base}/paths/{pathId}/edit; /o/{orgHandle}/programmes is one list of paths and academic programmes, with a type filter | LRN-S19 / LRN-S11 preview | [Spec](../features/learning/SCREENS.md#lrn-s12-path-builder) |
| LRN-S13 | Cohort | LRN | R3 | LRN-F08 | Members and staff | /learn/cohorts/{cohortId} | LRN-S05 / LRN-S06, LRN-S15, community space (COM) | [Spec](../features/learning/SCREENS.md#lrn-s13-cohort) |
| LRN-S14 | Cohort management | LRN | R3 | LRN-F08 | learning.cohort.manage | {base}/cohorts, {base}/cohorts/{cohortId} | LRN-S19 / LRN-S16, LRN-S32 | [Spec](../features/learning/SCREENS.md#lrn-s14-cohort-management) |
| LRN-S15 | Live session | LRN | R3 | LRN-F09 | Members and staff | /learn/sessions/{sessionId} | LRN-S13, PLT-S19, PLT-S01 reminder / PLT-S21 room; recording in PLT-S09 | [Spec](../features/learning/SCREENS.md#lrn-s15-live-session) |
| LRN-S16 | Session setup and attendance | LRN | R3 | LRN-F09 | learning.live_session.host | {base}/sessions/{sessionId} | LRN-S14, LRN-S27 / LRN-S15 | [Spec](../features/learning/SCREENS.md#lrn-s16-session-setup-and-attendance) |
| LRN-S17 | Course questions | LRN | R2 | LRN-F10 | Learners with open access; course staff | /learn/{enrolmentId}/questions; staff {base}/questions | LRN-S06, LRN-S27 / LRN-S06 at the lesson minute | [Spec](../features/learning/SCREENS.md#lrn-s17-course-questions) |
| LRN-S18 | My notes | LRN | R2 | LRN-F10 | Owner only | /learn/notes, and a tab in LRN-S06 | LRN-S05, LRN-S06 / LRN-S06 at the lesson minute | [Spec](../features/learning/SCREENS.md#lrn-s18-my-notes) |
| LRN-S19 | Courses | LRN | R2 | LRN-F11, LRN-F12 | learning.course.read | {base}/courses | LRN-S27 / LRN-S20, LRN-S12, LRN-S14, LRN-S32, LRN-S35, LRN-S39 | [Spec](../features/learning/SCREENS.md#lrn-s19-courses) |
| LRN-S20 | Course editor | LRN | R2 | LRN-F11 | learning.course.update | {base}/courses/{courseId}/edit | LRN-S19 / LRN-S21, LRN-S22, LRN-S23, ASM-S06 | [Spec](../features/learning/SCREENS.md#lrn-s20-course-editor) |
| LRN-S21 | Lesson editor | LRN | R2 | LRN-F11, LRN-F05, LRN-F06 | learning.course.update | {base}/courses/{courseId}/edit/lessons/{lessonId} | LRN-S20 / LRN-S22 | [Spec](../features/learning/SCREENS.md#lrn-s21-lesson-editor) |
| LRN-S22 | Preview, submit and publish | LRN | R2 | LRN-F11, LRN-F12 | learning.course.submit, learning.course.publish | {base}/courses/{courseId}/submit | LRN-S20 / LRN-S06 in preview, LRN-S20 at the problem | [Spec](../features/learning/SCREENS.md#lrn-s22-preview-submit-and-publish) |
| LRN-S23 | Authors and shares | LRN | R2 | LRN-F11 | Course owner; each author for their own part | {base}/courses/{courseId}/authors; invitation /teach/invitations/{courseId} | LRN-S20, invitation / LRN-S20 | [Spec](../features/learning/SCREENS.md#lrn-s23-authors-and-shares) |
| LRN-S24 | Course review queue | LRN | R2 | LRN-F12 | staff_content_reviewer; learning.quality_review.decide | Staff host /course-reviews | TRS-S21 / LRN-S25 | [Spec](../features/learning/SCREENS.md#lrn-s24-course-review-queue) |
| LRN-S25 | Course review | LRN | R2 | LRN-F12 | Claimant; for organization courses learning.course.approve | Staff host /course-reviews/{reviewId}; organization /o/{orgHandle}/courses/reviews/{reviewId} | LRN-S24 / [next] next review in LRN-S24; LRN-S22 shows the decision to the authors | [Spec](../features/learning/SCREENS.md#lrn-s25-course-review) |
| LRN-S26 | Instructor page | LRN | R2 | LRN-F13 | PUB; edit by the owner | /instructors/{handle}; edit /teach/profile | LRN-S03 / LRN-S03, profile (PRO) | [Spec](../features/learning/SCREENS.md#lrn-s26-instructor-page) |
| LRN-S27 | Teaching home | LRN | R2 | LRN-F13, LRN-F16 | Instructor, faculty | /teach; in an organization the same list is part of /o/{orgHandle}/home | IDN-S09 context switch / LRN-S28, LRN-S17, LRN-S19, LRN-S32, LRN-S16 | [Spec](../features/learning/SCREENS.md#lrn-s27-teaching-home) |
| LRN-S28 | Grading | LRN | R2 | LRN-F05 | learning.submission.grade | {base}/grading, {base}/grading/{submissionId} | LRN-S27 / [next] next submission, or LRN-S27 when none waits | [Spec](../features/learning/SCREENS.md#lrn-s28-grading) |
| LRN-S29 | Write a course review | LRN | R2 | LRN-F14 | Learner with at least 25% done | /learn/{enrolmentId}/review | LRN-S30, LRN-S03 / LRN-S03 | [Spec](../features/learning/SCREENS.md#lrn-s29-write-a-course-review) |
| LRN-S30 | Completion and certificate | LRN | R2 | LRN-F15 | Learner, also after access ended | /learn/{enrolmentId}/completion | LRN-S06, LRN-S05 / credential (CRD), LRN-S29, profile | [Spec](../features/learning/SCREENS.md#lrn-s30-completion-and-certificate) |
| LRN-S31 | My progress | LRN | R2 | LRN-F16 | Learner | /learn/progress | LRN-S05, suggestion message / LRN-S06 | [Spec](../features/learning/SCREENS.md#lrn-s31-my-progress) |
| LRN-S32 | Course figures and support | LRN | R2 | LRN-F16, LRN-F13, LRN-F14 | learning.analytics.read; names need learning.learner.read | {base}/courses/{courseId}/figures | LRN-S19, LRN-S27 / LRN-S20, message | [Spec](../features/learning/SCREENS.md#lrn-s32-course-figures-and-support) |
| LRN-S33 | Academic programme | LRN | R4 | LRN-F17 | learning.programme.manage; credit: learning.credit.approve | /o/{orgHandle}/programmes/{programmeId} | [rail] Learning, Programmes; ORG-S12 / LRN-S14, ORG-S13 | [Spec](../features/learning/SCREENS.md#lrn-s33-academic-programme) |
| LRN-S34 | My academic record | LRN | R4 | LRN-F17 | Student; USR | /learn/academic-record | LRN-S05 / CRD-S02 when the transcript is issued; [stay] request and error-report states on this screen | [Spec](../features/learning/SCREENS.md#lrn-s34-my-academic-record) |
| LRN-S35 | Import and export | LRN | R4 | LRN-F18 | learning.course.update | {base}/courses/transfers | LRN-S19 / LRN-S20 | [Spec](../features/learning/SCREENS.md#lrn-s35-import-and-export) |
| LRN-S36 | Learning tools | LRN | R4 | LRN-F18 | learning.interop.manage, step-up | /o/{orgHandle}/settings/connections/learning-tools | ORG-S07, PLT-S15 / LRN-S21 | [Spec](../features/learning/SCREENS.md#lrn-s36-learning-tools) |
| LRN-S37 | Practice | LRN | R3 | LRN-F19 | Owner only | /learn/practice | LRN-S05, PLT-S01 reminder / LRN-S06 at the lesson | [Spec](../features/learning/SCREENS.md#lrn-s37-practice) |
| LRN-S38 | Financial aid | LRN | R3 | LRN-F20 | PUB to read; USR of 18 or older to apply | /courses/{courseId}/{slug}/aid; own applications in LRN-S05 | LRN-S03 / LRN-S05 | [Spec](../features/learning/SCREENS.md#lrn-s38-financial-aid) |
| LRN-S39 | Aid management | LRN | R3 | LRN-F20 | learning.aid.manage, learning.aid.decide | /o/{orgHandle}/courses/aid; platform programmes on the staff host /course-aid | LRN-S19 / [stay] decision recorded on this screen; LRN-S38 shows the answer to the applicant | [Spec](../features/learning/SCREENS.md#lrn-s39-aid-management) |
| SOC-S01 | People | SOC | R3, R4 | SOC-F01, SOC-F11 | Signed-in adults | /network | [rail] Network, People; PLT-S01 request notification / PRO-S10, MSG-S04, SOC-S15 | [Spec](../features/social-community-events/SCREENS.md#soc-s01-people) |
| SOC-S02 | Safety and contact settings | SOC | R3, R4 | SOC-F01, SOC-F02, SOC-F05, SOC-F08, SOC-F11 | Everyone signed in; the block list from R1, the rest from R3 | /settings/safety/contact (moved from /settings/safety, which TRS-S02 owns; UXF-021) | [person menu] settings, TRS-S02 Blocked people tab, any block confirmation / PRO-S10, TRS-S02 | [Spec](../features/social-community-events/SCREENS.md#soc-s02-safety-and-contact-settings) |
| SOC-S03 | Feed | SOC | R3 | SOC-F02, SOC-F04 | Signed in; ages 13 to 17 see "Latest" from followed organizations only | /feed | [rail] Network, Feed / SOC-S04, SOC-S05, SOC-S08, SOC-S11, PRO-S10 | [Spec](../features/social-community-events/SCREENS.md#soc-s03-feed) |
| SOC-S04 | Post composer | SOC | R3, R4 | SOC-F03, SOC-F04, SOC-F08, SOC-F09, SOC-F10 | Adults; organization editors from SOC-S12 | /feed?compose=1 as a dialog; a full page on small screens | Feed, share buttons, SOC-S12 / SOC-S05 | [Spec](../features/social-community-events/SCREENS.md#soc-s04-post-composer) |
| SOC-S05 | Post | SOC | R3 | SOC-F03, SOC-F04, SOC-F05, SOC-F08 | Anyone in the audience; public posts without sign-in | /posts/{postId} | SOC-S03, [link] link, PLT-S01 / PRO-S10, SOC-S11, CRD-S07 proof page, PLT-S09 | [Spec](../features/social-community-events/SCREENS.md#soc-s05-post) |
| SOC-S06 | Share an achievement | SOC | R3 | SOC-F05 | The adult who holds the result | /feed?share={proofType}:{proofId} as a dialog | CRD-S02, ASM-S10, PRJ-S03, PLT-S03 optional suggestion / SOC-S05 | [Spec](../features/social-community-events/SCREENS.md#soc-s06-share-an-achievement) |
| SOC-S07 | Article editor | SOC | R3, R4 | SOC-F06, SOC-F10 | Adults who write; organization editors | /articles/new, /articles/{articleId}/edit | Feed, SOC-S14, SOC-S12 / SOC-S08 | [Spec](../features/social-community-events/SCREENS.md#soc-s07-article-editor) |
| SOC-S08 | Article | SOC | R3, R4 | SOC-F06, SOC-F04, SOC-F07 | Public or members, by audience | /articles/{articleId}/{slug} | PLT-S04, SOC-S03, SOC-S11, [email] / SOC-S10, PRO-S10, SOC-S11 | [Spec](../features/social-community-events/SCREENS.md#soc-s08-article) |
| SOC-S09 | Newsletter desk | SOC | R4 | SOC-F07 | social.newsletter.publish | /create/newsletters, /create/newsletters/{newsletterId}; organizations /o/{orgHandle}/page/newsletters/{newsletterId} | SOC-S14, SOC-S12 / SOC-S07, SOC-S10 | [Spec](../features/social-community-events/SCREENS.md#soc-s09-newsletter-desk) |
| SOC-S10 | Newsletter page, confirmation and leaving | SOC | R4 | SOC-F07 | Everyone, without account | /newsletters/{newsletterSlug}, /newsletters/confirm, /newsletters/leave | SOC-S08, [email] newsletter links / [stay] past issues on this screen; SOC-S08 | [Spec](../features/social-community-events/SCREENS.md#soc-s10-newsletter-page-confirmation-and-leaving) |
| SOC-S11 | Topic | SOC | R3 | SOC-F08 | Everyone; public items when signed out | /topics/{topicSlug} | SOC-S05 hashtag, SKL-S03, PLT-S04 / SOC-S05, SOC-S08, COM-S03 | [Spec](../features/social-community-events/SCREENS.md#soc-s11-topic) |
| SOC-S12 | Organization updates desk | SOC | R3 | SOC-F09 | social.org_update.manage; publishing social.org_update.publish | /o/{orgHandle}/page/updates | [rail] Presence / SOC-S04, SOC-S13, SOC-S07, SOC-S09 | [Spec](../features/social-community-events/SCREENS.md#soc-s12-organization-updates-desk) |
| SOC-S13 | Organization updates | SOC | R3 | SOC-F09 | Everyone | /organizations/{orgHandle}#updates, a section of ORG's page | ORG-S10 / SOC-S05 | [Spec](../features/social-community-events/SCREENS.md#soc-s13-organization-updates) |
| SOC-S14 | Creator studio | SOC | R4 | SOC-F10 | creator capability | /create, /create/posts, /create/articles, /create/audience | IDN-S09 context switcher / SOC-S07, SOC-S09, PAY-S11 | [Spec](../features/social-community-events/SCREENS.md#soc-s14-creator-studio) |
| SOC-S15 | Introductions | SOC | R4 | SOC-F11 | Adults; the three people concerned | /network/introductions; the request form opens on a profile | Profile, SOC-S01 / MSG-S02 | [Spec](../features/social-community-events/SCREENS.md#soc-s15-introductions) |
| MSG-S01 | Inbox | MSG | R1 | MSG-F01, MSG-F03 | Everyone; organization side with messaging.org_thread.read | /messages; organization side /o/{orgHandle}/messages | [header] messages / MSG-S02, MSG-S03, MSG-S04, MSG-S05 | [Spec](../features/social-community-events/SCREENS.md#msg-s01-inbox) |
| MSG-S02 | Conversation | MSG | R1, R3 | MSG-F01, MSG-F03, MSG-F04, MSG-F05 | Participants | /messages/{conversationId} | MSG-S01, JOB-S06, MNT-S07, FRL-S10, LRN-S03, EVT-S02 / the linked record, MSG-S06, MSG-S07 | [Spec](../features/social-community-events/SCREENS.md#msg-s02-conversation) |
| MSG-S03 | Requests | MSG | R1 | MSG-F02 | Adults | /messages/requests | MSG-S01 / MSG-S02 | [Spec](../features/social-community-events/SCREENS.md#msg-s03-requests) |
| MSG-S04 | New message or group | MSG | R1, R3 | MSG-F01, MSG-F02, MSG-F04 | Adults | /messages/new?to={handle} | PRO-S10 Message, MSG-S01 / MSG-S02 | [Spec](../features/social-community-events/SCREENS.md#msg-s04-new-message-or-group) |
| MSG-S05 | Message settings | MSG | R1 | MSG-F02 | Everyone; fixed and explained for ages 13 to 17 | /settings/privacy#messages | MSG-S01, [person menu] settings / PRO-S12 | [Spec](../features/social-community-events/SCREENS.md#msg-s05-message-settings) |
| MSG-S06 | Conversation details | MSG | R1, R3 | MSG-F03, MSG-F04 | Participants; changes for group administrators | /messages/{conversationId}/details | MSG-S02 / PRO-S10; the linked record, for example JOB-S06, REC-S04, FRL-S10 or MNT-S07 | [Spec](../features/social-community-events/SCREENS.md#msg-s06-conversation-details) |
| MSG-S07 | Report messages | MSG | R1 | MSG-F05 | Present and former participants | Dialog on MSG-S02 | MSG-S02 message menu, MSG-S02 warning / [stay] reference result; TRS-S02 to follow the report | [Spec](../features/social-community-events/SCREENS.md#msg-s07-report-messages) |
| COM-S01 | Communities | COM | R3 | COM-F01 | Everyone; ages 13 to 17 see those of their institution and courses only | /communities | [rail] Network, Communities; PLT-S04, SKL-S03 / COM-S03, COM-S02 | [Spec](../features/social-community-events/SCREENS.md#com-s01-communities) |
| COM-S02 | Create a community | COM | R3 | COM-F01 | community.community.create | /communities/new; /o/{orgHandle}/communities/new | COM-S01, organization Presence / COM-S03 with the list "Before others can find it" | [Spec](../features/social-community-events/SCREENS.md#com-s02-create-a-community) |
| COM-S03 | Community home | COM | R3 | COM-F01, COM-F02 | By type | /communities/{communitySlug} | COM-S01, invitation / COM-S04, COM-S07, COM-S08, COM-S09, COM-S10, COM-S11, EVT-S02 for events, EVT-S05 | [Spec](../features/social-community-events/SCREENS.md#com-s03-community-home) |
| COM-S04 | Space | COM | R3 | COM-F02, COM-F03 | As the community | /communities/{communitySlug}/spaces/{spaceId} | COM-S03 / COM-S05, COM-S06 | [Spec](../features/social-community-events/SCREENS.md#com-s04-space) |
| COM-S05 | Thread or question | COM | R3 | COM-F02, COM-F03, COM-F05 | As the community | /communities/{communitySlug}/threads/{threadId} | COM-S04, search, notification / COM-S07, skill page | [Spec](../features/social-community-events/SCREENS.md#com-s05-thread-or-question) |
| COM-S06 | New thread or question | COM | R3 | COM-F02, COM-F03 | Members, by the space's rule | /communities/{communitySlug}/spaces/{spaceId}/new | COM-S04 / COM-S05 | [Spec](../features/social-community-events/SCREENS.md#com-s06-new-thread-or-question) |
| COM-S07 | Library | COM | R3 | COM-F04 | As the community; curating with community.library.manage | /communities/{communitySlug}/library, /library/{itemId} below it | COM-S03, COM-S05 / COM-S05 source thread | [Spec](../features/social-community-events/SCREENS.md#com-s07-library) |
| COM-S08 | Moderation | COM | R3 | COM-F05 | community.content.moderate | /communities/{communitySlug}/moderation | COM-S03, notification / COM-S05 | [Spec](../features/social-community-events/SCREENS.md#com-s08-moderation) |
| COM-S09 | Community settings | COM | R3, R4, R5 | COM-F01, COM-F02, COM-F06, COM-F07 | community.community.manage; plan community.plan.manage; figures community.analytics.read; transfer and archive: owner | /communities/{communitySlug}/settings | COM-S03 / COM-S10, PAY seller account | [Spec](../features/social-community-events/SCREENS.md#com-s09-community-settings) |
| COM-S10 | Members and directory | COM | R3, R4 | COM-F01, COM-F06 | Members; requests and roles with community.member.manage | /communities/{communitySlug}/members | COM-S03 / profiles, MSG-S04 | [Spec](../features/social-community-events/SCREENS.md#com-s10-members-and-directory) |
| COM-S11 | Paid membership | COM | R5 | COM-F07 | Adults | /communities/{communitySlug}/membership | COM-S03 / PAY checkout, COM-S03 | [Spec](../features/social-community-events/SCREENS.md#com-s11-paid-membership) |
| EVT-S01 | Events | EVT | R3 | EVT-F01 | Everyone | /events | [rail] Network, Events; PLT-S04 / EVT-S02, EVT-S04 | [Spec](../features/social-community-events/SCREENS.md#evt-s01-events) |
| EVT-S02 | Event | EVT | R3 | EVT-F01, EVT-F02 | By audience | /events/{eventId}/{slug} | EVT-S01, feed, community / EVT-S03, EVT-S13, ORG-S10 organizer, MSG-S02 | [Spec](../features/social-community-events/SCREENS.md#evt-s02-event) |
| EVT-S03 | Register | EVT | R3 | EVT-F02 | Signed in; ages 13 to 17 by EVT-B28 | /events/{eventId}/{slug}/register | EVT-S02, offer message / PAY-S02 checkout, EVT-S04, PLT-S20 | [Spec](../features/social-community-events/SCREENS.md#evt-s03-register) |
| EVT-S04 | My events | EVT | R3 | EVT-F02, EVT-F03 | The registered person | /events?mine=1, /events/{eventId}/{slug}/ticket | EVT-S01, calendar / EVT-S08, EVT-S09, EVT-S12, EVT-S14 | [Spec](../features/social-community-events/SCREENS.md#evt-s04-my-events) |
| EVT-S05 | Event editor | EVT | R3 | EVT-F01, EVT-F02, EVT-F05, EVT-F06, EVT-F08 | events.event.manage; publish events.event.publish | /o/{orgHandle}/events/new, /o/{orgHandle}/events/{eventId}/edit; personal host /communities/{communitySlug}/events/new | [rail] Presence, COM-S03 / EVT-S02, EVT-S06 | [Spec](../features/social-community-events/SCREENS.md#evt-s05-event-editor) |
| EVT-S06 | Organizer desk | EVT | R3 | EVT-F01, EVT-F02, EVT-F03 | events.registration.read and event roles; sponsor staff with events.registration.export see only their consented contacts | /o/{orgHandle}/events, /o/{orgHandle}/events/{eventId} | [rail] Presence / EVT-S05, EVT-S07, EVT-S08, EVT-S11 | [Spec](../features/social-community-events/SCREENS.md#evt-s06-organizer-desk) |
| EVT-S07 | Check-in | EVT | R3 | EVT-F03 | Accepted check_in staff | /o/{orgHandle}/events/{eventId}/check-in | EVT-S06 / [return] EVT-S06 | [Spec](../features/social-community-events/SCREENS.md#evt-s07-check-in) |
| EVT-S08 | Live event room | EVT | R3 | EVT-F04 | Registered; hosts with events.session.host | /events/{eventId}/{slug}/live/{sessionId} | EVT-S04, calendar / resources and recording on EVT-S02 | [Spec](../features/social-community-events/SCREENS.md#evt-s08-live-event-room) |
| EVT-S09 | Team and entry | EVT | R3 | EVT-F05 | Registered participants | /events/{eventId}/{slug}/team | EVT-S04 / team thread MSG-S02, EVT-S13, project | [Spec](../features/social-community-events/SCREENS.md#evt-s09-team-and-entry) |
| EVT-S10 | Judging | EVT | R3 | EVT-F05 | Accepted judges | /events/{eventId}/{slug}/judging | PLT-S01 invitation notification / EVT-S13 | [Spec](../features/social-community-events/SCREENS.md#evt-s10-judging) |
| EVT-S11 | Results desk | EVT | R3 | EVT-F05, EVT-F06 | events.result.publish; corrections events.result.change | /o/{orgHandle}/events/{eventId}/results | EVT-S06 / EVT-S13 | [Spec](../features/social-community-events/SCREENS.md#evt-s11-results-desk) |
| EVT-S12 | Contest | EVT | R3 | EVT-F06 | Registered participants; standings as the event | /events/{eventId}/{slug}/contest | EVT-S04 / ASM workspace /attempts/{attemptId}, EVT-S13 | [Spec](../features/social-community-events/SCREENS.md#evt-s12-contest) |
| EVT-S13 | Results and leaderboard | EVT | R3 | EVT-F05, EVT-F06, EVT-F08 | Everyone by audience; own row in private | /events/{eventId}/{slug}/results, /leaderboards/{leaderboardId} | EVT-S02, notification / SOC-S06, project | [Spec](../features/social-community-events/SCREENS.md#evt-s13-results-and-leaderboard) |
| EVT-S14 | Career fair | EVT | R4 | EVT-F07 | Registered adults | /events/{eventId}/{slug}/fair | EVT-S04 / JOB-S02, PLT-S21 | [Spec](../features/social-community-events/SCREENS.md#evt-s14-career-fair) |
| EVT-S15 | Booth | EVT | R4 | EVT-F07 | events.booth.manage and booth staff | /o/{orgHandle}/events/{eventId}/booth | PLT-S01 invitation, [rail] Presence / REC-S04 for candidate follow-up | [Spec](../features/social-community-events/SCREENS.md#evt-s15-booth) |
| JOB-S01 | Job search | JOB | R1, R2 | JOB-F02, JOB-F04, JOB-F10 | Everyone; UJ-02, UJ-03, UJ-04, UJ-27 | /jobs | [rail] Work, Jobs; PLT-S04, [link] links / JOB-S02, JOB-S03, CAM-S01, JOB-S07, PRO-S12 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s01-job-search) |
| JOB-S02 | Job page | JOB | R1, R4 | JOB-F03, JOB-F11 | Everyone; fit for signed-in adults | /jobs/{jobId}/{slug} | JOB-S01, JOB-S03, JOB-S07, links / JOB-S04, JOB-S08, JOB-S10, JOB-S11, ORG-S10 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s02-job-page) |
| JOB-S03 | Saved jobs and alerts | JOB | R1 | JOB-F04 | Signed-in adults, own data | /jobs/saved (tabs Saved, Alerts, Hidden) | JOB-S01, digests / JOB-S02 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s03-saved-jobs-and-alerts) |
| JOB-S04 | Apply | JOB | R1 | JOB-F05 | Signed-in adults | /jobs/{jobId}/{slug}/apply | JOB-S02, JOB-S11, REC-S20 / JOB-S06, PRO-S06 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s04-apply) |
| JOB-S05 | My applications | JOB | R1 | JOB-F06 | Signed-in adults, own data | /applications | [rail] Work, Applications; PLT-S01 / JOB-S06, REC-S08, REC-S12, CAR-S10 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s05-my-applications) |
| JOB-S06 | Application detail | JOB | R1, R2 | JOB-F06, REC-F05, REC-F12 | The candidate | /applications/{applicationId} | JOB-S05, notifications / REC-S08, REC-S12, ASM-S08 for a test, MSG-S02 for messages, CAR-S09, PLT-S20, PRJ-S03 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s06-application-detail) |
| JOB-S07 | Suggested jobs | JOB | R2 | JOB-F07 | Signed-in adults | /jobs/suggested | Home, JOB-S01 / JOB-S02 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s07-suggested-jobs) |
| JOB-S08 | Employer reviews | JOB | R4 | JOB-F08 | Everyone; reply with jobs.employer_review.respond | /organizations/{orgHandle}/reviews; employer view /o/{orgHandle}/page/reviews | Organization page, JOB-S02 / JOB-S09 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s08-employer-reviews) |
| JOB-S09 | Write a review | JOB | R4 | JOB-F08 | Signed-in, eligible people | /organizations/{orgHandle}/reviews/new | JOB-S08, prompt / JOB-S08 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s09-write-a-review) |
| JOB-S10 | Pay insight | JOB | R4 | JOB-F09 | Everyone; adding pay needs sign-in | /pay | JOB-S02, JOB-S13, offer comparison / JOB-S01 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s10-pay-insight) |
| JOB-S11 | Referrals | JOB | R4 | JOB-F11 | Signed-in adults; giving needs membership of the employer | /referrals (tabs Asked, Received, Given) | JOB-S02, notifications / JOB-S04 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s11-referrals) |
| JOB-S12 | Job posts | JOB | R1 | JOB-F01 | jobs.posting.read | /o/{orgHandle}/jobs | [rail] Hiring, Jobs / JOB-S13, JOB-S14, REC-S03, JOB-S16 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s12-job-posts) |
| JOB-S13 | Post editor | JOB | R1 | JOB-F01, REC-F03 | jobs.posting.create, jobs.posting.update; publish with jobs.posting.publish | /o/{orgHandle}/jobs/{jobId}/edit | JOB-S12, REC-S02 / JOB-S14, REC-S03, ASM-S06, CAM-S03, JOB-S10, SKL-S06 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s13-post-editor) |
| JOB-S14 | Post overview | JOB | R1, R4 | JOB-F01, JOB-F12 | jobs.posting.read; actions by permission | /o/{orgHandle}/jobs/{jobId}/post | JOB-S12, JOB-S13 / JOB-S15, REC-S03, REC-S13 | [Spec](../features/jobs-recruitment/SCREENS.md#job-s14-post-overview) |
| JOB-S15 | Promote a job | JOB | R2 | JOB-F10 | jobs.promotion.manage | /o/{orgHandle}/jobs/{jobId}/promote | JOB-S14 / PAY-S02; [return] JOB-S14 with the results tab | [Spec](../features/jobs-recruitment/SCREENS.md#job-s15-promote-a-job) |
| JOB-S16 | Channels and import | JOB | R4 | JOB-F12 | jobs.distribution.manage with step-up | /o/{orgHandle}/settings/connections/jobs | ORG-S07 settings, JOB-S12 / JOB-S13; [external] the hiring system or board account the organization connects (INT-53) | [Spec](../features/jobs-recruitment/SCREENS.md#job-s16-channels-and-import) |
| JOB-S17 | Post review (staff) | JOB | R1 | JOB-F01 | jobs.posting.review with step-up; UJ-23 | Staff host /cases/{caseId} with a job post as subject | TRS-S04 / [next] next case in TRS-S04, or TRS-S04 when none waits; JOB-S14 shows the decision to the employer | [Spec](../features/jobs-recruitment/SCREENS.md#job-s17-post-review-staff) |
| REC-S01 | Hiring home | REC | R1 | REC-F02, REC-F08 | recruiter, hiring_manager, interviewer, agency_recruiter; each sees own work | /o/{orgHandle} for people with a hiring role | IDN-S09 context switcher, IDN-S03 sign-in / REC-S03, REC-S09, REC-S11, REC-S13, CAM-S27, FRL-S19 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s01-hiring-home) |
| REC-S02 | Requisition | REC | R4 | REC-F01 | recruitment.requisition.read; edit, approve and team by permission; UJ-15 | /o/{orgHandle}/requisitions, /o/{orgHandle}/requisitions/{requisitionId} | [rail] Hiring, Requisitions; PLT-S01 approval notice / JOB-S13 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s02-requisition) |
| REC-S03 | Pipeline | REC | R1 | REC-F02, REC-F03 | Hiring team with recruitment.candidate.read; UJ-14, UJ-15, UJ-16 | /o/{orgHandle}/jobs/{jobId} (views Board and List) | JOB-S12, REC-S01 / REC-S04, REC-S05, REC-S13, REC-S06, REC-S14 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s03-pipeline) |
| REC-S04 | Candidate | REC | R1, R2 | REC-F02, REC-F03, REC-F04, REC-F08 | Hiring team; interviewers see the pack only | /o/{orgHandle}/candidates/{candidateId} | REC-S03, REC-S05, REC-S13 / REC-S06, REC-S07, REC-S10, REC-S11 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s04-candidate) |
| REC-S05 | Screening checks | REC | R1 | REC-F03 | recruitment.candidate.move; rejecting needs recruitment.candidate.reject | /o/{orgHandle}/jobs/{jobId}?view=checks | REC-S03 / REC-S04, REC-S10 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s05-screening-checks) |
| REC-S06 | Send a test | REC | R2 | REC-F04 | recruitment.assessment.assign | /o/{orgHandle}/candidates/{candidateId}/test; for a stage as a dialog in REC-S03 | REC-S03, REC-S04 / REC-S04 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s06-send-a-test) |
| REC-S07 | Plan interview | REC | R1 | REC-F05 | recruitment.interview.schedule | /o/{orgHandle}/candidates/{candidateId}/interviews/new, /o/{orgHandle}/interviews/{interviewId}/edit | REC-S04 / REC-S04, REC-S09 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s07-plan-interview) |
| REC-S08 | Choose interview time | REC | R1 | REC-F05 | The candidate | /interviews/{interviewId} | PLT-S01, JOB-S06 / PLT-S21, or ASM-S19 for a technical interview; [return] JOB-S06, PLT-S20 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s08-choose-interview-time) |
| REC-S09 | Interviews and scorecard | REC | R1 | REC-F05, REC-F06 | recruitment.interview.conduct, recruitment.scorecard.submit; assigned people | /o/{orgHandle}/interviews, /o/{orgHandle}/interviews/{interviewId} | REC-S01, calendar / REC-S10, ASM-S19 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s09-interviews-and-scorecard) |
| REC-S10 | Decision | REC | R1 | REC-F06 | recruitment.decision.record; reject with recruitment.candidate.reject | /o/{orgHandle}/candidates/{candidateId}/decision | REC-S04, REC-S05, REC-S09 / REC-S11, REC-S13 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s10-decision) |
| REC-S11 | Offer | REC | R1 | REC-F07 | recruitment.offer.read and recruitment.candidate.read_pay; prepare, approve, send and withdraw by permission | /o/{orgHandle}/offers, /o/{orgHandle}/offers/{offerId} | REC-S10, REC-S01 / REC-S12, REC-S21 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s11-offer) |
| REC-S12 | Offer to the candidate | REC | R1 | REC-F07 | The candidate | /offers/{offerId} | Notification, JOB-S06 / JOB-S06, CAR-S10 offer comparison | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s12-offer-to-the-candidate) |
| REC-S13 | Replies due | REC | R1 | REC-F08 | recruitment.candidate.read, recruitment.message.send | /o/{orgHandle}/jobs/replies | REC-S01, JOB-S14 / REC-S04, REC-S10 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s13-replies-due) |
| REC-S14 | Find people | REC | R2 | REC-F09 | recruitment.search.use, plan with search | /o/{orgHandle}/talent | Navigation, REC-S03 / REC-S15 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s14-find-people) |
| REC-S15 | Pools and outreach | REC | R2 | REC-F10 | recruitment.pool.manage, recruitment.outreach.send | /o/{orgHandle}/talent/pools, /o/{orgHandle}/talent/pools/{poolId}, tab Messages | REC-S14 / messages, REC-S04 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s15-pools-and-outreach) |
| REC-S16 | Employer contact | REC | R2 | REC-F09, REC-F10 | Signed-in adults, own data | /settings/employer-contact | PLT-S01, [person menu] settings / MSG-S01, JOB-S02, REC-S20 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s16-employer-contact) |
| REC-S17 | Hiring settings | REC | R1, R4 | REC-F11, REC-F08, JOB-F11 | recruitment.workflow.manage; messages with recruitment.template.manage; referrals with jobs.referral.manage | /o/{orgHandle}/settings/hiring (Process, Scorecards, Messages, Approval, Referrals) | ORG-S07 / REC-S03 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s17-hiring-settings) |
| REC-S18 | Hiring reports | REC | R2 | REC-F12 | recruitment.analytics.read | /o/{orgHandle}/reports/hiring | [rail] Reports / REC-S13, JOB-S12 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s18-hiring-reports) |
| REC-S19 | Clients and submissions | REC | R4 | REC-F13 | recruitment.client.manage, recruitment.submission.create; UJ-16 | /o/{orgHandle}/clients, /o/{orgHandle}/clients/{engagementId} | [rail] Hiring, Clients / REC-S03, JOB-S13 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s19-clients-and-submissions) |
| REC-S20 | Confirm submission | REC | R1, R4 | REC-F13, REC-F02 | The named person, 18 or over | /submissions/{submissionId} | Notification, email invitation, REC-S16 / JOB-S04 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s20-confirm-submission) |
| REC-S21 | Hire handover | REC | R4 | REC-F14 | recruitment.handover.send | /o/{orgHandle}/candidates/{candidateId}/handover | REC-S11 / [stay] sent state on this screen; [external] the receiving HR system through INT-51; REC-S04 | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s21-hire-handover) |
| REC-S22 | Client reviewer page | REC | R4 | REC-F13 | The holder of the link who can read the code sent to the named address | /review/{token} | Invitation email / none | [Spec](../features/jobs-recruitment/SCREENS.md#rec-s22-client-reviewer-page) |
| CAM-S01 | Internships | CAM | R2 | CAM-F01 | public; save needs sign-in | /internships | From JOB-S01 with the internship filter, PLT-S04, CAM-S15 → CAM-S02 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s01-internships) |
| CAM-S02 | Internship page | CAM | R2, R3 | CAM-F01, CAM-F03 | public | /jobs/{jobId}/{slug} with a terms block | From CAM-S01, [link] a shared or direct link → JOB-S04 to apply; [return] CAM-S01 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s02-internship-page) |
| CAM-S03 | Internship terms | CAM | R2 | CAM-F01 | campus.internship.manage; staff decision block for campus.internship.review on the staff host at /cases/internships/{termsId} | Step "Internship terms" in /o/{org}/jobs/{jobId} | From JOB-S13 job editing → the preview step of JOB-S13; unpaid → [stay] waiting state until the staff decision on the staff block of this screen, then JOB-S14 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s03-internship-terms) |
| CAM-S04 | My placement | CAM | R3, R4 | CAM-F02, CAM-F03, CAM-F09 | the intern; named supervisor; campus.placement.read | /campus/placements/{placementId}; host and institution: /o/{org}/campus/placements/{placementId} and /o/{org}/placement/internships/{placementId} | From campus home, CAM-S08, a notice → CAM-S05, CAM-S06, CAM-S07, CAM-S09, CAM-S10, CAM-S23 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s04-my-placement) |
| CAM-S05 | Agreement | CAM | R3 | CAM-F02 | intern, host with campus.placement.supervise to write and campus.agreement.sign with step-up (PAT-16) to confirm, institution | …/placements/{placementId}/agreement | From CAM-S04 → CAM-S04 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s05-agreement) |
| CAM-S06 | Log or check-in | CAM | R3, R4 | CAM-F02, CAM-F04, CAM-F09 | intern for logs; supervisor; faculty | …/placements/{placementId}/log/{date} | From CAM-S04, a reminder → CAM-S04 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s06-log-or-check-in) |
| CAM-S07 | Report a problem | CAM | R3 | CAM-F02 | the person on the placement; staff and recipient see the case in their own queues | …/placements/{placementId}/report | From CAM-S04 → [stay] reference result on this screen; TRS-S02 to follow the report; [exit] the quick-exit button opens a neutral page outside TalentSphere | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s07-report-a-problem) |
| CAM-S08 | Placement work list | CAM | R3, R4 | CAM-F02, CAM-F04 | campus.placement.read; supervisors see their own | Host /o/{org}/campus/placements; institution /o/{org}/placement/internships | From [rail] Hiring through CAM-S27 for a host company, [rail] Placement through CAM-S11 for an institution → CAM-S04, CAM-S10 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s08-placement-work-list) |
| CAM-S09 | Evaluation | CAM | R3, R4 | CAM-F03, CAM-F09 | intern; host with campus.placement.evaluate; facts with campus.placement.complete | …/placements/{placementId}/evaluation | From CAM-S04 → CAM-S04 Result | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s09-evaluation) |
| CAM-S10 | Apprenticeship contract | CAM | R4 | CAM-F04 | campus.apprenticeship.manage; campus.agreement.sign with step-up; the apprentice reads and signs | /o/{org}/campus/apprenticeships/{id}; apprentice: tab in CAM-S04 | From CAM-S08 → CAM-S04 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s10-apprenticeship-contract) |
| CAM-S11 | Drives | CAM | R3 | CAM-F05, CAM-F08 | campus.drive.read; "New drive" with campus.drive.manage | /o/{org}/placement | From [rail] Placement → CAM-S12, CAM-S13, CAM-S14, CAM-S18, CAM-S19, CAM-S21, CAM-S08 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s11-drives) |
| CAM-S12 | Drive set-up | CAM | R3 | CAM-F05 | campus.drive.manage; publish with campus.drive.publish | /o/{org}/placement/drives/{driveId}/edit | From CAM-S11, CAM-S20 → CAM-S13 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s12-drive-set-up) |
| CAM-S13 | Drive day | CAM | R3 | CAM-F05 | campus.participation.manage; exceptions campus.eligibility.override | /o/{org}/placement/drives/{driveId} | From CAM-S11 → CAM-S12, CAM-S18 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s13-drive-day) |
| CAM-S14 | Placement policy | CAM | R3 | CAM-F05 | campus.policy.manage; students read the published text in CAM-S17 | /o/{org}/placement/policy | From CAM-S11 → CAM-S11 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s14-placement-policy) |
| CAM-S15 | Campus home | CAM | R3 | CAM-F06, CAM-F02 | campus.drive.join | /campus | From [rail] Work, Campus; PLT-S03, PLT-S01 notices → CAM-S16, CAM-S17, CAM-S04, REC-S12 for an offer, CAM-S01 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s15-campus-home) |
| CAM-S16 | Drive page | CAM | R3 | CAM-F05, CAM-F06 | campus.drive.join | /campus/drives/{driveId} | From CAM-S15 → offer in REC, CAM-S17 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s16-drive-page) |
| CAM-S17 | Season and record | CAM | R3 | CAM-F06, CAM-F05 | campus.drive.join | /campus/season/{seasonCode} | From CAM-S15, CAM-S16 → CAM-S15 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s17-season-and-record) |
| CAM-S18 | Appeals | CAM | R3 | CAM-F05, CAM-F06 | campus.appeal.decide | /o/{org}/placement/appeals | From CAM-S11 → CAM-S13, student records | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s18-appeals) |
| CAM-S19 | Employers | CAM | R4 | CAM-F07 | campus.relationship.manage | /o/{org}/placement/employers | From CAM-S11 → CAM-S20 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s19-employers) |
| CAM-S20 | Relationship | CAM | R4 | CAM-F07 | campus.relationship.manage on either side | /o/{org}/placement/employers/{id}; employer /o/{org}/campus/{id} | From CAM-S19, CAM-S27 → CAM-S12 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s20-relationship) |
| CAM-S21 | Placement report | CAM | R3 | CAM-F08 | campus.report.create, campus.report.publish, campus.report.read; public read | /o/{org}/placement/reports/{reportId}; public: section "Placement results" on the organization page | From CAM-S11 → ORG-S10, section Placement results, after a second person publishes; [stay] draft and versions on this screen | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s21-placement-report) |
| CAM-S22 | Trainee programme | CAM | R4 | CAM-F09 | campus.programme.manage | /o/{org}/campus/programmes/{id} | From CAM-S27 → CAM-S23 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s22-trainee-programme) |
| CAM-S23 | Trainee plan | CAM | R4 | CAM-F09 | trainee; owner; current and next supervisor | Trainee: tab "Rotations" in CAM-S04; owner: /o/{org}/campus/programmes/{id}/trainees/{placementId} | From CAM-S22, CAM-S04 → CAM-S09 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s23-trainee-plan) |
| CAM-S24 | Explore | CAM | R4 | CAM-F10 | ages 13 to 17 with guardian link, campus.explorer.use; reading is public | /career/explore | From CAR-S01, CAM-S26 class task → CAM-S25 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s24-explore) |
| CAM-S25 | Kind of work or activity | CAM | R4 | CAM-F10 | as CAM-S24 | /career/explore/{activityId}/{slug} | From CAM-S24 → CAM-S24, exploratory goal in CAR | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s25-kind-of-work-or-activity) |
| CAM-S26 | Class and guardian view | CAM | R4 | CAM-F10 | campus.explorer.assign; guardian with an active link | Teacher /o/{org}/placement/explorer; guardian: section "Explorer" in /guardian | From [rail] Placement for a teacher, IDN-S18 for a guardian → CAM-S25, CAM-S24 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s26-class-and-guardian-view) |
| CAM-S27 | Campus, for employers | CAM | R3, R4 | CAM-F05, CAM-F07, CAM-F09 | campus.drive.participate, campus.relationship.manage | /o/{org}/campus | From [rail] Hiring, REC-S01 → CAM-S20, CAM-S22, REC-S03, CAM-S08 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s27-campus-for-employers) |
| CAM-S28 | Explorer editor | CAM | R4 | CAM-F10 | campus.explorer.manage, campus.explorer.publish | Staff host /config/explorer/{activityId} | From TRS-S16 on the staff console → preview of CAM-S25 | [Spec](../features/campus-freelance-ventures/SCREENS.md#cam-s28-explorer-editor) |
| FRL-S01 | Services | FRL | R5 | FRL-F01 | public | /services | From PLT-S04, PLT-S03 → FRL-S02, FRL-S04 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s01-services) |
| FRL-S02 | Service page | FRL | R5 | FRL-F01, FRL-F07 | public; request needs sign-in | /services/{serviceId}/{slug} | From FRL-S01, a profile → FRL-S09 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s02-service-page) |
| FRL-S03 | Service editor | FRL | R5 | FRL-F01 | freelance.service.publish | /freelance/services/{serviceId}/edit | From FRL-S17 → FRL-S02 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s03-service-editor) |
| FRL-S04 | Brief editor | FRL | R5 | FRL-F02 | freelance.brief.manage | /briefs/new, /briefs/{briefId}/edit, /o/{org}/briefs/… | From FRL-S19, FRL-S01 → FRL-S06 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s04-brief-editor) |
| FRL-S05 | Find work | FRL | R5 | FRL-F02 | public; saved filters need sign-in | /briefs, /freelance/find | From FRL-S17 → FRL-S06 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s05-find-work) |
| FRL-S06 | Brief page | FRL | R5 | FRL-F02, FRL-F03 | public or invited | /briefs/{briefId}/{slug} | From FRL-S05, an invitation → FRL-S07 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s06-brief-page) |
| FRL-S07 | Proposal | FRL | R5 | FRL-F03 | freelance.proposal.submit | /freelance/proposals/{proposalId} | From FRL-S06 → FRL-S17 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s07-proposal) |
| FRL-S08 | Compare proposals | FRL | R5 | FRL-F03 | freelance.proposal.read | /briefs/{briefId}/proposals, /o/{org}/briefs/{briefId}/proposals | From FRL-S19 → FRL-S09 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s08-compare-proposals) |
| FRL-S09 | Contract terms | FRL | R5 | FRL-F04 | both parties; signing with freelance.contract.accept and step-up | {contract}/terms | From FRL-S08, FRL-S02 → FRL-S18, FRL-S10 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s09-contract-terms) |
| FRL-S10 | Contract | FRL | R5 | FRL-F04, FRL-F05 | parties with freelance.contract.read | {contract} | From FRL-S17, FRL-S19, notices → FRL-S11, FRL-S12, FRL-S13, FRL-S14, FRL-S16, MSG-S02, PAY-S13 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s10-contract) |
| FRL-S11 | Delivery and acceptance | FRL | R5 | FRL-F04 | freelance.milestone.submit; freelance.milestone.accept with step-up | {contract}/milestones/{milestoneId} | From FRL-S10 → FRL-S10 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s11-delivery-and-acceptance) |
| FRL-S12 | Change or end | FRL | R5 | FRL-F04, FRL-F05 | freelance.contract.accept; accepting with step-up | {contract}/changes/new, {contract}/changes/{changeId} | From FRL-S10 → FRL-S10, FRL-S14 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s12-change-or-end) |
| FRL-S13 | Secure money | FRL | R5 | FRL-F05 | client with freelance.milestone.secure and step-up | {contract}/milestones/{milestoneId}/secure | From FRL-S10 → PAY checkout → FRL-S10 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s13-secure-money) |
| FRL-S14 | Dispute | FRL | R5 | FRL-F06 | parties with freelance.dispute.create | {contract}/disputes/{disputeId} | From FRL-S10, FRL-S12 → FRL-S10 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s14-dispute) |
| FRL-S15 | Staff decision | FRL | R5 | FRL-F06 | freelance.dispute.decide with step-up and reason | Staff host /cases/work-disputes/{disputeId} | From TRS-S04 filtered to work disputes → [next] next case in TRS-S04, or TRS-S04 when none waits; the decision appears on FRL-S14 and FRL-S10 for both sides | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s15-staff-decision) |
| FRL-S16 | Finish and review | FRL | R5 | FRL-F04, FRL-F07 | client and freelancer, freelance.review.create | {contract}/finish | From FRL-S10 → FRL-S10 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s16-finish-and-review) |
| FRL-S17 | Freelance home | FRL | R5 | FRL-F01, FRL-F03, FRL-F05 | freelancer | /freelance | From IDN-S09 context switcher → FRL-S03, FRL-S05, FRL-S07, FRL-S10, PAY-S11 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s17-freelance-home) |
| FRL-S18 | Team | FRL | R5 | FRL-F08 | lead with freelance.team.manage; members; client sees roles | {contract}/team | From FRL-S09 → FRL-S09 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s18-team) |
| FRL-S19 | My briefs | FRL | R5 | FRL-F02, FRL-F04 | freelance.brief.manage | /briefs/mine, /o/{org}/briefs | From PLT-S03, [rail] Hiring through REC-S01 → FRL-S04, FRL-S08, FRL-S10 | [Spec](../features/campus-freelance-ventures/SCREENS.md#frl-s19-my-briefs) |
| VEN-S01 | Ventures home | VEN | R5 | VEN-F01, VEN-F03 | founder; ventures.venture.create | /ventures | From IDN-S09 context switcher → VEN-S02, VEN-S05, VEN-S07, VEN-S06 | [Spec](../features/campus-freelance-ventures/SCREENS.md#ven-s01-ventures-home) |
| VEN-S02 | Workspace | VEN | R5 | VEN-F01 | members; adviser reads only | /ventures/{ventureId} | From VEN-S01 → VEN-S03, VEN-S04, VEN-S09 | [Spec](../features/campus-freelance-ventures/SCREENS.md#ven-s02-workspace) |
| VEN-S03 | Assumption | VEN | R5 | VEN-F01 | ventures.venture.manage | /ventures/{ventureId}/assumptions/{assumptionId} | From VEN-S02 → VEN-S02 | [Spec](../features/campus-freelance-ventures/SCREENS.md#ven-s03-assumption) |
| VEN-S04 | Team and agreements | VEN | R5 | VEN-F01 | members; ventures.member.manage to invite | /ventures/{ventureId}/team | From VEN-S02, VEN-S06 → VEN-S02 | [Spec](../features/campus-freelance-ventures/SCREENS.md#ven-s04-team-and-agreements) |
| VEN-S05 | Matching preferences | VEN | R5 | VEN-F02 | ventures.match.use | /ventures/people/preferences | From VEN-S01, VEN-S06 → VEN-S06 | [Spec](../features/campus-freelance-ventures/SCREENS.md#ven-s05-matching-preferences) |
| VEN-S06 | Find people | VEN | R5 | VEN-F02 | ventures.match.use, preference on | /ventures/people | From VEN-S01 → MSG-S02 thread, VEN-S04, VEN-S05 | [Spec](../features/campus-freelance-ventures/SCREENS.md#ven-s06-find-people) |
| VEN-S07 | Programme and application | VEN | R5 | VEN-F03 | public; ventures.application.create | /ventures/programmes/{programmeId}, application at …/apply | From VEN-S01, an organization page → VEN-S01 | [Spec](../features/campus-freelance-ventures/SCREENS.md#ven-s07-programme-and-application) |
| VEN-S08 | Programme management | VEN | R5 | VEN-F03 | ventures.programme.manage, ventures.application.read, ventures.application.decide | /o/{org}/ventures/{programmeId} | From [rail] organization navigation, PLT-S03 for the organization → VEN-S07 | [Spec](../features/campus-freelance-ventures/SCREENS.md#ven-s08-programme-management) |
| VEN-S09 | Showcase editor | VEN | R5 | VEN-F04 | ventures.showcase.share | /ventures/{ventureId}/showcase | From VEN-S02 → VEN-S10 | [Spec](../features/campus-freelance-ventures/SCREENS.md#ven-s09-showcase-editor) |
| VEN-S10 | Showcase | VEN | R5 | VEN-F04 | by audience | /ventures/showcases/{id} or link with token | From [link] a share or link with a token, VEN-S09 → MSG-S04, which sends a message request; [return] the referring page | [Spec](../features/campus-freelance-ventures/SCREENS.md#ven-s10-showcase) |
| PRJ-S01 | My projects | PRJ | R1, R2 | PRJ-F01, PRJ-F02, PRJ-F04 | Any signed-in person; own records | /profile/projects | [rail] Me, Projects; PLT-S03, PRO-S02 / PRJ-S02, PRJ-S03, PRJ-S04, PRJ-S07, PRJ-S10 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s01-my-projects) |
| PRJ-S02 | Project editor | PRJ | R1, R2 | PRJ-F01, PRJ-F03, PRJ-F04 | Owner; contributor with edit for content | /profile/projects/{projectId}/edit | PRJ-S01, PRJ-S03 / PRJ-S03, PRJ-S06 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s02-project-editor) |
| PRJ-S03 | Project page | PRJ | R1, R2, R3 | PRJ-F01, PRJ-F03, PRJ-F04, PRJ-F06 | By visibility; public when published publicly | /projects/{projectId}/{slug} | PRO-S10, PRJ-S05, PLT-S04, JOB-S06 / PRO-S10, PRJ-S07, PRJ-S08, PRJ-S09, PRJ-S02, SOC-S06 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s03-project-page) |
| PRJ-S04 | Portfolio builder | PRJ | R2 | PRJ-F02 | Owner | /profile/portfolios/{portfolioId}/edit | PRJ-S01 / PRJ-S05 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s04-portfolio-builder) |
| PRJ-S05 | Portfolio page | PRJ | R2 | PRJ-F02 | Public, or holder of a link | /people/{handle}/portfolio/{pageName}; the first portfolio also at /people/{handle}/portfolio; private link /portfolio-links/{token} | [link] shared address, PRO-S10 / PRJ-S03, MSG-S04 to contact | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s05-portfolio-page) |
| PRJ-S06 | Source links | PRJ | R2 | PRJ-F03 | Owner or contributor with edit | /profile/projects/{projectId}/edit/sources | PRJ-S02 / [external] the source host for consent, then [return] PRJ-S02 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s06-source-links) |
| PRJ-S07 | Contribution requests | PRJ | R1 | PRJ-F04 | The named person or confirmer | /profile/projects/requests, /profile/projects/requests/{contributionId} | Notification, email, PRJ-S01 / PRJ-S03 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s07-contribution-requests) |
| PRJ-S08 | Team workspace | PRJ | R3 | PRJ-F05 | Owner and accepted members | /projects/{projectId}/team | PRJ-S03, invitation / MSG-S02 conversation, PRJ-S02, PRJ-S12 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s08-team-workspace) |
| PRJ-S09 | Project feedback | PRJ | R3 | PRJ-F06 | Owner; invited reviewer | /projects/{projectId}/feedback, /feedback/{feedbackId} | PRJ-S03, notification / CAR-S04 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s09-project-feedback) |
| PRJ-S10 | Opportunities | PRJ | R4 | PRJ-F07 | Signed in, 18 or older | /projects/opportunities | Search, plan, PRJ-S01 / PRJ-S11, PRJ-S12 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s10-opportunities) |
| PRJ-S11 | Opportunity page | PRJ | R4 | PRJ-F07 | Signed in, 18 or older; poster sees interests | /projects/opportunities/{opportunityId} | PRJ-S10 / PRJ-S08, source host | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s11-opportunity-page) |
| PRJ-S12 | Opportunity editor | PRJ | R4 | PRJ-F07 | Adult poster; organization with projects.opportunity.publish | /projects/opportunities/new, /projects/opportunities/{opportunityId}/edit | PRJ-S10, PRJ-S08 / PRJ-S11 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#prj-s12-opportunity-editor) |
| CAR-S01 | Goals | CAR | R1 | CAR-F01 | Any signed-in person; own data | /career | [rail] Home, Plan; PLT-S03 / CAR-S02, CAR-S03, CAR-S04, CAR-S05, CAR-S07, CAR-S11, CAM-S24 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s01-goals) |
| CAR-S02 | Goal editor | CAR | R1 | CAR-F01 | Owner; under 18 only "Exploring" | /career/goals/new, /career/goals/{goalId}/edit | CAR-S01, [any] onboarding, "Set a goal" or "Set as my goal" on a role or job page (CAR-F01), CAR-S06 / CAR-S01, CAR-S03 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s02-goal-editor) |
| CAR-S03 | Gap view | CAR | R2 | CAR-F02 | Owner | /career/gaps with goal in the address | CAR-S01, job page / CAR-S04, ASM-S13 for tests, LRN-S01 for courses, PRJ-S02, CAR-S07, CAR-S11, MNT-S03 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s03-gap-view) |
| CAR-S04 | Plan | CAR | R2 | CAR-F03 | Owner; a person the plan was shared with at /career/shared/{planId} | /career/plan | PLT-S03, CAR-S01, CAR-S03 / the linked LRN-S03, ASM-S08, PRJ-S02, MNT-S05 or JOB-S02, ASM-S05, ASM-S13, CAR-S08, CAR-S11, MNT-S03 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s04-plan) |
| CAR-S05 | Path explorer | CAR | R3 | CAR-F04 | Everyone; under 18 without job links and pay | /career/paths; signed out at the same address | CAR-S01, role page / CAR-S06, CAR-S02 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s05-path-explorer) |
| CAR-S06 | Path step | CAR | R3 | CAR-F04 | As CAR-S05 | /career/paths/{pathId} | CAR-S05 / CAR-S02, role page | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s06-path-step) |
| CAR-S07 | Readiness | CAR | R2 | CAR-F05 | Owner | /career/readiness with goal in the address | CAR-S01, CAR-S03 / one action for each dimension, through CAR-S04 or the linked LRN-S03, ASM-S08, PRJ-S02, MNT-S05 or JOB-S02 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s07-readiness) |
| CAR-S08 | Interview preparation | CAR | R3 | CAR-F06 | Owner, 18 or older | /interviews/prepare, /interviews/prepare/{prepId} | Interview page, application, CAR-S04 / practice, mock interview, CAR-S09 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s08-interview-preparation) |
| CAR-S09 | Interview experiences | CAR | R3 | CAR-F06 | Signed in, 18 or older | /interviews/experiences; /interviews/experiences/new redirects to JOB-S09 | CAR-S08, JOB-S06 for a closed application / JOB-S09 to share; [return] CAR-S08 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s09-interview-experiences) |
| CAR-S10 | Offer comparison | CAR | R3 | CAR-F07 | Owner, 18 or older | /offers/compare, /offers/compare/{comparisonId} | REC-S12, JOB-S05 / REC-S12 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s10-offer-comparison) |
| CAR-S11 | Career assistant | CAR | R3 | CAR-F08 | 18 or older with consent | /career/assistant, /career/assistant/{conversationId} | "Explain this" on CAR-S03 and CAR-S04, CAR-S01 / CAR-S04, résumé drafts | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s11-career-assistant) |
| CAR-S12 | Outcome check-in | CAR | R3 | CAR-F09 | Owner, 18 or older; turning off works from the message without sign-in | /career/check-ins/{checkInId} | [email], PLT-S01 / CAR-S01, PRO-S02 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s12-outcome-check-in) |
| CAR-S13 | Editorial paths | CAR | R3 | CAR-F04 | STF:career.path.manage; the author cannot approve | Staff host /career-paths | Staff navigation / CAR-S06 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#car-s13-editorial-paths) |
| MNT-S01 | Mentor application | MNT | R3 | MNT-F01 | Adult with a public profile | /mentor/apply; after approval /mentor/profile | [header] create menu, PRO-S02 / MNT-S02, CRD-S11 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s01-mentor-application) |
| MNT-S02 | Offerings and availability | MNT | R3 | MNT-F01, MNT-F03 | mentorship.offering.manage | /mentor/offerings, /mentor/availability | MNT-S01, MNT-S10 / seller account, MNT-S16 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s02-offerings-and-availability) |
| MNT-S03 | Find a mentor | MNT | R3 | MNT-F02 | Signed-in people of 18 or older | /mentors | Network, CAR-S03, CAR-S04 / MNT-S04, MNT-S15 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s03-find-a-mentor) |
| MNT-S04 | Mentor page | MNT | R3 | MNT-F02, MNT-F07 | As MNT-S03 | /mentors/{handle} | MNT-S03, person page / MNT-S05, MNT-S15 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s04-mentor-page) |
| MNT-S05 | Booking | MNT | R3, R4 | MNT-F03, MNT-F06 | Adult mentee, or party of a programme match | /mentors/{handle}/book/{offeringId} | MNT-S04, MNT-S14, MNT-S15 / PAY-S02 checkout, MNT-S07, PLT-S20 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s05-booking) |
| MNT-S06 | Bookings | MNT | R3 | MNT-F03 | Own bookings by side | /mentor/bookings for mentors; /sessions for mentees | [rail] Network, MNT-S10, PLT-S19 / MNT-S07, MNT-S09 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s06-bookings) |
| MNT-S07 | Booking page | MNT | R3 | MNT-F03, MNT-F04, MNT-F07 | Parties; supervisor reads times | /bookings/{bookingId} | MNT-S06, notification / MNT-S08, MSG-S02 thread, PAY-S04 order | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s07-booking-page) |
| MNT-S08 | Session room | MNT | R3, R4 | MNT-F04, MNT-F05, MNT-F06 | Parties; named supervisor for a minor | /sessions/{sessionId} | MNT-S07, reminder / MNT-S09, MNT-S11 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s08-session-room) |
| MNT-S09 | Notes and actions | MNT | R3 | MNT-F04 | Parties; supervisor reads shared notes | /sessions/{sessionId}/notes | MNT-S08, MNT-S06 / CAR-S04, MNT-S05, MNT-S11 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s09-notes-and-actions) |
| MNT-S10 | Mentor home | MNT | R3 | MNT-F01, MNT-F07 | Approved mentor | /mentor | IDN-S09 context switcher / MNT-S02, MNT-S06, MNT-S16, PAY-S11 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s10-mentor-home) |
| MNT-S11 | Review | MNT | R3 | MNT-F07 | Mentee of a completed booking, 14 days | /bookings/{bookingId}/review | Notification, MNT-S09 / MNT-S06 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s11-review) |
| MNT-S12 | Mentoring programmes | MNT | R4 | MNT-F05 | ORG:mentorship.programme.manage; report: mentorship.report.read; supervisor: sessions tab | /o/{orgHandle}/mentoring, /o/{orgHandle}/mentoring/{programmeId} | [rail] organization navigation / MNT-S13 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s12-mentoring-programmes) |
| MNT-S13 | Matching | MNT | R4 | MNT-F05 | ORG:mentorship.match.decide | /o/{orgHandle}/mentoring/{programmeId}/matches | MNT-S12 / MNT-S12 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s13-matching) |
| MNT-S14 | My programme | MNT | R4 | MNT-F05 | Participant or invited person | /programmes/mentoring/{programmeId} | PLT-S01 invitation, PLT-S03 / MNT-S05, MNT-S06 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s14-my-programme) |
| MNT-S15 | Group sessions | MNT | R4 | MNT-F06 | Everyone of 18 or older | /mentors/groups, /mentors/groups/{sessionId} | MNT-S03, MNT-S04 / MNT-S05, MNT-S08 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s15-group-sessions) |
| MNT-S16 | Group session editor | MNT | R4 | MNT-F06 | Approved mentor | /mentor/groups/new, /mentor/groups/{sessionId}/edit | MNT-S10 / MNT-S15 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s16-group-session-editor) |
| MNT-S17 | Mentor review queue | MNT | R3 | MNT-F01, MNT-F07 | STF:mentorship.mentor.review; safety: mentorship.safeguarding.handle; step-up sign-in | Staff host /mentor-reviews, /mentor-reviews/{mentorId} | TRS-S21, TRS-S05 / TRS-S05, TRS-S15 | [Spec](../features/portfolio-career-mentorship/SCREENS.md#mnt-s17-mentor-review-queue) |
| ORG-S01 | Create organization | ORG | R0 | ORG-F01 | Adult with verified email and second factor; others are taken there first and return | /organizations/new | IDN-S09 context switcher, ORG-S10 employer and institution pages / ORG-S02 | [Spec](../features/organizations-commerce/SCREENS.md#org-s01-create-organization) |
| ORG-S02 | Set-up and overview | ORG | R0 | ORG-F01 | All members; actions by permission | o/home (block on the organization home), closing at o/settings?section=close | IDN-S03 sign-in, IDN-S09 switcher / [rail] organization navigation by type: ORG-S03, ORG-S08, ORG-S11, ORG-S07, REC-S01, LRN-S19, CAM-S11; closing in ORG-S07 | [Spec](../features/organizations-commerce/SCREENS.md#org-s02-set-up-and-overview) |
| ORG-S03 | Members and invitations | ORG | R0 | ORG-F02 | organizations.member.read; invite needs organizations.member.invite | o/members, o/members?tab=invitations | [rail] People / ORG-S05, IDN-S10, IDN-S12 | [Spec](../features/organizations-commerce/SCREENS.md#org-s03-members-and-invitations) |
| ORG-S04 | Answer an invitation | ORG | R0 | ORG-F02 | Anyone with the link; accepting needs sign-in with the invited address | /invitations, with the secret after # so that servers and logs do not receive it | [email] invitation, [person menu] invitations / IDN-S03 or IDN-S01, then ORG-S02 | [Spec](../features/organizations-commerce/SCREENS.md#org-s04-answer-an-invitation) |
| ORG-S05 | Member | ORG | R0 | ORG-F02 | organizations.member.read; each action by its permission; own record: the member | o/members/{membershipId} | ORG-S03 / IDN-S12 for grants in detail | [Spec](../features/organizations-commerce/SCREENS.md#org-s05-member) |
| ORG-S06 | Units | ORG | R4 | ORG-F03 | organizations.unit.manage; reading with organizations.settings.read | o/units | [rail] People / ORG-S03 filtered by unit | [Spec](../features/organizations-commerce/SCREENS.md#org-s06-units) |
| ORG-S07 | Settings and policies | ORG | R1 | ORG-F04 | organizations.settings.read; changes by organizations.settings.manage or organizations.policy.manage with PAT-16 | o/settings, o/settings?section={group} | [rail] Manage / ORG-S08, PLT-S15, IDN-S21, LRN-S36, REC-S17, TRS-S15, JOB-S16 | [Spec](../features/organizations-commerce/SCREENS.md#org-s07-settings-and-policies) |
| ORG-S08 | Verification | ORG | R1 | ORG-F05 | organizations.verification.submit, sending with PAT-16 | o/settings/verification | ORG-S02 set-up list, PLT-S01 reminders, [any] blocked actions / ORG-S02 | [Spec](../features/organizations-commerce/SCREENS.md#org-s08-verification) |
| ORG-S09 | Staff verification | ORG | R1 | ORG-F05 | organizations.verification.decide; not possible with a tie to the organization | staff /verifications?kind=organization, /verifications/{id} | TRS-S21 / [next] next verification case, or the queue when none waits; ORG-S08 shows the decision to the organization | [Spec](../features/organizations-commerce/SCREENS.md#org-s09-staff-verification) |
| ORG-S10 | Public organization page | ORG | R1 | ORG-F06 | Everyone; unverified pages by direct link only | /organizations/{orgHandle} | JOB-S02, CRD-S07, PLT-S04 / JOB-S02, LRN-S03, EVT-S02, PRO-S10, ORG-S01, SOC-S13 | [Spec](../features/organizations-commerce/SCREENS.md#org-s10-public-organization-page) |
| ORG-S11 | Page editor | ORG | R1 | ORG-F06 | organizations.page.manage | o/page | [rail] Presence / ORG-S10 | [Spec](../features/organizations-commerce/SCREENS.md#org-s11-page-editor) |
| ORG-S12 | Programmes and batches | ORG | R3 | ORG-F07 | organizations.student.read; changes organizations.program.manage | o/academics, o/academics/{programId} | [rail] People / ORG-S13, ORG-S14, LRN-S33 | [Spec](../features/organizations-commerce/SCREENS.md#org-s12-programmes-and-batches) |
| ORG-S13 | Students | ORG | R3 | ORG-F07 | organizations.student.read in scope; changes organizations.student.manage | o/students, o/students/{id} | ORG-S12 / ORG-S14, CAM screens | [Spec](../features/organizations-commerce/SCREENS.md#org-s13-students) |
| ORG-S14 | Import | ORG | R3, R4 | ORG-F07, ORG-F09 | organizations.student.import or organizations.workforce.manage, PAT-16 at the start | o/students/import, o/students/import/{importId}; the same screen at o/workforce/import | ORG-S13, ORG-S19 / ORG-S13 | [Spec](../features/organizations-commerce/SCREENS.md#org-s14-import) |
| ORG-S15 | My student record | ORG | R3 | ORG-F07 | The person | /settings/data?section=institutions | PLT-S01 invitation, PRO-S02 / CAM-S15 | [Spec](../features/organizations-commerce/SCREENS.md#org-s15-my-student-record) |
| ORG-S16 | Assign training | ORG | R4 | ORG-F08 | organizations.training.assign | o/training, o/training/new, o/training/{id} | [rail] Learning, Assigned training; LRN-S03 / ORG-S17, PAY-S07 for seats | [Spec](../features/organizations-commerce/SCREENS.md#org-s16-assign-training) |
| ORG-S17 | Training report | ORG | R4 | ORG-F08 | organizations.training.read; a line manager sees direct reports | o/training?view=report | ORG-S16 / [return] ORG-S16; export downloads a file and [stay] on this screen | [Spec](../features/organizations-commerce/SCREENS.md#org-s17-training-report) |
| ORG-S18 | My assigned training | ORG | R4 | ORG-F08 | The person | /learn?filter=assigned | PLT-S01, PLT-S03 / LRN-S06 | [Spec](../features/organizations-commerce/SCREENS.md#org-s18-my-assigned-training) |
| ORG-S19 | Workforce | ORG | R4 | ORG-F09 | organizations.workforce.read; line manager for direct reports; changes organizations.workforce.manage | o/workforce, o/workforce/{id}, o/workforce?view=coverage | [rail] People / ORG-S14, ORG-S22 | [Spec](../features/organizations-commerce/SCREENS.md#org-s19-workforce) |
| ORG-S20 | Share my skills | ORG | R4 | ORG-F09 | The employee | /settings/privacy?section=employer-skills | PLT-S01 one invitation, IDN-S14 / [stay] saved on this screen; [return] IDN-S14 | [Spec](../features/organizations-commerce/SCREENS.md#org-s20-share-my-skills) |
| ORG-S21 | Internal opportunities | ORG | R4 | ORG-F10 | Active workforce record | o/mobility, o/mobility/{id} | [rail] People, PLT-S01 notification with a neutral text / [stay] the own interests tab of this screen; ORG-S22 for people who manage mobility | [Spec](../features/organizations-commerce/SCREENS.md#org-s21-internal-opportunities) |
| ORG-S22 | Manage mobility and succession | ORG | R4 | ORG-F10 | organizations.internal_opportunity.manage; interest: named reviewers; succession: organizations.succession.manage, named, PAT-16 | o/mobility/manage, o/mobility/manage/{id}, o/mobility/succession/{id} | ORG-S21 / JOB-S13, SKL-S06 | [Spec](../features/organizations-commerce/SCREENS.md#org-s22-manage-mobility-and-succession) |
| ORG-S23 | Insights | ORG | R4 | ORG-F11 | organizations.analytics.read in scope | o/reports?topic={topic} | [rail] Reports / REC-S18 for hiring, ORG-S17 for training, CAM-S21 for placement, LRN-S32 for courses | [Spec](../features/organizations-commerce/SCREENS.md#org-s23-insights) |
| PAY-S01 | Plans | PAY | R2 | PAY-F01, PAY-F04 | Everyone; people under 18 see free features only | /pricing, /pricing?for=employers | [header] pricing, [any] limit messages / PAY-S02, PAY-S06, TRS-S09 contact form for quoted plans | [Spec](../features/organizations-commerce/SCREENS.md#pay-s01-plans) |
| PAY-S02 | Checkout | PAY | R2 | PAY-F02, PAY-F03 | The buyer, adult; organization buyer with payments.order.create | /checkout/{orderId} | LRN-S04, MNT-S05, EVT-S03, JOB-S15, PAY-S01 / [external] the payment partner's form or page (INT-49), then PAY-S03; PAY-S09 | [Spec](../features/organizations-commerce/SCREENS.md#pay-s02-checkout) |
| PAY-S03 | Payment result | PAY | R2 | PAY-F02 | As PAY-S02 | /checkout/{orderId}?result=1 | [external] the payment partner's page / the bought item (for example LRN-S05, MNT-S07, EVT-S04, JOB-S14 or PAY-S06), PAY-S04 | [Spec](../features/organizations-commerce/SCREENS.md#pay-s03-payment-result) |
| PAY-S04 | Orders and documents | PAY | R2 | PAY-F02, PAY-F08, PAY-F09 | The buyer | /orders, /orders/{orderId} | [person menu] orders, [email] receipts / PAY-S05, the bought item | [Spec](../features/organizations-commerce/SCREENS.md#pay-s04-orders-and-documents) |
| PAY-S05 | Ask for a refund | PAY | R2 | PAY-F08 | The buyer; organizations payments.refund.request | /orders/{orderId}/refund | PAY-S04, course page / PAY-S04 | [Spec](../features/organizations-commerce/SCREENS.md#pay-s05-ask-for-a-refund) |
| PAY-S06 | My plan | PAY | R2 | PAY-F04 | The person | /settings/plan | [person menu] settings, PLT-S01 renewal notice / PAY-S01, PAY-S02 | [Spec](../features/organizations-commerce/SCREENS.md#pay-s06-my-plan) |
| PAY-S07 | Organization billing | PAY | R2, R4 | PAY-F04, PAY-F05 | payments.billing.read; seats payments.seat.assign; plan payments.subscription.manage | o/billing, o/billing?tab=seats, o/billing?tab=usage | [rail] Manage, [any] seat shortage / PAY-S02, PAY-S08, PAY-S09 | [Spec](../features/organizations-commerce/SCREENS.md#pay-s07-organization-billing) |
| PAY-S08 | Buy on account and invoices | PAY | R2, R4 | PAY-F05, PAY-F09 | payments.billing.read; approval and credit payments.billing.manage with PAT-16 | o/billing?tab=invoices, o/billing/orders/{orderId} | PAY-S07, emails / PAY-S02 | [Spec](../features/organizations-commerce/SCREENS.md#pay-s08-buy-on-account-and-invoices) |
| PAY-S09 | Billing and tax details | PAY | R2, R4 | PAY-F05, PAY-F09 | The person, or payments.billing.manage; PAT-16 | o/billing?tab=details; for a person /settings/plan?section=billing | PAY-S07, PAY-S02 / [return] PAY-S07 or PAY-S02, whichever opened it | [Spec](../features/organizations-commerce/SCREENS.md#pay-s09-billing-and-tax-details) |
| PAY-S10 | Start selling | PAY | R2 | PAY-F06 | Adult seller, or payments.seller_account.manage; PAT-16 | /teach/earnings/setup, /mentor/earnings/setup, /freelance/earnings/setup, o/earnings/setup | [any] a paid offer, PAY-S11 / [external] the payment partner's onboarding page, PAY-S09, PAY-S11, CRD-S11 | [Spec](../features/organizations-commerce/SCREENS.md#pay-s10-start-selling) |
| PAY-S11 | Earnings and payouts | PAY | R2 | PAY-F06 | The seller, or payments.payout.read | /teach/earnings, /mentor/earnings, /freelance/earnings, o/earnings | [rail] space menu Earnings / PAY-S10, PAY-S12 | [Spec](../features/organizations-commerce/SCREENS.md#pay-s11-earnings-and-payouts) |
| PAY-S12 | Codes | PAY | R2 | PAY-F03 | The seller, or payments.discount.manage | /teach/earnings/codes, o/earnings/codes; grants of a sponsor at o/billing/grants | PAY-S11, course page / PAY-S02 for a grant | [Spec](../features/organizations-commerce/SCREENS.md#pay-s12-codes) |
| PAY-S13 | Protected payment | PAY | R5 | PAY-F07 | Parties of the contract | Panel on the contract page of FRL-F04 (/freelance/contracts/{contractId}?tab=payment; client: /briefs/contracts/{contractId}?tab=payment or o/briefs/contracts/{contractId}?tab=payment) | FRL-S10 / PAY-S02 | [Spec](../features/organizations-commerce/SCREENS.md#pay-s13-protected-payment) |
| PAY-S14 | Catalogue | PAY | R2 | PAY-F01 | payments.product.manage; approval payments.price.publish | staff /finance/catalogue, /finance/catalogue/{productId} | TRS-S21 in its finance view / [stay] saved and approved products; PAY-S01 shows released prices | [Spec](../features/organizations-commerce/SCREENS.md#pay-s14-catalogue) |
| PAY-S15 | Discounts and grants | PAY | R2 | PAY-F03 | payments.discount.manage | staff /finance/discounts | TRS-S21 in its finance view / [stay] saved rules; PAY-S02 applies them at checkout | [Spec](../features/organizations-commerce/SCREENS.md#pay-s15-discounts-and-grants) |
| PAY-S16 | Refunds and disputes | PAY | R2, R5 | PAY-F07, PAY-F08 | payments.order.read; payments.refund.approve; payments.dispute.manage; payments.held_fund.release | staff /finance/refunds, /finance/refunds?tab=disputes, /finance/orders/{orderId} | TRS-S21 in its finance view, TRS-S11 support ticket / PAY-S18 chain view | [Spec](../features/organizations-commerce/SCREENS.md#pay-s16-refunds-and-disputes) |
| PAY-S17 | Sellers and payouts | PAY | R2 | PAY-F06 | payments.payout.read, payments.payout.hold, payments.payout.release, payments.seller_account.review, payments.commission.manage; write off payments.ledger.adjust | staff /finance/payouts, /finance/payouts?tab=sellers, /finance/payouts?tab=commission | TRS-S21 in its finance view / [stay] the seller record tab of this screen; PAY-S11 shows the seller their payouts | [Spec](../features/organizations-commerce/SCREENS.md#pay-s17-sellers-and-payouts) |
| PAY-S18 | Books and month end | PAY | R2 | PAY-F10 | payments.ledger.read; actions by payments.reconciliation.run, payments.ledger.adjust, payments.period.close, payments.ledger.export | staff /finance/reconciliation, /finance/ledger, /finance/periods/{periodId} | TRS-S21 in its finance view, PAY-S16, PAY-S19 / [stay] the chain view of one payment on this screen; PAY-S20 | [Spec](../features/organizations-commerce/SCREENS.md#pay-s18-books-and-month-end) |
| PAY-S19 | Tax and documents | PAY | R2, R4 | PAY-F05, PAY-F09 | payments.tax_rule.manage; registers payments.ledger.export; credit payments.credit.decide | staff /finance/documents, /finance/documents?tab=rules, /finance/documents?tab=credit | TRS-S21 in its finance view / PAY-S18 | [Spec](../features/organizations-commerce/SCREENS.md#pay-s19-tax-and-documents) |
| PAY-S20 | Unmatched transfers | PAY | R2 | PAY-F09 | payments.reconciliation.run; decisions payments.ledger.adjust with a second person | staff /finance/transfers | TRS-S21 in its finance view, PAY-S18 / PAY-S18 chain view | [Spec](../features/organizations-commerce/SCREENS.md#pay-s20-unmatched-transfers) |
| TRS-S01 | Report dialog | TRS | R1 | TRS-F01 | Everyone; public form without account | Dialog over any page; public form at /help/report | [any] Report in any item menu, PLT-S24 for the public form / TRS-S02 | [Spec](../features/trust-platform/SCREENS.md#trs-s01-report-dialog) |
| TRS-S02 | Safety centre | TRS | R1 | TRS-F01, TRS-F03, TRS-F05 | Signed-in person; stays open for a suspended account | /settings/safety | [person menu], PLT-S01 notices, CAM-S07, MSG-S07, TRS-S01 / TRS-S03, TRS-S13, SOC-S02 | [Spec](../features/trust-platform/SCREENS.md#trs-s02-safety-centre) |
| TRS-S03 | Decision and appeal | TRS | R1 | TRS-F02, TRS-F03 | Affected person; organization member with trust.appeal.create | /settings/safety/decisions/{actionId}; organization /o/{orgHandle}/settings/decisions/{actionId}; signed link for a banned person | Notice, TRS-S02 / TRS-S09 | [Spec](../features/trust-platform/SCREENS.md#trs-s03-decision-and-appeal) |
| TRS-S04 | Case queue | TRS | R1 | TRS-F02, TRS-F04 | trust.case.read | staff /cases | TRS-S21 / TRS-S05, FRL-S15, JOB-S17, TRS-S07, TRS-S08 | [Spec](../features/trust-platform/SCREENS.md#trs-s04-case-queue) |
| TRS-S05 | Case | TRS | R1 | TRS-F02, TRS-F04 | trust.case.read; decision needs trust.case.decide; no conflict of interest | staff /cases/{caseId} | TRS-S04, TRS-S06, TRS-S08 / TRS-S12, TRS-S19, TRS-S14, MNT-S17 | [Spec](../features/trust-platform/SCREENS.md#trs-s05-case) |
| TRS-S06 | Appeals | TRS | R1 | TRS-F03 | trust.appeal.decide, no part in the case | staff /appeals, /appeals/{appealId} | TRS-S21 / TRS-S05 (read only) | [Spec](../features/trust-platform/SCREENS.md#trs-s06-appeals) |
| TRS-S07 | Quality and wellbeing | TRS | R1 | TRS-F02 | Quality tab trust.quality.review; "My limits" for every moderator | staff /cases/quality | TRS-S04 / TRS-S05 | [Spec](../features/trust-platform/SCREENS.md#trs-s07-quality-and-wellbeing) |
| TRS-S08 | Signals | TRS | R1 | TRS-F04 | trust.signal.read; rules trust.rule.manage | staff /cases/signals | TRS-S04 / TRS-S05, TRS-S12, TRS-S19 | [Spec](../features/trust-platform/SCREENS.md#trs-s08-signals) |
| TRS-S09 | Contact support | TRS | R1 | TRS-F05, PLT-F13 | Everyone | /help/contact | Help, error pages, TRS-S03 / TRS-S10 | [Spec](../features/trust-platform/SCREENS.md#trs-s09-contact-support) |
| TRS-S10 | My support requests | TRS | R1 | TRS-F05 | Owner | /help/requests, /help/requests/{ticketId} | [person menu], PLT-S01 notice / TRS-S13, TRS-S20 | [Spec](../features/trust-platform/SCREENS.md#trs-s10-my-support-requests) |
| TRS-S11 | Support desk | TRS | R1 | TRS-F05 | trust.ticket.read, trust.ticket.reply | staff /support, /support/{ticketId} | TRS-S21 / TRS-S12, TRS-S20, PAY-S16 | [Spec](../features/trust-platform/SCREENS.md#trs-s11-support-desk) |
| TRS-S12 | Account (staff) | TRS | R1 | TRS-F08, TRS-F05 | identity.account.read; each action by its own permission | staff /accounts, /accounts/{accountId} | TRS-S05, TRS-S11 / TRS-S20 | [Spec](../features/trust-platform/SCREENS.md#trs-s12-account-staff) |
| TRS-S13 | Support access | TRS | R1 | TRS-F05 | Account owner; step-up to agree | /settings/safety/access, and a request dialog | Push, TRS-S10 / TRS-S02 | [Spec](../features/trust-platform/SCREENS.md#trs-s13-support-access) |
| TRS-S14 | Approvals | TRS | R0 | TRS-F06, TRS-F07 | Any staff role; decides only with the action's permission | staff /access/approvals | PLT-S01, TRS-S21 / the record concerned: TRS-S12, TRS-S19, TRS-S16, TRS-S17, TRS-S18 or TRS-S25; [return] TRS-S21 | [Spec](../features/trust-platform/SCREENS.md#trs-s14-approvals) |
| TRS-S15 | Audit log | TRS | R0 | TRS-F06 | trust.audit.read; trust.org_audit.read | staff /audit; organization /o/{orgHandle}/settings/audit | TRS-S21, ORG-S07 / the record concerned: TRS-S12, TRS-S19 or the owning screen | [Spec](../features/trust-platform/SCREENS.md#trs-s15-audit-log) |
| TRS-S16 | Configuration | TRS | R0 | TRS-F07 | trust.config.read; change trust.config.manage | staff /config, /config/{key} | TRS-S21 / TRS-S14, ASM-S23, CAM-S28, PLT-S12, PLT-S23, TRS-S17, TRS-S18 | [Spec](../features/trust-platform/SCREENS.md#trs-s16-configuration) |
| TRS-S17 | Feature flags | TRS | R0 | TRS-F07 | trust.config.read; trust.flag.manage | staff /config/flags, /config/flags/{key} | TRS-S16 / TRS-S14 | [Spec](../features/trust-platform/SCREENS.md#trs-s17-feature-flags) |
| TRS-S18 | Policy documents | TRS | R0 | TRS-F07 | trust.policy.publish; public reading | staff /config/policies, /config/policies/{slug}; public reading at /policies/{policySlug} | TRS-S16, footer / TRS-S14 | [Spec](../features/trust-platform/SCREENS.md#trs-s18-policy-documents) |
| TRS-S19 | Organization (staff) | TRS | R1 | TRS-F08 | organizations.organization.read; actions by their permission | staff /organizations, /organizations/{orgId} | TRS-S05, TRS-S08 / TRS-S14, ORG verification | [Spec](../features/trust-platform/SCREENS.md#trs-s19-organization-staff) |
| TRS-S20 | Merge accounts | TRS | R1 | TRS-F08 | Person with both accounts and step-up; staff identity.account.merge | staff /accounts/merges/{mergeId}; person /settings/account/merge/{mergeId} | TRS-S12, TRS-S10 / TRS-S14 | [Spec](../features/trust-platform/SCREENS.md#trs-s20-merge-accounts) |
| TRS-S21 | Staff home and dashboard | TRS | R1 | TRS-F09 | trust.dashboard.read; sections by role | staff / | [staff sign-in] IDN-S03 on the staff host with IDN-S04 / [staff rail] by role: TRS-S04, TRS-S06, TRS-S11, TRS-S12, TRS-S14, TRS-S15, TRS-S16, TRS-S22, TRS-S25, LRN-S24, ORG-S09, CRD-S14, MNT-S17, SKL-S08, PAY-S14, PAY-S15, PAY-S16, PAY-S17, PAY-S18, PAY-S19, PAY-S20, PLT-S14, PLT-S27, PLT-S28, PLT-S29 | [Spec](../features/trust-platform/SCREENS.md#trs-s21-staff-home-and-dashboard) |
| TRS-S22 | Privacy desk | TRS | R1 | TRS-F10 | identity.data_request.manage; trust.legal_hold.manage; trust.incident.manage for breach records | staff /privacy, /privacy/holds | TRS-S21 / TRS-S14, TRS-S23 | [Spec](../features/trust-platform/SCREENS.md#trs-s22-privacy-desk) |
| TRS-S23 | Grievances and demands | TRS | R1 | TRS-F10 | trust.grievance.handle | staff /privacy/grievances, /privacy/grievances/{grievanceId} | TRS-S22 / TRS-S05, TRS-S14 | [Spec](../features/trust-platform/SCREENS.md#trs-s23-grievances-and-demands) |
| TRS-S24 | Grievance form and transparency page | TRS | R1 | TRS-F10 | Public | /policies/grievance, /transparency | [footer] / [stay] complaint reference and transparency report on this screen; TRS-S18 for policy text | [Spec](../features/trust-platform/SCREENS.md#trs-s24-grievance-form-and-transparency-page) |
| TRS-S25 | Staff access | TRS | R0 | TRS-F06 | identity.staff_role.manage; read trust.audit.read | staff /access | TRS-S21 / TRS-S14 | [Spec](../features/trust-platform/SCREENS.md#trs-s25-staff-access) |
| PLT-S01 | Notifications | PLT | R0 | PLT-F01 | Signed-in person | /notifications, and a panel from the header | [header] bell / [any] the item named in the notification; the screens whose entry names PLT-S01 are listed under PLT-S01 in the transition catalogue; PLT-S02 | [Spec](../features/trust-platform/SCREENS.md#plt-s01-notifications) |
| PLT-S02 | Notification settings | PLT | R0 | PLT-F01 | Signed-in person; one-click unsubscribe opens a result page without sign-in | /settings/notifications | PLT-S01, [email] footer / [stay] saved; [return] PLT-S01 | [Spec](../features/trust-platform/SCREENS.md#plt-s02-notification-settings) |
| PLT-S03 | Home | PLT | R1, R2 | PLT-F02, PLT-F04 | Everyone in their active context | /home; /o/{orgHandle}/home; /teach, /mentor and the other spaces | IDN-S03 sign-in, IDN-S09 switcher / [any] the task of each home block (information architecture §5), for example JOB-S06, REC-S08, REC-S12, LRN-S06 or CAR-S04; blocks also open ASM-S11, ASM-S20, CAM-S15, CAR-S01, CRD-S09, FRL-S01, FRL-S19, LRN-S05, MNT-S14, ORG-S18, PRJ-S01, PRO-S01, PRO-S02, SOC-S06, VEN-S08 | [Spec](../features/trust-platform/SCREENS.md#plt-s03-home) |
| PLT-S04 | Search | PLT | R1 | PLT-F03 | Everyone; public results without sign-in | /search?q=&type=; field in the header | [header] search field, /, Ctrl+K, PLT-S05, PLT-S07 / JOB-S02, LRN-S03, PRO-S10, ORG-S10, SKL-S03, COM-S03, EVT-S02, MNT-S04, SOC-S05; PLT-S05, CAM-S01, COM-S01, EVT-S01, FRL-S01, JOB-S01, LRN-S01, PRJ-S03, SOC-S08, SOC-S11 | [Spec](../features/trust-platform/SCREENS.md#plt-s04-search) |
| PLT-S05 | Saved searches | PLT | R1 | PLT-F03 | Signed-in person | /search/saved | PLT-S04 / PLT-S04 | [Spec](../features/trust-platform/SCREENS.md#plt-s05-saved-searches) |
| PLT-S06 | Why this suggestion | PLT | R2 | PLT-F04 | Adults; for others the settings page explains why there are none | Panel on any suggestion; settings at /settings/privacy#suggestions | [any] item menu of a suggestion / IDN-S14 | [Spec](../features/trust-platform/SCREENS.md#plt-s06-why-this-suggestion) |
| PLT-S07 | Command menu | PLT | R2 | PLT-F05 | Signed-in person; permitted actions only | Overlay on Ctrl+K, Cmd+K or > | [any] Ctrl+K, Cmd+K or > on any page / [any] the screen of the chosen action; PLT-S04 when Enter finds no action | [Spec](../features/trust-platform/SCREENS.md#plt-s07-command-menu) |
| PLT-S08 | Upload and my files | PLT | R0 | PLT-F06 | Signed-in person | Component in forms; list at /settings/data/files | [any] any form, IDN-S15 / PLT-S09 | [Spec](../features/trust-platform/SCREENS.md#plt-s08-upload-and-my-files) |
| PLT-S09 | Media and captions | PLT | R0 | PLT-F06 | Reader with the owner's right; editor: file owner | Player in pages; editor at /files/{fileId}/captions | LRN-S06, SOC-S05, PLT-S08 / [return] the page before | [Spec](../features/trust-platform/SCREENS.md#plt-s09-media-and-captions) |
| PLT-S10 | AI draft | PLT | R2 | PLT-F07 | platform.ai.use; use case active | Panel beside the form that asks | [any] a button that names the task on the form / [return] the form; PLT-S11 | [Spec](../features/trust-platform/SCREENS.md#plt-s10-ai-draft) |
| PLT-S11 | AI settings and history | PLT | R2 | PLT-F07 | Person; organization platform.ai_policy.manage | /settings/privacy/ai; organization /o/{orgHandle}/settings/ai | PLT-S10, [person menu] settings / IDN-S14 | [Spec](../features/trust-platform/SCREENS.md#plt-s11-ai-settings-and-history) |
| PLT-S12 | AI governance | PLT | R2 | PLT-F07 | platform.ai_policy.manage, platform.ai_model.manage | staff /config/ai, /config/ai/{useCaseKey} | TRS-S16 / TRS-S14 | [Spec](../features/trust-platform/SCREENS.md#plt-s12-ai-governance) |
| PLT-S13 | Offline and data saver | PLT | R2 | PLT-F08 | Learner; anyone with offline drafts | /settings/offline; "Download" in the player; banner everywhere | LRN-S06, [any] offline banner / [return] the item | [Spec](../features/trust-platform/SCREENS.md#plt-s13-offline-and-data-saver) |
| PLT-S14 | Metrics | PLT | R1 | PLT-F09 | platform.analytics.read; platform.metric.manage | staff /config/metrics, /config/metrics/{key} | TRS-S21 / [stay] saved definitions; [return] TRS-S21 | [Spec](../features/trust-platform/SCREENS.md#plt-s14-metrics) |
| PLT-S15 | Connected apps | PLT | R1, R4 | PLT-F10, PLT-F11 | Person; organization platform.connector.manage | /settings/connections; organization /o/{orgHandle}/settings/connections | [person menu] settings, ORG-S07 / [external] provider sign-in, then [return] this screen; PLT-S16, LRN-S36 | [Spec](../features/trust-platform/SCREENS.md#plt-s15-connected-apps) |
| PLT-S16 | API clients | PLT | R4 | PLT-F10 | platform.api_client.manage; staff platform.partner.approve | /o/{orgHandle}/settings/connections/clients; staff review /config/clients | PLT-S15 / PLT-S17 | [Spec](../features/trust-platform/SCREENS.md#plt-s16-api-clients) |
| PLT-S17 | Webhooks | PLT | R4 | PLT-F10 | platform.webhook.manage | /o/{orgHandle}/settings/connections/webhooks | PLT-S16 / [stay] delivery state and repairs on this screen; [return] PLT-S16 | [Spec](../features/trust-platform/SCREENS.md#plt-s17-webhooks) |
| PLT-S18 | Authorize an app | PLT | R4 | PLT-F10 | Signed-in adult | /authorize | [external] partner app / [external] partner app callback with the grant or the refusal | [Spec](../features/trust-platform/SCREENS.md#plt-s18-authorize-an-app) |
| PLT-S19 | Availability and calendar | PLT | R1 | PLT-F11 | Signed-in person | /calendar; rules at /calendar/availability | [header] calendar / PLT-S21, the item of an appointment, LRN-S15, MNT-S06; PLT-S15 to connect an outside calendar (INT-50) | [Spec](../features/trust-platform/SCREENS.md#plt-s19-availability-and-calendar) |
| PLT-S20 | Choose a time | PLT | R1 | PLT-F11 | Party to the booking | Step inside a booking or interview page | REC-S08, MNT-S05, EVT-S03, JOB-S06 / [stay] confirmation step; PLT-S19 | [Spec](../features/trust-platform/SCREENS.md#plt-s20-choose-a-time) |
| PLT-S21 | Meeting room | PLT | R1 | PLT-F11 | Participants; host controls platform.meeting.host | /meet/{roomId} | PLT-S01 reminder, PLT-S19 / the owner's follow-up page: MNT-S09 (parties), REC-S09 (assigned interviewers), LRN-S16 (session host) or EVT-S06 (organizer roles) | [Spec](../features/trust-platform/SCREENS.md#plt-s21-meeting-room) |
| PLT-S22 | Language and region | PLT | R1, R2 | PLT-F12, PLT-F08 | Everyone; visitors choose language in the footer | /settings/preferences | [person menu] / [stay] saved on this screen | [Spec](../features/trust-platform/SCREENS.md#plt-s22-language-and-region) |
| PLT-S23 | Translations | PLT | R1 | PLT-F12 | platform.translation.manage | staff /config/translations | TRS-S16 / [stay] saved translations; [return] TRS-S16 | [Spec](../features/trust-platform/SCREENS.md#plt-s23-translations) |
| PLT-S24 | Help centre | PLT | R1 | PLT-F13 | Public; editor platform.help.manage | /help; panel on any page; editor at staff /config/help | [header] help / PLT-S25, TRS-S09, TRS-S01 | [Spec](../features/trust-platform/SCREENS.md#plt-s24-help-centre) |
| PLT-S25 | Help article | PLT | R1 | PLT-F13 | Public | /help/{articleSlug} | PLT-S24, errors / the page concerned, TRS-S09 | [Spec](../features/trust-platform/SCREENS.md#plt-s25-help-article) |
| PLT-S26 | App start and permissions | PLT | R0, R4 | PLT-F14, PLT-F01 | App users | In the native apps | [external] app icon, link or push / the linked screen, or PLT-S03 | [Spec](../features/trust-platform/SCREENS.md#plt-s26-app-start-and-permissions) |
| PLT-S27 | Messages and delivery | PLT | R0 | PLT-F01 | platform.health.read, platform.template.manage, platform.broadcast.send | staff /operations/messages | TRS-S21 / TRS-S14 | [Spec](../features/trust-platform/SCREENS.md#plt-s27-messages-and-delivery) |
| PLT-S28 | Search health | PLT | R1 | PLT-F03 | platform.health.read; platform.search.reindex | staff /operations/search | TRS-S21 / TRS-S14 | [Spec](../features/trust-platform/SCREENS.md#plt-s28-search-health) |
| PLT-S29 | Event replay and background work | PLT | R0, R1 | PLT-F01, TRS-F09 | platform.health.read; platform.event.replay; platform.job.manage | staff /operations/events | TRS-S21 / TRS-S14 | [Spec](../features/trust-platform/SCREENS.md#plt-s29-event-replay-and-background-work) |

<!-- /generated:register -->

## Feature-to-screen traceability

A feature without a dedicated screen may be represented by an action, shared service, event, embedded interface or conceptual workflow. Review the information architecture before creating a new screen.

<!-- generated:features -->

| Feature ID | Feature | Release | Screen IDs |
| --- | --- | --- | --- |
| IDN-F01 | Registration and age gate | R0 | IDN-S01, IDN-S02 |
| IDN-F02 | Sign-in and sessions | R0 | IDN-S03, IDN-S04, IDN-S07, IDN-S24 |
| IDN-F03 | Account security | R0 | IDN-S04, IDN-S06, IDN-S07, IDN-S08 |
| IDN-F04 | Account recovery | R0 | IDN-S05 |
| IDN-F05 | Capabilities and context switching | R0 | IDN-S09 |
| IDN-F06 | Permission and delegation service | R0 | IDN-S10, IDN-S11, IDN-S12, IDN-S13 |
| IDN-F07 | Consent and preference centre | R0 | IDN-S14, IDN-S25 |
| IDN-F08 | Data export, correction and account deletion | R0 | IDN-S15, IDN-S16, IDN-S24 |
| IDN-F09 | Guardian-linked accounts | R3 | IDN-S17, IDN-S18, IDN-S19, IDN-S20 |
| IDN-F10 | Enterprise sign-in and provisioning | R4 | IDN-S21, IDN-S22, IDN-S23 |
| PRO-F01 | Guided onboarding | R1 | PRO-S01 |
| PRO-F02 | Profile core and sections | R1 | PRO-S02, PRO-S03 |
| PRO-F03 | Résumé import | R1 | PRO-S04, PRO-S05 |
| PRO-F04 | Résumé builder and variants | R1 | PRO-S06, PRO-S07 |
| PRO-F05 | Visibility and audience controls | R1 | PRO-S08, PRO-S09 |
| PRO-F06 | Public profile page | R1 | PRO-S10, PRO-S11 |
| PRO-F07 | Open-to-work and work preferences | R1 | PRO-S12 |
| PRO-F08 | Recommendations and references | R3 | PRO-S13, PRO-S14 |
| PRO-F09 | Profile analytics | R3 | PRO-S15 |
| PRO-F10 | Multilingual profile | R5 | PRO-S10, PRO-S16 |
| SKL-F01 | Skill taxonomy | R1 | SKL-S01, SKL-S03, SKL-S08, SKL-S09 |
| SKL-F02 | Personal skill record | R1 | SKL-S01, SKL-S02 |
| SKL-F03 | Evidence ledger | R1 | SKL-S02 |
| SKL-F04 | Skill endorsement by qualified peers | R3 | SKL-S02, SKL-S05 |
| SKL-F05 | Skill freshness | R3 | SKL-S01, SKL-S02 |
| SKL-F06 | Role and skill requirement maps | R1 | SKL-S04, SKL-S06 |
| SKL-F07 | Skill demand insight | R4 | SKL-S07 |
| ASM-F01 | Question bank | R2 | ASM-S01, ASM-S02, ASM-S03 |
| ASM-F02 | Coding workspace | R2 | ASM-S04, ASM-S09 |
| ASM-F03 | Isolated code execution | R2 | ASM-S04, ASM-S23 |
| ASM-F04 | Practice library | R2 | ASM-S04, ASM-S05 |
| ASM-F05 | Assessment builder | R2 | ASM-S06, ASM-S07 |
| ASM-F06 | Assessment delivery | R2 | ASM-S08, ASM-S09, ASM-S20, ASM-S22 |
| ASM-F07 | Evaluation and grading | R2 | ASM-S07, ASM-S10, ASM-S11, ASM-S12 |
| ASM-F08 | Skill validation exams | R2 | ASM-S08, ASM-S10, ASM-S13 |
| ASM-F09 | Integrity and appeals | R2 | ASM-S14, ASM-S15 |
| ASM-F10 | System design and case exercises | R3 | ASM-S09, ASM-S12, ASM-S16 |
| ASM-F11 | Mock interviews | R3 | ASM-S17, ASM-S18 |
| ASM-F12 | Live technical interview room | R4 | ASM-S19 |
| ASM-F13 | Assessment history and analytics | R2 | ASM-S01, ASM-S20, ASM-S21 |
| CRD-F01 | Credential wallet | R1 | CRD-S01, CRD-S02, CRD-S03 |
| CRD-F02 | Credential issuing | R2 | CRD-S02, CRD-S04, CRD-S05, CRD-S06 |
| CRD-F03 | Public verification page | R2 | CRD-S07 |
| CRD-F04 | Employment and education verification | R1 | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 |
| CRD-F05 | Identity verification | R2 | CRD-S11, CRD-S14 |
| CRD-F06 | Revocation, correction and dispute | R2 | CRD-S06, CRD-S12, CRD-S13, CRD-S14 |
| CRD-F07 | Portable credentials | R4 | CRD-S02, CRD-S03 |
| LRN-F01 | Course catalogue and discovery | R2 | LRN-S01, LRN-S02, LRN-S03 |
| LRN-F02 | Course page and enrolment | R2 | LRN-S03, LRN-S04, LRN-S05 |
| LRN-F03 | Learning player | R2 | LRN-S06 |
| LRN-F04 | Quizzes and knowledge checks | R2 | LRN-S07 |
| LRN-F05 | Assignments and peer review | R2 | LRN-S08, LRN-S09, LRN-S21, LRN-S28 |
| LRN-F06 | Guided projects | R2 | LRN-S10, LRN-S21 |
| LRN-F07 | Learning paths and specializations | R2 | LRN-S01, LRN-S05, LRN-S11, LRN-S12 |
| LRN-F08 | Cohort learning | R3 | LRN-S13, LRN-S14 |
| LRN-F09 | Live sessions | R3 | LRN-S15, LRN-S16 |
| LRN-F10 | Course questions and notes | R2 | LRN-S06, LRN-S17, LRN-S18 |
| LRN-F11 | Course authoring studio | R2 | LRN-S19, LRN-S20, LRN-S21, LRN-S22, LRN-S23 |
| LRN-F12 | Course quality review and publishing | R2 | LRN-S19, LRN-S22, LRN-S24, LRN-S25 |
| LRN-F13 | Instructor profile and dashboard | R2 | LRN-S26, LRN-S27, LRN-S32 |
| LRN-F14 | Course reviews | R2 | LRN-S03, LRN-S29, LRN-S32 |
| LRN-F15 | Completion and certificates | R2 | LRN-S30 |
| LRN-F16 | Learning analytics | R2 | LRN-S05, LRN-S27, LRN-S31, LRN-S32 |
| LRN-F17 | Academic programmes and credit | R4 | LRN-S33, LRN-S34 |
| LRN-F18 | Learning-tool interoperability | R4 | LRN-S35, LRN-S36 |
| LRN-F19 | Review practice | R3 | LRN-S37 |
| LRN-F20 | Scholarships and financial aid | R3 | LRN-S38, LRN-S39 |
| SOC-F01 | Connections and follows | R3 | SOC-S01, SOC-S02 |
| SOC-F02 | Feed | R3 | SOC-S02, SOC-S03 |
| SOC-F03 | Post composer | R3 | SOC-S04, SOC-S05 |
| SOC-F04 | Reactions, comments and reposts | R3 | SOC-S03, SOC-S04, SOC-S05, SOC-S08 |
| SOC-F05 | Achievement publishing | R3 | SOC-S02, SOC-S05, SOC-S06 |
| SOC-F06 | Articles | R3 | SOC-S07, SOC-S08 |
| SOC-F07 | Newsletters | R4 | SOC-S08, SOC-S09, SOC-S10 |
| SOC-F08 | Topics, mentions and hashtags | R3 | SOC-S02, SOC-S04, SOC-S05, SOC-S11 |
| SOC-F09 | Organization updates and followers | R3 | SOC-S04, SOC-S12, SOC-S13 |
| SOC-F10 | Creator tools | R4 | SOC-S04, SOC-S07, SOC-S14 |
| SOC-F11 | Warm introductions | R4 | SOC-S01, SOC-S02, SOC-S15 |
| MSG-F01 | Direct conversations | R1 | MSG-S01, MSG-S02, MSG-S04 |
| MSG-F02 | Message requests and contact rules | R1 | MSG-S03, MSG-S04, MSG-S05 |
| MSG-F03 | Context threads | R1 | MSG-S01, MSG-S02, MSG-S06 |
| MSG-F04 | Group conversations | R3 | MSG-S02, MSG-S04, MSG-S06 |
| MSG-F05 | Message safety | R1 | MSG-S02, MSG-S07 |
| COM-F01 | Community creation and membership | R3 | COM-S01, COM-S02, COM-S03, COM-S09, COM-S10 |
| COM-F02 | Discussion spaces | R3 | COM-S03, COM-S04, COM-S05, COM-S06, COM-S09 |
| COM-F03 | Questions and accepted answers | R3 | COM-S04, COM-S05, COM-S06 |
| COM-F04 | Knowledge library | R3 | COM-S07 |
| COM-F05 | Community moderation | R3 | COM-S05, COM-S08 |
| COM-F06 | Alumni communities | R4 | COM-S09, COM-S10 |
| COM-F07 | Paid memberships | R5 | COM-S09, COM-S11 |
| EVT-F01 | Event creation and pages | R3 | EVT-S01, EVT-S02, EVT-S05, EVT-S06 |
| EVT-F02 | Registration and ticketing | R3 | EVT-S02, EVT-S03, EVT-S04, EVT-S05, EVT-S06 |
| EVT-F03 | Attendance and participation record | R3 | EVT-S04, EVT-S06, EVT-S07 |
| EVT-F04 | Webinars and workshops | R3 | EVT-S08 |
| EVT-F05 | Hackathons | R3 | EVT-S05, EVT-S09, EVT-S10, EVT-S11, EVT-S13 |
| EVT-F06 | Coding competitions | R3 | EVT-S05, EVT-S11, EVT-S12, EVT-S13 |
| EVT-F07 | Career fairs | R4 | EVT-S14, EVT-S15 |
| EVT-F08 | Leaderboards and recognition | R3 | EVT-S05, EVT-S13 |
| JOB-F01 | Job publishing | R1 | JOB-S12, JOB-S13, JOB-S14, JOB-S17 |
| JOB-F02 | Job search and filters | R1 | JOB-S01 |
| JOB-F03 | Job page and explained fit | R1 | JOB-S02 |
| JOB-F04 | Saved jobs and alerts | R1 | JOB-S01, JOB-S03 |
| JOB-F05 | Application | R1 | JOB-S04 |
| JOB-F06 | Application tracking | R1 | JOB-S05, JOB-S06 |
| JOB-F07 | Job recommendations | R2 | JOB-S07 |
| JOB-F08 | Employer reviews | R4 | JOB-S08, JOB-S09 |
| JOB-F09 | Pay insight | R4 | JOB-S10 |
| JOB-F10 | Job promotion | R2 | JOB-S01, JOB-S15 |
| JOB-F11 | Referrals | R4 | JOB-S02, JOB-S11, REC-S17 |
| JOB-F12 | External job distribution and import | R4 | JOB-S14, JOB-S16 |
| REC-F01 | Requisitions and approval | R4 | REC-S02 |
| REC-F02 | Hiring pipeline | R1 | REC-S01, REC-S03, REC-S04, REC-S20 |
| REC-F03 | Screening | R1 | JOB-S13, REC-S03, REC-S04, REC-S05 |
| REC-F04 | Candidate assessment | R2 | REC-S04, REC-S06 |
| REC-F05 | Interview scheduling | R1 | JOB-S06, REC-S07, REC-S08, REC-S09 |
| REC-F06 | Scorecards and hiring decision | R1 | REC-S09, REC-S10 |
| REC-F07 | Offers and acceptance | R1 | REC-S11, REC-S12 |
| REC-F08 | Candidate communication | R1 | REC-S01, REC-S04, REC-S13, REC-S17 |
| REC-F09 | Candidate search | R2 | REC-S14, REC-S16 |
| REC-F10 | Talent pools and outreach | R2 | REC-S15, REC-S16 |
| REC-F11 | Workflow configuration | R4 | REC-S17 |
| REC-F12 | Recruitment analytics | R2 | JOB-S06, REC-S18 |
| REC-F13 | Agency recruiting | R4 | REC-S19, REC-S20, REC-S22 |
| REC-F14 | Hire handover | R4 | REC-S21 |
| CAM-F01 | Internship marketplace | R2 | CAM-S01, CAM-S02, CAM-S03 |
| CAM-F02 | Internship agreement and tracking | R3 | CAM-S04, CAM-S05, CAM-S06, CAM-S07, CAM-S08, CAM-S15 |
| CAM-F03 | Internship completion and evaluation | R3 | CAM-S02, CAM-S04, CAM-S09 |
| CAM-F04 | Apprenticeships | R4 | CAM-S06, CAM-S08, CAM-S10 |
| CAM-F05 | Campus placement drives | R3 | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 |
| CAM-F06 | Student placement workspace | R3 | CAM-S15, CAM-S16, CAM-S17, CAM-S18 |
| CAM-F07 | Employer and campus relations | R4 | CAM-S19, CAM-S20, CAM-S27 |
| CAM-F08 | Placement reporting | R3 | CAM-S11, CAM-S21 |
| CAM-F09 | Graduate and trainee programmes | R4 | CAM-S04, CAM-S06, CAM-S09, CAM-S22, CAM-S23, CAM-S27 |
| CAM-F10 | School explorer | R4 | CAM-S24, CAM-S25, CAM-S26, CAM-S28 |
| FRL-F01 | Service profile and packages | R5 | FRL-S01, FRL-S02, FRL-S03, FRL-S17 |
| FRL-F02 | Project briefs | R5 | FRL-S04, FRL-S05, FRL-S06, FRL-S19 |
| FRL-F03 | Proposals and selection | R5 | FRL-S06, FRL-S07, FRL-S08, FRL-S17 |
| FRL-F04 | Contracts and milestones | R5 | FRL-S09, FRL-S10, FRL-S11, FRL-S12, FRL-S16, FRL-S19 |
| FRL-F05 | Protected payment | R5 | FRL-S10, FRL-S12, FRL-S13, FRL-S17 |
| FRL-F06 | Work disputes | R5 | FRL-S14, FRL-S15 |
| FRL-F07 | Two-way reviews | R5 | FRL-S02, FRL-S16 |
| FRL-F08 | Teams and agencies for services | R5 | FRL-S18 |
| VEN-F01 | Venture workspace | R5 | VEN-S01, VEN-S02, VEN-S03, VEN-S04 |
| VEN-F02 | Co-founder and early-team matching | R5 | VEN-S05, VEN-S06 |
| VEN-F03 | Programmes and incubators | R5 | VEN-S01, VEN-S07, VEN-S08 |
| VEN-F04 | Venture showcase | R5 | VEN-S09, VEN-S10 |
| PRJ-F01 | Projects | R1 | PRJ-S01, PRJ-S02, PRJ-S03 |
| PRJ-F02 | Portfolio site | R2 | PRJ-S01, PRJ-S04, PRJ-S05 |
| PRJ-F03 | Source and deployment links | R2 | PRJ-S02, PRJ-S03, PRJ-S06 |
| PRJ-F04 | Contribution confirmation | R1 | PRJ-S01, PRJ-S02, PRJ-S03, PRJ-S07 |
| PRJ-F05 | Team projects and milestones | R3 | PRJ-S08 |
| PRJ-F06 | Project review and feedback | R3 | PRJ-S03, PRJ-S09 |
| PRJ-F07 | Project opportunities | R4 | PRJ-S10, PRJ-S11, PRJ-S12 |
| CAR-F01 | Career goals | R1 | CAR-S01, CAR-S02 |
| CAR-F02 | Skill gap view | R2 | CAR-S03 |
| CAR-F03 | Career plan | R2 | CAR-S04 |
| CAR-F04 | Career path explorer | R3 | CAR-S05, CAR-S06, CAR-S13 |
| CAR-F05 | Readiness view | R2 | CAR-S07 |
| CAR-F06 | Interview preparation | R3 | CAR-S08, CAR-S09 |
| CAR-F07 | Offer comparison | R3 | CAR-S10 |
| CAR-F08 | Career assistant | R3 | CAR-S11 |
| CAR-F09 | Outcome check-ins | R3 | CAR-S12 |
| MNT-F01 | Mentor profile and onboarding | R3 | MNT-S01, MNT-S02, MNT-S10, MNT-S17 |
| MNT-F02 | Mentor discovery | R3 | MNT-S03, MNT-S04 |
| MNT-F03 | Availability and booking | R3 | MNT-S02, MNT-S05, MNT-S06, MNT-S07 |
| MNT-F04 | Sessions and notes | R3 | MNT-S07, MNT-S08, MNT-S09 |
| MNT-F05 | Mentorship programmes | R4 | MNT-S08, MNT-S12, MNT-S13, MNT-S14 |
| MNT-F06 | Group mentoring and office hours | R4 | MNT-S05, MNT-S08, MNT-S15, MNT-S16 |
| MNT-F07 | Feedback and safeguarding | R3 | MNT-S04, MNT-S07, MNT-S10, MNT-S11, MNT-S17 |
| ORG-F01 | Organization creation | R0 | ORG-S01, ORG-S02 |
| ORG-F02 | Members, invitations and roles | R0 | ORG-S03, ORG-S04, ORG-S05 |
| ORG-F03 | Units and workspaces | R4 | ORG-S06 |
| ORG-F04 | Organization settings and policies | R1 | ORG-S07 |
| ORG-F05 | Organization verification | R1 | ORG-S08, ORG-S09 |
| ORG-F06 | Organization page | R1 | ORG-S10, ORG-S11 |
| ORG-F07 | Institution administration | R3 | ORG-S12, ORG-S13, ORG-S14, ORG-S15 |
| ORG-F08 | Corporate learning | R4 | ORG-S16, ORG-S17, ORG-S18 |
| ORG-F09 | Workforce directory and skills | R4 | ORG-S14, ORG-S19, ORG-S20 |
| ORG-F10 | Internal mobility | R4 | ORG-S21, ORG-S22 |
| ORG-F11 | Organization analytics | R4 | ORG-S23 |
| PAY-F01 | Product and price catalogue | R2 | PAY-S01, PAY-S14 |
| PAY-F02 | Checkout and orders | R2 | PAY-S02, PAY-S03, PAY-S04 |
| PAY-F03 | Discounts, coupons and grants | R2 | PAY-S02, PAY-S12, PAY-S15 |
| PAY-F04 | Subscriptions and entitlements | R2 | PAY-S01, PAY-S06, PAY-S07 |
| PAY-F05 | Organization billing | R4 | PAY-S07, PAY-S08, PAY-S09, PAY-S19 |
| PAY-F06 | Seller accounts, commissions and payouts | R2 | PAY-S10, PAY-S11, PAY-S17 |
| PAY-F07 | Held funds and milestone release | R5 | PAY-S13, PAY-S16 |
| PAY-F08 | Refunds, disputes and chargebacks | R2 | PAY-S04, PAY-S05, PAY-S16 |
| PAY-F09 | Invoices and tax documents | R2 | PAY-S04, PAY-S08, PAY-S09, PAY-S19, PAY-S20 |
| PAY-F10 | Ledger, reconciliation and reporting | R2 | PAY-S18 |
| TRS-F01 | Reporting and blocking | R1 | TRS-S01, TRS-S02 |
| TRS-F02 | Moderation cases | R1 | TRS-S03, TRS-S04, TRS-S05, TRS-S07 |
| TRS-F03 | Appeals | R1 | TRS-S02, TRS-S03, TRS-S06 |
| TRS-F04 | Fraud and abuse detection | R1 | TRS-S04, TRS-S05, TRS-S08 |
| TRS-F05 | Support desk | R1 | TRS-S02, TRS-S09, TRS-S10, TRS-S11, TRS-S12, TRS-S13 |
| TRS-F06 | Staff access and audit log | R0 | TRS-S14, TRS-S15, TRS-S25 |
| TRS-F07 | Platform configuration | R0 | TRS-S14, TRS-S16, TRS-S17, TRS-S18 |
| TRS-F08 | User and organization administration | R1 | TRS-S12, TRS-S19, TRS-S20 |
| TRS-F09 | Platform health and business dashboard | R1 | PLT-S29, TRS-S21 |
| TRS-F10 | Privacy and legal operations | R1 | TRS-S22, TRS-S23, TRS-S24 |
| PLT-F01 | Notifications | R0 | PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 |
| PLT-F02 | Role-aware home | R1 | PLT-S03 |
| PLT-F03 | Search | R1 | PLT-S04, PLT-S05, PLT-S28 |
| PLT-F04 | Recommendations | R2 | PLT-S03, PLT-S06 |
| PLT-F05 | Command menu and quick actions | R2 | PLT-S07 |
| PLT-F06 | Files and media | R0 | PLT-S08, PLT-S09 |
| PLT-F07 | AI service | R2 | PLT-S10, PLT-S11, PLT-S12 |
| PLT-F08 | Offline and low-bandwidth use | R2 | PLT-S13, PLT-S22 |
| PLT-F09 | Analytics | R1 | PLT-S14 |
| PLT-F10 | Connections and developer platform | R4 | PLT-S15, PLT-S16, PLT-S17, PLT-S18 |
| PLT-F11 | Calendar, scheduling and live rooms | R1 | PLT-S15, PLT-S19, PLT-S20, PLT-S21 |
| PLT-F12 | Localization | R1 | PLT-S22, PLT-S23 |
| PLT-F13 | Help and guidance | R1 | PLT-S24, PLT-S25, TRS-S09 |
| PLT-F14 | Mobile apps | R4 | PLT-S26 |

<!-- /generated:features -->

## Decomposition boundary

The 405 count is the number of independently headed screen specifications in the nine canonical screen files. It does **not** assert that every nested modal, drawer, tab-specific view, confirmation, wizard step or contextual overlay has its own ID and flow. Those interfaces are described inside parent screen entries. The overlay census and IDs are a separate phase; no overlay count is claimed until that pass is complete.

## Canonical sources

[PRD](../01-product/PRD.md) · [Feature catalogue](../01-product/FEATURE_CATALOG.md) · [Access control](../02-architecture/ACCESS_CONTROL.md) · [Information architecture](INFORMATION_ARCHITECTURE.md) · [User journeys](../01-product/USER_JOURNEYS.md) · [BRD](../01-product/BRD.md)

## 1. Candidate screen discovery (not approved inventory)

Merged from `GREENFIELD_SCREEN_DISCOVERY_REGISTER.md` on 2026-12-29; the status lines below apply to this section only.

**Document ID:** DOC-SCREEN-DISC-002  
**Status:** OPEN — candidate screen discovery, not approved inventory  
**Owner:** Principal UX Architecture  
**Related:** [Current screen specifications](SCREEN_SPECIFICATIONS.md), the screen register above, [journey architecture](../01-product/ECOSYSTEM_JOURNEY_ARCHITECTURE.md)

### 1.1 Scope and method

Existing screen specifications are retained as source context, not treated as a ceiling or proof that every greenfield journey is covered. This section identifies candidate screen families implied by the newly proposed ecosystem journeys.

The identifiers use a temporary GSCR namespace. They are discovery IDs, not replacements for the canonical SCR namespace. They must be reconciled with the existing screen inventory before adoption. A candidate becomes canonical only when it has a stable purpose, distinct user task/state model, journey mapping, permission contract, screen specification, acceptance criteria and test scenarios.

Responsive layouts are variants of one screen unless the user task, navigation context, permissions or workflow is meaningfully different. Modal, drawer and sheet surfaces should be separate IDs only when they have independent lifecycle, state or navigation semantics.

### 1.2 Candidate screen families

| Candidate ID | Candidate screen / surface | Trigger and primary users | Journey links | Additional discovery questions |
|---|---|---|---|---|
| GSCR-001 | Public product / value explainer | Visitor, prospect | JRN-001 | What claims, evidence and pricing disclosures support informed choice? |
| GSCR-002 | Public search and discovery | Visitor, learner, candidate | JRN-001, JRN-012, JRN-024 | Which records are public, indexed, sponsored or hidden by region/eligibility? |
| GSCR-003 | Public credential verification | Verifier, employer, institution | JRN-020 | What can be disclosed without revealing private holder data? |
| GSCR-004 | Registration and identity setup | Prospect | JRN-002 | What is required now versus later; how to handle duplicate/recycled contacts? |
| GSCR-005 | Authentication and step-up | Account holder | JRN-002, JRN-005 | Passwordless, factor/device loss, suspicious login and accessibility? |
| GSCR-006 | Recovery and account re-entry | Locked-out or compromised person | JRN-002, JRN-008 | What proves ownership; how to prevent attacker-controlled recovery? |
| GSCR-007 | Onboarding and goal selection | New learner/professional | JRN-003, JRN-011 | Which steps are optional, resumable and useful without sensitive profiling? |
| GSCR-008 | Capability activation application | Instructor, mentor, expert, creator | JRN-004, JRN-036 | Criteria, review SLA, resubmission, rejection and appeal? |
| GSCR-009 | Personal home / task dashboard | Person | JRN-003–031 | How are recommendations separated from commitments and alerts? |
| GSCR-010 | Career goal and role explorer | Learner/professional | JRN-011, JRN-023 | Source/version of role requirements, confidence and alternatives? |
| GSCR-011 | Skill-gap and learning plan | Learner/professional | JRN-011 | How can a user challenge a gap inferred from incomplete evidence? |
| GSCR-012 | Learning discovery and comparison | Learner | JRN-012 | Provider rights, price, quality, prerequisites and accessibility? |
| GSCR-013 | Course / learning offering detail | Learner | JRN-012 | What constitutes completion and who issues the credential? |
| GSCR-014 | Learning player / offline resume | Learner | JRN-014, JRN-015 | Playback, notes, download rights, sync conflict and low bandwidth? |
| GSCR-015 | Assignment and feedback workspace | Learner, instructor, peer reviewer | JRN-016 | Blind review, late work, accommodation, AI feedback and appeal? |
| GSCR-016 | Project workspace and contribution view | Team member, reviewer | JRN-017 | Attribution, authorship dispute, rights and team exit? |
| GSCR-017 | Assessment rules and accommodation setup | Test taker, assessor | JRN-018 | Alternative formats, interruption, identity checks and consent? |
| GSCR-018 | Assessment attempt / practical environment | Test taker | JRN-018 | Save/resume, expiry, sandbox failure, autosave conflict and integrity signals? |
| GSCR-019 | Evaluation, rubric and appeal | Assessor, learner, appeal reviewer | JRN-016, JRN-018, JRN-019 | Reviewer conflict, double marking, grade correction and audit? |
| GSCR-020 | Evidence ledger and source detail | Person, permitted verifier | JRN-019, JRN-021, JRN-022 | Separate assertion, inference, assessed result and verified proof? |
| GSCR-021 | Evidence share preview and access grant | Person | JRN-006, JRN-020 | Who sees what, for what purpose, until when and how is access revoked? |
| GSCR-022 | Evidence dispute / correction / revocation | Person, issuer, reviewer | JRN-021 | Preserve source history while correcting derived displays and recipients? |
| GSCR-023 | Credential wallet and issuer view | Holder, issuer | JRN-019, JRN-020 | Status, expiry, signature, issuer authority and portability profile? |
| GSCR-024 | Portfolio builder / import review | Person | JRN-022 | Ownership, licenses, duplicates, external source and hidden metadata? |
| GSCR-025 | Opportunity listing and quality detail | Candidate | JRN-024 | Employer validation, pay range, accessibility, reporting and expiry? |
| GSCR-026 | Employer verification and representative authority | Employer, verification analyst | JRN-025, JRN-032 | Entity types, fraud flags, correction and restricted states? |
| GSCR-027 | Requisition/job creation and approval | Recruiter, hiring manager | JRN-026 | Required fields, pay transparency, policy and multi-party approval? |
| GSCR-028 | Candidate application workspace | Candidate | JRN-027 | Draft, submit, withdraw, consent, duplicate application and receipt? |
| GSCR-029 | Employer pipeline and evidence packet | Recruiter, hiring manager | JRN-027, JRN-028 | Data minimization, evidence expiry, search filters and audit? |
| GSCR-030 | Interview scheduling and interview handoff | Candidate, interviewer | JRN-028 | Accessibility, time-zone conflict, reschedule, outage and recording policy? |
| GSCR-031 | Interview scorecard / decision review | Interviewer, hiring manager | JRN-028, JRN-030 | Calibration, conflicts, human decision and appeal boundaries? |
| GSCR-032 | Offer and onboarding handoff | Candidate, employer | JRN-029 | Negotiation, documents, expiry and external HRIS handoff? |
| GSCR-033 | Organization setup / verification workspace | Owner, admin | JRN-025, JRN-032 | Legal entity hierarchy, domain proof, policy and billing authority? |
| GSCR-034 | Membership, roles and context switch | Owner, admin, member | JRN-005, JRN-033 | Delegation, temporary grants, leave, last owner and stale context? |
| GSCR-035 | Institution cohort / placement workspace | Placement officer, faculty | JRN-034 | Roster mismatch, student notice, legal basis and data export? |
| GSCR-036 | Workforce skills and internal mobility | Employee, manager, L&D admin | JRN-035 | Employee control, manager visibility and career privacy? |
| GSCR-037 | Expert content / service workspace | Instructor, mentor, reviewer | JRN-013, JRN-036, JRN-037 | Qualifications, rights, cancellations, quality and payout? |
| GSCR-038 | Commerce plan, quote and order | Buyer, billing admin | JRN-040, JRN-041 | Price version, tax, renewal, cancellation and entitlement timing? |
| GSCR-039 | Payment / refund / payout status | Buyer, seller, finance | JRN-041, JRN-042 | Pending, partial refund, chargeback, hold and reconciliation exception? |
| GSCR-040 | Trust report intake and safety controls | Reporter, subject | JRN-044, JRN-045 | Anonymous reports, blocking, urgency and reporter protection? |
| GSCR-041 | Trust case / appeal workbench | Moderator, investigator, appeal reviewer | JRN-044–046 | Separation of duties, evidence integrity, reason and remedy? |
| GSCR-042 | Support centre and case detail | Any user, support | JRN-007, JRN-008, JRN-043, JRN-046 | What is safe to disclose and how to request human support? |
| GSCR-043 | Data rights request centre | Person, privacy operations | JRN-007, JRN-009 | Export format, deletion hold, processor propagation and proof? |
| GSCR-044 | Integration and developer portal | Partner, developer | JRN-039, JRN-048 | App scopes, sandbox, key rotation, webhook replay, outage and exit? |
| GSCR-045 | Analytics and experiment workspace | Analyst, administrator | JRN-049 | Small-cell privacy, permission, metric definition and stop rules? |
| GSCR-046 | Platform operations / incident workspace | On-call, platform admin | JRN-047, JRN-050 | Degraded mode, incident comms, approvals, restore and postmortem? |

### 1.3 Global overlay and transient-surface discovery

Inventory the following interactions across applicable screens. This is not a count of overlays in the existing product.

- Confirmation dialogs for delete, revoke, submit, publish, withdraw, close, cancel, refund and payout.
- Consent and purpose sheets, including recipient/audience previews.
- Context-switch warning, organization selection and stale-grant denial.
- Step-up authentication, recovery challenge and suspicious-session notices.
- File import, upload, virus scan, processing and mapping review.
- Search/filter panels, saved searches and explainability popovers.
- Schedule picker, time-zone and accessibility accommodation dialogs.
- Rubric review, reviewer conflict declaration and appeal intake.
- Payment authentication, order review, failed/pending payment and refund status.
- Report intake, block/mute controls, evidence attachment and case status.
- AI source panel, uncertainty explanation, correction and opt-out controls.
- Integration scope consent, key display-once, webhook retry and provider outage banners.
- Toasts, inline field errors, banners, empty states, skeleton/loading, offline and notification centre.

For each overlay specify focus handling/restoration, Escape/outside-click behavior, keyboard navigation, announcements, responsive treatment, destructive-action confirmation and state after dismissal.

### 1.4 Cross-screen state matrix

| State family | Minimum questions |
|---|---|
| Initial/loading | Is skeleton, progress or delayed-result explanation needed? |
| Empty | Is the reason first use, no access, no data, no result or expired? |
| Partial | Which sections are available and which provider failed? |
| Success | What persisted, where can it be found and what happens next? |
| Validation error | Which field, rule, corrective action and focus target? |
| System error | Is retry safe; was the action committed? |
| Offline/degraded | Can a draft be preserved and resumed? |
| Unauthorized | Does refusal avoid leaking record existence? |
| Consent denied/withdrawn | What is blocked, what remains available and how to change later? |
| Entitlement limit | What limit applies and what non-paid alternative exists? |
| Moderated/restricted | What was limited, why, duration and appeal route? |
| Expired/revoked | Is historical evidence preserved and non-current? |
| Conflict/stale | How are competing versions shown and resolved safely? |
| Recovery | Can the user retry, resume, cancel, export or contact support? |
| Terminal | Is the end state clear and are remaining actions defined? |

### 1.5 Screen acceptance gate

A screen is SPECIFIED only when all applicable fields in [Experience Navigation and Context](INFORMATION_ARCHITECTURE.md#16-experience-navigation-and-context-architecture-proposed) are complete and it is traceable to canonical journeys, actor/context/permission/purpose, requirement and business-rule IDs, data owner and external dependencies, per-control action IDs, acceptance criteria and tests, accessibility/localization evidence, and failure/denied/pending/recovery/terminal states.

This section does not assert that all candidate surfaces are necessary, that the count is final, or that the existing screen corpus covers these journeys. Discovery and owner scope review determine the canonical inventory.

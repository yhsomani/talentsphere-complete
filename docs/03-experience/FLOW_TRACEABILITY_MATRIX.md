# TalentSphere — UX Flow Traceability Matrix

**Status:** Generated documentation crosswalk · DRAFT, not a requirements approval. This line and the authority line below cover sections 1–6; section 7 is maintained by hand and carries its own status.  
**Authority:** [Requirements Traceability](../05-project-management/REQUIREMENTS_TRACEABILITY.md) owns objectives, stakeholder requirements, functional requirement ranges, acceptance criteria/tests, entities, operations, integrations and tasks. [Screen Inventory](SCREEN_INVENTORY.md) owns the screen-to-feature index. [User Journeys](../01-product/USER_JOURNEYS.md) and [BRD](../01-product/BRD.md) own journey/process narrative. This file adds the flow-diagram relationship without copying their content.

## 1. Coverage counts

| Relation | Count / basis |
|---|---:|
| Screen IDs mapped to canonical screen specifications | 405 |
| Feature IDs with screen mapping | 214 of 214 |
| Feature IDs with no direct first-class screen mapping | 0 |
| Journey IDs mapped to features | 27 |
| Screen-level flow drafts | 405 expected / 405 generated across nine domain files |
| Journey flow drafts | 27 |
| Cross-role business-process flow drafts | 13 |
| State diagram blocks indexed from feature specifications | 132 plus 4 shared FRD diagrams |

No row implies the screen is approved for a release or that the flow has passed quality review.

## 2. Feature → screen → individual flow

The screen IDs below are explicitly linked from each screen specification's `Features` row. Flow file is chosen from the screen's domain group; the individual diagram heading uses `FLOW-<SCREEN-ID>`.

| Feature ID | Feature | Release | Screen IDs | Individual flow location |
|---|---|---|---|---|
| IDN-F01 | Registration and age gate | R0 | IDN-S01, IDN-S02 | [identity-profile](../features/identity-profile/FLOWS.md) |
| IDN-F02 | Sign-in and sessions | R0 | IDN-S03, IDN-S04, IDN-S07, IDN-S24 | [identity-profile](../features/identity-profile/FLOWS.md) |
| IDN-F03 | Account security | R0 | IDN-S04, IDN-S06, IDN-S07, IDN-S08 | [identity-profile](../features/identity-profile/FLOWS.md) |
| IDN-F04 | Account recovery | R0 | IDN-S05 | [identity-profile](../features/identity-profile/FLOWS.md) |
| IDN-F05 | Capabilities and context switching | R0 | IDN-S09 | [identity-profile](../features/identity-profile/FLOWS.md) |
| IDN-F06 | Permission and delegation service | R0 | IDN-S10, IDN-S11, IDN-S12, IDN-S13 | [identity-profile](../features/identity-profile/FLOWS.md) |
| IDN-F07 | Consent and preference centre | R0 | IDN-S14 | [identity-profile](../features/identity-profile/FLOWS.md) |
| IDN-F08 | Data export, correction and account deletion | R0 | IDN-S15, IDN-S16, IDN-S24 | [identity-profile](../features/identity-profile/FLOWS.md) |
| IDN-F09 | Guardian-linked accounts | R3 | IDN-S17, IDN-S18, IDN-S19, IDN-S20 | [identity-profile](../features/identity-profile/FLOWS.md) |
| IDN-F10 | Enterprise sign-in and provisioning | R4 | IDN-S21, IDN-S22, IDN-S23 | [identity-profile](../features/identity-profile/FLOWS.md) |
| PRO-F01 | Guided onboarding | R1 | PRO-S01 | [identity-profile](../features/identity-profile/FLOWS.md) |
| PRO-F02 | Profile core and sections | R1 | PRO-S02, PRO-S03 | [identity-profile](../features/identity-profile/FLOWS.md) |
| PRO-F03 | Résumé import | R1 | PRO-S04, PRO-S05 | [identity-profile](../features/identity-profile/FLOWS.md) |
| PRO-F04 | Résumé builder and variants | R1 | PRO-S06, PRO-S07 | [identity-profile](../features/identity-profile/FLOWS.md) |
| PRO-F05 | Visibility and audience controls | R1 | PRO-S08, PRO-S09 | [identity-profile](../features/identity-profile/FLOWS.md) |
| PRO-F06 | Public profile page | R1 | PRO-S10, PRO-S11 | [identity-profile](../features/identity-profile/FLOWS.md) |
| PRO-F07 | Open-to-work and work preferences | R1 | PRO-S12 | [identity-profile](../features/identity-profile/FLOWS.md) |
| PRO-F08 | Recommendations and references | R3 | PRO-S13, PRO-S14 | [identity-profile](../features/identity-profile/FLOWS.md) |
| PRO-F09 | Profile analytics | R3 | PRO-S15 | [identity-profile](../features/identity-profile/FLOWS.md) |
| PRO-F10 | Multilingual profile | R5 | PRO-S10, PRO-S16 | [identity-profile](../features/identity-profile/FLOWS.md) |
| SKL-F01 | Skill taxonomy | R1 | SKL-S01, SKL-S03, SKL-S08, SKL-S09 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| SKL-F02 | Personal skill record | R1 | SKL-S01, SKL-S02 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| SKL-F03 | Evidence ledger | R1 | SKL-S02 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| SKL-F04 | Skill endorsement by qualified peers | R3 | SKL-S02, SKL-S05 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| SKL-F05 | Skill freshness | R3 | SKL-S01, SKL-S02 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| SKL-F06 | Role and skill requirement maps | R1 | SKL-S04, SKL-S06 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| SKL-F07 | Skill demand insight | R4 | SKL-S07 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F01 | Question bank | R2 | ASM-S01, ASM-S02, ASM-S03 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F02 | Coding workspace | R2 | ASM-S04, ASM-S09 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F03 | Isolated code execution | R2 | ASM-S04, ASM-S23 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F04 | Practice library | R2 | ASM-S04, ASM-S05 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F05 | Assessment builder | R2 | ASM-S06, ASM-S07 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F06 | Assessment delivery | R2 | ASM-S08, ASM-S09, ASM-S20, ASM-S22 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F07 | Evaluation and grading | R2 | ASM-S07, ASM-S10, ASM-S11, ASM-S12 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F08 | Skill validation exams | R2 | ASM-S08, ASM-S10, ASM-S13 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F09 | Integrity and appeals | R2 | ASM-S14, ASM-S15 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F10 | System design and case exercises | R3 | ASM-S09, ASM-S12, ASM-S16 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F11 | Mock interviews | R3 | ASM-S17, ASM-S18 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F12 | Live technical interview room | R4 | ASM-S19 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| ASM-F13 | Assessment history and analytics | R2 | ASM-S01, ASM-S20, ASM-S21 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| CRD-F01 | Credential wallet | R1 | CRD-S01, CRD-S02, CRD-S03 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| CRD-F02 | Credential issuing | R2 | CRD-S02, CRD-S04, CRD-S05, CRD-S06 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| CRD-F03 | Public verification page | R2 | CRD-S07 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| CRD-F04 | Employment and education verification | R1 | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| CRD-F05 | Identity verification | R2 | CRD-S11, CRD-S14 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| CRD-F06 | Revocation, correction and dispute | R2 | CRD-S06, CRD-S12, CRD-S13, CRD-S14 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| CRD-F07 | Portable credentials | R4 | CRD-S02, CRD-S03 | [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| LRN-F01 | Course catalogue and discovery | R2 | LRN-S01, LRN-S02, LRN-S03 | [learning](../features/learning/FLOWS.md) |
| LRN-F02 | Course page and enrolment | R2 | LRN-S03, LRN-S04, LRN-S05 | [learning](../features/learning/FLOWS.md) |
| LRN-F03 | Learning player | R2 | LRN-S06 | [learning](../features/learning/FLOWS.md) |
| LRN-F04 | Quizzes and knowledge checks | R2 | LRN-S07 | [learning](../features/learning/FLOWS.md) |
| LRN-F05 | Assignments and peer review | R2 | LRN-S08, LRN-S09, LRN-S21, LRN-S28 | [learning](../features/learning/FLOWS.md) |
| LRN-F06 | Guided projects | R2 | LRN-S10, LRN-S21 | [learning](../features/learning/FLOWS.md) |
| LRN-F07 | Learning paths and specializations | R2 | LRN-S01, LRN-S05, LRN-S11, LRN-S12 | [learning](../features/learning/FLOWS.md) |
| LRN-F08 | Cohort learning | R3 | LRN-S13, LRN-S14 | [learning](../features/learning/FLOWS.md) |
| LRN-F09 | Live sessions | R3 | LRN-S15, LRN-S16 | [learning](../features/learning/FLOWS.md) |
| LRN-F10 | Course questions and notes | R2 | LRN-S06, LRN-S17, LRN-S18 | [learning](../features/learning/FLOWS.md) |
| LRN-F11 | Course authoring studio | R2 | LRN-S19, LRN-S20, LRN-S21, LRN-S22, LRN-S23 | [learning](../features/learning/FLOWS.md) |
| LRN-F12 | Course quality review and publishing | R2 | LRN-S19, LRN-S22, LRN-S24, LRN-S25 | [learning](../features/learning/FLOWS.md) |
| LRN-F13 | Instructor profile and dashboard | R2 | LRN-S27, LRN-S32, LRN-S26 | [learning](../features/learning/FLOWS.md) |
| LRN-F14 | Course reviews | R2 | LRN-S03, LRN-S29, LRN-S32 | [learning](../features/learning/FLOWS.md) |
| LRN-F15 | Completion and certificates | R2 | LRN-S30 | [learning](../features/learning/FLOWS.md) |
| LRN-F16 | Learning analytics | R2 | LRN-S05, LRN-S31, LRN-S27, LRN-S32 | [learning](../features/learning/FLOWS.md) |
| LRN-F17 | Academic programmes and credit | R4 | LRN-S34, LRN-S33 | [learning](../features/learning/FLOWS.md) |
| LRN-F18 | Learning-tool interoperability | R4 | LRN-S35, LRN-S36 | [learning](../features/learning/FLOWS.md) |
| LRN-F19 | Review practice | R3 | LRN-S37 | [learning](../features/learning/FLOWS.md) |
| LRN-F20 | Scholarships and financial aid | R3 | LRN-S38, LRN-S39 | [learning](../features/learning/FLOWS.md) |
| SOC-F01 | Connections and follows | R3 | SOC-S01, SOC-S02 | [social-community-events](../features/social-community-events/FLOWS.md) |
| SOC-F02 | Feed | R3 | SOC-S02, SOC-S03 | [social-community-events](../features/social-community-events/FLOWS.md) |
| SOC-F03 | Post composer | R3 | SOC-S04, SOC-S05 | [social-community-events](../features/social-community-events/FLOWS.md) |
| SOC-F04 | Reactions, comments and reposts | R3 | SOC-S03, SOC-S04, SOC-S05, SOC-S08 | [social-community-events](../features/social-community-events/FLOWS.md) |
| SOC-F05 | Achievement publishing | R3 | SOC-S02, SOC-S05, SOC-S06 | [social-community-events](../features/social-community-events/FLOWS.md) |
| SOC-F06 | Articles | R3 | SOC-S07, SOC-S08 | [social-community-events](../features/social-community-events/FLOWS.md) |
| SOC-F07 | Newsletters | R4 | SOC-S08, SOC-S09, SOC-S10 | [social-community-events](../features/social-community-events/FLOWS.md) |
| SOC-F08 | Topics, mentions and hashtags | R3 | SOC-S02, SOC-S04, SOC-S05, SOC-S11 | [social-community-events](../features/social-community-events/FLOWS.md) |
| SOC-F09 | Organization updates and followers | R3 | SOC-S04, SOC-S12, SOC-S13 | [social-community-events](../features/social-community-events/FLOWS.md) |
| SOC-F10 | Creator tools | R4 | SOC-S04, SOC-S07, SOC-S14 | [social-community-events](../features/social-community-events/FLOWS.md) |
| SOC-F11 | Warm introductions | R4 | SOC-S01, SOC-S02, SOC-S15 | [social-community-events](../features/social-community-events/FLOWS.md) |
| MSG-F01 | Direct conversations | R1 | MSG-S01, MSG-S02, MSG-S04 | [social-community-events](../features/social-community-events/FLOWS.md) |
| MSG-F02 | Message requests and contact rules | R1 | MSG-S03, MSG-S04, MSG-S05 | [social-community-events](../features/social-community-events/FLOWS.md) |
| MSG-F03 | Context threads | R1 | MSG-S01, MSG-S02, MSG-S06 | [social-community-events](../features/social-community-events/FLOWS.md) |
| MSG-F04 | Group conversations | R3 | MSG-S02, MSG-S04, MSG-S06 | [social-community-events](../features/social-community-events/FLOWS.md) |
| MSG-F05 | Message safety | R1 | MSG-S02, MSG-S07 | [social-community-events](../features/social-community-events/FLOWS.md) |
| COM-F01 | Community creation and membership | R3 | COM-S01, COM-S02, COM-S03, COM-S09, COM-S10 | [social-community-events](../features/social-community-events/FLOWS.md) |
| COM-F02 | Discussion spaces | R3 | COM-S03, COM-S04, COM-S05, COM-S06, COM-S09 | [social-community-events](../features/social-community-events/FLOWS.md) |
| COM-F03 | Questions and accepted answers | R3 | COM-S04, COM-S05, COM-S06 | [social-community-events](../features/social-community-events/FLOWS.md) |
| COM-F04 | Knowledge library | R3 | COM-S07 | [social-community-events](../features/social-community-events/FLOWS.md) |
| COM-F05 | Community moderation | R3 | COM-S05, COM-S08 | [social-community-events](../features/social-community-events/FLOWS.md) |
| COM-F06 | Alumni communities | R4 | COM-S09, COM-S10 | [social-community-events](../features/social-community-events/FLOWS.md) |
| COM-F07 | Paid memberships | R5 | COM-S09, COM-S11 | [social-community-events](../features/social-community-events/FLOWS.md) |
| EVT-F01 | Event creation and pages | R3 | EVT-S01, EVT-S02, EVT-S05, EVT-S06 | [social-community-events](../features/social-community-events/FLOWS.md) |
| EVT-F02 | Registration and ticketing | R3 | EVT-S02, EVT-S03, EVT-S04, EVT-S05, EVT-S06 | [social-community-events](../features/social-community-events/FLOWS.md) |
| EVT-F03 | Attendance and participation record | R3 | EVT-S04, EVT-S06, EVT-S07 | [social-community-events](../features/social-community-events/FLOWS.md) |
| EVT-F04 | Webinars and workshops | R3 | EVT-S08 | [social-community-events](../features/social-community-events/FLOWS.md) |
| EVT-F05 | Hackathons | R3 | EVT-S05, EVT-S09, EVT-S10, EVT-S11, EVT-S13 | [social-community-events](../features/social-community-events/FLOWS.md) |
| EVT-F06 | Coding competitions | R3 | EVT-S05, EVT-S11, EVT-S12, EVT-S13 | [social-community-events](../features/social-community-events/FLOWS.md) |
| EVT-F07 | Career fairs | R4 | EVT-S14, EVT-S15 | [social-community-events](../features/social-community-events/FLOWS.md) |
| EVT-F08 | Leaderboards and recognition | R3 | EVT-S05, EVT-S13 | [social-community-events](../features/social-community-events/FLOWS.md) |
| JOB-F01 | Job publishing | R1 | JOB-S12, JOB-S13, JOB-S14, JOB-S17 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| JOB-F02 | Job search and filters | R1 | JOB-S01 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| JOB-F03 | Job page and explained fit | R1 | JOB-S02 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| JOB-F04 | Saved jobs and alerts | R1 | JOB-S01, JOB-S03 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| JOB-F05 | Application | R1 | JOB-S04 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| JOB-F06 | Application tracking | R1 | JOB-S05, JOB-S06 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| JOB-F07 | Job recommendations | R2 | JOB-S07 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| JOB-F08 | Employer reviews | R4 | JOB-S08, JOB-S09 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| JOB-F09 | Pay insight | R4 | JOB-S10 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| JOB-F10 | Job promotion | R2 | JOB-S01, JOB-S15 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| JOB-F11 | Referrals | R4 | JOB-S02, JOB-S11 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| JOB-F12 | External job distribution and import | R4 | JOB-S14, JOB-S16 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F01 | Requisitions and approval | R4 | REC-S02 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F02 | Hiring pipeline | R1 | REC-S01, REC-S03, REC-S04, REC-S20 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F03 | Screening | R1 | JOB-S13, REC-S03, REC-S04, REC-S05 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F04 | Candidate assessment | R2 | REC-S04, REC-S06 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F05 | Interview scheduling | R1 | JOB-S06, REC-S07, REC-S08, REC-S09 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F06 | Scorecards and hiring decision | R1 | REC-S09, REC-S10 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F07 | Offers and acceptance | R1 | REC-S11, REC-S12 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F08 | Candidate communication | R1 | REC-S01, REC-S04, REC-S13, REC-S17 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F09 | Candidate search | R2 | REC-S14, REC-S16 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F10 | Talent pools and outreach | R2 | REC-S15, REC-S16 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F11 | Workflow configuration | R4 | REC-S17 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F12 | Recruitment analytics | R2 | JOB-S06, REC-S18 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F13 | Agency recruiting | R4 | REC-S19, REC-S20 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| REC-F14 | Hire handover | R4 | REC-S21 | [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| CAM-F01 | Internship marketplace | R2 | CAM-S01, CAM-S02, CAM-S03 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| CAM-F02 | Internship agreement and tracking | R3 | CAM-S04, CAM-S05, CAM-S06, CAM-S07, CAM-S08, CAM-S15 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| CAM-F03 | Internship completion and evaluation | R3 | CAM-S02, CAM-S04, CAM-S09 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| CAM-F04 | Apprenticeships | R4 | CAM-S06, CAM-S08, CAM-S10 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| CAM-F05 | Campus placement drives | R3 | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| CAM-F06 | Student placement workspace | R3 | CAM-S15, CAM-S16, CAM-S17, CAM-S18 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| CAM-F07 | Employer and campus relations | R4 | CAM-S19, CAM-S20, CAM-S27 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| CAM-F08 | Placement reporting | R3 | CAM-S11, CAM-S21 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| CAM-F09 | Graduate and trainee programmes | R4 | CAM-S04, CAM-S06, CAM-S09, CAM-S22, CAM-S23, CAM-S27 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| CAM-F10 | School explorer | R4 | CAM-S24, CAM-S25, CAM-S26, CAM-S28 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| FRL-F01 | Service profile and packages | R5 | FRL-S01, FRL-S02, FRL-S03, FRL-S17 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| FRL-F02 | Project briefs | R5 | FRL-S04, FRL-S05, FRL-S06, FRL-S19 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| FRL-F03 | Proposals and selection | R5 | FRL-S06, FRL-S07, FRL-S08, FRL-S17 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| FRL-F04 | Contracts and milestones | R5 | FRL-S09, FRL-S10, FRL-S11, FRL-S12, FRL-S16, FRL-S19 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| FRL-F05 | Protected payment | R5 | FRL-S10, FRL-S12, FRL-S13, FRL-S17 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| FRL-F06 | Work disputes | R5 | FRL-S14, FRL-S15 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| FRL-F07 | Two-way reviews | R5 | FRL-S02, FRL-S16 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| FRL-F08 | Teams and agencies for services | R5 | FRL-S18 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| VEN-F01 | Venture workspace | R5 | VEN-S01, VEN-S02, VEN-S03, VEN-S04 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| VEN-F02 | Co-founder and early-team matching | R5 | VEN-S05, VEN-S06 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| VEN-F03 | Programmes and incubators | R5 | VEN-S01, VEN-S07, VEN-S08 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| VEN-F04 | Venture showcase | R5 | VEN-S09, VEN-S10 | [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md) |
| PRJ-F01 | Projects | R1 | PRJ-S01, PRJ-S02, PRJ-S03 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| PRJ-F02 | Portfolio site | R2 | PRJ-S01, PRJ-S04, PRJ-S05 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| PRJ-F03 | Source and deployment links | R2 | PRJ-S02, PRJ-S03, PRJ-S06 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| PRJ-F04 | Contribution confirmation | R1 | PRJ-S01, PRJ-S02, PRJ-S03, PRJ-S07 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| PRJ-F05 | Team projects and milestones | R3 | PRJ-S08 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| PRJ-F06 | Project review and feedback | R3 | PRJ-S03, PRJ-S09 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| PRJ-F07 | Project opportunities | R4 | PRJ-S10, PRJ-S11, PRJ-S12 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| CAR-F01 | Career goals | R1 | CAR-S01, CAR-S02 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| CAR-F02 | Skill gap view | R2 | CAR-S03 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| CAR-F03 | Career plan | R2 | CAR-S04 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| CAR-F04 | Career path explorer | R3 | CAR-S05, CAR-S06 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| CAR-F05 | Readiness view | R2 | CAR-S07 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| CAR-F06 | Interview preparation | R3 | CAR-S08, CAR-S09 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| CAR-F07 | Offer comparison | R3 | CAR-S10 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| CAR-F08 | Career assistant | R3 | CAR-S11 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| CAR-F09 | Outcome check-ins | R3 | CAR-S12 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| MNT-F01 | Mentor profile and onboarding | R3 | MNT-S01, MNT-S02, MNT-S10, MNT-S17 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| MNT-F02 | Mentor discovery | R3 | MNT-S03, MNT-S04 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| MNT-F03 | Availability and booking | R3 | MNT-S02, MNT-S05, MNT-S06, MNT-S07 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| MNT-F04 | Sessions and notes | R3 | MNT-S07, MNT-S08, MNT-S09 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| MNT-F05 | Mentorship programmes | R4 | MNT-S08, MNT-S12, MNT-S13, MNT-S14 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| MNT-F06 | Group mentoring and office hours | R4 | MNT-S05, MNT-S08, MNT-S15, MNT-S16 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| MNT-F07 | Feedback and safeguarding | R3 | MNT-S04, MNT-S07, MNT-S10, MNT-S11, MNT-S17 | [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| ORG-F01 | Organization creation | R0 | ORG-S01, ORG-S02 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| ORG-F02 | Members, invitations and roles | R0 | ORG-S03, ORG-S04, ORG-S05 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| ORG-F03 | Units and workspaces | R4 | ORG-S06 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| ORG-F04 | Organization settings and policies | R1 | ORG-S07 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| ORG-F05 | Organization verification | R1 | ORG-S08, ORG-S09 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| ORG-F06 | Organization page | R1 | ORG-S10, ORG-S11 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| ORG-F07 | Institution administration | R3 | ORG-S12, ORG-S13, ORG-S14, ORG-S15 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| ORG-F08 | Corporate learning | R4 | ORG-S16, ORG-S17, ORG-S18 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| ORG-F09 | Workforce directory and skills | R4 | ORG-S14, ORG-S19, ORG-S20 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| ORG-F10 | Internal mobility | R4 | ORG-S21, ORG-S22 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| ORG-F11 | Organization analytics | R4 | ORG-S23 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| PAY-F01 | Product and price catalogue | R2 | PAY-S01, PAY-S14 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| PAY-F02 | Checkout and orders | R2 | PAY-S02, PAY-S03, PAY-S04 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| PAY-F03 | Discounts, coupons and grants | R2 | PAY-S02, PAY-S12, PAY-S15 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| PAY-F04 | Subscriptions and entitlements | R2 | PAY-S01, PAY-S06, PAY-S07 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| PAY-F05 | Organization billing | R4 | PAY-S07, PAY-S08, PAY-S09, PAY-S19 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| PAY-F06 | Seller accounts, commissions and payouts | R2 | PAY-S10, PAY-S11, PAY-S17 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| PAY-F07 | Held funds and milestone release | R5 | PAY-S13, PAY-S16 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| PAY-F08 | Refunds, disputes and chargebacks | R2 | PAY-S04, PAY-S05, PAY-S16 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| PAY-F09 | Invoices and tax documents | R2 | PAY-S04, PAY-S08, PAY-S09, PAY-S19 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| PAY-F10 | Ledger, reconciliation and reporting | R2 | PAY-S18 | [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| TRS-F01 | Reporting and blocking | R1 | TRS-S01, TRS-S02 | [trust-platform](../features/trust-platform/FLOWS.md) |
| TRS-F02 | Moderation cases | R1 | TRS-S03, TRS-S04, TRS-S05, TRS-S07 | [trust-platform](../features/trust-platform/FLOWS.md) |
| TRS-F03 | Appeals | R1 | TRS-S02, TRS-S03, TRS-S06 | [trust-platform](../features/trust-platform/FLOWS.md) |
| TRS-F04 | Fraud and abuse detection | R1 | TRS-S04, TRS-S05, TRS-S08 | [trust-platform](../features/trust-platform/FLOWS.md) |
| TRS-F05 | Support desk | R1 | TRS-S02, TRS-S09, TRS-S10, TRS-S11, TRS-S12, TRS-S13 | [trust-platform](../features/trust-platform/FLOWS.md) |
| TRS-F06 | Staff access and audit log | R0 | TRS-S14, TRS-S15, TRS-S25 | [trust-platform](../features/trust-platform/FLOWS.md) |
| TRS-F07 | Platform configuration | R0 | TRS-S14, TRS-S16, TRS-S17, TRS-S18 | [trust-platform](../features/trust-platform/FLOWS.md) |
| TRS-F08 | User and organization administration | R1 | TRS-S12, TRS-S19, TRS-S20 | [trust-platform](../features/trust-platform/FLOWS.md) |
| TRS-F09 | Platform health and business dashboard | R1 | TRS-S21, PLT-S29 | [trust-platform](../features/trust-platform/FLOWS.md) |
| TRS-F10 | Privacy and legal operations | R1 | TRS-S22, TRS-S23, TRS-S24 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F01 | Notifications | R0 | PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F02 | Role-aware home | R1 | PLT-S03 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F03 | Search | R1 | PLT-S04, PLT-S05, PLT-S28 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F04 | Recommendations | R2 | PLT-S03, PLT-S06 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F05 | Command menu and quick actions | R2 | PLT-S07 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F06 | Files and media | R0 | PLT-S08, PLT-S09 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F07 | AI service | R2 | PLT-S10, PLT-S11, PLT-S12 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F08 | Offline and low-bandwidth use | R2 | PLT-S13, PLT-S22 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F09 | Analytics | R1 | PLT-S14 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F10 | Connections and developer platform | R4 | PLT-S15, PLT-S16, PLT-S17, PLT-S18 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F11 | Calendar, scheduling and live rooms | R1 | PLT-S15, PLT-S19, PLT-S20, PLT-S21 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F12 | Localization | R1 | PLT-S22, PLT-S23 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F13 | Help and guidance | R1 | TRS-S09, PLT-S24, PLT-S25 | [trust-platform](../features/trust-platform/FLOWS.md) |
| PLT-F14 | Mobile apps | R4 | PLT-S26 | [trust-platform](../features/trust-platform/FLOWS.md) |

## 3. Journey → feature → screen → flow

Journey source step tables explicitly name the feature IDs. Screen IDs are the union of canonical screen specs that list those feature IDs; they are associations to inspect, not a claim that every linked screen participates in every instance of that journey.

| Journey | Features used | Associated screen IDs | Flow diagram |
|---|---|---|---|
| UJ-01 — School student explores | IDN-F01, IDN-F09, PLT-F01, CAM-F10, CAR-F04, SKL-F06, LRN-F03, ASM-F04, PLT-F08, CAR-F01 | IDN-S01, IDN-S02, IDN-S17, IDN-S18, IDN-S19, IDN-S20, PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29, CAM-S24, CAM-S25, CAM-S26, CAM-S28, CAR-S05, CAR-S06, SKL-S04, SKL-S06, LRN-S06, ASM-S04, ASM-S05, PLT-S13, PLT-S22, CAR-S01, CAR-S02 | [Journey diagram](flows/role-based-journeys.md#uj-01--school-student-explores); [identity-profile](../features/identity-profile/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md), [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [learning](../features/learning/FLOWS.md) |
| UJ-02 — Student: campus to first job | ORG-F07, ORG-F02, PRO-F03, PRO-F02, PRO-F04, CAM-F06, IDN-F07, CAM-F05, ASM-F04, ASM-F13, ASM-F06, REC-F04, REC-F05, PLT-F11, JOB-F06, REC-F07, CRD-F04, CAR-F09 | ORG-S12, ORG-S13, ORG-S14, ORG-S15, ORG-S03, ORG-S04, ORG-S05, PRO-S04, PRO-S05, PRO-S02, PRO-S03, PRO-S06, PRO-S07, CAM-S15, CAM-S16, CAM-S17, CAM-S18, IDN-S14, CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S27, ASM-S04, ASM-S05, ASM-S01, ASM-S20, ASM-S21, ASM-S08, ASM-S09, ASM-S22, REC-S04, REC-S06, JOB-S06, REC-S07, REC-S08, REC-S09, PLT-S15, PLT-S19, PLT-S20, PLT-S21, JOB-S05, REC-S11, REC-S12, CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14, CAR-S12 | [Journey diagram](flows/role-based-journeys.md#uj-02--student-campus-to-first-job); [organizations-commerce](../features/organizations-commerce/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md), [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [jobs-recruitment](../features/jobs-recruitment/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| UJ-03 — Graduate: proof to hire (the main loop) | JOB-F03, ORG-F05, ORG-F06, IDN-F01, PRO-F01, PRO-F03, PRO-F02, SKL-F06, SKL-F02, PRJ-F01, CRD-F04, SKL-F03, PRO-F04, JOB-F05, CAR-F01, CAR-F02, ASM-F08, JOB-F06, REC-F08, REC-F05, PLT-F11, MSG-F03, REC-F07, CAR-F09 | JOB-S02, ORG-S08, ORG-S09, ORG-S10, ORG-S11, IDN-S01, IDN-S02, PRO-S01, PRO-S04, PRO-S05, PRO-S02, PRO-S03, SKL-S04, SKL-S06, SKL-S01, PRJ-S01, PRJ-S02, PRJ-S03, CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14, SKL-S02, PRO-S06, PRO-S07, JOB-S04, CAR-S01, CAR-S02, CAR-S03, ASM-S08, ASM-S10, ASM-S13, JOB-S05, JOB-S06, REC-S01, REC-S04, REC-S13, REC-S17, REC-S07, REC-S08, REC-S09, PLT-S15, PLT-S19, PLT-S20, PLT-S21, MSG-S01, MSG-S02, MSG-S06, REC-S11, REC-S12, CAR-S12 | [Journey diagram](flows/role-based-journeys.md#uj-03--graduate-proof-to-hire-the-main-loop); [jobs-recruitment](../features/jobs-recruitment/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [social-community-events](../features/social-community-events/FLOWS.md) |
| UJ-04 — Career switcher | CAR-F04, SKL-F06, CAR-F01, PRO-F07, CAR-F02, CAR-F03, LRN-F03, LRN-F06, LRN-F15, PRJ-F01, MNT-F02, MNT-F03, MNT-F04, PRO-F04, PLT-F07, JOB-F02, JOB-F07, JOB-F05, CAR-F07 | CAR-S05, CAR-S06, SKL-S04, SKL-S06, CAR-S01, CAR-S02, PRO-S12, CAR-S03, CAR-S04, LRN-S06, LRN-S10, LRN-S21, LRN-S30, PRJ-S01, PRJ-S02, PRJ-S03, MNT-S03, MNT-S04, MNT-S02, MNT-S05, MNT-S06, MNT-S07, MNT-S08, MNT-S09, PRO-S06, PRO-S07, PLT-S10, PLT-S11, PLT-S12, JOB-S01, JOB-S07, JOB-S04, CAR-S10 | [Journey diagram](flows/role-based-journeys.md#uj-04--career-switcher); [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md), [learning](../features/learning/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| UJ-05 — Working professional grows | PRJ-F04, IDN-F01, PRO-F02, PRO-F05, PRO-F07, CAR-F01, CAR-F02, CRD-F04, SKL-F04, PRO-F08, SOC-F02, SOC-F06, COM-F03, MSG-F02, REC-F10, SKL-F05 | PRJ-S01, PRJ-S02, PRJ-S03, PRJ-S07, IDN-S01, IDN-S02, PRO-S02, PRO-S03, PRO-S08, PRO-S09, PRO-S12, CAR-S01, CAR-S02, CAR-S03, CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14, SKL-S02, SKL-S05, PRO-S13, PRO-S14, SOC-S02, SOC-S03, SOC-S07, SOC-S08, COM-S04, COM-S05, COM-S06, MSG-S03, MSG-S04, MSG-S05, REC-S15, REC-S16, SKL-S01 | [Journey diagram](flows/role-based-journeys.md#uj-05--working-professional-grows); [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [social-community-events](../features/social-community-events/FLOWS.md), [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| UJ-06 — Developer proves skill | ASM-F04, ASM-F02, ASM-F03, ASM-F13, PRJ-F03, PRJ-F01, PRJ-F04, SKL-F03, ASM-F08, ASM-F06, CRD-F05, CRD-F02, CRD-F03, REC-F04, JOB-F05, EVT-F06, EVT-F08, ASM-F12, ASM-F11 | ASM-S04, ASM-S05, ASM-S09, ASM-S23, ASM-S01, ASM-S20, ASM-S21, PRJ-S02, PRJ-S03, PRJ-S06, PRJ-S01, PRJ-S07, SKL-S02, ASM-S08, ASM-S10, ASM-S13, ASM-S22, CRD-S11, CRD-S14, CRD-S02, CRD-S04, CRD-S05, CRD-S07, REC-S04, REC-S06, JOB-S04, EVT-S05, EVT-S11, EVT-S12, EVT-S13, ASM-S19, ASM-S17, ASM-S18 | [Journey diagram](flows/role-based-journeys.md#uj-06--developer-proves-skill); [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [jobs-recruitment](../features/jobs-recruitment/FLOWS.md), [social-community-events](../features/social-community-events/FLOWS.md) |
| UJ-07 — Designer or creator builds a portfolio and audience | PRJ-F01, PLT-F06, PRO-F05, PRJ-F04, PRJ-F02, PRO-F06, PRJ-F06, SOC-F06, SOC-F03, SOC-F10, SOC-F07, SOC-F08, MSG-F02, PRO-F07 | PRJ-S01, PRJ-S02, PRJ-S03, PLT-S08, PLT-S09, PRO-S08, PRO-S09, PRJ-S07, PRJ-S04, PRJ-S05, PRO-S10, PRO-S11, PRJ-S09, SOC-S07, SOC-S08, SOC-S04, SOC-S05, SOC-S14, SOC-S09, SOC-S10, SOC-S02, SOC-S11, MSG-S03, MSG-S04, MSG-S05, PRO-S12 | [Journey diagram](flows/role-based-journeys.md#uj-07--designer-or-creator-builds-a-portfolio-and-audience); [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md), [social-community-events](../features/social-community-events/FLOWS.md) |
| UJ-08 — Instructor earns | IDN-F05, LRN-F13, PAY-F06, CRD-F05, CRD-F04, LRN-F11, SKL-F01, PLT-F06, LRN-F04, ASM-F05, LRN-F12, PAY-F01, LRN-F02, LRN-F10, LRN-F05, LRN-F16, LRN-F14, PAY-F09 | IDN-S09, LRN-S27, LRN-S32, LRN-S26, PAY-S10, PAY-S11, PAY-S17, CRD-S11, CRD-S14, CRD-S01, CRD-S08, CRD-S09, CRD-S10, LRN-S19, LRN-S20, LRN-S21, LRN-S22, LRN-S23, SKL-S01, SKL-S03, SKL-S08, SKL-S09, PLT-S08, PLT-S09, LRN-S07, ASM-S06, ASM-S07, LRN-S24, LRN-S25, PAY-S01, PAY-S14, LRN-S03, LRN-S04, LRN-S05, LRN-S06, LRN-S17, LRN-S18, LRN-S08, LRN-S09, LRN-S28, LRN-S31, LRN-S29, PAY-S04, PAY-S08, PAY-S09, PAY-S19 | [Journey diagram](flows/role-based-journeys.md#uj-08--instructor-earns); [identity-profile](../features/identity-profile/FLOWS.md), [learning](../features/learning/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md) |
| UJ-09 — Mentor guides | MNT-F01, SKL-F03, CRD-F05, MNT-F07, MNT-F03, PLT-F11, MNT-F04, CAR-F03, PAY-F06 | MNT-S01, MNT-S02, MNT-S10, MNT-S17, SKL-S02, CRD-S11, CRD-S14, MNT-S04, MNT-S07, MNT-S11, MNT-S05, MNT-S06, PLT-S15, PLT-S19, PLT-S20, PLT-S21, MNT-S08, MNT-S09, CAR-S04, PAY-S10, PAY-S11, PAY-S17 | [Journey diagram](flows/role-based-journeys.md#uj-09--mentor-guides); [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| UJ-10 — Mentee gets help | MNT-F02, PLT-F04, MNT-F03, PAY-F02, MNT-F04, PRO-F05, ASM-F11, PLT-F11, PLT-F08, CAR-F03, MNT-F07 | MNT-S03, MNT-S04, PLT-S03, PLT-S06, MNT-S02, MNT-S05, MNT-S06, MNT-S07, PAY-S02, PAY-S03, PAY-S04, MNT-S08, MNT-S09, PRO-S08, PRO-S09, ASM-S17, ASM-S18, PLT-S15, PLT-S19, PLT-S20, PLT-S21, PLT-S13, PLT-S22, CAR-S04, MNT-S10, MNT-S11, MNT-S17 | [Journey diagram](flows/role-based-journeys.md#uj-10--mentee-gets-help); [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| UJ-11 — Freelancer | FRL-F01, PRJ-F02, SKL-F03, FRL-F02, MSG-F03, FRL-F03, FRL-F04, FRL-F05, PAY-F07, PAY-F09, FRL-F07 | FRL-S01, FRL-S02, FRL-S03, FRL-S17, PRJ-S01, PRJ-S04, PRJ-S05, SKL-S02, FRL-S04, FRL-S05, FRL-S06, FRL-S19, MSG-S01, MSG-S02, MSG-S06, FRL-S07, FRL-S08, FRL-S09, FRL-S10, FRL-S11, FRL-S12, FRL-S16, FRL-S13, PAY-S13, PAY-S16, PAY-S04, PAY-S08, PAY-S09, PAY-S19 | [Journey diagram](flows/role-based-journeys.md#uj-11--freelancer); [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md), [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [social-community-events](../features/social-community-events/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| UJ-12 — Consultant or expert | COM-F03, CRD-F04, SOC-F06, EVT-F04, MNT-F01, MNT-F03, FRL-F01, FRL-F03, FRL-F04, FRL-F05, PAY-F09, PRO-F08, FRL-F07 | COM-S04, COM-S05, COM-S06, CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14, SOC-S07, SOC-S08, EVT-S08, MNT-S01, MNT-S02, MNT-S10, MNT-S17, MNT-S05, MNT-S06, MNT-S07, FRL-S01, FRL-S02, FRL-S03, FRL-S17, FRL-S06, FRL-S07, FRL-S08, FRL-S09, FRL-S10, FRL-S11, FRL-S12, FRL-S16, FRL-S19, FRL-S13, PAY-S04, PAY-S08, PAY-S09, PAY-S19, PRO-S13, PRO-S14 | [Journey diagram](flows/role-based-journeys.md#uj-12--consultant-or-expert); [social-community-events](../features/social-community-events/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md) |
| UJ-13 — Founder | VEN-F01, VEN-F02, MSG-F02, PRJ-F05, VEN-F03, MNT-F05, ORG-F01, ORG-F05, JOB-F01, VEN-F04 | VEN-S01, VEN-S02, VEN-S03, VEN-S04, VEN-S05, VEN-S06, MSG-S03, MSG-S04, MSG-S05, PRJ-S08, VEN-S07, VEN-S08, MNT-S08, MNT-S12, MNT-S13, MNT-S14, ORG-S01, ORG-S02, ORG-S08, ORG-S09, JOB-S12, JOB-S13, JOB-S14, JOB-S17, VEN-S09, VEN-S10 | [Journey diagram](flows/role-based-journeys.md#uj-13--founder); [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md), [social-community-events](../features/social-community-events/FLOWS.md), [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md), [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| UJ-14 — Startup or small business hires | ORG-F01, JOB-F01, SKL-F06, ORG-F05, ORG-F06, REC-F02, REC-F03, SKL-F03, REC-F05, REC-F04, REC-F06, REC-F07, REC-F08 | ORG-S01, ORG-S02, JOB-S12, JOB-S13, JOB-S14, JOB-S17, SKL-S04, SKL-S06, ORG-S08, ORG-S09, ORG-S10, ORG-S11, REC-S01, REC-S03, REC-S04, REC-S20, REC-S05, SKL-S02, JOB-S06, REC-S07, REC-S08, REC-S09, REC-S06, REC-S10, REC-S11, REC-S12, REC-S13, REC-S17 | [Journey diagram](flows/role-based-journeys.md#uj-14--startup-or-small-business-hires); [organizations-commerce](../features/organizations-commerce/FLOWS.md), [jobs-recruitment](../features/jobs-recruitment/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| UJ-15 — Enterprise hires | IDN-F10, ORG-F02, ORG-F03, ORG-F04, IDN-F06, REC-F01, REC-F11, JOB-F01, JOB-F12, ORG-F10, REC-F09, REC-F10, JOB-F11, REC-F04, REC-F05, REC-F06, ASM-F12, REC-F07, REC-F14, REC-F12, ORG-F11 | IDN-S21, IDN-S22, IDN-S23, ORG-S03, ORG-S04, ORG-S05, ORG-S06, ORG-S07, IDN-S10, IDN-S11, IDN-S12, IDN-S13, REC-S02, REC-S17, JOB-S12, JOB-S13, JOB-S14, JOB-S17, JOB-S16, ORG-S21, ORG-S22, REC-S14, REC-S16, REC-S15, JOB-S02, JOB-S11, REC-S04, REC-S06, JOB-S06, REC-S07, REC-S08, REC-S09, REC-S10, ASM-S19, REC-S11, REC-S12, REC-S21, REC-S18, ORG-S23 | [Journey diagram](flows/role-based-journeys.md#uj-15--enterprise-hires); [identity-profile](../features/identity-profile/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md), [jobs-recruitment](../features/jobs-recruitment/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| UJ-16 — Agency recruits for clients | REC-F13, IDN-F06, ORG-F03, JOB-F01, REC-F09, PRO-F07, IDN-F07, MSG-F02, REC-F02, REC-F08, JOB-F06, REC-F12 | REC-S19, REC-S20, IDN-S10, IDN-S11, IDN-S12, IDN-S13, ORG-S06, JOB-S12, JOB-S13, JOB-S14, JOB-S17, REC-S14, REC-S16, PRO-S12, IDN-S14, MSG-S03, MSG-S04, MSG-S05, REC-S01, REC-S03, REC-S04, REC-S13, REC-S17, JOB-S05, JOB-S06, REC-S18 | [Journey diagram](flows/role-based-journeys.md#uj-16--agency-recruits-for-clients); [jobs-recruitment](../features/jobs-recruitment/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md), [social-community-events](../features/social-community-events/FLOWS.md) |
| UJ-17 — Institution runs placement | ORG-F07, ORG-F02, CAM-F05, CAM-F07, MSG-F03, REC-F02, CAM-F06, REC-F05, PLT-F01, REC-F07, LRN-F16, MNT-F05, CAR-F02, CAM-F08 | ORG-S12, ORG-S13, ORG-S14, ORG-S15, ORG-S03, ORG-S04, ORG-S05, CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27, CAM-S19, CAM-S20, MSG-S01, MSG-S02, MSG-S06, REC-S01, REC-S03, REC-S04, REC-S20, CAM-S15, JOB-S06, REC-S07, REC-S08, REC-S09, PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29, REC-S11, REC-S12, LRN-S05, LRN-S31, LRN-S27, LRN-S32, MNT-S08, MNT-S12, MNT-S13, MNT-S14, CAR-S03, CAM-S21 | [Journey diagram](flows/role-based-journeys.md#uj-17--institution-runs-placement); [organizations-commerce](../features/organizations-commerce/FLOWS.md), [campus-freelance-ventures](../features/campus-freelance-ventures/FLOWS.md), [social-community-events](../features/social-community-events/FLOWS.md), [jobs-recruitment](../features/jobs-recruitment/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [learning](../features/learning/FLOWS.md), [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |
| UJ-18 — Training provider sells programmes | ORG-F01, ORG-F05, ORG-F02, IDN-F06, LRN-F07, LRN-F11, ASM-F05, CRD-F02, SKL-F03, LRN-F12, LRN-F02, PAY-F01, LRN-F08, LRN-F09, LRN-F16, LRN-F15, CRD-F06, PAY-F05, ORG-F08, PAY-F06, PAY-F09 | ORG-S01, ORG-S02, ORG-S08, ORG-S09, ORG-S03, ORG-S04, ORG-S05, IDN-S10, IDN-S11, IDN-S12, IDN-S13, LRN-S01, LRN-S05, LRN-S11, LRN-S12, LRN-S19, LRN-S20, LRN-S21, LRN-S22, LRN-S23, ASM-S06, ASM-S07, CRD-S02, CRD-S04, CRD-S05, SKL-S02, LRN-S24, LRN-S25, LRN-S03, LRN-S04, PAY-S01, PAY-S14, LRN-S13, LRN-S14, LRN-S15, LRN-S16, LRN-S31, LRN-S27, LRN-S32, LRN-S30, CRD-S06, CRD-S12, CRD-S13, CRD-S14, PAY-S07, PAY-S08, PAY-S09, PAY-S19, ORG-S16, ORG-S17, ORG-S18, PAY-S10, PAY-S11, PAY-S17, PAY-S04 | [Journey diagram](flows/role-based-journeys.md#uj-18--training-provider-sells-programmes); [organizations-commerce](../features/organizations-commerce/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md), [learning](../features/learning/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| UJ-19 — Enterprise trains and moves staff | SKL-F06, ORG-F10, ORG-F09, IDN-F07, ORG-F11, ORG-F08, LRN-F07, PAY-F05, LRN-F03, ASM-F06, SKL-F03, CAR-F04, REC-F02, REC-F06, REC-F07 | SKL-S04, SKL-S06, ORG-S21, ORG-S22, ORG-S14, ORG-S19, ORG-S20, IDN-S14, ORG-S23, ORG-S16, ORG-S17, ORG-S18, LRN-S01, LRN-S05, LRN-S11, LRN-S12, PAY-S07, PAY-S08, PAY-S09, PAY-S19, LRN-S06, ASM-S08, ASM-S09, ASM-S20, ASM-S22, SKL-S02, CAR-S05, CAR-S06, REC-S01, REC-S03, REC-S04, REC-S20, REC-S09, REC-S10, REC-S11, REC-S12 | [Journey diagram](flows/role-based-journeys.md#uj-19--enterprise-trains-and-moves-staff); [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md), [learning](../features/learning/FLOWS.md), [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [jobs-recruitment](../features/jobs-recruitment/FLOWS.md) |
| UJ-20 — Community owner | COM-F01, COM-F02, PLT-F01, COM-F03, COM-F05, TRS-F02, COM-F04, EVT-F01, EVT-F04, COM-F07, PAY-F04 | COM-S01, COM-S02, COM-S03, COM-S09, COM-S10, COM-S04, COM-S05, COM-S06, PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29, COM-S08, TRS-S03, TRS-S04, TRS-S05, TRS-S07, COM-S07, EVT-S01, EVT-S02, EVT-S05, EVT-S06, EVT-S08, COM-S11, PAY-S01, PAY-S06, PAY-S07 | [Journey diagram](flows/role-based-journeys.md#uj-20--community-owner); [social-community-events](../features/social-community-events/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| UJ-21 — Event organizer | EVT-F01, EVT-F02, PAY-F02, EVT-F05, PRJ-F05, EVT-F03, PLT-F01, EVT-F08, SKL-F03, PRJ-F01, SOC-F05 | EVT-S01, EVT-S02, EVT-S05, EVT-S06, EVT-S03, EVT-S04, PAY-S02, PAY-S03, PAY-S04, EVT-S09, EVT-S10, EVT-S11, EVT-S13, PRJ-S08, EVT-S07, PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29, SKL-S02, PRJ-S01, PRJ-S02, PRJ-S03, SOC-S02, SOC-S05, SOC-S06 | [Journey diagram](flows/role-based-journeys.md#uj-21--event-organizer); [social-community-events](../features/social-community-events/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md), [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md) |
| UJ-22 — Guardian | IDN-F09, PLT-F12, CRD-F05, IDN-F07, PAY-F02, LRN-F02, TRS-F02, PLT-F01, IDN-F08 | IDN-S17, IDN-S18, IDN-S19, IDN-S20, PLT-S22, PLT-S23, CRD-S11, CRD-S14, IDN-S14, PAY-S02, PAY-S03, PAY-S04, LRN-S03, LRN-S04, LRN-S05, TRS-S03, TRS-S04, TRS-S05, TRS-S07, PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29, IDN-S15, IDN-S16, IDN-S24 | [Journey diagram](flows/role-based-journeys.md#uj-22--guardian); [identity-profile](../features/identity-profile/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md), [learning](../features/learning/FLOWS.md) |
| UJ-23 — Moderator resolves a case | TRS-F02, TRS-F01, TRS-F06, TRS-F04, TRS-F08, PLT-F01, PLT-F03, TRS-F03 | TRS-S03, TRS-S04, TRS-S05, TRS-S07, TRS-S01, TRS-S02, TRS-S14, TRS-S15, TRS-S25, TRS-S08, TRS-S12, TRS-S19, TRS-S20, PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29, PLT-S04, PLT-S05, PLT-S28, TRS-S06 | [Journey diagram](flows/role-based-journeys.md#uj-23--moderator-resolves-a-case); [trust-platform](../features/trust-platform/FLOWS.md) |
| UJ-24 — Finance closes the month | PAY-F10, PAY-F08, PAY-F06, TRS-F06, PAY-F09 | PAY-S18, PAY-S04, PAY-S05, PAY-S16, PAY-S10, PAY-S11, PAY-S17, TRS-S14, TRS-S15, TRS-S25, PAY-S08, PAY-S09, PAY-S19 | [Journey diagram](flows/role-based-journeys.md#uj-24--finance-closes-the-month); [organizations-commerce](../features/organizations-commerce/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md) |
| UJ-25 — Person leaves and takes data | IDN-F08, PLT-F06, CRD-F07, PAY-F04, ORG-F02, IDN-F03, TRS-F10 | IDN-S15, IDN-S16, IDN-S24, PLT-S08, PLT-S09, CRD-S02, CRD-S03, PAY-S01, PAY-S06, PAY-S07, ORG-S03, ORG-S04, ORG-S05, IDN-S04, IDN-S06, IDN-S07, IDN-S08, TRS-S22, TRS-S23, TRS-S24 | [Journey diagram](flows/role-based-journeys.md#uj-25--person-leaves-and-takes-data); [identity-profile](../features/identity-profile/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [organizations-commerce](../features/organizations-commerce/FLOWS.md) |
| UJ-26 — Lifelong learner | LRN-F02, PLT-F12, IDN-F01, PRO-F01, LRN-F03, LRN-F10, PLT-F08, LRN-F04, COM-F03, LRN-F15, LRN-F19, LRN-F01, COM-F01, PLT-F04 | LRN-S03, LRN-S04, LRN-S05, PLT-S22, PLT-S23, IDN-S01, IDN-S02, PRO-S01, LRN-S06, LRN-S17, LRN-S18, PLT-S13, LRN-S07, COM-S04, COM-S05, COM-S06, LRN-S30, LRN-S37, LRN-S01, LRN-S02, COM-S01, COM-S02, COM-S03, COM-S09, COM-S10, PLT-S03, PLT-S06 | [Journey diagram](flows/role-based-journeys.md#uj-26--lifelong-learner); [learning](../features/learning/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md), [social-community-events](../features/social-community-events/FLOWS.md) |
| UJ-27 — Non-technical professional | JOB-F03, PLT-F12, PRO-F01, PRO-F02, SKL-F01, PRJ-F01, CRD-F04, PRJ-F04, PRO-F08, ASM-F08, ASM-F04, JOB-F02, JOB-F04, JOB-F05, PRO-F04, REC-F05, JOB-F06, PLT-F01 | JOB-S02, PLT-S22, PLT-S23, PRO-S01, PRO-S02, PRO-S03, SKL-S01, SKL-S03, SKL-S08, SKL-S09, PRJ-S01, PRJ-S02, PRJ-S03, CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14, PRJ-S07, PRO-S13, PRO-S14, ASM-S08, ASM-S10, ASM-S13, ASM-S04, ASM-S05, JOB-S01, JOB-S03, JOB-S04, PRO-S06, PRO-S07, JOB-S06, REC-S07, REC-S08, REC-S09, JOB-S05, PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 | [Journey diagram](flows/role-based-journeys.md#uj-27--non-technical-professional); [jobs-recruitment](../features/jobs-recruitment/FLOWS.md), [trust-platform](../features/trust-platform/FLOWS.md), [identity-profile](../features/identity-profile/FLOWS.md), [skills-assessment-credentials](../features/skills-assessment-credentials/FLOWS.md), [portfolio-career-mentorship](../features/portfolio-career-mentorship/FLOWS.md) |

## 4. Cross-role process → actor → module flow

| Process | Actor handoff source | Process diagram |
|---|---|---|
| BP-01 Employer onboarding and verification | BRD BP-01: org_owner, staff_verification, staff_trust_analyst | [BP-01](flows/cross-role-business-processes.md#bp-01--employer-onboarding-and-verification-r1) |
| BP-02 Job to hire | BRD BP-02 step table: recruiter/founder, candidate, interviewer, hiring manager | [BP-02](flows/cross-role-business-processes.md#bp-02--job-to-hire-r1) |
| BP-03 Course creation to payout | BRD BP-03: instructor, content_author, staff_content_reviewer, learner, staff_finance, payment partner | [BP-03](flows/cross-role-business-processes.md#bp-03--course-creation-to-payout-r2) |
| BP-04 Assessment life cycle | BRD BP-04 step table: subject expert, assessment lead, author, test taker, evaluator, reviewer, skills service | [BP-04](flows/cross-role-business-processes.md#bp-04--assessment-life-cycle-r2) |
| BP-05 Credential life cycle | BRD BP-05: issuer staff, holder, verifier, staff_verification | [BP-05](flows/cross-role-business-processes.md#bp-05--credential-life-cycle-r2) |
| BP-06 Placement season | BRD BP-06: placement_officer, institution_admin, recruiter, students | [BP-06](flows/cross-role-business-processes.md#bp-06--placement-season-r3) |
| BP-07 Mentorship transaction | BRD BP-07 step table: mentor, mentee, payment partner, both parties | [BP-07](flows/cross-role-business-processes.md#bp-07--mentorship-transaction-r3) |
| BP-08 Freelance contract | BRD BP-08: client, freelancer, payment partner, dispute staff | [BP-08](flows/cross-role-business-processes.md#bp-08--freelance-contract-r5) |
| BP-09 Moderation and appeal | BRD BP-09 step table: reporter, system, staff_moderator, second person, affected person, quality lead | [BP-09](flows/cross-role-business-processes.md#bp-09--moderation-and-appeal-r1) |
| BP-10 Refund and payment dispute | BRD BP-10: buyer, seller, staff_support, staff_finance, payment partner | [BP-10](flows/cross-role-business-processes.md#bp-10--refund-and-payment-dispute-r2) |
| BP-11 Month-end close | BRD BP-11 step table: staff_finance, system, second finance person, tax adviser, Head of Finance | [BP-11](flows/cross-role-business-processes.md#bp-11--month-end-close-r2) |
| BP-12 Personal data request | BRD BP-12: person/guardian, staff_privacy, organizations holding records | [BP-12](flows/cross-role-business-processes.md#bp-12--personal-data-request-r0) |
| BP-13 Guardian consent for a minor | BRD BP-13 step table: minor, guardian, system; R3 only | [BP-13](flows/cross-role-business-processes.md#bp-13--guardian-consent-for-a-minor-r3) |

## 5. Requirements and acceptance criteria join

For every feature row above, the existing requirements matrix provides:
- business objectives and stakeholder requirements;
- FRD/feature requirement ranges;
- user journey IDs;
- screen IDs, entities and operations;
- integration dependencies;
- acceptance-criterion and test ranges;
- implementation tasks.

Follow the [existing requirements matrix](../05-project-management/REQUIREMENTS_TRACEABILITY.md#5-matrix) and use the Feature ID to join it to sections 2 and 3 here. Shared functional requirements FR-01–FR-81, cross-cutting business rules GEN-B, security controls CTL, and accessibility AX remain applicable according to their source.

## 6. Limits of this crosswalk

- Screen audience wording is not a permission grant. Validate access using [Access Control](../02-architecture/ACCESS_CONTROL.md).
- Feature-to-screen association does not prove that every state/action appears on every associated screen.
- A feature with no dedicated screen may be implemented as a shared/system/embedded capability; check [Information Architecture §2.7](INFORMATION_ARCHITECTURE.md#27-features-without-a-destination-of-their-own).
- A flow diagram is still DRAFT until each interaction contract, branch, business-rule reference, transition, notification, destination and rendered syntax passes audit.
- A branch without a source-defined business decision is OPEN, not implicitly approved.

## 7. Parent-flow traceability crosswalk (draft)

Merged from `FLOW_TRACEABILITY_CROSSWALK.md` on 2026-12-29; the status lines below apply to this section only.

**Document ID:** DOC-FLOW-TRACE-001  
**Status:** DRAFT — parent-flow traceability map; exact canonical ID joins and verification remain open  
**Parent:** [Master Ecosystem Flow](MASTER_ECOSYSTEM_FLOW.md)  
**Journey owner/crosswalk:** [Journey Reconciliation](../01-product/JOURNEY_RECONCILIATION_CROSSWALK.md)  
**Screen transition owner:** [Master Screen Transition Catalogue](MASTER_SCREEN_TRANSITION_CATALOGUE.md)  
**Actor lifecycle owner:** [User-Type Lifecycle Crosswalk](../01-product/USER_TYPE_LIFECYCLE_CROSSWALK.md)  
**Decision owner:** [Decision Point Catalogue](DECISION_POINT_CATALOGUE.md)  
**State owner:** [Lifecycle State and Recovery Audit](STATE_AND_RECOVERY_AUDIT_REGISTER.md)

### 7.1 Traceability contract

The intended chain is:

`USER → ACCOUNT → ROLE/CONTEXT → PERMISSION → FLOW → UJ/JRN/BP → SCREEN → NAV → ACT → DEC → STATE → FR/NFR → BR → DATA → INT/EVT → TC → RELEASE`

This is a many-to-many graph. A parent-flow link does not assert that every referenced actor uses every listed screen or that every JRN step maps to every flow ID. Screen access must be checked for the particular actor/context/action. Exact action IDs, requirements, rules, data contracts, integration/event IDs and tests remain owned by their canonical sources; this crosswalk identifies where each link must be resolved.

### 7.2 Parent flow crosswalk

| Parent flow | Flow outcome | Actor records / role families | Canonical UJ | Reusable JRN | BRD BP | Screen families / representative IDs | Candidate decisions | Canonical requirement owners | Proposed scenario ID | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| FLOW-GF-001 | Public discovery and guest access | USER-001,002,016,024 | UJ-01,03,24; UJ-02,04,06,26,27 as entry context | JRN-001,020,024 | BP-05 | JOB-S01,S02; LRN-S01; SKL-S03,S04; CRD-S07; ORG-S10; TRS-S01 | DEC-GF-0001,0002,0014 | FRD, NFR, public visibility, access-control and credential rules | TC-GF-0001 | OPEN — mapping only |
| FLOW-GF-002 | Identity, authentication and recovery | USER-001…042 (identity-bearing human types) | UJ-01…27 where identity required | JRN-001,002,005,008,009 | BP-12,13 | IDN-S01…S09, S14…S24; PRO-S01; TRS-S09 | DEC-GF-0002,0003,0004,0025,0028 | Identity/profile feature spec; Access Control; security and privacy requirements | TC-GF-0002 | OPEN — mapping only |
| FLOW-GF-003 | Onboarding, capability activation and context | USER-002…042; ORG-001…012; ROLE-ORG/STAFF | UJ-01…27 as applicable | JRN-003,004,005,025,032,033,036 | BP-01,06,13 | IDN-S09…S13; ORG-S01…S09; role/workspace destinations | DEC-GF-0003…0007,0015 | Actor catalogue; Access Control; identity/org verification rules | TC-GF-0003 | OPEN — mapping only |
| FLOW-GF-004 | Learning discovery, enrollment and delivery | USER-002…018,025,027,031,033 | UJ-01…12,17…19,26,27 | JRN-011…016,018 | BP-03,04,06 | LRN-S01…S11 and learning domain screen family; PAY-S02…S04 | DEC-GF-0008…0011,0022,0028 | Learning feature spec; FRD learning requirements; enrollment and completion rules | TC-GF-0004 | OPEN — mapping only |
| FLOW-GF-005 | Instructor and creator lifecycle | USER-012,017,033,041; ROLE-ORG-012,015,016 | UJ-07,08,12,18 | JRN-013,036 | BP-03 | LRN authoring/review/publishing screens; ORG content roles; PAY-S10…S12 | DEC-GF-0005,0013,0020,0021 | Learning/content rights and review rules; creator lifecycle; commerce/payout rules | TC-GF-0005 | OPEN — mapping only |
| FLOW-GF-006 | Skill, assessment, project and credential evidence | USER-004…018,025,028,031 | UJ-02…12,17…19,26,27 | JRN-016…022,028,031 | BP-04,05,06 | SKL-S01…S05; ASM-S01…S23; PRJ-S01…S12; CRD-S01…S14 | DEC-GF-0011…0013,0028 | Evidence, assessment, credential and project feature specs; provenance and dispute rules | TC-GF-0006 | OPEN — mapping only |
| FLOW-GF-007 | Portfolio, career and opportunity discovery | USER-004…011,018,025 | UJ-02…07,11,12,26,27 | JRN-006,011,022…024,031,035,049 | BP-02,08 | PRJ-S04…S06; SKL-S01…S04; JOB-S01…S03; CAR and portfolio screens | DEC-GF-0007,0014 | Portfolio/career, consent, audience and recommendation requirements | TC-GF-0007 | OPEN — mapping only |
| FLOW-GF-008 | Employer recruitment and hiring | USER-005,006,019…024; ORG-001…003,008 | UJ-02,03,05,13…17,27 | JRN-024…031 | BP-01,02,06 | ORG-S01…S10; JOB-S01…S17; REC-S01…S21; ASM-S19 | DEC-GF-0015…0019,0007,0028 | Jobs/recruitment feature specs; Access Control; fair hiring and human-decision rules | TC-GF-0008 | OPEN — mapping only |
| FLOW-GF-009 | Institution, cohort and workforce development | USER-004,005,008,025…032,037,038 | UJ-02,05,17,19,22 | JRN-014,032…035 | BP-06 | ORG-S12+; CAM placement; LRN programme/cohort screens; organization reports | DEC-GF-0006…0008,0007 | Institution/campus and workforce features; student-data authority, consent and purpose rules | TC-GF-0009 | OPEN — mapping only |
| FLOW-GF-010 | Mentorship, review and expert services | USER-009,013,014,018; ROLE-ORG-012,016 | UJ-09…12 | JRN-004,016,036,037 | BP-07,08 | MNT screens; PRJ-S09; assigned review and booking surfaces; PAY screens | DEC-GF-0005,0007,0020,0021 | Mentor, project review and paid-service feature specs; conflict/safeguarding rules | TC-GF-0010 | OPEN — mapping only |
| FLOW-GF-011 | Subscription, payment, refund and payout | USER-009,012,013,018…020,033,035; ORG customer types | UJ-08,09,11…15,18,21,24 | JRN-037,040…042,048 | BP-03,07,08,10,11 | PAY-S01…S19; finance and order screens | DEC-GF-0009,0010,0020…0022,0028 | Commerce/ledger/payment requirements, refund/payout and tax/compliance decisions | TC-GF-0011 | OPEN — mapping only |
| FLOW-GF-012 | Community, communication and events | USER-017,034,035,038 | UJ-07,20,21 | JRN-017,038 | BP-09 where moderation applies | SOC, MSG, COM and EVT screen groups | DEC-GF-0001,0007,0023,0027 | Community, messaging, events, safety and notification requirements | TC-GF-0012 | OPEN — mapping only |
| FLOW-GF-013 | Support, trust, moderation and appeals | All users; ROLE-STAFF-001…006,008,009,014 | UJ-08…25 as exception/support route | JRN-008,010,021,030,036…038,043…047,049,050 | BP-01…BP-12 as applicable | TRS-S01…S25; support, case, appeal and staff surfaces | DEC-GF-0004,0005,0015,0016,0018,0020,0023,0024,0027 | Trust, safety, appeal, support, incident and administrative business rules | TC-GF-0013 | OPEN — mapping only |
| FLOW-GF-014 | Data rights, restriction and closure | USER-001…042; organization data subjects; ROLE-STAFF-007,008 | UJ-01,03…05,13,19,22,23,25,26 | JRN-006…010,021,029,046 | BP-12,13 | IDN-S14…S24; TRS support/appeal; organization offboarding screens | DEC-GF-0003,0007,0008,0023…0025 | Data architecture, security, privacy, retention and account lifecycle rules | TC-GF-0014 | OPEN — mapping only |
| FLOW-GF-015 | Partner integration and platform operations | USER-039…042; ROLE-ORG-021; ROLE-STAFF-009…015; SYS-001…014 | UJ-16,23…25 | JRN-039,042,046…050 | BP-11,12 | PLT integration/ops screens; partner portal; TRS staff and incident screens | DEC-GF-0025…0028 | Integration specification; operating model; reliability, security and analytics requirements | TC-GF-0015 | OPEN — mapping only |

### 7.3 Proposed end-to-end test scenario register

The following are scenario IDs reserved for test design. They are not implementation tests and have not been executed.

| Scenario ID | Parent flow | Scenario definition | Positive outcome | Negative/recovery branch |
|---|---|---|---|---|
| TC-GF-0001 | FLOW-GF-001 | Anonymous visitor opens public course/job/credential and attempts a protected action | Public resource loads; protected action enters correct identity path | Hidden/private/expired resources do not leak; visitor receives neutral state |
| TC-GF-0002 | FLOW-GF-002 | Register, verify, sign-in, step-up, expire session and recover | Eligible account gets a valid session and resumes safely | Expired/replayed factor, account restriction and recovery do not bypass controls |
| TC-GF-0003 | FLOW-GF-003 | Activate capability, accept organization invitation and switch context | Correct capability/grant enables authorized workspace | Wrong tenant, revoked invitation, stale grant and SoD conflict are denied |
| TC-GF-0004 | FLOW-GF-004 | Discover, enroll, pay/claim entitlement, learn and resume | Valid learner reaches an authorized lesson and records progress | Capacity/prerequisite/payment/timeout/offline failure resolves without duplicate order/enrollment |
| TC-GF-0005 | FLOW-GF-005 | Create, submit, review, revise and publish content; settle creator earnings | Exact approved version becomes discoverable | Rights failure, reviewer conflict, appeal, takedown or payout hold remains explicit |
| TC-GF-0006 | FLOW-GF-006 | Submit assessment/project, obtain review and map valid source evidence | Final evidence appears with provenance and governed mapping | Unassigned/late/voided/appealed result is not silently treated as verified evidence |
| TC-GF-0007 | FLOW-GF-007 | Build portfolio, share selected evidence and revoke access | Recipient sees only allowed current fields | Expiry/revoke/cache and unauthorized viewer deny or invalidate share |
| TC-GF-0008 | FLOW-GF-008 | Employer verifies, publishes role, receives application, interviews and offers | Named human decision and candidate outcome are recorded | Fake job, closed role, duplicate application, conflict, incomplete scorecard and offer expiry resolve |
| TC-GF-0009 | FLOW-GF-009 | Institution invites cohort, learner consents and placement outcome recorded | Authorized cohort/placement progress is visible by purpose | Wrong roster, withheld consent, institution exit and employer withdrawal preserve data boundaries |
| TC-GF-0010 | FLOW-GF-010 | Mentor accepts booking or reviewer assignment, performs work and closes | Session/review completed with correct feedback and payment state | Decline, conflict, no-show, outage, complaint and refund route are handled |
| TC-GF-0011 | FLOW-GF-011 | Purchase, provider callback, fulfill, refund and payout reconcile | Ledger, entitlement and settlement states agree | Unknown status, replayed callback, partial refund, chargeback and dual-control hold do not duplicate value |
| TC-GF-0012 | FLOW-GF-012 | Publish community/event item, attend, report and moderate | Members see permitted content/event; organizer closes outcome | Safety report, cancellation, refund, privacy and appeal route are explicit |
| TC-GF-0013 | FLOW-GF-013 | Create support/safety case, escalate, decide and appeal | Case closes with reason and permitted notice | SLA breach, conflict, false positive, reopened case and independent reviewer path are explicit |
| TC-GF-0014 | FLOW-GF-014 | Submit access/correction/export/deletion request across processors | Scope fulfilled with evidence and category-level result | Identity failure/legal hold/processor outage yields an explained partial or pending state |
| TC-GF-0015 | FLOW-GF-015 | Onboard partner, process event, handle outage and exit | Approved scoped integration operates and is decommissioned safely | Replay/schema/key failure is quarantined, escalated and reconciled |

### 7.4 Gap and completeness checks

| Check | Evidence available | State |
|---|---|---|
| Parent flow → user/role family | Actor lifecycle crosswalk covers all catalogue rows | MAPPED; permission proof OPEN |
| Parent flow → UJ/JRN/BP | Journey reconciliation crosswalk covers 27 UJ, 50 JRN and 13 BP IDs | MAPPED; step proof OPEN |
| Parent flow → screens | Screen anchors and feature-to-screen source references present | PARTIAL; not every individual journey step assigned |
| Screen → candidate transition | 927 source-derived NAV IDs, 90 with draft contracts | 837 EDGE-IDENTIFIED; 0 contracts validated |
| Screen action → permission | Access Control remains canonical | OPEN; no complete role × action matrix |
| Flow branch → decision | 28 DEC-GF draft decision contracts | DRAFT; rules and tests joined (Decision Point Catalogue §2.1); validation OPEN |
| Lifecycle state → transition | 33 audit items, existing 136 diagram blocks indexed | OPEN; no independent transition test |
| Requirement → acceptance/test | Existing FR/NFR and feature traceability sources identified | OPEN; exact per-branch links not complete |
| Integration/event → failure/recovery | Integration spec and system flows linked | OPEN; per-partner contracts and event IDs not all joined |
| Release gate / owner approval | Decision Register and roadmap remain authoritative | OPEN; no new product acceptance implied |

### 7.5 Rules for closing a traceability gap

A row is not complete because a link or ID is present. Closure requires the referenced document to contain the actual contract, the IDs to resolve, the actor to have the exact permission in the exact context, both successful and failed branches to have outcomes, and an acceptance test/review to record the result. Missing source data or owner policy remains OPEN/BLOCKED instead of being filled with invented requirements.

**Status:** PARTIAL — all 15 parent flows have a multi-artifact crosswalk and 15 proposed end-to-end scenarios. No scenario has been run; exact transition-level requirement joins and authorization proof remain open.

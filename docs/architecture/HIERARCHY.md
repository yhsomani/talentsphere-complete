# TalentSphere — Product, User & Journey Hierarchy (L0 → L6)

**Source basis:** [`../SSOT.md`](../SSOT.md) (v6.3), [`../registries/FEATURE_REGISTRY.md`](../registries/FEATURE_REGISTRY.md), [`../experience/JOURNEY_REGISTRY.md`](../experience/JOURNEY_REGISTRY.md), [`../governance/IDENTIFIER_CROSSWALK.md`](../governance/IDENTIFIER_CROSSWALK.md), [`../ARCHITECTURE.md`](../ARCHITECTURE.md).

---

## 1. Product Hierarchy (L0 → L6)

### L0: Project
- **TalentSphere** — PWA-first Career Operating System built around a **Talent Graph + Evidence Graph** (`docs/SSOT.md` §1).
- **Documentation Status:** `DOCUMENTED` | **Confidence:** High.

### L1 Domains → L2 Capabilities → L3 Features (`F-01`–`F-173`)

1. **D1: Identity, Profile & Trust Foundation**
   - *L2 Auth & Session:* `F-01` (Authentication & Session).
   - *L2 Profile & Showcase:* `F-12` (Profile Management), `F-80` (Profile Enhancements), `F-13` (Resume Builder), `F-26` (Portfolio Showcase), `F-112` (Resume Parsing & Optimization), `F-143` (OSS Contribution Discovery).
   - *L2 Settings & Privacy:* `F-15` (Settings), `F-60` (Profile Views & Privacy Controls).
   - *L2 Verification:* `F-52` (Certificate Verification), `F-81` (Identity Verification).
   - *Doc Status:* `CONFLICTED` (SSOT `ADR-001` Supabase Auth vs as-built `ARCHITECTURE.md` §3 custom HMAC cookie).

2. **D2: Skills, Evidence & Career Graph (Core Wedge)**
   - *L2 Skills & Taxonomy:* `F-84` (Skills Graph & Taxonomy), `F-118` (Emerging Skills Detection), `F-123` (Skill Decay / Freshness Engine), `F-173` (Company-to-Skills Mapping).
   - *L2 Evidence & Credentials:* `F-96` (Skill Evidence & Digital Credentials), `F-94` (Verified Work History & References), `F-110` (Verified Skill Endorsements), `F-89` (Contribution Verification System), `F-162` (Verified Work History Network & Graph), `F-163` (Credential Wallet & Portability), `F-164` (Skills Evidence Narrative & Storytelling).
   - *L2 Career Planning:* `F-85` (Career Graph & Progression), `F-91` (Career Readiness Assessment), `F-95` (Career Transition Planning), `F-152` (Career Trajectory Analysis), `F-156` (Professional Development Plan System), `F-109` (Salary Negotiation Guidance), `F-128` (Offer Comparison Tool), `F-141` (Onboarding Preparation).
   - *Doc Status:* `DOCUMENTED`.

3. **D3: Learning & Content Production**
   - *L2 Core LMS:* `F-07`, `F-70`, `F-106`, `F-111`, `F-116`, `F-129`, `F-136`, `F-137`, `F-155`, `F-157`.
   - *L2 Authoring & Instructor:* `F-66`, `F-74`, `F-71`, `F-107`, `F-72`, `F-73`.
   - *L2 Practice & Peer Learning:* `F-68`, `F-69`, `F-78`, `F-100`, `F-124`, `F-138`, `F-132`, `F-67`.
   - *Doc Status:* `DOCUMENTED`.

4. **D4: Assessments & Challenges**
   - *L2 Challenges & Contests:* `F-08`, `F-76`, `F-134`, `F-135`.
   - *L2 Certifications & Proctoring:* `F-77`, `F-115`, `F-45` (vendor-gated `OD-35`).
   - *L2 Interviewing:* `F-88`, `F-93`, `F-87`, `F-126`.
   - *Doc Status:* `DOCUMENTED`.

5. **D5: Job Marketplace, Recruiting & ATS**
   - *L2 Job Marketplace (Candidate):* `F-04`, `F-25`, `F-32`, `F-36`, `F-117`, `F-122`, `F-130`, `F-131`, `F-142`.
   - *L2 Recruiting & ATS (Employer):* `F-05`, `F-37`, `F-06`, `F-92`, `F-102`, `F-103`, `F-167`, `F-104`, `F-59`, `F-113`, `F-158`, `F-159`, `F-119`, `F-165`.
   - *Doc Status:* `DOCUMENTED`.

6. **D6: Networking, Community & Engagement**
   - *L2 Networking & Social:* `F-09`, `F-30`, `F-53`, `F-54`, `F-79`, `F-58`, `F-121`, `F-125`, `F-90`, `F-108`, `F-170`.
   - *L2 Communities & Events:* `F-55`, `F-57`, `F-139`, `F-140`, `F-133`.
   - *L2 Gamification & Reputation:* `F-22`, `F-23`, `F-101`, `F-144`, `F-146`, `F-148`, `F-149`, `F-150`, `F-169`.
   - *Doc Status:* `DOCUMENTED`.

7. **D7: Communication & Notifications**
   - *L2 Messaging & Video:* `F-10`, `F-33`, `F-38` (DEPRECATED).
   - *L2 Notifications:* `F-14`, `F-29`.
   - *Doc Status:* `DOCUMENTED`.

8. **D8: AI & Intelligence**
   - *L2 AI Assistants:* `F-11`, `F-99`, `F-44`.
   - *L2 Matching & Recommendations:* `F-145`.
   - *L2 Market & Employer Intelligence:* `F-75`, `F-86`, `F-97`, `F-98`, `F-151`, `F-154`, `F-166`, `F-168`, `F-172`, `F-127`, `F-171`, `F-63` (NOT RECOMMENDED).
   - *Doc Status:* `DOCUMENTED`.

9. **D9: Institutions & B2B2C**
   - *L2 Institutional Learning:* `F-40`, `F-41`, `F-43`, `F-46`, `F-47`, `F-50`, `F-56`, `F-161`.
   - *Doc Status:* `DOCUMENTED`.

10. **D10: Platform, Search, Media, Governance & Monetization**
    - *L2 Shell & Edge:* `F-02`, `F-03`, `F-20`, `F-21`, `F-48`, `F-49`, `F-18`, `F-27`, `F-28`.
    - *L2 Search & Media:* `F-34`, `F-147`, `F-42`, `F-51`, `F-120`, `F-39` (DEPRECATED), `F-64`, `F-65`.
    - *L2 Governance, Safety & Analytics:* `F-17`, `F-35`, `F-83`, `F-24`, `F-19`, `F-31`, `F-82`, `F-105`, `F-114`, `F-153`, `F-160`.
    - *L2 Monetization:* `F-16`, `F-61` (`OD-34` gated), `F-62` (NOT RECOMMENDED).
    - *Doc Status:* `DOCUMENTED`.

### L4 Subfeatures → L5 Micro-features → L6 Nano-features (Core Domains)

| Core Domain | L3 Feature | L4 Subfeatures | L5 Micro-features | L6 Nano-features |
| --- | --- | --- | --- | --- |
| **Auth/Identity** | `F-01` | Registration, Login, Password Reset, Session Mgmt | Email/password validation, PBKDF2 hashing, httpOnly HMAC cookie, Sign-out-others | `ttlSeconds = 86400` (`GAP-013`), IP+email rate limit, `POST /api/v1/auth/register` |
| **Jobs/Matching** | `F-04`, `F-32` | Job search/filter, Job detail, Saved searches, Alerts | Keyword/location/skill filter, Bookmarking, Alert subscription | Non-UUID path guard (`GAP-014`), published-only visibility |
| **Applications** | `F-04`, `F-36`, `F-122` | Application submission, Draft autosave, Status tracking, Feedback | One-click/form apply, Local+server draft sync, Stage transitions | `hiredAt`/`rejectedAt` timestamps, aggregate feedback `k ≥ 10` (`ADR-028`) |
| **Employer/ATS** | `F-05`, `F-06`, `F-37` | Org management, Job authoring, Pipeline stages, Offer/hire | `ORG_ROLE_POLICY` (`owner`/`admin`/`hiring_manager`), Stage move, Offer, Hire | `POST /organizations/:id/members` |
| **Assessments/Interviews** | `F-08`, `F-88` | Challenge Arena, Submission/eval, Interview scheduling/scorecards | Simulated challenge runner, Rubric scoring | Server-side assessment AI restriction (`SSOT.md` §3.2) |
| **Messaging/Notifications** | `F-10`, `F-14`, `F-29` | Direct threads, Notification inbox, Email digests | Thread creation, Read receipts, Brevo outbox/worker | `background_jobs` leased claim, opt-in `EMAIL_PROVIDER` |
| **Billing/Admin** | `F-16`, `F-17`, `F-35` | Stripe Checkout/Portal, Webhooks, Admin audit, Feature flags | Signed webhook verification, Subscription reconciliation, Audit log | `BILLING_MODE=disabled` default, `admin_audit_logs` durable table |

---

## 2. User Hierarchy (Roles, Permissions, Access Policies)

- **Authorization Chain (`SSOT.md` §5.1):** `IDENTITY → ROLE → PERMISSION → RESOURCE OWNERSHIP → TENANT / WORKSPACE → PURPOSE / CONTEXT → POLICY DECISION` (server-side, deny-by-default).
- **Tier 1 (Base):** `ROLE_USER`, `ROLE_RECRUITER`, `ROLE_ADMIN`.
- **Tier 2 (24 Contextual Workspace Roles):** Candidate, Recruiter, Hiring Manager, Interviewer, Org Admin, Agency Recruiter, Finance Admin, Support Agent, Moderator, Platform Admin, Service Account, Instructor, Mentor, Course Author, Institution Admin, Department Admin, Faculty/Proctor, Managed Learner, Billing/Procurement Manager, Student, Peer Reviewer, Contest Participant, Content Author, Company Reviewer.
- **Personas (`P-A`–`P-T`, omitting `P-P`):** 19 personas (`SSOT.md` §5.5).
- **Doc Status:** `CONFLICTED` / `PARTIALLY_DOCUMENTED` (`V61-05`, `OPEN-44`).

---

## 3. Journey Hierarchy (`J-01`–`J-28`)

- **Journey Contract (`SSOT.md` §5.2):** `ENTRY → DISCOVERY → ONBOARDING → SETUP → FIRST VALUE → CORE WORKFLOW → SUCCESS → FOLLOW-UP → RETENTION`.
- **Recovery Contract (`SSOT.md` §5.3):** `ERROR → DETECTION → EXPLANATION → RECOVERY OPTION → RETRY / ALTERNATIVE → RESOLUTION`.

| ID | Name | Persona | Terminal Outcome | As-Built Status |
| --- | --- | --- | --- | --- |
| `J-01` | Learn → Prove → Showcase | `P-A`, `P-B` | Portfolio with verified signals | Partial |
| `J-02` | Apply → Track → Hire | `P-A`, `P-B` | Offer accepted | Core implemented |
| `J-03` | Post → Source → Hire | `P-C`, `P-E`, `P-S` | Offer extended | Partial |
| `J-04` | Org Setup → Team → Launch | `P-C`, `P-E` | First hire | Partial |
| `J-05` | Profile → Network → Referral | `P-A`, `P-B` | Referred hire | Partial |
| `J-06` | AI Career Path: Gap → Plan → Execute | `P-B` | Gaps addressed | Partial |
| `J-07` | Creator: Author → Publish → Monetize | `P-G` | Revenue | Partial |
| `J-08` | Mentor: Match → Guide → Impact | `P-H` | Impact measured | Not built |
| `J-09` | Institution: Cohort → Place → Track | `P-I` | Placement reported | Not built |
| `J-10` | Agency: Multi-Org → Pipeline → Bill | `P-F` | Client invoice | Not built |
| `J-11` | Extension: Install → Local-First → Sync | `P-A` | Profile diff applied | `UNKNOWN` |
| `J-12` | B2B2C Graduation Flywheel | `P-I`, `ML` | Independent candidate | Not built |
| `J-13` | Institutional Media Authoring | `P-G`, `P-K` | Course assigned to batch | Not built |
| `J-14` | Institutional Procurement & Licensing | `P-J` | Seats provisioned | Not built |
| `J-15` | Faculty: Teach → Monitor → Intervene | `P-K` | At-risk students intervened | Not built |
| `J-16` | Corporate L&D: Mandate → Track → Certify | `P-L`, `P-T` | Certification + HRIS sync | Not built |
| `J-17` | LinkedIn Migration On-ramp | New user | Native account complete | Partial |
| `J-18` | Creator: Author → Publish → Sell → Payout | `P-G` | Monthly settlement | Partial |
| `J-19` | Self-Paced Learner: Discover → Certify | `P-M` | Path enrolled | `UNKNOWN` |
| `J-20` | Learner: Path → Courses → Capstone → Cert | `P-M` | Program certificate | `UNKNOWN` |
| `J-21` | Contestant: Register → Compete → Rank → Certify | `P-Q` | Certification badge | `UNKNOWN` |
| `J-22` | Researcher: Company → Reviews → Compare → Apply | `P-O` | Apply started | `UNKNOWN` |
| `J-23` | Author: Post → Engage → Article → Newsletter | `P-N` | Audience established | `UNKNOWN` |
| `J-24` | Reviewer: Write → Moderate → Publish → Response | Verified user | Published review | `UNKNOWN` |
| `J-25` | Peer Reviewer: Assigned → Rubric Review → Feedback | Student | Grade finalized | `UNKNOWN` |
| `J-26` | Career Switcher: Assess → Plan → Transition | `P-R` | Role transition confirmed | Partial |
| `J-27` | Hiring Manager: Define → Assess → Hire → Track | `P-S` | Post-hire outcome recorded | Partial |
| `J-28` | Skills Analyst: Analyze → Recommend → Measure | `P-T` | Learning program impact reported | `UNKNOWN` |

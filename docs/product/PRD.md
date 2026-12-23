# TalentSphere product requirements

## Purpose

What the product is, who it is for, and what is in the first release, next, or not planned. How it is built is in [ARCHITECTURE](../ARCHITECTURE.md); the rules are in the [business-rule registry](../registries/BUSINESS_RULE_REGISTRY.md).

## 1. Product Definition

**TalentSphere helps people show checked work history and get hired on it.**

| Question | Answer |
| --- | --- |
| Who is it for in the first release? | Candidates, and recruiters whose company the TalentSphere team has set up. Platform admins and moderators keep it safe |
| What can they do? | One journey, J-02: a person signs up, shows checked work history and applies for a job; a recruiter posts the job, reviews the application, talks to the person and makes an offer; the person accepts and the hire is recorded |
| What does it cost? | Nothing. The launch is free (ADR-027) |
| Where does it stand? | Not in production. The [launch list](../quality/OPERATIONS.md#launch-list) says what must be true first |
| What comes next, and what does not? | [Section 8](#8-ga-scope) |

**Long-term vision, not a release promise:** a PWA-first Career Operating System, centered on a Talent Graph and an Evidence Graph, that connects career goals, learning, proof, verification, opportunities, hiring and outcomes.

### North-star loop

```text
GOAL → GAP → LEARN → PRACTICE → PROVE → VERIFY
→ DISCOVER → MATCH → APPLY → INTERVIEW → OUTCOME
→ NEW EVIDENCE → NEXT ACTION
```

## 2. Problem

Career information is fragmented across profiles, learning systems, job boards, assessments, portfolios, networking tools and employer workflows. Users repeatedly translate the same experience into claims without a unified evidence trail.

TalentSphere is designed to reduce that fragmentation by treating evidence and outcomes as first-class objects.

## 3. Target Users

Candidate/learner, career switcher, professional, recruiter, hiring manager, employer admin, instructor/course author, institution admin/faculty, mentor/expert, moderator, verification operator, support, finance and platform admin.

## 4. Core Jobs-to-be-Done

### Candidate
- Understand readiness for a goal.
- Identify gaps.
- Learn what matters.
- Produce evidence.
- Discover relevant opportunities.
- Apply with stronger proof.
- Learn from outcomes.

### Recruiter
- Find candidates using relevant capability/evidence signals.
- Understand why a candidate matches.
- Communicate, interview and decide efficiently.
- Preserve auditable hiring workflow.

### Instructor
- Deliver learning.
- Assess progress.
- Generate trustworthy achievement evidence.

### Institution
- Manage cohorts and permissions.
- Connect learning outcomes to employability.
- Preserve learner privacy and lifecycle.

## 5. Product Value Proposition

The strongest product promise is not “more features.” It is **a coherent evidence-backed career loop** where every meaningful action can improve future career decisions.

## 6. Goals

1. Create a trusted career identity.
2. Turn activity into attributable evidence.
3. Connect learning to opportunities.
4. Improve the quality and explainability of matching.
5. Close the feedback loop from application outcomes to future action.
6. Preserve privacy and human control.

## 7. Non-goals

- General social-media clone.
- General HR/payroll suite.
- Autonomous hiring engine.
- Guaranteed jobs or salary outcomes.
- General non-career services marketplace.
- Hardware/OS platform.
- Mandatory dependency on LinkedIn/Udemy/Coursera/Glassdoor/HackerRank.

## 8. GA Scope

This section is the product roadmap. There is no other one: the [tracker](../governance/IMPLEMENTATION_TRACKER.md) says who does what, the [gap register](../governance/GAP_REGISTER.md) says what is wrong, and the [launch list](../quality/OPERATIONS.md#launch-list) says what must be true before real people use it.

| When | What |
| --- | --- |
| **Now** (`GA`) | The approved first release below: journey J-02 and 21 features. Their [acceptance criteria](../registries/FEATURE_REGISTRY.md#first-release-acceptance-criteria-21-features) are in the feature registry |
| **Next** (`NEXT`) | J-01 starting out, J-03 sourcing, J-04 employer onboarding, J-26 career change, with their features. [What to settle first](../registries/FEATURE_REGISTRY.md#what-next-features-need-first) |
| **Later** | Nothing is committed. A feature without a release decision stays in the [registry](../registries/FEATURE_REGISTRY.md) as an idea |
| **Not planned** | The [parked features](#parked-features) and paid billing (F-16), until the owner decides otherwise, and everything in section 7 |

### Release-scope rules

Each release has an explicit list of feature IDs and journey IDs that the owner approved. A feature or journey that is not on the list is not in the release. The 173-feature portfolio is an inventory, not a commitment.

| Release classification | Meaning |
| --- | --- |
| `GA` | Explicitly approved for the named general-availability release; all release gates apply. |
| `NEXT` | Approved for the next delivery increment, but not part of the current release. |
| `LATER` | Retained in the product portfolio without a committed release. |
| `DEFERRED` | Deliberately excluded until its stated dependency or decision is resolved. |
| `OUT_OF_SCOPE` | Not admitted to the product/release scope. |

These classifications describe release membership, not implementation or verification status. Do not infer membership from a feature's priority or phase, from a registry row, or from a screen or route that exists.

A scope change names the affected features and journeys, dependencies, user outcomes, acceptance criteria, effects on data, security and privacy, and effects on operations. Record it here, in a decision record and in the tracker. Do not silently promote a proposed, parked or partly built capability into GA.

### Approved first release (2026-12-22)

Approved by the owner on 2026-12-22 ([ADR-051](../engineering/DECISIONS.md#adr-051--first-release-scope-and-two-application-rules)). This records what the release contains. It does not say that the work is finished or accepted.

**The promise:** a person signs up, shows checked work history, and applies for a job; a recruiter posts the job, reviews the application, talks to the person and makes an offer; the person accepts and the hire is recorded.

| Classification | Journeys | Features |
| --- | --- | --- |
| `GA` | J-02 | **Account and shell:** F-01, F-02, F-03, F-15, F-21. **Profile and proof:** F-12, F-13, F-60, F-84, F-94, F-96. **Find and apply:** F-04, F-25, F-36. **Post and review:** F-05, F-06, F-56. **Talk and be told:** F-10, F-14. **Safety:** F-17, F-24 |
| `NEXT` | J-01, J-03, J-04, J-26 | F-07, F-08, F-09, F-26, F-32, F-52, F-91, F-95, F-102, F-112. F-08 also waits for a real code runner (T-013, ADR-021) |
| `DEFERRED` | J-27 | F-16 (ADR-027: the launch is free) and every [parked feature](#parked-features) |

Everything else has no release decision and is therefore not in the release.

Two rows were made clear on 2026-12-23, under the authority that the owner gave for this documentation work. F-95, the career goal, belongs to `NEXT` because J-26 uses it. "Go to page", the built part of F-20, counts as part of F-21; searching jobs or people does not. The first release stays at 21 features.

**Conditions set with the approval:**

- A profile does not have to be 70% complete to apply (BR-061 and BR-037 are dropped for this release).
- A candidate may apply again after withdrawing or being rejected, with no waiting period (BR-15 changed).
- Before launch there must be a way to report abuse and a basic moderation screen (T-103).
- `NEXT` features are not shown in the menus until they are accepted (T-102). Released pages do not link to them either (T-109).

What must still be done or accepted before launch is one list, in [OPERATIONS.md §8](../quality/OPERATIONS.md#launch-list). Faults inside the GA features are in the [gap register](../governance/GAP_REGISTER.md).

### Parked features

Each has code and tests but no screen, and its data is mostly lost when the API restarts. In staging and production its routes answer 404 unless an admin turns the flag on (`PARKED_FEATURES` in `packages/domain/src/admin.ts`, routes in `apps/api/src/parked.ts`). Decision [TPD-04](../engineering/DECISIONS.md#product-decisions-tpd-01-to-tpd-11).

| Parked | Why |
| --- | --- |
| Behavioural scoring, talent segments, transition probability | They predict a person's worth for hiring. SSOT Amendment E keeps them out until a governance, fairness and legal review |
| Reputation, XP, badges, leaderboard, activity scores | They count activity, not proof, and add pressure to compare. Badges for finished, checked results could return |
| Salary benchmarks, skill forecasts, learning impact | The figures are not computed from real data. Hidden until they are, with the minimum group size of ADR-028 |
| Interviews and scorecards, job templates, talent pools, application feedback, referrals, warm introductions | No screen |
| Alumni networks, peer endorsements | No screen |
| Career assistant | No language model behind it, and no screen |
| Product analytics, search history | The web app sends no events; searches are not recorded |

A general social feed is not parked but refused: section 7 says no to a social-media clone.

### Stabilize before expanding (owner direction, 2026-12-20)

The default work is to finish and harden the approved release, not to add features: correct defects, close security and privacy gaps, prove that data survives, complete J-02, and improve reliability, accessibility and monitoring. New capability outside the approved list waits for a recorded scope decision. A green CI run is not a decision to launch.

### Release planning hierarchy

Use this practical delivery hierarchy:

`Product → Domain → Capability → Feature → User story / use case → Acceptance criteria → Engineering task`.

Do not require a separate backlog item for every field, control, validation or error branch. Cross-cutting journeys, rules, screens, data, APIs, NFRs and tests are linked to features rather than forced into a single-parent delivery tree.

## 9. Product Metrics

### Primary
**Verifiable Career Progress**

### Supporting
- activation;
- goal creation;
- skill coverage;
- evidence creation;
- verified evidence;
- learning completion;
- assessment improvement;
- qualified applications;
- interviews;
- offers;
- hires;
- outcome feedback;
- retention.

### Business
- paid conversion;
- recurring revenue;
- gross margin;
- infrastructure cost;
- AI cost by capability;
- enterprise expansion;
- support burden.

## 10. Product Rules

- Evidence is stronger than unsupported self-claims.
- Matching is explainable.
- AI is governed.
- Assessment AI restrictions are enforceable server-side.
- Free users do not create unplanned paid AI cost.
- Privacy is purpose-bound.
- Popularity is not professional credibility.
- Anomalies require review, not automatic guilt.

## 11. Feature Portfolio

The canonical 173-feature register, its dependency metadata and the current implementation status of each feature live in [`FEATURE_REGISTRY.md`](../registries/FEATURE_REGISTRY.md). Feature-specific implementation contracts live with the feature/domain artifacts.

## 12. Product Acceptance

A product increment is accepted only when the user outcome, journey, security/privacy constraints, accessibility behavior, operational readiness and measurable acceptance criteria are satisfied. Release go/no-go evidence is recorded in [OPERATIONS.md §8](../quality/OPERATIONS.md#8-release); implementation, verification and release approval remain separate statuses.

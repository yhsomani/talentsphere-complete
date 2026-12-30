# AI Governance and Quality Blueprint

**Document ID:** DOC-AI-GOV-001  
**Status:** PROPOSED — policy and quality requirements  
**Owner:** AI Product Governance + Security + Privacy  
**Companion:** [Master Blueprint](../../specs/002-greenfield-ecosystem-blueprint/spec.md)

## 1. Product position

AI is an optional capability layer, not the product's source of truth. TalentSphere may use AI where it materially improves access, understanding, practice or administrative efficiency. It must not quietly convert uncertain model output into a verified fact or an unreviewable decision about a person.

## 2. Candidate use cases

| Use case ID | Candidate use case | User value | Initial decision | Key controls |
|---|---|---|---|---|
| AI-001 | Explain evidence and credential meaning | Understand source, strength, recency and limits | BUILD selectively | Grounded citations to records, no invented claim |
| AI-002 | Career goal and skill-gap assistant | Turn a goal into possible next steps | PILOT | Label inferred gaps, explain mappings and allow user correction |
| AI-003 | Learning path recommendation | Find suitable learning/practice resources | PILOT | Explain relevance, quality, accessibility and commercial bias |
| AI-004 | Study tutor / practice coach | Support learning with hints and feedback | PILOT | Safety, age scope, source grounding, escalation and no answer fabrication |
| AI-005 | Content-authoring copilot | Reduce authoring time | PILOT | Rights, factual review, accessibility and human publication approval |
| AI-006 | Assessment item drafting | Draft questions and rubric candidates | RESTRICTED PILOT | Expert validation, leakage, difficulty and bias testing before use |
| AI-007 | Submission feedback assistant | Offer formative feedback | PILOT | Rubric grounding, confidence, human review for consequential grades |
| AI-008 | Recruiter evidence summarization | Reduce review burden | RESTRICTED PILOT | Candidate-source citations, no ranking/rejection, reviewer verification |
| AI-009 | Job description quality assistant | Detect missing/ambiguous requirements | PILOT | Inclusive language checks, no legal guarantee, employer approval |
| AI-010 | Support agent drafting | Improve response consistency | PILOT | Agent approves response; sensitive data minimized |
| AI-011 | Trust case triage | Prioritize potential harm | RESTRICTED | Human adjudication, false-positive monitoring, appeal |
| AI-012 | Translation and accessibility assistance | Make content easier to use across languages | PILOT | Human review for high-impact content, preserve meaning and layout |
| AI-013 | Integration and admin agent | Prepare routine workspace tasks | DEFER broad autonomy | Narrow tool scopes, confirmation, audit and rollback |
| AI-014 | Automated hiring/admission/sanction decision | Decide consequential outcomes | REJECT | No autonomous adverse decision |

## 3. Risk tiers

| Tier | Description | Required gates |
|---|---|---|
| A0 | No AI; deterministic low-risk utility | Normal privacy/security and QA review |
| A1 | Low-impact assistive drafting or search | Notice, user control, quality evaluation, logging and safe fallback |
| A2 | Personal recommendation or educational feedback | A1 plus data-purpose review, explanation, opt-out, bias/accessibility testing and correction |
| A3 | Output influences hiring, assessment, identity, finance, access, trust or institutional decisions | Formal risk review, documented human decision-maker, appeal, independent validation, subgroup testing, audit and owner approval |
| A4 | Autonomous high-impact decision or opaque behavioural/employment scoring | Prohibited by this proposal |

Assigned tiers (OD-A22): AI-001 A2, AI-002 A2, AI-003 A2, AI-004 A2, AI-005 A1, AI-006 A3, AI-007 A2, AI-008 A3, AI-009 A1, AI-010 A1, AI-011 A3, AI-012 A1, AI-013 A3, AI-014 A4.

An AI feature may move to a higher tier when context or user population changes. A feature must not self-classify or waive its tier.

## 4. Required AI feature contract

Every AI feature must have:

1. Feature ID, owner, purpose and allowed user population.
2. Model/provider, model version, prompt/system policy version and deployment date.
3. Data inventory, provenance, sensitivity, lawful basis, notice and retention.
4. Permission checks at retrieval and action time; no prompt text grants authority.
5. Explicit distinction between source fact, inference, suggestion and generated text.
6. Grounding/evidence requirements, citation format and abstention behavior.
7. Evaluation datasets with documented rights, consent and representative coverage.
8. Quality metrics: factuality, task success, calibration, coverage, refusal correctness and user correction.
9. Safety metrics: harmful output, prompt injection, data leakage, bias, harassment and unsafe autonomy.
10. Human review/override, appeal and incident route appropriate to the tier.
11. Rate limits, cost limits, latency/failure handling and degraded mode.
12. Monitoring, drift checks, red-team schedule, provider change control and kill switch.
13. User disclosure, feedback mechanism and control to disable optional personalization.
14. Versioned test scenarios and release acceptance.

## 5. Prohibited behaviors

- An AI-generated skill, credential, employment history or work artifact is presented as independently verified.
- A hidden model score autonomously rejects, hires, admits, disciplines, sanctions, verifies or denies an appeal.
- Sensitive attributes are inferred or used for targeting, ranking or eligibility without a separately approved lawful and ethical basis.
- Model training or provider retention uses personal evidence, candidate records, messages or submissions without explicit approved basis and disclosure.
- A retrieved document, profile, email, webpage or uploaded artifact can override system policy or authorize tool use.
- An agent performs payment, payout, deletion, public sharing, permission grant or high-impact action without the required user confirmation and controls.
- A recommendation hides sponsored placement, business incentives or uncertainty.
- A model output silently changes an authoritative source record.

## 6. Agent and tool authority model

Each assistant/agent is a machine principal with:

- A named owner and allowed purpose.
- User-delegated, time-limited scopes.
- An allowlist of tools and resources.
- A separate read/write permission set.
- A confirmation policy for external or irreversible actions.
- Per-action audit records containing actor, user, context, tool, target, input reference, output, decision and idempotency key.
- Rate, spend and concurrency limits.
- Prompt-injection and untrusted-content boundaries.
- Revocation and emergency stop controls.

An agent must not assume authority from role labels written in a prompt or retrieved content. The authoritative permission system decides.

## 7. Quality and verification

- Test source grounding with deliberately conflicting, stale and missing evidence.
- Test false certainty, unsupported citations, refusal and escalation.
- Test cross-tenant prompt injection, retrieved-content instruction attacks and data exfiltration.
- Test bias by relevant subgroup where legally and ethically permitted, including accessibility and language.
- Test candidate/learner correction and explanation comprehension.
- Test model/provider outage, timeout, partial output and fallback.
- Test model drift and model-version changes before rollout.
- Test user control and deletion effects on stored prompts, logs and provider data.
- Independently review A3 features; do not let the feature owner approve their own high-risk control.

## 8. AI-specific acceptance criteria

A release cannot open an AI feature unless its tier, owner, data purpose, model/provider terms, evaluation suite, risk review, monitoring, human oversight, fallback, incident response and user disclosure are approved. A model benchmark score alone does not establish product safety or utility.

## 9. Open decisions

The owner must decide which AI use cases are within scope and fund independent risk review. Counsel and privacy/security specialists must review applicable automated decision, data protection, copyright, consumer protection and employment obligations in each launch jurisdiction. Vendor selection and model terms remain open.

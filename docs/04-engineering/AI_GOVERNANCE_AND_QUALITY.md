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


## 10. FreeRide due diligence — local developer tooling only

**Classification:** supporting evaluation; non-authoritative for product/provider selection.  
**Decision status:** NOT APPROVED for production inference or processing TalentSphere user data.

This section records a source-based assessment of FreeRide 1.x and FreeRide v3. It does not select an AI supplier, change the approved AI feature scope, or authorize external processing. Section 9 remains controlling: vendor selection and model/provider terms are open. Only a formal owner decision in the Decision Register can settle that choice.

### 10.1 What the two versions actually do

| Dimension | FreeRide 1.x | FreeRide v3 |
| --- | --- | --- |
| Product shape | OpenClaw skill/CLI that discovers OpenRouter free models and writes a primary model plus fallbacks into openclaw.json | Local HTTP gateway on 127.0.0.1:11343 with OpenAI-compatible and additional agent protocol routes |
| Runtime role | Configuration helper; OpenClaw performs request-time fallback. An optional watcher probes and rotates a FreeRide-owned primary | A running gateway chooses provider/key/model candidates and retries before it emits a successful response |
| Provider scope | OpenRouter by default; Groq, Gemini and Cerebras are opt-in in the inspected 1.x README | OpenRouter, Groq, NVIDIA NIM, Cloudflare Workers AI, Hugging Face, Cerebras, Ollama and additional spec/plugin providers in the inspected source |
| Client scope | OpenClaw | OpenClaw, Aider, Continue, Hermes, OpenCode, CLI wrappers and other compatible clients |
| Operational cost | No extra FreeRide gateway process; the optional watcher is a separate long-running process | Gateway/daemon must be running for requests to work |
| Main risk | Model list, provider compatibility and fallback quality depend on upstream availability and OpenClaw behavior | Larger provider and protocol surface; a local service, keys, telemetry and provider plugins must be governed |

**Assessment:** 1.x is the smaller choice when the only requirement is to configure OpenClaw. v3 is the more capable development gateway when multiple local agent clients need the same provider pool and request-level failover. Neither is a replacement for TalentSphere's authorization, consent, quota, audit, retention or AI safety layers.

The inspected 1.x source is Shaivpidadi/FreeRide at commit c29105b10fd0db321e864fd92bf152bd500da277. The inspected v3 source is Shaivpidadi/FreeRideV3 at commit e523ffdb7e1f307c768bd1ffa62ee09fa8771aaa; its freeride/__init__.py reports version 1.1.0. The supplied installation example pins freeride-gateway==0.4.0a28, which does not match that source version. **The availability and provenance of a published 1.1.0 package could not be confirmed during this review.** Do not blindly install the older pin or assume the repository version is a published PyPI artifact; verify the release, publisher and artifact before installation.

### 10.2 Free-tier claims and reliability limits

"Free" does not mean unlimited, reserved capacity or a service-level commitment.

- OpenRouter's current free-model limits are 20 requests per minute and 50 requests per day when the account has purchased less than USD 10 in credits; the daily ceiling rises to 1,000 after the purchase threshold, while the 20 RPM ceiling remains. Failed requests count toward the daily quota.
- OpenRouter's openrouter/free router selects free endpoints, but adding paid model fallbacks can incur charges. A zero-cost path must contain only explicitly free models/endpoints and must be checked for paid add-ons and provider changes.
- FreeRide v3 aggregates providers with different quotas, eligibility, regional restrictions and commercial terms. Some advertised provider tiers are limited, trial-based, require a payment method or are not free for every account. A fallback to another provider is not proof of zero cost.
- Availability, model context, tool calling and latency vary by provider and model. A successful text response does not prove that a model is suitable for structured output, tools, vision, assessment or any other TalentSphere use case.

For local experimentation, set a hard provider allowlist, keep paid providers and paid fallbacks out of the route, use provider-side spend controls where available, and monitor usage independently. Re-check upstream terms and limits before every material version upgrade.

### 10.3 Security, privacy and operations findings

1. **Local gateway trust boundary.** The inspected v3 source defaults to loopback (127.0.0.1) and documents that the gateway's local API is unauthenticated. Its inbound OpenAI-compatible API key is not an authorization boundary. Keep it on the same developer machine as OpenClaw; never bind it to 0.0.0.0, expose it to a LAN, reverse proxy or public internet, or treat its local endpoints as a production API.
2. **Telemetry is enabled by default.** The inspected v3 implementation sends an initial aggregate beacon after startup and then an hourly beacon, including a persistent per-install UUID, software version, operating system, aggregate token/request counts, provider names and uptime. Its documented payload excludes prompts, completions, model IDs, API keys, hostname and IP. That is still usage telemetry tied to a persistent installation identifier. Disable it with freeride telemetry off before starting the gateway if the developer does not explicitly accept it; inspect freeride telemetry before changing that choice.
3. **Provider plugins are not sandboxed.** The v3 security policy states that third-party provider plugins execute in-process. Installing one gives its code the gateway process's privileges. Do not install unreviewed provider plugins.
4. **Secrets and logs.** v3 writes local state with owner-only mode 0600 where supported, but Windows permissions are best-effort and existing files still need review. Keep provider keys in the local FreeRide environment file or approved secret store, never in Git, TalentSphere config, issue comments or agent prompts. Do not enable verbose logging for real user content; upstream warns that verbose mode may log request and response bodies.
5. **Streaming and failover.** A gateway can try another provider before response bytes have been sent. Once a stream has started, it cannot transparently replace bytes already delivered; callers still need explicit error/retry handling and idempotency where a request may be repeated.
6. **Version/provenance mismatch.** The v3 repository source reports 1.1.0, while the supplied README command pins 0.4.0a28. The GitHub repositories inspected did not publish a GitHub Release entry. Verify the actual package artifact and its provenance instead of relying on a pasted README command or an unpinned installer.

### 10.4 TalentSphere integration boundary

**Permitted evaluation scope:** a developer may use FreeRide locally with synthetic prompts to assist coding or documentation work, subject to the local security controls above.

**Not permitted by this assessment:**

- Do not route candidate, learner, recruiter, employer, institution or staff prompts, profile fields, skills, resumes, applications, assessment content, messages, credentials, uploaded files or other personal/confidential TalentSphere data through FreeRide or its providers.
- Do not point apps/api, apps/worker, production, staging, hosted CI or a shared development environment at a developer's FreeRide endpoint.
- Do not replace the existing TalentSphere AI gateway or bypass its server-side authentication, entitlement quota, assessment prohibition, consent checks, data minimization, provenance, audit, retention, deletion or kill-switch requirements.
- Do not treat FreeRide's model ranking or provider health as evidence of factuality, fairness, safety, data residency or fitness for a TalentSphere feature.

A future product integration is an R3 change because it introduces an external AI provider and may process personal data and secrets. Before implementation, the owner must approve the exact use case, user population, data categories, lawful basis/consent, provider and subprocessor terms, retention/training settings, residency, cost ceiling, model allowlist, evaluation suite, monitoring, fallback, incident response and rollback. Security/privacy review and independent validation are required. An OpenClaw developer-tool setup does not satisfy these gates.

### 10.5 Local OpenClaw setup — operator procedure, not run by CI

Run this only on the developer's own machine, with OpenClaw already installed. Keep OpenClaw and FreeRide on the same host so the gateway can remain loopback-only.

1. **Choose one version only.** FreeRide 1.x and v3 both install commands named freeride (and freeride-watcher); do not install both into the same Python environment. Prefer an isolated tool environment such as uv tool or pipx. For OpenClaw-only model-list configuration, use 1.x. For a shared local gateway across multiple agent clients, evaluate v3.
2. **Verify the artifact before installing.** The supplied 0.4.0a28 pin is not consistent with the inspected v3 source's 1.1.0 version. Confirm that the exact package version exists, its repository commit matches the reviewed source, and its publisher/artifact provenance is acceptable. This review did not install a package or verify that the 1.1.0 artifact is published.
3. **Configure keys locally.** Use freeride init only after the artifact check. Store provider keys in ~/.freeride/.env; do not paste them into a chat or commit them. Use only the providers whose current terms have been reviewed.
4. **Disable telemetry unless explicitly accepted.** Run freeride telemetry off, then inspect freeride telemetry to confirm the setting. Do this before freeride serve.
5. **Start on loopback.** Run freeride serve --host 127.0.0.1 --port 11343. Do not override the host to a network interface. The v3 server's unauthenticated endpoints are for same-machine use only.
6. **Back up and bind OpenClaw.** Stop the OpenClaw gateway first. Copy ~/.openclaw/openclaw.json to a separate backup outside the repository. Run freeride bind openclaw and review its reported changes; the binder writes the models.providers.freeride and auth-profile configuration and selects a FreeRide primary. Follow the binder's current credential instructions.
7. **Validate and restart.** Run openclaw config validate, inspect openclaw models list, confirm the gateway health endpoint at http://127.0.0.1:11343/health, then run openclaw gateway restart. Send only a synthetic test prompt and verify the selected model/provider and cost. Restore the backup if validation or behavior is wrong.

For FreeRide 1.x, follow the currently published ClawHub skill instructions and preserve its openclaw.json backup/state files. Do not use its freeride auto or restore commands without reviewing the exact config diff first.

### 10.6 Evidence reviewed

- FreeRide 1.x source: [repository](https://github.com/Shaivpidadi/FreeRide), [model/config implementation](https://github.com/Shaivpidadi/FreeRide/blob/main/main.py), [package metadata](https://github.com/Shaivpidadi/FreeRide/blob/main/setup.py).
- FreeRide v3 source: [repository](https://github.com/Shaivpidadi/FreeRideV3), [security policy](https://github.com/Shaivpidadi/FreeRideV3/blob/main/SECURITY.md), [gateway server](https://github.com/Shaivpidadi/FreeRideV3/blob/main/freeride/server/app.py), [telemetry implementation](https://github.com/Shaivpidadi/FreeRideV3/blob/main/freeride/core/telemetry.py), [OpenClaw binder](https://github.com/Shaivpidadi/FreeRideV3/blob/main/freeride/binders/openclaw.py), [package metadata](https://github.com/Shaivpidadi/FreeRideV3/blob/main/pyproject.toml).
- OpenRouter: [free-model limits](https://openrouter.ai/docs/api_reference/limits), [free router and paid-fallback behavior](https://openrouter.ai/docs/cookbook/get-started/free-models-router-playground).
- OpenClaw: [OpenAI-compatible custom providers](https://docs.openclaw.ai/providers/openai-compatible).

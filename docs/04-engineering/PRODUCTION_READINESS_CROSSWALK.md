# Production-readiness crosswalk

**Status:** proposed documentation index and traceability aid  
**Scope:** supplied production-readiness requirements, interaction catalogue and launch checklist  
**As-of date for external legal-source check:** 2026-12-25

## 1. Purpose and authority

This document maps the production-readiness material supplied for TalentSphere to the existing canonical specifications. It is deliberately a crosswalk, not a second copy of those specifications.

The owner documents listed below remain authoritative. This file does not create a new technology mandate, change an existing acceptance criterion, approve a product or legal decision, or state that anything is implemented, tested or compliant. Where this crosswalk and an owner document differ, the owner document wins until the owner approves a change. Record unresolved conflicts in `docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md` and update the owner document after a decision.

The product blueprint is a greenfield target specification. A requirement being documented is not evidence that the control exists in software or has passed verification.

### Coverage labels

- **Covered:** an existing canonical document specifies the capability or control with an identifiable requirement, rule, pattern, control or acceptance test.
- **Partial:** the broad capability exists, but the exact implementation technique, lifecycle, measurable criterion or validation requested by the source still needs to be made explicit or verified.
- **Decision:** the capability is described, but its use, approval or product fit remains a recorded decision.
- **Open:** a material requirement was not confirmed in the documents inspected and needs an owner decision or a new requirement in its owning specification.

## 2. Supplied-source count

The source set contains 78 production-engineering prompts, 11 premium interaction records and 35 launch-readiness points.

| Set | Count calculation | Total |
|---|---:|---:|
| Part 1 | Performance 7 + UI 6 + security 6 + scalability 6 + reliability 7 | 32 |
| Part 2 | Performance 4 + UI 4 + security 4 + reliability 4 | 16 |
| Part 3 | Performance 4 + UI 7 + security 7 + scalability 6 + reliability 6 | 30 |
| Production-engineering prompts | 32 + 16 + 30 | **78** |
| Micro-interactions | MI-01 through MI-11 | **11** |
| Launch checklist | Items 1 through 35 | **35** |
| **Total mapped source items** | **78 + 11 + 35** | **124** |

## 3. Production-engineering requirements: all 78 mapped

### 3.1 Part 1 — 32 requirements

| # | Domain | Source requirement | Canonical owner and mapping | Coverage |
|---:|---|---|---|---|
| 1 | Performance | Redis caching | `docs/02-architecture/SYSTEM_ARCHITECTURE.md` §11 (cache hierarchy, TTL, invalidation, stampede control, private data rules) and DEC-10 (shared cache choice) | Covered; Redis is not a blanket mandate. Keep the provider choice conditional on the approved architecture and measured need. |
| 2 | Performance | Search-input debouncing | `docs/01-product/NFR.md` NFR-PERF-18: 250 ms configurable pause, cancellation of older requests and prevention of stale results | Covered |
| 3 | Performance | Image lazy loading | `docs/01-product/NFR.md` NFR-PERF-19 | Covered |
| 4 | Performance | Convert images to WebP | `docs/01-product/NFR.md` NFR-PERF-19; `docs/02-architecture/SYSTEM_ARCHITECTURE.md` §12 (AVIF/WebP with fallback, responsive renditions) | Covered; preserve format fallback and responsive-size requirements. |
| 5 | Performance | API pagination | `docs/02-architecture/API_SPECIFICATION.md` §5 (cursor pagination; default 25, maximum 100; cursor tied to filters) | Covered |
| 6 | Performance | Eliminate database N+1 queries | `docs/01-product/NFR.md` NFR-PERF-21; `docs/02-architecture/DATA_ARCHITECTURE.md` §8 (fixed query count and set-based related reads) | Covered |
| 7 | Performance | Brotli compression | `docs/01-product/NFR.md` NFR-PERF-20 (Brotli with gzip fallback and response exclusions) | Covered |
| 8 | UI quality | Skeleton loaders | `docs/03-experience/UX_SPECIFICATION.md` PAT-30; `docs/03-experience/DESIGN_SYSTEM.md` MI-03 and CMP-29 | Covered |
| 9 | UI quality | Optimistic UI | `docs/03-experience/UX_SPECIFICATION.md` PAT-29; shared API concurrency and idempotency rules in `docs/02-architecture/API_SPECIFICATION.md` §8 | Covered; optimistic mutations must preserve rollback/conflict behaviour from the owning pattern. |
| 10 | UI quality | Prevent layout shifts | `docs/01-product/NFR.md` NFR-PERF-05 and NFR-PERF-19; Design System MI-03 | Covered |
| 11 | UI quality | Responsive layouts | `docs/03-experience/UX_SPECIFICATION.md` experience principles; `docs/03-experience/DESIGN_SYSTEM.md` component rules; `docs/03-experience/ACCESSIBILITY.md` | Covered |
| 12 | UI quality | Proper empty states | `docs/03-experience/UX_SPECIFICATION.md` §11.1; Design System CMP-30 and MI-11 | Covered |
| 13 | UI quality | Smooth page transitions | `docs/03-experience/DESIGN_SYSTEM.md` §2.9 and MI-03; UX PAT-30 | Covered; transitions must remain subordinate to task completion and reduced-motion settings. |
| 14 | Security | Argon2id password hashing | `docs/02-architecture/SECURITY_SPECIFICATION.md` CTL-66 | Covered; parameters are starting values and must be rechecked against current guidance before release. |
| 15 | Security | Hide API keys and secrets | `docs/02-architecture/SECURITY_SPECIFICATION.md` CTL-28 and §8.6; `docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md` §9 | Covered |
| 16 | Security | RBAC | `docs/02-architecture/ACCESS_CONTROL.md` (role, capability, permission and scope catalogue); Security CTL-08/CTL-09 | Covered |
| 17 | Security | SQL injection prevention | `docs/02-architecture/SECURITY_SPECIFICATION.md` CTL-11 (server schemas and parameterized statements) | Covered |
| 18 | Security | Rate limiting | Security CTL-17; `docs/02-architecture/API_SPECIFICATION.md` §7 (rate classes and initial limits) | Covered |
| 19 | Security | Secure cookies | Security CTL-06 (`Secure`, `HttpOnly`, `SameSite`, host-bound and revocable session cookie) | Covered |
| 20 | Scalability | Horizontal scaling | `docs/01-product/NFR.md` NFR-SCAL-02/07; `docs/02-architecture/SYSTEM_ARCHITECTURE.md` §§22–24 | Covered; scale-out is subject to a measured bottleneck and approved capacity plan. |
| 21 | Scalability | Background job queues | System Architecture §10 (separated pools, leases, retry, idempotent handlers); API Specification §§8 and 11 | Covered |
| 22 | Scalability | Stateless servers | NFR-SCAL-02; System Architecture §§22–23 | Covered |
| 23 | Scalability | Load balancing | System Architecture §§22–24 (ready instances, draining, failure handling) | Covered |
| 24 | Scalability | Circuit breakers | System Architecture §23; `docs/02-architecture/INTEGRATION_SPECIFICATION.md` retry and failure classes | Covered |
| 25 | Scalability | Idempotency keys | `docs/02-architecture/API_SPECIFICATION.md` §8; NFR-REL-02 | Covered |
| 26 | Reliability | Automatic backups | `docs/02-architecture/DATA_ARCHITECTURE.md` §16; `docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md` §§10–11; NFR-REC-01–05 | Covered |
| 27 | Reliability | Structured logging | `docs/04-engineering/OBSERVABILITY_AND_RELIABILITY.md` §2 (registered structured fields and sensitive-data exclusions) | Covered |
| 28 | Reliability | OpenTelemetry request tracing | Observability and Reliability §2 (distributed trace propagation and spans); System Architecture observability decisions | Partial; retain the provider-neutral trace contract and verify the selected OpenTelemetry instrumentation/exporter as an architecture decision before implementation. |
| 29 | Reliability | API timeouts | `docs/04-engineering/ENGINEERING_STANDARDS.md` §4; System Architecture §23; API Specification §8 | Covered |
| 30 | Reliability | Integration tests | `docs/04-engineering/TEST_STRATEGY.md` §§2–5 and §8; Integration Specification per-flow tests | Covered |
| 31 | Reliability | Automated rollbacks | `docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md` §§4–7; ALT-04 in Observability and Reliability §5 | Covered; deployment automation and rollback must be evidenced at the release gate. |
| 32 | Reliability | Monitor p95 API latency | NFR performance targets; Observability and Reliability §§2–5 and ALT-03 | Covered |

### 3.2 Part 2 — 16 requirements

| # | Domain | Source requirement | Canonical owner and mapping | Coverage |
|---:|---|---|---|---|
| 33 | Performance | CDN integration | `docs/02-architecture/SYSTEM_ARCHITECTURE.md` §§4, 11–12 and failure modes; NFR-PERF-03/19 | Partial; edge delivery and caching are described, but provider selection and end-to-end CDN acceptance evidence remain subject to the architecture/vendor decision. |
| 34 | Performance | Database indexes | `docs/02-architecture/DATA_ARCHITECTURE.md` §§6–8 (concurrent index creation, query plans, indexed cursor keys, monthly index review) | Covered |
| 35 | Performance | Code splitting | `docs/01-product/NFR.md` NFR-PERF-12 (script-size budgets); System Architecture §6 (front-end rendering) | Partial; size budgets exist, but explicit route-level splitting, chunk-loading policy and a test for unused-code deferral should be added to the owning frontend/performance specification. |
| 36 | Performance | Database connection pooling | `docs/02-architecture/DATA_ARCHITECTURE.md` §8; System Architecture §23 (pool/bulkhead separation) | Covered |
| 37 | UI quality | Dark mode | `docs/03-experience/DESIGN_SYSTEM.md` §§1–3; MI-01 theme switching | Covered; preserve light, dark and forced-colour coverage. |
| 38 | UI quality | Toast messages | Design System CMP-22 and CMP-23; UX interaction patterns | Covered |
| 39 | UI quality | Clear form errors | `docs/03-experience/UX_SPECIFICATION.md` PAT-03; Design System CMP-04/CMP-05; Screen Specifications §3–4 | Covered |
| 40 | UI quality | Undo functionality | UX PAT-09; Design System CMP-22; MI-06 and MI-11 | Covered |
| 41 | Security | Two-factor authentication | Security CTL-02, CTL-04, CTL-05; Security §8.1–8.2 | Covered; passkey and step-up requirements are stronger/more specific than a generic optional 2FA prompt. |
| 42 | Security | Row-level security | Security CTL-21; Access Control §11; Data Architecture §2 | Covered |
| 43 | Security | Webhook signature verification | Security CTL-19/20; API Specification §11 | Covered |
| 44 | Security | Dependency updates | `docs/02-architecture/SECURITY_SPECIFICATION.md` §9.2–9.3; `docs/04-engineering/ENGINEERING_STANDARDS.md` §10 | Covered; keep patch prioritisation tied to exposure and severity. |
| 45 | Reliability | Error tracking | `docs/04-engineering/OBSERVABILITY_AND_RELIABILITY.md` §§1–2, §5 (error reports, release grouping, alerting) | Covered |
| 46 | Reliability | Feature flags | `docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md` §6; System Architecture configuration and operations sections | Covered |
| 47 | Reliability | Health checks | System Architecture §23 (`live` and `ready` semantics); Deployment and Operations §4 | Covered |
| 48 | Reliability | Staging-first deployment | `docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md` §§1 and 4; launch gates §17 | Covered |

### 3.3 Part 3 — 30 requirements

| # | Domain | Source requirement | Canonical owner and mapping | Coverage |
|---:|---|---|---|---|
| 49 | Performance | Browser caching | System Architecture §11 (content-hashed static assets, browser/edge lifetimes and invalidation); API Specification §4–5 | Covered |
| 50 | Performance | Parallel API calls | NFR-PERF-22 (independent requests parallel, dependent requests ordered, cancellation on navigation) | Covered |
| 51 | Performance | Virtual scrolling | NFR-PERF-17 (virtualised large lists, keyboard and screen-reader position preserved) | Covered |
| 52 | Performance | Prevent duplicate requests | System Architecture §6 (in-flight request sharing); NFR-PERF-22; API Specification §8 | Covered |
| 53 | UI quality | Retry on errors | UX §8; Design System MI-03/CMP-29; Engineering Standards §4; API failure semantics | Covered; retry only when bounded and safe to repeat. |
| 54 | UI quality | Button interaction feedback | Design System CMP-01/CMP-02 and component state rules | Covered |
| 55 | UI quality | Shared design tokens | Design System §2 (token system) and §9 (governance) | Covered |
| 56 | UI quality | Colour contrast | Design System §§2.2–2.4; Accessibility §§3–4 and §8 | Covered |
| 57 | UI quality | Keyboard navigation | `docs/03-experience/ACCESSIBILITY.md` §§3–9; Design System component-level keyboard rules | Covered |
| 58 | UI quality | Reduced motion | Design System §2.9 and MI records; Accessibility §3 | Covered |
| 59 | UI quality | Preserve scroll position | `docs/03-experience/UX_SPECIFICATION.md` PAT-31 | Covered |
| 60 | Security | CSRF protection | Security CTL-10; API Specification §3 | Covered |
| 61 | Security | Content Security Policy | Security CTL-13 | Covered |
| 62 | Security | Server-side input validation | Security CTL-11; API Specification §§2 and 6 | Covered |
| 63 | Security | Refresh-token rotation | Security §8.2 and CTL-18 | Covered |
| 64 | Security | Secure file uploads | Security CTL-15/16 and §8.5; System Architecture §12; design uploader CMP-14 | Covered; includes quarantine, content-based type checks, malware scanning, random keys, private storage, permission checks, safe conversion and access expiry. |
| 65 | Security | One-time password-reset links | Security §8.1 specifies one-time sign-in codes and CTL-05 specifies account recovery safeguards | **Open**; I could not confirm a complete password-reset-link contract covering token entropy, expiry, single use, session revocation, notification, anti-enumeration and abuse limits. Specify and test this in the Security Specification. |
| 66 | Security | Force HTTPS | Security CTL-65 (redirect to HTTPS, TLS and one-year HSTS with conditional preload) | Covered |
| 67 | Scalability | Autoscaling | NFR-SCAL-07; System Architecture §23 | Covered |
| 68 | Scalability | Database read replicas | `docs/02-architecture/DATA_ARCHITECTURE.md` §1; System Architecture scale stages and failure modes | Covered; replica lag and stale-read consequences remain part of the design. |
| 69 | Scalability | Exponential backoff | System Architecture §23; API Specification §11; Engineering Standards §4 | Covered; retry counts vary by synchronous request, event and provider job, and must not be collapsed into one global value. |
| 70 | Scalability | Object storage | Data Architecture §1; System Architecture §12 | Covered |
| 71 | Scalability | Large-table partitioning | Data Architecture §7 | Covered; partition only at the specified scale/maintenance thresholds. |
| 72 | Scalability | Backpressure | System Architecture §23 (queue depth/age thresholds, 429/503 and `Retry-After`) | Covered |
| 73 | Reliability | Graceful shutdown | System Architecture §23; Engineering Standards §4 | Covered |
| 74 | Reliability | Error boundaries | System Architecture §6 (independent page-area recovery and retry) | Covered |
| 75 | Reliability | Dead-letter queues | System Architecture §10; API Specification §11; NFR-REL-03; Observability ALT-09–12 | Covered |
| 76 | Reliability | Uptime alerts | Observability and Reliability §§3–5; external synthetic checks and runbooks | Covered |
| 77 | Reliability | Versioned database migrations | Data Architecture §6; Deployment and Operations §8; Engineering Standards §5 | Covered |
| 78 | Reliability | Load testing | NFR §§2–5; Test Strategy §§2–7; release gate in Deployment and Operations §17 | Covered |

## 4. Premium UI micro-interactions: all 11 mapped

The canonical owner is `docs/03-experience/DESIGN_SYSTEM.md` §2.9, which contains interaction records MI-01 through MI-11. `docs/03-experience/UX_SPECIFICATION.md` supplies the shared interaction patterns and constraints. The design-system records already define trigger, start, sequence, end, animation, duration/easing, reversal, errors, touch/pointer/keyboard behaviour, reduced-motion alternative, accessibility and performance for each interaction.

| Source interaction | Canonical record | Existing status / important constraint |
|---|---|---|
| Theme switching | MI-01 | Covered; choice supports light, dark and system, with no distracting full-screen wipe. |
| Progress indicators | MI-02 | Covered; show measured progress only. When progress is not measurable, show indeterminate progress and a truthful step label. |
| Skeleton transitions | MI-03 | Covered; skeleton occupies final layout and swaps without layout movement. |
| Input feedback | MI-04 | Covered; validation is associated with the field and never relies on colour alone. |
| Elastic overscroll | MI-05 | Covered; platform-native effect only, no custom scrolling implementation. |
| Swipe actions | MI-06 | Covered; only a secondary gesture, with visible pointer/keyboard alternative and undo. |
| Hold to confirm | MI-07 | Covered; early release cancels; keyboard confirmation remains available without a hold. |
| Floating toolbar | MI-08 | Covered; selection count is announced and focused content is not obscured. |
| Particle feedback | MI-09 | **Decision**; Design System labels this proposed and points to CF-21. Do not treat as approved or required until the owner decides. |
| Multi-selection stacking | MI-10 | Covered; count and outcome announced; menu/keyboard alternatives exist. |
| Empty-state transition | MI-11 | Covered; undo restores the last item; failed removal restores the row. |

## 5. Pre-launch governance checklist: all 35 points mapped

The canonical launch gate is `docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md` §17. Supporting requirements live in the linked product, business-rule, data, security, accessibility and operational owner documents. A checklist tick is not proof: each launch item must have a named owner and evidence link, and counsel must review jurisdiction-specific legal questions.

| # | Source launch point | Canonical owner and mapping | Coverage |
|---:|---|---|---|
| 1 | Privacy policy | Security Specification §12; Deployment and Operations §17 | Covered as a required launch artifact; lawyer approval and publication evidence required. |
| 2 | Terms of service | Security Specification §12; Deployment and Operations §17 | Covered as a required launch artifact; lawyer approval and acceptance evidence required. |
| 3 | Unsubscribe mechanism | Deployment and Operations §17 (one-step marketing unsubscribe); notification/email rules in UX and platform features | Covered for marketing messages; verify each channel and message type before launch. |
| 4 | Compliant unsubscribe for marketing email | Deployment and Operations §17; Security Specification §12 | Covered; test that the control works and that suppression takes effect. |
| 5 | Data-retention limits | Data Architecture §§13–15; Data Dictionary retention classes; NFR privacy/recovery requirements | Covered |
| 6 | Remove misleading countdown mechanisms | Deployment and Operations §17 (no false countdown/scarcity claims); UX ethical principles | Covered |
| 7 | Eliminate manipulative countdown timers | Deployment and Operations §17; UX ethical principles | Covered |
| 8 | Keyboard navigation | Accessibility §§3–9; Design System component rules | Covered |
| 9 | Do not display third-party customer logos without authorisation | Deployment and Operations §17 (no unsupported customer-logo claims); licensing governance | Covered as a prohibition; evidence of logo permission remains a launch artefact. |
| 10 | Verify applicable legal and content requirements; source-video title unreadable | Security Specification §§11–13; Risks and Open Decisions §7 | **Open source item**; the video does not identify the exact legal/content label. Do not guess it. Resolve from the original source before claiming closure. |
| 11 | Verify image, font and code licences | Deployment and Operations §17; Security Specification §9.3/§12 | Covered |
| 12 | Remove dark patterns | UX Specification §§1, 3 and 9; Business Rules; Deployment and Operations §17 | Partial; ethical rules exist, but use a named pre-launch review across all commercial and consent flows and record findings. |
| 13 | Label AI-generated content where appropriate | Security Specification §8.11, CTL-36/37; Business Rules AI provisions; IT Rules 2026 applicability review below | Covered as a product principle; legal scope and exact label/metadata duties require counsel review. |
| 14 | Obtain explicit acknowledgement of applicable terms | Deployment and Operations §17; Business Rules consent rules; Data Dictionary consent record | Covered |
| 15 | Provide accessible links to privacy policy and terms | Deployment and Operations §17; Accessibility; Design System link rules | Covered |
| 16 | Establish a refund policy | Business Model; domain feature specifications for commerce/payments; Deployment and Operations §17 | Covered as policy scope; commercial values require owner approval. |
| 17 | Make subscriptions easy to cancel | Business Model; payment/entitlement features; Deployment and Operations §17 | Covered as a launch condition; verify end-to-end behaviour and cancellation evidence. |
| 18 | Stop collecting unnecessary personal information | Data Architecture §§2, 13–15; Security Specification §§7–8 | Covered |
| 19 | Remove fake reviews | Business Rules; Security Specification §8.12; Deployment and Operations §17 | Covered |
| 20 | Remove unsupported product and marketing claims | Business Rules; BRD assumptions; Deployment and Operations §17 | Covered |
| 21 | Parental consent before collecting children's data where required | Business Rules GEN-B06/07; Security Specification §8.14; Access Control guardian rules | Covered as a strict product rule; legal age/consent applicability needs counsel review. |
| 22 | Maintain evidence of terms acceptance | Data Dictionary consent record; Business Rules; Deployment and Operations §17 | Covered |
| 23 | Audit open-source licence obligations | Deployment and Operations §17; Security Specification §9.3 | Covered |
| 24 | Keep marketing consent separate from service consent | Business Rules GEN-B03/04; Security Specification §§8.15 and 12; Deployment and Operations §17 | Covered |
| 25 | Never claim SOC 2 certification without proof | Deployment and Operations §17; Security Specification §12 | Covered |
| 26 | Prevent unauthorised use of customer data | Business Rules; Data Architecture; Security Specification §§7–8 | Covered |
| 27 | Define customer-data use for AI training | Business Model; Business Rules; Security Specification §8.11 (supplier no-training and data controls) | Covered; contractual permission and legal basis must be verified for each provider/use case. |
| 28 | Disclose automatic subscription renewals | Business Model; commerce/payment feature specifications; Deployment and Operations §17 | Covered as a launch disclosure; price, period and renewal date require owner approval. |
| 29 | Audit third-party SDKs | Security Specification §9.3; Deployment and Operations §§9 and 17 | Covered |
| 30 | Establish data-processing agreements | Security Specification §§9.3 and 12; Deployment and Operations §17 | Covered as a launch prerequisite. |
| 31 | Prevent non-essential trackers before required consent | Business Rules; Security Specification §§7–8; Deployment and Operations §17 | Covered |
| 32 | Publish accurate subprocessor list | Security Specification §9.3; Deployment and Operations §17 | Covered as a launch prerequisite; list must match signed processor records. |
| 33 | Publish realistic uptime commitments | NFR; Observability and Reliability §§3–5; Deployment and Operations §17 | Covered; do not publish a commitment until measurement, dependencies, exclusions and approval are defined. |
| 34 | Remove hidden fees | Business Model; commerce/payment feature specifications; UX payment pattern; Deployment and Operations §17 | Covered |
| 35 | Publish genuine business contact information | Deployment and Operations §17; Security Specification §12 | Covered as a launch prerequisite; verify legal entity and contact channel. |

## 6. Specific gaps and owner actions

The following are the concrete gaps identified by this crosswalk. These are recommendations, not approvals.

| Gap | Why it remains open | Required owner action | Proposed owner document |
|---|---|---|---|
| Password-reset token lifecycle | One-time sign-in codes and account recovery exist, but a complete reset-link contract was not confirmed. | Specify token entropy, storage/hash, expiry, single use, invalidation after password change, session revocation, user notification, anti-enumeration response, rate limits, audit event and abuse tests. | `docs/02-architecture/SECURITY_SPECIFICATION.md` |
| Route-level code splitting | Bundle budgets exist, but an explicit route/chunk policy was not confirmed. | Define lazy loading for non-critical routes, critical-route preload rules, chunk-failure recovery, size budgets per route and browser verification. | `docs/01-product/NFR.md` and/or `docs/02-architecture/SYSTEM_ARCHITECTURE.md` (choose one owner) |
| CDN decision and evidence | Edge caching and public delivery exist in the architecture; a concrete supplier is not necessarily selected. | Keep provider-neutral requirements; record provider choice, purge propagation, private-content exclusion, origin protection, failover and cost evidence before procurement. | `docs/02-architecture/SYSTEM_ARCHITECTURE.md` |
| Dark-pattern governance | Product ethics and no-false-scarcity rules exist; a named audit of all commercial and consent journeys was not confirmed. | Add a repeatable review checklist and named reviewer to the public-launch gate; include subscription, cancellation, consent, upsell and marketing surfaces. | `docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md` or existing UX owner (avoid a second standalone policy) |
| MI-09 particle feedback | The design-system record calls it proposed and links CF-21. | Resolve CF-21 with the product owner; otherwise keep the effect out of implementation. | `docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md` and Design System |
| Source checklist item 10 | Original video title is unreadable in the supplied source. | Reinspect the original video/source and record the exact point; do not infer the missing title. | `docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md` |
| Legal source currency | Existing legal notes in the repository state that primary texts were not read. The primary instruments below have since been checked for this crosswalk, but not every applicable law has been reviewed. | Update the legal-source register with official texts, effective dates, applicability, reviewer and date; obtain qualified Indian counsel's advice before public launch and before entering another jurisdiction. | `docs/02-architecture/SECURITY_SPECIFICATION.md` and `docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md` |

## 7. India legal-source verification note

This is a planning note, not legal advice or a compliance conclusion. The platform must obtain qualified legal review of its actual roles, processing purposes, users, intermediary status, contracts and product surfaces.

### Digital Personal Data Protection Act and Rules

The Government of India commencement notification G.S.R. 843(E), dated 13 November 2025, phases commencement of the Digital Personal Data Protection Act, 2023. It brings specified provisions into force on publication, another specified group one year later, and the remaining listed group eighteen months later. The official Digital Personal Data Protection Rules, 2025, G.S.R. 846(E), dated 13 November 2025, similarly phases commencement: Rules 1, 2 and 17–21 on publication; Rule 4 after one year; and Rules 3, 5–16, 22 and 23 after eighteen months.

Using the Gazette date of 13 November 2025:

- the one-year date is **13 November 2026**;
- the eighteen-month date is **13 May 2027**.

As of 25 December 2026, the one-year tranche has reached its stated date, but the eighteen-month tranche has not. Do not state that every substantive Act provision or every Rule is already in force. Counsel must check the current consolidated legislation, corrigenda, later commencement notices and the exact provisions that apply to TalentSphere.

Official primary sources:

- [G.S.R. 843(E), commencement notification for the DPDP Act, 13 November 2025](https://egazette.gov.in/WriteReadData/2025/267647.pdf)
- [G.S.R. 846(E), Digital Personal Data Protection Rules, 2025, 13 November 2025](https://egazette.gov.in/WriteReadData/2025/267650.pdf)

### IT Rules amendment on synthetically generated information

The Ministry of Electronics and Information Technology notified G.S.R. 120(E) on 10 February 2026. The Gazette states that the amendment comes into force on **20 February 2026** and introduces definitions and intermediary due-diligence provisions concerning synthetically generated information (SGI). The amendment includes specific exclusions for ordinary or good-faith editing and certain routine content creation; the legal definition is not equivalent to “any AI-assisted content”.

TalentSphere's user-generated content, community, messaging, media-upload and AI-assisted features warrant counsel's assessment of intermediary role, applicability, user declarations, technical verification, labels, metadata and takedown/complaint workflows. The existing security specification already contains AI labelling and moderation clocks; verify those requirements against the exact Gazette text and the platform's legal classification rather than assuming they are sufficient.

Official primary source: [G.S.R. 120(E), IT (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026](https://www.meity.gov.in/static/uploads/2026/02/f55fe52418b03f58b0669f6a8bc03b6d.pdf).

## 8. Documentation-consolidation decisions

The repository already has a detailed subject-owner hierarchy in `SSOT.md` and `docs/INDEX.md`. Retain it. This crosswalk is the one additional document proposed by this package.

Do **not** consolidate the nine feature-domain specifications, nine API parts, nine data parts, nine screen parts or nine backlog parts into one giant file. They have different readers and separately maintained domain detail; the parent index files already define shared conventions. Do not reproduce their acceptance criteria in this crosswalk.

Do **not** delete or rewrite these existing compatibility files during a documentation-only pass:

- `docs/engineering/API_CONTRACTS.md`
- `docs/PRICING.md`
- `docs/registries/FEATURE_REGISTRY.md`
- `docs/registries/BUSINESS_RULE_REGISTRY.md`

`docs/INDEX.md` explicitly says automated tests still read these paths and that they are legacy test inputs rather than product authority. Their eventual retirement requires a separate change to the dependent tests and repository references, which is outside this documentation-only package.

Do not remove `.claude/skills/` merely because matching skill files exist under `.agents/skills/`; the repository explicitly describes the Claude directory as an identical host-specific mirror. Do not edit `.claude/settings.json`, `.gemini/settings.json`, workflows or validator scripts in a documentation-only change.

## 9. Governance and implementation guidance

1. Read `SSOT.md` before editing any specification. Change the existing owner document rather than creating a competing source.
2. Use this crosswalk only to find the canonical source requirement. Acceptance criteria, technical values and lifecycle rules remain in their owning documents.
3. Do not mandate Redis, a CDN vendor, replicas, extra queues or horizontally scaled services without a measured need, cost analysis, failure model and recorded architecture decision.
4. Preserve the established modular application architecture unless approved evidence meets its documented extraction triggers.
5. Every requirement changed from **Partial**, **Decision** or **Open** must receive a canonical identifier and acceptance tests in its owner document. Then update the traceability matrix in `docs/05-project-management/REQUIREMENTS_TRACEABILITY.md`.
6. Legal statements must include jurisdiction, official source, publication/effective date, applicability, verification status and counsel-review status. Never turn this planning note into a compliance claim.
7. A future implementation must be verified at the exact commit and release environment. Documentation status is not implementation status.

## 10. Verification checklist for this document

- [ ] Every one of the 78 engineering source prompts is mapped to a canonical owner.
- [ ] All 11 interaction IDs MI-01 to MI-11 are mapped.
- [ ] All 35 launch checklist points are mapped or explicitly left open.
- [ ] Open items are entered into their canonical owner documents after owner approval.
- [ ] Internal links resolve after this file is added to the repository.
- [ ] `SSOT.md` and `docs/INDEX.md` list this crosswalk as a navigation/traceability document.
- [ ] No application code, source configuration, dependencies, database, migration, CI/CD or deployment files were changed.
- [ ] No feature is described as implemented, tested, compliant or production-ready without evidence.
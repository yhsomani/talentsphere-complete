# Production-readiness crosswalk

**Status:** proposed documentation index and traceability aid  
**Scope:** supplied production-readiness requirements, interaction catalogue and launch checklist  
**As-of date for external legal-source check:** 2026-12-26  
**Launch-item titles:** read from the source video frames; the numbering matches [requirements traceability §7](../05-project-management/REQUIREMENTS_TRACEABILITY.md#launch-checklist)

## 1. Purpose and authority

This document maps the production-readiness material supplied for TalentSphere to the existing canonical specifications. It is deliberately a crosswalk, not a second copy of those specifications.

The owner documents listed below remain authoritative. This file does not create a new technology mandate, change an existing acceptance criterion, approve a product or legal decision, or state that anything is implemented, tested or compliant. The one exception is [§11](#11-as-built-cross-check), which records what the code did when it was checked at a named commit. Where this crosswalk and an owner document differ, the owner document wins until the owner approves a change. Record unresolved conflicts in `docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md` and update the owner document after a decision.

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
| 35 | Performance | Code splitting | `docs/02-architecture/SYSTEM_ARCHITECTURE.md` §6 (route-based lazy loading, shared-code reuse, chunk-failure recovery, preservation of unsaved input, per-route-group budgets checked in the pipeline); `docs/01-product/NFR.md` NFR-PERF-12 (startup script budgets) | Covered; route chunks load on navigation, route-group weight is budgeted, and stale-chunk recovery is defined. Verify on the browser build and exact release artifact. |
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
| 65 | Security | One-time password-reset links | Security §8.1 (conditional reset-link contract) and CTL-73; CF-22 in Risks and Open Decisions | **Decision / conditional**; the token lifecycle is specified if the owner approves link-based reset. CF-22 remains open, so the specification does not authorize enabling the flow. Until approved, CTL-05 and the existing code-based recovery path remain authoritative. |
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
| 1 | Privacy policy | Security Specification §8.15 and §12; Deployment and Operations §17 | Covered as a required launch artifact; lawyer approval and publication evidence required. |
| 2 | Terms of service | Security Specification §12; TRS-F07; Deployment and Operations §17 | Covered as a required launch artifact; lawyer approval and acceptance evidence required. |
| 3 | Cookie banner | Security Specification §8.15; CTL-71; Deployment and Operations §17 | Covered; banner obligation is open in CF-19. |
| 4 | Unsubscribe option in marketing e-mail | PLT-F01; Deployment and Operations §17 | Covered; the link expiry is open in CF-30. |
| 5 | Data-retention limits | Security Specification §8.16; Data Architecture §§13–15; Data Dictionary retention classes | Covered; open points in CF-20. |
| 6 | Colour contrast | Accessibility AX-09; Design System §2 | Covered; verify on every theme and in e-mail. |
| 7 | No fake countdown timers | UX Specification §10; Deployment and Operations §17 | Covered |
| 8 | Alternative text | Accessibility Specification | Covered; verify on published content. |
| 9 | Keyboard navigation | Accessibility AX-04; Design System component rules | Covered |
| 10 | Permission for third-party logos | Business Rules GEN-B55; Deployment and Operations §17 | Covered as a rule; no record field for the permission is defined yet. |
| 11 | Image, font and code licences | CTL-51; Security Specification §9.3 and §12; Deployment and Operations §17 | Covered |
| 12 | Data access and deletion requests | Security Specification §8.15; CTL-57; Deployment and Operations §17 | Covered; verify export and erasure end to end. |
| 13 | No dark patterns | UX Specification §10 (ED-01 to ED-16 and reviewer checklist); Deployment and Operations §17; G.S.R. 789(E) where e-commerce rules apply | Covered as an internal design gate; the review must be performed and evidenced for each applicable journey. Where counsel classifies TalentSphere as an e-commerce entity, the annual self-audit and prominently displayed certificate effective 1 January 2027 must also be assessed and completed. |
| 14 | Labels on AI-generated content | Business Rules GEN-B53; Security Specification §8.11, CTL-36/37; G.S.R. 120(E) note below | Covered as a product principle; the legal definition, exceptions, intermediary scope and exact label/provenance duties require counsel review. |
| 15 | Agreement to privacy policy and terms, both linked | Security Specification §12; information architecture §2; Deployment and Operations §17 | Covered; open points in CF-18. |
| 16 | Refund policy | PAY-B02; Security Specification §12; Deployment and Operations §17 | Covered as policy scope; commercial values require owner approval. |
| 17 | Easy cancellation | PAY-B15; Deployment and Operations §17 | Covered as a launch condition; verify end-to-end behaviour and cancellation evidence. |
| 18 | Only necessary data | Business Rules GEN-B06; Security Specification §8.15 | Covered |
| 19 | No fake reviews | Business Rules GEN-B56; Security Specification §8.12; Deployment and Operations §17 | Covered |
| 20 | No unsupported claims | Business Rules GEN-B56; Deployment and Operations §17 | Covered; no claims register is defined yet. |
| 21 | Parental consent where required | Business Rules GEN-B07; Security Specification §8.14; Access Control guardian rules | Covered as a strict product rule; legal age/consent applicability needs counsel review. |
| 22 | Records of terms acceptance | Security Specification §8.15; Data Dictionary consent record; Deployment and Operations §17 | Partial; the record of each accepted document version is open in CF-18. |
| 23 | Open-source licences | CTL-51; Security Specification §9.3; Deployment and Operations §17 | Covered |
| 24 | Separate marketing consent | Business Rules GEN-B54; Security Specification §8.15; Deployment and Operations §17 | Covered; the consent record lacks channel (CF-31). |
| 25 | No false SOC 2 claim | Business Rules GEN-B56; Security Specification §12; Deployment and Operations §17 | Covered |
| 26 | Copyright agent registration (DMCA) | Security Specification §8.6 and §12; Deployment and Operations §17 | Covered as a launch item; whether it applies needs counsel review. |
| 27 | No unauthorised AI training | Business Rules GEN-B57; Security Specification §8.11 | Covered; contractual permission and legal basis must be verified for each provider and use case (CF-31). |
| 28 | Disclosure of automatic renewal | PAY-B25; Deployment and Operations §17 | Covered as a launch disclosure; price, period and renewal date require owner approval. |
| 29 | Audit of SDKs and tracking | CTL-71; Security Specification §9.3; Deployment and Operations §17 | Covered |
| 30 | Data-processing agreements | Security Specification §9.3 and §12; Deployment and Operations §17 | Covered as a launch prerequisite. |
| 31 | Trackers wait for consent | CTL-71; Security Specification §8.15; Deployment and Operations §17 | Covered |
| 32 | Subprocessor list | Security Specification §9.3 and §12; Deployment and Operations §17 | Covered as a launch prerequisite; no publication page is defined yet. |
| 33 | Realistic uptime commitment | Business Rules GEN-B58; Observability and Reliability §§3–5; Deployment and Operations §17 | Covered; do not publish a commitment until measurement, dependencies, exclusions and approval are defined. |
| 34 | No hidden fees | Business Rules GEN-B40; Deployment and Operations §17 | Covered |
| 35 | Business contact details | Security Specification §12; Deployment and Operations §17 | Covered as a launch prerequisite; verify legal entity and contact channel. |

## 6. Specific gaps and owner actions

The following are the concrete gaps identified by this crosswalk. These are recommendations, not approvals.

| Gap | Why it remains open | Required owner action | Proposed owner document |
|---|---|---|---|
| Password-reset link decision | The conditional technical lifecycle is now specified in Security §8.1 and CTL-73; the choice to offer links remains unresolved in CF-22. | Owner decides whether link-based reset is offered. Until approved, retain the existing code-based flow and CTL-05. If approved, implement and verify CTL-73 before enabling it. | `docs/02-architecture/SECURITY_SPECIFICATION.md`; `docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md` |
| CDN decision and evidence | Edge caching and public delivery exist in the architecture; a concrete supplier is not necessarily selected. | Keep provider-neutral requirements; record provider choice, purge propagation, private-content exclusion, origin protection, failover and cost evidence before procurement. | `docs/02-architecture/SYSTEM_ARCHITECTURE.md` |
| MI-09 particle feedback | The design-system record calls it proposed and links CF-21. | Resolve CF-21 with the product owner; otherwise keep the effect out of implementation. | `docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md` and Design System |
| Legal source currency and applicability | A limited official-source check of the DPDP Act commencement notification, DPDP Rules 2025 commencement schedule and 2026 IT Rules amendment is recorded in this file and linked from the risk register. This is not a complete jurisdictional review and does not determine TalentSphere's legal role or compliance. | Maintain dated primary-source references; have qualified Indian counsel assess TalentSphere's actual processing, intermediary and product roles, later notices, required documents and launch obligations; repeat the review before entering another jurisdiction. | `docs/02-architecture/SECURITY_SPECIFICATION.md` and `docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md` |

## 7. India legal-source verification note

This is a planning note, not legal advice or a compliance conclusion. The platform must obtain qualified legal review of its actual roles, processing purposes, users, intermediary status, contracts and product surfaces.

### Digital Personal Data Protection Act and Rules

The Government of India commencement notification G.S.R. 843(E) stages commencement of the Digital Personal Data Protection Act, 2023: a specified subset on publication, another specified subset one year after publication, and the remaining listed provisions eighteen months after publication. The official Digital Personal Data Protection Rules, 2025, G.S.R. 846(E), separately provide that Rules 1, 2 and 17–21 commence on publication; Rule 4 after one year; and Rules 3, 5–16, 22 and 23 after eighteen months.

**Publication-date caution:** the official Gazette PDFs bear an issue/notification date of **13 November 2025**, while their e-Gazette identifiers contain **14112025**. The MeitY listings identify the Rules and enforcement timeline as published on 14 November 2025. The commencement clauses use the date of publication. This document does not resolve whether the legally operative publication date is 13 or 14 November 2025; counsel must verify the authoritative publication record before relying on an exact anniversary date.

| Date basis to be confirmed by counsel | One-year anniversary | Eighteen-month anniversary |
|---|---|---|
| Publication on 13 November 2025 | 13 November 2026 | 13 May 2027 |
| Publication on 14 November 2025 | 14 November 2026 | 14 May 2027 |

As of **26 December 2026**, the one-year tranche has passed under either date interpretation, while the eighteen-month tranche remains in the future under either interpretation. This does not mean that all Act provisions or Rules are in force. In particular, the Rule 6 security safeguards and Rule 7 breach-notification requirements are in the eighteen-month Rules tranche; Rule 4 is in the one-year tranche. Rule 8 and Schedule III contain purpose/class-specific retention provisions and must not be generalized into a universal three-year deletion rule. The Rules were also subject to a corrigendum, G.S.R. 892(E), dated 10 December 2025. Counsel must check the current consolidated legislation, corrigenda, later commencement notices, exact publication date and TalentSphere's actual role.


Official primary sources:

- [G.S.R. 843(E), commencement notification for the DPDP Act, 13 November 2025](https://egazette.gov.in/WriteReadData/2025/267647.pdf)
- [G.S.R. 846(E), Digital Personal Data Protection Rules, 2025, 13 November 2025](https://egazette.gov.in/WriteReadData/2025/267650.pdf)

### IT Rules amendment on synthetically generated information

The Ministry of Electronics and Information Technology notified G.S.R. 120(E) on 10 February 2026; the Gazette states that the amendment came into force on **20 February 2026**. It defines synthetically generated information (SGI) and sets due-diligence requirements for intermediaries that offer computer resources enabling creation, generation, modification, alteration, publication, transmission, sharing or dissemination of SGI. The amendment requires measures against unlawful SGI and prominent labels plus permanent metadata or other provenance mechanisms, to the extent technically feasible, for other covered SGI. It also contains exclusions for routine or good-faith editing, ordinary educational/training materials and accessibility or quality improvements that do not materially misrepresent or manipulate the underlying content. SGI is therefore not synonymous with every AI-assisted text, image or document.

The additional pre-publication user-declaration and verification provision in Rule 4(1A) is expressly directed to a **significant social media intermediary**. Do not apply that additional duty to every intermediary without classifying the service. TalentSphere's user-generated content, community, messaging, media-upload and AI-assisted features warrant counsel's assessment of intermediary role, feature scope, thresholds, user declarations, technical verification, labels, provenance, notices and takedown/complaint workflows. Verify each control against the Gazette text and the platform's actual legal classification.

Official primary source: [G.S.R. 120(E), IT (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026](https://www.meity.gov.in/static/uploads/2026/02/f55fe52418b03f58b0669f6a8bc03b6d.pdf).

### Consumer Protection (E-Commerce) (Amendment) Rules, 2026 and dark-pattern guidance

The Department of Consumer Affairs notified G.S.R. 789(E) on 9 September 2026. The Gazette states that the Consumer Protection (E-Commerce) (Amendment) Rules, 2026 come into force on **1 January 2027**. Among other changes, the instrument adds requirements for clear sponsored-listing disclosures, prior-price display (the lowest price in the preceding 30 days), non-misleading search ranking, seller identification on invoices, grievance handling, and an annual dark-pattern self-audit with a prominently displayed certificate. Some additional provisions are specific to marketplace e-commerce entities, including rules on use of collected consumer information and bundled fees.

The Central Consumer Protection Authority's Guidelines for Prevention and Regulation of Dark Patterns, 2023 are an official instrument. The CCPA's official guidelines/advisories page also lists a 5 June 2025 advisory concerning self-audits by e-commerce platforms. The 2026 E-Commerce Amendment's exact duties depend on whether TalentSphere is an “e-commerce entity” and/or “marketplace e-commerce entity” under the applicable definitions. Counsel must classify the business model and map each provision to the relevant TalentSphere journey before launch; do not assume every course, subscription or digital-service transaction automatically has the same marketplace obligations.

Official primary sources:

- [G.S.R. 789(E), Consumer Protection (E-Commerce) (Amendment) Rules, 2026](https://egazette.gov.in/WriteReadData/2026/276125.pdf) — effective 1 January 2027.
- [CCPA Guidelines for Prevention and Regulation of Dark Patterns, 2023](https://ccpa.doca.gov.in/files/The%20Guidelines%20for%20Prevention%20and%20Regulation%20of%20Dark%20Patterns%2C%202023_1732707717.pdf).
- [CCPA official Guidelines and Advisories](https://ccpa.doca.gov.in/guidelines) — includes the 5 June 2025 self-audit advisory for e-commerce platforms.

Official DPDP corrigendum: [G.S.R. 892(E), dated 10 December 2025](https://egazette.gov.in/WriteReadData/2025/268455.pdf).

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
- [ ] For the crosswalk in §§1–9: no application code, source configuration, dependencies, database, migration, CI/CD or deployment files were changed.
- [ ] No feature is described as implemented, tested, compliant or production-ready without evidence.

## 11. As-built cross-check

This section answers "does it work, and how do I check it myself?" for the engineering items the owner listed in five parts, and for every function area of the app. It describes the code, not the target. It approves nothing and is not proof of production readiness.

**Checked on:** local copies only; no staging or production system was tested. The first check ran at commit `07bcac0`. Rows marked **Fixed** were changed and tested again in the pull request that added this mark.

**Keep it true.** Whoever adds or changes something listed here, in the same pull request:

1. runs the check named in the row, and the tests of the function area in §11.6;
2. adds a test that fails without the change, where one can be written;
3. updates the row, including when the answer is now worse.

A row is evidence only for the code it was checked on. CI runs all test suites on every pull request, but it does not read this table.

### 11.1 Status words

- **Works:** present, and the named check passed.
- **Fixed:** missing or partial at the first check; now works.
- **Present:** the code is there and the ordinary tests pass, but this item was not tried on its own.
- **Partial:** some of it works; the row says what is missing.
- **Missing:** not in the repository.
- **Not applicable:** nothing in the app needs it today.
- **NOT RUN:** the check was not carried out, so the result is unknown.

### 11.2 Part 5: security scanning, scale, reliability and speed

| # | Item | Status | What was found | How to check |
|---:|---|---|---|---|
| 1 | DAST scan on staging | Missing; staging scan NOT RUN | No scan workflow, and no staging deployment is recorded. A passive ZAP baseline on a local copy (11 URLs) gave 0 failures, 3 warnings and 59 passes. The warnings: comments in the script bundle, `style-src 'unsafe-inline'` in the page policy, and a notice that this is a modern web app. An active scan was NOT RUN. | `zap-baseline.py -t <authorized staging URL>` from the official ZAP image |
| 2 | CORS allowlist | Fixed | A listed website got the CORS header; `https://evil.example` did not. Production now refuses to start when `CORS_ALLOWED_ORIGINS` holds `*`, `localhost`, plain `http`, a path or a trailing slash. | `pnpm exec vitest run production-config`; send a request with an unlisted `Origin` header |
| 3 | Webhook timestamp and ID | Works | The signature covers the timestamp, messages older than 300 seconds are refused, and a repeated event ID changes nothing, including when copies arrive together. | `pnpm exec vitest run billing stripe-billing`; `tests/pg/billing.test.ts` |
| 4 | Passwords hidden in logs | Fixed | Secret fields are hidden at the top of a log entry and one or two levels inside it. Anything deeper is still not covered, so whole payloads must not be logged. | `pnpm exec vitest run log-redaction log-safety request-log-fields`; list in `packages/domain/src/log-redaction.ts` |
| 5 | SBOM | Fixed | CI writes a CycloneDX list of all production packages and keeps it for 90 days. The dependency audit found no known vulnerabilities. | `pnpm sbom --sbom-format cyclonedx --prod`; `sbom` artifact of a CI run |
| 6 | Transactional outbox | Partial, improved | Emails, and events about applications, evidence, messages and moderation decisions, are now saved in the same transaction as the change: if the queue refuses the event, the change is refused too. Still queued afterwards, so they can be lost: new reports and appeals, billing, portfolio, resumes, connections, settings, and the parked features. The worker only acts on the three email events today; it just acknowledges the rest. | `tests/pg/event-outbox.test.ts`; `dispatchJob` in `apps/api/src` marks what is left |
| 7 | Saga | Partial | No general saga. Single steps are undone where needed: a failed upload record deletes its file, account erasure resumes after a failure, and an interview scorecard can be compensated. Changes within the database share one transaction. | `pnpm exec vitest run files erasure-resume erasure-file-failure technical-interview` |
| 8 | API versioning | Works, with one version | Every application route is under `/api/v1`. No automated check stops someone removing or changing a v1 route that an older client uses. | `pnpm exec vitest run api-server` |
| 9 | Request coalescing | Fixed for shared reads | 100 simultaneous `/ready` calls do 1 database check, and simultaneous `/api/v1/feature-flags` calls now share one query. Personal data is not shared between requests, on purpose. | `pnpm exec vitest run share-in-flight`; `tests/pg/writer-lease.test.ts` |
| 10 | CDC | Missing | There is no downstream system to feed. The architecture chooses an outbox and PostgreSQL queues instead, so item 6 comes first. | Not applicable until a downstream system is approved |
| 11 | BFF layer | Missing | The web app is the only client in the repository; there is no mobile app to serve separately. | Not applicable until a second client is approved |
| 12 | Graceful degradation | Partial | Uploads answer 503 without the virus scanner, email and Stripe can be off, a page crash stays on that page, and the web shell opens offline. The API does not start without its database, by design. | `pnpm exec vitest run files maintenance-mode email-delivery-gate`; browser: `offline-shell`, `reference-failures` |
| 13 | Expand-contract migrations | Partial | The rule is written in [Deployment and Operations §8](DEPLOYMENT_AND_OPERATIONS.md), applied files are protected by checksum, and all 73 migrations applied cleanly to an empty database. No check blocks a migration that drops or renames something in use. | `pnpm exec vitest run database-migrations`; `node scripts/check-new-hosted-migrations.mjs` |
| 14 | Synthetic monitoring | Missing | Described in [Observability and Reliability §7](OBSERVABILITY_AND_RELIABILITY.md). Only a manual script exists; nothing runs on a schedule. | `deploy/oracle/smoke.sh` against an authorized target |
| 15 | Disaster recovery drill | Partial; real drill NOT RUN | Backup and restore scripts and a [runbook](../../deploy/oracle/RECOVERY.md) exist, but its drill table is empty. A plain local dump and restore of a small seeded database kept every table's row count. That did not test the scripts, encryption, uploaded files or loss of the server. | Follow the runbook on an authorized host and fill in its drill table |
| 16 | Queue lag | Partial, improved | The admin page now shows the longest wait and the number of failed jobs, and calls the queue degraded after 10 minutes (ALT-12). Nothing sends an alert yet. | `tests/pg/event-outbox.test.ts`; `GET /api/v1/admin/health-diagnostics` as an administrator |
| 17 | Data reconciliation | Missing | Each Stripe webhook reads the current subscription from Stripe, but no job compares all records, so a webhook that never arrives is not noticed. | Compare Stripe and the subscription records by hand until a job exists |
| 18 | Performance budget | Fixed | CI now also fails when the first page view passes 120 kB or one page's script passes 10 kB (compressed). These, and the existing time limits (page 2000 ms, API 500 ms, interaction 1500 ms, layout shift 0.1), catch large regressions; they are not ratified targets. | `node scripts/check-bundle-size.mjs` after `pnpm build`; `pnpm test:performance` |
| 19 | Main photo priority | Not applicable | The app shows no photos or background photos. The main font is already preloaded. | Search `apps/web/src` for `<img` |
| 20 | Tree shaking | Fixed | Each page is now its own download. The first page view fell from about 170 kB to 109 kB compressed. If a page's file does not arrive, the app says so and offers a retry. | `pnpm build`; browser: `offline-shell` |
| 21 | HTTP/3 | Works on the Oracle setup | Caddy started its HTTP/3 listener and advertised it. No HTTP/3 client connection was made. On Coolify it depends on Traefik settings outside this repository. | `curl --http3 -I https://<host>` with an HTTP/3 build of curl |

Part 5 also lists six interface items:

| # | Item | Status | Where it is, or what is missing |
|---:|---|---|---|
| 1 | Breadcrumbs | Missing | Pages have a title and a way back. |
| 2 | Focus returns after a dialog | Works | `Modal.tsx`: browser test `navigation` |
| 3 | Saved table views | Missing | Saved job searches exist; tables have none. |
| 4 | Several languages | Missing | English only. Hindi needs approved translations. |
| 5 | Notification settings | Partial | The API stores the choices (test `notifications`); the settings page does not show them. |
| 6 | Live cursors | Missing | Nothing is edited by two people at once. |

### 11.3 Parts 1 to 3

The numbers are those of §3, which names the specification for each item.

| # | Item | Status | Where it is, or what is missing |
|---:|---|---|---|
| 1 | Redis caching | Missing | Reads come from memory in the one API process. Redis matters only with several processes; it needs DEC-10. |
| 2 | Search debouncing | Works | Learning waits for a pause in typing. Jobs searches when submitted. |
| 3 | Image lazy loading | Not applicable | The app shows no photos. |
| 4 | WebP images | Not applicable | The app shows no photos. |
| 5 | Pagination | Works | `apps/api/src/list-page.ts`; test `list-paging` |
| 6 | N+1 queries | Present | Core lists read from memory. No test counts queries for the others. |
| 7 | Brotli | Fixed | Caddy could only send gzip and zstd. The image build now adds Brotli copies: `scripts/precompress-web.mjs`. Confirmed on a real Caddy server. |
| 8 | Skeleton loaders | Works | `Loading` in `apps/web/src/components/ui/Feedback.tsx` |
| 9 | Optimistic UI | Missing | Buttons show progress and wait for the server's answer. |
| 10 | Layout shift | Works | Browser test limit 0.1: `performance` |
| 11 | Responsive layout | Works | Browser test `responsive` |
| 12 | Empty states | Works | `Empty` in `Feedback.tsx` |
| 13 | Page transitions | Missing | Pages change without animation. |
| 14 | Argon2id | Missing | Passwords use PBKDF2-SHA512 with 210,000 rounds, which is sound. Changing it is a sign-in change (R3). |
| 15 | Keys on the server only | Works | CI scans the web files: `scripts/check-client-secrets.mjs` |
| 16 | RBAC | Works | Tests `org-roles`, `route-authz-sweep`, `journey-authorization` |
| 17 | SQL injection | Works | Test `injection-defenses` |
| 18 | Rate limiting | Works | Tests `account-races-and-limits`, `rate-limit-config`. Counts are kept in one process. |
| 19 | Secure cookies | Works | HttpOnly, SameSite=Lax, and Secure when deployed: test `session-cookie` |
| 20 | Horizontal scaling | Missing | One API process per database, by design; a second refuses to write: `writer-lease`. |
| 21 | Job queue | Works | PostgreSQL queue and worker: `job-claim-fencing` |
| 22 | Stateless servers | Missing | The API keeps its read model in memory. Needs an architecture decision. |
| 23 | Load balancer | Not applicable | There is only one API process. |
| 24 | Circuit breakers | Missing | Outside calls have time limits, and emails retry with growing waits, but nothing stops calling a service that is down. |
| 25 | Idempotency keys | Works | Tests `checkout-idempotency`, `billing` |
| 26 | Automatic backups | Present; NOT RUN | `deploy/oracle/backup.sh` and a nightly timer; never run on a server. |
| 27 | Structured logs | Works | Test `request-log-fields` |
| 28 | OpenTelemetry tracing | Missing | Requests carry an ID in logs and answers, but there are no traces. |
| 29 | Timeouts | Works | API 60 s, browser 20 s, database: `statement-timeout` |
| 30 | Integration tests | Works | See §11.5 |
| 31 | Automatic rollback | Missing | Rollback is a written manual step. |
| 32 | p95 latency | Partial | Measured in browser tests only, not in a running service. |
| 33 | CDN | Missing | Needs a supplier and an account. |
| 34 | Database indexes | Present | In the migrations; no query plans were checked. |
| 35 | Code splitting | Fixed | `apps/web/src/lib/page.ts`; see item 20 in §11.2 |
| 36 | Connection pooling | Works | `apps/api/src/storage/index.ts` |
| 37 | Dark mode | Missing | Needs a second set of checked colours from the design owner. |
| 38 | Messages after an action | Works | Shown in the page, not as pop-up toasts: browser test `mutation-feedback` |
| 39 | Clear form errors | Works | Browser tests `field-limits`, `signup-failures` |
| 40 | Undo | Partial | Imports can be undone for 7 days. Other deletions ask first instead. |
| 41 | Two-factor sign-in | Missing | Needs a migration and a sign-in change (R3). |
| 42 | Row-level security | Works | Tests `private-data-rls` (security and PostgreSQL) |
| 43 | Webhook signatures | Works | Test `stripe-billing` |
| 44 | Dependency updates | Works | Weekly Dependabot; audit in CI |
| 45 | Error tracking | Missing | Server errors are only logged; browser crashes are not reported. Needs a supplier or a design. |
| 46 | Feature flags | Works | Tests `feature-flag-store`, `parked-features` |
| 47 | Health checks | Works | `/health`, `/ready`; containers restart by themselves |
| 48 | Staging | Missing | Files are ready; no staging deployment is recorded. |
| 49 | Browser caching | Fixed | Built files are kept for a year; the page and `sw.js` are checked each time. Confirmed on a real Caddy server: test `caddy-routing` |
| 50 | Parallel API calls | Works | `Promise.all` in the pages that need several answers |
| 51 | Virtual scrolling | Missing | Long lists are shown in steps instead: browser test `long-lists` |
| 52 | Duplicate requests | Works | `useAction` and idempotency keys: browser test `lost-replies` |
| 53 | Retry button | Works | `LoadError`: browser test `reference-failures` |
| 54 | Button feedback | Works | Browser test `mutation-feedback` |
| 55 | Design tokens | Works | `packages/ui`: test `design-token-colors` |
| 56 | Colour contrast | Works | Tests `web-shell`, `accessibility-axe` |
| 57 | Keyboard navigation | Works | Browser test `accessibility` |
| 58 | Reduced motion | Works | Browser test `accessibility` |
| 59 | Scroll position | Works | `useScrollMemory`: browser test `navigation` |
| 60 | CSRF | Works | Test `csrf-route-sweep` |
| 61 | CSP | Works | Browser test `content-security-policy` |
| 62 | Server-side input checks | Works | Test `malformed-input-sweep` |
| 63 | Refresh-token rotation | Not applicable | No refresh tokens: sessions end after 24 hours, and signing out cancels them. |
| 64 | Upload checks | Works | Type, size and virus scan: test `files` |
| 65 | One-time reset link | Works | Test `password-reset` |
| 66 | HTTPS | Works on the Oracle setup | Caddy gets the certificate and sends HSTS. |
| 67 | Autoscaling | Missing | Needs items 20 and 22 first, and a budget. |
| 68 | Read replicas | Missing | No measured need. |
| 69 | Backoff | Works | Test `background-jobs` |
| 70 | Object storage | Works | `apps/api/src/file-storage`; a real S3 service was NOT RUN |
| 71 | Table partitioning | Missing | No table is large enough to need it; would be a migration. |
| 72 | Backpressure | Partial | Uploads have a limit in progress at once; requests have rate and size limits. |
| 73 | Graceful shutdown | Works | Tests `api-lifecycle`, `worker-shutdown` |
| 74 | Error boundaries | Works | `RouteErrorBoundary`: a crash stays on its page |
| 75 | Dead-letter queue | Works | The `dead` job state, now counted on the admin page |
| 76 | Uptime alert | Missing | Needs a monitoring service and a phone number. |
| 77 | Versioned migrations | Works | Test `database-migrations` |
| 78 | Load test | Missing | No capacity figure exists. |

### 11.4 Part 4: more security, reliability and interface

| # | Item | Status | Where it is, or what is missing |
|---:|---|---|---|
| 1 | Web application firewall | Missing | Needs a supplier or an ingress decision. |
| 2 | DDoS protection | Missing | Rate limits only; a large attack needs protection in front of the server. |
| 3 | SSRF | Present | No code was found that fetches an address supplied by a user; outside calls go to fixed supplier addresses. |
| 4 | Encrypt sensitive data | Partial | Backups are encrypted, passwords and tokens are hashed. Database fields are not encrypted by the app. |
| 5 | mTLS between services | Missing | Services share a private container network on one host. |
| 6 | Signed URLs | Works | Short-lived file links: test `files` |
| 7 | Same sign-in error | Works | Test `api-security` |
| 8 | Sign-in devices | Partial | A person can sign out all other devices, but there is no list to choose from. A list needs a migration. |
| 9 | Gate in front of admin | Partial | Administrator role on every route; no separate network gate. |
| 10 | Outgoing traffic control | Partial | Containers are on separate networks; no list of allowed destinations. |
| 11 | Audit log | Partial | Admin, moderation, sign-in and application changes are stored: test `admin-audit`. Some other events are kept in memory only. |
| 12 | Several regions | Missing | Needs a budget and item 20 of parts 1–3. |
| 13 | Limit per customer | Partial | Limits per person or address and per plan; none per organization. |
| 14 | Cache stampede | Works for shared reads | See item 9 in §11.2 |
| 15 | Job priority | Missing | Oldest due job first. Would need a migration. |
| 16 | Event streaming | Missing | The PostgreSQL queue is the approved choice for now. |
| 17 | Archive old data | Partial | Old records are deleted by rule: test `retention`. Nothing is archived. |
| 18 | Service discovery | Not applicable | Container names are enough on one host. |
| 19 | Separate pools | Partial | The API and worker have their own pools; job kinds share one. |
| 20 | Materialized views | Missing | No slow report was measured; would be a migration. |
| 21 | Command palette | Works | `CommandPalette.tsx`: browser test `settings-page` |
| 22 | Onboarding tour | Missing | The dashboard suggests a next step instead. |
| 23 | Advanced options hidden | Present | Used on a few screens only. |
| 24 | Autosave | Partial | Job applications save by themselves: browser test `application-draft-autosave`. Other forms warn before leaving. |
| 25 | Long forms in steps | Missing | Forms are on one page. |
| 26 | Search filters | Works | Browser test `job-filters` |
| 27 | Deep links | Works | Browser test `navigation`; links survive sign-in |
| 28 | Tooltips | Missing | Buttons have visible text or a spoken name. |
| 29 | Bulk actions | Missing | Each item is handled on its own. |
| 30 | Local dates and currency | Works | Test `web-format` |

**What needs the owner before it can be built:**

- **A database migration (R3):** two-factor sign-in, a list of signed-in devices, job priority, table partitions, materialized views.
- **A change to sign-in security (R3):** Argon2id, two-factor sign-in.
- **An account, a server or money:** staging and its scans, CDN, firewall and DDoS protection, uptime alerts, error tracking, several regions.
- **An architecture decision:** more than one API process. Redis, load balancing, autoscaling and read replicas all wait for it.
- **A product or design decision:** dark mode, Hindi, onboarding tour, stepped forms, bulk actions, saved views.

### 11.5 Test results

| Check | Command | Result |
|---|---|---|
| Unit, integration and security | `pnpm test` | 2,245 passed, 0 failed |
| Real PostgreSQL 16 | `pnpm test:pg` with a disposable `TEST_DATABASE_URL` | 165 passed, 0 failed |
| Browser, including accessibility and performance | `pnpm test:e2e` | 477 tests. 476 passed in the full run; the other was a test that did not wait for the page, and it passed once corrected |
| Types, build and lint | `pnpm typecheck`, `pnpm build`, `pnpm lint` | Passed |
| Download budget | `node scripts/check-bundle-size.mjs` | Passed: 109 kB of 120 kB |
| Deployment files | `bash scripts/check-deploy-compose.sh` | Passed |
| Container image build and scan | `bash scripts/check-deploy-images.sh` | NOT RUN |
| Real Stripe, email, virus scanner, staging and production | None in the repository | NOT RUN |

### 11.6 Every function area

"Routes" is the number of API routes that gave at least one success answer during the integration and security tests, out of those the server registers. All 301 did. This shows each route works in at least one case, not in every case.

Run an area's tests with `pnpm exec vitest run <names>` and `pnpm exec playwright test <names>`. All the tests named below passed.

| Area | Routes | API tests | Browser tests |
|---|---:|---|---|
| Sign-up, sign-in, password reset, profile, settings | 19/19 | `auth-profile` `password-reset` `session-cookie` `settings` | `auth-profile` `password-reset` `settings-page` `account-security` |
| Evidence and skills | 25/25 | `evidence-skills` `evidence-visibility` `skill-profile` `skill-decay` | `evidence-skills` `credentials` `skills-graph` |
| Work history and references | 9/9 | `work-history-graph` `work-history-removal` | `work-history-graph` `work-history-removal` |
| Jobs, applications, feedback, salaries | 42/42 | `jobs-applications` `application-drafts` `job-templates` `salary-intelligence` | `journey-apply-to-hire` `application-drafts` `offer-to-hire` |
| Interviews | 13/13 | `technical-interview` | `technical-interview` |
| Organizations and recruiter tools | 23/23 | `org-roles` `talent-pool-intelligence` `talent-segmentation` | `talent-pool-intelligence` `company-handle` |
| Learning, challenges, certificates | 23/23 | `lms-courses` `challenges-assessment` `certificate-verification` | `lesson-player` `challenges` `certificate-verification` |
| Portfolio, resumes, imports, files | 26/26 | `portfolio` `resumes` `imports` `files` | `portfolio-resumes` `resume-edit` `profile-import` |
| Career goals and paths | 9/9 | `career-goals` `career-trajectory` | `career-goal` `career-trajectory` |
| Connections, referrals, alumni | 31/31 | `networking` `referral-requests` `warm-introductions` `alumni-networks` | `network-page` `referral-requests` `alumni-networks` |
| Messages and notifications | 10/10 | `messaging` `notifications` | `messaging` `notifications` |
| Search | 5/5 | `search` `saved-searches` | `unified-search` `saved-searches-alerts` |
| AI assistant | 6/6 | `ai-gateway` | `messaging-notifications-ai` |
| Plans and payments | 9/9 | `billing` `stripe-billing` `plan-enforcement` | `checkout-idempotency` `gamification-billing-admin-search` |
| Moderation, admin, analytics | 23/23 | `moderation` `admin` `analytics` | `moderation` `analytics` |
| Reputation, activity, points | 25/25 | `reputation-engine` `activity-contributions` `gamification` | `reputation-engine` `activity-contributions` |
| Health checks | 3/3 | `api-server` | none |

**Passing here does not mean switched on.** Of the 301 routes, 127 belong to parked features. They are on in tests, but a deployed site answers 404 for them until an administrator turns the feature on. `apps/api/src/parked.ts` lists them, and `parked-features` tests that behaviour.

# Sections moved out of living documents (2026-12-22)

> **Status.** Historical record. The text below was cut, unchanged, from `docs/SSOT.md` and `docs/INDEX.md` on 2026-12-22 (source commit `949a7ac0555e053ff1fdcbd76e6e7e392a00d5ea`). It does not describe the current state. Relative links are written as they were in the source file, so from this folder some of them do not resolve. The living pointers are under the same headings in [`SSOT.md`](../../SSOT.md).

## From SSOT.md: Appendix E, items E.1 and E.2

### E.1 Contradictions and gaps inside SSOT v6.0 (verified by re-reading)

| ID | SSOT section (v6.2 numbering) | What changes | Why | Evidence | v6.2 handling | Status |
| --- | --- | --- | --- | --- | --- | --- |
| V61-01 | Header block ("Implementation reality", "Status"); §23 intro; closing "CANONICAL END STATE" status line | Implementation status was stated three ways: the header said counts are "not maintained here", the §23 intro said implementation "started from the greenfield baseline (2026-09-24)", and the closing line printed "16 features implemented, 78 partial, 75 not started (code-checked 2026-10-21)". Read all three as historical. For the 2026-11-21 docs-only review branch, every capability was marked **Planned**; that historical statement does not describe the current repository branch. Closing counts must not be quoted as current status. The cited `docs/reports/FEATURE_STATUS_2026-10-21.md` is not on this branch, and no archived copy exists under `31_LEGACY_ARCHIVE/` either (checked 2026-11-21; the v6.1 text wrongly named one at `31_LEGACY_ARCHIVE/docs/reports/`) | At the 2026-11-21 review, no source code existed on that docs-only branch. Application source is now present in the repository, but code presence does not establish completion of each capability; "Reality separation" and Appendix C still forbid promoting status from documentation. The prior reference records at least four incompatible maturity tallies | `99_FINAL_MASTER_BLUEPRINT/PROJECT_MASTER_BLUEPRINT.md` (opening paragraph); `30_PRIOR_IMPLEMENTATION_REFERENCE/08-ROADMAP-AND-DECISIONS.md` K-01 | Historical resolution recorded for the 2026-11-21 docs-only branch. Current implementation status is evidence-scoped; see the dated source-presence verification in the header and Canonical End State. | Confirmed |
| V61-02 | §23.1 (Phases (0–10)); per-feature "Phase" attributes; Appendix A D-15 | SSOT "Ph0–Ph10" are the **SSOT capability phases**. Other phase scales exist: the founder implementation-plan phases 0–10 (different titles for the same numbers), release stages A–F, epic and sprint codes X-nn and S0–S6 (all recorded in the prior reference; source files UNVERIFIED here), and the target roadmap Ph0–Ph4. Always name the scale, never equate numbers across scales, and treat the mapping as a candidate crosswalk. D-15 ("FC-19 'Phase 3' vs 'Phase 6' → Phase 6 governs") cannot be checked because FC-19 is undefined (V61-06) | Readers map "Ph1" to different scopes; the target states that phase numbers must not be equated | `28_TRACEABILITY_AND_COVERAGE/PHASE_GATE_GOVERNANCE_CROSSWALK.md`; `30_PRIOR_IMPLEMENTATION_REFERENCE/08-ROADMAP-AND-DECISIONS.md` §2.3, K-06; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-42, OPEN-50 | Resolved in text: scales named in §23 and §23.1–§23.4, Part VII and §24 tables write "SSOT Phn"; elsewhere an unscaled phase value is read as an SSOT capability phase (§23.1); crosswalk linked; D-15 still unverifiable (FC-19 missing) | Confirmed |
| V61-03 | §1.1 Core loop; Amendment B; §2.3 (Flywheels); §23.1 (Ph1 exit); §23.3 (MVP exit 1) | Five loop formulations: §1.1 (career goal to update career graph, 12 steps, including Work and Build experience); Amendment B (Goal, Gap, Learn, Practice, Prove, Verify, Discover, Match, Apply, Interview, Outcome, New Evidence); §2.3 career flywheel (learn, prove, showcase, match, apply, hire, grow); Ph1 exit (Learn, Prove, Showcase); MVP exit 1 (enroll, complete course, attempt challenge, earn XP, apply, track). Proposed reading: Amendment B is the GA loop, the §2.3 flywheel is the product loop adopted by the target (ADR-T01), and the others are descriptive views, not competing definitions | Different documents gate scope on different loops | `24_RISKS_AND_DECISIONS/ADR_REGISTER.md` ADR-T01; `99_FINAL_MASTER_BLUEPRINT/PROJECT_MASTER_BLUEPRINT.md` §1 | Resolved in text: Amendment B is the canonical GA loop; §1.1, §2.3, Ph1 exit and MVP exit named as views or subsets; flywheel-as-product-loop (ADR-T01) stays Proposed | Confirmed; reading Proposed |
| V61-04 | §8 (S-07, S-08); §9.2 F-85, F-86, F-114, F-122; §9.4 F-75, F-87, F-98, F-152, F-153; §10 (§10.25 BR-135; §10.29 BR-158, BR-160; §10.32 BR-178, BR-180; §10.34 BR-189; §10.35 BR-207; §10.37 BR-220); §15.7 (HDN-026); §24.5 (OD-38, OD-52); Amendment G | Cohort and small-cell minimums take five different values: k≥3 (F-87, BR-180), k≥5 (S-07, S-08, F-75, F-98, BR-135, and F-86 step 2, which cites BR-178), k≥10 (F-86 acceptance, F-122, BR-158, BR-178, BR-207, BR-220, HDN-026, OD-38, OD-52), ≥20 (F-85, BR-160, F-152) and ≥30 (F-114, F-153, BR-189). BR-178 itself says "policy-defined minimum cohort; k≥10 default", so F-86 step 2 ("k ≥5 threshold per cell (BR-178)") contradicts its own cited rule. Treat every value as a setting of one policy parameter (Amendment G), not an architectural constant. Proposed: k≥10 stays the default for public and sensitive cells, as the rules that already use policy wording (BR-158, BR-178, HDN-026, OD-38, OD-52) say; lower values need an explicit owner and counsel decision | Amendment G says thresholds are policy configuration; no single value is authoritative. The target rule BR-T100 carries a {5} placeholder and the minimum k is open under OPEN-25 | `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-25; `06_BUSINESS_PROCESSES/BUSINESS_RULES_REGISTRY.md` BR-T100; `20_ANALYTICS_AND_MEASUREMENT/METRICS_CATALOG.md` P2; `30_PRIOR_IMPLEMENTATION_REFERENCE/08-ROADMAP-AND-DECISIONS.md` K-08 | Resolved in text: one parameter `min_cohort_k` (default k ≥ 10) in Amendment G and BR-178; F-86 step 2 fixed; ≥20 and ≥30 kept as feature overrides; BR-180 withdrawn as an override on 2026-12-22 (k ≥ 10); owner and counsel decision open for the remaining k ≥ 3 (F-87) and k ≥ 5 overrides | Confirmed; default Proposed |
| V61-05 | §5.4 (Two-Tier Authorization); §5.8 (Master Permission Matrix); §9.1 F-01 "Actors" | Three role vocabularies coexist: Tier 1 JWT roles (3), Tier 2 contextual roles (24 by count), and a permission matrix with only 10 role columns and 12 course and social capabilities (neither Candidate nor Recruiter is a column). F-01 lists a further actor set (Anonymous visitor, Candidate, Recruiter, Admin, Institution Admin). The target proposes 15 roles as scoped, deny-by-default grants with server-side policy and a capabilities endpoint; the mapping from the 3+24 model is unapproved. Read the §5.8 matrix as illustrative for its listed capabilities only, and derive authorization from the scoped-grant model once OPEN-44 closes | The "highest wins" resolution in §5.4 is not a deny-by-default policy, and the matrix cannot answer candidate or recruiter permissions | `02_STAKEHOLDERS_AND_USERS/STAKEHOLDERS_ROLES_PERMISSIONS.md`; `02_STAKEHOLDERS_AND_USERS/STAKEHOLDERS_ROLES_PERMISSIONS.md#record-permission-matrix-rev2`; `24_RISKS_AND_DECISIONS/ADR_REGISTER.md` ADR-T07; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-44 | Resolved in text: deny-by-default stated and "highest wins" limited to granted roles (§5.4); §5.8 matrix marked illustrative; F-01 actors use the Tier 1/Tier 2 vocabulary; scoped-grant model Proposed (OPEN-44) | Confirmed; model Proposed |
| V61-06 | §24.8.1 (Locked Register Inventory); §24.1 (Resolved Gaps); Appendix A D-15, D-22; §3.1, §3.2; OD-07, OD-31 (§24.5) | Identifiers cited but not defined anywhere in this file: FC ids up to FC-19 (FC-05 is not cited), TD-01..TD-06 and MVD-01 (23 of the 30 rows of §24.1 cite an FC, TD or MVD id; D-15, D-22 and OD-07 cite FC ids; TD-05 is also cited in F-08 and F-88) and SCOPE-003 (OD-31). The families P-, U-, INV-, SCOPE-, FC-, TD-, VER-, NFR-, FEC-, EC-, R- and EVT- have no table rows; §3.1 lists 12 principles and §3.2 lists 15 unnumbered invariants where §24.8.1 counts P 11 and INV 16. FC-20..FC-23 and TD-07..TD-26 are counted but never cited. Treat the values behind any FC, TD or MVD id as **Unknown**. A GAP row marked "RESOLVED (FC-nn)" is unresolved until the decision text is recovered or re-decided. Do not mint new FC or TD ids | A decision that cannot be read is not a decision; closing a gap by reference to missing text hides open scope | `28_TRACEABILITY_AND_COVERAGE/SSOT_RECONCILIATION_AUDIT.md` ("Conflicting counts"); `30_PRIOR_IMPLEMENTATION_REFERENCE/08-ROADMAP-AND-DECISIONS.md` K-22; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-50 | Recorded in text; decision text still missing: FC, TD, MVD and SCOPE-003 citations marked "treat as open", 23 §24.1 GAP rows recorded as open; no ids minted; P/INV count mismatch unchanged | Confirmed |
| V61-07 | §15.9.1 (GDPR Matrix, Art. 17); §15.9.4 (FERPA Severance Pattern); §15.9.5 (DSR Queue); §9.1 F-01 state diagram; F-96 edge cases; §24.7 (DOR-017) | "Account deletion with 30-day grace + anonymization" (§15.9.1), "erasure (30d)" as the DSR deadline (§15.9.5), "DEACTIVATED → DELETED: 30-day purge" and "SUSPENDED → DELETED: purge after 30d" (F-01), "credentials anonymized" (F-96) and "never hard-delete rows referenced by aggregates" (§15.9.4) use "30 days" for different clocks and mix anonymization with deletion. DOR-017 (retention and erasure SLAs) is an open pre-production blocker. Read three clocks separately: cancel window, completion deadline, deactivation purge. Target proposal: a 7-day cancellable cooling-off, completion within 30 days of the request (BR-T060), legally retained records excepted (retention list OPEN-08). Any 30-day cancel window needs an explicit owner decision | An implementer cannot tell whether the user may cancel for 7 or 30 days, or whether data is deleted or anonymized | `06_BUSINESS_PROCESSES/STATE_MACHINES.md` SM-ACCOUNT t7-t9, SM-DSR; `00_CONTROL_CENTRE/CANONICAL_INVARIANTS.md` BR-T060; `14_SECURITY_PRIVACY_COMPLIANCE/PRIVACY_AND_DATA_LIFECYCLE_DESIGN.md`; `30_PRIOR_IMPLEMENTATION_REFERENCE/08-ROADMAP-AND-DECISIONS.md` K-07; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-08 | Recorded in text; owner decision open: three clocks named in Amendment G, F-01, F-96, §15.9.1, §15.9.5 and DOR-017; cancel-window vs completion-deadline conflict open (DOR-017) | Confirmed; fix Proposed |
| V61-08 | §9.1 F-01 (step 1, External Dependencies); §12.6 (System Context); §13.3 (Integration Register); §24.5 (OD-10); §24.1 (GAP-010) | Transactional email names three different provider sets: Resend (F-01, §12.6), "Resend / Postmark" (§13.3) and "Resend primary; SendGrid failover" (OD-10). GAP-010 closes the choice through FC-11, which is undefined (V61-06). Read vendor names as examples; the contract is "transactional email behind a provider port". The target proposes Brevo as the default behind a provider-independent port and leaves the wider email stack open | Vendor choice is an architecture and configuration decision (§24.8.2 C5, C6) and the SSOT has no readable decision text | `24_RISKS_AND_DECISIONS/ADR_REGISTER.md` ADR-T20; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-26; `30_PRIOR_IMPLEMENTATION_REFERENCE/08-ROADMAP-AND-DECISIONS.md` K-04 | Resolved in text: "transactional email provider behind a provider port" in F-01, §12.6, §13.3, OD-10 and GAP-010; vendors kept as examples; Brevo default Proposed | Confirmed; Brevo default Proposed |
| V61-09 | §9.4 F-16 (plans Free, Pro, Team, Enterprise; no prices); §10.24 (BR-130); §16.3, §16.4; §24.5 (OD-07, OD-28, OD-29, OD-34); §24.1 (GAP-007, GAP-014, GAP-017) | This file fixes **no price and no numeric AI quota**. Numbers it does carry: outreach caps of 20 (Pro) and 50 (Team) per week (BR-130), a 70/30 default revenue share (OD-28) and a 30-day refund window pro-rated after 20% (OD-29). AI quota, free-tier course limits and enterprise billing are closed by reference to FC-03, FC-04 and FC-08 (undefined, V61-06), and the OD-34 price is "TBD". Prior-implementation text prints conflicting free-AI-quota and Candidate Pro price figures (UNVERIFIED here: those source documents are not on this branch). Treat every price, quota, allowance and cap as undecided. The only binding AI-cost rule is §16.4 and Amendment C: no paid inference for a free user without an explicit active cost policy | Numeric commercial parameters need Finance and product input and cost evidence; the target keeps them open | `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-05, OPEN-19, OPEN-24; `06_BUSINESS_PROCESSES/BUSINESS_RULES_REGISTRY.md` BR-T081, BR-T095; `00_CONTROL_CENTRE/CANONICAL_INVARIANTS.md` INV-T07; `30_PRIOR_IMPLEMENTATION_REFERENCE/08-ROADMAP-AND-DECISIONS.md` K-12 | Resolved in text: "no price, AI quota, allowance or cap decided" stated at Amendment C, F-16, F-07, F-92, BR-130, §16.4, OD-07 and §24.1; stated numbers kept | Confirmed; fix Proposed |
| V61-10 | §24.8.1 (Locked Register Inventory); §24.8.3; Appendix B; §10.2 (Complete Journey Register); §10.9 (State Machine Index); §14.5 (Operational Clusters) | Re-counted in v6.0: BR 248 distinct ids plus 8 MIG (matches §24.8.1; Appendix B says "BR 90 → 246"); J 28 (matches §24.8.1; Appendix B says "J 17 → 31"); the OD table has 53 rows (§24.8.1 says 58); the §10.9 state-machine index has 45 rows (§24.8.1 says 53; target audits cite 40, not reproduced); EVT is "72 locked + 20 proposed" in §24.8.1 but "72 (32 locked + 40 proposed)" in Appendix B; operational tables: the §14.5 heading says "~185", the cluster counts listed sum to 168, §24.8.1 says "~220" and §14.5 closes with "Effective schema ≈ 220" (D-30: 50+2 canonical, plus 168). Do not edit §24.8.1: §24.8.3 locks register counts (a C3 change). Quote the measured counts here when they matter | Counts in different places disagree, and one number must not be copied into plans or tests without checking | `28_TRACEABILITY_AND_COVERAGE/SSOT_RECONCILIATION_AUDIT.md` ("Conflicting counts"); `30_PRIOR_IMPLEMENTATION_REFERENCE/08-ROADMAP-AND-DECISIONS.md` K-22 | Resolved in text: §24.8.1 unchanged; measured counts quoted beside stated ones in §10.1–§10.13, §14.5, §15.7, §24.5, Appendix A D-19 and Appendix B | Confirmed |
| V61-11 | §10.9 (Complete State Machine Index); §10.10 (Canonical State Machines); §10.11; §9.1 F-01 state diagram | State naming differs inside the file. The Application row of §10.9 lists terminal states hired, rejected, withdrawn, stale_withdrawn and candidate_unresponsive, but the §10.10 diagram ends in hired, rejected, withdrawn and archived (no stale_withdrawn, no candidate_unresponsive). §10.9 treats Offer as its own machine (terminals hired, closed) while §10.10 makes `offer` a state of Application. F-01 wrote account states in UPPERCASE (first state `UNVERIFIED`, last `TERMINATED`) while §10.10 uses lower-case snake_case. Read the §10.9–§10.11 names as intent-level; the machine-readable vocabulary is V61-18 | Enums and tests cannot be generated from two spellings | `06_BUSINESS_PROCESSES/STATE_MACHINES.md` (Vocabulary authority); `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-45 | Spelling resolved in text (lower `snake_case` everywhere); owner decision open: differing terminal sets noted at §10.9, §10.10 and feature diagrams, none chosen (OPEN-45) | Confirmed |
| V61-12 | Heading structure (whole file) | In v6.0 and v6.1 printed numbers were not unique. Sub-numbers 6.1–6.3 occurred under two parents (now §5.4–§5.6 and §6.1–§6.3), as did 7.1–7.2 (now §5.8–§5.9 and §7.1–§7.2) and 16.1–16.3 (now §10.2–§10.4 and §16.1–§16.3); the three feature-tier blocks (now §9.2–§9.4) reused the numbers of the API, Data and Security sections (§13–§15). Sub-numbers such as 20.x–38.x came from earlier editions and sat under different parents (for example, the old 38.1 is now §23.1). v6.1 made no renumbering, to keep stable references, and cited by heading text plus printed number | Stable citations are needed for traceability (SSOT §25) and for the target crosswalks | SSOT.md heading outline (`grep '^#'`) | Superseded: owner decision 2026-11-21 to renumber cleanly, recorded in §25.3; every internal citation rewritten; register ids unchanged | Confirmed |

### E.2 Decisions the target blueprint changes (all pending ratification)

| ID | SSOT section (v6.2 numbering) | What changes | Why | Evidence | v6.2 handling | Status |
| --- | --- | --- | --- | --- | --- | --- |
| V61-13 | §9.1 F-01 (steps 3, 5, 6); §12.8 (Authentication Flow); §12.12 (SSOT ADR-001) | SSOT: Supabase Auth issues the JWT (1 h access, 30-day sliding refresh), the session cookie is `sb-access-token` (HttpOnly, Secure, SameSite=Lax) and logout uses a `jti` denylist. Target: first-party cookie sessions through same-origin `/api/v1/auth/*` with `__Host-ts_at`, `__Secure-ts_rt` (Path `/api/v1/auth/refresh`) and an `X-CSRF-Token` header; 15-minute access token; rotating refresh with reuse detection (reuse revokes the token family); refresh idle {14 d} and absolute {30 d} as proposed constants; passkeys and password; optional OIDC and SAML; remotes never read tokens. No browser-readable (localStorage) bearer token is permitted. SSOT never specified one (its only localStorage use is draft autosave, F-04 step 4 and M-24), but the earlier implementation attempt used one. Browser behaviour is not yet tested | Removes XSS-readable tokens and keeps credentials away from remotes | `24_RISKS_AND_DECISIONS/ADR_REGISTER.md` ADR-T06; `06_BUSINESS_PROCESSES/BUSINESS_RULES_REGISTRY.md#record-business-rules-registry-rev2` CONST-S01..S03; `00_CONTROL_CENTRE/CANONICAL_INVARIANTS.md` INV-T16, BR-T050; `30_PRIOR_IMPLEMENTATION_REFERENCE/08-ROADMAP-AND-DECISIONS.md` K-19 | Proposed — not ratified; pointer at §5.4, F-01, §12.8, §12.12 | Proposed |
| V61-14 | Amendments A.1, A.3; §9.1 F-01; §12.12 (SSOT ADR-001, ADR-009); §12.18 (API Architecture); §22.4 (Backup & DR) | SSOT names Supabase for identity, queues, edge functions and backups. Target: plain PostgreSQL as the single system of record behind the API; a transactional outbox plus a worker with fenced leases instead of Supabase Queues and Edge Functions; nothing depends on Supabase Auth or PostgREST; the managed-Postgres vendor and hosting option are undecided. Read Supabase as one candidate host. Consistent and unchanged: API authority (A.2) and TanStack Query (A.6) | Reduces vendor lock-in and removes the duplicate-job risk of unfenced leases | `24_RISKS_AND_DECISIONS/ADR_REGISTER.md` ADR-T04, ADR-T05, ADR-T09; `12_DATA_AND_DATABASE/PHYSICAL_DESIGN.md` (opening paragraph); `17_DEVOPS_AND_INFRASTRUCTURE/DEPLOYMENT_ARCHITECTURE.md`; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-14 | Proposed — not ratified; pointer at Amendment A, §5.4, F-01, F-12, §12.2, §12.6, §12.8, §12.12, §12.16, §12.18, §13.3, §13.5, §15.9.3, §22.4, §23.1 | Proposed |
| V61-15 | Amendment A.1; §12.16 (Repository Layout); §12.12 (SSOT ADR-012) | This file never mentions module federation (a case-insensitive search finds no occurrence). Target: typed host and module contracts with bundled, lazily loaded modules (`MF_MODE=bundled`) as the initial baseline. Runtime federation is optional and may be activated only after the ARB ratifies ADR-T23, with at least three named independent frontend teams, a demonstrated independent-release need and a passing WP-FED-SPIKE. Federation is fault containment, not a security boundary (ADR-T19). Eight remotes are proposed if activated; `ID_REGISTRY` is not yet updated. Do not read federation into the SSOT | Staffing and release evidence does not yet justify the registry, signing and compatibility cost | `24_RISKS_AND_DECISIONS/ADR_REGISTER.md` ADR-T03, ADR-T19, ADR-T23; `27_INDEPENDENT_REVIEWS/REVIEW_RESOLUTION_DECISIONS.md` REVW-07, REVW-08; `09_MODULE_FEDERATION/FEDERATION_REVIEW_FIXES.md`; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-03, OPEN-11, OPEN-47 | Proposed — not ratified; pointer at Amendment A, §12.2, §12.12, §12.16 | Proposed |
| V61-16 | §6 (Consent row); §9.2 F-85, F-86, F-92; §15.2 (Privacy by purpose); Amendment G | SSOT defines consent only as "purpose-bound, versioned permission" and states consent per feature; it has no scope catalogue. Several features set 24-hour windows (F-92 "Candidate consent revocation <24h"; F-85 opt-out and F-86 withdrawal "within 24h"). Target: one catalogue of 14 dotted scope ids (for example `search.discoverable`, `evidence.share_artefact`, `application.share_snapshot`, `ai.assist.process`), an append-only consent ledger with a grain model and optional expiry, legacy `CS-*` ids and `evidence.share_recruiter` retired, and revocation enforced at the first read after the revoking commit with no consent cache. The target is stricter than the SSOT windows | One shared vocabulary lets the database, API, policy and tests agree (lint FF-12) | `00_CONTROL_CENTRE/CONSENT_SCOPE_CATALOGUE.md` §§1–4, 8; `00_CONTROL_CENTRE/CANONICAL_INVARIANTS.md` INV-T15, FF-12; `06_BUSINESS_PROCESSES/BUSINESS_RULES_REGISTRY.md#record-business-rules-registry-rev2` CONST-S13 | Proposed — not ratified; pointer at §6, F-85, F-86, F-92, §15.2 | Proposed |
| V61-17 | §6.1 (Evidence semantics); §9.1 F-96 (evidence types, step 6); §10.28 (BR-149..BR-156); §9.4 F-94 (pointer added in v6.2; company-email verification) | SSOT: evidence carries a "verification level" that is never defined; F-96 shows one "Verified by TalentSphere" badge per skill with at least one credential, lists Instructor, Peer and Recruiter as verifiers and weights endorsements. Target: a four-rung ladder (claimed, artifact-backed, peer-attested, authority-verified); verified status only through a server-side transition (INV-T04); the `authority_verified` rung carries a mandatory `issuer_class` (platform, institution, employer_org, instructor) that the UI shows and matching weights differently; instructor attestations need instructor ≠ learner plus independence checks and are revocable; instructor sign-off never counts as platform-verified; employer-domain proof reaches artifact-backed only when the domain is bound to a verified employer organization | A single "verified" flag lets an instructor mint the top rung for a learner; the ladder keeps SSOT principle §3.1 "Verified over claimed" honest | `24_RISKS_AND_DECISIONS/ADR_REGISTER.md` ADR-T14; `27_INDEPENDENT_REVIEWS/REVIEW_RESOLUTION_DECISIONS.md` REVW-12, REVW-22; `06_BUSINESS_PROCESSES/STATE_MACHINES.md#record-state-machines-rev2` §§2.2–2.3; `00_CONTROL_CENTRE/CANONICAL_INVARIANTS.md` INV-T04. ADR-T14a is not yet in the ADR register, and the original BR-T011 and DT-06 still carry the pre-fix text (`27_INDEPENDENT_REVIEWS/SECOND_REVIEW_REPORT.md` REVW2-03) | Proposed — not ratified; pointer at §6.1, F-96, F-94 | Proposed |
| V61-18 | §10.9, §10.10, §10.11; §9.1 F-01 state diagram; Appendix A D-2 | One state vocabulary: SM-00 is the only place a state name is defined, and database CHECKs, OpenAPI and AsyncAPI enums and UI status labels derive from it; an enum-vs-SM lint (FF-11) fails on any difference. SM-00 v1.1 is the text of record and the REV2 amendments are Proposed. Known renames from the SSOT diagrams: Application `under_review` → `in_review`, `interview` → `interviewing`, `offer` → `offer_extended` (plus new `offer_declined`; `assessment`, `archived`, `stale_withdrawn` and `candidate_unresponsive` have no SM-APPLICATION state and their disposition is open under OPEN-45); Job `pending_approval` → `pending_review`, while `approved`, `rejected_by_moderation` and `archived` are not states (the target adds `taken_down` and treats `expired` as a close reason); Account: the F-01 states (UPPERCASE in v6.0) are replaced by `pending_verification`, `active`, `suspended`, `deactivated`, `pending_erasure`, `erased` and `purged`; `terminated` has no counterpart and lockout is a timestamp, not a state. §10.11 "No state may be skipped" differs from SM-APPLICATION t11, which allows two named forward skips. Job default expiry: D-2 says 60 days, SM-JOB t8 shows 45 days [OPEN] | The same state must not be spelled differently across database, API, UI and events | `06_BUSINESS_PROCESSES/STATE_MACHINES.md` (Vocabulary authority, SM-ACCOUNT, SM-JOB, SM-APPLICATION); `06_BUSINESS_PROCESSES/STATE_MACHINES.md#record-state-machines-rev2`; `00_CONTROL_CENTRE/CANONICAL_INVARIANTS.md` FF-11; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-45 | Proposed — not ratified; pointer at §5.7, F-01, F-04, F-06, §10.9, §10.10 (Application, Job), §10.11, §10.15 (BR-11), Appendix A | Proposed |
| V61-19 | §15.9.1 (Art. 17 row); §15.9.4 (FERPA Severance Pattern); §15.9.5 (DSR Queue); §9.1 F-96 edge cases | Target erasure design: a person appears in append-only history (audit, consent, evidence events, stage transitions, outbox) only as a random 128-bit opaque `subject_ref`. `subject_identity_map` is the single link to the account and erasure deletes that row, so tamper-evident history is never rewritten or pseudonymised by UPDATE. Mutable records are hard-deleted or tombstoned, backups age out, and a post-erasure sweep checks for residual identifiers. This replaces the SSOT idea of anonymizing rows in place ("hash student id", `status='severed'` (`'SEVERED'` in v6.0) in §15.9.4; "credentials anonymized" in F-96). The graduation (FERPA) severance remains a distinct disposition to preserve | Resolves the conflict between append-only audit and erasure. Whether skeleton records count as anonymous data is a legal question that stays open | `12_DATA_AND_DATABASE/PHYSICAL_DESIGN.md` §4.1; `14_SECURITY_PRIVACY_COMPLIANCE/PRIVACY_AND_DATA_LIFECYCLE_DESIGN.md`; `27_INDEPENDENT_REVIEWS/FINAL_REVIEW_REPORT.md` REVW-04; `28_TRACEABILITY_AND_COVERAGE/SSOT_RECONCILIATION_AUDIT.md`; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-08 | Proposed — not ratified; pointer at F-96, §15.9.1, §15.9.4 | Proposed |
| V61-20 | §23.1 (Ph1 and Ph2 rows); §23.3 (MVP Exit Criteria); §9.2 F-07, F-08 (Ph1), F-04 (Ph2); §9.4 F-94 | SSOT Ph1 is Candidate Core: profile, resume, portfolio, courses, challenge arena, XP and levels, Skills Graph foundation, Migration Center v1; jobs and applications and F-96 come in Ph2; verified work history and references (F-94) in Ph3. Target proposal for **target Ph1**: the loop **Prove → Showcase → Apply** with search-based (non-AI) matching and explanation, covering identity, profile, evidence with referee verification, jobs, applications, basic application messaging, email notifications, consent and an audited entitlement stub. Moved to target Ph2: AI gateway features, learning depth, assessments beyond unverified attempts and billing checkout. The roadmap labels target Ph1 a bounded pre-GA pilot and gates the full SSOT loop at target Ph2 (GA gate). Contested: `ROADMAP_REV2` and `CAPABILITY_MAP_PHASE_RECONCILIATION_REV2` keep first-party learning and practice in target Ph1 (85 Ph1 features), so Ph1 scope has three descriptions until OPEN-42 closes | Brings employer-visible value earlier and defers cost-heavy AI | `27_INDEPENDENT_REVIEWS/REVIEW_RESOLUTION_DECISIONS.md` REVW-10; `22_IMPLEMENTATION_ROADMAP/ROADMAP.md#record-roadmap-rev2`; `04_PRODUCT_CAPABILITIES/CAPABILITY_MAP_AND_FEATURE_HIERARCHY.md#record-capability-map-phase-reconciliation-rev2`; `27_INDEPENDENT_REVIEWS/SECOND_REVIEW_REPORT.md` REVW2-30; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-42 | Proposed — not ratified; pointer at F-04, F-07, F-08, F-94, §23.1, §23.3 | Proposed |
| V61-21 | §23.1 (Ph1 and Ph7 rows); §9.2 F-07; §10.22 (Learning Marketplace Rules BR-091..BR-115); §24.5 (OD-28); Appendix A D-33 | SSOT puts the LMS in Ph1 and the full learning marketplace (Course Studio, course commerce, instructor platform, revenue share) in Ph7. Target proposal: learning commerce in target Ph2 covers **first-party (platform-sold) courses only**. A third-party paid marketplace is deferred to target Ph3 at the earliest and needs its own ADR on seller of record, payouts, tax or VAT, and refunds (number ADR-T25 proposed). The SSOT Ph7 marketplace scope is not cancelled, only gated | Money-flow, payout, tax and refund liabilities have no design or cost evidence yet | `27_INDEPENDENT_REVIEWS/REVIEW_RESOLUTION_DECISIONS.md` REVW-30; `22_IMPLEMENTATION_ROADMAP/ROADMAP.md#record-roadmap-rev2` (R5, §3.3); `19_BUSINESS_AND_COMMERCIAL_OPERATIONS/MARKETPLACE_MONEY_FLOW_ADR_PROPOSAL.md`; `24_RISKS_AND_DECISIONS/ADR_REGISTER.md#record-governance-registrations-rev2`; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-06 | Proposed — not ratified; pointer at F-07, §23.1, Appendix A | Proposed |
| V61-22 | §17.1 (AI modes); §9.2 F-08; §9.1 F-96 (`challenge_pass`) | SSOT defines four AI modes (`AI_PROHIBITED`, `AI_RESTRICTED`, `AI_ALLOWED`, `POST_ASSESSMENT_ONLY`). Target documents currently carry two (feature spec) or three (data model) and enforce `AI_PROHIBITED` in the AI gateway regardless of caller; the lifecycle contract must be aligned before assessment AI is claimed (OPEN-48). Code-execution assessments run only in an isolated, network-less runner; until it exists, submissions stay `unverified` and never mint verified evidence, so a `challenge_pass` credential with a "verified score" (F-96, F-08) cannot be issued as verified before the runner decision (OPEN-27) | Prevents a simulated score from becoming verified evidence | `24_RISKS_AND_DECISIONS/ADR_REGISTER.md` ADR-T12, ADR-T13; `28_TRACEABILITY_AND_COVERAGE/SSOT_RECONCILIATION_AUDIT.md` ("Security, privacy, and AI controls"); `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-27, OPEN-48 | Proposed — not ratified; pointer at F-08, F-96, §17 | Proposed |
| V61-23 | §10.16 (BR-15); Appendix A D-3 | SSOT: no duplicate ACTIVE application per user per job, with a partial UNIQUE index and a 90-day cooldown after a terminal state. Target: one active application per candidate and job (BR-T001); only after `withdrawn` may the candidate re-apply as a new linked application (`reapplied_from`) after a cooldown, placeholder {24 h} [OPEN] (BR-T125, SM-APPLICATION t12); `rejected`, `hired` and `offer_declined` never qualify; a recruiter-invited reconsideration uses `reconsidered_from`. **Decided 2026-12-22 (ADR-051):** neither value; a candidate may apply again after withdrawing or being rejected, with no waiting period | Re-application after withdrawal was an unresolved gap (OPEN-B20, closed on paper only) | `06_BUSINESS_PROCESSES/BUSINESS_RULES_REGISTRY.md#record-business-rules-registry-rev2` BR-T125, CONST-S14; `06_BUSINESS_PROCESSES/STATE_MACHINES.md#record-state-machines-rev2` §2.5; `27_INDEPENDENT_REVIEWS/REVIEW_RESOLUTION_DECISIONS.md` REVW-27 | Decided by the owner on 2026-12-22 (ADR-051); pointer at F-04, §10.16, Appendix A; the target's cooldown is not adopted | Decided |
| V61-24 | §9.1 F-01 (step 1, acceptance criteria "Age gate blocks <16", AUTH-017) | SSOT fixes the age gate at date of birth ≥16. Target: the minimum-age value is open for counsel; prefer an attestation (checkbox, timestamp, policy version) and collect a date of birth only if counsel requires it (BR-T120). Treat 16 as a provisional value | Minimum age is a legal parameter that varies by jurisdiction and is not yet reviewed | `06_BUSINESS_PROCESSES/BUSINESS_RULES_REGISTRY.md#record-business-rules-registry-rev2` BR-T120; `27_INDEPENDENT_REVIEWS/REVIEW_FIX_STATUS.md` row 29; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-08 | Proposed — not ratified; pointer at F-01 | Proposed |
| V61-25 | §12.18 (API Architecture); §12.19 (Response Envelope) | SSOT: success envelope `{success,data,meta}`, cursor pagination with default limit 20, deprecation lifecycle of at least 6 months. Target standard: list responses `{items,page}` with default limit 25 (maximum 100) and a minimum 90-day deprecation window; errors as RFC 9457 problem+json, which can coexist with either success shape. Neither is adopted until OPEN-46 closes | Installed PWAs update lazily, so the target argues for its own window; the SSOT value is the founder baseline | `13_API_EVENTS_AND_INTEGRATIONS/API_DESIGN_STANDARDS.md` (opening reconciliation note, pagination and deprecation rows); `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-46 | Proposed — not ratified; pointer at §12.18, §12.19, §12.20 (CON-003) | Proposed (open) |
| V61-26 | §15.8 (Vulnerability SLAs); §20.9 (Per-Route Budgets); §22.3, §22.4, §22.5; §13.4 (VER-021) | SSOT: critical <24 h mitigation plus 72 h patch, high <72 h or 7 d with a blocking control, medium <14 d; route JS budgets of 120–400 KB (search ≤200 KB); rollout 5/25/50 % with automated rollback within 15 s; PostgreSQL RPO ≤15 min and RTO ≤2 h with quarterly drills; an integration-removal drill for every integration-touching release. Target hypotheses: critical 72 h, high 14 d, medium 60 d; PITR RPO ≤5 min and RTO ≤1 h to a verified restored copy; list and search latency of 350/400 ms, route bundles of 220–400 KB (from `SSOT_RECONCILIATION_AUDIT.md`; the target frontend document instead proposes, as hypotheses, a shell of at most 150 KB gzip, entry-route JS of at most 60 KB gzip and lazy heavy chunks of at most 250 KB each), a statistical canary and semiannual game days (the latency, bundle, canary and game-day values are taken from the audit and are UNVERIFIED against the SLO documents). Both sets are kept; neither replaces the other until measured and chosen. Do not report both as one target | Targets differ by evidence and design phase | `28_TRACEABILITY_AND_COVERAGE/SSOT_RECONCILIATION_AUDIT.md` ("Security, privacy, and AI controls", "Reliability, release, and service operations"); `14_SECURITY_PRIVACY_COMPLIANCE/SECURITY_ARCHITECTURE.md`; `15_RELIABILITY_AND_PERFORMANCE/SLO_AND_PERFORMANCE_TARGETS.md` SLO-31; `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-49 | Proposed — not ratified; pointer at §13.4, §15.8, §20.7 (covers §20.9), §22.3, §22.4 | Proposed (open) |
| V61-27 | §15.9.3 (Data Residency); §22.4 (Backup & DR) | SSOT fixes primary residency at US-East with an EU partition as a Ph3 target and EU-only AI egress. The target treats the region, the managed-Postgres vendor and the DR scope as undecided, and wants the graduation (FERPA) severance kept as a separate disposition. The v6.0 value stays as founder intent; the target does not adopt it | Region depends on hosting (OPEN-14), counsel (OPEN-08) and customer needs (OPEN-30) | `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-14, OPEN-23, OPEN-30; `28_TRACEABILITY_AND_COVERAGE/SSOT_RECONCILIATION_AUDIT.md` | Proposed — not ratified; pointer at F-12, §15.9.3, §15.9.4, §22.4 | Proposed (open) |
| V61-28 | §2.4 (Success metrics) | SSOT names the primary outcome as "career progress with verifiable evidence". The target metrics catalog proposes "Evidence-Backed Hiring Conversations" as the north star. Select one, or define an owner-approved hierarchy, before baselining or making success claims | A single primary metric is needed before outcome claims | `24_RISKS_AND_DECISIONS/OPEN_DECISIONS.md` OPEN-51; `20_ANALYTICS_AND_MEASUREMENT/METRICS_CATALOG.md`; `28_TRACEABILITY_AND_COVERAGE/SSOT_RECONCILIATION_AUDIT.md` | Proposed — not ratified; pointer at §2.4 | Proposed (open) |

## From SSOT.md: Appendix E, items E.4 and E.5

### E.4 Checked and consistent at headline level (not line-checked)

- Amendment A.2 (the API is the authority for domain mutations; RLS is defence in depth) agrees with ADR-T05, ADR-T07 and INV-T01 to INV-T03.
- Amendment A.6 (TanStack Query) agrees with the target frontend decision FD-F2 in `10_FRONTEND_ARCHITECTURE/FRONTEND_ARCHITECTURE.md`.
- Amendments C, D and E and §15.10, §16 and §17 agree with ADR-T12, INV-T06 to INV-T09 and INV-T19.
- §19 (the offline cache is never authoritative) agrees with ADR-T10. The target is narrower: Ph1 offline is a read cache plus local unsent drafts, and assessment answers are online-only (REVW-15, REVW-24).

### E.5 Not verified in this pass

- Source documents cited only through the prior reference (implementation plan, release scope, feature plan, PRD, pricing, Stripe and E2E audits) are not on this branch; V61-02 and V61-09 rely on the reference's own statements and are UNVERIFIED against those sources.
- v6.1 pass: SSOT.md was read in portions plus targeted searches. Read: the heading outline, the amendments, §§1–7, F-01, F-96, the §9.4 excerpt, the §10 state machines and rules §10.16, §10.18 and §10.28, §12 (§12.8, §12.12, §12.18–§12.19), §14.5, §§16–17, §19, §22 (§22.3–§22.5), §23, §24.1, §15.9, §24.8, Appendices A–C and the closing lines. Checked by search only: F-85, F-86, F-114, F-122 and the other threshold rows listed in V61-04. Not read in full: §11, most of §13–§14 and §18, §20–§21, §25–§26, the remaining feature specifications and Appendix D, so further contradictions may exist.
- The count of 45 rows in the §10.9 index differs from the figure of 40 in the target audits; the 40 is not reproduced here.
- The proposed eight remotes (V61-15) and the target latency, bundle, canary and game-day values (V61-26) were not checked against `00_CONTROL_CENTRE/ID_REGISTRY.md` or the SLO documents.
- No test, build or schema check was run in the v6.1 pass; Mermaid diagrams were not rendered.
- v6.2 pass: the edits were made by section editors working in parallel, each on one part of the file, against one shared set of rulings; the "v6.2 handling" column summarises their logs and was not re-checked line by line against the assembled file. Mermaid blocks were syntax-parsed with mermaid@11 (headless) only where the lead ran that check; other blocks were checked by reading. No diagram was rendered.

## From SSOT.md: Part VIII, §27.1 to §27.7

### 27.1 Method

| Stage | What was done | Evidence |
| --- | --- | --- |
| Independent evaluation | Ten specialist agents ran in parallel, each on its own area, from the same brief and rules (read-only, `path:line` evidence, confidence labels, no invented requirements) | 10 reports, 169 findings |
| Cross-review | Two fresh reviewer agents, who had not taken part in the evaluation, re-verified 29 consolidated candidates against the code and arbitrated disagreements between agents | 2 review records; 0 rejected; 27 approved (5 as drafted, 22 with corrected specifications, several with owner-only sub-parts split out); 2 left to the owner |
| Consolidation | The lead merged duplicates, applied the review verdicts and fixed an approved scope with named owners | Approved plan: 28 work items in 4 groups |
| Reference implementation | Four implementer agents, each in an isolated git worktree and branch, implemented their group with tests | 4 unmerged branches, 33 commits, all automated checks green per branch |
| Owner stop | The owner instructed that no code change enter the codebase; integration stopped | On `main`, this record was the only repository change |

Every agent's output was checked against the code by a different agent before approval. Agents worked independently: they were not shown each other's findings during evaluation.

**Baseline measured on `781866f` (sandbox, authorised install and build, nothing committed):**

| Check | Result |
| --- | --- |
| `pnpm build` | Pass. The web app ships as one JS chunk of 492 KB (143.6 KB gzip). |
| `pnpm typecheck` | Pass |
| `pnpm lint` | **Fail** on 182 files that predate this evaluation (155 `Yash_Final_Project_Document/`, 21 `.omc/`, 3 `deploy/`, 1 each in `tests/`, `apps/`, `.claude/`). Because `ci.yml` stops at the first failed step, CI runs nothing after lint (A10-001). |
| `pnpm test` (Vitest) | 130 files / 1,357 tests pass |
| `pnpm test:pg` (fresh Postgres 16) | 13 files / 58 tests pass |
| `pnpm test:e2e` (Playwright, Chromium) | 256 pass, **1 fail**: `tests/e2e/responsive.spec.ts` finds 11 px text on `/` at every viewport. Cause: `apps/web/src/components/LandingArt.tsx` sets `fontSize="11"` (A04-001). |

### 27.2 Mind map of the evaluation

```mermaid
mindmap
  root((TalentSphere evaluation 2026-11-20))
    Trust and verification
      Self-made gold badge (A01-001, A03-003)
      Course clicks mint authority evidence (A01-002)
      Alumni domain self-verify (A08-003)
      Institution verify by any instructor (C-27, owner)
    Privacy and erasure
      Erasure on bearer token alone (A06-001, A08-006)
      In-memory leftovers after erasure (A05-004, A08-007, MISS-3)
      No grace-period executor (G-09)
      Inert privacy settings (G-11, G-12)
    Access and accounts
      Restricted users see session error (G-24)
      No password reset or email verification (A02-001)
      Per-account sign-in throttle missing (A08-011)
      Activity score readable by anyone (A08-017)
    Reliability
      No SIGTERM handling (A09-001)
      Lease loss gives permanent 503 (A09-002)
      Health ignores database (G-19)
      Anonymous analytics memory growth (A07-002, A09-004)
      Worker livelock past max attempts (A07-011)
    Delivery and quality
      CI stops at lint (A10-001)
      Landing text 11 px (A04-001)
      Injection tests certify unused guards (A10-002)
      8 routes untested (A10-003)
    Architecture
      13.4k-line route file (A05-006)
      Three hiring-role checks (A05-003, CF-16, CF-20)
      Durable data pointing at ephemeral data (A05-001)
```

#### Flowchart: evaluation process and status of each amendment

```mermaid
flowchart TD
  A[main @ 781866f] --> B[10 independent specialist agents]
  B --> C[169 findings with path:line evidence]
  C --> D[Lead consolidation: 29 candidates]
  D --> E[2 fresh cross-reviewers verify against code]
  E -->|27 approved| F[Approved plan: 28 work items, 4 owners]
  E -->|2 owner| O[Owner decisions §27.8]
  F --> G[Reference implementation in isolated worktrees]
  G --> H[Per-branch build, typecheck, unit, Postgres tests: pass]
  H --> I{Owner: change code in codebase?}
  I -->|No, 21 Nov 2026| J[Specified here as SSOT-AMD-01..28; patches kept outside repo]
  I -->|Future yes| K[Apply patches, run combined e2e + browser checks]
  K --> L[Verified]

  classDef done fill:#e6f4ea,stroke:#2e7d32;
  classDef pending fill:#fff4e5,stroke:#b26a00;
  class B,C,D,E,F,G,H,J done;
  class K,L,O pending;
```

Status ladder for every amendment: `Recommended → Approved → Implemented (unapplied patch) → Tested (automated, per branch) → Verified (e2e + browser)`. The current state of all 28 is **Tested in patch, Not implemented in codebase, Not verified**.

#### Flowchart: approved account-deletion flow (SSOT-AMD-01, SSOT-AMD-02)

```mermaid
flowchart TD
  U[Profile → Delete account] --> T{Typed DELETE and entered current password?}
  T -->|No| X[Delete button stays disabled]
  T -->|Yes| R[POST /settings/erasure/execute]
  R --> P{More than 10 calls for this account in 15 min?}
  P -->|Yes| Z[429 Too many attempts]
  P -->|No| Q{Resuming an interrupted erasure?}
  Q -->|Yes| E[Continue erasure]
  Q -->|No| V{Password correct?}
  V -->|Missing| M[400 VALIDATION_FAILED]
  V -->|Wrong| W["422 details.field = currentPassword"]
  V -->|Correct| E
  E --> D[Delete durable records]
  D --> N["Delete own in-memory records: salary reports, alumni affiliations,<br/>warm intros, connections, endorsements, referrals"]
  N --> S[Sign out, account gone]
  G[30-day grace period and executor] -.->|owner decision, §27.8 item 5| R
```

### 27.3 Agent evaluation summary

> **Historical evidence qualification:** the scope counts and implementation findings in this multi-agent evaluation describe the repository snapshot examined by those agents, not the current tree. For example, the “55 migrations” entry in A06 is a historical evaluation count, not a current migration inventory. Consult `docs/engineering/DATABASE.md` and the tracked migration files for current migration state; neither this historical table nor a generated count replaces source verification.

| Agent | Responsibility | Areas examined | Findings (P0/P1/P2/P3) | Most important findings |
| --- | --- | --- | --- | --- |
| A01 Product & business logic | Purpose, core loop, business rules vs register | SSOT core loop, PRD, BUSINESS_RULE_REGISTRY vs `packages/domain`, billing plans, module value | 16 (0/6/8/2) | A candidate can earn the "verified" badge alone: the web never sends `companyId`, so the employer-domain check never runs, and referees are any email typed (A01-001). Course completion mints `authority_verified` evidence from lesson clicks, with no assessment (BR-048), and the code allows 3 lessons where BR-091 says 5 (A01-002). Rejections store an invented reason, and the outcome loop never closes (A01-003/005). Paid plan cards list features that are not built (A01-008). Module keep/gate/cut table (A01-013). |
| A02 Functional completeness | Feature-by-feature UI→API→domain→storage | 30 modules with a web UI | 15 (0/6/8/1) | Restricted accounts are locked out of their options (G-24). No password reset or email verification exists (A02-001). Jobs cannot be edited (A02-003). Erasure is immediate, and the 30-day path has no UI or executor (A02-004). Most settings do nothing (A02-005). Every web call reaches an existing route with the right method. |
| A03 Micro-features & edge cases | Validation, state guards, idempotency, UI states | Core-loop contracts, domain transitions, pages | 24 (0/5/10/9) | One mailbox can supply every reference, including the role's own work email, which yields score 100 and gold (A03-003). Work-email codes re-issue without limit (A03-004). A double checkout can create two paid subscriptions (A03-016). `mark-read {}` marks everything (A03-001). Revoked evidence is re-stamped on repeat revoke and accepted in applications (A03-011/013). |
| A04 UX/UI & journeys | Navigation, journeys, consistency, a11y, feedback | `App.tsx` route map, pages, components, tokens, JOURNEY_REGISTRY | 18 (0/4/10/4) | Root cause of the e2e failure (A04-001). The responsive test reads computed size, so it misses landing SVG text drawn at about 8 px on a 320 px screen. Restricted session error, and no appeal page (A04-002). No password reset (A04-003). Dark theme, "Nobody can message me" and push do nothing, and the `connections_only` help text is false (A04-005). The Challenges page is live but unlinked (G-16 changed). |
| A05 Architecture | Boundaries, coupling, durability strategy | `server.ts`, storage, durability labels, packages, worker, config | 14 (0/4/3/7) | Durable evidence points at ephemeral courses and certificates, so it cannot be revoked after a restart. Stealth flags are lost and consent defaults to true after a restart (A05-001/002). Three conflicting "who is hiring" checks live in routes, none in the domain (A05-003, CF-16/20 open). Erasure leaves in-memory personal data (A05-004). `TOKEN_SECRET` is read before `.env` loads (A05-007, CF-21 changed). `buildApp` is about 12.9k lines with no module boundaries (A05-006). |
| A06 Database & data | Schema, constraints, RLS, transactions, lifecycle | 55 migrations, `storage/*`, DATABASE.md | 16 (0/4/8/4) | Irreversible erasure on a bearer token. Grace-period requests never run (A06-001, G-09). Erasure leaves personal data and deletes billing records that may need retention (A06-002). Evidence history is overwritten (A06-004, G-21 open). Admin audit is now durable (G-07 partly fixed), but 44 user-level audit writes go to an array nothing reads, and admin audit rows are written outside the action's transaction (A06-005). |
| A07 API & integrations | Validation, envelopes, Stripe, email, worker | Routes vs contracts, `billing-stripe.ts`, `apps/worker/src/email`, claim/queue | 15 (1/5/5/4) | Staging compose passes `EMAIL_FROM=""` and the old `RESEND_API_KEY`, never `BREVO_API_KEY`. The empty string fails env validation, so the API should refuse to boot (A07-001, P0, `deploy/` is protected). Anonymous analytics grows without limit (A07-002). `/health` ignores the DB, and lease loss gives a permanent 503 (A07-008). Stripe events applied by arrival order within one second (A07-007). Worker double execution (D-02) is fixed; retry gaps remain (A07-011). |
| A08 Security, privacy & permissions | OWASP/CWE, authz across routes, secrets, privacy | auth.ts, every route's object-level checks, helmet/CORS, webhooks, k-anonymity | 17 (0/8/5/4) | Core auth holds: signing, expiry, revocation, hashing, reference tokens and webhooks. Erasure lacks re-authentication (A08-006, CWE-306). Erasure leaves salary reports and alumni affiliations public (A08-007, CWE-359). Alumni domain verification trusts unverified emails (A08-003, CWE-287). Self-chosen recruiter role privileges (A08-001/002). Per-account login throttle missing (A08-011, CWE-307). Prior fixes G-03, G-25, G-27, G-30 and G-31 hold. G-01 is partly fixed. |
| A09 Performance & reliability | Startup, memory, shutdown, leases, pooling, bundle | entry points, storage, limiter, worker, bundle | 18 (0/4/9/5) | No SIGTERM handling in API or worker (A09-001). Lease loss gives 503 forever, and there is no healthcheck (A09-002). Production config accepts a transaction-mode pooler, which breaks the writer lock (A09-003). Anonymous analytics can exhaust the heap (A09-004). There is no route-level code splitting (one chunk of 492 KB raw and 143.6 KB gzip, measured in §27.1, against the §20.9 per-route budgets, whose compression basis is not stated). G-17 and G-23 are still open. |
| A10 Testing & QA | Suites, CI, assertion strength, coverage | 5 suites, configs, CI, TESTING.md | 16 (1/6/5/3; 1 unrated) | CI fails at its first step, so nothing after it has run on GitHub (A10-001, P0, protected files). SQLi, XSS and SSRF tests certify guard functions that no production code calls (A10-002). 8 of 278 routes are untested, and no suite checks authentication on every route (A10-003/005). `canViewProfile` is untested (A10-004). |

**Totals:** 169 findings. P0 2, P1 52, P2 71, P3 43, 1 unrated, by the agents' own ratings, before deduplication.

**Prior registers re-verified.** G-01 partly fixed. G-20 changed (wrong ids fixed; omissions remain). G-04 cited as fixed in code comments but not re-verified. G-02, G-03, G-25, G-26, G-27, G-28 (apart from the self-chosen recruiter role), G-30 and G-31 fixed. G-07 partly fixed. G-06 narrowed to 8 routes. G-16 changed. G-19 partly fixed. G-08, G-09, G-11, G-12, G-13, G-15, G-17, G-21, G-23 and G-24 still open. CF-14, CF-15, CF-16, CF-20, CF-22, CF-33, CF-37, CF-41 and CF-45 open; CF-21, CF-25 and CF-28 changed.

### 27.4 Consolidated findings and decisions

#### Overlaps (one root cause, several agents)

| Consolidated | Agents | Root cause |
| --- | --- | --- |
| Restricted accounts locked out (G-24) | A02, A03, A04 | `GET /api/v1/auth/session` missing from `RESTRICTED_SESSION_ROUTES` |
| Erasure without re-authentication | A02, A03, A06, A08 | Destructive route gated by bearer token only |
| Erasure leaves in-memory data | A05, A06, A08, R1 (MISS-3) | No per-module erasure, and wrong-key deletes |
| Anonymous memory growth | A07, A09, R1 (MISS-1, MISS-2) | Unbounded arrays, no metadata bounds, no route body limits |
| Inert settings | A02, A03, A04 | Settings stored and returned but never read |
| Readiness and lease loss | A07, A09 | Liveness-only health; the process keeps serving 503 |

#### Conflicting recommendations and how they were resolved

| Topic | Positions | Decision and reason |
| --- | --- | --- |
| C-20 course evidence | A01: safe to fix now. A05: owner decision | **Split.** Lowering the level to `unverified` is safe: it only removes a claim the code cannot back. Durability, BR-048, BR-091 and the CF-41 cascade are owner decisions. |
| C-29 settings | A02: enforce DM and connection settings now. A03/A04: hide vs implement is an owner decision | **Split.** Enforce `allowConnectionRequests`: one meaning, no exemption question. Make `connections_only` true using the existing portfolio `isConnected` rule. Hide controls that do nothing. DM semantics are an owner decision, because "Nobody" collides with recruiter↔applicant messaging in the core loop. |
| C-07 lease loss | A09: exit. Others: re-acquire the lease in process | **Exit(1)** from the entry point. Re-acquiring in process cannot prove that no other writer took over. |
| C-06 code attempts | A03: carry attempts across resends. R1: drop that | **Drop it.** It contradicts the server's own message and locks out real users. Cooldown and issuance caps cover the abuse. |
| C-14 empty env | Blanket strip vs optional-only | **Optional-only.** A blanket rule would turn `NODE_ENV=""` into `development`, which fails open. |
| C-23 throttle | Per account and per IP | **Per-account failures only.** The code deliberately avoids address-only keys (NAT). Changing that is security architecture. |
| C-26 activity score | Owner/admin only vs profile rules | **`canViewProfile` + `showActivity`.** Owner-only would break a tested recruiter feature. |
| C-21 checkout | A03: everything is an owner decision. A07: client key is safe | **Split.** Client key, subscription re-fetch and logging are mechanism, not pricing. One open session per user needs Stripe test-mode verification. Refund policy is an owner decision. |
| C-11 secret load order | Inject config vs load `.env` first | **Load `.env` first.** Injection adds a global mutable key with a wide test blast radius. |

#### Rejected or deferred recommendations

- **Rejected:** carry attempts across resends (C-06); a blanket empty-env strip (C-14); a per-IP-across-emails login bucket (C-23); in-process lease re-acquisition (C-07); "owner/admin only" activity score (C-26); a runtime `pg_backend_pid()` pooler probe (C-09: it cannot prove session affinity).
- **Not approved now, owner decisions (§27.8):** C-27 (institution-verify authority) and C-28 (job edit).

### 27.5 Approved improvements: implementation-ready specification

Each requirement below is **Approved**. **Codebase status: Not implemented.** The "Ref. patch" column gives the state of the unapplied reference implementation (§27.6). Acceptance criteria are the tests that implemented and passed in that patch.

#### Group A: Security, privacy and erasure

| ID | Requirement (normative) | Acceptance criteria | Ref. patch |
| --- | --- | --- | --- |
| SSOT-AMD-01 (C-04) | `POST /settings/erasure/execute` requires `currentPassword` for a fresh erasure. Missing → 400 `VALIDATION_FAILED`. Wrong → 422 with `details.field='currentPassword'`. At most 10 checks per account per 15 min → 429. A resumed, interrupted erasure does not ask again. The Profile "Delete account" dialog asks for the current password and enables "Delete permanently" only when the box says DELETE and a password is entered. The 30-day grace model stays an owner decision. | No body → 400, the account is intact and the old password still signs in. Wrong password → 422. 11th attempt → 429. Resume path unaffected. | Implemented, tested |
| SSOT-AMD-02 (C-05, MISS-3) | Erasure removes the person's own records from every in-memory module: salary reports, alumni affiliations (both indexes), warm introductions they requested, connections, received endorsements and referral requests. The deletes use the keys each map is actually indexed by. Records owned by third parties follow per-domain retention (owner). | Salary benchmark count drops. The affiliation leaves the directory, and verify returns 404. Endorsements, referrals and connections are gone. Each test fails on `781866f`. | Implemented, tested. Also fixed three more wrong-key deletes the reviewer missed. |
| SSOT-AMD-03 (C-16) | The alumni `email_domain` method is refused (422) while account emails are unverified, both at `/verify` and for auto-verification at creation. The domain match refuses look-alike suffixes such as `stanford.edu.evil.example`. | Creating with a matching domain gives `unverified`. Verify with `email_domain` → 422. The matcher unit tests pass. | Implemented, tested. **Behaviour change: closes self-serve alumni verification until email verification exists. Needs owner acknowledgement.** |
| SSOT-AMD-04 (C-23) | Sign-in keeps a per-account window of **failed** attempts: 15 min, `AUTH_ACCOUNT_FAILURE_MAX`, default 50. Unknown emails are treated identically, so the throttle reveals nothing about which accounts exist. Above the cap → 429. Bystander accounts are unaffected. | Many-address guessing → 401… then 429. The same sequence for an unknown email. Another account unaffected. | Implemented, tested |
| SSOT-AMD-05 (C-26) | Reading another person's activity score applies `canViewProfile` (403 as for `/profile/:id`) and the target's `showActivity` (403 unless owner, admin or moderator). Unknown user → 404. `claim-activity` is unchanged (owner). | A peer reads a public profile → 200, then 403 after `recruiters_only`. A recruiter → 403 after `showActivity:false`. The owner → 200. | Implemented, tested |
| SSOT-AMD-06 (C-06) | Work-email codes: 60 s re-issue cooldown, kept across restarts through the durable challenge's `createdAt`. At most 5 issues per account per hour and 10 per address per day. At most 10 reference requests per account per hour. Above a limit → 429. The web disables "Send a new code" for 60 s and says why. Attempts are **not** carried across re-issues. | Cooldown → 429 with exactly one outbox job. 6th issue per hour → 429. 11th code to one address across 3 accounts → 429. 11th reference → 429. | Implemented, tested |

#### Group B: Reliability, configuration and integrations

| ID | Requirement | Acceptance criteria | Ref. patch |
| --- | --- | --- | --- |
| SSOT-AMD-07 (C-14) | Empty strings count as unset **only** for optional variables without a default. `NODE_ENV=""` still fails validation. | `EMAIL_FROM=""` boots. `NODE_ENV=""` fails. | Implemented, tested |
| SSOT-AMD-08 (C-11) | `.env` is loaded by a side-effect module imported before anything reads `TOKEN_SECRET` | The secret from `.env` signs tokens in a non-container run | Implemented, tested |
| SSOT-AMD-09 (C-09) | Deployed config refuses port 6543 on any Supabase host and `pgbouncer=true` on any host, with or without `SUPABASE_PROJECT_REF`. Session pooler and direct connections on port 5432, and self-hosted 6543, are accepted. | 5 config cases | Implemented, tested |
| SSOT-AMD-10 (C-15) | Booleans in query and env are parsed strictly: `true/false/1/0` in any case, trimmed. Anything else → 400, or a boot failure for env. | `includeUnverified=false` hides unverified roles. `maybe` → 400. | Implemented, tested |
| SSOT-AMD-11 (C-03, MISS-1, MISS-2) | Anonymous analytics: 64 KB body limit, 60 requests per 60 s, retained events in a bounded ring buffer, metadata bounded in size and depth including array elements (BR-27), and responses never contain `ipHash` or `userAgent`. `POST /activity/events` gets the same metadata bounds, a body limit, a per-route rate limit and a cap of 1,000 retained events per user. | Unit bound tests. Oversized body → 413. Sanitised arrays. Response fields. | Implemented, tested |
| SSOT-AMD-12 (C-10) | The telemetry route reads the durable `showActivity` setting, so an explicit opt-out survives a restart. The default-consent model is unchanged (owner). | Postgres test: after a restart, an opted-out user's event is anonymised and a bystander's is attributed | Implemented, tested |
| SSOT-AMD-13 (C-07) | Unauthenticated root `GET /ready`: 200 `{status:'ready'}` or 503 `{status:'not_ready'}` after a database round trip with a 2 s limit, exempt from the rate limiter. On writer-lease loss the process exits 1 from the entry point. In memory mode `/ready` reports ready. | Lifecycle unit tests. `/ready` integration tests. | Implemented, tested |
| SSOT-AMD-14 (C-08) | API and worker handle SIGTERM and SIGINT: stop accepting work, finish in-flight work, exit 0 within 8 s (under Docker's 10 s default) or exit after the deadline | SIGTERM → close then exit 0. A hanging close → exit after 8 s. A second signal is ignored. | Implemented, tested |
| SSOT-AMD-15 (C-22) | The worker dead-letters a job at claim time once it is past max attempts. The lease is measured with the worker's own clock from the moment it asked for the claim. | Max-attempt and skewed-clock tests. One existing test that asserted the livelock was rewritten to the correct behaviour, not weakened. | Implemented, tested |
| SSOT-AMD-16 (C-21 a, b, d) | `PaidPlans` sends a stable `idempotencyKey` for each plan and cycle. `customer.subscription.*` events apply the subscription re-fetched from the provider, and a provider failure → 503 so Stripe redelivers. A second live subscription is logged at error level with both ids. One open checkout session per user (c) and the refund policy (d) are **not approved now**. | A same-second older event delivered last does not undo `active`. Provider failure → 503. Normalisation keeps the event time. | Implemented, tested (fake gateway only; Stripe test mode not exercised) |

#### Group C: Functional, domain and UX

| ID | Requirement | Acceptance criteria | Ref. patch |
| --- | --- | --- | --- |
| SSOT-AMD-17 (C-01) | Restricted (suspended or banned) accounts can call `GET /api/v1/auth/session`. Every other non-allow-listed route still returns 403. | Automated: a suspended account's `/auth/session` → 200 while e.g. `/evidence/mine` stays 403. Browser check (not run): `/dashboard` shows `restricted-notice` and export works | Implemented, tested |
| SSOT-AMD-18 (C-02) | Landing SVG captions are at least 12 px. The fix goes in the art, never the test threshold. | `responsive.spec.ts` passes | Implemented; e2e not run on the patch |
| SSOT-AMD-19 (C-12) | Revoking or disputing again → 409. Applying with revoked evidence → 422. The pipeline response strips evidence metadata (`disputeReason`, `revokedBy`, …). | Domain and integration tests | Implemented, tested |
| SSOT-AMD-20 (C-13) | `POST /notifications/mark-read` requires explicit ids or `all:true` → otherwise 422. The web caller already sends explicit ids or `all:true` (no change needed). | `{}` → 422. Mark-all and mark-one still work. | Implemented, tested |
| SSOT-AMD-21 (C-17) | A reference is refused (409) when the referee email equals the candidate's account email, the role's work email, or an existing reference on the same role. A stronger independence policy remains an owner decision (A01-001). | 409 cases. The score is not inflated by a single mailbox. | Implemented, tested |
| SSOT-AMD-22 (C-18) | A rejection without a reason stores no reason, and none is fabricated. BR-217 categories remain an owner decision. | Automated: no stored or returned reason. Browser check (not run): no reason line shown | Implemented, tested |
| SSOT-AMD-23 (C-19) | The career assistant uses the caller's own skills or says they have none. It never uses hard-coded skills. | Unit and integration tests | Implemented, tested |
| SSOT-AMD-24 (C-20) | Course-completion evidence is created `unverified` / `pending`, labelled "not assessed" | The LMS test was rewritten because it encoded the defect | Implemented, tested |
| SSOT-AMD-25 (C-25) | Profile `privacy` and settings `profileVisibility` are one value, offered identically on both pages | Both pages show the same value | Implemented, tested |
| SSOT-AMD-26 (C-29) | `allowConnectionRequests:false` → 403 on connection requests. `connections_only` profiles are visible to accepted connections (an optional `isConnected` on `canViewProfile`), so after a restart they fail closed to private. Settings controls that do nothing are hidden, while API fields still round-trip. DM enforcement is an owner decision. | `canViewProfile` visibility matrix. Connection 403/201. A connected peer sees the profile, a stranger does not. | Implemented, tested |
| SSOT-AMD-27 (PLAN-COPY) | Plan cards list only built features. The AI-quota lines are kept. Prices, caps and entitlements are unchanged. | `plan-limits-domain` test still passes | Implemented, tested |

#### Group D: Test coverage

| ID | Requirement | Acceptance criteria | Ref. patch |
| --- | --- | --- | --- |
| SSOT-AMD-28 (C-24) | A route authorization sweep: every `/api/v1` route not in an explicit public set (49, each with a reason) returns 401 for no token, a tampered token, a wrong-secret token and garbage. Tests cover the 8 previously untested routes. | 228 routes × 4 cases pass | Implemented, tested (tests only) |

**New findings from Group D (not yet approved):**

- **I-D-01 (Low):** `GET /evidence/subject/:subjectId` returns the oldest records first, unlike `/evidence/mine` (`server.ts`).
- **I-D-02:** `GET /skills/endorsements/recipients/:id` is anonymous (`server.ts`), but `docs/system-model/06-route-authorization.md` says it needs sign-in. That document has further mismatches with the code (3–4, depending on how they are counted). An owner must decide which one is right.

### 27.6 Implementation summary

| Group | Branch (sandbox only, not pushed as of 21 Nov 2026) | Commits | Files | Items |
| --- | --- | --- | --- | --- |
| A | `impl/a-security` | 7 | 33 (+1,552 / −293) | AMD-01…06 |
| B | `impl/b-reliability` | 10 | 39 (+2,091 / −193) | AMD-07…16 |
| C | `impl/c-functional` | 13 | 40 (+1,244 / −171) | AMD-17…27 |
| D | `impl/d-tests` | 3 | 6 (+903) | AMD-28 |

- **New features introduced:** readiness probe (AMD-13), graceful shutdown (AMD-14), route authorization sweep (AMD-28).
- **Existing features enhanced:** AMD-01…12 and AMD-15…27.
- **Features replaced or removed:** inert Settings controls hidden (AMD-26); unbuilt plan copy removed (AMD-27).
- **Affected modules:** auth/session, settings/erasure, evidence, work history/references, notifications, connections/profile visibility, alumni, analytics/activity, LMS completion, AI assistant, billing/Stripe, config, worker, landing page, Settings/Profile/Evidence/Hiring pages.
- **Protected build files touched:** none. **Migrations added:** none.

**Codebase status of every item (as of 21 Nov 2026): Not implemented, by owner instruction.** To adopt any group, apply its patch on a branch, run the §27.7 checks, run the e2e and browser checks that were not done (§27.7), and review the owner acknowledgements (§27.8).

### 27.7 Validation summary

| Check | Group A | Group B | Group C | Group D | C + D merged (lead) |
| --- | --- | --- | --- | --- | --- |
| `pnpm build` | Pass | Pass | Pass | Pass | Pass |
| `pnpm typecheck` | Pass | Pass | Pass | Pass | Pass |
| `pnpm test` | 133 files / 1,390 pass | 135 / 1,414 pass | 1,423 pass | 133 / 1,378 pass (1 expected fail, I-D-01) | 137 / 1,444 pass |
| `pnpm test:pg` | 13 / 58 pass | 15 / 62 pass | 58 pass | 13 / 59 pass | not run |
| Prettier on changed files | Clean | Clean | Clean | Clean | — |
| `pnpm test:e2e` | **Not run** | **Not run** | **Not run** | **Not run** | **Not run** |
| Browser verification (Reticle) | **Not run** | **Not run** | **Not run** | — | — |

- **Regressions:** none found in the automated suites of any branch. Existing tests that encoded a defect were rewritten to the correct behaviour: the C-22 worker clock test (named in its commit), the C-20 LMS level assertion, the C-16 alumni integration test (it asserted the bypass) and the C-17 removal fixtures; the latter three are recorded in the implementer reports, not in commit messages. The implementers report that no assertion was loosened; this was not independently audited line by line.
- **Edge cases covered:** empty and invalid input (AMD-07, 10, 20), repeated actions (AMD-19), limits (AMD-04, 06, 11), restart behaviour (AMD-06, 12), signals and deadlines (AMD-14), clock skew (AMD-15), same-second event ordering (AMD-16).
- **Not validated:**
  - All four groups together: A and B were never merged with C and D.
  - E2E for any change, including the e2e specs edited in the patches (`checkout-idempotency.spec.ts`, `alumni-networks.spec.ts`).
  - Browser checks of the Delete-account dialog, the resend button, Settings and the landing page.
  - Stripe test mode.
  - Any deployed environment.
- **Outstanding failures in the codebase:** the 182-file lint failure (A10-001) and the 11 px landing text (A04-001) remain, because no code was changed.

**Status key used in this part:** Recommended → Approved → Implemented (unapplied patch) → Tested (automated, per branch) → Verified (end-to-end and browser). **As of the 2026-11-21 evaluation, no item had reached Verified and no item was implemented in the codebase.**

## From SSOT.md: Part VIII, §27.9

### 27.9 Remaining limitations of this evaluation

- Static review was supplemented by automated suites only. There was no penetration test, load test or deployed-environment check. The rendered UI was checked only through the existing Playwright baseline.
- Agent findings carry their own confidence labels. Items marked _Suspected_ in the agent reports and not listed in §27.5 have not been verified.
- Two process incidents occurred, and neither left a trace in the codebase:
  1. An evaluation agent wrote scratch analysis files into the lead's sandbox copy. They were deleted.
  2. `git stash` is shared across worktrees, so one implementer popped another's stash. It was detected, reverted, and the affected work was confirmed intact.
- §27.1–§27.9 record evaluation evidence as of 21 Nov 2026; §27.11 records the later passes. This Part does not change §1–§26 intent, and SSOT-AMD-01…28 were approved as requirements for `main` and are pending there as implementation; whether they bind this branch is an open owner decision (see the note at the start of this Part).

## From SSOT.md: Part VIII, §27.11

### 27.11 Second pass (21–22 November 2026)

Later on 21 Nov 2026 the owner asked for all work to be committed and pushed, and the four reference branches of §27.6 were pushed. That ended the "no code change" status of §27.1–§27.9 for the code delivered on branch `feat/integrate-audit-fixes-2026-11-21`, and for no other branch. The owner then asked for the full brief to be run a second time, on the code and on this specification. This section records both. Status is only what the executable evidence in §27.11.1 supports (V61-29).

#### 27.11.1 Code pass (dated history; delivered to `main` in PR #80)

| Stage | Result | Where recorded |
| --- | --- | --- |
| Integration | The four reference branches from §27.6 were merged onto `main` @ `6b36d20`. The first combined run, on `50d9861`, gave: build and typecheck pass; Vitest 1,534 pass; Postgres 63 pass; Playwright 258 passed, 0 failed. | That branch's `SSOT.md` §27.11 |
| Re-evaluation | Ten fresh specialist agents (the §27.3 roles) re-checked pass-1 findings, reviewed the integration diff and reported 97 new findings (by the agents' own counts). Two cross-reviewers verified 22 candidates: 17 approved, 1 rejected and replaced, 4 left to the owner. | As above |
| Implementation | Three implementers built the approved items (written "pass-2 K-01…K-21" here, because a reference document, `30_PRIOR_IMPLEMENTATION_REFERENCE/08-ROADMAP-AND-DECISIONS.md`, has its own K-nn table; that branch's §27.11 calls them K-01…K-21) in 22 commits. Highlights: referee independence enforced at request, work-email verification and scoring; evidence and employer-review reads no longer leak internals; race-free limiters; a flood-safe `/ready`; Stripe idempotency-key renewal after failure; an honest restricted-account interface; new browser tests. | As above |
| Final validation | On `2cb736a`: build and typecheck pass; Vitest 146 files / 1,571 pass; Postgres 15 files / 66 pass; Playwright (Chromium) 265 passed, 0 failed. Reticle did not run (no tools in the session), so "verified in a browser" means Playwright only. | As above |
| Delivery | Pull request #80, merged to `main` on 22 Nov 2026 as `abc2326`. The results above were measured on branch tip `2cb736a` before the merge and were not re-run on the merge commit. CI stops at `pnpm lint` on 182 pre-existing non-source files, the same as on `main` (§27.8 item 3). | PR #80 |

PR #80 merged on 22 Nov 2026, so the SSOT-AMD items and the approved pass-2 K items it carries are **Implemented** on `main`; **Tested** only as far as the pre-merge results above go; **Verified** is not claimed (no Reticle run, no deployed environment). K-18, K-20, K-22 and parts of K-14 and K-19 are owner decisions and are not implemented on any branch.

#### 27.11.2 Specification pass (this file, v6.2 → v6.3)

| Stage | What was done |
| --- | --- |
| Independent review | Five reviewers, each combining two of the ten roles, reviewed v6.2 against itself, the reference documents and (for silence only) what `main`'s implementation had to decide. They were: product and functional; micro-features and UX; architecture and API; data and security; performance and testing. They worked the §27.10 open issues and proposed exact edits. |
| Cross-review and application | An editor who wrote none of the edits checked each one against its evidence and against the rulings. It applied only justified edits, merged overlaps, turned owner questions into neutral "open — needs owner decision" notes, and logged every decision with its reason. |
| Checks | The lead's mechanical checks (citations, anchors, paths, tables, Mermaid parse, register ids, Prettier) and an independent final review — results in §27.11.3. |

#### 27.11.3 Results of the specification pass

| Measure | Result |
| --- | --- |
| Review output | About 121 findings and 172 proposed exact edits from the five reviewers |
| Editor decisions | 112 applied · 50 applied with changes (overlaps merged, wording narrowed) · 8 rejected · 2 left to the owner · plus one editor note merging three proposals (§13.8) |
| Examples of rejections | An edit that would have decided the open WCAG target question (owner, §21.5) · an edit that changed a terminal-state set (V61-11, OPEN-45) · edits that depended on this record, which the lead wrote instead |
| Mechanical checks on the assembled file (lead) | Every `§` citation resolves, except the deliberate old-number mention in the §25.3 renumbering record · 0 missing in-page anchors · 0 missing relative paths on this branch · 0 table column mismatches · 31 of 31 Mermaid blocks parse with `mermaid@11` (headless parse, not a visual render) · Prettier clean |
| Register ids | No id present in v6.1 or v6.2 is missing. New ids cited: `A11Y-002` (the A11Y-001..010 range of §21.6); `OPEN-15`, `OPEN-LGA-02`, `OPEN-LGA-05`, `OPEN-LGA-07`, `BE-01`, `FM-12`, `FM-25`, `SLO-19` and `RMP-1` (reference documents on this branch); `K-01…K-21` (pass-2 items, §27.11.1); `CWE-601` (external). `ARCH-001…ARCH-012` are named only as absent. No register id is minted. |
| Independent final review | Reviewer RV-C, who neither proposed nor applied any edit, checked all 146 changed hunks and found 23 defects (3 must-fix, 11 should-fix, 9 nits). All were fixed before commit, apart from two layout-only readability nits left as they are. |

Owner decisions raised in this pass are recorded inline as "open — needs owner decision" where they occur; §27.10's table covers only the issues v6.2 listed. Among them: the 64 tables the specification uses but the locked schema lacks; the API's database identity and the admin RLS claim; recruiter role grant and lockout recovery; the erasure cancel window and executor; the reliability contract (§20); untestable acceptance criteria and missing VER texts; and terminal-state sets.

## From INDEX.md: dated file counts (former opening paragraph)

The documentation was consolidated on 2026-11-25; that is historical context, not the current size. A recursive Git tree measurement at `main` commit `e71face6b826d3a1c9146c4e66700c6db7ac61eb` (tree `53ba0bb90c4330753119ab83f47b40e8050c3870`; measured 2026-12-22) found 205 tracked files under `docs/`, all of them Markdown; the complete repository contained 242 Markdown files. The JSON, CSV, DOT, Python and MJS files that the tree held on 2026-12-21 were removed that day. The merge of 2026-12-22 then took `docs/` to 202 files and the repository to 239. No standalone `.mmd`, `.svg` or rendered `.png` diagram files are tracked under `docs/`. These are Git-tree counts, not a working-directory inventory; see `governance/DOCUMENTATION_INVENTORY.md` for the counting method. The earlier byte distribution in `reports/DOCUMENTATION_REMEDIATION_BASELINE.md` remains a dated snapshot. Every old path and its recorded disposition is listed in [`archive/REMOVED_FILES.md`](../../archive/REMOVED_FILES.md).

## From INDEX.md: Documentation audits

## Documentation audits

- **2026-10-23:** the file-by-file inventory (`docs/history/consolidated-2026-12/system-model/01-inventory-and-coverage.md`) classified every tracked Markdown document then; four redundant files were consolidated (197 to 193).
- **2026-11-25:** one documentation home. `PRODUCT_BLUEPRINT/` moved to `docs/blueprint/` (106 files to 49), `Yash_Final_Project_Document/` to `docs/archive/target-blueprint/` (246 files to 40), `BRAIN/` into `docs/history/`, and the rest of `docs/` went from 50 files to 32. The tool output in `graphify-out/` (127 files) and the empty Obsidian vault in `TalentSphere/` were deleted. See [`archive/REMOVED_FILES.md`](../../archive/REMOVED_FILES.md).
- **2026-11-26 (one folder):** the last documents outside `docs/` moved in with `git mv`, history kept: `ARCHITECTURE.md` and `SSOT.md` from the root to `docs/`, `project-mindmap/` to `docs/mindmap/` (its generator scripts now write there), and `supabase/hosted/README.md` to `engineering/HOSTED_SUPABASE.md`. Links were rewritten; the files that must stay where a tool reads them are listed under [Layout](../../INDEX.md#layout). Dated reports, history and archive text keep the old names as written at the time.
- **2026-11-26 (owner-approved cuts):** the 2 MB `reports/DOC_DEDUP_2026-11-25_GROUPS.md` appendix was retired, and the mind map catalog's 137 module pages became 9 files, one per application (in parts when large). Logged in [`archive/REMOVED_FILES.md` §7](../../archive/REMOVED_FILES.md#7-retired-or-folded-on-2026-11-26-owner-approved-cuts) and `reports/DOC_DEDUP_2026-11-25.md` §12.
- **2026-11-26 (fourth round, by reading):** superseded records moved out of living documents into [`history/PROJECT_HISTORY.md`](../../history/PROJECT_HISTORY.md): `system-model/MASTER_SYSTEM_MODEL.md` (a hand-built 2026-11-10 graph, now replaced by the generated `project-mindmap/`), the greenfield source reconciliation from `governance/GOVERNANCE.md`, and `engineering/TARGET_ARCHITECTURE.md` §11 (an older copy of SSOT §12.6 to §12.12). Stale statements fixed in `README.md`, `quality/TESTING.md`, `system-model/02-flows.md` and the `GOVERNANCE.md` authority list. See `reports/DOC_DEDUP_2026-11-25.md` §11.
- **2026-11-25 (third round):** the 130 files in `.agents/teamwork/` became two history files, `engineering/PROJECT_MAINTENANCE.md` became §10 of `quality/OPERATIONS.md`, and the canonical set above was mapped. Documentation files went from 429 to 313 with 0 broken relative links. Per-file inventory and classification: `reports/DOC_DEDUP_2026-11-25.md` §10.
- **2026-11-25 (second pass):** paragraph-level duplicate scan and doc-to-code sync; the copies of the feature and business-rule registries in `system-model/MASTER_SYSTEM_MODEL.md` §4 and §5 were replaced with links. See `reports/DOC_DEDUP_2026-11-25.md`.
- **2026-11-30 (documentation-first audit):** every document inventoried and checked against the code at `466ba74`, with build, typecheck, lint and all test suites run fresh. Canonical docs corrected (API index now 298 of 298 routes, database with ER diagram, security controls as built, operations, testing, app flow, architecture diagrams, ADR review, tracker); the mind map regenerated with the split route modules; new [`governance/GAP_REGISTER.md`](../../governance/GAP_REGISTER.md) and `reports/DOCS_AUDIT_2026-11-30.md`. No document deleted.



## Earlier wording of lines edited in living documents

Each block holds, unchanged from commit `949a7ac`, the lines of one file that were reworded or retargeted on 2026-12-22 because the documents they describe moved. They are fenced so that their old relative links are not followed.

### docs/INDEX.md

```text
| P3 | Planning, review, or deciding what is open | `engineering/DECISIONS.md`, `governance/GOVERNANCE.md`, `governance/IDENTIFIER_CROSSWALK.md`, `governance/IDENTIFIER_INTEGRITY.md`; only the relevant rows of `governance/GAP_REGISTER.md` and `governance/IMPLEMENTATION_TRACKER.md` |
| How the product should change next, and why: audit, positioning, new modules, import strategy, architecture evolution, phased roadmap (proposed) | `product/TRANSFORMATION_PLAN.md` |
| Source coverage and documentation disposition (2026-10-23 snapshot; the 2026-11-30 inventory is in the docs audit (`docs/history/consolidated-2026-12/reports/DOCS_AUDIT_2026-11-30.md`)) | `system-model/01-inventory-and-coverage.md` |
| Integrated product, journey, system, data and state flows (curated, one file) | [`FLOWMINDMAP.md`](FLOWMINDMAP.md) | the frozen `mindmap/` snapshot views for full detail at `e5c598a` |
| Architecture knowledge base (L0–L10 hierarchy, 10 L1 domains, technical/data maps, verification/gaps; seven source-derived diagrams are embedded in `architecture/README.md`; the machine graph data was removed on 2026-12-21) | `architecture/README.md` | `architecture/HIERARCHY.md`, `architecture/DOMAINS.md`, `architecture/TECHNICAL_AND_DATA.md`, `architecture/VERIFICATION_AND_GAPS.md`, `architecture/VALIDATION_REPORT.md`, `reports/DOCUMENTATION_REMEDIATION_2026-12-19.md` |
| Where each diagram lives and how to drill down (overview first) | `DIAGRAM_MAP.md` |
1. **What exists today:** the code, then `ARCHITECTURE.md`, then `docs/mindmap/` (`docs/history/consolidated-2026-12/mindmap/README.md`) (a frozen snapshot of the code at `e5c598a`, generated before the documentation generators were removed on 2026-12-21; it names the commit of its test results and is maintained by hand, GOVERNANCE.md §2), then `system-model/01-inventory-and-coverage.md` (a 2026-10-23 snapshot). Dated reports do not override newer source.
Unresolved conflicts are listed in `governance/GOVERNANCE.md` and [`system-model/03-conflicts-conditions-audit.md`](system-model/03-conflicts-conditions-audit.md). They are not resolved by assumption.
**Identifier series (verified 2026-12-14; nothing renumbered).** Several series look alike and must be cited with their owner: `C-nn` documentation conflicts live in `governance/GOVERNANCE.md` (C-1 to C-27; C-19 has no row there); `CF-nn` code-versus-document conflicts live in `system-model/03-conflicts-conditions-audit.md` (CF-01 to CF-30; CF-08 and CF-09 have no row); `GAP-nnn` means the governance gap register, and an SSOT intent gap is cited `SSOT GAP-nnn` (C-23); `ADR-nnn` is ambiguous for 001 to 013 until C-13 is decided, so cite the owning document; business rules `BR-01` to `BR-35` use two digits and later ones three (C-9). A number with no row is an unallocated or retired ID: do not reuse it. The crosswalk and its limits are in `governance/IDENTIFIER_CROSSWALK.md`.
  FLOWMINDMAP.md               integrated flow map: personas, journeys, request, system, data, states
Source model and dated verification records, updated 2026-10-23. A source diagram is not a live-system verdict. Reading order for a new engineer: `02` (F1, then the flow you work on), the condition matrix in `03`, then the conflict register in `03` for what to distrust.
| `system-model/01-inventory-and-coverage.md` | Current status, documentation classification, domain/source map, validation and historical inventory |
| [`system-model/02-flows.md`](system-model/02-flows.md) | Mermaid flowcharts F1 to F7: architecture, auth, jobs and applications, verified work history, Stripe billing, boot and background jobs, web journeys |
| [`system-model/03-conflicts-conditions-audit.md`](system-model/03-conflicts-conditions-audit.md) | Conflict register (7 resolved, 21 open, with decision records), the condition and business-rule matrix (62 rules) and the completeness audit |
Rules for keeping it true: change a diagram in the same commit as the code it describes; cite code by file path and symbol, never by line number (GOVERNANCE.md §2); add every new contradiction to the conflict register instead of fixing a document silently.
| `governance/DOCUMENTATION_INVENTORY.md` | Tracked Git-tree inventory and counting method; dated snapshots, not a semantic authority register. |
| `governance/IDENTIFIER_INTEGRITY.md` | Identifier namespace and collision findings; preserves current crosswalk rules and identifies the need to rerun against the current source revision. |
| `product/TRANSFORMATION_PLAN.md` | **Proposed** product transformation plan (2026-11-26): evidence-based audit, positioning and wedge, module register with phases, skill-signal ledger, import strategy, architecture evolution, roadmap P0 to P3 and first slices TS-01 to TS-14, decisions TPD-01 to TPD-10. Owns the reasoning; work items are tracker rows T-021 to T-033. |
| `product/IDEAL_STATE_GAP_ANALYSIS.md` | **Proposal, not authoritative** (2026-12-10): ten production-critical capabilities compared as current verified state, documented state and a suggested ideal state, each with decision status Proposed. First pass only; the areas it did not analyse are listed in the file. |
| Unresolved documentation conflicts (including C-8 and C-22) | `governance/GOVERNANCE.md` and the conflict register in [`system-model/03-conflicts-conditions-audit.md`](system-model/03-conflicts-conditions-audit.md) |
- Paths read by tests, code comments or CI, or cited by the frozen mind-map snapshot, keep their exact names: `PRICING.md`, `system-model/01`, `02`, `06`, `quality/*`, `engineering/API_CONTRACTS.md`, `CODE_STYLE.md`, `experience/*`, `registries/*`, `reports/FEATURE_STATUS_2026-10-21.md`, `reports/IMPROVEMENT_PROGRAM_2026-10-10.md` and this file.
```

### docs/governance/DOCUMENT_REGISTRY.md

```text
| docs/governance/IDENTIFIER_INTEGRITY.md | Current findings and validation limits for cross-source identifier integrity; this report does not own identifier definitions. | IDENTIFIER_INTEGRITY_REPORT | CURRENT | UNASSIGNED — OWNER DECISION REQUIRED | Reconciles the reported identifier families and records the BR-247..BR-254 reputation-migration mapping as owner-gated, based on repository evidence at 3ab8c610 and CI evidence at 6c0a274. | None recorded |
| docs/architecture/** | UNVERIFIED pending per-file review | Contains a mixture of architecture references, generated assets and graph data; do not assign one status to every artifact. |
| docs/system-model/** | HISTORICAL / SNAPSHOT | Existing index identifies this as a 2026-10-23 source model and dated verification snapshot. |
```

### docs/governance/GOVERNANCE.md

```text
| `GENERATED` | Catalogues, maps and views produced by the documentation generators removed on 2026-12-21 (`docs/mindmap/`, the `docs/architecture/` views). | Frozen snapshots of the commit they name; their source inputs own the meaning and a snapshot cannot override them. No new document may be generated (section 2, "Documentation is authored by hand"). |
**Former generated snapshots.** `docs/mindmap/` and the architecture views in `docs/architecture/` were produced by the removed generators. They are frozen snapshots of the commit their pages name (the mind map: code at `e5c598a` with the `dd1a8cb` test results, 2026-12-21). They are documentation and stay in place, but they are no longer regenerated: correct a passage by hand after verifying it against the source, or mark it stale, and never treat a snapshot count as current. The mind map's machine-readable datasets (`MASTER_PROJECT_GRAPH.json`, `ID_LEDGER.json`, `COMPLETE_FEATURE_INVENTORY.json`, `USER_JOURNEYS.json`, `EXECUTION_RESULTS.json`, `EVIDENCE_REGISTER.csv` and `TRACEABILITY_MATRIX.csv`) were removed on owner request on 2026-12-21 (`archive/REMOVED_FILES.md` section 10); the snapshot pages that cite them stay as written. `docs/architecture/knowledge_graph.json` and `docs/mindmap/master/MASTER_PROJECT_GRAPH.dot` followed later the same day (section 11), so no machine-readable dataset of the former generators remains.
| A former generated snapshot (`docs/mindmap/`, `docs/architecture/` views) is wrong | No generator exists any more. Verify against the source and correct the passage by hand, or mark it stale with the date; never add a script to rewrite it. | Section 2, "Documentation is authored by hand" |
```

### docs/governance/IDENTIFIER_CROSSWALK.md

```text
| `CF-nn` (`03-conflicts-conditions-audit.md`) | 28 | CF-01–CF-30 | CF-08, CF-09 | A separate series from `C-n`: code-versus-document conflicts. CF-01 to CF-07 resolved, CF-10 to CF-30 open. |
```

### docs/system-model/06-route-authorization.md

```text
Evidence: four read-only investigators each read the handlers for a share of the routes, then in `apps/api/src/server.ts`, and compared them with `apps/api/src/durability.ts`. The first pass (`02-flows.md`) covered auth, jobs and applications, work history, billing and boot. Together the two passes cover most route groups; route groups not listed here were not read. Status of each claim: **Reported** (investigator cited a line) unless marked **Fixed** or **Tested**.
See `02-flows.md` (F2 to F5) and the condition matrix (`docs/history/consolidated-2026-12/03-conflicts-conditions-audit.md`) (formerly `04-conditions.md`).
```

## From SSOT.md: ID lists, 2026-12-23

Cut from `docs/SSOT.md` (source commit `f53c57dc139e5fb5893a5ebffdee16a17e3bbf81`). The text is unchanged except for link paths, and it is kept because each ID below is explained nowhere else. Section numbers are those of SSOT v6.3. None of it is a current requirement.

### 10.9 Complete State Machine Index

> v6.1 amendment: see Appendix E, items V61-11 and V61-18

Measured: this index has 45 rows and §10.10 draws 7 canonical diagrams; §24.8.1 locks the state-machine count at 53 (see Appendix E, item V61-10). Certification Attempt appears twice (a generic row and an F-115 row) with different terminal sets. Several rows list a state that later moves on, which §10.11 ("Terminal states are irreversible without a new entity") does not allow for a terminal state: Organization `active` and Instructor `active`, Course Version `current` (superseded by SCI-19), Course (authoring) `published` (BR-114), Certificate `verified` (the Credential machine revokes and expires verified items), Job `closed`, Contest `results_published`, Course Order `enrolled`, and Skill Freshness `demoted` (its F-123 diagram has `demoted --> fresh`). Until OPEN-45 closes, read this column as terminal or long-lived resting states. State names are written in lower `snake_case`; where a terminal set below differs from the §10.10 diagram for the same entity, the difference is recorded under that diagram and is not resolved here (V61-11).

| Entity | Terminal States |
| --- | --- |
| Application | hired, rejected, withdrawn, stale_withdrawn, candidate_unresponsive |
| Job | closed, archived |
| Offer | hired, closed |
| Enrollment | completed, dropped, expired |
| Organization | active, archived |
| Interview | completed, cancelled |
| Mentor Relationship | completed, cancelled |
| Certificate | verified, revoked, expired |
| Moderation | approved, rejected |
| Challenge Submission | passed, failed, error |
| Background Job | succeeded, dead |
| License/Seat | expired, revoked, returned |
| Managed Learner | independent, archived |
| Media Asset | ready, failed, archived |
| Purchase Request | purchased, cancelled |
| Course (authoring) | published, archived, unpublished |
| Course Version | current, superseded |
| Quiz Attempt | graded |
| Assignment | graded, returned |
| Peer Review | completed |
| Learning Path Enrollment | completed, dropped |
| Course Order | enrolled, cancelled, refunded |
| Coupon | exhausted, expired, revoked |
| Payout | paid, failed |
| Company Review | published, removed |
| Salary Report | aggregated |
| Interview Question | published, rejected |
| Contest | results_published, archived |
| Certification Attempt | passed, failed, expired |
| Post | deleted, hidden_by_moderation |
| Comment | deleted, removed_by_moderation |
| Newsletter Issue | sent, failed |
| Recommendation | displayed, declined, withdrawn |
| Outreach Message | replied, expired |
| Group Membership | left, removed |
| Event | completed, cancelled |
| Migration Job | completed, failed, cancelled |
| Instructor | active, retired |
| Skill (F-84) | merged |
| Credential (F-96) | revoked, expired |
| Interview Assessment (F-88) | reviewed, cancelled, no_show |
| Career Readiness (F-91) | completed, abandoned |
| Mentorship Session (F-90) | rated, declined, cancelled |
| Certification Attempt (F-115) | certified |
| Skill Freshness (F-123) | demoted |

### 12.11 Domain Boundary Rules

- Domain layer pure TS (ARCH-013)
- Application layer orchestrates; HTTP application APIs are thin adapters (ARCH-014)
- Infrastructure implements domain ports (ARCH-015)
- Cross-feature imports via `index.ts` barrels only (ARCH-016)
- Atomic promotion rule (ARCH-017)
- Cross-context via events or application-service interfaces (ARCH-018)
- Zero circular dependencies (ARCH-019)
- Routes are thin composition (ARCH-020)

ARCH-001…ARCH-012 do not appear in this file, and ARCH is not a register in §24.8.1; ARCH-013…ARCH-020 are defined only by the lines above.

### 12.20 Interface Contracts (CON-001..CON-016)

| ID | Contract |
| --- | --- |
| CON-001 | Error contract: RFC 9457 |
| CON-002 | API versioning: path-versioned; additive within major |
| CON-003 | Pagination: cursor-based; limit default 20, max 100 (target default 25 is Proposed, V61-25) |
| CON-004 | Filtering & sorting: allow-listed; sort keys indexed |
| CON-005 | Idempotency: `Idempotency-Key` on non-idempotent writes; 24h replay |
| CON-006 | Rate limiting: per-class budgets; 429 + Retry-After |
| CON-007 | Webhooks: HMAC signed; timestamp + replay window |
| CON-008 | Retry / timeout: 10s default (AI 30s); exponential backoff |
| CON-009 | Time: UTC; ISO-8601 with offset |
| CON-010 | Money: integer minor units + ISO-4217 |
| CON-011 | Files / uploads: allow-list + MIME sniff + size caps + AV |
| CON-012 | Concurrency: optimistic locking; stale write → 409 |
| CON-013 | Migrations: forward-only in production |
| CON-014 | Caching: only derived reads; keys include tenant + actor |
| CON-015 | Data lifecycle: retention windows; erasure propagates |
| CON-016 | Logging / telemetry: structured JSON; redacted |

CON-001, CON-003/CON-004, CON-005, CON-006, CON-009 and CON-012 state intent at headline level; their detailed contracts are the open pre-implementation blockers DOR-001, DOR-008, DOR-009, DOR-007, DOR-010 and DOR-018 (§24.7). Still unstated: how an `Idempotency-Key` is scoped (actor, route), what a reused key with a different body returns, what a request returns while the same key is in flight, and whether a failed (5xx) response is replayed for 24h (CON-005); the rate-limit classes and their numbers (CON-006); how a client sends the expected version for a stale-write check (CON-012).

### 13.1 Complete Service Contract Register (SCI-01..SCI-54)

This register gives operation, actor and idempotency only. The authorization, validation, rate-limit, error, audit and observability fields that the §13 preamble requires for every mutation are not given per contract (open; DOR-001, DOR-007, DOR-009). Rows marked `—` include mutations (SCI-35 skill CRUD, SCI-36 opt-in, SCI-41 pool CRUD, SCI-44 exam CRUD, SCI-45, SCI-46), for which CON-005 requires an idempotency mechanism. SCI-01 and SCI-03 name body fields (`jobIdempotencyKey`, `clientMessageId`) where CON-005 names the `Idempotency-Key` header. SCI-42's `UNIQUE(enrollment)` fits only `course_completion` credentials; F-96 step 1 issues credentials from six other sources, and revocation and endorsement are not enrollment-keyed.

| ID | Operation | Actor | Idempotency |
| --- | --- | --- | --- |
| SCI-01 | Create job | Org recruiter | Client `jobIdempotencyKey` |
| SCI-02 | Apply to job | Candidate | Natural (unique job+applicant) |
| SCI-03 | Send message | Participant | `clientMessageId` |
| SCI-04 | Submit challenge | Candidate | Submission idempotency key |
| SCI-05 | AI suggest | Authed user | Deterministic heuristic |
| SCI-06 | Payment webhook | Stripe | Stripe `event.id` |
| SCI-07 | Moderate content | Moderator/Admin | Action key |
| SCI-08 | Enroll in course | Learner | Partial unique active |
| SCI-09 | Purchase license pool | Institution Admin | PO + Stripe event ID |
| SCI-10 | Bulk import students | Institution Admin | import_batch_id + row hash |
| SCI-11 | Batch course assignment | Institution Admin | (pool_id, batch_id) |
| SCI-12 | Seat assign/revoke/reassign | Institution Admin | (pool_id, learner_id) |
| SCI-13 | Add media source | Course Author | (content_item_id, provider, external_id) |
| SCI-14 | Import playlist | Course Author | (playlist_source_id, import_run_id) |
| SCI-15 | Reorder content | Course Author | Client operation ID |
| SCI-16 | Record playback progress | Learner | (learner_id, content_item_id) |
| SCI-17 | Certificate issue / verify | System / Public | UNIQUE(enrollment_id) |
| SCI-18 | Graduate learner | System / Learner | (learner_id, transition_id) |
| SCI-19 | Create course version | Course Author | Version key |
| SCI-20 | Submit course for review | Course Author | Submission id |
| SCI-21 | Attempt quiz | Learner | (quiz, user, attempt_no) |
| SCI-22 | Submit assignment | Learner | (assignment, learner, attempt_no) |
| SCI-23 | Assign peer review | System | (submission, reviewer) |
| SCI-24 | Enrol in path | Learner | (path, user) active |
| SCI-25 | Abort / rollback migration | System / User | (migration_id, stage) |
| SCI-26 | Purchase course | Learner | PaymentIntent id |
| SCI-27 | Submit payout settlement | System | (period, creator) |
| SCI-28 | Q&A post / accept answer | Learner / Instructor | Client post id |
| SCI-29 | Create contest | Instructor / Org | Contest key |
| SCI-30 | Register for contest | Learner | (contest, user) |
| SCI-31 | Submit contest entry | Learner | (contest, challenge, user, submission_key) |
| SCI-32 | Attempt certification | Learner | (certification, user, attempt_no) |
| SCI-33 | Publish post | Author | Client post id |
| SCI-34 | Send newsletter issue | Author | Issue key |
| SCI-35 | Skill CRUD / relationship / market signal / traversal | Admin / Public | — |
| SCI-36 | Career graph query / benchmark / opt-in | Candidate | — |
| SCI-37 | Salary submission / aggregate / withdrawal | Candidate | Submission key |
| SCI-38 | Assessment lifecycle | Recruiter/Interviewer | Assessment id |
| SCI-39 | Recording lifecycle | Recruiter/Interviewer | Recording id |
| SCI-40 | Readiness computation / gap analysis | Candidate | Recompute key |
| SCI-41 | Recruiter search / pool CRUD | Recruiter | — |
| SCI-42 | Credential issue / verify / revoke / endorse | System / Public / Peer | UNIQUE(enrollment) |
| SCI-43 | Correlation query / instructor analytics | Instructor / Admin | — |
| SCI-44 | Exam CRUD | Admin | — |
| SCI-45 | Emerging skill proposal | System | — |
| SCI-46 | Relationship validation | System | — |
| SCI-47 | Introduction path discovery | Candidate | — |
| SCI-48 | Introduction request lifecycle | Candidate | (path_id, requester) |
| SCI-49 | Feedback CRUD | Recruiter | Feedback key |
| SCI-50 | Feedback request | Candidate | Request key |
| SCI-51 | Freshness query | Candidate | — |
| SCI-52 | Re-verification | Candidate | Verification key |
| SCI-53 | Referral request lifecycle | Candidate | (job_id, referrer_id) |
| SCI-54 | Alumni affiliation / group lifecycle | User | Affiliation key |

### 15.7 Hardening Controls (HDN-001..HDN-032)

Measured: 28 rows are listed (HDN-001..HDN-028); HDN-029..HDN-032 are counted in §24.8.1 (locked at 32) but not defined in this file or in any reference document on this branch (searched 2026-11-22); their text needs the owner.

| ID | Control |
| --- | --- |
| HDN-001 | DB-enforced authorization (RLS final) |
| HDN-002 | Service-role confinement (server-only) |
| HDN-003 | Object-level OS checks |
| HDN-004 | SSRF guard (allow-listed hosts/schemes) |
| HDN-005 | Webhook hardening (signature + replay window + idempotency) |
| HDN-006 | Upload safety (MIME sniff + AV + private buckets) |
| HDN-007 | Prompt-injection & PII-leak defense |
| HDN-008 | Authentication hardening (rate limits, lockout, jti denylist) |
| HDN-009 | Tamper-evident audit (append-only hash-chained) |
| HDN-010 | Non-leaky errors (generic + correlation id) |
| HDN-011 | Supply-chain hygiene (pinned deps, CVE scan, SBOM) |
| HDN-012 | Delegated-token care |
| HDN-013 | Insider-abuse detection |
| HDN-014 | Crypto & key management |
| HDN-015 | Least-privilege automation |
| HDN-016 | Data-subject rights end-to-end |
| HDN-017 | Media embed & SSRF guardrails |
| HDN-018 | Institutional tenant boundary enforcement |
| HDN-019 | Consent-gated disclosure |
| HDN-020 | Quiz/answer confidentiality (keys encrypted) |
| HDN-021 | Contest integrity (server clock + sandbox + AST) |
| HDN-022 | Payment/commerce hardening (price re-validation + coupon atomicity + refund dual-control) |
| HDN-023 | Instructor payout security (KYC + append-only + dual approval) |
| HDN-024 | Peer-review fairness (double-blind + rubric-bound) |
| HDN-025 | Skills graph write protection (admin-only; audit-logged) |
| HDN-026 | Salary data anonymization and small-cell suppression enforced at query/policy layer; one policy parameter `min_cohort_k`, default k ≥ 10 for public and sensitive cells (stricter feature values may override; lower values need an owner and counsel decision — V61-04) |
| HDN-027 | Interview recording dual-consent (block if not recorded) |
| HDN-028 | Post-hire data consent (employer + candidate both opt-in) |

### 22.6 Go-Live Gates (PROD-001..PROD-024)

Measured: VER-002, VER-006, VER-008, VER-010, VER-013, VER-017 and VER-023 are cited as evidence below, but no VER- row is defined in this file (§24.8.1 locks VER at 27; V61-06). Until their texts are recovered or written, PROD-003, PROD-008, PROD-009, PROD-011, PROD-013, PROD-019 and PROD-021 have no stated pass condition.

| ID | Gate | Evidence |
| --- | --- | --- |
| PROD-001 | Code freeze & change control | Freeze record + manifest |
| PROD-002 | CI fully green | CI run link |
| PROD-003 | Migrations applied & reversible | VER-002 |
| PROD-004 | Secrets provisioned & rotatable | Secret manifest + rotation test |
| PROD-005 | Observability live | Dashboard + alert test |
| PROD-006 | Runbooks & on-call | Drill log |
| PROD-007 | Backup verified | Restore report |
| PROD-008 | DR targets proven | VER-010 |
| PROD-009 | Load headroom | VER-006 at 2× |
| PROD-010 | Security sign-off | Pen-test letter |
| PROD-011 | Accessibility sign-off | VER-008 |
| PROD-012 | Privacy/compliance sign-off | DPA + retention + erasure (three clocks, §15.9.1; cancel window decided in [ADR-024](../../engineering/DECISIONS.md)) + EEOC + FERPA legal review |
| PROD-013 | Billing verified | VER-013 |
| PROD-014 | Flags default-safe | Flag registry audit |
| PROD-015 | Rollback/canary plan | Rehearsed |
| PROD-016 | Incident response | IR plan + drill |
| PROD-017 | Cost guardrails | Budget alerts + kill switches |
| PROD-018 | Post-launch verification | Hypercare plan |
| PROD-019 | Institutional tenant isolation | VER-017 |
| PROD-020 | Media provider allowlist verified | CSP scan + config review |
| PROD-021 | Course commerce production proof | SSOT GAP-021 cutover + VER-023 + refund drill + coupon abuse suite |
| PROD-022 | UGC moderation live | SLA dashboard |
| PROD-023 | Contest infra load-proven | Load test report |
| PROD-024 | Migration engine privacy-proven | Privacy scan + TTL purge proof |

### 23.3 MVP Exit Criteria (7)

> v6.1 amendment: see Appendix E, items V61-03 and V61-20

Scale: the MVP exit sits on the SSOT capability phases of §23.1; it is not the target Ph1 pilot or GA gate (RDM delivery phases, V61-20). Criterion 1 is a view of the Amendment B GA loop (V61-03), not a separate loop definition.

1. Candidate full loop (a view of Amendment B): enroll → complete course → attempt challenge → earn XP → apply → track
2. Recruiter full loop: create org → verify → post job → review → shortlist → message → offer
3. RLS verification suite: 100% of policies tested with allow + deny assertions (application authorization, which §3.2 layers above RLS, has no equivalent route-coverage criterion; open, owner decision)
4. Accessibility: axe scan 0 critical on all MVP routes (A11Y-002 and F-116 require 0 critical/serious; which applies at MVP is an owner decision)
5. Performance: Core Web Vitals within budgets on mobile 4G (whether §20.8 or §20.9 applies, and at which percentile, is open; see §20.8 and §20.9)
6. Reliability: 5 consecutive green staging deploys
7. Security: external penetration test with 0 critical/high findings

### 24.1 Resolved Gaps

> **ID namespace.** The `GAP-` numbers in this section are the SSOT's own product-gap series. `docs/governance/GAP_REGISTER.md` uses the same prefix for audit findings, and 25 IDs (numbers `001` to `014` and `020` to `030`) exist in both with different meanings. Cite these as `SSOT GAP-nnn`; outside this file, a bare `GAP-nnn` means the governance register; inside this file a bare ID is an SSOT gap ([GOVERNANCE §9](../../governance/GOVERNANCE.md#9-decisions-about-documentation)).

> v6.1 amendment: see Appendix E, items V61-06, V61-08 and V61-09

The Class letters (A–R) in §24.1 and §24.2 have no legend in this file. FC, TD and MVD decision texts are not in this file (V61-06): a gap recorded as resolved or closed by one of those ids stays open until its decision text is recovered or re-decided. No price, AI quota, allowance or cap is decided by these rows (V61-09).

| ID | Class | Gap | Disposition |
| --- | --- | --- | --- |
| GAP-001 | D, N | Salary-range representation | Recorded as resolved by FC-01, whose text is missing — open |
| GAP-002 | O | Currency display policy | Recorded as resolved by FC-02, whose text is missing — open |
| GAP-003 | Q | Course-video hosting | Recorded as closed by TD-01, whose text is missing — open |
| GAP-004 | Q | Final LLM provider selection | Recorded as resolved by MVD-01, whose text is missing — open |
| GAP-005 | P | Moderation automation level | Recorded as resolved by FC-13, whose text is missing — open |
| GAP-006 | N | Leaderboard reset period | Recorded as resolved by FC-10, whose text is missing — open |
| GAP-007 | O, Q | AI quota & provider paths | Recorded as resolved by FC-03, whose text is missing — open; DOR-019 dual fallback |
| GAP-008 | R, N | Job-alert retroactivity | Recorded as resolved by FC-14, whose text is missing — open |
| GAP-009 | Q, K | Calendar/meeting scheduling | DEFERRED · POST-MVP |
| GAP-010 | Q | Transactional email provider | Recorded as resolved by FC-11, whose text is missing — open; contract is a transactional email provider behind a provider port (V61-08) |
| GAP-011 | Q | Product-analytics stack | Recorded as resolved by FC-12, whose text is missing — open |
| GAP-012 | D, F | Storage bucket layout | Recorded as closed by TD-01, whose text is missing — open |
| GAP-013 | L | Backup cadence & PITR window | Recorded as resolved by FC-15, whose text is missing — open |
| GAP-014 | O | Free-tier course limits | Recorded as resolved by FC-04, whose text is missing — open |
| GAP-015 | A | AI scope at MVP | Recorded as resolved by FC-06, whose text is missing — open |
| GAP-016 | B, N | Candidate:employer ratio target | Recorded as resolved by FC-07, whose text is missing — open |
| GAP-017 | O | Enterprise contract billing | Recorded as resolved by FC-08, whose text is missing — open |
| GAP-018 | J, R | First additional languages | Recorded as resolved by FC-09, whose text is missing — open |
| GAP-019 | A | Gamification intensity | DEFERRED · POST-MVP |
| GAP-020 | H, C | Sandbox execution limits | Recorded as resolved by FC-16/TD-05, whose text is missing — open |
| GAP-021 | K | Production checkout | DEFERRED · POST-MVP (with cutover criteria) |
| GAP-022 | Q | Provider abstraction runtime contract | UNVERIFIED (no live model integration) |
| GAP-023 | D, Q | Resume storage provider | Recorded as closed by TD-01, whose text is missing — open |
| GAP-024 | G | File/avatar size & type limits | Recorded as closed by TD-02, whose text is missing — open |
| GAP-025 | I, L | Retention periods | Recorded as resolved by FC-17/TD-03, whose text is missing — open |
| GAP-026 | N | Digest frequency/limits | Recorded as closed by TD-04, whose text is missing — open |
| GAP-027 | D, C | Scorecard naming divergence | RESOLVED — canonical `scorecards` |
| GAP-028 | A, D | Citus sharding proposal | Recorded as closed by TD-06, whose text is missing — open |
| GAP-029 | F, M | RLS runtime enforcement unverified | UNVERIFIED — SSOT Ph0 harness specified |
| GAP-030 | J | WCAG conformance untested | UNVERIFIED — CI axe-core gate specified |

**Decided again since (checked 2026-12-22).** The missing FC, TD and MVD texts have not been found, but later decisions in [`DECISIONS.md`](../../engineering/DECISIONS.md) now answer some of these rows. The rows keep their recorded wording.

- GAP-010, email provider: ADR-018 (Brevo).
- GAP-011, analytics, for the pilot only: ADR-030 (no third-party analytics).
- GAP-013, backups, for staging and the pilot only: ADR-025.
- GAP-020, code sandbox: ADR-021 chose self-hosted Judge0 CE. Its run limits are not set and it is not running.
- GAP-021, checkout: ADR-027 (free launch, paid checkout off).
- GAP-023 and GAP-024, résumé storage and file limits: ADR-020 (private store behind the API; résumés 5 MB, profile photos and imports 2 MB). Course media is not covered.
- GAP-025, retention: in part, ADR-024 and ADR-044 (§15.9.5).

### 24.2 Expansion Gaps (GAP-031..038)

| ID | Class | Gap | Disposition |
| --- | --- | --- | --- |
| GAP-031 | B, Q | Migration engine missing from baseline | Specified Module 29 + SCI-19..25 |
| GAP-032 | D | Native social graph & content cluster missing | Specified Modules 25–26 |
| GAP-033 | D, A | Structured profile depth missing | Specified PROFILE-011..021 |
| GAP-034 | A | Events/communities promotion | Promoted to Module 27 |
| GAP-035 | Q | LinkedIn job cross-post dependency | RE-SCOPED — fallback chain (LIN-010) |
| GAP-036 | A, Q | Optional LinkedIn OIDC login | Specified AUTH-016 |
| GAP-037 | K | Feed fan-out strategy at scale | Hybrid fan-out spec (FEED-003) |
| GAP-038 | I | Connection-email handling legal basis | Hash-match only (MIG-05, §10.26: hashed-email mutual-consent discovery only, hashes TTL-bound; the earlier citation BR-096 is a course-category rule and does not apply). The legal basis is not recorded (open) |

### 24.3 Schema Gaps (All Closed)

| Gap | Table | Status |
| --- | --- | --- |
| GAP-T1 | `organization_invitations` | CLOSED — §14.4–§14.5 |
| GAP-T2 | `interviews` | Recorded CLOSED — §14.4–§14.5, but `interviews` is not listed there (measured) — open |
| GAP-T3 | `certificates` | CLOSED — §14.4–§14.5 |
| GAP-T4 | `api_keys`, `webhook_subscriptions` | Recorded CLOSED — §14.4–§14.5, but neither table is listed there (measured) — open |
| GAP-T5 | Org domain events | CLOSED — EVT-076..078 |
| GAP-T6 | `requisitions` relationship | CLOSED — §14.4–§14.5 |
| GAP-T7 | Various operational tables | CLOSED — §14.4–§14.5 |
| GAP-T8 | `cohorts` vs `course_cohorts` | RESOLVED — distinct entities |

### 24.6 Structural Decisions

| ID | Decision | Recommended | Owner |
| --- | --- | --- | --- |
| D-01 | Bounded context count | 7 consolidated | Founder |
| D-02 | Realtime vs polling boundary | Confirm §13.9 (Realtime vs Polling Boundary) | Founder |
| D-03 | Dual-queue implementation | Postgres + dedicated worker (ADR-009); decided 2026-11-26 as one PostgreSQL queue and its worker (TPD-06, §13.5) | Founder |
| D-04 | Atomic Design adoption | Full | Founder |
| D-05 | FERPA severance mechanism | Logical anonymization | Founder |

### 24.7 Pre-Implementation Blockers (DOR-001..DOR-026)

| ID | Blocker | Gate |
| --- | --- | --- |
| DOR-001 | API error contract | Before MVP |
| DOR-002 | Versioning/deprecation policy | Before MVP |
| DOR-003 | Migration order/ownership | Before MVP |
| DOR-004 | Seed/fixture strategy | Before MVP |
| DOR-005 | Environment ladder | Before MVP |
| DOR-006 | Secret provisioning | Before MVP |
| DOR-007 | Rate-limit numbers | Before MVP |
| DOR-008 | Pagination/filter/sort | Before MVP |
| DOR-009 | Idempotency-key contract | Before MVP |
| DOR-010 | Time/timezone | Before MVP |
| DOR-011 | Money/currency | Before MVP |
| DOR-012 | Upload limits | Before MVP |
| DOR-013 | Feature-flag lifecycle | Before MVP |
| DOR-014 | Migration rollback | Before MVP |
| DOR-015 | Local onboarding | Before MVP |
| DOR-016 | DoR/DoD gate | Before build |
| DOR-017 | Retention/erasure SLAs — three clocks: cancel window (SSOT intent 30 days, unratified), completion deadline (30 days from request), deactivation purge (30 days). A 30-day cancel window and a 30-day completion deadline cannot both hold from the same start; decided 2026-11-26 in [ADR-024](../../engineering/DECISIONS.md): 14-day cancel window, completion within 30 days of the request (the target had proposed 7 days, V61-07). Data referenced by aggregates or legally retained is anonymized, everything else deleted | Before prod |
| DOR-018 | Concurrency/conflict rule | Before MVP |
| DOR-019 | Consumer OAuth delegated billing | Before MVP |
| DOR-020 | Institutional controller/processor split | Before institutional contract |
| DOR-021 | Media provider ToS review | Before SSOT Ph2 media |
| DOR-022 | Transcode/CDN provider selection | Before SSOT Ph2 media |
| DOR-023 | Institutional pricing validation | Before institutional GA |
| DOR-024 | FERPA compliance review | Before institutional launch |
| DOR-025 | Skills graph build vs. license decision | Before SSOT Ph1 skills graph |
| DOR-026 | Interview recording legal review (dual consent) | Before SSOT Ph3 interview platform |

#### 24.8.1 Locked Register Inventory

> v6.1 amendment: see Appendix E, items V61-06 and V61-10

This inventory is locked (§24.8.3) and is not edited. Where a table elsewhere in this file has a different measured count, the measured count is quoted at that table (V61-10). Several families counted here (for example FC- and TD-) have no rows in this file; their decision texts are treated as open (V61-06).

| Register | Prefix | Count | Purpose |
| --- | --- | --- | --- |
| Features | F-* | **173** | Feature register |
| Business Rules | BR-* | **248** + 8 MIG | Canonical business-rule registry |
| Journeys | J-* | **28** | Canonical user-journey registry |
| Workflows | WF-* | **66** | Workflows |
| State Machines | — | **53** | State machines |
| Product Principles | P-* | **11** | Immutable principles |
| UX Principles | U-* | **12** | UX principles |
| Invariants | INV-* | **16** | Non-negotiable invariants |
| Scope Guardrails | SCOPE-* | **8** | Scope limits |
| Analytics Events | EVT-* | **72 locked + 20 proposed** | Event dictionary |
| Service Contracts | SCI-* | **54** | Service contracts |
| Interface Contracts | CON-* | **16** | Interface contracts |
| ADRs | ADR-* | **13** | Architecture decisions |
| Technical Defaults | TD-* | **26** | Technical defaults |
| Founder Decisions | FC-* | **23** | Ratified decisions |
| Open Decisions | OD-* | **58** | Open decisions |
| Blockers | DOR-* | **26** | Pre-implementation blockers |
| Verification Gates | VER-* | **27** | Verification gates |
| Production Gates | PROD-* | **24** | Go-live gates |
| Runbooks | R-* | **24** | Operational runbooks |
| Hardening Controls | HDN-* | **32** | Security controls |
| Failure/Edge Cases | FEC-* | **32** | Failure register |
| Edge Cases | EC-* | **48** | Edge-case matrix |
| UX States | UXC-* | **28** | UX completeness |
| NFRs | NFR-* | **21** | Non-functional requirements |
| Modules | — | **52** | Functional modules |
| Operational Tables | — | **~220** | Non-canonical tables |

### E.3 Standing rules

| ID | SSOT section (v6.2 numbering) | What changes | Why | Evidence | v6.2 handling | Status |
| --- | --- | --- | --- | --- | --- | --- |
| V61-29 | Header "Reality separation"; Amendment H; Appendix C; §23 intro | Every capability, table, route, job, integration, state machine, scope id and decision in SSOT.md, in `Yash_Final_Project_Document/` and in the archived references stays labelled **Planned** until executable evidence exists in this repository for the branch being described (code, passing tests, migrations, served behaviour). Documentation labels (Draft, Under Review, Proposed, Ratified) never imply implementation. Counts in `30_PRIOR_IMPLEMENTATION_REFERENCE/` and `31_LEGACY_ARCHIVE/` are history, not status. Closing a documentation contradiction is not evidence that a generator, test or runtime behaviour exists | Prevents the DOCUMENTED ≠ IMPLEMENTED confusion behind V61-01 | `99_FINAL_MASTER_BLUEPRINT/IMPLEMENTATION_READINESS.md`; `99_FINAL_MASTER_BLUEPRINT/PROJECT_MASTER_BLUEPRINT.md` §11 | Standing rule, applied: header, Amendment H, §23 intro and Canonical End State say Planned; Appendix C carries the pointer (its zero-trust list already forbids assuming implementation) | Confirmed |
| V61-30 | §7 (F-\* register); §10 (BR-\*); §12.12 (SSOT ADR-001..ADR-013); §24.5 (OD-\*); §24.8 | Identity namespaces coexist and are not interchangeable: SSOT `F-*` (173), `BR-*` (248 + 8 MIG), `ADR-001..013` and `OD-*` against target `CAP-*` (108), `FEAT-*` (253), `BR-T*`, `INV-T*`, `ADR-T*`, `SM-*`, `OPEN-*` and `REVW-*`. The crosswalks are candidate maps awaiting owner approval (OPEN-41, 43, 45, 46, 50) and their row counts are not coverage. SSOT register rows are never renumbered or deleted (§24.8.3). Cite "SSOT ADR-001" and "ADR-T06" explicitly: the SSOT's ADR-001 ("Supabase Auth is the initial identity/session authority") is a different decision from the target's ADR-T06 | Prevents silent loss or double counting of source requirements | `28_TRACEABILITY_AND_COVERAGE/SSOT_FEATURE_CROSSWALK.md`; `06_BUSINESS_PROCESSES/LEGACY_RULE_CROSSWALK.md`; `99_FINAL_MASTER_BLUEPRINT/PROJECT_MASTER_BLUEPRINT.md` §3; `24_RISKS_AND_DECISIONS/ADR_REGISTER.md` | Standing rule, applied: §12.12 contrasts written "SSOT ADR-00n vs ADR-Tnn"; register ids unchanged by the renumbering | Confirmed |
| V61-31 | §24.8.2 (Change Classes); §24.8.3 (Register-Integrity Invariant); §25 | Every `Proposed` item needs the approval its change class requires before it alters SSOT intent. Indicative classes (the classification is UNVERIFIED): C6 architecture or provider for V61-13, V61-14, V61-15 and V61-08; C7 commercial for V61-09 and V61-21; C3 schema or data for V61-16 to V61-19. This appendix changes no locked register count. v6.2 edited body text to renumber headings and citations (V61-12), to resolve or record the E.1 contradictions, to add pointers for E.2, and to record further open issues inline (listed in §27.10); until ratified, read the SSOT text as founder intent and this appendix as the reconciliation record | §24.8.2 assigns approval rights; target ADRs remain Under Review and no ARB or founder ratification is recorded. The review notes that the "binding" wording in some target files overstates governance status | SSOT.md §24.8; `24_RISKS_AND_DECISIONS/ADR_REGISTER.md`; `27_INDEPENDENT_REVIEWS/REVIEW_RESOLUTION_DECISIONS.md`; `27_INDEPENDENT_REVIEWS/SECOND_REVIEW_REPORT.md` REVW2-07 | Standing rule, applied: pointer at §25.4; no Proposed item adopted | Confirmed |

# TalentSphere — Architecture Knowledge Base

This directory holds the curated architecture knowledge base for TalentSphere. It complements [`../ARCHITECTURE.md`](../ARCHITECTURE.md) (as-built topology and limits) and [`../FLOWMINDMAP.md`](../FLOWMINDMAP.md) (curated end-to-end flows) without replacing [`../SSOT.md`](../SSOT.md) (canonical product intent), the canonical registries under `docs/registries/` / `docs/experience/` / `docs/governance/`, or [`../mindmap/`](../mindmap/README.md) (generated from source).

> **Option A Scope Note (2026-12-17 `.md`-only directive):** Per the user's strict Markdown-only instruction (`2026-12-17`), non-`.md` artifacts in this directory — [`knowledge_graph.json`](knowledge_graph.json) (`85`-node baseline), [`explorer.html`](explorer.html) (baseline viewer embedding that `85`-node graph), and [`diagrams/`](diagrams/) (`01-master-overview.{mmd,svg}` through `07-domain-maps.{mmd,svg}` baseline stubs) — remain untouched at their pre-existing `HEAD` baseline. The authoritative expanded **11-level (`L0`–`L10`)** architecture, complete canonical inventories, and inline Mermaid v11 visual maps live directly inside the Markdown files below (`HIERARCHY.md`, `DOMAINS.md`, `TECHNICAL_AND_DATA.md`, `VERIFICATION_AND_GAPS.md`).

---

## 1. 11-Level Architecture Hierarchy (`L0`–`L10`)

The Markdown architecture reference documents (`HIERARCHY.md`, `DOMAINS.md`, `TECHNICAL_AND_DATA.md`, `VERIFICATION_AND_GAPS.md`) organize TalentSphere using the canonical **11-level hierarchy**:

| Level | Node Type | Scope / Semantics | ID Pattern / Canonical Source |
| --- | --- | --- | --- |
| `L0` | `PROJECT` | TalentSphere Career Operating System | `TS-PROJECT` |
| `L1` | `MAJOR_DOMAIN` | 10 canonical product & platform domains | `D1`..`D10` |
| `L2` | `SUBDOMAIN` | 30 logical subdomains grouping capabilities under `D1`..`D10` | `SD-D1-01`..`SD-D10-04` (local structural ID) |
| `L3` | `CAPABILITY` | 55 cohesive product/platform capabilities within subdomains | `CAP-D1-01`..`CAP-D10-09` (local structural ID) |
| `L4` | `FEATURE` | All 173 canonical features | `F-01`..`F-173` ([`../registries/FEATURE_REGISTRY.md`](../registries/FEATURE_REGISTRY.md)) |
| `L5` | `SUBFEATURE` | Functional slices of features grounded in `SSOT.md` §9 & `MASTER_PROJECT_GRAPH.json` (`FEAT`: 258 / `MIN`: 480) | `SF-*` (local structural ID) |
| `L6` | `MICRO_FEATURE` | Concrete endpoint, UI, or worker concerns (`MIN`: 480 / `SUB`: 1,295) | `MF-*` (local structural ID) |
| `L7` | `NANO_FEATURE` | Atomic field constraints, error branches, state rules, UI bindings (`SML`: 1,148 / `TNY`: 878 / `NANO`: 2,646; excludes raw Markdown `SEC`: 10,909) | `NF-*` (local structural ID) |
| `L8` | `DETAILED_SPECIFICATION` | Business rules (`BR-01`..`BR-35`, `BR-036`..`BR-248`), migration rules (`MIG-01`..`MIG-08`), workflows (`WF-01`..`WF-66`, `WIT-001`..`WIT-025`), journeys (`J-01`..`J-28`), Zod contracts, SQL specs | `BR-*`, `MIG-*`, `WF-*`, `WIT-*`, `J-*`, `SPEC-*` |
| `L9` | `IMPLEMENTATION` | 3 apps (`web`, `api`, `worker`), 6 packages (`config`, `contracts`, `domain`, `observability`, `testing`, `ui`), 33 web pages, 34 `*-routes.ts` + `server.ts` + `billing-stripe.ts`, 25 `storage/*.ts` stores, 118 unique DB tables / 119 `CREATE TABLE` statements across 68 migrations | `APP-*`, `PKG-*`, `IMPL-*`, `DB-*` |
| `L10` | `VERIFICATION` | Test suites (`312` `.test/.spec` + `5` helper `.ts` in 5 suite dirs + `5` `tests/helpers/` + `10` root = `332` under `tests/`; `7` in `scripts/tests/`), `10` CI workflows (`.github/workflows/*.yml`), `161` `GAP_REGISTER` rows, `38` `SSOT GAP-*` rows, `99` tracker items (`T-001`..`T-099`) | `TEST-*`, `CI-*`, `GAP-*`, `SSOT-GAP-*`, `T-*` |

### Local Knowledge-Graph Structural IDs vs. Canonical Registries

- **Local structural IDs (`SD-*`, `CAP-D*`, `SF-*`, `MF-*`, `NF-*`, `SPEC-*`, `IMPL-*`, `DB-*`, `CI-*`)** are used solely to structure the 11-level architecture hierarchy inside `docs/architecture/*.md`. They do **not** replace, alias, or allocate canonical registry IDs.
- **Canonical registry IDs** remain immutable and source-qualified per [`../governance/IDENTIFIER_CROSSWALK.md`](../governance/IDENTIFIER_CROSSWALK.md): `F-01`..`F-173`, `BR-01`..`BR-35` (two-digit preserved per conflict `C-9`), `BR-036`..`BR-248`, `MIG-01`..`MIG-08`, `J-01`..`J-28`, `WF-01`..`WF-66`, `WIT-001`..`WIT-025`, `GAP_REGISTER` `GAP-001`..`GAP-294` (`161` rows), `SSOT GAP-001`..`SSOT GAP-038` (`38` rows), `T-001`..`T-099` (`99` rows), and `ADR-*` qualified by owning file (`SSOT ADR-*`, `ARCHITECTURE ADR-*`, `DECISIONS ADR-*`).
- **Unratified SSOT V61-30 blueprint IDs** (`CAP-*`, `FEAT-*`, `BR-T*`, `INV-T*`, `ADR-T*`, `SM-*`, `OPEN-*`, `REVW-*`) under [`../blueprint/README.md`](../blueprint/README.md) remain separate proposal series and are never silently mapped to active canonical IDs.

---

## 2. Canonical Status Classifications

Every architectural claim, feature, rule, workflow, module, and gap carries one of six explicit evidence/intent classifications:

| Status Tag | Meaning |
| --- | --- |
| `DOCUMENTED` | Specified in `docs/SSOT.md` or canonical registries without confirmed checked-in implementation or test verification. |
| `IMPLEMENTED` | Backed by checked-in source paths in `apps/`, `packages/`, or `supabase/migrations/`. |
| `VERIFIED` | `IMPLEMENTED` AND backed by cited passing test paths, [`../mindmap/quality/EXECUTION_RESULTS.json`](../mindmap/quality/EXECUTION_RESULTS.json) (`05ef130b`, 2026-12-17), or `scripts/docs_governance.py`. |
| `PROPOSED` | Unratified proposal (`docs/blueprint/`, `TRANSFORMATION_PLAN.md`, `IDEAL_STATE_GAP_ANALYSIS.md`, parked/deferred scope, or deprecated/not-recommended entries). |
| `UNKNOWN` | Missing or untraced evidence; explicitly marked `UNKNOWN` / `UNVERIFIED` rather than inferred. |
| `CONFLICTED` | Documented contradiction or doc-vs-code drift (e.g., `SSOT ADR-001` Supabase Auth vs `ARCHITECTURE.md` custom HMAC cookie; `C-*` / `CF-*`). |

---

## 3. Knowledge Base Contents

| File | Currency / Scope | Purpose |
| --- | --- | --- |
| [`HIERARCHY.md`](HIERARCHY.md) | Authoritative (`2026-12-17`, `.md`-only) | Complete 11-level `L0`–`L10` hierarchy, inline Mermaid `L0`–`L10` map, frozen `30 SD-*` / `55 CAP-D*` taxonomy, `F-01`–`F-173`, `L5`–`L7` breakdowns, `BR-01`–`BR-248` / `MIG-01`–`MIG-08`, `WF-01`–`WF-66` / `WIT-001`–`WIT-025`, `J-01`–`J-28`, and user/role hierarchy |
| [`DOMAINS.md`](DOMAINS.md) | Authoritative (`2026-12-17`, `.md`-only) | Complete `D1`–`D10` profiles with subdomains, capabilities, all `173` named features, statuses, journeys, workflows, rules, code/DB/test links, plus cross-domain overview and `10` domain-wise inline Mermaid v11 visual maps (`D1`–`D10`) |
| [`TECHNICAL_AND_DATA.md`](TECHNICAL_AND_DATA.md) | Authoritative (`2026-12-17`, `.md`-only) | Monorepo technical hierarchy (`3` apps, `6` packages, `33` web pages, `34` `*-routes.ts` + `server.ts` + `billing-stripe.ts`, `25` `storage/*.ts`), durability split (`180` durable / `12` stateless / `2` intentional ephemeral / `121` parked across `9` keys), `118` unique DB tables (`119` `CREATE TABLE`) across `68` migrations, plus inline Mermaid runtime topology and data-flow diagrams |
| [`VERIFICATION_AND_GAPS.md`](VERIFICATION_AND_GAPS.md) | Authoritative (`2026-12-17`, `.md`-only) | Full verification inventory (`312` `.test/.spec` + `5` suite helpers + `5` `tests/helpers/` + `10` root = `332` under `tests/`; `7` in `scripts/tests/`; `EXECUTION_RESULTS.json` `05ef130b`; `10` CI workflows), categorized register of all `161` `GAP_*`, `38` `SSOT GAP-*`, and `99` `T-*` items, plus inline Mermaid verification & gap landscape diagram |
| [`VALIDATION_REPORT.md`](VALIDATION_REPORT.md) | Authoritative (`2026-12-17`, `.md`-only) | Recorded validation results across governance checks, link integrity, canonical ID completeness, table consistency, and headless Chromium Mermaid v11 parse/render checks |
| [`knowledge_graph.json`](knowledge_graph.json) | Baseline (`85` nodes / `85` edges — untouched) | Pre-existing baseline JSON graph (left untouched per `.md`-only directive) |
| [`explorer.html`](explorer.html) | Baseline (embeds `85`-node graph — untouched) | Pre-existing baseline HTML explorer (left untouched per `.md`-only directive) |
| [`diagrams/`](diagrams/) | Baseline stubs (`01`–`07` `.{mmd,svg}` — untouched) | Pre-existing baseline diagram stubs (left untouched per `.md`-only directive) |

---

## 4. Visual Diagrams Inventory (Inline Mermaid v11 & Baseline `diagrams/`)

### 4.1 Authoritative Inline Mermaid v11 Diagrams (`.md` Files)

All `15` inline ```` ```mermaid ```` blocks below have **zero `click` directives**, use plain text labels, and are validated under Mermaid v11 (`mermaid.parse` + `mermaid.render`):

| Document | Inline Diagrams | Scope |
| --- | --- | --- |
| [`HIERARCHY.md`](HIERARCHY.md) | 1 (`L0`–`L10` Spine) | `TS-PROJECT` (`L0`) through `VERIFICATION` (`L10`) structural relationships |
| [`DOMAINS.md`](DOMAINS.md) | 11 (Overview + `D1`–`D10`) | Cross-domain `TS -> D1..D10 -> 30 SD-*` overview plus `10` individual domain-wise maps (`D1`–`D10` → `SD-*` → `CAP-D*` → `F-*` + status) |
| [`TECHNICAL_AND_DATA.md`](TECHNICAL_AND_DATA.md) | 2 (Topology + Data Flow) | Monorepo runtime topology (`web`, `api`, `worker`, `6` `packages/*`, PostgreSQL `118` tables, external services) & Core Career Loop / durability boundary (`180` / `12` / `2` / `121`) |
| [`VERIFICATION_AND_GAPS.md`](VERIFICATION_AND_GAPS.md) | 1 (Verification & Gaps) | Verification suites (`312`+`7`), `EXECUTION_RESULTS.json` (`05ef130b`), `10` CI workflows, `161` `GAP_*`, `38` `SSOT GAP-*`, `99` `T-*`, critical blockers |

### 4.2 Pre-Existing Baseline Stubs (`diagrams/01`–`07`, Untouched)

The `7` legacy `.mmd` / `.svg` stub pairs remain untouched at their pre-existing baseline under [`diagrams/`](diagrams/) per the `2026-12-17` `.md`-only directive:
- `diagrams/01-master-overview.mmd` / `diagrams/01-master-overview.svg`
- `diagrams/02-technical-architecture.mmd` / `diagrams/02-technical-architecture.svg`
- `diagrams/03-data-flow.mmd` / `diagrams/03-data-flow.svg`
- `diagrams/04-user-journeys.mmd` / `diagrams/04-user-journeys.svg`
- `diagrams/05-dependencies.mmd` / `diagrams/05-dependencies.svg`
- `diagrams/06-traceability-gaps.mmd` / `diagrams/06-traceability-gaps.svg`
- `diagrams/07-domain-maps.mmd` / `diagrams/07-domain-maps.svg`

---

## 5. Canonical Ownership & Maintenance

1. **As-built truth:** Code and tests win over all docs, followed by [`../ARCHITECTURE.md`](../ARCHITECTURE.md).
2. **Intended product truth:** [`../SSOT.md`](../SSOT.md) and [`../registries/FEATURE_REGISTRY.md`](../registries/FEATURE_REGISTRY.md).
3. **Do not hand-edit `docs/mindmap/`:** It is generated by `docs/mindmap/tools/`.
4. **Preserve canonical IDs:** Never rename, zero-pad, merge, or reallocate `F-*`, `BR-*`, `MIG-*`, `J-*`, `WF-*`, `WIT-*`, `GAP-*`, `SSOT GAP-*`, `T-*`, or `ADR-*` series (see [`../governance/IDENTIFIER_CROSSWALK.md`](../governance/IDENTIFIER_CROSSWALK.md)).
5. **Mermaid hygiene:** Keep every `.mmd` file and inline ```` ```mermaid ```` block free of `click` directives (per [`../DIAGRAM_MAP.md`](../DIAGRAM_MAP.md)) and valid under Mermaid v11.
6. **Synchronization:** When features, routes, migrations, or tests change, update the owning source-of-truth document first, then update `HIERARCHY.md`, `DOMAINS.md`, `TECHNICAL_AND_DATA.md`, `VERIFICATION_AND_GAPS.md`, and `VALIDATION_REPORT.md` (and non-`.md` graph/diagram artifacts only when explicitly authorized beyond `.md`-only scope).

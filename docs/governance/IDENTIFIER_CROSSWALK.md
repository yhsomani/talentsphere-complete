# Identifier crosswalk

Which document owns each identifier, how many exist, and where two series share a number. `scripts/docs_governance.py` checks the counts here against the owning documents.

## 1. Rules

1. An identifier is unique only inside its own series. The same number in two series never means the same thing.
2. When two series share a number, name the source: `SSOT ADR-001`, `ARCHITECTURE ADR-001`, `SSOT GAP-001`.
3. Never rename, pad, merge, alias or reuse an identifier. Tests, applied migrations and old commits cite them.
4. The owner's row decides the meaning. This file only counts and points.

## 2. Series and owners

| Series | Owner | Rows | Note |
| --- | --- | ---: | --- |
| `F-*` | [FEATURE_REGISTRY](../registries/FEATURE_REGISTRY.md) | 173 rows: `F-01` to `F-173` | Features. Blueprint `FEAT-*` numbers are not these |
| `AC-*` | [FEATURE_REGISTRY](../registries/FEATURE_REGISTRY.md#first-release-acceptance-criteria-21-features) | `AC-<feature>-<n>` for 21 features | Acceptance criteria of the first release |
| `BR-*` | [BUSINESS_RULE_REGISTRY](../registries/BUSINESS_RULE_REGISTRY.md) | 261 rows: `BR-01` to `BR-35`, then `BR-036` to `BR-248` and `BR-269` to `BR-281` | The first 35 are written with two digits; cite them that way |
| `MIG-*` | [BUSINESS_RULE_REGISTRY](../registries/BUSINESS_RULE_REGISTRY.md) | 8 rows: `MIG-01` to `MIG-08` | Not part of the 261 |
| `J-*` | [JOURNEY_REGISTRY](../experience/JOURNEY_REGISTRY.md) | 28 rows: `J-01` to `J-28` | A row does not prove that the journey is built |
| `SSOT ADR-*` | [DECISIONS](../engineering/DECISIONS.md#early-decisions-adr-001-to-adr-013) | 13 rows: `ADR-001` to `ADR-013` | Early intent decisions |
| `ARCHITECTURE ADR-*` | [DECISIONS](../engineering/DECISIONS.md#early-decisions-adr-001-to-adr-013) | 11 rows: `ADR-001` to `ADR-011` | Early as-built decisions, closed series |
| `WF-*`, `WIT-*` | [SSOT §10](../SSOT.md#10-journeys-workflows-state-machines--business-rules) | 66 and 25 rows | Workflows and their integrity traces |
| `OD-*` (two digits) | [SSOT §24.5](../SSOT.md#245-complete-od-register-od-01od-53) | 53 rows: `OD-01` to `OD-53` | Open decisions of the first plan |
| `SCI-*`, `CON-*`, `HDN-*`, `PROD-*`, `DOR-*`, `D-*`, `ARCH-*` | [History copy](../history/consolidated-2026-12/SSOT_MOVED_SECTIONS.md#from-ssotmd-id-lists-2026-12-23) | Closed series | Early targets. Kept so that a citation can be read |
| `ADR-*` from 015 | [DECISIONS](../engineering/DECISIONS.md) | `ADR-015` to `ADR-057` | The next free number is `ADR-058`; 014 is unassigned |
| `TPD-*` | [DECISIONS](../engineering/DECISIONS.md#product-decisions-tpd-01-to-tpd-11) | 11 rows: `TPD-01` to `TPD-11` | Closed series; new decisions are ADRs |
| `GAP-*` | [GAP_REGISTER](GAP_REGISTER.md) and, once closed, [CLOSED_WORK](../history/CLOSED_WORK.md#1-closed-gaps) | See section 4 | |
| `T-*` | [IMPLEMENTATION_TRACKER](IMPLEMENTATION_TRACKER.md) and, once finished, [CLOSED_WORK](../history/CLOSED_WORK.md#2-finished-tasks) | 109 rows: `T-001` to `T-109` | Work items |
| `R-*` | [GAP_REGISTER §3](GAP_REGISTER.md#3-roadmap) and [CLOSED_WORK §3](../history/CLOSED_WORK.md#3-finished-roadmap-steps) | 54 rows between `R-01` and `R-83` | Engineering steps |
| `C-*` | [GAP_REGISTER §4](GAP_REGISTER.md#4-open-conflicts) and [CLOSED_WORK §4](../history/CLOSED_WORK.md#4-settled-document-conflicts) | 27 rows: `C-1` to `C-28`, without `C-19` | Conflicts between documents. Older classes C1 to C7 are written without a hyphen |
| `CF-*` | Open rows in GAP_REGISTER §4. All of 01 to 30 are in the [2026-10-23 register](../history/consolidated-2026-12/system-model/03-conflicts-conditions-audit.md), 31 to 45 in the [route record](../history/consolidated-2026-12/system-model/06-route-authorization.md) | `CF-01` to `CF-45`, without 08 and 09 | Conflicts between code and documents |

Proposed blueprint numbers (`CAP-*`, `FEAT-*`, `BR-T*`, `INV-T*`, `ADR-T*`, `SM-*`, `OPEN-*`, `REVW-*`, `OD-<module>-*`, `DEC-*`) belong to documents that were never approved. Do not match them to the series above.

## 3. ADR numbers used twice

`ADR-001` to `ADR-011` exist in both early series with different meanings. For example, `SSOT ADR-001` is about Supabase Auth and `ARCHITECTURE ADR-001` is about the Fastify modular monolith. `ADR-012` and `ADR-013` exist only in the SSOT series. Always write the source name for these numbers.

## 4. GAP numbers used twice

| Series | Row IDs | Count |
| --- | --- | ---: |
| `SSOT GAP-*` | `GAP-001` through `GAP-038` | 38 |
| `GAP_REGISTER GAP-*` | `GAP-001`–`GAP-014`, `GAP-020`–`GAP-030`, `GAP-040`–`GAP-046`, `GAP-050`–`GAP-055`, `GAP-060`–`GAP-067`, `GAP-070`–`GAP-072`, `GAP-080`–`GAP-085`, `GAP-090`–`GAP-091`, `GAP-100`–`GAP-104`, `GAP-110`–`GAP-113`, `GAP-200`–`GAP-382` | 249 |

There are 25 exact numeric overlaps: `GAP-001` to `GAP-014` and `GAP-020` to `GAP-030`. The SSOT series is closed; its rows are in the [history copy](../history/consolidated-2026-12/SSOT_MOVED_SECTIONS.md#from-ssotmd-id-lists-2026-12-23). Only it has `GAP-015` to `GAP-019` and `GAP-031` to `GAP-038`. Outside SSOT, a bare `GAP-nnn` means the register; the SSOT series is written `SSOT GAP-nnn`.

## 5. Feature dependencies

Measured by `scripts/docs_governance.py` over the Depends column of the feature registry:

- one cycle, `F-45 → F-115 → F-45`;
- 24 dependency/phase inversions: a feature is planned in an earlier phase than something it depends on. Five more edges touch a feature with two phases and cannot be ordered (`F-11 → F-12`, `F-44 → F-11`, `F-64 → F-12`, `F-65 → F-64`, `F-80 → F-12`).

The phases are historical and no longer decide the order of work ([PRD §8](../product/PRD.md#8-ga-scope) does), so nothing was changed. Fix the cycle before using the column to plan F-45 or F-115.

## 6. Numbers that have no row

### 7.1 Unallocated numbers and neighbouring series (2026-12-14)

A number without a row was never used or was withdrawn. It must not be used now.

| Series | Numbers without a row |
| --- | --- |
| `GAP-*` (register, 001 to 382) | 133: 15–19, 31–39, 47–49, 56–59, 68–69, 73–79, 86–89, 92–99, 105–109, 114–199. The older series in SSOT uses 15–19 and 31–38 |
| `C-*` | C-19 |
| `CF-*` | CF-08, CF-09 |
| `ADR-*` | ADR-014 |

### Audit numbers in code comments

`SEC-01` to `SEC-11`, `TS-004` to `TS-006` ("external audit"), `M-1` to `M-3`, `REV-*`, `K-*`, `AMD-*` and `Q1-*` are findings of audits from October 2026. The reports are no longer in the repository, and the comment beside each number says what was found. Do not give these numbers to anything new. The planned work items `TS-01` to `TS-13` (two digits) are another series, from the [transformation plan](../history/consolidated-2026-12/TRANSFORMATION_PLAN.md).

## 7. Known wrong citation

The header of the applied migration `supabase/migrations/00027_reputation_engine_schema.sql` cites `BR-247..BR-254`. Rules 249 to 254 do not exist, and BR-247 and BR-248 are about alumni, not reputation. The file cannot change (migrations are checksummed). Do not add rules to match it: `BR-249` to `BR-268` stay unused. New rules started at `BR-269`; the next free number is `BR-282`.

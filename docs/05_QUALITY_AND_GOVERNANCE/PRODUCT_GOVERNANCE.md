# TalentSphere — Product Governance

**Owner:** Master Architect · **Status:** Authoritative Blueprint

## 1. Mandatory Documentation Rules
1. **One Source of Truth:** Each subject has exactly one owning document in `00_DOCUMENTATION_INDEX.md`. Link; never duplicate.
2. **Unique IDs:** Every requirement (`TS-<DOMAIN>-XXX`), business rule (`BR-XXX`), and business objective (`BUS-XXX`) has a unique, immutable ID.
3. **No Silent Rule Changes:** Business rules (`BR-001`…`BR-009`) and architecture boundaries cannot be changed without updating the owning doc and recording the decision.
4. **Explicit Uncertainty:** Unresolved product, pricing, or legal items are marked `OD-XXX` (`PROPOSED`)—never presented as finalized.
5. **No Fabricated Evidence:** Never invent metrics, market data, user counts, or compliance claims. Documented ≠ implemented.

## 2. Open Decisions (`OD-XXX`) Requiring Owner / Counsel Sign-Off
- `OD-B01` (**Owner**): Exact marketplace commission percentage and instructor payout settlement window (e.g., 14 vs 30 days).
- `OD-B02` (**Owner**): Refund eligibility thresholds (exact day window and max consumption %).
- `OD-L01` (**Legal Counsel**): Data retention/erasure windows vs financial ledger retention obligations.

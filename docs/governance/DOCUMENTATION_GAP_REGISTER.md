# Documentation gap register

This register separates missing documentation from missing implementation and from unverified deployment evidence. It does not convert an undocumented behavior into a product requirement. Counts below come from the cited audit or generated snapshots; unless a row names a fresh source revision, do not present them as current measurements. Rerun the relevant structural/generation checks before closing a count-based gap.

| Gap ID | Area | Description | Evidence | Severity | State | Acceptance evidence |
| --- | --- | --- | --- | --- | --- | --- |
| DG-001 | Traceability | 200 current API registrations have no feature/business-rule trace. | `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md` | High | Open | Every endpoint has an F-/BR-/J- link or an explicit `UNMAPPED — OWNER CONFIRMATION` row |
| DG-002 | Traceability | 29 of 33 screens have no documented-ID trace. | `docs/mindmap/quality/DOC_CODE_RECONCILIATION.md` | High | Open | Screen inventory maps route, capability, journey, and test evidence |
| DG-003 | Traceability | 30 registered features lack source or test citation. | `docs/mindmap/quality/IMPLEMENTATION_GAPS.md:95-98` | High | Open | Feature evidence row with source path and executed test or explicit gap |
| DG-004 | Journeys | 13 of 144 derived journeys lack executed-test evidence. | `docs/mindmap/VALIDATION_REPORT.md` | High | Unverified | Current-head browser evidence or explicit `UNVERIFIED` status |
| DG-005 | Verification | No single current-head ledger covers source, typecheck, lint, unit, integration, security, PG, E2E, and build evidence. | `docs/quality/TESTING.md`; `docs/mindmap/quality/EXECUTION_RESULTS.json` | High | Open | One Markdown ledger naming SHA, timestamp, commands, and results |
| DG-006 | Deployment | Hosted schema parity and restore/RLS acceptance for migrations 00056–00068 are unverified. | `docs/engineering/HOSTED_SUPABASE.md`; `docs/ARCHITECTURE.md` | High | Blocked | Owner-authorized disposable/hosted evidence and recorded target SHA |
| DG-007 | Documentation | System-model inventory had obsolete current-looking counts. | `docs/system-model/01-inventory-and-coverage.md` | High | Complete — documentation remediation | Current source-measured banner added; historical figures are explicitly scoped and retained |
| DG-008 | Documentation | API contract section contained conflicting historical and current counts. | `docs/engineering/API_CONTRACTS.md` | High | Complete — documentation remediation | One current source measurement added; older measurements are explicitly historical |
| DG-009 | Authority | ADR namespaces are ambiguous. | `docs/governance/GOVERNANCE.md:C-13` | High | Owner decision | Source-qualified references and ratified convention |
| DG-010 | Authority | SSOT and as-built architecture disagree on authentication/deployment stack. | `docs/governance/GOVERNANCE.md:C-5` | High | Owner decision | Transition statement naming intent, as-built state, and convergence conditions |
| DG-011 | Identifiers | SSOT cites BR ranges beyond canonical registry. | `docs/governance/IDENTIFIER_INTEGRITY.md` | High | Owner decision | Semantic crosswalk or approved new IDs; no invented rules |
| DG-012 | Links | Retained archive/history material had 154 broken local targets in the 2026-12-19 audit; current count has not been rerun at main `2ad1143bb934a65b482263ab1faca51738b447d6`. | Repository-wide Markdown link audit (2026-12-19 snapshot) | Medium | Open | Each link repaired, redirected to removal record, or explicitly marked historical |
| DG-013 | Generated evidence | 72 of 656 source-like files are inventory-only; structural presence is not semantic coverage. | `docs/mindmap/quality/GRAPH_VALIDATION.md` | Medium | Documented limitation | Semantic sampling plan or explicit limitation in current reports |
| DG-014 | PWA | Generated gap text said no service worker while code registers one. | `docs/mindmap/quality/IMPLEMENTATION_GAPS.md`; `apps/web/src/main.tsx`; `apps/web/public/sw.js` | High | Complete — documentation remediation | Gap view now records production registration, cached app-shell behavior, API bypass, and remaining offline-sync limitation |
| DG-015 | Ownership | Proposed document authority and registry have unassigned owners. | `docs/governance/DOCUMENT_AUTHORITY.md`; `DOCUMENT_REGISTRY.md` | Informational | Owner decision | Ratified ownership/lifecycle metadata |

## State definitions

- **Open:** remediation is defined but not complete.
- **Unverified:** the repository does not contain the evidence needed to claim completion.
- **Blocked:** evidence requires an owner-authorized environment or product decision.
- **Owner decision:** the documentation cannot choose between contradictory intent or identifiers.
- **Documented limitation:** the limitation is recorded and must not be presented as coverage.

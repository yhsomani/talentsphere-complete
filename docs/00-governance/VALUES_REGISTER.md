# Values Register

Authoritative home for thresholds, limits and safety/security/SLA values that several documents use. Those documents link here rather than restating the numbers. Quality targets are owned by the [non-functional requirements](../01-product/NFR.md). Where a value is `PROPOSED`, it awaits owner/counsel approval.

| ID | Domain | Parameter | Value | Status | Owner |
| --- | --- | --- | --- | --- | --- |
| VAL-001 | Age & Safeguarding | Minimum account age (R0–R2) | 18 years (under-18 off until R3 guardian/safeguarding gates pass) | PROPOSED | Security & Privacy |
| VAL-002 | Privacy & Analytics | Minimum analytics group size | ≥ 10 individuals + differencing controls | PROPOSED | Privacy |
| VAL-003 | Security | `Sens.4` step-up / recovery | SMS prohibited; phishing-resistant or hardware-bound factor required | PROPOSED | Security |
| VAL-004 | UX & Accessibility | Minimum viewport width | 320 px at 200% text zoom | PROPOSED | UX & Accessibility |
| VAL-005 | Reliability | Incident clock start | Starts at incident declaration; supplier delay logged as defect | PROPOSED | Reliability & Ops |
| VAL-006 | Governance | Agent reading budget | `< 8 KB` for root rules; load `SSOT.md` + `AGENTS.md` + owning anchors | DECIDED (Eng) | Governance |
| VAL-007 | Privacy & Retention | Unused account closure | 36 months without sign-in (range 24 to 60), notices 60 and 30 days before, then the deletion path; to be confirmed by counsel | PROPOSED | Privacy |

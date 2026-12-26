# Reliability and Operations

Adds to [AGENTS.md](../../AGENTS.md). Owner: [Deployment and Operations](../../docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md), [Observability and Reliability](../../docs/04-engineering/OBSERVABILITY_AND_RELIABILITY.md).

- SLOs cited with status (`PROPOSED`/`INTERNAL`/`CONTRACTUAL`); never quote `PROPOSED` externally.
- Every long process: stored state machine, step timeouts, compensation, dead-letter owner + SLA.
- Migrations: expand-contract, rollback/fix-forward stated, invariant checks post-release. Flags: safety kill beats last-known value.
- Alerts page only on user harm/correctness/security; every alert has runbook + owner + action-rate review.
- Restore/rollback rehearsed, not asserted; drill includes keys, files, search, webhooks, comms.
- Incident clocks start at declaration; pre-drafted notices; supplier delay is logged as defect.

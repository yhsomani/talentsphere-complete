# Reliability and operations

Adds to [AGENTS.md](../../AGENTS.md), which wins on permissions, risk, approval and merging. Values live in the linked owner; do not copy them here.

- Every asynchronous flow defines loading, success, failure and retry. Every important action defines its error handling.
- Outside calls have time limits; retries are bounded and safe to repeat ([engineering standards §4](../../docs/04-engineering/ENGINEERING_STANDARDS.md#4-calls-retries-and-work-in-the-background)).
- Database changes are numbered migrations that can run beside the previous version. An applied migration is never edited.
- Production changes pass the [release gates](../../docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md#4-pipeline). Agents do not deploy.

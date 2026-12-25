# Product quality and review

Adds to [AGENTS.md](../../AGENTS.md), which wins on permissions, risk, approval and merging. Values live in the linked owner; do not copy them here.

- No fake data, fake metrics, fake reviews or unsupported claims, in the product or about it ([business rules](../../docs/01-product/BUSINESS_RULES.md)).
- Ready to implement means: an ID, actors, permissions, failure paths, acceptance criteria and tests exist ([engineering standards §15](../../docs/04-engineering/ENGINEERING_STANDARDS.md#15-ready-and-done)).
- Never call a feature built, secure or production-ready without evidence from the exact commit.
- Test behaviour and failure paths at the levels of the [test strategy](../../docs/04-engineering/TEST_STRATEGY.md). A bug fix starts with a failing test.
- Review code by the [review method](../../docs/engineering/CODE_REVIEW_SPEC.md).

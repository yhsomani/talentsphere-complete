# Performance and scale

Adds to [AGENTS.md](../../AGENTS.md), which wins on permissions, risk, approval and merging. Values live in the linked owner; do not copy them here.

- Design queries and screens against the [quality targets](../../docs/01-product/NFR.md#2-performance): bounded queries, cursor paging, sized images, split code.
- Cache only as [system architecture §11](../../docs/02-architecture/SYSTEM_ARCHITECTURE.md#11-caching) allows. Never put a personal response in a shared cache.
- Add no dependency or infrastructure without a stated need, the options weighed and, if costly, a `DEC` entry.

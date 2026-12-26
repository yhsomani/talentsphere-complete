# Performance and Scalability

Adds to [AGENTS.md](../../AGENTS.md). Owner: [NFR](../../docs/01-product/NFR.md), [System Architecture](../../docs/02-architecture/SYSTEM_ARCHITECTURE.md).

- No infrastructure without trigger + owner + cost ceiling + fallback: no replica/cache/broker/search cluster/microservices by release label.
- Performance considered at design: query budget, list contract, index per filter, capped totals, bounded fan-out.
- Every list: sort tuple ending in unique ID, signed cursor bound to filter+context, count mode stated.
- Background work: pool, concurrency, connection budget, queue-age SLO, per-tenant cap, idempotency, replay class.
- Measure before optimising; load claims cite load statement + mix + volume, or are labelled assumptions.

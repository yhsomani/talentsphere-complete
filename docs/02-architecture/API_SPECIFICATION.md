# API and event specification

This file owns the rules that every API operation and event follows, and the index of the domain parts that list them one by one. Every contract is proposed. An operation in a part inherits everything here and states only what is particular to it.

## 1. Parts

| Part | Domains |
| --- | --- |
| [identity-profile](../features/identity-profile/API.md) | IDN, PRO |
| [skills-assessment-credentials](../features/skills-assessment-credentials/API.md) | SKL, ASM, CRD |
| [learning](../features/learning/API.md) | LRN |
| [social-community-events](../features/social-community-events/API.md) | SOC, MSG, COM, EVT |
| [jobs-recruitment](../features/jobs-recruitment/API.md) | JOB, REC |
| [campus-freelance-ventures](../features/campus-freelance-ventures/API.md) | CAM, FRL, VEN |
| [portfolio-career-mentorship](../features/portfolio-career-mentorship/API.md) | PRJ, CAR, MNT |
| [organizations-commerce](../features/organizations-commerce/API.md) | ORG, PAY |
| [trust-platform](../features/trust-platform/API.md) | TRS, PLT |

## 2. Style

- HTTPS and JSON (`application/json; charset=utf-8`), resource-oriented, described by one OpenAPI 3.1 document that is checked against the running service in the pipeline.
- Base path `/v1`. Personal resources sit under `/v1/me/…`. Organization resources sit under `/v1/orgs/{orgId}/…`. Staff resources sit under `/v1/staff/…` on a separate host. Public, cacheable resources sit under `/v1/public/…`.
- Names are plural and kebab-case in paths, `snake_case` in bodies.
- An action that is not a plain create, read, update or delete is a `POST` to a verb sub-resource, for example `POST /v1/orgs/{orgId}/offers/{offerId}/send`.
- IDs are UUIDv7 strings. Times are ISO 8601 in UTC with `Z`. Dates without a time are `YYYY-MM-DD`. Time zones are IANA names. Money is `{ "amount_minor": 49900, "currency": "INR" }`. Languages are BCP 47 tags. Countries are ISO 3166-1 alpha-2.
- Unknown request fields are rejected. Unknown response fields must be ignored by clients.

## 3. Common headers

| Header | Direction | Rule |
| --- | --- | --- |
| `Authorization: Bearer` | Request | Partner and mobile clients. Browsers use the secure session cookie |
| `X-CSRF-Token` | Request | Required with cookie sessions on every method except GET and HEAD |
| `X-Acting-Context` | Request | Context ID when a person acts in an organization membership. Missing means personal context |
| `Idempotency-Key` | Request | Required where an operation is marked **IK**. 16 to 64 characters, kept for 72 hours, or 7 days for payments |
| `If-Match` | Request | Required on `PATCH`, `PUT` and `DELETE` of an entity marked with a version. A stale value answers 412 |
| `Accept-Language` | Request | Chooses message language |
| `ETag` | Response | Version of the returned entity |
| `X-Request-Id` | Both | Created if absent, returned always, written to logs and audit |
| `RateLimit`, `RateLimit-Policy`, `Retry-After` | Response | On limited operations; `Retry-After` on 429 and 503 |

Responses carry `Cache-Control` by class: `private, no-store` for anything that depends on the caller, and the lifetimes of [system architecture §11](SYSTEM_ARCHITECTURE.md#11-caching) for public reads. A read with an `ETag` answers a matching `If-None-Match` with 304. Text responses are compressed as in NFR-PERF-20. When the caller disconnects, the service stops work that only that caller needs.

## 4. Authentication and authorization notation

| Code | Meaning |
| --- | --- |
| `PUB` | No sign-in |
| `USR` | Signed-in person, personal context |
| `ORG:<permission>` | Signed-in person whose active organization context holds the permission |
| `OWN` | Added when the caller must own the record |
| `PTY` | Added when the caller must be a party to the record, for example a participant |
| `STF:<permission>` | Staff permission on the staff host, with step-up sign-in. Never served on the public host, also where the path is shared with a person's operation |
| `API:<scope>` | Partner client with the scope and, for personal data, the person's authorization |
| `+SU` | Step-up: a second factor within the last 10 minutes |

Permissions are defined in [access control](ACCESS_CONTROL.md). A person who may not know that a record exists receives 404, not 403.

## 5. Lists

- Cursor pagination: `?limit=` (default 25, maximum 100) and `?cursor=`. Response: `{ "data": [], "page": { "next_cursor": null, "has_more": false } }`. Totals appear only where a part says so, because they are costly and can reveal private data.
- Filtering: named parameters, repeated for "any of" (`?skill=a&skill=b`). Ranges use `_min`, `_max`, `_after`, `_before`.
- Sorting: `?sort=-created_at`. Each operation lists allowed keys. The default is newest first unless stated.
- A cursor is valid for 24 hours and only with the same filters. An expired, altered or mismatched cursor is refused with its own problem type, and the client loads the first page again.
- A `limit` outside 1 to 100 is refused as invalid input; it is never silently enlarged.

## 6. Errors

Errors use the problem-details format of RFC 9457 with `application/problem+json`:

```json
{
  "type": "https://docs.talentsphere.example/problems/validation",
  "title": "Some fields need attention",
  "status": 422,
  "code": "validation_failed",
  "request_id": "0192…",
  "errors": [{ "field": "title", "code": "too_short", "params": { "min": 5 } }]
}
```

| Status | `code` | When |
| --- | --- | --- |
| 400 | `malformed_request` | The body or a parameter cannot be parsed |
| 401 | `not_authenticated` | No valid session or token |
| 401 | `step_up_required` | A recent second factor is needed |
| 402 | `entitlement_required` | The plan does not include the action or the limit is used |
| 403 | `not_permitted` | Known record, missing permission |
| 403 | `consent_missing` | The person has not agreed to this purpose |
| 403 | `account_restricted` | A sanction or age rule prevents it |
| 404 | `not_found` | Absent, or the caller may not know that it exists |
| 409 | `state_conflict` | The record's state does not allow the action |
| 409 | `duplicate` | A unique rule would be broken; the existing ID is returned when the caller may see it |
| 409 | `idempotency_mismatch` | Same key, different body |
| 412 | `version_conflict` | `If-Match` does not match |
| 413 | `too_large` | Body or file over the limit |
| 415 | `unsupported_type` | Media type not accepted |
| 422 | `validation_failed` | One or more fields break a rule |
| 422 | `rule_violated` | A named business rule prevents it; `rule_id` is returned |
| 429 | `rate_limited` | Limit reached |
| 500 | `internal` | Unexpected; no internal detail is returned |
| 502, 504 | `provider_error`, `provider_timeout` | An external provider failed |
| 503 | `unavailable` | Overload or maintenance |

Every operation can answer 400, 401, 404, 422, 429, 500 and 503. Parts list only the other codes and the rules that cause them.

## 7. Rate classes

Limits are configuration. The values are starting assumptions to be tuned with real traffic.

| Class | Applies to | Starting limit |
| --- | --- | --- |
| RL-AUTH | Sign-in, codes, recovery | 10 per minute per IP address and 5 failed password or code proofs per 15 minutes per account; a valid passkey is never blocked |
| RL-READ | Reads | 300 per minute per person, 60 per minute per IP address for public reads |
| RL-WRITE | Ordinary writes | 60 per minute per person |
| RL-SEARCH | Search and suggestions | 60 per minute per person |
| RL-HEAVY | Export, import, code runs, AI, file creation | 10 per minute per person |
| RL-OUT | Actions that contact other people | 30 per hour per person, plus the domain's own rule |
| RL-PART | Partner clients | 600 per minute per client |

## 8. Idempotency, concurrency and long work

- **IK** operations store the key with the caller, route, body hash and result in the same transaction as the change. A repeat returns the first result. A repeat during processing returns 409 `state_conflict` with `Retry-After`.
- Updates use optimistic concurrency. The client shows the newer version and lets the person decide.
- Work longer than 2 seconds returns 202 with an operation: `{ "operation_id", "status": "queued|running|succeeded|failed|cancelled", "progress", "result_ref", "error" }`, read at `GET /v1/operations/{id}` and announced by a server-sent event.
- Live updates use server-sent events at `GET /v1/me/stream`. They are hints: the client re-reads the resource. Messaging and live rooms use WebSocket.

A client creates the idempotency key when the person acts, not when the request is sent, and sends the same key on every retry of that act. It does not start a second identical request while one is in flight.

## 9. Versioning

Additive changes happen inside `/v1`. A breaking change needs `/v2` for the affected resource, 12 months of overlap for partner clients, `Deprecation` and `Sunset` headers, and a notice to registered clients.

## 10. Audit

An operation marked with an audit name writes a `TRS-E08 AuditEntry` in the same transaction: actor, acting context, action, target, before and after hashes or changed field names, reason where asked, request ID, IP address class, time. The entry never contains secrets, message text or document content.

## 11. Events

### Envelope

```json
{
  "id": "0192…",
  "type": "assessment.attempt.evaluated",
  "version": 1,
  "occurred_at": "2027-01-10T08:30:00Z",
  "producer": "assessment",
  "subject": { "type": "attempt", "id": "0192…" },
  "org_id": null,
  "actor": { "type": "account", "id": "0192…" },
  "trace_id": "…",
  "data_class": "P2",
  "data": {}
}
```

### Rules that every event inherits

| Matter | Rule |
| --- | --- |
| Publishing | Written to `PLT-E22 OutboxEvent` in the same transaction as the change, then relayed |
| Payload | IDs, state and the few fields consumers need. No free text, contact details, documents or scores of others. A consumer that needs more asks the owner, which checks permission |
| Delivery | At least once |
| Idempotency | Each consumer stores processed event IDs for 30 days with its own change |
| Ordering | Kept per subject ID only. Consumers compare `occurred_at` and the subject version, and ignore older facts |
| Retry | 8 attempts with exponential delay and jitter from 5 seconds to 6 hours |
| Failure | Then a dead-letter store, an alert to the consuming domain's owner, and a replay tool that needs permission `platform.event.replay` |
| Permissions | A consumer is registered for each event type. Personal-data events need a stated purpose |
| Observability | Publish delay, consumer lag, attempts, dead letters and handler duration by event type |
| Versioning | Additive fields keep the version. A breaking change publishes both versions until every consumer has moved |

The full list of events that cross a domain boundary is in the [domain architecture](DOMAIN_ARCHITECTURE.md#5-event-register). Each part defines the payload, trigger, processing and particular rules of the events its domains produce.

### Outgoing webhooks

Partners subscribe to a public subset. Each delivery is signed (HMAC-SHA-256 over timestamp and body, 5-minute tolerance, two active secrets during rotation), retried for 24 hours, and can be replayed by the partner. Payloads hold IDs and state; the partner reads details through the API with its own permissions.

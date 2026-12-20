## Summary

<!-- What changed and why? Link the requirement or defect. -->

## Scope and risk

- Risk class: R0 / R1 / R2 / R3 / R4
- Affected areas:
- Owner approval required: Yes / No
- Approval evidence (if required):

## Product / release scope

- Change class: stabilization / defect / security / reliability / documentation / feature
- Feature IDs (or N/A with reason):
- Journey IDs (or N/A with reason):
- Release classification: GA / NEXT / LATER / DEFERRED / OUT_OF_SCOPE / N/A
- During stabilization, feature work must match owner-approved PRD §8 feature/journey IDs. Otherwise explain why this is a defect, security, reliability, operations or documentation correction, or attach the explicit owner decision.

## Implementation and evidence

<!-- Describe the root cause, implementation, and how behavior was verified. -->

## Validation

| Check                             | Result  | Exact command / run |
| --------------------------------- | ------- | ------------------- |
| Typecheck                         | NOT RUN |                     |
| Lint                              | NOT RUN |                     |
| Unit                              | NOT RUN |                     |
| Integration                       | NOT RUN |                     |
| Security                          | NOT RUN |                     |
| PostgreSQL                        | NOT RUN |                     |
| E2E / accessibility / performance | NOT RUN |                     |

## Security, data and operations

- Authorization / privacy / secrets impact:
- Migration / rollback impact:
- Logging / observability / performance impact:
- Production actions: NONE / explain with explicit authorization

## Documentation

- [ ] Canonical docs and indexes updated
- [ ] Gap register / implementation tracker updated where relevant
- [ ] No documentation claim exceeds code evidence
- [ ] No unnecessary documentation files added; existing canonical documents were reused
- [ ] For every new documentation file: explain why existing documents are unsuitable, define audience/lifecycle/owner, and add index/navigation links
- [ ] Human-readable diagrams are embedded in Markdown; no standalone documentation .mmd/.svg diagram files or rendered exports added
- [ ] Release scope follows approved PRD §8; no proposed, deferred or unratified feature is included by implication
- [ ] Release-scoped features link to journeys, acceptance criteria, implementation and exact-run test evidence (or a reasoned NOT_APPLICABLE)
- [ ] NFR, accessibility, privacy, operational and production-readiness gates are assessed separately from CI status

## Review and readiness

- Exact head SHA:
- Exact base ref and SHA:
- Independent review state:
- Known limitations / NOT RUN items:
- [ ] No approval or merge is requested from an agent

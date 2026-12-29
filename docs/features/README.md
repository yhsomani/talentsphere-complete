# Feature modules

One folder per module. To work on a feature, open its module folder and read only that
feature's section in `SPEC.md`, then follow its screen, data and operation IDs.

Each module's `SPEC.md` holds its domain rules and life cycles and lists one file per feature under `spec/`. `FLOWS.md` holds the branches; a screen's purpose, access, route and states are in `SCREENS.md`.

| Module | Domain codes | Features | Files |
| --- | --- | --- | --- |
| Early careers, freelance and ventures | CAM, FRL, VEN | 22 | [Spec](campus-freelance-ventures/SPEC.md) · [Screens](campus-freelance-ventures/SCREENS.md) · [Flows](campus-freelance-ventures/FLOWS.md) · [API](campus-freelance-ventures/API.md) · [Data](campus-freelance-ventures/DATA.md) · [Backlog](campus-freelance-ventures/BACKLOG.md) |
| Identity and profile | IDN, PRO | 20 | [Spec](identity-profile/SPEC.md) · [Screens](identity-profile/SCREENS.md) · [Flows](identity-profile/FLOWS.md) · [API](identity-profile/API.md) · [Data](identity-profile/DATA.md) · [Backlog](identity-profile/BACKLOG.md) |
| Jobs and recruitment | JOB, REC | 26 | [Spec](jobs-recruitment/SPEC.md) · [Screens](jobs-recruitment/SCREENS.md) · [Flows](jobs-recruitment/FLOWS.md) · [API](jobs-recruitment/API.md) · [Data](jobs-recruitment/DATA.md) · [Backlog](jobs-recruitment/BACKLOG.md) |
| Learning | LRN | 20 | [Spec](learning/SPEC.md) · [Screens](learning/SCREENS.md) · [Flows](learning/FLOWS.md) · [API](learning/API.md) · [Data](learning/DATA.md) · [Backlog](learning/BACKLOG.md) |
| Organizations and commerce | ORG, PAY | 21 | [Spec](organizations-commerce/SPEC.md) · [Screens](organizations-commerce/SCREENS.md) · [Flows](organizations-commerce/FLOWS.md) · [API](organizations-commerce/API.md) · [Data](organizations-commerce/DATA.md) · [Backlog](organizations-commerce/BACKLOG.md) |
| Projects, career development and mentorship | CAR, MNT, PRJ | 23 | [Spec](portfolio-career-mentorship/SPEC.md) · [Screens](portfolio-career-mentorship/SCREENS.md) · [Flows](portfolio-career-mentorship/FLOWS.md) · [API](portfolio-career-mentorship/API.md) · [Data](portfolio-career-mentorship/DATA.md) · [Backlog](portfolio-career-mentorship/BACKLOG.md) |
| Skills, assessment and credentials | ASM, CRD, SKL | 27 | [Spec](skills-assessment-credentials/SPEC.md) · [Screens](skills-assessment-credentials/SCREENS.md) · [Flows](skills-assessment-credentials/FLOWS.md) · [API](skills-assessment-credentials/API.md) · [Data](skills-assessment-credentials/DATA.md) · [Backlog](skills-assessment-credentials/BACKLOG.md) |
| Network, messaging, communities and events | COM, EVT, MSG, SOC | 31 | [Spec](social-community-events/SPEC.md) · [Screens](social-community-events/SCREENS.md) · [Flows](social-community-events/FLOWS.md) · [API](social-community-events/API.md) · [Data](social-community-events/DATA.md) · [Backlog](social-community-events/BACKLOG.md) |
| Trust, safety, administration and platform services | PLT, TRS | 24 | [Spec](trust-platform/SPEC.md) · [Screens](trust-platform/SCREENS.md) · [Flows](trust-platform/FLOWS.md) · [API](trust-platform/API.md) · [Data](trust-platform/DATA.md) · [Backlog](trust-platform/BACKLOG.md) |

`SPEC.md` owns behaviour, rules and criteria. `SCREENS.md`, `DATA.md` and `API.md` own
their parts. `FLOWS.md` is derived from the screens and does not override them. Flows that
cross modules stay in [experience flows](../03-experience/flows/README.md).

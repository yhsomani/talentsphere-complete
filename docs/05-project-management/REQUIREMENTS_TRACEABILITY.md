# Requirements traceability

This file connects every feature of the [catalogue](../01-product/FEATURE_CATALOG.md) backwards to the reason it exists and forwards to its design, its proof and its work. It holds links only. The meaning of each ID is in the document that owns it, listed in the [SSOT](../../SSOT.md). Nothing here states that something has been built or tested.

## 1. How to read it

| Column | Meaning | Owner |
| --- | --- | --- |
| Feature | ID and name | [Feature specifications](../features/README.md) |
| Release | Release and priority: M must, S should, C could | [Catalogue](../01-product/FEATURE_CATALOG.md) |
| Objectives | Business objectives it serves; the first is the main one | [BRD](../01-product/BRD.md) |
| Stakeholder requirements | Needs of named groups that it answers | [BRD](../01-product/BRD.md) |
| Requirements | Range of `{feature}.Rn`. R1–R8 on row LRN-F01 means LRN-F01.R1 to LRN-F01.R8 | Feature specification |
| Journeys | Journeys that use it | [User journeys](../01-product/USER_JOURNEYS.md) |
| Screens, entities, operations | Where it is designed. A row can name parts of another domain that it uses | [Screens](../03-experience/SCREEN_SPECIFICATIONS.md), [data](../02-architecture/DATA_DICTIONARY.md), [API](../02-architecture/API_SPECIFICATION.md) |
| Integrations | Contracts it needs or supplies | [Integration specification](../02-architecture/INTEGRATION_SPECIFICATION.md) |
| Criteria / tests | Range of `{feature}.An` and `{feature}.Tn`. Each criterion has the test with the same number | Feature specification |
| Tasks | Work that builds it; the task names its epic | [Backlog](../features/README.md) |

INT-35 (reports and decisions), INT-36 (erasure), INT-37 (consent), INT-40 (notifications), INT-60 (legal hold) and INT-61 (joined accounts) apply to every feature that holds the kind of data they concern, also where a row does not repeat them.

## 2. From objectives to stakeholder requirements

| Objective | Stakeholder requirements | Release that first proves it | Journeys that show it |
| --- | --- | --- | --- |
| BO-1 Trusted evidence | SR-01, SR-02, SR-05 | R1 with verified claims and confirmed contributions, R2 with tests | UJ-03, UJ-04, UJ-25 |
| BO-2 Better opportunities | SR-03, SR-08, SR-02 | R1 | UJ-02, UJ-03, UJ-04, UJ-27 |
| BO-3 Faster, fairer hiring | SR-04, SR-05, SR-10 | R1 | UJ-14, UJ-15, UJ-16 |
| BO-4 Learning that leads to work | SR-02, SR-06, SR-10 | R2 | UJ-04, UJ-05, UJ-19 |
| BO-5 Better institution outcomes | SR-08, SR-09 | R3 | UJ-17, UJ-18 |
| BO-6 Healthy network | SR-13, SR-14, SR-15, SR-16 | R3 | UJ-05, UJ-20, UJ-21 |
| BO-7 Earning from expertise | SR-06, SR-07, SR-11, SR-14 | R2 for instructors, R3 for mentors, R5 for freelancers | UJ-08, UJ-09, UJ-11 |
| BO-8 Sustainable revenue | SR-17, SR-10, SR-12 | R2 | UJ-24 |
| BO-9 Trust, safety, privacy, law | SR-01, SR-16, SR-18, SR-20 | R0 and every release | UJ-20, UJ-22, UJ-23, UJ-26 |
| BO-10 Efficient, extensible platform | SR-19, SR-21 | R0 | UJ-24, UJ-25 |

## 3. Requirements that apply to every feature

These have no row in section 5, because each feature inherits them.

| Requirement set | Built by | Proven by |
| --- | --- | --- |
| [Business rules](../01-product/BUSINESS_RULES.md), GEN-B | The feature that applies the rule; shared parts by IDN, TRS and PLT | The property and rule tests in the [test strategy](../04-engineering/TEST_STRATEGY.md) section 3 |
| [Functional requirements](../01-product/FRD.md) FR-01 to FR-70 | First by the shared parts in INI-02 and INI-04, then by each feature that uses them | The FR criteria, run once on the shared part and once per screen type |
| Calculations FR-71 to FR-81 | One shared library | Example and property tests with the values in the FRD |
| [Non-functional requirements](../01-product/NFR.md) | Architecture parts named in each row | The method named in each row; gates in the test strategy section 7 |
| [Security controls](../02-architecture/SECURITY_SPECIFICATION.md), CTL | The control's owner | The control's evidence, reviewed before each release |
| [Access control](../02-architecture/ACCESS_CONTROL.md) | IDN-F06 and each operation | The permission matrix test over every operation |
| [Accessibility](../03-experience/ACCESSIBILITY.md), AX | [Design system](../03-experience/DESIGN_SYSTEM.md) and each screen | The accessibility gate |

## 4. Release gates

| Release | Goes live when these journeys pass | Initiatives |
| --- | --- | --- |
| R0 Foundation | E2E-01 | INI-01 to INI-03, first part of INI-04 |
| R1 Verified career loop | E2E-02, E2E-03, E2E-04 | INI-04 to INI-07 |
| R2 Learn and prove | E2E-05, E2E-06, E2E-07, E2E-08 | INI-08 to INI-11 |
| R3 Network and campus | E2E-09, E2E-10, E2E-11 | See the [roadmap](IMPLEMENTATION_ROADMAP.md) |
| R4 Enterprise | E2E-12 | See the roadmap |
| R5 Open marketplace | E2E-13 | See the roadmap |

Every later release also passes all earlier journeys.

## 5. Matrix

### IDN Identity and access

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| IDN-F01 Registration and age gate | R0 M | BO-9, BO-6 | SR-01, SR-19 | R1–R9 | UJ-01, UJ-02, UJ-03, UJ-26 | IDN-S01, IDN-S02 | IDN-E01, IDN-E02, IDN-E03, IDN-E10 | IDN-P01, IDN-P02, IDN-P03, IDN-P04, IDN-P07, IDN-P08, IDN-P84 | INT-01, INT-40, INT-62 | A1–A7 / T1–T7 | IDN-W01, IDN-W02, IDN-W03, IDN-W04, IDN-W05 |
| IDN-F02 Sign-in and sessions | R0 M | BO-9 | SR-01, SR-19 | R1–R9 | UJ-03, UJ-05, UJ-15, UJ-27 | IDN-S03, IDN-S04, IDN-S07, IDN-S24 | IDN-E02, IDN-E03, IDN-E04, IDN-E14 | IDN-P04, IDN-P05, IDN-P06, IDN-P07, IDN-P08, IDN-P09, IDN-P11, IDN-P12, IDN-P13, IDN-P14 | INT-40, INT-48, INT-62 | A1–A6 / T1–T6 | IDN-W03, IDN-W06, IDN-W07, IDN-W08, IDN-W09 |
| IDN-F03 Account security | R0 M | BO-9 | SR-01, SR-19 | R1–R12 | UJ-05, UJ-15, UJ-24 | IDN-S04, IDN-S06, IDN-S07, IDN-S08 | IDN-E02, IDN-E03, IDN-E11, IDN-E14 | IDN-P10, IDN-P15, IDN-P16, IDN-P17, IDN-P18, IDN-P19, IDN-P20, IDN-P21, IDN-P22, IDN-P23, IDN-P24, IDN-P25, IDN-P26, IDN-P60 | INT-40, INT-62 | A1–A12 / T1–T12 | IDN-W07, IDN-W10, IDN-W11, IDN-W12, IDN-W13, IDN-W14, IDN-W40 |
| IDN-F04 Account recovery | R0 M | BO-9 | SR-01, SR-18 | R1–R9 | UJ-03, UJ-27 | IDN-S05 | IDN-E03, IDN-E05, IDN-E14 | IDN-P27, IDN-P28, IDN-P29, IDN-P30, IDN-P83, IDN-P96, IDN-P97 | INT-40 | A1–A9 / T1–T9 | IDN-W15, IDN-W16, IDN-W40 |
| IDN-F05 Capabilities and context switching | R0 M | BO-7, BO-9 | SR-01, SR-04, SR-06 | R1–R8 | UJ-05, UJ-08, UJ-09, UJ-14, UJ-16 | IDN-S09 | IDN-E04, IDN-E06, IDN-E08 | IDN-P31, IDN-P32, IDN-P33, IDN-P34, IDN-P35 | INT-38, INT-39 | A1–A6 / T1–T6 | IDN-W18, IDN-W19 |
| IDN-F06 Permission and delegation service | R0 M | BO-3, BO-9, BO-10 | SR-04, SR-05, SR-10, SR-19 | R1–R10 | UJ-14, UJ-15, UJ-16, UJ-17 | IDN-S10, IDN-S11, IDN-S12, IDN-S13 | IDN-E07, IDN-E08, IDN-E09 | IDN-P36, IDN-P37, IDN-P38, IDN-P39, IDN-P40, IDN-P41, IDN-P42, IDN-P43, IDN-P44, IDN-P45, IDN-P46, IDN-P47, IDN-P48, IDN-P49 | INT-38, INT-39 | A1–A8 / T1–T8 | IDN-W17, IDN-W20, IDN-W21, IDN-W22, IDN-W23 |
| IDN-F07 Consent and preference centre | R0 M | BO-9 | SR-01, SR-20 | R1–R10 | UJ-03, UJ-25, UJ-26 | IDN-S14 | IDN-E10 | IDN-P50, IDN-P51, IDN-P52 | INT-37, INT-40 | A1–A9 / T1–T9 | IDN-W24, IDN-W25, IDN-W39 |
| IDN-F08 Data export, correction and account deletion | R0 M | BO-9 | SR-01, SR-20 | R1–R14 | UJ-25 | IDN-S15, IDN-S16, IDN-S24 | IDN-E11 | IDN-P53, IDN-P54, IDN-P55, IDN-P56, IDN-P57, IDN-P58, IDN-P59 | INT-36, INT-40 | A1–A13 / T1–T13 | IDN-W26, IDN-W27, IDN-W28, IDN-W29, IDN-W41, IDN-W43 |
| IDN-F09 Guardian-linked accounts | R3 M | BO-9, BO-4 | SR-16, SR-01, SR-20 | R1–R14 | UJ-01, UJ-22 | IDN-S17, IDN-S18, IDN-S19, IDN-S20 | IDN-E01, IDN-E06, IDN-E10, IDN-E12 | IDN-P61, IDN-P62, IDN-P63, IDN-P64, IDN-P65, IDN-P66, IDN-P67, IDN-P68, IDN-P84, IDN-P92, IDN-P93, IDN-P94, IDN-P95 | INT-36, INT-37, INT-40 | A1–A14 / T1–T14 | IDN-W30, IDN-W31, IDN-W32, IDN-W33, IDN-W34, IDN-W42 |
| IDN-F10 Enterprise sign-in and provisioning | R4 M | BO-3, BO-5, BO-8 | SR-10, SR-09, SR-01 | R1–R11 | UJ-15, UJ-17, UJ-19 | IDN-S21, IDN-S22, IDN-S23 | IDN-E02, IDN-E08, IDN-E13 | IDN-P69, IDN-P70, IDN-P71, IDN-P72, IDN-P73, IDN-P74, IDN-P75, IDN-P76, IDN-P77, IDN-P78, IDN-P79, IDN-P80, IDN-P81, IDN-P82 | INT-38, INT-48 | A1–A8 / T1–T8 | IDN-W35, IDN-W36, IDN-W37, IDN-W38 |

### PRO Professional profile

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PRO-F01 Guided onboarding | R1 M | BO-2, BO-4 | SR-01, SR-03 | R1–R6 | UJ-02, UJ-03, UJ-04, UJ-27 | PRO-S01 | PRO-E01, PRO-E07 | PRO-P02, PRO-P03, PRO-P04, PRO-P29 | INT-01 | A1–A5 / T1–T5 | PRO-W10, PRO-W11 |
| PRO-F02 Profile core and sections | R1 M | BO-1, BO-2 | SR-01, SR-03 | R1–R10 | UJ-02, UJ-03, UJ-04, UJ-05 | PRO-S02, PRO-S03 | PRO-E01, PRO-E02, PRO-E03, PRO-E04 | PRO-P01, PRO-P02, PRO-P05, PRO-P06, PRO-P07, PRO-P08, PRO-P09, PRO-P10, PRO-P11, PRO-P12, PRO-P13, PRO-P14, PRO-P50 | INT-02, INT-12, INT-22, INT-45 | A1–A8 / T1–T8 | PRO-W01, PRO-W02, PRO-W03, PRO-W04 |
| PRO-F03 Résumé import | R1 M | BO-2 | SR-01, SR-03 | R1–R9 | UJ-03, UJ-04, UJ-27 | PRO-S04, PRO-S05 | PRO-E11 | PRO-P15, PRO-P16, PRO-P17, PRO-P18, PRO-P19 | INT-42 | A1–A7 / T1–T7 | PRO-W12, PRO-W13, PRO-W14, PRO-W15 |
| PRO-F04 Résumé builder and variants | R1 M | BO-2 | SR-03 | R1–R8 | UJ-02, UJ-03, UJ-04, UJ-27 | PRO-S06, PRO-S07 | PRO-E05, PRO-E06 | PRO-P20, PRO-P21, PRO-P22, PRO-P23, PRO-P24, PRO-P25, PRO-P26, PRO-P27 | INT-19, INT-42 | A1–A7 / T1–T7 | PRO-W16, PRO-W17, PRO-W18, PRO-W19 |
| PRO-F05 Visibility and audience controls | R1 M | BO-1, BO-9 | SR-01 | R1–R9 | UJ-03, UJ-05, UJ-07 | PRO-S08, PRO-S09 | PRO-E07 | PRO-P28, PRO-P29, PRO-P30 | INT-03, INT-34 | A1–A7 / T1–T7 | PRO-W05, PRO-W06, PRO-W07, PRO-W30 |
| PRO-F06 Public profile page | R1 M | BO-1, BO-2 | SR-01, SR-04, SR-14 | R1–R7 | UJ-03, UJ-07, UJ-12 | PRO-S10, PRO-S11 | PRO-E01, PRO-E07 | PRO-P31, PRO-P32, PRO-P33, PRO-P34 | INT-03, INT-12, INT-13, INT-35 | A1–A6 / T1–T6 | PRO-W08, PRO-W09 |
| PRO-F07 Open-to-work and work preferences | R1 M | BO-2, BO-3 | SR-03, SR-04, SR-01 | R1–R8 | UJ-03, UJ-04, UJ-05, UJ-06 | PRO-S12 | PRO-E08 | PRO-P35, PRO-P36, PRO-P37 | INT-03, INT-17, INT-37 | A1–A6 / T1–T6 | PRO-W20, PRO-W21, PRO-W22 |
| PRO-F08 Recommendations and references | R3 S | BO-1, BO-6 | SR-01, SR-03 | R1–R7 | UJ-05, UJ-12 | PRO-S13, PRO-S14 | PRO-E09 | PRO-P38, PRO-P39, PRO-P40, PRO-P41, PRO-P42, PRO-P43 | INT-03, INT-35, INT-40 | A1–A7 / T1–T7 | PRO-W23, PRO-W24, PRO-W25, PRO-W31 |
| PRO-F09 Profile analytics | R3 S | BO-2, BO-6 | SR-01, SR-14 | R1–R5 | UJ-05, UJ-07 | PRO-S15 | PRO-E10 | PRO-P44, PRO-P45 | — | A1–A4 / T1–T4 | PRO-W26, PRO-W27 |
| PRO-F10 Multilingual profile | R5 C | BO-2 | SR-01, SR-03 | R1–R4 | UJ-05, UJ-27 | PRO-S16, PRO-S10 | PRO-E01, PRO-E02, PRO-E03, PRO-E04 | PRO-P46, PRO-P47, PRO-P48, PRO-P49 | INT-41, INT-42 | A1–A3 / T1–T3 | PRO-W28, PRO-W29 |

### SKL Skills and evidence

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SKL-F01 Skill taxonomy | R1 M | BO-1, BO-10 | SR-01, SR-19 | R1–R10 | UJ-03, UJ-04, UJ-15 | SKL-S01, SKL-S03, SKL-S08, SKL-S09 | SKL-E01, SKL-E02, SKL-E07 | SKL-P01, SKL-P02, SKL-P03, SKL-P15, SKL-P25, SKL-P26, SKL-P27, SKL-P28, SKL-P29, SKL-P30, SKL-P31, SKL-P32, SKL-P33 | INT-41, INT-43 | A1–A7 / T1–T7 | SKL-W01, SKL-W02, SKL-W03, SKL-W04, SKL-W05, SKL-W06, SKL-W07 |
| SKL-F02 Personal skill record | R1 M | BO-1, BO-2 | SR-01, SR-03 | R1–R7 | UJ-03, UJ-04, UJ-05, UJ-27 | SKL-S01, SKL-S02 | SKL-E04 | SKL-P06, SKL-P07, SKL-P08, SKL-P09, SKL-P14 | INT-03, INT-15 | A1–A6 / T1–T6 | SKL-W08, SKL-W09 |
| SKL-F03 Evidence ledger | R1 M | BO-1, BO-9 | SR-01, SR-04, SR-05 | R1–R9 | UJ-03, UJ-06, UJ-14, UJ-15 | SKL-S02 | SKL-E05 | SKL-P10, SKL-P11, SKL-P12, SKL-P13, SKL-P14, SKL-P34 | INT-02, INT-05, INT-07, INT-13, INT-14, INT-26, INT-32, INT-33, INT-44 | A1–A7 / T1–T7 | SKL-W10, SKL-W11, SKL-W12, SKL-W13, SKL-W14 |
| SKL-F04 Skill endorsement by qualified peers | R3 S | BO-1, BO-6 | SR-01, SR-02 | R1–R6 | UJ-05, UJ-12 | SKL-S02, SKL-S05 | SKL-E05, SKL-E06 | SKL-P16, SKL-P17, SKL-P18, SKL-P19 | INT-40 | A1–A5 / T1–T5 | SKL-W18, SKL-W19 |
| SKL-F05 Skill freshness | R3 S | BO-1 | SR-02 | R1–R4 | UJ-05, UJ-26 | SKL-S01, SKL-S02 | SKL-E04, SKL-E05 | SKL-P06, SKL-P08, SKL-P11 | INT-16, INT-40 | A1–A3 / T1–T3 | SKL-W20 |
| SKL-F06 Role and skill requirement maps | R1 M | BO-2, BO-3 | SR-03, SR-04 | R1–R6 | UJ-03, UJ-04, UJ-14 | SKL-S04, SKL-S06 | SKL-E03, SKL-E08 | SKL-P04, SKL-P05, SKL-P20, SKL-P21, SKL-P22, SKL-P23 | INT-15, INT-43 | A1–A5 / T1–T5 | SKL-W15, SKL-W16, SKL-W17 |
| SKL-F07 Skill demand insight | R4 S | BO-4, BO-5 | SR-09, SR-10 | R1–R5 | UJ-17, UJ-18 | SKL-S07 | SKL-E08 | SKL-P24 | INT-43 | A1–A4 / T1–T4 | SKL-W21, SKL-W22 |

### ASM Assessment and practice

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ASM-F01 Question bank | R2 M | BO-1, BO-4 | SR-06, SR-09 | R1–R8 | UJ-08, UJ-17, UJ-18 | ASM-S01, ASM-S02, ASM-S03 | ASM-E01, ASM-E02 | ASM-P01, ASM-P02, ASM-P03, ASM-P04, ASM-P05, ASM-P06, ASM-P07, ASM-P08 | INT-43 | A1–A6 / T1–T6 | ASM-W08, ASM-W09, ASM-W10, ASM-W11 |
| ASM-F02 Coding workspace | R2 M | BO-1, BO-4 | SR-02 | R1–R7 | UJ-02, UJ-06 | ASM-S04, ASM-S09 | ASM-E07, ASM-E08, ASM-E13 | ASM-P09, ASM-P10, ASM-P11, ASM-P12, ASM-P15 | INT-10, INT-42 | A1–A5 / T1–T5 | ASM-W06, ASM-W07 |
| ASM-F03 Isolated code execution | R2 M | BO-9, BO-10 | SR-19 | R1–R9 | UJ-06, UJ-15 | ASM-S04, ASM-S23 | ASM-E08 | ASM-P09, ASM-P10, ASM-P11, ASM-P12, ASM-P63, ASM-P64 | INT-10, INT-11 | A1–A7 / T1–T7 | ASM-W01, ASM-W02, ASM-W03, ASM-W04, ASM-W05 |
| ASM-F04 Practice library | R2 M | BO-4, BO-2 | SR-02, SR-03 | R1–R6 | UJ-02, UJ-06, UJ-27 | ASM-S04, ASM-S05 | ASM-E13 | ASM-P13, ASM-P14, ASM-P15, ASM-P16, ASM-P17 | INT-16 | A1–A4 / T1–T4 | ASM-W12, ASM-W13, ASM-W14 |
| ASM-F05 Assessment builder | R2 M | BO-3, BO-5 | SR-04, SR-06, SR-09 | R1–R7 | UJ-14, UJ-15, UJ-17 | ASM-S06, ASM-S07 | ASM-E03, ASM-E04, ASM-E05 | ASM-P18, ASM-P19, ASM-P20, ASM-P21, ASM-P22, ASM-P23, ASM-P24, ASM-P25, ASM-P26, ASM-P72 | INT-09, INT-10, INT-11, INT-40 | A1–A6 / T1–T6 | ASM-W15, ASM-W16, ASM-W17 |
| ASM-F06 Assessment delivery | R2 M | BO-1, BO-9 | SR-02, SR-03 | R1–R14 | UJ-02, UJ-03, UJ-06 | ASM-S08, ASM-S09, ASM-S20, ASM-S22, ASM-S07 | ASM-E05, ASM-E06, ASM-E07, ASM-E14, ASM-E15 | ASM-P27, ASM-P28, ASM-P29, ASM-P30, ASM-P31, ASM-P32, ASM-P33, ASM-P49, ASM-P50, ASM-P51, ASM-P52, ASM-P66, ASM-P67, ASM-P26, ASM-P68, ASM-P69, ASM-P70 | INT-09, INT-10, INT-11, INT-40, INT-42 | A1–A11 / T1–T11 | ASM-W18, ASM-W19, ASM-W20, ASM-W21, ASM-W17 |
| ASM-F07 Evaluation and grading | R2 M | BO-1, BO-3 | SR-02, SR-05, SR-06 | R1–R10 | UJ-03, UJ-08, UJ-15 | ASM-S07, ASM-S10, ASM-S11, ASM-S12 | ASM-E07, ASM-E09 | ASM-P34, ASM-P35, ASM-P36, ASM-P37, ASM-P38, ASM-P39, ASM-P40, ASM-P65, ASM-P71 | INT-07, INT-08, INT-09, INT-10, INT-11 | A1–A8 / T1–T8 | ASM-W22, ASM-W23, ASM-W24, ASM-W25 |
| ASM-F08 Skill validation exams | R2 M | BO-1, BO-2, BO-8 | SR-02, SR-04 | R1–R9 | UJ-03, UJ-04, UJ-06 | ASM-S08, ASM-S10, ASM-S13 | ASM-E03, ASM-E05, ASM-E06 | ASM-P29, ASM-P34, ASM-P41, ASM-P42, ASM-P73 | INT-07, INT-08 | A1–A9 / T1–T9 | ASM-W28, ASM-W29, ASM-W30 |
| ASM-F09 Integrity and appeals | R2 M | BO-9, BO-1 | SR-18, SR-20 | R1–R9 | UJ-03, UJ-23 | ASM-S14, ASM-S15 | ASM-E10, ASM-E11 | ASM-P32, ASM-P43, ASM-P44, ASM-P45, ASM-P46, ASM-P47, ASM-P48 | INT-13, INT-35 | A1–A6 / T1–T6 | ASM-W31, ASM-W32, ASM-W33, ASM-W34 |
| ASM-F10 System design and case exercises | R3 S | BO-4 | SR-02 | R1–R4 | UJ-07, UJ-27 | ASM-S09, ASM-S12, ASM-S16 | ASM-E07, ASM-E09 | ASM-P31, ASM-P36, ASM-P37 | INT-10, INT-42 | A1–A3 / T1–T3 | ASM-W35, ASM-W36 |
| ASM-F11 Mock interviews | R3 S | BO-2 | SR-03, SR-08 | R1–R6 | UJ-02, UJ-03, UJ-10 | ASM-S17, ASM-S18 | ASM-E12 | ASM-P53, ASM-P54, ASM-P55, ASM-P56 | INT-18, INT-40, INT-42 | A1–A5 / T1–T5 | ASM-W37, ASM-W38 |
| ASM-F12 Live technical interview room | R4 S | BO-3 | SR-04, SR-05 | R1–R6 | UJ-06, UJ-15 | ASM-S19 | ASM-E08, ASM-E12 | ASM-P57, ASM-P58, ASM-P59, ASM-P60 | INT-21 | A1–A4 / T1–T4 | ASM-W39, ASM-W40 |
| ASM-F13 Assessment history and analytics | R2 S | BO-4, BO-1 | SR-02, SR-06 | R1–R5 | UJ-08, UJ-26 | ASM-S01, ASM-S20, ASM-S21 | ASM-E01, ASM-E06, ASM-E09 | ASM-P61, ASM-P62 | INT-41 | A1–A3 / T1–T3 | ASM-W26, ASM-W27 |

### CRD Credentials and verification

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CRD-F01 Credential wallet | R1 M | BO-1, BO-2 | SR-01, SR-02 | R1–R5 | UJ-03, UJ-04, UJ-26 | CRD-S01, CRD-S02, CRD-S03 | CRD-E02, CRD-E07 | CRD-P01, CRD-P02, CRD-P03, CRD-P04, CRD-P05, CRD-P06, CRD-P07, CRD-P08, CRD-P09, CRD-P20 | INT-02, INT-12 | A1–A5 / T1–T5 | CRD-W01, CRD-W02, CRD-W07 |
| CRD-F02 Credential issuing | R2 M | BO-1, BO-4, BO-5 | SR-06, SR-09 | R1–R8 | UJ-08, UJ-17, UJ-18 | CRD-S02, CRD-S04, CRD-S05, CRD-S06, CRD-S07 | CRD-E01, CRD-E02, CRD-E09 | CRD-P10, CRD-P11, CRD-P12, CRD-P13, CRD-P14, CRD-P15, CRD-P22, CRD-P47, CRD-P49, CRD-P50 | INT-04, INT-08, INT-26, INT-32, INT-33 | A1–A6 / T1–T6 | CRD-W03, CRD-W04, CRD-W05, CRD-W06, CRD-W07 |
| CRD-F03 Public verification page | R2 M | BO-1, BO-3 | SR-04, SR-20 | R1–R5 | UJ-14, UJ-15 | CRD-S07 | CRD-E02, CRD-E03, CRD-E07 | CRD-P21, CRD-P22, CRD-P23, CRD-P24 | INT-13 | A1–A4 / T1–T4 | CRD-W08 |
| CRD-F04 Employment and education verification | R1 M | BO-1, BO-3 | SR-01, SR-04, SR-09 | R1–R13 | UJ-03, UJ-05, UJ-14 | CRD-S01, CRD-S08, CRD-S09, CRD-S10, CRD-S14 | CRD-E04, CRD-E05 | CRD-P25, CRD-P26, CRD-P27, CRD-P28, CRD-P29, CRD-P30, CRD-P31, CRD-P32, CRD-P33, CRD-P34 | INT-02, INT-40 | A1–A12 / T1–T12 | CRD-W13, CRD-W14, CRD-W15, CRD-W16, CRD-W17, CRD-W18 |
| CRD-F05 Identity verification | R2 M | BO-9, BO-7 | SR-01, SR-18 | R1–R6 | UJ-08, UJ-09, UJ-11 | CRD-S11, CRD-S14 | CRD-E06 | CRD-P35, CRD-P36, CRD-P37, CRD-P38 | INT-55, none (addition proposed) | A1–A5 / T1–T5 | CRD-W09, CRD-W10, CRD-W11, CRD-W12 |
| CRD-F06 Revocation, correction and dispute | R2 M | BO-9, BO-1 | SR-01, SR-18, SR-20 | R1–R6 | UJ-03, UJ-17, UJ-23 | CRD-S06, CRD-S12, CRD-S13, CRD-S14 | CRD-E03, CRD-E08, CRD-E09, CRD-E10 | CRD-P16, CRD-P17, CRD-P18, CRD-P19, CRD-P39, CRD-P40, CRD-P41, CRD-P42, CRD-P43, CRD-P44, CRD-P47, CRD-P48 | INT-13, INT-35 | A1–A5 / T1–T5 | CRD-W19, CRD-W20, CRD-W21 |
| CRD-F07 Portable credentials | R4 S | BO-1, BO-10 | SR-01, SR-21 | R1–R5 | UJ-25, UJ-26 | CRD-S02, CRD-S03 | CRD-E02, CRD-E09 | CRD-P22, CRD-P23, CRD-P45, CRD-P46 | INT-43, INT-54 | A1–A4 / T1–T4 | CRD-W22, CRD-W23, CRD-W24 |

### LRN Learning

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LRN-F01 Course catalogue and discovery | R2 M | BO-2, BO-4 | SR-02, SR-14 | R1–R8 | UJ-04, UJ-05, UJ-26 | LRN-S01, LRN-S02, LRN-S03 | LRN-E01, LRN-E02, LRN-E10, LRN-E15 | LRN-P01, LRN-P02, LRN-P05 | INT-16, INT-41, INT-43 | A1–A6 / T1–T6 | LRN-W10, LRN-W13, LRN-W14, LRN-W15, LRN-W63 |
| LRN-F02 Course page and enrolment | R2 M | BO-4, BO-8 | SR-02, SR-10 | R1–R9 | UJ-04, UJ-05, UJ-19, UJ-26 | LRN-S03, LRN-S04, LRN-S05 | LRN-E01, LRN-E02, LRN-E05 | LRN-P02, LRN-P06, LRN-P07, LRN-P08, LRN-P09, LRN-P10, LRN-P99 | INT-27, INT-28, INT-36, INT-39 | A1–A8 / T1–T8 | LRN-W16, LRN-W17, LRN-W18, LRN-W19, LRN-W20, LRN-W45, LRN-W61, LRN-W63 |
| LRN-F03 Learning player | R2 M | BO-4 | SR-02 | R1–R11 | UJ-02, UJ-04, UJ-05, UJ-26 | LRN-S06, LRN-S32 | LRN-E03, LRN-E04, LRN-E05, LRN-E06, LRN-E25 | LRN-P08, LRN-P11, LRN-P12, LRN-P13, LRN-P14, LRN-P102, LRN-P103 | INT-42, INT-52 | A1–A8 / T1–T8 | LRN-W21, LRN-W22, LRN-W23, LRN-W24, LRN-W62, LRN-W63 |
| LRN-F04 Quizzes and knowledge checks | R2 M | BO-1, BO-4 | SR-02, SR-06 | R1–R6 | UJ-02, UJ-04, UJ-05 | LRN-S07, LRN-S32 | LRN-E04, LRN-E06 | LRN-P11, LRN-P14, LRN-P24 | INT-10 | A1–A6 / T1–T6 | LRN-W27, LRN-W28 |
| LRN-F05 Assignments and peer review | R2 M | BO-1, BO-4 | SR-02, SR-06 | R1–R12 | UJ-03, UJ-04, UJ-08 | LRN-S08, LRN-S09, LRN-S21, LRN-S28 | LRN-E07, LRN-E08, LRN-E09 | LRN-P15, LRN-P16, LRN-P17, LRN-P18, LRN-P19, LRN-P20, LRN-P21, LRN-P22, LRN-P23, LRN-P24, LRN-P59, LRN-P108 | INT-05 | A1–A13 / T1–T13 | LRN-W31, LRN-W32, LRN-W33, LRN-W34, LRN-W35, LRN-W61, LRN-W63 |
| LRN-F06 Guided projects | R2 M | BO-1, BO-4 | SR-02, SR-03 | R1–R6 | UJ-03, UJ-06, UJ-07 | LRN-S10, LRN-S21 | LRN-E04, LRN-E06, LRN-E08 | LRN-P11, LRN-P25, LRN-P26 | INT-05, INT-06 | A1–A5 / T1–T5 | LRN-W36, LRN-W37 |
| LRN-F07 Learning paths and specializations | R2 S | BO-4, BO-5 | SR-02, SR-09 | R1–R6 | UJ-04, UJ-05, UJ-18 | LRN-S01, LRN-S05, LRN-S11, LRN-S12 | LRN-E10, LRN-E21 | LRN-P05, LRN-P27, LRN-P28, LRN-P29, LRN-P30, LRN-P31, LRN-P32 | INT-04, INT-05, INT-16 | A1–A4 / T1–T4 | LRN-W39, LRN-W40, LRN-W41 |
| LRN-F08 Cohort learning | R3 S | BO-4, BO-7 | SR-02, SR-06, SR-09 | R1–R5 | UJ-08, UJ-18 | LRN-S13, LRN-S14 | LRN-E05, LRN-E11 | LRN-P33, LRN-P34, LRN-P35, LRN-P36, LRN-P37 | INT-28, INT-40 | A1–A5 / T1–T5 | LRN-W45, LRN-W46, LRN-W47 |
| LRN-F09 Live sessions | R3 S | BO-4, BO-9 | SR-02, SR-06 | R1–R7 | UJ-08, UJ-18 | LRN-S15, LRN-S16 | LRN-E12 | LRN-P38, LRN-P39, LRN-P40, LRN-P41, LRN-P42, LRN-P43 | INT-40, INT-50 | A1–A6 / T1–T6 | LRN-W48, LRN-W49, LRN-W50 |
| LRN-F10 Course questions and notes | R2 S | BO-4, BO-9 | SR-01, SR-02, SR-06 | R1–R5 | UJ-05, UJ-08, UJ-25 | LRN-S06, LRN-S17, LRN-S18 | LRN-E13, LRN-E14 | LRN-P44, LRN-P45, LRN-P46, LRN-P47, LRN-P48, LRN-P49, LRN-P50 | INT-35, INT-36, INT-40 | A1–A4 / T1–T4 | LRN-W25, LRN-W26, LRN-W61, LRN-W62 |
| LRN-F11 Course authoring studio | R2 M | BO-4, BO-7 | SR-06, SR-09 | R1–R10 | UJ-08, UJ-18 | LRN-S19, LRN-S20, LRN-S21, LRN-S22, LRN-S23 | LRN-E01, LRN-E02, LRN-E03, LRN-E04, LRN-E07 | LRN-P51, LRN-P52, LRN-P53, LRN-P54, LRN-P55, LRN-P56, LRN-P57, LRN-P58, LRN-P59, LRN-P60, LRN-P61, LRN-P63, LRN-P64 | INT-42 | A1–A7 / T1–T7 | LRN-W01, LRN-W02, LRN-W03, LRN-W04, LRN-W05, LRN-W06, LRN-W07, LRN-W62 |
| LRN-F12 Course quality review and publishing | R2 M | BO-4, BO-9 | SR-02, SR-06, SR-18 | R1–R8 | UJ-08, UJ-18 | LRN-S19, LRN-S22, LRN-S24, LRN-S25 | LRN-E02, LRN-E16 | LRN-P61, LRN-P62, LRN-P65, LRN-P66, LRN-P67, LRN-P68, LRN-P109, LRN-P110 | INT-35, INT-41 | A1–A8 / T1–T8 | LRN-W07, LRN-W08, LRN-W09, LRN-W10, LRN-W63 |
| LRN-F13 Instructor profile and dashboard | R2 M | BO-7 | SR-06, SR-14 | R1–R6 | UJ-08 | LRN-S26, LRN-S27, LRN-S32, LRN-S05 | LRN-E24, LRN-E26 | LRN-P04, LRN-P21, LRN-P44, LRN-P51, LRN-P69, LRN-P78, LRN-P104, LRN-P105 | INT-41 | A1–A6 / T1–T6 | LRN-W11, LRN-W12 |
| LRN-F14 Course reviews | R2 S | BO-4, BO-9 | SR-02 | R1–R4 | UJ-05, UJ-26 | LRN-S03, LRN-S29, LRN-S32 | LRN-E15 | LRN-P03, LRN-P70, LRN-P71, LRN-P72 | INT-35, INT-41 | A1–A3 / T1–T3 | LRN-W38 |
| LRN-F15 Completion and certificates | R2 M | BO-1, BO-4 | SR-02, SR-04 | R1–R7 | UJ-03, UJ-04, UJ-05, UJ-19 | LRN-S30, LRN-S32 | LRN-E05, LRN-E06 | LRN-P08, LRN-P22, LRN-P37, LRN-P73, LRN-P100, LRN-P101 | INT-04, INT-05, INT-13 | A1–A8 / T1–T8 | LRN-W29, LRN-W30, LRN-W63 |
| LRN-F16 Learning analytics | R2 S | BO-4, BO-5, BO-9 | SR-01, SR-02, SR-06, SR-09 | R1–R6 | UJ-05, UJ-08, UJ-19 | LRN-S05, LRN-S27, LRN-S31, LRN-S32 | LRN-E05, LRN-E06 | LRN-P74, LRN-P75, LRN-P76, LRN-P77, LRN-P78 | INT-27, INT-40 | A1–A4 / T1–T4 | LRN-W42, LRN-W43, LRN-W44 |
| LRN-F17 Academic programmes and credit | R4 S | BO-5 | SR-08, SR-09 | R1–R6 | UJ-02, UJ-18 | LRN-S33, LRN-S34 | LRN-E17, LRN-E18, LRN-E27 | LRN-P79, LRN-P80, LRN-P81, LRN-P82, LRN-P83, LRN-P84, LRN-P106, LRN-P107 | INT-04 | A1–A5 / T1–T5 | LRN-W55, LRN-W56, LRN-W57 |
| LRN-F18 Learning-tool interoperability | R4 S | BO-5, BO-10 | SR-09, SR-10, SR-21 | R1–R6 | UJ-18, UJ-19 | LRN-S35, LRN-S36 | LRN-E04, LRN-E23 | LRN-P14, LRN-P85, LRN-P86, LRN-P87, LRN-P88, LRN-P89 | INT-52 | A1–A4 / T1–T4 | LRN-W58, LRN-W59, LRN-W60 |
| LRN-F19 Review practice | R3 C | BO-4 | SR-02 | R1–R4 | UJ-05, UJ-26 | LRN-S37 | LRN-E20 | LRN-P77, LRN-P90, LRN-P91 | INT-40 | A1–A4 / T1–T4 | LRN-W51, LRN-W52 |
| LRN-F20 Scholarships and financial aid | R3 S | BO-2, BO-4 | SR-02, SR-09 | R1–R6 | UJ-02, UJ-04, UJ-18 | LRN-S38, LRN-S39 | LRN-E19, LRN-E22 | LRN-P92, LRN-P93, LRN-P94, LRN-P95, LRN-P96, LRN-P97, LRN-P98 | INT-39, INT-40 | A1–A4 / T1–T4 | LRN-W53, LRN-W54 |

### SOC Professional network

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SOC-F01 Connections and follows | R3 M | BO-6, BO-9 | SR-01, SR-18 | R1–R8 | UJ-05, UJ-04 | SOC-S01, SOC-S02 | SOC-E01, SOC-E02, SOC-E03, SOC-E14 | SOC-P01, SOC-P02, SOC-P03, SOC-P04, SOC-P05, SOC-P06, SOC-P07, SOC-P08, SOC-P09, SOC-P10, SOC-P11, SOC-P12, SOC-P13, SOC-P14, SOC-P15, SOC-P56 | INT-34 | A1–A6 / T1–T6 | SOC-W01, SOC-W02, SOC-W03, SOC-W04, SOC-W05, SOC-W30 |
| SOC-F02 Feed | R3 S | BO-6, BO-9 | SR-01, SR-14 | R1–R7 | UJ-05, UJ-26 | SOC-S02, SOC-S03 | SOC-E02, SOC-E04, SOC-E14 | SOC-P14, SOC-P15, SOC-P16, SOC-P17 | INT-41 | A1–A6 / T1–T6 | SOC-W19, SOC-W20, SOC-W21 |
| SOC-F03 Post composer | R3 M | BO-6, BO-9 | SR-14, SR-01 | R1–R9 | UJ-07, UJ-05 | SOC-S04, SOC-S05 | SOC-E04, SOC-E05, SOC-E08 | SOC-P18, SOC-P19, SOC-P20, SOC-P21, SOC-P22, SOC-P23, SOC-P57 | INT-35, INT-41, INT-42 | A1–A7 / T1–T7 | SOC-W06, SOC-W07, SOC-W08, SOC-W09, SOC-W10, SOC-W30 |
| SOC-F04 Reactions, comments and reposts | R3 M | BO-6 | SR-14, SR-01 | R1–R6 | UJ-07, UJ-05 | SOC-S03, SOC-S04, SOC-S05, SOC-S08 | SOC-E04, SOC-E06, SOC-E07 | SOC-P18, SOC-P24, SOC-P25, SOC-P26, SOC-P27, SOC-P28, SOC-P29 | INT-35, INT-40 | A1–A5 / T1–T5 | SOC-W11, SOC-W12 |
| SOC-F05 Achievement publishing | R3 M | BO-1, BO-2, BO-6 | SR-01, SR-02 | R1–R5 | UJ-03, UJ-06 | SOC-S02, SOC-S05, SOC-S06 | SOC-E04, SOC-E14 | SOC-P18, SOC-P30, SOC-P31 | INT-12, INT-13 | A1–A4 / T1–T4 | SOC-W13, SOC-W14 |
| SOC-F06 Articles | R3 S | BO-6, BO-7 | SR-14 | R1–R4 | UJ-07, UJ-12 | SOC-S07, SOC-S08 | SOC-E05, SOC-E09 | SOC-P32, SOC-P33, SOC-P34, SOC-P35 | INT-35, INT-41 | A1–A3 / T1–T3 | SOC-W22, SOC-W23 |
| SOC-F07 Newsletters | R4 S | BO-6, BO-7, BO-9 | SR-14, SR-01 | R1–R6 | UJ-07, UJ-12 | SOC-S08, SOC-S09, SOC-S10 | SOC-E09, SOC-E10, SOC-E11 | SOC-P36, SOC-P37, SOC-P38, SOC-P39, SOC-P40, SOC-P41, SOC-P58 | INT-37, INT-40 | A1–A4 / T1–T4 | SOC-W24, SOC-W25 |
| SOC-F08 Topics, mentions and hashtags | R3 S | BO-6 | SR-14, SR-01 | R1–R4 | UJ-05, UJ-26 | SOC-S02, SOC-S04, SOC-S05, SOC-S11 | SOC-E02, SOC-E12 | SOC-P08, SOC-P09, SOC-P42, SOC-P43, SOC-P44, SOC-P45 | INT-40, INT-43 | A1–A3 / T1–T3 | SOC-W15, SOC-W16 |
| SOC-F09 Organization updates and followers | R3 M | BO-3, BO-5, BO-6 | SR-04, SR-09 | R1–R5 | UJ-14, UJ-15, UJ-18 | SOC-S04, SOC-S12, SOC-S13 | SOC-E02, SOC-E04 | SOC-P08, SOC-P09, SOC-P46, SOC-P47, SOC-P48, SOC-P59 | INT-35, INT-38 | A1–A4 / T1–T4 | SOC-W17, SOC-W18 |
| SOC-F10 Creator tools | R4 S | BO-7 | SR-14 | R1–R4 | UJ-07 | SOC-S04, SOC-S07, SOC-S14 | SOC-E04, SOC-E09, SOC-E10 | SOC-P49, SOC-P50, SOC-P51 | INT-40 | A1–A3 / T1–T3 | SOC-W26, SOC-W27 |
| SOC-F11 Warm introductions | R4 C | BO-2, BO-6 | SR-03, SR-15 | R1–R4 | UJ-04, UJ-13 | SOC-S01, SOC-S02, SOC-S15 | SOC-E13, SOC-E14 | SOC-P52, SOC-P53, SOC-P54, SOC-P55, SOC-P60 | INT-34, INT-40 | A1–A3 / T1–T3 | SOC-W28, SOC-W29 |

### MSG Messaging

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MSG-F01 Direct conversations | R1 M | BO-2, BO-3, BO-9 | SR-01, SR-03, SR-04 | R1–R8 | UJ-03, UJ-10 | MSG-S01, MSG-S02, MSG-S04 | MSG-E01, MSG-E02, MSG-E03 | MSG-P01, MSG-P02, MSG-P03, MSG-P04, MSG-P05, MSG-P06, MSG-P07, MSG-P08, MSG-P09, MSG-P10, MSG-P16, MSG-P24 | INT-34, INT-40 | A1–A6 / T1–T6 | MSG-W01, MSG-W02, MSG-W03, MSG-W04, MSG-W05, MSG-W16 |
| MSG-F02 Message requests and contact rules | R1 M | BO-6, BO-9 | SR-01, SR-16 | R1–R8 | UJ-05, UJ-22 | MSG-S03, MSG-S04, MSG-S05 | MSG-E04, MSG-E05 | MSG-P02, MSG-P11, MSG-P12, MSG-P13, MSG-P14, MSG-P15, MSG-P16, MSG-P25 | INT-34, INT-35, INT-40 | A1–A7 / T1–T7 | MSG-W08, MSG-W09, MSG-W10, MSG-W16 |
| MSG-F03 Context threads | R1 M | BO-3, BO-2 | SR-03, SR-04, SR-07, SR-12 | R1–R6 | UJ-03, UJ-10, UJ-14 | MSG-S01, MSG-S02, MSG-S06 | MSG-E01, MSG-E02, MSG-E03 | MSG-P01, MSG-P03, MSG-P04, MSG-P05, MSG-P17 | INT-21 | A1–A5 / T1–T5 | MSG-W06, MSG-W07, MSG-W13 |
| MSG-F04 Group conversations | R3 S | BO-6 | SR-02, SR-13 | R1–R4 | UJ-06, UJ-13 | MSG-S02, MSG-S04, MSG-S06 | MSG-E01, MSG-E02 | MSG-P18, MSG-P19, MSG-P20, MSG-P21, MSG-P26 | INT-40 | A1–A3 / T1–T3 | MSG-W14, MSG-W15 |
| MSG-F05 Message safety | R1 M | BO-9 | SR-01, SR-18, SR-16 | R1–R6 | UJ-23, UJ-03 | MSG-S02, MSG-S07 | MSG-E03 | MSG-P22, MSG-P23 | INT-35 | A1–A5 / T1–T5 | MSG-W11, MSG-W12, MSG-W13 |

### COM Communities

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| COM-F01 Community creation and membership | R3 M | BO-6 | SR-13 | R1–R11 | UJ-20, UJ-05 | COM-S01, COM-S02, COM-S03, COM-S09, COM-S10 | COM-E01, COM-E02 | COM-P01, COM-P02, COM-P03, COM-P04, COM-P05, COM-P06, COM-P07, COM-P08, COM-P09, COM-P10, COM-P11, COM-P36, COM-P41, COM-P42 | INT-38, INT-40, INT-41 | A1–A13 / T1–T13 | COM-W01, COM-W02, COM-W03, COM-W04, COM-W20 |
| COM-F02 Discussion spaces | R3 M | BO-6 | SR-13, SR-02 | R1–R5 | UJ-20, UJ-26 | COM-S03, COM-S04, COM-S05, COM-S06, COM-S09 | COM-E03, COM-E04, COM-E05 | COM-P12, COM-P13, COM-P14, COM-P15, COM-P16, COM-P17, COM-P18, COM-P19, COM-P20, COM-P21, COM-P22 | INT-40, INT-41 | A1–A4 / T1–T4 | COM-W05, COM-W06, COM-W07 |
| COM-F03 Questions and accepted answers | R3 M | BO-1, BO-4, BO-6 | SR-02, SR-13 | R1–R6 | UJ-20, UJ-06 | COM-S04, COM-S05, COM-S06 | COM-E02, COM-E04, COM-E05, COM-E06 | COM-P16, COM-P20, COM-P23, COM-P24, COM-P25, COM-P26, COM-P36 | INT-44 | A1–A5 / T1–T5 | COM-W08, COM-W09, COM-W10 |
| COM-F04 Knowledge library | R3 S | BO-4, BO-6 | SR-13 | R1–R3 | UJ-20, UJ-26 | COM-S07 | COM-E07 | COM-P27, COM-P28, COM-P29 | INT-35, INT-41 | A1–A3 / T1–T3 | COM-W11, COM-W12 |
| COM-F05 Community moderation | R3 M | BO-6, BO-9 | SR-13, SR-18 | R1–R7 | UJ-20, UJ-23 | COM-S05, COM-S08 | COM-E02, COM-E08 | COM-P30, COM-P31, COM-P32, COM-P33, COM-P37, COM-P39 | INT-35 | A1–A5 / T1–T5 | COM-W13, COM-W14, COM-W15 |
| COM-F06 Alumni communities | R4 S | BO-5, BO-6 | SR-09, SR-01 | R1–R4 | UJ-17, UJ-05 | COM-S09, COM-S10 | COM-E01, COM-E02 | COM-P34, COM-P35, COM-P36 | INT-40 | A1–A4 / T1–T4 | COM-W16, COM-W17 |
| COM-F07 Paid memberships | R5 C | BO-7, BO-8 | SR-13, SR-14 | R1–R5 | UJ-20, UJ-07 | COM-S09, COM-S11 | COM-E01, COM-E02 | COM-P38, COM-P40 | INT-39, INT-57 | A1–A3 / T1–T3 | COM-W18, COM-W19 |

### EVT Events and competitions

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EVT-F01 Event creation and pages | R3 M | BO-6, BO-5 | SR-13, SR-09 | R1–R8 | UJ-21 | EVT-S01, EVT-S02, EVT-S05, EVT-S06 | EVT-E01, EVT-E02 | EVT-P01, EVT-P02, EVT-P03, EVT-P04, EVT-P05, EVT-P06, EVT-P07, EVT-P08, EVT-P09, EVT-P50, EVT-P52, EVT-P62 | INT-40, INT-41, INT-50 | A1–A9 / T1–T9 | EVT-W01, EVT-W02, EVT-W03 |
| EVT-F02 Registration and ticketing | R3 M | BO-8, BO-6 | SR-13, SR-17 | R1–R11 | UJ-21, UJ-02 | EVT-S02, EVT-S03, EVT-S04, EVT-S05, EVT-S06 | EVT-E03, EVT-E04, EVT-E12 | EVT-P10, EVT-P11, EVT-P12, EVT-P13, EVT-P14, EVT-P15, EVT-P16, EVT-P54, EVT-P60, EVT-P61, EVT-P63, EVT-P64, EVT-P65 | INT-30, INT-40, INT-50 | A1–A13 / T1–T13 | EVT-W04, EVT-W05, EVT-W06, EVT-W07, EVT-W21, EVT-W22 |
| EVT-F03 Attendance and participation record | R3 M | BO-1, BO-5 | SR-01, SR-13 | R1–R5 | UJ-21, UJ-02 | EVT-S04, EVT-S06, EVT-S07 | EVT-E05 | EVT-P17, EVT-P18, EVT-P19, EVT-P20, EVT-P21, EVT-P58, EVT-P59 | INT-33 | A1–A4 / T1–T4 | EVT-W08, EVT-W09, EVT-W10 |
| EVT-F04 Webinars and workshops | R3 S | BO-4, BO-6 | SR-02, SR-13 | R1–R5 | UJ-21, UJ-26 | EVT-S08 | EVT-E02, EVT-E05 | EVT-P22, EVT-P23, EVT-P24, EVT-P56 | INT-40 | A1–A4 / T1–T4 | EVT-W11, EVT-W12 |
| EVT-F05 Hackathons | R3 S | BO-1, BO-2 | SR-02, SR-13 | R1–R9 | UJ-06, UJ-21 | EVT-S05, EVT-S09, EVT-S10, EVT-S11, EVT-S13, EVT-S04, EVT-S06 | EVT-E06, EVT-E07, EVT-E08, EVT-E13, EVT-E14 | EVT-P25, EVT-P26, EVT-P27, EVT-P28, EVT-P29, EVT-P30, EVT-P31, EVT-P32, EVT-P33, EVT-P34, EVT-P35, EVT-P36, EVT-P37, EVT-P51, EVT-P57, EVT-P66, EVT-P67, EVT-P68 | INT-33 | A1–A8 / T1–T8 | EVT-W13, EVT-W14, EVT-W15, EVT-W23 |
| EVT-F06 Coding competitions | R3 S | BO-1, BO-2 | SR-02, SR-09 | R1–R6 | UJ-06, UJ-21 | EVT-S05, EVT-S11, EVT-S12, EVT-S13 | EVT-E07 | EVT-P34, EVT-P35, EVT-P36, EVT-P37, EVT-P38, EVT-P39, EVT-P40, EVT-P51, EVT-P53, EVT-P57 | INT-11, INT-33 | A1–A5 / T1–T5 | EVT-W16, EVT-W17 |
| EVT-F07 Career fairs | R4 S | BO-2, BO-3, BO-5 | SR-08, SR-04, SR-09 | R1–R5 | UJ-02, UJ-17 | EVT-S14, EVT-S15 | EVT-E10, EVT-E11 | EVT-P43, EVT-P44, EVT-P45, EVT-P46, EVT-P47, EVT-P48, EVT-P49 | INT-40 | A1–A4 / T1–T4 | EVT-W19, EVT-W20 |
| EVT-F08 Leaderboards and recognition | R3 S | BO-1, BO-6 | SR-01, SR-02 | R1–R4 | UJ-06 | EVT-S05, EVT-S13 | EVT-E09 | EVT-P41, EVT-P42, EVT-P55 | INT-33 | A1–A3 / T1–T3 | EVT-W18, EVT-W21 |

### JOB Job marketplace

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| JOB-F01 Job publishing | R1 M | BO-3, BO-9 | SR-04, SR-18 | R1–R10 | UJ-14, UJ-15, UJ-16, UJ-23 | JOB-S12, JOB-S13, JOB-S14, JOB-S17 | JOB-E01, JOB-E02, REC-E01 | JOB-P01, JOB-P02, JOB-P03, JOB-P04, JOB-P05, JOB-P06, JOB-P07, JOB-P08, JOB-P09, JOB-P10, JOB-P11, JOB-P51 | INT-35, INT-39, INT-40, INT-41, INT-43 | A1–A7 / T1–T7 | JOB-W01, JOB-W02, JOB-W03, JOB-W04, JOB-W05, JOB-W06 |
| JOB-F02 Job search and filters | R1 M | BO-2 | SR-03 | R1–R7 | UJ-02, UJ-03, UJ-04, UJ-27 | JOB-S01 | JOB-E01, JOB-E02, JOB-E10 | JOB-P12 | INT-41, INT-43 | A1–A6 / T1–T6 | JOB-W07, JOB-W08, JOB-W09, JOB-W10 |
| JOB-F03 Job page and explained fit | R1 M | BO-1, BO-2 | SR-03 | R1–R7 | UJ-02, UJ-03, UJ-04, UJ-06 | JOB-S02 | JOB-E01, JOB-E02 | JOB-P13, JOB-P14 | INT-15, INT-41 | A1–A5 / T1–T5 | JOB-W11, JOB-W12, JOB-W13 |
| JOB-F04 Saved jobs and alerts | R1 S | BO-2 | SR-03 | R1–R5 | UJ-03, UJ-04, UJ-05 | JOB-S01, JOB-S03 | JOB-E03, JOB-E04 | JOB-P15, JOB-P16, JOB-P17, JOB-P18, JOB-P19, JOB-P20, JOB-P21 | INT-17, INT-37, INT-40 | A1–A4 / T1–T4 | JOB-W14, JOB-W15, JOB-W16 |
| JOB-F05 Application | R1 M | BO-1, BO-2, BO-9 | SR-01, SR-03 | R1–R12 | UJ-02, UJ-03, UJ-04, UJ-27 | JOB-S04, JOB-S06 | JOB-E05, JOB-E06 | JOB-P22, JOB-P25, JOB-P26, JOB-P27, JOB-P29, JOB-P55 | INT-19, INT-37 | A1–A11 / T1–T11 | JOB-W17, JOB-W18, JOB-W19, JOB-W20 |
| JOB-F06 Application tracking | R1 M | BO-2, BO-9 | SR-01, SR-03 | R1–R12 | UJ-02, UJ-03, UJ-25 | JOB-S05, JOB-S06 | JOB-E05, JOB-E06 | JOB-P23, JOB-P24, JOB-P28, JOB-P52, JOB-P53 | INT-20, INT-36, INT-40 | A1–A10 / T1–T10 | JOB-W21, JOB-W22, JOB-W23 |
| JOB-F07 Job recommendations | R2 S | BO-2 | SR-03 | R1–R5 | UJ-03, UJ-04, UJ-05 | JOB-S07 | JOB-E01, PLT-E06 | JOB-P30, JOB-P31 | INT-17, INT-37, INT-41 | A1–A3 / T1–T3 | JOB-W24, JOB-W25 |
| JOB-F08 Employer reviews | R4 S | BO-2, BO-9 | SR-03, SR-18 | R1–R6 | UJ-05, UJ-23 | JOB-S08, JOB-S09 | JOB-E07 | JOB-P32, JOB-P33, JOB-P34, JOB-P35, JOB-P36, JOB-P56 | INT-35 | A1–A6 / T1–T6 | JOB-W29, JOB-W30, JOB-W31 |
| JOB-F09 Pay insight | R4 S | BO-2, BO-3 | SR-03, SR-04 | R1–R4 | UJ-04, UJ-05, UJ-15 | JOB-S10 | JOB-E02, JOB-E08 | JOB-P37, JOB-P38, JOB-P39 | INT-37, INT-43 | A1–A4 / T1–T4 | JOB-W32, JOB-W33 |
| JOB-F10 Job promotion | R2 S | BO-8 | SR-04 | R1–R6 | UJ-14 | JOB-S01, JOB-S15 | JOB-E10 | JOB-P40, JOB-P41, JOB-P42 | INT-39, INT-56 | A1–A5 / T1–T5 | JOB-W26, JOB-W27, JOB-W28 |
| JOB-F11 Referrals | R4 S | BO-2, BO-6 | SR-03, SR-04 | R1–R6 | UJ-04, UJ-05, UJ-15 | JOB-S02, JOB-S11, REC-S17 | JOB-E09, JOB-E12 | JOB-P43, JOB-P44, JOB-P45, JOB-P49, JOB-P54 | INT-19, INT-35, INT-40 | A1–A4 / T1–T4 | JOB-W34, JOB-W35 |
| JOB-F12 External job distribution and import | R4 S | BO-3, BO-10 | SR-04, SR-21 | R1–R5 | UJ-15 | JOB-S14, JOB-S16 | JOB-E11 | JOB-P46, JOB-P47, JOB-P48, JOB-P50 | INT-53 | A1–A5 / T1–T5 | JOB-W36, JOB-W37, JOB-W38 |

### REC Recruitment

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| REC-F01 Requisitions and approval | R4 S | BO-3 | SR-05 | R1–R6 | UJ-15 | REC-S02 | REC-E01, REC-E02 | REC-P01, REC-P02, REC-P03, REC-P04, REC-P05, REC-P06, REC-P07, REC-P69 | INT-38, INT-40 | A1–A6 / T1–T6 | REC-W31, REC-W32 |
| REC-F02 Hiring pipeline | R1 M | BO-3 | SR-04, SR-05 | R1–R10 | UJ-14, UJ-15, UJ-16 | REC-S01, REC-S03, REC-S04, REC-S20 | REC-E01, REC-E02, REC-E03, REC-E04, REC-E05, REC-E14 | REC-P08, REC-P09, REC-P10, REC-P11, REC-P12, REC-P13, REC-P61, REC-P67 | INT-19, INT-20, INT-24, INT-37 | A1–A8 / T1–T8 | REC-W01, REC-W02, REC-W03, REC-W04, REC-W05, REC-W06 |
| REC-F03 Screening | R1 M | BO-3, BO-9 | SR-04 | R1–R5 | UJ-14, UJ-15 | JOB-S13, REC-S03, REC-S04, REC-S05 | JOB-E02, JOB-E06, REC-E04 | REC-P08, REC-P14 | INT-19, INT-42 | A1–A4 / T1–T4 | REC-W07, REC-W08 |
| REC-F04 Candidate assessment | R2 M | BO-1, BO-3 | SR-04, SR-05 | R1–R6 | UJ-03, UJ-06, UJ-15 | REC-S04, REC-S06 | REC-E04, ASM-E05 | REC-P15, REC-P16, REC-P17, REC-P70 | INT-09 | A1–A5 / T1–T5 | REC-W22, REC-W23 |
| REC-F05 Interview scheduling | R1 M | BO-3 | SR-03, SR-04 | R1–R7 | UJ-03, UJ-14, UJ-15 | JOB-S06, REC-S07, REC-S08, REC-S09 | REC-E06, REC-E15 | REC-P17, REC-P18, REC-P19, REC-P20, REC-P21, REC-P22, REC-P23, REC-P24, REC-P25 | INT-21, INT-50 | A1–A5 / T1–T5 | REC-W09, REC-W10, REC-W11, REC-W12 |
| REC-F06 Scorecards and hiring decision | R1 M | BO-3, BO-9 | SR-05 | R1–R9 | UJ-03, UJ-14, UJ-15 | REC-S09, REC-S10, JOB-S06 | REC-E07, REC-E08 | REC-P26, REC-P27, REC-P28, REC-P29, REC-P30, REC-P73 | INT-20, INT-23 | A1–A8 / T1–T8 | REC-W13, REC-W14, REC-W15 |
| REC-F07 Offers and acceptance | R1 M | BO-2, BO-3 | SR-03, SR-05 | R1–R12 | UJ-02, UJ-03, UJ-14, UJ-15 | REC-S11, REC-S12 | REC-E09 | REC-P31, REC-P32, REC-P33, REC-P34, REC-P35, REC-P36, REC-P37, REC-P38, REC-P71, REC-P72, REC-P77 | INT-20, INT-22, INT-24 | A1–A11 / T1–T11 | REC-W16, REC-W17, REC-W18 |
| REC-F08 Candidate communication | R1 M | BO-2, BO-3 | SR-03, SR-04 | R1–R7 | UJ-03, UJ-14, UJ-16 | REC-S01, REC-S04, REC-S13, REC-S17 | REC-E03, REC-E04, MSG-E03 | REC-P39, REC-P40, REC-P41, REC-P42 | INT-21, INT-40 | A1–A6 / T1–T6 | REC-W19, REC-W20, REC-W21 |
| REC-F09 Candidate search | R2 M | BO-1, BO-3, BO-8 | SR-01, SR-04 | R1–R5 | UJ-05, UJ-06, UJ-15 | REC-S14, REC-S16 | PLT-E04, PRO-E08 | REC-P43 | INT-03, INT-37, INT-39, INT-41, INT-43 | A1–A4 / T1–T4 | REC-W24, REC-W25 |
| REC-F10 Talent pools and outreach | R2 S | BO-3, BO-9 | SR-01, SR-04 | R1–R4 | UJ-05, UJ-15 | REC-S15, REC-S16 | REC-E10, REC-E11, REC-E12 | REC-P44, REC-P45, REC-P46, REC-P47, REC-P48, REC-P49, REC-P50, REC-P51, REC-P68 | INT-37, INT-40 | A1–A4 / T1–T4 | REC-W26, REC-W27 |
| REC-F11 Workflow configuration | R4 S | BO-3 | SR-04 | R1–R3 | UJ-15 | REC-S17 | REC-E03 | REC-P52, REC-P53, REC-P54 | INT-20, INT-39 | A1–A3 / T1–T3 | REC-W33, REC-W34 |
| REC-F12 Recruitment analytics | R2 S | BO-3, BO-9 | SR-05, SR-20 | R1–R4 | UJ-15 | REC-S18, JOB-S06 | REC-E05, REC-E16, PLT-E12 | REC-P55, REC-P56, REC-P57 | INT-37 | A1–A4 / T1–T4 | REC-W28, REC-W29, REC-W30 |
| REC-F13 Agency recruiting | R4 S | BO-3 | SR-01, SR-04 | R1–R5 | UJ-16 | REC-S19, REC-S20, REC-S22 | REC-E13, REC-E14, REC-E17 | REC-P58, REC-P59, REC-P60, REC-P61, REC-P62, REC-P63, REC-P74, REC-P75, REC-P76 | INT-19, INT-38, INT-58 | A1–A7 / T1–T7 | REC-W37, REC-W38, REC-W39 |
| REC-F14 Hire handover | R4 S | BO-3 | SR-04, SR-10 | R1–R4 | UJ-15 | REC-S21 | REC-E09 | REC-P64, REC-P65, REC-P66 | INT-22, INT-46, INT-51 | A1–A3 / T1–T3 | REC-W35, REC-W36 |

### CAM Early careers and campus

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CAM-F01 Internship marketplace | R2 M | BO-2, BO-9 | SR-08, SR-04, SR-18 | R1–R8 | UJ-02, UJ-14 | CAM-S01, CAM-S02, CAM-S03 | CAM-E01, JOB-E01 | CAM-P01, CAM-P02, CAM-P03, CAM-P04, CAM-P76 | INT-19, INT-41 | A1–A6 / T1–T6 | CAM-W01, CAM-W02, CAM-W03, CAM-W04, CAM-W05 |
| CAM-F02 Internship agreement and tracking | R3 M | BO-2, BO-5, BO-9 | SR-08, SR-09, SR-18 | R1–R12 | UJ-02, UJ-14, UJ-17 | CAM-S04, CAM-S05, CAM-S06, CAM-S07, CAM-S08, CAM-S15 | CAM-E02, CAM-E03, CAM-E11 | CAM-P05, CAM-P06, CAM-P07, CAM-P08, CAM-P09, CAM-P10, CAM-P11, CAM-P12, CAM-P13, CAM-P14, CAM-P15, CAM-P19 | INT-35, INT-40 | A1–A9 / T1–T9 | CAM-W06, CAM-W07, CAM-W08, CAM-W09, CAM-W10, CAM-W14, CAM-W26 |
| CAM-F03 Internship completion and evaluation | R3 M | BO-1, BO-2, BO-5 | SR-02, SR-08, SR-09 | R1–R9 | UJ-02, UJ-03, UJ-17 | CAM-S02, CAM-S04, CAM-S09 | CAM-E02, CAM-E04 | CAM-P16, CAM-P17, CAM-P18 | INT-12, INT-26 | A1–A8 / T1–T8 | CAM-W11, CAM-W12, CAM-W13, CAM-W14 |
| CAM-F04 Apprenticeships | R4 S | BO-2, BO-9 | SR-04, SR-08 | R1–R6 | UJ-02, UJ-15 | CAM-S06, CAM-S08, CAM-S10 | CAM-E02, CAM-E05 | CAM-P20, CAM-P21, CAM-P22, CAM-P23 | INT-26 | A1–A5 / T1–T5 | CAM-W27, CAM-W28, CAM-W29 |
| CAM-F05 Campus placement drives | R3 M | BO-3, BO-5 | SR-04, SR-08, SR-09 | R1–R15 | UJ-02, UJ-15, UJ-17 | CAM-S11, CAM-S12, CAM-S13, CAM-S14, CAM-S16, CAM-S17, CAM-S18, CAM-S27 | CAM-E06, CAM-E07, CAM-E08, CAM-E10, CAM-E12, CAM-E13, CAM-E09 | CAM-P24, CAM-P25, CAM-P26, CAM-P27, CAM-P28, CAM-P29, CAM-P34, CAM-P35, CAM-P37, CAM-P38, CAM-P39, CAM-P40, CAM-P41, CAM-P42, CAM-P43, CAM-P48, CAM-P49, CAM-P74, CAM-P77, CAM-P53, CAM-P56 | INT-24, INT-25 | A1–A13 / T1–T13 | CAM-W15, CAM-W16, CAM-W17, CAM-W18, CAM-W19, CAM-W20, CAM-W22, CAM-W23, CAM-W26, CAM-W38 |
| CAM-F06 Student placement workspace | R3 M | BO-2, BO-5 | SR-08 | R1–R9 | UJ-02, UJ-17 | CAM-S15, CAM-S16, CAM-S17, CAM-S18 | CAM-E08, CAM-E10, CAM-E12, CAM-E13 | CAM-P30, CAM-P31, CAM-P32, CAM-P33, CAM-P36, CAM-P44, CAM-P45, CAM-P46, CAM-P47, CAM-P51 | INT-24, INT-25, INT-40 | A1–A7 / T1–T7 | CAM-W18, CAM-W19, CAM-W20, CAM-W21, CAM-W23, CAM-W26 |
| CAM-F07 Employer and campus relations | R4 S | BO-3, BO-5 | SR-04, SR-09 | R1–R5 | UJ-15, UJ-17 | CAM-S19, CAM-S20, CAM-S27 | CAM-E09 | CAM-P52, CAM-P53, CAM-P54, CAM-P55, CAM-P56 | INT-40, INT-50 | A1–A4 / T1–T4 | CAM-W30, CAM-W31 |
| CAM-F08 Placement reporting | R3 S | BO-5, BO-9 | SR-09, SR-20 | R1–R6 | UJ-17 | CAM-S11, CAM-S21 | CAM-E13, CAM-E14 | CAM-P50, CAM-P57, CAM-P58, CAM-P59, CAM-P60, CAM-P75 | INT-24 | A1–A5 / T1–T5 | CAM-W24, CAM-W25, CAM-W26 |
| CAM-F09 Graduate and trainee programmes | R4 C | BO-2, BO-3 | SR-04, SR-08, SR-10 | R1–R4 | UJ-02, UJ-15 | CAM-S04, CAM-S06, CAM-S09, CAM-S22, CAM-S23, CAM-S27 | CAM-E02, CAM-E15 | CAM-P61, CAM-P62, CAM-P63, CAM-P64 | INT-19, INT-26 | A1–A3 / T1–T3 | CAM-W32, CAM-W33 |
| CAM-F10 School explorer | R4 S | BO-4, BO-9 | SR-02, SR-16 | R1–R7 | UJ-01, UJ-22 | CAM-S24, CAM-S25, CAM-S26, CAM-S28 | CAM-E16, CAM-E17 | CAM-P65, CAM-P66, CAM-P67, CAM-P68, CAM-P69, CAM-P70, CAM-P71, CAM-P72, CAM-P73 | INT-43 | A1–A6 / T1–T6 | CAM-W34, CAM-W35, CAM-W36, CAM-W37 |

### FRL Freelance and services

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FRL-F01 Service profile and packages | R5 M | BO-7 | SR-11, SR-12 | R1–R6 | UJ-11, UJ-12 | FRL-S01, FRL-S02, FRL-S03, FRL-S17 | FRL-E01 | FRL-P01, FRL-P02, FRL-P03, FRL-P04, FRL-P05, FRL-P06, FRL-P07 | INT-41, INT-43 | A1–A5 / T1–T5 | FRL-W01, FRL-W02, FRL-W03 |
| FRL-F02 Project briefs | R5 M | BO-7, BO-9 | SR-11, SR-12 | R1–R6 | UJ-11 | FRL-S04, FRL-S05, FRL-S06, FRL-S19 | FRL-E02 | FRL-P08, FRL-P09, FRL-P10, FRL-P11, FRL-P12, FRL-P13, FRL-P14, FRL-P15 | INT-41, INT-42 | A1–A5 / T1–T5 | FRL-W04, FRL-W05, FRL-W06, FRL-W24 |
| FRL-F03 Proposals and selection | R5 M | BO-7 | SR-11, SR-12 | R1–R7 | UJ-11, UJ-12 | FRL-S06, FRL-S07, FRL-S08, FRL-S17 | FRL-E03 | FRL-P16, FRL-P17, FRL-P18, FRL-P19, FRL-P20, FRL-P21, FRL-P22 | INT-40 | A1–A6 / T1–T6 | FRL-W07, FRL-W08, FRL-W24 |
| FRL-F04 Contracts and milestones | R5 M | BO-1, BO-7 | SR-11, SR-12 | R1–R11 | UJ-11, UJ-12 | FRL-S09, FRL-S10, FRL-S11, FRL-S12, FRL-S16, FRL-S19 | FRL-E04, FRL-E05, FRL-E06, FRL-E07 | FRL-P23, FRL-P24, FRL-P25, FRL-P26, FRL-P27, FRL-P28, FRL-P29, FRL-P30, FRL-P31, FRL-P32, FRL-P35, FRL-P36, FRL-P37, FRL-P38 | INT-31, INT-32 | A1–A8 / T1–T8 | FRL-W09, FRL-W10, FRL-W11, FRL-W12, FRL-W13, FRL-W23, FRL-W24 |
| FRL-F05 Protected payment | R5 M | BO-7, BO-8, BO-9 | SR-11, SR-12, SR-17 | R1–R8 | UJ-11, UJ-24 | FRL-S10, FRL-S12, FRL-S13, FRL-S17 | FRL-E05, PAY-E16 | FRL-P33, FRL-P34, FRL-P54 | INT-31, INT-49 | A1–A7 / T1–T7 | FRL-W14, FRL-W15, FRL-W16, FRL-W24 |
| FRL-F06 Work disputes | R5 M | BO-7, BO-9 | SR-11, SR-12, SR-18 | R1–R7 | UJ-11 | FRL-S14, FRL-S15 | FRL-E08 | FRL-P39, FRL-P40, FRL-P41, FRL-P42, FRL-P43, FRL-P44, FRL-P45, FRL-P46, FRL-P47 | INT-31, INT-35 | A1–A7 / T1–T7 | FRL-W17, FRL-W18, FRL-W19, FRL-W24 |
| FRL-F07 Two-way reviews | R5 M | BO-1, BO-7 | SR-11, SR-12 | R1–R5 | UJ-11, UJ-12 | FRL-S02, FRL-S16 | FRL-E09 | FRL-P48, FRL-P49, FRL-P50, FRL-P51 | INT-35, INT-40 | A1–A4 / T1–T4 | FRL-W20, FRL-W23, FRL-W24 |
| FRL-F08 Teams and agencies for services | R5 C | BO-7 | SR-11 | R1–R4 | UJ-11 | FRL-S18 | FRL-E04 | FRL-P52, FRL-P53 | INT-31, INT-32 | A1–A3 / T1–T3 | FRL-W21, FRL-W22 |

### VEN Ventures

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VEN-F01 Venture workspace | R5 M | BO-2, BO-6 | SR-15 | R1–R9 | UJ-13 | VEN-S01, VEN-S02, VEN-S03, VEN-S04 | VEN-E01, VEN-E02, VEN-E03 | VEN-P01, VEN-P02, VEN-P03, VEN-P04, VEN-P05, VEN-P06, VEN-P07, VEN-P08, VEN-P09, VEN-P10, VEN-P11, VEN-P32 | INT-42, INT-45 | A1–A7 / T1–T7 | VEN-W01, VEN-W02, VEN-W03, VEN-W11, VEN-W12 |
| VEN-F02 Co-founder and early-team matching | R5 M | BO-6, BO-9 | SR-15 | R1–R6 | UJ-13 | VEN-S05, VEN-S06 | VEN-E04, VEN-E07 | VEN-P12, VEN-P13, VEN-P14, VEN-P15, VEN-P16, VEN-P17 | INT-34, INT-41 | A1–A5 / T1–T5 | VEN-W04, VEN-W05, VEN-W06, VEN-W11, VEN-W12 |
| VEN-F03 Programmes and incubators | R5 S | BO-6, BO-7 | SR-15 | R1–R6 | UJ-13 | VEN-S01, VEN-S07, VEN-S08 | VEN-E05, VEN-E06 | VEN-P18, VEN-P19, VEN-P20, VEN-P21, VEN-P22, VEN-P23, VEN-P24, VEN-P25, VEN-P26, VEN-P33 | INT-40, INT-45 | A1–A5 / T1–T5 | VEN-W07, VEN-W08, VEN-W09, VEN-W12 |
| VEN-F04 Venture showcase | R5 C | BO-6, BO-9 | SR-15 | R1–R5 | UJ-13 | VEN-S09, VEN-S10 | VEN-E08 | VEN-P27, VEN-P28, VEN-P29, VEN-P30, VEN-P31 | INT-34, INT-35, INT-40 | A1–A4 / T1–T4 | VEN-W10, VEN-W12 |

### PRJ Projects and portfolio

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PRJ-F01 Projects | R1 M | BO-1, BO-2 | SR-01, SR-02, SR-03, SR-14 | R1–R10 | UJ-02, UJ-03, UJ-06, UJ-07, UJ-27 | PRJ-S01, PRJ-S02, PRJ-S03 | PRJ-E01, PRJ-E03 | PRJ-P01, PRJ-P02, PRJ-P03, PRJ-P04, PRJ-P05, PRJ-P06, PRJ-P07, PRJ-P08, PRJ-P09, PRJ-P10, PRJ-P11, PRJ-P55 | INT-06, INT-14, INT-32, INT-35, INT-36, INT-41, INT-43 | A1–A8 / T1–T8 | PRJ-W01, PRJ-W02, PRJ-W03, PRJ-W04, PRJ-W05, PRJ-W06 |
| PRJ-F02 Portfolio site | R2 M | BO-1, BO-2, BO-8 | SR-01, SR-14 | R1–R10 | UJ-07, UJ-11, UJ-27 | PRJ-S01, PRJ-S04, PRJ-S05 | PRJ-E05, PRJ-E09 | PRJ-P12, PRJ-P13, PRJ-P14, PRJ-P15, PRJ-P16, PRJ-P17, PRJ-P18, PRJ-P19, PRJ-P20, PRJ-P21, PRJ-P22, PRJ-P49, PRJ-P53 | INT-03, INT-12, INT-35, INT-39, INT-41 | A1–A8 / T1–T8 | PRJ-W12, PRJ-W13, PRJ-W14, PRJ-W15, PRJ-W25 |
| PRJ-F03 Source and deployment links | R2 S | BO-1 | SR-01, SR-02, SR-04 | R1–R6 | UJ-06 | PRJ-S02, PRJ-S03, PRJ-S06 | PRJ-E04 | PRJ-P23, PRJ-P24, PRJ-P25 | INT-47 | A1–A5 / T1–T5 | PRJ-W16, PRJ-W17, PRJ-W18 |
| PRJ-F04 Contribution confirmation | R1 M | BO-1, BO-9 | SR-01, SR-02, SR-04, SR-18 | R1–R9 | UJ-03, UJ-06, UJ-27 | PRJ-S01, PRJ-S02, PRJ-S03, PRJ-S07 | PRJ-E02 | PRJ-P26, PRJ-P27, PRJ-P28, PRJ-P29, PRJ-P30, PRJ-P31, PRJ-P32, PRJ-P33, PRJ-P34, PRJ-P52 | INT-14, INT-35, INT-36, INT-40 | A1–A8 / T1–T8 | PRJ-W07, PRJ-W08, PRJ-W09, PRJ-W10, PRJ-W11 |
| PRJ-F05 Team projects and milestones | R3 S | BO-1, BO-6 | SR-02, SR-14 | R1–R6 | UJ-06, UJ-07 | PRJ-S08 | PRJ-E06, PRJ-E02 | PRJ-P27, PRJ-P28, PRJ-P35, PRJ-P36, PRJ-P37, PRJ-P50, PRJ-P54 | INT-14, INT-40 | A1–A5 / T1–T5 | PRJ-W19, PRJ-W20 |
| PRJ-F06 Project review and feedback | R3 S | BO-4, BO-6 | SR-02, SR-07 | R1–R5 | UJ-07, UJ-10 | PRJ-S03, PRJ-S09 | PRJ-E07 | PRJ-P38, PRJ-P39, PRJ-P40, PRJ-P41 | INT-35, INT-40 | A1–A4 / T1–T4 | PRJ-W21, PRJ-W22 |
| PRJ-F07 Project opportunities | R4 C | BO-2, BO-6 | SR-02, SR-03 | R1–R5 | UJ-04, UJ-06 | PRJ-S10, PRJ-S11, PRJ-S12 | PRJ-E08, PRJ-E10 | PRJ-P42, PRJ-P43, PRJ-P44, PRJ-P45, PRJ-P46, PRJ-P47, PRJ-P48, PRJ-P51 | INT-35, INT-40, INT-41, INT-47 | A1–A5 / T1–T5 | PRJ-W23, PRJ-W24 |

### CAR Career development

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CAR-F01 Career goals | R1 M | BO-2, BO-4 | SR-01, SR-02, SR-03 | R1–R7 | UJ-01, UJ-02, UJ-03, UJ-04, UJ-26 | CAR-S01, CAR-S02 | CAR-E01 | CAR-P01, CAR-P02, CAR-P03, CAR-P04, CAR-P05 | INT-15, INT-16, INT-17, INT-18, INT-36, INT-43 | A1–A6 / T1–T6 | CAR-W01, CAR-W02, CAR-W03, CAR-W04 |
| CAR-F02 Skill gap view | R2 M | BO-1, BO-2, BO-4 | SR-02, SR-03 | R1–R8 | UJ-02, UJ-03, UJ-04, UJ-05 | CAR-S03 | CAR-E04 | CAR-P03, CAR-P06, CAR-P07 | INT-13, INT-15, INT-16, INT-43 | A1–A6 / T1–T6 | CAR-W05, CAR-W06, CAR-W07 |
| CAR-F03 Career plan | R2 M | BO-2, BO-4 | SR-02, SR-03, SR-07 | R1–R9 | UJ-02, UJ-04, UJ-05, UJ-10, UJ-26 | CAR-S04 | CAR-E02, CAR-E03 | CAR-P08, CAR-P09, CAR-P10, CAR-P11, CAR-P12, CAR-P13, CAR-P14, CAR-P15, CAR-P39, CAR-P40, CAR-P41 | INT-16, INT-17, INT-18, INT-23, INT-40 | A1–A7 / T1–T7 | CAR-W08, CAR-W09, CAR-W10, CAR-W11 |
| CAR-F04 Career path explorer | R3 S | BO-2 | SR-03, SR-08 | R1–R6 | UJ-01, UJ-04, UJ-05 | CAR-S05, CAR-S06, CAR-S13 | CAR-E05 | CAR-P17, CAR-P18, CAR-P43, CAR-P44, CAR-P45, CAR-P46, CAR-P47 | INT-15, INT-37, INT-41, INT-43 | A1–A6 / T1–T6 | CAR-W13, CAR-W14, CAR-W15 |
| CAR-F05 Readiness view | R2 S | BO-2 | SR-03, SR-08 | R1–R4 | UJ-02, UJ-03, UJ-04 | CAR-S07 | CAR-E04, CAR-E01 | CAR-P16, CAR-P03 | INT-15, INT-23 | A1–A5 / T1–T5 | CAR-W12 |
| CAR-F06 Interview preparation | R3 S | BO-2 | SR-03, SR-18 | R1–R6 | UJ-02, UJ-03, UJ-06 | CAR-S08, CAR-S09 | CAR-E09, JOB-E07 | CAR-P19, CAR-P20, CAR-P21, CAR-P22, JOB-P32, JOB-P33, JOB-P34, JOB-P35 | INT-21, INT-23, INT-35, INT-40 | A1–A6 / T1–T6 | CAR-W19, CAR-W20 |
| CAR-F07 Offer comparison | R3 S | BO-2 | SR-01, SR-03 | R1–R6 | UJ-03, UJ-05 | CAR-S10 | CAR-E07 | CAR-P27, CAR-P28, CAR-P29, CAR-P30 | INT-36 | A1–A4 / T1–T4 | CAR-W21, CAR-W22 |
| CAR-F08 Career assistant | R3 S | BO-2, BO-9 | SR-01, SR-03 | R1–R6 | UJ-03, UJ-04, UJ-05 | CAR-S11 | CAR-E10 | CAR-P31, CAR-P32, CAR-P33, CAR-P34, CAR-P35 | INT-37, INT-39, INT-42 | A1–A7 / T1–T7 | CAR-W16, CAR-W17, CAR-W18 |
| CAR-F09 Outcome check-ins | R3 S | BO-2, BO-4, BO-10 | SR-03, SR-20 | R1–R4 | UJ-03, UJ-04, UJ-26 | CAR-S12 | CAR-E06 | CAR-P36, CAR-P37, CAR-P38 | INT-22, INT-23, INT-37, INT-40 | A1–A4 / T1–T4 | CAR-W23 |

### MNT Mentorship and guidance

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MNT-F01 Mentor profile and onboarding | R3 M | BO-7, BO-9 | SR-07, SR-18 | R1–R8 | UJ-09, UJ-12 | MNT-S01, MNT-S02, MNT-S10, MNT-S17 | MNT-E01, MNT-E02 | MNT-P01, MNT-P02, MNT-P03, MNT-P04, MNT-P05, MNT-P06, MNT-P07, MNT-P08, MNT-P09, MNT-P50, MNT-P52 | INT-29, INT-41, INT-43, INT-50, INT-55 | A1–A6 / T1–T6 | MNT-W01, MNT-W02, MNT-W03, MNT-W04 |
| MNT-F02 Mentor discovery | R3 M | BO-2, BO-7 | SR-02, SR-03, SR-07 | R1–R6 | UJ-04, UJ-10 | MNT-S03, MNT-S04 | MNT-E01, MNT-E02 | MNT-P10, MNT-P11, MNT-P12, MNT-P48 | INT-18, INT-41, INT-45 | A1–A4 / T1–T4 | MNT-W05, MNT-W06 |
| MNT-F03 Availability and booking | R3 M | BO-7, BO-8 | SR-03, SR-07 | R1–R12 | UJ-09, UJ-10 | MNT-S02, MNT-S05, MNT-S06, MNT-S07 | MNT-E03, MNT-E10 | MNT-P12, MNT-P13, MNT-P14, MNT-P15, MNT-P16, MNT-P17, MNT-P18, MNT-P19, MNT-P20, MNT-P21, MNT-P56, MNT-P57, MNT-P58 | INT-29, INT-40, INT-50 | A1–A13 / T1–T13 | MNT-W07, MNT-W08, MNT-W09, MNT-W10, MNT-W25 |
| MNT-F04 Sessions and notes | R3 M | BO-2, BO-7 | SR-02, SR-07 | R1–R9 | UJ-09, UJ-10 | MNT-S07, MNT-S08, MNT-S09 | MNT-E04, MNT-E05 | MNT-P22, MNT-P23, MNT-P24, MNT-P25, MNT-P26, MNT-P27, MNT-P28, MNT-P29, MNT-P54, MNT-P59 | INT-29, INT-40, INT-50 | A1–A8 / T1–T8 | MNT-W11, MNT-W12, MNT-W13, MNT-W14 |
| MNT-F05 Mentorship programmes | R4 S | BO-5, BO-8, BO-9 | SR-08, SR-09, SR-10, SR-16 | R1–R6 | UJ-01, UJ-17, UJ-19, UJ-22 | MNT-S08, MNT-S12, MNT-S13, MNT-S14, MNT-S17 | MNT-E06, MNT-E07, MNT-E09 | MNT-P30, MNT-P31, MNT-P32, MNT-P33, MNT-P34, MNT-P35, MNT-P36, MNT-P37, MNT-P38, MNT-P39, MNT-P40, MNT-P53, MNT-P55 | INT-25, INT-37, INT-38, INT-39, INT-40 | A1–A5 / T1–T5 | MNT-W18, MNT-W19, MNT-W20, MNT-W21, MNT-W24 |
| MNT-F06 Group mentoring and office hours | R4 S | BO-6, BO-7 | SR-02, SR-07 | R1–R4 | UJ-09, UJ-10, UJ-12 | MNT-S05, MNT-S08, MNT-S15, MNT-S16 | MNT-E03, MNT-E04 | MNT-P41, MNT-P42, MNT-P43, MNT-P44, MNT-P45, MNT-P46 | INT-29, INT-40, INT-41 | A1–A3 / T1–T3 | MNT-W22, MNT-W23 |
| MNT-F07 Feedback and safeguarding | R3 M | BO-9, BO-6 | SR-07, SR-16, SR-18 | R1–R8 | UJ-09, UJ-10, UJ-22, UJ-23 | MNT-S04, MNT-S07, MNT-S10, MNT-S11, MNT-S17 | MNT-E08, MNT-E01 | MNT-P05, MNT-P47, MNT-P48, MNT-P49, MNT-P50, MNT-P51, MNT-P52 | INT-29, INT-35, INT-40 | A1–A6 / T1–T6 | MNT-W15, MNT-W16, MNT-W17 |

### ORG Organizations and institutions

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ORG-F01 Organization creation | R0 M | BO-3, BO-10 | SR-19, SR-10 | R1–R10 | UJ-13, UJ-14 | ORG-S01, ORG-S02, ORG-S07 | ORG-E01, ORG-E02, ORG-E03 | ORG-P01, ORG-P02, ORG-P03, ORG-P04, ORG-P05, ORG-P06 | INT-38, INT-39 | A1–A9 / T1–T9 | ORG-W01, ORG-W02, ORG-W03, ORG-W04 |
| ORG-F02 Members, invitations and roles | R0 M | BO-9, BO-10 | SR-19, SR-10 | R1–R11 | UJ-14, UJ-15, UJ-25 | ORG-S03, ORG-S04, ORG-S05 | ORG-E03, ORG-E04 | ORG-P07, ORG-P08, ORG-P09, ORG-P10, ORG-P11, ORG-P12, ORG-P13, ORG-P14, ORG-P15, ORG-P16, ORG-P17, ORG-P18, ORG-P19 | INT-38, INT-40, INT-48 | A1–A8 / T1–T8 | ORG-W05, ORG-W06, ORG-W07, ORG-W08 |
| ORG-F03 Units and workspaces | R4 M | BO-3, BO-8 | SR-10, SR-04 | R1–R5 | UJ-15, UJ-16, UJ-19 | ORG-S06 | ORG-E02, ORG-E03 | ORG-P20, ORG-P21, ORG-P22, ORG-P23 | INT-38, INT-48 | A1–A4 / T1–T4 | ORG-W22, ORG-W23, ORG-W24 |
| ORG-F04 Organization settings and policies | R1 M | BO-9, BO-3 | SR-19, SR-10 | R1–R7 | UJ-14, UJ-15 | ORG-S07 | ORG-E05, ORG-E01 | ORG-P24, ORG-P25, ORG-P26, ORG-P27 | INT-37, INT-40 | A1–A5 / T1–T5 | ORG-W09, ORG-W10, ORG-W11 |
| ORG-F05 Organization verification | R1 M | BO-1, BO-9 | SR-03, SR-18, SR-20 | R1–R11 | UJ-03, UJ-14, UJ-17 | ORG-S08, ORG-S09 | ORG-E06, ORG-E01 | ORG-P28, ORG-P29, ORG-P30, ORG-P31, ORG-P32 | INT-35, INT-40, INT-59 | A1–A8 / T1–T8 | ORG-W12, ORG-W13, ORG-W14 |
| ORG-F06 Organization page | R1 M | BO-2, BO-3 | SR-03, SR-04 | R1–R6 | UJ-03, UJ-14 | ORG-S10, ORG-S11, ORG-S05 | ORG-E07, ORG-E03 | ORG-P33, ORG-P34, ORG-P35, ORG-P72 | INT-35, INT-41 | A1–A5 / T1–T5 | ORG-W15, ORG-W16, ORG-W35 |
| ORG-F07 Institution administration | R3 M | BO-5 | SR-09, SR-08, SR-01 | R1–R11 | UJ-02, UJ-17, UJ-25 | ORG-S12, ORG-S13, ORG-S14, ORG-S15 | ORG-E08, ORG-E09, ORG-E10, ORG-E14 | ORG-P36, ORG-P37, ORG-P38, ORG-P39, ORG-P40, ORG-P41, ORG-P42, ORG-P43, ORG-P44, ORG-P45, ORG-P46, ORG-P47, ORG-P48, ORG-P49, ORG-P50, ORG-P51, ORG-P52, ORG-P73 | INT-25, INT-40 | A1–A9 / T1–T9 | ORG-W17, ORG-W18, ORG-W19, ORG-W20, ORG-W21, ORG-W36 |
| ORG-F08 Corporate learning | R4 M | BO-4, BO-8 | SR-10, SR-02, SR-01 | R1–R11 | UJ-19 | ORG-S16, ORG-S17, ORG-S18 | ORG-E11 | ORG-P53, ORG-P54, ORG-P55, ORG-P56, ORG-P57 | INT-27, INT-39 | A1–A10 / T1–T10 | ORG-W25, ORG-W26, ORG-W27 |
| ORG-F09 Workforce directory and skills | R4 S | BO-1, BO-8 | SR-10, SR-01 | R1–R6 | UJ-05, UJ-19 | ORG-S19, ORG-S20, ORG-S14 | ORG-E12, ORG-E14 | ORG-P58, ORG-P59, ORG-P60 | INT-22, INT-37, INT-48 | A1–A4 / T1–T4 | ORG-W28, ORG-W29 |
| ORG-F10 Internal mobility | R4 S | BO-2, BO-8 | SR-10, SR-01 | R1–R7 | UJ-05, UJ-19 | ORG-S21, ORG-S22 | ORG-E13, ORG-E15, ORG-E16 | ORG-P61, ORG-P62, ORG-P63, ORG-P64, ORG-P65, ORG-P66, ORG-P67, ORG-P68, ORG-P69 | INT-46 | A1–A6 / T1–T6 | ORG-W30, ORG-W31, ORG-W32, ORG-W37 |
| ORG-F11 Organization analytics | R4 S | BO-5, BO-8 | SR-10, SR-09 | R1–R6 | UJ-15, UJ-17, UJ-19 | ORG-S23 | ORG-E03, ORG-E11, ORG-E12, PLT-E12 | ORG-P70, ORG-P71 | INT-37 | A1–A5 / T1–T5 | ORG-W33, ORG-W34 |

### PAY Commerce and finance

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PAY-F01 Product and price catalogue | R2 M | BO-8, BO-10 | SR-17 | R1–R8 | UJ-24 | PAY-S01, PAY-S14 | PAY-E01, PAY-E02 | PAY-P01, PAY-P02, PAY-P03, PAY-P04, PAY-P05, PAY-P06, PAY-P07 | INT-39 | A1–A6 / T1–T6 | PAY-W06, PAY-W07 |
| PAY-F02 Checkout and orders | R2 M | BO-8, BO-9 | SR-02, SR-17 | R1–R10 | UJ-04, UJ-08, UJ-10 | PAY-S02, PAY-S03, PAY-S04 | PAY-E04, PAY-E05, PAY-E06, PAY-E21 | PAY-P08, PAY-P09, PAY-P10, PAY-P11, PAY-P12, PAY-P72 | INT-28, INT-29, INT-30, INT-49 | A1–A8 / T1–T8 | PAY-W08, PAY-W09, PAY-W10, PAY-W35 |
| PAY-F03 Discounts, coupons and grants | R2 S | BO-4, BO-8 | SR-02, SR-06, SR-17 | R1–R7 | UJ-08, UJ-18 | PAY-S02, PAY-S12, PAY-S15 | PAY-E03 | PAY-P13, PAY-P14, PAY-P15, PAY-P16, PAY-P17, PAY-P18, PAY-P19, PAY-P20, PAY-P73, PAY-P74 | INT-28 | A1–A6 / T1–T6 | PAY-W11, PAY-W12, PAY-W13, PAY-W35 |
| PAY-F04 Subscriptions and entitlements | R2 M | BO-8 | SR-01, SR-04, SR-17 | R1–R11 | UJ-05, UJ-14 | PAY-S01, PAY-S06, PAY-S07 | PAY-E07, PAY-E08 | PAY-P21, PAY-P22, PAY-P23, PAY-P24, PAY-P25, PAY-P26, PAY-P27, PAY-P28 | INT-39, INT-40, INT-49 | A1–A8 / T1–T8 | PAY-W14, PAY-W15, PAY-W16, PAY-W17 |
| PAY-F05 Organization billing | R4 M | BO-8 | SR-10, SR-09, SR-17 | R1–R9 | UJ-15, UJ-19 | PAY-S07, PAY-S08, PAY-S09, PAY-S19 | PAY-E07, PAY-E08, PAY-E15, PAY-E19 | PAY-P29, PAY-P30, PAY-P31, PAY-P32, PAY-P33, PAY-P34, PAY-P35, PAY-P36, PAY-P75 | INT-27, INT-39, INT-40 | A1–A8 / T1–T8 | PAY-W21, PAY-W22, PAY-W23, PAY-W36 |
| PAY-F06 Seller accounts, commissions and payouts | R2 M | BO-7, BO-8 | SR-06, SR-07, SR-14, SR-17 | R1–R13 | UJ-08, UJ-09, UJ-18, UJ-21 | PAY-S10, PAY-S11, PAY-S17 | PAY-E09, PAY-E10, PAY-E11, PAY-E12, PAY-E18 | PAY-P37, PAY-P38, PAY-P39, PAY-P40, PAY-P41, PAY-P42, PAY-P43, PAY-P44, PAY-P45, PAY-P46, PAY-P47, PAY-P48, PAY-P49 | INT-28, INT-29, INT-30, INT-49, INT-55 | A1–A7 / T1–T7 | PAY-W24, PAY-W25, PAY-W26, PAY-W27 |
| PAY-F07 Held funds and milestone release | R5 M | BO-7, BO-9 | SR-11, SR-12, SR-17 | R1–R7 | UJ-11, UJ-12 | PAY-S13, PAY-S16 | PAY-E16, PAY-E11 | PAY-P50, PAY-P51, PAY-P52 | INT-31, INT-49 | A1–A6 / T1–T6 | PAY-W32, PAY-W33, PAY-W34 |
| PAY-F08 Refunds, disputes and chargebacks | R2 M | BO-9, BO-8 | SR-02, SR-17, SR-20 | R1–R9 | UJ-08, UJ-10, UJ-21, UJ-24 | PAY-S04, PAY-S05, PAY-S16 | PAY-E13, PAY-E14 | PAY-P53, PAY-P54, PAY-P55, PAY-P56, PAY-P57, PAY-P58, PAY-P59 | INT-28, INT-29, INT-30, INT-49 | A1–A7 / T1–T7 | PAY-W28, PAY-W29, PAY-W30, PAY-W31 |
| PAY-F09 Invoices and tax documents | R2 M | BO-9, BO-8 | SR-17, SR-20 | R1–R10 | UJ-08, UJ-24 | PAY-S04, PAY-S08, PAY-S09, PAY-S19, PAY-S20 | PAY-E15, PAY-E18, PAY-E22 | PAY-P60, PAY-P61, PAY-P62, PAY-P63, PAY-P64, PAY-P76, PAY-P77 | INT-40, INT-49 | A1–A10 / T1–T10 | PAY-W18, PAY-W19, PAY-W20, PAY-W36 |
| PAY-F10 Ledger, reconciliation and reporting | R2 M | BO-8, BO-9 | SR-17, SR-20 | R1–R8 | UJ-24 | PAY-S18 | PAY-E11, PAY-E17, PAY-E20, PAY-E21 | PAY-P65, PAY-P66, PAY-P67, PAY-P68, PAY-P69, PAY-P70, PAY-P71, PAY-P72 | INT-49 | A1–A6 / T1–T6 | PAY-W01, PAY-W02, PAY-W03, PAY-W04, PAY-W05 |

### TRS Trust, safety and administration

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TRS-F01 Reporting and blocking | R1 M | BO-9, BO-6 | SR-18, SR-01, SR-16 | R1–R10 | UJ-03, UJ-20, UJ-22, UJ-23 | TRS-S01, TRS-S02 | TRS-E01, TRS-E02, SOC-E03 | TRS-P01, TRS-P02, TRS-P03 | INT-35, INT-40 | A1–A9 / T1–T9 | TRS-W10, TRS-W11, TRS-W12, TRS-W37 |
| TRS-F02 Moderation cases | R1 M | BO-9, BO-6 | SR-18, SR-20 | R1–R13 | UJ-23 | TRS-S03, TRS-S04, TRS-S05, TRS-S07 | TRS-E02, TRS-E03 | TRS-P04, TRS-P07, TRS-P08, TRS-P09, TRS-P10, TRS-P11, TRS-P12, TRS-P13, TRS-P16, TRS-P17 | INT-35, INT-40 | A1–A11 / T1–T11 | TRS-W13, TRS-W14, TRS-W15, TRS-W16, TRS-W35, TRS-W36 |
| TRS-F03 Appeals | R1 M | BO-9 | SR-18, SR-01, SR-20 | R1–R8 | UJ-23 | TRS-S02, TRS-S03, TRS-S06 | TRS-E03, TRS-E04 | TRS-P05, TRS-P06, TRS-P14, TRS-P15 | INT-35, INT-40 | A1–A7 / T1–T7 | TRS-W17, TRS-W18, TRS-W35 |
| TRS-F04 Fraud and abuse detection | R1 M | BO-9, BO-1 | SR-18, SR-03 | R1–R8 | UJ-03, UJ-14, UJ-23 | TRS-S04, TRS-S05, TRS-S08 | TRS-E02, TRS-E05 | TRS-P18, TRS-P19 | INT-35, INT-49, INT-59 | A1–A6 / T1–T6 | TRS-W19, TRS-W20, TRS-W21 |
| TRS-F05 Support desk | R1 M | BO-9, BO-10 | SR-01, SR-19 | R1–R7 | UJ-03, UJ-27 | TRS-S02, TRS-S09, TRS-S10, TRS-S11, TRS-S12, TRS-S13 | TRS-E06, TRS-E07 | TRS-P20, TRS-P21, TRS-P22, TRS-P23, TRS-P24, TRS-P25, TRS-P26, TRS-P27, TRS-P28, TRS-P29 | INT-40 | A1–A6 / T1–T6 | TRS-W22, TRS-W23, TRS-W24 |
| TRS-F06 Staff access and audit log | R0 M | BO-9, BO-10 | SR-19, SR-20 | R1–R9 | UJ-23, UJ-24 | TRS-S14, TRS-S15, TRS-S25 | TRS-E07, TRS-E08, TRS-E14 | TRS-P40, TRS-P41, TRS-P42, TRS-P43, TRS-P44, TRS-P65, TRS-P66 | INT-40, INT-48 | A1–A6 / T1–T6 | TRS-W01, TRS-W02, TRS-W03, TRS-W04, TRS-W05 |
| TRS-F07 Platform configuration | R0 M | BO-10, BO-9 | SR-19, SR-20 | R1–R8 | UJ-23, UJ-24 | TRS-S14, TRS-S16, TRS-S17, TRS-S18 | TRS-E09, TRS-E10, TRS-E11, TRS-E14 | TRS-P45, TRS-P46, TRS-P47, TRS-P48, TRS-P49, TRS-P50, TRS-P51, TRS-P52, TRS-P53, TRS-P54 | INT-43 | A1–A6 / T1–T6 | TRS-W06, TRS-W07, TRS-W08, TRS-W09 |
| TRS-F08 User and organization administration | R1 M | BO-9, BO-10 | SR-19, SR-01, SR-18 | R1–R8 | UJ-23, UJ-26 | TRS-S12, TRS-S19, TRS-S20 | TRS-E03, TRS-E08, TRS-E14, TRS-E15 | TRS-P30, TRS-P31, TRS-P32, TRS-P33, TRS-P34, TRS-P35, TRS-P36, TRS-P37, TRS-P38, TRS-P39 | INT-35, INT-36, INT-38, INT-61 | A1–A7 / T1–T7 | TRS-W25, TRS-W26, TRS-W27 |
| TRS-F09 Platform health and business dashboard | R1 S | BO-10, BO-8 | SR-19 | R1–R4 | UJ-23, UJ-24 | PLT-S29, TRS-S21 | PLT-E12 | TRS-P55 | none | A1–A3 / T1–T3 | TRS-W28, TRS-W29 |
| TRS-F10 Privacy and legal operations | R1 M | BO-9 | SR-20, SR-01 | R1–R9 | UJ-25 | TRS-S22, TRS-S23, TRS-S24 | TRS-E11, TRS-E12, TRS-E13, IDN-E11 | TRS-P56, TRS-P57, TRS-P58, TRS-P59, TRS-P60, TRS-P61, TRS-P62, TRS-P63, TRS-P64 | INT-36, INT-37, INT-60 | A1–A8 / T1–T8 | TRS-W30, TRS-W31, TRS-W32, TRS-W33, TRS-W34, TRS-W38 |

### PLT Platform services

| Feature | Release | Objectives | Stakeholder requirements | Requirements | Journeys | Screens | Entities | Operations | Integrations | Criteria / tests | Tasks |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PLT-F01 Notifications | R0 M | BO-10, BO-2 | SR-01, SR-03, SR-19 | R1–R14 | UJ-03, UJ-10, UJ-15 | PLT-S01, PLT-S02, PLT-S26, PLT-S27, PLT-S29 | PLT-E01, PLT-E02, PLT-E03, PLT-E24, PLT-E22, PLT-E25 | PLT-P01, PLT-P02, PLT-P03, PLT-P04, PLT-P05, PLT-P06, PLT-P07, PLT-P08, PLT-P09, PLT-P10, PLT-P86, PLT-P87, PLT-P88, PLT-P89 | INT-37, INT-40 | A1–A12 / T1–T12 | PLT-W01, PLT-W02, PLT-W03, PLT-W04, PLT-W05, PLT-W06 |
| PLT-F02 Role-aware home | R1 M | BO-2, BO-3 | SR-03, SR-04 | R1–R7 | UJ-02, UJ-03, UJ-15 | PLT-S03 | PLT-E26 | PLT-P11, PLT-P12 | INT-40 | A1–A6 / T1–T6 | PLT-W11, PLT-W12 |
| PLT-F03 Search | R1 M | BO-2, BO-3 | SR-03, SR-04, SR-01 | R1–R9 | UJ-03, UJ-04, UJ-15, UJ-27 | PLT-S04, PLT-S05, PLT-S28 | PLT-E04, PLT-E05 | PLT-P13, PLT-P14, PLT-P15, PLT-P16, PLT-P17, PLT-P18, PLT-P19, PLT-P20, PLT-P21 | INT-03, INT-41, INT-43 | A1–A8 / T1–T8 | PLT-W13, PLT-W14, PLT-W15, PLT-W16 |
| PLT-F04 Recommendations | R2 S | BO-2, BO-4 | SR-02, SR-03, SR-01 | R1–R6 | UJ-03, UJ-04, UJ-05 | PLT-S03, PLT-S06 | PLT-E06 | PLT-P22, PLT-P23, PLT-P24 | INT-17, INT-18, INT-37 | A1–A5 / T1–T5 | PLT-W32, PLT-W33 |
| PLT-F05 Command menu and quick actions | R2 S | BO-10, BO-3 | SR-04, SR-01 | R1–R6 | UJ-15, UJ-16 | PLT-S07 | none | PLT-P25 | INT-38 | A1–A4 / T1–T4 | PLT-W17, PLT-W18 |
| PLT-F06 Files and media | R0 M | BO-9, BO-10 | SR-01, SR-02, SR-06, SR-19 | R1–R10 | UJ-03, UJ-07, UJ-08 | PLT-S08, PLT-S09 | PLT-E07, PLT-E08 | PLT-P26, PLT-P27, PLT-P28, PLT-P29, PLT-P30, PLT-P31, PLT-P32 | none | A1–A9 / T1–T9 | PLT-W07, PLT-W08, PLT-W09, PLT-W10 |
| PLT-F07 AI service | R2 M | BO-10, BO-9 | SR-01, SR-19 | R1–R10 | UJ-03, UJ-05, UJ-15 | PLT-S10, PLT-S11, PLT-S12 | PLT-E09, PLT-E10 | PLT-P33, PLT-P34, PLT-P35, PLT-P36, PLT-P37, PLT-P38, PLT-P39, PLT-P40 | INT-37, INT-42 | A1–A7 / T1–T7 | PLT-W34, PLT-W35, PLT-W36 |
| PLT-F08 Offline and low-bandwidth use | R2 S | BO-4, BO-2 | SR-02, SR-03 | R1–R5 | UJ-01, UJ-03, UJ-27 | PLT-S13, PLT-S22 | PLT-E23, PLT-E24 | PLT-P41, PLT-P42, PLT-P43, PLT-P44 | none | A1–A4 / T1–T4 | PLT-W37, PLT-W38, PLT-W39 |
| PLT-F09 Analytics | R1 M | BO-10, BO-8 | SR-19, SR-01 | R1–R7 | UJ-03, UJ-17, UJ-19 | PLT-S14 | PLT-E11, PLT-E12 | PLT-P45, PLT-P46, PLT-P47, PLT-P48 | INT-37 | A1–A5 / T1–T5 | PLT-W21, PLT-W22, PLT-W23 |
| PLT-F10 Connections and developer platform | R4 M | BO-10, BO-8 | SR-21, SR-01, SR-10 | R1–R8 | UJ-06, UJ-15, UJ-16 | PLT-S15, PLT-S16, PLT-S17, PLT-S18 | PLT-E13, PLT-E14, PLT-E15, PLT-E16 | PLT-P49, PLT-P50, PLT-P51, PLT-P52, PLT-P53, PLT-P54, PLT-P55, PLT-P56, PLT-P57, PLT-P58, PLT-P59, PLT-P60, PLT-P61, PLT-P62, PLT-P63, PLT-P64, PLT-P65 | INT-47, INT-51, INT-53, INT-54 | A1–A6 / T1–T6 | PLT-W40, PLT-W41, PLT-W42, PLT-W43 |
| PLT-F11 Calendar, scheduling and live rooms | R1 M | BO-3, BO-7 | SR-04, SR-07, SR-03 | R1–R9 | UJ-03, UJ-09, UJ-10, UJ-15, UJ-21 | PLT-S15, PLT-S19, PLT-S20, PLT-S21 | PLT-E13, PLT-E17, PLT-E18, PLT-E19 | PLT-P66, PLT-P67, PLT-P68, PLT-P69, PLT-P70, PLT-P71, PLT-P72, PLT-P73 | INT-21, INT-50 | A1–A6 / T1–T6 | PLT-W24, PLT-W25, PLT-W26, PLT-W27, PLT-W28 |
| PLT-F12 Localization | R1 M | BO-2, BO-10 | SR-01, SR-03, SR-19 | R1–R7 | UJ-02, UJ-03, UJ-27 | PLT-S22, PLT-S23 | PLT-E20 | PLT-P74, PLT-P75, PLT-P76, PLT-P77 | INT-43 | A1–A5 / T1–T5 | PLT-W29, PLT-W30, PLT-W31 |
| PLT-F13 Help and guidance | R1 S | BO-10 | SR-01, SR-19 | R1–R4 | UJ-03, UJ-14, UJ-27 | PLT-S24, PLT-S25, TRS-S09 | PLT-E21 | PLT-P78, PLT-P79, PLT-P80, PLT-P81, PLT-P82 | INT-41, INT-42 | A1–A3 / T1–T3 | PLT-W19, PLT-W20 |
| PLT-F14 Mobile apps | R4 S | BO-2, BO-4 | SR-02, SR-03 | R1–R5 | UJ-01, UJ-03, UJ-05 | PLT-S26 | PLT-E23, PLT-E24 | PLT-P83, PLT-P84, PLT-P85 | INT-40 | A1–A4 / T1–T4 | PLT-W44, PLT-W45 |

## 6. Keeping it true

1. A change to a feature changes its row in the same piece of work.
2. An automated check reports: a feature without a row; an ID in a row that no document defines; a journey, screen, entity, operation, integration or task that no row names; a criterion without a test.
3. A feature that loses its last objective is removed from the catalogue, or its objective is written down.
4. Results of tests are never recorded here. They belong to the release record of the build that was tested.

## 7. Production-readiness sources

Where each item of the owner's brief of 2026-12-25 is specified. "CF" means a part waits for a decision. Specified is not built.

Priority is a proposal for the owner: **Critical** must hold before any real person's data is handled; **High** before the first public release that uses it; **Medium** when the feature it serves arrives. The first release of a single target or control is in its own row (NFR, CTL).

| Source items | Specified in | Priority (proposed) | Applies to |
| --- | --- | --- | --- |
| Caching, browser caching, CDN, Redis suitability | System architecture §11, DEC-10; API specification §3 | High | All domains; learning progress stays personal |
| Search debounce, virtual scrolling, duplicate requests, parallel requests | NFR-PERF-17, NFR-PERF-18, NFR-PERF-22; API specification §8 | Medium | Search, lists, dashboards |
| Lazy images, WebP, Brotli, code splitting | NFR-PERF-19, NFR-PERF-20, NFR-PERF-12; system architecture §6, §12 | High | Every page; course and profile media |
| Pagination, N+1, indexes, pooling | API specification §5; data architecture §6 to §8; NFR-PERF-21 | High | Every list and detail view |
| Skeletons, optimistic UI, layout shift, transitions, scroll position | PAT-30, PAT-29, PAT-31; NFR-PERF-05 | Medium | Every screen |
| Responsive, empty states, dark mode, toasts, form errors, undo, retry, button feedback | UX specification §11; PAT-09; design system §2.2, §3, §5 (CMP-22); screen specifications §3, §4 | High; dark mode Medium | Every screen |
| Design tokens, contrast, keyboard, reduced motion | Design system §2; accessibility specification | High | Every screen and e-mail |
| Password hashing, secrets, roles, injection, rate limits, cookies | CTL-01, CTL-66, CTL-63, CTL-28, CTL-11, CTL-17, CTL-06; access control | Critical | Identity; every operation |
| Two-factor, row-level security, webhooks, dependencies | CTL-02, CTL-21, CTL-22, CTL-19, CTL-72, CTL-51, CTL-70; engineering standards §10 | Critical | Identity, organizations, payments |
| CSRF, content security policy, validation, refresh tokens, reset links, HTTPS | CTL-10, CTL-13, CTL-64, CTL-11, CTL-12, CTL-18, CTL-65, CTL-73; IDN-F04; security §8.1, §8.2; CF-25 | Critical | Web, API, partner clients |
| Secure file upload | Security §8.5; CTL-15, CTL-16, CTL-67, CTL-68, CTL-69; THR-11, THR-49 to THR-54; PLT-F06; CF-27 to CF-29 | Critical | Profiles, projects, courses, assignments, messages, evidence |
| Scaling, stateless servers, load balancing, autoscaling, replicas, partitioning, object storage | System architecture §12, §22, §23; data architecture §4, §7; NFR-SCAL-02, NFR-SCAL-07 | Stateless High; the rest Medium, when measurement asks | Platform |
| Job queues, circuit breakers, idempotency, backoff, backpressure, dead letters | System architecture §10, §23; engineering standards §4; NFR-REL-02 | Critical for money and enrolment; otherwise High | Payments, notices, media, reports |
| Backups, restore, recovery targets | Deployment and operations §10, §11; NFR-REC-01 to NFR-REC-06; CTL-60 | Critical | All stored data |
| Logging, tracing (OpenTelemetry), latency percentiles, error tracking, health, uptime alerts | Observability and reliability §2 to §9; DEC-23 | High | Every service and worker |
| Time limits, graceful stop, error boundaries | System architecture §6, §23; engineering standards §4; test strategy §5 | High | Web, API, workers |
| Integration and load tests | Test strategy §2; observability and reliability §8 | High | Core journeys; simultaneous lessons and tests |
| Feature flags, staging first, rollback, versioned migrations | Deployment and operations §4 to §8 | High; migrations Critical | Delivery |
| Interactions 1 to 11 | Design system §2.9, MI-01 to MI-11; CF-21 | Medium | Screens that use each pattern |
| TalentSphere-specific cross-domain engineering and verification | System Architecture §26; Test Strategy TSP-01 to TSP-07; related INT, CTL and NFR owners named in those rows | High | Platform, all domains |

### Launch checklist

The 35 items as the source video lists them. All are Critical before a public launch except where the feature they guard does not exist yet; then they are due with that feature.

| No. | Item | Specified in |
| --- | --- | --- |
| 1 | Privacy policy | Security §8.15, §12 |
| 2 | Terms of service | Security §12; TRS-F07 |
| 3 | Cookie banner | Security §8.15; CTL-71; CF-19 |
| 4 | Unsubscribe option | PLT-F01; launch list; CF-30 |
| 5 | Data retention limits | Security §8.16; CF-20 |
| 6 | Colour contrast | AX-09; design system §2 |
| 7 | No fake countdown timers | UX specification §10 |
| 8 | Alternative text | Accessibility specification |
| 9 | Keyboard navigation | AX-04 |
| 10 | Logo permissions | GEN-B55 |
| 11 | Image, font and code licences | CTL-51; launch list |
| 12 | Data access and deletion | Security §8.15; CTL-57 |
| 13 | No dark patterns | UX specification §10; launch list |
| 14 | Labels on AI-generated content | GEN-B53 |
| 15 | Agreement to privacy policy and terms, both linked | Security §12; information architecture §2; CF-18 |
| 16 | Refund policy | PAY-B02; security §12 |
| 17 | Easy cancellation | PAY-B15 |
| 18 | Only necessary data | Security §8.15; GEN-B06 |
| 19 | No fake reviews | GEN-B56; launch list |
| 20 | No unsupported claims | GEN-B56 |
| 21 | Parental consent | Security §8.14; GEN-B07 |
| 22 | Records of terms acceptance | Security §8.15; CF-18 |
| 23 | Open-source licences | CTL-51; launch list |
| 24 | Separate marketing consent | Security §8.15; GEN-B54; CF-31 |
| 25 | No false SOC 2 claim | GEN-B56 |
| 26 | Copyright agent registration (DMCA) | Security §8.6, §12; launch list |
| 27 | No unauthorized AI training | GEN-B57; CF-31 |
| 28 | Disclosure of automatic renewal | PAY-B25 |
| 29 | Audit of SDKs and tracking | CTL-71 |
| 30 | Data processing agreements | Security §9.3, §12 |
| 31 | Trackers wait for consent | CTL-71; security §8.15 |
| 32 | Subprocessor list | Security §9.3, §12 |
| 33 | Realistic uptime commitment | GEN-B58 |
| 34 | No hidden fees | GEN-B40; launch list |
| 35 | Business contact details | Security §12; launch list |

The closing advice of the source, a review by a qualified lawyer before launch, is the first line of the [launch list](../04-engineering/DEPLOYMENT_AND_OPERATIONS.md#before-any-public-launch).

## 8. UX user-flow and screen traceability

The feature matrix in §5 remains the authoritative source for objective → stakeholder requirement → feature → FRD requirement → journey → screen → entity/operation → integration → acceptance criterion/test → task relationships. The UX flow companion adds diagram links without duplicating those definitions:

- [Flow Traceability Matrix](../03-experience/FLOW_TRACEABILITY_MATRIX.md) crosswalks all 214 feature IDs to the canonical screen IDs and their individual screen-flow companion.
- The same matrix crosswalks the 27 narrative journeys through their feature IDs to associated screen IDs and journey diagrams.
- It indexes all 13 BRD cross-role business processes and their process-flow diagrams.
- [Screen Inventory](../03-experience/SCREEN_INVENTORY.md) remains the generated screen and feature-to-screen register; the nine canonical screen files own the screen specifications.
- [Flow Coverage Register](../03-experience/FLOW_COVERAGE_REGISTER.md) records draft, validated, render-checked and approved counts separately.

**Traceability caveat:** A mapping edge is not proof of implementation, test execution, role permission or release approval. Screen audience labels are not grants. Each screen flow remains DRAFT until its interaction contracts, permission gates, state transitions, business-rule IDs, navigation branches and rendering pass the quality gates in the flow coverage register.

## 9. Traceability and coverage framework (proposed)

Merged from `TRACEABILITY_AND_COVERAGE_FRAMEWORK.md` on 2026-12-29; the status lines below apply to this section only.

**Document ID:** DOC-TRACE-002  
**Status:** PROPOSED — cross-artifact contract and audit method  
**Owner:** Product Operations / Requirements Architecture  
**Related:** the matrix above in this file, [journey architecture](../01-product/ECOSYSTEM_JOURNEY_ARCHITECTURE.md)

### 9.1 Purpose

Establish a traceability method that links users and outcomes to implementation-independent product requirements and their verification. This section does not replace existing canonical feature matrices or declare coverage counts. It defines the additional relationships needed to make the greenfield blueprint auditable.

### 9.2 Required traceability chain

The mandatory goal-to-verification path is:

`Business objective (BO) → stakeholder requirement (SR) → product feature/functional requirement (domain-Fxx.Rx / FR) → user type and role (USER/ROLE) → user journey (UJ) → screen (domain-Sxx) → user/system action or operation (explicit action record / domain-Pxx) → business rule (GEN-Bxx or domain-Bxx) and permission → acceptance criterion (domain-Fxx.Ax) → test case (domain-Fxx.Tx / E2E / TSP) → release gate`.

A requirement may connect to multiple journeys, screens, rules and tests. A screen may serve multiple journeys. Preserve these explicit edges; do not flatten them into one feature-level claim. Where a requirement is system-only or has no human screen, map it to the initiating system/partner actor, event/operation, operational queue or observable outcome instead of inventing a screen.

For every requirement, the minimum trace record is:

| Field | Required evidence |
| --- | --- |
| Requirement ID and owner | Stable canonical ID, one accountable owner, source and status |
| Business reason | BO and SR IDs, or a documented reason the requirement is operational/legal/security-only |
| Actor and context | USER/ROLE/SYS actor, organization context, permission and scope where relevant |
| Journey | UJ ID and step, or named system/operational flow |
| Interface/action | Screen ID plus action/operation ID; explicit system operation for headless work |
| Policy constraints | Canonical GEN-B/domain-B rule, permission and DEC/SEC/NFR constraints; use none only with a reason |
| Acceptance | One or more observable, testable Given/When/Then acceptance IDs |
| Verification | Test ID(s), test level, positive/negative/failure-path coverage and release gate |
| Dependencies/status | DATA/INT/EVT references and NOT DISCOVERED / DISCOVERED / SPECIFIED / SYNCHRONIZED / REVIEWED / VERIFIED / BLOCKED / DEFERRED / REJECTED status |

**Completeness rule:** a requirement is not complete for delivery when its acceptance criterion or test reference is missing. A feature row that names a generic test range does not prove every requirement is tested. Each criterion must point to a real test identifier and each test must identify what criterion it verifies. Record unresolved paths as gaps and block the affected release gate where material.

Additional relationships include:
- DEC constrains FR, BR, NFR, capability and release.
- GAP affects one or more USER, ROLE, JOURNEY, SCREEN, ACTION, FR, BR, DATA, INT or TC records.
- SEC constrains permission, data, integration and operational workflows.
- DOC has one owner and authority level, and references other canonical docs.
- Vendor/partner and external standards are sources for INT, DATA, SEC and NFR decisions.

### 9.3 Relationship rules

1. Every business objective has one or more stakeholder requirements or an explicit explanation for why it is not decomposed.
2. Every product requirement has a reason to exist, one accountable owner, a status and acceptance criteria.
3. Every product requirement traces to a business objective and stakeholder requirement, or names its mandatory operational, legal, security or quality source.
4. Every user type has one or more lifecycle journeys.
5. Every role has a scope, permission set, purpose boundary and tests.
6. Every journey step maps to a screen or a named system/actor operation.
7. Every screen maps to at least one journey and has an explicit entry and exit.
8. Every actionable control has a stable action/operation reference and an expected result; do not invent an unregistered ID family.
9. Every functional requirement has acceptance criteria and one or more TC references; each criterion resolves to a real test.
10. Every business rule has one canonical definition and tests at each relevant enforcement boundary. Exact duplicate IDs are errors; identical/similar prose is a human-review candidate, not an auto-merge.
11. Every protected action maps to a permission and negative authorization test.
12. Every data entity has owner, sensitivity, retention, deletion and audit rules.
13. Every integration has contract, data purpose, failure/retry, security and exit behavior.
14. Every notification has event, recipient, channel, preference, privacy and delivery semantics.
15. Every metric has a definition, owner, purpose and allowed use.
16. Every critical/high gap maps to affected artifacts and a closure test.
17. Every release has go/no-go evidence and unresolved risk acceptance.

### 9.4 Coverage status vocabulary

- **NOT DISCOVERED:** no evidence that the artifact has been scoped.
- **DISCOVERED:** inventory entry exists; detail is incomplete.
- **SPECIFIED:** fields and expected behavior are documented.
- **SYNCHRONIZED:** all affected canonical documents agree.
- **REVIEWED:** relevant specialist lens has recorded review.
- **VERIFIED:** acceptance evidence or independent review supports closure.
- **BLOCKED:** needs decision, research, professional approval, vendor input or operating resource.
- **DEFERRED:** explicitly out of current approved release scope with revisit trigger.
- **REJECTED:** documented decision with rationale.

A count of screens, features, journeys or diagrams is not a coverage percentage. Do not report a percentage unless the denominator is explicitly defined, all rows are reconciled and the evidence supports each status.

### 9.5 Matrix templates

#### 9.5.1 Goal-to-requirement-to-test

| BO-ID | SR-ID | Requirement ID | Owner / status | USER/ROLE/SYS | UJ-ID / step | SCR-ID / action | BR-ID / permission | AC-ID | TC-ID / level | Release gate |
|---|---|---|---|---|---|---|---|---|---|---|

#### 9.5.2 Requirement-to-test

| FR-ID | User/role | Journey | Screen/action | BR-ID | Permission | DATA/INT | Acceptance criteria | TC-ID | Status |
|---|---|---|---|---|---|---|---|---|---|

#### 9.5.3 Screen-to-action

| SCR-ID | Journey | Entry | Permission/context | ACTION-ID | Input/data | Success | Failure/recovery | Exit | WCAG/locale | TC-ID |
|---|---|---|---|---|---|---|---|---|---|---|

#### 9.5.4 Integration-to-operation

| INT-ID | Owner domain | External system | Data/purpose | Permission/consent | Contract/version | Failure/retry | Monitoring | Exit/data return | TC-ID |
|---|---|---|---|---|---|---|---|---|---|

#### 9.5.5 Gap closure

| GAP-ID | Severity | Affected IDs | Root cause | Decision | Canonical docs synchronized | Reviewer | Acceptance/test evidence | Status |
|---|---|---|---|---|---|---|---|---|

### 9.6 Baseline reconciliation required

Before the greenfield inventory can be called complete, reconcile:
- Existing UJ-01 through UJ-27 with proposed JRN-001 through JRN-050; avoid duplicates and retain one canonical ID per journey.
- Existing screen IDs with journeys and proposed new screens; do not infer that all future screens are already present.
- Existing feature IDs and new capability IDs; maintain a crosswalk or record retirement.
- Existing business rules and new policy decisions; do not duplicate canonical rule definitions.
- Existing 136 indexed state diagrams and source state machines; validate transitions against each owning feature specification.
- Existing operation/field/action identifiers with the proposed ACTION-ID namespace.
- Notifications, overlays, responsive variants, permission-denied states, and terminal/recovery routes against every approved screen.
- Existing integrations and event contracts with the proposed logical domains.
- Requirement-to-test and release acceptance references.

### 9.7 Automated and human validation

The documentation validator must fail on broken local links/anchors in strict mode, unindexed canonical documents, duplicate identifiers in owned registries, missing feature-to-specification/traceability joins, unknown or cyclic dependencies and malformed core trace rows. It reports, and does not automatically rewrite, exact duplicate business-rule wording, repeated glossary labels and incomplete requirement/acceptance/test structures. Semantic duplicates, contradictory policy, terminology use in context and requirement sufficiency require an accountable human reviewer.

A requirement completeness review checks whether each requirement has an objective/source, actor, journey or system flow, applicable screen/action or headless operation, rule/permission, acceptance criterion, test and release status. It also checks branch coverage for invalid input, unauthorized access, external failure, retry/recovery and terminal outcomes where relevant. A static row-presence check is a screening aid, not evidence that a test passed.

### 9.8 Audit evidence

A final audit records: base and head commit; changed paths; documentation-only file classification; number of inventory rows by status; broken links and anchor check; duplicate/missing ID scan; diagram syntax/render checks; cross-document consistency findings; unowned requirements; untested critical rules; review findings; open/blocked gaps; and owner approval status.

Static text checks do not prove diagram rendering, user comprehension, accessibility conformance, legal compliance, security effectiveness or runtime implementation. Each evidence type must be labelled accurately.

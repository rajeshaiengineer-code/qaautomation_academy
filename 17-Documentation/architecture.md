# Academy Architecture

## Purpose

This document defines the single consistent architecture for the QA Automation Academy. Every module, framework, and document must align with this model.

## High-level system

```mermaid
flowchart TB
  subgraph foundation [Foundation]
    RootREADME[Root_README]
    Docs[17_Documentation]
    Standards[Standards_Naming_Docs]
  end

  subgraph coreTrack [Core_Learner_Path]
    JS[00_JavaScript]
    PW[01_Playwright]
    TC[02_Test_Cases]
    POM[03_POM_JS_TS]
    BDD[04_BDD_JS_TS]
    API[05_API]
    ADV[06_Advanced]
  end

  subgraph supportTrack [Support_Tracks]
    PY[07_Python]
    SQL[08_SQL]
    GIT[09_Git]
    CICD[10_CICD]
    AI[11_AI]
  end

  subgraph capstone [Capstone_and_Reference]
    RTP[12_Projects]
    ASN[13_Assignments]
    INT[14_Interviews]
    CS[15_CheatSheets]
    RES[16_Resources]
  end

  foundation --> JS
  JS --> PW --> TC --> POM --> BDD --> API --> ADV
  foundation --> supportTrack
  ADV --> RTP
  coreTrack --> ASN
  coreTrack --> INT
  coreTrack --> CS
  RES -.-> coreTrack
```

## Design principles

1. **Canonical knowledge home** — Each concept is taught once in its home module; others link to it.
2. **Independent but connected** — A learner can open one module and use it, yet every module points to prerequisites and next steps.
3. **JS primary / TS secondary** — Frameworks ship JavaScript first, TypeScript as a parallel implementation.
4. **Scaffold → content** — Phase 1 builds navigation; later phases fill production content behind review gates.
5. **Educational + industrial** — Docs teach; code is production-shaped.

## Dual-stack framework layout

Used by POM and BDD modules:

```mermaid
flowchart LR
  theory[Concept_Docs_JS_first]
  jsImpl[javascript_implementation]
  tsImpl[typescript_implementation]

  theory --> jsImpl
  jsImpl --> tsImpl
```

```
03-Playwright-POM-Framework/
├── README.md
├── javascript/          # primary runnable framework
└── typescript/          # secondary equivalent for comparison
```

## Canonical knowledge homes

| Concept area | Lives in |
|--------------|----------|
| JS language fundamentals | `00-JavaScript-Mastery` |
| Playwright APIs and day roadmap | `01-Playwright-Mastery` |
| SauceDemo industry test cases | `02-Industry-Test-Cases` |
| POM design and framework code | `03-Playwright-POM-Framework` |
| Cucumber/BDD patterns | `04-BDD-Cucumber-Framework` |
| REST + Playwright API testing | `05-API-Automation` |
| Fixtures, Docker, parallel, a11y | `06-Advanced-Playwright` |
| Python for QA | `07-Python-for-QA` |
| SQL for testers | `08-SQL-for-QA` |
| Git / GitHub Flow | `09-Git-GitHub` |
| Pipelines | `10-CI-CD` |
| AI-assisted QA workflows | `11-AI-for-QA` |
| Domain projects | `12-Real-Time-Projects` |
| Aggregated homework hub | `13-Assignments` |
| Aggregated interview banks | `14-Interview-Preparation` |
| Printable sheets (links OK) | `15-CheatSheets` |
| Practice site catalog | `16-Resources` |
| Standards and maps | `17-Documentation` |

## Learner journey (roles)

```mermaid
flowchart LR
  beginner[Beginner_Manual_QA]
  eng[Automation_Engineer]
  sdet[SDET]
  arch[Automation_Architect]

  beginner --> eng --> sdet --> arch
```

| Role | Suggested modules |
|------|-------------------|
| Beginner / Manual QA | 00 → 01 → 02 → 09 → 16 |
| Automation Engineer | + 03 → 05 → 10 → 13 |
| SDET | + 04 → 06 → 07 → 08 → 14 |
| Architect | + 11 → 12 → full standards in 17 |

## Artifact types

| Type | Location pattern |
|------|------------------|
| Theory / lessons | `NN-Topic-Name.md` or `Day-XX-*.md` |
| Runnable examples | `examples/`, `src/`, or framework `javascript/` |
| Test data | `test-data/` or module `02-Test-Data` |
| Reports (generated) | gitignored under `reports/` |
| Diagrams | Mermaid in Markdown; optional `assets/` placeholders |

## Image placeholders

When a screenshot is needed but not yet captured:

```markdown
![Playwright trace viewer overview](./assets/placeholder-trace-viewer.png)
```

## Related

- [folder-map.md](folder-map.md)
- [phase-plan.md](phase-plan.md)
- [js-first-typescript-second.md](js-first-typescript-second.md)

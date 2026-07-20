# QA Automation Academy

A professional, open-source learning academy that takes you from **absolute beginner** to **industry-ready QA automation** using JavaScript, Playwright, API testing, Python, SQL, Git, CI/CD, and AI-assisted workflows.

**Share this repo (learning curriculum):** https://github.com/rajeshaiengineer-code/qaautomation_academy

**Live demo product (separate repo):** https://github.com/rajeshaiengineer-code/AI-QA-PLATFORM

> These two repositories are intentionally separate: this academy is for learning and code reference; AI-QA-PLATFORM is the live product demo.

> **Current delivery status:** All phases Complete. See [LEARNING-ROADMAP.md](LEARNING-ROADMAP.md) and [17-Documentation/phase-plan.md](17-Documentation/phase-plan.md).

---

## Who this is for

- Absolute beginners and manual testers
- Selenium / Cypress engineers moving to Playwright
- Automation engineers, SDETs, and senior QA
- Automation architects designing frameworks

---

## Language policy

1. **JavaScript is primary** — every concept is taught in JS first (easier transition for beginners and Selenium engineers).
2. **TypeScript is secondary** — provided after JS for comparison and industry adoption (especially POM and BDD frameworks).
3. Details: [17-Documentation/js-first-typescript-second.md](17-Documentation/js-first-typescript-second.md)

---

## Learner journey

```mermaid
flowchart TB
  start[Start_Here]
  js[00_JavaScript_Mastery]
  pw[01_Playwright_Mastery]
  tc[02_Industry_Test_Cases]
  pom[03_POM_Framework_JS_then_TS]
  bdd[04_BDD_Cucumber]
  api[05_API_Automation]
  adv[06_Advanced_Playwright]
  support[Support_Git_SQL_Python_CICD_AI]
  capstone[Projects_Assignments_Interviews]

  start --> js --> pw --> tc --> pom --> bdd
  pw --> api --> adv
  pom --> adv
  js --> support
  adv --> capstone
```

---

## Module map

| # | Module | Status | Content phase |
|---|--------|--------|---------------|
| 00 | [JavaScript Mastery](00-JavaScript-Mastery/README.md) | Complete | Phase 2 |
| 01 | [Playwright Mastery](01-Playwright-Mastery/README.md) | Complete | Phase 3 |
| 02 | [Industry Test Cases](02-Industry-Test-Cases/README.md) | Complete | Phase 4 |
| 03 | [Playwright POM Framework](03-Playwright-POM-Framework/README.md) | Complete | Phase 5 |
| 04 | [BDD Cucumber Framework](04-BDD-Cucumber-Framework/README.md) | Complete | Phase 6 |
| 05 | [API Automation](05-API-Automation/README.md) | Complete | Phase 7 |
| 06 | [Advanced Playwright](06-Advanced-Playwright/README.md) | Complete | Phase 8 |
| 07 | [Python for QA](07-Python-for-QA/README.md) | Complete | Phase 9 |
| 08 | [SQL for QA](08-SQL-for-QA/README.md) | Complete | Phase 10 |
| 09 | [Git & GitHub](09-Git-GitHub/README.md) | Complete | Phase 11 |
| 10 | [CI/CD](10-CI-CD/README.md) | Complete | Phase 12 |
| 11 | [AI for QA](11-AI-for-QA/README.md) | Complete | Phase 13 |
| 12 | [Real-Time Projects](12-Real-Time-Projects/README.md) | Complete | Phase 14 |
| 13 | [Assignments](13-Assignments/README.md) | Complete | Phase 15 |
| 14 | [Interview Preparation](14-Interview-Preparation/README.md) | Complete | Phase 16 |
| 15 | [Cheat Sheets](15-CheatSheets/README.md) | Complete | Phase 17 |
| 16 | [Resources](16-Resources/README.md) | Complete | Phase 18 |
| 17 | [Documentation](17-Documentation/README.md) | Complete | Phase 1 |

---

## How to study

1. Skim [17-Documentation](17-Documentation/README.md) for architecture and standards.
2. Follow [LEARNING-ROADMAP.md](LEARNING-ROADMAP.md) in order for the Core Path.
3. Complete each module’s daily checklist before moving on.
4. Use Assignments, Cheat Sheets, and Interview Prep as reinforcement — not as a substitute for the Core Path.
5. Prefer linking back to earlier modules instead of re-learning the same theory twice.

---

## Architecture and standards

| Doc | Purpose |
|-----|---------|
| [Architecture](17-Documentation/architecture.md) | System design and diagrams |
| [Coding standards](17-Documentation/coding-standards.md) | Clean code, headers, comments |
| [Naming conventions](17-Documentation/naming-conventions.md) | Folders, files, tests, env vars |
| [Documentation standards](17-Documentation/documentation-standards.md) | README and topic templates |
| [Folder map](17-Documentation/folder-map.md) | What each module owns |
| [Phase plan](17-Documentation/phase-plan.md) | Delivery phases and review gates |
| [JS-first policy](17-Documentation/js-first-typescript-second.md) | Language teaching order |

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

---

## License

[MIT](LICENSE)

---

## Master specification

The original build brief is preserved in [` MASTER_PROMPT.md`](MASTER_PROMPT.md).
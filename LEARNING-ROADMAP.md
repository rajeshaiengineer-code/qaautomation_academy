# Learning Roadmap Index

**Status:** All phases Complete — academy ready for end-to-end study  
**Primary stack:** JavaScript first → TypeScript second  
**How to use:** Follow the Core Path in order. Use Support Tracks when you need them. Capstone modules reinforce what you already learned.

---

## Prerequisites graph

```mermaid
flowchart LR
  docs[17-Documentation]
  js[00-JavaScript-Mastery]
  pw[01-Playwright-Mastery]
  tc[02-Industry-Test-Cases]
  pom[03-POM-Framework]
  bdd[04-BDD-Cucumber]
  api[05-API-Automation]
  adv[06-Advanced-Playwright]
  git[09-Git-GitHub]
  cicd[10-CI-CD]
  py[07-Python-for-QA]
  sql[08-SQL-for-QA]
  ai[11-AI-for-QA]
  rtp[12-Real-Time-Projects]

  docs --> js
  js --> pw
  pw --> tc
  tc --> pom
  pom --> bdd
  pw --> api
  pom --> adv
  api --> adv
  git --> cicd
  adv --> rtp
  js -.-> py
  pw -.-> sql
  pom -.-> ai
```

---

## Core path (recommended order)

| Order | Module | Est. time | Prerequisites | Content phase |
|------:|--------|-----------|---------------|---------------|
| 1 | [00-JavaScript-Mastery](00-JavaScript-Mastery/README.md) | 15 days × 4–6 hrs | None (absolute beginner OK) | Phase 2 |
| 2 | [01-Playwright-Mastery](01-Playwright-Mastery/README.md) | 15 days × 4–6 hrs | JavaScript Mastery | Phase 3 |
| 3 | [02-Industry-Test-Cases](02-Industry-Test-Cases/README.md) | 3–5 days | Playwright basics | Phase 4 |
| 4 | [03-Playwright-POM-Framework](03-Playwright-POM-Framework/README.md) | 5–8 days | Test cases + Playwright | Phase 5 |
| 5 | [04-BDD-Cucumber-Framework](04-BDD-Cucumber-Framework/README.md) | 4–6 days | POM Framework (JS) | Phase 6 |
| 6 | [05-API-Automation](05-API-Automation/README.md) | 4–6 days | Playwright + JS async | Phase 7 |
| 7 | [06-Advanced-Playwright](06-Advanced-Playwright/README.md) | 4–6 days | POM + API | Phase 8 |

---

## Support tracks (parallel-friendly)

| Module | Est. time | When to take | Content phase |
|--------|-----------|--------------|---------------|
| [07-Python-for-QA](07-Python-for-QA/README.md) | 15 days | After JS, or in parallel for dual-language SDETs | Phase 9 |
| [08-SQL-for-QA](08-SQL-for-QA/README.md) | 5–7 days | Anytime after basics; best before Real-Time Projects | Phase 10 |
| [09-Git-GitHub](09-Git-GitHub/README.md) | 3–4 days | Early — ideally during JS or Playwright | Phase 11 |
| [10-CI-CD](10-CI-CD/README.md) | 4–5 days | After Git + at least one runnable framework | Phase 12 |
| [11-AI-for-QA](11-AI-for-QA/README.md) | 3–4 days | After you can write tests manually | Phase 13 |

---

## Capstone and reference

| Module | Purpose | Content phase |
|--------|---------|---------------|
| [12-Real-Time-Projects](12-Real-Time-Projects/README.md) | Domain-style automation projects | Phase 14 |
| [13-Assignments](13-Assignments/README.md) | Daily / weekly / monthly practice hub | Phase 15 |
| [14-Interview-Preparation](14-Interview-Preparation/README.md) | Aggregated interview banks (700 items) | Phase 16 |
| [15-CheatSheets](15-CheatSheets/README.md) | Printable quick reference | Phase 17 |
| [16-Resources](16-Resources/README.md) | Practice websites and APIs | Phase 18 |
| [17-Documentation](17-Documentation/README.md) | Architecture, standards, conventions | Phase 1 |

---

## Suggested weekly cadence

| Week focus | Modules |
|------------|---------|
| Foundation | Documentation skim + Git basics + start JavaScript |
| JS deep work | Complete JavaScript 15-day roadmap |
| Playwright deep work | Complete Playwright 15-day roadmap |
| Industry practice | SauceDemo test cases → POM (JS) → optional TS |
| Breadth | BDD + API + Advanced Playwright |
| Career polish | SQL + CI/CD + Interview prep + Real-time project |

---

## Status legend

| Status | Meaning |
|--------|---------|
| Scaffold | Folder + README only (Phase 1) |
| In Progress | Content being written |
| Complete | Production-quality module finished |

Track delivery status in [17-Documentation/phase-plan.md](17-Documentation/phase-plan.md).

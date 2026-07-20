# Folder Map

What each top-level module owns, and what it must not duplicate.

| Folder | Owns (canonical) | Does not own |
|--------|------------------|--------------|
| [00-JavaScript-Mastery](../00-JavaScript-Mastery/README.md) | JS language, Node/NPM basics for QA, JS practice & JS interviews | Playwright APIs |
| [01-Playwright-Mastery](../01-Playwright-Mastery/README.md) | Playwright concepts, day roadmap, PW practice | Full POM/BDD frameworks |
| [02-Industry-Test-Cases](../02-Industry-Test-Cases/README.md) | SauceDemo manual/automation-ready cases & data | Framework implementation |
| [03-Playwright-POM-Framework](../03-Playwright-POM-Framework/README.md) | Production POM (JS then TS) | Cucumber features |
| [04-BDD-Cucumber-Framework](../04-BDD-Cucumber-Framework/README.md) | Cucumber/BDD frameworks (JS then TS) | Raw REST theory |
| [05-API-Automation](../05-API-Automation/README.md) | REST + Playwright API testing | Deep UI POM |
| [06-Advanced-Playwright](../06-Advanced-Playwright/README.md) | Advanced PW: fixtures, Docker, a11y/perf, multi-user | Beginner locator lessons |
| [07-Python-for-QA](../07-Python-for-QA/README.md) | Python track for QA | JS fundamentals |
| [08-SQL-for-QA](../08-SQL-for-QA/README.md) | SQL for testers | App UI automation |
| [09-Git-GitHub](../09-Git-GitHub/README.md) | Git & GitHub Flow | CI tool deep dives |
| [10-CI-CD](../10-CI-CD/README.md) | Pipelines, Actions/Jenkins/ADO, Docker in CI | App feature tests |
| [11-AI-for-QA](../11-AI-for-QA/README.md) | AI-assisted QA workflows | Replacing manual learning |
| [12-Real-Time-Projects](../12-Real-Time-Projects/README.md) | Domain projects | Generic day-1 theory |
| [13-Assignments](../13-Assignments/README.md) | Cross-module assignment hub | Primary theory |
| [14-Interview-Preparation](../14-Interview-Preparation/README.md) | Aggregated interview banks | Full tutorials |
| [15-CheatSheets](../15-CheatSheets/README.md) | Printable quick refs | Long-form lessons |
| [16-Resources](../16-Resources/README.md) | Practice sites/APIs catalog | Test case detail |
| [17-Documentation](../17-Documentation/README.md) | Architecture & standards | Lesson content |

## Subfolder expectations

### JavaScript Mastery (`00`)

`01-Roadmap` … `17-CheatSheets` as defined in the master prompt.

### Playwright Mastery (`01`)

Roadmap, concept groups, practice, assignments, interview, cheatsheets.

### Industry Test Cases (`02`)

Catalog, test data, module mapping, learning order.

### POM / BDD (`03`, `04`)

```
javascript/   # primary
typescript/   # secondary
```

### Support & capstone

Numbered topic folders under each module; each has its own README.

## Related

- [architecture.md](architecture.md)
- [../LEARNING-ROADMAP.md](../LEARNING-ROADMAP.md)

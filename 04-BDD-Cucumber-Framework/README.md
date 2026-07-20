# 04 — BDD Cucumber Framework

## Learning objectives

- Implement BDD with Cucumber on top of Playwright (JavaScript first)
- Use features, steps, hooks, World, and data tables correctly
- Provide a TypeScript implementation after JavaScript

## Prerequisites

- [03-Playwright-POM-Framework](../03-Playwright-POM-Framework/README.md) (JavaScript)

## Status

**Complete**

## What you will learn

Feature files, step definitions, Scenario Outline, Background, tags, and reports.

## Structure

```
04-BDD-Cucumber-Framework/
├── javascript/          # PRIMARY
│   ├── config/
│   ├── features/
│   ├── pages/
│   ├── steps/
│   ├── support/         # world.js, hooks.js
│   └── utils/
└── typescript/          # SECONDARY twin
    ├── config/
    ├── features/
    ├── pages/
    ├── steps/
    ├── support/
    └── utils/
```

## Language order

1. Complete **`javascript/`** first (primary).
2. Then study **`typescript/`** as the secondary twin.
3. Policy: [js-first-typescript-second.md](../17-Documentation/js-first-typescript-second.md)

## Quick start

```bash
# JavaScript (primary)
cd javascript && npm install && npx playwright install chromium && npm test

# TypeScript (after JS)
cd ../typescript && npm install && npx playwright install chromium && npm test
```

See [javascript/README.md](javascript/README.md) and [typescript/README.md](typescript/README.md) for tag filters and reporting.

## How to navigate

1. Read this README fully.
2. Run **`javascript/`** features, then compare **`typescript/`** step defs.
3. Cross-reference POM pages in [03-Playwright-POM-Framework](../03-Playwright-POM-Framework/README.md).

## Navigation

- **Previous:** [03-Playwright-POM-Framework](../03-Playwright-POM-Framework/README.md)
- **Next:** [05-API-Automation](../05-API-Automation/README.md)
- **Roadmap:** [LEARNING-ROADMAP.md](../LEARNING-ROADMAP.md)
- **Standards:** [17-Documentation](../17-Documentation/README.md)

## Related modules

- [03-Playwright-POM-Framework](../03-Playwright-POM-Framework/README.md)
- [02-Industry-Test-Cases](../02-Industry-Test-Cases/README.md)

## Checklist

- [x] JavaScript Cucumber + Playwright suite runnable
- [x] Features with Background, Scenario Outline, Examples, Data Tables, tags
- [x] TypeScript twin with typed World and step definitions
- [x] README run instructions in both language folders

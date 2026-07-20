# SauceDemo BDD Framework — JavaScript

Behavior-Driven Development (BDD) suite for [SauceDemo](https://www.saucedemo.com) using **Cucumber** and **Playwright**.

## Prerequisites

- Node.js 18+
- Completed [03-Playwright-POM-Framework/javascript](../03-Playwright-POM-Framework/javascript/README.md) (recommended)

## Install

```bash
cd 04-BDD-Cucumber-Framework/javascript
npm install
npx playwright install chromium
cp .env.example .env
```

## Run

```bash
# All features
npm test

# Headed browser
npm run test:headed

# Tag filters
npm run test:smoke
npm run test:checkout

# Open HTML report
npm run report
```

## Structure

```
javascript/
├── features/          # Gherkin (.feature) — Background, Outline, Data Tables, tags
├── steps/             # Step definitions (*.steps.js)
├── support/           # world.js, hooks.js
├── pages/             # Page objects (POM style)
├── config/            # Environment
├── utils/             # Helpers
└── cucumber.js        # Runner config
```

## Gherkin patterns demonstrated

| Pattern | Example feature |
|---------|-----------------|
| Background | All three features |
| Scenario Outline + Examples | `login.feature`, `checkout.feature` |
| Data Tables | `inventory.feature`, `checkout.feature` |
| Tags `@smoke` `@checkout` | `login.feature`, `checkout.feature` |

## Related

- TypeScript twin: [../typescript/README.md](../typescript/README.md)
- POM framework: [../../03-Playwright-POM-Framework/README.md](../../03-Playwright-POM-Framework/README.md)

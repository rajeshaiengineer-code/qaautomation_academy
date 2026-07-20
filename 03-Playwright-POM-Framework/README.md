# 03 — Playwright POM Framework

## Learning objectives

- Build a production-quality Page Object Model framework in JavaScript
- Add a TypeScript twin for comparison and industry adoption
- Use fixtures, helpers, config, test data, and reporting correctly

## Prerequisites

- [02-Industry-Test-Cases](../02-Industry-Test-Cases/README.md)
- [01-Playwright-Mastery](../01-Playwright-Mastery/README.md)

## Status

**Complete**

## What you will learn

Base pages, page objects, utilities, env config, retries, tags, screenshots, and videos.

## Structure

```
03-Playwright-POM-Framework/
├── javascript/          # PRIMARY — complete this first
│   ├── config/
│   ├── constants/
│   ├── fixtures/
│   ├── helpers/
│   ├── pages/
│   ├── test-data/
│   ├── tests/
│   └── utils/
└── typescript/          # SECONDARY — file-for-file twin
    ├── config/
    ├── constants/
    ├── fixtures/
    ├── helpers/
    ├── pages/
    ├── test-data/
    ├── tests/
    └── utils/
```

## Language order

1. Complete **`javascript/`** first (primary) — install, run tests, study POM patterns.
2. Then study **`typescript/`** as the secondary twin (same pages, fixtures, and specs with types).
3. Policy: [js-first-typescript-second.md](../17-Documentation/js-first-typescript-second.md)

## Quick start

```bash
# JavaScript (primary)
cd javascript && npm install && npx playwright install chromium && npm test

# TypeScript (after JS)
cd ../typescript && npm install && npx playwright install chromium && npm test
```

See [javascript/README.md](javascript/README.md) and [typescript/README.md](typescript/README.md) for full run instructions.

## How to navigate

1. Read this README fully.
2. Open **`javascript/`** and run the suite.
3. Compare the same file names under **`typescript/`**.
4. Link back to [02-Industry-Test-Cases](../02-Industry-Test-Cases/README.md) for manual case mapping.

## Navigation

- **Previous:** [02-Industry-Test-Cases](../02-Industry-Test-Cases/README.md)
- **Next:** [04-BDD-Cucumber-Framework](../04-BDD-Cucumber-Framework/README.md)
- **Roadmap:** [LEARNING-ROADMAP.md](../LEARNING-ROADMAP.md)
- **Standards:** [17-Documentation](../17-Documentation/README.md)

## Related modules

- [04-BDD-Cucumber-Framework](../04-BDD-Cucumber-Framework/README.md)
- [06-Advanced-Playwright](../06-Advanced-Playwright/README.md)
- [10-CI-CD](../10-CI-CD/README.md)

## Checklist

- [x] JavaScript POM framework runnable (`npm test`)
- [x] TypeScript twin mirrors JS structure
- [x] Page objects, fixtures, constants, test-data, and tagged specs in place
- [x] README install/run docs in both language folders

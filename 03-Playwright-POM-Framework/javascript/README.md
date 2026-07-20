# SauceDemo POM Framework — JavaScript

Production-quality Page Object Model (POM) framework for [SauceDemo](https://www.saucedemo.com), built with Playwright and JavaScript (ESM).

## Prerequisites

- Node.js 18+
- npm 9+

## Install

```bash
cd 03-Playwright-POM-Framework/javascript
npm install
npx playwright install chromium
```

## Configuration

Copy the example env file and adjust if needed:

```bash
cp .env.example .env
```

| Variable | Default | Purpose |
|----------|---------|---------|
| `BASE_URL` | `https://www.saucedemo.com` | Application under test |
| `USERNAME` | `standard_user` | Default login username |
| `PASSWORD` | `secret_sauce` | Default login password |

## Run tests

```bash
# Headless (default)
npm test

# Headed browser
npm run test:headed

# Smoke subset only
npx playwright test --grep @smoke

# Checkout flows only
npx playwright test --grep @checkout

# Open last HTML report
npm run report
```

## Project structure

```
javascript/
├── config/env.js           # Environment variables with defaults
├── constants/              # URLs, users, timeouts, tags
├── fixtures/test.fixture.js # Extended test with page objects
├── helpers/                # Pure utilities (strings, waits)
├── pages/                  # Page Object classes
├── test-data/              # JSON fixtures
├── tests/                  # Spec files (@smoke, @regression, @checkout)
├── utils/                  # Logger, path helpers
├── playwright.config.js
└── package.json
```

## Tags

| Tag | When to use |
|-----|-------------|
| `@smoke` | Fast critical-path subset for CI gates |
| `@regression` | Broader functional coverage |
| `@checkout` | End-to-end purchase flows |

## Related

- TypeScript twin: [../typescript/README.md](../typescript/README.md)
- Module home: [../README.md](../README.md)
- Industry test cases: [../../02-Industry-Test-Cases/README.md](../../02-Industry-Test-Cases/README.md)

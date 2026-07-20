# SauceDemo POM Framework — TypeScript

TypeScript twin of the JavaScript POM framework. Study [../javascript/README.md](../javascript/README.md) first, then compare file-for-file.

## Prerequisites

- Node.js 18+
- npm 9+

## Install

```bash
cd 03-Playwright-POM-Framework/typescript
npm install
npx playwright install chromium
```

## Configuration

```bash
cp .env.example .env
```

Same environment variables as the JavaScript project (`BASE_URL`, `USERNAME`, `PASSWORD`).

## Run tests

```bash
npm test
npm run test:headed
npx playwright test --grep @smoke
npm run report
```

## TypeScript notes

- Strict `tsconfig.json` with `resolveJsonModule` for test-data imports
- Page fixtures typed via `test.extend<PageFixtures>()`
- Shared interfaces such as `ShippingInfo` live next to the page objects that use them

## Related

- JavaScript primary: [../javascript/README.md](../javascript/README.md)
- Module home: [../README.md](../README.md)

# SauceDemo BDD Framework — TypeScript

TypeScript twin of the JavaScript Cucumber + Playwright BDD suite. Complete [../javascript/README.md](../javascript/README.md) first.

## Install

```bash
cd 04-BDD-Cucumber-Framework/typescript
npm install
npx playwright install chromium
cp .env.example .env
```

## Run

```bash
npm test
npm run test:headed
npm run test:smoke
npm run test:checkout
npm run report
```

TypeScript step definitions load via the `tsx` import hook (`cucumber-js --import tsx`).

## Related

- JavaScript primary: [../javascript/README.md](../javascript/README.md)
- Module home: [../README.md](../README.md)

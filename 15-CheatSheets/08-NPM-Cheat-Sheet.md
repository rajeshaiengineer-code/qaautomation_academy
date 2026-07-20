# NPM Cheat Sheet (Printable)

> Print-friendly one-page reference. Link to module for depth.

## Init & install
```bash
npm init -y
npm install playwright @playwright/test
npm install -D eslint prettier
npm ci          # CI from lockfile
```

## Scripts (package.json)
```json
"scripts": {
  "test": "playwright test",
  "test:smoke": "playwright test --grep @smoke",
  "report": "playwright show-report"
}
```

## Run
`npm test` · `npm run test:smoke`

## Info
`npm list` · `npm outdated` · `npm audit`

## npx
`npx playwright install` · `npx playwright codegen`

## Lockfiles
Commit `package-lock.json` — reproducible CI

## Dev vs prod
`--save-dev` for test tools · `--save` for runtime deps (rare in pure test repos)

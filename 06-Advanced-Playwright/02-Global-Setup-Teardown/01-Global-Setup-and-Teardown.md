# Global Setup and Teardown

## What
`globalSetup` / `globalTeardown` in playwright.config run once per test run — auth bootstrap, DB seed, artifact prep.

## Why
Expensive one-time operations (fetch token, warm cache) should not run per test file.

## When
Generate storageState for all projects; seed database; start mock server.

## Where
```javascript
// global-setup.js
module.exports = async () => { ... };
// playwright.config.js: globalSetup: './global-setup.js'
```

## Advantages
Single login reused; faster suites; CI-friendly env validation upfront.

## Disadvantages
Failures block entire run; harder to debug than per-file setup.

## Best practices
Fail fast with clear message if env vars missing; write artifacts to `.auth/` gitignored.

## Common mistakes
Putting test assertions in globalSetup; not cleaning up in globalTeardown.

## Homework
Implement global setup that writes `storageState.json` for ReqRes-style fake auth.

## Interview questions
1. globalSetup vs beforeAll?
2. How pass data from setup to tests?


## Examples

See `examples/` in this folder.

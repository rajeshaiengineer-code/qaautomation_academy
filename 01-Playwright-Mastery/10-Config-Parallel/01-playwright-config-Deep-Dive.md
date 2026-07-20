# playwright.config.js Deep Dive

## What

The single configuration file (`playwright.config.js`/`.ts`) that governs how the entire suite runs: test discovery, timeouts, reporters, shared defaults (`use`), and browser/device `projects`.

## Why

Centralizing configuration keeps every test file free of environment-specific detail (base URLs, timeouts, browser choice) — tests describe *behavior*, the config describes *how and where* to run them.

## When

Every Playwright project has exactly one active config (or one per environment, loaded via `--config`). You edit it whenever execution behavior — not test behavior — needs to change.

## Where

Loaded automatically by the `playwright test` CLI; referenced conceptually from [Day 02](../01-Roadmap/Day-02-Config-and-Projects.md) onward and in every framework module later in the academy.

## Advantages

- One source of truth for execution behavior across the whole suite
- Environment-driven via `process.env`, no need for multiple config files per environment
- `projects` cleanly separates "what to test" from "where/how to test it"

## Disadvantages

- A misconfigured global setting (e.g., `timeout` too low) can affect the entire suite silently
- Overly clever, deeply conditional config logic can become hard to read for new teammates

## Syntax

```javascript
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});
```

## Example

```javascript
// Minimal but production-sensible config for a small SauceDemo suite
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['junit', { outputFile: 'results.xml' }]] : [['list'], ['html']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
```

## TypeScript equivalent

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'https://www.saucedemo.com' },
});
```

## Real-world example

Teams commonly branch `reporter`, `retries`, and `workers` on `process.env.CI` so local runs stay fast and interactive, while CI runs are stricter (`forbidOnly: true` prevents an accidentally-committed `.only` from silently skipping the rest of the suite).

## Industry usage

`forbidOnly: !!process.env.CI` is a widely adopted safeguard — it fails the CI build loudly if a developer forgot to remove a `test.only()` before pushing.

## Best practices

- Drive environment differences through `process.env`, not multiple config files
- Set `forbidOnly` true in CI to catch stray `.only()` calls
- Keep `use` defaults sensible so most tests need zero per-test overrides
- Document any non-obvious config choice with a one-line comment

## Common mistakes

- Setting `retries` high locally, hiding real flakiness during development
- Forgetting `forbidOnly`, letting a `test.only()` silently reduce CI coverage
- Duplicating config logic across multiple files instead of one environment-aware config
- Not setting `expect.timeout` deliberately, inheriting a default that may not suit a specific app's latency profile

## Screenshot placeholder

`assets/playwright-config-annotated.png` — annotated screenshot of a config file explaining each key.

## Playwright mapping

This is the config file every practical session and example in this entire module assumes exists and is correctly set up.

## Practice exercises

1. Add `forbidOnly: !!process.env.CI` to your config and prove it fails a build locally by simulating `CI=true`.
2. Branch `reporter` on `process.env.CI` and verify both branches produce sensible output.

## Interview questions

1. What is the purpose of `forbidOnly` and why is it usually tied to `process.env.CI`?
2. How would you support three environments (dev/staging/prod) from one config file?
3. What's the difference between `timeout` and `expect.timeout`?

## Related lessons

- [02-Parallelism-Retries-Tags.md](./02-Parallelism-Retries-Tags.md)
- [Day 02 — Config and Projects](../01-Roadmap/Day-02-Config-and-Projects.md)

## Examples

- [`examples/playwright.config.example.js`](./examples/playwright.config.example.js)

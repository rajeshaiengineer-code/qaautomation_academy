# Day 02 — Configuration and Projects

## Learning objectives

- Understand every major key in `playwright.config.js`
- Configure multiple browser **projects** (Chromium, Firefox, WebKit, mobile viewports)
- Set `baseURL`, `timeout`, `retries`, `use` defaults so tests stay short and DRY
- Run a subset of projects/tests from the CLI

## Estimated time

4–5 hours

## Theory

`playwright.config.js` is the single source of truth for how tests run. It is loaded once and merged with any CLI flags. The most important keys:

| Key | Purpose |
|-----|---------|
| `testDir` | Where spec files live (default `./tests`) |
| `timeout` | Per-test timeout (ms) |
| `expect.timeout` | Default assertion timeout |
| `fullyParallel` | Run tests within a file in parallel too |
| `retries` | Auto-retry failed tests (usually only on CI) |
| `reporter` | `list`, `html`, `json`, `junit`, or an array of them |
| `use` | Shared defaults: `baseURL`, `headless`, `viewport`, `trace`, `screenshot`, `video` |
| `projects` | Named run configurations — usually one per browser/device |

**Projects** let one test suite run against many browsers/devices without duplicating code — each project can override `use` (browser engine, viewport, storage state, base URL).

```mermaid
flowchart TB
  config[playwright.config.js] --> use[Shared_use_defaults]
  config --> projects[projects_array]
  projects --> chromium[Project_Chromium]
  projects --> firefox[Project_Firefox]
  projects --> webkit[Project_WebKit]
  projects --> mobile[Project_Mobile_Chrome]
```

With `baseURL` set, every `page.goto('/')` in your tests becomes relative — a huge win when the environment changes between local, staging, and CI.

## Practical Session

1. Update `playwright.config.js`:

   ```javascript
   // playwright.config.js
   const { defineConfig, devices } = require('@playwright/test');

   module.exports = defineConfig({
     testDir: './tests',
     timeout: 30_000,
     expect: { timeout: 5_000 },
     fullyParallel: true,
     retries: process.env.CI ? 1 : 0,
     reporter: [['list'], ['html', { open: 'never' }]],
     use: {
       baseURL: 'https://www.saucedemo.com',
       trace: 'on-first-retry',
       screenshot: 'only-on-failure',
       video: 'retain-on-failure',
     },
     projects: [
       { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
       { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
       { name: 'webkit', use: { ...devices['Desktop Safari'] } },
       { name: 'mobile-chrome', use: { ...devices['Pixel 5'] } },
     ],
   });
   ```

2. Simplify Day 01's test using `baseURL`:

   ```javascript
   await page.goto('/'); // resolves to https://www.saucedemo.com/
   ```

3. Run only one project: `npx playwright test --project=firefox`
4. Run all projects and open the report: `npx playwright test && npx playwright show-report`
5. Add a second project-only override, e.g. a `slow-network` project using `launchOptions` throttling comments (documented, not required to execute).

## Revision

- `use` vs `projects` — shared defaults vs per-browser overrides
- Why `baseURL` improves test portability across environments
- `retries` on CI vs locally and why that difference matters

## Homework

Add a `tablet` project using `devices['iPad (gen 7)']` and re-run the Day 01 smoke suite against it. Note any layout-related assertion that would need to change.

## Mini Project

Build a config that supports three environments via `process.env.ENV` (`qa`, `staging`, `prod`) each mapping to a different `baseURL`, defaulting to `qa` when unset. Prove it works by logging the resolved `baseURL` in a tiny setup test.

## Interview Questions

1. What is the difference between `use` and `projects` in `playwright.config.js`?
2. How does `baseURL` change how you write `page.goto()` calls?
3. Why would you set `retries` only when `process.env.CI` is truthy?
4. How do you run tests for only one project/browser from the CLI?
5. What is the purpose of `expect.timeout` versus the top-level `timeout`?

## Common Mistakes

- Hardcoding full URLs in every test even after `baseURL` is configured
- Setting global `retries` high locally, which hides real flakiness during development
- Forgetting `fullyParallel: true` and wondering why a big suite runs "slowly" in one file
- Defining projects without spreading `devices[...]`, losing correct user-agent/viewport defaults

## Best Practices

- One config, environment-driven via `process.env`, not multiple config files per environment
- Keep `trace`/`screenshot`/`video` set to failure-only locally to avoid huge artifact folders
- Name projects after what they represent (`chromium`, `mobile-chrome`), not generic names
- Commit `.env.example`, never commit real `.env`

## Real-world Examples

Enterprise suites commonly run three projects per PR (Chromium smoke, Firefox regression subset, WebKit regression subset) and a fourth "mobile" project nightly — driven entirely from one config file plus CI matrix flags.

## Playwright mapping

`playwright.config.js` + `projects` is the mechanism the rest of this course relies on for cross-browser and cross-environment execution — later modules (Auth, Network, Parallel) all layer on top of this file.

## Resources

- https://playwright.dev/docs/test-configuration
- https://playwright.dev/docs/test-projects
- [../10-Config-Parallel/](../10-Config-Parallel/README.md)

## Related lessons

- Concept folder: [../10-Config-Parallel/](../10-Config-Parallel/README.md)

## Expected Outcome

You can read and modify `playwright.config.js` confidently, explain every key you touched, and run a suite against multiple browser projects and environments.

## Daily Checklist

- [ ] Config updated with `baseURL`, `use`, and 4 projects
- [ ] Day 01 test rewritten to use relative `goto('/')`
- [ ] Ran a single project from the CLI
- [ ] Homework tablet project executed
- [ ] Mini project multi-environment config working
- [ ] Interview questions answered aloud

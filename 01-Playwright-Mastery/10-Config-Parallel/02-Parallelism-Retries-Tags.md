# Parallelism, Retries, and Tags

## What

The execution-tuning trio: **workers** (parallel processes), **retries** (auto re-run on failure), and **tags** (naming convention filtered via `--grep`) that together control how fast, how forgiving, and how targeted a test run is.

## Why

A large suite run serially, with no retries and no way to run a subset, doesn't scale — fast feedback loops require deliberate parallelism and the ability to run just the tests you need.

## When

Tune `workers` for your hardware/CI runner. Use `retries` sparingly and only to smooth over genuine environmental flakiness (never as a permanent fix for a known bug). Use tags any time you want a fast, trustworthy subset (`@smoke`) separate from the full suite.

## Where

Configured in `playwright.config.js`, applied from [Day 10](../01-Roadmap/Day-10-Parallel-Retries-Tags-and-Annotations.md) onward, and essential to CI/CD pipelines later in the academy.

## Advantages

- Parallelism drastically cuts wall-clock time for large suites
- Retries absorb rare environmental flakiness without masking real bugs (a passing-on-retry test is flagged "flaky", not silently green)
- Tags let teams run a 2-minute smoke subset on every push and a full regression run less frequently

## Disadvantages

- Too many workers on limited hardware can cause false failures from resource starvation
- High retry counts can hide real, reproducible bugs behind "eventually passed"
- Inconsistent tag naming breaks `--grep` filters silently

## Syntax

```javascript
// playwright.config.js
module.exports = {
  fullyParallel: true,
  workers: process.env.CI ? 4 : undefined, // undefined = auto-detect based on CPU cores
  retries: process.env.CI ? 1 : 0,
};
```

```javascript
test('standard_user can log in @smoke', async ({ page }) => { /* ... */ });
```

```bash
npx playwright test --workers=4
npx playwright test --grep @smoke
npx playwright test --grep-invert @regression
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('standard_user can log in @smoke', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory.html/);
});

test('locked_out_user is blocked @regression', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('[data-test="error"]')).toContainText('locked out');
});
```

## TypeScript equivalent

```typescript
workers: process.env.CI ? 4 : undefined,
retries: process.env.CI ? 1 : 0,
```

## Real-world example

Most CI pipelines run `@smoke` on every push (fast feedback, ~1-5 minutes) and the full tagged suite nightly or pre-release — this is how 1,000+ test suites stay usable day to day.

## Industry usage

The "flaky" label produced by retries is treated by mature QA teams as an actionable signal — dashboards often track flaky-test counts as a first-class quality metric, not noise to ignore.

## Best practices

- Keep a small, trustworthy `@smoke` tag set reviewed periodically
- Treat every flaky-labeled test as a ticket to investigate, not a pass to accept
- Tune `workers` per environment (higher in CI runners with more cores)
- Standardize tag casing once and document it (e.g., always lowercase `@smoke`)

## Common mistakes

- Setting high `retries` as a permanent workaround instead of fixing root causes
- Inconsistent tag casing (`@Smoke` vs `@smoke`) silently breaking `--grep` filters
- Running max parallelism on a resource-constrained machine, causing false negatives
- Tagging nearly everything `@smoke`, defeating the purpose of a fast subset

## Screenshot placeholder

`assets/workers-and-retries-report.png` — HTML report showing worker distribution and a flaky-test badge.

## Playwright mapping

This lesson is exercised directly in [Day 10](../01-Roadmap/Day-10-Parallel-Retries-Tags-and-Annotations.md) and reused throughout the [CI/CD module](../../10-CI-CD/README.md).

## Practice exercises

1. Tag your existing spec files consistently with `@smoke`/`@regression` and run each subset separately.
2. Compare `--workers=1` vs `--workers=4` timing on your current suite.

## Interview questions

1. How does Playwright decide how to distribute tests across workers?
2. What does a "flaky" test label mean, and what should a team do about it?
3. How do you run only `@smoke`-tagged tests, and only tests that are **not** `@regression`?

## Related lessons

- [01-playwright-config-Deep-Dive.md](./01-playwright-config-Deep-Dive.md)
- [Day 10 — Parallel, Retries, Tags, and Annotations](../01-Roadmap/Day-10-Parallel-Retries-Tags-and-Annotations.md)

## Examples

- [`examples/tagged-tests.spec.js`](./examples/tagged-tests.spec.js)

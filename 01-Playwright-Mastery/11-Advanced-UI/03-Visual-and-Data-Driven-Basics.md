# Visual and Data-Driven Testing Basics

## What

**Data-driven testing**: looping over an array of inputs to generate multiple named tests from one block of logic. **Visual testing**: `expect(page).toHaveScreenshot()`, which compares a captured screenshot against a stored baseline image, pixel by pixel within a configurable threshold.

## Why

Data-driven loops eliminate copy-pasted near-duplicate tests when covering many similar cases (multiple users, multiple sort options). Visual testing catches UI regressions (layout shifts, unintended style changes) that functional assertions don't check at all.

## When

Use data-driven loops whenever you have 3+ near-identical test cases. Use visual testing selectively, on high-value, visually stable pages — not as blanket coverage across the whole app.

## Where

Used from [Day 13](../01-Roadmap/Day-13-Data-Driven-and-Visual-Basics.md) onward; visual testing especially valuable for marketing/landing pages and consistent branding checks.

## Advantages

- Data-driven loops keep coverage high without duplicating logic
- Externalized test data (`test-data/*.json`) is reusable and version-controlled
- Visual testing catches regressions functional assertions structurally cannot (color, spacing, layout)

## Disadvantages

- Visual tests are brittle across OS/browser/font-rendering differences if not pinned carefully
- Blind `--update-snapshots` runs can silently accept real regressions as the new baseline

## Syntax

```javascript
const users = [
  { username: 'standard_user', expectSuccess: true },
  { username: 'locked_out_user', expectSuccess: false },
];

for (const u of users) {
  test(`login as ${u.username}`, async ({ page }) => {
    // ... use u.username, assert on u.expectSuccess
  });
}
```

```javascript
await expect(page).toHaveScreenshot('login-page.png', { maxDiffPixelRatio: 0.02 });
```

```bash
npx playwright test --update-snapshots
```

## Example

```javascript
const { test, expect } = require('@playwright/test');
const users = require('../test-data/users.json');

for (const u of users) {
  test(`login as ${u.username} (${u.expectSuccess ? 'success' : 'failure'})`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill(u.username);
    await page.getByPlaceholder('Password').fill(u.password);
    await page.getByRole('button', { name: 'Login' }).click();

    if (u.expectSuccess) {
      await expect(page).toHaveURL(/inventory.html/);
    } else {
      await expect(page.locator('[data-test="error"]')).toBeVisible();
    }
  });
}

test('login page visual baseline', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page).toHaveScreenshot('login-page.png', { maxDiffPixelRatio: 0.02 });
});
```

## TypeScript equivalent

```typescript
for (const u of users) {
  test(`login as ${u.username}`, async ({ page }) => { /* ... */ });
}
```

## Real-world example

Login-matrix testing (multiple roles × valid/invalid credentials) is the most common real-world data-driven scenario; landing/marketing pages are the most common real-world visual-testing target.

## Industry usage

Teams typically pin visual tests to a single browser/OS combination in CI (e.g., Linux Chromium only) to avoid cross-platform font-rendering noise, and review every snapshot diff manually before accepting a new baseline.

## Best practices

- Externalize test data to a dedicated `test-data/` folder with descriptive keys
- Apply visual testing selectively to stable, high-value pages
- Always visually review a diff before running `--update-snapshots`
- Name generated test titles descriptively so failures are easy to identify in a data-driven loop

## Common mistakes

- Writing near-duplicate tests by copy-paste instead of a data-driven loop
- Hardcoding test data inline instead of a reusable data file
- Enabling visual testing broadly across every page, causing constant false positives
- Updating snapshots blindly without reviewing the diff first

## Screenshot placeholder

`assets/visual-diff-example.png` — side-by-side baseline vs actual vs diff image.

## Playwright mapping

Used directly in [Day 13](../01-Roadmap/Day-13-Data-Driven-and-Visual-Basics.md) and the [Day 14 capstone](../01-Roadmap/Day-14-Mini-E2E-SauceDemo-Suite.md).

## Practice exercises

1. Convert three near-duplicate tests into one data-driven loop.
2. Create a visual baseline for one stable page and verify it stays green across two runs.

## Interview questions

1. What's the benefit of a data-driven loop over copy-pasted tests?
2. How does `toHaveScreenshot()` decide pass/fail?
3. Why is visual testing often pinned to one browser/OS in CI?

## Related lessons

- [02-Drag-Drop-Upload-Download.md](./02-Drag-Drop-Upload-Download.md)
- [Day 13 — Data-Driven and Visual Basics](../01-Roadmap/Day-13-Data-Driven-and-Visual-Basics.md)

## Examples

- [`examples/data-driven-and-visual.spec.js`](./examples/data-driven-and-visual.spec.js)

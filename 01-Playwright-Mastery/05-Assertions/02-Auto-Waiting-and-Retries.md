# Auto-Waiting, Soft Assertions, and Retries

## What

The mechanics behind Playwright's auto-waiting (actionability checks + assertion polling), plus `expect.soft()` for collecting multiple non-blocking failures in a single test.

## Why

Understanding *why* Playwright rarely needs manual waits lets you debug confidently when something genuinely does time out, instead of reflexively adding `waitForTimeout()`. Soft assertions let you report several related problems from one test run instead of stopping at the first failure.

## When

Rely on auto-waiting by default. Reach for `expect.soft()` when checking several independent, non-critical details in one test (e.g., three pieces of cosmetic text) where you want a full picture of what's wrong.

## Where

Every assertion and action in this course benefits from auto-waiting; soft assertions are used sparingly, in review/reporting-heavy tests.

## Advantages

- Auto-waiting eliminates most manual timing code
- Soft assertions surface multiple issues per run instead of one-at-a-time
- Both mechanisms produce clear, timestamped failure output in the HTML report

## Disadvantages

- Soft assertions can be misused to bury failures that should stop a test immediately
- Auto-waiting still has a ceiling (`timeout`) — a genuinely broken app will eventually time out and fail, correctly

## Syntax

```javascript
// Soft assertions: test continues even if one fails, but the test still ends up "failed" overall
expect.soft(await page.title()).toBe('Swag Labs');
expect.soft(await page.locator('.title').textContent()).toBe('Products');

// Still prefer this locator-based standard form for retrying assertions:
await expect(page.locator('.title')).toHaveText('Products');

// Explicit custom timeout override, used sparingly:
await expect(page.locator('.slow-loading-banner')).toBeVisible({ timeout: 10_000 });
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('soft assertions collect multiple cosmetic checks', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect.soft(page.locator('.title')).toHaveText('Products');
  await expect.soft(page.getByTestId('shopping-cart-link')).toBeVisible();
  await expect.soft(page.locator('.inventory_item')).toHaveCount(6);
  // If any soft assertion above fails, the test is still marked failed at the end,
  // but every soft check runs and is reported -- useful for a full diagnostic picture.
});

test('custom timeout for a genuinely slow element', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/?user=performance_glitch_user');
  await page.getByPlaceholder('Username').fill('performance_glitch_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('.title')).toHaveText('Products', { timeout: 10_000 });
});
```

## TypeScript equivalent

```typescript
expect.soft(await page.title()).toBe('Swag Labs');
```

## Real-world example

A "page health check" test that verifies logo, nav, footer, and cart icon all render correctly is a natural candidate for soft assertions — one broken footer link shouldn't prevent you from also learning the nav is broken in the same run.

## Industry usage

Teams commonly reserve soft assertions for smoke/health-check style tests and keep functional/business-critical tests (login, checkout) on strict, fail-fast assertions.

## Best practices

- Default to strict `expect()`; use `expect.soft()` deliberately, not as a blanket habit
- Only raise a custom assertion timeout when you understand *why* the element is genuinely slow (e.g., `performance_glitch_user`)
- Never use `page.waitForTimeout()` as a substitute for auto-waiting or a proper assertion
- Review soft-assertion test output carefully — multiple failures can look overwhelming if not organized

## Common mistakes

- Using `expect.soft()` on a critical business assertion, letting a broken login "pass" superficially
- Adding arbitrary long timeouts everywhere instead of only where genuinely justified
- Confusing "test failed overall" with "test stopped at first failure" — soft assertions still fail the test, just later
- Not distinguishing environment-related slowness (CI resource contention) from app-level bugs when tuning timeouts

## Screenshot placeholder

`assets/soft-assertion-report.png` — HTML report showing multiple soft-assertion failures listed together.

## Playwright mapping

This lesson completes [Day 05](../01-Roadmap/Day-05-Assertions-and-Auto-Waiting.md) and is directly exercised in the `performance_glitch_user` scenarios used later in [Day 07](../01-Roadmap/Day-07-Auth-and-Storage-State.md).

## Practice exercises

1. Write a "page health check" test using at least 3 soft assertions.
2. Reproduce a genuinely slow element scenario (`performance_glitch_user`) and choose a justified custom timeout.

## Interview questions

1. What is the difference between `expect()` and `expect.soft()`?
2. Why is `page.waitForTimeout()` discouraged in modern Playwright tests?
3. When would raising an assertion's timeout be the right call versus a code smell?

## Related lessons

- [01-Web-First-Assertions.md](./01-Web-First-Assertions.md)
- [Day 05 — Assertions and Auto-Waiting](../01-Roadmap/Day-05-Assertions-and-Auto-Waiting.md)

## Examples

- [`examples/soft-assertions.spec.js`](./examples/soft-assertions.spec.js)

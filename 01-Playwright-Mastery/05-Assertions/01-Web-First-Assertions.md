# Web-First Assertions

## What

Playwright Test's `expect(locator).toX()` assertions (`toBeVisible`, `toHaveText`, `toHaveCount`, `toHaveURL`, etc.) that poll the DOM and retry until the condition is true or a timeout elapses — as opposed to plain, one-shot value assertions.

## Why

UI state changes asynchronously (network responses, animations, re-renders). A one-shot assertion checked the instant it runs; a web-first assertion keeps checking, which is what lets you skip manual waits before asserting.

## When

Use a web-first assertion any time you're asserting something about the DOM/page. Use a plain `expect(value).toBe(x)` only for values you've already computed in JS (array lengths, numbers, strings you derived yourself).

## Where

Every test in this course, from Day 05 onward, and every framework module later in the academy.

## Advantages

- Eliminates most "assert too early" flakiness
- Clear, descriptive failure messages showing the retry timeline and final DOM state
- Consistent API whether checking visibility, text, count, or page-level state

## Disadvantages

- Slightly less obvious to engineers used to one-shot assertions ("why does this take up to 5 seconds to fail?")
- Overusing very long custom timeouts on assertions can hide real bugs by waiting too long before failing

## Syntax

```javascript
await expect(page.locator('.title')).toHaveText('Products');
await expect(page.locator('.inventory_item')).toHaveCount(6);
await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
await expect(page).toHaveURL(/inventory.html/);
await expect(page).toHaveTitle('Swag Labs');
await expect(page.locator('[data-test="error"]')).toContainText('do not match');
await expect(locator).not.toBeVisible();
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('web-first assertions across page and element level', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.inventory_item')).toHaveCount(6);

  const badge = page.locator('.shopping_cart_badge');
  await expect(badge).toBeHidden();

  await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();
  await expect(badge).toHaveText('1'); // waits for the badge to appear and match
});
```

## TypeScript equivalent

```typescript
await expect(page.locator('.title')).toHaveText('Products');
```

## Real-world example

Cart badges, toast notifications, and async-loaded lists are the classic real-world cases where a web-first assertion silently "waits it out," while a naive one-shot check would fail intermittently.

## Industry usage

Playwright's official best-practices guide explicitly recommends web-first assertions over manual waits + one-shot checks — most linters (`eslint-plugin-playwright`) flag the anti-pattern.

## Best practices

- Assert directly on the locator, never on a value extracted beforehand with `.textContent()`
- Prefer `toContainText` for partial/substring matches, `toHaveText` for exact matches
- Always `await` the assertion itself (`await expect(...)`)
- Keep `expect.timeout` reasonable (default 5s) — don't mask real bugs with excessively long timeouts

## Common mistakes

- Extracting text with `.textContent()` first, then asserting on the plain string — loses auto-retry entirely
- Using `toHaveText` (exact) when the real requirement is "contains" (`toContainText`)
- Not awaiting the assertion (`expect(...)` without `await`), silently skipping the check
- Setting a huge custom timeout on a flaky assertion instead of investigating the root cause

## Screenshot placeholder

`assets/assertion-retry-timeline.png` — annotated timeline of an assertion retrying until pass/timeout.

## Playwright mapping

Assertions complete the Arrange-Act-**Assert** loop from Day 05 onward and are used in literally every spec file in this academy.

## Practice exercises

1. Write an assertion that waits for a cart badge to disappear after removing the only item in the cart.
2. Convert an existing `.textContent()`-then-assert test to assert directly on the locator instead.

## Interview questions

1. What makes Playwright's `expect(locator)` assertions "web-first," and why does that matter?
2. Give an example where asserting on an extracted string value (instead of the locator) would hide a real bug.
3. What's the difference between `toHaveText` and `toContainText`?

## Related lessons

- [02-Auto-Waiting-and-Retries.md](./02-Auto-Waiting-and-Retries.md)
- [Day 05 — Assertions and Auto-Waiting](../01-Roadmap/Day-05-Assertions-and-Auto-Waiting.md)

## Examples

- [`examples/web-first-assertions.spec.js`](./examples/web-first-assertions.spec.js)

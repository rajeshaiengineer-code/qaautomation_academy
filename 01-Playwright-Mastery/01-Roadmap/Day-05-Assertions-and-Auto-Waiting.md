# Day 05 — Assertions and Auto-Waiting

## Learning objectives

- Use web-first assertions (`expect(locator).toHaveText`, `toBeVisible`, etc.) correctly
- Understand how `expect()` auto-retries until timeout, unlike plain Node assertions
- Use soft assertions and negation (`not`) appropriately
- Assert on page-level state: URL, title, and API responses

## Estimated time

4–5 hours

## Theory

Playwright Test's `expect` is **web-first**: when you assert on a Locator (e.g. `expect(locator).toBeVisible()`), Playwright polls the DOM and retries the underlying condition until it passes or the assertion timeout (`expect.timeout`, default 5s) elapses. This is fundamentally different from a plain `assert(value === true)`, which checks a snapshot once.

Common web-first assertions:

| Assertion | Checks |
|-----------|--------|
| `toBeVisible()` / `toBeHidden()` | Element visibility |
| `toHaveText()` / `toContainText()` | Exact / substring text |
| `toHaveValue()` | Input value |
| `toHaveCount()` | Number of matched elements |
| `toBeEnabled()` / `toBeDisabled()` | Interactive state |
| `toHaveAttribute()` / `toHaveClass()` | DOM attributes/classes |
| `toHaveURL()` / `toHaveTitle()` | Page-level state |
| `toBeChecked()` | Checkbox/radio state |

Non-retrying "generic" assertions (`expect(value).toBe(x)`) are fine for plain JS values you already resolved (e.g., array lengths, computed numbers) — they simply don't poll.

```mermaid
flowchart LR
  expectCall[expect_locator] --> poll[Poll_Condition]
  poll --> pass{Condition_True}
  pass -- no, time_left --> poll
  pass -- yes --> ok[Assertion_Passes]
  pass -- no, timeout --> fail[Assertion_Fails_With_Diff]
```

## Practical Session

1. Write `tests/assertions-saucedemo.spec.js`:

   ```javascript
   const { test, expect } = require('@playwright/test');

   test.beforeEach(async ({ page }) => {
     await page.goto('/');
     await page.getByPlaceholder('Username').fill('standard_user');
     await page.getByPlaceholder('Password').fill('secret_sauce');
     await page.getByRole('button', { name: 'Login' }).click();
   });

   test('page-level assertions after login', async ({ page }) => {
     await expect(page).toHaveURL(/inventory.html/);
     await expect(page).toHaveTitle('Swag Labs');
   });

   test('element-level assertions on inventory', async ({ page }) => {
     await expect(page.locator('.inventory_item')).toHaveCount(6);
     await expect(page.locator('.title')).toHaveText('Products');
     await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
   });

   test('assertion auto-waits for cart badge to appear', async ({ page }) => {
     const badge = page.locator('.shopping_cart_badge');
     await expect(badge).toBeHidden(); // no items yet

     await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();
     await expect(badge).toHaveText('1'); // Playwright waits for this to become true
   });

   test('negative assertion: invalid login shows error, not inventory', async ({ page }) => {
     await page.goto('/');
     await page.getByPlaceholder('Username').fill('standard_user');
     await page.getByPlaceholder('Password').fill('wrong_password');
     await page.getByRole('button', { name: 'Login' }).click();

     await expect(page).not.toHaveURL(/inventory.html/);
     await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
   });
   ```

2. Add a soft assertion example using `expect.soft()` to check three cosmetic details without stopping the test early, then confirm the test still fails overall if one soft assertion fails.
3. Deliberately assert the wrong count (e.g., `toHaveCount(7)`) and read the diff Playwright prints, noting the retry timeline in the error.

## Revision

- Web-first (retrying) assertions vs plain value assertions
- `expect.soft()` vs standard `expect()` — collect multiple failures vs fail fast
- How to read a Playwright assertion failure message and timeline

## Homework

Write a test asserting all six product names via `toHaveText` on the `.inventory_item_name` locator collection at once (array form), instead of asserting each one individually.

## Mini Project

Build a "cart integrity" test: add three specific products, open the cart, and assert (a) the count badge, (b) each expected product name is present via `toContainText` on the cart item container, and (c) removing one product updates the badge and the remaining two names correctly.

## Interview Questions

1. What makes Playwright's `expect(locator)` assertions "web-first" and how does that reduce flakiness?
2. Difference between `expect.soft()` and a regular `expect()`?
3. When would you use a plain `expect(value).toBe(x)` instead of a locator assertion?
4. How does `toHaveText()` differ from `toContainText()`?
5. What happens, step by step, when a `toBeVisible()` assertion is about to time out?

## Common Mistakes

- Asserting on a value read via `.textContent()` earlier in the test instead of asserting directly on the locator (loses auto-retry)
- Overusing `expect.soft()` everywhere, hiding real failures that should stop the test immediately
- Writing assertions with brittle exact text when `toContainText` (substring) is more appropriate
- Not asserting negative/error paths at all, only ever testing the happy path

## Best Practices

- Assert directly on locators, not on values extracted beforehand
- Use one primary "must stop the test" assertion per test, and `soft` only for secondary, non-blocking checks
- Always test at least one negative/error-path scenario per feature
- Keep assertion messages meaningful by asserting on the smallest relevant locator, not the whole page

## Real-world Examples

Login, cart, and checkout confirmation flows are the top three places real QA suites concentrate assertions, because they are the highest-value proof that the core user journey works.

## Playwright mapping

Assertions close the Arrange-Act-**Assert** loop started on Day 03/04; from Day 06 onward, fixtures and hooks will remove the repeated "Arrange" (login) code you've been duplicating in every `beforeEach`.

## Resources

- https://playwright.dev/docs/test-assertions
- https://playwright.dev/docs/best-practices#use-web-first-assertions
- [../05-Assertions/](../05-Assertions/README.md)

## Related lessons

- Concept folder: [../05-Assertions/](../05-Assertions/README.md)

## Expected Outcome

You can select the correct assertion for any scenario, explain auto-retry behavior, and write both happy-path and negative-path assertions confidently.

## Daily Checklist

- [ ] Page-level and element-level assertion tests passing
- [ ] Soft assertion example demonstrated
- [ ] Negative login-error test passing
- [ ] Homework array-form `toHaveText` test passing
- [ ] Mini project cart integrity test passing
- [ ] Interview questions answered aloud

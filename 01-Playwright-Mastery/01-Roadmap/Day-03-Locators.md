# Day 03 — Locators

## Learning objectives

- Explain why Playwright locators are lazy and auto-retrying
- Use the recommended locator family: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, `getByTestId`
- Fall back correctly to `page.locator()` with CSS when no semantic locator exists
- Filter and chain locators to scope to the right element among many similar ones

## Estimated time

5–6 hours

## Theory

A Playwright **Locator** is not a reference to a DOM element — it is a **strategy** for finding one, re-evaluated every time you call an action or assertion on it. This is why Playwright can auto-wait: it keeps re-querying the DOM until the element is actionable (or the timeout expires) instead of grabbing a stale handle once.

Locator priority (Playwright's own recommendation, most to least resilient):

1. `getByRole(role, { name })` — mirrors how assistive tech and users perceive the page
2. `getByLabel`, `getByPlaceholder`, `getByAltText`, `getByTitle`
3. `getByTestId('...')` — stable when teams add `data-testid`
4. `getByText('...')` — good for unique visible copy
5. `page.locator('css=...')` / `page.locator('xpath=...')` — last resort

```mermaid
flowchart TB
  role[getByRole] --> label[getByLabel_Placeholder_Alt]
  label --> testid[getByTestId]
  testid --> text[getByText]
  text --> css[CSS_or_XPath_fallback]
```

On SauceDemo, product rows repeat, so a single locator (e.g. `page.getByText('Add to cart')`) matches 6 elements — this is exactly where **filtering and chaining** (`.filter()`, `.first()`, `.nth()`, scoping under a parent locator) becomes essential.

## Practical Session

1. Explore SauceDemo's DOM in DevTools; note it uses `data-test` attributes (Playwright's `getByTestId` reads `data-testid` by default — configure `testIdAttribute` if a site uses a different attribute name).

2. Configure the custom test id attribute once, in `playwright.config.js`:

   ```javascript
   use: {
     testIdAttribute: 'data-test',
   },
   ```

3. Write `tests/locators-saucedemo.spec.js`:

   ```javascript
   const { test, expect } = require('@playwright/test');

   test.beforeEach(async ({ page }) => {
     await page.goto('/');
     await page.getByPlaceholder('Username').fill('standard_user');
     await page.getByPlaceholder('Password').fill('secret_sauce');
     await page.getByRole('button', { name: 'Login' }).click();
   });

   test('add a specific product to cart by scoping to its row', async ({ page }) => {
     const backpackRow = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
     await backpackRow.getByRole('button', { name: 'Add to cart' }).click();

     await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
   });

   test('every product row exposes a name and a price', async ({ page }) => {
     const rows = page.locator('.inventory_item');
     await expect(rows).toHaveCount(6);

     const firstName = rows.nth(0).locator('.inventory_item_name');
     await expect(firstName).toBeVisible();
   });

   test('testId-based locator for the cart link', async ({ page }) => {
     await page.getByTestId('shopping-cart-link').click();
     await expect(page).toHaveURL(/cart.html/);
   });
   ```

4. Practice chaining: locate the "Sauce Labs Bike Light" row, then within it find the price (`.inventory_item_price`) and assert its text equals `$9.99`.

## Revision

- Locators are lazy queries, not handles — why that matters for auto-waiting
- Locator priority list and why CSS/XPath is last resort
- `.filter()`, `.first()`, `.nth()`, `.last()` for disambiguating repeated elements

## Homework

Write a test that locates all six SauceDemo product names into an array of strings (`page.locator('.inventory_item_name').allTextContents()`) and asserts the array contains `'Sauce Labs Fleece Jacket'`.

## Mini Project

Build `tests/product-row-helper.spec.js` with a small local function `productRow(page, name)` that returns `page.locator('.inventory_item').filter({ hasText: name })`. Use it in three tests to add three different named products to the cart and assert the cart badge count after each.

## Interview Questions

1. Why is a Playwright Locator described as "lazy" and how does that enable auto-waiting?
2. What is Playwright's recommended locator priority order and why?
3. How do `getByTestId` and the `data-testid` attribute relate, and how do you change the attribute name?
4. Difference between `.first()`, `.nth(n)`, and `.filter({ hasText })`?
5. When, if ever, is XPath an acceptable choice in a Playwright suite?

## Common Mistakes

- Storing `const el = await page.$('.foo')` (old-style ElementHandle) instead of a Locator, losing auto-waiting
- Using brittle nth-child CSS selectors that break when the DOM order changes
- Not scoping to a parent row, causing a click to hit the *wrong* "Add to cart" button
- Chaining `.filter({ hasText })` with a substring that matches multiple rows unintentionally

## Best Practices

- Prefer role/label/testid locators; treat CSS/XPath as an escape hatch, not a default
- Scope locators to a container element when a page has repeated components
- Keep locator strings in one place per page (this is the seed of the Page Object Model taught later)
- Assert on the Locator directly (`expect(locator).toHaveText(...)`) instead of extracting text first

## Real-world Examples

E-commerce and inventory-style apps (like SauceDemo) always have repeated product/row components; every professional suite has a `productRow()`-style helper exactly like today's mini project before it ever becomes a full Page Object.

## Playwright mapping

Locators are the foundation every later topic depends on: actions (Day 04), assertions (Day 05), and the entire Page Object Model module use exactly these strategies.

## Resources

- https://playwright.dev/docs/locators
- https://playwright.dev/docs/api/class-locator
- [../03-Locators/](../03-Locators/README.md)

## Related lessons

- Concept folder: [../03-Locators/](../03-Locators/README.md)

## Expected Outcome

You can choose the right locator strategy for any element, disambiguate repeated elements, and explain why Playwright locators auto-wait.

## Daily Checklist

- [ ] `testIdAttribute` configured for SauceDemo's `data-test`
- [ ] Locator spec passing (row scoping, count assertion, testId)
- [ ] Homework `allTextContents` test passing
- [ ] Mini project `productRow` helper used in 3 tests
- [ ] Interview questions answered aloud

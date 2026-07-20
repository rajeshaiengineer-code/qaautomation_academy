# Filtering and Chaining Locators

## What

Techniques to disambiguate or scope a locator that would otherwise match multiple elements: `.filter()`, `.first()`, `.last()`, `.nth(n)`, and chaining a locator off another locator (`parent.locator(child)`).

## Why

Real pages have repeated components (product cards, table rows, list items). A single flat locator often matches many elements at once; Playwright will throw a "strict mode violation" rather than silently guessing — filtering/chaining is how you resolve that safely and explicitly.

## When

Any time a locator you'd naturally write (`page.getByRole('button', { name: 'Add to cart' })`) matches more than one element, and you need exactly one — or you deliberately want to assert a count/collection.

## Where

Used constantly from Day 03 onward, especially in inventory/cart-style flows on SauceDemo, and everywhere the Page Object Model wraps a repeated row/card component.

## Advantages

- Keeps tests readable and intention-revealing (`.filter({ hasText: 'Backpack' })` documents *why* you're scoping)
- Chaining scopes queries to a container, avoiding accidental matches elsewhere on the page
- `.nth()`/`.first()`/`.last()` are explicit and predictable, unlike relying on default DOM order silently

## Disadvantages

- `.nth(n)` is position-based and can break if the list's order changes for legitimate reasons (sorting, filtering)
- Overusing `.first()` to "make an error go away" can hide a genuine locator-specificity bug

## Syntax

```javascript
// Filter by visible text within the matched elements
page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });

// Filter by a nested locator being present
page.locator('.inventory_item').filter({ has: page.locator('.inventory_item_price') });

// Position-based selection
page.locator('.inventory_item').first();
page.locator('.inventory_item').last();
page.locator('.inventory_item').nth(2); // zero-indexed

// Chaining: scope a child locator inside a parent locator
const row = page.locator('.inventory_item').filter({ hasText: 'Backpack' });
row.getByRole('button', { name: 'Add to cart' });
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('scope actions to a specific product row', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const backpackRow = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  await backpackRow.getByRole('button', { name: 'Add to cart' }).click();

  const price = await backpackRow.locator('.inventory_item_price').textContent();
  expect(price).toBe('$29.99');

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('assert on a whole collection at once', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const rows = page.locator('.inventory_item');
  await expect(rows).toHaveCount(6);
  await expect(rows.nth(0).locator('.inventory_item_name')).toBeVisible();
});
```

## TypeScript equivalent

```typescript
const backpackRow = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
await backpackRow.getByRole('button', { name: 'Add to cart' }).click();
```

## Real-world example

Table-heavy admin dashboards (user lists, order lists) almost always require filtering a row locator by a unique cell value (an ID, an email, an order number) before clicking an action button inside that specific row.

## Industry usage

This pattern is the seed of the Page Object Model's "component" or "row object" pattern used in the [POM Framework module](../../03-Playwright-POM-Framework/README.md) — a `ProductRow` class wraps exactly this filter+chain logic.

## Best practices

- Prefer `.filter({ hasText })` over `.nth()` when a stable, unique text value is available
- Scope actions to the smallest sensible container (a row, not the whole page)
- Assert `.toHaveCount()` when the exact number of matches matters to the test's intent
- Extract repeated `filter()` patterns into a small helper function once used 3+ times

## Common mistakes

- Using `.first()` as a generic fix for "multiple elements matched" without checking if that's actually correct
- Filtering by text that isn't unique enough, silently matching more than one row
- Chaining locators from the wrong starting point (querying the whole page again instead of the already-scoped row)
- Relying on `.nth()` for content in a list that's expected to re-sort during the test

## Screenshot placeholder

`assets/filter-chain-inventory-rows.png` — SauceDemo inventory grid with one row highlighted, showing the filter boundary.

## Playwright mapping

This is the direct precursor to Page Object "row"/"component" wrappers taught in [03-Playwright-POM-Framework](../../03-Playwright-POM-Framework/README.md).

## Practice exercises

1. Write a locator that scopes to the "Sauce Labs Bike Light" row and asserts its price.
2. Use `.nth()` to assert the first and last product name after sorting Z→A.
3. Use `.filter({ has: ... })` to find a row that contains a specific nested locator.

## Interview questions

1. What does a "strict mode violation" error mean, and name two ways to resolve it.
2. Difference between `.filter({ hasText })` and `.filter({ has })`.
3. When is `.nth()` an appropriate choice, and when is it risky?

## Related lessons

- [01-Locator-Strategies.md](./01-Locator-Strategies.md)
- [02-Built-in-Locators-getBy.md](./02-Built-in-Locators-getBy.md)
- [Day 03 — Locators](../01-Roadmap/Day-03-Locators.md)

## Examples

- [`examples/filter-and-chain.spec.js`](./examples/filter-and-chain.spec.js)

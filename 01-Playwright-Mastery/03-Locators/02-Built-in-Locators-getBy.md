# Built-in Locators — the `getBy*` Family

## What

Playwright's semantic locator methods: `getByRole`, `getByText`, `getByLabel`, `getByPlaceholder`, `getByAltText`, `getByTitle`, and `getByTestId` — each targeting a specific, meaningful attribute of an element rather than its implementation detail (CSS classes, DOM position).

## Why

These locators mirror how a real user or assistive technology identifies elements, which makes tests both more resilient to refactors (class name changes don't break them) and a light accessibility check for free (if `getByRole` can't find your button, a screen reader user probably can't either).

## When

Use these as your default for every element you need to interact with. Fall back to CSS/XPath only when none of these apply.

## Where

Used in every spec file in this course; this is the concrete API behind the priority list from [01-Locator-Strategies.md](./01-Locator-Strategies.md).

## Advantages

- Resilient to class-name/DOM-structure refactors
- Self-documenting test code (`getByRole('button', { name: 'Login' })` reads like English)
- Encourages accessible markup in the app under test

## Disadvantages

- Requires the app to expose correct roles/labels/alt text — legacy markup may not
- `getByText` can be too broad if the same text repeats in multiple places (needs `.first()`/`.filter()`, see next lesson)

## Syntax

```javascript
page.getByRole('button', { name: 'Login' });
page.getByRole('link', { name: 'Sauce Labs Backpack' });
page.getByRole('checkbox', { name: 'Remember me' });

page.getByLabel('Password');
page.getByPlaceholder('Username');
page.getByAltText('Sauce Labs Backpack');
page.getByTitle('Close modal');
page.getByTestId('shopping-cart-link'); // reads data-testid, or data-test if configured
page.getByText('Products'); // exact or substring, case-sensitive by default
page.getByText('products', { exact: false }); // still substring; use RegExp for case-insensitive
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('full getBy family in one login + inventory flow', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Products')).toBeVisible();
  await expect(page.getByTestId('shopping-cart-link')).toBeVisible();

  const firstProductImage = page.getByAltText('Sauce Labs Backpack');
  await expect(firstProductImage).toBeVisible();
});
```

## TypeScript equivalent

```typescript
import { test, expect } from '@playwright/test';

test('getByRole example', async ({ page }) => {
  await page.getByRole('button', { name: 'Login' }).click();
});
```

## Real-world example

Design-system-driven apps (Material UI, Ant Design, custom systems with correct ARIA roles) let teams automate almost the entire UI with `getByRole` alone — this is considered the gold standard of testable frontend code.

## Industry usage

Playwright's own official docs, ESLint plugin (`eslint-plugin-playwright`), and most style guides actively discourage CSS/XPath in favor of this family — some teams enforce it via lint rules.

## Best practices

- Prefer `getByRole` with an accessible `name` over any other method when a role exists
- Configure `testIdAttribute` in `playwright.config.js` if the app uses `data-test` instead of the default `data-testid`
- Use `getByText` for genuinely unique, stable copy — not dynamic/localized strings
- Combine `getByLabel`/`getByPlaceholder` consistently for the same kind of form field across a suite

## Common mistakes

- Using `getByText` on text that also appears in navigation, footers, or repeated cards
- Forgetting `data-testid` must exist in the DOM (`getByTestId` cannot invent an attribute the app doesn't have)
- Assuming `getByRole` needs the literal HTML tag (`<button>`) rather than the accessible role (a `<div role="button">` also matches)
- Not setting `{ exact: true }` when a partial match unexpectedly matches more than one element

## Screenshot placeholder

`assets/getby-family-devtools.png` — DevTools Elements panel with roles/labels/testids annotated.

## Playwright mapping

This is the concrete API used throughout Days 01–15 and every spec file in this module; it's also the API the Page Object Model wraps in method calls.

## Practice exercises

1. Rewrite three CSS-selector-based locators from an old test using the appropriate `getBy*` method.
2. Find an element on SauceDemo only locatable via `getByAltText` and one only via `getByTestId`.

## Interview questions

1. Why does Playwright recommend `getByRole` above all other locators?
2. How do you configure Playwright to read a `data-test` attribute instead of `data-testid`?
3. What is the risk of relying on `getByText` for a highly dynamic or localized string?

## Related lessons

- [01-Locator-Strategies.md](./01-Locator-Strategies.md)
- [03-Filtering-and-Chaining-Locators.md](./03-Filtering-and-Chaining-Locators.md)
- [Day 03 — Locators](../01-Roadmap/Day-03-Locators.md)

## Examples

- [`examples/getby-locators.spec.js`](./examples/getby-locators.spec.js)

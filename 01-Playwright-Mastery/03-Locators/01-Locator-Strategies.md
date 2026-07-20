# Locator Strategies

## What

A **Locator** is Playwright's representation of "how to find an element," not the element itself. Calling `page.locator(...)` or `page.getByRole(...)` does not query the DOM immediately — the query runs (and re-runs) only when you act or assert on it.

## Why

Because locators are lazy and re-evaluated, Playwright can auto-wait: it keeps re-querying until the element is present/actionable or the timeout expires, instead of grabbing a one-time reference that can go stale.

## When

Use a locator every time you need to find an element — this is the very first step of nearly every line of test code you will write.

## Where

Locators are used throughout every module in this academy; they are the base layer under actions, assertions, fixtures, and the Page Object Model.

## Advantages

- Auto-waiting and auto-retrying built in
- Composable: can be filtered, chained, and scoped
- Readable when using semantic locators (`getByRole`, `getByLabel`)

## Disadvantages

- Semantic locators require the app to have reasonable accessibility semantics (roles, labels) — poorly built apps may force CSS/XPath fallbacks
- Overly broad locators can silently match multiple elements, causing "strict mode violation" errors (which is actually a safety feature, not a bug)

## Syntax

```javascript
// Recommended priority order, top to bottom:
page.getByRole('button', { name: 'Login' });
page.getByLabel('Password');
page.getByPlaceholder('Username');
page.getByAltText('Product image');
page.getByTitle('Close');
page.getByTestId('shopping-cart-link');
page.getByText('Products');

// Fallback only:
page.locator('.inventory_item_name');
page.locator('css=#login-button');
page.locator('xpath=//button[text()="Login"]');
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('locator strategy priority in practice', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  const usernameInput = page.getByPlaceholder('Username'); // preferred: semantic
  const loginButton = page.getByRole('button', { name: 'Login' }); // preferred: role-based

  await usernameInput.fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await loginButton.click();

  await expect(page.getByTestId('shopping-cart-link')).toBeVisible(); // testId fallback
});
```

## TypeScript equivalent

```typescript
import { test, expect } from '@playwright/test';

test('locator strategy priority in practice', async ({ page }) => {
  const usernameInput = page.getByPlaceholder('Username');
  await usernameInput.fill('standard_user');
});
```

Locator typing is identical between JS and TS — `Locator` is just a class from `@playwright/test`.

## Real-world example

A well-built design system app (with proper ARIA roles) can be automated almost entirely with `getByRole`; a legacy app with generic `<div>` soup usually forces heavier reliance on `getByTestId` and CSS fallbacks.

## Industry usage

Playwright's own documentation and most style guides (including this academy's) mandate `getByRole`/`getByTestId` first — teams that skip this often end up with brittle suites that break on every unrelated CSS refactor.

## Best practices

- Always try `getByRole` first — it also indirectly checks accessibility
- Reserve `page.locator('css=...')`/`xpath=...` for genuinely locator-less cases
- Add `data-testid` attributes to your own app's code when no semantic locator is possible
- Treat a "strict mode violation" error as useful feedback, not an annoyance — scope or filter the locator instead of grabbing `.first()` blindly

## Common mistakes

- Reaching for XPath by habit (from Selenium background) before trying semantic locators
- Storing the *result* of `page.locator()` calls and reusing them across unrelated pages/contexts
- Treating "matches multiple elements" errors as bugs instead of a signal to filter/scope
- Mixing locator strategies inconsistently across a file for the same kind of element

## Screenshot placeholder

`assets/locator-priority-pyramid.png` — pyramid diagram of the locator priority order.

## Playwright mapping

This lesson underlies [02-Built-in-Locators-getBy.md](./02-Built-in-Locators-getBy.md) and [03-Filtering-and-Chaining-Locators.md](./03-Filtering-and-Chaining-Locators.md), and every practical session from Day 03 onward.

## Practice exercises

1. On SauceDemo's login page, write a locator for the username field three different ways (placeholder, CSS, XPath) and compare readability.
2. Find one element on SauceDemo that has no obvious role/label and decide the best fallback strategy.

## Interview questions

1. Why is a Playwright Locator described as "lazy," and how does that enable auto-waiting?
2. What is Playwright's official locator priority order?
3. What does a "strict mode violation" error mean and how do you resolve it?

## Related lessons

- [02-Built-in-Locators-getBy.md](./02-Built-in-Locators-getBy.md)
- [03-Filtering-and-Chaining-Locators.md](./03-Filtering-and-Chaining-Locators.md)
- [Day 03 — Locators](../01-Roadmap/Day-03-Locators.md)

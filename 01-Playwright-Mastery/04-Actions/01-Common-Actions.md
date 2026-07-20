# Common Actions

## What

The core set of Playwright actions that interact with elements: `click()`, `dblclick()`, `fill()`, `check()`/`uncheck()`, `selectOption()`, `hover()`, `focus()`.

## Why

Locating an element (Day 03) is only half the job — actions are how a test actually drives the app the way a real user would, and each action runs Playwright's actionability checks (visible, stable, enabled, receives events) automatically before acting.

## When

Every time a test needs to change application state: submit a form, add an item to a cart, toggle a setting, navigate via a link.

## Where

Used in nearly every test in this course from Day 04 onward, and in every framework module built later.

## Advantages

- Auto-waits for actionability, removing most manual wait code
- Consistent API across all element types (buttons, inputs, selects, checkboxes)
- Options like `{ force: true }`, `{ timeout }`, `{ trial: true }` give escape hatches for edge cases

## Disadvantages

- `{ force: true }` bypasses actionability checks and can mask real bugs if overused
- `fill()` sets a value directly and does not fire every individual keystroke event some JS-heavy widgets expect (use `pressSequentially()` for those)

## Syntax

```javascript
await page.getByRole('button', { name: 'Login' }).click();
await page.getByRole('button', { name: 'Add' }).dblclick();
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByLabel('Remember me').check();
await page.getByLabel('Remember me').uncheck();
await page.locator('.product_sort_container').selectOption('lohi');
await page.getByText('Menu').hover();
await page.getByPlaceholder('Username').focus();
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('drive a full sort + add-to-cart flow with common actions', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.locator('.product_sort_container').selectOption('lohi');
  await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});
```

## TypeScript equivalent

```typescript
await page.locator('.product_sort_container').selectOption('lohi');
```

Action methods are identical between JS and TS — only import/type annotations differ.

## Real-world example

E-commerce sort/filter controls (`selectOption`), settings toggles (`check`/`uncheck`), and menu hover reveals (`hover`) appear in nearly every real production app.

## Industry usage

Teams standardize on `fill()` over `pressSequentially()` for performance in large suites, reserving `pressSequentially()` for autocomplete/masked-input widgets that specifically need per-keystroke events.

## Best practices

- Use `fill()` for standard text inputs; reserve `pressSequentially()` for keystroke-sensitive widgets
- Add a short assertion immediately after a meaningful action to fail close to the cause
- Avoid `{ force: true }` unless you fully understand and accept why the actionability check is failing
- Use `selectOption()` (not click-based hacks) for native `<select>` elements

## Common mistakes

- Using `{ force: true }` as a first fix for a flaky click instead of investigating actionability
- Calling `.click()` on an element that is actually a native `<select>` (should be `selectOption()`)
- Forgetting `await` before an action, causing the test to race ahead of the browser
- Chaining many actions with no assertions in between, making failures hard to localize
- Not distinguishing custom dropdown widgets (need clicks) from native `<select>` (needs `selectOption`)

## Screenshot placeholder

`assets/actions-checkability-flow.png` — flow diagram of actionability checks before an action executes.

## Playwright mapping

Actions combine with Day 03 locators and Day 05 assertions to form the Arrange-Act-Assert loop used in every test in this course.

## Practice exercises

1. Automate all four SauceDemo sort options using `selectOption()` and assert the resulting first item each time.
2. Write a test that adds and then removes the same product using `click()` twice.

## Interview questions

1. What actionability checks does Playwright perform before a `click()`?
2. Difference between `fill()` and `pressSequentially()`, with an example of when each is correct.
3. Why is `{ force: true }` risky, and when might it legitimately be needed?

## Related lessons

- [02-Keyboard-Mouse-and-Forms.md](./02-Keyboard-Mouse-and-Forms.md)
- [Day 04 — Actions and Navigation](../01-Roadmap/Day-04-Actions-and-Navigation.md)

## Examples

- [`examples/common-actions.spec.js`](./examples/common-actions.spec.js)

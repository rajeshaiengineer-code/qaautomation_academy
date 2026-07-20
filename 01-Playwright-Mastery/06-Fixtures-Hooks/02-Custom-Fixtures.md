# Custom Fixtures

## What

Named, injectable, auto-torn-down dependencies created with `base.test.extend({ name: async ({ deps }, use) => {...} })`. Built-in fixtures like `page`, `context`, `browser`, and `request` follow the exact same mechanism.

## Why

Once setup logic (like login) is duplicated across several spec files, a custom fixture becomes the DRY, composable alternative to copy-pasting `beforeEach` blocks everywhere — and fixtures can depend on other fixtures.

## When

Promote a `beforeEach` block to a fixture once it's reused across 2-3+ files, or once you need multiple variants (e.g., `loggedInPage`, `problemUserPage`) selectable per test file.

## Where

Used throughout this academy from [Day 06](../01-Roadmap/Day-06-Fixtures-and-Hooks.md) onward, and is the direct mechanism the [POM Framework module](../../03-Playwright-POM-Framework/README.md) uses to inject page objects.

## Advantages

- Composable — fixtures can depend on other fixtures
- Lazy — only created when a test actually asks for it as a parameter
- Automatic teardown after `use()` resolves, even on failure
- Scoped per-test or per-worker as needed

## Disadvantages

- Slightly more upfront ceremony than a quick `beforeEach`
- Overusing worker-scoped fixtures for test-specific state causes cross-test pollution

## Syntax

```javascript
// fixtures/loggedInPage.fixture.js
const base = require('@playwright/test');

exports.test = base.test.extend({
  loggedInPage: async ({ page }, use) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await use(page); // hand the page to the test
    // optional teardown code goes here, after use()
  },
});
exports.expect = base.expect;
```

## Example

```javascript
// fixtures/saucedemo.fixture.js
const base = require('@playwright/test');

exports.test = base.test.extend({
  loggedInPage: async ({ page }, use) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await use(page);
  },

  // A fixture that depends on another fixture:
  cartWithOneItem: async ({ loggedInPage }, use) => {
    await loggedInPage.locator('.inventory_item').first()
      .getByRole('button', { name: 'Add to cart' }).click();
    await use(loggedInPage);
  },
});
exports.expect = base.expect;
```

```javascript
// tests/cart-fixture.spec.js
const { test, expect } = require('../fixtures/saucedemo.fixture');

test('cart already has one item via composed fixtures', async ({ cartWithOneItem }) => {
  await expect(cartWithOneItem.locator('.shopping_cart_badge')).toHaveText('1');
});
```

## TypeScript equivalent

```typescript
import { test as base } from '@playwright/test';
import type { Page } from '@playwright/test';

export const test = base.extend<{ loggedInPage: Page }>({
  loggedInPage: async ({ page }, use) => {
    await page.goto('/');
    await use(page);
  },
});
```

TS requires an explicit fixture-type map; the runtime logic is identical to JS.

## Real-world example

Production POM frameworks define one fixture per page object (`loginPage`, `inventoryPage`, `cartPage`) plus role-based fixtures (`adminPage`, `customerPage`) — every spec file simply requests the fixtures it needs.

## Industry usage

This exact `test.extend()` mechanism is the backbone of the JS and TS [POM Framework](../../03-Playwright-POM-Framework/README.md) module later in the academy.

## Best practices

- Name fixtures after what they provide (`loggedInPage`), not implementation detail
- Keep one fixture concept per file under a dedicated `fixtures/` folder
- Compose fixtures (fixture depending on fixture) instead of duplicating setup logic
- Use `scope: 'worker'` only for expensive, safely-shareable, non-test-specific setup

## Common mistakes

- Forgetting to call `use(value)`, so the test never receives the fixture's value
- Sharing worker-scoped state (like a logged-in session) across tests that mutate it independently
- Writing a giant fixture that does five unrelated things instead of composing several small ones
- Not re-exporting `expect` alongside the extended `test`, causing import confusion in spec files

## Screenshot placeholder

`assets/fixture-dependency-graph.png` — diagram showing `cartWithOneItem` depending on `loggedInPage` depending on `page`.

## Playwright mapping

This is the exact foundation of Page Object fixtures in [03-Playwright-POM-Framework](../../03-Playwright-POM-Framework/README.md) — today's `loggedInPage` becomes tomorrow's `loginPage`/`inventoryPage` fixtures.

## Practice exercises

1. Build a `problemUserPage` fixture alongside `loggedInPage` and use both in separate tests in the same file.
2. Compose a third fixture, `checkoutReady`, depending on `cartWithOneItem`, that navigates to the checkout info step.

## Interview questions

1. Walk through the lifecycle of a custom fixture created with `test.extend()`.
2. Can one fixture depend on another? Give a concrete example.
3. What is fixture scope, and when would `worker` scope be appropriate vs risky?

## Related lessons

- [01-Hooks-Test-Lifecycle.md](./01-Hooks-Test-Lifecycle.md)
- [Day 06 — Fixtures and Hooks](../01-Roadmap/Day-06-Fixtures-and-Hooks.md)
- [07-Auth-Storage](../07-Auth-Storage/README.md)

## Examples

- [`examples/custom-fixture.fixture.js`](./examples/custom-fixture.fixture.js)
- [`examples/custom-fixture.spec.js`](./examples/custom-fixture.spec.js)

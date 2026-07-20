# Login and Storage State

## What

`storageState`: a JSON snapshot of a browser context's cookies and `localStorage`/`sessionStorage`, capturable after a real UI login and reloadable into new contexts to skip the login step entirely.

## Why

Logging in via the UI in every test is realistic but slow at scale. Capturing state once and reusing it cuts suite runtime dramatically for the majority of tests that merely *require* being logged in rather than testing login itself.

## When

Use storage state for any test that isn't specifically about the login flow. Keep a small number of real UI-login tests to verify the login form itself still works.

## Where

Used from [Day 07](../01-Roadmap/Day-07-Auth-and-Storage-State.md) onward and in every framework module afterward — POM, BDD, API, and Advanced Playwright all rely on this pattern for speed.

## Advantages

- Dramatically faster test runs at scale (skips real login network/UI round-trip)
- Reusable across many spec files and even across browser projects
- Supports multiple roles via multiple storage-state files

## Disadvantages

- Storage state files can contain sensitive session data — must be gitignored
- If the app's auth mechanism changes, storage state must be regenerated or tests silently start failing
- Doesn't replace the need for a small number of genuine login-flow tests

## Syntax

```javascript
// Save state after a real login
await page.context().storageState({ path: 'playwright/.auth/standard.json' });

// Reuse it for a whole project in playwright.config.js
use: { storageState: 'playwright/.auth/standard.json' }

// Or per-file/per-test:
test.use({ storageState: 'playwright/.auth/problem.json' });
```

## Example

```javascript
// tests/auth.setup.js
const { test } = require('@playwright/test');

test('authenticate as standard_user', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL(/inventory.html/);

  await page.context().storageState({ path: 'playwright/.auth/standard.json' });
});
```

```javascript
// tests/inventory-authenticated.spec.js
const { test, expect } = require('@playwright/test');

test.use({ storageState: 'playwright/.auth/standard.json' });

test('inventory is visible with zero login code', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.locator('.title')).toHaveText('Products');
});
```

## TypeScript equivalent

```typescript
test.use({ storageState: 'playwright/.auth/standard.json' });
```

## Real-world example

Any SaaS product with a login wall (dashboards, admin panels, banking portals) uses this pattern in its real test suite — logging in once per CI run instead of once per test can turn a 40-minute suite into a 6-minute one.

## Industry usage

This is considered a Playwright best practice and is explicitly documented and recommended by the Playwright team for any suite beyond a handful of tests.

## Best practices

- Keep exactly one or a few genuine UI-login tests; use storage state everywhere else
- Store the `.auth/` path in one shared constant, not repeated literals
- Regenerate storage state whenever auth changes; don't let stale files linger
- Gitignore `playwright/.auth/`

## Common mistakes

- Committing storage-state JSON files containing real session tokens
- Assuming storage state means login is "fully tested" — it isn't, without at least one real login test
- Forgetting `test.use({ storageState })` must be at the top level of a file (not inside a `test()` body)
- Sharing one role's storage state across tests that need a different permission level

## Screenshot placeholder

`assets/storage-state-file-contents.png` — annotated JSON snippet of a captured storage-state file.

## Playwright mapping

This lesson sets up the setup-project pattern in [02-Multi-Role-Auth-Projects.md](./02-Multi-Role-Auth-Projects.md) and directly powers [Day 07](../01-Roadmap/Day-07-Auth-and-Storage-State.md) and [Day 14](../01-Roadmap/Day-14-Mini-E2E-SauceDemo-Suite.md).

## Practice exercises

1. Capture storage state for `standard_user` and write a test that uses it with zero login code.
2. Deliberately corrupt the storage-state file and observe how the test fails, to understand the dependency.

## Interview questions

1. What exactly does `storageState` capture, and what does it not capture?
2. Why should storage-state files never be committed to version control?
3. How would you decide which tests should still perform a real UI login versus reuse storage state?

## Related lessons

- [02-Multi-Role-Auth-Projects.md](./02-Multi-Role-Auth-Projects.md)
- [Day 07 — Auth and Storage State](../01-Roadmap/Day-07-Auth-and-Storage-State.md)

## Examples

- [`examples/auth.setup.js`](./examples/auth.setup.js)
- [`examples/storage-state-reuse.spec.js`](./examples/storage-state-reuse.spec.js)

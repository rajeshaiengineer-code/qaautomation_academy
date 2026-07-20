# Day 06 — Fixtures and Hooks

## Learning objectives

- Use built-in test hooks: `beforeAll`, `beforeEach`, `afterEach`, `afterAll`
- Understand Playwright's built-in fixtures (`page`, `context`, `browser`, `request`)
- Create a custom fixture with `test.extend()` to remove repeated login code
- Understand fixture scope (`test` vs `worker`) and teardown ordering

## Estimated time

5–6 hours

## Theory

**Hooks** run code around tests: `beforeEach`/`afterEach` per test, `beforeAll`/`afterAll` once per worker/file. They are the traditional way to share setup, but Playwright's bigger idea is **fixtures**.

A **fixture** is a named, injectable dependency (like `page` or `context`) that Playwright creates lazily, only when a test declares it as a parameter, and tears down automatically afterward. Built-in fixtures you already use: `page`, `context`, `browser`, `browserName`, `request`.

You can define your **own** fixtures with `test.extend()` — this is how professional suites eliminate repeated login/setup code across dozens of files, and it is the direct ancestor of the Page Object fixtures you will build in the POM module.

```mermaid
flowchart LR
  extend[test_extend] --> newFixture[Custom_Fixture_e.g._loggedInPage]
  newFixture --> setup[Setup_Code_Runs_Once_Per_Test]
  setup --> yield[fixture_use_value]
  yield --> testBody[Test_Body_Receives_It]
  testBody --> teardown[Teardown_After_yield]
```

Fixture scope matters: `scope: 'test'` (default) creates a fresh instance per test; `scope: 'worker'` creates one instance shared by every test in that worker process — useful for expensive setup like starting a server, not for anything test-specific like login state.

## Practical Session

1. Refactor the repeated login `beforeEach` using a **hook** first (baseline):

   ```javascript
   const { test, expect } = require('@playwright/test');

   test.beforeEach(async ({ page }) => {
     await page.goto('/');
     await page.getByPlaceholder('Username').fill('standard_user');
     await page.getByPlaceholder('Password').fill('secret_sauce');
     await page.getByRole('button', { name: 'Login' }).click();
   });

   test('inventory loads after hook-based login', async ({ page }) => {
     await expect(page.locator('.title')).toHaveText('Products');
   });
   ```

2. Now replace it with a **custom fixture** in `fixtures/loggedInPage.fixture.js`:

   ```javascript
   // fixtures/loggedInPage.fixture.js
   const base = require('@playwright/test');

   exports.test = base.test.extend({
     loggedInPage: async ({ page }, use) => {
       await page.goto('/');
       await page.getByPlaceholder('Username').fill('standard_user');
       await page.getByPlaceholder('Password').fill('secret_sauce');
       await page.getByRole('button', { name: 'Login' }).click();
       await use(page); // hand control to the test
       // teardown code (if any) goes here, after use()
     },
   });
   exports.expect = base.expect;
   ```

3. Use it in `tests/fixtures-saucedemo.spec.js`:

   ```javascript
   const { test, expect } = require('../fixtures/loggedInPage.fixture');

   test('add to cart using the loggedInPage fixture', async ({ loggedInPage }) => {
     await loggedInPage.locator('.inventory_item').first()
       .getByRole('button', { name: 'Add to cart' }).click();
     await expect(loggedInPage.locator('.shopping_cart_badge')).toHaveText('1');
   });
   ```

4. Add a `beforeAll`/`afterAll` pair at the file level that logs `'Suite starting'` / `'Suite finished'` to see execution order relative to `beforeEach`.

## Revision

- Hooks (`beforeEach`/`afterAll`) vs fixtures (`test.extend`) — when each is appropriate
- Fixture lifecycle: setup → `use(value)` → test body → teardown
- `scope: 'test'` vs `scope: 'worker'`

## Homework

Create a second fixture, `cartWithOneItem`, that depends on `loggedInPage`, adds the first product to the cart, and yields the page. Use it in a test that opens the cart and asserts one item is present.

## Mini Project

Build `fixtures/saucedemo.fixture.js` exporting a merged fixture object with **two** custom fixtures: `loggedInPage` (standard_user) and `problemUserPage` (problem_user). Write two tests, one per fixture, both asserting the inventory page loaded — note in a comment how `problem_user` differs visually (broken images) even though login succeeds.

## Interview Questions

1. What is the difference between a Playwright hook and a Playwright fixture?
2. Walk through the lifecycle of a custom fixture created with `test.extend()`.
3. What is fixture scope and when would you use `worker` scope instead of `test` scope?
4. Why are fixtures considered more composable than `beforeEach` hooks for large suites?
5. Can a fixture depend on another fixture? Give an example.

## Common Mistakes

- Putting all setup logic in `beforeEach` even when it grows past 10-15 lines and is reused everywhere (should become a fixture)
- Forgetting to call `use(value)` inside a fixture function, so the test never receives it
- Giving a `worker`-scoped fixture per-test mutable state, causing cross-test pollution
- Not tearing down resources (e.g., closing an extra context) after `use()` in fixtures that open new browser resources

## Best Practices

- Promote repeated `beforeEach` logic to a named fixture once it's used in 3+ files
- Name fixtures after what they provide (`loggedInPage`, `apiContext`), not implementation detail
- Keep fixture files in a dedicated `fixtures/` folder, one concept per file
- Compose fixtures (fixture depending on fixture) instead of duplicating setup across fixtures

## Real-world Examples

Real frameworks define fixtures like `adminPage`, `customerPage`, and `apiToken` once, then every spec file simply asks for the fixture it needs — this is the backbone of the JS and TS POM frameworks covered in Phase 5 of this academy.

## Playwright mapping

Fixtures are the direct mechanism the [POM Framework module](../../03-Playwright-POM-Framework/README.md) uses to inject page objects into tests — today's `loggedInPage` fixture is a simplified preview of that pattern.

## Resources

- https://playwright.dev/docs/test-fixtures
- https://playwright.dev/docs/api/class-test#test-extend
- [../06-Fixtures-Hooks/](../06-Fixtures-Hooks/README.md)

## Related lessons

- Concept folder: [../06-Fixtures-Hooks/](../06-Fixtures-Hooks/README.md)

## Expected Outcome

You can convert repeated `beforeEach` setup into a reusable, composable fixture and explain fixture scope and lifecycle correctly.

## Daily Checklist

- [ ] Hook-based login test passing (baseline)
- [ ] `loggedInPage` fixture created and used
- [ ] `beforeAll`/`afterAll` ordering observed
- [ ] Homework `cartWithOneItem` fixture passing
- [ ] Mini project two-fixture file passing
- [ ] Interview questions answered aloud

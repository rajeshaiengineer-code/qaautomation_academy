# Hooks and Test Lifecycle

## What

Playwright Test's lifecycle hooks — `test.beforeAll`, `test.beforeEach`, `test.afterEach`, `test.afterAll` — that run setup/teardown code around your tests, scoped to a file (or a `test.describe()` block).

## Why

Most tests in a file share the same setup (navigate, log in) or need consistent teardown (clear data, close extra resources). Hooks centralize that instead of repeating it in every test body.

## When

Use `beforeEach` for setup every single test in a file/block needs. Use `beforeAll`/`afterAll` sparingly, only for expensive, safely-shareable setup (rarely test-specific state like login, which usually belongs in `beforeEach` or a fixture instead).

## Where

Used in almost every spec file across this course; the first place most learners meet a "shared setup" problem.

## Advantages

- Removes duplicated setup code across tests in a file
- `describe`-scoped hooks let different groups of tests in the same file have different setup
- Predictable execution order relative to tests

## Disadvantages

- `beforeAll` state can leak between tests if mutated, causing order-dependent flakiness
- Hooks don't compose as cleanly as fixtures once setup logic needs to be shared *across* multiple files

## Syntax

```javascript
test.describe('Inventory page', () => {
  test.beforeAll(async () => {
    // Runs once before all tests in this describe block (per worker)
  });

  test.beforeEach(async ({ page }) => {
    // Runs before every test in this block
    await page.goto('/');
  });

  test.afterEach(async ({ page }, testInfo) => {
    // Runs after every test; testInfo has status, title, etc.
  });

  test.afterAll(async () => {
    // Runs once after all tests in this block
  });
});
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test.describe('SauceDemo inventory', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  test.afterEach(async ({ page }, testInfo) => {
    console.log(`Finished "${testInfo.title}" with status: ${testInfo.status}`);
  });

  test('inventory title is visible', async ({ page }) => {
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('six products are listed', async ({ page }) => {
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });
});
```

## TypeScript equivalent

```typescript
test.beforeEach(async ({ page }) => {
  await page.goto('/');
});
```

## Real-world example

A settings page test suite commonly uses `beforeEach` to log in and navigate to Settings, then `afterEach` to reset any toggle back to its default so tests don't affect each other.

## Industry usage

Hooks are the first tool every team reaches for; fixtures (next lesson) become necessary once the same setup is needed across many files, or setup needs to be parameterized/composed.

## Best practices

- Keep `beforeEach` setup short and focused; promote to a fixture once it grows or repeats across files
- Never mutate shared state in `beforeAll` that individual tests then rely on being "clean"
- Use `testInfo` in `afterEach` for logging/screenshots conditionally on failure
- Scope hooks with `test.describe()` when different tests in one file need different setups

## Common mistakes

- Putting per-test state (like a fresh cart) in `beforeAll`, causing cross-test pollution
- Duplicating the same `beforeEach` block across many files instead of extracting a fixture
- Forgetting hooks run per test file/worker, not globally across the entire suite by default
- Not using `testInfo.status` in `afterEach` to conditionally capture extra diagnostics only on failure

## Screenshot placeholder

`assets/hooks-lifecycle-order.png` — diagram of beforeAll/beforeEach/test/afterEach/afterAll execution order.

## Playwright mapping

This lesson is the baseline that [02-Custom-Fixtures.md](./02-Custom-Fixtures.md) improves upon; both are used from [Day 06](../01-Roadmap/Day-06-Fixtures-and-Hooks.md) onward.

## Practice exercises

1. Add a `beforeEach` that logs in, and an `afterEach` that logs pass/fail status for each test.
2. Create two `describe` blocks in one file with different `beforeEach` setups (logged-in vs logged-out).

## Interview questions

1. What is the execution order of `beforeAll`, `beforeEach`, the test, `afterEach`, `afterAll`?
2. Why is `beforeAll` risky for per-test state like a login session?
3. When would you promote a `beforeEach` block into a custom fixture instead?

## Related lessons

- [02-Custom-Fixtures.md](./02-Custom-Fixtures.md)
- [Day 06 — Fixtures and Hooks](../01-Roadmap/Day-06-Fixtures-and-Hooks.md)

## Examples

- [`examples/hooks-lifecycle.spec.js`](./examples/hooks-lifecycle.spec.js)

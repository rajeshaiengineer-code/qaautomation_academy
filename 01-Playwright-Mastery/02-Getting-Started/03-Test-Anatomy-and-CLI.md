# Test Anatomy and the Playwright CLI

## What

The structure of a Playwright test file (`test()`, `expect()`, the `page` fixture) and the CLI commands used to run, debug, and inspect tests.

## Why

Every day of this course writes tests inside this same anatomy. Fluency with `test()`/`expect()` and the CLI flags (`--headed`, `--debug`, `--ui`, `--grep`) is what makes the rest of the course fast to work through instead of fighting the tool.

## When

Every single time you write or run a Playwright test — this is foundational, not a one-off topic.

## Where

Used in every spec file across every concept folder in this module and every framework module later in the academy.

## Advantages

- `test()` blocks are independent and parallelizable by default
- The `page` fixture is injected automatically — no manual driver setup
- Rich CLI flags cover writing (`codegen`), running (`test`), and debugging (`--debug`, `--ui`) in one tool

## Disadvantages

- The number of CLI flags can feel overwhelming at first
- Fixture-based dependency injection (`async ({ page }) => {}`) is a new mental model for engineers coming from callback- or driver-instance-based tools

## Syntax

```javascript
const { test, expect } = require('@playwright/test');

test.describe('Login feature', () => {
  test('valid credentials log in successfully', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory.html/);
  });
});
```

Key CLI commands:

| Command | Purpose |
|---------|---------|
| `npx playwright test` | Run all tests |
| `npx playwright test login.spec.js` | Run one file |
| `npx playwright test --headed` | Run with a visible browser window |
| `npx playwright test --debug` | Step through with the Inspector |
| `npx playwright test --ui` | Interactive UI mode (watch, time-travel) |
| `npx playwright test --grep @smoke` | Run tagged tests only |
| `npx playwright codegen saucedemo.com` | Record actions into generated code |
| `npx playwright show-report` | Open the last HTML report |

## TypeScript equivalent

```typescript
import { test, expect } from '@playwright/test';

test.describe('Login feature', () => {
  test('valid credentials log in successfully', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await expect(page).toHaveURL(/saucedemo/);
  });
});
```

## Real-world example

`npx playwright codegen` is commonly used by teams to bootstrap a first draft of a new test by literally clicking through the app — the generated code is then cleaned up to use recommended locators before committing.

## Industry usage

`--ui` mode (time-travel debugging) is a major reason teams prefer Playwright's built-in runner over wiring `@playwright/test`-style APIs into a third-party runner like Jest or Mocha.

## Best practices

- Group related tests with `test.describe()` for readable reports
- Use `--debug` or `--ui` instead of adding `console.log`/manual waits when a test misbehaves
- Use `codegen` for a first draft only — always refactor generated locators toward `getByRole`/`getByTestId`
- Keep test titles as clear sentences (`'valid credentials log in successfully'`), not vague (`'test1'`)

## Common mistakes

- Forgetting `await` before `test()` callback's Playwright calls
- Never trying `--ui` mode and debugging purely by re-running and reading terminal output
- Committing raw, unrefactored `codegen` output with brittle CSS/XPath selectors
- Using `test.describe()` purely for grouping without ever using `beforeEach` inside it, missing an easy win for shared setup

## Screenshot placeholder

`assets/playwright-ui-mode.png` — screenshot of `--ui` mode's time-travel timeline.

## Playwright mapping

This is the literal syntax used in every practical session across Days 01–15 and every example file in this module.

## Practice exercises

1. Run any existing spec with `--debug` and step through it one action at a time.
2. Use `codegen` against SauceDemo, then refactor the generated locators to `getByRole`/`getByPlaceholder`.
3. Group three related tests under one `test.describe()` block.

## Interview questions

1. What is injected into a test via `async ({ page }) => {}` and how does that mechanism work?
2. What is the difference between `--headed`, `--debug`, and `--ui`?
3. What does `codegen` do, and why should its output usually be refactored before committing?

## Related lessons

- [02-Installation-and-Project-Setup.md](./02-Installation-and-Project-Setup.md)
- [Day 01 — Install & First Test](../01-Roadmap/Day-01-Install-and-First-Test.md)

## Examples

- [`examples/first.spec.js`](./examples/first.spec.js)

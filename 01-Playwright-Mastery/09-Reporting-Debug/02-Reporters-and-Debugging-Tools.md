# Reporters and Debugging Tools

## What

Playwright's pluggable reporter system (`list`, `html`, `json`, `junit`, `dot`, or custom reporters, usable together as an array), plus interactive debugging tools: `--debug` (Inspector), `--ui` (UI mode), and `page.pause()`.

## Why

The right reporter format depends on the audience: humans want the HTML report; CI systems often want `junit` XML to integrate with dashboards; scripts want `json`. Debugging tools let you *see* what's happening instead of guessing from stack traces.

## When

Use `list` + `html` for local/day-to-day work. Add `junit`/`json` in CI when another system consumes the results. Use `--debug`/`--ui`/`page.pause()` any time a test's behavior is unclear.

## Where

Configured in `playwright.config.js`; used from [Day 09](../01-Roadmap/Day-09-Screenshots-Video-Tracing-and-Reporting.md) onward and throughout CI/CD pipelines later in the academy.

## Advantages

- Multiple reporters can run simultaneously (human report + machine-readable file)
- `--ui` mode gives a full time-travel debugging experience without extra tooling
- `page.pause()` drops into an interactive Inspector at an exact point in a test

## Disadvantages

- Too many reporters at once can slow down runs slightly and clutter output directories
- `--debug`/`--ui`/`page.pause()` are local-only conveniences — not meant for CI runs

## Syntax

```javascript
// playwright.config.js
reporter: [
  ['list'],
  ['html', { open: 'never' }],
  ['junit', { outputFile: 'results.xml' }],
],
```

```javascript
test('pause mid-test to inspect state', async ({ page }) => {
  await page.goto('/');
  await page.pause(); // opens the Inspector, execution halts here
  await page.getByRole('button', { name: 'Login' }).click();
});
```

```bash
npx playwright test --debug
npx playwright test --ui
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('debug-friendly test structure', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Uncomment the next line while debugging locally:
  // await page.pause();

  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory.html/);
});
```

## TypeScript equivalent

```typescript
reporter: [['list'], ['junit', { outputFile: 'results.xml' }]],
```

## Real-world example

A typical CI job runs `npx playwright test --reporter=list,junit` so both a human-readable console log and a machine-readable JUnit file (consumed by Jenkins/GitHub Actions test reporting) are produced from a single run.

## Industry usage

`junit` output is the most common way Playwright results integrate with dashboards (Jenkins, Azure DevOps, GitHub Actions test summaries) covered later in the [CI/CD module](../../10-CI-CD/README.md).

## Best practices

- Combine `list` (console) with `html` (human report) for local development
- Add `junit`/`json` reporters only when another system actually consumes them
- Never commit `page.pause()` calls — comment them out or remove before pushing
- Use `--ui` mode as your default debugging tool before reaching for manual `console.log`

## Common mistakes

- Committing an active `page.pause()` call, freezing CI runs indefinitely
- Configuring five reporters "just in case" with no consumer for most of them
- Relying only on terminal output and never opening the HTML report
- Not knowing `--ui` mode exists and debugging the slow, old-fashioned way (re-run + guess)

## Screenshot placeholder

`assets/playwright-ui-mode-debugging.png` — UI mode showing the action timeline and DOM snapshot side by side.

## Playwright mapping

This lesson closes out [09-Reporting-Debug](./README.md) and feeds directly into the [CI/CD module](../../10-CI-CD/README.md) later in the academy.

## Practice exercises

1. Configure three reporters simultaneously and inspect each output format.
2. Use `page.pause()` deliberately mid-test, inspect state in the Inspector, then resume.

## Interview questions

1. Why would a team configure multiple reporters at once?
2. What is the difference between `--debug` and `--ui` mode?
3. Why should `page.pause()` never be committed to a shared branch?

## Related lessons

- [01-Screenshots-Video-Trace.md](./01-Screenshots-Video-Trace.md)
- [Day 09 — Screenshots, Video, Tracing, and Reporting](../01-Roadmap/Day-09-Screenshots-Video-Tracing-and-Reporting.md)
- [10-CI-CD](../../10-CI-CD/README.md)

## Examples

- [`examples/reporters-and-debug.spec.js`](./examples/reporters-and-debug.spec.js)

# Screenshots, Video, and Trace

## What

Playwright's three layered diagnostic artifacts: **screenshots** (single image), **video** (full recording), and **trace** (a rich, interactive timeline of actions, DOM snapshots, console, and network).

## Why

When a test fails — especially in CI, where you can't watch it live — these artifacts are the only evidence you have. Choosing the right level of diagnostic capture balances information richness against storage/performance cost.

## When

Capture screenshots for lightweight documentation or quick failure snapshots. Use video for timing/animation-related bugs. Use trace whenever you need to actually debug a failure step by step, especially in CI.

## Where

Configured once in `playwright.config.js` (`use: { screenshot, video, trace }`), used across every test in this course from [Day 09](../01-Roadmap/Day-09-Screenshots-Video-Tracing-and-Reporting.md) onward.

## Advantages

- Screenshots: cheap, instant visual proof
- Video: shows real-time behavior, useful for animation/timing bugs
- Trace: richest artifact — DOM snapshot per action, network log, console log, all interactive in Trace Viewer

## Disadvantages

- Capturing all three always-on bloats CI storage and slows runs
- Video/trace are only genuinely useful when reviewed — teams that never open them get little value from the storage cost

## Syntax

```javascript
// playwright.config.js
use: {
  screenshot: 'only-on-failure', // 'off' | 'on' | 'only-on-failure'
  video: 'retain-on-failure',    // 'off' | 'on' | 'retain-on-failure'
  trace: 'on-first-retry',       // 'off' | 'on' | 'retain-on-failure' | 'on-first-retry'
},
```

```javascript
// manual capture inside a test
await page.screenshot({ path: 'test-results/manual.png', fullPage: true });
await locator.screenshot({ path: 'test-results/element.png' });
```

```bash
npx playwright show-report
npx playwright show-trace test-results/.../trace.zip
```

## Example

```javascript
const { test, expect } = require('@playwright/test');

test('manual screenshot for documentation', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.screenshot({ path: 'test-results/login-page.png', fullPage: true });

  await expect(page.locator('.login_logo')).toBeVisible();
});
```

## TypeScript equivalent

```typescript
await page.screenshot({ path: 'test-results/login-page.png', fullPage: true });
```

## Real-world example

CI pipelines almost universally set `trace: 'on-first-retry'` so the first retry of a failing test captures a full trace, while passing tests and first attempts stay lightweight.

## Industry usage

The Playwright team's own guidance (and this academy's Day 09) recommends `retain-on-failure`/`on-first-retry` as the default balance of cost vs. debuggability for real CI pipelines.

## Best practices

- Default to failure-only capture in CI and locally
- Review the trace *before* guessing at a flaky failure's cause
- Name manual documentation screenshots descriptively
- Publish the HTML report (and traces) as a CI artifact for the whole team

## Common mistakes

- Leaving `video: 'on'`/`trace: 'on'` permanently enabled, bloating storage
- Debugging purely from terminal output, ignoring the much richer trace
- Not using `fullPage: true` when the full page context was actually needed
- Never opening the HTML report at all after a CI failure

## Screenshot placeholder

`assets/trace-viewer-timeline.png` — Trace Viewer showing a step-by-step action timeline.

## Playwright mapping

This lesson underlies [02-Reporters-and-Debugging-Tools.md](./02-Reporters-and-Debugging-Tools.md) and is the primary debugging toolkit used from [Day 09](../01-Roadmap/Day-09-Screenshots-Video-Tracing-and-Reporting.md) forward.

## Practice exercises

1. Deliberately fail a test, capture its trace, and step through every action in Trace Viewer.
2. Take a full-page and an element-level screenshot in the same test.

## Interview questions

1. What's the practical information difference between a screenshot, a video, and a trace?
2. What do `retain-on-failure` and `on-first-retry` mean, and why prefer them for CI?
3. How do you open a trace file generated in a CI run, locally?

## Related lessons

- [02-Reporters-and-Debugging-Tools.md](./02-Reporters-and-Debugging-Tools.md)
- [Day 09 — Screenshots, Video, Tracing, and Reporting](../01-Roadmap/Day-09-Screenshots-Video-Tracing-and-Reporting.md)

## Examples

- [`examples/screenshots-and-trace.spec.js`](./examples/screenshots-and-trace.spec.js)

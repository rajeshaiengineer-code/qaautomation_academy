# Day 09 — Screenshots, Video, Tracing, and Reporting

## Learning objectives

- Capture screenshots (full page, element-level, on-failure) deliberately and automatically
- Enable video recording and understand when it's worth the disk cost
- Record and view a Playwright **Trace** to debug a failure step by step
- Configure and read the built-in HTML reporter, plus alternate reporters (`list`, `json`, `junit`)

## Estimated time

4–5 hours

## Theory

Playwright's diagnostics are layered, from cheapest to richest:

1. **Screenshot** — one image, cheapest, good for a quick visual snapshot
2. **Video** — full recording of the test, useful for timing/animation issues
3. **Trace** — the richest artifact: a timeline of every action, DOM snapshot at each step, console logs, and network activity, viewable interactively in Trace Viewer

Config-level settings (`use: { screenshot, video, trace }`) control when these are captured automatically: `'off'`, `'on'`, `'retain-on-failure'`, `'on-first-retry'` are the most common values — `retain-on-failure`/`on-first-retry` keep runs fast while still capturing evidence for failures.

```mermaid
flowchart TB
  run[Test_Run] --> pass{Result}
  pass -- passed --> discard[Artifacts_Discarded_if_only-on-failure]
  pass -- failed --> keep[Screenshot_Video_Trace_Kept]
  keep --> report[HTML_Report]
  report --> traceViewer[Trace_Viewer]
```

## Practical Session

1. Set diagnostics to always-on temporarily to see the artifacts:

   ```javascript
   use: {
     screenshot: 'on',
     video: 'on',
     trace: 'on',
   },
   ```

2. Take a manual full-page and element screenshot inside a test:

   ```javascript
   const { test, expect } = require('@playwright/test');

   test('manual screenshots for documentation', async ({ page }) => {
     await page.goto('/');
     await page.screenshot({ path: 'test-results/login-page-full.png', fullPage: true });

     const loginBox = page.locator('.login_logo');
     await loginBox.screenshot({ path: 'test-results/login-logo.png' });

     await expect(loginBox).toBeVisible();
   });
   ```

3. Force a failing test on purpose (wrong locator), run it, then open the HTML report:

   ```bash
   npx playwright test --reporter=html
   npx playwright show-report
   ```

4. Open the trace for the failed test from the report ("Trace" tab or `npx playwright show-trace test-results/.../trace.zip`) and step through actions, DOM snapshots, and network calls.
5. Switch back diagnostics to `retain-on-failure` / `on-first-retry` for day-to-day work and explain why in a comment.
6. Add a second reporter for CI-style output: `reporter: [['list'], ['junit', { outputFile: 'results.xml' }]]`.

## Revision

- Screenshot vs video vs trace — cost and information tradeoffs
- Config values `'off' | 'on' | 'retain-on-failure' | 'on-first-retry'`
- How to open and read a Trace Viewer session

## Homework

Add `page.screenshot({ path: ..., fullPage: true })` calls at three points in the SauceDemo checkout flow (cart, checkout info, confirmation) purely for documentation purposes, and store them under `test-results/checkout-flow/`.

## Mini Project

Deliberately introduce one failing assertion in a checkout test, run the suite with trace `'on'`, open the trace, and write a short Markdown note (`day09-trace-findings.md`) describing exactly which step failed, what the DOM looked like at that point, and what the fix would be — then apply the fix and confirm the test passes.

## Interview Questions

1. What is the difference in information you get from a screenshot vs a video vs a trace?
2. What do `retain-on-failure` and `on-first-retry` mean, and why prefer them over `'on'` for local/CI runs?
3. How do you open and navigate a Playwright trace file?
4. What are the alternate built-in reporters and when would you use `junit` specifically?
5. Why might a team disable video recording for most CI runs but keep tracing enabled?

## Common Mistakes

- Leaving `video: 'on'` and `trace: 'on'` permanently, bloating CI artifact storage and slowing runs
- Debugging a flaky failure by only reading the console log, ignoring the much richer trace
- Not viewing the HTML report at all, relying purely on terminal pass/fail output
- Taking screenshots without `fullPage: true` when the full page context was actually needed

## Best Practices

- Default to `retain-on-failure`/`on-first-retry` for trace/video/screenshot in day-to-day and CI config
- Always check the trace before guessing at a flaky failure's cause
- Publish the HTML report as a CI artifact so any teammate can inspect a failure without re-running locally
- Name manual documentation screenshots descriptively (`checkout-step-2-confirmation.png`, not `img1.png`)

## Real-world Examples

CI pipelines almost universally publish the Playwright HTML report (and traces for failures) as a build artifact — this is usually the very first thing a QA engineer opens after a red build.

## Playwright mapping

Today's diagnostics are the primary debugging toolkit referenced throughout the rest of this course and reused heavily in [09-Reporting-Debug](../09-Reporting-Debug/README.md) and the CI/CD module later on.

## Resources

- https://playwright.dev/docs/trace-viewer
- https://playwright.dev/docs/test-reporters
- [../09-Reporting-Debug/](../09-Reporting-Debug/README.md)

## Related lessons

- Concept folder: [../09-Reporting-Debug/](../09-Reporting-Debug/README.md)

## Expected Outcome

You can configure and interpret screenshots, video, traces, and HTML/JUnit reports to debug failures without re-running tests blindly.

## Daily Checklist

- [ ] Manual screenshot test passing with saved images
- [ ] Deliberately failed test's trace opened and inspected
- [ ] Diagnostics reset to `retain-on-failure`/`on-first-retry`
- [ ] JUnit reporter configured
- [ ] Homework checkout documentation screenshots captured
- [ ] Mini project trace findings note written and fix applied
- [ ] Interview questions answered aloud

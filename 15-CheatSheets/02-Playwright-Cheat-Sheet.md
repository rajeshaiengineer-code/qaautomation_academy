# Playwright Cheat Sheet (Printable)

> Print-friendly one-page reference. Link to module for depth.

**Full module:** [01-Playwright-Mastery](../../01-Playwright-Mastery/README.md)

## CLI
```bash
npx playwright test
npx playwright test --headed --grep @smoke
npx playwright test --project=chromium --shard=1/2
npx playwright show-report
npx playwright show-trace trace.zip
```

## Locators (priority)
`getByRole` · `getByLabel` · `getByPlaceholder` · `getByTestId` · `getByText` · CSS last

## Actions
`click` `fill` `press` `selectOption` `check` `setInputFiles` `hover`

## Assertions
`await expect(loc).toBeVisible()` · `toHaveText` · `toHaveURL` · `expect.soft`

## Navigation
`page.goto('/path')` · `waitForURL` · `waitForLoadState('networkidle')`

## Network
`page.route()` · `route.fulfill()` · `waitForResponse()`

## Auth
`storageState` · setup project · `context.storageState({ path })`

## Config
`baseURL` · `retries` · `workers` · `projects` · `reporter`

## Debug
`--debug` · `page.pause()` · trace `on-first-retry` · screenshot `only-on-failure`

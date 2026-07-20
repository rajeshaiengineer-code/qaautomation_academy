# Playwright Interview Questions (100)

**Module home:** [01-Playwright-Mastery](../../01-Playwright-Mastery/README.md)

Study canonical lessons before drilling. Each question includes a short **answer cue** — expand in your own words in interviews.

## Core Concepts

### Q1. What is Playwright and how does it differ from Selenium?

**Answer cue:** Cross-browser, auto-wait, trace, single API; Selenium WebDriver protocol, manual waits common.

### Q2. Explain Playwright's auto-waiting model.

**Answer cue:** Actions/assertions retry until timeout; locators re-query DOM.

### Q3. What is a Locator vs ElementHandle?

**Answer cue:** Locator lazy/re-evaluated; ElementHandle stale snapshot — prefer locators.

### Q4. Why use test isolation in Playwright?

**Answer cue:** Fresh context per test — cookies/storage don't leak.

### Q5. What browsers does Playwright support?

**Answer cue:** Chromium, Firefox, WebKit — bundled builds.

### Q6. What is the role of playwright.config.js?

**Answer cue:** Global timeout, projects, reporters, baseURL, workers.

### Q7. Difference between page.goto and navigation click?

**Answer cue:** goto direct URL; click triggers app routing — wait for URL/load state appropriately.

### Q8. What is baseURL?

**Answer cue:** Prefix for relative navigation in tests.

### Q9. How do you run a single test file?

**Answer cue:** npx playwright test path/to/file.spec.js

### Q10. How do you run tests in headed mode?

**Answer cue:** --headed flag or headed: true in config.

## Locators

### Q11. Locator priority order in Playwright?

**Answer cue:** getByRole, label, placeholder, alt, title, testId, text; CSS/XPath last.

### Q12. What is strict mode?

**Answer cue:** Locator must match exactly one element or throw.

### Q13. How to filter locators?

**Answer cue:** .filter({ hasText }), .filter({ has: locator })

### Q14. Chain locators — why scope?

**Answer cue:** Narrow search within container — reduce ambiguity.

### Q15. getByRole options name vs exact?

**Answer cue:** name string/regex; exact true for full match.

### Q16. When use getByTestId?

**Answer cue:** Stable contract with devs data-testid — not user-visible.

### Q17. Common strict mode violation fix?

**Answer cue:** Narrow locator, use filter, getByRole with name.

### Q18. Difference getByText vs getByRole('heading')?

**Answer cue:** Text any element; role semantic accessibility.

### Q19. How to locate iframe content?

**Answer cue:** frameLocator('iframe').getByRole(...)

### Q20. Avoid XPath when?

**Answer cue:** Prefer semantic; XPath for legacy/no a11y.

## Actions

### Q21. How to fill vs type?

**Answer cue:** fill clears and sets; type simulates keystrokes.

### Q22. click vs dispatchEvent?

**Answer cue:** click real user interaction with actionability checks.

### Q23. How handle file upload?

**Answer cue:** setInputFiles on input[type=file].

### Q24. Select dropdown options?

**Answer cue:** selectOption by value/label/index.

### Q25. Keyboard press combo?

**Answer cue:** page.keyboard.press('Control+Or') or locator.pressSequentially.

### Q26. Hover purpose in tests?

**Answer cue:** Reveal menus/tooltips — ensure visible before click.

### Q27. Double-click?

**Answer cue:** locator.dblclick()

### Q28. Drag and drop?

**Answer cue:** dragTo target locator.

### Q29. How to accept dialog?

**Answer cue:** page.on('dialog', d => d.accept()) before action.

### Q30. Download files?

**Answer cue:** waitForEvent('download') then saveAs.

## Assertions

### Q31. Web-first assertion example?

**Answer cue:** await expect(locator).toBeVisible()

### Q32. Soft assertions use case?

**Answer cue:** Collect multiple failures before throw — expect.soft.

### Q33. toHaveText vs toContainText?

**Answer cue:** Exact vs substring.

### Q34. toHaveURL patterns?

**Answer cue:** String, regex, or baseURL-relative.

### Q35. Polling assertions?

**Answer cue:** expect.poll(async () => ...)

### Q36. Negation?

**Answer cue:** await expect(locator).not.toBeVisible()

### Q37. Auto-retry timeout config?

**Answer cue:** expect.timeout in config or per expect.

### Q38. Assert API response with UI?

**Answer cue:** Promise.all navigation + expect response.

### Q39. Screenshot assertion?

**Answer cue:** toHaveScreenshot visual comparison.

### Q40. Compare toHaveCount?

**Answer cue:** List length for cart items etc.

## Fixtures & Hooks

### Q41. Built-in fixtures?

**Answer cue:** page, context, browser, browserName, request, etc.

### Q42. test.beforeEach use?

**Answer cue:** Setup per test — navigate, seed.

### Q43. test.afterAll caution?

**Answer cue:** Runs once per describe — no page if already closed.

### Q44. Custom fixture pattern?

**Answer cue:** extend base test with workerScope/page scope setup.

### Q45. Worker-scoped fixture?

**Answer cue:** Shared expensive setup across parallel workers.

### Q46. Global setup file?

**Answer cue:** playwright.config globalSetup — auth once.

### Q47. test.step purpose?

**Answer cue:** Report hierarchy and timing in trace.

### Q48. Serial mode?

**Answer cue:** test.describe.configure({ mode: 'serial' }) dependent tests.

### Q49. Skip vs fixme?

**Answer cue:** skip intentional; fixme known bug track.

### Q50. Tag tests?

**Answer cue:** @smoke in title or annotation grep.

## Auth & Storage

### Q51. storageState saves what?

**Answer cue:** Cookies + localStorage snapshot JSON.

### Q52. Reuse auth across tests?

**Answer cue:** config storageState or fixture loads JSON.

### Q53. auth.setup project pattern?

**Answer cue:** Setup project writes state; tests depend on it.

### Q54. Multi-role testing?

**Answer cue:** Multiple projects different storageState files.

### Q55. When not to reuse state?

**Answer cue:** Tests that mutate auth or need clean session.

### Q56. Login once strategy?

**Answer cue:** globalSetup or setup project + dependency.

### Q57. Clear cookies between tests?

**Answer cue:** New context default — or context.clearCookies().

### Q58. HTTP auth?

**Answer cue:** httpCredentials in config.

### Q59. OAuth real login in CI?

**Answer cue:** Secrets + dedicated setup; avoid in every test.

### Q60. Session expiry test approach?

**Answer cue:** Mock time or wait with short TTL test env.

## Network & API

### Q61. page.route purpose?

**Answer cue:** Intercept/modify/abort network requests.

### Q62. route.fulfill mock JSON?

**Answer cue:** status, contentType, body JSON.stringify.

### Q63. Wait for API response?

**Answer cue:** page.waitForResponse(url => ...).

### Q64. APIRequestContext vs page.request?

**Answer cue:** Standalone API testing without browser.

### Q65. Assert POST body?

**Answer cue:** Intercept route and check postDataJSON().

### Q66. HAR recording?

**Answer cue:** recordHar in context options.

### Q67. Block third-party ads?

**Answer cue:** route.abort for analytics domains.

### Q68. GraphQL mock?

**Answer cue:** fulfill with data shape matching query.

### Q69. Sync UI after mock?

**Answer cue:** Trigger action after route setup before click.

### Q70. API test + UI test split?

**Answer cue:** API for data setup; UI for user journey.

## Config & Parallel

### Q71. workers option?

**Answer cue:** Parallel test files — CPU cores default.

### Q72. fullyParallel?

**Answer cue:** Tests in file parallel too.

### Q73. retries on CI?

**Answer cue:** retries: process.env.CI ? 2 : 0

### Q74. projects for browsers?

**Answer cue:** chromium/firefox/webkit configs.

### Q75. grep tags?

**Answer cue:** --grep @smoke --grep-invert @slow

### Q76. shard CLI?

**Answer cue:** --shard=1/3 for CI split.

### Q77. reporter html?

**Answer cue:** playwright-report folder open show-report.

### Q78. trace on-first-retry?

**Answer cue:** trace: 'on-first-retry' debug flakes.

### Q79. video retain-on-failure?

**Answer cue:** video: 'retain-on-failure'

### Q80. timeout test vs expect?

**Answer cue:** test timeout whole test; expect assertion retry.

## Reporting & Debug

### Q81. Show trace?

**Answer cue:** npx playwright show-trace trace.zip

### Q82. Debug mode?

**Answer cue:** PWDEBUG=1 or --debug

### Q83. Inspector?

**Answer cue:** Step through pause on action.

### Q84. console log from browser?

**Answer cue:** page.on('console', msg => ...)

### Q85. Screenshot on failure config?

**Answer cue:** screenshot: 'only-on-failure'

### Q86. Merge blob reports?

**Answer cue:** merge-reports after sharded blob.

### Q87. JUnit for CI?

**Answer cue:** reporter junit outputFile results.xml

### Q88. List tests without run?

**Answer cue:** npx playwright test --list

### Q89. UI Mode?

**Answer cue:** npx playwright test --ui

### Q90. Codegen?

**Answer cue:** codegen for recorder — edit before commit.

## Advanced

### Q91. Component testing?

**Answer cue:** @playwright/experimental-ct-react etc.

### Q92. Mobile emulation?

**Answer cue:** devices['iPhone 13'] in project use.

### Q93. Geolocation permissions?

**Answer cue:** context grantPermissions geolocation.

### Q94. Service workers?

**Answer cue:** May need route or wait for network idle carefully.

### Q95. Test generator from trace?

**Answer cue:** Not built-in — use codegen/trace review.

### Q96. Parallel against same user?

**Answer cue:** Isolate data or use unique accounts.

### Q97. Flaky test quarantine?

**Answer cue:** tag @quarantine fixme track in CI.

### Q98. Visual regression baseline?

**Answer cue:** Update snapshots --update-snapshots.

### Q99. Accessibility scan?

**Answer cue:** axe-core integration @axe-core/playwright.

### Q100. Docker run tests?

**Answer cue:** mcr.microsoft.com/playwright image match version.


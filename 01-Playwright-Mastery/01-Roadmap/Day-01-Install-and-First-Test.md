# Day 01 — Install Playwright and Write Your First Test

## Learning objectives

- Install Playwright with the official scaffolding tool and understand what it generates
- Understand the Playwright Test runner's file layout (`tests/`, `playwright.config.js`)
- Write, run, and read the result of a first test against SauceDemo
- Use the Playwright CLI (`test`, `--headed`, `--debug`, `show-report`)

## Estimated time

4–5 hours

## Theory

Playwright is a Node.js library (also available for Python, Java, .NET) built by Microsoft for reliable end-to-end browser automation across Chromium, Firefox, and WebKit with one API. Unlike Selenium, Playwright ships its own **Test Runner** (`@playwright/test`), auto-waits for elements before interacting, and talks to browsers over a fast WebSocket-based protocol instead of the W3C WebDriver wire protocol — this is why Playwright tests are typically faster and less flaky out of the box.

Key building blocks you will use every day:

- **Browser** — a Chromium/Firefox/WebKit process
- **BrowserContext** — an isolated "incognito-like" session (cookies, storage) inside a browser
- **Page** — a single tab inside a context
- **Test runner** — discovers `*.spec.js` files, spins up a context+page per test, runs them in parallel workers

```mermaid
flowchart LR
  cli[npm_init_playwright] --> config[playwright.config.js]
  config --> runner[Test_Runner]
  runner --> browser[Browser]
  browser --> context[BrowserContext]
  context --> page[Page]
  page --> assertions[Auto_Waiting_Assertions]
```

Installing creates: `playwright.config.js`, a `tests/` folder with an example spec, and a `tests-examples/` folder. Browsers (Chromium, Firefox, WebKit) are downloaded into a local cache the first time.

## Practical Session

1. Create a new folder, e.g. `pw-mastery-day01`, and initialize a Node project:

   ```bash
   npm init -y
   npm init playwright@latest
   ```

   Choose: JavaScript, `tests` folder, add GitHub Actions workflow = No (for now).

2. Delete the generated example spec and create `tests/saucedemo-login.spec.js`:

   ```javascript
   // tests/saucedemo-login.spec.js
   const { test, expect } = require('@playwright/test');

   test('standard_user can log in to SauceDemo', async ({ page }) => {
     // 1. Navigate to the app under test
     await page.goto('https://www.saucedemo.com');

     // 2. Fill the login form
     await page.getByPlaceholder('Username').fill('standard_user');
     await page.getByPlaceholder('Password').fill('secret_sauce');
     await page.getByRole('button', { name: 'Login' }).click();

     // 3. Assert we landed on the inventory page
     await expect(page).toHaveURL(/inventory.html/);
     await expect(page.locator('.title')).toHaveText('Products');
   });
   ```

3. Run it three ways and compare output:

   ```bash
   npx playwright test
   npx playwright test --headed
   npx playwright test --debug
   ```

4. Open the HTML report: `npx playwright show-report`.

5. Break the test on purpose (wrong password) and read the failure trace/screenshot in the report.

## Revision

- Browser vs BrowserContext vs Page hierarchy
- What `npm init playwright@latest` generates and why
- `npx playwright test` vs `--headed` vs `--debug` vs `--ui`

## Homework

Write a second test `tests/saucedemo-locked-out.spec.js` that logs in as `locked_out_user` and asserts the error banner text `Epic sadface: Sorry, this user has been locked out.` is visible.

## Mini Project

Create a `tests/smoke.spec.js` file containing **three** independent tests: successful login, locked-out login, and a failed login with an empty password. Each test must be fully independent (no shared state) and pass when run with `npx playwright test smoke.spec.js`.

## Interview Questions

1. What is Playwright and how is it different from Selenium WebDriver?
2. Explain the relationship between Browser, BrowserContext, and Page.
3. What does `npm init playwright@latest` set up for you?
4. What is the difference between `npx playwright test --headed` and `--debug`?
5. Why does Playwright ship browser binaries instead of relying on the ones installed on your OS?

## Common Mistakes

- Running `npx playwright test` before browsers finish downloading and assuming the install is broken
- Hardcoding absolute file paths instead of using the config-relative `tests/` folder
- Writing assertions on `page.url()` string equality instead of `toHaveURL` (misses trailing params/regex flexibility)
- Forgetting `await` in front of Playwright API calls, causing tests to "pass" for the wrong reason

## Best Practices

- Use `getByRole` / `getByPlaceholder` / `getByLabel` locators over CSS/XPath from day one
- Keep one behavior per test; avoid mega-tests that check five unrelated things
- Always `await` every Playwright action and assertion
- Commit `playwright.config.js` but gitignore `test-results/`, `playwright-report/`

## Real-world Examples

Every professional Playwright suite starts exactly this way: `npm init playwright@latest`, then a smoke test that proves login works before anything else is automated. Teams often keep a single "canary" login test tagged `@smoke` that runs on every commit.

## Playwright mapping

This entire day **is** Playwright — the CLI, the config file, and the test runner you will use for the rest of the course.

## Resources

- https://playwright.dev/docs/intro
- https://playwright.dev/docs/writing-tests
- [../02-Getting-Started/](../02-Getting-Started/README.md)

## Related lessons

- Concept folder: [../02-Getting-Started/](../02-Getting-Started/README.md)

## Expected Outcome

You can install Playwright from scratch, explain what the scaffold created, write an independent test against SauceDemo, and read a failure report.

## Daily Checklist

- [ ] Playwright installed and browsers downloaded
- [ ] First login test passing against SauceDemo
- [ ] Report viewed with `show-report`
- [ ] Homework locked-out test passing
- [ ] Mini project smoke suite (3 tests) passing
- [ ] Interview questions answered aloud

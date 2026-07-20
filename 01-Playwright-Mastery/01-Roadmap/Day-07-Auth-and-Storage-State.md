# Day 07 — Authentication and Storage State

## Learning objectives

- Understand why logging in through the UI in every test is slow and wasteful
- Save and reuse authenticated session state with `storageState`
- Configure a Playwright **setup project** that logs in once per run
- Handle multiple user roles (standard, problem, performance_glitch users on SauceDemo)

## Estimated time

5–6 hours

## Theory

Logging in through the UI is realistic but expensive if done in every single test. Playwright's `storageState` API captures cookies and `localStorage`/`sessionStorage` after login and can be reloaded instantly into a new `BrowserContext` — skipping the UI login entirely for tests that don't need to test login itself.

The recommended pattern is a **setup project**: a special Playwright project that runs first, performs login once, and writes state to a JSON file; all other projects declare it as a `dependency` and load that file via `storageState` in `use`.

```mermaid
flowchart LR
  setupProject[Setup_Project_login.setup.js] --> stateFile[storageState.json]
  stateFile --> chromiumProject[Project_chromium]
  stateFile --> firefoxProject[Project_firefox]
  chromiumProject --> tests[Regular_Tests_Skip_UI_Login]
```

For apps with multiple roles, save **one storage-state file per role** (e.g., `playwright/.auth/standard.json`, `playwright/.auth/problem.json`) and pick the right one per project or per test file.

## Practical Session

1. Create `tests/auth.setup.js`:

   ```javascript
   const { test } = require('@playwright/test');

   test('authenticate as standard_user', async ({ page }) => {
     await page.goto('/');
     await page.getByPlaceholder('Username').fill('standard_user');
     await page.getByPlaceholder('Password').fill('secret_sauce');
     await page.getByRole('button', { name: 'Login' }).click();
     await page.waitForURL(/inventory.html/);

     await page.context().storageState({ path: 'playwright/.auth/standard.json' });
   });
   ```

2. Update `playwright.config.js` to add a setup project and a dependency:

   ```javascript
   projects: [
     { name: 'setup', testMatch: /auth\.setup\.js/ },
     {
       name: 'chromium',
       use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/standard.json' },
       dependencies: ['setup'],
     },
   ],
   ```

3. Write `tests/inventory-authenticated.spec.js` with **no login code at all**:

   ```javascript
   const { test, expect } = require('@playwright/test');

   test('inventory is visible immediately, no login step needed', async ({ page }) => {
     await page.goto('/inventory.html');
     await expect(page.locator('.title')).toHaveText('Products');
   });
   ```

4. Add `playwright/.auth/` to `.gitignore` — storage state files often contain session tokens.
5. Repeat the setup for `problem_user`, saving to `playwright/.auth/problem.json`, and write one test using it (via `test.use({ storageState: 'playwright/.auth/problem.json' })` in that spec file) to observe the site's intentionally broken images.

## Revision

- Why UI login per test does not scale, and what `storageState` solves
- Setup project + `dependencies` pattern
- Per-role storage state files and how to select one per spec file with `test.use()`

## Homework

Add a `performance_glitch_user` setup and storage file. Write a test that loads the inventory page using that state and measures (roughly, via `Date.now()` before/after `goto`) that the load is noticeably slower — document the observed delta in a comment.

## Mini Project

Build a small `auth/roles.js` module exporting a `ROLES` object mapping role name → storage state path (`standard`, `problem`, `performance_glitch`). Write a parametrized-style test file that loops over `Object.entries(ROLES)` and, for each, opens a fresh context with that storage state and asserts the inventory title is visible (problem/perf-glitch users still load the page, just with cosmetic/perf issues).

## Interview Questions

1. Why is reusing `storageState` faster and more reliable than logging in via the UI in every test?
2. Walk through how a Playwright setup project and `dependencies` work together.
3. What exactly does `storageState` capture, and what does it *not* capture (e.g., HttpOnly-related nuances, in-memory JS state)?
4. How would you support multiple user roles with different storage state files in one suite?
5. Why should `playwright/.auth/*.json` be gitignored?

## Common Mistakes

- Committing real storage-state JSON files (session tokens) to version control
- Sharing one storage-state file across roles that need different permissions, causing false positives
- Forgetting to add `dependencies: ['setup']` and wondering why storage state isn't applied
- Assuming storage-state login means "authentication behavior is never tested" — you still need at least one real UI-login test (Day 01) to prove the login form itself works

## Best Practices

- Keep exactly one or a few explicit UI-login tests; use storage state for everything else that merely *requires* being logged in
- One storage-state file per distinct role/permission level
- Regenerate storage state whenever the app's auth mechanism changes
- Store the `.auth/` folder path in one shared constant, not repeated string literals

## Real-world Examples

Nearly every real B2B/B2C suite with a login wall uses exactly this setup-project pattern; some apps additionally rotate storage state hourly/daily if sessions expire, wiring regeneration into CI.

## Playwright mapping

Storage-state setup projects are what make large parallel suites (Day 10) fast — without them, hundreds of tests would each pay the cost of a full UI login.

## Resources

- https://playwright.dev/docs/auth
- https://playwright.dev/docs/test-projects#dependencies
- [../07-Auth-Storage/](../07-Auth-Storage/README.md)

## Related lessons

- Concept folder: [../07-Auth-Storage/](../07-Auth-Storage/README.md)

## Expected Outcome

You can set up a login-once, reuse-everywhere authentication strategy for one or more user roles and explain its tradeoffs.

## Daily Checklist

- [ ] `auth.setup.js` created and storage state saved for standard_user
- [ ] Config updated with setup project + `dependencies`
- [ ] Authenticated test passing with zero UI login code
- [ ] `.auth/` gitignored
- [ ] Homework performance_glitch_user timing test done
- [ ] Mini project multi-role loop test passing
- [ ] Interview questions answered aloud

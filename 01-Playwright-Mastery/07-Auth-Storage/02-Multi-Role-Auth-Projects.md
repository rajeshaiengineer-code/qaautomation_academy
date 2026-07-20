# Multi-Role Auth with Setup Projects

## What

A `playwright.config.js` pattern where a dedicated **setup project** logs in (once per role) and every other project declares it as a `dependency`, automatically loading the right `storageState`.

## Why

Real apps often have multiple roles (admin, standard user, restricted user) with different permissions and UI. Encoding "log in as role X, then run these tests" directly in the config keeps role-based testing explicit and fast.

## When

Use this pattern once your suite needs more than one authenticated role, or once you want the setup/login step to be visibly separate from the regular test run in the report.

## Where

Common in admin dashboards, multi-tenant SaaS, and role-based access control (RBAC) testing; used from [Day 07](../01-Roadmap/Day-07-Auth-and-Storage-State.md) forward.

## Advantages

- Login runs exactly once per role per suite run, not once per test
- `dependencies` makes the relationship between setup and regular tests explicit and visible in the report
- Scales cleanly to N roles without duplicating login code

## Disadvantages

- Slightly more config complexity than a single-role setup
- All tests depending on a role's setup will fail together if that role's login breaks — good (catches it fast) but can look alarming in a report if not understood

## Syntax

```javascript
// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  projects: [
    { name: 'setup-standard', testMatch: /standard\.setup\.js/ },
    { name: 'setup-problem', testMatch: /problem\.setup\.js/ },

    {
      name: 'chromium-standard',
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/standard.json' },
      dependencies: ['setup-standard'],
      testMatch: /standard\/.*\.spec\.js/,
    },
    {
      name: 'chromium-problem',
      use: { ...devices['Desktop Chrome'], storageState: 'playwright/.auth/problem.json' },
      dependencies: ['setup-problem'],
      testMatch: /problem\/.*\.spec\.js/,
    },
  ],
});
```

## Example

```javascript
// tests/setup/standard.setup.js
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

```javascript
// tests/setup/problem.setup.js
const { test } = require('@playwright/test');

test('authenticate as problem_user', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('problem_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL(/inventory.html/);
  await page.context().storageState({ path: 'playwright/.auth/problem.json' });
});
```

## TypeScript equivalent

```typescript
{ name: 'setup-standard', testMatch: /standard\.setup\.ts/ }
```

Config structure and `dependencies` are identical between JS and TS.

## Real-world example

An HR system testing "employee view" vs "manager view" vs "admin view" of the same records is a textbook case for exactly this multi-role setup-project pattern.

## Industry usage

This is the standard Playwright pattern recommended for RBAC testing; larger frameworks sometimes generate setup projects dynamically from a role config list instead of one file per role.

## Best practices

- Name setup projects and their storage-state files consistently (`setup-<role>`, `<role>.json`)
- Keep one `*.setup.js` file per role, colocated in a `tests/setup/` folder
- Use `testMatch` to scope which spec files belong to which role/project
- Document which role each spec file/folder expects in its own README or file header comment

## Common mistakes

- Forgetting `dependencies: [...]` on a project, silently running tests without the expected login having happened
- Mixing specs for different roles into the same project without matching `testMatch` patterns
- Not regenerating a role's storage state after that role's permissions changed in the app
- Running all setup projects on every single test run even when only one role's specs changed (fine at small scale, worth optimizing at large scale via CI job splitting)

## Screenshot placeholder

`assets/multi-role-projects-report.png` — HTML report showing separate setup and role-scoped projects.

## Playwright mapping

This exact pattern reappears in [06-Advanced-Playwright/05-Multi-User-Contexts](../../06-Advanced-Playwright/05-Multi-User-Contexts/README.md) later in the academy for more advanced multi-user scenarios.

## Practice exercises

1. Add a third role/project for `performance_glitch_user` following the same pattern.
2. Reorganize existing spec files into `tests/standard/` and `tests/problem/` folders matching the `testMatch` patterns above.

## Interview questions

1. How does a Playwright setup project relate to `dependencies` in `projects`?
2. How would you scale this pattern to 5+ roles without excessive config duplication?
3. What happens if `dependencies` is omitted from a project that expects a logged-in state?

## Related lessons

- [01-Login-and-Storage-State.md](./01-Login-and-Storage-State.md)
- [Day 07 — Auth and Storage State](../01-Roadmap/Day-07-Auth-and-Storage-State.md)
- [06-Advanced-Playwright](../../06-Advanced-Playwright/README.md)

## Examples

- [`examples/multi-role.setup.js`](./examples/multi-role.setup.js)

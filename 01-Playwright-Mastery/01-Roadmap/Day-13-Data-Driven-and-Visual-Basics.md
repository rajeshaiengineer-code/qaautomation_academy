# Day 13 — Data-Driven Testing and Visual Basics

## Learning objectives

- Parametrize tests by looping over data arrays instead of copy-pasting near-identical tests
- Separate test data from test logic using a JSON/JS fixture file
- Take a first look at Playwright's visual comparison (`toHaveScreenshot()`)
- Understand baseline images, diffing, and when visual testing is (and isn't) worth it

## Estimated time

5–6 hours

## Theory

**Data-driven testing**: instead of writing one test per input, loop over an array of cases and call `test()` inside the loop — each iteration becomes its own named test in the report. This keeps coverage high without duplicating logic, and is the JS equivalent of parametrized tests in other frameworks (e.g., pytest `parametrize`).

**Visual testing**: `expect(page).toHaveScreenshot()` captures a screenshot and compares it, pixel-by-pixel (with a configurable threshold), against a stored **baseline** image. First run creates the baseline; later runs diff against it and fail if the difference exceeds the threshold. Visual testing is powerful for pixel-perfect UI regressions but brittle across OS/font/browser-render differences — use it selectively, usually pinned to one browser/OS in CI.

```mermaid
flowchart LR
  dataArray[Test_Data_Array] --> loop[for_of_loop]
  loop --> testCase1[test_case_1]
  loop --> testCase2[test_case_2]
  loop --> testCaseN[test_case_N]
  screenshot[toHaveScreenshot] --> baseline{Baseline_Exists}
  baseline -- no --> create[Create_Baseline]
  baseline -- yes --> diff[Pixel_Diff_vs_Threshold]
```

## Practical Session

1. Data-driven login test covering all SauceDemo demo users:

   ```javascript
   const { test, expect } = require('@playwright/test');

   const users = [
     { username: 'standard_user', password: 'secret_sauce', expectSuccess: true },
     { username: 'locked_out_user', password: 'secret_sauce', expectSuccess: false },
     { username: 'problem_user', password: 'secret_sauce', expectSuccess: true },
     { username: 'performance_glitch_user', password: 'secret_sauce', expectSuccess: true },
     { username: 'standard_user', password: 'wrong_password', expectSuccess: false },
   ];

   for (const u of users) {
     test(`login as ${u.username} (${u.expectSuccess ? 'success' : 'failure'} expected)`, async ({ page }) => {
       await page.goto('/');
       await page.getByPlaceholder('Username').fill(u.username);
       await page.getByPlaceholder('Password').fill(u.password);
       await page.getByRole('button', { name: 'Login' }).click();

       if (u.expectSuccess) {
         await expect(page).toHaveURL(/inventory.html/);
       } else {
         await expect(page.locator('[data-test="error"]')).toBeVisible();
       }
     });
   }
   ```

2. Move `users` into `test-data/users.json` and `require()` it instead of an inline array.
3. Visual baseline for the login page:

   ```javascript
   test('login page visual baseline', async ({ page }) => {
     await page.goto('/');
     await expect(page).toHaveScreenshot('login-page.png', { maxDiffPixelRatio: 0.02 });
   });
   ```

   Run once to generate the baseline (`npx playwright test --update-snapshots`), then run again to confirm it passes unchanged.

4. Intentionally change something trivial (e.g., zoom via `page.setViewportSize`) and observe the visual diff failure in the HTML report.

## Revision

- Looping over data to generate named tests vs copy-pasted near-duplicate tests
- Separating data (`test-data/*.json`) from logic (`*.spec.js`)
- Visual baseline lifecycle: create → compare → diff → update deliberately

## Homework

Convert the sort-dropdown test from Day 04 into a data-driven test over all four sort options, each asserting the correct first product name/price, using a data array of `{ option, expectedFirstName }`.

## Mini Project

Build a data-driven "add N products to cart" test: loop over `[1, 2, 3, 6]` and, for each count, add that many products and assert the cart badge matches. Add one visual baseline assertion on the cart page for the `count = 3` case only (visual tests are expensive — use them sparingly, not for every data variant).

## Interview Questions

1. What's the advantage of looping over a data array to generate tests versus writing each test manually?
2. Where should test data live, and why keep it separate from test logic?
3. How does `toHaveScreenshot()` decide pass/fail, and what is a baseline image?
4. Why is visual testing often pinned to a single browser/OS combination in CI?
5. Give an example of a UI bug that a functional assertion would miss but a visual test would catch (and vice versa).

## Common Mistakes

- Writing 5 nearly-identical tests by copy-paste instead of one data-driven loop
- Hardcoding test data inline instead of a reusable, version-controlled data file
- Enabling visual testing on every page/every test, causing constant false-positive failures from font/rendering differences
- Regenerating baselines (`--update-snapshots`) without visually reviewing the diff first, silently accepting a real regression

## Best Practices

- Use data-driven loops for any scenario with 3+ near-identical cases
- Keep test data in `test-data/*.json` with descriptive keys
- Apply visual testing selectively to high-value, visually stable pages (login, key landing pages) — not the entire app
- Always visually review a snapshot diff before updating a baseline

## Real-world Examples

Login-matrix testing (multiple roles × valid/invalid credentials) and pricing/sorting matrices are the most common real-world data-driven scenarios; marketing/landing pages are the most common real-world visual-testing targets.

## Playwright mapping

Today's patterns live in [11-Advanced-UI](../11-Advanced-UI/README.md) and directly prepare you for Day 14's mini E2E suite, which will reuse the data-driven login matrix built today.

## Resources

- https://playwright.dev/docs/test-parameterize
- https://playwright.dev/docs/test-snapshots
- [../11-Advanced-UI/](../11-Advanced-UI/README.md)

## Related lessons

- Concept folder: [../11-Advanced-UI/](../11-Advanced-UI/README.md)

## Expected Outcome

You can convert repetitive tests into clean data-driven loops with externalized data, and apply visual regression testing selectively and safely.

## Daily Checklist

- [ ] Data-driven login matrix test passing
- [ ] Test data externalized to `test-data/users.json`
- [ ] Visual baseline created and re-verified
- [ ] Visual diff failure observed after a deliberate change
- [ ] Homework sort-dropdown data-driven test passing
- [ ] Mini project cart-count data-driven test + 1 visual assertion passing
- [ ] Interview questions answered aloud

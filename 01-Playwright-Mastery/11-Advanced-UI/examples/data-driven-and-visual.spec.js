/**
 * File: data-driven-and-visual.spec.js
 * Purpose: Demonstrate a data-driven login matrix and a visual baseline assertion.
 */
const { test, expect } = require('@playwright/test');

const users = [
  { username: 'standard_user', password: 'secret_sauce', expectSuccess: true },
  { username: 'locked_out_user', password: 'secret_sauce', expectSuccess: false },
  { username: 'standard_user', password: 'wrong_password', expectSuccess: false },
];

for (const u of users) {
  test(`login as ${u.username} (${u.expectSuccess ? 'success' : 'failure'} expected)`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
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

test('login page visual baseline', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  // First run creates the baseline; subsequent runs diff against it.
  await expect(page).toHaveScreenshot('login-page.png', { maxDiffPixelRatio: 0.02 });
});

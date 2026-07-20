/**
 * File: tagged-tests.spec.js
 * Purpose: Demonstrate @smoke/@regression tags filterable via --grep.
 * Run: npx playwright test --grep @smoke
 */
const { test, expect } = require('@playwright/test');

test('standard_user can log in @smoke', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);
});

test('locked_out_user is blocked @regression', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('[data-test="error"]')).toContainText('locked out');
});

test.skip('checkout with expired card @regression', async () => {
  // SauceDemo's demo checkout has no real payment backend to test this against.
});

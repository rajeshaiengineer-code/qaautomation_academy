/**
 * File: reporters-and-debug.spec.js
 * Purpose: A debug-friendly test with a commented pause() point for local inspection.
 * Run with: npx playwright test --debug  OR  npx playwright test --ui
 */
const { test, expect } = require('@playwright/test');

test('debug-friendly login flow', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Uncomment while debugging locally -- never commit this active:
  // await page.pause();

  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory.html/);
});

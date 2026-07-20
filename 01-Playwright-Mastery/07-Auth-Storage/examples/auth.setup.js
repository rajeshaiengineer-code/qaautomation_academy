/**
 * File: auth.setup.js
 * Purpose: Log in once as standard_user and persist storage state for reuse.
 * This file is intended to run as a dedicated Playwright "setup" project.
 */
const { test } = require('@playwright/test');

test('authenticate as standard_user', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL(/inventory.html/);

  await page.context().storageState({ path: 'playwright/.auth/standard.json' });
});

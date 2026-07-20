/**
 * File: first.spec.js
 * Purpose: Minimal end-to-end example tying together install -> test anatomy -> CLI usage.
 * Run: npx playwright test 02-Getting-Started/examples/first.spec.js --headed
 */
const { test, expect } = require('@playwright/test');

test.describe('Getting started smoke checks', () => {
  test('SauceDemo home page loads with expected title', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    // Page-level assertion: web-first, auto-retries until the title matches or times out.
    await expect(page).toHaveTitle('Swag Labs');
    await expect(page.locator('.login_logo')).toHaveText('Swag Labs');
  });

  test('standard_user can log in (first full flow)', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('invalid password shows an error banner', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();

    // Negative-path assertion -- just as important as the happy path.
    await expect(page.locator('[data-test="error"]')).toContainText(
      'Username and password do not match'
    );
  });
});

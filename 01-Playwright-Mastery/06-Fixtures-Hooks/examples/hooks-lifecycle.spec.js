/**
 * File: hooks-lifecycle.spec.js
 * Purpose: Demonstrate beforeEach/afterEach ordering and shared login setup.
 */
const { test, expect } = require('@playwright/test');

test.describe('SauceDemo inventory (hook-based setup)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
  });

  test.afterEach(async ({}, testInfo) => {
    console.log(`Finished "${testInfo.title}" with status: ${testInfo.status}`);
  });

  test('inventory title is visible', async ({ page }) => {
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('six products are listed', async ({ page }) => {
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });
});

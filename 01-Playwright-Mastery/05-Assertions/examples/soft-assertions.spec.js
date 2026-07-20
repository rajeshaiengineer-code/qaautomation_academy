/**
 * File: soft-assertions.spec.js
 * Purpose: Demonstrate expect.soft() collecting multiple non-blocking checks.
 */
const { test, expect } = require('@playwright/test');

test('page health check using soft assertions', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // All three checks below run even if one fails; the test still fails overall
  // if any of them does, but you get the full diagnostic picture in one run.
  await expect.soft(page.locator('.title')).toHaveText('Products');
  await expect.soft(page.getByTestId('shopping-cart-link')).toBeVisible();
  await expect.soft(page.locator('.inventory_item')).toHaveCount(6);
});

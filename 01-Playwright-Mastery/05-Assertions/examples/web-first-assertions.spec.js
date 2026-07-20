/**
 * File: web-first-assertions.spec.js
 * Purpose: Demonstrate retrying, locator-based assertions vs plain value checks.
 */
const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
});

test('page-level assertions', async ({ page }) => {
  await expect(page).toHaveURL(/inventory.html/);
  await expect(page).toHaveTitle('Swag Labs');
});

test('assertion auto-waits for the cart badge to appear', async ({ page }) => {
  const badge = page.locator('.shopping_cart_badge');
  await expect(badge).toBeHidden();

  await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();
  await expect(badge).toHaveText('1');
});

test('negative-path assertion on invalid login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('wrong_password');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).not.toHaveURL(/inventory.html/);
  await expect(page.locator('[data-test="error"]')).toContainText('do not match');
});

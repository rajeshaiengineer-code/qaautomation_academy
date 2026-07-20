/**
 * File: filter-and-chain.spec.js
 * Purpose: Demonstrate filtering and chaining locators to scope actions to one row
 *          among many repeated SauceDemo inventory items.
 */
const { test, expect } = require('@playwright/test');

async function login(page) {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
}

test('filter a repeated component down to exactly one row', async ({ page }) => {
  await login(page);

  const backpackRow = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });

  // Chaining: this getByRole call is scoped to backpackRow, not the whole page.
  await backpackRow.getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('nth() and count assertions over a collection', async ({ page }) => {
  await login(page);

  const rows = page.locator('.inventory_item');
  await expect(rows).toHaveCount(6);

  const firstRowName = rows.nth(0).locator('.inventory_item_name');
  const lastRowName = rows.nth(5).locator('.inventory_item_name');

  await expect(firstRowName).toBeVisible();
  await expect(lastRowName).toBeVisible();
});

/**
 * File: storage-state-reuse.spec.js
 * Purpose: Reuse a previously saved storage state -- no UI login code in this file.
 * Requires: auth.setup.js has run first and produced playwright/.auth/standard.json
 */
const { test, expect } = require('@playwright/test');

test.use({ storageState: 'playwright/.auth/standard.json' });

test('inventory is visible immediately, no login step needed', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  await expect(page.locator('.title')).toHaveText('Products');
});

test('cart interaction works normally on a reused session', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/inventory.html');
  await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

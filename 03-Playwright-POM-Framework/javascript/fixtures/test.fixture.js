/**
 * File: test.fixture.js
 * Purpose: Extend Playwright test with SauceDemo page object fixtures.
 * Why this file exists: Inject ready-made page objects so specs stay thin and readable.
 * Usage:
 *   import { test, expect } from '../fixtures/test.fixture.js';
 *   test('example', async ({ loginPage }) => { await loginPage.open(); });
 * Best practices:
 *   - Import test/expect from this file in all specs, not from @playwright/test directly
 *   - Add new fixtures only for objects reused across multiple spec files
 */
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { ProductDetailsPage } from '../pages/ProductDetailsPage.js';

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },
});

export { expect };

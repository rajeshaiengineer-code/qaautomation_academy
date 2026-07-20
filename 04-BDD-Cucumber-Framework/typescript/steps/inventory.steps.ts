/**
 * File: inventory.steps.ts
 * Purpose: Step definitions for inventory.feature scenarios (TypeScript).
 * Why this file exists: Connect catalog Gherkin (including Data Tables) to InventoryPage/CartPage.
 * Usage:
 *   Loaded automatically by cucumber.js with tsx.
 * Best practices:
 *   - Parse DataTable rows in steps, not in feature files
 */
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { DataTable } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world.js';

Then('I should see {int} products on the inventory page', async function (this: CustomWorld, count: number) {
  await expect(this.inventoryPage.inventoryItems).toHaveCount(count);
});

When('I add the following products to my cart:', async function (this: CustomWorld, dataTable: DataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    await this.inventoryPage.addProductToCart(row.product_slug);
  }
});

Then('the cart badge should show {string} items', async function (this: CustomWorld, count: string) {
  await expect(this.inventoryPage.shoppingCartBadge).toHaveText(count);
});

Then('the cart should contain:', async function (this: CustomWorld, dataTable: DataTable) {
  await this.inventoryPage.openCart();
  const rows = dataTable.hashes();
  await expect(this.cartPage.cartItems).toHaveCount(rows.length);
  for (const row of rows) {
    await expect(this.cartPage.cartItemByName(row.product_name)).toBeVisible();
  }
});

When('I sort products by {string}', async function (this: CustomWorld, sortValue: string) {
  await this.inventoryPage.sortBy(sortValue);
});

Then('the first product should be {string}', async function (this: CustomWorld, productName: string) {
  const firstItem = this.inventoryPage.inventoryItems.first();
  await expect(firstItem).toContainText(productName);
});

When('I have added {string} to my cart', async function (this: CustomWorld, slug: string) {
  await this.inventoryPage.addProductToCart(slug);
});

When('I open the cart page', async function (this: CustomWorld) {
  await this.inventoryPage.openCart();
});

When('I proceed to checkout', async function (this: CustomWorld) {
  await this.cartPage.proceedToCheckout();
});

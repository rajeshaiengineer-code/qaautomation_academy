/**
 * File: inventory.steps.js
 * Purpose: Step definitions for inventory.feature scenarios.
 * Why this file exists: Connect catalog Gherkin (including Data Tables) to InventoryPage/CartPage.
 * Usage:
 *   Loaded automatically by cucumber.js.
 * Best practices:
 *   - Parse DataTable rows in steps, not in feature files
 */
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Then('I should see {int} products on the inventory page', async function (count) {
  await expect(this.inventoryPage.inventoryItems).toHaveCount(count);
});

When('I add the following products to my cart:', async function (dataTable) {
  const rows = dataTable.hashes();
  for (const row of rows) {
    await this.inventoryPage.addProductToCart(row.product_slug);
  }
});

Then('the cart badge should show {string} items', async function (count) {
  await expect(this.inventoryPage.shoppingCartBadge).toHaveText(count);
});

Then('the cart should contain:', async function (dataTable) {
  await this.inventoryPage.openCart();
  const rows = dataTable.hashes();
  await expect(this.cartPage.cartItems).toHaveCount(rows.length);
  for (const row of rows) {
    await expect(this.cartPage.cartItemByName(row.product_name)).toBeVisible();
  }
});

When('I sort products by {string}', async function (sortValue) {
  await this.inventoryPage.sortBy(sortValue);
});

Then('the first product should be {string}', async function (productName) {
  const firstItem = this.inventoryPage.inventoryItems.first();
  await expect(firstItem).toContainText(productName);
});

When('I have added {string} to my cart', async function (slug) {
  await this.inventoryPage.addProductToCart(slug);
});

When('I open the cart page', async function () {
  await this.inventoryPage.openCart();
});

When('I proceed to checkout', async function () {
  await this.cartPage.proceedToCheckout();
});

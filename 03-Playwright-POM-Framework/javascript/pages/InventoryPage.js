/**
 * File: InventoryPage.js
 * Purpose: Encapsulate SauceDemo products (inventory) page interactions.
 * Why this file exists: Centralize product list, sort, and add-to-cart actions.
 * Usage:
 *   await inventoryPage.addProductToCart('sauce-labs-backpack');
 *   await inventoryPage.sortBy('lohi');
 * Best practices:
 *   - Use product slugs from test-data/products.json for data-test attributes
 *   - Filter locators by name when multiple products share similar text
 */
import { BasePage } from './BasePage.js';
import { ROUTES } from '../constants/urls.js';
import { addToCartTestId, removeFromCartTestId } from '../constants/testIds.js';

export class InventoryPage extends BasePage {
  /** @returns {import('@playwright/test').Locator} */
  get inventoryContainer() {
    return this.page.getByTestId('inventory-container');
  }

  /** @returns {import('@playwright/test').Locator} */
  get productSortDropdown() {
    return this.page.getByTestId('product-sort-container');
  }

  /** @returns {import('@playwright/test').Locator} */
  get inventoryItems() {
    return this.page.getByTestId('inventory-item');
  }

  /** Assert-ready open: navigate to inventory route. */
  async open() {
    await this.goto(ROUTES.inventory);
  }

  /**
   * Select a sort option by value (az, za, lohi, hilo).
   * @param {string} value
   */
  async sortBy(value) {
    await this.productSortDropdown.selectOption(value);
  }

  /**
   * Click Add to cart for a product slug.
   * @param {string} slug - e.g. sauce-labs-backpack
   */
  async addProductToCart(slug) {
    await this.page.getByTestId(addToCartTestId(slug)).click();
  }

  /**
   * Click Remove for a product already in the cart on inventory page.
   * @param {string} slug
   */
  async removeProductFromCart(slug) {
    await this.page.getByTestId(removeFromCartTestId(slug)).click();
  }

  /**
   * Open product details by clicking the product name link.
   * @param {string} productName
   */
  async openProductDetails(productName) {
    await this.inventoryItems
      .filter({ hasText: productName })
      .locator('[data-test*="title-link"]')
      .click();
  }

  /**
   * Return locator for a single inventory row by product name.
   * @param {string} productName
   * @returns {import('@playwright/test').Locator}
   */
  productRow(productName) {
    return this.inventoryItems.filter({ hasText: productName });
  }
}

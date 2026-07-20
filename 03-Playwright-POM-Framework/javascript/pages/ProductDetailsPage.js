/**
 * File: ProductDetailsPage.js
 * Purpose: Encapsulate SauceDemo product detail (item) page interactions.
 * Why this file exists: Support flows that drill into a single product before adding to cart.
 * Usage:
 *   await productDetailsPage.addToCart();
 *   await productDetailsPage.backToProducts();
 * Best practices:
 *   - Reach this page via InventoryPage.openProductDetails(), not hardcoded URLs
 *   - Slug-specific add/remove buttons follow SauceDemo data-test conventions
 */
import { BasePage } from './BasePage.js';
import { addToCartTestId, removeFromCartTestId } from '../constants/testIds.js';

export class ProductDetailsPage extends BasePage {
  /** @returns {import('@playwright/test').Locator} */
  get inventoryItemDetails() {
    return this.page.locator('.inventory_details');
  }

  /** @returns {import('@playwright/test').Locator} */
  get productName() {
    return this.page.locator('.inventory_details_name');
  }

  /** @returns {import('@playwright/test').Locator} */
  get productDescription() {
    return this.page.locator('.inventory_details_desc');
  }

  /** @returns {import('@playwright/test').Locator} */
  get productPrice() {
    return this.page.locator('.inventory_details_price');
  }

  /** @returns {import('@playwright/test').Locator} */
  get backButton() {
    return this.page.getByTestId('back-to-products');
  }

  /**
   * Click add-to-cart for the currently viewed product.
   * @param {string} slug
   */
  async addToCart(slug) {
    await this.page.getByTestId(addToCartTestId(slug)).click();
  }

  /**
   * Click remove for the currently viewed product.
   * @param {string} slug
   */
  async removeFromCart(slug) {
    await this.page.getByTestId(removeFromCartTestId(slug)).click();
  }

  /** Navigate back to the inventory list. */
  async backToProducts() {
    await this.backButton.click();
  }
}

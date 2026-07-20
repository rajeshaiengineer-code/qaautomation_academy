/**
 * File: CartPage.js
 * Purpose: Encapsulate SauceDemo shopping cart page interactions.
 * Why this file exists: Isolate cart item list, remove actions, and checkout entry.
 * Usage:
 *   await cartPage.open();
 *   await cartPage.removeItem('sauce-labs-backpack');
 *   await cartPage.proceedToCheckout();
 * Best practices:
 *   - Reuse slug-based data-test ids consistent with InventoryPage
 *   - Navigate via header cart icon or direct route
 */
import { BasePage } from './BasePage.js';
import { ROUTES } from '../constants/urls.js';
import { removeFromCartTestId } from '../constants/testIds.js';

export class CartPage extends BasePage {
  /** @returns {import('@playwright/test').Locator} */
  get cartList() {
    return this.page.getByTestId('cart-list');
  }

  /** @returns {import('@playwright/test').Locator} */
  get cartItems() {
    return this.page.getByTestId('inventory-item');
  }

  /** @returns {import('@playwright/test').Locator} */
  get checkoutButton() {
    return this.page.getByTestId('checkout');
  }

  /** @returns {import('@playwright/test').Locator} */
  get continueShoppingButton() {
    return this.page.getByTestId('continue-shopping');
  }

  /** Navigate directly to the cart page. */
  async open() {
    await this.goto(ROUTES.cart);
  }

  /**
   * Remove a line item by product slug.
   * @param {string} slug
   */
  async removeItem(slug) {
    await this.page.getByTestId(removeFromCartTestId(slug)).click();
  }

  /** Start checkout from the cart. */
  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  /** Return to inventory without purchasing. */
  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  /**
   * Locator for a cart row containing the product name.
   * @param {string} productName
   * @returns {import('@playwright/test').Locator}
   */
  cartItemByName(productName) {
    return this.cartItems.filter({ hasText: productName });
  }
}

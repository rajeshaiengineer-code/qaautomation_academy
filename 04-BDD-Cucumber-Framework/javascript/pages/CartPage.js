/**
 * File: CartPage.js
 * Purpose: Cart page object for BDD checkout prerequisites.
 * Why this file exists: Steps should describe business behavior, not DOM clicks.
 * Usage:
 *   await this.cartPage.proceedToCheckout();
 * Best practices:
 *   - Navigate via header cart icon when simulating user flows
 */
import { BasePage } from './BasePage.js';

export class CartPage extends BasePage {
  get cartItems() {
    return this.page.getByTestId('inventory-item');
  }

  get checkoutButton() {
    return this.page.getByTestId('checkout');
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  cartItemByName(productName) {
    return this.cartItems.filter({ hasText: productName });
  }
}

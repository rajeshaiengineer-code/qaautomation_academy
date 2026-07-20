/**
 * File: CartPage.ts
 * Purpose: Cart page object for BDD checkout prerequisites (TypeScript).
 * Why this file exists: Steps should describe business behavior, not DOM clicks.
 * Usage:
 *   await this.cartPage.proceedToCheckout();
 * Best practices:
 *   - Navigate via header cart icon when simulating user flows
 */
import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class CartPage extends BasePage {
  get cartItems(): Locator {
    return this.page.getByTestId('inventory-item');
  }

  get checkoutButton(): Locator {
    return this.page.getByTestId('checkout');
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  cartItemByName(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName });
  }
}

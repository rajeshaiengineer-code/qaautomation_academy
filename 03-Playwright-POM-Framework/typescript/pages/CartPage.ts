/**
 * File: CartPage.ts
 * Purpose: Encapsulate SauceDemo shopping cart page interactions.
 * Why this file exists: Isolate cart item list, remove actions, and checkout entry.
 * Usage:
 *   await cartPage.open();
 * Best practices:
 *   - Reuse slug-based data-test ids consistent with InventoryPage
 */
import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { ROUTES } from '../constants/urls.js';
import { removeFromCartTestId } from '../constants/testIds.js';

export class CartPage extends BasePage {
  get cartList(): Locator {
    return this.page.getByTestId('cart-list');
  }

  get cartItems(): Locator {
    return this.page.getByTestId('inventory-item');
  }

  get checkoutButton(): Locator {
    return this.page.getByTestId('checkout');
  }

  get continueShoppingButton(): Locator {
    return this.page.getByTestId('continue-shopping');
  }

  async open(): Promise<void> {
    await this.goto(ROUTES.cart);
  }

  async removeItem(slug: string): Promise<void> {
    await this.page.getByTestId(removeFromCartTestId(slug)).click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  cartItemByName(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName });
  }
}

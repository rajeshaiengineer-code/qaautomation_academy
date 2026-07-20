/**
 * File: InventoryPage.ts
 * Purpose: Encapsulate SauceDemo products (inventory) page interactions.
 * Why this file exists: Centralize product list, sort, and add-to-cart actions.
 * Usage:
 *   await inventoryPage.addProductToCart('sauce-labs-backpack');
 * Best practices:
 *   - Use product slugs from test-data/products.json for data-test attributes
 */
import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { ROUTES } from '../constants/urls.js';
import { addToCartTestId, removeFromCartTestId } from '../constants/testIds.js';

export class InventoryPage extends BasePage {
  get inventoryContainer(): Locator {
    return this.page.getByTestId('inventory-container');
  }

  get productSortDropdown(): Locator {
    return this.page.getByTestId('product-sort-container');
  }

  get inventoryItems(): Locator {
    return this.page.getByTestId('inventory-item');
  }

  async open(): Promise<void> {
    await this.goto(ROUTES.inventory);
  }

  async sortBy(value: string): Promise<void> {
    await this.productSortDropdown.selectOption(value);
  }

  async addProductToCart(slug: string): Promise<void> {
    await this.page.getByTestId(addToCartTestId(slug)).click();
  }

  async removeProductFromCart(slug: string): Promise<void> {
    await this.page.getByTestId(removeFromCartTestId(slug)).click();
  }

  async openProductDetails(productName: string): Promise<void> {
    await this.inventoryItems
      .filter({ hasText: productName })
      .locator('[data-test*="title-link"]')
      .click();
  }

  productRow(productName: string): Locator {
    return this.inventoryItems.filter({ hasText: productName });
  }
}

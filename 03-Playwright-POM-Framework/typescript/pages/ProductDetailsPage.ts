/**
 * File: ProductDetailsPage.ts
 * Purpose: Encapsulate SauceDemo product detail (item) page interactions.
 * Why this file exists: Support flows that drill into a single product before adding to cart.
 * Usage:
 *   await productDetailsPage.addToCart('sauce-labs-backpack');
 * Best practices:
 *   - Reach this page via InventoryPage.openProductDetails()
 */
import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { addToCartTestId, removeFromCartTestId } from '../constants/testIds.js';

export class ProductDetailsPage extends BasePage {
  get inventoryItemDetails(): Locator {
    return this.page.locator('.inventory_details');
  }

  get productName(): Locator {
    return this.page.locator('.inventory_details_name');
  }

  get productDescription(): Locator {
    return this.page.locator('.inventory_details_desc');
  }

  get productPrice(): Locator {
    return this.page.locator('.inventory_details_price');
  }

  get backButton(): Locator {
    return this.page.getByTestId('back-to-products');
  }

  async addToCart(slug: string): Promise<void> {
    await this.page.getByTestId(addToCartTestId(slug)).click();
  }

  async removeFromCart(slug: string): Promise<void> {
    await this.page.getByTestId(removeFromCartTestId(slug)).click();
  }

  async backToProducts(): Promise<void> {
    await this.backButton.click();
  }
}

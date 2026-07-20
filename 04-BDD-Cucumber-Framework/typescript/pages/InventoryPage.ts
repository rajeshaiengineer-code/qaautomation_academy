/**
 * File: InventoryPage.ts
 * Purpose: Inventory page object for Cucumber scenarios (TypeScript).
 * Why this file exists: Encapsulate catalog interactions referenced in feature files.
 * Usage:
 *   await this.inventoryPage.addProductToCart(slug);
 * Best practices:
 *   - Use data-test slugs from product tables in features
 */
import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class InventoryPage extends BasePage {
  get inventoryContainer(): Locator {
    return this.page.getByTestId('inventory-container');
  }

  get inventoryItems(): Locator {
    return this.page.getByTestId('inventory-item');
  }

  get productSortDropdown(): Locator {
    return this.page.getByTestId('product-sort-container');
  }

  async addProductToCart(slug: string): Promise<void> {
    await this.page.getByTestId(`add-to-cart-${slug}`).click();
  }

  async sortBy(value: string): Promise<void> {
    await this.productSortDropdown.selectOption(value);
  }
}

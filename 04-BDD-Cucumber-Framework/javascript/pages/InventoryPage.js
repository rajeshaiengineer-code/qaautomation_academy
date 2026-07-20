/**
 * File: InventoryPage.js
 * Purpose: Inventory page object for Cucumber scenarios.
 * Why this file exists: Encapsulate catalog interactions referenced in feature files.
 * Usage:
 *   await this.inventoryPage.addProductToCart(slug);
 * Best practices:
 *   - Use data-test slugs from product tables in features
 */
import { BasePage } from './BasePage.js';

export class InventoryPage extends BasePage {
  get inventoryContainer() {
    return this.page.getByTestId('inventory-container');
  }

  get inventoryItems() {
    return this.page.getByTestId('inventory-item');
  }

  get productSortDropdown() {
    return this.page.getByTestId('product-sort-container');
  }

  async addProductToCart(slug) {
    await this.page.getByTestId(`add-to-cart-${slug}`).click();
  }

  async sortBy(value) {
    await this.productSortDropdown.selectOption(value);
  }
}

/**
 * File: BasePage.js
 * Purpose: Shared base class for BDD page objects.
 * Why this file exists: DRY navigation and header locators across SauceDemo pages.
 * Usage:
 *   class LoginPage extends BasePage { ... }
 * Best practices:
 *   - Mirror POM module pages for easy cross-reference
 */
export class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * @param {string} route
   */
  async goto(route) {
    await this.page.goto(route);
  }

  get title() {
    return this.page.getByTestId('title');
  }

  get shoppingCartLink() {
    return this.page.getByTestId('shopping-cart-link');
  }

  get shoppingCartBadge() {
    return this.page.getByTestId('shopping-cart-badge');
  }

  async openCart() {
    await this.shoppingCartLink.click();
  }
}

/**
 * File: BasePage.js
 * Purpose: Shared base class for all SauceDemo page objects.
 * Why this file exists: DRY common navigation, waiting, and locator patterns across pages.
 * Usage:
 *   class LoginPage extends BasePage { ... }
 * Best practices:
 *   - Page objects expose actions and locators, not assertions (unless verify helpers)
 *   - Accept Playwright Page in constructor for fixture injection
 */
import { ROUTES } from '../constants/urls.js';

export class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a route relative to baseURL.
   * @param {string} [route=ROUTES.login]
   */
  async goto(route = ROUTES.login) {
    await this.page.goto(route);
  }

  /** @returns {import('@playwright/test').Locator} */
  get title() {
    return this.page.getByTestId('title');
  }

  /** @returns {import('@playwright/test').Locator} */
  get shoppingCartLink() {
    return this.page.getByTestId('shopping-cart-link');
  }

  /** @returns {import('@playwright/test').Locator} */
  get shoppingCartBadge() {
    return this.page.getByTestId('shopping-cart-badge');
  }

  /** Open the cart from the header icon. */
  async openCart() {
    await this.shoppingCartLink.click();
  }
}

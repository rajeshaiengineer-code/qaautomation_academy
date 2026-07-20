/**
 * File: BasePage.ts
 * Purpose: Shared base class for BDD page objects (TypeScript).
 * Why this file exists: DRY navigation and header locators across SauceDemo pages.
 * Usage:
 *   class LoginPage extends BasePage { ... }
 * Best practices:
 *   - Mirror javascript/pages for easy comparison
 */
import type { Locator, Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(route: string): Promise<void> {
    await this.page.goto(route);
  }

  get title(): Locator {
    return this.page.getByTestId('title');
  }

  get shoppingCartLink(): Locator {
    return this.page.getByTestId('shopping-cart-link');
  }

  get shoppingCartBadge(): Locator {
    return this.page.getByTestId('shopping-cart-badge');
  }

  async openCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }
}

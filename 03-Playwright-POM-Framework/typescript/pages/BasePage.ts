/**
 * File: BasePage.ts
 * Purpose: Shared base class for all SauceDemo page objects.
 * Why this file exists: DRY common navigation, waiting, and locator patterns across pages.
 * Usage:
 *   class LoginPage extends BasePage { ... }
 * Best practices:
 *   - Page objects expose actions and locators, not assertions (unless verify helpers)
 */
import type { Locator, Page } from '@playwright/test';
import { ROUTES } from '../constants/urls.js';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(route: string = ROUTES.login): Promise<void> {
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

/**
 * File: CheckoutPage.ts
 * Purpose: Encapsulate SauceDemo checkout step-one, step-two, and complete pages.
 * Why this file exists: One cohesive object for the multi-step checkout flow.
 * Usage:
 *   await checkoutPage.fillShippingInfo({ firstName, lastName, postalCode });
 * Best practices:
 *   - Methods map to user-visible steps, not arbitrary DOM fragments
 */
import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { ROUTES } from '../constants/urls.js';

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutPage extends BasePage {
  get firstNameInput(): Locator {
    return this.page.getByTestId('firstName');
  }

  get lastNameInput(): Locator {
    return this.page.getByTestId('lastName');
  }

  get postalCodeInput(): Locator {
    return this.page.getByTestId('postalCode');
  }

  get continueButton(): Locator {
    return this.page.getByTestId('continue');
  }

  get cancelButton(): Locator {
    return this.page.getByTestId('cancel');
  }

  get finishButton(): Locator {
    return this.page.getByTestId('finish');
  }

  get subtotalLabel(): Locator {
    return this.page.locator('.summary_subtotal_label');
  }

  get taxLabel(): Locator {
    return this.page.locator('.summary_tax_label');
  }

  get totalLabel(): Locator {
    return this.page.locator('.summary_total_label');
  }

  get completeHeader(): Locator {
    return this.page.getByTestId('complete-header');
  }

  get backHomeButton(): Locator {
    return this.page.getByTestId('back-to-products');
  }

  get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }

  async openStepOne(): Promise<void> {
    await this.goto(ROUTES.checkoutStepOne);
  }

  async fillShippingInfo(info: ShippingInfo): Promise<void> {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }

  async backToProducts(): Promise<void> {
    await this.backHomeButton.click();
  }
}

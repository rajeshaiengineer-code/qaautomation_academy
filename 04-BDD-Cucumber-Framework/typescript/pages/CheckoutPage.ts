/**
 * File: CheckoutPage.ts
 * Purpose: Checkout page object spanning step-one through confirmation (TypeScript).
 * Why this file exists: Multi-step checkout reads naturally in Gherkin but needs one cohesive POM.
 * Usage:
 *   await this.checkoutPage.fillShippingFields(fields);
 * Best practices:
 *   - Accept Cucumber DataTable rows mapped to field names
 */
import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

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

  get finishButton(): Locator {
    return this.page.getByTestId('finish');
  }

  get completeHeader(): Locator {
    return this.page.getByTestId('complete-header');
  }

  get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }

  get subtotalLabel(): Locator {
    return this.page.locator('.summary_subtotal_label');
  }

  async fillShippingFields(fields: Record<string, string>): Promise<void> {
    if ('First Name' in fields) await this.firstNameInput.fill(fields['First Name'] ?? '');
    if ('Last Name' in fields) await this.lastNameInput.fill(fields['Last Name'] ?? '');
    if ('Postal Code' in fields) await this.postalCodeInput.fill(fields['Postal Code'] ?? '');
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }
}

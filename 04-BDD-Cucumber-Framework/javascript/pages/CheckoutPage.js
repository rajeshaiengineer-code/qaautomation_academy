/**
 * File: CheckoutPage.js
 * Purpose: Checkout page object spanning step-one through confirmation.
 * Why this file exists: Multi-step checkout reads naturally in Gherkin but needs one cohesive POM.
 * Usage:
 *   await this.checkoutPage.fillShippingFromTable(dataTable);
 * Best practices:
 *   - Accept Cucumber DataTable rows mapped to field names
 */
import { BasePage } from './BasePage.js';

export class CheckoutPage extends BasePage {
  get firstNameInput() {
    return this.page.getByTestId('firstName');
  }

  get lastNameInput() {
    return this.page.getByTestId('lastName');
  }

  get postalCodeInput() {
    return this.page.getByTestId('postalCode');
  }

  get continueButton() {
    return this.page.getByTestId('continue');
  }

  get finishButton() {
    return this.page.getByTestId('finish');
  }

  get completeHeader() {
    return this.page.getByTestId('complete-header');
  }

  get errorMessage() {
    return this.page.locator('[data-test="error"]');
  }

  get subtotalLabel() {
    return this.page.locator('.summary_subtotal_label');
  }

  /**
   * Fill shipping fields from a key/value map (typically from a Data Table).
   * @param {Record<string, string>} fields
   */
  async fillShippingFields(fields) {
    if ('First Name' in fields) await this.firstNameInput.fill(fields['First Name'] ?? '');
    if ('Last Name' in fields) await this.lastNameInput.fill(fields['Last Name'] ?? '');
    if ('Postal Code' in fields) await this.postalCodeInput.fill(fields['Postal Code'] ?? '');
  }

  async continueToOverview() {
    await this.continueButton.click();
  }

  async finishCheckout() {
    await this.finishButton.click();
  }
}

/**
 * File: CheckoutPage.js
 * Purpose: Encapsulate SauceDemo checkout step-one, step-two, and complete pages.
 * Why this file exists: One cohesive object for the multi-step checkout flow.
 * Usage:
 *   await checkoutPage.fillShippingInfo({ firstName, lastName, postalCode });
 *   await checkoutPage.finishCheckout();
 * Best practices:
 *   - Methods map to user-visible steps, not arbitrary DOM fragments
 *   - Keep payment summary reads as getters for flexible assertions in specs
 */
import { BasePage } from './BasePage.js';
import { ROUTES } from '../constants/urls.js';

export class CheckoutPage extends BasePage {
  /** @returns {import('@playwright/test').Locator} */
  get firstNameInput() {
    return this.page.getByTestId('firstName');
  }

  /** @returns {import('@playwright/test').Locator} */
  get lastNameInput() {
    return this.page.getByTestId('lastName');
  }

  /** @returns {import('@playwright/test').Locator} */
  get postalCodeInput() {
    return this.page.getByTestId('postalCode');
  }

  /** @returns {import('@playwright/test').Locator} */
  get continueButton() {
    return this.page.getByTestId('continue');
  }

  /** @returns {import('@playwright/test').Locator} */
  get cancelButton() {
    return this.page.getByTestId('cancel');
  }

  /** @returns {import('@playwright/test').Locator} */
  get finishButton() {
    return this.page.getByTestId('finish');
  }

  /** @returns {import('@playwright/test').Locator} */
  get subtotalLabel() {
    return this.page.locator('.summary_subtotal_label');
  }

  /** @returns {import('@playwright/test').Locator} */
  get taxLabel() {
    return this.page.locator('.summary_tax_label');
  }

  /** @returns {import('@playwright/test').Locator} */
  get totalLabel() {
    return this.page.locator('.summary_total_label');
  }

  /** @returns {import('@playwright/test').Locator} */
  get completeHeader() {
    return this.page.getByTestId('complete-header');
  }

  /** @returns {import('@playwright/test').Locator} */
  get backHomeButton() {
    return this.page.getByTestId('back-to-products');
  }

  /** @returns {import('@playwright/test').Locator} */
  get errorMessage() {
    return this.page.locator('[data-test="error"]');
  }

  /** Open checkout step one directly (usually reached from cart). */
  async openStepOne() {
    await this.goto(ROUTES.checkoutStepOne);
  }

  /**
   * Fill customer shipping information on step one.
   * @param {{ firstName: string, lastName: string, postalCode: string }} info
   */
  async fillShippingInfo({ firstName, lastName, postalCode }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /** Submit step one and advance to overview. */
  async continueToOverview() {
    await this.continueButton.click();
  }

  /** Complete purchase on step two. */
  async finishCheckout() {
    await this.finishButton.click();
  }

  /** Return to inventory from the confirmation page. */
  async backToProducts() {
    await this.backHomeButton.click();
  }
}

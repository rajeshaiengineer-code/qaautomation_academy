/**
 * File: checkout.steps.js
 * Purpose: Step definitions for checkout.feature scenarios.
 * Why this file exists: Map checkout Gherkin (Data Tables, tags @checkout) to CheckoutPage.
 * Usage:
 *   Loaded automatically by cucumber.js.
 * Best practices:
 *   - Reuse inventory steps for cart setup via Background clauses
 */
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

When('I submit checkout customer information:', async function (dataTable) {
  const row = dataTable.hashes()[0];
  await this.checkoutPage.fillShippingFields(row);
});

When('I continue to the checkout overview', async function () {
  await this.checkoutPage.continueToOverview();
});

When('I finish the order', async function () {
  await this.checkoutPage.finishCheckout();
});

Then('I should see checkout confirmation {string}', async function (message) {
  await expect(this.page).toHaveURL(/checkout-complete\.html/);
  await expect(this.checkoutPage.completeHeader).toHaveText(message);
});

Then('I should remain on checkout step one', async function () {
  await expect(this.page).toHaveURL(/checkout-step-one\.html/);
});

Then('I should see checkout error containing {string}', async function (fragment) {
  await expect(this.checkoutPage.errorMessage).toContainText(fragment);
});

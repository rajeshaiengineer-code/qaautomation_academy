/**
 * File: checkout.steps.ts
 * Purpose: Step definitions for checkout.feature scenarios (TypeScript).
 * Why this file exists: Map checkout Gherkin (Data Tables, tags @checkout) to CheckoutPage.
 * Usage:
 *   Loaded automatically by cucumber.js with tsx.
 * Best practices:
 *   - Reuse inventory steps for cart setup via Background clauses
 */
import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { DataTable } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world.js';

When('I submit checkout customer information:', async function (this: CustomWorld, dataTable: DataTable) {
  const row = dataTable.hashes()[0];
  await this.checkoutPage.fillShippingFields(row);
});

When('I continue to the checkout overview', async function (this: CustomWorld) {
  await this.checkoutPage.continueToOverview();
});

When('I finish the order', async function (this: CustomWorld) {
  await this.checkoutPage.finishCheckout();
});

Then('I should see checkout confirmation {string}', async function (this: CustomWorld, message: string) {
  await expect(this.page!).toHaveURL(/checkout-complete\.html/);
  await expect(this.checkoutPage.completeHeader).toHaveText(message);
});

Then('I should remain on checkout step one', async function (this: CustomWorld) {
  await expect(this.page!).toHaveURL(/checkout-step-one\.html/);
});

Then(
  'I should see checkout error containing {string}',
  async function (this: CustomWorld, fragment: string) {
    await expect(this.checkoutPage.errorMessage).toContainText(fragment);
  },
);

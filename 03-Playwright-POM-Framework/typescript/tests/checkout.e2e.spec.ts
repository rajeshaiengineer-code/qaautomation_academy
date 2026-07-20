/**
 * File: checkout.e2e.spec.ts
 * Purpose: End-to-end checkout flow from login through order confirmation (TypeScript).
 * Why this file exists: Proves the full purchase path works with POM layers working together.
 * Usage:
 *   npx playwright test tests/checkout.e2e.spec.ts
 * Best practices:
 *   - Tag @checkout for targeted runs alongside @smoke on the happy path
 */
import { test, expect } from '../fixtures/test.fixture.js';
import { USERS } from '../constants/users.js';
import productsData from '../test-data/products.json' with { type: 'json' };
import type { ShippingInfo } from '../pages/CheckoutPage.js';

const SHIPPING: ShippingInfo = {
  firstName: 'Raj',
  lastName: 'Tester',
  postalCode: '751024',
};

test.describe('Checkout E2E', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(inventoryPage.inventoryContainer).toBeVisible();
  });

  test('complete purchase happy path @smoke @checkout @regression', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    const backpack = productsData.products[0];
    await inventoryPage.addProductToCart(backpack.dataTestSlug);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await checkoutPage.fillShippingInfo(SHIPPING);
    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.subtotalLabel).toContainText('29.99');
    await checkoutPage.finishCheckout();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('checkout blocked when required fields empty @checkout @regression', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    const backpack = productsData.products[0];
    await inventoryPage.addProductToCart(backpack.dataTestSlug);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.continueToOverview();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
  });
});

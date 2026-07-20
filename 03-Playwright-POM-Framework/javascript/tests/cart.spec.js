/**
 * File: cart.spec.js
 * Purpose: Shopping cart tests using POM page objects.
 * Why this file exists: Validates add/remove flows and cart navigation independent of checkout.
 * Usage:
 *   npx playwright test tests/cart.spec.js
 * Best practices:
 *   - Build cart state through inventory actions (real user path)
 *   - Use product slugs from test-data for stable selectors
 */
import { test, expect } from '../fixtures/test.fixture.js';
import { USERS } from '../constants/users.js';
import productsData from '../test-data/products.json' with { type: 'json' };

test.describe('Cart', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(inventoryPage.inventoryContainer).toBeVisible();
  });

  test('single item appears in cart @smoke @regression', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    const backpack = productsData.products[0];
    await inventoryPage.addProductToCart(backpack.dataTestSlug);
    await inventoryPage.openCart();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.cartItemByName(backpack.name)).toBeVisible();
    await expect(cartPage.cartItems).toHaveCount(1);
  });

  test('multi item cart and remove one item @regression', async ({
    inventoryPage,
    cartPage,
  }) => {
    const bundle = productsData.sampleCartBundles.find((b) => b.name === 'multiItemCart');
    const slugs = bundle.items.map(
      (name) => productsData.products.find((p) => p.name === name).dataTestSlug,
    );

    for (const slug of slugs) {
      await inventoryPage.addProductToCart(slug);
    }

    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(3);

    const removeSlug = slugs[0];
    await cartPage.removeItem(removeSlug);
    await expect(cartPage.cartItems).toHaveCount(2);
  });

  test('continue shopping returns to inventory @regression', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    const backpack = productsData.products[0];
    await inventoryPage.addProductToCart(backpack.dataTestSlug);
    await inventoryPage.openCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.inventoryContainer).toBeVisible();
  });
});

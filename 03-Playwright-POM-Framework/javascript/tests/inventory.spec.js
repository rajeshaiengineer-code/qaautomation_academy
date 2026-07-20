/**
 * File: inventory.spec.js
 * Purpose: Inventory (products) page tests using POM fixtures.
 * Why this file exists: Covers catalog visibility, sorting, and add-to-cart from the list view.
 * Usage:
 *   npx playwright test tests/inventory.spec.js
 * Best practices:
 *   - Log in once per test via loginPage helper (extend with auth fixture in CI if needed)
 *   - Assert on user-visible outcomes (names, order, badge count)
 */
import { test, expect } from '../fixtures/test.fixture.js';
import { USERS } from '../constants/users.js';
import productsData from '../test-data/products.json' with { type: 'json' };
import { parsePrice } from '../helpers/stringHelpers.js';

test.describe('Inventory', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(inventoryPage.inventoryContainer).toBeVisible();
  });

  test('displays six products @smoke @regression', async ({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('sort products price low to high @regression', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.inventoryItems
      .locator('.inventory_item_price')
      .allTextContents();

    const numericPrices = prices.map(parsePrice);
    const sorted = [...numericPrices].sort((a, b) => a - b);
    expect(numericPrices).toEqual(sorted);
  });

  test('add product updates cart badge @regression', async ({ inventoryPage }) => {
    const backpack = productsData.products[0];
    await inventoryPage.addProductToCart(backpack.dataTestSlug);

    await expect(inventoryPage.shoppingCartBadge).toHaveText('1');
  });

  test('open product details from list @regression', async ({
    inventoryPage,
    productDetailsPage,
    page,
  }) => {
    const backpack = productsData.products[0];
    await inventoryPage.openProductDetails(backpack.name);

    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(productDetailsPage.productName).toHaveText(backpack.name);
  });
});

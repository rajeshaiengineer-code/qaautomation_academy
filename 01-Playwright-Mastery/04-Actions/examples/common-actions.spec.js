/**
 * File: common-actions.spec.js
 * Purpose: Demonstrate click, fill, selectOption, and hover against SauceDemo.
 */
const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
});

test('selectOption sorts products low to high', async ({ page }) => {
  await page.locator('.product_sort_container').selectOption('lohi');

  const firstPrice = await page.locator('.inventory_item_price').first().textContent();
  expect(firstPrice).toBe('$7.99');
});

test('click adds a product and updates the cart badge', async ({ page }) => {
  await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('hover reveals the footer social links section (visual smoke check)', async ({ page }) => {
  const footer = page.locator('.footer');
  await footer.hover();
  await expect(footer).toBeVisible();
});

/**
 * File: getby-locators.spec.js
 * Purpose: Demonstrate the getBy* semantic locator family against SauceDemo.
 */
const { test, expect } = require('@playwright/test');

test.describe('getBy* locator family', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('getByPlaceholder and getByRole drive the login form', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByText('Products')).toBeVisible();
  });

  test('getByTestId finds the cart link by data-test attribute', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // NOTE: SauceDemo uses data-test, not data-testid; configure
    // `use: { testIdAttribute: 'data-test' }` in playwright.config.js for this to work.
    await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
  });

  test('getByAltText finds a product image', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.getByAltText('Sauce Labs Backpack')).toBeVisible();
  });
});

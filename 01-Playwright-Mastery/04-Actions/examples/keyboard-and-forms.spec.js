/**
 * File: keyboard-and-forms.spec.js
 * Purpose: Demonstrate keyboard submission and a structured multi-step checkout flow.
 */
const { test, expect } = require('@playwright/test');

test('login submitted via Enter key', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByPlaceholder('Password').press('Enter');

  await expect(page).toHaveURL(/inventory.html/);
});

test('full checkout flow structured by phase', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Phase 1: add to cart, go to cart
  await page.locator('.inventory_item').first().getByRole('button', { name: 'Add to cart' }).click();
  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/cart.html/);

  // Phase 2: fill checkout info
  await page.getByRole('button', { name: 'Checkout' }).click();
  await page.getByPlaceholder('First Name').fill('Jane');
  await page.getByPlaceholder('Last Name').fill('Doe');
  await page.getByPlaceholder('Zip/Postal Code').fill('12345');
  await page.getByRole('button', { name: 'Continue' }).click();

  // Phase 3: finish and confirm
  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});

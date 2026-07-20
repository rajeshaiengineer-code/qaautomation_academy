/**
 * File: route-mock-ui.spec.js
 * Purpose: Mock API response during a UI test (Fake Store products).
 */
const { test, expect } = require('@playwright/test');

test('mock product API for deterministic UI', async ({ page }) => {
  await page.route('**/products*', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { id: 1, title: 'Mock Laptop', price: 999, category: 'electronics' },
      ]),
    });
  });

  await page.goto('https://fakestoreapi.com/products');
  const bodyText = await page.locator('body').innerText();
  expect(bodyText).toContain('Mock Laptop');
});

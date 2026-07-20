const { test, expect } = require('@playwright/test');

test('API seed + UI verify pattern (conceptual)', async ({ request, page }) => {
  const res = await request.get('https://fakestoreapi.com/products/1');
  const product = await res.json();

  await page.goto('https://fakestoreapi.com/products/1');
  await expect(page.locator('body')).toContainText(product.title);
});

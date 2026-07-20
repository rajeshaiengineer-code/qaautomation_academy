const { test, expect } = require('@playwright/test');

test('example for trace on failure', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

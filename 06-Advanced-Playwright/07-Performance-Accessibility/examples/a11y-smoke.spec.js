/**
 * Requires: npm i -D @axe-core/playwright
 * Uncomment when dependency installed.
 */
const { test, expect } = require('@playwright/test');

test('login page loads for a11y scan placeholder', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await expect(page.getByPlaceholder('Username')).toBeVisible();
  // await injectAxe(page); await checkA11y(page);
});

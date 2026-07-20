/**
 * File: screenshots-and-trace.spec.js
 * Purpose: Demonstrate manual screenshot capture (full page and element level).
 * Tip: run with --trace on to inspect the full trace for these tests too.
 */
const { test, expect } = require('@playwright/test');

test('full page screenshot for documentation', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.screenshot({ path: 'test-results/login-page-full.png', fullPage: true });

  await expect(page.locator('.login_logo')).toBeVisible();
});

test('element-level screenshot', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  const logo = page.locator('.login_logo');

  await logo.screenshot({ path: 'test-results/login-logo.png' });
  await expect(logo).toHaveText('Swag Labs');
});

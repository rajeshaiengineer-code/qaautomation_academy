/**
 * File: hooks.js
 * Purpose: Cucumber lifecycle hooks for browser setup and page object wiring.
 * Why this file exists: Ensure each scenario gets an isolated browser and fresh POM instances.
 * Usage:
 *   Loaded automatically via cucumber.js import paths.
 * Best practices:
 *   - Keep hooks fast; avoid heavy global setup unless truly shared
 *   - Capture screenshot on failure for debugging (optional extension point)
 */
import { Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

setDefaultTimeout(60_000);

Before(async function () {
  await this.initBrowser();

  this.loginPage = new LoginPage(this.page);
  this.inventoryPage = new InventoryPage(this.page);
  this.cartPage = new CartPage(this.page);
  this.checkoutPage = new CheckoutPage(this.page);
});

After(async function ({ result }) {
  if (result?.status === 'FAILED' && this.page) {
    const screenshot = await this.page.screenshot();
    this.attach(screenshot, 'image/png');
  }

  await this.closeBrowser();
});

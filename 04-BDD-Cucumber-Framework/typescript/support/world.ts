/**
 * File: world.ts
 * Purpose: Cucumber World constructor holding Playwright browser state and page objects.
 * Why this file exists: Share page, context, and POM instances across step definitions in a scenario.
 * Usage:
 *   Automatically injected; access via `this.loginPage` inside steps/hooks.
 * Best practices:
 *   - Initialize browser in Before hook, not in World constructor
 */
import { setWorldConstructor, World, type IWorldOptions } from '@cucumber/cucumber';
import type { Browser, BrowserContext, Page } from '@playwright/test';
import { selectors } from '@playwright/test';
import { env, type EnvConfig } from '../config/env.js';
import type { LoginPage } from '../pages/LoginPage.js';
import type { InventoryPage } from '../pages/InventoryPage.js';
import type { CartPage } from '../pages/CartPage.js';
import type { CheckoutPage } from '../pages/CheckoutPage.js';

selectors.setTestIdAttribute('data-test');

export interface CustomWorld extends World {
  env: EnvConfig;
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  initBrowser(): Promise<void>;
  closeBrowser(): Promise<void>;
}

class SauceDemoWorld extends World implements CustomWorld {
  env = env;
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  loginPage!: LoginPage;
  inventoryPage!: InventoryPage;
  cartPage!: CartPage;
  checkoutPage!: CheckoutPage;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async initBrowser(): Promise<void> {
    const { chromium } = await import('@playwright/test');
    this.browser = await chromium.launch({ headless: !this.env.headed });
    this.context = await this.browser.newContext({ baseURL: this.env.baseUrl });
    this.page = await this.context.newPage();
  }

  async closeBrowser(): Promise<void> {
    await this.context?.close();
    await this.browser?.close();
    this.page = undefined;
    this.context = undefined;
    this.browser = undefined;
  }
}

setWorldConstructor(SauceDemoWorld);

/**
 * File: world.js
 * Purpose: Cucumber World constructor holding Playwright browser state and page objects.
 * Why this file exists: Share page, context, and POM instances across step definitions in a scenario.
 * Usage:
 *   Automatically injected; access via `this.loginPage` inside steps/hooks.
 * Best practices:
 *   - Initialize browser in Before hook, not in World constructor
 *   - Attach page objects in hooks after page is ready
 */
import { setWorldConstructor, World } from '@cucumber/cucumber';
import { selectors } from '@playwright/test';
import { env } from '../config/env.js';

selectors.setTestIdAttribute('data-test');

export class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.env = env;
    /** @type {import('@playwright/test').Browser|undefined} */
    this.browser = undefined;
    /** @type {import('@playwright/test').BrowserContext|undefined} */
    this.context = undefined;
    /** @type {import('@playwright/test').Page|undefined} */
    this.page = undefined;
  }

  async initBrowser() {
    const { chromium } = await import('@playwright/test');
    this.browser = await chromium.launch({ headless: !this.env.headed });
    this.context = await this.browser.newContext({ baseURL: this.env.baseUrl });
    this.page = await this.context.newPage();
  }

  async closeBrowser() {
    await this.context?.close();
    await this.browser?.close();
    this.page = undefined;
    this.context = undefined;
    this.browser = undefined;
  }
}

setWorldConstructor(CustomWorld);

/**
 * File: playwright.config.ts
 * Purpose: Central Playwright runner configuration for the SauceDemo POM suite (TypeScript).
 * Why this file exists: One place for baseURL, retries, reporters, and failure diagnostics.
 * Usage:
 *   npm test
 *   npm run test:headed
 * Best practices:
 *   - Keep secrets in env vars, not in this file
 *   - Mirror javascript/playwright.config.js when changing runner settings
 */
import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env.js';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['list'],
  ],
  use: {
    baseURL: env.baseUrl,
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});

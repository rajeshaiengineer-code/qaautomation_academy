/**
 * File: waitHelpers.js
 * Purpose: Reusable wait utilities built on Playwright auto-waiting (not fixed sleeps).
 * Why this file exists: Shared navigation/visibility waits without duplicating timeout values.
 * Usage:
 *   import { waitForUrl } from '../helpers/waitHelpers.js';
 *   await waitForUrl(page, /inventory\.html/);
 * Best practices:
 *   - Never use waitForTimeout to "fix" flakiness
 *   - Prefer expect(page).toHaveURL() in tests when asserting navigation
 */
import { expect } from '@playwright/test';
import { TIMEOUTS } from '../constants/timeouts.js';

/**
 * Wait until the page URL matches a string or regex.
 * @param {import('@playwright/test').Page} page
 * @param {string|RegExp} urlPattern
 * @param {number} [timeout=TIMEOUTS.navigation]
 */
export async function waitForUrl(page, urlPattern, timeout = TIMEOUTS.navigation) {
  await expect(page).toHaveURL(urlPattern, { timeout });
}

/**
 * Wait until a locator is visible and enabled for interaction.
 * @param {import('@playwright/test').Locator} locator
 * @param {number} [timeout=TIMEOUTS.default]
 */
export async function waitForReady(locator, timeout = TIMEOUTS.default) {
  await expect(locator).toBeVisible({ timeout });
  await expect(locator).toBeEnabled({ timeout });
}

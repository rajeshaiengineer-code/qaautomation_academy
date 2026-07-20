/**
 * File: waitHelpers.ts
 * Purpose: Reusable wait utilities built on Playwright auto-waiting (not fixed sleeps).
 * Why this file exists: Shared navigation/visibility waits without duplicating timeout values.
 * Usage:
 *   import { waitForUrl } from '../helpers/waitHelpers.js';
 * Best practices:
 *   - Never use waitForTimeout to "fix" flakiness
 */
import { expect, type Locator, type Page } from '@playwright/test';
import { TIMEOUTS } from '../constants/timeouts.js';

export async function waitForUrl(
  page: Page,
  urlPattern: string | RegExp,
  timeout: number = TIMEOUTS.navigation,
): Promise<void> {
  await expect(page).toHaveURL(urlPattern, { timeout });
}

export async function waitForReady(
  locator: Locator,
  timeout: number = TIMEOUTS.default,
): Promise<void> {
  await expect(locator).toBeVisible({ timeout });
  await expect(locator).toBeEnabled({ timeout });
}

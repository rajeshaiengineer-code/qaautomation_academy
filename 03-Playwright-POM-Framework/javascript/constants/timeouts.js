/**
 * File: timeouts.js
 * Purpose: Shared timeout values for waits and Playwright expectations.
 * Why this file exists: Consistent timing across helpers without magic numbers in tests.
 * Usage:
 *   import { TIMEOUTS } from '../constants/timeouts.js';
 *   await expect(locator).toBeVisible({ timeout: TIMEOUTS.assertion });
 * Best practices:
 *   - Prefer Playwright auto-waiting over fixed sleeps
 *   - Increase only when the app has known slow paths (e.g. performance_glitch_user)
 */
export const TIMEOUTS = {
  short: 5_000,
  default: 15_000,
  long: 30_000,
  assertion: 10_000,
  navigation: 30_000,
};

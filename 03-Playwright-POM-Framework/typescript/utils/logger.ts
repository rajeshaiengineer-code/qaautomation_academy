/**
 * File: logger.ts
 * Purpose: Lightweight console logger for debug output during test development.
 * Why this file exists: Consistent log prefixing without pulling in a heavy logging library.
 * Usage:
 *   import { logger } from '../utils/logger.js';
 * Best practices:
 *   - Use sparingly in committed tests; prefer Playwright trace on failure
 */
const PREFIX = '[saucedemo-pom-ts]';

export const logger = {
  info(message: string): void {
    console.log(`${PREFIX} ${message}`);
  },

  warn(message: string): void {
    console.warn(`${PREFIX} WARN: ${message}`);
  },

  error(message: string, error?: unknown): void {
    console.error(`${PREFIX} ERROR: ${message}`, error ?? '');
  },
};

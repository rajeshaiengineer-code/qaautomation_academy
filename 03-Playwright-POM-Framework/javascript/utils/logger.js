/**
 * File: logger.js
 * Purpose: Lightweight console logger for debug output during test development.
 * Why this file exists: Consistent log prefixing without pulling in a heavy logging library.
 * Usage:
 *   import { logger } from '../utils/logger.js';
 *   logger.info('Opening inventory page');
 * Best practices:
 *   - Use sparingly in committed tests; prefer Playwright trace on failure
 *   - Gate verbose logs behind DEBUG env if you extend this utility
 */
const PREFIX = '[saucedemo-pom]';

export const logger = {
  /** @param {string} message */
  info(message) {
    console.log(`${PREFIX} ${message}`);
  },

  /** @param {string} message */
  warn(message) {
    console.warn(`${PREFIX} WARN: ${message}`);
  },

  /** @param {string} message @param {unknown} [error] */
  error(message, error) {
    console.error(`${PREFIX} ERROR: ${message}`, error ?? '');
  },
};

/**
 * File: logger.js
 * Purpose: Lightweight logger for Cucumber step debugging.
 * Why this file exists: Consistent console output during local BDD development.
 * Usage:
 *   import { logger } from '../utils/logger.js';
 * Best practices:
 *   - Prefer Cucumber's built-in scenario logging in CI
 */
const PREFIX = '[saucedemo-bdd]';

export const logger = {
  info(message) {
    console.log(`${PREFIX} ${message}`);
  },
};

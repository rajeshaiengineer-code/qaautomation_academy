/**
 * File: logger.ts
 * Purpose: Lightweight logger for Cucumber step debugging (TypeScript).
 * Why this file exists: Consistent console output during local BDD development.
 * Usage:
 *   import { logger } from '../utils/logger.js';
 * Best practices:
 *   - Prefer Cucumber's built-in scenario logging in CI
 */
const PREFIX = '[saucedemo-bdd-ts]';

export const logger = {
  info(message: string): void {
    console.log(`${PREFIX} ${message}`);
  },
};

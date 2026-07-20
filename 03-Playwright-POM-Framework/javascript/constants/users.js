/**
 * File: users.js
 * Purpose: Named SauceDemo account constants for tests and fixtures.
 * Why this file exists: Single source for usernames/passwords referenced across specs.
 * Usage:
 *   import { USERS } from '../constants/users.js';
 *   await loginPage.login(USERS.standard.username, USERS.standard.password);
 * Best practices:
 *   - Pair with test-data/users.json for richer metadata
 *   - Never commit real production credentials
 */
export const USERS = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  lockedOut: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  problem: {
    username: 'problem_user',
    password: 'secret_sauce',
  },
};

export const SHARED_PASSWORD = 'secret_sauce';

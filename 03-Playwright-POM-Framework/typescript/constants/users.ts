/**
 * File: users.ts
 * Purpose: Named SauceDemo account constants for tests and fixtures.
 * Why this file exists: Single source for usernames/passwords referenced across specs.
 * Usage:
 *   import { USERS } from '../constants/users.js';
 * Best practices:
 *   - Pair with test-data/users.json for richer metadata
 */
export interface UserCredentials {
  username: string;
  password: string;
}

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
} as const satisfies Record<string, UserCredentials>;

export const SHARED_PASSWORD = 'secret_sauce';

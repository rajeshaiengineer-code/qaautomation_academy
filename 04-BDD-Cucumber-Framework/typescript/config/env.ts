/**
 * File: env.ts
 * Purpose: Environment configuration for the BDD TypeScript framework.
 * Why this file exists: Shared baseURL and credentials for World and page objects.
 * Usage:
 *   import { env } from '../config/env.js';
 * Best practices:
 *   - Mirror javascript/config/env.js when adding variables
 */
export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  username: process.env.USERNAME ?? 'standard_user',
  password: process.env.PASSWORD ?? 'secret_sauce',
  headed: process.env.HEADED === 'true',
} as const;

export type EnvConfig = typeof env;

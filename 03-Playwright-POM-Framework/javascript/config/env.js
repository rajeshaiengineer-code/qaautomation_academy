/**
 * File: env.js
 * Purpose: Read runtime environment variables with safe defaults for local runs.
 * Why this file exists: Centralize config so tests and pages never hardcode URLs or credentials.
 * Usage:
 *   import { env } from '../config/env.js';
 *   await page.goto(env.baseUrl);
 * Best practices:
 *   - Copy .env.example to .env for local overrides (never commit .env)
 *   - Prefer process.env in CI; defaults are for learner convenience only
 */
export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  username: process.env.USERNAME ?? 'standard_user',
  password: process.env.PASSWORD ?? 'secret_sauce',
};

/**
 * File: variables.js
 * Purpose: Demonstrate const/let for QA config values.
 * Why this file exists: First runnable example for Day 01 / Basics.
 * Usage: node variables.js
 * Best practices: const by default; never commit real passwords.
 */
const baseUrl = 'https://www.saucedemo.com';
const username = 'standard_user';
let loginAttempts = 0;
loginAttempts += 1;

console.log({ baseUrl, username, loginAttempts, types: {
  baseUrl: typeof baseUrl,
  loginAttempts: typeof loginAttempts,
}});

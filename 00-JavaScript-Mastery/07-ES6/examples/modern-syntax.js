/**
 * File: modern-syntax.js
 * Purpose: Destructuring, spread, templates.
 * Usage: node modern-syntax.js
 */
const defaults = { baseUrl: 'https://www.saucedemo.com', timeout: 30000 };
const local = { ...defaults, timeout: 5000 };
const { baseUrl, timeout } = local;
console.log(`${baseUrl} timeout=${timeout}`);

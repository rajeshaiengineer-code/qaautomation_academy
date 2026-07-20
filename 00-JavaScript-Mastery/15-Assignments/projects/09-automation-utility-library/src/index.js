/**
 * File: index.js
 * Purpose: Barrel export for automation utilities.
 * Usage: node src/index.js
 */
import { normalizeText, currencyToNumber } from './string.js';
import { buildUrl } from './url.js';

export { normalizeText, currencyToNumber, buildUrl };

console.log(normalizeText('  Sauce   Demo '));
console.log(currencyToNumber('$29.99'));
console.log(buildUrl('https://www.saucedemo.com/', '/inventory.html'));

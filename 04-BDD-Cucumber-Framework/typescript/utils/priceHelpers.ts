/**
 * File: priceHelpers.ts
 * Purpose: Parse SauceDemo price strings for inventory sorting assertions.
 * Why this file exists: Keep step files free of string parsing utilities.
 * Usage:
 *   import { parsePrice } from '../utils/priceHelpers.js';
 * Best practices:
 *   - Pure functions only in utils/
 */
export function parsePrice(priceText: string): number {
  return Number.parseFloat(priceText.replace(/[^0-9.]/g, ''));
}

/**
 * File: stringHelpers.js
 * Purpose: Small string utilities for parsing prices and normalizing text in assertions.
 * Why this file exists: Keep formatting logic out of page objects and test specs.
 * Usage:
 *   import { parsePrice } from '../helpers/stringHelpers.js';
 *   expect(parsePrice('$29.99')).toBe(29.99);
 * Best practices:
 *   - Keep helpers pure (no Playwright imports)
 *   - Add helpers only when used in 2+ places
 */
/**
 * Strip currency symbol and parse a SauceDemo price string to a number.
 * @param {string} priceText - e.g. "$29.99"
 * @returns {number}
 */
export function parsePrice(priceText) {
  return Number.parseFloat(priceText.replace(/[^0-9.]/g, ''));
}

/**
 * Trim and collapse whitespace for stable text comparisons.
 * @param {string} value
 * @returns {string}
 */
export function normalizeWhitespace(value) {
  return value.replace(/\s+/g, ' ').trim();
}

/**
 * Convert a product display name to a URL-friendly inventory slug segment.
 * @param {string} name
 * @returns {string}
 */
export function toInventorySlug(name) {
  return name.toLowerCase().replace(/\s+/g, '-');
}

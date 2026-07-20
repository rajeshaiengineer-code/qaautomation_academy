/**
 * File: stringHelpers.ts
 * Purpose: Small string utilities for parsing prices and normalizing text in assertions.
 * Why this file exists: Keep formatting logic out of page objects and test specs.
 * Usage:
 *   import { parsePrice } from '../helpers/stringHelpers.js';
 * Best practices:
 *   - Keep helpers pure (no Playwright imports)
 */
export function parsePrice(priceText: string): number {
  return Number.parseFloat(priceText.replace(/[^0-9.]/g, ''));
}

export function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

export function toInventorySlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '-');
}

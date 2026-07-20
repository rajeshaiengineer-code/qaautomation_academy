/**
 * File: testIds.ts
 * Purpose: Playwright grep tags and data-test attribute helpers for SauceDemo.
 * Why this file exists: Tag strings and slug builders stay DRY across specs and pages.
 * Usage:
 *   test('happy path @smoke', async () => { ... });
 * Best practices:
 *   - Use @smoke for a tiny fast subset; @regression for broader coverage
 */
export const TAGS = {
  smoke: '@smoke',
  regression: '@regression',
  checkout: '@checkout',
} as const;

export function addToCartTestId(slug: string): string {
  return `add-to-cart-${slug}`;
}

export function removeFromCartTestId(slug: string): string {
  return `remove-${slug}`;
}

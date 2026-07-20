/**
 * File: testIds.js
 * Purpose: Playwright grep tags and data-test attribute helpers for SauceDemo.
 * Why this file exists: Tag strings and slug builders stay DRY across specs and pages.
 * Usage:
 *   test('happy path @smoke', async () => { ... });
 *   page.locator(`[data-test="${testId.addToCart('sauce-labs-backpack')}"]`)
 * Best practices:
 *   - Use @smoke for a tiny fast subset; @regression for broader coverage
 *   - Build data-test slugs from product catalog slugs in test-data/products.json
 */
export const TAGS = {
  smoke: '@smoke',
  regression: '@regression',
  checkout: '@checkout',
};

/** Build a SauceDemo add-to-cart data-test attribute suffix. */
export function addToCartTestId(slug) {
  return `add-to-cart-${slug}`;
}

/** Build a SauceDemo remove-from-cart data-test attribute suffix. */
export function removeFromCartTestId(slug) {
  return `remove-${slug}`;
}

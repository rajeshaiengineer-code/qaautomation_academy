/**
 * File: utils.js
 * Purpose: Named ESM exports for learners.
 */
export function titleCase(s) {
  return String(s).replace(/\w\S*/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());
}

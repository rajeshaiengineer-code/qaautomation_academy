/**
 * File: helpers.js
 * Purpose: Pure helpers used across automation utilities.
 * Usage: node helpers.js
 */
function buildUrl(base, path) {
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

function isBlank(value) {
  return value === null || value === undefined || String(value).trim() === '';
}

console.log(buildUrl('https://example.com/', '/inventory'));
console.log(isBlank('  '), isBlank('qa'));

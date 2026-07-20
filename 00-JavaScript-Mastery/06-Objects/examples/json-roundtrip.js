/**
 * File: json-roundtrip.js
 * Purpose: Safe-ish JSON round trip for fixtures.
 * Usage: node json-roundtrip.js
 */
function safeJsonParse(text, fallback = null) {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
}

const product = { id: 1, name: 'Backpack', price: 29.99 };
const raw = JSON.stringify(product);
console.log(safeJsonParse(raw));
console.log(safeJsonParse('{bad', { error: true }));

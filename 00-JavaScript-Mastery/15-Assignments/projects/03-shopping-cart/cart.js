/**
 * File: cart.js
 * Purpose: Shopping cart total with tax.
 * Usage: node cart.js
 */
export function lineTotal(price, qty) {
  return price * qty;
}

export function cartTotal(items, taxRate = 0.1) {
  const sub = items.reduce((sum, i) => sum + lineTotal(i.price, i.qty), 0);
  return Number((sub * (1 + taxRate)).toFixed(2));
}

const items = [
  { name: 'Backpack', price: 29.99, qty: 1 },
  { name: 'Bike Light', price: 9.99, qty: 2 },
];
console.log(cartTotal(items));

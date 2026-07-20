/**
 * File: data-driven.js
 * Purpose: Model login cases as an array for data-driven testing.
 * Usage: node data-driven.js
 */
const cases = [
  { user: 'standard_user', pass: 'secret_sauce', expected: 'success' },
  { user: 'locked_out_user', pass: 'secret_sauce', expected: 'locked' },
];

const runnable = cases.filter((c) => c.expected === 'success');
console.log('runnable users:', runnable.map((c) => c.user));

/**
 * File: operators-and-loops.js
 * Purpose: Status checks and simple iteration for test-like logic.
 * Usage: node operators-and-loops.js
 */
const statuses = [200, 201, 404, 500];
for (const status of statuses) {
  const ok = status >= 200 && status < 300;
  console.log(status, ok ? 'PASS' : 'FAIL');
}

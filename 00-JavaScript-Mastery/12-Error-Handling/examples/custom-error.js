/**
 * File: custom-error.js
 * Purpose: Custom error type for validation failures.
 * Usage: node custom-error.js
 */
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

function assertStatus(code) {
  if (code !== 200) throw new ValidationError(`Unexpected status ${code}`);
}

try {
  assertStatus(500);
} catch (err) {
  console.log(err.name, err.message);
}

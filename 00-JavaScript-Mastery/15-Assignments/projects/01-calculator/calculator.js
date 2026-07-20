/**
 * File: calculator.js
 * Purpose: CLI calculator for core arithmetic.
 * Why this file exists: Project practice for operators/functions.
 * Usage: node calculator.js add 2 3
 * Best practices: validate inputs; pure operate() for testability.
 */
function operate(op, a, b) {
  switch (op) {
    case 'add': return a + b;
    case 'sub': return a - b;
    case 'mul': return a * b;
    case 'div':
      if (b === 0) throw new Error('Division by zero');
      return a / b;
    default: throw new Error(`Unknown op ${op}`);
  }
}

const [,, op, x, y] = process.argv;
if (!op) {
  console.log('Usage: node calculator.js <add|sub|mul|div> <a> <b>');
  process.exit(1);
}
console.log(operate(op, Number(x), Number(y)));
export { operate };

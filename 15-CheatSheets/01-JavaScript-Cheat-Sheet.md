# JavaScript Cheat Sheet (Printable)

> Print-friendly one-page reference. Link to module for depth.

**Full module:** [00-JavaScript-Mastery](../../00-JavaScript-Mastery/README.md)

## Types & variables
- `const` / `let` — block scope; avoid `var`
- Primitives: string, number, boolean, null, undefined, symbol, bigint
- `typeof`, `Array.isArray()`, `Number.isNaN()`

## Operators
- `===` strict equality · `??` nullish · `?.` optional chain
- Spread: `[...arr]`, `{...obj}` · Rest: `...args`

## Functions
- Arrow: `(x) => x * 2` (no own `this`)
- Default params · destructuring params

## Arrays
- `map` `filter` `reduce` `find` `some` `every` `includes`
- `slice` (copy) vs `splice` (mutate)

## Objects
- `Object.keys/values/entries` · computed keys `[k]: v`

## Async
- `async/await` · `try/catch`
- `Promise.all([])` parallel · `allSettled` all results

## Modules & Node
- `import/export` · `process.env.VAR`
- `npm ci` · `npx playwright test`

## Test-friendly
- Faker unique data · avoid shared mutable globals
- JSON parse/stringify compare (simple deep equal)

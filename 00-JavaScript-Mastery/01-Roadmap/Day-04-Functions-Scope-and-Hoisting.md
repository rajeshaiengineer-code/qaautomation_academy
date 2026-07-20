# Day 04 — Functions, Scope, and Hoisting

## Learning objectives

- Write function declarations, expressions, and arrow functions
- Explain scope (global, function, block) and closures intro
- Predict hoisting behavior for safer debugging

## Estimated time

5–6 hours

## Theory

Functions package reusable behavior — the heart of helpers and page methods. Scope controls visibility. Hoisting lifts declarations; `let`/`const` are in the Temporal Dead Zone until initialized.

Arrow functions inherit `this` lexically (critical later for callbacks).

## Practical coding

1. Write `add(a,b)` three ways  
2. Create a helper `formatUrl(base, path)`  
3. Demonstrate block scope with let inside if  
4. Show a closure counter

## Examples

```javascript
function formatUrl(base, path) {
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

const makeCounter = () => {
  let count = 0;
  return () => {
    count += 1;
    return count;
  };
};
const next = makeCounter();
console.log(next(), next()); // 1 2
```

## Homework

Write pure helpers: `clamp`, `isBlank`, `pick(obj, keys)`.

## Mini assignment

`day04-test-helpers.js` exporting (CommonJS or later ESM) three helpers used in fake tests.

## Revision

declaration vs expression; TDZ; closure mental model

## Interview questions

1. What is a closure?
2. Difference between arrow and regular functions regarding this?
3. What is hoisting?

## Best practices

- Prefer small pure functions
- Name functions after actions (`clickLogin`, `buildPayload`)
- Avoid relying on hoisting for readability

## Common mistakes

- Huge functions doing setup+assert+cleanup
- Accidental global variables

## Real-world usage

Shared utilities across services and test suites.

## Automation usage / Playwright mapping

Page object methods and fixtures are functions/closures over `page`.

## Resources

- ../04-Functions/01-Functions-Deep-Dive.md
- ../04-Functions/02-Scope-Hoisting-Closures.md

## Related lessons

- Concept folder: [../04-Functions/](../04-Functions/)

## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways

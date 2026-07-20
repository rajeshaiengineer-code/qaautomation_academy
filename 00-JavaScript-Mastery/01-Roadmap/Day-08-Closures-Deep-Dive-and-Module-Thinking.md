# Day 08 — Closures Deep Dive and Module Thinking

## Learning objectives

- Use closures for private state and factories
- Explain lexical environment clearly
- Design small factories similar to page object constructors

## Estimated time

4–5 hours

## Theory

A closure is a function plus its remembered lexical scope. Factories returning methods over private state mirror how page objects encapsulate `page`.

## Practical coding

1. Build `createWallet(start)`  
2. Build `createLogger(prefix)`  
3. Simulate a mini page object with closures  
4. Discuss memory/lifetime mentally

## Examples

```javascript
function createInventoryPage(page) {
  const title = () => page.locator('.title');
  return {
    async expectLoaded() {
      // await expect(title()).toBeVisible(); // Playwright later
      return Boolean(title);
    },
  };
}
```

## Homework

Factory `createRetry(fn, times)` using closure over attempts.

## Mini assignment

`day08-page-factory.js` with two fake pages.

## Revision

closure vs class; private by convention

## Interview questions

1. Give a real automation example of a closure
2. Are closures bad for memory?
3. Closure vs object method?

## Best practices

- Factories for configurable helpers
- Don't close over huge mutable globals

## Common mistakes

- Loop + var closure bugs (historical)
- Accidental capturing of changing loop vars — use const in for...of

## Real-world usage

Middleware, partial application, SDKs.

## Automation usage / Playwright mapping

Custom fixtures and page objects.

## Resources

- ../04-Functions/02-Scope-Hoisting-Closures.md
- ../13-OOP/01-Classes-and-POM-Thinking.md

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

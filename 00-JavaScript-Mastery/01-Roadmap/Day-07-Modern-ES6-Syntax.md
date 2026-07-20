# Day 07 — Modern ES6+ Syntax

## Learning objectives

- Use destructuring, spread, rest, and template literals fluently
- Prefer arrow functions in callbacks
- Read modern Playwright examples confidently

## Estimated time

5 hours

## Theory

ES6+ is the default dialect of professional JS. Destructuring unpacks values; spread copies/merges; rest gathers leftovers; templates build readable strings.

## Practical coding

1. Destructure login credentials  
2. Clone and extend a config with spread  
3. Write a tagged-style message with templates  
4. Convert a callback to arrow form

## Examples

```javascript
const user = { name: 'Alice', role: 'qa' };
const { name, role } = user;
const config = { baseUrl: 'https://example.com', timeout: 30000 };
const local = { ...config, timeout: 5000 };
console.log(`${name} (${role}) -> ${local.baseUrl}`);
```

## Homework

Refactor a verbose object copy to spread + destructuring.

## Mini assignment

`day07-modernize.js`: rewrite old-style code snippet to ES6+.

## Revision

shallow copy limits of spread; rest in function args

## Interview questions

1. Spread vs rest?
2. Can you destructure arrays?
3. Template literals vs concatenation?

## Best practices

- Destructure at function boundaries
- Use templates for URLs/messages
- Know shallow copy boundaries

## Common mistakes

- Deep-merge assumptions with single spread
- Over-destructuring unreadability

## Real-world usage

Every modern Node/Playwright codebase.

## Automation usage / Playwright mapping

Fixtures often destructure `{ page, request }`.

## Resources

- ../07-ES6/01-Destructuring-Spread-Rest.md
- ../07-ES6/02-Template-Literals-and-Arrows.md

## Related lessons

- Concept folder: [../07-ES6/](../07-ES6/)

## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways

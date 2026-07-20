# Day 02 — Operators and Conditional Logic

## Learning objectives

- Use arithmetic, comparison, logical, and ternary operators
- Write if/else and switch for test branching
- Prefer strict equality (===) in automation code

## Estimated time

4–5 hours

## Theory

Operators combine values; conditionals choose paths. In testing, conditions decide assertions, retries, and environment-specific setup.

Strict equality (`===`) compares value and type. Loose equality (`==`) coerces types and hides bugs — avoid it in frameworks.

## Practical coding

1. Compare status codes with ===  
2. Build a role-based greeting with if/else  
3. Use switch for browser project names (`chromium`, `firefox`, `webkit`)  
4. Rewrite an if/else with a ternary for a simple flag

## Examples

```javascript
const status = 200;
const ok = status >= 200 && status < 300;
const label = ok ? 'PASS' : 'FAIL';

const browser = 'chromium';
switch (browser) {
  case 'chromium':
  case 'firefox':
  case 'webkit':
    console.log('Supported browser');
    break;
  default:
    console.log('Unknown browser');
}
```

## Homework

Write a function `grade(score)` returning A/B/C/F using if/else.

## Mini assignment

`day02-env-gate.js`: if `NODE_ENV === 'prod'` refuse to run destructive demo actions.

## Revision

=== vs ==; && || !; ternary; switch fall-through

## Interview questions

1. Why is == risky in tests?
2. Difference between && and || short-circuit?
3. When is switch clearer than if/else?

## Best practices

- Use === and !==
- Keep conditions small and named (`const isLoggedIn = ...`)
- Avoid nested if pyramids

## Common mistakes

- Assignment `=` inside if by accident
- Truthy checks on empty arrays without intent

## Real-world usage

Feature flags and environment gates use conditionals constantly.

## Automation usage / Playwright mapping

Skip/fail tests based on tags, env, or API status before UI steps.

## Resources

- MDN: Expressions and operators
- ../03-Programming-Fundamentals/01-Operators.md

## Related lessons

- Concept folder: [../03-Programming-Fundamentals/](../03-Programming-Fundamentals/)

## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways

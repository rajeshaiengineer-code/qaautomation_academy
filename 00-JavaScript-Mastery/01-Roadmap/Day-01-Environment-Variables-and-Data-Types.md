# Day 01 — Environment, Variables, and Data Types

## Learning objectives

- Install Node.js and run JavaScript files from the terminal
- Declare variables with const and let (and know why var is avoided)
- Identify primitive and reference data types
- Map variables/types to Playwright test data

## Estimated time

4–5 hours

## Theory

JavaScript stores values in variables. Modern code uses `const` by default and `let` when reassignment is required. Types are dynamic: the same variable binding can hold different runtime types, but good automation code keeps intent clear.

**Primitives:** string, number, boolean, null, undefined, bigint, symbol  
**References:** object, array, function, date, map, set

```mermaid
flowchart LR
  source[JS_Source] --> node[Node_Runtime]
  node --> values[Variables_and_Types]
  values --> tests[Playwright_Test_Data]
```


## Practical coding

1. Create `hello.js` and run `node hello.js`  
2. Declare user credentials with `const`  
3. Log `typeof` for string, number, boolean, object, array  
4. Intentionally try reassigning a `const` and observe the error

## Examples

```javascript
const username = 'standard_user';
let attemptCount = 0;
attemptCount += 1;

console.log(typeof username); // string
console.log(typeof attemptCount); // number
console.log(typeof null); // object (known language quirk)
```

## Homework

Write a script that stores base URL, username, password, and timeout; print a one-line summary object.

## Mini assignment

Build `day01-profile.js` that prints a learner profile (name, goal, hoursPerDay) using only const/let.

## Revision

const vs let vs var; typeof quirks; primitives vs references

## Interview questions

1. Difference between null and undefined?
2. Why prefer const in test automation?
3. What does typeof null return and why does it surprise people?

## Best practices

- Default to const
- Name variables by domain meaning (`baseUrl`, not `u`)
- Keep secrets out of source — use env later

## Common mistakes

- Using var
- Mutating shared test objects without cloning
- Storing password in committed files

## Real-world usage

Config objects and credentials shape every automation suite.

## Automation usage / Playwright mapping

Playwright tests receive strings/numbers for URLs, timeouts, and credentials — type discipline prevents flaky asserts.

## Resources

- https://nodejs.org
- MDN: Grammar and types
- ../02-Basics/01-Variables.md

## Related lessons

- Concept folder: [../02-Basics/](../02-Basics/)

## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways

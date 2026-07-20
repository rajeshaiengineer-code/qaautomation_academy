# Scope, Hoisting, and Closures

## What

Visibility rules, declaration lifting, and remembered scopes.

## Why

Debug ReferenceErrors and design factories.

## When

Module design, callbacks, private state.

## Where

All non-trivial JS.

## Advantages

- Encapsulation via closures

## Disadvantages

- Mental overhead
- Accidental captures

## Real-world examples

Module privacy patterns.

## Industry usage

Closures underpin hooks/fixtures.

## Best practices

- Prefer block scope
- Explicit dependencies

## Common mistakes

- Relying on var hoisting

## Syntax

```js
{ let x = 1; } // block
```

## Code example (JavaScript first)

```js
function makeId(prefix) {
  let n = 0;
  return () => `${prefix}-${++n}`;
}
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Fixtures close over config; pages close over page.

## Diagram

```mermaid
flowchart TD
  concept[Scope,_Hoisting,_and_Closures] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Predict TDZ error sample.

## Homework

Implement createOnce(fn).

## Interview questions

- Define Scope, Hoisting, and Closures in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

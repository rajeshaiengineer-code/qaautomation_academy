# Functions

## What

Reusable blocks of behavior with inputs/outputs.

## Why

DRY helpers and page actions.

## When

Any repeated logic.

## Where

utils/, pages/, fixtures.

## Advantages

- Testable units
- Clear APIs

## Disadvantages

- Over-abstraction

## Real-world examples

formatDate, buildUrl, loginAs.

## Industry usage

Pure functions preferred in domain logic.

## Best practices

- Small & pure when possible
- Explicit returns

## Common mistakes

- Hidden side effects

## Syntax

```js
function f(a) { return a; }
const g = (a) => a;
```

## Code example (JavaScript first)

```js
function buildUrl(base, path) {
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Page methods and fixture factories.

## Diagram

```mermaid
flowchart TD
  concept[Functions] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Convert declaration to arrow; note this difference.

## Homework

Write 5 pure helpers for QA strings/numbers.

## Interview questions

- Define Functions in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

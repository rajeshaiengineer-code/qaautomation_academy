# Operators

## What

Symbols that compute or compare values.

## Why

Branching and calculations drive validation logic.

## When

Comparisons, arithmetic, logical gates.

## Where

Conditions, reducers, guards.

## Advantages

- Expressive concise checks

## Disadvantages

- Precedence surprises
- == coercion

## Real-world examples

HTTP status ranges, price totals.

## Industry usage

Lint rules enforce ===.

## Best practices

- ===
- Parentheses for clarity
- Name boolean expressions

## Common mistakes

- Bitwise misuse
- Assigning inside conditionals

## Syntax

```js
a === b; a && b; a ?? b;
```

## Code example (JavaScript first)

```js
const status = 201;
const success = status >= 200 && status < 300;
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Soft conditions before expect; tag filters.

## Diagram

```mermaid
flowchart TD
  concept[Operators] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Explain ?? vs || with empty string.

## Homework

Rewrite nested if using logical operators carefully.

## Interview questions

- Define Operators in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

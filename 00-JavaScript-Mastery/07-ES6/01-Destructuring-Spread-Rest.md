# Destructuring, Spread, and Rest

## What

Unpack and recollect values concisely.

## Why

Cleaner fixtures and function signatures.

## When

Pulling fields from objects/arrays; cloning shallowly.

## Where

Test args, config merges, React/Node alike.

## Advantages

- Less boilerplate

## Disadvantages

- Shallow copy only for spread objects

## Real-world examples

const { page } = fixtures pattern.

## Industry usage

Standard modern style.

## Best practices

- Destructure at boundaries

## Common mistakes

- Overusing nested destructuring

## Syntax

```js
const { a, ...rest } = obj;
const copy = { ...obj, a: 2 };
```

## Code example (JavaScript first)

```js
const creds = { user: 'u', pass: 'p', role: 'admin' };
const { user, pass } = creds;
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Fixture destructuring `{ page, context, request }`.

## Diagram

```mermaid
flowchart TD
  concept[Destructuring,_Spread,_and_Rest] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Rest vs spread identification quiz.

## Homework

Merge defaultConfig with envConfig via spread.

## Interview questions

- Define Destructuring, Spread, and Rest in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

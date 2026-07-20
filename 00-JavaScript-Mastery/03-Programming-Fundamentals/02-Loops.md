# Loops

## What

Repeat a block while a condition holds or over a collection.

## Why

Data-driven tests and bulk validations.

## When

Lists, retries (careful), generators.

## Where

Test data iteration, ETL-like scripts.

## Advantages

- Automates repetitive checks

## Disadvantages

- Infinite loops
- Harder debugging if too clever

## Real-world examples

Validate all rows in a table.

## Industry usage

Prefer declarative map/filter when transforming.

## Best practices

- for...of for arrays
- Avoid sleeping loops for flakiness

## Common mistakes

- Changing array length while iterating carelessly

## Syntax

```js
for (const item of items) {}
```

## Code example (JavaScript first)

```js
for (const user of ['a', 'b']) console.log(user);
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Loop cases with test.describe / forEach registering tests.

## Diagram

```mermaid
flowchart TD
  concept[Loops] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Convert while to for...of.

## Homework

Print multiplication table 1..10.

## Interview questions

- Define Loops in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

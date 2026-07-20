# Array Methods (map/filter/reduce/...)

## What

Functional helpers transforming lists.

## Why

Expressive data pipelines for cases and reports.

## When

Transform/filter/aggregate collections.

## Where

Test data prep, analytics in reports.

## Advantages

- Declarative clarity

## Disadvantages

- Chaining abuse readability

## Real-world examples

Filter @smoke cases.

## Industry usage

Standard in modern JS codebases.

## Best practices

- Name intermediate arrays if long chains

## Common mistakes

- Using map for side effects

## Syntax

```js
arr.map(fn).filter(fn)
```

## Code example (JavaScript first)

```js
const nums = [1, 2, 3, 4];
const sumEven = nums.filter((n) => n % 2 === 0).reduce((a, b) => a + b, 0);
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Build parameterized tests from filtered JSON.

## Diagram

```mermaid
flowchart TD
  concept[Array_Methods_(map_filter_reduce_...)] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

some vs every interview pair.

## Homework

Rewrite for-loop totals with reduce.

## Interview questions

- Define Array Methods (map/filter/reduce/...) in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

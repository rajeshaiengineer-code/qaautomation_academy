# Arrays Fundamentals

## What

Ordered lists of values.

## Why

Core structure for data-driven testing.

## When

Multiple users, products, rows.

## Where

Fixtures, API lists, DOM collections (array-like).

## Advantages

- Iteration tools galore

## Disadvantages

- Sparse arrays confusion

## Real-world examples

List of SauceDemo users.

## Industry usage

Datasets in CI jobs.

## Best practices

- Immutable updates for shared data

## Common mistakes

- index typos; off-by-one

## Syntax

```js
const a = [1, 2, 3];
```

## Code example (JavaScript first)

```js
const browsers = ['chromium', 'firefox', 'webkit'];
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Projects array in playwright.config.

## Diagram

```mermaid
flowchart TD
  concept[Arrays_Fundamentals] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Difference between length and last index.

## Homework

Implement push/pop simulation tasks.

## Interview questions

- Define Arrays Fundamentals in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

# Promises

## What

Objects representing future completion/failure of async work.

## Why

Compose async flows without callback hell.

## When

Timers, I/O, Playwright calls.

## Where

All modern Node async APIs.

## Advantages

- Composable
- Error propagation paths

## Disadvantages

- Unhandled rejections

## Real-world examples

fetch, fs.promises, playwright actions.

## Industry usage

Promise concurrency patterns everywhere.

## Best practices

- all vs allSettled intentionally
- Always handle errors

## Common mistakes

- Floating promises

## Syntax

```js
new Promise((resolve, reject) => {})
```

## Code example (JavaScript first)

```js
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Every locator action returns a Promise — await it.

## Diagram

```mermaid
flowchart TD
  concept[Promises] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Draw then/catch flow for a failing fetch.

## Homework

Implement timeoutPromise race helper.

## Interview questions

- Define Promises in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

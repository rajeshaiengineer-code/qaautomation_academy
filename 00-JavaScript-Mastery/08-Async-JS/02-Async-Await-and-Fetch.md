# Async/Await and Fetch

## What

Syntactic sugar over promises; HTTP in JS runtimes.

## Why

Readable async test code; API checks.

## When

Sequential async steps; REST calls.

## Where

Tests, scripts, Node 18+ global fetch.

## Advantages

- Looks synchronous
- try/catch friendly

## Disadvantages

- Easy to serialize work that should be parallel

## Real-world examples

JSONPlaceholder/ReqRes calls.

## Industry usage

Default style for Playwright tests.

## Best practices

- await all async calls
- check res.ok

## Common mistakes

- async forEach
- missing await

## Syntax

```js
async function f() { const x = await g(); }
```

## Code example (JavaScript first)

```js
const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
const data = await res.json();
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

test(async ({ page, request }) => { ... }).

## Diagram

```mermaid
flowchart TD
  concept[Async_Await_and_Fetch] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Rewrite then-chain to async/await.

## Homework

Sequential vs Promise.all timing comparison script.

## Interview questions

- Define Async/Await and Fetch in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

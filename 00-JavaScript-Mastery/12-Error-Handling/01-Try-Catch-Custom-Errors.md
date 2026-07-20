# Try/Catch and Custom Errors

## What

Structured failure handling with Error types.

## Why

Actionable failures in tests and tools.

## When

Boundaries: I/O, parse, external systems.

## Where

Helpers, global setup, API clients.

## Advantages

- Control flow for failures

## Disadvantages

- Over-catching hides bugs

## Real-world examples

JSON parse guards; HTTP error mapping.

## Industry usage

Typed error hierarchies in services.

## Best practices

- Catch narrow
- Rethrow unknown
- finally cleanup

## Common mistakes

- Empty catch
- throw 'string'

## Syntax

```js
try { } catch (err) { } finally { }
```

## Code example (JavaScript first)

```js
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Failed expects throw; fixtures teardown still runs.

## Diagram

```mermaid
flowchart TD
  concept[Try_Catch_and_Custom_Errors] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Where to catch in async functions.

## Homework

Map status codes to custom errors.

## Interview questions

- Define Try/Catch and Custom Errors in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

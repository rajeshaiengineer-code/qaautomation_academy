# JSON

## What

Text format for structured data interchange.

## Why

APIs and fixtures speak JSON.

## When

Serialize/deserialize data.

## Where

HTTP bodies, config files, snapshots.

## Advantages

- Language-agnostic
- Ubiquitous

## Disadvantages

- No functions/undefined/comments

## Real-world examples

ReqRes user payloads.

## Industry usage

OpenAPI schemas validate JSON.

## Best practices

- try/catch parse
- pretty-print for debug

## Common mistakes

- Concatenating JSON as strings unsafely

## Syntax

```js
JSON.parse(text); JSON.stringify(obj, null, 2);
```

## Code example (JavaScript first)

```js
const body = JSON.stringify({ name: 'morpheus', job: 'leader' });
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

APIResponse.json(); expect on parsed body.

## Diagram

```mermaid
flowchart TD
  concept[JSON] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

What happens to Date in JSON.stringify?

## Homework

safeJsonParse helper.

## Interview questions

- Define JSON in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

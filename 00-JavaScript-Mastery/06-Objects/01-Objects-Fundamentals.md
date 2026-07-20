# Objects

## What

Collections of keyed properties.

## Why

Model domain entities and configs.

## When

Structured data beyond a single value.

## Where

Fixtures, page state, API bodies.

## Advantages

- Natural domain modeling

## Disadvantages

- Reference sharing bugs

## Real-world examples

User, product, address objects.

## Industry usage

DTOs / API resources.

## Best practices

- Freeze fixtures optionally
- Validate required keys

## Common mistakes

- Shallow copy surprises

## Syntax

```js
const user = { id: 1, name: 'Ada' };
```

## Code example (JavaScript first)

```js
const cfg = { baseUrl: 'https://www.saucedemo.com', headless: true };
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

storageState JSON; request payloads.

## Diagram

```mermaid
flowchart TD
  concept[Objects] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Object.keys/values/entries tasks.

## Homework

Deep-read nested object with guards.

## Interview questions

- Define Objects in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

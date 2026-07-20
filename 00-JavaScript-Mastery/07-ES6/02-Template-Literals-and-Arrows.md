# Template Literals and Arrow Functions

## What

String interpolation and concise function syntax.

## Why

Readable messages/URLs; ergonomic callbacks.

## When

Building strings; short functions.

## Where

Logs, errors, map callbacks.

## Advantages

- Multiline strings easy

## Disadvantages

- Arrow this rules differ

## Real-world examples

Error `Expected ${x} but got ${y}`.

## Industry usage

Default in modern codebases.

## Best practices

- Templates over + chains

## Common mistakes

- Using arrow when dynamic this needed

## Syntax

```js
`Hello ${name}`
const add = (a, b) => a + b;
```

## Code example (JavaScript first)

```js
const url = `${base}/inventory.html`;
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Dynamic selectors sparingly; prefer roles/text.

## Diagram

```mermaid
flowchart TD
  concept[Template_Literals_and_Arrow_Functions] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Convert methods noting this.

## Homework

Rewrite concatenated logs to templates.

## Interview questions

- Define Template Literals and Arrow Functions in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

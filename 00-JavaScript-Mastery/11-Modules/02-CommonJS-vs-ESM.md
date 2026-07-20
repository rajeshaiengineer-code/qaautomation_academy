# CommonJS vs ESM

## What

require/module.exports vs import/export.

## Why

Read legacy and modern code.

## When

Migrating packages; debugging tooling.

## Where

Older Node codebases; some configs.

## Advantages

- Knowing both aids debugging

## Disadvantages

- Dual-package hazard

## Real-world examples

Older Selenium JS helpers vs modern Playwright.

## Industry usage

Gradual migrations common.

## Best practices

- Pick one per package
- Document type:module

## Common mistakes

- Mixing blindly in one file

## Syntax

```js
const x = require('./x');
module.exports = { x };
```

## Code example (JavaScript first)

```js
// CJS
module.exports.buildUrl = (b, p) => `${b}${p}`;
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Playwright examples are typically ESM.

## Diagram

```mermaid
flowchart TD
  concept[CommonJS_vs_ESM] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

How package.json type field changes resolution.

## Homework

Rewrite a CJS helper to ESM.

## Interview questions

- Define CommonJS vs ESM in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

# Node.js Fundamentals

## What

JavaScript runtime outside the browser with OS access.

## Why

Playwright and npm tooling run on Node.

## When

Scripts, CLIs, test runners.

## Where

Local machine and CI agents.

## Advantages

- Same language for app tooling and tests

## Disadvantages

- Browser APIs differ (no DOM by default)

## Real-world examples

Running playwright test in CI.

## Industry usage

Standard backend/tooling runtime.

## Best practices

- Know process.cwd and argv
- Use LTS Node

## Common mistakes

- Assuming browser globals exist

## Syntax

```bash
node --version
node script.js
```

## Code example (JavaScript first)

```js
console.log(process.version);
console.log(process.cwd());
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

npx playwright test executes under Node.

## Diagram

```mermaid
flowchart TD
  concept[Node.js_Fundamentals] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

List 5 Node core modules used in testing.

## Homework

Print argv flags parser mini.

## Interview questions

- Define Node.js Fundamentals in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

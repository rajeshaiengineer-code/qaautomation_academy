# File System and Environment Variables

## What

Read/write files; configure via process.env.

## Why

Fixtures, artifacts, secrets injection.

## When

Loading data; writing reports; CI config.

## Where

Node scripts and Playwright config.

## Advantages

- Externalize config
- Persist artifacts

## Disadvantages

- Path portability issues

## Real-world examples

.env BASE_URL in pipelines.

## Industry usage

12-factor config via env.

## Best practices

- fs/promises
- .env.example

## Common mistakes

- Committing secrets

## Syntax

```js
process.env.BASE_URL
await fs.readFile(path, 'utf8')
```

## Code example (JavaScript first)

```js
import fs from 'fs/promises';
const txt = await fs.readFile('fixture.json', 'utf8');
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

global setup writes storage.json; config uses process.env.

## Diagram

```mermaid
flowchart TD
  concept[File_System_and_Environment_Variables] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Sync vs async fs tradeoffs.

## Homework

Mask password when printing env diagnostics.

## Interview questions

- Define File System and Environment Variables in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

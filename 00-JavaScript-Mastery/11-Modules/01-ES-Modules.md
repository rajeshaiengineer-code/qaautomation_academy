# ES Modules

## What

Native import/export module system.

## Why

Structure frameworks into files.

## When

Any multi-file project.

## Where

Playwright configs/tests/pages.

## Advantages

- Static analysis
- Clear dependency graph

## Disadvantages

- CJS interop edge cases

## Real-world examples

export class LoginPage

## Industry usage

ESM is the future default; many repos still mixed.

## Best practices

- Named exports for utils
- Avoid cycles

## Common mistakes

- Forgetting .js extension in some ESM setups

## Syntax

```js
import { x } from './x.js';
export function x() {}
```

## Code example (JavaScript first)

```js
export const urls = { login: '/' };
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

import { test, expect } from '@playwright/test'

## Diagram

```mermaid
flowchart TD
  concept[ES_Modules] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

default vs named export quiz.

## Homework

Split helpers into 2 modules.

## Interview questions

- Define ES Modules in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

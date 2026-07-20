# Variables (const, let, var)

## What

Bindings that store values. Prefer `const`, use `let` when reassigning, avoid `var`.

## Why

Tests and helpers need named, stable references to URLs, users, and flags.

## When

Anytime you store a value for reuse.

## Where

Every JS file — configs, tests, page objects.

## Advantages

- Readable code
- Block scoping with let/const
- const prevents accidental rebinding

## Disadvantages

- var confusion in legacy code
- const does not deep-freeze objects

## Real-world examples

Feature flags, environment names, counters.

## Industry usage

Modern ESLint configs forbid var.

## Best practices

- const by default
- Descriptive names
- One concern per binding

## Common mistakes

- Reusing one mutable object across parallel tests
- var in new code

## Syntax

```js
const baseUrl = 'https://example.com';
let retries = 0;
```

## Code example (JavaScript first)

```js
const credentials = { user: 'standard_user', pass: 'secret_sauce' };
let attempt = 0;
attempt += 1;
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Test data and locators are stored in consts; retry counters may use let.

## Diagram

```mermaid
flowchart TD
  concept[Variables_(const,_let,_var)] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

1) Declare 5 config values
2) Show an error from reassigning const
3) Mutate an object property held in const

## Homework

Refactor a sample that uses var into const/let.

## Interview questions

- Define Variables (const, let, var) in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

# Data Types

## What

Kinds of values JS can represent: primitives and objects.

## Why

Assertions and API payloads break when types are wrong.

## When

Parsing input, designing fixtures, writing expects.

## Where

Runtime values, JSON, Playwright assertions.

## Advantages

- Flexible modeling
- JSON-friendly primitives

## Disadvantages

- Dynamic typing can hide bugs
- typeof null quirk

## Real-world examples

Status codes (number), messages (string), flags (boolean).

## Industry usage

Runtime validation (Zod/Joi) often added in larger systems.

## Best practices

- Normalize types at boundaries
- Use Array.isArray
- Prefer Number.isNaN

## Common mistakes

- Truthy checks on 0/''\ unintentionally
- Assuming JSON numbers are decimals-safe for money

## Syntax

```js
typeof value;
Array.isArray(value);
```

## Code example (JavaScript first)

```js
console.log(typeof 'qa');
console.log(Array.isArray([1, 2]));
console.log(typeof null); // object
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

expect(value).toBeTruthy() still needs intentional types; prefer exact matchers.

## Diagram

```mermaid
flowchart TD
  concept[Data_Types] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Predict typeof for NaN, function, class instance.

## Homework

Table of typeof results for 8 values including [] and null.

## Interview questions

- Define Data Types in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

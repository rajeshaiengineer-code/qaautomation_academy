# Strings and Numbers

## What

Text and numeric primitives plus their methods.

## Why

UI text and prices dominate assertions.

## When

Parsing, formatting, comparing.

## Where

Locators names, API fields, reports.

## Advantages

- Rich built-ins (trim, includes, toFixed)

## Disadvantages

- Float quirks
- Locale formatting pitfalls

## Real-world examples

Trim inventory prices; normalize emails.

## Industry usage

Money often stored as integer cents.

## Best practices

- trim before compare
- Number.isFinite

## Common mistakes

- == on numeric strings

## Syntax

```js
str.includes('x'); Number('42');
```

## Code example (JavaScript first)

```js
const raw = ' $7.99 ';
const n = Number(raw.trim().replace('$', ''));
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

expect(locator).toHaveText / toContainText with trimmed expected values.

## Diagram

```mermaid
flowchart TD
  concept[Strings_and_Numbers] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

Explain why parseInt('08') historical issues matter less with radix.

## Homework

Implement currencyToNumber helper with tests via asserts.

## Interview questions

- Define Strings and Numbers in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

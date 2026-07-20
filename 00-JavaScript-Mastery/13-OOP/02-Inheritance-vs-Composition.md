# Inheritance vs Composition

## What

is-a hierarchy vs has-a collaboration.

## Why

Keep frameworks maintainable.

## When

Sharing behavior across pages.

## Where

BasePage decisions.

## Advantages

- Composition is flexible

## Disadvantages

- Deep extends trees rot

## Real-world examples

Header component used by many pages.

## Industry usage

Prefer composition in large suites.

## Best practices

- BasePage only for truly shared navigation
- Components as collaborators

## Common mistakes

- BasePage with 50 unrelated helpers

## Syntax

```js
class A extends B {}
// vs
class A { constructor(header) { this.header = header; } }
```

## Code example (JavaScript first)

```js
class Header { constructor(page) { this.page = page; } }
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.header = new Header(page);
  }
}
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Component objects + page objects pattern.

## Diagram

```mermaid
flowchart TD
  concept[Inheritance_vs_Composition] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

When is extends justified?

## Homework

Refactor inherits-only design to composition.

## Interview questions

- Define Inheritance vs Composition in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

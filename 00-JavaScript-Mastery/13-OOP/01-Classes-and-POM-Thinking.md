# Classes and POM Thinking

## What

Constructor-based blueprints for objects with methods.

## Why

Page Object Model maps screens to classes.

## When

Modeling pages/components with behavior.

## Where

Framework pages/ folder.

## Advantages

- Encapsulation of selectors/actions

## Disadvantages

- Over-inheritance complexity

## Real-world examples

LoginPage.login()

## Industry usage

POM is a de-facto UI automation pattern.

## Best practices

- Methods = user intent
- Selectors private-ish

## Common mistakes

- Assertions everywhere in pages without convention

## Syntax

```js
class LoginPage { constructor(page) { this.page = page; } }
```

## Code example (JavaScript first)

```js
class LoginPage {
  constructor(page) { this.page = page; }
  async login(u, p) {
    await this.page.getByPlaceholder('Username').fill(u);
    await this.page.getByPlaceholder('Password').fill(p);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

Directly maps to Playwright POM frameworks in module 03.

## Diagram

```mermaid
flowchart TD
  concept[Classes_and_POM_Thinking] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

List 5 methods for CartPage.

## Homework

Stub InventoryPage with addToCart(name).

## Interview questions

- Define Classes and POM Thinking in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

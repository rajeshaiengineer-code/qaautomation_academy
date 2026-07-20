# DOM Basics, Storage, and Cookies

## What

Browser document model and client-side persistence primitives.

## Why

UI automation interacts with DOM; auth often uses cookies/storage.

## When

Explaining UI structure; session testing.

## Where

Browsers; Playwright page APIs.

## Advantages

- Persistence without server roundtrip (storage)

## Disadvantages

- Security/privacy constraints
- Size limits

## Real-world examples

Remember me tokens; theme prefs.

## Industry usage

Auth teams manage cookie flags carefully.

## Best practices

- Know HttpOnly cookie limits for JS
- Clear storage between tests when needed

## Common mistakes

- Assuming localStorage available in Node

## Syntax

```js
// in browser
localStorage.setItem('k', 'v');
document.querySelector('button');
```

## Code example (JavaScript first)

```js
// Playwright preview (module 01)
// await context.addCookies([{ name, value, domain, path }]);
```

## TypeScript equivalent (secondary)

TypeScript equivalent will mirror types on parameters/returns once you reach typed frameworks; learn the JS behavior first.

## Playwright mapping

page.locator / getByRole; context.storageState; cookies APIs.

## Diagram

```mermaid
flowchart TD
  concept[DOM_Basics,_Storage,_and_Cookies] --> js[JavaScript_Usage]
  js --> auto[Automation_Usage]
  auto --> pwNode[Playwright_Tests]
```

## Practice exercises

What can HttpOnly cookies not do in page JS?

## Homework

Write a comparison table: cookies vs localStorage vs sessionStorage.

## Interview questions

- Define DOM Basics, Storage, and Cookies in one minute.
- When would you avoid this feature?
- Give an automation-specific example.

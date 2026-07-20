# Day 13 — OOP, Classes, and Page Object Thinking

## Learning objectives

- Model behavior with classes
- Use inheritance and composition wisely
- Connect OOP to Page Object Model design

## Estimated time

5–6 hours

## Theory

Classes group state + behavior. In automation, Page Objects are classes (or factories) wrapping a page/component. Prefer composition over deep inheritance.

## Practical coding

1. `class User`  
2. `class LoginPage` with methods  
3. BasePage + child page via extends  
4. Discuss when not to inherit

## Examples

```javascript
class BasePage {
  constructor(page) {
    this.page = page;
  }
  async open(path) {
    await this.page.goto(path);
  }
}

class LoginPage extends BasePage {
  async login(username, password) {
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}
```

## Homework

Design InventoryPage + CartPage methods on paper then code stubs.

## Mini assignment

`day13-mini-pom.js` with BasePage and two pages (stubs OK).

## Revision

encapsulation; composition vs inheritance

## Interview questions

1. What is POM?
2. Inheritance pitfalls in page objects?
3. Why keep assertions out of pages (often)?

## Best practices

- One page class per meaningful screen/component
- Methods = user actions
- Share via BasePage carefully

## Common mistakes

- God page classes
- Duplicating selectors across classes

## Real-world usage

UI architecture and test architecture.

## Automation usage / Playwright mapping

Direct preparation for module 03 POM framework.

## Resources

- ../13-OOP/01-Classes-and-POM-Thinking.md
- ../13-OOP/02-Inheritance-vs-Composition.md

## Related lessons

- Concept folder: [../13-OOP/](../13-OOP/)

## Expected outcome

By end of day you can explain today's topics and run the practical scripts without copying blindly.

## Daily checklist

- [ ] Read theory and diagram
- [ ] Complete practical coding
- [ ] Finish homework
- [ ] Finish mini assignment
- [ ] Answer interview questions aloud
- [ ] Note 3 personal takeaways
